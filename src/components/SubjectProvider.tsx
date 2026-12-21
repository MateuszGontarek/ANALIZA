"use client";
import { createContext, useContext, useEffect } from "react";
import type { SubjectId } from "@/data/subjects";
import { LAST_SUBJECT } from "@/lib/keys";

const Ctx = createContext<SubjectId>("am1");

/** Aktualny przedmiot – od niego zależą linki i miejsce zapisu postępu. */
export const useSubject = () => useContext(Ctx);

export default function SubjectProvider({ id, remember = false, children }: { id: SubjectId; remember?: boolean; children: React.ReactNode }) {
  useEffect(() => {
    if (!remember) return;
    try {
      localStorage.setItem(LAST_SUBJECT, id);
    } catch {}
  }, [id, remember]);
  return <Ctx.Provider value={id}>{children}</Ctx.Provider>;
}
