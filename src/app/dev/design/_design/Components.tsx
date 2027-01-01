"use client";

import { useState, type ReactNode } from "react";
import type { SaveState } from "@/client/store";
import { ArcSvg } from "@/components/ArcSvg";
import { EsvNotice } from "@/components/EsvNotice";
import { Palette } from "@/components/Palette";
import { SaveChip } from "@/components/SaveChip";
import { SeriesList } from "@/components/SeriesList";
import { connectorChoices } from "@/core/relationships";
import { CONTROLS, UNUSED, type ControlNumber } from "./controls";
import {
  ArcLoading,
  Frame,
  ListScreen,
  OneOpen,
  PickableArc,
  Relate,
  RELATE_STATES,
  Sheet,
  SignIn,
  Split,
  SplitQuestion,
  Summarize,
  SUMMARIZE_STATES,
  type RelateState,
  type SummarizeState,
} from "./live";
import { APART, LIST_ROWS, ROOTED } from "./samples";
import { Closed, ClosedTable, Picker, Sample, Section } from "./ui";

const nothing = () => {};
const SAVE_STATES: SaveState[] = ["saved", "saving", "unsaved", "offline", "conflict"];

// Controls with no component of their own: the app's classes on plain elements.

function Segmented() {
  const [chosen, setChosen] = useState<number | null>(null);
  return (
    <div className="arc-actions">
      <div className="circle-choice" role="group" aria-label="Circled member sample">
        <h4>Circled member</h4>
        {["Proposition 1", "Proposition 2"].map((label, i) => (
          <button key={label} type="button" aria-pressed={chosen === i} onClick={() => setChosen(i)}>
            {label}
          </button>
        ))}
        {chosen === null ? <p className="circle-missing">Amber text shows while neither is chosen.</p> : null}
      </div>
    </div>
  );
}

function Connector() {
  const [value, setValue] = useState("");
  return (
    <div className="level">
      <div className="connector-field">
        <input aria-label="Sample connector" value={value} onChange={(e) => setValue(e.target.value)} />
        <select
          aria-label="Sample connector choices"
          value=""
          onChange={(e) => setValue(e.target.value.replace(/ \(.*\)$/, ""))}
        >
          <option value="">{"Choose\u2026"}</option>
          {connectorChoices().map((group) => (
            <optgroup key={group.heading} label={group.heading}>
              {group.choices.map((c) => (
                <option key={`${c.phrase}-${c.relName}`} value={`${c.phrase} (${c.relName})`}>
                  {`${c.phrase} (${c.relName})`}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
      </div>
    </div>
  );
}

function SaveStates() {
  return (
    <div className="dz-line">
      {SAVE_STATES.map((state) => (
        <SaveChip key={state} state={state} />
      ))}
    </div>
  );
}

const CONTROL_SAMPLES: Record<ControlNumber, ReactNode> = {
  1: (
    <>
      <Sample label="Main button, written four times">
        <div className="dz-line">
          <div className="series-head">
            <button type="button">New arc</button>
          </div>
          <div className="login">
            <button type="submit">Sign in</button>
          </div>
          <div className="sheet-actions">
            <button type="submit">Create</button>
          </div>
          <div className="summarize-screen">
            <button type="button">Mark complete</button>
          </div>
        </div>
      </Sample>
      <Sample label="Plain button: banner, sheet, dialog">
        <div className="dz-line">
          <div className="banner" style={{ margin: 0 }}>
            <button type="button">Reload</button>
          </div>
          <div className="sheet-actions">
            <button type="button">Cancel</button>
          </div>
          <div className="modal-actions">
            <button type="button">Cancel</button>
          </div>
        </div>
      </Sample>
      <Sample label="Destructive: the outline opens a question, the filled one answers it">
        <div className="dz-line">
          <div className="arc-actions">
            <button type="button" className="destructive">
              Dissolve
            </button>
          </div>
          <div className="modal-actions">
            <button type="button" className="destructive">
              Dissolve anyway
            </button>
          </div>
        </div>
      </Sample>
    </>
  ),
  2: (
    <Sample label="Rejoin bar" wide>
      <div className="split-screen">
        <ol className="propositions">
          <li>
            <button type="button" className="divider" aria-label="Rejoin sample">
              <span>X</span>
            </button>
          </li>
        </ol>
      </div>
    </Sample>
  ),
  4: (
    <Sample label="The only text link is in the ESV notice">
      <EsvNotice />
    </Sample>
  ),
  8: (
    <Sample label="Summarize field. Sign in and the new arc sheet carry two more copies" wide>
      <div className="summarize-screen">
        <input aria-label="Sample text field" />
      </div>
    </Sample>
  ),
  9: (
    <OneOpen kind="sheet" section={9}>
      <Sheet />
    </OneOpen>
  ),
  14: (
    <OneOpen kind="signin" section={9}>
      <Sample label="The sign in form">
        <SignIn />
      </Sample>
    </OneOpen>
  ),
  16: (
    <>
      <Sample label="Label and help line">
        <div className="summarize-screen">
          <label>Main point</label>
          <p className="field-hint">In one sentence: the top of the stack.</p>
        </div>
      </Sample>
      <Sample label="Level label, one size smaller">
        <div className="level">
          <label>Level 1</label>
        </div>
      </Sample>
      <Sample label="Error line. There is no required mark">
        <div className="login">
          <p role="alert">That password is not right.</p>
        </div>
      </Sample>
    </>
  ),
  20: (
    <Sample label="Circled member choice">
      <Segmented />
    </Sample>
  ),
  21: (
    <Sample label="Connector dropdown, which only fills the field beside it">
      <Connector />
    </Sample>
  ),
  37: (
    <Sample label="Screen tabs. Fetch and Paste in the sheet are a second copy" wide flush>
      <Frame />
    </Sample>
  ),
  38: (
    <Sample label="Bar on a new passage: Summarize, Undo and Redo switched off" wide flush>
      <Frame history={false} summarize={false} />
    </Sample>
  ),
  39: (
    <Sample label="Back to the list" wide>
      <div className="bar">
        <button type="button">Series</button>
        <span className="frame-reference">Romans 12:1-2</span>
      </div>
    </Sample>
  ),
  44: (
    <Sample label="Save states. The list shows status as capitals instead (row 49)">
      <SaveStates />
    </Sample>
  ),
  45: (
    <Sample label="Palette tag">
      <div className="palette-row">
        <span className="ring">circle the main one</span>
      </div>
    </Sample>
  ),
  48: (
    <>
      <Sample label="Rules panel" wide>
        <div className="split-screen">
          <aside className="rules">
            <h2>Piper on splitting</h2>
            <p>A bordered panel.</p>
          </aside>
        </div>
      </Sample>
      <Sample label="Arc actions panel">
        <div className="arc-actions">
          <div className="arc-actions-row">
            <button type="button">Relabel</button>
          </div>
        </div>
      </Sample>
    </>
  ),
  49: (
    <Sample label="The list and its rows">
      <div className="dz-measure">
        <SeriesList items={LIST_ROWS} onOpen={nothing} onNew={nothing} />
      </div>
    </Sample>
  ),
  55: (
    <>
      <Sample label="Page titles, two sizes">
        <div className="page" style={{ margin: 0, padding: 0 }}>
          <h1>Sign in title, 24px</h1>
        </div>
        <div className="series-head">
          <h1>List title, 20px</h1>
        </div>
      </Sample>
      <Sample label="Section titles, three looks">
        <div className="levels">
          <h2>Levels title, 16px</h2>
        </div>
        <div className="circle-choice">
          <h4>Chooser title, 15px</h4>
        </div>
        <div className="palette-group">
          <h4>Palette column head, 13px</h4>
        </div>
      </Sample>
    </>
  ),
};

const STATES: string[][] = [
  ["Main button", "None", "None", "Browser ring", "Outline on Mark complete. Sign in and Create look unchanged", "None", "None"],
  ["Plain button", "None", "None", "Browser ring", "Dim in the bar. Up looks unchanged", "None", "None"],
  ["Destructive button", "None", "None", "Browser ring", "None", "None", "None"],
  ["Rejoin bar", "8% tint", "None", "Tint and browser ring", "None", "None", "None"],
  ["Word in Split", "Tint and caret", "None", "Tint, caret and browser ring", "None", "None", "None"],
  ["List row", "8% tint", "None", "Tint and browser ring", "None", "None", "None"],
  ["Palette row", "8% tint", "None", "Tint and browser ring", "Text dims only when the row itself does not fit", "None", "Reason printed"],
  ["Text fields", "None", "None", "Accent outline", "None", "None", "Bold line below"],
  ["Dropdown", "None", "None", "Browser ring", "None", "None", "None"],
  ["Tabs", "None", "None", "Browser ring", "Dim, unless also selected", "None", "None"],
];

function RelateBody() {
  const [state, setState] = useState<RelateState>("missing");
  return (
    <OneOpen kind="relate" section={13}>
      <Picker name="Relate states" options={RELATE_STATES} value={state} onChange={setState} />
      <Sample label="Relate" wide flush stage passage>
        <div className="dz-inset">
          <Relate key={state} state={state} />
        </div>
      </Sample>
    </OneOpen>
  );
}

function SummarizeBody() {
  const [state, setState] = useState<SummarizeState>("started");
  return (
    <OneOpen kind="summarize" section={13}>
      <Picker name="Summarize states" options={SUMMARIZE_STATES} value={state} onChange={setState} />
      <Sample label="Summarize. The app itself shows no ESV notice here, which is a fault" wide flush stage passage>
        <div className="dz-inset">
          <Summarize key={state} state={state} />
        </div>
      </Sample>
    </OneOpen>
  );
}

const LIST_LABELS = { loading: "List loading", failed: "List failed to load", unreadable: "One saved file unreadable" };

export function Components() {
  return (
    <>
      <Section n={9}>
        {CONTROLS.map(([n, name, verdict]) => (
          <div key={n} data-control={n}>
            <h4>
              {n}. {name} ({verdict})
            </h4>
            {CONTROL_SAMPLES[n]}
          </div>
        ))}
        <Closed name="Checklist lines not used" count={UNUSED.length}>
          <ul className="dz-list">
            {UNUSED.map(([n, name]) => (
              <li key={n}>
                {n}. {name}
              </li>
            ))}
          </ul>
        </Closed>
      </Section>

      <Section n={10}>
        <p>
          Missing today: no control has a pressed look, no button shows that it is working, and most have no hover look.
          Point at a live sample, or Tab to it, to see what it has.
        </p>
        <Sample label="Switched off: the bar button dims, Mark complete becomes an outline, Up does not change">
          <div className="dz-line">
            <div className="bar">
              <button type="button" disabled>
                Undo
              </button>
            </div>
            <div className="summarize-screen">
              <button type="button" disabled>
                Mark complete
              </button>
            </div>
            <div className="level">
              <button type="button" disabled>
                Up
              </button>
            </div>
          </div>
        </Sample>
        <Sample label="Busy: Sign in and Create are switched off but look ready">
          <div className="dz-line">
            <div className="login">
              <button type="submit" disabled>
                Sign in
              </button>
            </div>
            <div className="sheet-actions">
              <button type="submit" disabled>
                Create
              </button>
            </div>
          </div>
        </Sample>
        <Sample label="Chosen: a tab, then a segmented choice">
          <div className="dz-line">
            <div className="bar">
              <div role="tablist" aria-label="Sample tabs">
                <button type="button" role="tab" aria-selected>
                  Split
                </button>
                <button type="button" role="tab" aria-selected={false}>
                  Relate
                </button>
              </div>
            </div>
            <div className="arc-actions">
              <button type="button" aria-pressed>
                Proposition 2
              </button>
            </div>
          </div>
        </Sample>
        <Sample label="Current row, and rows that do not fit, while relabelling" wide>
          <Palette doc={ROOTED} units={[]} relabelArcId="a2" currentCode="AcPur" onPick={nothing} />
        </Sample>
        <ClosedTable
          name="States by control"
          head={["Control", "Hover", "Pressed", "Focused", "Switched off", "Loading", "Error"]}
          rows={STATES}
        />
      </Section>

      <Section n={11}>
        <p>
          The app has no pop-up notices and no drawers. Undo and Redo in the bar take back any edit, up to 200 steps.
          Questions are asked before arcs come apart or written text is lost. Today nothing behind a question is dimmed or
          blocked.
        </p>
        <Sample label="Saved somewhere else" wide flush>
          <Frame conflictDoc={ROOTED} saveState="conflict" />
        </Sample>
        <Sample label="Unsaved changes found on this device" wide flush>
          <Frame mirrored={ROOTED} />
        </Sample>
        <Sample label="Question before a split takes arcs apart" wide stage passage>
          <SplitQuestion />
        </Sample>
        <p className="dz-label">Question before Dissolve</p>
        <OneOpen kind="relate" section={11}>
          <Sample label="Relate, with the question open" flush stage passage>
            <div className="dz-inset">
              <Relate state="dissolve" />
            </div>
          </Sample>
        </OneOpen>
        <p className="dz-label">Question before a level with text is removed</p>
        <OneOpen kind="summarize" section={11}>
          <Sample label="Summarize, with the question open" flush stage passage>
            <div className="dz-inset">
              <Summarize state="remove" />
            </div>
          </Sample>
        </OneOpen>
        <p className="dz-label">Sign in again, over the work</p>
        <OneOpen kind="signin" section={11}>
          <Sample label="The session expired" flush stage height={460}>
            <SignIn>
              <Frame needsLogin />
            </SignIn>
          </Sample>
        </OneOpen>
        <p className="dz-label">New arc, over the list</p>
        <OneOpen kind="sheet" section={11}>
          <Sheet />
        </OneOpen>
      </Section>

      <Section n={12}>
        <p>
          Opening a passage while the server cannot be reached leaves &quot;Loading&quot; on screen for good. A list that
          fails to load offers no way to try again. An address with no saved passage returns to the list.
        </p>
        <Sample label="Empty list">
          <div className="dz-measure">
            <SeriesList items={[]} onOpen={nothing} onNew={nothing} />
          </div>
        </Sample>
        {(["loading", "failed", "unreadable"] as const).map((state) => (
          <Sample key={state} label={LIST_LABELS[state]} flush look>
            <div className="dz-measure">
              <ListScreen state={state} />
            </div>
          </Sample>
        ))}
        <Sample label="Passage loading" flush look>
          <div className="dz-measure">
            <ArcLoading />
          </div>
        </Sample>
        <Sample label="Offline. Sign in and New arc have their own lines, under rows 14 and 9">
          <SaveChip state="offline" />
        </Sample>
      </Section>

      <Section n={13}>
        <Sample label="Arc diagram, view only" flush passage>
          <div className="dz-inset">
            <div className="arc-scroll">
              <ArcSvg doc={ROOTED} />
            </div>
          </div>
        </Sample>
        <Sample label="Arc diagram, one arc selected and one circle missing. Press to select or circle" flush passage>
          <div className="dz-inset">
            <PickableArc />
          </div>
        </Sample>
        <Sample label="Split, with verse numbers" wide stage passage>
          <Split />
        </Sample>
        <RelateBody />
        <SummarizeBody />
        <Sample label="Palette, nothing selected" wide>
          <Palette doc={APART} units={[]} onPick={nothing} />
        </Sample>
        <Sample label="Palette, two neighbours selected" wide>
          <Palette
            doc={APART}
            units={[
              { kind: "prop", ref: "p1" },
              { kind: "prop", ref: "p2" },
            ]}
            onPick={nothing}
          />
        </Sample>
        <Sample label="Save states">
          <SaveStates />
        </Sample>
      </Section>
    </>
  );
}
