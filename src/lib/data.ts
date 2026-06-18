import {
  Boxes,
  Braces,
  Code2,
  Database,
  FileCode2,
  Figma,
  GitBranch,
  Github,
  Globe,
  LayoutDashboard,
  Palette,
  Server,
  Sparkles,
  TerminalSquare,
  Triangle,
  Wind,
  Zap,
  type LucideIcon,
} from "lucide-react";

/* ----------------------------- About highlights ---------------------------- */

export const aboutParagraphs: string[] = [
  "I am a passionate Full Stack Developer focused on building modern, scalable, and user-friendly web applications.",
  "I specialize in frontend and backend development using modern JavaScript technologies and continuously learn new tools to stay updated with industry standards.",
  "I enjoy creating SaaS applications, productivity tools, dashboards, business websites, and AI-powered web applications.",
  "My goal is to build high-quality software products that solve real-world problems and deliver excellent user experiences.",
];

export interface AboutHighlight {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const aboutHighlights: AboutHighlight[] = [
  {
    icon: LayoutDashboard,
    title: "SaaS & Dashboards",
    description:
      "Designing data-rich dashboards and SaaS platforms with clean, intuitive interfaces.",
  },
  {
    icon: Zap,
    title: "Productivity Tools",
    description:
      "Crafting focused tools that help people get more done with less friction.",
  },
  {
    icon: Sparkles,
    title: "AI-Powered Apps",
    description:
      "Integrating modern AI capabilities into practical, user-facing web products.",
  },
  {
    icon: Globe,
    title: "Business Websites",
    description:
      "Building fast, accessible, SEO-friendly marketing sites that convert.",
  },
];

/* --------------------------------- Skills ---------------------------------- */

export interface SkillCategory {
  title: string;
  icon: LucideIcon;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: "Frontend",
    icon: Palette,
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
      "Shadcn UI",
      "Framer Motion",
    ],
  },
  {
    title: "Backend",
    icon: Server,
    skills: ["Node.js", "Express.js", "REST APIs"],
  },
  {
    title: "Database",
    icon: Database,
    skills: ["MongoDB", "PostgreSQL", "Supabase"],
  },
  {
    title: "Tools",
    icon: TerminalSquare,
    skills: ["Git", "GitHub", "Vercel", "VS Code", "Postman", "Figma"],
  },
];

/* ------------------------------- Tech stack -------------------------------- */

export interface TechItem {
  name: string;
  icon: LucideIcon;
}

export const techStack: TechItem[] = [
  { name: "React", icon: Code2 },
  { name: "Next.js", icon: Triangle },
  { name: "TypeScript", icon: FileCode2 },
  { name: "JavaScript", icon: Braces },
  { name: "Tailwind CSS", icon: Wind },
  { name: "Node.js", icon: Server },
  { name: "Express.js", icon: Server },
  { name: "MongoDB", icon: Database },
  { name: "PostgreSQL", icon: Database },
  { name: "Supabase", icon: Boxes },
  { name: "Git", icon: GitBranch },
  { name: "GitHub", icon: Github },
  { name: "Vercel", icon: Triangle },
  { name: "Figma", icon: Figma },
];

/* ------------------------------- Projects ---------------------------------- */

export type ProjectCategory = "Web App" | "SaaS" | "Mobile" | "Blog";

export interface Project {
  title: string;
  tagline: string;
  description: string;
  features: string[];
  tech: string[];
  category: ProjectCategory;
  href?: string;
  accent: string; // tailwind gradient classes for the cover
  featured?: boolean;
}

export const projects: Project[] = [
  {
    title: "DevSpace",
    tagline: "Developer productivity platform",
    description:
      "An all-in-one developer productivity platform that brings tasks, notes, analytics and focus into a single, fast workspace.",
    features: [
      "Tasks",
      "Notes",
      "Analytics",
      "Calendar",
      "Focus Mode",
      "Dashboard",
    ],
    tech: ["Next.js", "React", "Tailwind CSS", "Supabase"],
    category: "SaaS",
    accent: "from-indigo-500 to-violet-500",
    featured: true,
  },
  {
    title: "FocusForge",
    tagline: "Smart productivity application",
    description:
      "A smart productivity app that combines a Pomodoro timer, goal tracking and streaks to help users build consistent deep-work habits.",
    features: [
      "Pomodoro Timer",
      "Goal Tracking",
      "Streak System",
      "Analytics Dashboard",
    ],
    tech: ["Flutter", "Local Storage"],
    category: "Mobile",
    accent: "from-sky-500 to-indigo-500",
    featured: true,
  },
  {
    title: "ExpertCoder.tech",
    tagline: "Technology blog",
    description:
      "A technology blog publishing in-depth content on AI, machine learning, web development and hands-on programming tutorials.",
    features: [
      "AI",
      "Machine Learning",
      "Web Development",
      "Programming Tutorials",
    ],
    tech: ["Next.js", "React", "Tailwind CSS"],
    category: "Blog",
    href: "https://expertcoder.tech",
    accent: "from-fuchsia-500 to-indigo-500",
    featured: true,
  },
];

export const projectCategories: ("All" | ProjectCategory)[] = [
  "All",
  "SaaS",
  "Web App",
  "Mobile",
  "Blog",
];

/* ------------------------------ Experience --------------------------------- */

export interface ExperienceItem {
  title: string;
  organization: string;
  period: string;
  description: string;
  highlights: string[];
}

export const experiences: ExperienceItem[] = [
  {
    title: "Full Stack Developer",
    organization: "Independent / Personal Projects",
    period: "Present",
    description:
      "Building modern web applications and personal projects focused on productivity, SaaS, and developer tools.",
    highlights: [
      "Designed and shipped full-stack SaaS products end to end.",
      "Built reusable component systems with React, Next.js and Tailwind CSS.",
      "Integrated databases and APIs using Node.js, MongoDB, PostgreSQL and Supabase.",
    ],
  },
];

/* ------------------------------ Testimonials ------------------------------- */

export interface Testimonial {
  quote: string;
  name: string;
  title: string;
}

// Placeholder testimonials — replace with real client/colleague feedback.
export const testimonials: Testimonial[] = [
  {
    quote:
      "Delivered a polished, performant product ahead of schedule. Clean code and great attention to UX detail.",
    name: "Future Client",
    title: "Testimonial coming soon",
  },
  {
    quote:
      "A reliable full stack developer who turns complex requirements into intuitive, scalable web applications.",
    name: "Future Collaborator",
    title: "Testimonial coming soon",
  },
  {
    quote:
      "Strong command of the modern JavaScript ecosystem with a real focus on quality and performance.",
    name: "Future Teammate",
    title: "Testimonial coming soon",
  },
];

/* --------------------------------- Stats ----------------------------------- */

export interface Stat {
  label: string;
  value: string;
}

export const stats: Stat[] = [
  { label: "Featured Projects", value: "3+" },
  { label: "Core Technologies", value: "14+" },
  { label: "Focus Areas", value: "SaaS · Tools" },
  { label: "Availability", value: "Open to work" },
];
