import { ClosedTable, Section, Table } from "./ui";

const RULES: string[][] = [
  ["Today's look is the standard, tidied so each control has one version. A new look comes after. Ruled, not built.", "No", "Ruling a2, 2026-12-31"],
  ["A saved study is a Passage. Arc means only the bracket you draw. Ruled, not built.", "No", "Ruling a3, 2026-12-31"],
  ["The name shows as Arcing, with a small arc as the tab icon. Ruled, not built.", "No", "Ruling a4, 2026-12-31"],
  ["The list has a quiet Sign out button. Ruled, not built.", "No", "Ruling a5, 2026-12-31"],
  ["Pop-up questions dim the page and close with Escape. Ruled, not built.", "No", "Ruling a6, 2026-12-31"],
  ["Nothing moves or slides.", "No", "Ruling a7, 2026-12-31"],
  ["The ESV notice shows wherever passage text shows. Summarize breaks this today.", "Partly: the wording, not every screen", "Crossway licence"],
  ["The tool never suggests how a passage fits together.", "No", "Design spec, 2026-09-05"],
  ["All 18 relationships are always visible, with their lines. No tooltips, no filtering.", "Yes", "Design spec and 2026-11-02 rulings"],
  ["System lettering for controls, Georgia for the passage.", "No", "Design spec, 2026-09-05"],
];

export function Product() {
  return (
    <>
      <Section n={1}>
        <p>Arcing is for marking up a Bible passage to see how its argument fits together. Feel: quiet, paper, exact.</p>
        <p>Used on a computer with a mouse, and on an iPad held sideways. Not on a phone.</p>
      </Section>
      <Section n={2}>
        <Table name="Rules" head={["Rule", "Checked automatically", "Source"]} rows={RULES} />
      </Section>
      <Section n={3}>
        <p>
          There is no logo or icon yet. The sign in page writes the name as &quot;arcing&quot;, and so does the browser tab.
          A small arc is ruled and not built.
        </p>
        <ClosedTable
          name="Where the name shows today"
          head={["Place", "Words", "File"]}
          rows={[
            ["Sign in heading", "arcing", "src/app/login/page.tsx"],
            ["Browser tab", "arcing", "src/app/layout.tsx"],
            ["Tab icon", "None", "public/ is empty"],
          ]}
        />
      </Section>
    </>
  );
}
