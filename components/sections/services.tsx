"use client";

import {MotionConfig, motion} from "framer-motion";
import {WHATSAPP_URL} from "@/lib/constants";
import ScrambleLinkButton from "@/components/ui/scramble-link-button";
import {
  HoverSlider,
  HoverSliderImage,
  HoverSliderImageWrap,
  TextStaggerHover,
  useHoverSliderContext,
} from "@/components/ui/hover-slider";

interface ServiceSlide {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
}

const SLIDES: ServiceSlide[] = [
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
    title: "Criação de Site",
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

function ServiceTitlesList({slides}: {slides: ServiceSlide[]}) {
  const {activeSlide, changeSlide} = useHoverSliderContext();

  return (
    <div className="order-2 flex flex-col space-y-5 md:order-1 md:space-y-6">
      {slides.map((slide, index) => {
        const isActive = activeSlide === index;

        return (
          <div key={slide.id} className="flex flex-col items-start">
            <button
              type="button"
              onClick={() => changeSlide(index)}
              onFocus={() => changeSlide(index)}
              onMouseEnter={() => changeSlide(index)}
              aria-pressed={isActive}
              className="min-h-[44px] w-full cursor-pointer rounded-md text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FD0002]">
              <TextStaggerHover
                index={index}
                text={slide.title}
                className="cursor-pointer text-3xl font-bold uppercase tracking-tighter text-white md:text-4xl"
                style={{
                  fontFamily: "var(--font-familjen), var(--font-heading)",
                }}
              />
            </button>

            {isActive && (
              <>
                {/* Mobile: sempre visível abaixo do título ativo, sem fade */}
                <p
                  className="mt-2 text-sm leading-relaxed text-[#7A8CA9] md:hidden"
                  style={{
                    fontFamily: "var(--font-chillax), var(--font-body)",
                  }}>
                  {slide.description}
                </p>

                {/* Tablet/Desktop: fade-in suave de 0.3s */}
                <motion.p
                  key={`${slide.id}-desc`}
                  initial={{opacity: 0, y: 6}}
                  animate={{opacity: 1, y: 0}}
                  transition={{duration: 0.3, ease: "easeOut"}}
                  className="mt-2 hidden text-sm leading-relaxed text-[#7A8CA9] md:block"
                  style={{
                    fontFamily: "var(--font-chillax), var(--font-body)",
                  }}>
                  {slide.description}
                </motion.p>
              </>
            )}
          </div>
        );
      })}
    </div>
  );
}

export default function ServicesSection() {
  return (
    <section id="servicos" aria-labelledby="servicos-heading" className="scroll-mt-24 bg-[#1E242D] py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ── Cabeçalho ── */}
        <div className="mb-12 text-center md:mb-16">
          <div className="mb-4 inline-flex">
            {/* <span
              className="rounded-full border border-[#474F61]/50 bg-[#101319] px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-[#7A8CA9]"
              style={{fontFamily: "var(--font-chillax), var(--font-body)"}}>
              SERVIÇOS
            </span> */}
          </div>

          <h2
            id="servicos-heading"
            className="text-3xl font-bold text-white md:text-5xl"
            style={{fontFamily: "var(--font-familjen), var(--font-heading)"}}>
            Nossos serviços
          </h2>

          <p className="mt-4 text-base text-[#474F61]" style={{fontFamily: "var(--font-chillax), var(--font-body)"}}>
            Escolha por onde começar. Eu cuido do resto.
          </p>
        </div>

        {/* ── HoverSlider adaptado ── */}
        <MotionConfig reducedMotion="user">
          <HoverSlider className="w-full">
            <h3
              className="mb-6 text-xs font-medium tracking-wide text-[#7A8CA9]"
              style={{fontFamily: "var(--font-chillax), var(--font-body)"}}>
              / serviços
            </h3>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:items-center md:gap-12">
              <ServiceTitlesList slides={SLIDES} />

              <HoverSliderImageWrap className="order-1 w-full overflow-hidden rounded-xl border border-[#474F61]/40 bg-[#101319] md:order-2">
                {SLIDES.map((slide, index) => (
                  <div key={slide.id} className="w-full">
                    <HoverSliderImage
                      index={index}
                      imageUrl={slide.imageUrl}
                      src={slide.imageUrl}
                      alt={slide.title}
                      initial={index === 0 ? "visible" : "hidden"}
                      className="h-48 w-full object-cover md:h-96 md:max-h-[480px] lg:h-[440px]"
                      loading="eager"
                      decoding="async"
                    />
                  </div>
                ))}
              </HoverSliderImageWrap>
            </div>
          </HoverSlider>
        </MotionConfig>

        {/* ── CTA ── */}
        <div className="mt-14 flex flex-col items-center gap-4 text-center">
          <p className="text-sm text-[#474F61]" style={{fontFamily: "var(--font-chillax), var(--font-body)"}}>
            Qual desses faz sentido para o seu negócio?
          </p>

          <ScrambleLinkButton
            btnText="Me chama no WhatsApp"
            href={WHATSAPP_URL}
            linkProps={{
              target: "_blank",
              rel: "noopener noreferrer",
            }}
            showArrow
            hoverColor="#FFFFFF"
            data-track="whatsapp_click"
            className="chanfro min-h-[44px] justify-center bg-[#FD0002] px-6 py-3 font-normal text-white transition-colors hover:bg-[#B30715] hover:!text-white w-full sm:w-auto"
            data-location="services"
          />
        </div>
      </div>
    </section>
  );
}
