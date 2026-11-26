import { readFile, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { query } from '@anthropic-ai/claude-agent-sdk';
import { getProject, getSettings, log, parseEdl, PLATFORMS, projectDir, recordUsage, remapWords, type Platform, type Word } from '@valeria/core';

const SYSTEM = `Escribes descripciones para videos verticales. Responde SOLO con el texto final, sin comillas ni markdown:
una primera línea con gancho (máx. 80 caracteres), una o dos frases que resuman el video y una línea con 3-5 hashtags.
Escribe en el mismo idioma que la transcripción.`;

/** Tarea trivial con el modelo simple (Haiku): description.txt para Exportar. No bloquea el render si falla. */
export async function describe(projectId: string) {
  const p = getProject(projectId)!;
  const dir = projectDir(projectId);
  const model = getSettings().simpleModel;
  const mtime = (f: string) => stat(path.join(dir, f)).then((x) => x.mtimeMs, () => -1);
  if ((await mtime('description.txt')) > (await mtime('edl.json'))) return; // el corte no cambió: no gastar otra llamada
  const edl = parseEdl(JSON.parse(await readFile(path.join(dir, 'edl.json'), 'utf8')));
  const { words } = JSON.parse(await readFile(path.join(dir, 'transcript.json'), 'utf8')) as { words: Word[] };
  const text = remapWords(edl.keep, words).map((w) => w.text.trim()).join(' ');
  const t0 = Date.now();
  let out = '';
  for await (const msg of query({
    prompt: `Título: ${p.title}\nPlataforma: ${PLATFORMS[p.platform as Platform].label}\nTranscripción del video final:\n${text}`,
    options: { model, systemPrompt: SYSTEM, tools: [], settingSources: [], maxTurns: 1, cwd: dir },
  })) {
    if (msg.type !== 'result') continue;
    for (const [m, u] of Object.entries(msg.modelUsage)) {
      recordUsage({
        projectId, stage: 'describe', model: m, inputTokens: u.inputTokens, outputTokens: u.outputTokens,
        cacheReadTokens: u.cacheReadInputTokens, cacheWriteTokens: u.cacheCreationInputTokens, costUsd: u.costUSD, durationMs: Date.now() - t0,
      });
    }
    if (msg.subtype === 'success') out = msg.result.trim();
  }
  if (!out) throw new Error('sin texto');
  await writeFile(path.join(dir, 'description.txt'), out);
  log(projectId, `description.txt · ${model}`, 'ok');
}
