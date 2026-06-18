"use client";

import { motion } from "framer-motion";
import { techStack } from "@/lib/data";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/animations";
import { SectionHeading } from "@/components/ui/section-heading";

export function TechStack() {
  // Duplicate the list so the marquee loops seamlessly.
  const marquee = [...techStack, ...techStack];

  return (
    <section className="scroll-mt-20 py-20 sm:py-28">
      <div className="container">
        <SectionHeading
          eyebrow="Tech Stack"
          title="Technologies I work with"
          description="A modern JavaScript-first stack for building fast, reliable full-stack applications."
        />
      </div>

      {/* Grid of tech badges */}
      <div className="container">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7"
        >
          {techStack.map((tech) => (
            <motion.div
              key={tech.name}
              variants={fadeUp}
              className="group flex flex-col items-center gap-2 rounded-xl border border-border bg-card p-4 text-center transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5"
            >
              <tech.icon className="size-7 text-muted-foreground transition-colors group-hover:text-primary" />
              <span className="text-xs font-medium text-foreground/80">
                {tech.name}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Infinite marquee */}
      <div className="relative mt-12 flex overflow-hidden mask-fade-edges">
        <div className="flex shrink-0 animate-marquee items-center gap-10 pr-10">
          {marquee.map((tech, i) => (
            <span
              key={`${tech.name}-${i}`}
              className="flex items-center gap-2 whitespace-nowrap text-sm font-medium text-muted-foreground"
            >
              <tech.icon className="size-5 text-primary/70" />
              {tech.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
