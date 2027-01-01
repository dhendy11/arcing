import { CLASSES_NOT_SHOWN, FILES_NOT_SHOWN, PIECES_NOT_SHOWN, SHOWN } from "./coverage";
import { ClosedTable, Section, Table } from "./ui";

const CHOICES: string[][] = [
  ["The one thing a screen is for", "Main button", "Two of them side by side"],
  ["Any other action", "Plain button", "Main button"],
  ["Start something that cannot be taken back lightly", "Destructive outline, which asks first", "The filled one straight away"],
  ["Answer that question", "Destructive filled", "Main button"],
  ["Move between views of one passage", "Tabs", "Segmented control"],
  ["Pick one of two or three, all worth seeing", "Segmented control", "Dropdown"],
  ["Pick from a long list of phrases", "Dropdown beside a free field", "A list that replaces typing"],
  ["Compare the 18 relationships", "The palette, all visible", "Dropdown or tooltip"],
  ["It needs an answer before more work", "Banner in the frame, or a question", "A notice that goes away"],
  ["Save state", "Chip in the bar", "Banner"],
];

const SHOWS_DIFFERENTLY: string[][] = [
  ["Switched off", "Dim in the bar, outline on Mark complete, no change on Up, full fill while busy", "Dim to 0.7, outline for a switched off main button"],
  ["Cancel", "20px sides in the sheet, browser default in dialogs", "The sheet one"],
  ["Destructive button", "Filled in dialogs, outline for Dissolve and Remove", "Both, as two variants of one"],
  ["Chosen or selected", "Accent edge on tabs, edge and tint on circled member, tint and ring on palette row", "Two named states: current tab, and chosen with edge and 12% tint"],
  ["Page title", "24px on sign in, 20px on the list, none on passage screens", "24px"],
  ["Section title", "16px, 15px, and 13px capitals", "16px. Capitals only for the palette columns"],
  ["Field label", "14px, and 13px for levels", "14px"],
  ["Text field and dropdown", "Different padding, no focus look on the dropdown", "The field look on both"],
  ["Loading", "Loading arcs. padded, Loading not padded", "One loading line"],
  ["Failure message", "Bold announced line, or plain words with no retry", "One failed state with Try again"],
  ["Banner position", "Inside the frame, but the auto-save one sits above the bar", "Inside the frame"],
  ["Status", "Chip for save state, capitals on list rows", "One chip"],
];

const WRITTEN_TWICE: string[][] = [
  ["Main button", "Written four times", "One rule, 20px sides"],
  ["Plain button", "Restated eight times, 16px or 20px sides", "The base button rule with one padding"],
  ["Text field", "Sign in, sheet, Summarize", "One field rule"],
  ["Tabs", "Bar and sheet", "The bar's, as one rule"],
  ["Dialog box", "Sheet (480px, layer 11) and dialog (360px, layer 12)", "One box with a width"],
  ["Colors", "Stylesheet and src/core/tokens.ts, not compared by any test", "One list, with a test that reads both"],
  ["Closing a stale question (logic)", "Split, Relate and Summarize each", "One shared hook"],
];

const FAULTS: string[][] = [
  ["Summarize shows passage text with no ESV notice", "Summarize"],
  ["Loading stays for good when the server cannot be reached", "Opening a passage"],
  ["A server error at sign in says the password is wrong", "Sign in"],
  ["A failed list has no way to try again and is not announced", "List"],
  ["Up looks the same switched off", "Summarize"],
  ["Sign in and Create look ready while busy", "Sign in, new arc"],
  ["The page behind a question still takes presses", "Every dialog"],
  ["Units cannot be selected from the keyboard", "Relate"],
  ["The diagram's targets are hidden from a screen reader", "Relate"],
  ["Nothing on screen signs you out", "List"],
  ["No tab icon", "Every page"],
  ["Server messages appear as written in code", "New arc sheet"],
  ["Sign in again is asked for, with no way to do it there", "New arc sheet"],
  ["Field and button borders are faint", "Everywhere"],
  ["One style class nobody uses", "Stylesheet"],
  ["A long relationship name, such as Ac/Pur, runs into the line of its own arc", "src/core/layout.ts, labelX; src/components/ArcSvg.tsx"],
];

const CHECKED: string[][] = [
  ["Four colors, 17px, 44px and the licence wording, as written in code", "Yes", "src/core/tokens.test.ts. It does not read the stylesheet"],
  ["All 18 relationships on screen", "Yes", "src/components/Palette.test.tsx"],
  ["Every component file and style class is on this page or listed with a reason", "Yes", "Test beside this page"],
  ["This page: 23 sections, working links, nothing requested on load, not found in production", "Yes", "Test beside this page"],
  ["Types, code style and unit tests", "Yes", "npm run gate, run by hand"],
  ["A new color or a new copy of a control in the stylesheet", "No", "Someone has to look"],
  ["Whether a screen looks right", "No", "Someone has to look"],
  ["Contrast, focus and spoken names", "No", "Someone has to look"],
];

export function System() {
  return (
    <>
      <Section n={19}>
        <p>
          Everything is built by hand today. A new or rebuilt control starts from a library: Base UI for behavior, Sonner for
          notices. Neither is installed. The pop-up questions move to the Base UI dialog when dimming and Escape are built.
          The arc diagram stays ours, since no library has it. Small controls with no component of their own are shown as the
          app&apos;s classes on plain elements.
        </p>
        <ClosedTable
          name="Component files and where they show"
          head={["File in src/components", "Sections"]}
          rows={SHOWN.map(([file, , sections]) => [file, sections])}
        />
        <ClosedTable
          name="Not shown"
          head={["Piece", "Where", "Reason"]}
          rows={[
            ...FILES_NOT_SHOWN.map(([file, reason]) => [file, "src/components", reason]),
            ...PIECES_NOT_SHOWN,
            ...CLASSES_NOT_SHOWN.map(([name, reason]) => [`Style class ${name}`, "globals.css", reason]),
          ]}
        />
      </Section>
      <Section n={20}>
        <ClosedTable name="When to use which" head={["You need", "Use", "Not"]} rows={CHOICES} />
      </Section>
      <Section n={21}>
        <p>Nothing here has been merged or fixed. Each duplicate names the version to keep when it is.</p>
        <ClosedTable name="Looks different on screen" head={["What", "Versions", "Keep"]} rows={SHOWS_DIFFERENTLY} />
        <ClosedTable name="Same on screen, written more than once" head={["What", "Copies", "Keep"]} rows={WRITTEN_TWICE} />
        <ClosedTable name="Faults found" head={["Fault", "Where"]} rows={FAULTS} />
      </Section>
      <Section n={22}>
        <p>
          One open item: a new look is a separate picture, made after the tidy. The circled single proposition keeps its oval.
        </p>
      </Section>
      <Section n={23}>
        <Table name="What is checked" head={["What", "By a machine", "How"]} rows={CHECKED} />
        <p>
          Putting a new version live only installs and builds it. No test and no style check has to pass first, so the checks
          above count only if someone runs them.
        </p>
      </Section>
    </>
  );
}
