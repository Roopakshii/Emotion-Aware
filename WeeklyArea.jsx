import React from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Tooltip,
} from "chart.js";

ChartJS.register(
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Tooltip
);

export default function WeeklyArea({ history }) {
  if (!history.length)
    return <div className="muted">No weekly data yet</div>;

  const counts = {};

  history.forEach((h) => {
    const d = new Date(h.time).toLocaleDateString();
    counts[d] = (counts[d] || 0) + 1;
  });

  const labels = Object.keys(counts);
  const values = Object.values(counts);

  return (
    <Line
      data={{
        labels,
        datasets: [
          {
            data: values,
            borderColor: "rgba(0,200,255,1)",
            backgroundColor: "rgba(0,200,255,0.15)",
            tension: 0.3,
            pointRadius: 4,
            pointBackgroundColor: "white",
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
