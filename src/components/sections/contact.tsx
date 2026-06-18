"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Github,
  Loader2,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import { siteConfig } from "@/lib/site";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/animations";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface FormState {
  name: string;
  email: string;
  message: string;
}

const initialState: FormState = { name: "", email: "", message: "" };

const contactInfo = [
  { icon: Mail, label: "Email", value: siteConfig.email, href: siteConfig.links.email },
  { icon: MapPin, label: "Location", value: siteConfig.location },
  { icon: Github, label: "GitHub", value: `@${siteConfig.githubUsername}`, href: siteConfig.links.github },
];

export function Contact() {
  const [form, setForm] = React.useState<FormState>(initialState);
  const [errors, setErrors] = React.useState<Partial<FormState>>({});
  const [status, setStatus] = React.useState<"idle" | "sending" | "sent">(
    "idle"
  );

  const validate = () => {
    const next: Partial<FormState> = {};
    if (!form.name.trim()) next.name = "Please enter your name.";
    if (!form.email.trim()) {
      next.email = "Please enter your email.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = "Please enter a valid email address.";
    }
    if (!form.message.trim()) next.message = "Please enter a message.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleChange =
    (field: keyof FormState) =>
    (
      e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
      setForm((f) => ({ ...f, [field]: e.target.value }));
      if (errors[field]) setErrors((er) => ({ ...er, [field]: undefined }));
    };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus("sending");

    // No backend required: compose an email via the user's mail client.
    const subject = encodeURIComponent(
      `Portfolio enquiry from ${form.name}`
    );
    const body = encodeURIComponent(
      `${form.message}\n\n— ${form.name}\n${form.email}`
    );

    setTimeout(() => {
      window.location.href = `${siteConfig.links.email}?subject=${subject}&body=${body}`;
      setStatus("sent");
      setForm(initialState);
    }, 600);
  };

  const inputBase =
    "w-full rounded-lg border bg-background/60 px-4 py-3 text-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

  return (
    <section id="contact" className="scroll-mt-20 py-20 sm:py-28">
      <div className="container">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something great"
          description="Have a project in mind or just want to say hello? My inbox is always open."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-14 grid gap-8 lg:grid-cols-5"
        >
          {/* Info */}
          <motion.div variants={fadeUp} className="lg:col-span-2">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-border bg-card p-6 sm:p-8">
              <div>
                <h3 className="font-geist text-xl font-semibold">
                  Get in touch
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  I&apos;m currently open to freelance projects and full-time
                  opportunities. Let&apos;s talk about how I can help bring your
                  ideas to life.
                </p>
              </div>
              <ul className="mt-8 space-y-4">
                {contactInfo.map((info) => {
                  const content = (
                    <div className="flex items-center gap-3">
                      <span className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <info.icon className="size-5" />
                      </span>
                      <div>
                        <p className="text-xs text-muted-foreground">
                          {info.label}
                        </p>
                        <p className="text-sm font-medium">{info.value}</p>
                      </div>
                    </div>
                  );
                  return (
                    <li key={info.label}>
                      {info.href ? (
                        <a
                          href={info.href}
                          target={
                            info.href.startsWith("http") ? "_blank" : undefined
                          }
                          rel="noopener noreferrer"
                          className="block rounded-lg transition-colors hover:opacity-80"
                        >
                          {content}
                        </a>
                      ) : (
                        content
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div variants={fadeUp} className="lg:col-span-3">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-border bg-card p-6 sm:p-8"
            >
              <div className="grid gap-5">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-sm font-medium"
                  >
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={form.name}
                    onChange={handleChange("name")}
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? "name-error" : undefined}
                    className={cn(
                      inputBase,
                      errors.name ? "border-destructive" : "border-border"
                    )}
                    placeholder="Your name"
                  />
                  {errors.name ? (
                    <p id="name-error" className="mt-1.5 text-xs text-destructive">
                      {errors.name}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-medium"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={handleChange("email")}
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    className={cn(
                      inputBase,
                      errors.email ? "border-destructive" : "border-border"
                    )}
                    placeholder="you@example.com"
                  />
                  {errors.email ? (
                    <p
                      id="email-error"
                      className="mt-1.5 text-xs text-destructive"
                    >
                      {errors.email}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block text-sm font-medium"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={form.message}
                    onChange={handleChange("message")}
                    aria-invalid={!!errors.message}
                    aria-describedby={
                      errors.message ? "message-error" : undefined
                    }
                    className={cn(
                      inputBase,
                      "resize-none",
                      errors.message ? "border-destructive" : "border-border"
                    )}
                    placeholder="Tell me about your project..."
                  />
                  {errors.message ? (
                    <p
                      id="message-error"
                      className="mt-1.5 text-xs text-destructive"
                    >
                      {errors.message}
                    </p>
                  ) : null}
                </div>

                <Button
                  type="submit"
                  size="lg"
                  disabled={status === "sending"}
                  className="w-full"
                >
                  {status === "sending" ? (
                    <>
                      <Loader2 className="animate-spin" />
                      Opening your mail client...
                    </>
                  ) : status === "sent" ? (
                    <>
                      <CheckCircle2 />
                      Message ready to send
                    </>
                  ) : (
                    <>
                      <Send />
                      Send Message
                    </>
                  )}
                </Button>

                {status === "sent" ? (
                  <p
                    role="status"
                    className="text-center text-sm text-muted-foreground"
                  >
                    Your email client should have opened. If not, email me
                    directly at{" "}
                    <a
                      href={siteConfig.links.email}
                      className="font-medium text-primary hover:underline"
                    >
                      {siteConfig.email}
                    </a>
                    .
                  </p>
                ) : null}
              </div>
            </form>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
