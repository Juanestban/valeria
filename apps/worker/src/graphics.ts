import { execFile } from 'node:child_process';
import { stat } from 'node:fs/promises';
import path from 'node:path';
import { promisify } from 'node:util';
import type { Edl } from '@valeria/core';
import { probe } from './media.ts';

const run = promisify(execFile);
// CLI fijado en packages/video (ADR 0012), no el global.
const CLI = path.resolve(import.meta.dirname, '../../../packages/video/node_modules/hyperframes/bin/hyperframes.mjs'); // bin/ no está en exports

const mtime = (f: string) => stat(f).then((s) => s.mtimeMs, () => -1);

/**
 * Renderiza cada gfx/<name>/index.html a gfx-<name>.webm (VP9 con alpha) si cambió.
 * Devuelve los nombres que fallaron, para quitarlos del EDL sin perder el resto de la edición.
 */
export async function renderGraphics(dir: string, edl: Edl, onLog: (m: string) => void): Promise<string[]> {
  const failed: string[] = [];
  for (const g of edl.graphics ?? []) {
    const html = path.join(dir, 'gfx', g.name, 'index.html');
    const out = path.join(dir, `gfx-${g.name}.webm`);
    const src = await mtime(html);
    if (src < 0) { failed.push(g.name); onLog(`HyperFrames · falta gfx/${g.name}/index.html`); continue; }
    if ((await mtime(out)) > src) { g.durationMs ??= (await probe(out).catch(() => null))?.durationMs; continue; }
    onLog(`HyperFrames · renderizando ${g.name}`);
    try {
      await run(process.execPath, [CLI, 'render', '.', '--format', 'webm', '--quality', 'looks', '--no-wait', '--quiet', '-o', out], {
        cwd: path.dirname(html),
        env: { ...process.env, HYPERFRAMES_NO_TELEMETRY: '1' }, // todo local (ADR 0001)
        timeout: 5 * 60_000,
      });
    } catch (e) {
      failed.push(g.name);
      onLog(`HyperFrames · ${g.name} falló: ${(e as Error).message.split('\n')[0]}`);
      continue;
    }
    g.durationMs = (await probe(out).catch(() => null))?.durationMs ?? g.durationMs; // para la línea de tiempo
  }
  return failed;
}
