"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValueEvent,
  type MotionValue,
} from "framer-motion";
import { ASSETS } from "../lib/assets";

function Word({
  children,
  progress,
  range,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const color = useTransform(progress, range, ["#b0b0b0", "#ffffff"]);
  return (
    <motion.span style={{ color }} className="mr-[0.22em] inline-block">
      {children}
    </motion.span>
  );
}

function Reveal({
  text,
  progress,
  start,
  end,
}: {
  text: string;
  progress: MotionValue<number>;
  start: number;
  end: number;
}) {
  const words = text.split(" ");
  return (
    <p className="w-[clamp(240px,26vw,360px)] text-right text-[clamp(30px,3.75vw,64px)] leading-none tracking-[-0.03em]">
      {words.map((w, i) => {
        const a = start + (end - start) * (i / words.length);
        const b = start + (end - start) * ((i + 1) / words.length);
        return (
          <Word key={i} progress={progress} range={[a, b]}>
            {w}
          </Word>
        );
      })}
    </p>
  );
}

export default function About() {
  const ref = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  // Scroll-scrub the keycap. Allocate most of the clip to the keycap-only beat
  // (0.42–0.6) so it spins hard there. Spring-smooth the value and skip seeks
  // that are still in flight so fast scrolling doesn't stutter/freeze.
  const videoFrac = useTransform(
    scrollYProgress,
    [0, 0.42, 0.6, 1],
    [0, 0.2, 0.85, 1]
  );
  const smoothFrac = useSpring(videoFrac, {
    damping: 40,
    stiffness: 180,
    mass: 0.4,
  });
  useMotionValueEvent(smoothFrac, "change", (f) => {
    const v = videoRef.current;
    if (!v) return;
    const d = v.duration;
    if (!d || !Number.isFinite(d) || v.seeking) return;
    try {
      v.currentTime = Math.min(Math.max(f, 0), 0.999) * d;
    } catch {}
  });

  // Content = block1 / empty spacer (keycap-only beat) / block2.
  // Dwell on each beat, with slower transitions between them.
  const contentY = useTransform(
    scrollYProgress,
    [0, 0.22, 0.42, 0.6, 0.8, 1],
    ["0vh", "0vh", "-100vh", "-100vh", "-200vh", "-200vh"]
  );

  return (
    <section
      ref={ref}
      className="relative h-[450vh] w-full bg-[linear-gradient(180deg,#545454_0%,#000000_100%)]"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Pinned keycap video */}
        <video
          ref={videoRef}
          src={ASSETS.aboutKeycap}
          muted
          playsInline
          preload="auto"
          className="absolute inset-0 h-full w-full object-cover"
        />

        {/* Two stacked text blocks that scroll up over the pinned keycap */}
        <motion.div style={{ y: contentY }} className="absolute inset-0">
          {/* Block 1 — Arqos® ©2025 + tagline (centered on entry) */}
          <div className="flex h-screen items-center justify-between px-6 md:px-[52px]">
            <div className="flex gap-[clamp(24px,16vw,240px)] text-[18px] tracking-[-0.02em] text-muted">
              <span>Arqos&reg;</span>
              <span>&copy;2025</span>
            </div>
            <Reveal
              text="// Empowered by AI. Driven by Human Vision."
              progress={scrollYProgress}
              start={0}
              end={0.22}
            />
          </div>

          {/* Spacer — keycap-only beat */}
          <div className="h-screen" aria-hidden />

          {/* Block 2 — ABOUT US + intro */}
          <div className="flex h-screen items-center justify-between px-6 md:px-[52px]">
            <div className="flex items-center gap-2 text-[18px] text-muted">
              <span className="text-accent">+</span>
              <span className="uppercase tracking-[0.08em]">About Us</span>
            </div>
            <Reveal
              text="We specialize in delivering digital products — intelligently optimized through AI."
              progress={scrollYProgress}
              start={0.8}
              end={0.98}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
