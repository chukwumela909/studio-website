import type { Metadata } from "next";
import Nav from "../components/Nav";
import StudioHero from "../sections/studio/Hero";

export const metadata: Metadata = {
  title: "Arqos® Studio - AI-driven design agency",
  description:
    "We craft future-ready digital experiences with high precision, radical speed, and soul.",
};

export default function StudioPage() {
  return (
    <>
      <Nav />
      <main>
        <StudioHero />
      </main>
    </>
  );
}
