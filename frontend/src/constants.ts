export const APP_NAME = "Who is my granddaddy?";

export const GENERATION_LABELS: Record<number, string> = {
  0: "Person",
  1: "Children",
  2: "Grandchildren",
  3: "Great Grandchildren",
};

export function generationLabel(depth: number): string {
  return GENERATION_LABELS[depth] ?? `Generation ${depth + 1}`;
}
