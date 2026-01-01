"use client";

import { projects } from "@/data/content";
import { Github, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";
import { SectionHeading } from "./section-heading";

const defaultLinkIcon = ExternalLink;

export function Projects() {
  return (
    <section id="projects" className="scroll-mt-24 py-16">
      <SectionHeading
        kicker="Case Studies"
        title="Highlighted Projects"
        subtitle="Applying data, design, and engineering principles to tangible outcomes."
      />
      <div className="mt-12 grid gap-8 md:grid-cols-2">
        {projects.map((project, index) => (
          <motion.article
            key={project.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            className="group flex flex-col rounded-3xl border border-border/60 bg-card/70 p-6 shadow-xl shadow-primary/10"
          >
            <div className="flex items-center justify-between text-sm text-muted-foreground">
              <span>{project.year}</span>
              <div className="flex gap-3">
                {project.links.map((link) => {
                  const isGithub = /git/i.test(link.label);
                  const Icon = isGithub ? Github : defaultLinkIcon;
                  return (
                    <a
                      key={link.label}
                      href={link.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 rounded-full border border-border/70 px-3 py-1 font-medium text-primary transition hover:-translate-y-0.5 hover:border-primary"
                    >
                      <Icon className="h-4 w-4" aria-hidden />
                      <span>{link.label}</span>
                    </a>
                  );
                })}
              </div>
            </div>
            <h3 className="mt-3 text-2xl font-semibold">{project.title}</h3>
            <p className="mt-2 flex-1 text-sm text-muted-foreground">
              {project.description}
            </p>
            <div className="mt-6 flex flex-wrap gap-2 text-xs font-semibold tracking-[0.2em] text-muted-foreground">
              {project.tech.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full bg-muted px-3 py-1 uppercase"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

