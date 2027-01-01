"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ComponentProps,
  type MouseEvent,
  type ReactNode,
} from "react";
import SeriesPage from "@/app/page";
import { useArcStore } from "@/client/store";
import { ArcFrame, type ArcTab } from "@/components/ArcFrame";
import { ArcSvg } from "@/components/ArcSvg";
import { ArcWorkspace } from "@/components/ArcWorkspace";
import { LoginForm } from "@/components/LoginForm";
import { NewArcSheet } from "@/components/NewArcSheet";
import { RelateView } from "@/components/RelateView";
import { SplitView } from "@/components/SplitView";
import { SummarizeView } from "@/components/SummarizeView";
import { setCircled } from "@/core/arcTree";
import { memberKey } from "@/core/tree";
import type { ArcDoc, Member } from "@/core/types";
import { APART, CIRCLE_MISSING, ROOTED, SUMMARY_READY, SUMMARY_STARTED, WITH_VERSES } from "./samples";
import { Picker, Sample } from "./ui";

const nothing = () => {};

// ---------------------------------------------------------------------------
// The local stand-in. The app's own fetch calls are made the moment a form is
// submitted or a screen mounts, so the real fetch is swapped out around exactly
// that moment and put straight back. Nothing leaves the page.

type Answer = () => Promise<Response>;

const reply = (status: number, body: unknown): Answer => () =>
  Promise.resolve(new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } }));
const never: Answer = () => new Promise<Response>(() => {});
const unreachable: Answer = () => Promise.reject(new TypeError("stand-in: no server"));

let kept: typeof window.fetch | null = null;
function install(answer: Answer): void {
  kept = window.fetch;
  window.fetch = answer;
}
function restore(): void {
  if (kept) window.fetch = kept;
  kept = null;
}

function submitWithStandIn(form: HTMLFormElement, answer: Answer): void {
  install(answer);
  try {
    form.requestSubmit();
  } finally {
    restore();
  }
}

function OnCommit({ run }: { run: () => void }) {
  useEffect(() => run());
  return null;
}

/** Effects run in order: swap, the screen's own first load, put back. */
function StandIn({ answer, children }: { answer: Answer; children: ReactNode }) {
  return (
    <>
      <OnCommit run={() => install(answer)} />
      {children}
      <OnCommit run={restore} />
    </>
  );
}

/** A form must not exist before the page is live, or a press would send it natively. */
function useMounted(): boolean {
  return useSyncExternalStore(
    () => nothing,
    () => true,
    () => false,
  );
}

// ---------------------------------------------------------------------------
// Pieces that may only be open once: they repeat element ids, or (RelateView)
// share the one global selection.

export type Kind = "signin" | "sheet" | "relate" | "summarize";
export const FIRST_OPEN: Record<Kind, number> = { signin: 9, sheet: 9, relate: 13, summarize: 13 };

export const OpenContext = createContext<{ open: Record<Kind, number>; show: (kind: Kind, section: number) => void }>({
  open: FIRST_OPEN,
  show: nothing,
});

export function OneOpen({ kind, section, children }: { kind: Kind; section: number; children: ReactNode }) {
  const { open, show } = useContext(OpenContext);
  const mounted = useMounted();
  if (!mounted) return null;
  if (open[kind] === section) return <>{children}</>;
  return (
    <div className="dz-picker">
      <span>Open in section {open[kind]}. Only one copy can be open at a time.</span>
      <button type="button" className="dz-pick" data-dz-pick="" onClick={() => show(kind, section)}>
        Show it here
      </button>
    </div>
  );
}

/** Runs once the sample has drawn, to press the app's own control. */
function useAfterDraw(act: (root: HTMLDivElement) => void) {
  const ref = useRef<HTMLDivElement>(null);
  const first = useRef(act);
  useEffect(() => {
    const timer = setTimeout(() => {
      if (ref.current) first.current(ref.current);
    }, 0);
    return () => clearTimeout(timer);
  }, []);
  return ref;
}

const press = (root: Element, selector: string) => root.querySelector<HTMLElement>(selector)?.click();

// ---------------------------------------------------------------------------
// Forms

/** Answers the form's own submit button inside the page. */
function Answered({
  answer,
  auto,
  prepare,
  children,
}: {
  answer: Answer;
  /** Submit once on opening, so the state shows without a press. */
  auto: boolean;
  prepare?: (root: Element) => void;
  children: ReactNode;
}) {
  const ref = useAfterDraw((root) => {
    prepare?.(root);
    const form = root.querySelector("form");
    if (auto && form) submitWithStandIn(form, answer);
  });
  function onClickCapture(event: MouseEvent) {
    const button = (event.target as Element).closest<HTMLButtonElement>('button[type="submit"]');
    if (!button?.form) return;
    event.preventDefault();
    submitWithStandIn(button.form, answer);
  }
  return (
    <div ref={ref} onClickCapture={onClickCapture}>
      {children}
    </div>
  );
}

const SIGN_IN = [
  ["idle", "At rest"],
  ["bad", "Wrong password"],
  ["throttled", "Too many tries"],
  ["offline", "No network"],
  ["busy", "Waiting"],
] as const;

const SIGN_IN_ANSWERS = {
  idle: reply(401, {}),
  bad: reply(401, {}),
  throttled: reply(429, {}),
  offline: unreachable,
  busy: never,
};

/** The real LoginForm, alone or inside whatever the app puts around it. */
export function SignIn({ children }: { children?: ReactNode }) {
  const [state, setState] = useState<(typeof SIGN_IN)[number][0]>("idle");
  return (
    <>
      <Picker name="Sign in states" options={SIGN_IN} value={state} onChange={setState} />
      <Answered key={state} answer={SIGN_IN_ANSWERS[state]} auto={state !== "idle"}>
        {children ?? <LoginForm onSignedIn={nothing} />}
      </Answered>
    </>
  );
}

const SHEET = [
  ["fetch", "Fetch tab"],
  ["paste", "Paste tab"],
  ["esv", "ESV unavailable"],
  ["signedout", "Signed out"],
  ["server", "Server message"],
  ["offline", "No network"],
  ["busy", "Waiting"],
] as const;

const SHEET_ANSWERS = {
  fetch: reply(400, { error: "a reference is required" }),
  paste: reply(400, { error: "pasted text is empty" }),
  esv: reply(503, {}),
  signedout: reply(401, {}),
  server: reply(400, { error: "a reference is required" }),
  offline: unreachable,
  busy: never,
};

/** The real NewArcSheet, held inside its own box. */
export function Sheet() {
  const [state, setState] = useState<(typeof SHEET)[number][0]>("paste");
  return (
    <>
      <Picker name="New arc sheet states" options={SHEET} value={state} onChange={setState} />
      <Sample label="New arc sheet" stage height={640}>
        <Answered
          key={state}
          answer={SHEET_ANSWERS[state]}
          auto={state !== "fetch" && state !== "paste"}
          prepare={state === "paste" ? (root) => press(root, '[role="tab"]:nth-of-type(2)') : undefined}
        >
          <NewArcSheet onCreated={nothing} onClose={() => setState("fetch")} />
        </Answered>
      </Sample>
    </>
  );
}

// ---------------------------------------------------------------------------
// Screen bodies and their questions. Each keeps its own copy of the document.

export function Split() {
  const [doc, setDoc] = useState(WITH_VERSES);
  return <SplitView doc={doc} onChange={setDoc} />;
}

/** SplitView with its question open: a word inside an arc was pressed. */
export function SplitQuestion() {
  const [doc, setDoc] = useState(ROOTED);
  const ref = useAfterDraw((root) => press(root, '[data-word-start="2"]'));
  return (
    <div ref={ref}>
      <SplitView doc={doc} onChange={setDoc} />
    </div>
  );
}

export const RELATE_STATES = [
  ["none", "Nothing selected"],
  ["two", "Two neighbours"],
  ["apart", "Not neighbours"],
  ["arc", "Arc selected"],
  ["missing", "Circle missing"],
  ["relabel", "Relabel"],
  ["dissolve", "Dissolve question"],
] as const;
export type RelateState = (typeof RELATE_STATES)[number][0];

const prop = (ref: string): Member => ({ kind: "prop", ref });
const arc = (ref: string): Member => ({ kind: "arc", ref });

const RELATE: Record<RelateState, { doc: ArcDoc; selection: Member[]; press?: string }> = {
  none: { doc: APART, selection: [] },
  two: { doc: APART, selection: [prop("p1"), prop("p2")] },
  apart: { doc: APART, selection: [prop("p1"), prop("p3")] },
  arc: { doc: ROOTED, selection: [arc("a2")] },
  missing: { doc: CIRCLE_MISSING, selection: [arc("a2")] },
  relabel: { doc: ROOTED, selection: [arc("a2")], press: ".arc-actions-row button:not(.destructive)" },
  dissolve: { doc: ROOTED, selection: [arc("a1")], press: ".arc-actions-row .destructive" },
};

/** The real RelateView, with its selection preset in the global store. */
export function Relate({ state }: { state: RelateState }) {
  const preset = RELATE[state];
  const [doc, setDoc] = useState(preset.doc);
  useEffect(() => {
    useArcStore.setState({ selection: preset.selection });
    return () => useArcStore.setState({ selection: [] });
  }, [preset]);
  const ref = useAfterDraw((root) => {
    if (preset.press) press(root, preset.press);
  });
  return (
    <div ref={ref}>
      <RelateView doc={doc} onChange={setDoc} />
    </div>
  );
}

export const SUMMARIZE_STATES = [
  ["started", "Not ready"],
  ["ready", "Ready to complete"],
  ["remove", "Remove question"],
] as const;
export type SummarizeState = (typeof SUMMARIZE_STATES)[number][0];

export function Summarize({ state }: { state: SummarizeState }) {
  const [doc, setDoc] = useState(state === "started" ? SUMMARY_STARTED : SUMMARY_READY);
  const ref = useAfterDraw((root) => {
    if (state === "remove") press(root, '[aria-label="Remove level 1"]');
  });
  return (
    <div ref={ref}>
      <SummarizeView doc={doc} onChange={setDoc} />
    </div>
  );
}

/** The diagram with its selection and circle targets, kept to this sample. */
export function PickableArc() {
  const [doc, setDoc] = useState(CIRCLE_MISSING);
  const [selection, setSelection] = useState<Member[]>([arc("a1")]);
  function toggle(unit: Member) {
    const key = memberKey(unit);
    setSelection((now) =>
      now.some((u) => memberKey(u) === key) ? now.filter((u) => memberKey(u) !== key) : [...now, unit],
    );
  }
  return (
    <div className="arc-scroll">
      <ArcSvg
        doc={doc}
        selection={selection}
        onSelectUnit={toggle}
        onCircle={(id, index) => setDoc(setCircled(doc, id, index))}
      />
    </div>
  );
}

// ---------------------------------------------------------------------------
// The frame around an open passage. Undo and Redo do nothing here, so the key
// shortcut each copy adds can never undo another sample.

export function Frame({
  history = true,
  summarize = true,
  ...over
}: { history?: boolean; summarize?: boolean } & Partial<ComponentProps<typeof ArcFrame>>) {
  const [tab, setTab] = useState<ArcTab>("split");
  return (
    <ArcFrame
      reference={ROOTED.passage.reference}
      tab={tab}
      onTab={setTab}
      onSeries={nothing}
      saveState="saved"
      canSummarize={summarize}
      canUndo={history}
      canRedo={false}
      onUndo={nothing}
      onRedo={nothing}
      showNotice={false}
      conflictDoc={null}
      onReload={nothing}
      onOverwrite={nothing}
      needsLogin={false}
      onSignedIn={nothing}
      mirrored={null}
      onRestore={nothing}
      onDiscard={nothing}
      {...over}
    >
      {over.children ?? null}
    </ArcFrame>
  );
}

// ---------------------------------------------------------------------------
// Real screens whose states live inside them, shown by answering their first load.

const LIST_ANSWERS = {
  loading: never,
  failed: reply(500, {}),
  unreadable: reply(200, { arcs: [], unreadable: ["sample"] }),
};

export function ListScreen({ state }: { state: keyof typeof LIST_ANSWERS }) {
  const mounted = useMounted();
  if (!mounted) return null;
  return (
    <StandIn answer={LIST_ANSWERS[state]}>
      <SeriesPage />
    </StandIn>
  );
}

export function ArcLoading() {
  const mounted = useMounted();
  if (!mounted) return null;
  return (
    <StandIn answer={never}>
      <ArcWorkspace id="design-sample">{null}</ArcWorkspace>
    </StandIn>
  );
}
