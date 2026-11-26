import path from 'node:path';
import type { Options } from '@anthropic-ai/claude-agent-sdk';

const inside = (dir: string, p: string) => {
  const r = path.relative(dir, path.resolve(dir, p));
  return r === '' || (!r.startsWith('..') && !path.isAbsolute(r));
};

/** El agente solo lee su carpeta de proyecto y solo escribe edl.json o gfx/<name>/index.html. */
export function guardPaths(dir: string): NonNullable<Options['canUseTool']> {
  return async (tool, input) => {
    const i = input as { file_path?: string; path?: string; pattern?: string };
    const allow = { behavior: 'allow' as const, updatedInput: input };
    if (tool === 'Read' && i.file_path && inside(dir, i.file_path)) return allow;
    // Glob/Grep: `path` es opcional (por defecto cwd = dir); un patrón de Glob absoluto o con .. saldría de la carpeta.
    if ((tool === 'Glob' || tool === 'Grep') && (!i.path || inside(dir, i.path))
      && !(tool === 'Glob' && i.pattern && (path.isAbsolute(i.pattern) || i.pattern.split(/[\\/]/).includes('..')))) return allow;
    if ((tool === 'Write' || tool === 'Edit') && i.file_path) {
      const rel = path.relative(dir, path.resolve(dir, i.file_path)).split(path.sep);
      if (rel.join('/') === 'edl.json') return allow;
      if (rel.length === 3 && rel[0] === 'gfx' && /^[a-z0-9-]{1,40}$/.test(rel[1]) && rel[2] === 'index.html') return allow;
    }
    return { behavior: 'deny', message: 'Solo puedes leer esta carpeta y escribir edl.json o gfx/<name>/index.html.' };
  };
}
