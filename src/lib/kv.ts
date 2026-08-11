import { getCloudflareContext } from "@opennextjs/cloudflare";

interface KVBinding {
  get<T>(key: string, type: "json"): Promise<T | null>;
  put(key: string, value: string): Promise<void>;
}

function getBinding(): KVBinding | null {
  try {
    const { env } = getCloudflareContext();
    const kv = (env as Record<string, unknown>)["KP_DATA"];
    return kv ? (kv as KVBinding) : null;
  } catch {
    return null;
  }
}

export async function getOrFallback<T>(key: string, fallback: T): Promise<T> {
  const kv = getBinding();
  if (!kv) return fallback;
  const value = await kv.get<T>(key, "json");
  return value ?? fallback;
}

export async function kvSet<T>(key: string, value: T): Promise<void> {
  const kv = getBinding();
  if (!kv) throw new Error("KV binding not available");
  await kv.put(key, JSON.stringify(value));
}
