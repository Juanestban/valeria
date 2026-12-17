import { mkdirSync, rmSync } from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { DB_PATH, projectDir } from './paths.ts';

export const STAGES = ['upload', 'transcribe', 'context', 'idea', 'plan', 'preview', 'render'] as const;
export type StageName = (typeof STAGES)[number];
export type StageStatus = 'pending' | 'running' | 'waiting' | 'done' | 'error'; // waiting: espera una decisión del usuario
export type JobKind = 'prepare' | 'suggest' | 'plan' | 'revise' | 'render' | 'highlights' | 'cut';
/** short: video que se edita. source: video largo del que Highlight Shorts saca momentos (no sale en Proyectos). */
export type ProjectKind = 'short' | 'source';

const SCHEMA = `
CREATE TABLE IF NOT EXISTS projects (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  platform TEXT NOT NULL,
  prompt TEXT NOT NULL DEFAULT '',
  options TEXT NOT NULL DEFAULT '{}',
  source_file TEXT NOT NULL,
  duration_ms INTEGER,
  width INTEGER,
  height INTEGER,
  fps REAL,
  output_ms INTEGER,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS stages (
  project_id TEXT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending',
  detail TEXT NOT NULL DEFAULT '',
  progress REAL NOT NULL DEFAULT 0,
  started_at INTEGER,
  ended_at INTEGER,
  PRIMARY KEY (project_id, name)
);
CREATE TABLE IF NOT EXISTS jobs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  project_id TEXT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  kind TEXT NOT NULL,
  payload TEXT NOT NULL DEFAULT '{}',
  status TEXT NOT NULL DEFAULT 'queued',
  error TEXT,
  created_at INTEGER NOT NULL,
  started_at INTEGER,
  ended_at INTEGER
);
CREATE INDEX IF NOT EXISTS jobs_queue ON jobs (status, id);
CREATE TABLE IF NOT EXISTS logs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  project_id TEXT NOT NULL,
  level TEXT NOT NULL DEFAULT 'info',
  message TEXT NOT NULL,
  created_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS logs_project ON logs (project_id, id);
CREATE TABLE IF NOT EXISTS messages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  project_id TEXT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  role TEXT NOT NULL,
  content TEXT NOT NULL,
  created_at INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS usage (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  project_id TEXT,
  stage TEXT NOT NULL,
  model TEXT NOT NULL,
  input_tokens INTEGER NOT NULL DEFAULT 0,
  output_tokens INTEGER NOT NULL DEFAULT 0,
  cache_read_tokens INTEGER NOT NULL DEFAULT 0,
  cache_write_tokens INTEGER NOT NULL DEFAULT 0,
  cost_usd REAL NOT NULL DEFAULT 0,
  duration_ms INTEGER NOT NULL DEFAULT 0,
  created_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS usage_time ON usage (created_at);
CREATE TABLE IF NOT EXISTS settings (key TEXT PRIMARY KEY, value TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  pw_hash TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'customer',   -- owner: quien instaló Valeria, no paga
  plan TEXT,                               -- monthly | enterprise
  access_until INTEGER NOT NULL DEFAULT 0, -- ms; el acceso vence aquí
  license_key TEXT UNIQUE,
  stripe_customer TEXT,
  stripe_subscription TEXT,
  created_at INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS sessions (
  token_hash TEXT PRIMARY KEY,             -- sha256 del token: la cookie sola no sirve si roban la DB
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  expires_at INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS stripe_events (id TEXT PRIMARY KEY, at INTEGER NOT NULL); -- idempotencia del webhook
CREATE TABLE IF NOT EXISTS clips (
  source_id TEXT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  idx INTEGER NOT NULL,
  start_ms INTEGER NOT NULL,
  end_ms INTEGER NOT NULL,
  score INTEGER NOT NULL,
  hook TEXT NOT NULL,
  why TEXT NOT NULL DEFAULT '',
  caption TEXT NOT NULL DEFAULT '',
  short_id TEXT,
  PRIMARY KEY (source_id, idx)
);
`;

/** Columnas añadidas después de la primera versión: ALTER solo si faltan (SQLite no tiene ADD COLUMN IF NOT EXISTS). */
function migrate(d: DatabaseSync) {
  const cols = new Set((d.prepare('PRAGMA table_info(projects)').all() as { name: string }[]).map((c) => c.name));
  if (!cols.has('kind')) d.exec("ALTER TABLE projects ADD COLUMN kind TEXT NOT NULL DEFAULT 'short'");
  if (!cols.has('parent_id')) d.exec('ALTER TABLE projects ADD COLUMN parent_id TEXT');
}

let db: DatabaseSync | undefined;

/** Una conexión por proceso (web y worker abren la suya; WAL deja leer mientras se escribe). */
export function getDb(file = DB_PATH): DatabaseSync {
  if (db) return db;
  if (file !== ':memory:') mkdirSync(path.dirname(file), { recursive: true });
  db = new DatabaseSync(file);
  db.exec('PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON; PRAGMA busy_timeout = 5000;');
  db.exec(SCHEMA);
  migrate(db);
  return db;
}

export interface ProjectRow {
  id: string; title: string; platform: string; prompt: string; options: string; source_file: string;
  duration_ms: number | null; width: number | null; height: number | null; fps: number | null;
  output_ms: number | null; created_at: number; updated_at: number; kind: ProjectKind; parent_id: string | null;
}
export interface StageRow { project_id: string; name: StageName; status: StageStatus; detail: string; progress: number; started_at: number | null; ended_at: number | null }

export function createProject(p: { id: string; title: string; platform: string; prompt: string; options: object; sourceFile: string; kind?: ProjectKind; parentId?: string }) {
  const d = getDb();
  const now = Date.now();
  d.prepare('INSERT INTO projects (id,title,platform,prompt,options,source_file,created_at,updated_at,kind,parent_id) VALUES (?,?,?,?,?,?,?,?,?,?)')
    .run(p.id, p.title, p.platform, p.prompt, JSON.stringify(p.options), p.sourceFile, now, now, p.kind ?? 'short', p.parentId ?? null);
  const ins = d.prepare('INSERT INTO stages (project_id,name) VALUES (?,?)');
  for (const s of STAGES) ins.run(p.id, s);
}

/** Borra el proyecto y su carpeta. Etapas, jobs, logs y mensajes caen en cascada; `usage` se conserva para Métricas. */
export function deleteProject(id: string) {
  getDb().prepare('DELETE FROM projects WHERE id = ?').run(id);
  rmSync(projectDir(id), { recursive: true, force: true });
}

/** Hay un job en cola o corriendo: el worker puede estar escribiendo en la carpeta del proyecto. */
export const isBusy = (id: string) =>
  !!getDb().prepare("SELECT 1 FROM jobs WHERE project_id = ? AND status IN ('queued','running') LIMIT 1").get(id);

export const getProject = (id: string) => getDb().prepare('SELECT * FROM projects WHERE id = ?').get(id) as ProjectRow | undefined;
export const listProjects = (kind: ProjectKind = 'short') => getDb().prepare('SELECT * FROM projects WHERE kind = ? ORDER BY updated_at DESC').all(kind) as unknown as ProjectRow[];
export const getStages = (id: string) =>
  getDb().prepare(`SELECT * FROM stages WHERE project_id = ? ORDER BY CASE name ${STAGES.map((s, i) => `WHEN '${s}' THEN ${i}`).join(' ')} END`).all(id) as unknown as StageRow[];

export function updateProject(id: string, fields: Partial<Pick<ProjectRow, 'duration_ms' | 'width' | 'height' | 'fps' | 'output_ms' | 'title' | 'prompt'>>) {
  const keys = Object.keys(fields);
  if (!keys.length) return;
  getDb().prepare(`UPDATE projects SET ${keys.map((k) => `${k} = ?`).join(', ')}, updated_at = ? WHERE id = ?`)
    .run(...keys.map((k) => fields[k as keyof typeof fields] as number | string), Date.now(), id);
}

export function setStage(projectId: string, name: StageName, status: StageStatus, detail?: string, progress?: number) {
  const now = Date.now();
  getDb().prepare(`UPDATE stages SET status = ?,
      detail = COALESCE(?, detail),
      progress = COALESCE(?, progress),
      started_at = CASE WHEN ? = 'running' AND started_at IS NULL THEN ? ELSE started_at END,
      ended_at = CASE WHEN ? IN ('done','error') THEN ? WHEN ? = 'running' THEN NULL ELSE ended_at END
    WHERE project_id = ? AND name = ?`)
    .run(status, detail ?? null, progress ?? null, status, now, status, now, status, projectId, name);
  getDb().prepare('UPDATE projects SET updated_at = ? WHERE id = ?').run(now, projectId);
}

export function resetStages(projectId: string, from: StageName) {
  const idx = STAGES.indexOf(from);
  const names = STAGES.slice(idx);
  getDb().prepare(`UPDATE stages SET status='pending', progress=0, started_at=NULL, ended_at=NULL, detail='' WHERE project_id = ? AND name IN (${names.map(() => '?').join(',')})`)
    .run(projectId, ...names);
}

export function log(projectId: string, message: string, level: 'info' | 'ok' | 'warn' | 'error' = 'info') {
  getDb().prepare('INSERT INTO logs (project_id,level,message,created_at) VALUES (?,?,?,?)').run(projectId, level, message, Date.now());
}
export const getLogs = (projectId: string, afterId = 0) =>
  getDb().prepare('SELECT * FROM logs WHERE project_id = ? AND id > ? ORDER BY id LIMIT 500').all(projectId, afterId) as unknown as { id: number; level: string; message: string; created_at: number }[];

export function enqueue(projectId: string, kind: JobKind, payload: object = {}) {
  getDb().prepare('INSERT INTO jobs (project_id,kind,payload,created_at) VALUES (?,?,?,?)').run(projectId, kind, JSON.stringify(payload), Date.now());
}

/** Toma el siguiente job de forma atómica (un solo worker, pero no confiar en eso). */
export function claimJob(): { id: number; project_id: string; kind: JobKind; payload: string } | undefined {
  return getDb().prepare(`UPDATE jobs SET status='running', started_at=? WHERE id = (
      SELECT id FROM jobs WHERE status='queued' ORDER BY id LIMIT 1) RETURNING id, project_id, kind, payload`).get(Date.now()) as never;
}
export function finishJob(id: number, error?: string) {
  getDb().prepare('UPDATE jobs SET status=?, error=?, ended_at=? WHERE id=?').run(error ? 'error' : 'done', error ?? null, Date.now(), id);
}
/** Jobs que quedaron "running" si el worker murió: se reencolan al arrancar. */
export const requeueStale = () => getDb().prepare("UPDATE jobs SET status='queued', started_at=NULL WHERE status='running'").run();

export function addMessage(projectId: string, role: 'user' | 'assistant', content: string) {
  getDb().prepare('INSERT INTO messages (project_id,role,content,created_at) VALUES (?,?,?,?)').run(projectId, role, content, Date.now());
}
export const getMessages = (projectId: string) =>
  getDb().prepare('SELECT id, role, content, created_at FROM messages WHERE project_id = ? ORDER BY id').all(projectId) as unknown as { id: number; role: string; content: string; created_at: number }[];

export interface UsageInput {
  projectId: string | null; stage: string; model: string;
  inputTokens: number; outputTokens: number; cacheReadTokens: number; cacheWriteTokens: number; costUsd: number; durationMs: number;
}
export function recordUsage(u: UsageInput) {
  getDb().prepare(`INSERT INTO usage (project_id,stage,model,input_tokens,output_tokens,cache_read_tokens,cache_write_tokens,cost_usd,duration_ms,created_at)
    VALUES (?,?,?,?,?,?,?,?,?,?)`)
    .run(u.projectId, u.stage, u.model, u.inputTokens, u.outputTokens, u.cacheReadTokens, u.cacheWriteTokens, u.costUsd, u.durationMs, Date.now());
}

export interface UsageTotals { calls: number; input: number; output: number; cacheRead: number; cacheWrite: number; cost: number; ms: number }
const SUMS = `COUNT(*) calls, COALESCE(SUM(input_tokens),0) input, COALESCE(SUM(output_tokens),0) output,
  COALESCE(SUM(cache_read_tokens),0) cacheRead, COALESCE(SUM(cache_write_tokens),0) cacheWrite, COALESCE(SUM(cost_usd),0) cost, COALESCE(SUM(duration_ms),0) ms`;

/** Totales de uso desde `since` (ms epoch), agrupados opcionalmente. */
export function usageTotals(since = 0, projectId?: string) {
  const where = projectId ? 'WHERE created_at >= ? AND project_id = ?' : 'WHERE created_at >= ?';
  // node:sqlite da filas sin prototipo: copiarlas para poder pasarlas a Client Components.
  return { ...getDb().prepare(`SELECT ${SUMS} FROM usage ${where}`).get(...(projectId ? [since, projectId] : [since])) } as unknown as UsageTotals;
}
export function usageBy(group: 'day' | 'stage' | 'model' | 'project', since = 0, projectId?: string) {
  const key = { day: "date(created_at/1000,'unixepoch','localtime')", stage: 'stage', model: 'model', project: 'project_id' }[group];
  const where = projectId ? 'WHERE created_at >= ? AND project_id = ?' : 'WHERE created_at >= ?';
  return getDb().prepare(`SELECT ${key} key, ${SUMS} FROM usage ${where} GROUP BY key ORDER BY key`).all(...(projectId ? [since, projectId] : [since])).map((r) => ({ ...r })) as unknown as (UsageTotals & { key: string })[];
}

/** Ajustes de la app (clave → JSON). */
export const SETTING_DEFAULTS = {
  editorModel: 'claude-fable-5-2', simpleModel: 'claude-haiku-5-5', audioLanguage: 'auto',
  platform: 'shorts', captionPreset: 'pop', silenceDb: -35, silenceMinMs: 400,
};
export type Settings = typeof SETTING_DEFAULTS;
export function getSettings(): Settings {
  const rows = getDb().prepare('SELECT key, value FROM settings').all() as unknown as { key: string; value: string }[];
  return { ...SETTING_DEFAULTS, ...Object.fromEntries(rows.filter((r) => r.key in SETTING_DEFAULTS).map((r) => [r.key, JSON.parse(r.value)])) };
}
export function setSetting<K extends keyof Settings>(key: K, value: Settings[K]) {
  if (!(key in SETTING_DEFAULTS) || typeof value !== typeof SETTING_DEFAULTS[key]) throw new Error(`Ajuste inválido: ${String(key)}`);
  getDb().prepare('INSERT INTO settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value').run(key, JSON.stringify(value));
}

/** Momento propuesto por Highlight Shorts (tiempos en ms del video largo). */
export interface Clip { idx: number; startMs: number; endMs: number; score: number; hook: string; why: string; caption: string; shortId: string | null }

export function setClips(sourceId: string, clips: Omit<Clip, 'idx' | 'shortId'>[]) {
  const d = getDb();
  d.prepare('DELETE FROM clips WHERE source_id = ?').run(sourceId);
  const ins = d.prepare('INSERT INTO clips (source_id,idx,start_ms,end_ms,score,hook,why,caption) VALUES (?,?,?,?,?,?,?,?)');
  clips.forEach((c, i) => ins.run(sourceId, i, c.startMs, c.endMs, c.score, c.hook, c.why, c.caption));
}
export const getClips = (sourceId: string) =>
  (getDb().prepare('SELECT idx, start_ms startMs, end_ms endMs, score, hook, why, caption, short_id shortId FROM clips WHERE source_id = ? ORDER BY idx').all(sourceId) as unknown as Clip[]).map((c) => ({ ...c }));
export const linkClip = (sourceId: string, idx: number, shortId: string) =>
  getDb().prepare('UPDATE clips SET short_id = ? WHERE source_id = ? AND idx = ?').run(shortId, sourceId, idx);
