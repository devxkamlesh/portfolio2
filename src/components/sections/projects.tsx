"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Folder } from "lucide-react";
import {
  projectCategories,
  projects,
  type ProjectCategory,
} from "@/lib/data";
import { fadeUp, viewportOnce } from "@/lib/animations";
import { SectionHeading } from "@/components/ui/section-heading";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type Filter = "All" | ProjectCategory;

export function Projects() {
  const [active, setActive] = React.useState<Filter>("All");

  const filtered = React.useMemo(
    () =>
      active === "All"
        ? projects
        : projects.filter((p) => p.category === active),
    [active]
  );

  return (
    <section id="projects" className="scroll-mt-20 py-20 sm:py-28">
      <div className="container">
        <SectionHeading
          eyebrow="Featured Projects"
          title="Things I've built"
          description="A selection of products and applications I've designed and developed."
        />

        {/* Filter controls */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
          {projectCategories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActive(category)}
              aria-pressed={active === category}
              className={cn(
                "rounded-full border px-4 py-1.5 text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                active === category
                  ? "border-primary bg-primary text-primary-foreground shadow-md shadow-primary/20"
                  : "border-border bg-secondary/40 text-muted-foreground hover:border-primary/40 hover:text-foreground"
              )}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Project grid */}
        <motion.div
          layout
          className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.article
                key={project.title}
                layout
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                exit={{ opacity: 0, scale: 0.95 }}
                viewport={viewportOnce}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5"
              >
                {/* Cover */}
                <div
                  className={cn(
                    "relative flex h-40 items-center justify-center overflow-hidden bg-gradient-to-br",
                    project.accent
                  )}
                >
                  <div className="absolute inset-0 bg-grid opacity-20" />
                  <span className="font-geist text-2xl font-bold text-white drop-shadow-sm">
                    {project.title}
                  </span>
                  <Badge
                    variant="default"
                    className="absolute right-3 top-3 border-white/20 bg-black/30 text-white backdrop-blur-sm"
                  >
                    {project.category}
                  </Badge>
                </div>

                {/* Body */}
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-2 text-primary">
                    <Folder className="size-4" />
                    <span className="text-xs font-medium uppercase tracking-wide">
                      {project.tagline}
                    </span>
                  </div>

                  <h3 className="mt-2 flex items-center gap-1 font-geist text-xl font-semibold">
                    {project.title}
                    {project.href ? (
                      <a
                        href={project.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Visit ${project.title}`}
                        className="text-muted-foreground transition-colors hover:text-primary"
                      >
                        <ArrowUpRight className="size-4" />
                      </a>
                    ) : null}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {project.description}
                  </p>

                  {/* Feature pills */}
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {project.features.map((feature) => (
                      <li
                        key={feature}
                        className="rounded-md bg-secondary/60 px-2 py-1 text-[11px] font-medium text-foreground/70"
                      >
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* Tech */}
                  <div className="mt-auto pt-5">
                    <div className="flex flex-wrap gap-1.5 border-t border-border pt-4">
                      {project.tech.map((tech) => (
                        <Badge key={tech} variant="accent">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 ? (
          <p className="mt-10 text-center text-muted-foreground">
            No projects in this category yet — check back soon.
          </p>
        ) : null}
      </div>
    </section>
  );
}
