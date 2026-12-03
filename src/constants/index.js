import sixty3 from "../assets/projects/sixty3.jpg";
import jpInfra from "../assets/projects/jp-infra.jpg";
import rideflow from "../assets/projects/rideflow.jpg";
import bookstore from "../assets/projects/bookstore.jpg";
import shifra from "../assets/projects/shifra.jpg";

// ─────────────────────────────────────────────────────────────
//  Everything on the site is driven from this file.
//  Edit text, links and projects here — no component changes needed.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Rohitkumar Yadav",
  firstName: "Rohit",
  role: "Creative Frontend Developer",
  company: "Brainwing Innovations",
  location: "Mumbai, India",
  city: "Mumbai",
  timezone: "Asia/Kolkata",
  email: "rohityadavit45@gmail.com",
  available: true,
  mernYears: 2,
  heroStats: [
    { value: "2+", label: "Years MERN" },
    { value: "5", label: "Live projects" },
  ],
  resume: "/Rohitkumar-Yadav-Resume.pdf", // lives in /public
};

export const socials = [
  { label: "GitHub", href: "https://github.com/Rohit777-7" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/rohitkumar-yadav7" },
].filter((s) => s.href);

export const navLinks = [
  { id: "about", title: "About" },
  { id: "experience", title: "Experience" },
  { id: "work", title: "Work" },
  { id: "contact", title: "Contact" },
];

export const stats = [
  { value: 2, suffix: "+", label: "Years hands-on with the MERN stack" },
  { value: 5, suffix: "", label: "Live projects shipped" },
  { value: 2, suffix: "", label: "Real-estate client launches" },
  { value: 2, suffix: "", label: "Degrees: MCA & B.Sc. IT" },
];

// From the résumé; shown in About and mirrored in the structured data (index.html)
export const education = [
  {
    degree: "Master of Computer Applications (MCA)",
    school: "Thakur Institute of Management Studies, Career Development & Research (TIMSCDR)",
    city: "Mumbai",
    period: "2024 — 2026",
    note: "CGPA 7.85/10",
  },
  {
    degree: "B.Sc. in Information Technology",
    school: "St. John College of Humanities and Science",
    city: "Mumbai region",
    period: "2021 — 2024",
    note: "CGPA 8.14/10",
  },
];

export const achievements = [
  "Winner, Synapse Competition (TIMSCDR)",
  "Event Coordinator, Vista Technical Event",
  "DLLE Manager, Department of Lifelong Learning and Extension",
];

export const stack = [
  "React",
  "Next.js",
  "JavaScript",
  "TypeScript",
  "GSAP",
  "ScrollTrigger",
  "Framer Motion",
  "Three.js",
  "Tailwind CSS",
  "Node.js",
  "Express",
  "MongoDB",
  "REST APIs",
  "Socket.IO",
  "Gemini AI",
  "Firebase",
  "MapLibre",
  "Figma",
  "Git",
  "Vercel",
];

export const capabilities = [
  {
    title: "Motion & interaction",
    body: "Scroll-driven storytelling, page transitions and micro-interactions with GSAP, ScrollTrigger and Framer Motion.",
    tags: ["GSAP", "ScrollTrigger", "Framer Motion"],
  },
  {
    title: "Immersive web",
    body: "360° tours, interactive floor pickers, live maps and WebGL touches that make a site feel like a product.",
    tags: ["Three.js", "360° tours", "MapLibre"],
  },
  {
    title: "Pixel-perfect builds",
    body: "Designs translated faithfully into fast, responsive and accessible interfaces.",
    tags: ["Tailwind", "Figma", "Performance"],
  },
  {
    title: "Full-stack MERN",
    body: "2+ years of hands-on MERN: REST APIs with Node and Express, MongoDB data models, auth, carts and orders, wired to React frontends with real-time updates over WebSockets.",
    tags: ["MongoDB", "Express", "React", "Node.js", "Socket.IO"],
  },
];

export const experiences = [
  {
    company: "Brainwing Innovations",
    role: "Creative Frontend Developer",
    period: "Jul 2026 — Present",
    current: true,
    summary:
      "Building cinematic launch websites for real-estate developers: interactive, motion-first experiences that let buyers explore a project before it is built.",
    points: [
      "Contributed to SIXTY3 W.E. Residences, an interactive real-estate launch site with a floor-picker tower, a 360° virtual tour and a live commute map.",
      "Worked on Codename Endgame for JP Infra: a cinematic fly-through-the-clouds intro and scroll-driven storytelling with GSAP ScrollTrigger.",
      "Build interactive, responsive frontends with React, Next.js, JavaScript, GSAP and Three.js, tuned to run smoothly on mobile.",
      "Use Google Analytics to track traffic and understand how visitors engage with launch sites.",
    ],
    stack: ["React", "GSAP", "ScrollTrigger", "MapLibre", "360° tours"],
  },
  {
    company: "Full-stack projects",
    role: "MERN Stack Developer",
    period: "2+ years hands-on",
    current: false,
    summary:
      "Building complete web apps end to end with MongoDB, Express, React and Node.js, from database design and APIs to polished, responsive frontends.",
    points: [
      "Built Shifra AI, a SaaS platform for embeddable voice assistants with a Firebase backend: Google sign-in, an assistant builder, Gemini-powered replies and Razorpay billing.",
      "Built RideFlow, a real-time ride-booking platform with separate rider and driver apps kept in sync over WebSockets.",
      "Built a full bookstore with catalogue, search, wishlist, cart and orders backed by MongoDB.",
      "Designed REST APIs with Node and Express, including authentication and role-based flows.",
      "Deployed and maintained apps on Vercel with a focus on clean, reusable code.",
    ],
    stack: ["MongoDB", "Express", "React", "Node.js", "Socket.IO", "Next.js", "Firebase", "Gemini AI"],
  },
];

export const projects = [
  {
    slug: "sixty3",
    title: "SIXTY3 W.E. Residences",
    kind: "client",
    client: "Brainwing · Client",
    year: "2026",
    blurb:
      "Interactive launch site for a luxury tower in Goregaon (E), Mumbai. Pick a floor on the tower to open its plan or the view from that height, take a 360° tour, and check commute times on a live map.",
    highlights: ["Floor-picker tower", "360° virtual tour", "Live commute routing"],
    tags: ["React", "GSAP", "MapLibre", "360°"],
    image: sixty3,
    live: "https://sixty3-brainwing.vercel.app/",
    accent: "#c9a86a",
  },
  {
    slug: "endgame",
    title: "Codename Endgame",
    kind: "client",
    client: "JP Infra · via Brainwing",
    year: "2026",
    blurb:
      "Cinematic launch experience for JP Infra's North Garden City: a fly-through-the-clouds intro, scroll-driven storytelling and a 360° world to explore the spaces.",
    highlights: ["Cinematic intro", "Scroll storytelling", "360° world"],
    tags: ["React", "GSAP", "ScrollTrigger"],
    image: jpInfra,
    live: "https://jp-infra-brainwing.vercel.app/",
    accent: "#e8c9a0",
  },
  {
    slug: "shifra",
    title: "Shifra AI",
    kind: "personal",
    client: "Personal project · SaaS",
    year: "2026",
    blurb:
      "A platform for adding AI voice assistants to any website (live as AskMe AI). Owners sign in with Google, set up their assistant's business details, voice and theme, then paste one script tag. Visitors talk to it out loud, get answers from Gemini and move around the site by voice.",
    highlights: ["Real-time voice conversations", "Voice navigation (“go to pricing”)", "One-line embed · 8 themes · Razorpay billing"],
    tags: ["React", "Firebase", "Gemini API", "Web Speech API", "Razorpay"],
    image: shifra,
    live: "https://ai-agent-rohit.vercel.app/",
    code: "https://github.com/Rohit777-7/AI-Agent",
    accent: "#c8a46e",
  },
  {
    slug: "rideflow",
    title: "RideFlow",
    kind: "personal",
    client: "Personal project",
    year: "2026",
    blurb:
      "Real-time ride-booking platform with separate rider and driver apps. Bikes, autos and cabs on a live map, PIN-verified pickups, upfront fares, wallet, in-trip chat and SOS, all synced over WebSockets.",
    highlights: ["Rider + driver apps", "Live map tracking", "Real-time over WebSockets"],
    tags: ["React", "Socket.IO", "MapLibre", "GSAP"],
    image: rideflow,
    live: "https://smart-ride-rohit.vercel.app/",
    code: "https://github.com/Rohit777-7/Smart-Ride",
    accent: "#3b82f6",
  },
  {
    slug: "bookstore",
    title: "Book Store",
    kind: "personal",
    client: "Personal project",
    year: "2026",
    blurb:
      "Curated online bookstore with weekly trending picks, a deal-of-the-day countdown, wishlist, cart and orders, plus a Ctrl+K search across the catalogue.",
    highlights: ["Ctrl+K search", "Cart & wishlist", "Deal countdown"],
    tags: ["Next.js", "React", "MongoDB"],
    image: bookstore,
    live: "https://bookstore-application-2026.vercel.app/",
    code: "https://github.com/Rohit777-7/Bookstore-Application-2026",
    accent: "#d4a85a",
  },
];
