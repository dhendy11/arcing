import type { Metadata } from "next";
import { notFound } from "next/navigation";
import DesignPage from "./_design/DesignPage";
import "./design.css";

export const metadata: Metadata = {
  title: "arcing design page",
  robots: { index: false, follow: false },
};

// Developer copy only. Not found in production, and behind the app's sign-in (src/proxy.ts).
export default function DesignRoute() {
  if (process.env.NODE_ENV === "production") notFound();
  return <DesignPage />;
}
