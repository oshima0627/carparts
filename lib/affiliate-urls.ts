/**
 * アフィリエイトリンクの組み立て（純関数のみ。設定ファイルを import しないので node のテストから直接読める）。
 * - Amazon: affiliateEnabled=true かつ associateTag があるときだけ &tag=<associateTag> を付ける
 * - 楽天市場 / Yahoo!ショッピング: もしもアフィリエイト「どこでもリンク」で検索結果URLへ飛ばす
 * トラッキングIDを推測で埋めない。値は content/site.json の affiliates が正。
 */

export interface AmazonOpts { affiliateEnabled: boolean; associateTag: string }
export interface MoshimoIds { a_id: string; p_id: string; pc_id: string; pl_id: string }

export const AD_REL = "nofollow sponsored noopener noreferrer";

export function amazonSearchUrl(partNumber: string, opts: AmazonOpts): string {
  const base = "https://www.amazon.co.jp/s?k=" + encodeURIComponent(partNumber);
  if (opts.affiliateEnabled && opts.associateTag) return base + "&tag=" + encodeURIComponent(opts.associateTag);
  return base;
}

/** もしもアフィリエイトのクリックURL。遷移先は必ず encodeURIComponent して url= に付ける。 */
export function moshimoClickUrl(ids: MoshimoIds, destination: string): string {
  return (
    "https://af.moshimo.com/af/c/click?a_id=" + encodeURIComponent(ids.a_id) +
    "&p_id=" + encodeURIComponent(ids.p_id) +
    "&pc_id=" + encodeURIComponent(ids.pc_id) +
    "&pl_id=" + encodeURIComponent(ids.pl_id) +
    "&url=" + encodeURIComponent(destination)
  );
}

export function rakutenDestination(partNumber: string): string {
  return "https://search.rakuten.co.jp/search/mall/" + encodeURIComponent(partNumber) + "/";
}

export function yahooDestination(partNumber: string): string {
  return "https://shopping.yahoo.co.jp/search?p=" + encodeURIComponent(partNumber);
}

export function rakutenSearchUrl(partNumber: string, ids: MoshimoIds): string {
  return moshimoClickUrl(ids, rakutenDestination(partNumber));
}

export function yahooSearchUrl(partNumber: string, ids: MoshimoIds): string {
  return moshimoClickUrl(ids, yahooDestination(partNumber));
}
