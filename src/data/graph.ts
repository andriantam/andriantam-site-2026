// The atlas: everything I do, as a tree around one person.
// Top level: four disciplines (Software engineering, Applied AI, Techie life, Previous work) and one early stop
// (Beginnings). Under a discipline sit the places I did it, and under each place what I did there.
// `parent` builds the tree; `links` adds a line that crosses it. One source for the sky on the home page,
// the /atlas pages and their links.
import { SITE } from "../config/site";

export type ClusterId = "code" | "ai" | "road" | "lens" | "start";
export type NodeKind = "discipline" | "role" | "project" | "skill" | "award" | "study";

export interface Cluster {
  id: ClusterId;
  label: string;
  line: string; // one sentence on what this part of the sky is
  color: string;
}

export const CLUSTERS: Cluster[] = [
  { id: "code", label: "Software engineering", line: "Nearly ten years of building software, from the interface people use to the systems behind it.", color: "#7fb2ff" },
  { id: "ai", label: "Applied AI", line: "AI in real products, and MCP tools that give AI assistants real data.", color: "#b59cff" },
  { id: "road", label: "Techie life", line: "Cars, cameras, coffee and code: the hobbies that feed the work.", color: "#8fe0c2" },
  { id: "lens", label: "Previous work", line: "Photography and video for clients and events, from motorsport to weddings. A record of past work.", color: "#e8a25a" },
  { id: "start", label: "Beginnings", line: "Where it started: a degree in how people think, and a first taste of a big company.", color: "#cbbfae" },
];

export interface GraphNode {
  id: string;
  label: string;
  parent?: string; // the node this one hangs from; none for the top level, which hangs from me
  cluster: ClusterId;
  kind: NodeKind;
  hub?: boolean; // one of the four disciplines
  when?: string;
  blurb: string;
  metaDescription?: string; // 120-160 chars for <meta name="description"> when blurb sits outside that range
  tags?: string[]; // tools and skills, shown on the card rather than as stars
  links?: string[]; // lines that cross the tree
  href?: string;
  hrefLabel?: string;
}

export const KIND_LABELS: Record<NodeKind, string> = {
  discipline: "Discipline",
  role: "Role",
  project: "Project",
  skill: "Work",
  award: "Award",
  study: "Study",
};

export const NODES: GraphNode[] = [
  // ── Software engineering ────────────────────────────────────────────────
  {
    id: "engineering",
    label: "Software engineering",
    cluster: "code",
    kind: "discipline",
    hub: true,
    when: "Since 2015",
    blurb:
      "Nearly ten years of building full-stack software for clients across Asia, Europe and Australia: the interface people use, and the APIs and data behind it.",
    tags: ["React", "Next.js", "Angular", "JavaScript", "C#/.NET", "Node.js", "NestJS"],
    href: "/resume",
    hrefLabel: "Read the resume",
  },
  {
    id: "dekatku",
    label: "Dekatku",
    parent: "engineering",
    cluster: "code",
    kind: "role",
    when: "2015 to 2016",
    blurb: "My first developer job: UI/UX and logo design for client websites, and a responsive website for the company's subsidiary.",
    tags: ["UI/UX", "Logo design", "Bootstrap"],
  },
  {
    id: "isobar",
    label: "Isobar",
    parent: "engineering",
    cluster: "code",
    kind: "role",
    when: "2016 to 2017",
    blurb:
      "Full-stack web developer at Isobar, part of Dentsu Aegis Network. Interactive campaign sites for brands, Laravel brought in on new builds, and a small photo and video studio set up in the office.",
    metaDescription:
      "Full-stack web developer at Isobar (Dentsu Aegis Network): interactive brand campaign sites, Laravel builds, and an in-house photo and video studio.",
    tags: ["Laravel", "PHP", "JavaScript", "SQL", "AWS S3"],
  },
  {
    id: "effie",
    label: "Goodbye, Good Buy",
    parent: "isobar",
    cluster: "code",
    kind: "award",
    when: "2017 to 2018",
    blurb: "A campaign I helped build. Two Silvers at the Malaysia Effie Awards 2017, and a Silver at the MDA d Awards 2018 for Best Use of Video.",
  },
  {
    id: "infrared",
    label: "Infrared trigger",
    parent: "isobar",
    cluster: "code",
    kind: "project",
    blurb: "An Arduino-based infrared trigger that turned an on-ground installation into something people could interact with.",
    metaDescription:
      "An Arduino-based infrared trigger built at Isobar to turn an on-ground brand installation into an interactive experience for event visitors.",
    tags: ["Arduino", "Human-computer interaction"],
  },
  {
    id: "vlt",
    label: "VLT Labs",
    parent: "engineering",
    cluster: "code",
    kind: "role",
    when: "2017 to 2018",
    blurb: "Junior software engineer: Node.js projects, Python scrapers feeding third-party data into an existing database, and an e-commerce fashion site.",
    tags: ["Node.js", "Hapi", "MongoDB", "Python", "Scrapy"],
  },
  {
    id: "vlt-node",
    label: "Node.js projects",
    parent: "vlt",
    cluster: "code",
    kind: "project",
    blurb: "Back-end projects on Node.js with Hapi and MongoDB (Mongoose).",
    metaDescription:
      "Back-end software engineering projects at VLT Labs built on Node.js with the Hapi framework and MongoDB (Mongoose) for client web applications.",
    tags: ["Node.js", "Hapi", "MongoDB"],
  },
  {
    id: "vlt-scrapers",
    label: "Web scrapers",
    parent: "vlt",
    cluster: "code",
    kind: "project",
    blurb: "Python Scrapy scrapers that collected third-party web data and loaded it into an existing database.",
    metaDescription:
      "Python Scrapy web scrapers built at VLT Labs to collect third-party web data and load it cleanly into an existing production database.",
    tags: ["Python", "Scrapy"],
  },
  {
    id: "mckinsey",
    label: "McKinsey & Company",
    parent: "engineering",
    cluster: "code",
    kind: "role",
    when: "2018 to 2024",
    blurb:
      "Six years as a software engineer in McKinsey's digital practice, much of it in financial services, for clients in Malaysia, Indonesia, Australia, Hong Kong, Thailand and Taiwan. Certified ScrumMaster.",
    metaDescription:
      "Six years as a software engineer in McKinsey's digital practice, building financial services products across Asia and Australia. Certified ScrumMaster.",
    tags: ["Angular", "React", "Next.js", "NestJS", "C#/.NET", "Node.js", "Agile"],
    href: "/resume",
    hrefLabel: "Read the resume",
  },
  {
    id: "bank-app",
    label: "Bank relationship-manager app",
    parent: "mckinsey",
    cluster: "code",
    kind: "project",
    blurb:
      "An Angular application for a Malaysian bank. I led and coached 15 engineers, and wrote the theming style guides with the designers. It launched as the COVID-19 lockdown hit, so the bank kept taking applications online.",
    metaDescription:
      "An Angular relationship-manager app for a Malaysian bank. I led 15 engineers and co-wrote the design system so applications stayed online during lockdown.",
    tags: ["Angular", "Team lead", "Design system"],
  },
  {
    id: "risk-monitor",
    label: "Risk monitor, Sydney",
    parent: "mckinsey",
    cluster: "code",
    kind: "project",
    blurb: "A digital risk-monitoring app for a financial services client in Sydney: React front end, C#/.NET APIs and the data ingestion behind them.",
    tags: ["React", "C#/.NET", "EF Core"],
  },
  {
    id: "lending",
    label: "Digital lending, Jakarta",
    parent: "mckinsey",
    cluster: "code",
    kind: "project",
    blurb: "A consumer-facing digital lending website, which I led, including the marketing-technology integration that tracked each applicant's journey.",
    tags: ["MarTech integration"],
  },
  {
    id: "carbon",
    label: "Carbon tracker, Taiwan",
    parent: "mckinsey",
    cluster: "code",
    kind: "project",
    blurb: "A carbon-emission tracking tool for a manufacturing client.",
    metaDescription:
      "A carbon-emission tracking tool built with Next.js and NestJS for a manufacturing client in Taiwan during my time at McKinsey & Company.",
    tags: ["Next.js", "NestJS"],
  },
  {
    id: "aviation",
    label: "Aviation prototype, Hong Kong",
    parent: "mckinsey",
    cluster: "code",
    kind: "project",
    blurb: "A dynamic e-commerce prototype with analytics tracking for an aviation client, delivered in one week and deployable both online and offline.",
  },

  // ── Applied AI ──────────────────────────────────────────────────────────
  {
    id: "ai",
    label: "Applied AI",
    cluster: "ai",
    kind: "discipline",
    hub: true,
    when: "Since 2025",
    blurb:
      "AI in products people actually use. I build LLM chatbots, AI-assisted video and content workflows, and MCP tools that let AI assistants read real data.",
    tags: ["Claude", "MCP", "LLMs", "Python", "Prompt engineering"],
  },
  {
    id: "mcp-seo",
    label: "SEO and AEO advisor (MCP)",
    parent: "ai",
    cluster: "ai",
    kind: "project",
    blurb:
      "An MCP server that brings Search Console, Google Analytics, Bing Webmaster Tools, PageSpeed and AI-crawler checks into one place, so an AI assistant can answer SEO questions from real data.",
    metaDescription:
      "An MCP server uniting Search Console, GA4, Bing Webmaster Tools, PageSpeed and AI-crawler checks so AI assistants answer SEO questions from real data.",
    tags: ["MCP", "Search Console", "GA4", "Bing Webmaster Tools"],
    href: "https://diy-andrian.blogspot.com/2026/11/i-built-seo-and-aeo-advisor-as-mcp.html",
    hrefLabel: "Read how I built it",
  },
  {
    id: "ace-mate",
    label: "ace-mate",
    parent: "ai",
    cluster: "ai",
    kind: "project",
    blurb: "An interview-readiness app that uses LLMs to match a person's resume to the jobs they can apply for. Built in Go, React and Postgres.",
    tags: ["LLM", "Go", "React", "Postgres"],
  },
  {
    id: "troopers",
    label: "TROOPERS Singapore",
    parent: "ai",
    cluster: "ai",
    kind: "role",
    when: "2026 to now",
    blurb: "Head of Brand. I run the campaigns and content, and build the tools behind them myself.",
    metaDescription:
      "Head of Brand at TROOPERS Singapore (2026 to now): running campaigns and content while building the AI and data tools behind them in-house.",
    tags: ["Head of Brand", "Claude", "Campaigns"],
    href: "/resume",
    hrefLabel: "Read the resume",
  },
  {
    id: "cdp",
    label: "Customer data platform",
    parent: "troopers",
    cluster: "ai",
    kind: "project",
    blurb: "A single source of truth for talents, clients, visitors and partners. It drives retargeting and shows which campaigns bring good leads.",
    tags: ["Retargeting", "Lead quality"],
  },
  {
    id: "ai-video",
    label: "AI video editing",
    parent: "troopers",
    cluster: "ai",
    kind: "project",
    blurb: "A workflow that uses Claude to create and edit videos. It cut three days of editing down to three hours.",
    metaDescription:
      "An AI-assisted video creation and editing workflow powered by Claude at TROOPERS Singapore, cutting three days of manual video editing down to three hours.",
    tags: ["Claude", "Video"],
  },
  {
    id: "xhs",
    label: "Xiaohongshu",
    parent: "troopers",
    cluster: "ai",
    kind: "project",
    blurb: "Running the brand on XHS, the Chinese social app, with Claude handling translation so the tone lands and leads convert.",
    metaDescription:
      "Running TROOPERS Singapore's brand presence on Xiaohongshu (XHS), using Claude for culturally accurate translation so the tone lands and leads convert.",
    tags: ["Claude", "Social"],
  },
  {
    id: "cabinetry",
    label: "Cabinetry company",
    parent: "ai",
    cluster: "ai",
    kind: "role",
    when: "2025 to 2026",
    blurb: "Director of Business Development at a cabinetry and interiors company, taking a traditionally run business digital.",
    metaDescription:
      "Director of Business Development at a cabinetry and interiors company (2025–2026), modernising a traditionally run business with cloud tools and AI.",
    tags: ["Business development", "Digital transformation"],
  },
  {
    id: "viewership",
    label: "50× viewership",
    parent: "cabinetry",
    cluster: "ai",
    kind: "project",
    blurb: "Grew average marketing viewership from 200 to 10,000, which brought more people into the showroom.",
    metaDescription:
      "Grew average marketing viewership 50x from 200 to 10,000 at a cabinetry and interiors company, turning digital reach into real showroom visits.",
  },
  {
    id: "digital",
    label: "Going digital",
    parent: "cabinetry",
    cluster: "ai",
    kind: "project",
    blurb: "Moved the company onto cloud tools and introduced transparent tracking for every client.",
    metaDescription:
      "Led digital transformation at a cabinetry and interiors company, moving operations onto cloud tools and introducing transparent client project tracking.",
  },
  {
    id: "chatbot",
    label: "Product chatbot",
    parent: "cabinetry",
    cluster: "ai",
    kind: "project",
    blurb: "A chatbot on Google's Gemma model that answers customer and sales-team questions with product facts.",
    metaDescription:
      "A Python product chatbot built on Google's Gemma LLM to answer customer and sales-team questions accurately with grounded cabinetry product facts.",
    tags: ["Gemma", "Python", "LLM"],
  },

  // ── Techie life ─────────────────────────────────────────────────────────
  {
    id: "passion",
    label: "Techie life",
    cluster: "road",
    kind: "discipline",
    hub: true,
    blurb:
      "Cars, cameras, coffee and code. The hobbies that feed the work, and the things I build for fun. The Photography Simulator and this website both started here.",
    links: ["engineering", "ai", "photography"],
    href: "/tools",
    hrefLabel: "See the tools, apps and games",
  },
  {
    id: "cars",
    label: "Cars",
    parent: "passion",
    cluster: "road",
    kind: "skill",
    blurb: "A blue Subaru WRX, track days and the car scene. The drive up the mountain pass on the home page is the same car.",
    metaDescription:
      "A blue Subaru WRX, Sepang track days and the car scene—the same car featured in the interactive mountain-pass drive on andriantam.com.",
    tags: ["Subaru WRX", "Track days", "Car scene"],
    href: "/tools/photography-simulator",
    hrefLabel: "Drive it in the simulator",
  },
  {
    id: "cameras",
    label: "Cameras",
    parent: "passion",
    cluster: "road",
    kind: "skill",
    blurb: "From a borrowed DSLR to a Canon 500D, and film. Night skies and travel are the photos I take for myself.",
    metaDescription:
      "From a borrowed DSLR to a Canon 500D, 35mm and medium format film: personal night-sky and travel photography by Andrian Tam.",
    tags: ["Canon", "35mm and medium format film", "Night sky"],
    href: "/gallery",
    hrefLabel: "See the gallery",
  },
  {
    id: "coffee",
    label: "Coffee",
    parent: "passion",
    cluster: "road",
    kind: "skill",
    blurb: "The fuel behind the late-night builds, and an easy reason to talk. Coffee's on me.",
    metaDescription:
      "Coffee is the fuel behind late-night software builds and an easy reason to talk shop about engineering, AI, cars, or cameras. Coffee's on me.",
  },
  {
    id: "coding",
    label: "Side projects",
    parent: "passion",
    cluster: "road",
    kind: "project",
    blurb: "Things I build for fun: Through the Wall, a webcam pose game, and this website, built with Astro and three.js.",
    metaDescription:
      "Side projects Andrian Tam builds for fun, including Through the Wall (a webcam pose game) and andriantam.com, built with Astro, TypeScript and three.js.",
    tags: ["Astro", "three.js", "TypeScript"],
    href: "/tools/through-the-wall",
    hrefLabel: "Play Through the Wall",
  },

  // ── Previous work ───────────────────────────────────────────────────────
  {
    id: "photography",
    label: "Previous work",
    cluster: "lens",
    kind: "discipline",
    hub: true,
    when: "Since 2010",
    blurb:
      "Photography and video from before the software focus: motorsport, events, weddings and products, with film and drone along the way. This is the record of that work.",
    metaDescription:
      "Previous photography and video work by Andrian Tam since 2010: motorsport, corporate events, weddings, products, 35mm film and drone coverage.",
    tags: ["Canon", "35mm and medium format film", "Drone"],
    href: "/portfolio",
    hrefLabel: "See the previous work",
  },
  {
    id: "automotive",
    label: "Automotive and motorsport",
    parent: "photography",
    cluster: "lens",
    kind: "skill",
    blurb: "Rolling shots, track days, launches and race weekends: Super GT, GT World Challenge and the Sepang 1000km, mostly on long lenses.",
    href: "/portfolio",
    hrefLabel: "See the albums",
  },
  {
    id: "events",
    label: "Events and corporate",
    parent: "photography",
    cluster: "lens",
    kind: "skill",
    blurb: "Gala dinners, conferences, launches and owners' gatherings for clients such as Solarvest, Scientex and MG.",
    metaDescription:
      "Event and corporate photography by Andrian Tam: gala dinners, conferences, launches and owners' gatherings for Solarvest, Scientex, MG and more.",
    href: "/portfolio",
    hrefLabel: "See the albums",
  },
  {
    id: "weddings",
    label: "Weddings and couples",
    parent: "photography",
    cluster: "lens",
    kind: "skill",
    blurb: "Weddings, registrations and proposals, some shot entirely on film. One chance at every moment, so preparation is most of the work.",
    href: "/portfolio",
    hrefLabel: "See the albums",
  },
  {
    id: "products",
    label: "Products and food",
    parent: "photography",
    cluster: "lens",
    kind: "skill",
    blurb: "Product shoots for brands and jewellers, and food for restaurants.",
    metaDescription:
      "Commercial product photography for brands and jewellers alongside food and beverage shoots for restaurants, part of Andrian Tam's previous work.",
    href: "/portfolio",
    hrefLabel: "See the albums",
  },
  {
    id: "videography",
    label: "Video and drone",
    parent: "photography",
    cluster: "lens",
    kind: "skill",
    blurb: "Event recaps, brand films and vertical reels, with gimbal, drone and helmet-camera footage.",
    metaDescription:
      "Event recaps, brand films and vertical reels by Andrian Tam, combining gimbal, drone and helmet-camera footage for automotive and corporate clients.",
    href: "/portfolio/videography",
    hrefLabel: "Watch the videos",
  },
  {
    id: "toge",
    label: "Toge-Lifestyle",
    parent: "photography",
    cluster: "lens",
    kind: "role",
    when: "2024 to now",
    blurb:
      "My media-driven marketing consultancy, named after tōge (峠), the mountain pass. Official media for major automotive events, and content for large brands.",
    tags: ["Founder", "Media", "Brand partnerships"],
    href: SITE.social.instagramToge,
    hrefLabel: "Toge-Lifestyle on Instagram",
  },
  {
    id: "official-media",
    label: "Official event media",
    parent: "toge",
    cluster: "lens",
    kind: "project",
    blurb: "Official media for Autoshow Malaysia, Super GT at Sepang and Tokyo Auto Salon Kuala Lumpur: full coverage, delivered while the event still mattered.",
    href: "/portfolio",
    hrefLabel: "See the event albums",
  },
  {
    id: "brand-content",
    label: "Brand content",
    parent: "toge",
    cluster: "lens",
    kind: "project",
    blurb: "Photo and video content for large brands, including Solarvest Group.",
    metaDescription:
      "Photo and video brand content produced through Toge-Lifestyle for large commercial clients, including vertical reels and event coverage for Solarvest.",
  },

  // ── Beginnings ──────────────────────────────────────────────────────────
  {
    id: "unimas",
    label: "UNIMAS",
    cluster: "start",
    kind: "study",
    when: "2012 to 2015",
    blurb:
      "Universiti Malaysia Sarawak, B.Sc. Cognitive Science: AI, knowledge-base design and neural networks, with how people perceive and decide at its core. It connects to the AI work I do now. I also photographed many of the faculty's and university's events.",
    metaDescription:
      "B.Sc. Cognitive Science at Universiti Malaysia Sarawak (2012–2015): AI, neural networks, knowledge bases and human decision-making, plus campus photography.",
    tags: ["AI", "Neural networks", "Usability"],
  },
  {
    id: "samsung",
    label: "Samsung Electronics",
    cluster: "start",
    kind: "role",
    when: "2015",
    blurb:
      "An internship. I tested Samsung's business intelligence system against usability principles, gathered feedback from the people using it and recommended changes, and proposed sensory branding to lift sales in Samsung's retail stores.",
    metaDescription:
      "Usability internship at Samsung Electronics (2015): evaluated Samsung's BI system with real users and proposed sensory branding for Samsung retail stores.",
    tags: ["Usability testing", "Retail branding"],
  },
];

const byId = new Map(NODES.map((n) => [n.id, n]));
export const node = (id: string) => byId.get(id)!;

/** How deep a node sits: 1 for the top level, 2 for a place, 3 for what was done there. */
export const depth = (n: GraphNode): number => (n.parent ? depth(node(n.parent)) + 1 : 1);
export const childrenOf = (id: string) => NODES.filter((n) => n.parent === id);

// Edges: "tree" from each node to its parent, "link" for the lines that cross the tree.
export const EDGES: [string, string, "tree" | "link"][] = (() => {
  const seen = new Set<string>();
  const out: [string, string, "tree" | "link"][] = [];
  const add = (a: string, b: string, kind: "tree" | "link") => {
    if (!byId.has(b)) throw new Error(`graph.ts: "${a}" points to unknown node "${b}"`);
    const key = [a, b].sort().join("|");
    if (seen.has(key) || a === b) return;
    seen.add(key);
    out.push([a, b, kind]);
  };
  for (const n of NODES) if (n.parent) add(n.parent, n.id, "tree");
  for (const n of NODES) for (const t of n.links ?? []) add(n.id, t, "link");
  return out;
})();

/** Parent first, then children, then anything linked. */
export function related(id: string): GraphNode[] {
  const n = node(id);
  const ids: string[] = [];
  if (n.parent) ids.push(n.parent);
  for (const c of childrenOf(id)) ids.push(c.id);
  for (const [a, b, kind] of EDGES) if (kind === "link") ids.push(...(a === id ? [b] : b === id ? [a] : []));
  return [...new Set(ids)].map(node);
}
