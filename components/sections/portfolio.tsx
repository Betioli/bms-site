"use client";

import CurvedLensCarousel from "@/components/ui/curved-lens-carousel";
import {PORTFOLIO_SLIDES} from "@/lib/portfolio-slides";

export default function Portfolio() {
  return (
    <section id="portfolio" className="w-full">
      <CurvedLensCarousel
        slides={PORTFOLIO_SLIDES}
        label="Portfólio BMS"
        bend={0.52}
        background="#000000bd"
        ink="#ffffff"
        height="100svh"
      />
    </section>
  );
}
