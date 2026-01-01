"use client";

import { skills } from "@/data/content";
import { motion } from "framer-motion";
import { SectionHeading } from "./section-heading";

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 py-16">
      <SectionHeading
        kicker="Capabilities"
        title="Technical Skills"
        subtitle="Balancing product thinking with reliable engineering craft."
      />
      <div className="mt-12 grid gap-8 md:grid-cols-2">
        {skills.map((group) => (
          <motion.div
            key={group.category}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.4 }}
            className="rounded-3xl border border-border/60 bg-card/70 p-6 shadow-md shadow-primary/5"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.5em] text-primary/70">
              {group.category}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {group.items.map((skill) => (
                <span
                  key={skill.name}
                  className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-background/90 px-4 py-2 text-sm font-semibold text-foreground shadow-sm shadow-primary/5"
                >
                  <span>{skill.name}</span>
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

