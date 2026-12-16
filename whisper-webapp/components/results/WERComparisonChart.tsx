"use client";

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ErrorBar } from "recharts";
import { WHISPER_SIZES, US_COLOR, INDIA_COLOR } from "@/lib/werData";

// Mean WER for each Whisper size, with standard-error bars.
export default function WERComparisonChart() {
  const data = WHISPER_SIZES.map((s) => ({
    name: s.size,
    "US English": s.usMean,
    usSE: s.usSE,
    "Indian English": s.indiaMean,
    indiaSE: s.indiaSE,
  }));

  return (
    <ResponsiveContainer width="100%" height={320}>
      <BarChart data={data} margin={{ top: 20, right: 10, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" vertical={false} />
        <XAxis dataKey="name" tick={{ fill: "#83879a", fontSize: 13 }} axisLine={{ stroke: "rgba(255,255,255,0.1)" }} tickLine={false} />
        <YAxis
          tick={{ fill: "#83879a", fontSize: 12 }}
          axisLine={false}
          tickLine={false}
          label={{ value: "Mean WER (%)", angle: -90, position: "insideLeft", fill: "#83879a", fontSize: 12 }}
        />
        <Tooltip
          contentStyle={{ background: "#12141b", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, fontSize: 13 }}
          labelStyle={{ color: "#f1f2f5" }}
          formatter={(value, name) => [`${value}%`, name]}
        />
        <Legend wrapperStyle={{ fontSize: 12, color: "#83879a" }} />
        <Bar dataKey="US English" fill={US_COLOR} radius={[6, 6, 0, 0]}>
          <ErrorBar dataKey="usSE" width={5} strokeWidth={1.5} stroke="rgba(255,255,255,0.5)" />
        </Bar>
        <Bar dataKey="Indian English" fill={INDIA_COLOR} radius={[6, 6, 0, 0]}>
          <ErrorBar dataKey="indiaSE" width={5} strokeWidth={1.5} stroke="rgba(255,255,255,0.5)" />
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
