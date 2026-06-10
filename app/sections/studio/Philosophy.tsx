"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ASSETS } from "../../lib/assets";

const CARDS = [
  { title: "Human × Machine", idx: "//01" },
  { title: "Vibe Coding", idx: "//02" },
  { title: "Future-First Thinking", idx: "//03" },
  { title: "Ethical Intelligence", idx: "//04" },
].map((c, i) => ({ ...c, img: ASSETS.studioPhilosophy[i] }));

export default function Philosophy() {
  return (
    <section className="w-full bg-cream px-6 pb-28 pt-12 text-ink md:px-10">
      {/* Header */}
      <div className="mb-16 flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <div>
          <h2 className="font-sans text-[clamp(40px,6vw,84px)] font-normal leading-[0.95] tracking-[-0.03em] text-faint">
            Studio Philosophy
            <span className="align-top text-[0.34em]">®</span>
          </h2>
          <span className="mt-1 block text-[15px] tracking-[-0.01em] text-faint">
            //004
          </span>
        </div>
        <p className="max-w-[520px] text-[clamp(18px,1.9vw,26px)] leading-[1.3] tracking-[-0.02em] text-ink">
          At Arqos Studio, we believe the future of creativity is not artificial
          — it&rsquo;s amplified. We fuse human intuition with intelligent systems
          to craft experiences.
        </p>
      </div>

      {/* Cards */}
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-10%" }}
        variants={{ show: { transition: { staggerChildren: 0.1 } } }}
        className="grid grid-cols-2 gap-[10px] lg:grid-cols-4"
      >
        {CARDS.map((c) => (
          <motion.div
            key={c.title}
            variants={{
              hidden: { opacity: 0, y: 40 },
              show: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.7, ease: [0.44, 0, 0.56, 1] },
              },
            }}
            className="group relative aspect-[317/414] overflow-hidden rounded-[4px]"
          >
            <Image
              src={c.img}
              alt={c.title}
              fill
              sizes="(max-width: 1024px) 50vw, 25vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/15" />
            <span className="absolute left-4 top-4 text-[14px] tracking-[-0.01em] text-paper/80">
              {c.idx}
            </span>
            <h3 className="absolute bottom-5 left-4 right-4 font-sans text-[clamp(20px,1.6vw,26px)] font-normal leading-[1.1] tracking-[-0.02em] text-paper">
              {c.title}
            </h3>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
