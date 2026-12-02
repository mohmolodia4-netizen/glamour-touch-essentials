export type ImageSource = { url: string; width: number };

/** New uploads carry signed responsive sources in a fragment, never sent to Storage. */
export function withImageSources(url: string, sources: ImageSource[]): string {
  return `${url}#gt-sources=${encodeURIComponent(JSON.stringify(sources))}`;
}

const cache = new Map<string, string | undefined>();
export function imageSrcSet(url: string | null | undefined): string | undefined {
  if (!url?.includes("#gt-sources=")) return undefined;
  if (cache.has(url)) return cache.get(url);
  let result: string | undefined;
  try {
    const base = new URL(url);
    const sources: unknown = JSON.parse(decodeURIComponent(base.hash.slice(12)));
    if (Array.isArray(sources)) {
      const valid = sources.filter((source): source is ImageSource => {
        if (!source || typeof source.url !== "string" || !Number.isInteger(source.width) || source.width < 1 || source.width > 1000) return false;
        const candidate = new URL(source.url);
        return candidate.protocol === "https:" && candidate.origin === base.origin && !/[\s,]/.test(source.url);
      });
      if (valid.length) result = valid.map((source) => `${source.url} ${source.width}w`).join(", ");
    }
  } catch { /* Legacy URLs and malformed metadata use the unchanged src. */ }
  if (cache.size >= 128) cache.clear();
  cache.set(url, result);
  return result;
}