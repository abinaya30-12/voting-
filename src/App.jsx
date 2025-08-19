import { Routes, Route } from "react-router-dom";
import VotePage from "./pages/VotePage.jsx";
import ResultsPage from "./pages/ResultsPage.jsx";
import NavBar from "./components/NavBar.jsx";

export default function App() {
  return (
    <div style={{ fontFamily: "system-ui, Arial, sans-serif", minHeight: "100vh" }}>
      <NavBar />
      <main style={{ maxWidth: 960, margin: "0 auto", padding: "1rem" }}>
        <Routes>
          <Route path="/" element={<VotePage />} />
          <Route path="/results" element={<ResultsPage />} />
        </Routes>
      </main>
      <footer style={{ textAlign: "center", padding: "1rem", opacity: 0.7 }}>
        Day 7 – React State • Events • Hooks • Router • Context
      </footer>
    </div>
  );
}
