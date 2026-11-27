import { usageTotals } from '@valeria/core';

/** Totales de consumo desde `since` (ms); lo usa la caja del sidebar para refrescarse sola. */
export async function GET(req: Request) {
  const since = Number(new URL(req.url).searchParams.get('since')) || 0;
  return Response.json(usageTotals(since));
}
