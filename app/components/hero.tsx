"use client";

import { heroContent, socialLinks } from "@/data/content";
import { motion } from "framer-motion";
import { Github, Linkedin } from "lucide-react";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";

const socialIconMap = {
  LinkedIn: Linkedin,
  GitHub: Github,
} as const;

export function Hero() {
  const roles = useMemo(() => heroContent.roles ?? [], []);
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const currentRole =
    roles.length > 0 ? roles[roleIndex % roles.length] : heroContent.title;
  const typedText = currentRole.slice(0, charIndex);

  useEffect(() => {
    if (!roles.length) return;

    const typingSpeed = isDeleting ? 35 : 120;
    const timeout = setTimeout(() => {
      setCharIndex((prev) => prev + (isDeleting ? -1 : 1));
    }, typingSpeed);

    if (!isDeleting && charIndex === currentRole.length) {
      clearTimeout(timeout);
      const pause = setTimeout(() => setIsDeleting(true), 1000);
      return () => clearTimeout(pause);
    }

    if (isDeleting && charIndex === 0) {
      clearTimeout(timeout);
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
      return;
    }

    return () => clearTimeout(timeout);
  }, [charIndex, currentRole.length, isDeleting, roles.length, roleIndex]);

  return (
    <section
      id="hero"
      className="relative flex flex-col gap-12 py-16 md:flex-row md:items-center"
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="flex-1 space-y-6"
      >
        <p className="text-sm font-semibold uppercase tracking-[0.4em] text-primary">
          Hello, I&apos;m
        </p>
        <h1 className="text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
          {heroContent.name}
        </h1>
        <p className="text-xl font-medium text-primary">
          I&apos;m{" "}
          <span className="ml-1 text-foreground">
            {typedText}
          </span>
          <span className="ml-1 inline-block h-6 w-[3px] animate-pulse rounded-sm bg-primary" />
        </p>
        <p className="max-w-2xl text-lg text-muted-foreground">
          {heroContent.tagline}
        </p>
        <div className="flex flex-wrap gap-4">
          <a
            href={heroContent.resumeUrl}
            download
            className="inline-flex items-center rounded-full bg-primary px-6 py-3 text-base font-semibold text-primary-foreground shadow-lg shadow-primary/40 transition hover:-translate-y-0.5"
          >
            {heroContent.primaryCta}
          </a>
          <a
            href="#contact"
            className="inline-flex items-center rounded-full border border-border px-6 py-3 text-base font-semibold transition hover:-translate-y-0.5 hover:border-primary hover:text-primary"
          >
            {heroContent.secondaryCta}
          </a>
        </div>
        <div className="flex gap-4">
          {socialLinks.map((link) => {
            const Icon = socialIconMap[link.label as keyof typeof socialIconMap];
            if (!Icon) return null;
            return (
              <a
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-border/70 bg-card/70 text-primary transition hover:-translate-y-0.5 hover:border-primary"
              >
                <span className="sr-only">{link.label}</span>
                <Icon className="h-5 w-5" />
              </a>
            );
          })}
        </div>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="mx-auto flex max-w-sm flex-1 items-center justify-center"
      >
        <div className="relative">
          <div className="absolute inset-0 -z-10 rounded-[32px] bg-gradient-to-tr from-primary/30 to-secondary/50 blur-3xl" />
          <div className="relative overflow-hidden rounded-[32px] border border-border/60 bg-card p-4 shadow-2xl">
            <Image
              src={heroContent.image}
              alt={`${heroContent.name} portrait`}
              width={420}
              height={500}
              priority
              className="h-full w-full rounded-[24px] object-cover"
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
}