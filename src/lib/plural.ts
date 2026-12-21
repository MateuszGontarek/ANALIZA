/** Polska odmiana liczebnikowa: plural(93, "zadanie", "zadania", "zadań") → "93 zadania". */
export function plural(n: number, one: string, few: string, many: string): string {
  const d = n % 10;
  const h = n % 100;
  const form = n === 1 ? one : d >= 2 && d <= 4 && !(h >= 12 && h <= 14) ? few : many;
  return `${n} ${form}`;
}
