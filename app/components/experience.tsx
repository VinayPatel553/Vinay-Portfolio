"use client";

import { experience } from "@/data/content";
import { motion } from "framer-motion";
import { SectionHeading } from "./section-heading";

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-24 py-16">
      <SectionHeading
        kicker="Experience"
        title="Professional Journey"
        subtitle="Delivering high-quality interfaces for fast-moving teams."
      />
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {experience.map((org, orgIndex) => (
          <motion.article
            key={org.company}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.45, delay: orgIndex * 0.05 }}
            className="rounded-3xl border border-border/60 bg-card/80 p-6 shadow-xl shadow-primary/5"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.4em] text-primary/70">
                  Experience
                </p>
                <h3 className="text-2xl font-semibold">{org.company}</h3>
                <p className="text-sm text-muted-foreground">{org.location}</p>
              </div>
              <span className="rounded-full bg-muted px-3 py-1 text-xs font-semibold text-muted-foreground">
                {org.totalDuration}
              </span>
            </div>
            <div className="mt-8 space-y-8 border-l border-border/60 pl-6">
              {org.positions.map((position, idx) => (
                <div key={`${position.title}-${position.timeline}`} className="relative">
                  <span className="absolute -left-[33px] top-2 flex h-5 w-5 items-center justify-center">
                    <span className="h-2 w-2 rounded-full bg-primary" />
                  </span>
                  <p className="text-xs font-semibold uppercase tracking-[0.4em] text-muted-foreground">
                    {position.employmentType}
                  </p>
                  <h4 className="text-xl font-semibold text-foreground">{position.title}</h4>
                  <p className="text-sm text-muted-foreground">
                    {position.timeline}
                    {position.duration ? ` · ${position.duration}` : ""}
                  </p>
                  <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                    {position.achievements.map((achievement) => (
                      <li key={achievement} className="flex gap-3">
                        <span className="mt-1.5 h-2 w-2 rounded-full bg-primary/70" />
                        <span>{achievement}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 flex flex-wrap gap-2 text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-muted-foreground">
                    {position.stack.map((tech) => (
                      <span key={tech} className="rounded-full bg-muted px-3 py-1">
                        {tech}
                      </span>
                    ))}
                  </div>
                  {idx !== org.positions.length - 1 ? (
                    <div className="absolute -left-[25px] top-7 h-full w-px bg-border/80" aria-hidden />
                  ) : null}
                </div>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

