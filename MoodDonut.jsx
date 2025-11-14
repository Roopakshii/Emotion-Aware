import React from "react";
import { Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function MoodDonut({ history }) {
  if (!history.length) return <div className="muted">No data yet</div>;

  const moodCounts = {};

  history.forEach((h) => {
    const mood = (h.mood || "other").toLowerCase();
    moodCounts[mood] = (moodCounts[mood] || 0) + 1;
  });

  const labels = Object.keys(moodCounts);
  const values = Object.values(moodCounts);

  const neonBlue = "rgba(0,200,255,0.9)";

  return (
    <Doughnut
      data={{
        labels,
        datasets: [
          {
            data: values,
            backgroundColor: labels.map(() => neonBlue),
            borderColor: "rgba(0,255,255,1)",
            borderWidth: 2,
          },
        ],
      }}
      options={{
        cutout: "60%",
        plugins: {
          legend: {
            labels: { color: "white" },
          },
        },
      }}
    />
  );
}
