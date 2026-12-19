import type { Metadata } from "next";
import "katex/dist/katex.min.css";
import "./globals.css";
import Nav from "@/components/Nav";

export const metadata: Metadata = {
  title: { default: "Analiza Matematyczna I – nauka do egzaminu", template: "%s · AM1" },
  description: "Wykłady, dowody, fiszki, pytania teoretyczne i zadania z egzaminów z Analizy Matematycznej I (MiNI PW).",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pl">
      <body className="min-h-screen">
        <Nav />
        <main className="mx-auto max-w-4xl px-4 pb-24 pt-6 sm:px-6">{children}</main>
      </body>
    </html>
  );
}
