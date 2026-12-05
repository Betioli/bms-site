"use client";

import {useEffect, useRef} from "react";
import {gsap} from "@/lib/gsap";
import {
  ChangelogContent,
  type Release,
} from "@/components/shadcn-studio/blocks/timeline-component-05/timeline-component-05";
import {Badge} from "@/components/ui/badge";
import {Accordion, AccordionContent, AccordionItem, AccordionTrigger} from "@/components/ui/accordion";

const RELEASES: Release[] = [
  {
    version: "Passo 1",
    date: "Comece aqui",
    content: (
      <div className="space-y-3">
        <h3 className="text-xl font-bold text-white" style={{fontFamily: "var(--font-familjen), var(--font-heading)"}}>
          Google Meu Negócio
        </h3>
        <p
          className="text-sm leading-relaxed text-[#7A8CA9] md:text-base"
          style={{fontFamily: "var(--font-chillax), var(--font-body)"}}>
          Seu negócio aparece quando alguém busca o que você vende perto daqui. Sem anúncio, sem custo por clique.
        </p>
      </div>
    ),
  },
  {
    version: "Passo 2",
    date: "Depois",
    content: (
      <div className="space-y-3">
        <h3 className="text-xl font-bold text-white" style={{fontFamily: "var(--font-familjen), var(--font-heading)"}}>
          Site profissional
        </h3>
        <p
          className="text-sm leading-relaxed text-[#7A8CA9] md:text-base"
          style={{fontFamily: "var(--font-chillax), var(--font-body)"}}>
          Uma página que trabalha por você enquanto você dorme. Domínio, hospedagem e integração inclusos no primeiro
          ano.
        </p>
      </div>
    ),
  },
  {
    version: "Passo 3",
    date: "Em seguida",
    content: (
      <div className="space-y-4">
        <div className="space-y-3">
          <h3
            className="text-xl font-bold text-white"
            style={{fontFamily: "var(--font-familjen), var(--font-heading)"}}>
            Tráfego pago
          </h3>
          <p
            className="text-sm leading-relaxed text-[#7A8CA9] md:text-base"
            style={{fontFamily: "var(--font-chillax), var(--font-body)"}}>
            Campanhas no Google ou Instagram gerenciadas do início ao fim. Você define a verba, eu entrego o resultado.
          </p>
        </div>

        <Accordion type="multiple" defaultValue={["item-1"]} className="w-full border-none">
          <AccordionItem value="item-1" className="bg-transparent">
            <AccordionTrigger className="px-0 hover:no-underline [&>svg]:size-5">
              <Badge
                className="h-6 rounded-sm border-none bg-[#FD0002]/10 px-2.5 text-[#FD0002]"
                style={{fontFamily: "var(--font-chillax), var(--font-body)"}}>
                Google Ads
              </Badge>
            </AccordionTrigger>
            <AccordionContent
              className="text-sm leading-relaxed text-[#7A8CA9]"
              style={{fontFamily: "var(--font-chillax), var(--font-body)"}}>
              Google pega quem já está procurando.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-2" className="bg-transparent">
            <AccordionTrigger className="px-0 hover:no-underline [&>svg]:size-5">
              <Badge
                className="h-6 rounded-sm border-none bg-[#FD0002]/10 px-2.5 text-[#FD0002]"
                style={{fontFamily: "var(--font-chillax), var(--font-body)"}}>
                Instagram Ads
              </Badge>
            </AccordionTrigger>
            <AccordionContent
              className="text-sm leading-relaxed text-[#7A8CA9]"
              style={{fontFamily: "var(--font-chillax), var(--font-body)"}}>
              Instagram alcança quem ainda não te conhece mas vai querer.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    ),
  },
];

export default function TimelineSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const steps = gsap.utils.toArray<HTMLElement>("[data-timeline-step]", section);

        steps.forEach((step) => {
          gsap.from(step, {
            opacity: 0,
            y: 40,
            duration: 0.9,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: step,
              start: "top 80%",
              once: true,
            },
          });
        });

        const parallel = section.querySelector<HTMLElement>("[data-timeline-parallel]");
        if (parallel) {
          gsap.from(parallel, {
            opacity: 0,
            y: 40,
            duration: 0.9,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: parallel,
              start: "top 90%",
              once: true,
            },
          });
        }

        const lines = gsap.utils.toArray<HTMLElement>("[data-timeline-line]", section);

        lines.forEach((line) => {
          gsap.fromTo(
            line,
            {scaleY: 0},
            {
              scaleY: 1,
              ease: "none",
              transformOrigin: "top center",
              scrollTrigger: {
                trigger: line.closest("[data-timeline-step]") ?? line,
                start: "top 75%",
                end: "bottom 75%",
                scrub: 0.8,
              },
            },
          );
        });
      });
    }, sectionRef);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="jornada"
      aria-labelledby="jornada-heading"
      className="scroll-mt-24 bg-[#101319] py-24 md:py-32">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* ── Cabeçalho centralizado ── */}
        <div className="mb-14 text-center md:mb-16">
          <div className="mb-4 inline-flex">
            <span
              className="rounded-full border border-[#474F61]/40 bg-[#1E242D] px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-[#7A8CA9]"
              style={{fontFamily: "var(--font-chillax), var(--font-body)"}}>
              JORNADA
            </span>
          </div>

          <h2
            id="jornada-heading"
            className="text-3xl font-bold text-white md:text-5xl"
            style={{fontFamily: "var(--font-familjen), var(--font-heading)"}}>
            Por onde começar
          </h2>

          <p
            className="mx-auto mt-4 max-w-xl text-base text-[#7A8CA9]"
            style={{fontFamily: "var(--font-chillax), var(--font-body)"}}>
            Três passos, nessa ordem, para o seu negócio ser encontrado por quem procura.
          </p>
        </div>

        {/* ── Etapas da jornada ── */}
        <ChangelogContent releases={RELEASES} />

        {/* ── Bloco em paralelo ── */}
        <div data-timeline-parallel className="mt-2 rounded-xl border border-[#474F61] bg-[#1E242D] p-6 md:p-8">
          <p
            className="text-base font-medium tracking-wide text-white md:text-lg"
            style={{fontFamily: "var(--font-bespoke), var(--font-accent)"}}>
            Em paralelo, o tempo todo
          </p>
          <p
            className="mt-2 text-sm text-[#7A8CA9] md:text-base"
            style={{fontFamily: "var(--font-chillax), var(--font-body)"}}>
            Criação de conteúdo simples nas redes sociais.
          </p>
        </div>
      </div>
    </section>
  );
}
