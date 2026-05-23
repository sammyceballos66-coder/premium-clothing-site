"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { easeOutExpo } from "@/lib/motion";

const links = [
  { label: "Craft", href: "#craft" },
  { label: "Featured", href: "#featured" },
  { label: "Philosophy", href: "#philosophy" },
  { label: "Archive", href: "#collection" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 64);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.2, delay: 0.2, ease: easeOutExpo }}
        className={`fixed inset-x-0 top-0 z-[60] transition-all duration-[800ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
          scrolled
            ? "border-b border-border bg-background/75 py-5 backdrop-blur-2xl"
            : "border-b border-transparent bg-transparent py-7 md:py-9"
        }`}
      >
        <nav className="content-wrap flex items-center justify-between px-[var(--gutter)]">
          <a
            href="#"
            className="group flex flex-col leading-none"
            aria-label="SCEC — Home"
          >
            <span className="font-display text-xl tracking-[0.28em] text-foreground md:text-2xl">
              SCEC
            </span>
          </a>

          <ul className="hidden items-center gap-12 lg:flex">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="nav-link group relative py-1 text-[0.625rem] font-medium tracking-[0.24em] text-muted uppercase transition-colors duration-500 hover:text-foreground"
                >
                  {link.label}
                  <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-accent transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:w-full" />
                </a>
              </li>
            ))}
          </ul>

          <motion.a
            href="#contact"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.6, ease: easeOutExpo }}
            className="hidden rounded-full border border-border px-6 py-3 text-[0.625rem] font-medium tracking-[0.26em] text-foreground uppercase transition-[border-color,color,background] duration-500 hover:border-accent/40 hover:bg-accent/[0.06] hover:text-accent lg:inline-block"
          >
            Commission
          </motion.a>

          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((o) => !o)}
            className="relative z-[70] flex h-11 w-11 flex-col items-center justify-center gap-1.5 lg:hidden"
          >
            <span
              className={`h-px w-6 bg-foreground transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                menuOpen ? "translate-y-[3.5px] rotate-45" : ""
              }`}
            />
            <span
              className={`h-px w-6 bg-foreground transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                menuOpen ? "-translate-y-[3.5px] -rotate-45" : ""
              }`}
            />
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: easeOutExpo }}
            className="fixed inset-0 z-[55] flex flex-col justify-center bg-background/96 px-[var(--gutter)] backdrop-blur-3xl lg:hidden"
          >
            <ul className="flex flex-col gap-10">
              {links.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 12 }}
                  transition={{
                    delay: 0.08 + i * 0.07,
                    duration: 0.8,
                    ease: easeOutExpo,
                  }}
                >
                  <a
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="font-display text-[clamp(2.5rem,8vw,3.5rem)] font-light tracking-tight text-foreground"
                  >
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <motion.a
              href="#contact"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.8, ease: easeOutExpo }}
              onClick={() => setMenuOpen(false)}
              className="mt-16 section-label"
            >
              Start a commission →
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
