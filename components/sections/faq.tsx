"use client";

import {Accordion, AccordionContent, AccordionItem, AccordionTrigger} from "@/components/ui/accordion";
import {LampContainer} from "@/components/ui/lamp";

const questions = [
  {
    value: "item-1",
    question: "O que é tráfego pago e como funciona?",
    answer:
      "É quando você paga para aparecer na frente de quem já está procurando o que você vende. No Google, no Instagram ou no Facebook — você define o público, eu cuido do resto.",
  },
  {
    value: "item-2",
    question: "Dá resultado mesmo para negócio pequeno?",
    answer:
      "Especialmente para negócio pequeno. Com verba menor você já aparece para quem está pronto para comprar, sem depender de indicação.",
  },
  {
    value: "item-3",
    question: "O que vocês entregam no final?",
    answer: "Campanhas ativas, relatório de desempenho e acesso completo à sua conta. Nada fica preso comigo.",
  },
  {
    value: "item-4",
    question: "Qual a diferença entre Google Ads e Instagram Ads?",
    answer:
      "Google pega quem já está procurando. Instagram alcança quem ainda não te conhece mas vai querer. Os dois se complementam, e eu ajudo você a escolher por onde começar.",
  },
  {
    value: "item-5",
    question: "Precisa de contrato?",
    answer: "Sim, para proteger os dois lados. É simples, sem burocracia.",
  },
  {
    value: "item-6",
    question: "Quanto tempo leva para aparecer resultado?",
    answer:
      "Google Ads: primeiros dados em 7 dias, otimização real em 30. Instagram: depende do criativo, mas o alcance começa no primeiro dia.",
  },
  {
    value: "item-7",
    question: "O que é verba de anúncio e quem paga?",
    answer:
      "É o dinheiro que vai direto para o Google ou Meta para exibir os anúncios. Você paga separado, direto na plataforma. A minha taxa é só pela gestão.",
  },
];

export default function FaqSection() {
  return (
    <section id="faq" className="scroll-mt-24 bg-black">
      <LampContainer>
        <div className="mx-auto w-full max-w-3xl px-4 pb-24 pt-[250px] md:px-8">
          <header className="text-center">
            <h2 className="font-accent uppercase text-2xl font-bold text-white md:text-5xl">Perguntas frequentes</h2>
            <p className="mt-3 font-body text-base text-white/70">
              Dúvidas que todo dono de negócio tem antes de começar.
            </p>
          </header>

          <Accordion type="single" collapsible defaultValue="item-1" className="mt-8">
            {questions.map(({value, question, answer}, index) => (
              <AccordionItem
                key={value}
                value={value}
                className={`border-white/15 ${index === questions.length - 1 ? "border-b-0" : "border-b"}`}>
                <AccordionTrigger
                  className="font-body text-white transition-colors duration-200 hover:text-white data-[state=open]:text-white [&>svg]:text-white/60"
                  style={{fontSize: "15px", fontWeight: 400}}>
                  {question}
                </AccordionTrigger>
                <AccordionContent
                  className="pb-4 font-body text-sm text-white/70 md:text-base"
                  style={{fontSize: "12px", fontWeight: 300}}>
                  {answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </LampContainer>
    </section>
  );
}
