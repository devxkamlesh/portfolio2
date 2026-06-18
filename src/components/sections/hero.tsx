"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Download,
  Github,
  MapPin,
  Mail,
  Sparkles,
} from "lucide-react";
import { siteConfig } from "@/lib/site";
import { stats } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const roles = [
  "Full Stack Developer",
  "MERN Stack Developer",
  "React Developer",
  "Next.js Developer",
];

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-24 pb-16"
    >
      {/* Background layers */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-grid mask-fade-edges opacity-60 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[480px] w-[480px] -translate-x-1/2 rounded-full bg-primary/20 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 -z-10 h-[360px] w-[360px] rounded-full bg-violet-500/10 blur-[120px]" />

      <div className="container">
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          className="mx-auto flex max-w-3xl flex-col items-center text-center"
        >
          <motion.div variants={item}>
            <Badge
              variant="accent"
              className="gap-2 px-4 py-1.5 text-sm"
            >
              <span className="relative flex size-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-primary" />
              </span>
              Available for freelance &amp; full-time work
            </Badge>
          </motion.div>

          <motion.h1
            variants={item}
            className="mt-6 font-geist text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl"
          >
            Hi, I&apos;m {siteConfig.name}
            <span className="mt-2 block text-gradient">
              {siteConfig.shortRole}
            </span>
          </motion.h1>

          {/* Animated rotating roles */}
          <motion.div
            variants={item}
            className="mt-5 flex flex-wrap items-center justify-center gap-2"
          >
            <span className="text-sm text-muted-foreground">I build with</span>
            {roles.map((role) => (
              <span
                key={role}
                className="rounded-full border border-border bg-secondary/60 px-3 py-1 text-xs font-medium text-foreground/80"
              >
                {role}
              </span>
            ))}
          </motion.div>

          <motion.p
            variants={item}
            className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            I craft modern, scalable, and user-friendly web applications using
            the MERN stack, React, Next.js and TypeScript — turning ideas into
            polished, production-ready products.
          </motion.p>

          <motion.div
            variants={item}
            className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-muted-foreground"
          >
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="size-4 text-primary" />
              {siteConfig.location}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Mail className="size-4 text-primary" />
              {siteConfig.email}
            </span>
          </motion.div>

          <motion.div
            variants={item}
            className="mt-8 flex flex-col items-center gap-3 sm:flex-row"
          >
            <Button asChild size="lg" className="group w-full sm:w-auto">
              <a href="#projects">
                View My Work
                <ArrowRight className="transition-transform group-hover:translate-x-1" />
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="w-full sm:w-auto"
            >
              <a href={siteConfig.resume} download>
                <Download />
                Download Resume
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="ghost"
              className="w-full sm:w-auto"
            >
              <a
                href={siteConfig.links.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github />
                GitHub
              </a>
            </Button>
          </motion.div>

          {/* Stats */}
          <motion.dl
            variants={item}
            className="mt-14 grid w-full grid-cols-2 gap-4 sm:grid-cols-4"
          >
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="glass rounded-xl px-4 py-4 text-center"
              >
                <dt className="sr-only">{stat.label}</dt>
                <dd className="font-geist text-xl font-bold text-foreground sm:text-2xl">
                  {stat.value}
                </dd>
                <p className="mt-1 text-xs text-muted-foreground">
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.dl>
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute inset-x-0 bottom-6 flex justify-center"
      >
        <a
          href="#about"
          aria-label="Scroll to about section"
          className="flex flex-col items-center gap-1 text-xs text-muted-foreground transition-colors hover:text-foreground"
        >
          <Sparkles className="size-4 animate-pulse text-primary" />
          Scroll to explore
        </a>
      </motion.div>
    </section>
  );
}
