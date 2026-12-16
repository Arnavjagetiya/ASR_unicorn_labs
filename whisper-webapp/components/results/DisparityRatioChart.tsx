"use client";

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LabelList, ReferenceLine } from "recharts";
import { WHISPER_SIZES, INDIA_COLOR } from "@/lib/werData";

// Indian WER divided by American WER, for each Whisper size.
export default function DisparityRatioChart() {
  const data = WHISPER_SIZES.map((s) => ({ name: s.size, ratio: s.ratio }));

  return (
    <ResponsiveContainer width="100%" height={320}>
      <LineChart data={data} margin={{ top: 28, right: 24, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" vertical={false} />
        <XAxis dataKey="name" tick={{ fill: "#83879a", fontSize: 13 }} axisLine={{ stroke: "rgba(255,255,255,0.1)" }} tickLine={false} padding={{ left: 24, right: 24 }} />
        <YAxis
          domain={[0, 6]}
          ticks={[0, 1, 2, 3, 4, 5, 6]}
          tick={{ fill: "#83879a", fontSize: 12 }}
          axisLine={false}
          tickLine={false}
          label={{ value: "Indian WER ÷ US WER", angle: -90, position: "insideLeft", fill: "#83879a", fontSize: 12 }}
        />
        <ReferenceLine y={1} stroke="rgba(255,255,255,0.25)" strokeDasharray="4 4" label={{ value: "parity", position: "insideBottomRight", fill: "#83879a", fontSize: 11 }} />
        <Tooltip
          contentStyle={{ background: "#12141b", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, fontSize: 13 }}
          labelStyle={{ color: "#f1f2f5" }}
          formatter={(value) => [`${Number(value).toFixed(2)}×`, "Disparity ratio"]}
        />
        <Line type="monotone" dataKey="ratio" stroke={INDIA_COLOR} strokeWidth={2.5} dot={{ r: 5, fill: INDIA_COLOR }}>
          <LabelList dataKey="ratio" position="top" formatter={(v) => `${Number(v).toFixed(2)}×`} fill="#f1f2f5" fontSize={12} />
        </Line>
      </LineChart>
    </ResponsiveContainer>
  );
}
