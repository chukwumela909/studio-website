"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ASSETS } from "../lib/assets";
import Marquee from "../components/Marquee";

const EASE: [number, number, number, number] = [0.44, 0, 0.56, 1];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-22%"]);
  const modelY = useTransform(scrollYProgress, [0, 1], ["0%", "8%"]);
  const modelScale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative h-screen w-full overflow-hidden bg-[linear-gradient(180deg,#333333_0%,#000000_100%)]"
    >
      {/* Chrome "STUDIOS" marquee strip — native-size words tiled, behind the model */}
      <motion.div
        style={{ y: textY }}
        className="pointer-events-none absolute inset-x-0 top-[17.5%] z-0 overflow-hidden"
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.3, ease: EASE }}
        >
          <Marquee repeat={4} durationSec={64} itemClassName="shrink-0 pr-[88px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={ASSETS.studio3d}
              alt=""
              className="h-[120px] w-auto max-w-none select-none sm:h-[170px] lg:h-[246px]"
            />
          </Marquee>
        </motion.div>
      </motion.div>

      {/* Model portrait — natural size, top-anchored, centered */}
      <motion.div
        style={{ y: modelY, scale: modelScale }}
        className="absolute left-1/2 top-[3vh] z-10 h-[97vh] -translate-x-1/2"
      >
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease: EASE, delay: 0.15 }}
          className="h-full"
        >
          <Image
            src={ASSETS.heroModel}
            alt="Arqos studio"
            width={904}
            height={760}
            priority
            className="h-full w-auto max-w-none object-contain object-top"
          />
        </motion.div>
      </motion.div>

      {/* Foreground content — in front of model */}
      <motion.div style={{ opacity: contentOpacity }} className="relative z-20 h-full">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE, delay: 0.4 }}
          className="absolute bottom-[24%] left-6 whitespace-nowrap font-sans text-[clamp(34px,4.4vw,64px)] font-normal leading-none tracking-[-0.04em] text-muted md:left-16"
        >
          AI-Driven Studio
          <span className="align-top text-[0.36em]">®</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE, delay: 0.55 }}
          className="absolute bottom-[25%] right-6 max-w-[240px] text-[18px] leading-[1.2] tracking-[-0.02em] text-muted md:right-20"
        >
          It&rsquo;s not just a studio. It&rsquo;s a design intelligence lab.
        </motion.p>

        <motion.button
          aria-label="Scroll down"
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: EASE, delay: 0.7 }}
          className="absolute bottom-[16%] left-1/2 grid h-12 w-10 -translate-x-1/2 place-items-center rounded-full bg-accent text-ink"
        >
          <motion.svg
            width="15"
            height="15"
            viewBox="0 0 16 16"
            fill="none"
            animate={{ y: [0, 4, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          >
            <path
              d="M8 2v12M3 9l5 5 5-5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </motion.svg>
        </motion.button>
      </motion.div>
    </section>
  );
}
