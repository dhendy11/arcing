# Arcing design page build spec

Repo `arcing`, branch from `main` (`a43c5ab`). Read first: `AGENTS.md` (this Next.js differs from older ones). In the EA repo, `/Users/drewhenderson/Documents/Programming/EA/projects/design-packets/`:
`README.md` (the 23 sections), `basic-controls.md`, `audits/arcing-audit.md` (every fact and line), `arcing-names.csv` (all seven ruled keep by Drew, 2026-12-31).
Working example of the approved format, for structure only, not looks: `/Users/drewhenderson/Documents/Programming/madori/madori-design-page/src/app/dev/design/` (read only).

## Outcome
`/dev/design` shows the 23 sections for Arcing: what each piece is, when to use it, what it looks like in every state. It shows the app as it is today, faults included, and says so.

## Limits
- Change nothing outside `src/app/dev/design/` and `docs/design/`. Copy the audit and the names table into `docs/design/`. No change to a screen, component, stylesheet, `src/proxy.ts` or the live app; the rulings are built later by an Arcing session.
- Developer copy only: the page calls `notFound()` when `NODE_ENV` is `production`, with a test. It stays behind the app's sign-in.
- The app's real components and classes, never a drawn copy. If a piece cannot be shown, list it with the reason.
- The sample is `piperRomansDoc()`, the only sample passage the app allows. Any sample that shows passage text shows the ESV notice beside it. Where verse pills need verses, add them to a copy of that document.
- No request on load or from any press. Nothing written to the browser storage the real app reads. Sign-in and new-passage error states: answer the request inside the page with a local stand-in and put the real one back afterwards.
- `RelateView` keeps its selection in the one global store: preset it, show one open copy at a time, and reset it when the page closes.
- `ArcFrame` adds a page-wide undo key listener and its dialog is fixed to the window. Hold dialogs in a wrapper with a transform so they stay in their sample, and make no sample undo another.
- The page's own CSS only places things, with class names that cannot clash. No new dependency. No emojis, no em dashes in text you write.

## Format (approved by Drew on Forged and Suke)
- Groups: The product (1-3), Styles (4-8), Components (9-13), Layout and content (14-18), Keeping it one system (19-23).
- Contents: a sticky column from 1024px, a closed list at the top below that. No sideways page scroll at 390px; wide tables and the 1024px diagram scroll inside themselves.
- Section 2 holds every rule once, in about ten lines: Rule, Checked automatically, Source. Other sections do not repeat them.
- Samples are open. Reference tables and evidence are closed, labelled with their name and count. Samples in a section share one left edge.
- Plain words. File paths belong in closed tables only.

## Decided here
- 1: line a1, ruled. Used on a computer with a mouse, and on an iPad held sideways. Not on a phone.
- 2: include the rulings (a2 one version of each control, a3 Passage and arc, a4 the name and icon, a5 Sign out, a6 questions dim the page and close with Escape, a7 nothing moves), then the earlier ones the audit cites: ESV notice wherever passage text shows, the tool never suggests, all 18 relationships always visible, system lettering for controls and Georgia for the passage. Mark each ruling not built yet as "ruled, not built".
- 3: say there is no logo or icon yet and that a small arc is ruled. Do not draw one.
- 8: nothing moves, ruled.
- 9 and 10: every control in use, live, numbered from the checklist; unused ones in one closed list. Show missing states plainly.
- 13: the arc diagram first, then the Split, Relate and Summarize bodies, the palette and the save states. All 18 relationships are read from `core/relationships.ts`, not typed in.
- 17: today's words beside the ruled word. A saved study is a Passage; arc is only the bracket.
- 19: a new or rebuilt control starts from a library: Base UI for behavior, Sonner for notices. None is installed today. The pop-up questions move to the Base UI dialog when a6 is built. The arc diagram stays ours, since no library has it.
- 21: the audit's two duplicate tables, closed, each naming the one to keep, and a closed list of the faults it found. Say nothing has been merged.
- 22: one open item: a new look is a separate picture after the tidy (a2). The circled single proposition keeps its oval.

## Test that it stays complete
Every file under `src/components/`, and every class in `src/app/globals.css`, is drawn on the page or listed with a reason. It reads the files from disk and fails with the name of anything that is neither, and when a listed one is gone. Prove it once with a throwaway file and a throwaway class, then remove both.

## Done when
Last run, in the foreground, all clean: `npx vitest run --maxWorkers=2`, `npx eslint .`, `npx tsc --noEmit`. The page tests also cover: 23 sections once each and in order, every contents link resolves, no request on load, no repeated element id, not found in production.
No production build and no browser run; that is checked afterwards. Commit. Report the exact test output, each piece not shown with its reason, any audit line that proved wrong, and anything in this spec not done.
