"use client";

import { heroContent, navItems } from "@/data/content";
import { useActiveSection } from "@/hooks/use-active-section";
import { Menu, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ThemeToggle } from "./theme-toggle";

type NavLinksProps = {
  activeId: string;
  onNavigate?: () => void;
};

function NavLinks({ activeId, onNavigate }: NavLinksProps) {
  return (
    <nav className="flex flex-col gap-2 md:flex-row md:items-center md:gap-5">
      {navItems.map((item) => {
        const isActive = activeId === item.href;
        return (
          <a
            key={item.href}
            href={`#${item.href}`}
            onClick={onNavigate}
            className={`text-sm font-medium capitalize text-muted-foreground transition hover:text-primary ${
              isActive ? "text-primary" : ""
            }`}
          >
            {item.label}
          </a>
        );
      })}
    </nav>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const sectionIds = useMemo(() => navItems.map((item) => item.href), []);
  const activeId = useActiveSection(sectionIds);
  const lastY = useRef(0);

  useEffect(() => {
    function handleScroll() {
      const currentY = window.scrollY;
      setScrolled(currentY > 12);
      
      // Determine scroll direction
      const isScrollingDown = currentY > lastY.current;
      const scrollDifference = Math.abs(currentY - lastY.current);
      
      // Hide when scrolling down past 160px
      // Show when scrolling up (with a minimum scroll distance to avoid flickering)
      if (currentY > 160) {
        if (isScrollingDown && scrollDifference > 5) {
          setHidden(true);
        } else if (!isScrollingDown && scrollDifference > 5) {
          setHidden(false);
        }
      } else {
        setHidden(false);
      }
      
      lastY.current = currentY;
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const headerClasses = `sticky top-0 z-30 border-transparent backdrop-blur-xl transition-all duration-300 ${
    scrolled
      ? "bg-background/90 shadow-xl shadow-primary/10"
      : "bg-background/70"
  }`;

  return (
    <motion.header
      initial={{ y: -72, opacity: 0 }}
      animate={{ y: hidden ? -96 : 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className={headerClasses}
    >
      <div className="mx-auto flex w-full max-w-6xl items-center justify-end gap-3 px-4 py-4 md:px-8">
        <div className="md:hidden">
          <ThemeToggle />
        </div>
        <button
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border/60 md:hidden"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle navigation"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      <div className="mx-auto hidden w-full max-w-4xl items-center justify-center px-4 pb-2 md:flex">
        <div
          className={`inline-flex items-center gap-3 rounded-full border border-border/60 bg-card/80 px-5 py-3 shadow-[0_18px_40px_rgba(15,15,20,0.08)] transition ${
            scrolled ? "scale-100" : "scale-95"
          }`}
        >
          <NavLinks activeId={activeId} />
          <ThemeToggle />
        </div>
      </div>
      {open ? (
        <div className="border-t border-border/60 bg-background/95 px-4 py-6 md:hidden">
          <NavLinks activeId={activeId} onNavigate={() => setOpen(false)} />
        </div>
      ) : null}
    </motion.header>
  );
}