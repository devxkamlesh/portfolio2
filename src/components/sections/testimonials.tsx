"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { testimonials } from "@/lib/data";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/animations";
import { SectionHeading } from "@/components/ui/section-heading";
import { Card } from "@/components/ui/card";

export function Testimonials() {
  return (
    <section className="scroll-mt-20 py-20 sm:py-28">
      <div className="container">
        <SectionHeading
          eyebrow="Testimonials"
          title="What people will say"
          description="Client and collaborator testimonials will appear here soon. Want to be the first?"
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-14 grid gap-6 md:grid-cols-3"
        >
          {testimonials.map((t, i) => (
            <motion.div key={i} variants={fadeUp}>
              <Card className="relative h-full p-6">
                <Quote className="size-8 text-primary/30" />
                <p className="mt-4 text-sm leading-relaxed text-foreground/90">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="mt-6 flex items-center gap-3 border-t border-border pt-4">
                  <span className="flex size-10 items-center justify-center rounded-full bg-primary/10 font-geist text-sm font-bold text-primary">
                    {t.name.charAt(0)}
                  </span>
                  <div>
                    <p className="text-sm font-semibold">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.title}</p>
                  </div>
                </div>
                {/* Placeholder ribbon */}
                <span className="absolute right-4 top-4 rounded-full border border-dashed border-border px-2 py-0.5 text-[10px] uppercase tracking-wide text-muted-foreground">
                  Placeholder
                </span>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
