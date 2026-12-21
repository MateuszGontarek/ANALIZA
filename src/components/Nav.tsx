"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import type { Subject } from "@/data/subjects";

export default function Nav({ subject }: { subject: Subject }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const home = `/${subject.id}`;
  const links = [
    { href: home, label: "Start" },
    { href: `${home}/wyklady`, label: "Wykłady" },
    { href: `${home}/dowody`, label: subject.nav.dowody },
    { href: `${home}/fiszki`, label: "Fiszki" },
    { href: `${home}/teoria`, label: "Teoria" },
    { href: `${home}/zadania`, label: "Zadania" },
    { href: `${home}/wzory`, label: subject.nav.wzory },
    { href: `${home}/metody`, label: "Ściąga" },
    { href: `${home}/egzamin`, label: "Egzamin próbny" },
  ];
  const active = (h: string) => (h === home ? path === home : path.startsWith(h));
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-bg/90 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center gap-2 px-4 py-2.5 sm:px-6">
        <Link href={home} className="font-bold tracking-tight">
          <span className="text-accent">{subject.icon}</span> {subject.short}
        </Link>
        <Link href="/" className="mr-1 whitespace-nowrap rounded-md border border-line px-2 py-1 text-xs text-muted hover:border-accent/50 hover:text-fg">
          <span aria-hidden>⇄</span> Zmień<span className="sr-only sm:not-sr-only"> przedmiot</span>
        </Link>
        <nav className="hidden lg:flex">
          {links.slice(1).map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`whitespace-nowrap rounded-md px-2 py-1.5 text-sm ${active(l.href) ? "bg-accent-soft font-semibold text-accent" : "text-muted hover:text-fg"}`}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <button className="ml-auto rounded-md border border-line px-3 py-1 text-sm lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open}>
          Menu
        </button>
      </div>
      {open && (
        <nav className="flex flex-col border-t border-line px-4 py-2 lg:hidden">
          {links.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className={`py-2 ${active(l.href) ? "font-semibold text-accent" : ""}`}>
              {l.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
