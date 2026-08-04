import type { DataRepository } from "@/lib/data/repository";
import { getFsStore } from "@/lib/data/local/fs-store";
import { getMemoryStore } from "@/lib/data/local/memory-store";

export type DataBackend = "fs" | "memory";

export const dataBackendName: DataBackend =
  (process.env.DATA_BACKEND as DataBackend | undefined) ??
  (process.env.NODE_ENV === "production" ? "memory" : "fs");

/**
 * The one place that decides which storage backend is active. Every
 * component and API route imports `repository` from here — never the
 * fs-store/memory-store files directly — so swapping in Supabase later is a
 * one-line change to this file (add a `local/supabase-store.ts` implementing
 * `DataRepository` and select it here).
 */
export const repository: DataRepository =
  dataBackendName === "memory" ? getMemoryStore() : getFsStore();
