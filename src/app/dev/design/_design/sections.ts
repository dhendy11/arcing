export interface DesignSection {
  n: number;
  id: string;
  title: string;
  summary: string;
}

const list = (start: number, items: [string, string][]): DesignSection[] =>
  items.map(([title, summary], i) => ({ n: start + i, id: `section-${start + i}`, title, summary }));

export const DESIGN_GROUPS: { title: string; sections: DesignSection[] }[] = [
  {
    title: "The product",
    sections: list(1, [
      ["What Arcing is", "What it is for, who uses it and how it should feel."],
      ["The rules", "Every rule, once."],
      ["Brand pieces", "The name and the tab icon."],
    ]),
  },
  {
    title: "Styles",
    sections: list(4, [
      ["Colors", "The named colors and what is mixed from them."],
      ["Type", "Two fonts, in the sizes the app uses."],
      ["Space, corners, shadows and layers", "The numbers in use. None of them has a name in the app."],
      ["Icons", "There is no icon set. These marks do the work of one."],
      ["Motion", "Nothing moves."],
    ]),
  },
  {
    title: "Components",
    sections: list(9, [
      ["Basic controls", "Each control in use, live. The numbers come from the shared checklist, so some are skipped."],
      ["States", "How a control looks at rest, chosen, switched off, busy and wrong. Missing looks are named."],
      ["Messages and overlays", "Everything that appears on top of, or ahead of, the work."],
      ["Empty, loading, failed and offline", "What shows when there is nothing yet, or something broke."],
      ["Building blocks", "The arc diagram, the three screen bodies, the palette and the save states."],
    ]),
  },
  {
    title: "Layout and content",
    sections: list(14, [
      ["Page layouts", "Sign in, the list, and an open passage."],
      ["Phone, tablet and desktop", "What changes with the size of the window."],
      ["Charts and data", "There are no charts. This is how numbers and dates are written."],
      ["Wording", "The words the app uses today."],
      ["Keyboard and accessibility", "Keys, focus, names and contrast."],
    ]),
  },
  {
    title: "Keeping it one system",
    sections: list(19, [
      ["Where each component comes from", "Files, libraries and what could not be shown."],
      ["When to use which", "The choice to make when two controls could both do the job."],
      ["Duplicates and faults", "Where one thing is done more than one way, and what is wrong today."],
      ["Open questions", "What no ruling settles yet."],
      ["What is checked", "What a machine checks, and what depends on someone looking."],
    ]),
  },
];

export const ALL_SECTIONS = DESIGN_GROUPS.flatMap((g) => g.sections);
