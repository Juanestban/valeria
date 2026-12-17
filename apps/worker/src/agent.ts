import { existsSync } from 'node:fs';
import { readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { query } from '@anthropic-ai/claude-agent-sdk';
import {
  addMessage, defaultEdl, getSettings, getMessages, getProject, keepFromSilences, log, outputDurationMs, parseEdl,
  PLATFORMS, projectDir, recordUsage, reframeFor, setStage, updateProject, type Edl, type Platform, type Range,
} from '@valeria/core';
import { renderGraphics } from './graphics.ts';
import { generateBroll, muapiKey } from './muapi.ts';
import { guardPaths } from './guard.ts';
import type { ProjectOptions } from './prepare.ts';


// Prompt fijo y sin datos variables: así el prefijo se cachea entre ejecuciones (ADR 0002).
const SYSTEM = `Eres Valeria, editora de video vertical (YouTube Shorts, Instagram Reels, TikTok).
Hablas en español, en primera persona, con frases cortas y concretas.

En la carpeta de trabajo tienes:
- context.md: transcripción con tiempos [mm:ss.mmm] del video ORIGINAL, silencios y posibles muletillas.
- transcript.json: cada palabra con startMs/endMs (léelo solo si necesitas precisión de palabra).
- edl.json: el plan de edición actual. Solo puedes escribir edl.json y gfx/<name>/index.html.

Esquema de edl.json (tiempos en ms del video original):
{ "version": 1, "platform": "shorts|reels|tiktok", "source": {...no lo cambies...},
  "keep": [{ "startMs", "endMs" }],   // tramos que se conservan, ordenados y sin solaparse
  "captions": { "preset": "pop|frase|clasico|karaoke", "size": 60-110, "color": "#hex", "highlight": "#hex", "wordsPerPage": 1-5 },
  "zooms": [{ "atMs", "durationMs", "scale": 1.05-1.3 }],
  "titles": [{ "atMs", "durationMs", "text" }],   // textos cortos animados, máx. 5 palabras
  "transitions": [{ "index", "kind": "punch|flash|whip|fade", "durationMs": 120-500 }],   // entrada al tramo keep[index], index ≥ 1
  "grade": { "brightness": 0.8-1.2, "contrast": 0.8-1.3, "saturate": 0.7-1.4, "warmth": -1..1, "look": "none|film|teal-orange|vintage|bw", "vignette": 0-0.6 },
  "reframe": { "x": 0-1, "track"?: [{ "atMs", "x" }] },   // track viene de la detección de caras; no lo inventes
  "graphics": [{ "atMs", "name" }],
  "broll": [{ "atMs", "durationMs": 1000-5000, "name", "prompt" }] }   // SOLO si el pedido dice que puedes generar tomas de apoyo   // opcional: motion graphics HyperFrames (name: a-z, 0-9, guiones)   // opcional, solo si el video es horizontal: 0 = izquierda, 0.5 = centro, 1 = derecha

Reglas:
- No vuelvas a transcribir nada: todo lo que necesitas está en context.md.
- Respeta el pedido del usuario, la emoción y la paleta indicadas.
- Quita muletillas y repeticiones recortando "keep"; nunca cortes a mitad de palabra (usa transcript.json para los bordes).
- Respeta la duración máxima de la plataforma.
- Zooms en momentos clave (ingredientes, cifras, remates); no más de uno cada 4 s.
- Transiciones solo donde el corte cambia de idea o de toma; en cortes de muletilla dentro de una frase, ninguna (corte seco).
- Emoción → estilo: energético/divertido = punch o whip cortos, captions pop, más saturación; calmado/íntimo = fade, captions frase o clásico, warmth suave, menos contraste; dramático = flash o fade, más contraste, saturación baja; inspirador = punch suave, brillo un poco alto.
- Looks: film para algo cálido y cinematográfico; teal-orange para energía y viajes; vintage para nostalgia o recetas de la abuela; bw solo si lo piden. vignette 0.2-0.4 da foco en planos íntimos.
- Paleta → grade y colores: cálida = warmth 0.2-0.5; fría = warmth -0.2 a -0.5; neón = saturate alto y highlight neón; neutra = grade casi en 1 y warmth 0.
- Motion graphics (solo si aportan: tarjetas de ingrediente, cifras, listas; máx. 1 cada 6 s): escribe gfx/<name>/index.html como composición HyperFrames y añade { atMs, name } a "graphics". Contrato:
  · 1080×1920, html/body con background: transparent (va encima del video); #root con data-composition-id="main" data-start="0" data-duration="<s, 1.5-4>" data-width="1080" data-height="1920".
  · Cada elemento animado dentro de un contenedor con class="clip" data-start data-duration (segundos) data-track-index="0".
  · GSAP desde <script src="https://cdn.jsdelivr.net/npm/gsap@3.14.2/dist/gsap.min.js"></script>; una timeline pausada registrada como window.__timelines["main"] = tl. Sin Date.now, Math.random, fetch ni timers. Anima transform/opacity, nunca display.
  · Entrada 0.4 s power2.out, salida 0.35 s power2.in que termina antes del final. Fuente font-family: Inter. Respeta la zona segura (edl.safe si existe; si no, la de la plataforma: márgenes iguales a los lados, ~8 % arriba y ~18 % abajo; nunca la cambies) y no tapes los captions.
- Tomas de apoyo (broll, solo si se te permite): video generado con IA que tapa la imagen mientras la voz sigue. Máx. 3, nunca en el gancho (primeros 3 s) ni con la cara en un momento emocional; úsalas cuando la persona habla de algo que se puede mostrar (un lugar, un objeto, una cifra, una situación). prompt en inglés, cinematográfico y concreto: sujeto, acción, lente y luz, movimiento de cámara (slow dolly in, handheld, aerial, macro), vertical 9:16, sin texto ni logos ni personas reconocibles. name: a-z, 0-9, guiones. Cada una cuesta créditos: si no aporta, no la pongas.
- Al terminar, responde en 2-4 frases qué cambiaste y cuánto dura ahora. Sin markdown.`;


/** Crea el EDL base (silencios ya cortados, sin LLM) si aún no existe. */
export async function ensureBaseEdl(projectId: string) {
  const p = getProject(projectId)!;
  const dir = projectDir(projectId);
  const file = path.join(dir, 'edl.json');
  try { return parseEdl(JSON.parse(await readFile(file, 'utf8'))); } catch { /* no existe o está roto: se rehace */ }
  const opts = JSON.parse(p.options) as ProjectOptions;
  const silences = JSON.parse(await readFile(path.join(dir, 'silences.json'), 'utf8')) as Range[];
  const dur = p.duration_ms!;
  const keep = opts.cutSilences === false ? [{ startMs: 0, endMs: dur }] : keepFromSilences(dur, silences);
  const edl = defaultEdl({ file: p.source_file, durationMs: dur, width: p.width!, height: p.height!, fps: p.fps! }, p.platform as Platform, keep);
  if (opts.captionPreset) edl.captions.preset = opts.captionPreset as never;
  const face = await readFile(path.join(dir, 'faces.json'), 'utf8').then((s) => JSON.parse(s) as { x: number; track?: { atMs: number; x: number }[] } | null, () => null);
  if (face) {
    const fit = (x: number) => Number(reframeFor(x, p.width!, p.height!).toFixed(3));
    const xs = (face.track ?? []).map((t) => t.x);
    // Solo hay track si la cara se mueve de verdad; si no, un encuadre fijo evita saltos entre cortes.
    const moves = xs.length > 1 && Math.max(...xs) - Math.min(...xs) > 0.12;
    edl.reframe = { x: fit(face.x), ...(moves ? { track: face.track!.map((t) => ({ atMs: t.atMs, x: fit(t.x) })) } : {}) };
  }
  await writeFile(file, JSON.stringify(edl, null, 2));
  return edl;
}

/** Plan inicial (sin userMessage) o revisión pedida por chat. */
const FALLBACK_MODEL = 'claude-opus-5-5';

export async function runEditor(projectId: string, userMessage?: string, model?: string) {
  const p = getProject(projectId);
  if (!p) throw new Error(`Proyecto ${projectId} no existe`);
  const dir = projectDir(projectId);
  const opts = JSON.parse(p.options) as ProjectOptions;
  const EDITOR_MODEL = model ?? process.env.VALERIA_EDITOR_MODEL ?? getSettings().editorModel;
  const before = await ensureBaseEdl(projectId);
  const edlFile = path.join(dir, 'edl.json');
  const backup = JSON.stringify(before, null, 2);
  // Revisión por chat = propuesta: la web puede descartarla restaurando edl.prev.json.
  if (userMessage) await writeFile(path.join(dir, 'edl.prev.json'), backup);

  setStage(projectId, 'plan', 'running', `${EDITOR_MODEL} · ${userMessage ? 'aplicando tu cambio' : 'escribiendo el EDL'}`);
  const history = getMessages(projectId).slice(-10).map((m) => `${m.role === 'user' ? 'Usuario' : 'Valeria'}: ${m.content}`).join('\n');
  const prompt = userMessage
    ? `Historial reciente:\n${history}\n\nNuevo pedido del usuario: ${userMessage}\n\nLee edl.json (y context.md si lo necesitas) y modifica SOLO lo necesario.\n${extras(opts)}`
    : [
      'Edita este video. Lee context.md y edl.json; el EDL ya trae los silencios cortados.',
      `Plataforma: ${PLATFORMS[p.platform as Platform].label} (máx. ${PLATFORMS[p.platform as Platform].maxMs / 1000} s).`,
      `Emociones: ${opts.emotions?.join(', ') || 'decide tú'}. Paleta: ${opts.palette || 'decide tú'}.`,
      `Quitar muletillas: ${opts.removeFillers === false ? 'no' : 'sí'}.`,
      extras(opts),
    ].join('\n');
  if (userMessage && !model) addMessage(projectId, 'user', userMessage); // en el reintento ya está guardado

  const t0 = Date.now();
  let reply = '';
  const run = query({
    prompt,
    options: {
      model: EDITOR_MODEL,
      cwd: dir,
      systemPrompt: SYSTEM,
      tools: ['Read', 'Write', 'Edit', 'Glob', 'Grep'],
      canUseTool: guardPaths(dir),
      settingSources: [], // no cargar CLAUDE.md ni ajustes del usuario dentro del agente
      effort: userMessage ? 'medium' : 'high',
      maxTurns: 30,
    },
  });
  try {
    for await (const msg of run) {
      if (msg.type === 'assistant') {
        for (const b of msg.message.content) if (b.type === 'tool_use') log(projectId, `${EDITOR_MODEL} · ${b.name} ${(b.input as { file_path?: string }).file_path?.split('/').pop() ?? ''}`);
      }
      if (msg.type === 'result') {
        for (const [model, u] of Object.entries(msg.modelUsage)) {
          recordUsage({
            projectId, stage: userMessage ? 'revise' : 'plan', model,
            inputTokens: u.inputTokens, outputTokens: u.outputTokens,
            cacheReadTokens: u.cacheReadInputTokens, cacheWriteTokens: u.cacheCreationInputTokens,
            costUsd: u.costUSD, durationMs: Date.now() - t0,
          });
        }
        if (msg.subtype !== 'success') throw new Error(`El agente terminó con ${msg.subtype}`);
        reply = msg.result.trim();
      }
    }
  } catch (e) {
    // El agente pudo dejar edl.json a medias: volver al estado anterior y no dejar una "propuesta" rota.
    await writeFile(edlFile, backup);
    if (userMessage) await rm(path.join(dir, 'edl.prev.json'), { force: true });
    const m = (e as Error).message;
    // La suscripción puede no incluir el modelo: mensaje claro con la salida (Ajustes → Editora creativa).
    if (/usage credits/i.test(m)) {
      // Fable sin créditos: edito con Opus para no frenar el video; al activar créditos vuelve a usarse Fable solo.
      if (EDITOR_MODEL !== FALLBACK_MODEL) {
        log(projectId, `${EDITOR_MODEL} pide créditos de uso (claude.ai/settings/usage); sigo con ${FALLBACK_MODEL}`, 'warn');
        return runEditor(projectId, userMessage, FALLBACK_MODEL);
      }
      throw new Error(`${EDITOR_MODEL} pide créditos de uso con tu plan. Activa créditos en claude.ai/settings/usage.`);
    }
    throw e;
  }

  // El EDL viene de un modelo: validar; si está roto, volver a la versión anterior.
  let edl;
  try {
    edl = parseEdl(JSON.parse(await readFile(edlFile, 'utf8')));
  } catch (e) {
    await writeFile(edlFile, backup);
    throw new Error(`${EDITOR_MODEL} dejó un EDL inválido (${(e as Error).message}); restauré el anterior`);
  }
  if (edl.graphics?.length) {
    setStage(projectId, 'preview', 'running', 'HyperFrames');
    const failed = await renderGraphics(dir, edl, (m) => log(projectId, m)); // también anota durationMs
    edl.graphics = edl.graphics.filter((g) => !failed.includes(g.name));
    await writeFile(edlFile, JSON.stringify(edl, null, 2));
    if (failed.length) {
      // Un gráfico roto no tira la edición entera: se quita y se avisa.
      reply += `\n\n(No pude renderizar: ${failed.join(', ')}; lo quité del plan.)`;
    }
  }
  if (edl.broll?.length) {
    const failed = await makeBroll(projectId, dir, edl);
    if (failed.length) {
      edl.broll = edl.broll.filter((b) => !failed.includes(b.name));
      await writeFile(edlFile, JSON.stringify(edl, null, 2));
      reply += `\n\n(No pude generar la toma: ${failed.join(', ')}; la quité del plan.)`;
    }
  }
  const out = outputDurationMs(edl.keep);
  updateProject(projectId, { output_ms: out });
  addMessage(projectId, 'assistant', reply || 'Listo.');
  setStage(projectId, 'plan', 'done', `${edl.keep.length} tramos · ${(out / 1000).toFixed(1)} s`, 1);
  setStage(projectId, 'preview', 'done', 'Remotion Player', 1);
  log(projectId, `edl.json listo · ${(out / 1000).toFixed(1)} s`, 'ok');
}

/** Lo que el pedido permite según las opciones del proyecto y si hay clave de Muapi. */
function extras(opts: ProjectOptions): string {
  if (!opts.cinematic) return 'No uses broll.';
  const look = 'Look cinematográfico pedido: grade film o teal-orange (según la emoción), vignette 0.25-0.4, contraste un poco alto, transiciones fade o whip suaves, ritmo pausado en los remates.';
  return muapiKey() ? `${look} Puedes generar hasta 3 tomas de apoyo (broll) si de verdad suman.` : `${look} No uses broll (no hay clave de Muapi).`;
}

/** Genera con Muapi las tomas que faltan (broll-<name>.mp4). Devuelve las que fallaron; una falla no tira la edición. */
async function makeBroll(projectId: string, dir: string, edl: Edl): Promise<string[]> {
  const failed: string[] = [];
  for (const b of edl.broll ?? []) {
    const file = path.join(dir, `broll-${b.name}.mp4`);
    if (existsSync(file)) continue; // ya generada: no volver a pagarla
    setStage(projectId, 'preview', 'running', `Muapi · generando «${b.name}»`);
    try {
      await generateBroll(b.prompt, file, (m) => log(projectId, m));
      log(projectId, `toma de apoyo lista · broll-${b.name}.mp4`, 'ok');
    } catch (e) {
      failed.push(b.name);
      log(projectId, `toma ${b.name} no generada: ${(e as Error).message}`, 'warn');
    }
  }
  return failed;
}
