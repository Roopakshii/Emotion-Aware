import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell
} from "recharts";
import { moodToColor } from "../utils";

export default function MoodBar({ data = [] }) {
  if (!data || data.length === 0)
    return <div className="muted">No recent entries</div>;

  return (
    <div style={{ width: "100%", height: 160 }}>
      <ResponsiveContainer>
        <BarChart data={data}>
          <XAxis dataKey="name" tick={false} />
          <YAxis hide />
          <Tooltip />
          <Bar dataKey="score">
            {data.map((entry, idx) => (
              <Cell key={idx} fill={moodToColor(entry.emotion)} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
