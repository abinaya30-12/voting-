import { useVotes } from "../votes/VotesContext.jsx";

function percent(part, whole) {
  return whole === 0 ? 0 : Math.round((part / whole) * 100);
}

export default function ResultsPage() {
  const { candidates, totalVotes, leading } = useVotes();

  return (
    <section style={{ display: "grid", gap: "1rem" }}>
      <h1 style={{ fontSize: 28, fontWeight: 800 }}>Results</h1>

      <div style={{ fontSize: 16, opacity: 0.85 }}>
        Total Votes: <strong>{totalVotes}</strong> &nbsp;|&nbsp; Leading:{" "}
        <strong>{leading.label}</strong>
      </div>

      <div style={{ display: "grid", gap: ".75rem" }}>
        {candidates.map((c) => (
          <div
            key={c.id}
            style={{
              border: "1px solid #e5e7eb",
              borderRadius: 12,
              padding: ".75rem",
            }}
          >
            <div
              style={{ display: "flex", justifyContent: "space-between", marginBottom: ".4rem" }}
            >
              <div style={{ fontWeight: 700 }}>{c.name}</div>
              <div>
                {c.votes} vote{c.votes !== 1 ? "s" : ""} (
                {percent(c.votes, totalVotes)}%)
              </div>
            </div>

            {/* Progress bar */}
            <div
              style={{
                background: "#f3f4f6",
                height: 10,
                borderRadius: 999,
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: `${percent(c.votes, totalVotes)}%`,
                  height: "100%",
                  background: "#111827",
                }}
              />
            </div>
          </div>
        ))}
      </div>

      <p style={{ opacity: 0.7 }}>
        Tip: Leading shows “Tie” when multiple candidates have equal top votes.
      </p>
    </section>
  );
}
