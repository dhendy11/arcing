"use client";

import { LoginForm } from "@/components/LoginForm";
import { SeriesList } from "@/components/SeriesList";
import { ESV_NOTICE } from "@/core/tokens";
import { Frame, OneOpen, SignIn, Split } from "./live";
import { LIST_ROWS } from "./samples";
import { ClosedTable, Sample, Section } from "./ui";

const nothing = () => {};

const SCREENS: string[][] = [
  ["Every page", "src/app/layout.tsx"],
  ["Sign in, /login", "src/app/login/page.tsx"],
  ["List, /", "src/app/page.tsx"],
  ["Open passage frame", "src/app/a/[id]/layout.tsx"],
  ["Split", "src/app/a/[id]/split/page.tsx"],
  ["Relate", "src/app/a/[id]/relate/page.tsx"],
  ["Summarize", "src/app/a/[id]/summarize/page.tsx"],
];

const SIZES: string[][] = [
  ["Page column (sign in, list)", "720px, centred", "Same"],
  ["Open passage", "Full width, 24px sides. The bar does not wrap", "Same"],
  ["Split", "Passage and a 260px rules column, up to 912px", "The 260px column stays"],
  ["Relate", "Diagram fills the window, never under 1024px. Palette in four columns", "Diagram scrolls sideways"],
  ["Summarize", "Form under the diagram. Side by side from 1440px", "Stacked"],
  ["New arc sheet", "480px", "Window less 48px"],
  ["Dialogs", "360px", "Window less 48px"],
];

const WRITTEN: string[][] = [
  ["Date", "2026-09-05, New York time, taken from the saved id. No time of day"],
  ["Proposition number", "1, 2, 3 in order"],
  ["Verse number", "A small pill before the first word of the verse"],
  ["Internal arc id", "a1, a2 in questions and in the missing list"],
  ["Status", "split, relating, complete, shown in capitals"],
];

export function Layout() {
  return (
    <>
      <Section n={14}>
        <p className="dz-label">Sign in</p>
        <OneOpen kind="signin" section={14}>
          <Sample label="Heading over a 360px form" flush>
            <SignIn>
              <div className="page" style={{ margin: 0 }}>
                <h1>arcing</h1>
                <LoginForm onSignedIn={nothing} />
              </div>
            </SignIn>
          </Sample>
        </OneOpen>
        <Sample label="List: title and New arc, then rows" flush>
          <div className="dz-measure">
            <div className="page" style={{ margin: 0 }}>
              <SeriesList items={LIST_ROWS} onOpen={nothing} onNew={nothing} />
            </div>
          </div>
        </Sample>
        <Sample label="Open passage: bar, screen body, then the notice" wide flush stage>
          <Frame showNotice>
            <Split />
          </Frame>
        </Sample>
        <ClosedTable name="Screens and their files" head={["Screen", "File"]} rows={SCREENS} />
      </Section>

      <Section n={15}>
        <p>
          Every button and field is at least 44px tall. A word in Split is 44px tall but only as wide as the word. The only
          gesture is a tap or click.
        </p>
        <ClosedTable name="What changes with width" head={["Piece", "iPad sideways, 1024px, and wider", "Narrower"]} rows={SIZES} />
      </Section>

      <Section n={16}>
        <Sample label="A date and a reference, as the list writes them">
          <div className="dz-line">
            <span className="date">2026-09-05</span>
            <span className="reference">Romans 12:1-2</span>
            <span className="status">relating</span>
          </div>
        </Sample>
        <ClosedTable name="How things are written" head={["Thing", "Written as"]} rows={WRITTEN} />
      </Section>

      <Section n={17}>
        <p>Today &quot;arc&quot; means both the saved study and one bracket, and the list is called both Arcs and Series.</p>
        <ClosedTable
          name="Today's word and the ruled word"
          head={["Today", "Ruled, not built", "Where"]}
          rows={[
            ["Arcs (list heading)", "Passages", "List"],
            ["Series (back button)", "Passages", "Bar"],
            ["New arc", "New passage", "List, new sheet"],
            ["No arcs yet. Start one.", "No passages yet. Start one.", "List"],
            ["Loading arcs.", "Loading passages.", "List"],
            ["Could not load your arcs.", "Could not load your passages.", "List"],
            ["This arc changed somewhere else.", "This passage changed somewhere else.", "Banner"],
            ["These arcs come apart:", "No change: these are brackets", "Dialogs"],
            ["One arc spanning the whole passage", "No change: a bracket", "Summarize"],
          ]}
        />
        <ClosedTable
          name="Other words in use"
          head={["Kind", "Words"]}
          rows={[
            ["Actions", "Split, Rejoin, Relate, Relabel, Dissolve, Summarize, Create, Cancel, Reload, Overwrite, Restore, Discard, Remove, Up, Add level, Mark complete, Try again, Sign in"],
            ["Confirm buttons", "Split anyway, Rejoin anyway, Dissolve anyway, Remove anyway"],
            ["Save states", "Saved, Saving, Unsaved, Offline, Conflict"],
            ["Sentence errors", "That password is not right. Too many attempts. Wait a minute. Could not reach the server. Could not load your arcs. Could not save automatically. Your changes are kept on this device."],
            ["Other errors", "ESV unavailable, paste the text. Sign in again. a reference is required. pasted text is empty. reference is too long. unknown"],
            ["Licence", ESV_NOTICE],
          ]}
        />
      </Section>

      <Section n={18}>
        <p>
          Cmd or Ctrl with Z undoes, with Shift it redoes, except while typing in a field. Split works with Tab, one stop per
          word. Nothing on the diagram can be selected from the keyboard. The app is built for a mouse.
        </p>
        <Sample label="Tab through these to see the focus looks">
          <div className="dz-line">
            <div className="summarize-screen">
              <input aria-label="Focus sample field" />
            </div>
            <div className="split-screen">
              <span className="words passage">
                <button type="button" className="word">
                  word
                </button>
              </span>
            </div>
            <button type="button">Button</button>
          </div>
        </Sample>
        <ClosedTable
          name="Contrast on paper"
          head={["What", "Ratio", "Needed"]}
          rows={[
            ["Ink text", "16.5 to 1", "4.5"],
            ["Accent text", "6.3 to 1", "4.5"],
            ["Destructive text", "6.1 to 1", "4.5"],
            ["Amber text", "4.7 to 1", "4.5"],
            ["Dimmed ink", "about 6.3 to 1", "4.5"],
            ["Field and button borders", "about 1.5 to 1", "3 is usual for control edges"],
          ]}
        />
        <ClosedTable
          name="Names and structure"
          head={["Area", "Today"]}
          rows={[
            ["Diagram", "Read as one image named after the reference, which hides what can be pressed"],
            ["Level controls and dropdowns", "Named"],
            ["Save chip", "A change is not announced"],
            ["Dialogs", "Named. Focus does not move into them, and Escape does nothing"],
            ["Tabs", "Roles and selected state. No arrow keys"],
            ["Errors and banners", "Announced"],
            ["Headings", "No main heading on the three passage screens"],
          ]}
        />
      </Section>
    </>
  );
}
