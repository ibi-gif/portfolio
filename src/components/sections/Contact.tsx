"use client";

import { ArrowUpRightIcon } from "@/components/ui/icons";
import { phoneNumbers, profile, socialLinks, whatsapp } from "@/data/portfolio";
import { useState, type FormEvent } from "react";

type Status = "idle" | "loading" | "success" | "error";

const outbound = [
  ...socialLinks.filter((link) => link.url && link.icon !== "email"),
  ...(whatsapp.url ? [{ label: "WhatsApp", url: whatsapp.url }] : []),
];

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);

    // Honeypot: real visitors never fill this hidden field.
    if (formData.get("company")) {
      setStatus("success");
      form.reset();
      return;
    }

    const payload = {
      name: String(formData.get("name") ?? "").trim(),
      email: String(formData.get("email") ?? "").trim(),
      message: String(formData.get("message") ?? "").trim(),
    };

    if (!payload.name || !payload.email || !payload.message) {
      setStatus("error");
      setErrorMessage("Please fill in your name, email and message.");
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
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="wrap">
        <h2 id="contact-title" className="display section-title">
          Write to
          <br />
          {profile.firstName}
        </h2>

        <div className="mt-16 grid gap-14 lg:grid-cols-2 lg:gap-20">
          <dl className="space-y-8">
            <div>
              <dt className="text-foam/80">Email</dt>
              <dd className="mt-1">
                <a href={`mailto:${profile.email}`} className="link break-all text-2xl font-semibold">
                  {profile.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-foam/80">Phone</dt>
              <dd className="mt-1 flex flex-col gap-1">
                {phoneNumbers.map((phone) => (
                  <a key={phone.tel} href={`tel:${phone.tel}`} className="link self-start text-2xl font-semibold">
                    {phone.display}
                  </a>
                ))}
              </dd>
            </div>
            <div>
              <dt className="text-foam/80">Based in</dt>
              <dd className="mt-1 font-semibold">{profile.location}</dd>
            </div>
            {outbound.length > 0 && (
              <div className="flex flex-wrap gap-3 pt-2">
                {outbound.map((link) => (
                  <a
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-line"
                  >
                    {link.label}
                    <ArrowUpRightIcon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            )}
          </dl>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="self-start rounded-lg bg-foam p-6 text-harbour shadow-[0_30px_80px_#071a3d59] sm:p-8"
          >
            <input
              type="text"
              name="company"
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
              aria-hidden="true"
            />
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-sm font-semibold">Your name</span>
                <input name="name" type="text" required autoComplete="name" className="field" />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-semibold">Your email</span>
                <input name="email" type="email" required autoComplete="email" className="field" />
              </label>
            </div>
            <label className="mt-5 block">
              <span className="mb-2 block text-sm font-semibold">Message</span>
              <textarea name="message" required rows={5} className="field resize-y" />
            </label>
            <button
              type="submit"
              disabled={status === "loading"}
              className="btn mt-6 bg-harbour text-foam hover:bg-noon disabled:opacity-60"
            >
              {status === "loading" ? "Sending…" : "Send message"}
            </button>
            <p role="status" aria-live="polite" className="mt-4 min-h-6 text-sm font-medium">
              {status === "success" && (
                <span className="text-[#0f7a52]">Thanks, your message is on its way. I&apos;ll get back to you soon.</span>
              )}
              {status === "error" && <span className="text-[#b3261e]">{errorMessage}</span>}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
