import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import type { Range } from '@valeria/core';

const run = promisify(execFile);
const BIG = { maxBuffer: 64 * 1024 * 1024 };

export async function probe(file: string) {
  const { stdout } = await run('ffprobe', ['-v', 'error', '-print_format', 'json', '-show_streams', '-show_format', file], BIG)
    .catch(() => { throw new Error('No pude leer el video: el archivo está dañado o no es un formato de video.'); });
  const j = JSON.parse(stdout);
  const v = j.streams.find((s: { codec_type: string }) => s.codec_type === 'video');
  if (!v) throw new Error('El archivo no tiene pista de video');
  const [n, d] = String(v.avg_frame_rate || v.r_frame_rate || '30/1').split('/').map(Number);
  // Videos de celular guardan la rotación aparte: un 1920×1080 rotado 90° es vertical.
  const rot = Math.abs(Number(v.side_data_list?.find((s: { rotation?: number }) => s.rotation != null)?.rotation ?? v.tags?.rotate ?? 0)) % 180;
  return {
    durationMs: Math.round(Number(j.format.duration) * 1000),
    width: rot ? v.height : v.width,
    height: rot ? v.width : v.height,
    fps: d ? Math.round((n / d) * 100) / 100 : 30,
    hasAudio: j.streams.some((s: { codec_type: string }) => s.codec_type === 'audio'),
  };
}

/** WAV 16 kHz mono: lo que pide whisper.cpp. */
export async function extractAudio(input: string, output: string) {
  await run('ffmpeg', ['-y', '-v', 'error', '-i', input, '-vn', '-ar', '16000', '-ac', '1', '-c:a', 'pcm_s16le', output], BIG);
}

export function parseSilences(stderr: string, durationMs: number): Range[] {
  const out: Range[] = [];
  let start: number | null = null;
  for (const line of stderr.split('\n')) {
    const s = line.match(/silence_start: (-?[\d.]+)/);
    if (s) start = Math.max(0, Math.round(Number(s[1]) * 1000));
    const e = line.match(/silence_end: ([\d.]+)/);
    if (e && start !== null) { out.push({ startMs: start, endMs: Math.round(Number(e[1]) * 1000) }); start = null; }
  }
  if (start !== null) out.push({ startMs: start, endMs: durationMs }); // silencio hasta el final
  return out;
}

export async function detectSilences(wav: string, durationMs: number, noiseDb = -35, minMs = 400): Promise<Range[]> {
  const { stderr } = await run('ffmpeg', ['-v', 'info', '-i', wav, '-af', `silencedetect=noise=${noiseDb}dB:d=${minMs / 1000}`, '-f', 'null', '-'], BIG);
  return parseSilences(stderr, durationMs);
}
