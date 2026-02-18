import { type FormEvent } from "react";
import type { SearchBoxProps } from "../types";

export function SearchBox({
  value,
  onChange,
  onSearch,
  loading = false,
  placeholder = "e.g. ID0001",
  label = "Identity number",
}: SearchBoxProps) {
  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    onSearch();
  }

  return (
    <form onSubmit={handleSubmit} className="mb-6">
      <label
        htmlFor="identity-number"
        className="block text-sm font-medium text-ink-secondary mb-2"
      >
        {label}
      </label>
      <div className="flex gap-2 flex-wrap">
        <input
          id="identity-number"
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value.trim())}
          placeholder={placeholder}
          className="flex-1 min-w-50 px-3 py-2 border border-border-input rounded-input bg-surface text-ink placeholder-ink-muted focus:outline-none focus:ring-2 focus:ring-focus-ring focus:border-transparent shadow-card"
          disabled={loading}
        />
        <button
          type="submit"
          disabled={loading || !value}
          className="px-4 py-2 rounded-input font-medium text-white bg-primary hover:bg-primary-hover disabled:opacity-50 disabled:cursor-not-allowed shadow-card transition-colors"
        >
          {loading ? "Searching…" : "Search"}
        </button>
      </div>
    </form>
  );
}
