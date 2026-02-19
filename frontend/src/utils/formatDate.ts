export function formatDate(d: string | null): string {
  if (!d) return "—";
  try {
    const date = new Date(d);
    if (Number.isNaN(date.getTime())) return d;
    return date.toLocaleDateString();
  } catch {
    return d;
  }
}
