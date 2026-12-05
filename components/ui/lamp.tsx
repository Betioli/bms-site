"use client";

import type {ReactNode} from "react";
import {motion, useReducedMotion} from "framer-motion";

export function LampContainer({children}: {children: ReactNode}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="relative flex min-h-[340px] items-end justify-center overflow-hidden bg-[#101319] px-4 pb-12 pt-32 md:min-h-[400px] md:pb-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[280px] overflow-hidden md:h-[330px]">
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1200 360" preserveAspectRatio="none">
          <defs>
            <radialGradient id="bms-lamp-cone" cx="50%" cy="0%" r="83%" gradientTransform="scale(1 1.8)">
              <stop offset="0%" stopColor="#FD0002" stopOpacity="0.3" />
              <stop offset="42%" stopColor="#FD0002" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#FD0002" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="bms-lamp-line" x1="0" x2="1">
              <stop offset="0%" stopColor="#B30715" stopOpacity="0" />
              <stop offset="50%" stopColor="#B30715" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#B30715" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M0 0h1200v325c-170 22-339 30-600 30S170 347 0 325z" fill="url(#bms-lamp-cone)" />
          <path d="M0 325c170 22 339 30 600 30s430-8 600-30" fill="none" stroke="url(#bms-lamp-line)" strokeWidth="1" />
        </svg>
      </div>
      <motion.div
        initial={prefersReducedMotion ? false : {opacity: 0, y: 24}}
        whileInView={{opacity: 1, y: 0}}
        viewport={{once: true, amount: 0.5}}
        transition={prefersReducedMotion ? {duration: 0} : {duration: 0.7, ease: "easeOut"}}
        className="relative z-10 mx-auto w-full max-w-3xl text-center">
        {children}
      </motion.div>
    </div>
  );
}
