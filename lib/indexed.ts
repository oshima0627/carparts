import { allRecords, vehicleOf, type RecordItem } from "./data";
import type { IndexedRecord } from "@/components/SearchBox";

export function indexed(records: RecordItem[] = allRecords): IndexedRecord[] {
  return records.map((record) => {
    const v = vehicleOf(record);
    return { record, vehicleSlug: v?.slug || "", vehicleAliases: v ? [v.model, ...(v.aliases || [])] : [] };
  });
}
