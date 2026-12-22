import type { RecordItem, VehicleDef } from "./data";

export interface SearchDoc {
  id: string;
  vehicleSlug: string;
  haystack: string;
  codes: string[];
}

export function normalizeText(s: string) {
  return String(s || "")
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[\s\-‐‑–—・･_]/g, "");
}

/** 型式の照合用。排出ガス規制記号（DBA- など）の接頭辞を外した形も候補にする。 */
export function codeTokens(modelCode: string): string[] {
  const parts = modelCode.split(/[・、,/s]+/).filter(Boolean);
  const out = new Set<string>();
  for (const p of parts) {
    const n = normalizeText(p);
    if (n) out.add(n);
    const stripped = p.replace(/^[0-9A-Z]{2,3}-/i, "");
    const ns = normalizeText(stripped);
    if (ns) out.add(ns);
  }
  out.add(normalizeText(modelCode));
  return [...out];
}

export function buildDoc(r: RecordItem, vehicleSlug: string, vehicle?: VehicleDef): SearchDoc {
  const fields = [
    r.vehicle.maker,
    r.vehicle.model,
    r.vehicle.modelCode,
    r.vehicle.engine || "",
    r.part.partNumber,
    r.part.maker,
    ...(vehicle ? [vehicle.model, ...(vehicle.aliases || [])] : []),
  ];
  return { id: r.id, vehicleSlug, haystack: fields.map(normalizeText).join(" "), codes: codeTokens(r.vehicle.modelCode) };
}

export function matchesQuery(doc: SearchDoc, query: string): boolean {
  const q = normalizeText(query);
  if (!q) return true;
  if (doc.haystack.includes(q)) return true;
  const qs = q.replace(/^[0-9a-z]{2,3}(?=[a-z])/, "");
  return doc.codes.some((c) => c.includes(q) || (qs.length >= 2 && c.includes(qs)));
}
