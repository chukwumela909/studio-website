"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ASSETS } from "../../lib/assets";

const EASE: [number, number, number, number] = [0.44, 0, 0.56, 1];

export default function StudioHero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const wordmarkY = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative h-screen w-full overflow-hidden bg-[linear-gradient(180deg,#2c2c2c_0%,#0c0c0c_62%,#000000_100%)]"
    >
      <motion.div style={{ opacity: contentOpacity }} className="relative z-20 h-full">
        {/* Heading — upper-left */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE, delay: 0.3 }}
          className="absolute left-6 top-[24vh] max-w-[640px] font-sans text-[clamp(36px,4.6vw,68px)] font-normal leading-[1.04] tracking-[-0.04em] text-paper md:left-16"
        >
          A Digital Product Studio
          <span className="align-top text-[0.36em]">®</span>. Powered by AI.
          Driven by Design.
        </motion.h1>

        {/* Subhead — upper-right */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE, delay: 0.5 }}
          className="absolute right-6 top-[34vh] max-w-[280px] text-[18px] leading-[1.22] tracking-[-0.02em] text-muted md:right-20"
        >
          We craft future-ready digital experiences with high precision, radical
          speed, and soul.
        </motion.p>
      </motion.div>

      {/* Chrome "STUDIO" wordmark — across the lower portion */}
      <motion.div
        style={{ y: wordmarkY }}
        className="pointer-events-none absolute inset-x-0 bottom-[2vh] z-10 flex justify-center px-4"
      >
        <motion.img
          src={ASSETS.studio3d}
          alt="Studio"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: EASE, delay: 0.15 }}
          className="h-auto w-full max-w-[1400px] select-none object-contain"
        />
      </motion.div>
    </section>
  );
}
