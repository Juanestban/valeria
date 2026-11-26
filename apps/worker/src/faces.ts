import { execFile } from 'node:child_process';
import { mkdtemp, readdir, rm, stat } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { promisify } from 'node:util';

const run = promisify(execFile);
const TOOL = path.resolve(import.meta.dirname, '../../../tools/faces');
const BIN = path.join(TOOL, 'faces');
const SRC = path.join(TOOL, 'faces.swift');

/** Compila el detector (Vision de macOS) la primera vez o si cambió el .swift. */
async function ensureBin() {
  const [b, s] = await Promise.all([stat(BIN).then((x) => x.mtimeMs, () => -1), stat(SRC).then((x) => x.mtimeMs)]);
  if (b < s) await run('swiftc', ['-O', SRC, '-o', BIN], { timeout: 120_000 });
}

/**
 * Centro horizontal típico de la cara (mediana, 0..1 del ancho) muestreando hasta 40 cuadros.
 * null si no hay caras o el detector no está disponible.
 * También devuelve la posición por cuadro muestreado (track) para reencuadrar en cada corte.
 */
export async function faceCenter(video: string, durationMs: number): Promise<{ x: number; samples: number; track: { atMs: number; x: number }[] } | null> {
  await ensureBin();
  const tmp = await mkdtemp(path.join(os.tmpdir(), 'valeria-faces-'));
  try {
    const fps = Math.min(1, 40 / Math.max(1, durationMs / 1000));
    await run('ffmpeg', ['-v', 'error', '-i', video, '-vf', `fps=${fps},scale=640:-2`, path.join(tmp, '%03d.png')]);
    const files = (await readdir(tmp)).sort().map((f) => path.join(tmp, f));
    if (!files.length) return null;
    const { stdout } = await run(BIN, files, { timeout: 120_000 });
    // Una línea por imagen, en el mismo orden: el cuadro i corresponde a ~i/fps segundos del original.
    const track = stdout.trim().split('\n').map((l, i) => ({ atMs: Math.round((i / fps) * 1000), x: (JSON.parse(l) as { x: number | null }).x }))
      .filter((p): p is { atMs: number; x: number } => p.x !== null);
    const xs = track.map((p) => p.x).sort((a, b) => a - b);
    return xs.length ? { x: xs[Math.floor(xs.length / 2)], samples: xs.length, track } : null;
  } finally {
    await rm(tmp, { recursive: true, force: true });
  }
}
