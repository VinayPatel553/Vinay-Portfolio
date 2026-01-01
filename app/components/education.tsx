"use client";

import { education } from "@/data/content";
import { motion } from "framer-motion";
import { SectionHeading } from "./section-heading";

export function Education() {
  return (
    <section id="education" className="scroll-mt-24 py-16">
      <SectionHeading
        kicker="Academics"
        title="Education Timeline"
        subtitle="Grounded in computer science fundamentals with a UX-focused outlook."
      />
      <div className="mt-12 space-y-10">
        {education.map((item, index) => (
          <motion.div
            key={`${item.school}-${item.timeline}`}
            initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className="relative rounded-3xl border border-border/60 bg-card/60 p-6 shadow-xl shadow-primary/5"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-base font-semibold text-foreground">{item.school}</p>
                <p className="text-sm text-muted-foreground">{item.location}</p>
              </div>
              <span className="inline-flex items-center rounded-full bg-muted px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">
                {item.timeline}
              </span>
            </div>
            <h3 className="mt-4 text-2xl font-semibold text-foreground">
              {item.degree}
            </h3>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-muted-foreground">
              {item.details.map((detail) => (
                <li key={detail}>{detail}</li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

