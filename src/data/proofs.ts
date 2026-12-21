import type { SubjectId } from "./subjects";
import { WYMAGANE_DOWODY } from "./am1/wymagania";
import { ZAGADNIENIA } from "./elitm/wymagania";

export type RequiredEntry = { label: string; ref?: string; lecture?: number; note?: string };

export const REQUIRED: Record<SubjectId, RequiredEntry[]> = { am1: WYMAGANE_DOWODY, elitm: ZAGADNIENIA };
