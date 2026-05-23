"use client";

import { motion } from "framer-motion";
import Scene from "./Scene";
import { easeOutExpo, fadeIn, fadeUp, staggerContainer } from "@/lib/motion";

export default function Hero() {
  return (
    <section className="relative flex min-h-[100dvh] flex-col justify-end overflow-hidden">
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_65%_45%_at_50%_35%,rgba(212,184,122,0.07),transparent_72%)]" />
        {/* 3D deferred — placeholder paints first for LCP */}
        <Scene className="absolute inset-0 h-full w-full opacity-95 [content-visibility:auto]" />
      </div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="content-wrap relative z-10 flex flex-1 flex-col justify-between px-[var(--gutter)] pb-20 pt-36 md:pb-28 md:pt-44 lg:pt-52"
      >
        <motion.div variants={fadeIn} custom={0.5} className="flex items-center gap-4">
          <span className="h-px w-12 bg-gradient-to-r from-accent/70 to-transparent" />
          <span className="section-label">One of One · Est. 2024</span>
        </motion.div>

        <div className="mt-auto max-w-5xl pt-16 md:pt-24">
          <motion.h1
            variants={fadeUp}
            custom={0.15}
            className="display-xl text-[clamp(3rem,11vw,8.25rem)] text-foreground"
          >
            <span className="block">Garments</span>
            <span className="block text-muted-soft/90">without</span>
            <span className="block">
              <span className="italic text-foreground/95">compromise</span>
              <span className="text-accent">.</span>
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            custom={0.35}
            className="text-balance body-lg mt-10 max-w-lg md:mt-14"
          >
            SCEC crafts singular pieces — each cut, stitched, and finished by
            hand for one wearer. No seasons. No surplus. Only permanence.
          </motion.p>

          <motion.div
            variants={fadeUp}
            custom={0.5}
            className="mt-12 flex flex-wrap items-center gap-8 md:mt-16 md:gap-12"
          >
            <motion.a
              href="#featured"
              whileHover={{ scale: 1.015 }}
              whileTap={{ scale: 0.99 }}
              transition={{ duration: 0.6, ease: easeOutExpo }}
              className="btn-primary group"
            >
              View collection
              <span className="transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1">
                →
              </span>
            </motion.a>
            <a href="#craft" className="btn-ghost">
              The craft
            </a>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1.6, ease: easeOutExpo }}
        className="relative z-10 flex justify-center pb-10 md:pb-14"
      >
        <div className="flex flex-col items-center gap-4">
          <span className="eyebrow">Scroll</span>
          <motion.span
            animate={{ y: [0, 10, 0], opacity: [0.5, 1, 0.5] }}
            transition={{
              duration: 2.8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="block h-10 w-px bg-gradient-to-b from-accent/90 via-accent/40 to-transparent"
          />
        </div>
      </motion.div>
    </section>
  );
}
