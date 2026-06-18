"use client";

import Link from "next/link";
import { ArrowUp, Code2, Github, Mail } from "lucide-react";
import { siteConfig } from "@/lib/site";
import { Button } from "@/components/ui/button";

const footerLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export function Footer() {
  const year = new Date().getFullYear();

  const scrollTop = () =>
    window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="relative border-t border-border bg-card/40">
      <div className="container py-14">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Brand */}
          <div>
            <Link
              href="#hero"
              className="flex items-center gap-2 font-geist text-lg font-bold tracking-tight"
            >
              <span className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Code2 className="size-5" />
              </span>
              Dev<span className="-ml-2 text-primary">x</span>
              <span className="-ml-1">Kamlesh</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              {siteConfig.name} — {siteConfig.shortRole} building modern,
              scalable web applications from {siteConfig.location}.
            </p>
            <div className="mt-5 flex items-center gap-2">
              <Button asChild variant="outline" size="icon">
                <a
                  href={siteConfig.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                >
                  <Github className="size-5" />
                </a>
              </Button>
              <Button asChild variant="outline" size="icon">
                <a href={siteConfig.links.email} aria-label="Email">
                  <Mail className="size-5" />
                </a>
              </Button>
            </div>
          </div>

          {/* Nav */}
          <div className="md:justify-self-center">
            <h3 className="font-geist text-sm font-semibold uppercase tracking-wide text-muted-foreground">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA */}
          <div className="md:justify-self-end">
            <h3 className="font-geist text-sm font-semibold uppercase tracking-wide text-muted-foreground">
              Let&apos;s connect
            </h3>
            <p className="mt-4 max-w-xs text-sm text-muted-foreground">
              Open to freelance projects and full-time roles.
            </p>
            <Button asChild className="mt-4">
              <a href="#contact">Start a conversation</a>
            </Button>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 sm:flex-row">
          <p className="text-sm text-muted-foreground">
            &copy; {year} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <p className="text-xs text-muted-foreground">
              Built with Next.js, Tailwind CSS &amp; Framer Motion
            </p>
            <Button
              variant="outline"
              size="icon"
              onClick={scrollTop}
              aria-label="Back to top"
            >
              <ArrowUp className="size-5" />
            </Button>
          </div>
        </div>
      </div>
    </footer>
  );
}
