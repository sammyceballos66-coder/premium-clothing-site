"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { gsap } from "./SmoothScroll";
import { easeOutExpo, fadeUp, staggerContainer } from "@/lib/motion";

const products = [
  {
    id: "01",
    name: "Obsidian Coat",
    price: "€4,200",
    material: "Japanese double-faced wool",
    description: "Structured silhouette, horn buttons, full canvas construction.",
    gradient: "from-[#1a1a1c] via-[#2d2a28] to-[#0a0a0a]",
    span: "md:col-span-7 md:row-span-2",
    aspect: "aspect-[4/5] md:aspect-auto md:min-h-[520px]",
    featured: true,
  },
  {
    id: "02",
    name: "Veil Shirt",
    price: "€980",
    material: "Sea island cotton",
    description: "Featherweight hand-roll hem, mother-of-pearl closure.",
    gradient: "from-[#2a2826] via-[#3d3834] to-[#141210]",
    span: "md:col-span-5",
    aspect: "aspect-[5/4]",
    featured: false,
  },
  {
    id: "03",
    name: "Line Trousers",
    price: "€1,450",
    material: "Italian gabardine",
    description: "Clean break, hand-finished inseam, custom waistband.",
    gradient: "from-[#1c1c1e] via-[#252320] to-[#080808]",
    span: "md:col-span-5",
    aspect: "aspect-[5/4]",
    featured: false,
  },
  {
    id: "04",
    name: "Nocturne Vest",
    price: "€1,890",
    material: "Cashmere-silk blend",
    description: "Quilted interior, silk lining, signature SCEC clasp.",
    gradient: "from-[#23201c] via-[#1a1816] to-[#050505]",
    span: "md:col-span-7",
    aspect: "aspect-[16/9] md:aspect-[21/9]",
    featured: false,
  },
];

function ProductVisual({
  gradient,
  name,
}: {
  gradient: string;
  name: string;
}) {
  return (
    <div
      className={`relative h-full w-full overflow-hidden bg-gradient-to-br ${gradient}`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_30%_20%,rgba(212,184,122,0.12),transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_80%_90%,rgba(0,0,0,0.5),transparent_50%)]" />
      <div
        className="absolute inset-0 opacity-[0.06] mix-blend-overlay"
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, transparent, transparent 2px, rgba(255,255,255,0.03) 2px, rgba(255,255,255,0.03) 3px)",
        }}
        aria-hidden
      />
      <div className="absolute inset-0 flex items-end justify-start p-8 md:p-10">
        <span className="eyebrow text-foreground/20">{name}</span>
      </div>
    </div>
  );
}

export default function FeaturedProducts() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const cards = section.querySelectorAll("[data-product-card]");
      cards.forEach((card) => {
        const image = card.querySelector("[data-product-image]");
        if (!image) return;

        gsap.fromTo(
          image,
          { scale: 1.08 },
          {
            scale: 1,
            duration: 1.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: "top 88%",
              toggleActions: "play none none reverse",
            },
          },
        );
      });

      gsap.fromTo(
        section.querySelectorAll("[data-reveal]"),
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.5,
          stagger: 0.09,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: "top 78%",
            toggleActions: "play none none reverse",
          },
        },
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="featured"
      ref={sectionRef}
      className="section-shell-lg border-t border-border"
    >
      <div className="content-wrap">
        <div className="mb-16 flex flex-col gap-8 md:mb-24 md:flex-row md:items-end md:justify-between md:gap-16">
          <div className="max-w-2xl">
            <p data-reveal className="section-label mb-8">
              Featured
            </p>
            <h2
              data-reveal
              className="display-lg text-[clamp(2.25rem,5vw,4rem)] text-foreground"
            >
              Pieces of{" "}
              <span className="italic text-muted-soft">exception</span>
            </h2>
          </div>
          <p
            data-reveal
            className="body-md max-w-sm md:text-right"
          >
            A curated selection from recent commissions — each available by
            appointment only.
          </p>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 gap-5 md:grid-cols-12 md:gap-6"
        >
          {products.map((product) => (
            <motion.article
              key={product.id}
              data-product-card
              variants={fadeUp}
              className={`card-shine group relative flex flex-col overflow-hidden rounded-sm border border-border bg-surface-elevated transition-[border-color,box-shadow] duration-700 hover:border-border-strong hover:shadow-[0_24px_80px_rgba(0,0,0,0.45)] ${product.span}`}
            >
              <div
                data-product-image
                className={`relative overflow-hidden ${product.aspect} ${product.featured ? "flex-1" : ""}`}
              >
                <ProductVisual
                  gradient={product.gradient}
                  name={product.name}
                />
                <div className="absolute inset-0 bg-background/0 transition-colors duration-700 group-hover:bg-background/10" />

                {product.featured && (
                  <span className="absolute top-6 left-6 md:top-8 md:left-8 rounded-full border border-accent/30 bg-background/40 px-4 py-1.5 text-[0.55rem] tracking-[0.35em] text-accent uppercase backdrop-blur-md">
                    Signature
                  </span>
                )}
              </div>

              <div className="flex flex-1 flex-col justify-between gap-6 p-7 md:p-9">
                <div>
                  <div className="mb-4 flex items-center justify-between gap-4">
                    <span className="font-mono text-[0.65rem] tracking-[0.2em] text-accent">
                      {product.id}
                    </span>
                    <span className="eyebrow text-foreground/80">
                      {product.price}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl font-light tracking-tight text-foreground transition-colors duration-500 group-hover:text-accent md:text-[1.75rem]">
                    {product.name}
                  </h3>
                  <p className="mt-2 text-[0.7rem] tracking-[0.12em] text-muted uppercase">
                    {product.material}
                  </p>
                  <p className="body-md mt-5 max-w-md">{product.description}</p>
                </div>

                <motion.a
                  href="#contact"
                  whileHover={{ x: 4 }}
                  transition={{ duration: 0.6, ease: easeOutExpo }}
                  className="inline-flex w-fit items-center gap-3 text-[0.625rem] font-medium tracking-[0.28em] text-foreground uppercase transition-colors duration-500 group-hover:text-accent"
                >
                  Request fitting
                  <span className="h-px w-8 bg-current transition-all duration-500 group-hover:w-12" />
                </motion.a>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
