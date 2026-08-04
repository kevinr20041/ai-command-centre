import fs from "node:fs";
import path from "node:path";
import { StoreEngine, type StoreState } from "@/lib/data/local/engine";

/**
 * File-backed backend for local development (`npm run dev`). Reads/writes
 * real JSON files under lib/data/local/db/, seeded on first run from
 * lib/data/local/seed/. Fully persistent on this machine; the files are
 * plain, hand-editable JSON. Not used in production — see memory-store.ts.
 */
const SEED_DIR = path.join(process.cwd(), "lib/data/local/seed");
const DB_DIR = path.join(process.cwd(), "lib/data/local/db");

const FILES: Record<keyof StoreState, string> = {
  agents: "agents.json",
  tasks: "tasks.json",
  schedule: "schedule.json",
  memory: "memory.json",
  notifications: "notifications.json",
  metrics: "metrics.json",
};

function ensureDbFile(key: keyof StoreState) {
  const dbPath = path.join(DB_DIR, FILES[key]);
  if (!fs.existsSync(dbPath)) {
    fs.mkdirSync(DB_DIR, { recursive: true });
    const seedPath = path.join(SEED_DIR, FILES[key]);
    fs.copyFileSync(seedPath, dbPath);
  }
  return dbPath;
}

function loadState(): StoreState {
  const state = {} as StoreState;
  for (const key of Object.keys(FILES) as (keyof StoreState)[]) {
    const dbPath = ensureDbFile(key);
    state[key] = JSON.parse(fs.readFileSync(dbPath, "utf-8"));
  }
  return state;
}

function persist(state: StoreState) {
  for (const key of Object.keys(FILES) as (keyof StoreState)[]) {
    const dbPath = path.join(DB_DIR, FILES[key]);
    fs.writeFileSync(dbPath, JSON.stringify(state[key], null, 2) + "\n", "utf-8");
  }
}

declare global {
  var __aiCommandCentreFsState: StoreState | undefined;
}

export function getFsStore(): StoreEngine {
  if (!globalThis.__aiCommandCentreFsState) {
    globalThis.__aiCommandCentreFsState = loadState();
  }
  return new StoreEngine(globalThis.__aiCommandCentreFsState, persist);
}
