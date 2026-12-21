"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const LINKS = [
  { href: "/", label: "Start" },
  { href: "/wyklady", label: "Wykłady" },
  { href: "/dowody", label: "Dowody" },
  { href: "/fiszki", label: "Fiszki" },
  { href: "/teoria", label: "Teoria" },
  { href: "/zadania", label: "Zadania" },
  { href: "/wzory", label: "Wzory" },
  { href: "/metody", label: "Ściąga" },
  { href: "/egzamin", label: "Egzamin próbny" },
];

export default function Nav() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const active = (h: string) => (h === "/" ? path === "/" : path.startsWith(h));
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-bg/90 backdrop-blur">
      <div className="mx-auto flex max-w-4xl items-center gap-3 px-4 py-2.5 sm:px-6">
        <Link href="/" className="mr-2 font-bold tracking-tight">
          <span className="text-accent">∫</span> AM1
        </Link>
        <nav className="hidden flex-wrap gap-1 md:flex">
          {LINKS.slice(1).map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`rounded-md px-2.5 py-1.5 text-sm ${active(l.href) ? "bg-accent-soft font-semibold text-accent" : "text-muted hover:text-fg"}`}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <button className="ml-auto rounded-md border border-line px-3 py-1 text-sm md:hidden" onClick={() => setOpen(!open)} aria-expanded={open}>
          Menu
        </button>
      </div>
      {open && (
        <nav className="flex flex-col border-t border-line px-4 py-2 md:hidden">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className={`py-2 ${active(l.href) ? "font-semibold text-accent" : ""}`}>
              {l.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
