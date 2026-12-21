import type { Metadata } from "next";
import "katex/dist/katex.min.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nauka do egzaminu – Analiza i ELiTM",
  description: "Wykłady, dowody, fiszki, pytania teoretyczne i zadania z egzaminów: Analiza Matematyczna I oraz Elementy logiki i teorii mnogości (MiNI PW).",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pl">
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
