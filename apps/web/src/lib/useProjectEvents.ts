'use client';
import { useEffect, useState } from 'react';
import type { Clip, ProjectRow, StageRow, UsageTotals } from '@valeria/core';

export interface LogRow { id: number; level: string; message: string; created_at: number }
export interface Snapshot {
  project: ProjectRow; stages: StageRow[]; messages: { id: number; role: string; content: string; created_at: number }[];
  usage: (UsageTotals & { key: string })[];
  /** Solo en videos largos (Highlight Shorts). */
  clips?: Clip[]; bars?: number[];
}

/** Suscripción SSE al proyecto: último estado + logs acumulados. */
export function useProjectEvents(id: string, initial: Snapshot) {
  const [snap, setSnap] = useState(initial);
  const [logs, setLogs] = useState<LogRow[]>([]);
  const [live, setLive] = useState(false);
  useEffect(() => {
    const es = new EventSource(`/api/projects/${id}/events`);
    es.onopen = () => setLive(true);
    es.onerror = () => setLive(false);
    es.onmessage = (e) => {
      const { logs: newLogs, ...rest } = JSON.parse(e.data) as Snapshot & { logs: LogRow[] };
      setSnap(rest);
      // al reconectar el SSE el servidor reenvía todos los logs: descarto los que ya tengo
      if (newLogs.length) setLogs((l) => { const last = l[l.length - 1]?.id ?? 0; return [...l, ...newLogs.filter((g) => g.id > last)].slice(-300); });
    };
    return () => es.close();
  }, [id]);
  return { snap, logs, live };
}
