// frontend/src/components/EmpathyCard.jsx
import React from "react";

export default function EmpathyCard({ mood }) {
  if (!mood) {
    return (
      <div className="card">
        <h4>Suggestions</h4>
        <div className="muted">Analyze a feeling to get helpful guidance.</div>
      </div>
    );
  }

  const suggestions = {
    happy: [
      "Write one thing you're grateful for.",
      "Take a moment to appreciate how you feel.",
      "Share your happiness with someone."
    ],
    sad: [
      "Take a slow deep breath — inhale 4s, exhale 6s.",
      "Write one supportive sentence to yourself.",
      "Listen to a calming song."
    ],
    stress: [
      "Relax your shoulders right now.",
      "Take one slow breath — it helps more than you think.",
      "Stand up and stretch for 10 seconds."
    ],
    anger: [
      "Pause — unclench your jaw & hands.",
      "Take 10 seconds before reacting.",
      "Try slow breathing (4–4–6)."
    ],
    calm: [
      "Enjoy this moment — you're doing great.",
      "Write one thing that keeps you grounded.",
      "Take a gentle stretch."
    ],
    neutral: [
      "Take a short sip of water.",
      "Name one thing you want to do today.",
      "Notice how your body feels right now."
    ],
    unknown: [
      "Take one breath — slowly.",
      "Observe what you're feeling without judging it.",
      "Write one small thought that comes to mind."
    ]
  };

  const microGoal = {
    happy: "Capture this good moment in one sentence.",
    sad: "Write one comforting line to yourself.",
    stress: "Take a 20-second breathing pause.",
    anger: "Step away for a 10-second reset.",
    calm: "Stay present for 5 slow breaths.",
    neutral: "Do one tiny task you’ve been delaying.",
    unknown: "Take one mindful breath."
  };

  const moodKey = (mood || "unknown").toLowerCase();

  return (
    <div className="card">
      <h4>Empathy</h4>

      <div style={{ marginBottom: "14px", color: "var(--text-light)" }}>
        {moodKey === "happy" && "You seem joyful — enjoy this moment."}
        {moodKey === "sad" && "I'm sorry you're feeling low — small steps help."}
        {moodKey === "stress" && "You're handling a lot — try a short pause."}
        {moodKey === "anger" && "It's okay to feel upset — breathe first."}
        {moodKey === "calm" && "You're steady — keep that peaceful energy."}
        {moodKey === "neutral" && "Your mind seems centered — a good place to reflect."}
        {moodKey === "unknown" && "I'm here with you — let's explore your feeling gently."}
      </div>

      <div
        style={{
          marginBottom: "18px",
          fontWeight: "700",
          color: "white",
          fontSize: "15px"
        }}
      >
        Micro-goal: {microGoal[moodKey]}
      </div>

      <h4>Suggestions</h4>
      <ul className="history-list">
        {suggestions[moodKey].map((s, i) => (
          <li key={i} style={{ padding: "12px", borderRadius: "10px" }}>
            {s}
          </li>
        ))}
      </ul>
    </div>
  );
}
