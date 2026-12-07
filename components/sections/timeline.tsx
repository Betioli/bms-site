// components/ui/timeline.tsx
// Adaptado do Hyperiux Vault para o projeto BMS
// Linha principal: jornada do cliente (3 etapas)
// Linha paralela: criação de conteúdo em redes sociais
"use client";

import {type CSSProperties, useLayoutEffect, useRef, useSyncExternalStore} from "react";
import gsap from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";
import {SplitText} from "gsap/SplitText";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText);
}

/* useGSAP inline — mesma implementação do Hyperiux */
function useGSAP(
  callback: () => void | (() => void),
  options?: {
    dependencies?: unknown[];
    scope?: {current: Element | null} | Element | null;
  },
) {
  const deps = options?.dependencies ?? [];
  const scope = options?.scope;
  const ctxRef = useRef<gsap.Context | null>(null);
  const cleanupRef = useRef<(() => void) | undefined>(undefined);

  useLayoutEffect(() => {
    const el = scope && typeof scope === "object" && "current" in scope ? scope.current : (scope as Element | null);
    ctxRef.current = gsap.context(() => {}, el ?? undefined);
    return () => {
      cleanupRef.current?.();
      cleanupRef.current = undefined;
      ctxRef.current?.revert();
      ctxRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useLayoutEffect(() => {
    if (!ctxRef.current) return;
    cleanupRef.current?.();
    const ret = ctxRef.current.add(callback);
    cleanupRef.current = typeof ret === "function" ? ret : undefined;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

// ---------------------------------------------------------------------------
// Tipos
// ---------------------------------------------------------------------------
const monthOrder = {
  Janeiro: 1,
  Fevereiro: 2,
  Março: 3,
  Abril: 4,
  Maio: 5,
  Junho: 6,
  Julho: 7,
  Agosto: 8,
  Setembro: 9,
  Outubro: 10,
  Novembro: 11,
  Dezembro: 12,
} as const;
type Month = keyof typeof monthOrder;

type JourneyItem = {
  id: string;
  year: string;
  month: Month;
  content: string;
};

type SplitTextInstance = InstanceType<typeof SplitText>;

export type TimelineProps = {
  title?: string;
  periodLabel?: string;
  textColor?: string;
  mutedTextColor?: string;
  activeColor?: string;
  socialColor?: string;
  backgroundColor?: string;
  imageUrl?: string;
  imageAlt?: string;
  duration?: number;
  scrollDuration?: number;
};

// ---------------------------------------------------------------------------
// Reduced motion
// ---------------------------------------------------------------------------
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeToReducedMotion(cb: () => void) {
  if (typeof window === "undefined") return () => {};
  const mql = window.matchMedia(REDUCED_MOTION_QUERY);
  mql.addEventListener("change", cb);
  return () => mql.removeEventListener("change", cb);
}
function getReducedMotionSnapshot() {
  if (typeof window === "undefined") return false;
  return window.matchMedia?.(REDUCED_MOTION_QUERY)?.matches ?? false;
}
function getServerReducedMotionSnapshot() {
  return false;
}
function usePrefersReducedMotion() {
  return useSyncExternalStore(subscribeToReducedMotion, getReducedMotionSnapshot, getServerReducedMotionSnapshot);
}

// ---------------------------------------------------------------------------
// Dados — Jornada do cliente (linha principal, topo)
// ---------------------------------------------------------------------------
const topJourneyData: JourneyItem[] = [
  {
    id: "etapa-1",
    year: "Etapa 1",
    month: "Janeiro",
    content: "Google Meu Negócio otimizado — para ser uma opção sempre que o cliente buscar pelo que você vende.",
  },
  {
    id: "etapa-2",
    year: "Etapa 2",
    month: "Março",
    content:
      "Site profissional no ar com tudo sobre o que você vende, fotos, dúvidas e depoimentos pois pessoas compram de pessoas,— Mais visitas Mais clientes.",
  },
  {
    id: "etapa-3",
    year: "Etapa 3",
    month: "Junho",
    content:
      "Tráfego pago ativo — anúncios no Google e ou no Instagram, levando o cliente certo até você, sem uma base sólida o tráfego não funciona.",
  },
];

// ---------------------------------------------------------------------------
// Dados — Redes sociais (linha paralela, base)
// ---------------------------------------------------------------------------
const bottomJourneyData: JourneyItem[] = [
  {
    id: "social-1",
    year: "Paralelo",
    month: "Fevereiro",
    content: "Identidade visual e bio otimizados — perfil que transmite confiança antes do primeiro clique.",
  },
  {
    id: "social-2",
    year: "Paralelo",
    month: "Abril",
    content: "Conteúdo estratégico — posts que educam, engajam e posicionam como referência local.",
  },
  {
    id: "social-3",
    year: "Paralelo",
    month: "Julho",
    content: "Reels e stories de resultado — vídeos curtos mostrando o antes e depois do seu negócio.",
  },
];

const allJourneyItems: JourneyItem[] = [...topJourneyData, ...bottomJourneyData].sort((a, b) => {
  return monthOrder[a.month] - monthOrder[b.month];
});

// ---------------------------------------------------------------------------
// Componente principal
// ---------------------------------------------------------------------------
export default function Timeline({
  title = "Plano idel",
  periodLabel = "Do zero ao topo",
  textColor = "#ffffff",
  mutedTextColor = "#050353",
  activeColor = "#FD0002",
  socialColor = "lime",
  backgroundColor = "#fff",
  imageUrl = "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&q=80",
  imageAlt = "Gestão de tráfego e redes sociais",
  duration,
  scrollDuration = 1.2,
}: TimelineProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const wholeSliderRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const animationDuration = duration ?? scrollDuration;
  const normalizedDuration = Math.max(0.2, animationDuration);

  const sectionStyle: CSSProperties = {color: textColor, backgroundColor};
  const activeStyle: CSSProperties = {backgroundColor: activeColor};
  const socialStyle: CSSProperties = {backgroundColor: socialColor};
  const mutedTextStyle: CSSProperties = {color: mutedTextColor};

  // ── Scroll horizontal principal ────────────────────────────────────────
  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      const isMobile = window.innerWidth < 600;
      const slidePercent = isMobile ? -57 : -65;
      const lineWidth = isMobile ? "65%" : "98%";
      const lineStart = isMobile ? "top 30%" : "top 25%";
      const slideEnd = isMobile ? "82% 50%" : "92% bottom";
      const lineEnd = isMobile ? "80% 50%" : "92% bottom";

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: slideEnd,
          scrub: true,
        },
        defaults: {ease: "none"},
      });

      tl.fromTo(wholeSliderRef.current, {xPercent: 0}, {xPercent: slidePercent});

      if (reducedMotion) {
        gsap.set(".journey-line", {width: lineWidth});
        gsap.set(".social-line", {width: lineWidth});
        return;
      }

      // Linha da jornada principal (vermelha)
      gsap.to(".journey-line", {
        width: lineWidth,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: lineStart,
          end: lineEnd,
          scrub: true,
        },
      });

      // Linha de redes sociais (cinza escuro) — começa ligeiramente depois
      gsap.to(".social-line", {
        width: lineWidth,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: isMobile ? "top 35%" : "top 30%",
          end: lineEnd,
          scrub: true,
        },
      });
    },
    {dependencies: [reducedMotion], scope: sectionRef},
  );

  // ── Animação por item ──────────────────────────────────────────────────
  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      const items = allJourneyItems;

      if (reducedMotion) {
        items.forEach((item) => {
          gsap.set(`.jl-${item.id}`, {scaleY: 1});
          gsap.set(`.jd-${item.id}`, {scale: 1});
          gsap.set(`.title-${item.id}`, {opacity: 1, clearProps: "transform"});
          gsap.set(`.description-${item.id}`, {opacity: 1, clearProps: "transform"});
        });
        return;
      }

      items.forEach((item) => {
        gsap.set(`.jl-${item.id}`, {scaleY: 0, transformOrigin: "bottom bottom"});
        gsap.set(`.jd-${item.id}`, {scale: 0});
        gsap.set(`.title-${item.id}`, {opacity: 1});
        gsap.set(`.description-${item.id}`, {opacity: 1});
      });

      const titleSplits: Partial<Record<string, SplitTextInstance>> = {};
      const descriptionSplits: Partial<Record<string, SplitTextInstance>> = {};

      items.forEach((item) => {
        titleSplits[item.id] = new SplitText(`.title-${item.id}`, {
          type: "chars, words, lines",
          mask: "lines",
        });
        descriptionSplits[item.id] = new SplitText(`.description-${item.id}`, {
          type: "chars, words, lines",
          mask: "lines",
        });
      });

      const createItemTimeline = (item: JourneyItem, startPos: number, endPos: number) => {
        const lineSelector = `.jl-${item.id}`;
        const dotSelector = `.jd-${item.id}`;
        const titleLines = titleSplits[item.id]?.lines || [];
        const descriptionLines = descriptionSplits[item.id]?.lines || [];

        const isTop = topJourneyData.some((t) => t.id === item.id);

        if (!isTop) {
          gsap.set(lineSelector, {transformOrigin: "top top"});
        }

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: `${startPos}% 30%`,
            end: `${endPos}% 50%`,
            scrub: true,
          },
        });

        timeline
          .to(lineSelector, {scaleY: 1, duration: normalizedDuration * 0.4})
          .to(dotSelector, {scale: 1, duration: normalizedDuration * 0.4}, "<")
          .fromTo(
            titleLines,
            {y: 100},
            {
              y: 0,
              delay: -0.8 * normalizedDuration,
              duration: normalizedDuration,
              stagger: 0.02,
              ease: "power2.out",
            },
          )
          .fromTo(
            descriptionLines,
            {y: 100},
            {
              y: 0,
              duration: normalizedDuration,
              stagger: 0.02,
              ease: "power2.out",
            },
            "<",
          );

        return timeline;
      };

      const positions: ReadonlyArray<readonly [number, number]> =
        window.innerWidth < 600
          ? [
              [22, 32],
              [28, 38],
              [36, 46],
              [45, 55],
              [52, 62],
              [60, 70],
            ]
          : [
              [6, 26],
              [16, 36],
              [26, 46],
              [35, 55],
              [45, 65],
              [55, 75],
            ];

      items.forEach((item, index) => {
        const [startPos, endPos] = positions[index];
        createItemTimeline(item, startPos, endPos);
      });

      const handleResize = () => {
        ScrollTrigger.refresh();
      };
      window.addEventListener("resize", handleResize);

      return () => {
        Object.values(titleSplits).forEach((s) => s?.revert?.());
        Object.values(descriptionSplits).forEach((s) => s?.revert?.());
        window.removeEventListener("resize", handleResize);
      };
    },
    {dependencies: [normalizedDuration, reducedMotion], scope: sectionRef},
  );

  return (
    <section
      ref={sectionRef}
      id="jornada"
      className="h-[200vw] max-[600px]:h-[400vh] w-full overflow-x-clip relative"
      style={sectionStyle}>
      {/* Filtro SVG granulado — pincel spray */}
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <defs>
          <filter id="paint-grain" x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={3} seed={12} result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="3.2" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
      </svg>

      <div className="h-screen w-full sticky top-[0%] pt-[10%] overflow-hidden max-[600px]:top-[5%]">
        <div
          ref={wholeSliderRef}
          className="mr-[2vw] flex h-[30vw] w-[240vw] items-center gap-[5vw] px-[5vw] max-[600px]:h-[80vh] max-[600px]:w-[800vw] max-[600px]:px-[7vw]">
          {/* ── Imagem lateral ───────────────────────────────────────────── */}
          <div className="h-full w-[30vw] overflow-hidden rounded-[1vw] flex-shrink-0 max-[600px]:h-[65vw] max-[600px]:w-[85vw] max-[600px]:rounded-[5vw]">
            <img src={imageUrl} alt={imageAlt} draggable={false} className="h-full w-full object-cover" />
          </div>

          {/* ── Área de timeline ─────────────────────────────────────────── */}
          <div className="relative h-full w-full">
            {/* ── Linha da jornada principal (vermelha, centro) ───────────── */}
            <div className="w-full absolute left-0 top-[49%] translate-y-[-50%] flex items-center h-fit">
              <div
                className="h-[1.3vw] max-[600px]:h-[3.5vw] max-[600px]:w-[3.5vw] w-[1.3vw] rounded-full flex-shrink-0"
                style={{...activeStyle, filter: "url(#paint-grain)"}}
              />
              <div
                className="h-[6px] w-[0%] rounded-full journey-line"
                style={{...activeStyle, filter: "url(#paint-grain)"}}
              />
              <div
                className="h-[1.3vw] max-[600px]:h-[3.5vw] max-[600px]:w-[3.5vw] w-[1.3vw] rounded-full flex-shrink-0"
                style={{...activeStyle, filter: "url(#paint-grain)"}}
              />
            </div>

            {/* ── Linha de redes sociais (cinza, abaixo da linha central) ── */}
            {/* Fica 8vw abaixo da linha principal */}
            <div className="w-full absolute left-0 top-[49%] translate-y-[300%] flex items-center h-fit max-[600px]:translate-y-[200%]">
              <div
                className="h-[1.1vw] max-[600px]:h-[3vw] max-[600px]:w-[3vw] w-[1.1vw] rounded-full flex-shrink-0 opacity-80"
                style={{...socialStyle, filter: "url(#paint-grain)"}}
              />
              <div
                className="h-[6px] w-[0%] rounded-full social-line opacity-80"
                style={{...socialStyle, filter: "url(#paint-grain)"}}
              />
              {/* Label da linha social */}
              <span
                className="ml-[1vw] text-[.9vw] max-[600px]:text-[2.5vw] whitespace-nowrap opacity-50 font-[var(--font-chillax)] tracking-widest uppercase"
                style={{color: socialColor}}>
                Redes sociais
              </span>
            </div>

            {/* ── Metade superior: título + etapas da jornada ─────────────── */}
            <div className="flex h-1/2 w-full items-center justify-start gap-[.5vw]">
              {/* Título */}
              <div className="h-full w-[20%] pt-[2vw] max-[600px]:h-fit max-[600px]:pt-[5vw]">
                <h2
                  className="w-[65%] text-[3vw] leading-[0.95] max-[600px]:text-[8.5vw]"
                  style={{fontFamily: "var(--font-familjen)"}}>
                  {title}
                </h2>
              </div>

              {/* Itens topo */}
              <div className="w-full flex h-full gap-x-[15vw] max-[600px]:gap-x-[40vw]">
                {topJourneyData.map((item) => (
                  <div
                    key={`top-${item.id}`}
                    className="relative h-full w-[30vw] px-[3vw] max-[600px]:flex max-[600px]:w-[70vw] max-[600px]:flex-col max-[600px]:px-[7vw]">
                    {/* Haste vertical + ponto */}
                    <div className="w-full absolute left-0 bottom-0 top-0 h-full">
                      <div
                        className={`size-[1.3vw] max-[600px]:size-[3.5vw] translate-x-[-50%] relative aspect-square rounded-full jd-${item.id}`}
                        style={{...activeStyle, filter: "url(#paint-grain)"}}
                      />
                      <div className={`h-[94%] w-[3px] origin-bottom rounded-full jl-${item.id}`} style={activeStyle} />
                    </div>

                    {/* Texto */}
                    <div className="mt-[-1vw] space-y-[1vw] max-[600px]:mt-[-2vw]">
                      <h4
                        className={`title-${item.id} text-[2.5vw] leading-none max-[600px]:text-[6.4vw]`}
                        style={{fontFamily: "var(--font-familjen)"}}>
                        {item.year}
                      </h4>
                      <p
                        className={`description-${item.id} w-[90%] text-[1.5vw] leading-[1.15] max-[600px]:w-[90%] max-[600px]:text-[4.8vw]`}
                        style={{...mutedTextStyle, fontFamily: "var(--font-chillax)"}}>
                        {item.content}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* ── Metade inferior: período + redes sociais ─────────────────── */}
            <div className="h-1/2 flex items-center justify-start w-full">
              {/* Label período */}
              <div className="w-[34%] pt-[2vw] max-[600px]:pt-[5vw] max-[600px]:w-[30%] h-full">
                <p
                  className="text-[1.65vw] leading-none max-[600px]:text-[4.2vw]"
                  style={{...mutedTextStyle, fontFamily: "var(--font-chillax)"}}>
                  {periodLabel}
                </p>
              </div>

              {/* Itens base — redes sociais */}
              <div className="w-full flex h-full gap-x-[20vw] ml-[7vw] max-[600px]:gap-x-[40vw] max-[600px]:ml-[7vw]">
                {bottomJourneyData.map((item) => (
                  <div
                    key={`bottom-${item.id}`}
                    className="relative h-full w-[25vw] px-[3vw] max-[600px]:w-[70vw] max-[600px]:px-[7vw]">
                    {/* Haste + ponto (cinza, menores) */}
                    <div className="w-full absolute left-0 bottom-[-1%] h-full">
                      <div
                        className={`h-[94%] origin-top w-[3px] rounded-full max-[600px]:h-full jl-${item.id} opacity-80`}
                        style={socialStyle}
                      />
                      <div
                        className={`size-[1.1vw] max-[600px]:size-[3vw] translate-x-[-50%] relative w-auto aspect-square rounded-full jd-${item.id} opacity-80`}
                        style={{...socialStyle, filter: "url(#paint-grain)"}}
                      />
                    </div>

                    {/* Texto */}
                    <div className="flex h-full w-full flex-col justify-end space-y-[1vw]">
                      <h4
                        className={`title-${item.id} text-[2vw] leading-none max-[600px]:text-[5.5vw] opacity-80`}
                        style={{fontFamily: "var(--font-familjen)", color: socialColor}}>
                        {item.year}
                      </h4>
                      <p
                        className={`description-${item.id} w-[90%] text-[1.3vw] leading-[1.15] max-[600px]:w-[90%] max-[600px]:text-[4.2vw] opacity-70`}
                        style={{color: mutedTextColor, fontFamily: "var(--font-chillax)"}}>
                        {item.content}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
