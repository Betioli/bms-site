"use client";

import {motion, useReducedMotion} from "framer-motion";
import {WHATSAPP_URL} from "@/lib/constants";
import ScrambleLinkButton from "@/components/ui/scramble-link-button";
import {PortfolioCard, type Project} from "@/components/ui/portfolio-card";

const PROJECTS: Project[] = [
  {
    name: "Vidraçaria Montabox",
    segment: "Vidraçaria premium",
    image: "/portfolio/montabox.jpg",
    url: "https://vidracariamontabox.vercel.app",
  },
  {
    name: "Clínica Inove",
    segment: "Clínica estética",
    image: "/portfolio/clinica-inove.jpg",
    url: "https://clinicainove.github.io",
  },
  {
    name: "Vidraçaria Kibox",
    segment: "Vidraçaria",
    image: "/portfolio/kibox.jpg",
    url: "https://vidracariakibox.github.io",
  },
  {
    name: "Vidraçaria Alyara",
    segment: "Vidraçaria",
    image: "/portfolio/alyara.jpg",
    url: "https://alyaravidracaria.github.io",
  },
  {
    name: "Bom Jesus Gás",
    segment: "Distribuidora de gás",
    image: "/portfolio/bom-jesus-gas.jpg",
    url: "https://bomjesusgas.github.io",
  },
];

function FadeUpItem({
  children,
  delay,
  skip,
  viewportAmount = 0.15,
  className,
}: {
  children: React.ReactNode;
  delay: number;
  skip: boolean;
  viewportAmount?: number;
  className?: string;
}) {
  if (skip) return <div className={className}>{children}</div>;

  return (
    <motion.div
      initial={{opacity: 0, y: 24}}
      whileInView={{opacity: 1, y: 0}}
      viewport={{once: true, amount: viewportAmount}}
      transition={{
        delay,
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
      }}
      className={className}>
      {children}
    </motion.div>
  );
}

export default function PortfolioSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section id="portfolio" className="bg-[#101319] py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ── Header ── */}
        <FadeUpItem delay={0} skip={!!prefersReduced} viewportAmount={0.3} className="mb-12 text-center">
          {/* Pill label */}
          <div className="mb-4 inline-flex">
            <span
              className="rounded-full border border-[#474F61]/40 bg-[#1E242D] px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-[#7A8CA9]"
              style={{fontFamily: "var(--font-chillax), var(--font-body)"}}>
              Trabalhos
            </span>
          </div>

          <h2
            className="text-3xl font-bold text-white md:text-5xl"
            style={{fontFamily: "var(--font-familjen), var(--font-heading)"}}>
            Sites que construímos
          </h2>
          <p className="mt-4 text-base text-[#474F61]" style={{fontFamily: "var(--font-chillax), var(--font-body)"}}>
            Cada projeto entregue com domínio, hospedagem e rastreamento configurados.
          </p>
        </FadeUpItem>

        {/* ── Grid ── */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project, index) => {
            /* Montabox (index 0) gets span-2 on desktop with aspect-video */
            const isFeatured = index === 0;
            return (
              <FadeUpItem
                key={project.name}
                delay={index * 0.08}
                skip={!!prefersReduced}
                className={isFeatured ? "lg:col-span-2 lg:h-full" : ""}>
                <PortfolioCard
                  project={project}
                  sizes={isFeatured ? "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 66vw" : undefined}
                  className={isFeatured ? "aspect-[3/4] w-full lg:aspect-video lg:h-full" : "aspect-[3/4] w-full"}
                />
              </FadeUpItem>
            );
          })}
        </div>

        {/* ── CTA ── */}
        <FadeUpItem
          delay={PROJECTS.length * 0.08}
          skip={!!prefersReduced}
          className="mt-14 flex flex-col items-center gap-4">
          <p className="text-sm text-[#474F61]" style={{fontFamily: "var(--font-chillax), var(--font-body)"}}>
            Quer ver o seu negócio aqui?
          </p>
          <ScrambleLinkButton
            btnText="Falar com a BMS"
            href={WHATSAPP_URL}
            linkProps={{
              target: "_blank",
              rel: "noopener noreferrer",
            }}
            showArrow
            hoverColor="#FFFFFF"
            data-track="whatsapp_click"
            data-location="portfolio"
            className="min-h-[44px] justify-center rounded-full bg-[#FD0002] px-6 py-3 font-semibold text-white transition-colors hover:bg-[#B30715] hover:!text-white"
          />
        </FadeUpItem>
      </div>
    </section>
  );
}
