"use client";
import { useStoredSet } from "@/lib/storage";

export default function DoneToggle({ store, id, label = "Opanowane", doneLabel }: { store: string; id: string; label?: string; doneLabel?: string }) {
  const s = useStoredSet(store);
  const on = s.has(id);
  return (
    <button
      onClick={() => s.set(id, !on)}
      className={`no-print inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-sm transition ${
        on ? "border-ok bg-ok/10 font-medium text-ok" : "border-line text-muted hover:text-fg"
      }`}
      aria-pressed={on}
    >
      <span aria-hidden>{on ? "✓" : "○"}</span> {on ? (doneLabel ?? label) : label}
    </button>
  );
}

export function DoneDot({ store, id }: { store: string; id: string }) {
  const s = useStoredSet(store);
  return s.has(id) ? <span className="text-ok" title="Oznaczone jako zrobione">✓</span> : null;
}
