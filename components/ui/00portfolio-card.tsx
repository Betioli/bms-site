"use client";

import React, {useEffect, useRef, useState} from "react";
import Image from "next/image";
import {ExternalLink} from "lucide-react";
import {WHATSAPP_URL} from "@/lib/constants";
import {WhatsappIcon} from "@/components/ui/whatsapp-icon";

export type Project = {
  name: string;
  segment: string;
  image: string;
  url?: string;
};

interface PortfolioCardProps {
  project: Project;
  className?: string;
  imageSizes?: string;
}

const DEFAULT_IMAGE_SIZES = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw";

export function PortfolioCard({project, className = "", imageSizes = DEFAULT_IMAGE_SIZES}: PortfolioCardProps) {
  const cardRef = useRef<HTMLAnchorElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  /* ── Glow effect: track pointer relative to card so transforms never offset it ── */
  useEffect(() => {
    const syncPointer = (event: PointerEvent) => {
      const card = cardRef.current;
      if (!card) return;
      const rect = card.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      card.style.setProperty("--x", x.toFixed(2));
      card.style.setProperty("--xp", (event.clientX / window.innerWidth).toFixed(2));
      card.style.setProperty("--y", y.toFixed(2));
      card.style.setProperty("--yp", (event.clientY / window.innerHeight).toFixed(2));
    };

    document.addEventListener("pointermove", syncPointer);
    return () => document.removeEventListener("pointermove", syncPointer);
  }, []);

  const href = project.url ?? WHATSAPP_URL;
  const isExternal = !!project.url;
  const Icon = isExternal ? ExternalLink : WhatsappIcon;
  const showPlaceholder = !project.image || failedSrc === project.image;

  /* Glow CSS vars (fixed "red": base 0, spread 200 from esqueleto.md) */
  const base = 0;
  const spread = 200;

  const glowStyle: React.CSSProperties & Record<string, string | number> = {
    "--base": base,
    "--spread": spread,
    "--radius": "14",
    "--border": "2",
    "--backdrop": "hsl(0 0% 60% / 0.08)",
    "--backup-border": "var(--backdrop)",
    "--size": "200",
    "--outer": "1",
    "--border-size": "calc(var(--border, 2) * 1px)",
    "--spotlight-size": "calc(var(--size, 150) * 1px)",
    "--hue": "calc(var(--base) + (var(--xp, 0) * var(--spread, 0)))",
    backgroundImage: `radial-gradient(
      var(--spotlight-size) var(--spotlight-size) at
      calc(var(--x, -9999) * 1px)
      calc(var(--y, -9999) * 1px),
      hsl(
        var(--hue, 0)
        calc(var(--saturation, 100) * 1%)
        calc(var(--lightness, 70) * 1%)
        / var(--bg-spot-opacity, 0.08)
      ),
      transparent
    )`,
    backgroundColor: "var(--backdrop, transparent)",
    backgroundSize: "calc(100% + (2 * var(--border-size))) calc(100% + (2 * var(--border-size)))",
    backgroundPosition: "50% 50%",
    border: "var(--border-size) solid var(--backup-border)",
    touchAction: "pan-y",
  };

  return (
    <>
      <style dangerouslySetInnerHTML={{__html: glowStyles}} />
      <a
        ref={cardRef}
        data-glow
        href={href}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noopener noreferrer" : undefined}
        aria-label={`${project.name} — ${project.segment}${isExternal ? " (abre em nova aba)" : " (WhatsApp)"}`}
        style={glowStyle}
        className={`
          group relative grid grid-rows-[1fr_auto] rounded-2xl
          shadow-[0_1rem_2rem_-1rem_black] backdrop-blur-[5px]
          transition-transform duration-300 ease-out
          hover:-translate-y-1 focus-visible:-translate-y-1
          motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:focus-visible:translate-y-0
          focus-visible:outline-2 focus-visible:outline-white/40
          ${className}
        `}>
        <div ref={innerRef} data-glow />

        {/* ── Image row ── */}
        <div className="relative overflow-hidden rounded-t-[14px] rounded-b-xl bg-[#1E242D]">
          {showPlaceholder ? (
            <div className="flex h-full w-full items-center justify-center rounded-xl bg-[#1E242D] p-6 text-center">
              <span
                className="text-lg font-semibold text-white md:text-xl"
                style={{fontFamily: "var(--font-familjen), var(--font-heading)"}}>
                {project.name}
              </span>
            </div>
          ) : (
            <Image
              src={project.image}
              alt={`Screenshot do site ${project.name} — ${project.segment}`}
              fill
              sizes={imageSizes}
              className="rounded-xl object-cover object-top"
              unoptimized={project.image.startsWith("http")}
              onError={() => setFailedSrc(project.image)}
            />
          )}
        </div>

        {/* ── Footer row ── */}
        <div className="flex items-center justify-between gap-2 rounded-b-[14px] bg-[#101319]/90 px-[14px] py-3 backdrop-blur-sm">
          <div className="min-w-0">
            <h3
              className="truncate text-sm font-semibold leading-tight text-white"
              style={{fontFamily: "var(--font-familjen), var(--font-heading)"}}>
              {project.name}
            </h3>
            <p
              className="truncate text-xs text-[#7A8CA9]"
              style={{fontFamily: "var(--font-chillax), var(--font-body)"}}>
              {project.segment}
            </p>
          </div>
          <Icon
            className="h-4 w-4 shrink-0 text-white opacity-40 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none"
            aria-hidden
          />
        </div>
      </a>
    </>
  );
}

/* Injected glow ::before / ::after styles */
const glowStyles = `
  [data-glow]::before,
  [data-glow]::after {
    pointer-events: none;
    content: "";
    position: absolute;
    inset: calc(var(--border-size) * -1);
    border: var(--border-size) solid transparent;
    border-radius: calc(var(--radius) * 1px);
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
  [data-glow]::before {
    background-image: radial-gradient(
      calc(var(--spotlight-size) * 0.75)
      calc(var(--spotlight-size) * 0.75) at
      calc(var(--x, -9999) * 1px)
      calc(var(--y, -9999) * 1px),
      hsl(
        var(--hue, 0)
        calc(var(--saturation, 100) * 1%)
        calc(var(--lightness, 50) * 1%)
        / var(--border-spot-opacity, 1)
      ),
      transparent 100%
    );
    filter: brightness(2);
  }
  [data-glow]::after {
    background-image: radial-gradient(
      calc(var(--spotlight-size) * 0.5)
      calc(var(--spotlight-size) * 0.5) at
      calc(var(--x, -9999) * 1px)
      calc(var(--y, -9999) * 1px),
      hsl(0 100% 100% / var(--border-light-opacity, 1)),
      transparent 100%
    );
  }
  [data-glow] [data-glow] {
    position: absolute;
    inset: 0;
    will-change: filter;
    opacity: var(--outer, 1);
    border-radius: calc(var(--radius) * 1px);
    border-width: calc(var(--border-size) * 20);
    filter: blur(calc(var(--border-size) * 10));
    background: none;
    pointer-events: none;
    border: none;
  }
  [data-glow] > [data-glow]::before {
    inset: -10px;
    border-width: 10px;
  }
`;

export default PortfolioCard;
