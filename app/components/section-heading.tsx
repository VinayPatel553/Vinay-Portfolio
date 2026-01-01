"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

type SectionHeadingProps = {
  id?: string;
  kicker?: ReactNode;
  title: string;
  subtitle?: string;
};

export function SectionHeading({
  kicker,
  title,
  subtitle,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.4 }}
      className="space-y-2 text-center md:text-left"
    >
      {kicker ? (
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary/80">
          {kicker}
        </p>
      ) : null}
      <h2 className="text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
        {title}
      </h2>
      {subtitle ? (
        <p className="text-base text-muted-foreground md:text-lg">{subtitle}</p>
      ) : null}
    </motion.div>
  );
}

