"use client";

import { heroContent, socialLinks } from "@/data/content";
import { motion } from "framer-motion";

export function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="border-t border-border/60 py-8 text-center text-sm text-muted-foreground"
    >
      <div className="flex flex-col items-center gap-4 md:flex-row md:justify-between">
        <p>
          © {new Date().getFullYear()} {heroContent.name}. All rights reserved.
        </p>
        <div className="flex gap-4">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.url}
              target="_blank"
              rel="noreferrer"
              className="font-medium text-foreground transition hover:text-primary"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </motion.footer>
  );
}

