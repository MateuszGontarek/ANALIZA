import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type { RootContent } from "mdast";
import type { SubjectId } from "@/data/subjects";
import { asDirective, parseMd, renderMd as renderMdRaw, renderNodes as renderNodesRaw, BLOCK_LABELS } from "./markdown";

const ROOT = path.join(process.cwd(), "content");

/** Linki w treści są względem przedmiotu: /wyklady/02 → /am1/wyklady/02. */
const localize = (subject: SubjectId, html: string) => html.replaceAll('href="/', `href="/${subject}/`);
const renderers = (subject: SubjectId) => ({
  renderMd: (md: string) => localize(subject, renderMdRaw(md)),
  renderNodes: (nodes: RootContent[]) => localize(subject, renderNodesRaw(nodes)),
});

/**
 * Renderowanie wszystkich zadań KaTeX-em trwa sekundy, a potrzebuje ich prawie każda strona –
 * w buildzie liczymy raz na proces. W trybie dev bez pamięci, żeby zmiany w content/ były od razu widoczne.
 */
function memo<T>(fn: (subject: SubjectId) => T): (subject: SubjectId) => T {
  if (process.env.NODE_ENV !== "production") return fn;
  const done = new Map<SubjectId, T>();
  return (subject) => {
    if (!done.has(subject)) done.set(subject, fn(subject));
    return done.get(subject)!;
  };
}

function readDir(subject: SubjectId, sub: string) {
  const dir = path.join(ROOT, subject, sub);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .sort()
    .map((f) => {
      const raw = fs.readFileSync(path.join(dir, f), "utf8");
      const { data, content } = matter(raw);
      return { slug: f.replace(/\.md$/, ""), data, content };
    });
}

/* ------------------------------------------------------------------ */
/* Wykłady                                                             */
/* ------------------------------------------------------------------ */

export type LectureMeta = {
  slug: string;
  number: number;
  title: string;
  status: "gotowy" | "planowany" | "uzupelnienie";
  topics: string[];
  summary?: string;
};

export type Lecture = LectureMeta & { html: string };

export type Card = {
  id: string;
  lecture: number;
  kind: string;
  kindLabel: string;
  title: string;
  front: string; // HTML
  back: string; // HTML
  proof?: string; // HTML of attached proof
  required?: boolean;
};

function lectureMeta(slug: string, data: Record<string, unknown>): LectureMeta {
  return {
    slug,
    number: Number(data.number),
    title: String(data.title ?? ""),
    status: (data.status as LectureMeta["status"]) ?? "gotowy",
    topics: (data.topics as string[]) ?? [],
    summary: data.summary as string | undefined,
  };
}

export function getLectures(subject: SubjectId): LectureMeta[] {
  return readDir(subject, "wyklady")
    .map((f) => lectureMeta(f.slug, f.data))
    .sort((a, b) => a.number - b.number);
}

export function getLecture(subject: SubjectId, slug: string): Lecture | null {
  const f = readDir(subject, "wyklady").find((x) => x.slug === slug);
  if (!f) return null;
  return { ...lectureMeta(f.slug, f.data), html: renderers(subject).renderMd(f.content) };
}

const CARD_KINDS = new Set(["def", "tw", "lemat", "wniosek", "fakt"]);

export const getCards = memo((subject: SubjectId): Card[] => {
  const { renderMd, renderNodes } = renderers(subject);
  const cards: Card[] = [];
  for (const f of readDir(subject, "wyklady")) {
    const meta = lectureMeta(f.slug, f.data);
    if (meta.status === "planowany") continue;
    const tree = parseMd(f.content);
    const nodes = tree.children;
    nodes.forEach((node, i) => {
      const d = asDirective(node);
      if (!d || !CARD_KINDS.has(d.kind)) return;
      const next = nodes[i + 1] ? asDirective(nodes[i + 1]) : null;
      const proof = next && next.kind === "dowod" ? next : null;
      const kindLabel = BLOCK_LABELS[d.kind];
      const title = [d.title ?? kindLabel, d.name ? `(${d.name})` : ""].filter(Boolean).join(" ");
      const question = d.attrs.q; // custom flashcard prompt
      cards.push({
        id: d.id ?? `${meta.number}-${i}`,
        lecture: meta.number,
        kind: d.kind,
        kindLabel,
        title,
        front: question ? renderMd(question) : `<p>${escapeHtml(title)}</p>`,
        back: renderNodes(d.children as RootContent[]),
        proof: proof ? renderNodes(proof.children as RootContent[]) : undefined,
        required: proof ? proof.attrs.required !== undefined : false,
      });
    });
  }
  return cards;
});

/* ------------------------------------------------------------------ */
/* Zadania i pytania teoretyczne                                       */
/* ------------------------------------------------------------------ */

export type ItemSetMeta = {
  slug: string;
  title: string;
  source: string;
  kind: string; // egzamin | zestaw | kolokwium
  year?: string;
  note?: string;
  count: number;
};

export type Item = {
  id: string;
  set: string;
  setTitle: string;
  title: string;
  topics: string[];
  lectures: number[];
  statement: string; // HTML
  parts: { kind: string; label: string; html: string }[]; // hints, solution, answer
  /** Powtórka pytania z innego zestawu (ten sam id = wspólny postęp). */
  repeat?: boolean;
};

/**
 * `ref="zestaw--id"` przy zadaniu/pytaniu wstawia treść i odpowiedź z innego zestawu,
 * żeby powtarzające się pytania były opisane tylko raz.
 */
function readItems(subject: SubjectId, sub: "zadania" | "teoria", blockName: string) {
  const { renderNodes } = renderers(subject);
  const refs = new Map<Item, string>();
  const sets: ItemSetMeta[] = [];
  const items: Item[] = [];
  for (const f of readDir(subject, sub)) {
    const tree = parseMd(f.content);
    const setTitle = String(f.data.title ?? f.slug);
    let count = 0;
    let idx = 0;
    for (const node of tree.children) {
      const d = asDirective(node);
      if (!d || d.kind !== blockName) continue;
      idx += 1;
      count += 1;
      const statementNodes: RootContent[] = [];
      const parts: Item["parts"] = [];
      let hintNo = 0;
      for (const child of d.children as RootContent[]) {
        const c = asDirective(child);
        if (c && ["wskazowka", "rozwiazanie", "odpowiedz"].includes(c.kind)) {
          if (c.kind === "wskazowka") hintNo += 1;
          const label =
            c.title ??
            (c.kind === "wskazowka" ? `Wskazówka ${hintNo}` : BLOCK_LABELS[c.kind]);
          parts.push({ kind: c.kind, label, html: renderNodes(c.children as RootContent[]) });
        } else statementNodes.push(child);
      }
      const item: Item = {
        id: `${f.slug}--${d.id ?? idx}`,
        set: f.slug,
        setTitle,
        title: d.title ?? `${BLOCK_LABELS[blockName]} ${idx}`,
        topics: (d.attrs.topics ?? "").split(",").map((s) => s.trim()).filter(Boolean),
        lectures: (d.attrs.lectures ?? "").split(",").map((s) => Number(s.trim())).filter(Boolean),
        statement: renderNodes(statementNodes),
        parts,
      };
      if (d.attrs.ref) refs.set(item, d.attrs.ref);
      items.push(item);
    }
    sets.push({
      slug: f.slug,
      title: setTitle,
      source: String(f.data.source ?? ""),
      kind: String(f.data.kind ?? "egzamin"),
      year: f.data.year ? String(f.data.year) : undefined,
      note: f.data.note ? String(f.data.note) : undefined,
      count,
    });
  }
  const byId = new Map(items.filter((i) => !refs.has(i)).map((i) => [i.id, i]));
  for (const [item, ref] of refs) {
    const src = byId.get(ref);
    if (!src) throw new Error(`${subject}/${sub}/${item.set}: nieznane ref="${ref}"`);
    const { set, setTitle, title } = item;
    // treść własna (jeśli jest) to dopisek o różnicach w tej wersji
    Object.assign(item, src, { set, setTitle, title, statement: src.statement + item.statement, repeat: true });
  }
  return { sets, items };
}

export const getTasks = memo((subject) => readItems(subject, "zadania", "zadanie"));
export const getTheory = memo((subject) => readItems(subject, "teoria", "pytanie"));
export const unique = (items: Item[]) => items.filter((i) => !i.repeat);

export function getPage(subject: SubjectId, name: string): { title: string; html: string } | null {
  const p = path.join(ROOT, subject, `${name}.md`);
  if (!fs.existsSync(p)) return null;
  const { data, content } = matter(fs.readFileSync(p, "utf8"));
  return { title: String(data.title ?? name), html: renderers(subject).renderMd(content) };
}

export const TOPICS: Record<SubjectId, Record<string, string>> = {
  am1: {
    funkcje: "Funkcje, funkcje odwrotne i cyklometryczne",
    kresy: "Kresy i liczby rzeczywiste",
    indukcja: "Indukcja",
    ciagi: "Granice ciągów",
    szeregi: "Ciągi rekurencyjne / monotoniczne",
    granice: "Granice funkcji",
    ciaglosc: "Ciągłość",
    pochodne: "Pochodne",
    lhospital: "Reguła de l'Hospitala",
    taylor: "Wzór Taylora",
    ekstrema: "Ekstrema i monotoniczność",
    wypuklosc: "Wypukłość i przegięcia",
    badanie: "Badanie przebiegu funkcji",
    nierownosci: "Nierówności (Lagrange, monotoniczność)",
    calki: "Całki",
    inne: "Inne",
  },
  elitm: {
    zdania: "Rachunek zdań i tautologie",
    kwantyfikatory: "Kwantyfikatory i formalizacja zdań",
    zbiory: "Działania na zbiorach",
    rodziny: "Sumy i przecięcia rodzin",
    relacje: "Relacje i ich własności",
    rownowaznosc: "Relacje równoważności i klasy",
    funkcje: "Funkcje: iniekcje, surjekcje, odwrotne",
    obrazy: "Obrazy i przeciwobrazy",
    produkty: "Produkty i funkcje charakterystyczne",
    porzadki: "Częściowe porządki",
    dobre: "Porządki liniowe, leksykograficzne i dobre",
    moce: "Moce zbiorów",
    indukcja: "Indukcja i liczby naturalne",
  },
};

function escapeHtml(s: string) {
  return s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);
}
