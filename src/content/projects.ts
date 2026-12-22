import type { Project } from "./schema";

/*
 * Project inventory — derived from the GitHub enumeration of github.com/vaibhavw30
 * (source of truth) + PRD/resume context.
 *
 * "WHY" PROVENANCE (whyStatus):
 *  - "confirmed" → Vaibhav's own words / verbatim source-of-truth (tariff, EquiTable, BoxIt).
 *  - "draft"     → drafted from the README for his review. Grounded in documented
 *                  problem statements — NOT invented motivation. The personal hook
 *                  on some (esp. benchwarmer) still needs his confirmation; notes
 *                  inline. UI must visibly flag drafts (never ship as confirmed).
 *
 * FACTS: numbers and framings follow Vaibhav's canonical fact ledger (2026-09).
 * Never claim: BoxIt's CV fraud layer (not built), live trading / PnL for the
 * benchwarmer engine (replay only), Spark on FirstWave (DuckDB only), the 24%
 * EquiTable scraping figure (placeholder).
 *
 * OTHER RULES HONORED:
 *  - BoxIt: repoUrl null (PRIVATE, never exposed); status "coming-soon"; boxit.best only.
 *  - FirstWave: role honesty — FRONTEND LEAD (React + Mapbox + FastAPI), not ML author.
 *  - clearRx / aquatic-sustainability: forks, included per Vaibhav; contribution flagged.
 *  - youtubeUrl null everywhere — demos not recorded yet (placeholders later).
 *
 * COPY: brief, plain, no em dashes, no corny sign-off lines. Keep the noticed
 * problem; cut the flourish.
 */

export const projects: Project[] = [
  {
    slug: "boxit",
    title: "BoxIt",
    oneLiner:
      "A peer-to-peer storage marketplace where college students hold each other's stuff. Priced per box, verified, transport included.",
    whyShort:
      "College storage is pricey, annoying, and sketchy. Students with spare space would gladly get paid to hold your stuff.",
    whyFull:
      "I'm out of state, so every May and August I hit the same mess. Commercial units sold out months early, self-storage needed a car most freshmen don't have, and three-month minimums meant paying for time I didn't use. Meanwhile, students with space could've been making money off it. BoxIt connects the two: per-box pricing, verified .edu students only, and a video-verified chain of custody.",
    whyStatus: "confirmed",
    typeTag: "Personal",
    domainTags: ["Systems/Backend", "Full-Stack", "Infra/Cloud"],
    role: "Founder / builder",
    timeframe: "2026 to Dec 2026",
    team: "Solo, over six months",
    stack: [
      "React Native (Expo)",
      "AWS Lambda (Python)",
      "Supabase / Postgres",
      "AWS S3",
      "Stripe Connect",
    ],
    metrics: [],
    repoUrl: null, // PRIVATE — never expose
    demoUrl: "https://boxit.best",
    // PUBLIC design docs repo (no source): link it as docs, never as repoUrl.
    docsUrl: "https://github.com/vaibhavw30/boxit-architecture",
    youtubeUrl: null,
    status: "coming-soon",
    coverImage: null,
    gallery: [],
    featured: true,
    // Design-level only (schema note): the repo stays private through launch, so
    // this describes the SHAPE of the system. No implementation, no business logic.
    architecture: {
      intro:
        "I'm keeping the code private until launch, so here's the shape of it. It moves money between students and stores custody evidence, so I spent most of my design time on those two.",
      points: [
        "I modeled bookings as an 8-status state machine.",
        "41 services on AWS Lambda sit behind 35 REST endpoints, over a 12-table Postgres schema. Every route gets its own rate limit.",
        "Payouts settle exactly once, even across 4 concurrent write paths. Idempotency keys come from the payout itself, and an append-only, event-sourced ledger is the source of truth.",
        "A lost update returns a 409 instead of silently overwriting.",
        "Postgres row-level security handles tenant isolation, not app code.",
        "A reconciliation sweep runs 10 severity-ranked drift detectors against the payment processor and flags mismatches before users see them.",
        "I wrote 2,680 automated tests, at a 3.3:1 backend test-to-code ratio.",
      ],
    },
  },
  {
    slug: "tariff-modelling",
    title: "Liberation Day and After",
    oneLiner:
      "Did the April 2025 tariff shock change how U.S. stock sectors move together for good? And when a forecast says 70%, is it right 70% of the time?",
    whyShort:
      "I wanted to watch one huge macro shock ripple through sectors and reshape the market.",
    whyFull:
      "The April 2, 2025 tariff announcement was a great natural experiment. I wanted to know if correlations between sectors actually broke, or just got noisy for a few days. So I ran structural-break tests, GARCH(1,1) volatility models, and a 2,000-iteration bootstrap on 11 sector ETFs over 323 trading days. Then I recalibrated the ensemble forecasts, because being confidently wrong is a different problem from being honestly unsure.",
    whyStatus: "confirmed",
    // Done for GTSF (quant training/mentorship). TODO(vaibhav): tag as Research
    // (GTSF-affiliated) or keep Personal? Leaning Research given the affiliation.
    typeTag: "Personal",
    domainTags: ["Quant", "Data", "Applied-Research"],
    role: "Author · GTSF quant mentorship",
    timeframe: "Spring 2026",
    team: "GTSF (Georgia Tech Student Foundation)",
    stack: ["Python", "pandas", "Jupyter", "Yahoo Finance", "FRED"],
    metrics: [
      { label: "Energy beta, conditioned on regime", value: "0.66 → 0.08" },
      { label: "Expected calibration error", value: "0.050" },
      { label: "Brier score", value: "0.2115" },
    ],
    repoUrl: "https://github.com/vaibhavw30/tariff-modelling",
    demoUrl: null,
    youtubeUrl: null,
    status: "shipped",
    coverImage: null,
    gallery: [],
    featured: true,
  },
  {
    slug: "equitable",
    title: "EquiTable",
    oneLiner:
      "Helps families find nearby food pantries with accurate hours. A LangGraph agent scrapes pantry sites and pulls out the details with Gemini. The API and agent run on Kubernetes, with Prometheus and Grafana keeping watch.",
    whyShort:
      "Food insecurity in Atlanta comes partly from disconnected food banks and missing info. I wanted to close that gap.",
    whyFull:
      "In Atlanta, getting food is as much about connection as supply. Hours, eligibility, and ID rules were scattered or just missing. EquiTable finds pantries near any spot, pulls that info out with an LLM, and drops it on a live map as each source comes in. Keeping it fresh is the hard part, so a curator agent re-checks the stalest pantries first. If a run crashes, it picks up where it left off.",
    whyStatus: "confirmed",
    typeTag: "Personal",
    domainTags: ["ML/AI", "Full-Stack", "Infra/Cloud"],
    role: "TODO(vaibhav): solo / role?",
    timeframe: "2026",
    team: "TODO(vaibhav)",
    stack: [
      "React 19 + Vite",
      "FastAPI",
      "LangGraph",
      "Gemini",
      "LangSmith",
      "MongoDB Atlas",
      "Kubernetes",
      "Prometheus + Grafana",
      "Terraform",
    ],
    // ACCURACY (Vaibhav's rules, 2026-09): Kubernetes is a local kind cluster, not
    // production (API still on Render, prod schedule still ECS Fargate +
    // EventBridge). Say "runs on / migrated to", never "in production". 74% is a
    // share of the 128 pantries in the last successful scrape, not of attempts;
    // never use the dashboard's n=2 50/50. No scale/load claims (HPA never scaled).
    // Terraform written + validated, never applied. "$0" is scraping only; the
    // whole system is ~$1.50–3/month.
    metrics: [
      { label: "Pantries scraped by Crawl4AI", value: "~74% of 128" },
      { label: "Scraping cost", value: "$0" },
      { label: "Automated tests", value: "362" },
      { label: "Architecture decision records", value: "31" },
    ],
    repoUrl: "https://github.com/vaibhavw30/EquiTable",
    // Frontend on Vercel, API on Render (both live, verified 2026-09-19).
    demoUrl: "https://equi-table.vercel.app",
    youtubeUrl: null,
    status: "shipped",
    coverImage: null,
    gallery: [],
    featured: true,
    architecture: {
      intro:
        "The refresh agent is a LangGraph pipeline. A curator picks the stalest pantries, then it scrapes, extracts, and validates each source. When extraction fails it steps up through three Gemini tiers, and it stops at a per-run budget. I moved the API and agent to Kubernetes so I could recover runs and actually see what's going on.",
      points: [
        "I fixed crash-resume. The agent wrote checkpoints but never read them, because every restart made a new thread ID. I tied the MongoDB checkpointer to the Kubernetes Job name, and now if I kill a pod mid-crawl, the retry skips what's done.",
        "Readiness checks MongoDB and liveness doesn't, so an Atlas blip pulls pods out of rotation instead of restart-looping all of them.",
        "The crawl runs as a CronJob (no overlapping runs, capped retries and runtime) behind default-deny NetworkPolicies that Calico enforces.",
        "Prometheus scrapes the API. The crawl only lives a few minutes and a 30-second scrape would miss it, so it pushes to a Pushgateway.",
        "I keep the Grafana dashboard and 4 alert rules in version control. The job-failure alert ignores jobs that later succeed, so a clean resume doesn't page me. The dashboard even caught a scheduled run that silently got dropped.",
        "Crawl4AI handles most pages and Jina Reader is the free fallback, so scraping costs me nothing. Terraform codifies the namespace, service accounts, and Atlas setup.",
      ],
    },
  },
  {
    slug: "firstwave",
    title: "FirstWave",
    oneLiner:
      "A dashboard that forecasts where 911 calls will pile up and stages idle ambulances there ahead of time.",
    // DRAFT from README. Problem framing is well-documented; keep role honest.
    whyShort:
      "You can predict emergency demand, like Friday nights in the Bronx or summer weekends in Brooklyn. Ambulances still wait for the call.",
    whyFull:
      "NYC EMS gets over 1.5 million calls a year. In the worst boroughs, the average response runs past the 8-minute mark where cardiac arrest survival drops fast. The problem is where ambulances sit, not how many there are, and demand is predictable enough to stage for. FirstWave forecasts the next hour and shows dispatchers where to move idle units. I led the frontend: the React and Mapbox dashboard plus the FastAPI integration behind it. I didn't build the ML forecasting pipeline.",
    whyStatus: "draft",
    typeTag: "Hackathon",
    domainTags: ["Full-Stack", "Frontend", "Data"],
    role: "Frontend lead (React + Mapbox dashboard, FastAPI integration)",
    timeframe: "2026 · GT Hacklytics",
    team: "Four-person team",
    stack: ["React", "Mapbox", "FastAPI", "Python", "XGBoost", "DuckDB", "OSMnx"],
    metrics: [
      // Real project results from the README (team outcome, not solo claim).
      { label: "Within 8-min window", value: "64.7% → 86.0%" },
      { label: "Bronx coverage", value: "48.2% → 96.7%" },
      { label: "Median time saved", value: "3 min 19 sec" },
    ],
    repoUrl: "https://github.com/vaibhavw30/FirstWave",
    demoUrl: null,
    youtubeUrl: null,
    status: "shipped",
    coverImage: null,
    gallery: [],
    featured: false,
  },
  {
    slug: "benchwarmer",
    title: "Benchwarmer",
    oneLiner:
      "An NBA prediction engine plus a C++20 market data recorder that rebuilds the order book from a live feed and replays any session byte-for-byte.",
    whyShort:
      "I follow the NBA and like predicting things, so I treat it like a market: backtested model, live prices, no gut calls.",
    whyFull:
      "I wanted to treat NBA games the way a quant treats any market. I wrote the engine in C++, backtested it on past games, and hooked it up to the Kalshi API so the forecasts meet real prices. The recorder replays every session through the same ingest, decision, and execution path, so if behavior changes I can trace it to a commit. It's only ever run on replay, never with real money.",
    whyStatus: "confirmed",
    typeTag: "Personal",
    domainTags: ["Quant", "ML/AI", "Data"],
    role: "Solo",
    timeframe: "2026",
    team: "Solo",
    stack: ["C++20", "Boost.Beast", "simdjson", "XGBoost", "Kalshi API", "Python"],
    metrics: [{ label: "Byte-identical replay tests", value: "33" }],
    repoUrl: "https://github.com/vaibhavw30/benchwarmer",
    demoUrl: null,
    youtubeUrl: null,
    status: "in-progress",
    coverImage: null,
    gallery: [],
    featured: true,
  },
  {
    // This repo IS Vaibhav's Trustworthy Robotics Lab research (see experience.ts).
    slug: "llm-activation-steering",
    title: "Steering Truth in LLMs",
    oneLiner:
      "I feature-engineer truth and modality directions in LLM activations, then steer with XGBoost to beat linear-probe and contrastive-mean-difference baselines.",
    // Grounded in Vaibhav's own description of the work; confirm the motivation framing.
    whyShort:
      "The usual ways to find a 'truth direction' in a model leave signal on the table, so I tried engineering better ones and steering on them.",
    whyFull:
      "Concepts like truth show up as directions in a model's activations, but the usual ways to find them (a linear probe, or the mean difference between true and false statements) are pretty blunt. So I treated it like feature engineering: find richer directions, then steer with XGBoost to push behavior further than the linear baselines could. On gemma-2-2b, I could decode a direction at ~99% accuracy and still couldn't steer on it.",
    whyStatus: "draft",
    typeTag: "Research",
    domainTags: ["ML/AI", "Applied-Research"],
    role: "Researcher, Trustworthy Robotics Lab",
    timeframe: "Apr 2026 to Dec 2026",
    team: "Trustworthy Robotics Lab",
    stack: [
      "Python",
      "PyTorch",
      "gemma-2-2b",
      "Sparse autoencoders",
      "XGBoost",
      "NCSA DeltaAI (GH200)",
    ],
    metrics: [],
    repoUrl: "https://github.com/vaibhavw30/llm-activation-steering-research",
    demoUrl: null,
    youtubeUrl: null,
    status: "in-progress",
    coverImage: null,
    gallery: [],
    featured: false,
  },
  {
    slug: "jobmaxxing",
    title: "jobmaxxing",
    oneLiner:
      "One deduped Postgres feed of internship postings. Pollers back off blocked sources, and an LLM only sees what rules can't route.",
    // DRAFT from README. Problem is implicit but strongly supported by the design.
    whyShort:
      "Internship postings are all over the place and go stale fast. I got tired of refreshing a dozen boards.",
    whyFull:
      "During recruiting season the same role shows up on Greenhouse, Lever, Ashby, and three GitHub lists, and half of them are already filled. I wanted one deduped feed that polls every source on a schedule, keeps one clean record per posting, and emails me a digest every night. Each source runs on its own, so one broken board doesn't take down the rest.",
    whyStatus: "draft",
    typeTag: "Personal",
    domainTags: ["Systems/Backend", "Data", "Infra/Cloud"],
    role: "Solo",
    timeframe: "2026",
    team: "Solo",
    stack: ["Python", "Supabase / Postgres", "Docker", "GitHub Actions", "MCP"],
    metrics: [],
    repoUrl: "https://github.com/vaibhavw30/jobmaxxing",
    demoUrl: null,
    youtubeUrl: null,
    status: "in-progress",
    coverImage: null,
    gallery: [],
    featured: false,
  },
  {
    slug: "imc-prosperity",
    title: "IMC Prosperity 4",
    oneLiner:
      "My trading bot for IMC's 5-round competition, with EDA, baseline strategies, and a backtester.",
    // DRAFT from README. Motivation inferred from the competition's structure.
    whyShort:
      "I wanted to see if my read on a market survives a live order book, not just a clean backtest.",
    whyFull:
      "IMC Prosperity drops you into a fake market where you send orders against bots each timestep. Orders last one timestep and you've got position limits. I wanted to know if simple strategies, like pinning a stable product to fair value or carefully trading a drifting one, could survive adversarial fills. I built the EDA, baselines, and backtester first, then iterated.",
    whyStatus: "draft",
    typeTag: "Personal", // TODO(vaibhav): Personal vs Hackathon (multi-week competition)
    domainTags: ["Quant", "Data"],
    role: "TODO(vaibhav): solo / team?",
    timeframe: "2026",
    team: "TODO(vaibhav)",
    stack: ["Python", "pandas", "numpy", "prosperity4btest"],
    metrics: [],
    repoUrl: "https://github.com/vaibhavw30/imc4",
    demoUrl: null,
    youtubeUrl: null,
    status: "shipped",
    coverImage: null,
    gallery: [],
    featured: false,
  },
  {
    slug: "clearrx",
    title: "clearRx",
    oneLiner:
      "Clinicians check drug interaction risk with one query instead of several lookups, and every answer shows its source.",
    // DRAFT from README. Problem stated; keep the co-build + retrieval-focus honest.
    whyShort:
      "Catching a bad drug combo shouldn't depend on someone's memory, and a lookup tool only helps if you can trust it.",
    whyFull:
      "Computers should catch drug interactions, but a lookup is only as good as its retrieval and how honest it is about uncertainty. We started it as a team project at HackGT, where I was a main contributor. Afterward I rebuilt it solo, swapping exact name matching for hybrid dense and BM25 retrieval with cross-encoder reranking. I scored every retriever change with an LLM judge on 80+ labeled clinical queries. Every interaction links to its source, because nobody should act on an unsourced answer.",
    whyStatus: "draft",
    typeTag: "Hackathon",
    domainTags: ["ML/AI", "Full-Stack"],
    role: "Main contributor on the team build, then rebuilt it solo",
    timeframe: "HackGT",
    team: "Team project, then solo",
    stack: ["TypeScript", "Python", "BGE embeddings", "BM25", "cross-encoder reranker", "Pinecone"],
    metrics: [
      { label: "Precision@5", value: "62% → 88%" },
      { label: "Labeled clinical queries", value: "80+" },
    ],
    repoUrl: "https://github.com/vaibhavw30/clearRx", // FORK (ashwinvijayakumar24/clearRx) — included per Vaibhav
    demoUrl: null,
    youtubeUrl: null,
    status: "shipped",
    coverImage: null,
    gallery: [],
    featured: false,
  },
  {
    slug: "aquatic-sustainability",
    title: "Aquatic Sustainability",
    oneLiner:
      "Watershed monitoring that maps water risks and access gaps from satellite and historical data.",
    // DRAFT from the README's Motivation section. Note: this is the TEAM's framing
    // (GT Big Data fork) — confirm your specific contribution and personal angle.
    whyShort:
      "Water problems slip by in places with the least data. I wanted to map the risk before it turns into an emergency.",
    whyFull:
      "This started as a GT Big Data project. Lots of less-developed regions don't have the infrastructure or data to catch contamination, predict floods and droughts, or check whether water stays affordable. The idea was to pull satellite imagery and historical data into one map of watershed problems, so people and governments can act sooner. On our four-person team, I built the ML infrastructure: a supervised CNN in PyTorch on multi-year satellite imagery, served from a containerized Flask app on GCP.",
    whyStatus: "draft",
    typeTag: "Research", // TODO(vaibhav): Research vs Personal (GT Big Data club project)
    domainTags: ["ML/AI", "Data", "Applied-Research"],
    role: "ML infrastructure developer",
    timeframe: "Sept 2025 to May 2026",
    team: "Big Data Big Impact (four people)",
    stack: ["Python", "PyTorch", "Flask", "GCP", "SQL"],
    metrics: [{ label: "Macro F1", value: "0.758" }],
    repoUrl: "https://github.com/vaibhavw30/aquatic-sustainability", // FORK (gt-big-data) — included per Vaibhav
    demoUrl: null,
    youtubeUrl: null,
    status: "shipped",
    coverImage: null,
    gallery: [],
    featured: false,
  },
  {
    slug: "automated-umbrella",
    title: "Automated Umbrella",
    oneLiner:
      "A temperature-triggered umbrella I built from bare parts: Arduino firmware in C driving a motor and solenoid off a DHT sensor.",
    // DRAFT: facts from the fact ledger; the personal motivation is unknown.
    // TODO(vaibhav): why did you build it? Replace whyShort with your reason.
    whyShort:
      "I built both the hardware and software here, and learned the code is only as good as the thing it moves.",
    whyFull:
      "I soldered the wiring, wrote C firmware that reads a DHT temperature sensor and drives the actuator, and designed the mount in CAD. The motor stalled under torque. I checked it with a multimeter and found the problem was mechanical, not electrical: my mount was wrong. It took three printed versions before it held under real load.",
    whyStatus: "draft",
    typeTag: "Coursework",
    domainTags: ["Hardware"],
    role: "Hardware and firmware",
    timeframe: "Spring 2025 · class capstone",
    team: "TODO(vaibhav)",
    stack: ["Arduino", "C", "DHT sensor", "Motor driver", "Solenoid", "CAD + 3D printing"],
    metrics: [{ label: "Printed mount revisions", value: "3" }],
    repoUrl: null,
    demoUrl: null,
    youtubeUrl: "https://youtu.be/CNzC8-Uby8g",
    status: "shipped",
    coverImage: null,
    gallery: [],
    featured: false,
  },
];

/** Home "selected work" teaser — 3–4 featured projects (PRD §4.2). */
export const featuredProjects = projects.filter((p) => p.featured);

/** Projects whose "why" is drafted from the README and awaiting Vaibhav's sign-off. */
export const draftWhyProjects = projects.filter((p) => p.whyStatus === "draft");

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
