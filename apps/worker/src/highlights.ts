import { execFile } from 'node:child_process';
import { existsSync } from 'node:fs';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { promisify } from 'node:util';
import {
  CLIP_MAX_MS, CLIP_MIN_MS, MAX_CLIPS, energyBars, energyPeaks, extractJson, fmt, getProject, getSettings, log, parseEnergy,
  projectDir, setClips, setStage, snapClips, type Word,
} from '@valeria/core';
import { extractAudio } from './media.ts';
import { askOnce } from './suggest.ts';

const run = promisify(execFile);

// Prompt fijo (se cachea entre videos); el video va en el mensaje.
const SYSTEM = `Eres Valeria, editora de shorts. Recibes la transcripción con tiempos de un video LARGO (un live, podcast o clase)
y los segundos con más energía en la voz. Encuentra los mejores momentos para publicar como shorts verticales independientes.

Un buen momento:
- se entiende solo, sin el contexto del resto del video;
- engancha en los primeros 3 segundos (una pregunta, una cifra, una opinión fuerte, algo que sale mal, una risa);
- tiene un cierre (un remate, una conclusión, una reacción), no termina a mitad de idea;
- dura entre ${CLIP_MIN_MS / 1000} y 60 segundos (máximo ${CLIP_MAX_MS / 1000}).

Responde SOLO con un arreglo JSON, sin texto antes ni después, de como máximo ${MAX_CLIPS} objetos ordenados por puntaje:
[{ "startMs": number, "endMs": number, "score": 0-100, "hook": "título del short, máx. 60 caracteres",
   "why": "por qué funciona, máx. 120 caracteres", "caption": "texto de portada, máx. 5 palabras" }]
Los tiempos salen de las marcas [mm:ss.mmm] de la transcripción (en ms). Sin solapes. Escribe en el idioma del video.
Puntaje honesto: 90+ solo si de verdad se vuelve viral; si el video es flojo, devuelve pocos momentos.`;

/** RMS por segundo del audio 16 kHz mono (16000 muestras por ventana). */
async function energy(wav: string): Promise<number[]> {
  const { stderr } = await run('ffmpeg', ['-v', 'info', '-i', wav, '-af', 'asetnsamples=16000,astats=metadata=1:reset=1,ametadata=print:key=lavfi.astats.Overall.RMS_level', '-f', 'null', '-'], { maxBuffer: 256 * 1024 * 1024 });
  return parseEnergy(stderr);
}

/** Etapa "idea" del video largo: busca los momentos y los deja en la tabla clips para que el usuario elija. */
export async function findHighlights(sourceId: string) {
  const p = getProject(sourceId)!;
  const dir = projectDir(sourceId);
  setStage(sourceId, 'idea', 'running', 'midiendo la energía del audio');
  const wav = path.join(dir, 'audio.wav');
  if (!existsSync(wav)) await extractAudio(path.join(dir, p.source_file), wav);
  const db = await energy(wav);
  await writeFile(path.join(dir, 'energy.json'), JSON.stringify({ bars: energyBars(db) }));

  const { words } = JSON.parse(await readFile(path.join(dir, 'transcript.json'), 'utf8')) as { words: Word[] };
  // Silencios y muletillas sobran aquí y en un live son miles de líneas: solo la transcripción.
  const context = (await readFile(path.join(dir, 'context.md'), 'utf8')).split('\n## Silencios')[0];
  const peaks = energyPeaks(db).map((x) => `${fmt(x.atS * 1000)} (${x.db.toFixed(0)} dB)`).join(', ');
  const model = process.env.VALERIA_EDITOR_MODEL ?? getSettings().editorModel;
  setStage(sourceId, 'idea', 'running', `${model} · buscando los mejores momentos`);
  const { text, model: used } = await askOnce(sourceId, 'highlights', SYSTEM, `Segundos con más energía: ${peaks || '(sin datos)'}\n\n${context}`, model);
  const clips = snapClips(extractJson(text), words, p.duration_ms!);
  if (!clips.length) throw new Error('no encontré momentos que funcionen solos como short');
  setClips(sourceId, clips);
  setStage(sourceId, 'idea', 'done', `${clips.length} momentos`, 1);
  log(sourceId, `${clips.length} momentos · ${used}`, 'ok');
}
