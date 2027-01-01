// @vitest-environment jsdom
// Nothing the app draws may be missing from the design page. Reads the files
// from disk, draws the page, opens every state, and fails with the name of any
// component file or style class that is neither drawn nor listed with a reason.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { act, fireEvent, render } from "@testing-library/react";
import { beforeAll, describe, expect, it, vi } from "vitest";

// One object, as Next's router is: screens list it as an effect dependency.
const router = vi.hoisted(() => ({ push: () => {} }));
vi.mock("next/navigation", () => ({
  useRouter: () => router,
  usePathname: () => "/dev/design",
}));

import { CLASSES_NOT_SHOWN, FILES_NOT_SHOWN, SHOWN } from "./_design/coverage";
import DesignPage from "./_design/DesignPage";

const SRC = path.join(process.cwd(), "src");
const COMPONENTS = path.join(SRC, "components");
const PAGE = path.join(SRC, "app/dev/design/_design");

// Test files draw nothing, so they are not components.
const onDisk = readdirSync(COMPONENTS, { recursive: true, withFileTypes: true })
  .filter((e) => e.isFile() && !/\.test\.tsx?$/.test(e.name))
  .map((e) => path.relative(COMPONENTS, path.join(e.parentPath, e.name)));

const css = readFileSync(path.join(SRC, "app/globals.css"), "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
const inCss = [
  ...new Set(
    [...css.matchAll(/[^{};]+(?=\{)/g)].flatMap((selector) =>
      [...selector[0].matchAll(/\.([a-zA-Z_][\w-]*)/g)].map((m) => m[1]),
    ),
  ),
];

const pageCode = readdirSync(PAGE)
  .map((f) => readFileSync(path.join(PAGE, f), "utf8"))
  .join("\n");

const drawnClasses = new Set<string>();
const drawnFiles = new Set<string>();

const settle = () => act(() => new Promise<void>((done) => setTimeout(done, 20)));

beforeAll(async () => {
  window.fetch = () => Promise.reject(new Error("the page sent something"));
  const { container } = render(<DesignPage />);
  const record = () => {
    for (const element of container.querySelectorAll("[class]")) {
      for (const name of element.classList) drawnClasses.add(name);
    }
    for (const [file, selector] of SHOWN) if (container.querySelector(selector)) drawnFiles.add(file);
  };
  await settle();
  record();
  // Press every state and "Show it here" button once.
  const buttons = () => [...container.querySelectorAll<HTMLButtonElement>("[data-dz-pick]")];
  const seen = new Set<string>();
  for (;;) {
    const key = (b: HTMLButtonElement) =>
      `${b.closest("section")?.id} ${b.closest("[role=group]")?.getAttribute("aria-label")} ${b.textContent}`;
    const next = buttons().find((b) => !seen.has(key(b)));
    if (!next) break;
    seen.add(key(next));
    fireEvent.click(next);
    await settle();
    record();
  }
}, 60_000);

describe("everything the app draws is on the design page", () => {
  it("reads the component files and the style classes", () => {
    expect(onDisk).toContain("ArcSvg.tsx");
    expect(inCss).toContain("palette-row");
    expect(inCss.length).toBeGreaterThan(60);
  });

  it("shows every component file, or says why not", () => {
    const listed = new Set([...SHOWN.map(([file]) => file), ...FILES_NOT_SHOWN.map(([file]) => file)]);
    expect(onDisk.filter((file) => !listed.has(file))).toEqual([]);
  });

  it("really draws each file it says it shows", () => {
    for (const [file] of SHOWN) {
      const name = file.replace(/\.tsx$/, "");
      expect(pageCode, `${file} is not imported`).toContain(`from "@/components/${name}"`);
      expect(pageCode, `${file} is not used`).toMatch(new RegExp(`<${name}\\b`));
      expect(drawnFiles.has(file), `${file} is not drawn`).toBe(true);
    }
  });

  it("draws every style class, or says why not", () => {
    const excused = new Set(CLASSES_NOT_SHOWN.map(([name]) => name));
    expect(inCss.filter((c) => !drawnClasses.has(c) && !excused.has(c))).toEqual([]);
  });

  it("lists nothing that is gone, or that is drawn after all", () => {
    const gone = [...SHOWN, ...FILES_NOT_SHOWN].map(([file]) => file).filter((f) => !existsSync(path.join(COMPONENTS, f)));
    expect(gone).toEqual([]);
    expect(CLASSES_NOT_SHOWN.map(([name]) => name).filter((name) => !inCss.includes(name))).toEqual([]);
    expect(CLASSES_NOT_SHOWN.map(([name]) => name).filter((name) => drawnClasses.has(name))).toEqual([]);
    for (const [, reason] of [...FILES_NOT_SHOWN, ...CLASSES_NOT_SHOWN]) expect(reason.length).toBeGreaterThan(20);
  });
});
