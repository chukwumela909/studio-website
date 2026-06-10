"use client";

import { animate, motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

type Stat = {
  value: number;
  unit: string;
  label: string;
  /** layout: tall card vs short card, and its vertical alignment in the row */
  variant: "tall" | "short-bottom" | "short-top";
};

const STATS: Stat[] = [
  { value: 17, unit: "+", label: "Digital Products Shipped", variant: "tall" },
  { value: 88, unit: "X", label: "Faster Go-to-Market", variant: "short-bottom" },
  { value: 75, unit: "%", label: "Client Retention", variant: "tall" },
  { value: 8, unit: "+", label: "Countries across 5 time zones", variant: "short-top" },
];

function CountUp({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15%" });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration: 1.4,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setN(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, to]);

  return <span ref={ref}>{n}</span>;
}

function StatCard({ stat }: { stat: Stat }) {
  const height =
    stat.variant === "tall" ? "h-full" : "h-[55%]";
  const align =
    stat.variant === "short-bottom"
      ? "self-end"
      : "self-start";

  return (
    <div
      className={`flex w-full flex-col justify-between rounded-[4px] bg-paper p-7 ${height} ${align}`}
    >
      <div className="flex items-start font-sans text-ink">
        <span className="text-[clamp(48px,5.6vw,84px)] font-normal leading-[0.9] tracking-[-0.03em]">
          <CountUp to={stat.value} />
        </span>
        <span className="ml-1 mt-1 text-[clamp(20px,2vw,30px)] leading-none tracking-[-0.02em]">
          {stat.unit}
        </span>
      </div>
      <div className="border-t border-ink/10 pt-4">
        <span className="text-[15px] leading-tight tracking-[-0.01em] text-faint">
          {stat.label}
        </span>
      </div>
    </div>
  );
}

export default function Achievements() {
  return (
    <section className="w-full bg-cream px-6 pb-24 pt-[16vh] text-ink md:px-10">
      {/* Header */}
      <div className="mb-16 flex items-start justify-between gap-6">
        <div>
          <h2 className="font-sans text-[clamp(40px,6vw,84px)] font-normal leading-[0.95] tracking-[-0.03em] text-faint">
            Achievements
            <span className="align-top text-[0.34em]">®</span>
          </h2>
          <span className="mt-1 block text-[15px] tracking-[-0.01em] text-faint">
            //004
          </span>
        </div>
        <p className="max-w-[300px] text-right text-[17px] leading-[1.25] tracking-[-0.01em] text-faint">
          A showcase of our most significant milestones, recognitions, and
          breakthroughs.
        </p>
      </div>

      {/* Staggered stat cards */}
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-10%" }}
        variants={{ show: { transition: { staggerChildren: 0.12 } } }}
        className="flex h-[460px] items-stretch gap-5"
      >
        {STATS.map((s) => (
          <motion.div
            key={s.label}
            variants={{
              hidden: { opacity: 0, y: 40 },
              show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.44, 0, 0.56, 1] } },
            }}
            className="flex w-full"
          >
            <StatCard stat={s} />
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
