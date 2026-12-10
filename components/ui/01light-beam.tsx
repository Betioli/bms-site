"use client";

import {useMemo, type CSSProperties} from "react";

type DustParticle = {
  left: string;
  top: string;
  size: string;
  duration: string;
  delay: string;
};

type DustParticleStyle = CSSProperties & {
  [property: `--${string}`]: string;
};

export interface CursorLanternBeamProps {
  /** Ativa o suporte metálico da barra de LED + fio + tomada estilo Pinterest */
  withCord?: boolean;
  /** "horizontal" (padrão, ao lado de botões) ou "pendant" (pendurado no topo iluminando para baixo) */
  orientation?: "horizontal" | "pendant";
  /** Altura do cabo até a tomada quando orientation="pendant" (em px) */
  cordHeight?: number;
  className?: string;
}

function createDustParticles(): DustParticle[] {
  let seed = 173;
  const random = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };

  return Array.from({length: 26}, () => ({
    left: `${2 + random() * 78}%`,
    top: `${10 + random() * 80}%`,
    size: `${0.8 + random() * 1.6}px`,
    duration: `${2.5 + random() * 3.5}s`,
    delay: `${-random() * 6}s`,
  }));
}

function getDustParticleStyle(particle: DustParticle): DustParticleStyle {
  return {
    "--particle-left": particle.left,
    "--particle-top": particle.top,
    "--particle-size": particle.size,
    "--particle-duration": particle.duration,
    "--particle-delay": particle.delay,
  };
}

export function CursorLanternBeam({
  withCord = false,
  orientation = "horizontal",
  cordHeight = 140,
  className = "",
}: CursorLanternBeamProps) {
  const particles = useMemo(() => createDustParticles(), []);
  const isPendant = orientation === "pendant";

  return (
    <span
      className={`lantern-anchor ${isPendant ? "lantern-pendant" : ""} ${className}`}
      style={
        isPendant
          ? ({
              "--cord-height": `${cordHeight}px`,
            } as CSSProperties)
          : undefined
      }
      aria-hidden="true">
      {/* ── Fio orgânico + Tomada (estilo Pinterest) ────────────────────── */}
      {withCord && (
        <span className="lantern-cord-system">
          {isPendant ? (
            /* Modo Pendurado (Topo do FAQ): tomada no teto, fio com curva orgânica descendo até o suporte */
            <svg
              className="lantern-cord-svg-pendant"
              width="120"
              height={cordHeight + 18}
              viewBox={`0 0 120 ${cordHeight + 18}`}
              fill="none"
              xmlns="http://www.w3.org/2000/svg">
              {/* Placa da tomada fixada na borda superior */}
              <rect x="86" y="0" width="22" height="5" rx="1" fill="#D1D5DB" />
              {/* Plugue escuro encaixado na tomada */}
              <rect x="92" y="5" width="10" height="8" rx="1.5" fill="#14161B" />
              {/* Cabo descendo reto, fazendo a curva solta da foto do Pinterest e conectando ao suporte da barra */}
              <path
                d={`M 97 13 L 97 ${Math.max(40, cordHeight - 36)} C 97 ${cordHeight + 4}, 74 ${cordHeight + 4}, 74 ${cordHeight - 16} C 74 ${cordHeight - 30}, 60 ${cordHeight - 30}, 60 ${cordHeight - 12} L 60 ${cordHeight + 14}`}
                stroke="#14161B"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>
          ) : (
            /* Modo Horizontal (Inline): cabo saindo da traseira do suporte até uma tomada lateral discreta */
            <svg
              className="lantern-cord-svg-horizontal"
              width="72"
              height="68"
              viewBox="0 0 72 68"
              fill="none"
              xmlns="http://www.w3.org/2000/svg">
              <rect x="0" y="2" width="5" height="20" rx="1" fill="#D1D5DB" />
              <rect x="5" y="7" width="7" height="10" rx="1.5" fill="#14161B" />
              <path
                d="M 12 12 L 26 12 C 42 12, 32 34, 48 34 L 64 34"
                stroke="#14161B"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          )}
        </span>
      )}

      {/* ── Conjunto da Barra de LED + Suporte + Feixe de Luz ─────────── */}
      <span className="lantern-emitter-rig">
        {/* Suporte metálico da barra de LED: vai EXATAMENTE até o fim da barra fixa (42px), não da luz */}
        {withCord && (
          <span className="lantern-bracket">
            <span className="lantern-bracket-cap-top" />
            <span className="lantern-bracket-spine" />
            <span className="lantern-bracket-cap-bottom" />
          </span>
        )}

        {/* Feixe de luz original (não alterado, ultrapassa os limites físicos da barra) */}
        <span className="light-cone-wrapper">
          <span className="light-beam" />
          <span className="light-core" />
          <span className="dust-particles">
            {particles.map((particle, index) => (
              <span key={index} className="dust-particle" style={getDustParticleStyle(particle)} />
            ))}
          </span>
        </span>

        {/* Barra de LED original (não alterada: 3px x 42px) */}
        <span className="lantern-caret" />
      </span>

      <style>{`
        .lantern-anchor {
          position: relative;
          z-index: 20;
          display: inline-block;
          width: 22px;
          height: 44px;
          flex: 0 0 auto;
          margin-inline: 8px;
          vertical-align: middle;
        }

        /* Quando pendurado no topo (ex: FAQ) */
        .lantern-anchor.lantern-pendant {
          display: block;
          width: 120px;
          height: calc(var(--cord-height, 140px) + 32px);
          margin-inline: auto;
        }

        .lantern-emitter-rig {
          position: relative;
          display: block;
          width: 22px;
          height: 44px;
        }

        /* Rotaciona apenas o conjunto da barra + suporte + feixe 90deg para iluminar para baixo */
        .lantern-pendant .lantern-emitter-rig {
          position: absolute;
          left: 60px;
          top: calc(var(--cord-height, 140px) + 14px);
          transform: translate(-50%, -50%) rotate(90deg);
          transform-origin: center center;
        }

        /* ── Fio e Tomada ─────────────────────────────────────────────── */
        .lantern-cord-system {
          position: absolute;
          inset: 0;
          pointer-events: none;
          z-index: 3;
        }

        .lantern-cord-svg-pendant {
          position: absolute;
          left: 0;
          top: 0;
          overflow: visible;
        }

        .lantern-cord-svg-horizontal {
          position: absolute;
          right: 13px;
          top: 50%;
          transform: translateY(-50%);
          overflow: visible;
        }

        /* ── Suporte / Calha metálica da barra de LED (42px exatos) ───── */
        .lantern-bracket {
          position: absolute;
          left: 5px;
          top: 50%;
          width: 6px;
          height: 46px; /* 42px da barra + 2px de tampa em cada ponta */
          transform: translateY(-50%);
          z-index: 4;
          pointer-events: none;
        }

        /* Costas do suporte atrás da barra de LED */
        .lantern-bracket-spine {
          position: absolute;
          left: 0;
          top: 0;
          bottom: 0;
          width: 3.5px;
          border-radius: 2px 0 0 2px;
          background: linear-gradient(180deg, #1b1e26 0%, #12141a 50%, #1b1e26 100%);
          border-left: 1px solid rgba(255, 255, 255, 0.14);
          box-shadow: -2px 0 6px rgba(0, 0, 0, 0.65);
        }

        /* Presilha superior exata no fim da barra */
        .lantern-bracket-cap-top {
          position: absolute;
          left: 0;
          top: 0;
          width: 6px;
          height: 2.5px;
          border-radius: 1.5px 1.5px 0 0;
          background: #232732;
          border-top: 1px solid rgba(255, 255, 255, 0.16);
        }

        /* Presilha inferior exata no fim da barra */
        .lantern-bracket-cap-bottom {
          position: absolute;
          left: 0;
          bottom: 0;
          width: 6px;
          height: 2.5px;
          border-radius: 0 0 1.5px 1.5px;
          background: #232732;
          border-bottom: 1px solid rgba(255, 255, 255, 0.12);
        }

        /* ── Barra de LED e Feixe Originais (Intactos) ─────────────────── */
        .lantern-caret {
          position: absolute;
          left: 9px;
          top: 50%;
          z-index: 2;
          display: block;
          width: 3px;
          height: 42px;
          transform: translateY(-50%);
          border-radius: 999px;
          background: #fff9f5;
          box-shadow:
            14px 0 28px 6px rgba(232, 138, 106, 0.55);
          animation: lantern-caret-pulse 2.8s ease-in-out infinite;
        }

        .light-cone-wrapper {
          position: absolute;
          z-index: 1;
          left: 10px;
          top: 50%;
          width: 300px;
          height: 180px;
          transform: translateY(-50%);
          pointer-events: none;
        }

        .light-beam,
        .light-core {
          position: absolute;
          left: 0;
          top: 50%;
          display: block;
          transform: translateY(-50%);
        }

        .light-beam {
          width: 382px;
          height: 154px;
          border-radius: 50%;
          background: radial-gradient(
            ellipse 78% 58% at 0% 50%,
            rgba(255, 222, 204, 0.64) 0%,
            rgba(241, 164, 137, 0.42) 26%,
            rgba(215, 135, 110, 0.2) 54%,
            rgba(196, 118, 95, 0.07) 76%,
            transparent 100%
          );
          filter: blur(15px);
        }

        .light-core {
          width: 180px;
          height: 103px;
          border-radius: 50%;
          background: radial-gradient(
            ellipse 76% 56% at 0% 50%,
            rgba(255, 232, 218, 0.48) 0%,
            rgba(247, 178, 149, 0.32) 30%,
            rgba(235, 150, 122, 0.12) 62%,
            transparent 100%
          );
          filter: blur(11px);
        }

        .dust-particles {
          position: absolute;
          left: 0;
          top: 50%;
          display: block;
          width: 185px;
          height: 96px;
          transform: translateY(-50%);
          z-index: 1;
        }

        .dust-particle {
          position: absolute;
          left: var(--particle-left);
          top: var(--particle-top);
          width: var(--particle-size);
          height: var(--particle-size);
          border-radius: 50%;
          background: #ffe9dc;
          box-shadow: 0 0 4px rgba(255, 225, 205, 0.9);
          animation: lantern-dust-drift var(--particle-duration) ease-in-out var(--particle-delay) infinite;
        }

        @keyframes lantern-caret-pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.86; }
        }

        @keyframes lantern-dust-drift {
          0%, 100% {
            opacity: 0.15;
            transform: translate(0, 0);
          }
          35% { opacity: 0.9; }
          65% {
            opacity: 0.55;
            transform: translate(18px, -10px);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .lantern-caret,
          .dust-particle {
            animation: none;
          }
        }
      `}</style>
    </span>
  );
}

export const LightBeam = CursorLanternBeam;

export default CursorLanternBeam;
