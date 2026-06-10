"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { ASSETS } from "../../lib/assets";

const T = ASSETS.studioTeam;

// David Looper's data is captured 1:1 from the live site. The other three
// members' roles/quotes only load on interaction in the original (Framer
// component variants) and could not be scraped — these are placeholders.
// TODO(confirm): verify Sarah / Kael / Eon roles + quotes against the source.
type Member = { name: string; role: string; quote: string; img: string };

const MEMBERS: Member[] = [
  {
    name: "David Looper",
    role: "Generative Design Lead",
    quote: "Focuses on using AI to create design systems, assets, and concepts.",
    img: T.davidA,
  },
  {
    name: "Sarah Khan",
    role: "AI Research Lead", // TODO confirm
    quote: "Bridges machine learning research with real product decisions.",
    img: T.sarah,
  },
  {
    name: "Kael Vora",
    role: "Creative Technologist", // TODO confirm
    quote: "Turns experimental interactions into production-ready interfaces.",
    img: T.kael,
  },
  {
    name: "Eon Mavrik",
    role: "Product Design Lead", // TODO confirm
    quote: "Shapes end-to-end product journeys with precision and speed.",
    img: T.eon,
  },
];

const EASE: [number, number, number, number] = [0.44, 0, 0.56, 1];

export default function Team() {
  const [active, setActive] = useState(0);
  const m = MEMBERS[active];

  return (
    <section className="w-full bg-ink px-6 pb-28 pt-24 text-cream md:px-10">
      {/* Header */}
      <div className="mb-12 flex items-start justify-between gap-6">
        <div>
          <h2 className="font-sans text-[clamp(40px,6vw,84px)] font-normal leading-[0.95] tracking-[-0.03em] text-muted">
            Team
            <span className="align-top text-[0.34em]">®</span>
          </h2>
          <span className="mt-1 block text-[15px] tracking-[-0.01em] text-muted">
            //005
          </span>
        </div>
        <p className="max-w-[300px] text-right text-[17px] leading-[1.25] tracking-[-0.01em] text-muted">
          A collective of passionate thinkers, creators, and innovators united by
          a shared vision.
        </p>
      </div>

      {/* Featured member */}
      <div className="relative aspect-[1297/640] w-full overflow-hidden rounded-[6px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="absolute inset-0"
          >
            <Image
              src={m.img}
              alt={m.name}
              fill
              sizes="100vw"
              className="object-cover"
              priority
            />
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/25" />

        {/* Overlaid text */}
        <div className="absolute inset-0 flex flex-col justify-between p-7 md:p-12">
          <AnimatePresence mode="wait">
            <motion.h3
              key={`n-${active}`}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, ease: EASE }}
              className="flex flex-wrap items-baseline gap-x-3 font-sans text-[clamp(26px,3vw,38px)] font-normal leading-none tracking-[-0.02em] text-cream"
            >
              {m.name}
              <span className="text-muted">— {m.role}</span>
            </motion.h3>
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <motion.p
              key={`q-${active}`}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, ease: EASE, delay: 0.05 }}
              className="max-w-[520px] text-[clamp(18px,1.8vw,24px)] leading-[1.25] tracking-[-0.02em] text-cream"
            >
              &ldquo;{m.quote}&rdquo;
            </motion.p>
          </AnimatePresence>
        </div>
      </div>

      {/* Thumbnail switcher */}
      <div className="mt-6 flex gap-3">
        {MEMBERS.map((mem, i) => (
          <button
            key={mem.name}
            onClick={() => setActive(i)}
            aria-label={mem.name}
            className={`relative h-[72px] w-[108px] shrink-0 overflow-hidden rounded-[4px] transition-opacity duration-300 ${
              i === active ? "opacity-100 ring-1 ring-cream/60" : "opacity-50 hover:opacity-80"
            }`}
          >
            <Image
              src={mem.img}
              alt={mem.name}
              fill
              sizes="108px"
              className="object-cover"
            />
          </button>
        ))}
      </div>
    </section>
  );
}
