import type { PersonDetailCardProps } from "../types";
import { formatDate } from "../utils/formatDate";

export function PersonDetailCard({ person, title = "Root ascendant" }: PersonDetailCardProps) {
  return (
    <div className="mt-6 rounded-card border border-border bg-surface p-6 shadow-card max-w-md">
      <h3 className="text-lg font-medium text-ink mb-3">{title}</h3>
      <dl className="space-y-2 text-sm">
        <div>
          <dt className="text-ink-muted">Name</dt>
          <dd className="font-medium text-ink">
            {person.name} {person.surname}
          </dd>
        </div>
        <div>
          <dt className="text-ink-muted">Identity number</dt>
          <dd className="font-medium text-ink">{person.identity_number}</dd>
        </div>
        <div>
          <dt className="text-ink-muted">Birth date</dt>
          <dd className="font-medium text-ink">{formatDate(person.birth_date)}</dd>
        </div>
      </dl>
    </div>
  );
}
