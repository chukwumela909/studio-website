"use client";

import { ASSETS } from "../lib/assets";

type Card = {
  n: string;
  title: string;
  desc: string;
  tags: string[];
  more?: string;
  video: string;
};

const CARDS: Card[] = [
  {
    n: "1",
    title: "Brand Identity",
    desc: "AI-powered iterations + Human-led intuition = Impactful brand DNA",
    tags: ["Logo", "Visual", "Strategy", "Typography", "Brand Guidelines"],
    more: "4",
    video: ASSETS.serviceVideos[0],
  },
  {
    n: "2",
    title: "AI Product Design",
    desc: "We combine design thinking and AI assistance to accelerate UX flows and wireframes with user-tested precision.",
    tags: ["Web Apps", "Mobile Interfaces", "SaaS", "Lovable Product"],
    more: "2",
    video: ASSETS.serviceVideos[1],
  },
  {
    n: "3",
    title: "Web Design & Dev.",
    desc: "Rapid prototyping with AI-generated layouts and component libraries.",
    tags: ["AI-Enhanced UI", "Smart Web", "AI-Prototyping", "Framer Website"],
    video: ASSETS.serviceVideos[2],
  },
  {
    n: "4",
    title: "AI-Custom Automations",
    desc: "Train your brand guidelines into our tools to generate content, UI mocks, assets, and even microcopy in minutes.",
    tags: [
      "AI Design Automation",
      "Workflow Automation",
      "API-Driven Design",
      "GPT-Powered Design",
    ],
    video: ASSETS.serviceVideos[3],
  },
];

const ROW = 90; // stacked header-strip height (measured from original)
const BASE = 90; // first card sticky top

function NumberPill({ children }: { children: React.ReactNode }) {
  return (
    <span className="grid h-[46px] w-[26px] place-items-center rounded-full bg-accent text-[16px] leading-none text-ink">
      {children}
    </span>
  );
}

function Tag({ children, plus }: { children: React.ReactNode; plus?: boolean }) {
  return (
    <span className="rounded-full bg-surface px-4 py-2 text-[14px] uppercase tracking-[0.04em] text-muted">
      {plus && <span className="mr-1 text-accent">+</span>}
      {children}
    </span>
  );
}

function ServiceCard({ card, i }: { card: Card; i: number }) {
  return (
    <div
      className="sticky h-screen w-full border-t border-dashed border-white/15 bg-ink"
      style={{ top: `${BASE + i * ROW}px` }}
    >
      <div className="relative mx-auto h-full w-full max-w-[1500px]">
        {/* number — far left, centered in the 90px header strip */}
        <span className="absolute left-6 top-[22px] md:left-10">
          <NumberPill>{card.n}</NumberPill>
        </span>

        {/* title — within the 90px header strip */}
        <h3 className="absolute left-[clamp(80px,32vw,680px)] top-[16px] max-w-[440px] font-sans text-[clamp(34px,3.75vw,54px)] leading-[1.05] tracking-[-0.03em] text-cream">
          {card.title}
        </h3>

        {/* description + tags — below the strip (covered when stacked) */}
        <div className="absolute left-[clamp(80px,32vw,680px)] top-[200px] w-[clamp(280px,30vw,440px)] space-y-6">
          <p className="text-[18px] leading-[1.25] tracking-[-0.02em] text-muted">
            {card.desc}
          </p>
          <div className="flex flex-wrap gap-2">
            {card.tags.map((t) => (
              <Tag key={t}>{t}</Tag>
            ))}
            {card.more && <Tag plus>{card.more}</Tag>}
          </div>
        </div>

        {/* background video — right, top within the strip, fills card height */}
        <video
          src={card.video}
          autoPlay
          loop
          muted
          playsInline
          className="absolute right-6 top-[16px] bottom-[3vh] hidden w-[clamp(360px,31vw,640px)] object-cover md:right-10 lg:block"
        />
      </div>
    </div>
  );
}

export default function Services() {
  return (
    <section className="relative w-full bg-ink">
      {/* Header */}
      <div className="relative flex items-center justify-between gap-4 px-6 pb-6 pt-[12vh] md:px-10">
        <span className="text-[18px] text-muted">/SERVICES</span>
        <h2 className="w-fit text-left text-[clamp(36px,4.6vw,64px)] leading-[1.04] tracking-[-0.03em] text-muted">
          Future-ready design
          <br />
          services,{" "}
          <span className="text-cream">
            Enhanced
            <br />
            by AI.
          </span>
        </h2>
        <NumberPill>{CARDS.length}</NumberPill>
      </div>

      {/* Stacking cards */}
      <div className="relative">
        {CARDS.map((card, i) => (
          <ServiceCard key={card.n} card={card} i={i} />
        ))}
      </div>
    </section>
  );
}
