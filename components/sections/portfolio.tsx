"use client";

import CurvedLensCarousel from "@/components/ui/curved-lens-carousel";
import {RadialGlowBackground} from "@/components/ui/radial-glow-background";
import {PORTFOLIO_SLIDES} from "@/lib/portfolio-slides";

export default function Portfolio() {
  return (
    <section id="portfolio" className="w-full min-w-0 overflow-hidden">
      <RadialGlowBackground className="h-[100svh] w-full">
        <CurvedLensCarousel
          slides={PORTFOLIO_SLIDES}
          label="Projetos concluídos e protótipos"
          bend={0.52}
          background="transparent"
          ink="#ffffff"
          height="100svh"
        />
      </RadialGlowBackground>
    </section>
  );
}
