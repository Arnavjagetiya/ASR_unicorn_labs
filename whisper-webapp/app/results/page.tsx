import StatsSummary from "@/components/results/StatsSummary";
import WERComparisonChart from "@/components/results/WERComparisonChart";
import DisparityRatioChart from "@/components/results/DisparityRatioChart";
import NumeralNormalizationChart from "@/components/results/NumeralNormalizationChart";
import { KEY_FINDINGS, NUMERAL_NORMALIZATION } from "@/lib/werData";

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6">
      <h2 className="text-sm font-bold text-white/90 mb-4">{title}</h2>
      {children}
    </div>
  );
}

export default function ResultsPage() {
  return (
    <div className="pt-28 pb-24 px-6 max-w-5xl mx-auto">
      <header className="mb-10">
        <div className="text-[11px] uppercase tracking-wider text-[var(--teal)] font-bold mb-2">Results dashboard</div>
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-3">
          Whisper tiny to medium: US vs Indian English
        </h1>
        <p className="text-[var(--muted)] max-w-2xl leading-relaxed">
          Results from 120 Speech Accent Archive speakers (60 per group), transcribed with four sizes of
          OpenAI&rsquo;s Whisper and scored with jiwer.
        </p>
      </header>

      <div className="mb-8">
        <StatsSummary />
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <Card title="Mean WER by model size (bars show standard error)">
          <WERComparisonChart />
        </Card>
        <Card title="Disparity ratio by model size">
          <DisparityRatioChart />
        </Card>
      </div>

      <div className="mb-6">
        <Card title="Numeral normalization">
          <p className="text-sm text-[var(--muted)] leading-relaxed mb-4">
            On Indian audio, Whisper often writes spoken number words (&ldquo;six&rdquo;, &ldquo;five&rdquo;,
            &ldquo;three&rdquo;) as numerals, which jiwer counts as errors. Spelling the numerals out lowers Indian
            WER and leaves American WER unchanged. The gap narrows but remains.
          </p>
          <NumeralNormalizationChart />
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-4">
            {NUMERAL_NORMALIZATION.ratiosAfter.map((r) => (
              <div key={r.label} className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                <div className="text-[11px] uppercase tracking-wider text-[var(--muted)] mb-1">{r.label}, after</div>
                <div className="text-xl font-bold">{r.ratio.toFixed(2)}×</div>
                {r.pLabel && <div className="text-xs text-[var(--muted)] mt-1">p = {r.pLabel}</div>}
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card title="Key findings">
        <ul className="space-y-3">
          {KEY_FINDINGS.map((finding, i) => (
            <li key={i} className="flex gap-3 text-sm text-white/80 leading-relaxed">
              <span className="text-[var(--teal)] font-bold shrink-0">{String(i + 1).padStart(2, "0")}</span>
              <span dangerouslySetInnerHTML={{ __html: finding }} />
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
