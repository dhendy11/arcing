import type { ReactNode } from "react";
import { EsvNotice } from "@/components/EsvNotice";
import { ALL_SECTIONS, DESIGN_GROUPS } from "./sections";

// The page's own furniture. It places and labels; what sits inside is the app's.

export function Section({ n, children }: { n: number; children: ReactNode }) {
  const s = ALL_SECTIONS[n - 1];
  return (
    <section className="dz-section" id={s.id} data-design-section={n} aria-labelledby={`${s.id}-title`}>
      <h3 id={`${s.id}-title`}>
        {n}. {s.title}
      </h3>
      <p>{s.summary}</p>
      {children}
    </section>
  );
}

/**
 * One labelled sample. `flush` drops the side padding for a piece that brings
 * its own 24px. `passage` puts the ESV notice beside passage text.
 */
export function Sample({
  label,
  children,
  flush = false,
  stage = false,
  passage = false,
  look = false,
  wide = false,
  height,
}: {
  label: string;
  children: ReactNode;
  flush?: boolean;
  stage?: boolean;
  passage?: boolean;
  /** For looking only: the real component, switched off with inert. */
  look?: boolean;
  /** A screen-wide piece: in a narrow window it keeps its width and scrolls. */
  wide?: boolean;
  height?: number;
}) {
  const classes = ["dz-sample", flush ? "dz-flush" : "", stage ? "dz-stage" : "", wide ? "dz-wide" : ""].filter(Boolean).join(" ");
  return (
    <>
      <p className="dz-label">
        {label}
        {look ? " (look only)" : ""}
      </p>
      <div className={classes} data-sample="" style={height ? { minHeight: height } : undefined}>
        {look ? <div inert>{children}</div> : children}
        {passage ? (
          <div className={flush ? "dz-inset" : undefined}>
            <EsvNotice />
          </div>
        ) : null}
      </div>
    </>
  );
}

export function Closed({ name, count, children }: { name: string; count: number; children: ReactNode }) {
  return (
    <details className="dz-closed">
      <summary>
        {name} ({count})
      </summary>
      <div>{children}</div>
    </details>
  );
}

export function Table({ name, head, rows }: { name: string; head: string[]; rows: ReactNode[][] }) {
  return (
    <div className="dz-scroll" tabIndex={0} role="region" aria-label={name}>
      <table className="dz-table">
        <thead>
          <tr>
            {head.map((h) => (
              <th key={h} scope="col">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i}>
              {row.map((cell, j) => (
                <td key={j}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** A closed table; the count is always the number of rows. */
export function ClosedTable(props: { name: string; head: string[]; rows: ReactNode[][] }) {
  return (
    <Closed name={props.name} count={props.rows.length}>
      <Table {...props} />
    </Closed>
  );
}

/** A row of buttons that picks which state of a sample is shown. */
export function Picker<T extends string>({
  name,
  options,
  value,
  onChange,
}: {
  name: string;
  options: readonly (readonly [T, string])[];
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <div className="dz-picker" role="group" aria-label={name}>
      {options.map(([id, label]) => (
        <button
          key={id}
          type="button"
          className="dz-pick"
          data-dz-pick=""
          aria-pressed={value === id}
          onClick={() => onChange(id)}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

function ContentsList() {
  return (
    <ol>
      {DESIGN_GROUPS.map((g) => (
        <li key={g.title}>
          <strong>{g.title}</strong>
          <ol>
            {g.sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`}>
                  {s.n}. {s.title}
                </a>
              </li>
            ))}
          </ol>
        </li>
      ))}
    </ol>
  );
}

/** A sticky column from 1024px, a closed list at the top below that. */
export function Contents() {
  return (
    <div className="dz-toc">
      <nav className="dz-toc-column" aria-label="Contents">
        <ContentsList />
      </nav>
      <nav className="dz-toc-top" aria-label="Contents, narrow window">
        <Closed name="Contents" count={ALL_SECTIONS.length}>
          <ContentsList />
        </Closed>
      </nav>
    </div>
  );
}
