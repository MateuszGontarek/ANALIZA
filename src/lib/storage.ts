"use client";

export { KEYS } from "./keys";
import { useCallback, useSyncExternalStore } from "react";
import { useSubject } from "@/components/SubjectProvider";

const listeners = new Set<() => void>();
const cache = new Map<string, string[]>();

function read(key: string): string[] {
  if (cache.has(key)) return cache.get(key)!;
  let v: string[] = [];
  try {
    v = JSON.parse(localStorage.getItem(key) ?? "[]");
  } catch {}
  cache.set(key, v);
  return v;
}

const EMPTY: string[] = [];

/** A persisted set of ids (e.g. completed lectures, known cards), kept separately for each subject. */
export function useStoredSet(name: string) {
  const key = `${useSubject()}:${name}`;
  const items = useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => read(key),
    () => EMPTY,
  );
  const set = useCallback(
    (id: string, on: boolean) => {
      const cur = new Set(read(key));
      if (on) cur.add(id);
      else cur.delete(id);
      const arr = [...cur];
      cache.set(key, arr);
      localStorage.setItem(key, JSON.stringify(arr));
      listeners.forEach((l) => l());
    },
    [key],
  );
  const reset = useCallback(() => {
    cache.set(key, []);
    localStorage.removeItem(key);
    listeners.forEach((l) => l());
  }, [key]);
  return { items, has: (id: string) => items.includes(id), set, reset };
}

