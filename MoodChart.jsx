import React from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
} from "chart.js";

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip);

export default function MoodChart({ history }) {
  const recent = history.slice(0, 6).reverse();
  if (!recent.length) return <div className="muted">No recent entries</div>;

  const labels = recent.map((h) => h.time);
  const values = recent.map((h) => h.confidence || 0);

  return (
    <Bar
      data={{
        labels,
        datasets: [
          {
            label: "",
            data: values,
            backgroundColor: "rgba(0,200,255,0.9)",
            borderColor: "rgba(0,255,255,1)",
            borderWidth: 1,
            borderRadius: 6,
          },
        ],
      }}
      options={{
        plugins: { legend: { display: false } },
        scales: {
          x: { ticks: { color: "white" } },
          y: { ticks: { color: "white" } },
        },
      }}
    />
  );
}
