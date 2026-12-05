"use client";

import {useEffect, useRef} from "react";
import {motion, useReducedMotion} from "framer-motion";
import {WHATSAPP_URL} from "@/lib/constants";
import ScrambleLinkButton from "@/components/ui/scramble-link-button";
import ToolMarquee from "@/components/sections/tool-marquee";

const VIDEO_SRC = "https://cdn.sceneai.art/Hero%20Section%20Video/247f75dd-335a-4aaa-ba65-47df2f7b24b9.mp4";

/** Animação fade-up com stagger por item */
function FadeUpItem({children, index, skip}: {children: React.ReactNode; index: number; skip: boolean}) {
  if (skip) return <>{children}</>;

  return (
    <motion.div
      initial={{opacity: 0, y: 24}}
      animate={{opacity: 1, y: 0}}
      transition={{
        delay: index * 0.12,
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
      }}>
      {children}
    </motion.div>
  );
}

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const prefersReduced = useReducedMotion();

  /* Pause video if reduced-motion preference */
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (prefersReduced) {
      video.pause();
    } else {
      video.play().catch(() => {
        /* autoplay blocked */
      });
    }
  }, [prefersReduced]);

  return (
    <section id="hero" className="relative flex min-h-svh flex-col overflow-hidden">
      {/* ── Background video ── */}
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden
        tabIndex={-1}
        className="absolute inset-0 h-full w-full object-cover"
        onError={(e) => {
          const target = e.currentTarget;
          target.style.display = "none";
          const parent = target.parentElement;
          if (parent) {
            parent.style.background = "radial-gradient(ellipse at center, #4C0B14 0%, #101319 70%)";
          }
        }}>
        <source src={VIDEO_SRC} type="video/mp4" />
      </video>

      {/* ── Overlays ── */}
      <div className="absolute inset-0 bg-black/10 pointer-events-none" />
      {/* Bottom fade to bg color */}
      <div
        className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none"
        style={{
          background: "linear-gradient(to bottom, transparent, #101319)",
        }}
      />

      <span className="absolute left-[50px] top-[84px] z-10 text-left text-xs font-normal text-white/80 font-accent">
        Serviços especializados para negócios locais
      </span>

      {/* ── Main content ── */}
      <div className="relative z-10 flex flex-1 flex-col items-center px-4 pt-32 md:pt-44 text-center">
        {/* H1 */}
        <FadeUpItem index={1} skip={!!prefersReduced}>
          <h1 className="max-w-4xl text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-7xl font-heading">
            Meu trabalho é muito simples, fazer com que seus clientes{" "}
            <span
              className="font-accent"
              style={{
                color: "#FD0002",
                textShadow: "0 0 24px rgba(253,0,2,0.35)",
              }}>
              te achem.
            </span>
          </h1>
        </FadeUpItem>

        {/* CTA Buttons */}
        <FadeUpItem index={2} skip={!!prefersReduced}>
          <div className="relative mt-8 flex w-full justify-center">
            <div className="flex w-full max-w-sm flex-col gap-3 sm:w-auto sm:max-w-none sm:flex-row sm:justify-center">
              <ScrambleLinkButton
                btnText="Falar com a BMS"
                href={WHATSAPP_URL}
                linkProps={{
                  target: "_blank",
                  rel: "noopener noreferrer",
                }}
                showArrow
                hoverColor="#FFFFFF"
                data-track="whatsapp_click"
                data-location="hero"
                className="chanfro min-h-[44px] justify-center bg-[#FD0002] px-6 py-3 font-normal text-white transition-colors hover:bg-[#B30715] hover:!text-white w-full sm:w-auto"
              />
            </div>
            <p className="absolute left-[calc(50%_-_50vw_+_50px)] top-full max-w-sm text-left text-sm leading-tight text-white/60 md:text-base font-heading">
              Google Meu Negócio, site e anúncios para a sua empresa aparecer na hora em que o cliente procura.
            </p>
          </div>
        </FadeUpItem>
      </div>

      {/* ── Marquee at bottom ── */}
      <div className="relative z-10 mt-auto pb-8">
        <ToolMarquee />
      </div>
    </section>
  );
}
