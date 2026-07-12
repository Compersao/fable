/** Rate limit simples em memória (janela deslizante). Suficiente para o R1. */

type Bucket = number[];

const globalBuckets = globalThis as unknown as { __rateBuckets?: Map<string, Bucket> };

function getBuckets(): Map<string, Bucket> {
  if (!globalBuckets.__rateBuckets) {
    globalBuckets.__rateBuckets = new Map();
  }
  return globalBuckets.__rateBuckets;
}

export function allowRequest(key: string, limit = 5, windowMs = 60_000, now = Date.now()): boolean {
  const buckets = getBuckets();
  const cutoff = now - windowMs;
  const bucket = (buckets.get(key) ?? []).filter((t) => t > cutoff);
  if (bucket.length >= limit) {
    buckets.set(key, bucket);
    return false;
  }
  bucket.push(now);
  buckets.set(key, bucket);

  if (buckets.size > 10_000) {
    for (const [k, b] of buckets) {
      if (b.every((t) => t <= cutoff)) buckets.delete(k);
    }
  }
  return true;
}
