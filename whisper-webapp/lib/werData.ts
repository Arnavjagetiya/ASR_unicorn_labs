// Final results from "Accent Bias at Scale: Word Error Rate Disparities Between
// Indian and American English in OpenAI's Whisper" (Arnav Jagetiya).
// Every number here is taken from the final paper. All p-values come from a
// one-sided Mann-Whitney U test (Indian WER > American WER), n = 60 per group.

export const N_PER_GROUP = 60;

export const US_COLOR = "#5be3c9";
export const INDIA_COLOR = "#ff8fae";

export interface WhisperSizeResult {
  size: "tiny" | "base" | "small" | "medium";
  label: string;
  /** Mean WER, percent */
  usMean: number;
  usSE: number;
  indiaMean: number;
  indiaSE: number;
  /** Indian mean minus American mean, percentage points */
  gapPP: number;
  /** Indian mean divided by American mean */
  ratio: number;
  /** One-sided Mann-Whitney U p-value, formatted for display */
  pLabel: string;
}

export const WHISPER_SIZES: WhisperSizeResult[] = [
  { size: "tiny", label: "whisper-tiny", usMean: 4.52, usSE: 0.62, indiaMean: 8.86, indiaSE: 1.48, gapPP: 4.35, ratio: 1.96, pLabel: "2.5 × 10⁻⁴" },
  { size: "base", label: "whisper-base", usMean: 3.26, usSE: 0.51, indiaMean: 7.34, indiaSE: 0.56, gapPP: 4.08, ratio: 2.25, pLabel: "3.3 × 10⁻⁸" },
  { size: "small", label: "whisper-small", usMean: 1.52, usSE: 0.27, indiaMean: 4.76, indiaSE: 0.53, gapPP: 3.24, ratio: 3.13, pLabel: "1.9 × 10⁻⁷" },
  { size: "medium", label: "whisper-medium", usMean: 1.09, usSE: 0.21, indiaMean: 5.65, indiaSE: 1.68, gapPP: 4.57, ratio: 5.2, pLabel: "9.5 × 10⁻⁸" },
];

export const HEADLINE = {
  ratioTiny: 1.96,
  ratioMedium: 5.2,
  summary:
    "Larger Whisper models make fewer errors for both groups, but the disparity ratio widens with scale, from 1.96× at tiny to 5.20× at medium.",
};

export const MEDIUM_DETAIL = {
  indiaErrorFree: 16,
  p90US: 3.04,
  p90India: 8.7,
};

export const CATASTROPHIC_CLIPS = [
  { size: "tiny", wer: 85.5, note: "Indian clip" },
  { size: "medium", wer: 101.5, note: "Indian clip, driven by decoder insertions" },
];

// Numeral normalization: Whisper writes spoken number words ("six", "five",
// "three") as digits on Indian audio. Spelling the digits back out lowers
// Indian WER; American WER is unchanged.
export const NUMERAL_NORMALIZATION = {
  bySize: [
    { size: "small", label: "whisper-small", usMean: 1.52, indiaRaw: 4.76, indiaNormalized: 2.66 },
    { size: "medium", label: "whisper-medium", usMean: 1.09, indiaRaw: 5.65, indiaNormalized: 3.38 },
  ],
  ratiosAfter: [
    { label: "whisper-tiny", ratio: 1.77, pLabel: "0.003" },
    { label: "whisper-small", ratio: 1.75, pLabel: "0.025" },
    { label: "whisper-medium", ratio: 3.11, pLabel: null as string | null },
  ],
};

export const KEY_FINDINGS: string[] = [
  "Scaling Whisper lowers absolute error but <b>widens the disparity ratio</b>: Indian English WER is 1.96× American WER at tiny, 2.25× at base, 3.13× at small and 5.20× at medium.",
  "The gap is statistically significant at every model size (one-sided Mann-Whitney U, p between 2.5 × 10⁻⁴ and 3.3 × 10⁻⁸).",
  "At whisper-medium, 16 of 60 Indian clips are error-free, yet the 90th-percentile WER is 3.04% for American speakers and 8.70% for Indian speakers.",
  "Two Indian clips fail badly: 85.5% WER on whisper-tiny and 101.5% on whisper-medium, the latter from decoder insertions.",
  "The largest single cause is orthographic: on Indian audio, Whisper writes spoken number words as numerals. Spelling numerals out lowers Indian WER from 4.76% to 2.66% at small and from 5.65% to 3.38% at medium, with American WER unchanged.",
  "The gap narrows after numeral normalization but does not disappear: 1.77× at tiny (p = 0.003), 1.75× at small (p = 0.025) and 3.11× at medium.",
  'The remaining errors are phonetic, for example "slabs" transcribed as "slaps".',
  "Meta MMS-1B-all (1.53×) and NVIDIA Parakeet-TDT-0.6B-v3 (1.89×) also show a gap. Neither model emits numerals, so their gaps are fully acoustic.",
];

export const METHOD_NOTE =
  "120 speakers from the Speech Accent Archive, each reading the same 69-word passage: 60 American speakers (25 female, 35 male; US-born, English L1) and 60 Indian speakers (28 female, 32 male; L1s Hindi, Telugu, Marathi and Tamil), ages 18 to 60. Transcripts were scored with jiwer. Significance was tested with a one-sided Mann-Whitney U test.";
