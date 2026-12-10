import type { Messages } from "./types";
import { craftImages, projectImages } from "./shared-media";

export const en: Messages = {
  meta: {
    siteTitle: "DESH BANGLA SOLUTIONS — Software & Design Studio",
    siteDescription:
      "Product engineering, UX/UI, brand systems, and illustration. DESH BANGLA SOLUTIONS builds software and design that earns trust.",
  },
  nav: {
    home: "Home",
    services: "Services",
    work: "Work",
    about: "About",
    contact: "Contact",
    cta: "Book a call",
    menu: "Open menu",
    close: "Close menu",
    backToTop: "Back to top",
    skipToContent: "Skip to content",
  },
  theme: {
    toLight: "Switch to light mode",
    toDark: "Switch to dark mode",
  },
  language: {
    bn: "বাং",
    en: "EN",
    label: "Language",
  },
  company: {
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
  },
  trustStats: [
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
  ],
  serviceOfferings: [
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
  ],
  engagementModels: [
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
  ],
  processSteps: [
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
  ],
  techStack: [
    { group: "Frontend", items: ["Next.js", "React", "TypeScript", "Tailwind CSS"] },
    { group: "Mobile", items: ["React Native", "SwiftUI", "Flutter"] },
    { group: "Backend", items: ["Node.js", "PostgreSQL", "REST / GraphQL", "Auth & roles"] },
    { group: "Design", items: ["Figma", "Design tokens", "Prototyping", "Design systems"] },
    { group: "Quality", items: ["WCAG AA+", "Performance budgets", "Automated tests", "CI/CD"] },
    { group: "Cloud", items: ["Vercel", "AWS", "Docker", "Observability"] },
  ],
  industries: [
    "SaaS & B2B platforms",
    "Fintech & operations tools",
    "E-commerce & DTC brands",
    "Healthcare & wellness apps",
    "Cultural institutions",
    "Startups & scale-ups",
  ],
  whyUs: [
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
  ],
  faqs: [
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
  ],
  clientLogos: [
    "Harbor Wealth",
    "Kinfolk Roast",
    "Solace Labs",
    "Botanica Civic",
    "Archipelago Press",
    "Aura Living",
  ],
  home: {
    heroEyebrow: "Software · Design · Brand · Est. 2018",
    heroTitleLine1: "Software & design",
    heroTitleLine2: "that earns trust",
    heroCtaPrimary: "Book a discovery call",
    heroCtaSecondary: "View case studies",
    trustStatsEyebrow: "DESH BANGLA SOLUTIONS, in figures",
    trustStatsTitle: "Four numbers we build around.",
    trustStatsBody:
      "Each one is a promise we keep with clients—time in market, breadth of craft, and how quickly we show up.",
    trustClientsEyebrow: "Trusted by thoughtful teams",
    trustClientsTitle: "From SaaS founders to cultural institutions",
    servicesEyebrow: "What we deliver",
    servicesTitle: "Software and design services under one roof",
    servicesBody:
      "End-to-end product engineering, UX/UI, brand systems, and illustration—so your product and brand speak the same language.",
    exploreService: "Explore service",
    craftsEyebrow: "Studio practice",
    craftsTitle: "Three crafts. One coherent outcome.",
    craftsBody:
      "Hover a discipline to see how digital product, brand, and illustration stay aligned across every engagement.",
    processEyebrow: "How we work",
    processTitle: "A clear path from brief to launch",
    stackEyebrow: "Capabilities",
    stackTitle: "Modern stack. Proven practices.",
    stackBody:
      "We ship with tools your team can maintain—TypeScript-first frontends, solid backends, and design systems that scale.",
    whyEyebrow: "Why DESH BANGLA SOLUTIONS",
    whyTitle: "Built for teams who want clarity, not chaos",
    workEyebrow: "Selected work",
    workTitle: "Products and brands we've shaped",
    workArchive: "View full archive",
    faqEyebrow: "FAQ",
    faqTitle: "Answers before you write",
    ctaEyebrow: "Availability",
    ctaTitle: "Ready to plan your next product or brand?",
    ctaBody:
      "Tell us your goals, timeline, and constraints. We reply with fit, next steps, and a clear discovery path—no hard sell.",
    ctaPrimary: "Start a conversation",
    ctaSecondary: "Browse services",
    remoteFirst: "Remote-first",
  },
  servicePage: {
    eyebrow: "Services & capabilities",
    title: "Software and design under one roof",
    body: "Engage us for design-only, build-only, or end-to-end delivery—with clear phases, senior attention, and full ownership at handoff.",
    engagementEyebrow: "Engagement models",
    engagementTitle: "Flexible ways to start—and stay",
    engagementBody:
      "Pick the model that matches your stage. We quote fixed phases after discovery so investment and timelines stay transparent.",
    disciplinesEyebrow: "Studio disciplines",
    disciplinesTitle: "How each craft shows up in delivery",
    stackEyebrow: "Technology & craft tools",
    stackTitle: "What we build with",
    stackBody:
      "A modern, maintainable stack your team can own after handoff—plus design tooling that keeps brand and product aligned.",
    processEyebrow: "How we work",
    processTitle: "A clear four-step journey",
    processBody:
      "Direct collaboration without bureaucracy—weekly checkpoints and transparent scope from brief to launch.",
    faqEyebrow: "Inquiries & answers",
    faqTitle: "Frequently asked questions",
    ctaTitle: "Ready to scope a project?",
    ctaBody:
      "Share goals, timeline, and constraints. We reply with fit, next steps, and a clear discovery path.",
    ctaPrimary: "Start a conversation",
    ctaSecondary: "View selected work",
    cadenceLabel: "Typical build phase",
    cadenceValue: "6 to 16 weeks",
    formatsTitle: "Deliverable formats",
    formatsBody: "Figma libraries, vector archives, print-ready CMYK PDFs",
    formatsBadge: "Lossless",
    mediumTitle: "Artistic medium",
    mediumBody: "Original art transposed to scalable SVG",
    mediumBadge: "100% Original",
    journeyNotes: [
      "No assumptions",
      "Low-fidelity clarity",
      "Iterative polish",
      "Full ownership",
    ],
  },
  aboutPage: {
    eyebrow: "About the studio",
    storyEyebrow: "Our story",
    storyTitle: "Built for depth, not volume.",
    storyP1:
      "We founded DESH BANGLA SOLUTIONS because too much digital work optimizes for speed and spectacle, then becomes hard to maintain, hard to use, and hard to trust. We wanted the opposite: calm process, durable craft, and outcomes people can live with for years.",
    storyP2:
      "Today we work across product engineering, UX/UI, brand identity, and custom illustration—keeping a small roster so every project gets senior attention from brief to handoff.",
    storyP3:
      "If you want a partner who asks sharp questions, protects clarity, and ships with care, you are in the right place.",
    whyEyebrow: "Why teams choose us",
    whyTitle: "Principles you will feel in the work.",
    whyBody:
      "These shape how we scope, design, build, and communicate—every week of an engagement.",
    industriesEyebrow: "Industries we serve",
    industriesTitle: "Domain-aware delivery",
    timelineEyebrow: "Studio timeline",
    timelineTitle: "How we got here.",
    timeline: [
      {
        year: "2018",
        title: "Studio founded",
        body: "Started as a small practice focused on thoughtful product interfaces and identity systems.",
      },
      {
        year: "2020",
        title: "Cross-disciplinary growth",
        body: "Expanded into illustration and print craft so brands stay coherent from screen to packaging.",
      },
      {
        year: "2023",
        title: "Remote-first, global clients",
        body: "Built a calm operating rhythm across Zurich & Kyoto timezones for founders and institutions.",
      },
      {
        year: "2026",
        title: "DESH BANGLA SOLUTIONS today",
        body: "Still selective. Still hands-on. Shipping software products, identities, and visual systems that endure.",
      },
    ],
    fitEyebrow: "Partnership fit",
    fitTitle: "Are we the right studio for you?",
    fitBody:
      "A good fit saves everyone time. We are happy to recommend another partner when we are not the best match.",
    fitYesTitle: "Great fit when…",
    fitNoTitle: "Less ideal when…",
    fitYes: [
      "You value clarity, accessibility, and long-term maintainability",
      "You want a small senior team, not a large agency machine",
      "Your project needs both strategy and careful execution",
      "You can share context early and collaborate in focused reviews",
    ],
    fitNo: [
      "You need same-week delivery with undefined scope",
      "You want trend-chasing visuals over lasting systems",
      "You prefer many middlemen between decision-makers and makers",
      "You need ongoing high-volume production with little direction",
    ],
    ctaTitle: "Ready to talk through a project?",
    ctaBody:
      "Tell us what you are building, your timeline, and what success looks like.",
    ctaPrimary: "Contact us",
    ctaSecondary: "View services",
    seeWork: "See our work",
    startConversation: "Start a conversation",
  },
  contactPage: {
    eyebrow: "Contact",
    title: "Let's plan your next product or brand.",
    body: "Whether you need product engineering, UX/UI, identity, or illustration—share context and we will reply with a clear, useful next step. No spam, no hard sell.",
    replyNote: "Typical reply within 48 hours",
    privateNote: "Private & confidential by default",
    discoveryNote: "Discovery-first, not pitch-first",
    channelsTitle: "Direct channels",
    channelsBody:
      "Prefer email or a call? Use these—form submissions still help us prepare the best first reply.",
    channelEmailNote: "Best for project briefs and documents",
    channelPhoneNote: "Weekdays, by appointment",
    channelStudiosNote: "Remote-first, global collaboration",
    tipsTitle: "What helps us help you",
    tipsBody: "Strong first replies come from clear context. Consider including:",
    tips: [
      "What problem are you solving, and for whom?",
      "Do you have a hard launch date or budget ceiling?",
      "Is this software, design, brand, or a full engagement?",
      "Who will be the decision-maker on your side?",
    ],
    availabilityLabel: "Availability",
    availabilityBody:
      "We keep only a few active projects at a time. If timing is not a match, we will say so clearly and suggest alternatives.",
    learnHow: "Learn how we work →",
    afterEyebrow: "After you write",
    afterTitle: "A simple, respectful process.",
    process: [
      {
        step: "01",
        title: "You inquire",
        body: "Send goals, context, timeline, and any links. The form takes about 3 minutes.",
      },
      {
        step: "02",
        title: "We reply",
        body: "Within 48 hours we confirm fit, ask clarifying questions, or suggest a short discovery call.",
      },
      {
        step: "03",
        title: "Scoped proposal",
        body: "If aligned, you receive a clear scope, phases, investment range, and start window.",
      },
    ],
    exploreLabel: "Explore",
    exploreTitle: "Services & capabilities",
    exploreBody:
      "Product engineering, UX/UI, brand, and illustration—plus engagement models and stack.",
    portfolioLabel: "Portfolio",
    portfolioTitle: "Selected work archive",
    portfolioBody:
      "Browse recent digital products, brand systems, and illustrations.",
  },
  contactForm: {
    title: "Project inquiry",
    intro:
      "Share a few details so we can prepare a useful first reply. Fields marked with * are required.",
    name: "Full name *",
    namePlaceholder: "Ada Lovelace",
    email: "Work email *",
    emailPlaceholder: "you@company.com",
    company: "Company / organization",
    companyPlaceholder: "Optional",
    role: "Your role",
    rolePlaceholder: "Founder, PM, Creative Director…",
    projectType: "Project type *",
    selectOne: "Select one",
    budget: "Approximate budget",
    selectBudget: "Select a range",
    timeline: "Ideal timeline",
    selectTimeline: "Select a window",
    message: "Project overview *",
    messagePlaceholder:
      "What are you building, who is it for, and what does success look like?",
    tip: "Tip: include links to a site, deck, Figma, or competitor references if you have them.",
    privacy:
      "By submitting, you agree we may store this inquiry to respond. We never share your details with third parties.",
    submit: "Send inquiry",
    sending: "Sending…",
    successTitle: "Message received",
    successBody:
      "Thank you for reaching out. A principal from DESH BANGLA SOLUTIONS will reply within two business days with next steps or clarifying questions.",
    sendAnother: "Send another message",
    projectTypes: [
      "Product engineering (web / app)",
      "UX / UI product design",
      "Brand identity & systems",
      "Illustration & visual narrative",
      "Full engagement (design + build)",
      "Discovery sprint only",
      "Not sure yet",
    ],
    budgets: [
      "Under $5k",
      "$5k – $15k",
      "$15k – $40k",
      "$40k+",
      "Prefer to discuss",
    ],
    timelines: [
      "ASAP / within a month",
      "1 – 3 months",
      "3 – 6 months",
      "Flexible / exploring",
    ],
  },
  workPage: {
    eyebrow: "Selected Works • 2022–2025",
    title: "Quiet form, purposeful craft.",
    body: "A disciplined catalog of digital products, visual systems, and tactile illustrations crafted for contemplative brands and creators.",
    principlesEyebrow: "Working Principles",
    principlesTitle: "Less noise, deeper resonance.",
    principles: [
      {
        id: "01",
        title: "Reductionist Clarity",
        body: "Stripping decorative excess until only the purest message and tactile essence endure.",
      },
      {
        id: "02",
        title: "Enduring Craft",
        body: "Designs engineered to feel as timeless in ten years as they appear upon launch.",
      },
      {
        id: "03",
        title: "Harmonious Rhythm",
        body: "A measured cadence of clear milestones without chaotic agency urgency.",
      },
    ],
    archiveEyebrow: "Archive Vol. 04",
    archiveTitle: "Curated Artifacts",
    testimonialEyebrow: "Client voice",
    ctaTitle: "Have a thoughtful project in mind?",
    ctaBody:
      "We welcome dialogue regarding new identities, publication releases, web environments, and visual essays.",
    ctaPrimary: "Initiate Dialogue",
  },
  footer: {
    blurb:
      "Product engineering, UX/UI, brand systems, and illustration for teams who care about clarity and longevity.",
    cta: "Book a discovery call",
    explore: "Explore",
    services: "Services",
    reach: "Reach us",
    remote: "Remote-first worldwide",
    rights: "All rights reserved.",
    replyLine: "Reply within 48 hours",
  },
  portfolio: {
    projects: [
      {
        id: "harbor-ledger",
        category: "web",
        index: "01 / 06",
        year: "2024",
        tag: "Web & Product",
        title: "Harbor Ledger",
        description:
          "A calm financial operations dashboard for a Zurich wealth studio—fast reporting, accessible charts, and a system that stays clear under dense data.",
        meta: "Next.js • Design System",
        alt: "Clean analytics dashboard on a laptop in a bright studio workspace",
        src: projectImages["harbor-ledger"],
        tags: ["Product UI", "Design Tokens", "Accessibility"],
        offset: false,
      },
      {
        id: "kinfolk-roast",
        category: "graphic",
        index: "02 / 06",
        year: "2024",
        tag: "Identity & Packaging",
        title: "Kinfolk Roast Co.",
        description:
          "Complete visual identity and tactile packaging for a single-origin coffee collective—hand-lettered marks, debossed cotton stock, and quiet indigo accents.",
        meta: "Brand System • Print",
        alt: "Artisan coffee packaging and cups on a linen table with soft morning light",
        src: projectImages["kinfolk-roast"],
        tags: ["Identity", "Packaging", "Typography"],
        offset: true,
      },
      {
        id: "solace-journal",
        category: "web",
        index: "03 / 06",
        year: "2024",
        tag: "iOS & Web App",
        title: "Solace Journal",
        description:
          "A meditative daily writing companion with zero streaks and offline-first sync—built for emotional clarity, not engagement metrics.",
        meta: "Product Design • Full-Stack",
        alt: "Minimal smartphone showing a calm journaling app beside a ceramic cup",
        src: projectImages["solace-journal"],
        tags: ["Mobile", "UX", "SwiftUI / Web"],
        offset: false,
      },
      {
        id: "botanica-guides",
        category: "illustration",
        index: "04 / 06",
        year: "2023",
        tag: "Editorial Illustration",
        title: "Botanica Field Guides",
        description:
          "Fifty-two hand-drawn plant studies and seasonal maps for a civic botanical garden—exhibition catalogs, wayfinding, and archival signage.",
        meta: "Ink • Wayfinding Print",
        alt: "Hand-drawn botanical illustrations of ferns and blossoms on paper",
        src: projectImages["botanica-guides"],
        tags: ["Illustration", "Editorial", "Print"],
        offset: true,
      },
      {
        id: "archipelago-press",
        category: "graphic",
        index: "05 / 06",
        year: "2023",
        tag: "Editorial Design",
        title: "Archipelago Press",
        description:
          "Clothbound monograph and exhibition catalog documenting coastal architecture—Swiss grid discipline, warm cotton rag, charcoal on ivory.",
        meta: "Publication • Lithography",
        alt: "Open hardcover architectural monograph with refined typography",
        src: projectImages["archipelago-press"],
        tags: ["Editorial Grid", "Print", "Type"],
        offset: false,
      },
      {
        id: "aura-living",
        category: "web",
        index: "06 / 06",
        year: "2023",
        tag: "E-Commerce Experience",
        title: "Aura Living",
        description:
          "Headless storefront for an architectural home-objects collective—instant loads, frictionless checkout, and editorial room staging.",
        meta: "Commerce • Art Direction",
        alt: "Serene homeware interior with ceramic vase and oak furniture",
        src: projectImages["aura-living"],
        tags: ["Headless Commerce", "UX", "Art Direction"],
        offset: true,
      },
    ],
    craftDisciplines: [
      {
        num: "01",
        name: "Digital Craft",
        clipId: "clip-original",
        image: craftImages.digital,
        label: "DIGITAL",
        title: "Web & App Development",
        description:
          "Quiet code architecture, lightning-fast rendering, and accessible interfaces. Custom web platforms and mobile apps built to age gracefully.",
        items: [
          "Semantic Web Engineering",
          "Mobile Native Craft (iOS & Android)",
          "Performance & Accessibility (WCAG)",
        ],
      },
      {
        num: "02",
        name: "Graphic Design",
        clipId: "clip-hexagons",
        image: craftImages.identity,
        label: "IDENTITY",
        title: "Graphic Design & Brand",
        description:
          "Timeless identities, editorial publications, and tactile packaging that establish presence in print and pixels.",
        items: [
          "Brand Systems & Guidelines",
          "Editorial & Catalog Design",
          "Packaging & Print Ephemera",
        ],
      },
      {
        num: "03",
        name: "Studio Art",
        clipId: "clip-pixels",
        image: craftImages.illustration,
        label: "NARRATIVE",
        title: "Illustration & Visual Art",
        description:
          "Hand-rendered storytelling, icon systems, and editorial artwork that bring warmth to digital and print.",
        items: [
          "Editorial & Cover Art",
          "Custom Icon Systems",
          "Spot Drawings & Empty States",
        ],
      },
    ],
    testimonial: {
      quote:
        "Collaborating with DESH BANGLA SOLUTIONS felt like stepping into an unhurried sanctuary. They translated our quiet philosophy into a visual language of profound poise and precision.",
      name: "Elena Lindqvist",
      role: "Founder & Creative Director, Kinfolk Roast Co. • Kyoto & Stockholm",
    },
  },
};
