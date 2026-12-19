import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkMath from "remark-math";
import remarkGfm from "remark-gfm";
import remarkDirective from "remark-directive";
import remarkRehype from "remark-rehype";
import rehypeKatex from "rehype-katex";
import rehypeStringify from "rehype-stringify";
import { visit } from "unist-util-visit";
import type { Root, RootContent } from "mdast";

/** Kinds of container blocks available in the content files. */
export const BLOCK_LABELS: Record<string, string> = {
  def: "Definicja",
  tw: "Twierdzenie",
  lemat: "Lemat",
  wniosek: "Wniosek",
  fakt: "Fakt",
  uwaga: "Uwaga",
  przyklad: "Przykład",
  dowod: "Dowód",
  wskazowka: "Wskazówka",
  rozwiazanie: "Rozwiązanie",
  odpowiedz: "Odpowiedź",
  zadanie: "Zadanie",
  pytanie: "Pytanie",
  metoda: "Metoda",
};

/** Blocks rendered collapsed (<details>). */
const COLLAPSIBLE = new Set(["dowod", "wskazowka", "rozwiazanie", "odpowiedz"]);

type DirectiveNode = {
  type: "containerDirective" | "leafDirective" | "textDirective";
  name: string;
  attributes?: Record<string, string | null | undefined> | null;
  children: RootContent[];
  data?: Record<string, unknown>;
};

function directivesToHtml() {
  return (tree: Root) => {
    visit(tree, (node) => {
      const n = node as unknown as DirectiveNode;
      if (n.type !== "containerDirective") return;
      const kind = n.name;
      const attrs = n.attributes ?? {};
      const label = BLOCK_LABELS[kind] ?? kind;
      const title = attrs.title ?? "";
      const name = attrs.name ? ` (${attrs.name})` : "";
      const required = attrs.required !== undefined && attrs.required !== null;
      const heading = `${title || label}${name}`;
      const collapsible = COLLAPSIBLE.has(kind);
      const data = (n.data ??= {});
      data.hName = collapsible ? "details" : "section";
      data.hProperties = {
        id: attrs.id,
        className: ["block", `block-${kind}`, required ? "block-required" : ""].filter(Boolean),
        "data-kind": kind,
      };
      const headNode = {
        type: "paragraph",
        data: {
          hName: collapsible ? "summary" : "div",
          hProperties: { className: ["block-head"] },
        },
        children: [
          {
            type: "strong",
            children: [{ type: "text", value: collapsible && !title ? label : heading }],
          },
          ...(required
            ? [
                {
                  type: "emphasis",
                  data: { hName: "span", hProperties: { className: ["badge-required"] } },
                  children: [{ type: "text", value: "dowód wymagany" }],
                },
              ]
            : []),
        ],
      } as unknown as RootContent;
      n.children = [
        headNode,
        {
          type: "blockquote",
          data: { hName: "div", hProperties: { className: ["block-body"] } },
          children: n.children,
        } as unknown as RootContent,
      ];
    });
  };
}

const processor = unified()
  .use(remarkParse)
  .use(remarkGfm)
  .use(remarkMath)
  .use(remarkDirective)
  .use(directivesToHtml)
  .use(remarkRehype)
  .use(rehypeKatex, { strict: false, throwOnError: false })
  .use(rehypeStringify);

const parser = unified().use(remarkParse).use(remarkGfm).use(remarkMath).use(remarkDirective);

export function parseMd(md: string): Root {
  return parser.parse(md) as Root;
}

/** Render an mdast subtree (list of nodes) to HTML. */
export function renderNodes(nodes: RootContent[]): string {
  const root: Root = { type: "root", children: structuredClone(nodes) };
  const hast = processor.runSync(root);
  return String(processor.stringify(hast as never));
}

export function renderMd(md: string): string {
  return String(processor.processSync(md));
}

export type Directive = {
  kind: string;
  id?: string;
  title?: string;
  name?: string;
  attrs: Record<string, string>;
  node: RootContent;
  children: RootContent[];
};

export function asDirective(node: RootContent): Directive | null {
  const n = node as unknown as DirectiveNode;
  if (n.type !== "containerDirective") return null;
  const attrs: Record<string, string> = {};
  for (const [k, v] of Object.entries(n.attributes ?? {})) attrs[k] = v ?? "";
  return {
    kind: n.name,
    id: attrs.id || undefined,
    title: attrs.title || undefined,
    name: attrs.name || undefined,
    attrs,
    node,
    children: n.children,
  };
}

/** Plain text of a node (for search / labels). */
export function plainText(node: unknown): string {
  const n = node as { value?: string; children?: unknown[] };
  if (typeof n.value === "string") return n.value;
  return (n.children ?? []).map(plainText).join(" ");
}
