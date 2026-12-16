import { WHISPER_SIZES, HEADLINE, METHOD_NOTE, N_PER_GROUP } from "@/lib/werData";

function Stat({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-5">
      <div className="text-[11px] uppercase tracking-wider text-[var(--muted)] mb-1.5">{label}</div>
      <div className="text-2xl font-extrabold">{value}</div>
      {sub && <div className="text-xs text-[var(--muted)] mt-1">{sub}</div>}
    </div>
  );
}

export default function StatsSummary() {
  return (
    <div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <Stat label="Speakers" value={`${N_PER_GROUP} + ${N_PER_GROUP}`} sub="American + Indian English" />
        <Stat label="Ratio, whisper-tiny" value={`${HEADLINE.ratioTiny.toFixed(2)}×`} sub="Indian WER ÷ US WER" />
        <Stat label="Ratio, whisper-medium" value={`${HEADLINE.ratioMedium.toFixed(2)}×`} sub="Indian WER ÷ US WER" />
        <Stat label="Significance" value="All 4 sizes" sub="p ≤ 2.5 × 10⁻⁴, one-sided Mann-Whitney U" />
      </div>
      <p className="text-sm text-[var(--muted)] leading-relaxed">{HEADLINE.summary}</p>

      <div className="mt-6 overflow-x-auto">
        <table className="w-full text-sm min-w-[560px]">
          <thead>
            <tr className="text-left text-[11px] uppercase tracking-wider text-[var(--muted)]">
              <th className="py-2 pr-4 font-semibold">Model</th>
              <th className="py-2 pr-4 font-semibold">US WER (SE)</th>
              <th className="py-2 pr-4 font-semibold">Indian WER (SE)</th>
              <th className="py-2 pr-4 font-semibold">Gap</th>
              <th className="py-2 pr-4 font-semibold">Ratio</th>
              <th className="py-2 font-semibold">p</th>
            </tr>
          </thead>
          <tbody>
            {WHISPER_SIZES.map((s) => (
              <tr key={s.size} className="border-t border-white/[0.06] text-white/85">
                <td className="py-2 pr-4 font-semibold">{s.label}</td>
                <td className="py-2 pr-4">{s.usMean.toFixed(2)}% ({s.usSE.toFixed(2)})</td>
                <td className="py-2 pr-4">{s.indiaMean.toFixed(2)}% ({s.indiaSE.toFixed(2)})</td>
                <td className="py-2 pr-4">{s.gapPP.toFixed(2)} pp</td>
                <td className="py-2 pr-4">{s.ratio.toFixed(2)}×</td>
                <td className="py-2">{s.pLabel}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="text-xs text-[var(--dim)] mt-4 leading-relaxed">{METHOD_NOTE}</p>
    </div>
  );
}
