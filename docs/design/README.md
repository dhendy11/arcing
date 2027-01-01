# Design packets

One design page per app: its standard styles and components, built from the app's real code.

**Status (2026-12-31):** all rulings in. Contents: 23 sections. Home: inside each app, plus one index page. Order: Forged internal app (F354, built, format approved), Suke (2320, page approved 2026-12-31; names checked, 2322, ships with the next Suke web batch), Carnet (page built, with Drew to approve; names table `carnet-names-and-looks.csv`), Madori (page being built, `madori-build-spec.md`), then the rest.
**Source video:** https://www.youtube.com/watch?v=zsCGS-Yzjnw (watched through Gemini)

## What the video says

- Claude draws controls from scratch unless told what to use, and they come out generic and half-working.
- Three kinds of ready-made parts: foundations (behavior: shadcn/ui, Base UI, Radix), specialists (one job done well: Sonner notices, Vaul drawers, cmdk command menus, NumberFlow numbers), and styled design components (Beautiful UI, Magic UI, 21st.dev and others).
- Change the default colors, corners and type, or it looks like every other AI app. One standout moment per page.
- Name the library in the prompt, and keep the component code in the project so Claude can read it.

**Rule for every app (Drew, 2026-12-31: "I gave you the libraries so that you are not building this stuff from scratch"):** a new control, or one being rebuilt, starts from a library.
Behavior (menus, pickers, dialogs, popovers, tabs, tooltips): Base UI. Pop-up notices: Sonner. Phone drawers: Vaul. Command box: cmdk. Moving numbers: NumberFlow. Each is
unstyled or can be, so the app's own colors, corners and type go on top; no Tailwind is needed. Write our own only for things no library has (a wine rack, a floor plan), and say why
in section 19. Working controls nobody is changing stay as they are. Suke keeps its own stylesheet (2026-11-24 ruling).

The video is about choosing component libraries. It does not describe a design page. From it come items 8 (one standout moment) and 19; the rest come from the existing kits, the app reviews and the Kole Jain notes.

## Contents (ruled 2026-12-31, all kept)

1. **Purpose and personality.** Who uses it, on which devices, and three words for how it should feel. Example: Forged is a shop tool, dark and industrial.
2. **Rules specific to this project.** The short list of always and never. Example: Carnet has square corners everywhere; Suke has one task row on every page.
3. **Brand pieces.** Logo files, app icon, and where each version is used.
4. **Colors.** Backgrounds, borders, text shades, accents, and what each color means (good, warning, error). Includes dark and light if the app has both.
5. **Type.** Fonts, the allowed sizes and weights, and which one is used for what.
6. **Spacing, corners, shadows, layers.** The allowed steps for gaps, corner radius and depth. Nothing outside these.
7. **Icons.** The one icon set, the sizes, and when an icon needs a label.
8. **Motion.** How fast things move, which things move, and the reduced-motion setting. From the video: at most one standout moment on a page.
9. **Basic controls.** Buttons, inputs, check boxes, switches, pickers, menus, tabs, chips, tooltips. Each is the real component, shown live. Full checklist: `basic-controls.md` (Drew asked for a thorough list).
10. **Every state of each control.** Normal, hover, pressed, focused, disabled, loading, error.
11. **Messages and overlays.** Pop-up notices, dialogs, drawers, delete confirmation, undo.
12. **Empty, loading, failed and offline.** What a screen shows when there is nothing, when it is waiting, and when something broke.
13. **Building blocks unique to the project.** The bigger pieces made from the basics. Examples: the Suke task row, a Forged job card, a Banso ride chart.
14. **Page layouts.** Header, navigation, page width, and the standard list, detail and form pages.
15. **Phone, tablet and desktop.** What changes at each size, touch target sizes, and gestures.
16. **Charts and data.** Chart colors, number, date and unit formats. Only for projects that show data.
17. **Wording.** Button words, error style, and one name for each thing (project or job, not both).
18. **Keyboard and accessibility.** Focus order, shortcuts, contrast, screen reader labels.
19. **Where each component comes from.** From the video: what is ready-made, what we built, and which library to use for a new need, so Claude stops drawing it from scratch.
20. **When to use which.** One line per component: use this, not that. Example: a switch for one setting, check boxes for choosing several.
21. **Duplicates to merge.** Every place the project has two versions of one thing, with the one to keep. This is a working list and ends up empty.
22. **Open questions for you.** Choices the project never settled. This also ends up empty.
23. **Checks that hold the standard.** The automatic checks that stop a new copy or an off-list color from getting in.

## What each app has today

Checked in the main checkouts on 2026-12-31. Counts are from a text search of the source, so read them as rough size, not findings.

| App | Has now | Gap seen so far |
|---|---|---|
| Forged internal app | Live design kit page covering type, space, color, controls, states, dialogs, notices; one shared version of each control shipped 12/25 | Purpose, wording, layouts, project blocks not checked on the page |
| Suke web | Live design kit (mostly the event and task panel) and a 39-section conventions document | Kit does not show colors, type or most basic controls |
| Suke iPhone | One theme file copied from the web values | No page showing them |
| Carnet | A standalone design system page and a brand guide in the project folder, outside the app's code | Page built 2026-12-31 (`/dev/design`, branch `design-page`); names and looks being built on `names-and-looks` |
| Madori | Style values in one stylesheet | Page built 2026-12-31 (`/dev/design`, branch `design-page`); Drew 2026-12-31: "I think this will be one we have to find what's missing"; search done: `madori-missing.csv` is with him, page gaps and nine bugs being fixed (branch `madori-fixes`); `madori-questions.csv` ruled |
| Arcing | 8 style values in one stylesheet | No page |
| Banso | Sport and ride-zone color files | No theme file or page found |

Not surveyed yet: Forged public site, drawing tool, Bushido site, EA Control page.

## Format (Drew, 2026-12-31: "I think it looks good", then "can we not consolidate the rules a bit?")

- All rules live once, in section 2, in about ten lines. Other sections do not repeat them.
- Samples are open. Reference tables and evidence are closed until pressed, labelled with their name and count.
- Every sample in a section starts on the same left edge.
- Take section pictures in viewport-sized pieces. Element screenshots of tall sections shift sideways.

## Standing rulings that apply

- Design pages stay on the developer copy. They never open on a live app; Claude shows Drew when he asks (Drew, 2026-12-31). The index page therefore links to developer copies, not live addresses.
- Suke stays on its own stylesheet. Libraries are visual references there, rebuilt as shared components (`decisions/log.md`, 2026-11-24).
- A shared component beats an old one-off look, without asking again.

## Assumption

Software only. 3D prints keep `references/3d-printing-standards.md`.

## Is anything missing? (Drew, 2026-12-31, on Carnet: "are there any other components we need to find")

The first pass on a page is not complete until every component file and style class in the app is compared with it. `cover.py <repo> <page folder> [skip...]`
lists component files the page neither renders nor names. First run, 2026-12-31, counted by file name, so whole screens are in the numbers too:
- Forged: 26 not named, of which 7 are the public site and 3 are print pieces (both out of scope). About 16 to place.
- Suke: 215 not named. Many are whole screens. Sort them: a reusable piece is shown, a screen is listed once in section 14, anything else is an exception with a reason.
- Carnet and Madori: done, each with a test that fails when a new piece is left off. Forged and Suke still need the second pass and the same test.
