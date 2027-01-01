"use client";

import { useEffect, useState, type MouseEvent } from "react";
import { useArcStore } from "@/client/store";
import { Components } from "./Components";
import { Layout } from "./Layout";
import { FIRST_OPEN, OpenContext, type Kind } from "./live";
import { Product } from "./Product";
import { DESIGN_GROUPS } from "./sections";
import { Styles } from "./Styles";
import { System } from "./System";
import { Contents } from "./ui";

const GROUPS = [Product, Styles, Components, Layout, System];

/** A link inside a sample shows its look but goes nowhere. */
function stayHere(event: MouseEvent) {
  const link = (event.target as Element).closest("a[href]");
  if (link && !link.getAttribute("href")!.startsWith("#section-")) event.preventDefault();
}

export default function DesignPage() {
  const [open, setOpen] = useState(FIRST_OPEN);
  const show = (kind: Kind, section: number) => setOpen((now) => ({ ...now, [kind]: section }));
  useEffect(() => () => useArcStore.setState({ selection: [] }), []);

  return (
    <OpenContext.Provider value={{ open, show }}>
      <div className="dz-page" onClickCapture={stayHere}>
        <header>
          <h1>Arcing design page</h1>
          <p>
            What each piece of the app is, when to use it and how it looks in each state, drawn with the app&apos;s own
            components and styles. It shows the app as it is today, faults included. Nothing has been fixed or merged for
            this page. It opens only on a developer copy.
          </p>
        </header>
        <div className="dz-columns">
          <Contents />
          <div className="dz-main">
            {DESIGN_GROUPS.map((g, i) => {
              const Sections = GROUPS[i];
              return (
                <div key={g.title} data-design-group={g.title}>
                  <h2>{g.title}</h2>
                  <Sections />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </OpenContext.Provider>
  );
}
