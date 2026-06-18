"use client";

import { motion } from "framer-motion";
import { aboutHighlights, aboutParagraphs } from "@/lib/data";
import {
  fadeUp,
  staggerContainer,
  viewportOnce,
} from "@/lib/animations";
import { SectionHeading } from "@/components/ui/section-heading";
import { Card } from "@/components/ui/card";

export function About() {
  return (
    <section id="about" className="scroll-mt-20 py-20 sm:py-28">
      <div className="container">
        <SectionHeading
          eyebrow="About Me"
          title="Building products that solve real problems"
          description="A passionate Full Stack Developer focused on modern, scalable, and user-friendly web applications."
        />

        <div className="mt-14 grid items-start gap-12 lg:grid-cols-2">
          {/* Narrative */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="space-y-5"
          >
            {aboutParagraphs.map((paragraph, i) => (
              <motion.p
                key={i}
                variants={fadeUp}
                className="text-base leading-relaxed text-muted-foreground sm:text-lg"
              >
                {paragraph}
              </motion.p>
            ))}
          </motion.div>

          {/* Highlight cards */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="grid gap-4 sm:grid-cols-2"
          >
            {aboutHighlights.map((highlight) => (
              <motion.div key={highlight.title} variants={fadeUp}>
                <Card className="group h-full p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5">
                  <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <highlight.icon className="size-5" />
                  </div>
                  <h3 className="mt-4 font-geist text-base font-semibold">
                    {highlight.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {highlight.description}
                  </p>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
