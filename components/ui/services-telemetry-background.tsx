"use client";

/**
 * ServicesTelemetryBackground
 * ---------------------------------------------------------------------------
 * Fundo decorativo de "painel de telemetria" para a seção Serviços.
 * Componente ISOLADO: não lê, não altera e não escuta nada da seção.
 * Sem GSAP, sem Framer Motion, sem libs externas (só React + Tailwind).
 *
 * COMO ENCAIXAR
 *   1. A <section> precisa de `relative` (e `overflow-hidden`).
 *   2. Este componente vai como PRIMEIRO filho da section (fica em z-0).
 *   3. O conteúdo da seção precisa de `relative z-10` para ficar por cima.
 *
 * ---------------------------------------------------------------------------
 * REATIVIDADE POR SERVIÇO (OPCIONAL)
 * ---------------------------------------------------------------------------
 * COMO CONECTAR
 *   Passe `activeService` com o serviço sob o mouse. Os micro-textos e os
 *   binários do fundo embaralham e trocam para a "versão" daquele serviço.
 *
 *     const [active, setActive] = useState<ServiceKey | null>(null)
 *     <li onMouseEnter={() => setActive("gmb")} onMouseLeave={() => setActive(null)}>
 *     <ServicesTelemetryBackground activeService={active} />
 *
 *   Se o seu estado for um índice (0..3), use SERVICE_KEYS:
 *     <ServicesTelemetryBackground activeService={SERVICE_KEYS[activeIndex]} />
 *
 *   Isso só adiciona um `setState` no seu pai. O fundo nunca toca nos itens,
 *   então as timelines/animações da lista continuam intactas. Trocas rápidas
 *   de serviço são seguras: cada troca cancela o scramble anterior.
 *
 * COMO DESATIVAR
 *   Não passe a prop (ou passe `null`). O fundo roda em modo autônomo:
 *   conteúdo fixo "idle" + ciclo lento de binários. Nada mais a remover.
 * ---------------------------------------------------------------------------
 */

import {useEffect, useState, useSyncExternalStore, type CSSProperties} from "react";

/* ── Tipos públicos ──────────────────────────────────────────────────── */
export const SERVICE_KEYS = ["gmb", "site", "trafego", "rastreamento"] as const;
export type ServiceKey = (typeof SERVICE_KEYS)[number];

export interface ServicesTelemetryBackgroundProps {
  /** Opcional. Veja o bloco "REATIVIDADE POR SERVIÇO" no topo do arquivo. */
  activeService?: ServiceKey | null;
  /** "dark" para fundos escuros (padrão BMS). "light" para fundo branco. */
  tone?: "dark" | "light";
  className?: string;
}

/* ── Constantes visuais ──────────────────────────────────────────────── */
const GLYPHS = "01";
const SCRAMBLE_RE = /[A-Za-z0-9]/;
const TRACK = 0.06; // letter-spacing em `em`; entra no cálculo da largura fixa
const FRAME_COUNT = 6;

const TONES = {
  dark: {ink: "#7A8CA9", dot: "rgba(122,140,169,0.18)"},
  light: {ink: "#334155", dot: "rgba(0,0,0,0.06)"},
} as const;

const DOT_MASK = "radial-gradient(ellipse 70% 60% at 50% 50%, transparent 0%, #000 100%)";

/* ── Conteúdo por "view" (idle + 4 serviços) ─────────────────────────── */
type ViewKey = "idle" | ServiceKey;
type TextSlot = "top" | "status" | "gtm" | "side" | "meta" | "serp";

interface TelemetryView extends Record<TextSlot, string> {
  seed: number;
}

const VIEWS: Record<ViewKey, TelemetryView> = {
  idle: {
    top: "SYS.TRACK // 0110",
    status: "TRACKING: ON",
    gtm: "GTM-CONTAINER :: ACTIVE",
    side: "GA4_STREAM // DATA_LAYER",
    meta: "[ META_ADS // CAPI_01 ]",
    serp: "GOOGLE_SERP // INDEX_OK",
    seed: 11,
  },
  gmb: {
    top: "SYS.TRACK // GMB_01",
    status: "MAPS_PROFILE: ON",
    gtm: "GTM-CONTAINER :: ACTIVE",
    side: "GBP_LISTING // SYNC_OK",
    meta: "[ META_ADS // CAPI_01 ]",
    serp: "GOOGLE_MAPS // PIN_OK",
    seed: 23,
  },
  site: {
    top: "SYS.TRACK // SITE_02",
    status: "DEPLOY: LIVE",
    gtm: "NEXT.JS // BUILD_OK",
    side: "HTTPS // DOMAIN_OK",
    meta: "[ META_ADS // CAPI_01 ]",
    serp: "GOOGLE_SERP // INDEX_OK",
    seed: 37,
  },
  trafego: {
    top: "SYS.TRACK // ADS_03",
    status: "CAMPAIGN: ON",
    gtm: "GOOGLE_ADS // CONV_TAG",
    side: "META_PIXEL // EVENT_FIRE",
    meta: "[ META_ADS // CAPI_01 ]",
    serp: "GOOGLE_SERP // AD_SLOT",
    seed: 53,
  },
  rastreamento: {
    top: "SYS.TRACK // GTM_04",
    status: "TAGS: FIRING",
    gtm: "GTM-CONTAINER :: ACTIVE",
    side: "GA4_STREAM // DATA_LAYER",
    meta: "[ GA4 // EVENTS_LIVE ]",
    serp: "GOOGLE_SERP // INDEX_OK",
    seed: 71,
  },
};

/** Largura fixa (em caracteres) de cada slot = maior texto entre as views. */
const SLOT_LEN = (Object.keys(VIEWS.idle) as (keyof TelemetryView)[])
  .filter((k): k is TextSlot => k !== "seed")
  .reduce(
    (acc, key) => ({
      ...acc,
      [key]: Math.max(...Object.values(VIEWS).map((v) => v[key].length)),
    }),
    {} as Record<TextSlot, number>,
  );

/* ── Binários: frames determinísticos (sem Math.random → sem hydration) ─ */
interface ViewFrames {
  short: string[];
  long: string[];
  col: string[][];
}

const TEMPLATES = {
  short: "001 11101100010 0 0",
  long: "01001101 01000101 01010100 01000001",
  col: ["01101001", "10010110", "01001011"],
};

/** Todos os frames mantêm o mesmo comprimento e os mesmos espaços do template. */
function makeFrames(template: string, count: number, seed: number, keepTemplate: boolean): string[] {
  let s = seed >>> 0;
  const nextBit = () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s >>> 31;
  };
  const frames: string[] = [];
  for (let i = 0; i < count; i += 1) {
    frames.push(keepTemplate && i === 0 ? template : template.replace(/[01]/g, () => String(nextBit())));
  }
  return frames;
}

function buildFrames(seed: number, keepTemplate: boolean): ViewFrames {
  return {
    short: makeFrames(TEMPLATES.short, FRAME_COUNT, seed + 1, keepTemplate),
    long: makeFrames(TEMPLATES.long, FRAME_COUNT, seed + 2, keepTemplate),
    col: TEMPLATES.col.map((t, i) => makeFrames(t, FRAME_COUNT, seed + 3 + i, keepTemplate)),
  };
}

const FRAMES: Record<ViewKey, ViewFrames> = {
  idle: buildFrames(VIEWS.idle.seed, true),
  gmb: buildFrames(VIEWS.gmb.seed, false),
  site: buildFrames(VIEWS.site.seed, false),
  trafego: buildFrames(VIEWS.trafego.seed, false),
  rastreamento: buildFrames(VIEWS.rastreamento.seed, false),
};

/* ── prefers-reduced-motion (SSR-safe) ───────────────────────────────── */
function subscribeReduced(onChange: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}
const getReduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const getServerReduced = () => false;

function usePrefersReducedMotion() {
  return useSyncExternalStore(subscribeReduced, getReduced, getServerReduced);
}

/* ── Hook de scramble ────────────────────────────────────────────────── */
/**
 * Embaralha `target` com 0/1 e revela da esquerda para a direita.
 * - Mantém o comprimento e preserva espaços/pontuação (largura estável).
 * - Reinicia (e cancela o anterior) quando `target` muda.
 * - Com reduced-motion, devolve o texto final sem animar.
 * - Só usa setTimeout: não toca em rAF/GSAP da página.
 */
function useScramble(target: string, {duration = 700, step = 40, delay = 0} = {}) {
  const reduced = usePrefersReducedMotion();
  const [text, setText] = useState(target);

  useEffect(() => {
    if (reduced) return;

    let cancelled = false;
    let timer = 0;
    let iteration = 0;
    const max = Math.max(1, Math.floor(duration / step));

    const run = () => {
      if (cancelled) return;
      let out = "";
      for (let i = 0; i < target.length; i += 1) {
        const ch = target[i];
        if (!SCRAMBLE_RE.test(ch)) {
          out += ch;
          continue;
        }
        const revealAt = ((i + 1) / target.length) * max;
        out += iteration >= revealAt ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
      }
      setText(out);
      if (iteration >= max) return;
      iteration += 1;
      timer = window.setTimeout(run, step);
    };

    timer = window.setTimeout(run, delay);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [target, reduced, duration, step, delay]);

  return reduced ? target : text;
}

/* ── Peças visuais ───────────────────────────────────────────────────── */
const widthFor = (len: number) => `calc(${len} * (1ch + ${TRACK}em))`;

function StatusDot({color}: {color: string}) {
  return (
    <span
      aria-hidden="true"
      className="inline-block h-1 w-1 shrink-0 animate-pulse rounded-full motion-reduce:animate-none"
      style={{backgroundColor: color}}
    />
  );
}

interface TagProps {
  text: string;
  length: number;
  dot?: string;
  vertical?: boolean;
  delay?: number;
}

/** Tag técnica. Largura (ou altura, se vertical) travada → sem "pulos". */
function Tag({text, length, dot, vertical = false, delay = 0}: TagProps) {
  const display = useScramble(text, {delay});
  const size = widthFor(length);
  const style: CSSProperties = {
    letterSpacing: `${TRACK}em`,
    ...(vertical ? {height: size} : {width: size}),
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 font-mono text-[11px] uppercase leading-none tabular-nums opacity-40 ${
        vertical ? "[writing-mode:vertical-rl]" : ""
      }`}>
      {dot ? <StatusDot color={dot} /> : null}
      <span className="inline-block whitespace-pre" style={style}>
        {display}
      </span>
    </span>
  );
}

interface BinaryBlockProps {
  frames: string[];
  /** Intervalo (ms) entre trocas. Valores diferentes por bloco evitam sincronia. */
  period: number;
  delay?: number;
}

/** Bloco binário que embaralha para o próximo frame em intervalos espaçados. */
function BinaryBlock({frames, period, delay = 0}: BinaryBlockProps) {
  const reduced = usePrefersReducedMotion();
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => {
      if (!document.hidden) setTick((t) => t + 1);
    }, period);
    return () => window.clearInterval(id);
  }, [reduced, period]);

  const display = useScramble(frames[tick % frames.length], {
    duration: 600,
    delay,
  });

  return (
    <span
      className="inline-block whitespace-pre font-mono text-[11px] leading-none tabular-nums opacity-30"
      style={{
        letterSpacing: `${TRACK}em`,
        width: widthFor(frames[0].length),
      }}>
      {display}
    </span>
  );
}

/** Cruz de mira (+) discreta para os cantos. */
function Cross({className}: {className: string}) {
  return (
    <svg
      aria-hidden="true"
      width="11"
      height="11"
      viewBox="0 0 11 11"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      className={`absolute opacity-30 ${className}`}>
      <path d="M5.5 0v11M0 5.5h11" />
    </svg>
  );
}

/* ── Componente principal ────────────────────────────────────────────── */
export function ServicesTelemetryBackground({
  activeService = null,
  tone = "dark",
  className = "",
}: ServicesTelemetryBackgroundProps) {
  // REATIVIDADE: sem `activeService` → view "idle" (modo autônomo).
  const viewKey: ViewKey = activeService ?? "idle";
  const view = VIEWS[viewKey];
  const frames = FRAMES[viewKey];
  const palette = TONES[tone];
  const activeServiceIndex = activeService ? SERVICE_KEYS.indexOf(activeService) : -1;
  const signalPosition = activeServiceIndex < 0 ? "50%" : `${12.5 + activeServiceIndex * 25}%`;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 z-0 select-none overflow-hidden ${className}`}
      style={{color: palette.ink}}>
      {/* Grade pontilhada — some no centro para não competir com o conteúdo */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `radial-gradient(circle, ${palette.dot} 1px, transparent 1.5px)`,
          backgroundSize: "24px 24px",
          WebkitMaskImage: DOT_MASK,
          maskImage: DOT_MASK,
        }}
      />

      {/* Coluna de sinal: o pulso percorre os quatro pontos conforme o serviço ativo. */}
      <div className="absolute left-5 top-1/2 hidden h-60 w-8 -translate-y-1/2 xl:block">
        <span className="absolute left-1/2 top-[12.5%] h-[75%] w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-[#334155]/30 to-transparent" />
        {SERVICE_KEYS.map((service, index) => (
          <span
            key={service}
            className={`absolute left-1/2 h-px -translate-x-1/2 transition-[width,background-color] duration-500 motion-reduce:transition-none ${
              index === activeServiceIndex ? "w-3 bg-[#FD0002]" : "w-1.5 bg-[#334155]/35"
            }`}
            style={{top: `${12.5 + index * 25}%`}}
          />
        ))}
        <span
          className="absolute left-1/2 z-10 flex size-5 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#FD0002]/35 bg-white/90 shadow-[0_0_18px_rgba(253,0,2,0.22)] transition-[top] duration-700 ease-out motion-reduce:transition-none"
          style={{top: signalPosition}}>
          <span
            key={activeService ?? "idle"}
            className="telemetry-glitch size-1.5 rounded-full bg-[#FD0002] shadow-[0_0_8px_rgba(253,0,2,0.8)]"
          />
        </span>
      </div>

      <style>{`
        .telemetry-glitch { animation: telemetry-glitch 900ms steps(1, end) 1; }
        @keyframes telemetry-glitch {
          0%, 89%, 91%, 93%, 100% { transform: translate(0); filter: none; }
          90% { transform: translate(-1px, 0); filter: brightness(1.35); }
          92% { transform: translate(1px, -1px); filter: contrast(1.25); }
        }
        @media (prefers-reduced-motion: reduce) {
          .telemetry-glitch { animation: none !important; }
        }
      `}</style>

      {/* Cruzes de mira nos cantos */}
      <Cross className="left-4 top-4" />
      <Cross className="right-4 top-4" />
      <Cross className="bottom-4 left-4" />
      <Cross className="bottom-4 right-4" />

      {/*
        POSIÇÕES: todas ficam nas zonas de respiro (padding da seção ou
        gutters). Ajuste aqui se o layout mudar. Tudo abaixo de md é
        escondido para não encavalar no mobile.
      */}

      {/* Topo-direito (acima da foto): SYS.TRACK + status */}
      <div className="absolute right-8 top-8 hidden flex-col items-end gap-1.5 md:flex">
        <Tag text={view.top} length={SLOT_LEN.top} />
        <Tag text={view.status} length={SLOT_LEN.status} dot="#22c55e" delay={120} />
      </div>

      {/* Topo-esquerdo: GTM */}
      <div className="absolute left-8 top-8 hidden md:block">
        <Tag text={view.gtm} length={SLOT_LEN.gtm} delay={60} />
      </div>

      {/* Topo-centro: binário curto */}
      <div className="absolute left-1/2 top-8 hidden -translate-x-1/2 lg:block">
        <BinaryBlock frames={frames.short} period={7400} delay={200} />
      </div>

      {/* Entre a lista e a imagem: coluna de binários */}
      <div className="absolute left-[59%] top-[34%] hidden -translate-x-1/2 flex-col gap-1.5 lg:flex">
        {frames.col.map((colFrames, i) => (
          <BinaryBlock key={i} frames={colFrames} period={6200 + i * 1300} delay={i * 90} />
        ))}
      </div>

      {/* Lateral direita extrema (vertical) */}
      <div className="absolute right-3 top-1/2 hidden -translate-y-1/2 xl:block">
        <Tag text={view.side} length={SLOT_LEN.side} vertical delay={180} />
      </div>

      {/* Base-direita (perto da base da foto): META + binário longo */}
      <div className="absolute bottom-6 right-8 hidden flex-col items-end gap-1.5 md:flex">
        <Tag text={view.meta} length={SLOT_LEN.meta} dot="#FD0002" delay={240} />
        <BinaryBlock frames={frames.long} period={8800} delay={300} />
      </div>

      {/* Base-centro: SERP */}
      <div className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 lg:block">
        <Tag text={view.serp} length={SLOT_LEN.serp} delay={150} />
      </div>
    </div>
  );
}

export default ServicesTelemetryBackground;
