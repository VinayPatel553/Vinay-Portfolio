"use client";

import { certifications } from "@/data/content";
import { motion } from "framer-motion";
import { SectionHeading } from "./section-heading";

export function Certifications() {
  return (
    <section id="certifications" className="scroll-mt-24 py-16">
      <SectionHeading
        kicker="Learning"
        title="Certifications"
        subtitle="Formal milestones that reinforce continuous learning."
      />
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {certifications.map((cert, index) => (
          <motion.div
            key={cert.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            className="rounded-2xl border border-border/60 bg-card/60 p-5 text-center shadow shadow-primary/10"
          >
            <p className="text-sm uppercase tracking-[0.4em] text-primary">
              {cert.year}
            </p>
            <h3 className="mt-4 text-lg font-semibold leading-tight">
              {cert.name}
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">{cert.issuer}</p>
            {cert.link ? (
              <a
                href={cert.link}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex items-center justify-center rounded-full border border-primary/40 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-primary transition hover:-translate-y-0.5 hover:bg-primary/10"
              >
                View Certificate
              </a>
            ) : null}
          </motion.div>
        ))}
      </div>
    </section>
  );
}

