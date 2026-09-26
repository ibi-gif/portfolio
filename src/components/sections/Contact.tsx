"use client";

import { Magnetic } from "@/components/animations/MagneticButton";
import { Reveal } from "@/components/animations/Reveal";
import { Container } from "@/components/ui/Container";
import { GithubIcon, LinkedinIcon, WhatsappIcon } from "@/components/ui/icons";
import { phoneNumbers, profile, socialLinks, whatsapp } from "@/data/portfolio";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Loader2, Mail, Phone, XCircle } from "lucide-react";
import { useState, type FormEvent } from "react";

const ICONS = { github: GithubIcon, linkedin: LinkedinIcon, email: Mail };

type Status = "idle" | "loading" | "success" | "error";

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const links = socialLinks.filter((link) => link.url);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);

    // Honeypot spam prevention — real users never fill this hidden field.
    if (formData.get("company")) {
      setStatus("success");
      form.reset();
      return;
    }

    const payload = {
      name: String(formData.get("name") ?? "").trim(),
      email: String(formData.get("email") ?? "").trim(),
      subject: String(formData.get("subject") ?? "").trim(),
      message: String(formData.get("message") ?? "").trim(),
    };

    if (!payload.name || !payload.email || !payload.message) {
      setStatus("error");
      setErrorMessage("Please fill in your name, email, and message.");
      return;
    }

    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error ?? "Something went wrong. Please try again.");
      }

      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
      setErrorMessage(err instanceof Error ? err.message : "Something went wrong.");
    }
  };

  return (
    <section id="contact" className="relative py-28 sm:py-36">
      <Container className="relative">
        <div className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 h-[400px] -translate-y-1/2 bg-accent/10 blur-[140px]" />

        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <span className="mb-4 inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-accent">
              <span className="h-px w-8 bg-accent" />
              Contact
              <span className="h-px w-8 bg-accent" />
            </span>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl md:text-6xl">
              Let&apos;s build something intelligent.
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              Have an idea, a role, or a project in mind? I&apos;d love to hear about it.
            </p>
          </Reveal>
        </div>

        <div className="mx-auto mt-14 grid max-w-4xl grid-cols-1 gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal direction="left" className="flex flex-col gap-6">
            <a
              href={`mailto:${profile.email}`}
              data-cursor-hover
              className="group flex items-center gap-4 rounded-2xl border border-border bg-surface/60 p-5 transition-colors hover:border-accent/40"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border-strong bg-surface-elevated text-accent">
                <Mail className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs text-subtle">Email</p>
                <p className="text-sm font-medium text-foreground group-hover:text-accent">
                  {profile.email}
                </p>
              </div>
            </a>

            <div className="rounded-2xl border border-border bg-surface/60 p-5">
              <p className="mb-3 text-xs text-subtle">Phone</p>
              <div className="flex flex-col gap-3">
                {phoneNumbers.map((phone) => (
                  <a
                    key={phone.tel}
                    href={`tel:${phone.tel}`}
                    data-cursor-hover
                    className="group flex items-center gap-3"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border-strong bg-surface-elevated text-accent">
                      <Phone className="h-3.5 w-3.5" />
                    </span>
                    <span className="text-sm font-medium text-foreground group-hover:text-accent">
                      {phone.display}
                    </span>
                  </a>
                ))}
              </div>
            </div>

            <a
              href={whatsapp.url}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor-hover
              className="group flex items-center gap-4 rounded-2xl border border-emerald-500/25 bg-emerald-500/[0.06] p-5 transition-colors hover:border-emerald-500/50"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
                <WhatsappIcon className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs text-subtle">WhatsApp</p>
                <p className="text-sm font-medium text-foreground group-hover:text-emerald-400">
                  Message on WhatsApp
                </p>
              </div>
            </a>

            <div className="rounded-2xl border border-border bg-surface/60 p-5">
              <p className="text-xs text-subtle">Based in</p>
              <p className="mt-1 text-sm font-medium text-foreground">{profile.location}</p>
            </div>

            {links.filter((l) => l.icon !== "email").length > 0 && (
              <div className="flex items-center gap-3">
                {links
                  .filter((l) => l.icon !== "email")
                  .map((link) => {
                    const Icon = ICONS[link.icon];
                    return (
                      <a
                        key={link.label}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={link.label}
                        data-cursor-hover
                        className="flex h-11 w-11 items-center justify-center rounded-full border border-border-strong text-muted transition-colors hover:border-accent hover:text-accent"
                      >
                        <Icon className="h-4 w-4" />
                      </a>
                    );
                  })}
              </div>
            )}
          </Reveal>

          <Reveal direction="right">
            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
              <input
                type="text"
                name="company"
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
                aria-hidden="true"
              />

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="text-xs font-medium text-muted">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    className="rounded-xl border border-border-strong bg-surface px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-accent"
                    placeholder="Your name"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="text-xs font-medium text-muted">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    className="rounded-xl border border-border-strong bg-surface px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-accent"
                    placeholder="you@example.com"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="subject" className="text-xs font-medium text-muted">
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  className="rounded-xl border border-border-strong bg-surface px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-accent"
                  placeholder="What's this about?"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-xs font-medium text-muted">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  className="resize-none rounded-xl border border-border-strong bg-surface px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-accent"
                  placeholder="Tell me a bit about what you have in mind..."
                />
              </div>

              <Magnetic className="self-start">
                <button
                  type="submit"
                  disabled={status === "loading"}
                  data-cursor-hover
                  className="inline-flex items-center gap-2 rounded-full bg-foreground px-7 py-3.5 text-sm font-medium text-background transition-colors hover:bg-accent hover:text-white disabled:opacity-60"
                >
                  {status === "loading" && <Loader2 className="h-4 w-4 animate-spin" />}
                  {status === "loading" ? "Sending..." : "Send Message"}
                </button>
              </Magnetic>

              <AnimatePresence mode="wait">
                {status === "success" && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-2 text-sm text-emerald-400"
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    Thanks — your message is on its way. I&apos;ll get back to you soon.
                  </motion.div>
                )}
                {status === "error" && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-2 text-sm text-red-400"
                  >
                    <XCircle className="h-4 w-4" />
                    {errorMessage}
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
