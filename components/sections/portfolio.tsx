"use client";

import {motion, useReducedMotion} from "framer-motion";
import type {HTMLMotionProps} from "framer-motion";
import {PortfolioCard, type Project} from "@/components/ui/portfolio-card";
import {ScrambleLinkButton} from "@/components/ui/scramble-link-button";
import {WHATSAPP_URL} from "@/lib/constants";

/* ── Tipo auxiliar para objetos de animação condicionais ─────────────── */
type DivAnim = Pick<HTMLMotionProps<"div">, "initial" | "whileInView" | "viewport" | "transition" | "variants">;

/* ── CSS do glow — injetado uma vez, aplica a todos [data-glow-portfolio] */
const GLOW_CSS = `
  [data-glow-portfolio]::before,
  [data-glow-portfolio]::after {
    pointer-events: none;
    content: "";
    position: absolute;
    inset: calc(var(--border-size) * -1);
    border: var(--border-size) solid transparent;
    border-radius: calc(var(--radius) * 1px);
    background-attachment: fixed;
    background-size:
      calc(100% + (2 * var(--border-size)))
      calc(100% + (2 * var(--border-size)));
    background-repeat: no-repeat;
    background-position: 50% 50%;
    mask:
      linear-gradient(transparent, transparent),
      linear-gradient(white, white);
    mask-clip: padding-box, border-box;
    mask-composite: intersect;
  }
  [data-glow-portfolio]::before {
    background-image: radial-gradient(
      calc(var(--spotlight-size) * .75) calc(var(--spotlight-size) * .75) at
      calc(var(--x, 0) * 1px) calc(var(--y, 0) * 1px),
      hsl(var(--hue, 0) 100% 50% / var(--border-spot-opacity, 1)),
      transparent 100%
    );
    filter: brightness(2);
  }
  [data-glow-portfolio]::after {
    background-image: radial-gradient(
      calc(var(--spotlight-size) * .5) calc(var(--spotlight-size) * .5) at
      calc(var(--x, 0) * 1px) calc(var(--y, 0) * 1px),
      hsl(0 100% 100% / var(--border-light-opacity, 1)),
      transparent 100%
    );
  }
  [data-glow-portfolio] [data-glow-inner] {
    position: absolute;
    inset: 0;
    will-change: filter;
    opacity: var(--outer, 1);
    border-radius: calc(var(--radius) * 1px);
    filter: blur(calc(var(--border-size) * 10));
    background: none;
    pointer-events: none;
    border: none;
  }
  [data-glow-portfolio] > [data-glow-inner]::before {
    content: "";
    pointer-events: none;
    position: absolute;
    inset: -10px;
    border: 10px solid transparent;
    border-radius: calc(var(--radius) * 1px);
    background-attachment: fixed;
    background-size: calc(100% + 20px) calc(100% + 20px);
    background-repeat: no-repeat;
    background-position: 50% 50%;
    mask:
      linear-gradient(transparent, transparent),
      linear-gradient(white, white);
    mask-clip: padding-box, border-box;
    mask-composite: intersect;
    background-image: radial-gradient(
      calc(var(--spotlight-size) * .75) calc(var(--spotlight-size) * .75) at
      calc(var(--x, 0) * 1px) calc(var(--y, 0) * 1px),
      hsl(var(--hue, 0) 100% 50% / 1),
      transparent 100%
    );
    filter: brightness(2);
  }
`;

/* ── Dados dos projetos ──────────────────────────────────────────────── */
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

/* ── Componente ──────────────────────────────────────────────────────── */
export function PortfolioSection() {
  const shouldReduce = useReducedMotion();

  // Com prefers-reduced-motion: sem movimento, elementos visíveis desde o início
  const headerAnim: DivAnim = shouldReduce
    ? {}
    : {
        initial: {opacity: 0, y: 20},
        whileInView: {opacity: 1, y: 0},
        viewport: {once: true, amount: 0.3},
        transition: {duration: 0.6, ease: "easeOut"},
      };

  const containerAnim: DivAnim = shouldReduce
    ? {}
    : {
        initial: "hidden",
        whileInView: "show",
        viewport: {once: true, amount: 0.1},
        variants: {
          hidden: {},
          show: {transition: {staggerChildren: 0.08}},
        },
      };

  const cardAnim: DivAnim = shouldReduce
    ? {}
    : {
        variants: {
          hidden: {opacity: 0, y: 24},
          show: {
            opacity: 1,
            y: 0,
            transition: {duration: 0.5, ease: "easeOut"},
          },
        },
      };

  return (
    <>
      {/* Estilos do glow — injetados uma vez na seção */}
      <style dangerouslySetInnerHTML={{__html: GLOW_CSS}} />

      <section id="portfolio" className="bg-[#101319] px-4 py-24 md:py-32" aria-label="Portfólio de projetos">
        <div className="mx-auto max-w-6xl">
          {/* ── Cabeçalho ─────────────────────────────────────────── */}
          <motion.div className="mb-12 flex flex-col gap-3" {...headerAnim}>
            <span className="text-xs uppercase tracking-widest text-[#7A8CA9]" style={{fontFamily: "var(--font-body)"}}>
              Trabalhos
            </span>
            <h2 className="text-3xl font-bold text-white md:text-5xl" style={{fontFamily: "var(--font-heading)"}}>
              Sites que construímos
            </h2>
            <p className="max-w-xl text-base text-[#474F61]" style={{fontFamily: "var(--font-body)"}}>
              Cada projeto entregue com domínio, hospedagem e rastreamento configurados.
            </p>
          </motion.div>

          {/* ── Grid ──────────────────────────────────────────────── */}
          {/*
            items-start: cada card mantém seu próprio aspect ratio.
            Montabox: aspect-video + lg:col-span-2 (destaque no desktop).
            Demais: aspect-[3/4].
          */}
          <motion.div className="grid grid-cols-1 items-start gap-6 sm:grid-cols-2 lg:grid-cols-3" {...containerAnim}>
            {/* Montabox — destaque */}
            <motion.div className="w-full aspect-video lg:col-span-2" {...cardAnim}>
              <PortfolioCard
                project={PROJECTS[0]}
                className="h-full"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 66vw"
              />
            </motion.div>

            {/* Clínica Inove */}
            <motion.div className="w-full aspect-[3/4]" {...cardAnim}>
              <PortfolioCard project={PROJECTS[1]} className="h-full" />
            </motion.div>

            {/* Kibox */}
            <motion.div className="w-full aspect-[3/4]" {...cardAnim}>
              <PortfolioCard project={PROJECTS[2]} className="h-full" />
            </motion.div>

            {/* Alyara */}
            <motion.div className="w-full aspect-[3/4]" {...cardAnim}>
              <PortfolioCard project={PROJECTS[3]} className="h-full" />
            </motion.div>

            {/* Bom Jesus Gás */}
            <motion.div className="w-full aspect-[3/4]" {...cardAnim}>
              <PortfolioCard project={PROJECTS[4]} className="h-full" />
            </motion.div>
          </motion.div>

          {/* ── CTA ───────────────────────────────────────────────── */}
          <div className="mt-10 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
            <p className="text-sm text-[#474F61]" style={{fontFamily: "var(--font-body)"}}>
              Quer ver o seu negócio aqui?
            </p>
            <ScrambleLinkButton
              btnText="Falar com a BMS"
              href={WHATSAPP_URL}
              hoverColor="#FFFFFF"
              showArrow
              data-track="whatsapp_click"
              data-location="portfolio"
            />
          </div>
        </div>
      </section>
    </>
  );
}

export default PortfolioSection;
