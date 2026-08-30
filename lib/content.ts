/* ============================================================================
   SINGLE SOURCE OF TRUTH FOR ALL SITE CONTENT
   ----------------------------------------------------------------------------
   Both design variants (/bold and /warm) render from this file, so editing
   anything here updates both versions at once.

   METRICS: removed site-wide (figures were confidential). The experience cards
   hide the metric row automatically when `metrics: []`. Public facts (titles,
   companies, dates, schools, honors) are accurate from the CV.
============================================================================ */

export type SectionId =
  | "intro"
  | "experience"
  | "education"
  | "involvement"
  | "hobbies"
  | "contact";

export type Metric = {
  value: string;
  label: string;
};

export type Article = {
  title: string;
  outlet: string;
  href: string;
};

export type Experience = {
  company: string;
  role: string;
  context: string;
  location: string;
  period: string;
  // Path to a logo in /public/logos (e.g. "/logos/apple.svg"). Leave "" to show
  // a styled monogram tile built from the company's first letter.
  logo: string;
  // Optional company website. When set, the logo + company name link out to it.
  website?: string;
  blurb: string;
  // 3–4 top skills from this role, shown as small pills under the blurb.
  skills: string[];
  highlights: string[];
  metrics: Metric[];
  articles: Article[];
};

export type Education = {
  school: string;
  degree: string;
  location: string;
  period: string;
  notes: string[];
};

export type Hobby = {
  emoji: string;
  title: string;
  blurb: string;
  // Path to a photo in /public (e.g. "/hobbies/travel.jpg"). Leave "" to show
  // the styled "add a photo" placeholder slot.
  image: string;
  // Optional little stat pill (e.g. a LEGO tally). Omit to hide it.
  stat?: string;
  // How the photo fills its slot. "cover" (default) crops to fill; "contain"
  // zooms out to show the whole image (letterboxed on the sand background).
  fit?: "cover" | "contain";
};

/* -------------------------------------------------------------------------- */
/*  Profile / intro                                                            */
/* -------------------------------------------------------------------------- */
export const profile = {
  name: "Kashish Solanki",
  firstName: "Kashish",
  // Short positioning line for the hero
  tagline: "Product marketing, strategy & growth operator",
  // Longer hero sentence
  headline:
    "I turn market insight into positioning, go-to-market plans, and the operating rhythm that gets them shipped.",
  location: "New York, NY",
  email: "kashish.solanki06@gmail.com", // editable
  linkedin: "https://linkedin.com/in/kashishsolanki16",
  linkedinHandle: "in/kashishsolanki16",
  headshot: "/headshotoption2.jpeg",
  // Intro copy lives in `aboutParagraphs` below, so it can carry inline
  // emphasis (a pull-quote and a highlighted word).
};

/* -------------------------------------------------------------------------- */
/*  About / intro paragraphs                                                   */
/*  Each entry is one paragraph, built from plain strings plus styled          */
/*  segments: "quote" renders as an emphasized pull-quote, "highlight"         */
/*  puts a tinted badge behind a word to make it land.                         */
/* -------------------------------------------------------------------------- */
// Inline bits within a paragraph.
export type AboutInline = string | { text: string; style: "quote" | "highlight" };

// A paragraph segment is either inline content, or a `line` group that renders
// on its own line (used for the Apple Music quote).
export type AboutSegment = AboutInline | { line: AboutInline[] };

export const aboutParagraphs: AboutSegment[][] = [
  ["I grew up in Mumbai, and now call New York my second home."],
  [
    "My experience spans consumer tech, e-commerce, and B2B. Across all of it, I've been energized by one thing: scaling products I genuinely believe in.",
  ],
  [
    "My most recent stint was at Apple, where I had a front-row seat to positioning a global product for India, a high-growth emerging market. It's also where a colleague I deeply admire taught me what it means to build",
    {
      line: [
        { text: "Apple Music India", style: "highlight" },
        ", not Apple Music ",
        { text: "in", style: "highlight" },
        " India.",
      ],
    },
  ],
  [
    "Now I'm after a team where strategy and execution live close together, where I can continue to help build something people genuinely love.",
  ],
];

/* -------------------------------------------------------------------------- */
/*  Experience (work articles live INSIDE each role)                           */
/* -------------------------------------------------------------------------- */
export const experiences: Experience[] = [
  {
    company: "Apple",
    role: "Associate",
    context: "Apple Media Services India",
    location: "Mumbai, IN",
    period: "Sep 2023 – Apr 2026",
    logo: "/logos/apple.svg",
    blurb:
      "Owned how Apple Music showed up in India: the positioning, the label partnerships behind the catalog, and the localization work that made a global service feel local.",
    skills: [
      "Product Marketing",
      "Product Strategy",
      "Go-to-Market",
      "Localization",
      "Partner Management",
    ],
    highlights: [
      "Set the India positioning for Apple Music and carried it through business, product, and marketing decisions.",
      "Owned end-to-end strategic partnerships with 10+ music labels, reaching full catalog coverage with zero holdouts.",
      "Built artist-first launch moments with Shazam and Beats, tying local culture to awareness and acquisition.",
      "Turned market insight and dogfooding into a prioritized case for search and lyrics improvements, and drove it through engineering.",
      "Wrote and delivered the executive narrative for cross-functional leaders; mentored graduate interns.",
    ],
    metrics: [],
    articles: [
      {
        title: "Apple Music is becoming integral to release strategies in India",
        outlet: "Musically",
        href: "https://musically.com/2024/06/03/apple-music-becoming-integral-to-release-strategies-in-india/",
      },
      {
        title: "Apple Music, 10 years on: the ultimate audio streamer",
        outlet: "BusinessWorld",
        href: "https://www.businessworld.in/article/apple-music-review-10-years-later-it-s-the-ultimate-audio-streamer-576043",
      },
    ],
  },
  {
    company: "Open Secret",
    role: "Business Development, CEO's Office",
    context: "Series B omnichannel healthy food & beverage platform",
    location: "Mumbai, IN",
    period: "Jul 2022 – Apr 2023",
    logo: "/logos/opensecret.png",
    website: "https://opensecret.in",
    blurb:
      "Ran partner development out of the CEO's office: sourcing and onboarding brand partners, then building the go-to-market that got their products moving.",
    skills: [
      "Go-to-Market",
      "Category Strategy",
      "Business Development",
      "Cross-Functional Execution",
    ],
    highlights: [
      "Owned the full partner pipeline: sourcing, qualifying, and onboarding brand partners.",
      "Read sales velocity and on-site search demand to close catalog gaps, lifting retention.",
      "Built and ran the multi-channel go-to-market for 200+ SKUs across the partner portfolio.",
      "Directed an SEO agency on keyword strategy and site audits to grow organic acquisition.",
    ],
    metrics: [],
    articles: [
      {
        title: "Open Secret raises Series B funding",
        outlet: "YourStory",
        href: "https://yourstory.com/herstory/2022/06/open-secret-raises-series-b-funding-healthy-food-startup-ananta",
      },
      {
        title: "Ahana Gautam's Open Secret: be unapologetic and fight for your dream",
        outlet: "Forbes India",
        href: "https://www.forbesindia.com/article/startups/ahana-gautams-open-secret-be-unapologetic-and-fight-for-your-dream/83785/1",
      },
    ],
  },
  {
    company: "Sicon Packs",
    role: "Business Analyst",
    context: "B2B manufacturer of self-adhesive labels (India & Africa)",
    location: "Mumbai, IN",
    period: "May 2020 – Apr 2021",
    logo: "/logos/sicon-mark.png", // cropped from the full sicon.png letterhead to just the wordmark
    blurb:
      "Built the pipeline for pressure-sensitive labels, sized and scoped the mono-carton expansion, and rebuilt the digital front door, selling to partners of every size across industries and geographies.",
    skills: [
      "Market Sizing",
      "Category Expansion",
      "Pipeline & Demand Gen",
      "Web & UX",
    ],
    highlights: [
      "Sized and scoped a new manufacturing line from market analysis, improving capacity utilization and opening cross-sell.",
      "Led the positioning, UX, and full-cycle build of the company website to lift inbound leads.",
    ],
    metrics: [],
    articles: [
      {
        title: "Sicon Packs: a journey of resilience",
        outlet: "Labels & Packaging World",
        href: "https://harveersahni.blogspot.com/2025/12/sicon-packs-journey-of-resilience.html",
      },
      {
        title: "Sicon Packs scales new heights with Orthotec",
        outlet: "Labels & Labeling",
        href: "https://www.labelsandlabeling.com/labels/features/conventional-printing/sicon-packs-scales-new-heights-orthotec",
      },
    ],
  },
];

/* -------------------------------------------------------------------------- */
/*  Education                                                                   */
/* -------------------------------------------------------------------------- */
export const education: Education[] = [
  {
    school: "London Business School",
    degree: "MSc, Analytics & Management",
    location: "London, UK",
    period: "2022",
    notes: ["LBS Merit Scholarship, awarded to <10% of the cohort."],
  },
  {
    school: "St. Xavier's (Autonomous) College",
    degree: "BA, Economics & Statistics",
    location: "Mumbai, IN",
    period: "2020",
    notes: [
      "Distinction, ranked 1st in a class of 450.",
    ],
  },
];

/* -------------------------------------------------------------------------- */
/*  Leadership & community involvement                                         */
/*  Each item: title + optional meta, a vertical list of points, an optional   */
/*  photo (drop in /public), and optional links.                               */
/*                                                                             */
/*  ⚑ Flip to `false` to hide the whole section again — the nav link follows   */
/*    automatically, and nothing below needs to be removed.                    */
/* -------------------------------------------------------------------------- */
export const showLeadership = true;

export type Involvement = {
  title: string;
  meta?: string; // e.g. org · role · year
  points: string[];
  // Photos in /public. [] = empty placeholder slot, one path = a static image,
  // two or more = an auto-rotating slideshow.
  images: string[];
  links: { label: string; href: string }[];
};

export const involvement: Involvement[] = [
  // For each block: add photos to `images` ([] shows a placeholder; two or more
  // auto-rotate as a slideshow), fill in `points`, and add `links` as needed.
  {
    title: "Serving a community of artists",
    meta: "Apple Music India",
    points: [
      "Helped emerging and established artists find and grow their audience on Apple Music.",
      "Organized events that brought artists together to collaborate and create.",
    ],
    images: [
      "/community/Apple/music-wall-team.jpg",
      "/community/Apple/music-wall-artist.jpg",
      "/community/Apple/music-wall-group.jpg",
      "/community/Apple/beats-event.jpg",
      "/community/Apple/artist-evening.jpg",
    ],
    links: [],
  },
  {
    title: "My time at business school",
    meta: "London Business School",
    points: [
      "Admissions interviewer for the Early Careers Master's programs.",
      "Operations & Marketing Lead, Entrepreneurship Club: workshops for 600+ students, +2K followers.",
    ],
    images: [
      "/community/LBS/lbs-campus.jpg",
      "/community/LBS/eclub-team.jpg",
      "/community/LBS/launchpad-team-photo.jpg",
      // Launchpad roster slide, letterboxed to 4:3 so no names get cropped out.
      "/community/LBS/launchpad-slide.jpg",
    ],
    links: [],
  },
  {
    title: "Giving back",
    meta: "Teach For India and more",
    points: [
      "Teach For India: 60+ hours on math content and grading finals for 80 students.",
      "Yashovani Group: audiobooks of study material for visually impaired students.",
    ],
    images: [
      "/community/Volunteer/school-visit.jpg",
      "/community/Volunteer/workshop-session.jpg",
      "/community/Volunteer/mural-painting.jpg",
      "/community/Volunteer/garden-project.jpg",
      "/community/Volunteer/award-ceremony.jpg",
      // Letterboxed against the white room — all five reach the frame edges.
      "/community/Volunteer/soft-toys.jpg",
    ],
    links: [],
  },
];

/* -------------------------------------------------------------------------- */
/*  Skills (also used for the marquee strip in the Bold variant)               */
/* -------------------------------------------------------------------------- */
export const skills: string[] = [
  "Product Marketing",
  "Positioning & Messaging",
  "Go-to-Market Strategy",
  "Market & Competitive Analysis",
  "Business Operations",
  "Partner Management",
  "KPI Forecasting & Reporting",
  "Business Development",
  "SQL",
  "Tableau",
  "Keynote",
  "Airtable",
];

/* -------------------------------------------------------------------------- */
/*  Hobbies — grouped into themed categories.                                  */
/*                                                                             */
/*  ⚑ The whole "Beyond work" section (hobbies + recommendations) is hidden     */
/*    for now. Flip this to `true` to take it live — the nav link comes back    */
/*    automatically. Nothing below has been removed.                           */
/* -------------------------------------------------------------------------- */
export const showBeyondWork = true;

export const hobbies: Hobby[] = [
  {
    emoji: "🎹",
    title: "Music",
    blurb:
      "Piano at home, ukulele on the road. Self-taught, one song at a time.",
    image: "/hobbies/music.jpg",
  },
  {
    emoji: "🧶",
    title: "Building & crafting",
    blurb:
      "LEGO builds and crochet projects. Turns out I just like assembling systems that click together, one piece at a time.",
    image: "/hobbies/making.jpg",
    stat: "16 sets · 8,715 pieces",
  },
  {
    emoji: "💃",
    title: "Movement & play",
    blurb:
      "Dancing, table tennis, and mixing up my workouts. The quickest way I know to clear my head.",
    image: "/hobbies/activity.jpg",
  },
  {
    emoji: "🪔",
    title: "Culture",
    blurb:
      "Staying rooted in Indian culture and exploring the ones beyond it, usually through the food first!",
    image: "/hobbies/culture.jpg",
  },
];

/* -------------------------------------------------------------------------- */
/*  Recommendations — "if you want to try one of these, here's where to start" */
/*  Renders as cards under Beyond work. Replace the "#" hrefs with real         */
/*  product/resource links, and add or remove cards freely.                    */
/* -------------------------------------------------------------------------- */
export type Recommendation = {
  emoji: string;
  title: string;
  blurb: string;
  linkLabel: string;
  href: string;
  // Optional little tag pill above the title (e.g. a timely "NYC Restaurant
  // Week" note). Omit to hide it.
  badge?: string;
};

export const recommendations: Recommendation[] = [
  {
    emoji: "🧶",
    title: "New to crochet?",
    blurb:
      "The beginner kit I'd recommend: hooks, yarn, and a first project in one box.",
    linkLabel: "See the kit",
    href: "https://thewoobles.com/products/penguin-crochet-kit",
  },
  {
    emoji: "🎧",
    title: "What I'm currently listening to",
    blurb:
      "Still on repeat after catching Bruno Mars live on The Romantic Tour — an incredible set.",
    linkLabel: "Press play",
    href: "https://music.apple.com/in/playlist/bruno-mars-the-romantic-tour-set-list/pl.06e90f4d367948eb884a988508038e1e",
  },
  {
    emoji: "🍜",
    badge: "Next on the list",
    title: "Where I'm eating next",
    blurb:
      "Tonkotsu ramen ordered on a paper slip, eaten in a solo booth. Been on my list too long, going soon.",
    linkLabel: "See the menu",
    href: "https://www.ichiranusa.com",
  },
];

/* -------------------------------------------------------------------------- */
/*  Earlier experience — the "& earlier:" one-liner at the end of Experience.   */
/*  Modeled as an array of segments: plain strings render as text, objects      */
/*  with an href render as inline links (used for the company names).           */
/* -------------------------------------------------------------------------- */
export type StorySegment = string | { text: string; href: string };

export const earlierStory: StorySegment[] = [
  "A Citibank internship (and a full-time offer I passed up for startups), fashion supply-chain work at ",
  { text: "Zilingo", href: "https://www.linkedin.com/company/zilingo/about/" },
  ", selling edible straws at ",
  { text: "Nom", href: "https://www.linkedin.com/company/nomcompany/posts/?feedView=all" },
  ", growth at ",
  { text: "Meet", href: "https://www.linkedin.com/company/meetmba/about/" },
  " (a networking SaaS platform for B-schools), and analytics consulting for ",
  { text: "Craft.co", href: "https://www.linkedin.com/company/craft-machine/about/" },
  ".",
];

/* -------------------------------------------------------------------------- */
/*  Social / featured links                                                     */
/* -------------------------------------------------------------------------- */
export type SocialLink = { label: string; href: string };

export const socials: SocialLink[] = [
  { label: "LinkedIn", href: "https://linkedin.com/in/kashishsolanki16" },
  // Email intentionally omitted — the primary CTA button already covers it.
  // Add more here as real links (Instagram, X, a feature, a talk, etc.)
];

export const navItems: { id: SectionId; label: string }[] = [
  { id: "intro", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  // Only shown while the Leadership & community section is live.
  ...(showLeadership
    ? [{ id: "involvement" as SectionId, label: "Leadership" }]
    : []),
  // Only shown while the Beyond work section is live.
  ...(showBeyondWork
    ? [{ id: "hobbies" as SectionId, label: "Off the Clock" }]
    : []),
  // "Contact" isn't listed here — the "Get in touch" CTA button in SiteNav
  // already links to the contact section, so a nav link would be redundant.
];
