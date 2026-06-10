"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

type Award = { brand: string; n: number; title: string; desc: string };

const AWARDS: Award[] = [
  {
    brand: "Framer",
    n: 1,
    title: "Best Digital Experience",
    desc: "Awarded for innovation and seamless UX in no-code product design.",
  },
  {
    brand: "ProductHunt",
    n: 2,
    title: "Top AI-Powered Studio",
    desc: "Recognized for blending AI workflows with creative precision.",
  },
  {
    brand: "Awwwards",
    n: 3,
    title: "Creative Agency to Watch",
    desc: "Highlighted as an emerging studio pushing the boundaries of interactive design.",
  },
  {
    brand: "Figma",
    n: 4,
    title: "Design System Excellence",
    desc: "Awarded for creating scalable, accessible, and modular design systems.",
  },
];

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="grid h-[42px] w-[24px] place-items-center rounded-full bg-accent text-[15px] leading-none text-paper">
      {children}
    </span>
  );
}

export default function Awards() {
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const i = Number((e.target as HTMLElement).dataset.idx);
            setActive(i);
          }
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    );
    rowRefs.current.forEach((r) => r && io.observe(r));
    return () => io.disconnect();
  }, []);

  return (
    <section className="w-full bg-cream px-6 pb-28 pt-12 text-ink md:px-10">
      {/* Header */}
      <div className="mb-20 flex items-start justify-between gap-6">
        <div>
          <h2 className="font-sans text-[clamp(40px,6vw,84px)] font-normal leading-[0.95] tracking-[-0.03em] text-faint">
            Awards
            <span className="align-top text-[0.34em]">®</span>
          </h2>
          <span className="mt-1 block text-[15px] tracking-[-0.01em] text-faint">
            //004
          </span>
        </div>
        <p className="max-w-[300px] text-right text-[17px] leading-[1.25] tracking-[-0.01em] text-faint">
          A testament to our commitment, creativity, and impact.
        </p>
      </div>

      <div className="flex gap-8 md:gap-16">
        {/* Sticky active numeral */}
        <div className="hidden w-[160px] shrink-0 lg:block">
          <div className="sticky top-[42vh]">
            <motion.span
              key={active}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.44, 0, 0.56, 1] }}
              className="block font-sans text-[clamp(90px,9vw,150px)] font-normal leading-none tracking-[-0.04em] text-ink"
            >
              {AWARDS[active].n}
            </motion.span>
          </div>
        </div>

        {/* Rows */}
        <div className="flex-1">
          {AWARDS.map((a, i) => (
            <div
              key={a.brand}
              data-idx={i}
              ref={(el) => {
                rowRefs.current[i] = el;
              }}
              className="grid grid-cols-1 gap-6 border-t border-dashed border-ink/20 py-12 md:grid-cols-[180px_1fr_300px] md:gap-10"
            >
              {/* brand + pill */}
              <div className="flex flex-col gap-4">
                <span className="text-[16px] tracking-[-0.01em] text-faint">
                  {a.brand}
                </span>
                <Pill>{a.n}</Pill>
              </div>
              {/* title */}
              <h3 className="max-w-[360px] font-sans text-[clamp(30px,3.4vw,48px)] font-normal leading-[1.05] tracking-[-0.03em] text-ink">
                {a.title}
              </h3>
              {/* desc */}
              <p className="text-[16px] leading-[1.35] tracking-[-0.01em] text-faint">
                {a.desc}
              </p>
            </div>
          ))}
          <div className="border-t border-dashed border-ink/20" />
        </div>
      </div>
    </section>
  );
}
