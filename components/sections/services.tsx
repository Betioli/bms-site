"use client";

import {useState} from "react";
import {motion, AnimatePresence, useReducedMotion} from "framer-motion";
import {HoverSlider, HoverSliderImage, HoverSliderImageWrap, TextStaggerHover} from "@/components/ui/hover-slider";
import {ScrambleLinkButton} from "@/components/ui/scramble-link-button";
import {CursorLanternBeam} from "@/components/ui/light-beam";
import {ServicesTelemetryBackground, SERVICE_KEYS} from "@/components/ui/services-telemetry-background";
import {WHATSAPP_URL} from "@/lib/constants";

/* ── Dados dos slides ────────────────────────────────────────────────── */
const SLIDES = [
  {
    id: "slide-1",
    title: "Google Meu Negócio",
    description:
      "Seu negócio aparece quando alguém busca o que você vende perto daqui. Sem anúncio, sem custo por clique.",
    imageUrl:
      "https://cdn.21st.dev/assets/mirror/8c/8c0f960426250d158fbd13dcb4c244268f0847b8b3f2ae7788a62b9bcf6b7b02.jpg",
  },
  {
    id: "slide-2",
    title: "Site/Landing Page ",
    description:
      "Uma página que trabalha por você enquanto você dorme. Domínio, hospedagem e integração inclusos no primeiro ano.",
    imageUrl:
      "https://cdn.21st.dev/assets/mirror/93/9309cec6a1caedbe56f26432bc56830785f7f06089f66190cfebcbe65e92789b.jpg",
  },
  {
    id: "slide-3",
    title: "Tráfego Pago",
    description:
      "Campanhas no Google ou Instagram gerenciadas do início ao fim. Você define a verba, eu entrego o resultado.",
    imageUrl:
      "https://cdn.21st.dev/assets/mirror/e5/e53e3c7473052546682df15ee99f20ccf6b5413039fc6cafa1b23717237091d0.jpg",
  },
  {
    id: "slide-4",
    title: "Rastreamento (GTM + GA4)",
    description:
      "Você sabe quantas pessoas entraram no seu site essa semana? Se não, seu site está funcionando no escuro.",
    imageUrl:
      "https://cdn.21st.dev/assets/mirror/48/4875e9daf51a4045c9f1e1f3e58885d32b7f28e04a5c1471c86c135f0b1c8cd2.jpg",
  },
];

/* ── Componente ──────────────────────────────────────────────────────── */
export function ServicesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const shouldReduce = useReducedMotion();

  return (
    <section
      id="servicos"
      className="relative isolate scroll-mt-24 overflow-hidden bg-white py-12 text-black md:py-16"
      aria-label="Serviços da BMS">
      <ServicesTelemetryBackground activeService={SERVICE_KEYS[activeIndex]} tone="light" />
      <div className="relative z-10 mx-auto max-w-6xl px-4">
        {/* ── Cabeçalho ─────────────────────────────────────────── */}
        <div className="mb-12 flex flex-col gap-3">
          {/* <span className="text-xs uppercase tracking-widest text-[#7A8CA9]" style={{fontFamily: "var(--font-body)"}}>
            Serviços
          </span> */}
          <h2 className="text-2xl uppercase font-bold md:text-2xl" style={{fontFamily: "var(--font-heading)"}}>
            {"</>Nossos.Serviços"}
          </h2>
          <p className="max-w-xl text-base text-black" style={{fontFamily: "var(--font-body)", fontSize: "12px"}}>
            Escolha por onde começar. Nós cuidamos do resto.
          </p>
        </div>

        {/* ── Layout Mobile ──────────────────────────────────────── */}
        {/*  Imagem no topo, lista de títulos abaixo, description     */}
        {/*  sem fade (simplificação para toque).                     */}
        <div className="md:hidden">
          {/* Imagem ativa */}
          <div className="mb-6 h-48 w-full overflow-hidden rounded-xl">
            <img
              src={SLIDES[activeIndex].imageUrl}
              alt={SLIDES[activeIndex].title}
              className="h-full w-full object-cover"
            />
          </div>

          {/* Títulos clicáveis */}
          <div className="flex flex-col gap-1">
            {SLIDES.map((slide, index) => (
              <div
                key={slide.id}
                role="button"
                tabIndex={0}
                onClick={() => setActiveIndex(index)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveIndex(index);
                  }
                }}
                aria-pressed={activeIndex === index}
                className="cursor-pointer select-none py-2">
                <p
                  className={[
                    "text-2xl font-bold uppercase tracking-tighter text-black transition-opacity duration-200",
                    activeIndex === index ? "opacity-100" : "opacity-30",
                  ].join(" ")}
                  style={{fontFamily: "var(--font-heading)"}}>
                  {slide.title}
                </p>
                {activeIndex === index && (
                  <p className="mt-1 text-sm text-black" style={{fontFamily: "var(--font-body)"}}>
                    {slide.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* ── Layout Desktop ─────────────────────────────────────── */}
        {/*  Com prefers-reduced-motion: versão estática sem animação */}
        {/*  de caracteres. Sem: HoverSlider completo.               */}

        {shouldReduce ? (
          /* Versão sem animação (prefers-reduced-motion) */
          <div className="hidden md:flex md:items-start md:gap-12 lg:gap-20">
            {/* Coluna de títulos */}
            <div className="flex min-h-[480px] flex-1 flex-col justify-between">
              <div className="flex flex-col gap-6">
                {/* <span className="text-xs tracking-wide text-black" style={{fontFamily: "var(--font-accent)"}}>
                / serviço
              </span> */}
                {SLIDES.map((slide, index) => (
                  <div key={slide.id} onMouseEnter={() => setActiveIndex(index)} className="cursor-pointer">
                    <p
                      className={[
                        "text-3xl font-bold uppercase tracking-tighter text-black transition-opacity duration-150 md:text-4xl",
                        activeIndex === index ? "opacity-100" : "opacity-30",
                      ].join(" ")}
                      style={{fontFamily: "var(--font-heading)"}}>
                      {slide.title}
                    </p>
                    {activeIndex === index && (
                      <p className="mt-2 max-w-xs text-sm text-black" style={{fontFamily: "var(--font-body)"}}>
                        {slide.description}
                      </p>
                    )}
                  </div>
                ))}
              </div>
              <div className="mt-6 flex flex-col items-start gap-3 sm:flex-row sm:items-end">
                <p className="text-sm text-black" style={{fontFamily: "var(--font-body)"}}>
                  Qual desses faz sentido para o seu negócio?
                </p>
                <CursorLanternBeam />
                <ScrambleLinkButton
                  btnText="Me chama no WhatsApp"
                  href={WHATSAPP_URL}
                  hoverColor="#FFFFFF"
                  showArrow
                  className="chanfro min-h-[44px] justify-center bg-[#FD0002] px-6 py-3 font-normal uppercase text-white transition-colors hover:bg-[#B30715] hover:!text-white w-full sm:w-auto"
                  data-track="whatsapp_click"
                  data-location="services"
                />
              </div>
            </div>

            {/* Coluna de imagem */}
            <div className="h-96 w-72 shrink-0 md:h-[480px] lg:w-96">
              <div className="h-full overflow-hidden rounded-xl">
                <img
                  src={SLIDES[activeIndex].imageUrl}
                  alt={`Serviço: ${SLIDES[activeIndex].title}`}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        ) : (
          /* Versão animada — HoverSlider completo */
          <HoverSlider className="hidden md:flex md:items-start md:gap-12 lg:gap-20">
            {/* Coluna de títulos com TextStaggerHover */}
            <div className="flex min-h-[480px] flex-1 flex-col justify-between">
              <div className="flex flex-col gap-6">
                {/* <span className="text-xs tracking-wide text-black" style={{fontFamily: "var(--font-body)"}}>
                / serviços
              </span> */}

                {SLIDES.map((slide, index) => (
                  <div key={slide.id} onMouseEnter={() => setActiveIndex(index)} className="cursor-pointer">
                    <TextStaggerHover
                      index={index}
                      text={slide.title}
                      className="text-3xl font-bold uppercase tracking-tighter text-black md:text-4xl"
                      style={{fontFamily: "var(--font-heading)"}}
                    />

                    {/* Descrição com fade-in suave (Framer Motion, 0.3s) */}
                    <AnimatePresence initial={false}>
                      {activeIndex === index && (
                        <motion.p
                          key={`desc-${slide.id}`}
                          initial={{opacity: 0, height: 0}}
                          animate={{opacity: 1, height: "auto"}}
                          exit={{opacity: 0, height: 0}}
                          transition={{duration: 0.3, ease: "easeOut"}}
                          className="mt-2 max-w-xs overflow-hidden text-sm text-black"
                          style={{fontFamily: "var(--font-body)"}}>
                          {slide.description}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>
              <div className="mt-6 flex flex-col items-start gap-3 sm:flex-row sm:items-end">
                <p className="text-sm text-black" style={{fontFamily: "var(--font-body)"}}>
                  Qual desses faz sentido para o seu negócio?
                </p>
                <CursorLanternBeam />
                <ScrambleLinkButton
                  btnText="Me chama no WhatsApp"
                  href={WHATSAPP_URL}
                  hoverColor="#FFFFFF"
                  showArrow
                  className="chanfro min-h-[44px] justify-center bg-[#FD0002] px-6 py-3 font-normal uppercase text-white transition-colors hover:bg-[#B30715] hover:!text-white w-full sm:w-auto"
                  data-track="whatsapp_click"
                  data-location="services"
                />
              </div>
            </div>

            {/* Coluna de imagem com clip-path animado */}
            <div className="h-96 w-72 shrink-0 md:h-[480px] lg:w-96">
              <HoverSliderImageWrap className="h-full overflow-hidden rounded-xl">
                {SLIDES.map((slide, index) => (
                  <div key={slide.id}>
                    <HoverSliderImage
                      index={index}
                      imageUrl={slide.imageUrl}
                      src={slide.imageUrl}
                      alt={`Serviço: ${slide.title}`}
                      className="size-full object-cover"
                      loading="eager"
                      decoding="async"
                    />
                  </div>
                ))}
              </HoverSliderImageWrap>
            </div>
          </HoverSlider>
        )}

        {/* ── CTA ───────────────────────────────────────────────── */}
        <div className="mt-1 flex flex-col items-start gap-3 sm:flex-row sm:items-end md:hidden">
          <p className="text-sm text-black" style={{fontFamily: "var(--font-body)"}}>
            Qual desses faz sentido para o seu negócio?
          </p>
          <CursorLanternBeam />
          <ScrambleLinkButton
            btnText="Me chama no WhatsApp"
            href={WHATSAPP_URL}
            hoverColor="#FFFFFF"
            showArrow
            className="chanfro min-h-[44px] justify-center bg-[#FD0002] px-6 py-3 font-normal text-white transition-colors hover:bg-[#B30715] hover:!text-white w-full sm:w-auto"
            data-track="whatsapp_click"
            data-location="services"
          />
        </div>
      </div>
    </section>
  );
}
