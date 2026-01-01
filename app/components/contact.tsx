"use client";

import { contactInfo, socialLinks } from "@/data/content";
import { motion } from "framer-motion";
import { Check, Github, Linkedin, Send, X } from "lucide-react";
import { useEffect, useState } from "react";
import { SectionHeading } from "./section-heading";

type FormStatus =
  | { state: "idle" }
  | { state: "loading" }
  | { state: "success"; message: string }
  | { state: "error"; message: string };

const socialIconMap = {
  LinkedIn: Linkedin,
  GitHub: Github,
};

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<FormStatus>({ state: "idle" });
  const [toast, setToast] = useState<
    { type: "success" | "error"; message: string } | null
  >(null);
  const socialOnly = socialLinks.filter(
    (link) => socialIconMap[link.label as keyof typeof socialIconMap],
  );

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus({ state: "loading" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.message ?? "Unable to send message.");
      }
      setForm({ name: "", email: "", message: "" });
      setStatus({ state: "idle" });
      setToast({
        type: "success",
        message: "Thanks! I’ve got your note and will reply soon.",
      });
    } catch (error) {
      setStatus({ state: "idle" });
      setToast({
        type: "error",
        message:
          error instanceof Error
            ? error.message
            : "Something went wrong. Please try again later.",
      });
    }
  }

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 4000);
    return () => clearTimeout(timer);
  }, [toast]);

  return (
    <section id="contact" className="scroll-mt-24 py-16">
      <SectionHeading
        kicker="Collaborate"
        title="Let’s Build Together"
        subtitle="Send a quick note or reach out via email for opportunities."
      />
      <div className="mt-10 grid gap-8 md:grid-cols-[1.2fr,0.8fr]">
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.4 }}
          className="space-y-4 rounded-3xl border border-border/60 bg-card/70 p-8 shadow-lg shadow-primary/10"
        >
          <div>
            <label className="text-sm font-medium text-foreground">
              Name
              <input
                name="name"
                value={form.name}
                onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                required
                className="mt-2 w-full rounded-2xl border border-border/60 bg-background px-4 py-3 text-sm text-foreground outline-none transition focus:border-primary"
              />
            </label>
          </div>
          <div>
            <label className="text-sm font-medium text-foreground">
              Email
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                required
                className="mt-2 w-full rounded-2xl border border-border/60 bg-background px-4 py-3 text-sm text-foreground outline-none transition focus:border-primary"
              />
            </label>
          </div>
          <div>
            <label className="text-sm font-medium text-foreground">
              Message
              <textarea
                name="message"
                rows={5}
                value={form.message}
                onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
                required
                className="mt-2 w-full rounded-2xl border border-border/60 bg-background px-4 py-3 text-sm text-foreground outline-none transition focus:border-primary"
              />
            </label>
          </div>
          <button
            type="submit"
            disabled={status.state === "loading"}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-base font-semibold text-primary-foreground shadow-lg shadow-primary/40 transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {status.state === "loading" ? "Sending..." : "Send Message"}
            <Send className="h-4 w-4" />
          </button>
        </motion.form>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="rounded-3xl border border-border/60 bg-gradient-to-br from-primary/10 to-secondary/10 p-8 shadow-lg shadow-primary/10"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.4em] text-primary">
            Contact Info
          </p>
          <ul className="mt-6 space-y-5 text-sm text-muted-foreground">
            <li>
              <p className="text-xs uppercase tracking-[0.4em]">Email</p>
              <a href={`mailto:${contactInfo.email}`} className="text-base text-foreground">
                {contactInfo.email}
              </a>
            </li>
            <li>
              <p className="text-xs uppercase tracking-[0.4em]">Phone</p>
              <a href={`tel:${contactInfo.phone}`} className="text-base text-foreground">
                {contactInfo.phone}
              </a>
            </li>
            <li>
              <p className="text-xs uppercase tracking-[0.4em]">Location</p>
              <p className="text-base text-foreground">{contactInfo.location}</p>
            </li>
            {socialOnly.length ? (
              <li>
                <p className="text-xs uppercase tracking-[0.4em]">Social</p>
                <div className="mt-3 flex gap-4">
                  {socialOnly.map((link) => {
                    const Icon =
                      socialIconMap[link.label as keyof typeof socialIconMap];
                    if (!Icon) return null;
                    return (
                      <a
                        key={link.label}
                        href={link.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-primary/40 bg-card/80 text-primary transition hover:-translate-y-0.5 hover:bg-primary/10"
                      >
                        <span className="sr-only">{link.label}</span>
                        <Icon className="h-5 w-5" />
                      </a>
                    );
                  })}
                </div>
              </li>
            ) : null}
          </ul>
        </motion.div>
      </div>
      {toast ? (
        <div className="pointer-events-auto fixed bottom-6 right-6 z-50 flex flex-col gap-3">
          <div
            role="status"
            className={`flex w-72 items-center justify-between rounded-2xl border px-4 py-3 text-sm shadow-lg ${
              toast.type === "success"
                ? "border-emerald-200 bg-emerald-50/90 text-emerald-900"
                : "border-red-200 bg-red-50/90 text-red-900"
            }`}
          >
            <div className="flex items-center gap-3">
              <span
                className={`inline-flex h-8 w-8 items-center justify-center rounded-full ${
                  toast.type === "success" ? "bg-emerald-100" : "bg-red-100"
                }`}
              >
                {toast.type === "success" ? (
                  <Check className="h-4 w-4" />
                ) : (
                  <X className="h-4 w-4" />
                )}
              </span>
              <p>{toast.message}</p>
            </div>
            <button
              aria-label="Dismiss notification"
              onClick={() => setToast(null)}
              className="rounded-full p-1 text-muted-foreground transition hover:bg-muted"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      ) : null}
    </section>
  );
}
