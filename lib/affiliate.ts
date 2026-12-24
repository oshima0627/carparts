/**
 * アフィリエイトリンク。設定の正は content/site.json（associateTag / affiliates）。
 * URL の組み立てロジックは lib/affiliate-urls.ts（テストからも読む）。
 */
import site from "@/content/site.json";
import { amazonSearchUrl, rakutenSearchUrl, yahooSearchUrl, AD_REL } from "./affiliate-urls";

export { amazonSearchUrl, AD_REL };

export function amazonUrlFor(partNumber: string): string {
  return amazonSearchUrl(partNumber, { affiliateEnabled: site.affiliateEnabled, associateTag: site.associateTag });
}

export function rakutenUrlFor(partNumber: string): string {
  return rakutenSearchUrl(partNumber, site.affiliates.rakuten);
}

export function yahooUrlFor(partNumber: string): string {
  return yahooSearchUrl(partNumber, site.affiliates.yahoo);
}

export const affiliateEnabled: boolean = Boolean(site.affiliateEnabled && site.associateTag);

/** もしもアフィリエイト（楽天・Yahoo!・Carclub）のリンクを出すか。 */
export const moshimoEnabled: boolean = Boolean(site.affiliates.moshimoEnabled);
/** A8.net（HID屋・オートウェイ）のリンクを出すか。 */
export const a8Enabled: boolean = Boolean(site.affiliates.a8Enabled);
/** 広告リンクが1つでもあるか。PR表記・開示文言の表示判定に使う。 */
export const adsEnabled: boolean = affiliateEnabled || moshimoEnabled || a8Enabled;

export const hidya = site.affiliates.hidya;
export const carclub = site.affiliates.carclub;
export const autoway = site.affiliates.autoway;
