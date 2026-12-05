"use client";

import {useReducedMotion} from "framer-motion";
import type {ComponentType} from "react";
import {MapPin} from "lucide-react";

type Tool = {name: string; Icon?: ComponentType<{className?: string}>};

function GoogleSearchConsoleIcon({className}: {className?: string}) {
  return (
    <svg className={className} viewBox="0 0 512 512" aria-hidden="true">
      <g transform="matrix(15.9486,0,0,15.9486,-65.4855,-60.4616)">
        <path
          d="M11.081 30.527 6.361 35.248a.93.93 0 0 1-1.317 0l-.292-.292a.93.93 0 0 1 0-1.316l4.72-4.721a.93.93 0 0 1 1.318 0l.291.291a.93.93 0 0 1 0 1.317Z"
          fill="#fbbc04"
        />
        <path
          d="M23.75 32.5h6.043a6.04 6.04 0 0 0 6.04-6.042V10.207a6.04 6.04 0 0 0-6.04-6.04h-.003a6.04 6.04 0 0 0-6.04 6.04V32.5Z"
          fill="#4285f4"
        />
        <path
          d="M13.75 32.5a6.04 6.04 0 0 0 6.042-6.043v-.003a6.04 6.04 0 0 0-6.042-6.04h-.003a6.04 6.04 0 0 0-6.04 6.04v.003a6.04 6.04 0 0 0 6.04 6.043Z"
          fill="#fbbc04"
        />
        <path
          d="M27.971 32.5h-5.889a6.04 6.04 0 0 1-6.04-6.04v-7.92a6.04 6.04 0 0 1 6.04-6.04h.003a6.04 6.04 0 0 1 6.04 6.04v13.806a.154.154 0 0 1-.154.154Z"
          fill="#34a853"
        />
        <path
          d="M28.125 32.346V18.542a6.04 6.04 0 0 0-4.375-5.807V32.5h4.22a.154.154 0 0 0 .155-.154Z"
          fill="#1967d2"
        />
        <path
          d="M19.792 26.575a6.04 6.04 0 0 0-3.75-5.59v5.59c0 1.72.72 3.273 1.875 4.373a6.04 6.04 0 0 0 1.875-4.373Z"
          fill="#ea4335"
        />
      </g>
    </svg>
  );
}

function MetaIcon({className}: {className?: string}) {
  return (
    <svg className={className} viewBox="0 0 1567 1041" aria-hidden="true">
      <path
        fill="#0081fb"
        d="M169.5 686.5c0 59.9 13.1 105.8 30.3 133.6 22.5 36.4 56 51.8 90.2 51.8 44.2 0 84.5-10.9 162.3-118.6C514.6 667.1 588 546 637.4 470l83.7-128.6c58.1-89.3 125.3-188.6 202.5-255.9C986.5 30.5 1054.5 0 1122.8 0c114.8 0 224.1 66.5 307.7 191.4 91.6 136.7 136 308.8 136 486.5 0 105.6-20.8 183.2-56.2 244.6-34.2 59.3-100.8 118.5-213 118.5V871.9c96 0 120-88.3 120-189.3 0-144-33.6-303.8-107.5-418-52.4-81-120.4-130.5-195.2-130.5-80.8 0-145.9 61.1-219.1 169.9-38.9 57.8-78.8 128.3-123.6 207.8l-49.4 87.5c-99.1 175.9-124.2 216-173.8 282.1C461.9 997.1 387.7 1041 290 1041c-115.8 0-189.1-50.2-234.4-125.8C18.5 853.5.3 772.6.3 680.5z"
      />
      <path
        fill="#0866ff"
        d="M133.7 203.3C211.3 83.7 323.2 0 451.6 0 525.9 0 599.8 22 677 85.1c84.4 68.9 174.4 182.5 286.7 369.6l40.2 67.1c97.2 162 152.5 245.3 184.8 284.6 41.6 50.5 70.8 65.5 108.6 65.5 96 0 120-88.3 120-189.3l149.2-4.7c0 105.6-20.8 183.2-56.2 244.6-34.2 59.3-100.8 118.5-213 118.5-69.7 0-131.5-15.2-199.8-79.6C1045 911.9 983.6 824 936.4 744.9L796 510.1c-70.5-117.8-135.2-205.6-172.6-245.4-40.2-42.8-92-94.5-174.5-94.5-66.9 0-123.6 46.9-171.1 118.7z"
      />
    </svg>
  );
}

function GoogleAdsIcon({className}: {className?: string}) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M4 22.93a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm19.46-6L15.46 3.07A4 4 0 0 0 8.53 7.07l8 13.86a4 4 0 0 0 6.93-4Z"
      />
      <path
        fill="#34A853"
        d="m7.51 4.84-5.95 10.3A4.5 4.5 0 0 1 4 14.43c2.56-.01 4.62 2.16 4.49 4.71l3.22-5.57-3.61-6.25a4.5 4.5 0 0 1-.59-2.48Z"
      />
    </svg>
  );
}

function AnalyticsIcon({className}: {className?: string}) {
  return (
    <svg className={className} viewBox="0 0 512 512" aria-hidden="true">
      <path fill="#f8ab00" d="M352 34c0-32-48-32-48 0v350h48V34Z" />
      <path fill="#e37300" d="M228 150c0-32-48-32-48 0v234h48V150Z" />
      <circle cx="76" cy="326" r="24" fill="#e37300" />
    </svg>
  );
}

function WhatsappIcon({className}: {className?: string}) {
  return (
    <svg className={className} viewBox="0 0 512 512" aria-hidden="true">
      <path
        fill="#fff"
        d="m3.7 512 35.8-130.8C17.5 342.9 5.8 299.5 5.9 255 5.9 115.8 119.2 2.6 258.4 2.6c67.5 0 130.9 26.3 178.6 74s73.9 111.1 73.9 178.6c-.1 139.2-113.3 252.4-252.5 252.4h-.1c-42.3 0-83.8-10.6-120.7-30.7z"
      />
      <path
        fill="#25d366"
        d="M255.8 42.6c-115.8 0-209.9 94.1-210 209.8 0 39.5 11.2 78.2 32.2 111.7l5 7.9-21.2 77.4 79.4-20.8 7.7 4.5c32.2 19.1 69.2 29.2 106.8 29.2h.1c115.7 0 209.8-94.1 209.9-209.8.2-55.7-21.9-109.1-61.4-148.4-39.3-39.4-92.8-61.6-148.5-61.5"
      />
      <path
        fill="#fff"
        d="M192.7 146.9c-4.7-10.5-9.7-10.7-14.2-10.9l-12.1-.1c-4.2 0-11 1.6-16.8 7.9s-22.1 21.6-22.1 52.6 22.6 61 25.8 65.2 43.6 69.9 107.8 95.2c53.3 21 64.1 16.8 75.7 15.8 11.6-1.1 37.3-15.3 42.6-30s5.3-27.4 3.7-30-5.8-4.2-12.1-7.4-37.3-18.4-43.1-20.5-10-3.2-14.2 3.2c-4.2 6.3-16.3 20.5-20 24.7s-7.4 4.7-13.7 1.6c-6.3-3.2-26.6-9.8-50.7-31.3-18.8-16.7-31.4-37.4-35.1-43.7s-.4-9.7 2.8-12.9c2.8-2.8 6.3-7.4 9.5-11.1s4.2-6.3 6.3-10.5 1.1-7.9-.5-11.1c-1.8-3-14-34.2-19.6-46.7"
      />
    </svg>
  );
}

function VsCodeIcon({className}: {className?: string}) {
  return (
    <svg className={className} viewBox="0 0 100 100" aria-hidden="true">
      <path
        fill="#007acc"
        d="M97 11 76 1a6 6 0 0 0-7 1L29 38 12 25a4 4 0 0 0-5 0l-6 5a4 4 0 0 0 0 6l15 14L1 64a4 4 0 0 0 0 6l6 5a4 4 0 0 0 5 0l17-13 40 36a6 6 0 0 0 7 1l21-10a6 6 0 0 0 3-6V16a6 6 0 0 0-3-5ZM75 73 45 50l30-23Z"
      />
    </svg>
  );
}

function GithubIcon({className}: {className?: string}) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.5-1.4-1.3-1.7-1.3-1.7-1.1-.8.1-.8.1-.8 1.2.1 1.8 1.2 1.8 1.2 1.1 1.9 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3Z"
      />
    </svg>
  );
}

function GoogleTagManagerIcon({className}: {className?: string}) {
  return (
    <svg className={className} viewBox="0 0 512 512" aria-hidden="true">
      <path fill="#8ab4f8" d="m300.5 491-88.8-86.6 190.8-194.9 92 90.1z" />
      <path
        fill="#4285f4"
        d="m300.9 107.9-88.6-90.4L18.7 209.3c-25 25-25 65.4 0 90.4l190.7 192 90.2-84.4-145.3-152.8z"
      />
      <path
        fill="#8ab4f8"
        d="m493.3 210.7-192-192c-25-25-65.5-25-90.5 0s-25 65.5 0 90.5l192 192c25 25 65.5 25 90.5 0 24.9-24.9 24.9-65.5 0-90.5"
      />
      <circle cx="254.5" cy="449.5" r="62.5" fill="#246fdb" />
    </svg>
  );
}

function BusinessProfileIcon({className}: {className?: string}) {
  return (
    <svg className={className} viewBox="0 0 120.716 105.364" aria-hidden="true">
      <defs>
        <linearGradient id="google-business-gradient" x2="1" y1=".5" y2=".5" gradientUnits="objectBoundingBox">
          <stop offset=".03" stopColor="#4079d8" />
          <stop offset="1" stopColor="#4989f5" />
        </linearGradient>
      </defs>
      <g>
        <g>
          <rect width="105.626" height="78.98" fill="#4989f5" rx="6" transform="translate(6.064 26.384)" />
          <path
            fill="url(#google-business-gradient)"
            d="M154.132 227.75H59.2c-2.941 0-5.229 22.759-5.229 25.7l51.988 53.874h48.174a5.362 5.362 0 0 0 5.347-5.347V233.1a5.362 5.362 0 0 0-5.348-5.35Z"
            transform="translate(-47.847 -201.959)"
          />
          <path fill="#3c4ba6" d="M30.182 39.61h30.179V.001h-25.66Z" />
          <path fill="#7babf7" d="M90.54 39.61H60.361V.001h25.66Zm21.15-32.1.037.135c-.008-.048-.027-.092-.037-.136Z" />
          <path fill="#3f51b5" d="m111.728 7.643-.037-.135A9.545 9.545 0 0 0 102.371 0h-16.35l4.515 39.61h30.179Z" />
          <path fill="#7babf7" d="m9.032 7.51-.037.135c.009-.048.027-.092.037-.135Z" />
          <path fill="#7babf7" d="m8.994 7.643.037-.135A9.545 9.545 0 0 1 18.35 0H34.7l-4.521 39.61H0Z" />
        </g>
        <path fill="#709be0" fillRule="evenodd" d="M30.233 39.6a15.081 15.081 0 0 1-30.162 0Z" />
        <path fill="#3c4ba6" fillRule="evenodd" d="M60.395 39.6a15.081 15.081 0 0 1-30.162 0Z" />
        <path fill="#709be0" fillRule="evenodd" d="M90.557 39.6a15.081 15.081 0 1 1-30.162 0Z" />
        <path fill="#3c4ba6" fillRule="evenodd" d="M120.716 39.6a15.081 15.081 0 0 1-30.162 0Z" />
        <path
          fill="#fff"
          d="M105.635 80.459a28.393 28.393 0 0 0-.268-2.211h-16.45c0 2.3 0 4.812-.009 7.114h9.53a8.288 8.288 0 0 1-3.489 5.32s0-.04-.007-.041a9.985 9.985 0 0 1-3.857 1.506 11.328 11.328 0 0 1-4.174-.018 10.428 10.428 0 0 1-3.893-1.687 10.86 10.86 0 0 1-3.827-4.89c-.059-.153-.113-.307-.169-.464v-.017l.015-.011a10.551 10.551 0 0 1-.006-6.789 10.922 10.922 0 0 1 2.531-4.118 10.282 10.282 0 0 1 10.361-2.7 9.418 9.418 0 0 1 3.77 2.219l3.215-3.215c.567-.573 1.156-1.128 1.7-1.72a16.994 16.994 0 0 0-5.632-3.488 17.708 17.708 0 0 0-11.78-.1q-.2.068-.4.142a17.606 17.606 0 0 0-9.51 8.523 17.319 17.319 0 0 0-1.523 4.4A17.5 17.5 0 0 0 84.38 98.568a18.717 18.717 0 0 0 8.951.094 15.391 15.391 0 0 0 11.588-11.014 20.309 20.309 0 0 0 .716-7.189Z"
        />
      </g>
    </svg>
  );
}

const TOOLS: Tool[] = [
  {name: "Meta Ads", Icon: MetaIcon},
  {name: "Google Ads", Icon: GoogleAdsIcon},
  {name: "WhatsApp Business", Icon: WhatsappIcon},
  {name: "Google Tag Manager", Icon: GoogleTagManagerIcon},
  {name: "VS Code", Icon: VsCodeIcon},
  {name: "Google Search Console", Icon: GoogleSearchConsoleIcon},
  {name: "Google Meu Negócio", Icon: BusinessProfileIcon},
  {name: "GitHub", Icon: GithubIcon},
];

function ToolItem({tool, hidden}: {tool: Tool; hidden?: boolean}) {
  const Icon = tool.Icon;
  return (
    <li className="flex shrink-0 items-center px-6" aria-hidden={hidden ? "true" : undefined}>
      {Icon && <Icon className="mr-2 h-[26.4px] w-[26.4px] shrink-0" />}
      <span
        className="text-lg font-normal text-white/90 md:text-xl whitespace-nowrap"
        style={{textShadow: "0 1px 8px rgba(255,255,255,0.12)"}}>
        {tool.name}
      </span>
      {/* Separator dot */}
      <span className="ml-6 h-1.5 w-1.5 rounded-full bg-white/30 shrink-0" />
    </li>
  );
}

export default function ToolMarquee() {
  const prefersReduced = useReducedMotion();

  return (
    <div className="w-full overflow-hidden">
      {/* Label */}
      <p className="mb-[10px] text-center uppercase text-white/60" style={{fontSize: "11px", letterSpacing: "0.2em"}}>
        FERRAMENTAS DE APOIO
      </p>

      {prefersReduced ? (
        /* Accessibility: static, centered, wrapping */
        <ul className="flex flex-wrap justify-center gap-4 px-4" aria-label="Ferramentas que usamos">
          {TOOLS.map((tool) => (
            <li key={tool.name} className="flex items-center text-lg font-medium text-white/90 md:text-xl">
              {tool.Icon && <tool.Icon className="mr-2 h-[26.4px] w-[26.4px] shrink-0" />}
              {tool.name}
            </li>
          ))}
        </ul>
      ) : (
        /* Animated single-track marquee with edge masks */
        <div
          className="relative overflow-hidden"
          style={{
            maskImage: "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
            WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
          }}>
          <ul className="animate-marquee flex" aria-label="Ferramentas que usamos">
            {/* Original items */}
            {TOOLS.map((tool) => (
              <ToolItem key={`a-${tool.name}`} tool={tool} />
            ))}
            {/* Duplicate for seamless infinite loop — hidden from screen readers */}
            {TOOLS.map((tool) => (
              <ToolItem key={`b-${tool.name}`} tool={tool} hidden />
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
