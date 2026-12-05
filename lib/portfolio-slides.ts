// portfolio-slides.ts
// Slides do portfólio BMS — screenshots capturados via script Playwright
// Coloque as imagens em public/portfolio/ com os nomes abaixo
// Execute: node scripts/capture-portfolio.mjs   (já existe no projeto)

import type {LensSlide} from "@/components/ui/curved-lens-carousel";

export const PORTFOLIO_SLIDES: LensSlide[] = [
  // ── Projetos pagos / clientes recorrentes ─────────────────────────────
  {
    kicker: "Vidraçaria · Ribeirão Preto",
    title: "Montabox",
    caption: "Site institucional premium em Next.js com rastreamento completo GTM + GA4.",
    image: "/portfolio/montabox.jpg",
    alt: "Site Vidraçaria Montabox",
    url: "https://vidracariamontabox.vercel.app",
  },
  {
    kicker: "Clínica · Jaboticabal",
    title: "Clínica Inove",
    caption: "Landing page com foco em captação de leads e estratégia Black Friday.",
    image: "/portfolio/clinica-inove.jpg",
    alt: "Site Clínica Inove",
    url: "https://clinicainove.github.io",
  },
  {
    kicker: "Vidraçaria · Ribeirão Preto",
    title: "Kibox",
    caption: "Setup completo de rastreamento GTM/GA4 e landing page de conversão.",
    image: "/portfolio/kibox.jpg",
    alt: "Site Vidraçaria Kibox",
    url: "https://vidracariakibox.github.io",
  },
  {
    kicker: "Alumínios · Jaboticabal",
    title: "Esquálit",
    caption: "Conversão de React para HTML/CSS vanilla com foco em performance mobile.",
    image: "/portfolio/esqualit.jpg",
    alt: "Site Esquálit Alumínios",
    url: "https://esqualitaluminio.github.io",
  },
  {
    kicker: "Vidraçaria · Jaboticabal",
    title: "Alyara",
    caption: "Site institucional com entrega de GTM e estratégia de tráfego local.",
    image: "/portfolio/alyara.jpg",
    alt: "Site Vidraçaria Alyara",
    url: "https://alyaravidracaria.github.io",
  },

  // ── Protótipos / pitches ──────────────────────────────────────────────
  {
    kicker: "Mecânica · Jaboticabal",
    title: "Mecânica do David",
    caption: "Protótipo de landing page para oficina mecânica com foco em agendamento.",
    image: "/portfolio/mecanica-david.jpg",
    alt: "Site Mecânica do David",
    url: "https://mecanicadodavid.github.io",
  },
  {
    kicker: "Advocacia · Região",
    title: "Dr. Carlos Lacerda",
    caption: "Portal jurídico com política de privacidade/LGPD e formulário de contato.",
    image: "/portfolio/carlos-lacerda.jpg",
    alt: "Site Dr. Carlos Lacerda",
    url: "https://betioli.github.io/Dr-Carlos-Lacerda/",
  },
  {
    kicker: "Veterinária · Jaboticabal",
    title: "Dra. Raphaela",
    caption: "Landing page especulativa para cardiologista veterinária — pitch não convertido.",
    image: "/portfolio/raphaela.jpg",
    alt: "Site Dra. Raphaela Vet Cardio",
    url: "https://raphaelavetcardio.github.io",
  },
  {
    kicker: "Guincho · Jaboticabal",
    title: "TFA Guincho",
    caption: "Landing page de alta urgência para serviço 24h de guincho e socorro.",
    image: "/portfolio/tfa-guincho.jpg",
    alt: "Site TFA Guincho",
    url: "https://tfaguincho.github.io",
  },
  {
    kicker: "Odontologia · Região",
    title: "Dra. Daiane",
    caption: "Landing page clean para consultório odontológico focada em WhatsApp.",
    image: "/portfolio/daiane.jpg",
    alt: "Site Dra. Daiane Balestrieiro",
    url: "https://dradaianebalestrieiro.github.io",
  },
  {
    kicker: "Elétrica · Jaboticabal",
    title: "Eletrode",
    caption: "Site para empresa de serviços elétricos com portfólio de obras.",
    image: "/portfolio/eletrode.jpg",
    alt: "Site Eletrode",
    url: "https://eletrode.github.io",
  },
];
