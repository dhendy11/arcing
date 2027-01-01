// @vitest-environment jsdom
// The design page's own promises, checked on the page as a browser would draw it.
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { act, fireEvent, render } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useArcStore } from "@/client/store";
import { ESV_NOTICE } from "@/core/tokens";

// One object, as Next's router is: screens list it as an effect dependency.
const router = vi.hoisted(() => ({ push: () => {} }));
vi.mock("next/navigation", () => ({
  notFound: () => {
    throw new Error("NOT_FOUND");
  },
  useRouter: () => router,
  usePathname: () => "/dev/design",
}));

import { CONTROLS, UNUSED } from "./_design/controls";
import DesignPage from "./_design/DesignPage";
import { ALL_SECTIONS, DESIGN_GROUPS } from "./_design/sections";
import DesignRoute from "./page";

const sent = vi.fn<typeof fetch>(() => Promise.reject(new Error("the page sent something")));
const stored = vi.spyOn(Storage.prototype, "setItem");

beforeEach(() => {
  sent.mockClear();
  stored.mockClear();
  window.fetch = sent;
});
afterEach(() => vi.unstubAllEnvs());

/** Lets the samples press their own controls and hear their stand-in answers. */
const settle = () => act(() => new Promise<void>((done) => setTimeout(done, 20)));

async function draw() {
  // Strict, as Next's developer copy is: every effect runs, is undone and runs again.
  const view = render(<DesignPage />, { reactStrictMode: true });
  await settle();
  const root = view.container;
  const within = (n: number) => root.querySelector<HTMLElement>(`#section-${n}`)!;
  const pick = async (scope: Element, group: string, label: string) => {
    const buttons = [...scope.querySelectorAll<HTMLButtonElement>(`[aria-label="${group}"] button`)];
    fireEvent.click(buttons.find((b) => b.textContent === label)!);
    await settle();
  };
  const showHere = async (n: number) => {
    // One press can only move one kind of piece, so press whatever is left.
    for (;;) {
      const button = [...within(n).querySelectorAll("button")].find((b) => b.textContent === "Show it here");
      if (!button) return;
      fireEvent.click(button);
      await settle();
    }
  };
  return { ...view, root, within, pick, showHere };
}

const ids = (root: Element) => [...root.querySelectorAll("[id]")].map((e) => e.id);
const repeated = (list: string[]) => list.filter((id, i) => list.indexOf(id) !== i);

describe("design page", () => {
  it("shows the 23 sections once each, in order, in five groups", async () => {
    const { root } = await draw();
    const sections = [...root.querySelectorAll("[data-design-section]")].map((e) =>
      Number(e.getAttribute("data-design-section")),
    );
    expect(sections).toEqual(Array.from({ length: 23 }, (_, i) => i + 1));
    const groups = [...root.querySelectorAll("[data-design-group]")].map((e) => e.getAttribute("data-design-group"));
    expect(groups).toEqual(DESIGN_GROUPS.map((g) => g.title));
    expect(groups).toHaveLength(5);
  });

  it("has contents links that all resolve, in both lists", async () => {
    const { root } = await draw();
    const links = [...root.querySelectorAll('nav a[href^="#"]')].map((a) => a.getAttribute("href")!.slice(1));
    expect(links).toEqual([...ALL_SECTIONS, ...ALL_SECTIONS].map((s) => s.id));
    for (const link of links) expect(root.querySelector(`#${link}`), link).not.toBeNull();
  });

  it("asks the server for nothing and stores nothing on load", async () => {
    // Proof that the storage spy sees a write.
    window.localStorage.setItem("probe", "1");
    expect(stored).toHaveBeenCalled();
    window.localStorage.removeItem("probe");
    stored.mockClear();

    await draw();
    expect(sent).not.toHaveBeenCalled();
    expect(stored).not.toHaveBeenCalled();
    expect(window.fetch).toBe(sent);
  });

  it("asks for nothing on any press of the forms, and answers them itself", async () => {
    const { within, pick } = await draw();
    const signIn: [string, string][] = [
      ["Wrong password", "That password is not right."],
      ["Too many tries", "Too many attempts. Wait a minute."],
      ["No network", "Could not reach the server."],
    ];
    for (const [label, words] of signIn) {
      await pick(within(9), "Sign in states", label);
      expect(within(9).querySelector("#password-error")?.textContent).toBe(words);
    }
    await pick(within(9), "Sign in states", "At rest");
    fireEvent.click(within(9).querySelector('form.login button[type="submit"]')!);
    await settle();
    expect(within(9).querySelector("#password-error")?.textContent).toBe("That password is not right.");
    await pick(within(9), "Sign in states", "Waiting");
    expect(within(9).querySelector<HTMLButtonElement>('form.login button[type="submit"]')!.disabled).toBe(true);

    const sheet = () => within(9).querySelector<HTMLElement>(".sheet")!;
    expect(sheet().querySelector("textarea")).not.toBeNull();
    const errors: [string, string][] = [
      ["ESV unavailable", "ESV unavailable, paste the text"],
      ["Signed out", "Sign in again."],
      ["Server message", "a reference is required"],
      ["No network", "Could not reach the server."],
    ];
    for (const [label, words] of errors) {
      await pick(within(9), "New arc sheet states", label);
      expect(sheet().querySelector('[role="alert"]')?.textContent).toBe(words);
    }
    await pick(within(9), "New arc sheet states", "Fetch tab");
    fireEvent.click(sheet().querySelector('button[type="submit"]')!);
    await settle();
    expect(sheet().querySelector('[role="alert"]')?.textContent).toBe("a reference is required");

    expect(sent).not.toHaveBeenCalled();
    expect(stored).not.toHaveBeenCalled();
    expect(window.fetch).toBe(sent);
  });

  it("shows the list and loading states of the real screens", async () => {
    const { within } = await draw();
    const text = within(12).textContent;
    expect(text).toContain("Loading arcs.");
    expect(text).toContain("Could not load your arcs.");
    expect(text).toContain("1 arc could not be read and is not listed.");
    expect(within(12).querySelector("main.page")).not.toBeNull();
    expect([...within(12).querySelectorAll("main")].map((m) => m.textContent)).toContain("Loading");
  });

  it("opens each question and repeats no element id while doing it", async () => {
    const { root, within, pick, showHere } = await draw();
    const dialog = (n: number, name: string) => within(n).querySelector(`[role="dialog"][aria-label="${name}"]`);
    expect(dialog(11, "This dissolves arcs")).not.toBeNull();
    expect(repeated(ids(root))).toEqual([]);

    await showHere(11);
    expect(within(11).querySelectorAll('[role="dialog"][aria-label="This dissolves arcs"]')).toHaveLength(2);
    expect(dialog(11, "This removes what you wrote")).not.toBeNull();
    expect(dialog(11, "Sign in again")).not.toBeNull();
    expect(dialog(11, "New arc")).not.toBeNull();
    expect(root.querySelectorAll(".relate-screen")).toHaveLength(1);
    expect(repeated(ids(root))).toEqual([]);

    await showHere(14);
    await showHere(13);
    expect(repeated(ids(root))).toEqual([]);
    await pick(within(13), "Summarize states", "Remove question");
    expect(dialog(13, "This removes what you wrote")).not.toBeNull();
    expect(sent).not.toHaveBeenCalled();
    expect(stored).not.toHaveBeenCalled();
  });

  it("presets the one Relate selection and clears it when the page closes", async () => {
    const { root, within, pick, unmount } = await draw();
    const body = () => within(13).querySelector<HTMLElement>(".relate-screen")!;
    expect(body().querySelector(".circle-missing")).not.toBeNull();
    await pick(within(13), "Relate states", "Not neighbours");
    expect(body().textContent).toContain("Select neighbours");
    await pick(within(13), "Relate states", "Two neighbours");
    expect(body().querySelector('[data-testid="rel-G"]')).not.toBeDisabled();
    await pick(within(13), "Relate states", "Relabel");
    expect(body().querySelector('[data-current="true"]')).not.toBeNull();
    await pick(within(13), "Relate states", "Dissolve question");
    expect(body().querySelector('[role="dialog"]')).not.toBeNull();
    expect(root.querySelectorAll(".relate-screen")).toHaveLength(1);
    expect(useArcStore.getState().selection).not.toEqual([]);
    unmount();
    expect(useArcStore.getState().selection).toEqual([]);
  });

  it("puts the ESV notice beside every sample that shows the passage", async () => {
    const { root, showHere } = await draw();
    const check = () => {
      const samples = [...root.querySelectorAll("[data-sample]")].filter((s) =>
        s.querySelector(".propositions .words, .prop-text, div.passage"),
      );
      expect(samples.length).toBeGreaterThan(5);
      for (const s of samples) expect(s.textContent).toContain(ESV_NOTICE);
    };
    check();
    await showHere(11);
    check();
  });

  it("accounts for all 65 lines of the control checklist", async () => {
    const numbers: number[] = [...CONTROLS.map((c) => c[0]), ...UNUSED.map((c) => c[0])];
    expect(numbers.sort((a, b) => a - b)).toEqual(Array.from({ length: 65 }, (_, i) => i + 1));
    expect(UNUSED).toHaveLength(48);
  });

  it("keeps every reference table closed and labelled with its count", async () => {
    const { root } = await draw();
    expect(root.querySelector("details[open]")).toBeNull();
    const labels = [...root.querySelectorAll("summary")].map((s) => s.textContent);
    expect(labels.length).toBeGreaterThan(10);
    for (const label of labels) expect(label).toMatch(/\(\d+\)$/);
  });
});

describe("where the design page opens", () => {
  it("is not found in production", () => {
    vi.stubEnv("NODE_ENV", "production");
    expect(() => DesignRoute()).toThrow("NOT_FOUND");
  });

  it("opens on a developer copy", () => {
    vi.stubEnv("NODE_ENV", "development");
    expect(() => DesignRoute()).not.toThrow();
  });
});

describe("the page's own files", () => {
  const here = path.join(process.cwd(), "src/app/dev/design");
  const files = readdirSync(here, { recursive: true, encoding: "utf8" }).filter(
    (f) => /\.(tsx?|css)$/.test(f) && !f.includes(".test."),
  );

  it("hold no dash or emoji", () => {
    for (const file of files) {
      expect(readFileSync(path.join(here, file), "utf8"), file).not.toMatch(/[\u2013\u2014]|\p{Extended_Pictographic}/u);
    }
  });

  it("style only classes of the page's own, which the app does not use", () => {
    const css = readFileSync(path.join(here, "design.css"), "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
    const names = [...css.matchAll(/\.([a-zA-Z][\w-]*)/g)].map((m) => m[1]);
    expect(names.filter((n) => !n.startsWith("dz-"))).toEqual([]);
    expect(readFileSync(path.join(process.cwd(), "src/app/globals.css"), "utf8")).not.toContain(".dz-");
  });
});
