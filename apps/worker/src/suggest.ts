import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { query } from '@anthropic-ai/claude-agent-sdk';
import { getProject, getSettings, log, PLATFORMS, projectDir, recordUsage, setStage, type Platform } from '@valeria/core';
import type { ProjectOptions } from './prepare.ts';

const FALLBACK_MODEL = 'claude-opus-5-5';

const SYSTEM = `Eres Valeria, editora experta en videos verticales que enganchan (Reels, Shorts, TikTok).
Recibes context.md (transcripción con tiempos del video original) y la idea del usuario. Escribe un PROMPT DE EDICIÓN mejorado que luego seguirás tú misma para editar.

Usa solo lo que el editor sabe hacer:
- cortes (silencios, muletillas, frases flojas), ritmo de cortes
- captions: presets pop, karaoke, clasico o bold; palabras por página; color y color de resaltado
- zooms (escala y duración) en momentos concretos
- títulos de texto en pantalla
- transiciones de entrada por tramo: punch, whip, flash, fade
- color: brillo, contraste, saturación, calidez, looks film, teal-orange, vintage o bw, viñeta
- motion graphics de HyperFrames (contadores, flechas, stickers de texto, listas, barras de progreso)
- reencuadre a 9:16 siguiendo la cara si el video es horizontal
Nada de música ni fondos nuevos todavía.

Formato: texto plano en el idioma del video, sin markdown ni comillas, una línea por sección con este orden:
Gancho (0–2 s):, Ritmo:, Captions:, Zooms y movimiento:, Transiciones:, Títulos:, Gráficos:, Color:, Cierre:
Cita tiempos y frases reales de la transcripción (mm:ss). Respeta lo que pidió el usuario y su emoción y paleta. Máximo 1800 caracteres.`;

/** Etapa Idea: propone un prompt mejor a partir del video y la idea del usuario; espera su visto bueno en la web. */
export async function suggest(projectId: string): Promise<void> {
  const p = getProject(projectId)!;
  const dir = projectDir(projectId);
  const opts = JSON.parse(p.options) as ProjectOptions;
  const m = process.env.VALERIA_EDITOR_MODEL ?? getSettings().editorModel;
  setStage(projectId, 'idea', 'running', `${m} · mejorando tu idea`);
  const context = await readFile(path.join(dir, 'context.md'), 'utf8');
  const prompt = [
    `Plataforma: ${PLATFORMS[p.platform as Platform].label}.`,
    `Idea del usuario: ${p.prompt.trim() || '(no escribió nada: propón tú)'}`,
    `Emociones: ${opts.emotions?.join(', ') || 'decide tú'}. Paleta: ${opts.palette || 'decide tú'}.`,
    '', 'context.md:', context,
  ].join('\n');
  const { text: out, model: used } = await askOnce(projectId, 'idea', SYSTEM, prompt, m);
  if (!out) throw new Error('no pude proponer una idea');
  await writeFile(path.join(dir, 'idea.json'), JSON.stringify({ original: p.prompt, suggestion: out, model: used }, null, 2));
  setStage(projectId, 'idea', 'waiting', 'Esperando tu visto bueno', 1);
  log(projectId, `idea.json · ${used}`, 'ok');
}

/**
 * Una sola llamada a Claude sin herramientas, medida en `usage`.
 * Mismo respaldo que el editor (ADR 0019): si el modelo pide créditos de uso, repite con Opus.
 */
export async function askOnce(projectId: string, stage: string, systemPrompt: string, prompt: string, model: string): Promise<{ text: string; model: string }> {
  const dir = projectDir(projectId);
  const t0 = Date.now();
  let out = '';
  try {
    for await (const msg of query({ prompt, options: { model, systemPrompt, tools: [], settingSources: [], maxTurns: 1, cwd: dir } })) {
      if (msg.type !== 'result') continue;
      for (const [k, u] of Object.entries(msg.modelUsage)) {
        recordUsage({
          projectId, stage, model: k, inputTokens: u.inputTokens, outputTokens: u.outputTokens,
          cacheReadTokens: u.cacheReadInputTokens, cacheWriteTokens: u.cacheCreationInputTokens, costUsd: u.costUSD, durationMs: Date.now() - t0,
        });
      }
      if (msg.subtype === 'success' && !msg.is_error) out = msg.result.trim();
      else if (msg.subtype === 'success') throw new Error(msg.result);
    }
  } catch (e) {
    if (/usage credits/i.test((e as Error).message) && model !== FALLBACK_MODEL) {
      log(projectId, `${model} pide créditos de uso; sigo con ${FALLBACK_MODEL}`, 'warn');
      return askOnce(projectId, stage, systemPrompt, prompt, FALLBACK_MODEL);
    }
    throw e;
  }
  return { text: out, model };
}
