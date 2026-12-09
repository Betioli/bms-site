"use client";

import {WHATSAPP_URL} from "@/lib/constants";
import DuotoneTeamRoster, {
  type OpenRole,
  type RosterPaletteInput,
  type TeamMember,
} from "@/components/ui/duotone-team-roster";

const BMS_PALETTE: RosterPaletteInput = {
  ground: "#101319",
  deep: "#4C0B14",
  hot: "#B30715",
  glow: "#FD0002",
  ink: "#FFFFFF",
  shadow: "#101319",
  highlight: "#7A8CA9",
};

const BMS_MEMBERS: TeamMember[] = [
  {
    name: "William Betioli",
    role: "Estrategista de tráfego",
    craft: "Estratégia",
    bio: "O responsável por tudo. Ou quase.",
    photo: undefined, // trocar por "/about/william.jpg" quando a foto (com disfarce) existir
    href: WHATSAPP_URL,
    linkLabel: "Falar com ele",
  },
  {
    name: "Café da Manhã",
    role: "Diretor de Energia",
    craft: "Combustível",
    bio: "Presente em todas as reuniões. Nunca falta.",
    photo: undefined, // trocar por "/about/cafe.jpg"
  },
  {
    name: "Secretária Executiva", // trocar pelo nome do gato quando o usuário informar
    role: "Aprovação de ideias",
    craft: "Felino",
    bio: "Aprova ou reprova qualquer ideia com um olhar.",
    photo: undefined, // trocar por "/about/secretaria.jpg"
  },
];

const BMS_OPEN_ROLES: OpenRole[] = [
  {
    title: "Seu negócio",
    href: WHATSAPP_URL,
    craft: "Vaga aberta",
    note: "O próximo cliente da equipe",
    mark: "Você?",
    linkLabel: "Falar no WhatsApp",
  },
];

export default function AboutSection() {
  return (
    <div id="sobre" className="scroll-mt-24 bg-[#101319]">
      <style jsx global>{`
        #sobre .dtr-cta {
          border-radius: 5px;
          clip-path: polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px);
        }
      `}</style>
      <DuotoneTeamRoster
        eyebrow="Conheça"
        title={"A\nequipe"}
        intro="A BMS é pequena de propósito: um gestor de tráfego focado em negócios locais de Jaboticabal e região, ajudado por um café e uma secretária muito exigente."
        cta={{label: "Falar com a BMS", href: WHATSAPP_URL}}
        secondaryCta={null}
        palette={BMS_PALETTE}
        members={BMS_MEMBERS}
        openRoles={BMS_OPEN_ROLES}
        columns={3}
        driftSeconds={14}
        drift
        height="100svh"
        fontFamily="var(--font-familjen), sans-serif"
        stretch={1}
        clickFollowsLink={false}
        labels={{
          pause: "Pausar",
          play: "Retomar",
          team: "Equipe",
          openRole: "Vaga aberta",
          hiring: "Vaga",
          roleLink: "Falar no WhatsApp",
          memberLink: "Dizer olá",
        }}
      />
    </div>
  );
}
