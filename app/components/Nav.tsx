"use client";

const LINKS = [
  { n: "1.0", t: "Studio" },
  { n: "2.0", t: "Projects" },
  { n: "3.0", t: "Pricing" },
  { n: "4.0", t: "Journal" },
];

export default function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 flex items-center gap-5 px-6 py-3">
      {/* Wordmark — BDO Grotesk Variable, weight 1000, cream */}
      <a
        href="#"
        className="shrink-0 font-display text-[24px] leading-none tracking-[-0.01em] text-cream [font-weight:1000]"
      >
        Arqos<span className="align-top text-[0.5em]">®</span>
      </a>

      {/* Wide translucent links bar (white/2% + blur 24px), links centered */}
      <nav className="hidden h-[58px] flex-1 items-center justify-center gap-[54px] bg-white/[0.02] px-[14px] backdrop-blur-[24px] md:flex">
        {LINKS.map((l) => (
          <a key={l.t} href="#" className="flex items-center gap-2">
            <span className="text-[14px] leading-none text-muted">{l.n}</span>
            <span className="text-[16px] leading-none text-cream">{l.t}</span>
          </a>
        ))}
      </nav>

      {/* Menu button — 167×55, black fill with a silver light traveling the border */}
      <button
        aria-label="Open menu"
        className="relative grid h-[55px] w-[167px] shrink-0 place-items-center overflow-hidden rounded-[6px] outline-none focus:outline-none focus-visible:outline-none"
      >
        {/* faint static border */}
        <span aria-hidden className="absolute inset-0 rounded-[6px] bg-white/[0.05]" />
        {/* traveling silver light around the border */}
        <span
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[260%] [background:conic-gradient(from_0deg,transparent_0deg,transparent_295deg,rgba(255,255,255,0.85)_342deg,transparent_360deg)] motion-safe:[animation:spin-center_5s_linear_infinite]"
        />
        {/* inner fill leaves a ~1.5px lit ring */}
        <span aria-hidden className="absolute inset-[1.5px] rounded-[5px] bg-ink" />
        {/* dots */}
        <span className="relative grid grid-cols-3 gap-[4px]">
          {Array.from({ length: 9 }).map((_, i) => (
            <span key={i} className="size-[3px] rounded-full bg-paper" />
          ))}
        </span>
      </button>
    </header>
  );
}
