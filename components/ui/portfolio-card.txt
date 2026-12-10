"use client";

import React, {useEffect, useRef, useState} from "react";
import Image from "next/image";
import {ExternalLink, MessageCircle} from "lucide-react";
import {WHATSAPP_URL} from "@/lib/constants";

export type Project = {
  name: string;
  segment: string;
  image: string;
  url?: string; // se undefined, abre o WhatsApp
};

interface PortfolioCardProps {
  project: Project;
  className?: string;
  sizes?: string;
}

export function PortfolioCard({
  project,
  className = "",
  sizes = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw",
}: PortfolioCardProps) {
  const cardRef = useRef<HTMLAnchorElement>(null);
  const [imgError, setImgError] = useState(false);

  const isExternal = !!project.url;
  const href = project.url ?? WHATSAPP_URL;

  // Sincroniza posição do cursor com as CSS vars do glow
  useEffect(() => {
    const syncPointer = ({clientX: x, clientY: y}: PointerEvent) => {
      const el = cardRef.current;
      if (!el) return;
      el.style.setProperty("--x", x.toFixed(2));
      el.style.setProperty("--xp", (x / window.innerWidth).toFixed(2));
      el.style.setProperty("--y", y.toFixed(2));
      el.style.setProperty("--yp", (y / window.innerHeight).toFixed(2));
    };
    document.addEventListener("pointermove", syncPointer);
    return () => document.removeEventListener("pointermove", syncPointer);
  }, []);

  return (
    <a
      ref={cardRef}
      data-glow-portfolio
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      aria-label={`Visitar ${project.name} — ${project.segment}`}
      style={
        {
          // CSS vars do glow (red: base 0, spread 200)
          "--base": "0",
          "--spread": "200",
          "--radius": "14",
          "--border": "3",
          "--backdrop": "hsl(0 0% 60% / 0.12)",
          "--backup-border": "var(--backdrop)",
          "--size": "200",
          "--outer": "1",
          "--border-size": "calc(var(--border, 2) * 1px)",
          "--spotlight-size": "calc(var(--size, 150) * 1px)",
          "--hue": "calc(var(--base) + (var(--xp, 0) * var(--spread, 0)))",
          // Spotlight que segue o cursor
          backgroundImage:
            "radial-gradient(var(--spotlight-size) var(--spotlight-size) at calc(var(--x, 0) * 1px) calc(var(--y, 0) * 1px), hsl(var(--hue, 0) 100% 70% / 0.08), transparent)",
          backgroundColor: "var(--backdrop, transparent)",
          backgroundSize: "calc(100% + (2 * var(--border-size))) calc(100% + (2 * var(--border-size)))",
          backgroundPosition: "50% 50%",
          backgroundAttachment: "fixed",
          border: "var(--border-size) solid var(--backup-border)",
          touchAction: "none",
        } as React.CSSProperties
      }
      className={[
        "group relative grid grid-rows-[1fr_auto]",
        "rounded-2xl shadow-[0_1rem_2rem_-1rem_black]",
        "no-underline transition-transform duration-300 ease-out",
        "hover:-translate-y-1 motion-reduce:hover:translate-y-0",
        className,
      ].join(" ")}>
      {/* Camada de blur interno (replica [data-glow] [data-glow] do GlowCard) */}
      <div data-glow-inner aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-2xl" />

      {/* Linha da imagem (1fr — ocupa o espaço restante) */}
      <div className="relative mx-2 mt-2 overflow-hidden rounded-xl">
        {imgError ? (
          /* Placeholder quando a imagem falha */
          <div className="absolute inset-0 flex items-center justify-center rounded-xl bg-[#1E242D]">
            <p
              className="px-4 text-center text-sm font-semibold leading-snug text-white"
              style={{fontFamily: "var(--font-heading)"}}>
              {project.name}
            </p>
          </div>
        ) : (
          <Image
            src={project.image}
            alt={`Screenshot do site ${project.name} — ${project.segment}`}
            fill
            sizes={sizes}
            className="object-cover object-top"
            onError={() => setImgError(true)}
          />
        )}
      </div>

      {/* Rodapé (auto) */}
      <div
        className="flex items-center justify-between gap-3 rounded-b-2xl px-[14px] py-3"
        style={{
          background: "rgba(16, 19, 25, 0.9)",
          backdropFilter: "blur(4px)",
        }}>
        <div className="flex min-w-0 flex-col gap-0.5">
          <span
            className="truncate text-sm font-semibold leading-tight text-white"
            style={{fontFamily: "var(--font-heading)"}}>
            {project.name}
          </span>
          <span className="truncate text-xs leading-tight text-[#7A8CA9]" style={{fontFamily: "var(--font-body)"}}>
            {project.segment}
          </span>
        </div>

        {/* Ícone: ExternalLink se tem URL, MessageCircle se abre WhatsApp */}
        <div className="shrink-0 text-white opacity-40 transition-opacity duration-300 group-hover:opacity-100">
          {isExternal ? <ExternalLink size={16} aria-hidden /> : <MessageCircle size={16} aria-hidden />}
        </div>
      </div>
    </a>
  );
}
