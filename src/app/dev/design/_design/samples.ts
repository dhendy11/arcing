import { dissolveArc, setCircled } from "@/core/arcTree";
import type { ArcDoc, ArcSummary, Level } from "@/core/types";
import { piperRomansDoc } from "@/fixtures/piperRomans";

// Every sample is the one sanctioned passage, or a copy of it. Nothing here is saved.

export const ROOTED = piperRomansDoc();

/** The same document with verse numbers, so the verse pills show. */
export const WITH_VERSES: ArcDoc = {
  ...ROOTED,
  passage: {
    ...ROOTED.passage,
    verses: [
      { n: 1, start: 0 },
      { n: 2, start: ROOTED.passage.text.indexOf("And do not") },
    ],
  },
};

/** Four propositions and no arcs: dissolving a1 takes the two above it too. */
export const APART = dissolveArc(ROOTED, "a1");

export const CIRCLE_MISSING = setCircled(ROOTED, "a2", null);

const withSummary = (levels: Level[], mainPoint: string): ArcDoc => ({
  ...ROOTED,
  summary: { levels, mainPoint, whyItMatters: "" },
});

export const SUMMARY_STARTED = withSummary(
  [
    { text: "", connector: "" },
    { text: "", connector: "" },
  ],
  "",
);

export const SUMMARY_READY = withSummary(
  [
    { text: "Be changed in the way you think", connector: "in order that" },
    { text: "You can honor God in daily life", connector: "" },
  ],
  "Give God your whole life.",
);

const row = (id: string, status: ArcSummary["status"], mainPoint: string): ArcSummary => ({
  id,
  reference: ROOTED.passage.reference,
  status,
  createdAt: `${id.slice(0, 10)}T15:00:00Z`,
  updatedAt: `${id.slice(0, 10)}T15:00:00Z`,
  mainPoint,
});

export const LIST_ROWS: ArcSummary[] = [
  row("2026-09-05-romans-12-1-2", "complete", "Give God your whole life."),
  row("2026-09-06-romans-12-1-2", "relating", ""),
  row("2026-09-07-romans-12-1-2", "split", ""),
];
