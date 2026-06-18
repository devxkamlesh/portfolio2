/**
 * Central site configuration. Update values here to propagate across
 * metadata, structured data, SEO files, and UI components.
 */
export const siteConfig = {
  name: "Kamlesh Choudhary",
  brand: "DevxKamlesh",
  role: "Full Stack Developer",
  shortRole: "Full Stack Web Developer",
  location: "Rajasthan, India",
  email: "kamleshgchoudhary007@gmail.com",
  // Update this to your deployed domain for correct absolute URLs & SEO.
  // Can be overridden at build time via NEXT_PUBLIC_SITE_URL.
  url:
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
    "https://devxkamlesh.vercel.app",
  description:
    "Kamlesh Choudhary (DevxKamlesh) is a Full Stack Web Developer specializing in the MERN stack, React, Next.js, and TypeScript — building modern, scalable, and user-friendly web applications.",
  keywords: [
    "Kamlesh Choudhary",
    "DevxKamlesh",
    "Full Stack Developer",
    "MERN Stack Developer",
    "React Developer",
    "Next.js Developer",
    "JavaScript Developer",
    "TypeScript Developer",
    "Web Application Developer",
    "Frontend Developer",
    "Backend Developer",
    "Rajasthan",
    "India",
  ],
  links: {
    github: "https://github.com/devxkamlesh",
    email: "mailto:kamleshgchoudhary007@gmail.com",
  },
  githubUsername: "devxkamlesh",
  ogImage: "/og-image.png",
  resume: "/resume.pdf",
} as const;

export type SiteConfig = typeof siteConfig;
