import Link from "next/link";

export function PageHead({ title, children, back }: { title: string; children?: React.ReactNode; back?: { href: string; label: string } }) {
  return (
    <div className="mb-6">
      {back && (
        <Link href={back.href} className="text-sm text-muted hover:text-fg">
          ← {back.label}
        </Link>
      )}
      <h1 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">{title}</h1>
      {children && <div className="mt-2 text-muted">{children}</div>}
    </div>
  );
}

export function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`rounded-xl border border-line bg-panel p-4 ${className}`}>{children}</div>;
}

export function Pill({ children, tone = "muted" }: { children: React.ReactNode; tone?: "muted" | "accent" | "warn" }) {
  const t =
    tone === "accent" ? "bg-accent-soft text-accent" : tone === "warn" ? "bg-amber-500/15 text-amber-700 dark:text-amber-300" : "bg-line/60 text-muted";
  return <span className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium ${t}`}>{children}</span>;
}

export function LectureBadge({ status }: { status: string }) {
  if (status === "gotowy") return null;
  return (
    <span className="shrink-0 rounded-full bg-amber-500/15 px-2 text-xs text-amber-700 dark:text-amber-300">{status === "planowany" ? "wkrótce" : "uzupełnienie"}</span>
  );
}

export function Disclaimer() {
  return (
    <p className="rounded-lg border border-amber-500/40 bg-amber-500/10 px-3 py-2 text-sm">
      ⚠️ Rozwiązania i odpowiedzi przygotowane samodzielnie (nie są oficjalnymi rozwiązaniami prowadzącego). Wyniki liczbowe zostały sprawdzone, ale w razie wątpliwości porównaj z wykładem.
    </p>
  );
}
