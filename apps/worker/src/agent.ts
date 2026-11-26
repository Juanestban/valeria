import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { query, type Options } from '@anthropic-ai/claude-agent-sdk';
import {
  addMessage, defaultEdl, getSettings, getMessages, getProject, keepFromSilences, log, outputDurationMs, parseEdl,
  PLATFORMS, projectDir, recordUsage, setStage, updateProject, type Platform, type Range,
} from '@valeria/core';
import type { ProjectOptions } from './prepare.ts';


// Prompt fijo y sin datos variables: así el prefijo se cachea entre ejecuciones (ADR 0002).
const SYSTEM = `Eres Valeria, editora de video vertical (YouTube Shorts, Instagram Reels, TikTok).
Hablas en español, en primera persona, con frases cortas y concretas.

En la carpeta de trabajo tienes:
- context.md: transcripción con tiempos [mm:ss.mmm] del video ORIGINAL, silencios y posibles muletillas.
- transcript.json: cada palabra con startMs/endMs (léelo solo si necesitas precisión de palabra).
- edl.json: el plan de edición actual. Es lo ÚNICO que puedes modificar.

Esquema de edl.json (tiempos en ms del video original):
{ "version": 1, "platform": "shorts|reels|tiktok", "source": {...no lo cambies...},
  "keep": [{ "startMs", "endMs" }],   // tramos que se conservan, ordenados y sin solaparse
  "captions": { "preset": "pop|frase|clasico|karaoke", "size": 60-110, "color": "#hex", "highlight": "#hex", "wordsPerPage": 1-5 },
  "zooms": [{ "atMs", "durationMs", "scale": 1.05-1.3 }],
  "titles": [{ "atMs", "durationMs", "text" }],   // textos cortos animados, máx. 5 palabras
  "transitions": [{ "index", "kind": "punch|flash|whip|fade", "durationMs": 120-500 }],   // entrada al tramo keep[index], index ≥ 1
  "grade": { "brightness": 0.8-1.2, "contrast": 0.8-1.3, "saturate": 0.7-1.4, "warmth": -1..1 },
  "reframe": { "x": 0-1 } }   // opcional, solo si el video es horizontal: 0 = izquierda, 0.5 = centro, 1 = derecha

Reglas:
- No vuelvas a transcribir nada: todo lo que necesitas está en context.md.
- Respeta el pedido del usuario, la emoción y la paleta indicadas.
- Quita muletillas y repeticiones recortando "keep"; nunca cortes a mitad de palabra (usa transcript.json para los bordes).
- Respeta la duración máxima de la plataforma.
- Zooms en momentos clave (ingredientes, cifras, remates); no más de uno cada 4 s.
- Transiciones solo donde el corte cambia de idea o de toma; en cortes de muletilla dentro de una frase, ninguna (corte seco).
- Emoción → estilo: energético/divertido = punch o whip cortos, captions pop, más saturación; calmado/íntimo = fade, captions frase o clásico, warmth suave, menos contraste; dramático = flash o fade, más contraste, saturación baja; inspirador = punch suave, brillo un poco alto.
- Paleta → grade y colores: cálida = warmth 0.2-0.5; fría = warmth -0.2 a -0.5; neón = saturate alto y highlight neón; neutra = grade casi en 1 y warmth 0.
- Al terminar, responde en 2-4 frases qué cambiaste y cuánto dura ahora. Sin markdown.`;

function guardPaths(dir: string): Options['canUseTool'] {
  return async (tool, input) => {
    const file = (input as { file_path?: string }).file_path;
    const target = file ? path.resolve(dir, file) : '';
    if (['Read', 'Glob', 'Grep'].includes(tool) && (!file || target.startsWith(dir + path.sep))) return { behavior: 'allow', updatedInput: input };
    if (['Write', 'Edit'].includes(tool) && target === path.join(dir, 'edl.json')) return { behavior: 'allow', updatedInput: input };
    return { behavior: 'deny', message: 'Solo puedes leer esta carpeta y escribir edl.json.' };
  };
}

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
  await writeFile(file, JSON.stringify(edl, null, 2));
  return edl;
}

/** Plan inicial (sin userMessage) o revisión pedida por chat. */
export async function runEditor(projectId: string, userMessage?: string) {
  const p = getProject(projectId);
  if (!p) throw new Error(`Proyecto ${projectId} no existe`);
  const dir = projectDir(projectId);
  const opts = JSON.parse(p.options) as ProjectOptions;
  const EDITOR_MODEL = process.env.VALERIA_EDITOR_MODEL ?? getSettings().editorModel;
  const before = await ensureBaseEdl(projectId);
  const edlFile = path.join(dir, 'edl.json');
  const backup = JSON.stringify(before, null, 2);
  // Revisión por chat = propuesta: la web puede descartarla restaurando edl.prev.json.
  if (userMessage) await writeFile(path.join(dir, 'edl.prev.json'), backup);

  setStage(projectId, 'plan', 'running', `${EDITOR_MODEL} · ${userMessage ? 'aplicando tu cambio' : 'escribiendo el EDL'}`);
  const history = getMessages(projectId).slice(-10).map((m) => `${m.role === 'user' ? 'Usuario' : 'Valeria'}: ${m.content}`).join('\n');
  const prompt = userMessage
    ? `Historial reciente:\n${history}\n\nNuevo pedido del usuario: ${userMessage}\n\nLee edl.json (y context.md si lo necesitas) y modifica SOLO lo necesario.`
    : [
      'Edita este video. Lee context.md y edl.json; el EDL ya trae los silencios cortados.',
      `Plataforma: ${PLATFORMS[p.platform as Platform].label} (máx. ${PLATFORMS[p.platform as Platform].maxMs / 1000} s).`,
      `Emociones: ${opts.emotions?.join(', ') || 'decide tú'}. Paleta: ${opts.palette || 'decide tú'}.`,
      `Quitar muletillas: ${opts.removeFillers === false ? 'no' : 'sí'}.`,
    ].join('\n');
  if (userMessage) addMessage(projectId, 'user', userMessage);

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
    const m = (e as Error).message;
    // La suscripción puede no incluir el modelo: mensaje claro con la salida (Ajustes → Editora creativa).
    if (/usage credits|not available|model/i.test(m) && /credit|access|available/i.test(m)) {
      throw new Error(`${EDITOR_MODEL} no está disponible con tu plan (${m.split('.')[0]}). Cambia la editora en Ajustes o activa créditos de uso en claude.ai/settings/usage.`);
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
  const out = outputDurationMs(edl.keep);
  updateProject(projectId, { output_ms: out });
  addMessage(projectId, 'assistant', reply || 'Listo.');
  setStage(projectId, 'plan', 'done', `${edl.keep.length} tramos · ${(out / 1000).toFixed(1)} s`, 1);
  setStage(projectId, 'preview', 'done', 'Remotion Player', 1);
  log(projectId, `edl.json listo · ${(out / 1000).toFixed(1)} s`, 'ok');
}
