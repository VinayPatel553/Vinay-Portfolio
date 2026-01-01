"use client";

import { aboutContent } from "@/data/content";
import { motion } from "framer-motion";
import { SectionHeading } from "./section-heading";

export function About() {
  return (
    <section id="about" className="scroll-mt-24 py-16">
      <SectionHeading kicker="Profile" title="About Me" />
      <div className="mt-10 grid gap-10 md:grid-cols-[2fr,1fr]">
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
          className="text-lg leading-relaxed text-muted-foreground"
        >
          {aboutContent.description}
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="rounded-3xl border border-border/60 bg-card/80 p-6 shadow-lg shadow-primary/5"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.4em] text-primary">
            Highlights
          </p>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
            {aboutContent.highlights.map((item) => (
              <li key={item} className="flex gap-3">
                <span className="mt-1.5 h-2 w-2 rounded-full bg-primary/70" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}

