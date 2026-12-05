// ============================================================
//  EDIT THIS FILE ONLY — all website content lives here.
//  Content pulled from LinkedIn on 2026-12-05.
// ============================================================
const PROFILE = {
  name: "Aariz Naseer",
  initials: "AN",
  title: "Forward Deployed Engineer",
  tagline:
    "Product and engineering at Zoca. I build features for our internal website tool, design templates for the Zoca app and web dashboard, and built local AI agents that now do our daily website edits, from custom JS to script injection. I started in ops, so I build for the real workflow.",
  location: "Bengaluru, India",
  roles: ["Product + Engineering", "I code.", "I ship.", "I fix.", "I automate."],
  // Lines "typed" in the hero terminal. type: cmd | ok | info | dim
  terminal: [
    { type: "cmd", text: "zoca sites --portfolio" },
    { type: "ok", text: "✓ 1,500+ live websites under management" },
    { type: "cmd", text: "zoca edits --today" },
    { type: "dim", text: "→ 50+ edit requests · 50 different businesses" },
    { type: "dim", text: "→ code... ship... fix..." },
    { type: "ok", text: "✓ all edits live" },
    { type: "cmd", text: "zoca tool --ship-feature" },
    { type: "info", text: "◆ new feature live in the internal website tool" },
  ],
  photo: "assets/me.jpg",
  cartoon: "assets/me-toon-hd.webp",
  cartoonHead: "assets/me-head-hd.webp",
  cartoonBody: "assets/me-body-hd.webp",
  heroVideo: "assets/me-anim.webm", // optional: e.g. "assets/me-anim.mp4" (AI-animated loop) — replaces the live puppet when set
  bubbles: ["Shipping a new feature…", "I code.", "I ship.", "I fix.", "Agents: 50+ edits done ✓", "New template live 🚀"],
  heroImage: "assets/hero.jpg",
  contactImage: "assets/stairs.jpg",
  resume: "", // e.g. "assets/Aariz-Naseer-CV.pdf" — leave empty to hide the button
  available: true,

  about: [
    "I'm a Forward Deployed Engineer at Zoca, the AI growth platform for salons, spas and med spas. My path there ran through every layer: I started in operations, moved into product, and then into engineering — building and shipping the website features our team relies on.",
    "Today I manage a portfolio of 1,500+ live customer websites, with 50+ edits a day for 50 different businesses. I used to do those edits by hand. Then I built local AI agents to automate the ops work, and now the agents do the edits, from content changes to adding custom JavaScript and injecting scripts. That frees me for customer calls, building sites, shipping features and fixing bugs: frontend-first, with Claude as my AI pair-programmer and Git keeping it all in order."
  ],

  stats: [
    { value: "1500+", label: "Websites managed" },
    { value: "50+", label: "Site edits shipped daily" },
    { value: "50", label: "Different businesses a day" },
  ],

  experience: [
    {
      role: "Forward Deployed Engineer · Ops → Product → Engineering",
      company: "Zoca",
      image: "assets/desk.jpg",
      period: "Mar 2025 – Present",
      location: "Bengaluru · On-site",
      points: [
        "Started in operations, moved into product, then into engineering — owning customer websites end to end.",
        "Join customer calls to understand what each business needs, then build their website.",
        "Manage a portfolio of 1,500+ live customer websites for beauty & wellness businesses.",
        "Handled 50+ website edits a day across 50 different businesses, then built local AI agents that now do those edits automatically (content changes, custom JavaScript, script injection).",
        "Built and shipped many features for Zoca's internal website tool used by the team.",
        "Created reusable templates for the Zoca app and web dashboard.",
        "Frontend-first; backend work done with Claude as my AI pair-programmer, versioned with Git.",
        "Run SEO experiments and turn Clarity, Mixpanel and SQL data into website decisions.",
      ],
    },
    {
      role: "Graduate Engineering Trainee",
      company: "UnifyCX",
      image: "assets/meeting.jpg",
      period: "Oct 2024 – Mar 2025",
      location: "Mangaluru · On-site",
      points: [],
    },
    {
      role: "Web Developer (Intern)",
      company: "Varcons Technologies",
      image: "assets/keyboard.jpg",
      period: "Aug 2023 – Sep 2023",
      location: "MG Road, Bengaluru",
      points: [
        "Built a responsive travel blog with HTML5, CSS and JavaScript, designed in Figma.",
      ],
    },
  ],

  skills: [
    { group: "Forward Deployed", items: ["Customer calls & discovery", "Requirement scoping", "Client website builds", "Feature shipping", "Bug fixing & QA", "50+ site edits / day"] },
    { group: "Frontend & Templates", items: ["HTML5", "CSS", "JavaScript", "Responsive design", "Website templates", "App & web dashboard templates", "Figma"] },
    { group: "AI agents & automation", items: ["Local AI agents", "Ops automation", "Custom JavaScript", "Script injection", "AI-assisted development (Claude)", "Claude for backend work", "Git", "Internal website tooling"] },
    { group: "SEO & Analytics", items: ["SEO", "AI search visibility", "Microsoft Clarity", "Mixpanel", "SQL", "Google Sheets", "Excel"] },
    { group: "Foundations", items: ["Python", "Java", "C++", "Android Studio", "OpenGL"] },
  ],

  certifications: [
    { name: "Ethics in the Age of Generative AI", issuer: "LinkedIn Learning", year: "2024" },
    { name: "Learning Microsoft 365 Copilot", issuer: "LinkedIn Learning", year: "2024" },
    { name: "Streamlining Your Work with Microsoft Copilot", issuer: "LinkedIn Learning", year: "2024" },
    { name: "Generative AI: The Evolution of Thoughtful Online Search", issuer: "LinkedIn Learning", year: "2024" },
    { name: "What Is Generative AI?", issuer: "LinkedIn Learning", year: "2024" },
  ],

  projects: [
    {
      name: "Travel Blog",
      description: "A travel blog with immersive imagery, a destinations section, an about page and an easy-to-find contact form. Built at Varcons Technologies.",
      tags: ["Figma", "HTML", "CSS", "JavaScript"],
      image: "assets/p-travel.jpg",
      link: "",
    },
    {
      name: "News App",
      description: "An Android app that delivers timely, relevant news articles to users via a news API.",
      tags: ["Android Studio", "Java", "News API"],
      image: "assets/news.jpg",
      link: "",
    },
    {
      name: "Traffic Signals",
      description: "A 2D traffic-light simulation with cars and roads, built from scratch.",
      tags: ["OpenGL", "C++"],
      image: "assets/p-traffic.jpg",
      link: "",
    },
    {
      name: "Construction Database System",
      description: "Lets users create, manage and delete records of equipment in stock and on loan, with support for multiple user accounts.",
      tags: ["HTML5", "SQL", "Databases"],
      image: "assets/p-construction.jpg",
      link: "",
    },
  ],

  // "Inside my work at Zoca" — bento section
  zocaWork: {
    intro: "Zoca builds AI growth for salons, spas and med spas. My lane is the website side of the platform, and I've worked it from every angle: operations, product and engineering. That's what makes me forward deployed: I hear the problem on the customer call, and I'm the one who ships the fix.",
    tracks: [
      { tag: "Product", title: "From customer problems to product decisions", points: [
        "Get on calls with business owners to understand what their website has to do for them.",
        "Spot patterns across 1,500+ sites and turn repeated requests into templates and features.",
        "Prioritise what ships next with the team, backed by Microsoft Clarity and Mixpanel data.",
      ] },
      { tag: "Engineering", title: "Building what the team ships with", points: [
        "Built and shipped many features for Zoca's internal website tool.",
        "Designed reusable templates for the Zoca app and the web dashboard.",
        "Fix bugs end to end: reproduce, patch, verify, ship.",
        "Frontend-first (HTML, CSS, JavaScript); backend built with Claude as my AI pair-programmer; everything versioned in Git.",
      ] },
      { tag: "Operations at scale", title: "50 businesses a day, now run by my agents", points: [
        "Own a portfolio of 1,500+ live customer websites.",
        "50+ website edits a day, each for a different business.",
        "Built local AI agents that now do those edits: content changes, custom JavaScript, script injection.",
        "I review, handle the edge cases and keep quality consistent.",
      ] },
    ],
    // illustrative examples of the kind of edits that come through
    queue: ["Update opening hours", "Add new service menu", "Swap hero image", "Fix mobile navigation", "Add booking button", "New team member", "Update pricing", "SEO title & meta", "Holiday banner", "Fix broken link", "Add reviews block", "New location page"],
    commits: ["feat: new feature in website tool", "feat: agent injects custom JS", "fix: customer site bug", "feat: app template", "feat: agent handles menu edits", "chore: agents shipped 50+ edits ✓"],
  },

  // Case studies (drafts: correct anything that's off, and add real numbers where you have them)
  cases: [
    {
      tag: "Engineering · Internal tool",
      title: "Features for Zoca's internal website tool",
      summary: "The tool the whole team uses to build and edit customer websites. I build features for it, so every edit gets faster for everyone.",
      context: "Every change to a customer website at Zoca goes through our internal website tool. When something in it is slow or missing, the whole team feels it, on every site, every day.",
      did: [
        "Collected the friction points I hit myself while shipping 50+ edits a day, and the ones teammates raised.",
        "Scoped each one into a small feature that could ship on its own.",
        "Built the frontend myself (HTML, CSS, JavaScript), with Claude as my pair-programmer for the backend, and shipped through Git.",
        "Tested on real customer sites before rolling out to the team.",
      ],
      decidingMove: "I build features from my own daily use of the tool. I'm its heaviest user, so I know exactly which click is wasted.",
      result: "Shipped many features to the tool the team uses every day, so common website edits take fewer steps.",
      evidence: "Based on my own work at Zoca. Add a measured number (e.g. time per edit before vs after) when you have one.",
      image: "assets/keyboard.jpg",
    },
    {
      tag: "Product · Templates",
      title: "Templates for the Zoca app and web dashboard",
      summary: "Reusable templates so new screens and pages start from a tested base instead of from scratch.",
      context: "The Zoca app and web dashboard kept needing similar screens. Building each one from scratch was slow and made the product look inconsistent.",
      did: [
        "Looked for the layouts that kept repeating across the app and dashboard.",
        "Designed reusable templates for them, responsive from the start.",
        "Built them so others can reuse them without rework.",
      ],
      decidingMove: "Template the patterns that repeat, not every screen. A small set of solid templates beats a big library nobody uses.",
      result: "New app and dashboard screens start from a consistent, tested base.",
      evidence: "Based on my own work at Zoca. Add how many templates and where they're used when you have the numbers.",
      image: "assets/desk2.jpg",
    },
    {
      tag: "AI agents · Automation",
      title: "Local AI agents that do the website edits",
      summary: "I automated my own ops job. Agents I built now handle the daily website edits, including custom JavaScript and script injection.",
      context: "Every day brings 50+ edit requests across 50 different businesses. I used to do each one by hand: update content, add custom JavaScript, inject scripts for tracking and widgets. The work was repetitive, but every site was a little different.",
      did: [
        "Broke the edit work into repeatable steps: read the request, find the site, make the change, check it.",
        "Built local AI agents to run those steps on their own.",
        "Taught them the harder edits too: adding custom JavaScript and injecting scripts into customer sites.",
        "Kept myself in the loop for review and the edge cases the agents shouldn't guess at.",
      ],
      decidingMove: "Instead of getting faster at the edits, I automated them. Now my time goes to customer calls, features and fixes.",
      result: "The agents now do the edit work that used to fill my day, across a portfolio of 1,500+ websites.",
      evidence: "Based on my own work at Zoca. Add numbers when you have them, e.g. share of edits done by agents, or hours saved per week.",
      image: "assets/servers.jpg",
    },
    {
      tag: "Forward deployed",
      title: "From a customer call to a live website",
      summary: "I get on the call, understand the business, then build and ship their site myself.",
      context: "A business owner knows what they want customers to see, but not how a website should do it. Things get lost when the person on the call isn't the person who builds.",
      did: [
        "Join the call to learn how the business works and who its customers are.",
        "Turn that into a clear scope: pages, services, booking flow, brand.",
        "Build the website and ship it.",
        "Come back after launch to fix anything that isn't right.",
      ],
      decidingMove: "The person on the call is the person who builds. Nothing gets lost in a handoff.",
      result: "Customers get a site that matches what they described, shipped by someone who heard it first-hand.",
      evidence: "Based on my own work at Zoca. Add a specific customer story (with their permission) to make this stronger.",
      image: "assets/meeting.jpg",
    },
    {
      tag: "Operations at scale",
      title: "50+ website edits a day, for 50 different businesses",
      summary: "Running the edit queue for a portfolio of 1,500+ live customer websites, without letting quality slip.",
      context: "Zoca's customers are salons, spas and med spas. They need hours, menus, prices, photos and pages updated, and every request is for a different business with its own brand.",
      did: [
        "Own a portfolio of 1,500+ live customer websites.",
        "Work through 50+ edit requests a day, each for a different business.",
        "Check every change on desktop and mobile before it goes live.",
        "Turn requests that keep coming back into fixes in the tool or new templates.",
      ],
      decidingMove: "When the same request shows up again and again, I stop fixing it by hand and fix the tool instead. That instinct is what led to the agents.",
      result: "50+ edits shipped every day across 50 different businesses, on a portfolio of 1,500+ sites.",
      evidence: "1,500+ sites and 50+ edits a day are my own working numbers at Zoca.",
      image: "assets/lighttrail.jpg",
    },
  ],

  // Scroll-drawn Zoca roadmap
  roadmap: [
    { phase: "Ops", title: "Started in operations", text: "Learned how salons, spas and med spas really run — and what their websites need." },
    { phase: "Product", title: "Moved into product", text: "Turned customer requests into priorities for Zoca's website platform." },
    { phase: "Build & ship", title: "Built and shipped", text: "Started shipping myself: 50+ edits a day for 50 different businesses." },
    { phase: "Scale", title: "1,500+ websites", text: "Took ownership of a portfolio of 1,500+ live customer websites." },
    { phase: "Engineering", title: "Engineering", text: "Building features for Zoca's internal website tool so the whole team ships faster." },
    { phase: "Automation", title: "Agents do the ops", text: "Built local AI agents that now handle the daily website edits, including custom JS and script injection." },
  ],
  loop: ["code", "ship", "fix"],

  // Layered zoom-through reel (after hero)
  reel: {
    center: "assets/citynight.jpg",
    layers: ["assets/arch1.jpg", "assets/stairs2.jpg", "assets/desk2.jpg", "assets/monolith.jpg", "assets/arch2.jpg", "assets/lighttrail.jpg"],
    lineA: "Built in Bengaluru.",
    lineB: "Deployed where it matters.",
  },

  // Editorial principles (parallax columns)
  principles: [
    { title: "Clarity", text: "Understand the customer's problem before writing a line of code.", image: "assets/arch1.jpg" },
    { title: "Craft", text: "Ship things that are fast, measurable and genuinely well made.", image: "assets/stairs2.jpg" },
    { title: "Ownership", text: "From first call to production, the outcome is mine.", image: "assets/monolith.jpg" },
  ],

  // Pinned scroll-story: "How I deploy"
  process: [
    { title: "Scope", text: "Sit with the customer, map their real workflows and find the problem worth solving first.", image: "assets/meeting.jpg" },
    { title: "Build", text: "Prototype fast, then ship production code — websites, integrations and AI features tailored to the deployment.", image: "assets/keyboard.jpg" },
    { title: "Measure", text: "Instrument everything with Clarity, Mixpanel and SQL. Let the data, not opinions, decide the next move.", image: "assets/lighttrail.jpg" },
    { title: "Scale", text: "Harden what works, hand it back to product, and make the next deployment faster than the last.", image: "assets/citynight2.jpg" },
  ],

  // Scroll-scrubbed statement (words light up as you scroll)
  statement: "I turn AI products into real outcomes for real businesses — from the first customer call to the last line of code.",

  // Company showcase (public figures from zoca.com)
  company: {
    name: "Zoca",
    url: "https://zoca.com",
    blurb: "Zoca is an AI growth platform for salons, spas and med spas: four AI agents that get businesses found on Google and ChatGPT, answer every call, manage bookings and win clients back.",
    image: "assets/zoca-site.jpg",
    image2: "assets/zoca-way.jpg",
    stats: [
      { value: "2000+", label: "beauty & wellness businesses" },
      { value: "500000+", label: "appointments booked by AI" },
      { value: "4", label: "AI agents working 24/7" },
    ],
  },

  education: [
    { degree: "Bachelor of Engineering — Computer Science", school: "Visvesvaraya Technological University", period: "2020 – 2024" },
  ],

  contact: {
    email: "", // add the email you want shown publicly
    phone: "",
    linkedin: "https://www.linkedin.com/in/aariz-naseer-it-professional/",
    github: "",
  },
};
