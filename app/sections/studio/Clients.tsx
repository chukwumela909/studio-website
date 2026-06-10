"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ASSETS } from "../../lib/assets";

const CLIENTS = ASSETS.studioClients.map((logo, i) => ({
  logo,
  year: i < 2 ? "2025" : "2024",
}));

export default function Clients() {
  return (
    <section className="w-full bg-cream px-6 pb-28 pt-12 text-ink md:px-10">
      {/* Header */}
      <div className="mb-16 flex items-start justify-between gap-6">
        <div>
          <h2 className="font-sans text-[clamp(40px,6vw,84px)] font-normal leading-[0.95] tracking-[-0.03em] text-faint">
            Our Clients
            <span className="align-top text-[0.34em]">®</span>
          </h2>
          <span className="mt-1 block text-[15px] tracking-[-0.01em] text-faint">
            //2024-2025
          </span>
        </div>
        <p className="max-w-[300px] text-right text-[17px] leading-[1.25] tracking-[-0.01em] text-faint">
          Proud to have partnered with visionary brands and organizations across
          industries.
        </p>
      </div>

      {/* Logo grid — offset to the right, 3 cols × 2 rows */}
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-10%" }}
        variants={{ show: { transition: { staggerChildren: 0.08 } } }}
        className="ml-auto grid w-full grid-cols-2 gap-[10px] sm:grid-cols-3 lg:w-[76%]"
      >
        {CLIENTS.map((c, i) => (
          <motion.div
            key={i}
            variants={{
              hidden: { opacity: 0, y: 30 },
              show: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.6, ease: [0.44, 0, 0.56, 1] },
              },
            }}
            className="flex aspect-[317/420] flex-col justify-between rounded-[4px] bg-paper p-6"
          >
            <div className="grid flex-1 place-items-center">
              <Image
                src={c.logo}
                alt="Client logo"
                width={90}
                height={90}
                className="h-[90px] w-[90px] object-contain"
              />
            </div>
            <span className="text-[18px] tracking-[-0.01em] text-faint">
              {c.year}
            </span>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
