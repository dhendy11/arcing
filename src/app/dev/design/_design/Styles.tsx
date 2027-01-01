import { RELATIONSHIPS } from "@/core/relationships";
import { AMBER, COLORS, FONT_SANS, FONT_SERIF } from "@/core/tokens";
import { ROOTED } from "./samples";
import { ClosedTable, Sample, Section } from "./ui";

const SWATCHES: [string, string, string][] = [
  ["Paper", "var(--paper)", "The one background"],
  ["Ink", "var(--ink)", "All text"],
  ["Accent", "var(--accent)", "Main button, selection, focus"],
  ["Destructive", "var(--destructive)", "Taking something apart or away"],
  ["Amber", "var(--amber)", "A missing circle, nothing else"],
  ["Rule", "var(--rule)", "Lines and borders"],
  ["Accent 8%", "color-mix(in srgb, var(--accent) 8%, var(--paper))", "Pointed at"],
  ["Accent 12%", "color-mix(in srgb, var(--accent) 12%, var(--paper))", "Chosen"],
  ["Ink 70%", "color-mix(in srgb, var(--ink) 70%, var(--paper))", "The worked example"],
];

const SIZES = [24, 20, 18, 17, 16, 15, 14, 13, 12, 11];

export function Styles() {
  return (
    <>
      <Section n={4}>
        <Sample label="Swatches">
          {SWATCHES.map(([name, color, use]) => (
            <div className="dz-line" key={name}>
              <span className="dz-swatch" style={{ background: color }} />
              <span>
                {name}: {use}
              </span>
            </div>
          ))}
        </Sample>
        <p>There is one light look. There is no dark mode.</p>
        <ClosedTable
          name="Color values"
          head={["Name", "Value"]}
          rows={[...Object.entries(COLORS), ["amber", AMBER], ["rule", "20% ink on paper"], ["dim", "0.7 opacity"]]}
        />
      </Section>
      <Section n={5}>
        <Sample label="Controls, in the system font">
          <div>Split, Relate, Summarize</div>
        </Sample>
        <Sample label="The passage, in Georgia" passage>
          <div className="passage">{ROOTED.propositions[0].text}</div>
        </Sample>
        <Sample label="Sizes in use">
          {SIZES.map((size) => (
            <div key={size} style={{ fontSize: size }}>
              {size}px
            </div>
          ))}
        </Sample>
        <ClosedTable
          name="Fonts and weights"
          head={["Use", "Value"]}
          rows={[
            ["Controls", FONT_SANS],
            ["Passage", FONT_SERIF],
            ["Weights", "400, 600, 700"],
            ["Body", "17px on a 1.5 line"],
          ]}
        />
      </Section>
      <Section n={6}>
        <Sample label="Gaps">
          {[4, 6, 8, 12, 14, 16, 24, 32].map((gap) => (
            <div className="dz-line" key={gap}>
              <span className="dz-bar" style={{ width: gap }} />
              <span>{gap}px</span>
            </div>
          ))}
        </Sample>
        <Sample label="Corners: controls, panels, dialogs, pills">
          <div className="dz-line">
            {[6, 8, 12, 999].map((radius) => (
              <span className="dz-line" key={radius}>
                <span className="dz-square" style={{ borderRadius: radius }} />
                {radius}px
              </span>
            ))}
          </div>
        </Sample>
        <p>No shadows, apart from one inset ring on the current palette row.</p>
        <ClosedTable
          name="Layers"
          head={["Layer", "What"]}
          rows={[
            ["11", "New arc sheet"],
            ["12", "Dialogs"],
          ]}
        />
      </Section>
      <Section n={7}>
        <p>A mark that is not a word gets an accessible name when it is a button, as the rejoin X does.</p>
        <Sample label="Marks in use">
          <div className="dz-line">
            <span>X to rejoin</span>
            <span>{"\u2038"} where a split would fall</span>
            <span>{"\u2026"} in Choose{"\u2026"}</span>
          </div>
        </Sample>
        <Sample label="Relationship symbols">
          <div className="dz-line">
            {RELATIONSHIPS.map((r) => (
              <span key={r.code}>
                <strong>{r.symbol}</strong> {r.name}
              </span>
            ))}
          </div>
        </Sample>
      </Section>
      <Section n={8}>
        <p>Nothing in the app moves or slides, and that is ruled. Dialogs and screens appear at once.</p>
      </Section>
    </>
  );
}
