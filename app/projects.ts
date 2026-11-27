// Bands of the CEKAP prototype's 1920px-tall screens the tile's camera fills
// the banner with: the home screen's Next card, and the two bottom sheets.
const CEKAP_NEXT_CARD = { top: 428 / 1920, bottom: 1368 / 1920 };
const CEKAP_READINESS_SHEET = { top: 735 / 1920, bottom: 1 };
const CEKAP_EXPLAINER_SHEET = { top: 1198 / 1920, bottom: 1 };

/**
 * The selected work, in the order the landing page shows it. Case studies read
 * it too, so "Next project" always follows the landing page's order.
 */
export const work = [
  {
    href: "/cekap",
    year: 2026,
    title: "CEKAP",
    description:
      "Smart Flight Companion. A calm, checkpoint-based support layer for stressed travellers at KLIA",
    cover: "/projects/Cekap/Cover.png",
    info: "Concept" as const,
    // The bag drop prototype, recorded from its Figma Make file (10s). Spaces
    // are percent-encoded so the URLs survive hosts that do not normalise them.
    video: {
      src: "/projects/Cekap/Bag%20Drop%20Prototype.mp4",
      poster: "/projects/Cekap/Bag%20Drop%20Prototype.jpg",
      // The opening frame is a loading skeleton; 1.35s is the home screen.
      stillAt: 1.35,
      // Timed from the Make file's build. Home fades in at 0.80s, the
      // readiness sheet rises at 1.91s and gives way at 3.38s, the explainer
      // sheet rises at 4.33s and gives way at 5.80s.
      shots: [
        { at: 0.8032, frame: null },
        // Push in on "Next: Drop your bags" as home lands, and hold it.
        { at: 1.2, frame: CEKAP_NEXT_CARD },
        { at: 1.9064, frame: CEKAP_NEXT_CARD },
        // Follow the readiness sheet up rather than pulling back in between.
        { at: 2.2564, frame: CEKAP_READINESS_SHEET },
        { at: 3.0274, frame: CEKAP_READINESS_SHEET },
        { at: 3.3774, frame: null },
        { at: 4.3306, frame: null },
        { at: 4.6806, frame: CEKAP_EXPLAINER_SHEET },
        { at: 5.4516, frame: CEKAP_EXPLAINER_SHEET },
        { at: 5.8016, frame: null },
      ],
    },
    inProgress: true,
  },
  {
    href: "/vstecs-billing",
    year: 2025,
    title: "CSP Reseller Billing at VSTECS",
    description:
      "Monthly cloud subscription billing for VSTECS and its reseller network, designed and built front end in ASP.NET MVC",
    // The Account Statement page on the brand gradient.
    cover: "/projects/Vstecs/Cover.webp",
    info: "Professional" as const,
  },
    {
    href: "https://goshi-nu.vercel.app/",
    year: 2026,
    title: "Gōshi",
    description:
      "Interactive blocks and micro-interactions from the Gōshi Design System, built as working code",
    // A snapshot of the live block grid, captured at twice the banner's size.
    cover: "/projects/Goshi/Cover.png",
    info: "Concept" as const,
    inProgress: true,
  },
    {
    href: "/five-company-mode",
    year: 2025,
    title: "Company Mode on Five Petroleum App",
    description:
      "Buying subsidised diesel against a company-held quota, from vehicle to invoice in seven steps",
    // Three stacked phones (map, purchase summary, quota) on the gradient.
    cover: "/projects/Five-App/Cover-wide.webp",
    info: "Professional" as const,
  },
  {
    href: "/gain-secure",
    year: 2025,
    title: "Gain Secure Corporate Identity",
    description:
      "A mark for an AI-driven company, built on the “://” every web address shares, with its colour and type system",
    cover: "/projects/Gain-Secure/Cover.png",
    info: "Professional" as const,
  },
  {
    href: "/five-fleet-portal",
    year: 2025,
    title: "SKDS & SKPS at Five Petroleum",
    description:
      "A web portal for fleet operators in Malaysia’s subsidised diesel scheme. Vehicles, drivers and subsidy points in one place",
    cover: "/projects/Five-Portal/Update%20Vehicle.png",
    info: "Professional" as const,
  },
];

/**
 * The project after `href` among the on-site case studies, wrapping round to
 * the first. Pages not in the list (or external links) also lead to the first.
 */
export function nextProject(href: string) {
  const onSite = work.filter((item) => item.href.startsWith("/"));
  const index = onSite.findIndex((item) => item.href === href);

  return onSite[(index + 1) % onSite.length];
}
