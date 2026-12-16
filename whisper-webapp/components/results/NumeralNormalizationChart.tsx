"use client";

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { NUMERAL_NORMALIZATION, US_COLOR, INDIA_COLOR } from "@/lib/werData";

// Indian WER before and after spelling numerals out, next to the unchanged US WER.
export default function NumeralNormalizationChart() {
  const data = NUMERAL_NORMALIZATION.bySize.map((s) => ({
    name: s.label,
    "US English": s.usMean,
    "Indian English (as transcribed)": s.indiaRaw,
    "Indian English (numerals spelled out)": s.indiaNormalized,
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
        <Bar dataKey="US English" fill={US_COLOR} radius={[6, 6, 0, 0]} />
        <Bar dataKey="Indian English (as transcribed)" fill={INDIA_COLOR} radius={[6, 6, 0, 0]} />
        <Bar dataKey="Indian English (numerals spelled out)" fill="#f7b955" radius={[6, 6, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
