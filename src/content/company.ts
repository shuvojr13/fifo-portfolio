/** DESH BANGLA SOLUTIONS — company facts for a software + design services studio */

export const company = {
  name: "DESH BANGLA SOLUTIONS",
  tagline: "Software products & brand systems that earn trust",
  description:
    "We design and build digital products, brand identities, and visual systems for founders, product teams, and institutions who care about clarity, accessibility, and longevity.",
  email: "hello@deshbanglasolutions.com",
  phone: "+41 44 000 00 00",
  locations: ["Zurich", "Kyoto"],
  responseTime: "Within 48 hours",
  founded: 2018,
  availability: "Select openings for Q1 2026",
} as const;

export const trustStats = [
  {
    value: "7+",
    unit: "",
    label: "Years shipping",
    title: "Years\nshipping",
    note: "Calm delivery since the studio opened",
  },
  {
    value: "60+",
    unit: "",
    label: "Products & brands",
    title: "Products &\nbrands",
    note: "Software, identity, and illustration shipped",
  },
  {
    value: "3",
    unit: "",
    label: "Disciplines under one roof",
    title: "Disciplines\none roof",
    note: "Engineering, UX/UI, and brand systems",
  },
  {
    value: "48",
    unit: "h",
    label: "First reply window",
    title: "First reply\nwindow",
    note: "A human answer, not an auto-reply",
  },
] as const;

export const serviceOfferings = [
  {
    id: "product-engineering",
    title: "Product Engineering",
    summary:
      "Web apps, mobile companions, dashboards, and APIs—built for performance, accessibility, and maintainable growth.",
    outcomes: [
      "MVP to production platforms",
      "Design systems + component libraries",
      "Performance & WCAG audits",
      "CI/CD and reliable handoff",
    ],
    href: "/service",
  },
  {
    id: "ux-ui",
    title: "UX / UI Product Design",
    summary:
      "Research-led interfaces that reduce friction—flows, prototypes, and polished UI ready for engineering.",
    outcomes: [
      "User flows & wireframes",
      "High-fidelity UI kits",
      "Interactive prototypes",
      "Usability & accessibility reviews",
    ],
    href: "/service",
  },
  {
    id: "brand-identity",
    title: "Brand Identity & Systems",
    summary:
      "Marks, type, color, and guidelines that stay coherent from pitch deck to packaging to product UI.",
    outcomes: [
      "Logo & wordmark systems",
      "Brand guidelines",
      "Packaging & print",
      "Digital brand kits",
    ],
    href: "/service",
  },
  {
    id: "illustration",
    title: "Illustration & Visual Narrative",
    summary:
      "Custom illustration, iconography, and editorial art that give products and publications a human voice.",
    outcomes: [
      "Icon & empty-state suites",
      "Editorial & cover art",
      "Marketing visuals",
      "SVG / animation-ready assets",
    ],
    href: "/service",
  },
] as const;

export const engagementModels = [
  {
    title: "Discovery Sprint",
    duration: "1–2 weeks",
    body: "Clarify goals, users, scope, and technical approach. You leave with a roadmap, risks, and investment range.",
  },
  {
    title: "Build Engagement",
    duration: "6–16 weeks",
    body: "Design and engineer a defined product or brand system with weekly demos and a clean handoff.",
  },
  {
    title: "Retainer Partnership",
    duration: "Monthly",
    body: "Ongoing product iteration, design support, and technical stewardship after launch.",
  },
] as const;

export const processSteps = [
  {
    step: "01",
    title: "Discover",
    body: "Goals, users, constraints, and success metrics. We align on what matters before pixels or code.",
  },
  {
    step: "02",
    title: "Define",
    body: "Information architecture, UX flows, technical plan, and a phased scope you can approve with confidence.",
  },
  {
    step: "03",
    title: "Design & Build",
    body: "Iterative UI, engineering, and brand craft with weekly checkpoints—no black-box delivery.",
  },
  {
    step: "04",
    title: "Launch & Support",
    body: "QA, accessibility, deployment, documentation, and optional retainer for continuous improvement.",
  },
] as const;

export const techStack = [
  { group: "Frontend", items: ["Next.js", "React", "TypeScript", "Tailwind CSS"] },
  { group: "Mobile", items: ["React Native", "SwiftUI", "Flutter"] },
  { group: "Backend", items: ["Node.js", "PostgreSQL", "REST / GraphQL", "Auth & roles"] },
  { group: "Design", items: ["Figma", "Design tokens", "Prototyping", "Design systems"] },
  { group: "Quality", items: ["WCAG AA+", "Performance budgets", "Automated tests", "CI/CD"] },
  { group: "Cloud", items: ["Vercel", "AWS", "Docker", "Observability"] },
] as const;

export const industries = [
  "SaaS & B2B platforms",
  "Fintech & operations tools",
  "E-commerce & DTC brands",
  "Healthcare & wellness apps",
  "Cultural institutions",
  "Startups & scale-ups",
] as const;

export const whyUs = [
  {
    title: "Strategy to ship",
    body: "One team covers discovery, design, and engineering—so decisions stay coherent from brief to production.",
  },
  {
    title: "Senior attention",
    body: "Principals do the work. You get clear communication, honest timelines, and fewer handoffs.",
  },
  {
    title: "Built to maintain",
    body: "Clean architecture, documented systems, and accessible UI so your team can own what we leave behind.",
  },
  {
    title: "Brand + product together",
    body: "Identity, illustration, and software share one visual language—no fragmented vendor stack.",
  },
] as const;

export const faqs = [
  {
    question: "What kinds of software projects do you take on?",
    answer:
      "Customer-facing web apps, internal tools and dashboards, mobile companions, headless commerce, marketing sites with CMS, and design-system-driven product UI. We prefer scoped engagements with clear outcomes over open-ended staffing.",
  },
  {
    question: "Do you only design, or also develop?",
    answer:
      "Both. DESH BANGLA SOLUTIONS is a dual practice: UX/UI and brand design paired with fullstack product engineering. You can engage us for design-only, build-only, or end-to-end delivery.",
  },
  {
    question: "How do pricing and timelines usually work?",
    answer:
      "Most brand systems land in 4–6 weeks. Product MVPs and substantial web applications typically run 8–16 weeks. We quote fixed phases after discovery so scope and investment stay transparent.",
  },
  {
    question: "What do we receive at handoff?",
    answer:
      "Source of truth in Figma, production-ready code in Git, environment docs, component usage notes, and asset packages (SVG, print-ready files when relevant). Full ownership transfers to you.",
  },
  {
    question: "Can you work with our in-house team?",
    answer:
      "Yes. We regularly partner with product managers, engineers, and marketers—augmenting capacity without replacing your process.",
  },
  {
    question: "Where are you based, and how do you collaborate?",
    answer:
      "Studios in Zurich and Kyoto, remote-first worldwide. Async weekly briefings plus focused milestone calls keep projects calm and accountable.",
  },
] as const;

export const clientLogos = [
  "Harbor Wealth",
  "Kinfolk Roast",
  "Solace Labs",
  "Botanica Civic",
  "Archipelago Press",
  "Aura Living",
] as const;
