import { Link, useLocation } from "react-router-dom";
import { useVotes } from "../votes/VotesContext.jsx";

export default function NavBar() {
  const { totalVotes, leading } = useVotes();
  const { pathname } = useLocation();

  const linkStyle = (active) => ({
    padding: ".5rem .9rem",
    borderRadius: 12,
    textDecoration: "none",
    fontWeight: 700,
    color: active ? "white" : "#111827",
    background: active ? "#111827" : "transparent",
    border: "1px solid #e5e7eb",
  });

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        backdropFilter: "blur(8px)",
        background: "rgba(255,255,255,0.8)",
        borderBottom: "1px solid #e5e7eb",
        zIndex: 10,
      }}
    >
      <nav
        style={{
          maxWidth: 960,
          margin: "0 auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: ".75rem",
          padding: ".75rem 1rem",
        }}
      >
        <div style={{ display: "flex", gap: ".5rem" }}>
          <Link to="/" style={linkStyle(pathname === "/")}>Vote</Link>
          <Link to="/results" style={linkStyle(pathname === "/results")}>Results</Link>
        </div>

        <div style={{ fontSize: 14, opacity: 0.9 }}>
          Total: <strong>{totalVotes}</strong> &nbsp;|&nbsp; Leading:&nbsp;
          <strong>{leading.label}</strong>
        </div>
      </nav>
    </header>
  );
}
