import React, { useState, useEffect } from "react";
import "./styles.css";

import MoodDonut from "./components/MoodDonut.jsx";
import MoodChart from "./components/MoodChart.jsx";
import WeeklyArea from "./components/WeeklyArea.jsx";
import EmpathyCard from "./components/EmpathyCard.jsx";
import { moodGlowClass } from "./utils.js";

export default function App() {
  const [input, setInput] = useState("");
  const [analysis, setAnalysis] = useState(null);
  const [history, setHistory] = useState([]);

  // --------------------------
  // ANALYZE FUNCTION (SAFE)
  // --------------------------
  async function analyzeInput() {
    if (!input.trim()) return;

    try {
      const res = await fetch("http://127.0.0.1:8000/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: input }),
      });

      const data = await res.json();

      // Normalize fields safely
      const mood =
        (data.mood || data.predicted_mood || "other").toLowerCase().trim();

      const confidence =
        typeof data.confidence === "number"
          ? data.confidence
          : Number(data.score || 0);

      const summary = data.summary || data.text || input;

      const entry = {
        mood,
        confidence,
        summary,
        time: new Date().toLocaleString(),
      };

      setAnalysis(entry);

      const updated = [entry, ...history];
      setHistory(updated);

      localStorage.setItem("moodHistory", JSON.stringify(updated));

      setInput("");
    } catch (e) {
      console.error("Analyze error:", e);
    }
  }

  // --------------------------
  // RESET INPUT
  // --------------------------
  function resetInput() {
    setInput("");
  }

  // --------------------------
  // LOAD HISTORY
  // --------------------------
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("moodHistory") || "[]");
    setHistory(stored.reverse());
  }, []);

  // --------------------------
  // CLEAR HISTORY
  // --------------------------
  function clearData() {
    localStorage.removeItem("moodHistory");
    setHistory([]);
  }

  return (
    <div className="vibrant-shell">
      {/* HEADER */}
      <header className="header">
        <div className="logo">
          <div className="logo-mark"></div>
          <div>
            <div className="logo-title">EmotionAware</div>
            <div className="header-sub">Calm • Reflect • Act</div>
          </div>
        </div>

        <button className="btn ghost" onClick={clearData}>
          Clear Data
        </button>
      </header>

      {/* GRID LAYOUT */}
      <div className="layout">
        {/* LEFT COLUMN */}
        <div className="col left">
          {/* INPUT CARD */}
          <div className="card input-card">
            <h3>How are you feeling right now?</h3>

            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Write one or two sentences…"
            />

            <div className="controls">
              <button className="btn primary" onClick={analyzeInput}>
                Analyze
              </button>
              <button className="btn ghost" onClick={resetInput}>
                Reset
              </button>
            </div>
          </div>

          {/* LATEST CARD */}
          <div className="card">
            <h4>Latest</h4>
            {analysis ? (
              <>
                <div className="meta-row">
                  <span className="label">Mood</span>
                  <span className={`pill ${moodGlowClass(analysis.mood)}`}>
                    {analysis.mood}
                  </span>
                </div>

                <div className="meta-row">
                  <span className="label">Confidence</span>
                  <span className="value">
                    {analysis.confidence.toFixed(2)}
                  </span>
                </div>

                <div className="summary">
                  Summary: {analysis.summary || "—"}
                </div>
              </>
            ) : (
              <div className="muted">Analyze a feeling to see details.</div>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div className="col right">
          {/* MOOD DISTRIBUTION */}
          <div className="card">
            <h4>Mood Distribution</h4>
            <MoodDonut history={history} />
          </div>

          {/* RECENT INTENSITY */}
          <div className="card">
            <h4>Recent Intensity</h4>
            <MoodChart history={history} />
          </div>

          {/* WEEKLY TREND */}
          <div className="card">
            <h4>Weekly Trend</h4>
            <WeeklyArea history={history} />
          </div>

          {/* HISTORY */}
          <div className="card">
            <h4>History</h4>

            {!history.length ? (
              <div className="muted">
                No moods yet — try analyzing a few feelings.
              </div>
            ) : (
              <ul className="history-list">
                {history.map((h, i) => (
                  <li key={i}>
                    <div>{h.summary}</div>
                    <small>{h.time}</small>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>

      <footer className="footer">
        Built with care • Privacy-first • Always improving
      </footer>
    </div>
  );
}
