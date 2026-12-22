/**
 * Amazon 検索リンクの組み立て。
 * - affiliateEnabled=false のあいだはタグなしの検索URL（https://www.amazon.co.jp/s?k=<部品番号>）
 * - affiliateEnabled=true かつ associateTag があるときだけ &tag=<associateTag> を付ける
 * トラッキングIDやASINを推測で埋めない。
 */
import site from "@/content/site.json";

export function amazonSearchUrl(partNumber: string, opts: { affiliateEnabled: boolean; associateTag: string }): string {
  const base = "https://www.amazon.co.jp/s?k=" + encodeURIComponent(partNumber);
  if (opts.affiliateEnabled && opts.associateTag) return base + "&tag=" + encodeURIComponent(opts.associateTag);
  return base;
}

export function amazonUrlFor(partNumber: string): string {
  return amazonSearchUrl(partNumber, { affiliateEnabled: site.affiliateEnabled, associateTag: site.associateTag });
}

export const affiliateEnabled: boolean = Boolean(site.affiliateEnabled && site.associateTag);
