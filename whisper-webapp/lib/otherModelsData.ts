// Cross-architecture results from the final paper, computed on the same
// 60 American / 60 Indian English clips as the Whisper sweep. p-values come
// from a one-sided Mann-Whitney U test. Means, medians, standard deviations,
// extremes and per-clip error counts match nvidia_results.csv / meta_results.csv.

export interface ModelStats {
  modelName: string;
  modelId: string;
  color: string;
  us: { n: number; mean: number; median: number; std: number; min: number; max: number };
  india: { n: number; mean: number; median: number; std: number; min: number; max: number };
  ratio: number;
  significance: { pLabel: string; verdict: string };
  /** Extra facts from the paper, shown as a short list */
  notes: string[];
  errorTypes: {
    us: { substitutions: number; deletions: number; insertions: number };
    india: { substitutions: number; deletions: number; insertions: number };
  };
}

export const NVIDIA_STATS: ModelStats = {
  modelName: "NVIDIA Parakeet-TDT-0.6B-v3",
  modelId: "nvidia/parakeet-tdt-0.6b-v3",
  color: "#76B900",
  us: { n: 60, mean: 0.0092, median: 0.0, std: 0.0136, min: 0.0, max: 0.058 },
  india: { n: 60, mean: 0.0174, median: 0.0, std: 0.0244, min: 0.0, max: 0.1159 },
  ratio: 1.89,
  significance: { pLabel: "0.046", verdict: "Significant (p = 0.046, marginal)" },
  notes: [
    "Error-free clips: 37 American, 31 Indian.",
    "Worst Indian clip: 11.6% WER.",
    "Parakeet does not emit numerals, so its gap is fully acoustic.",
  ],
  errorTypes: {
    us: { substitutions: 0.22, deletions: 0.15, insertions: 0.27 },
    india: { substitutions: 0.45, deletions: 0.22, insertions: 0.53 },
  },
};

export const META_STATS: ModelStats = {
  modelName: "Meta MMS-1B-all",
  modelId: "facebook/mms-1b-all",
  color: "#0668E1",
  us: { n: 60, mean: 0.0597, median: 0.0435, std: 0.0407, min: 0.0, max: 0.2029 },
  india: { n: 60, mean: 0.0913, median: 0.087, std: 0.0481, min: 0.0145, max: 0.1884 },
  ratio: 1.53,
  significance: { pLabel: "2.6 × 10⁻⁵", verdict: "Significant (p = 2.6 × 10⁻⁵)" },
  notes: ["MMS does not emit numerals, so its gap is fully acoustic."],
  errorTypes: {
    us: { substitutions: 2.73, deletions: 1.08, insertions: 0.3 },
    india: { substitutions: 5.22, deletions: 0.88, insertions: 0.2 },
  },
};
