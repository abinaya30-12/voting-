import CandidateCard from "../components/CandidateCard.jsx";
import { useVotes } from "../votes/VotesContext.jsx";

export default function VotePage() {
  const { candidates, totalVotes, leading, reset } = useVotes();

  return (
    <section style={{ display: "grid", gap: "1rem" }}>
      <h1 style={{ fontSize: 28, fontWeight: 800 }}>Voting Page</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "1rem",
        }}
      >
        {candidates.map((c) => (
          <CandidateCard key={c.id} candidate={c} />
        ))}
      </div>

      <div
        style={{
          marginTop: "0.5rem",
          padding: "1rem",
          border: "1px dashed #e5e7eb",
          borderRadius: 16,
        }}
      >
        <div style={{ marginBottom: ".5rem", fontWeight: 700 }}>
          Summary
        </div>
        <div>
          Total Votes: <strong>{totalVotes}</strong> &nbsp;|&nbsp; Leading:{" "}
          <strong>{leading.label}</strong>
        </div>
        <button
          onClick={reset}
          style={{
            marginTop: ".75rem",
            padding: ".5rem .9rem",
            borderRadius: 12,
            border: "1px solid #ef4444",
            color: "#ef4444",
            background: "transparent",
            cursor: "pointer",
          }}
          title="Clear all votes"
        >
          Reset Votes
        </button>
      </div>
    </section>
  );
}
