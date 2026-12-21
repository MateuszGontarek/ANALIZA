/** Pytania do treningu na stronie /wzory. q – pytanie, a – odpowiedź (markdown + LaTeX). */
export type DrillItem = { id: string; cat: "pochodne" | "pochodne-zlozone" | "calki" | "calki-odwracanie"; q: string; a: string };

export const DRILL_CATS: Record<DrillItem["cat"], string> = {
  pochodne: "Pochodne podstawowe",
  "pochodne-zlozone": "Pochodne złożeń",
  calki: "Całki podstawowe",
  "calki-odwracanie": "Całki – odwracanie z przekształceniem",
};

const d = (id: string, f: string, df: string): DrillItem => ({ id: `d-${id}`, cat: "pochodne", q: `$\\left(${f}\\right)'=\\ ?$`, a: `$${df}$` });
const dz = (id: string, f: string, df: string): DrillItem => ({ id: `dz-${id}`, cat: "pochodne-zlozone", q: `$\\left(${f}\\right)'=\\ ?$`, a: `$${df}$` });
const c = (id: string, f: string, F: string): DrillItem => ({ id: `c-${id}`, cat: "calki", q: `$\\displaystyle\\int ${f}\\,dx=\\ ?$`, a: `$\\displaystyle ${F}+C$` });
const co = (id: string, f: string, F: string, how: string): DrillItem => ({
  id: `co-${id}`,
  cat: "calki-odwracanie",
  q: `$\\displaystyle\\int ${f}\\,dx=\\ ?$`,
  a: `$\\displaystyle ${F}+C$\n\n${how}`,
});

export const DRILL: DrillItem[] = [
  d("ax", "a^x", "a^x\\ln a"),
  d("ex", "e^x", "e^x"),
  d("ln", "\\ln x", "\\frac1x"),
  d("loga", "\\log_a x", "\\frac{1}{x\\ln a}"),
  d("pow", "x^\\alpha", "\\alpha x^{\\alpha-1}"),
  d("sqrt", "\\sqrt x", "\\frac1{2\\sqrt x}"),
  d("inv", "\\frac1x", "-\\frac1{x^2}"),
  d("sin", "\\sin x", "\\cos x"),
  d("cos", "\\cos x", "-\\sin x"),
  d("tg", "\\operatorname{tg}x", "\\frac1{\\cos^2x}=1+\\operatorname{tg}^2x"),
  d("ctg", "\\operatorname{ctg}x", "-\\frac1{\\sin^2x}"),
  d("arcsin", "\\arcsin x", "\\frac1{\\sqrt{1-x^2}}"),
  d("arccos", "\\arccos x", "-\\frac1{\\sqrt{1-x^2}}"),
  d("arctg", "\\operatorname{arctg}x", "\\frac1{1+x^2}"),
  d("arcctg", "\\operatorname{arcctg}x", "-\\frac1{1+x^2}"),

  dz("2sin", "2^{\\sin x}", "2^{\\sin x}\\ln2\\cdot\\cos x"),
  dz("3x2", "3^{x^2}", "3^{x^2}\\ln3\\cdot2x"),
  dz("arcsin2x", "\\arcsin 2x", "\\frac{2}{\\sqrt{1-4x^2}}"),
  dz("arcsinx2", "\\arcsin\\frac x2", "\\frac{1}{\\sqrt{4-x^2}}"),
  dz("arctgx2", "\\operatorname{arctg}x^2", "\\frac{2x}{1+x^4}"),
  dz("arctg1x", "\\operatorname{arctg}\\frac1x", "-\\frac1{1+x^2}"),
  dz("arccossqrt", "\\arccos\\sqrt x", "-\\frac{1}{2\\sqrt x\\sqrt{1-x}}"),
  dz("lncos", "\\ln\\cos x", "-\\operatorname{tg}x"),
  dz("xx", "x^x", "x^x(\\ln x+1)"),
  dz("earctg", "e^{\\operatorname{arctg}x}", "\\frac{e^{\\operatorname{arctg}x}}{1+x^2}"),
  dz("log2", "\\log_2(x^2+1)", "\\frac{2x}{(x^2+1)\\ln2}"),
  dz("ctgx2", "\\operatorname{ctg}x^2", "-\\frac{2x}{\\sin^2x^2}"),
  dz("tg3x", "\\operatorname{tg}3x", "\\frac{3}{\\cos^23x}"),
  dz("sum", "\\arcsin x+\\arccos x", "0\\quad\\left(\\text{bo suma}=\\tfrac\\pi2\\right)"),

  c("pow", "x^\\alpha\\ (\\alpha\\ne-1)", "\\frac{x^{\\alpha+1}}{\\alpha+1}"),
  c("inv", "\\frac1x", "\\ln|x|"),
  c("ax", "a^x", "\\frac{a^x}{\\ln a}"),
  c("ex", "e^x", "e^x"),
  c("sin", "\\sin x", "-\\cos x"),
  c("cos", "\\cos x", "\\sin x"),
  c("cos2", "\\frac1{\\cos^2x}", "\\operatorname{tg}x"),
  c("sin2", "\\frac1{\\sin^2x}", "-\\operatorname{ctg}x"),
  c("atan", "\\frac1{1+x^2}", "\\operatorname{arctg}x"),
  c("asin", "\\frac1{\\sqrt{1-x^2}}", "\\arcsin x"),
  c("acos", "\\frac{-1}{\\sqrt{1-x^2}}", "\\arccos x"),
  c("tg", "\\operatorname{tg}x", "-\\ln|\\cos x|"),
  c("ctg", "\\operatorname{ctg}x", "\\ln|\\sin x|"),

  co("4x2", "\\frac{1}{4+x^2}", "\\frac12\\operatorname{arctg}\\frac x2", "Wzór $\\int\\frac{dx}{a^2+x^2}=\\frac1a\\operatorname{arctg}\\frac xa$, $a=2$."),
  co("9x2", "\\frac{1}{\\sqrt{9-x^2}}", "\\arcsin\\frac x3", "Wzór $\\int\\frac{dx}{\\sqrt{a^2-x^2}}=\\arcsin\\frac xa$, $a=3$."),
  co("19x2", "\\frac{1}{1+9x^2}", "\\frac13\\operatorname{arctg}3x", "Podstawienie liniowe $t=3x$."),
  co("14x2", "\\frac{1}{\\sqrt{1-4x^2}}", "\\frac12\\arcsin 2x", "Podstawienie liniowe $t=2x$."),
  co("94x2", "\\frac{1}{9+4x^2}", "\\frac16\\operatorname{arctg}\\frac{2x}3", "$9+4x^2=9\\left(1+\\left(\\frac{2x}3\\right)^2\\right)$."),
  co("2x2", "\\frac{1}{\\sqrt{2-x^2}}", "\\arcsin\\frac{x}{\\sqrt2}", "$a=\\sqrt2$."),
  co("23x", "2^{3x}", "\\frac{2^{3x}}{3\\ln2}", "$\\int a^x=\\frac{a^x}{\\ln a}$ i podstawienie liniowe."),
  co("emx", "e^{-x}", "-e^{-x}", "Podstawienie liniowe, $a=-1$."),
  co("cos5x", "\\cos5x", "\\frac15\\sin5x", "Podstawienie liniowe."),
  co("cos22x", "\\frac{1}{\\cos^22x}", "\\frac12\\operatorname{tg}2x", "Podstawienie liniowe."),
  co("x1x4", "\\frac{x}{1+x^4}", "\\frac12\\operatorname{arctg}x^2", "$g=x^2$, $g'=2x$: $\\frac12\\int\\frac{g'}{1+g^2}$."),
  co("x1x2", "\\frac{x}{1+x^2}", "\\frac12\\ln(1+x^2)", "$\\int\\frac{f'}{f}=\\ln|f|$, $f=1+x^2$."),
  co("trojmian", "\\frac{1}{x^2+2x+5}", "\\frac12\\operatorname{arctg}\\frac{x+1}2", "$x^2+2x+5=(x+1)^2+4$."),
  co("pierw", "\\frac{1}{\\sqrt{4x-x^2}}", "\\arcsin\\frac{x-2}2", "$4x-x^2=4-(x-2)^2$."),
  co("ex1e2x", "\\frac{e^x}{1+e^{2x}}", "\\operatorname{arctg}e^x", "$g=e^x$, $g'=e^x$."),
  co("cos1sin2", "\\frac{\\cos x}{1+\\sin^2x}", "\\operatorname{arctg}(\\sin x)", "$g=\\sin x$."),
  co("lnasin", "\\frac{1}{x\\sqrt{1-\\ln^2x}}", "\\arcsin(\\ln x)", "$g=\\ln x$, $g'=\\frac1x$."),
  co("arctgln", "\\frac{1}{(1+x^2)\\operatorname{arctg}x}", "\\ln|\\operatorname{arctg}x|", "$\\int\\frac{f'}{f}$, $f=\\operatorname{arctg}x$."),
  co("x2ex3", "x^2e^{x^3}", "\\frac13e^{x^3}", "$g=x^3$, $g'=3x^2$."),
];
