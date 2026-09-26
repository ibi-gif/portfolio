import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Years elapsed since a given start year, floored, for real (non-invented) tenure stats. */
export function yearsSince(startYear: number): number {
  const now = new Date();
  const years = now.getFullYear() - startYear;
  return Math.max(years, 0);
}
