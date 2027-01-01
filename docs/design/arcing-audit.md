# Arcing audit (whole app)

Source: `/Users/drewhenderson/Documents/Programming/arcing`, branch main, commit a43c5ab, clean tree, level with origin/main. One checkout only (`git worktree list` shows no other). Read from source only. Nothing was run, built or viewed in a browser, so every "looks" statement is inferred from the code.

Scope: every screen. `/login` (public), `/` (list), `/a/[id]/split`, `/a/[id]/relate`, `/a/[id]/summarize`. All but `/login` need the session cookie (src/proxy.ts:23, src/server/routeGuard.ts:8-14).

Paths below are relative to `src/`. `g` = app/globals.css, `c/` = components/, `ws` = c/ArcWorkspace.tsx.

## Found while reading (defects, not design choices)

| # | Defect | Evidence |
|---|---|---|
| 1 | Summarize shows the passage text (inside the arc diagram) without the ESV copyright notice. The spec makes the notice a licence condition on any view showing passage text. The diagram was added to Summarize on 2026-11-02 and the frame still hides the notice there. | ws:200; c/SummarizeView.tsx:66-68; projects/bible-arcing-app/2026-09-05-design.md ("Screens") |
| 2 | Opening an arc while the server cannot be reached leaves "Loading" on screen for good: the load has no error handling (inferred). | ws:137-146, 160; client/api.ts:74-78 |
| 3 | Any sign-in failure other than "too many tries" or no network says "That password is not right.", including a server error. | client/api.ts:35-37; c/LoginForm.tsx:6-10 |

## A. Controls checklist

"Have several" means more than one version in code or on screen; part B says whether the difference shows.

| # | Control | Verdict | Standard (class or component) and notes | Evidence |
|---|---|---|---|---|
| 1 | Button | have several | Base rule (bordered, 6px) is the secondary. Primary accent fill written four times. Destructive in two looks. No quiet variant, no sizes, no icons. Full width only on list rows. | g:43-48, 98-106, 127-134, 290-297, 460-467, 742-745, 1116-1124 |
| 2 | Icon-only button | have one | Rejoin bar: a letter "X" on a full-width rule, with an accessible name. | c/SplitView.tsx:82-92; g:526-566 |
| 3 | Button group and split button | not used | Action rows are plain flex rows. | g:284-288, 454-458 |
| 4 | Text link, link to another record | have one | Only the ESV link. Opening an arc is a row button. | c/EsvNotice.tsx:17-19; g:428-430 |
| 5 | Floating add button | not used | "New arc" sits in the list header. | c/SeriesList.tsx:20-22 |
| 6 | Copy button | not used | | c/ |
| 7 | Row actions menu | not used | | c/SeriesList.tsx:28-45 |
| 8 | Single-line text field | have several | Three copies of one style: sign-in, new arc sheet, Summarize. | g:78-90, 262-276, 1003-1015 |
| 9 | Multi-line text field | have one | Passage paste box, 8 rows. | c/NewArcSheet.tsx:64; g:262-276 |
| 10 | Rich text editor | not used | | c/ |
| 11 | Search box | not used | | c/ |
| 12 | Number field | not used | | c/ |
| 13 | Money field | not used | | c/ |
| 14 | Email, phone, web, password, code | have one | Password only, on sign-in and the re-sign-in dialog. | c/LoginForm.tsx:33-45 |
| 15 | Click-to-edit text | not used | Tapping a word splits; it does not edit. | c/SplitView.tsx:100-114 |
| 16 | Field label, required mark, help, error | have several | Labels 14px/600, level labels 13px. Help line `.field-hint`. Form error is a bold line. No required mark. | g:73-76, 93-96, 257-260, 279-282, 960-967, 998-1001, 1033-1035 |
| 17 | Check box | not used | | c/ |
| 18 | Radio buttons | not used | | c/ |
| 19 | Switch | not used | | c/ |
| 20 | Segmented control | have one | "Circled member" choice: buttons with `aria-pressed`. | c/RelateView.tsx:167-186; g:734-738, 747-762 |
| 21 | Dropdown select | have one | Native select of connector phrases, grouped. | c/SummarizeView.tsx:140-158; g:1054-1062 |
| 22 | Searchable picker | not used | The palette is a project block (part C), ruled to show all 18. | c/Palette.tsx:10-16 |
| 23 | Tag entry | not used | | c/ |
| 24 | Color picker | not used | | c/ |
| 25 | Slider and range | not used | | c/ |
| 26 | Rating | not used | | c/ |
| 27 | Date picker | not used | Dates are set by the server. | app/api/arcs/route.ts:74-83 |
| 28 | Time picker | not used | | c/ |
| 29 | Date range | not used | | c/ |
| 30 | Duration | not used | | c/ |
| 31 | Repeat rule | not used | | c/ |
| 32 | Quick picks | not used | | c/ |
| 33 | File upload | not used | | c/ |
| 34 | Photo capture, image preview | not used | | c/ |
| 35 | Barcode or QR scan | not used | | c/ |
| 36 | Signature | not used | | c/ |
| 37 | Tabs | have several | Split/Relate/Summarize and Fetch/Paste. Same look, written twice. | c/ArcFrame.tsx:88-101; c/NewArcSheet.tsx:43-55; g:233-249, 325-342 |
| 38 | Top bar, sidebar, bottom bar items | have one | `.bar` on the arc screens only. | c/ArcFrame.tsx:82-110; g:317-372 |
| 39 | Breadcrumb and back link | have one | "Series" button in the bar. | c/ArcFrame.tsx:83-85 |
| 40 | Pagination, load more | not used | The whole list renders. | c/SeriesList.tsx:29 |
| 41 | Steps in a multi-step form | not used | The three steps are tabs (line 37). | c/ArcFrame.tsx:12-16 |
| 42 | Command menu | not used | | c/ |
| 43 | Filter, sort, saved views | not used | Newest first, fixed. | c/SeriesList.tsx:14 |
| 44 | Status chip | have several | Save-state pill in the bar; uppercase status text on list rows. | c/SaveChip.tsx:11-16; c/SeriesList.tsx:40; g:188-194, 380-390 |
| 45 | Tag | have one | "circle the main one" pill. The verse number pill is a separate block (part C). | c/Palette.tsx:89; g:859-868, 629-645 |
| 46 | Count badge, unread dot | not used | | c/ |
| 47 | Avatar or initials | not used | | c/ |
| 48 | Card | have several | Bordered panels: `.rules`, `.arc-actions` (8px). Banner and dialogs are section 11. | g:483-488, 710-718 |
| 49 | List row | have one | Series row, a four-field grid button. | c/SeriesList.tsx:31-42; g:144-204 |
| 50 | Table | not used | | c/ |
| 51 | Expand and collapse | not used | Ruled: palette text is never hidden. | c/Palette.tsx:92-96 |
| 52 | Label and value pair | not used | | c/ |
| 53 | Stat tile | not used | | c/ |
| 54 | Progress bar or ring | not used | | c/ |
| 55 | Divider and section header | have several | Page titles 24px and 20px; section titles 16px, 15px, 13px uppercase. Rules are `1px var(--rule)`. | g:59-62, 122-125, 490-494, 757-762, 793-803, 1017-1021 |
| 56 | Keyboard shortcut hint | not used | Cmd or Ctrl+Z works but is not shown. | c/ArcFrame.tsx:62-78 |
| 57 | Image or thumbnail | not used | The arc diagram is a block (part C). | public/ is empty |
| 58 | Tooltip | not used | Ruled out for the palette. | c/Palette.tsx:92-96 |
| 59 | Popover | not used | | c/ |
| 60 | Dropdown and right-click menu | not used | | c/ |
| 61 | Drag handle, drop marker | not used | Level order uses an "Up" button. | c/SummarizeView.tsx:172-183 |
| 62 | Swipe action | not used | | c/ |
| 63 | Resizable divider | not used | | c/ |
| 64 | Pull to refresh | not used | | c/ |
| 65 | Bulk selection bar | not used | Relate selects several units; the palette acts on them. | c/RelateView.tsx:70-75 |

Counts: have one 10, have several 7, missing but needed 0, not used 48. Total 65. In use: 17. (A sign-out button may be missing; see H4.)

Section 11 and 12 pieces in use: two dialog shells (`.sheet` g:212-231, `.modal` g:433-449), four dialog uses (dissolve from Split, dissolve from Relate, remove level, sign in again) plus the sheet, one banner with three uses plus the unreadable-arcs line (`.banner` g:396-416). No toasts, drawers, spinners or skeletons. Undo is the bar buttons plus Cmd/Ctrl+Z, 200 steps (client/store.ts:8). Delete confirmation exists for dissolving arcs and removing a level with text. Saved arcs cannot be deleted, by design (2026-09-05 design spec, "Out of scope").

## B. Duplicates

### Differences that show on screen (12)

| # | What | Version 1 | Other versions | Keep, and why |
|---|---|---|---|---|
| 1 | Disabled look | Bar buttons dim to 0.7 (g:370-372) | Mark complete turns into an outline (g:1126-1130). "Up" shows no change at all (g:1064-1071, 1096-1098). Sign in and Create keep the full accent fill while busy (g:98-106, 290-297). Palette rows dim their text only when unfit (g:838-848). | Dim to 0.7 (measured above 4.5:1), outline for a disabled primary. One rule on the shared button. |
| 2 | Cancel button | Sheet: 20px side padding (g:299-304) | Dialogs: no padding rule, so the browser default, much narrower (c/RelateView.tsx:201; c/SplitView.tsx:131; c/SummarizeView.tsx:202; g:454-458) | Sheet version. |
| 3 | Destructive button | Filled red in dialogs (g:460-467) | Red outline for Dissolve and Remove (g:742-745, 1075-1078) | Keep both as one component with two variants: outline opens a confirm, filled confirms. |
| 4 | Selected or pressed | Tabs: accent border and accent text (g:245-249, 338-342) | Circled member: accent border, 12% fill, ink text (g:734-738). Current palette row: 12% fill, inset ring (g:827-830). | Two named states: "current tab" and "chosen option". Merge the two chosen looks into border plus 12% fill. |
| 5 | Page title | Sign in h1 24px (g:59-62) | List h1 20px (g:122-125). Arc screens have no h1. | One size, 24px. |
| 6 | Section title | `.rules h2` 16px/700 (g:490-494), same as `.levels h2` (g:1017-1021) | `.circle-choice h4` 15px (g:757-762); palette group h4 13px uppercase (g:793-803) | 16px/700; keep uppercase 13px as the palette column head only. |
| 7 | Field label | 14px/600 (g:73-76, 257-260, 998-1001) | 13px for levels (g:1033-1035) | 14px. |
| 8 | Text field vs dropdown | Fields: 8px 12px, accent focus outline (g:1003-1015) | Select: 8px, no focus rule (g:1054-1062) | Field look on both. |
| 9 | Loading | "Loading arcs." in padded `.empty` (app/page.tsx:49) | "Loading", unpadded, on an arc (ws:160) | One loading line. |
| 10 | Failure message | Bold line with `role="alert"` (g:93-96, 279-282) | Plain "Could not load your arcs.", no alert role, no retry (app/page.tsx:51) | One failed state with a Try again button. |
| 11 | Banner position | Inside the frame, below the bar, inset 24px (c/ArcFrame.tsx:112-137) | Auto-save error banner is outside the frame: above the bar, edge to edge (inferred; ws:163-177) | Inside the frame. |
| 12 | Status display | Save-state pill (g:380-390) | List status as uppercase text (g:188-194) | Different jobs, same kind of thing. One chip. |

### Same on screen, written more than once

| What | Copies |
|---|---|
| Primary button | g:98-106, 127-134, 290-297, 1116-1124 (side padding 20px, except 24px on Mark complete) |
| Secondary button restated | g:238-243, 299-304, 331-336, 347-349, 411-416, 725-732, 1064-1071, 1080-1087 (side padding 16 or 20px) |
| Text field | g:78-90, 262-276, 1003-1015 |
| Tabs | g:233-249, 325-342 |
| Dialog shell | `.sheet` g:212-231 and `.modal` g:433-449 (width 480 vs 360, layer 11 vs 12) |
| Colors | `:root` (g:1-12) and core/tokens.ts:4-19. The comment says a test keeps them equal; tokens.test.ts:4-11 checks only the TypeScript values and never reads the CSS. |

Code duplicate of logic, not looks: the confirm-dialog reset is written three times (c/SplitView.tsx:40-47; c/RelateView.tsx:56-64; c/SummarizeView.tsx:32-37).

## C. Project building blocks and completeness lists

Sample data for all of them: `piperRomansDoc()` (fixtures/piperRomans.ts:24-45), pure, no network. The file calls it the only sanctioned sample passage (never Ephesians). Its `verses` list is empty, so verse pills need a copy with verses added.

### Every component file (12)

| Component | For | Render with sample data and no network? | What it needs |
|---|---|---|---|
| c/ArcFrame.tsx | bar, tabs, banners, notice, re-sign-in dialog | Yes | All props (no store, no router). Banners and dialog are switched by `conflictDoc`, `mirrored`, `needsLogin`. Adds a document key listener per copy (:62-78). The dialog is `position: fixed`, so a sample needs a containing wrapper (for example one with a transform). |
| c/ArcSvg.tsx | the arc diagram | Yes | `doc`; optional `selection`, `onSelectUnit`, `onCircle`. Omitting handlers gives the view-only form. Full size is 1024px wide. |
| c/ArcWorkspace.tsx | loads, saves and wraps an arc | No | Next router and path, `fetch` for the arc, localStorage, the store. Name it as a screen, do not render it. |
| c/EsvNotice.tsx | licence line | Yes | nothing |
| c/LoginForm.tsx | password form | Yes, idle only | `onSignedIn`. Submit calls `/api/login`; error states need a stubbed fetch. |
| c/NewArcSheet.tsx | new arc dialog | Yes, Fetch tab idle | `onCreated`, `onClose`. Paste tab needs a click; errors need a stubbed fetch. Fixed position. |
| c/Palette.tsx | the 18 relationships | Yes | `doc`, `units`, `onPick`; `relabelArcId` and `currentCode` for the relabel state. Empty `units` gives the block line. |
| c/RelateView.tsx | Relate screen body | Yes | `doc`, `onChange`. Selection lives in the global store (client/store.ts:53), so preset it; two copies on one page share it. Dialog only after clicks. |
| c/SaveChip.tsx | save state | Yes | `state`: saved, saving, unsaved, offline, conflict |
| c/SeriesList.tsx | list of arcs and empty state | Yes | `items`, `onOpen`, `onNew` |
| c/SplitView.tsx | Split screen body | Yes | `doc`, `onChange`. Dialog only after a click that would dissolve arcs. |
| c/SummarizeView.tsx | Summarize screen body | Yes | `doc`, `onChange`. Its side-by-side layout follows the window width (1440px), not the sample box. |

### Every route file (7, screens for section 14)

app/layout.tsx, app/page.tsx (list; needs router and `listArcs`), app/login/page.tsx (router), app/a/[id]/layout.tsx, app/a/[id]/split/page.tsx, app/a/[id]/relate/page.tsx, app/a/[id]/summarize/page.tsx (the last three need the store). The list's loading, failed and unreadable-arc states live inside app/page.tsx:46-66 and cannot be set by props.

### Blocks inside those files (no file of their own)

Word-tap proposition list, rejoin bar, verse pill, "Piper on splitting" panel (SplitView); arc actions panel and circled-member chooser (RelateView); palette row, page 34 warning (Palette); level editor, connector field, worked example, missing list (SummarizeView); save conflict, unsaved-changes and auto-save banners (ArcFrame, ws).

### Every CSS class group (all in g; a completeness test should cover these 67 names)

| Group | Class names |
|---|---|
| Base | `target`, `passage`, `page` |
| Sign-in | `login` |
| List | `series`, `series-head`, `series-rows`, `date`, `reference`, `status`, `main-point`, `empty` |
| New arc sheet | `sheet`, `sheet-actions` |
| Frame | `arc-frame`, `bar`, `frame-reference`, `screen`, `chip`, `banner`, `esv-notice` |
| Dialog | `modal`, `modal-actions`, `destructive` |
| Split | `split-screen`, `rules`, `propositions`, `divider`, `number`, `words`, `word`, `verse` |
| Diagram | `arc-svg`, `prop-text`, `prop-number`, `arc-symbol`, `stroke`, `circle-ring`, `arc-scroll` |
| Relate | `relate-screen`, `relate-intro`, `arc-actions`, `arc-actions-row`, `circle-choice`, `circle-missing` |
| Palette | `palette`, `palette-block`, `palette-group`, `palette-row`, `sym`, `name`, `def`, `circle-note`, `conj`, `ring`, `why`, `warn` |
| Summarize | `summarize-layout`, `summary-arc`, `summarize-screen`, `field-hint`, `levels`, `level`, `connector-field`, `worked-example`, `example-connector`, `missing` |

- In CSS but used by no component: `target` (g:32).
- Used in components with no CSS rule: `chip-saved`, `chip-saving`, `chip-unsaved`, `chip-offline`, `chip-conflict` (c/SaveChip.tsx:13), `banner-conflict`, `banner-mirror` (c/ArcFrame.tsx:113, 128).
- Style hooks that are not classes, which a class-only test would miss: `[role=tablist]`, `[role=tab]`, `[aria-selected]`, `[role=alert]`, `[aria-pressed]`, `[aria-label^="Remove"]`, `[data-prop]`, `[data-arc]`, `[data-arc-group][data-selected]`, `[data-circle][data-missing]`, `[data-current]`, `[data-unfit]`, and bare `button`, `input`, `textarea`, `select`.

### Values in use (sections 4 to 6)

| Kind | Values | Evidence |
|---|---|---|
| Color variables | paper #faf8f5, ink #1c1917, accent #1d4ed8, destructive #b91c1c, amber #b45309 (missing circle only), rule = 20% ink on paper (about #cecbc9) | g:1-12 |
| Derived | accent 8% (hover), accent 12% (chosen), ink 70% (worked example), opacity 0.7 (dim) | g:173, 736, 979, 371 |
| Fonts | system sans (chrome), Georgia (passage) | g:10-11 |
| Type sizes | 11, 12, 13, 14, 15, 16, 17 (body), 18, 20, 24px. Weights 400, 600, 700 | g:21, 61, 124, 184, 640, 865 |
| Corners | 6px (controls), 8px (panels, banner), 12px (dialogs), 999px (pills) | g:47, 403, 229, 386 |
| Shadows | none (one inset ring) | g:829 |
| Layers | 11 sheet, 12 dialog | g:217, 438 |
| Gaps | 8, 12, 16, 24, 32px mostly; also 4, 6, 14px | g:113, 235, 476, 516, 1027 |

No spacing, corner or type variables exist; all are literal numbers.

## D. Page layouts

| Screen | Frame | iPad landscape (1024px) | Narrower | Evidence |
|---|---|---|---|---|
| `/login` | `.page` 720px centred, 32px 24px; h1 "arcing"; form 360px, left aligned | same | same | g:53-71; app/login/page.tsx:9-12 |
| `/` | `.page`; header with title and New arc; rows divided by rules | same | date column fixed at 100px | g:53-57, 110-170 |
| Arc frame | full width, 24px sides; bar: Series, reference, tabs, then chip, Undo, Redo | fits (inferred) | bar has no wrap rule | g:312-329 |
| Split | passage plus 260px rules column, capped at 912px, left aligned | same | no rule; the 260px column stays | g:472-481 |
| Relate | intro line, diagram bleeding to the window edges (never under 1024px), actions panel, four-column palette | diagram fits exactly | diagram scrolls sideways; palette stays four columns | g:696-706, 775-782 |
| Summarize | diagram above form (form 640px, left aligned); from 1440px, diagram left and form right | stacked | same | g:929-955 |
| New arc sheet | centred panel, 480px | same | window width less 48px | g:212-231 |
| Dialogs | centred panel, 360px; nothing behind is dimmed or blocked | same | same | g:433-449; docs/superpowers/plans/BUILD-LOG.md open item 1 |
| Missing arc | returns to the list | | | ws:140-143 |

Only breakpoint: `min-width: 1440px` (g:935). Phone layout is out of scope by the 2026-09-05 spec; iPad Safari at 1024px is in.

Touch: 44px floor on buttons and fields (g:32-33). Words in Split are 44px tall but only as wide as the word (ruled in the code, g:589-596). Diagram targets are 44 units, 44px at 1024px or wider (c/ArcSvg.tsx:9-10). Gestures: tap only.

## E. Icons, motion, formats, charts

| Item | Detail | Evidence |
|---|---|---|
| Icon set | none; no icon library installed | package.json dependencies |
| Glyphs | "X" (rejoin), caret U+2038 on word hover, ellipsis in "Choose…", arc symbols including ∴ and −/+ | c/SplitView.tsx:90; g:617-624; c/SummarizeView.tsx:148; core/relationships.ts:56, 96 |
| Logo and app icon | none: public/ has no files, no favicon, no manifest; tab title "arcing" everywhere | app/layout.tsx:4 |
| Motion | none: no transition or animation in the stylesheet, so no reduced-motion rule is needed | g |
| Dates | ISO `YYYY-MM-DD` taken from the arc id (New York date); no time shown | c/SeriesList.tsx:32-38; app/api/arcs/route.ts:10, 76 |
| Numbers | proposition numbers 1..n, verse numbers | c/SplitView.tsx:94 |
| Charts | none. The arc diagram is the only drawing: 3px ink strokes, accent when selected, amber dashed ring for a missing circle | g:647-665; c/ArcSvg.tsx:149-164 |
| Libraries present | zustand (state), zundo (undo). No UI library | package.json |

## F. Wording

| Topic | Exact strings | Evidence |
|---|---|---|
| "arc" has two meanings | The saved study: "Arcs", "New arc", "No arcs yet. Start one.", "Loading arcs.", "Create" (in "New arc"), "This arc changed somewhere else." A drawn bracket: "These arcs come apart:", "One arc spanning the whole passage", "circled member on the ... arc" | c/SeriesList.tsx:19-26; c/ArcFrame.tsx:115; c/SplitView.tsx:123; core/status.ts:14, 24 |
| The list has two names | heading "Arcs", back button "Series" | c/SeriesList.tsx:19; c/ArcFrame.tsx:84 |
| Internal ids shown | dialogs and the missing list print "a1 (Ground)", "... arc (a2)" | c/SplitView.tsx:127; c/RelateView.tsx:197; core/status.ts:24 |
| Status words | "split", "relating", "complete" as stored, uppercased by CSS | c/SeriesList.tsx:40; g:192 |
| Save states | "Saved", "Saving", "Unsaved", "Offline", "Conflict" | c/SaveChip.tsx:4-8 |
| Verbs | Split, Rejoin, Relate, Relabel, Dissolve, Summarize, Create, Cancel, Reload, Overwrite, Restore, Discard, Remove, Up, Add level, Mark complete, Try again, Sign in | c/ |
| Confirm buttons | "Split anyway", "Rejoin anyway", "Dissolve anyway", "Remove anyway" | c/SplitView.tsx:135; c/RelateView.tsx:213; c/SummarizeView.tsx:213 |
| Dialog names (screen reader) | "This dissolves arcs", "This removes what you wrote", "Sign in again", "New arc" | c/ |
| Errors, sentence style | "That password is not right.", "Too many attempts. Wait a minute.", "Could not reach the server.", "Could not load your arcs.", "Could not save automatically. Your changes are kept on this device." | c/LoginForm.tsx:7-9; app/page.tsx:51; ws:123 |
| Errors, other styles | "ESV unavailable, paste the text", "Sign in again." (no way to do it from the sheet); server text shown raw in the sheet: "a reference is required", "pasted text is empty", "reference is too long", "unknown" | c/NewArcSheet.tsx:35, 38; app/api/arcs/route.ts:49-58; client/api.ts:71 |
| Fixed guidance text | Relate intro; circle note, tag and prompt; Summarize purpose, steps and hints. All ruled 2026-11-02 and 11-16; keep word for word | c/RelateView.tsx:124-127, 19-21; c/Palette.tsx:8, 89; c/SummarizeView.tsx:74-81, 232-244; projects/bible-arcing-app/feedback.md |
| Licence text | ESV notice, verbatim | core/tokens.ts:23-24 |

## G. Accessibility as built

| Area | As built | Evidence |
|---|---|---|
| Contrast on paper (computed) | ink 16.5:1, accent 6.32, destructive 6.10, amber 4.74, dimmed ink about 6.3. Field and button borders about 1.5:1, under the 3:1 usual for control edges | g:1-12 |
| Focus | fields: accent outline; words, rejoin bars, rows, palette rows: 8% tint only; other buttons, tabs and the select: browser default | g:86-90, 171-174, 558-562, 610-624, 821-824 |
| Keyboard | Cmd/Ctrl+Z and Shift for redo, skipped while typing. Split works by Tab (every word is a stop). Relate diagram targets are SVG shapes with click only, so units cannot be selected by keyboard. The spec ruled the app mouse-driven, not keyboard-first | c/ArcFrame.tsx:62-78; c/ArcSvg.tsx:66-77, 131-165; projects/bible-arcing-app/one-pager.md |
| Screen reader | diagram is `role="img"` with "<reference> arced", which hides its targets; level controls and selects have names; save chip has no live region | c/ArcSvg.tsx:49-50; c/SummarizeView.tsx:141, 174, 186 |
| Dialogs | `role="dialog"` with a name; no `aria-modal`, no focus move or trap, no Escape, page behind stays clickable | c/ArcFrame.tsx:143-148; c/NewArcSheet.tsx:42 |
| Tabs | roles and `aria-selected`; no tab panels or arrow keys | c/ArcFrame.tsx:88-101 |
| Announcements | errors and banners use `role="alert"` | c/ |
| Landmarks and headings | `main`, `header`, `nav`, `aside`; no h1 on the arc screens | ws:163; c/ArcFrame.tsx:82-88 |
| Language | `lang="en"` | app/layout.tsx:8 |

### Checks that exist today (section 23)

`npm run gate` runs types, lint and unit tests (package.json). core/tokens.test.ts pins four colors, the 17px and 44px numbers and the licence text, in TypeScript only. Nothing stops an off-list color or a new copy in the CSS. The design page must be left out of the live build (2026-12-31 ruling); the proxy only asks for sign-in, it does not hide routes (proxy.ts:12-24).

## H. Questions for Drew

Not asked, because already decided: colors, sans chrome and serif passage (2026-09-05 design spec, one reading); ESV only, mouse first, iPad in and phone out (one-pager.md rulings and the spec); vertical stacked layout (one-pager.md, 11:55); no deleting arcs, no AI (spec); all 18 relationships and their lines always visible, no tooltips; diagram fills the page; diagram left of the form when wide; levels before main point (feedback.md, 2026-11-02 and 11-18); no public sign-up, 30-day sign-in (feedback.md 11-02 item 1); libraries for new or rebuilt controls (projects/design-packets/README.md); design page on the developer copy only (decisions/log.md, 2026-12-31). No dark mode is read from the one-reading color line; say so on the page.

| # | Question | Recommended answer and why | Why not settled |
|---|---|---|---|
| 1 | Your 2026-10-17 note said "Add some design". Is today's look the standard, or do you want a new look first? | Make today's look the standard after the part B merges, then show one proposal picture as a separate step. The page then describes the real app, and a restyle has one place to change. | feedback.md 10-17; none of the later rulings answers it |
| 2 | "Arc" means both a saved study and one drawn bracket, and the list is called both "Arcs" and "Series". Rename the saved study? | Yes: "Passage" for the saved study ("Passages", "New passage"), "arc" only for the bracket. Each word then means one thing. | part F |
| 3 | Show the name as "Arcing" with a small arc tab icon? | Yes. There is no icon today. The lowercase name stays for the repo and web address. | KICKOFF.md fixes `arcing` as the technical name only |
| 4 | Add a Sign out button on the list? | Yes, a quiet one. You twice asked how sign-in works; the code can sign out but nothing on screen does it. | client/api.ts:40-46 has no caller |
| 5 | Should dialogs dim the page, block taps behind them and close on Escape? | Yes, using Base UI Dialog. Today you can keep editing behind a confirm. It is the one rebuild worth a library here. | BUILD-LOG.md open item 1 leaves it to you |
| 6 | Three words for how it should feel? | Quiet, paper, exact. It matches "stays out of the way" and Piper's pencil-and-paper method. | section 1; no wording found |
| 7 | A circled single proposition draws as an empty oval; Piper writes the letters inside it. Change it? | Keep the oval for now. Two letters per arc is a diagram change, not a style one, and you have not raised it in two rounds of feedback. | BUILD-LOG.md open item 3 |

Suggested without asking: motion rule "nothing moves" (there is none today, and the tool should stay out of the way).
