import { useVotes } from "../votes/VotesContext.jsx";

export default function CandidateCard({ candidate }) {
  const { vote, leading } = useVotes();
  const isLeader = leading.ids.includes(candidate.id);

  return (
    <div
      style={{
        border: "1px solid #e5e7eb",
        borderRadius: 16,
        padding: "1rem",
        boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        gap: "1rem",
      }}
    >
      <div>
        <div style={{ fontSize: 18, fontWeight: 700 }}>
          {candidate.name} {isLeader ? "👑" : ""}
        </div>
        <div style={{ opacity: 0.7 }}>Votes: {candidate.votes}</div>
      </div>
      <button
        onClick={() => vote(candidate.id)}
        style={{
          padding: ".6rem 1rem",
          borderRadius: 12,
          border: "1px solid #ddd",
          cursor: "pointer",
          fontWeight: 600,
        }}
      >
        Vote
      </button>
    </div>
  );
}
