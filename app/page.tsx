"use client";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FeaturedProducts from "@/components/FeaturedProducts";
import StorySections from "@/components/StorySections";
import { SmoothScroll } from "@/components/SmoothScroll";

export default function Home() {
  return (
    <SmoothScroll>
      <div className="grain" aria-hidden />
      <div className="vignette" aria-hidden />

      <Navbar />

      <main>
        <Hero />
        <FeaturedProducts />
        <StorySections />
      </main>
    </SmoothScroll>
  );
}
