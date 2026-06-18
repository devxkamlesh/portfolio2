"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Github, GitCommitHorizontal, Star, GitFork } from "lucide-react";
import { siteConfig } from "@/lib/site";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/animations";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/**
 * Deterministic contribution heatmap.
 * Uses a fixed seed so the server and client render identical markup,
 * avoiding hydration mismatches while still looking lively.
 */
const WEEKS = 52;
const DAYS = 7;

function seeded(n: number) {
  const x = Math.sin(n * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

const levelClasses = [
  "bg-muted",
  "bg-primary/30",
  "bg-primary/50",
  "bg-primary/70",
  "bg-primary",
];

const highlights = [
  { icon: GitCommitHorizontal, label: "Consistent commits", value: "Active" },
  { icon: Star, label: "Open-source mindset", value: "Always" },
  { icon: GitFork, label: "Building in public", value: "Yes" },
];

export function GithubActivity() {
  const cells = React.useMemo(() => {
    const grid: number[][] = [];
    for (let w = 0; w < WEEKS; w++) {
      const col: number[] = [];
      for (let d = 0; d < DAYS; d++) {
        const r = seeded(w * DAYS + d + 1);
        const level = r > 0.78 ? 4 : r > 0.62 ? 3 : r > 0.45 ? 2 : r > 0.25 ? 1 : 0;
        col.push(level);
      }
      grid.push(col);
    }
    return grid;
  }, []);

  return (
    <section className="scroll-mt-20 py-20 sm:py-28">
      <div className="container">
        <SectionHeading
          eyebrow="GitHub Activity"
          title="Code, committed daily"
          description="I love building in public. Here's a snapshot of my development rhythm — follow along on GitHub."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mx-auto mt-12 max-w-4xl"
        >
          <motion.div
            variants={fadeUp}
            className="rounded-2xl border border-border bg-card p-6 sm:p-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Github className="size-6" />
                </span>
                <div>
                  <p className="font-geist font-semibold">
                    @{siteConfig.githubUsername}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Contribution activity
                  </p>
                </div>
              </div>
              <Button asChild variant="outline" size="sm">
                <a
                  href={siteConfig.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github />
                  View Profile
                </a>
              </Button>
            </div>

            {/* Heatmap */}
            <div className="mt-8 overflow-x-auto pb-2">
              <div
                className="flex gap-1"
                role="img"
                aria-label="GitHub contribution activity heatmap"
              >
                {cells.map((col, w) => (
                  <div key={w} className="flex flex-col gap-1">
                    {col.map((level, d) => (
                      <span
                        key={d}
                        className={cn(
                          "size-2.5 rounded-[3px] sm:size-3",
                          levelClasses[level]
                        )}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 flex items-center justify-end gap-2 text-xs text-muted-foreground">
              <span>Less</span>
              {levelClasses.map((c, i) => (
                <span key={i} className={cn("size-3 rounded-[3px]", c)} />
              ))}
              <span>More</span>
            </div>
          </motion.div>

          {/* Highlights */}
          <motion.div
            variants={fadeUp}
            className="mt-6 grid gap-4 sm:grid-cols-3"
          >
            {highlights.map((h) => (
              <div
                key={h.label}
                className="flex items-center gap-3 rounded-xl border border-border bg-card p-4"
              >
                <span className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <h.icon className="size-5" />
                </span>
                <div>
                  <p className="font-geist text-sm font-semibold">{h.value}</p>
                  <p className="text-xs text-muted-foreground">{h.label}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
