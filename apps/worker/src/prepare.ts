import { existsSync } from 'node:fs';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { toCaptions, transcribe } from '@remotion/install-whisper-cpp';
import {
  buildContext, enqueue, getSettings, getProject, log, projectDir, setStage, updateProject,
  WHISPER_DIR, WHISPER_MODEL, WHISPER_VERSION, type Word,
} from '@valeria/core';
import { faceCenter } from './faces.ts';
import { detectSilences, extractAudio, probe } from './media.ts';

export interface ProjectOptions {
  emotions?: string[]; palette?: string; captionPreset?: string;
  cutSilences?: boolean; removeFillers?: boolean; crop916?: boolean;
  silenceDb?: number; silenceMinMs?: number;
  /** Short creado por Highlight Shorts: el momento ya está elegido, se salta la etapa Idea. */
  autoPlan?: boolean;
  /** Look cinematográfico: gradación y tomas de apoyo generadas (Muapi), si hay clave. */
  cinematic?: boolean;
}

/** Transcribe UNA vez y deja transcript.json + context.md listos para el agente. */
export async function prepare(projectId: string) {
  const p = getProject(projectId);
  if (!p) throw new Error(`Proyecto ${projectId} no existe`);
  const dir = projectDir(projectId);
  const src = path.join(dir, p.source_file);
  const opts = JSON.parse(p.options) as ProjectOptions;
  const settings = getSettings();

  const meta = await probe(src);
  updateProject(projectId, { duration_ms: meta.durationMs, width: meta.width, height: meta.height, fps: meta.fps });
  log(projectId, `video ${meta.width}×${meta.height} · ${meta.fps} fps · ${(meta.durationMs / 1000).toFixed(1)} s`);
  if (!meta.hasAudio) throw new Error('El video no tiene audio: no hay nada que transcribir');

  setStage(projectId, 'transcribe', 'running', `whisper.cpp · ${WHISPER_MODEL}`);
  const transcriptFile = path.join(dir, 'transcript.json');
  let words: Word[];
  let language = 'es';
  if (existsSync(transcriptFile)) {
    ({ words, language } = JSON.parse(await readFile(transcriptFile, 'utf8')));
    log(projectId, 'transcript.json ya existe: no vuelvo a transcribir', 'ok');
  } else {
    const wav = path.join(dir, 'audio.wav');
    await extractAudio(src, wav);
    const out = await transcribe({
      inputPath: wav, whisperPath: WHISPER_DIR, whisperCppVersion: WHISPER_VERSION, model: WHISPER_MODEL,
      tokenLevelTimestamps: true, splitOnWord: true, language: settings.audioLanguage as never, printOutput: false,
      onProgress: (x) => setStage(projectId, 'transcribe', 'running', undefined, x),
    });
    language = out.result.language;
    words = toCaptions({ whisperCppOutput: out }).captions
      .filter((c) => c.text.trim() && !/^\[.*\]$/.test(c.text.trim()))
      .map((c) => ({ text: c.text, startMs: c.startMs, endMs: c.endMs }));
    await writeFile(transcriptFile, JSON.stringify({ language, words }));
  }
  setStage(projectId, 'transcribe', 'done', `${words.length} palabras · ${language}`, 1);
  log(projectId, `transcript.json · ${words.length} palabras con timestamps`, 'ok');

  setStage(projectId, 'context', 'running', 'silencios con ffmpeg');
  const wav = path.join(dir, 'audio.wav');
  if (!existsSync(wav)) await extractAudio(src, wav);
  const silences = await detectSilences(wav, meta.durationMs, opts.silenceDb ?? settings.silenceDb, opts.silenceMinMs ?? settings.silenceMinMs);
  await writeFile(path.join(dir, 'silences.json'), JSON.stringify(silences));
  // El video largo no se reencuadra: lo hace cada short con su propio tramo.
  if (p.kind !== 'source' && meta.width > meta.height && opts.crop916 !== false) {
    // Video horizontal: buscar la cara para encuadrar el recorte 9:16 (Vision de macOS, local).
    try {
      const face = await faceCenter(src, meta.durationMs);
      await writeFile(path.join(dir, 'faces.json'), JSON.stringify(face));
      log(projectId, face ? `cara en x=${face.x.toFixed(2)} (${face.samples} cuadros)` : 'sin caras: recorte al centro');
    } catch (e) {
      log(projectId, `detector de caras no disponible: ${(e as Error).message.split('\n')[0]}`, 'warn');
    }
  }
  const md = buildContext({ title: p.title, prompt: p.prompt, platform: p.platform, language, ...meta, words, silences });
  await writeFile(path.join(dir, 'context.md'), md);
  setStage(projectId, 'context', 'done', `${silences.length} silencios · context.md`, 1);
  log(projectId, `context.md escrito · ${silences.length} silencios`, 'ok');

  if (p.kind === 'source') return enqueue(projectId, 'highlights');
  if (opts.autoPlan) {
    setStage(projectId, 'idea', 'done', 'momento elegido en Highlight Shorts', 1);
    return enqueue(projectId, 'plan');
  }
  enqueue(projectId, 'suggest');
}
