/*
 * About-page copy + interests (Phase 5).
 *
 * DRAFT VOICE — everything in `aboutLead`, `aboutBody`, `aboutThroughLine`, and the
 * interest blurbs is a first-person draft written in Vaibhav's register from
 * CONFIRMED facts only (site-preferences skill + resume). It lives here, in one
 * place, so he can edit his own voice without touching layout. No invented
 * motivations, metrics, or details. Humanizer discipline applied: sentence case,
 * varied rhythm, opinions, active voice, no significance inflation, no rule-of-three
 * padding, em dashes kept sparse.
 *
 * Interest split (full subpage vs inline tile) follows the plan: a page only where
 * there's live data or a real gallery to fill it (movies → Letterboxd, chess →
 * Chess.com, cooking → photo gallery). Everything else is an honest tile, not a thin
 * padded page. `href: null` = inline-only.
 */

/** Lead sentence under the About title. */
export const aboutLead =
  "I'm Vaibhav. When something bugs me, I build a thing to fix it.";

/** The through-line, pulled out as a serif aside. Do not turn it into a slogan. */
export const aboutThroughLine =
  "Most of this started as a problem I ran into myself.";

/** Long-form narrative, paragraph by paragraph. All facts confirmed. */
export const aboutBody = [
  "I've been building stuff since I was a kid. These days it's mostly software.",
  "I study CS with a math minor at Georgia Tech, class of 2028. I bounce between software engineering, ML research, and quant finance, and they keep running into each other. So far I've interned at a sports prediction startup and a data platform, built ML infrastructure for satellite imagery, and researched steering truth directions inside language models. Since August I've also been a quant on Georgia Tech's $3.1M student-managed fund and a prosthesis researcher at the EPIC lab.",
  "Offline, it mostly comes back to food. I started cooking with whole ingredients, wanted to grow some, and ended up with a garden. Then came the bees. Then came a farmers' market stall where I talk to strangers about pollinators.",
  "I did competitive debate and got as high as #19 in the country. I play poker (made top 30 in my quant club's tournament once) and I'm around 1300 in chess, still grinding. Also basketball, way too much fantasy football, and piano.",
  "I split my time between the Bay Area and Atlanta.",
] as const;

export type Interest = {
  slug: string;
  label: string;
  /** One-line, his voice, confirmed facts only. */
  blurb: string;
  /** Full subpage path, or null for an inline (non-linking) tile. */
  href: string | null;
  /** Whether the linked page is backed by a live-data module (wired in Phase 6). */
  live?: boolean;
};

export const interests: Interest[] = [
  {
    slug: "movies",
    label: "Film",
    blurb: "I log everything I watch on Letterboxd. Closest thing I have to a diary.",
    href: "/about/movies",
    live: true,
  },
  {
    slug: "chess",
    label: "Chess",
    blurb: "Stuck around 1300. Still trying.",
    href: "/about/chess",
    live: true,
  },
  {
    slug: "cooking",
    label: "Kitchen → garden",
    blurb: "Mostly whole ingredients. It's how I got into gardening and bees.",
    href: "/about/cooking",
  },
  {
    slug: "debate",
    label: "Debate",
    blurb: "Got as high as #19 in the country, and #3 at Berkeley.",
    href: null,
  },
  {
    slug: "poker",
    label: "Poker",
    blurb: "Top 30 in my quant club's tournament.",
    href: null,
  },
  {
    slug: "training",
    label: "Staying active",
    blurb: "Trying to make the gym a habit. Logging it keeps me honest.",
    href: "/about/training",
    live: true,
  },
  {
    slug: "basketball",
    label: "Basketball",
    blurb: "Pickup whenever I find a run.",
    href: null,
  },
  {
    slug: "fantasy",
    label: "Fantasy football",
    blurb: "I care way more than my standings suggest.",
    href: null,
  },
  {
    slug: "piano",
    label: "Piano",
    blurb: "For when I want my brain off.",
    href: null,
  },
];
