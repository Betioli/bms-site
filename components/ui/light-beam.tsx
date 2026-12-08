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

export function CursorLanternBeam() {
  const particles = useMemo(() => createDustParticles(), []);

  return (
    <span className="lantern-anchor" aria-hidden="true">
      <span className="light-cone-wrapper">
        <span className="light-beam" />
        <span className="light-core" />
        <span className="dust-particles">
          {particles.map((particle, index) => (
            <span key={index} className="dust-particle" style={getDustParticleStyle(particle)} />
          ))}
        </span>
      </span>
      <span className="lantern-caret" />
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

        .lantern-caret {
          position: absolute;
          left: 9px;
          top: 50%;
          z-index: 1;
          display: block;
          width: 3px;
          height: 42px;
          transform: translateY(-50%);
          border-radius: 999px;
          background: #fff9f5;
          box-shadow:
            // 0 0 1px 1px rgba(255, 235, 220, 0.15),
            // 0 0 20px 1px rgba(246, 166, 134, 0.75),
            14px 0 28px 6px rgba(232, 138, 106, 0.55);
          animation: lantern-caret-pulse 2.8s ease-in-out infinite;
        }

        .light-cone-wrapper {
          position: absolute;
          z-index: 2;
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
