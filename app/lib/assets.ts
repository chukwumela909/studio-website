// Friendly names → downloaded Arqos assets (public/clone-assets/*)
// Mapping derived from live DOM inspection of arqos.framer.ai.
const IMG = "/clone-assets/images";
const VID = "/clone-assets/videos";

export const ASSETS = {
  // Hero
  heroModel: `${IMG}/gAOqQ7ashqfpKB5NgxNSCeq2ncc.webp`, // 904x760 b/w model portrait
  studio3d: `${IMG}/t6x4O3L4nPLO98SgFEaoOlGt4.webp`, // 1084x246 chrome "STUDIOS" type

  // About
  aboutKeycap: `${VID}/FAqis5wUIipMQJc704i6yp6AbAE.mp4`, // glass "AI" keycap rotation

  // Services (4 card background videos, in order)
  serviceVideos: [
    `${VID}/0CBJSOpWddSTBZFdv4bYgmyVAog.mp4`,
    `${VID}/YGCRLOYUT2hM3utfP2hTzMt2k6Y.mp4`,
    `${VID}/TquH8B9n6nPqY15Qj6nVm1NZD88.mp4`,
    `${VID}/rtonLYf4fWlMHi4PMbF198N7nGg.mp4`,
  ],

  // Why Us
  whyMetallic: `${IMG}/Vf3ocdJ7WB4QedImQUp8pRChE.jpg`, // 720x1280 metallic (Infinite Iteration)

  // AI Stack logos (6 chrome marks)
  stackLogos: [
    `${IMG}/f2e0PAwp9naaeyTmfmwi2epn0.webp`,
    `${IMG}/j2pBSFuof3BXauwdGqy3HWWEc.webp`,
    `${IMG}/LsCC4tPk9tYC0Bdi5ZlHsbcek4.webp`,
    `${IMG}/DPFxhYPW0XbprHvSPPiofAyEs.png`,
    `${IMG}/SNY17MQPOkF9RIR6qu8BRqnzJ0.webp`,
    `${IMG}/6MwSsXfwoEkkxTGKWehYhSUDi2A.webp`,
  ],

  // Projects (image-reveal cards)
  projects: [
    `${IMG}/rFhoo2LPGRQ4TuIko8FrotyZo.jpg`,
    `${IMG}/Rxi4zOFUA9BQ9K9SaCkbvons.png`,
    `${IMG}/RQ98Dm6FO4EXLHvW4aFBKTjN9M.png`,
    `${IMG}/VgXT9IploSRwV8MAivm5oA1Rq7M.png`,
    `${IMG}/0lIYsczkL565RKkuliEgly3MKRk.png`,
    `${IMG}/K0iLH1vRaZBbdw2xPqrjHhmA50A.png`,
    `${IMG}/C6MefHZjn1GFq3zmR884wfY7c.webp`,
  ],

  // Testimonials
  clientPortrait: `${IMG}/745V4K7BWcG3fjRepbREKQexYs.jpg`, // 1200x1499 woman in blue
  clientSecondary: `${IMG}/cYdqiIKvQCCyDLjWvD6VmD5Q0.png`,

  // Journal / floating widget thumbnails
  thumbs: [
    `${IMG}/MZysN06978sESBJJjwELC1RcXw.png`,
    `${IMG}/25mcdpj6GMk5TSq8ugRfSf6AkhQ.png`,
  ],

  // Footer
  footerGlow: `${IMG}/g0QcWrxr87K0ufOxIUFBakwYA8.png`,
  footerVideo: `${VID}/fJXdbC2BmAgEKvJafta3Kk5SM.mp4`,

  // ── Studio page (/studio) ──────────────────────────────────────────────
  // Hero reuses `studio3d` (chrome "STUDIO" wordmark).

  // Studio Philosophy — 4 cards, in order
  studioPhilosophy: [
    `${IMG}/xsVTUUqtRuMNLnql8NGmEJKBOEk.png`, // 01 Human × Machine
    `${IMG}/QGfxIf8NWr8COrqFrE0rL9Bvko.webp`, // 02 Vibe Coding
    `${IMG}/X4pYm0L72vtwiZQ3F8BIR1sJ9G4.webp`, // 03 Future-First Thinking
    `${IMG}/mAaxWnKAcPSfOrN34ti314FgDA.jpg`, //  04 Ethical Intelligence
  ],

  // Team — [primary, hover] portraits per member (order: DOM order)
  studioTeam: {
    davidA: `${IMG}/kqKR6xZMDGYK0ldJyMbOhdtAtk.webp`,
    davidB: `${IMG}/VKcP91ESBzU8HUlZ9Ut2txMSl4.webp`,
    sarah: `${IMG}/RxO1G9KL0YYRQsjCcNbAlAWco6s.webp`,
    kael: `${IMG}/hpgnoqWPxYeXm1fPE02MzGc2f08.webp`,
    extra: `${IMG}/rWUo29d9GUsbUwvoMxpW42GfhfY.webp`,
    eon: `${IMG}/VbIcQp9Fa4zAR3gMYdO5HTRUKME.webp`,
  },

  // Our Clients — 6 logo SVGs (DOM order)
  studioClients: [
    `${IMG}/pUnyot0wz66DGcS1wjPNpOMg4.svg`,
    `${IMG}/8SPvzS7kXJjWXtIp4tZ5OpVWddA.svg`,
    `${IMG}/kp5QEha4qRQjbdrlFxrCEZHtRA.svg`,
    `${IMG}/v09mRwqotVbpVFwGddUPjjCXV6w.svg`,
    `${IMG}/vHjRL3q7bNah2GfFYCb9Im5hGs.svg`,
    `${IMG}/A4QhmjMwFqgFV3hNyNlWagCyJE.svg`,
  ],
} as const;
