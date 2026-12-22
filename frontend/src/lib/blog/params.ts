type RawSearchParams = Record<string, string | string[] | undefined>;

/** Returns a valid page number (>= 1), or null when the value is invalid. */
export function parsePageParam(raw: string | string[] | undefined): number | null {
  const value = Array.isArray(raw) ? raw[0] : raw;
  if (value === undefined || value === "") return 1;
  if (!/^\d+$/.test(value)) return null;
  const page = Number(value);
  return page >= 1 ? page : null;
}

/** Query params other than `page`, kept on pagination links. */
export function getPreservedQuery(params: RawSearchParams): Record<string, string> {
  const preserved: Record<string, string> = {};
  for (const [key, value] of Object.entries(params)) {
    if (key === "page") continue;
    const single = Array.isArray(value) ? value[0] : value;
    if (single !== undefined) preserved[key] = single;
  }
  return preserved;
}

export function safeDecode(value: string): string {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

export function categoryPath(slug: string): string {
  return `/blog/category/${encodeURIComponent(slug)}`;
}
