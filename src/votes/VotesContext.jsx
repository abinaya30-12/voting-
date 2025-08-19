import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

const VotesContext = createContext(null);

const DEFAULT_CANDIDATES = [
  { id: "A", name: "Candidate A", votes: 0 },
  { id: "B", name: "Candidate B", votes: 0 },
  { id: "C", name: "Candidate C", votes: 0 },
];

const STORAGE_KEY = "v1:votes:candidates";

export function VotesProvider({ children }) {
  const [candidates, setCandidates] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : DEFAULT_CANDIDATES;
    } catch {
      return DEFAULT_CANDIDATES;
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(candidates));
  }, [candidates]);

  const vote = (id) => {
    setCandidates((prev) =>
      prev.map((c) => (c.id === id ? { ...c, votes: c.votes + 1 } : c))
    );
  };

  const reset = () => setCandidates(DEFAULT_CANDIDATES);

  const totalVotes = useMemo(
    () => candidates.reduce((sum, c) => sum + c.votes, 0),
    [candidates]
  );

  const leading = useMemo(() => {
    if (candidates.length === 0) return { label: "—", ids: [] };
    const max = Math.max(...candidates.map((c) => c.votes));
    const leaders = candidates.filter((c) => c.votes === max);
    if (max === 0) return { label: "No votes yet", ids: [] };
    if (leaders.length === 1) return { label: leaders[0].name, ids: [leaders[0].id] };
    const label = `Tie: ${leaders.map((l) => l.name).join(" & ")}`;
    return { label, ids: leaders.map((l) => l.id) };
  }, [candidates]);

  const value = {
    candidates,
    vote,
    reset,
    totalVotes,
    leading,
  };

  return <VotesContext.Provider value={value}>{children}</VotesContext.Provider>;
}

export function useVotes() {
  const ctx = useContext(VotesContext);
  if (!ctx) throw new Error("useVotes must be used within a VotesProvider");
  return ctx;
}
