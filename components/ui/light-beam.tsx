"use client";

import {motion, useReducedMotion} from "framer-motion";

export function LightBeam() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="relative flex h-12 w-12 shrink-0 justify-center">
      {prefersReducedMotion ? (
        <>
          <div
            className="absolute top-12 left-1/2 h-40 w-80"
            style={{
              transform: "translateX(0)",
              background: "radial-gradient(ellipse at 0% 0%, rgba(253,0,2,0.18) 0%, transparent 92%)",
              filter: "blur(18px)",
            }}
          />
          <div className="relative h-12 w-[1.5px] origin-top bg-[#FD0002]" style={{boxShadow: "0 0 8px 2px #FD0002"}} />
        </>
      ) : (
        <>
          <motion.div
            className="absolute top-12 left-1/2 h-40 w-80"
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            transition={{delay: 0.3, duration: 0.8}}
            style={{
              transform: "translateX(0)",
              background: "radial-gradient(ellipse at 0% 0%, rgba(253,0,2,0.18) 0%, transparent 72%)",
              filter: "blur(18px)",
            }}
          />
          <motion.div
            className="relative h-12 w-[1.5px] origin-top bg-[#FD0002]"
            initial={{opacity: 0, scaleY: 0}}
            animate={{opacity: 1, scaleY: 1}}
            transition={{duration: 0.6, ease: "easeOut"}}
            style={{boxShadow: "0 0 8px 2px #FD0002"}}
          />
        </>
      )}
    </div>
  );
}

export default LightBeam;
