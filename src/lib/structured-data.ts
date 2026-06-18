import { siteConfig } from "@/lib/site";

/**
 * JSON-LD structured data for rich search results.
 */
export function getPersonSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.name,
    alternateName: siteConfig.brand,
    url: siteConfig.url,
    email: siteConfig.email,
    jobTitle: "Full Stack Web Developer",
    description: siteConfig.description,
    address: {
      "@type": "PostalAddress",
      addressRegion: "Rajasthan",
      addressCountry: "India",
    },
    sameAs: [siteConfig.links.github],
    knowsAbout: [
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "PostgreSQL",
      "Supabase",
      "Tailwind CSS",
      "Web Application Development",
      "MERN Stack",
    ],
  };
}

export function getWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: `${siteConfig.brand} — ${siteConfig.name}`,
    url: siteConfig.url,
    description: siteConfig.description,
    author: {
      "@type": "Person",
      name: siteConfig.name,
    },
  };
}
