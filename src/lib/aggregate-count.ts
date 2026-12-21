// PostgREST returns an embedded aggregate (`versions:app_versions(count)`) as an
// array holding one object, e.g. [{ count: 7 }]. Measuring it with `.length`
// reports 1 for every app that has any rows; read the count itself instead.
export function aggregateCount(embed: unknown): number {
  if (!Array.isArray(embed) || embed.length === 0) return 0;
  const count = (embed[0] as { count?: unknown } | null)?.count;
  return typeof count === "number" && Number.isFinite(count) ? count : 0;
}
