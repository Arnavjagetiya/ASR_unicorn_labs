# How Whisper Hears: Accent Bias in ASR

A Next.js + TypeScript + Tailwind web app extending the original scrollytelling
prototype into a full multi-page site, per Markus's suggestion.

## What's in here

- **`/`**: Landing page with the headline finding (the Indian/American WER ratio rising from
  1.96x on whisper-tiny to 5.20x on whisper-medium) and links to the sections below.
- **`/pipeline`**: The scroll-driven "How Whisper Hears" experience, ported from
  the standalone HTML version to React + TypeScript, using Framer Motion to track
  scroll position and refs for performant per-frame SVG updates.
- **`/results`**: A data dashboard (Recharts) with the final paper's results for
  whisper-tiny, base, small and medium (60 American and 60 Indian English speakers,
  one-sided Mann-Whitney U), the disparity-ratio chart, and the numeral-normalization
  finding.
- **`/model-comparison`**: The same clips on Meta MMS-1B-all and NVIDIA
  Parakeet-TDT-0.6B-v3.
- **`/literature`**: Notes on the sources behind the project.
- **`/wer-calculator`**: A genuinely interactive tool: paste any reference and
  hypothesis text and see Word Error Rate computed live via a Levenshtein
  alignment (the same approach jiwer uses), with substitutions/deletions/
  insertions highlighted word-by-word.

Fully responsive and tested down to phone widths (the pipeline's stepper and side
progress rail hide below the `sm` breakpoint to avoid crowding small screens;
everything else reflows via standard Tailwind breakpoints).

## Running it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000

## Building for production

```bash
npm run build
npm start
```

## Deploying

This is a standard Next.js app. The easiest path is:

```bash
npx vercel
```

(or connect the GitHub repo directly at vercel.com; the free tier is enough for
this). Netlify and any other Next.js-compatible host will also work.

## Project structure

```
app/                    Next.js App Router pages
  page.tsx              Landing page
  pipeline/page.tsx      -> renders PipelineExperience
  results/page.tsx       -> renders the dashboard
  wer-calculator/page.tsx -> renders the calculator
  layout.tsx             Root layout, nav, fonts
components/
  Nav.tsx
  pipeline/PipelineExperience.tsx   The big scrollytelling component
  results/*.tsx                     Recharts chart components
  models/ModelResultsBlock.tsx      NVIDIA and Meta result cards
  wer/WERCalculator.tsx
lib/
  generative.ts    Waveform/spectrogram math (ported from the HTML prototype)
  zones.ts         Scroll-progress zone timing + captions
  werData.ts        Whisper results from the final paper
  otherModelsData.ts NVIDIA and Meta results
  literature.ts     Literature notes
  wer.ts           WER calculation (Levenshtein alignment)
```

## Updating the research data

The Whisper numbers live in `lib/werData.ts` and the NVIDIA and Meta numbers in
`lib/otherModelsData.ts`. Update the values there and the charts on `/`, `/results`
and `/model-comparison` update automatically.
