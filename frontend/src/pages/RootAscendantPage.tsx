import { useState } from "react";
import { toast } from "sonner";
import { getRootAscendant } from "../api/client";
import type { Person } from "../types";
import { SearchBox } from "../components/SearchBox";
import { PersonDetailCard } from "../components/PersonDetailCard";

export function RootAscendantPage() {
  const [identityNumber, setIdentityNumber] = useState("");
  const [person, setPerson] = useState<Person | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSearch() {
    if (!identityNumber.trim()) return;
    setLoading(true);
    try {
      const data = await getRootAscendant(identityNumber.trim());
      setPerson(data);
      toast.success("Root ascendant found.");
    } catch (e) {
      setPerson(null);
      toast.error(e instanceof Error ? e.message : "Search failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <h2 className="text-2xl font-semibold text-ink mb-2">Root Ascendant</h2>
      <p className="text-ink-muted mb-6">
        Enter an identity number to find the root ascendant in that person’s
        lineage.
      </p>

      <SearchBox
        value={identityNumber}
        onChange={setIdentityNumber}
        onSearch={handleSearch}
        loading={loading}
        placeholder="e.g. ID0001"
      />

      {person && <PersonDetailCard person={person} />}
    </div>
  );
}
