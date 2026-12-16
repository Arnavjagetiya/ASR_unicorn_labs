import Link from "next/link";
import { ArrowRight, Waves, BarChart3, Calculator } from "lucide-react";
import { WHISPER_SIZES, HEADLINE, N_PER_GROUP, INDIA_COLOR } from "@/lib/werData";

function Card({
  href,
  icon: Icon,
  title,
  description,
  accent,
}: {
  href: string;
  icon: React.ElementType;
  title: string;
  description: string;
  accent: string;
}) {
  return (
    <Link
      href={href}
      className="group rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 hover:bg-white/[0.04] hover:border-white/[0.14] transition-all"
    >
      <Icon size={22} style={{ color: accent }} />
      <h3 className="text-lg font-bold mt-4 mb-1.5 flex items-center gap-1.5">
        {title}
        <ArrowRight size={15} className="opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all" />
      </h3>
      <p className="text-sm text-[var(--muted)] leading-relaxed">{description}</p>
    </Link>
  );
}

export default function Home() {
  return (
    <div className="pt-32 pb-24 px-6 max-w-5xl mx-auto">
      <div className="text-[11px] uppercase tracking-wider text-[var(--teal)] font-bold mb-3">
        Independent research project
      </div>
      <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-5 max-w-2xl">
        Does Whisper hear everyone equally?
      </h1>
      <p className="text-[var(--muted)] text-lg max-w-2xl leading-relaxed mb-12">
        An investigation into accent bias in automatic speech recognition, comparing word error rate between
        American and Indian English speakers across four sizes of OpenAI&rsquo;s Whisper, with an interactive
        walkthrough of how the model works under the hood.
      </p>

      <div className="mb-14 max-w-2xl">
        <div className="text-3xl md:text-4xl font-extrabold" style={{ color: INDIA_COLOR }}>
          {HEADLINE.ratioTiny.toFixed(2)}× &rarr; {HEADLINE.ratioMedium.toFixed(2)}×
        </div>
        <div className="text-sm text-[var(--muted)] mt-2 leading-relaxed">
          Indian English WER relative to American English WER, from whisper-tiny to whisper-medium. Larger models
          make fewer errors overall, but the gap between the groups widens.
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6">
          {WHISPER_SIZES.map((s) => (
            <div key={s.size} className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-3">
              <div className="text-[11px] uppercase tracking-wider text-[var(--muted)]">{s.size}</div>
              <div className="text-xl font-extrabold mt-1">{s.ratio.toFixed(2)}×</div>
              <div className="text-[11px] text-[var(--muted)] mt-1">
                {s.usMean.toFixed(2)}% vs {s.indiaMean.toFixed(2)}%
              </div>
            </div>
          ))}
        </div>

        <div className="text-xs text-[var(--muted)] mt-4">
          n = {N_PER_GROUP} speakers per group. The gap is significant at every size (one-sided Mann-Whitney U,
          p &le; 2.5 &times; 10<sup>&minus;4</sup>).
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <Card
          href="/pipeline"
          icon={Waves}
          title="How Whisper Hears"
          description="A scroll-driven walkthrough of the full pipeline (waveform, spectrogram, encoder, decoder), built from scratch rather than as a flowchart."
          accent="#5be3c9"
        />
        <Card
          href="/results"
          icon={BarChart3}
          title="Results Dashboard"
          description="WER for all four Whisper sizes, the disparity ratio, and how much of the gap comes from Whisper writing numbers as digits."
          accent="#ff8fae"
        />
        <Card
          href="/wer-calculator"
          icon={Calculator}
          title="WER Calculator"
          description="Paste any reference and hypothesis text to see word error rate computed live, with the alignment visualized."
          accent="#f7b955"
        />
      </div>
    </div>
  );
}
