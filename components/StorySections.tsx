"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { gsap } from "./SmoothScroll";
import { easeOutExpo } from "@/lib/motion";

const collectionPieces = [
  { num: "01", name: "Obsidian Coat", detail: "Japanese wool · horn buttons" },
  { num: "02", name: "Veil Shirt", detail: "Sea island cotton · mother of pearl" },
  { num: "03", name: "Line Trousers", detail: "Italian gabardine · hand-finished hem" },
];

export default function StorySections() {
  const craftRef = useRef<HTMLElement>(null);
  const philosophyRef = useRef<HTMLElement>(null);
  const collectionRef = useRef<HTMLElement>(null);
  const contactRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const sections = [
        craftRef.current,
        philosophyRef.current,
        collectionRef.current,
        contactRef.current,
      ].filter(Boolean);

      sections.forEach((section) => {
        if (!section) return;

        const targets = section.querySelectorAll("[data-reveal]");
        gsap.fromTo(
          targets,
          { y: 32, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.5,
            stagger: 0.1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: section,
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
          },
        );
      });

      const lines = document.querySelectorAll("[data-line-grow]");
      lines.forEach((line) => {
        gsap.fromTo(
          line,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1.6,
            ease: "power2.inOut",
            scrollTrigger: {
              trigger: line,
              start: "top 88%",
              toggleActions: "play none none reverse",
            },
          },
        );
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <>
      <section
        id="craft"
        ref={craftRef}
        className="section-shell border-t border-border"
      >
        <div className="content-wrap grid gap-20 md:grid-cols-2 md:gap-28 lg:gap-36">
          <div className="md:pt-4">
            <p data-reveal className="section-label mb-10">
              The craft
            </p>
            <h2
              data-reveal
              className="display-lg text-[clamp(2.5rem,5.5vw,4.5rem)] text-foreground"
            >
              Every stitch
              <br />
              <span className="italic text-muted-soft">has intention.</span>
            </h2>
          </div>
          <div className="flex flex-col justify-end gap-10 md:gap-12">
            <div
              data-line-grow
              className="h-px w-full origin-left bg-border"
            />
            <p data-reveal className="body-lg max-w-md">
              We source fabrics from mills with century-old traditions. Each
              pattern is drafted to your measurements, cut once, and assembled
              over weeks — never days. The result is a garment that moves with
              you and ages with grace.
            </p>
            <dl
              data-reveal
              className="grid grid-cols-3 gap-8 border-t border-border pt-12 md:gap-10 md:pt-14"
            >
              {[
                { value: "40+", label: "Hours per piece" },
                { value: "1", label: "Owner per garment" },
                { value: "0", label: "Mass production" },
              ].map((stat) => (
                <div key={stat.label}>
                  <dt className="font-display text-[clamp(2rem,4vw,3rem)] font-light text-accent">
                    {stat.value}
                  </dt>
                  <dd className="eyebrow mt-3 text-muted">
                    {stat.label}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section
        id="philosophy"
        ref={philosophyRef}
        className="section-shell-lg relative overflow-hidden bg-surface"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_15%,rgba(212,184,122,0.07),transparent_55%)]" />
        <div className="content-wrap relative">
          <p data-reveal className="section-label mb-10 text-center">
            Philosophy
          </p>
          <blockquote
            data-reveal
            className="font-display mx-auto max-w-4xl text-center text-[clamp(1.875rem,4.5vw,3.75rem)] leading-[1.15] font-light tracking-[-0.02em] text-foreground"
          >
            &ldquo;One body. One garment. One moment in time —{" "}
            <span className="italic text-muted-soft">captured in cloth.</span>
            &rdquo;
          </blockquote>
          <p
            data-reveal
            className="body-lg mx-auto mt-14 max-w-xl text-center md:mt-16"
          >
            SCEC rejects the cycle of disposable fashion. When you commission a
            piece, you receive something that cannot be replicated — because it
            was never meant to be.
          </p>
        </div>
      </section>

      <section
        id="collection"
        ref={collectionRef}
        className="section-shell border-t border-border"
      >
        <div className="content-wrap">
          <div className="mb-20 flex flex-col justify-between gap-10 md:mb-28 md:flex-row md:items-end md:gap-16">
            <div>
              <p data-reveal className="section-label mb-10">
                Archive
              </p>
              <h2
                data-reveal
                className="display-lg text-[clamp(2.25rem,4vw,3.5rem)]"
              >
                Recent commissions
              </h2>
            </div>
            <p data-reveal className="body-md max-w-xs md:text-right">
              Each piece shown has been created and delivered. New slots open
              quarterly.
            </p>
          </div>

          <ul className="divide-y divide-border">
            {collectionPieces.map((piece) => (
              <motion.li
                key={piece.num}
                data-reveal
                initial={false}
                whileHover={{ x: 6 }}
                transition={{ duration: 0.7, ease: easeOutExpo }}
                className="group flex cursor-default flex-col gap-5 py-10 md:flex-row md:items-center md:justify-between md:py-14"
              >
                <div className="flex items-baseline gap-8 md:gap-14">
                  <span className="font-mono text-[0.65rem] tracking-[0.25em] text-accent">
                    {piece.num}
                  </span>
                  <h3 className="font-display text-[clamp(1.5rem,3vw,2rem)] font-light text-foreground transition-colors duration-700 group-hover:text-accent">
                    {piece.name}
                  </h3>
                </div>
                <p className="body-md md:text-right">{piece.detail}</p>
                <span className="hidden text-accent opacity-0 transition-opacity duration-700 group-hover:opacity-100 md:block">
                  →
                </span>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>

      <section
        id="contact"
        ref={contactRef}
        className="section-shell-lg border-t border-border"
      >
        <div className="content-wrap flex flex-col items-center text-center">
          <p data-reveal className="section-label mb-10">
            Commission
          </p>
          <h2
            data-reveal
            className="display-lg text-[clamp(2.5rem,6vw,4.75rem)]"
          >
            Begin your piece.
          </h2>
          <p
            data-reveal
            className="text-balance body-lg mt-10 max-w-md md:mt-12"
          >
            Share your vision. We respond within 48 hours with availability and
            next steps for a private fitting.
          </p>
          <motion.a
            data-reveal
            href="mailto:studio@scec.com"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.99 }}
            transition={{ duration: 0.6, ease: easeOutExpo }}
            className="mt-14 inline-flex items-center gap-4 border border-accent/35 px-12 py-5 text-[0.625rem] font-medium tracking-[0.28em] text-accent uppercase transition-[background,border-color] duration-700 hover:border-accent/60 hover:bg-accent/[0.08] md:mt-16"
          >
            studio@scec.com
          </motion.a>
        </div>
      </section>

      <footer className="border-t border-border px-[var(--gutter)] py-14 md:py-16">
        <div className="content-wrap flex flex-col items-center justify-between gap-8 md:flex-row">
          <span className="eyebrow">© {new Date().getFullYear()} SCEC</span>
          <span className="eyebrow">One of One · Milano</span>
        </div>
      </footer>
    </>
  );
}
