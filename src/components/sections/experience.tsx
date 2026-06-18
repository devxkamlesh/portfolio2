"use client";

import { motion } from "framer-motion";
import { Briefcase, CheckCircle2 } from "lucide-react";
import { experiences } from "@/lib/data";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/animations";
import { SectionHeading } from "@/components/ui/section-heading";
import { Badge } from "@/components/ui/badge";

export function Experience() {
  return (
    <section
      id="experience"
      className="relative scroll-mt-20 overflow-hidden py-20 sm:py-28"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 bg-dot opacity-30 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      <div className="container">
        <SectionHeading
          eyebrow="Experience"
          title="My journey so far"
          description="Building modern web applications and personal projects focused on productivity, SaaS, and developer tools."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="relative mx-auto mt-14 max-w-3xl"
        >
          {/* Timeline line */}
          <div className="absolute left-[19px] top-2 bottom-2 w-px bg-gradient-to-b from-primary/60 via-border to-transparent sm:left-[27px]" />

          <div className="space-y-8">
            {experiences.map((exp) => (
              <motion.div
                key={exp.title + exp.organization}
                variants={fadeUp}
                className="relative pl-14 sm:pl-20"
              >
                {/* Node */}
                <span className="absolute left-0 top-0 flex size-10 items-center justify-center rounded-full border border-primary/30 bg-primary/10 text-primary sm:size-14">
                  <Briefcase className="size-5 sm:size-6" />
                </span>

                <div className="rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/40">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-geist text-lg font-semibold">
                      {exp.title}
                    </h3>
                    <Badge variant="accent">{exp.period}</Badge>
                  </div>
                  <p className="mt-1 text-sm font-medium text-primary">
                    {exp.organization}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {exp.description}
                  </p>
                  <ul className="mt-4 space-y-2">
                    {exp.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2 text-sm text-muted-foreground"
                      >
                        <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
