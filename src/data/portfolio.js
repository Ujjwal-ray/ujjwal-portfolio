/* ════════════════════════════════════════════════════════════════
   ✏️  EDIT THIS FILE TO CHANGE YOUR PORTFOLIO
   ────────────────────────────────────────────────────────────────
   Every piece of text, link, skill, project and timeline entry on
   the site comes from here. You don't need to open the components
   to update your content.

   Content below comes from your resume (public/resume.pdf).
   Anything marked  ← ADD  is still waiting for your details.
   ════════════════════════════════════════════════════════════════ */

// Skill logos (from the open-source Devicon set). To add a skill whose
// logo you want, find it at https://devicon.dev and import it the same way.
import html5Icon from "devicon/icons/html5/html5-original.svg";
import css3Icon from "devicon/icons/css3/css3-original.svg";
import javascriptIcon from "devicon/icons/javascript/javascript-original.svg";
import reactIcon from "devicon/icons/react/react-original.svg";
import nextjsIcon from "devicon/icons/nextjs/nextjs-original.svg";
import tailwindIcon from "devicon/icons/tailwindcss/tailwindcss-original.svg";
import nodejsIcon from "devicon/icons/nodejs/nodejs-original.svg";
import expressIcon from "devicon/icons/express/express-original.svg";
import mongodbIcon from "devicon/icons/mongodb/mongodb-original.svg";
import firebaseIcon from "devicon/icons/firebase/firebase-original.svg";
import supabaseIcon from "devicon/icons/supabase/supabase-original.svg";
import reactNativeIcon from "devicon/icons/reactnative/reactnative-original.svg";
import javaIcon from "devicon/icons/java/java-original.svg";
import pythonIcon from "devicon/icons/python/python-original.svg";
import cIcon from "devicon/icons/c/c-original.svg";
import gitIcon from "devicon/icons/git/git-original.svg";
import githubIcon from "devicon/icons/github/github-original.svg";
import vscodeIcon from "devicon/icons/vscode/vscode-original.svg";
import figmaIcon from "devicon/icons/figma/figma-original.svg";
import canvaIcon from "devicon/icons/canva/canva-original.svg";

/* ─── You ──────────────────────────────────────────────────────── */
export const profile = {
  name: "Ujjwal Ray",
  initials: "UR",
  role: "Web & App Developer", // small text above the big PORTFOLIO title
  greeting: "Hi, I'm Ujjwal Ray",
  headline: "Turning Ideas Into",
  headlineAccent: "Digital Experiences.",
  subtitle: ["Aspiring Developer", "Web & App Development Enthusiast"],
  roles: ["Web Developer", "App Developer", "Tech Enthusiast"], // the typing animation
  intro:
    "I'm passionate about coding, technology and building creative digital solutions. I enjoy taking an idea from a blank editor to something real that people can click, use and enjoy, and learning something new at every step.",

  // Your photo: put the file in the public/ folder, then write its name here,
  // e.g. photo: "/profile.jpg". Leave it empty to show the illustrated card.
  photo: "/ujjwal-portrait.webp",

  // The ink sketch that stands in for the "O" of PORTFOLIO at the top of the page.
  portrait: "/portrait-sketch.webp",
  portraitBlink: "/portrait-sketch-blink.webp", // the same eyes drawn closed, for the blink

  // The red-edged cut-out stuck on the black name band.
  bandPhoto: "/ujjwal-sticker.webp",

  // Your CV, in the public/ folder. Empty = the button says "Request Resume".
  resume: "/resume.pdf",
  resumeFileName: "Ujjwal-Ray-Resume.pdf", // the name it downloads as
};

/* ─── About (the "HELLO" section) ──────────────────────────────── */
export const about = {
  paragraphs: [
    "I'm a B.Tech IT student at RCCIIT, passionate about full-stack web and app development.",
    "I build complete products end to end, from JalSetu and Trip-buddy to an AI-powered e-commerce platform.",
    "Beyond code, I enjoy leading teams, hackathons and blending creativity, technology and AI to solve real problems.",
  ],
  enjoys: [
    { title: "Full-stack building", text: "Taking an idea from the database all the way to the interface." },
    { title: "Solving problems", text: "Breaking big problems into small, solvable steps." },
    { title: "Leading teams", text: "Hackathons, competitions and team projects." },
  ],
  // Logos shown in the TOOLKIT grid (names must match the skills below)
  toolkit: ["React", "Next.js", "JavaScript", "Tailwind CSS", "Node.js", "Firebase"],
  // The short list in the right-hand column
  now: [
    { period: "Oct 2026 · Present", title: "Building JalSetu", note: "Full-stack project" },
    { period: "2025 · Present", title: "B.Tech in IT", note: "RCCIIT" },
  ],
};

/* ─── Links ────────────────────────────────────────────────────── */
// Leave a link empty ("") to hide it everywhere on the site.
export const socials = {
  email: "ujjwalray03@gmail.com",
  github: "https://github.com/Ujjwal-ray",
  linkedin: "https://www.linkedin.com/in/ujjwal-ray-1185a2450",
  instagram: "", // ← ADD, e.g. "https://www.instagram.com/your-handle"
};

export const githubUsername = "Ujjwal-ray";

/* ─── Contact form ─────────────────────────────────────────────── */
export const contact = {
  // Leave empty and the form opens the visitor's email app with the
  // message filled in. To receive messages straight to your inbox instead,
  // create a free form at https://formspree.io and paste its URL here,
  // e.g. "https://formspree.io/f/abcdwxyz".
  formEndpoint: "",
};

/* ─── Skills ───────────────────────────────────────────────────── */
// Grouped like your resume. To add a skill, copy a line into a group.
// `icon` is optional: without one, the card shows the skill's initials.
// `invert: true` flips a logo's colours (black <-> white) if one ever gets lost on the paper.
export const skillGroups = [
  {
    title: "Frontend",
    items: [
      { name: "HTML5", icon: html5Icon },
      { name: "CSS3", icon: css3Icon },
      { name: "JavaScript", icon: javascriptIcon },
      { name: "React", icon: reactIcon },
      { name: "Next.js", icon: nextjsIcon },
      { name: "Tailwind CSS", icon: tailwindIcon },
    ],
  },
  {
    title: "Backend",
    items: [
      { name: "Node.js", icon: nodejsIcon },
      { name: "Express.js", icon: expressIcon },
      { name: "MongoDB", icon: mongodbIcon },
      { name: "Firebase", icon: firebaseIcon },
      { name: "Supabase", icon: supabaseIcon },
    ],
  },
  {
    title: "App development",
    items: [{ name: "React Native", icon: reactNativeIcon }],
  },
  {
    title: "Languages",
    items: [
      { name: "Java", icon: javaIcon },
      { name: "Python", icon: pythonIcon },
      { name: "C", icon: cIcon },
    ],
  },
  {
    title: "Tools",
    items: [
      { name: "Git", icon: gitIcon },
      { name: "GitHub", icon: githubIcon },
      { name: "VS Code", icon: vscodeIcon },
      { name: "Figma", icon: figmaIcon },
      { name: "Canva", icon: canvaIcon },
    ],
  },
];

// Every skill in one list (used by the About section's toolkit grid)
export const skills = skillGroups.flatMap((group) =>
  group.items.map((item) => ({ ...item, category: group.title })),
);

/* ─── Projects ─────────────────────────────────────────────────── */
// image:   a screenshot in public/projects/, e.g. "/projects/jalsetu.png".
//          Leave empty to show a drawn preview instead
//          (preview: "map" | "shop" | "trip" | "landing" | "app").
// live:    link to the working site. Empty = "Demo soon" (not clickable).
// github:  link to the code. Set githubPrivate: true for a private repo.
export const projects = [
  {
    title: "JalSetu",
    date: "Oct 2026",
    tagline: "Water-jar delivery from local suppliers",
    description:
      "A full-stack app linking customers with local water suppliers. Sign-in for three roles (customer, supplier, admin), live order tracking, admin verification of suppliers, and a map of nearby suppliers sorted by distance.",
    tech: ["Next.js", "TypeScript", "Python", "Flask", "Supabase", "Leaflet"],
    image: "",
    preview: "map",
    live: "https://jalsetu-wheat.vercel.app",
    github: "",
    githubPrivate: true,
    status: "In progress",
    featured: true,
  },
  {
    title: "E-Commerce",
    date: "Sep 2026",
    tagline: "AI-driven shopping platform",
    description:
      "A full-stack shopping platform with smart recommendations, a wide range of products and filters, and AI-generated insights.",
    tech: ["Next.js", "Tailwind CSS", "Node.js", "Firebase", "OpenAI API"],
    image: "",
    preview: "shop",
    live: "https://e-commerce-q8qv.vercel.app",
    github: "", // ← ADD
  },
  {
    title: "Trip-buddy",
    date: "May 2026",
    tagline: "Plan, book and explore",
    description:
      "A complete travel booking platform: plan trips, book vehicles and explore destinations, with AI-powered itinerary suggestions.",
    tech: ["Next.js", "React", "Tailwind CSS", "JavaScript"],
    image: "",
    preview: "trip",
    live: "https://trip-buddy-plum.vercel.app",
    github: "", // ← ADD
  },
];

/* ─── Education & experience timeline ──────────────────────────── */
// type: "experience" | "education" | "certification" | "learning"
// highlight: optional short badge, e.g. a score or rank
export const timeline = [
  {
    type: "experience",
    period: "Oct 2026 · Present",
    title: "Building JalSetu",
    org: "Full-stack project",
    description:
      "Designing and building a platform where customers order drinking-water jars from local suppliers: three user roles, live order tracking, supplier verification and a distance-sorted map.",
  },
  {
    type: "education",
    period: "2025 · Present",
    title: "B.Tech in Information Technology",
    org: "RCC Institute of Information Technology (RCCIIT)",
    description:
      "Studying IT while building full-stack web and app projects, and taking part in competitions and hackathons.",
  },
  {
    type: "education",
    period: "2025",
    title: "ISC · Science (PCMB)",
    org: "Mahavir Institute of Education and Research",
    highlight: "1st position",
    description: "Secured 1st position at my school in the ISC board exams, studying Physics, Chemistry, Maths and Biology.",
  },
  {
    type: "education",
    period: "2023",
    title: "ICSE · Science",
    org: "Mahavir Institute of Education and Research",
    highlight: "80%",
    description: "Completed my ICSE board exams in the Science stream.",
  },
  // ← ADD certificates like this:
  // {
  //   type: "certification",
  //   period: "2026",
  //   title: "Certificate name",
  //   org: "Who issued it",
  //   description: "What it covered.",
  // },
];
