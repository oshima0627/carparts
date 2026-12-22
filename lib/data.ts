import siteJson from "@/content/site.json";
import vehiclesJson from "@/data/vehicles.json";
import oil from "@/data/oil-filter.json";
import wiper from "@/data/wiper.json";
import ac from "@/data/ac-filter.json";
import battery from "@/data/battery.json";
import brake from "@/data/brake-pad.json";

export type CategorySlug = "oil-filter" | "wiper" | "ac-filter" | "battery" | "brake-pad";

export interface RecordItem {
  id: string;
  vehicle: { maker: string; model: string; modelCode: string; yearRange: string; engine?: string; gradeNote?: string };
  category: CategorySlug;
  part: { kind: "genuine" | "compatible"; maker: string; partNumber: string; name?: string; position?: string };
  fit: "compatible" | "not-compatible" | "conditional";
  notes?: string;
  source: { url: string; title: string; verifiedOn: string };
}

export interface VehicleDef { slug: string; maker: string; model: string; aliases?: string[] }

export const site = siteJson;
export const categories = siteJson.categories as { slug: CategorySlug; name: string; icon: string; title: string; description: string }[];
export const vehicles = vehiclesJson.vehicles as VehicleDef[];

const datasets = [oil, wiper, ac, battery, brake] as unknown as { category: CategorySlug; updated: string; records: RecordItem[] }[];

export const allRecords: RecordItem[] = datasets.flatMap((d) => d.records);

export function categoryBySlug(slug: string) {
  return categories.find((c) => c.slug === slug);
}

export function recordsOfCategory(slug: string) {
  return allRecords.filter((r) => r.category === slug);
}

export function normalizeText(s: string) {
  return String(s || "")
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[\s\-‐‑–—・･_]/g, "");
}

export function vehicleMatches(vehicle: { maker: string; model: string }, v: VehicleDef) {
  if (vehicle.maker !== v.maker) return false;
  const m = normalizeText(vehicle.model);
  return [v.model, ...(v.aliases || [])].some((a) => m.startsWith(normalizeText(a)));
}

export function vehicleOf(record: RecordItem): VehicleDef | undefined {
  return vehicles.find((v) => vehicleMatches(record.vehicle, v));
}

export function recordsOfVehicle(slug: string) {
  const v = vehicles.find((x) => x.slug === slug);
  if (!v) return [];
  return allRecords.filter((r) => vehicleMatches(r.vehicle, v));
}

export function vehiclesWithData() {
  return vehicles.filter((v) => allRecords.some((r) => vehicleMatches(r.vehicle, v)));
}

export function categoryCounts() {
  return Object.fromEntries(categories.map((c) => [c.slug, recordsOfCategory(c.slug).length])) as Record<CategorySlug, number>;
}

export const FIT_LABEL: Record<RecordItem["fit"], string> = {
  compatible: "適合",
  "not-compatible": "適合しない",
  conditional: "条件付き",
};

export function absUrl(p: string) {
  return site.origin + p;
}
