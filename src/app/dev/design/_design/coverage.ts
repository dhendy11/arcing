// What the page draws, and what it leaves out and why. coverage.test.tsx reads
// src/components and globals.css from disk and fails for anything in neither.

/** A file under src/components, a selector it draws, and the sections. */
export const SHOWN: [file: string, selector: string, sections: string][] = [
  ["ArcFrame.tsx", ".arc-frame .bar", "9, 11, 14"],
  ["ArcSvg.tsx", "svg.arc-svg", "11, 13"],
  ["ArcWorkspace.tsx", "main.page", "12, loading only"],
  ["EsvNotice.tsx", ".esv-notice", "Beside every passage"],
  ["LoginForm.tsx", "form.login", "9, 11, 14"],
  ["NewArcSheet.tsx", ".sheet form", "9, 11"],
  ["Palette.tsx", ".palette", "10, 13"],
  ["RelateView.tsx", ".relate-screen", "11, 13"],
  ["SaveChip.tsx", '[data-testid="save-chip"]', "9, 12, 13"],
  ["SeriesList.tsx", "section.series", "9, 12, 14"],
  ["SplitView.tsx", ".split-screen .words", "11, 13, 14"],
  ["SummarizeView.tsx", ".summarize-layout", "11, 13"],
];

export const FILES_NOT_SHOWN: [file: string, reason: string][] = [];

export const CLASSES_NOT_SHOWN: [name: string, reason: string][] = [
  ["target", "Written in the stylesheet, but no screen uses it."],
];

/** Pieces inside a file that cannot be drawn without copying them. */
export const PIECES_NOT_SHOWN: [piece: string, file: string, reason: string][] = [
  [
    "Auto-save failed banner with Try again",
    "ArcWorkspace.tsx",
    "It appears only after a real edit fails to save, and that edit is first written to the browser storage the app reads.",
  ],
  [
    "The loaded workspace, joined to routing and saving",
    "ArcWorkspace.tsx",
    "It loads, saves and routes a stored passage. Its frame and three bodies are shown on their own.",
  ],
  [
    "The three screen addresses and their layout",
    "app/a/[id]",
    "They only hand the stored document to the bodies shown in section 13.",
  ],
  [
    "Hover and keyboard focus held still",
    "globals.css",
    "A page cannot hold them. Point at or Tab to any live sample to see them.",
  ],
];
