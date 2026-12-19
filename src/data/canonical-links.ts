export const SIGNMIRROR_ORIGIN = "https://signmirror.com";
export const homeUrl = () => `${SIGNMIRROR_ORIGIN}/en`;
export const iChingIndexUrl = () => `${homeUrl()}/i-ching`;
export const hexagramUrl = (entry: { id: number; pinyin: string }) => `${iChingIndexUrl()}/hexagram-${entry.id}-${entry.pinyin}`;
export const lenormandIndexUrl = () => `${homeUrl()}/lenormand`;
export const lenormandCardCombinationsUrl = (slug: string) => `${lenormandIndexUrl()}/combinations/${slug}`;
export function lenormandPairUrl(a: { id: number; slug: string }, b: { id: number; slug: string }): string {
  if (a.id === b.id) throw new RangeError("A pair requires two distinct cards.");
  const [min, max] = a.id < b.id ? [a, b] : [b, a];
  return lenormandCardCombinationsUrl(`${min.slug}-and-${max.slug}`);
}
