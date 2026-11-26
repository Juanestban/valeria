import { existsSync } from 'node:fs';
import path from 'node:path';

function findRoot(from: string): string {
  let dir = from;
  while (!existsSync(path.join(dir, 'pnpm-workspace.yaml'))) {
    const up = path.dirname(dir);
    if (up === dir) throw new Error(`No encontré la raíz del monorepo desde ${from}`);
    dir = up;
  }
  return dir;
}

export const ROOT = process.env.VALERIA_ROOT ?? findRoot(process.cwd());
export const STORAGE_DIR = path.join(ROOT, 'storage');
export const DB_PATH = path.join(STORAGE_DIR, 'valeria.sqlite');
export const WHISPER_DIR = path.join(ROOT, 'tools', 'whisper');
export const WHISPER_VERSION = '1.7.6';
export const WHISPER_MODEL = 'large-v3-turbo' as const;
export const projectDir = (id: string) => path.join(STORAGE_DIR, 'projects', id);
