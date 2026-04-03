"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export default function LoadingScreen({ onDone }: { onDone?: () => void }) {
  const [phase, setPhase] = useState<"loading" | "logo" | "done">("loading");

  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      history.replaceState(null, "", window.location.pathname);
    }
    if ("scrollRestoration" in history) {
      history.scrollRestoration = "manual";
    }
    window.scrollTo(0, 0);
    document.body.style.overflow = "hidden";

    const scrollLock = setInterval(() => window.scrollTo(0, 0), 50);

    const t1 = setTimeout(() => setPhase("logo"), 1200);
    const t2 = setTimeout(() => {
      setPhase("done");
      clearInterval(scrollLock);
      document.body.style.overflow = "";
      window.scrollTo(0, 0);
      onDone?.();
    }, 2800);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearInterval(scrollLock);
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <AnimatePresence>
      {phase !== "done" && (
        <>
          {/* Left half */}
          <motion.div
            exit={{ x: "-100%" }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="fixed top-0 left-0 w-1/2 h-full z-[100] bg-[#0a0a0a]"
          >
            <motion.div
              initial={{ opacity: 0 }}
              exit={{ opacity: 1 }}
              transition={{ duration: 0.1 }}
              className="absolute top-0 right-0 bottom-0"
            >
              <div className="absolute top-0 right-0 bottom-0 w-[3px] bg-gradient-to-b from-transparent via-[#4ade80] to-transparent shadow-[0_0_15px_#4ade80,0_0_30px_#4ade80]" />
              <div className="absolute top-0 right-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-white/40 to-transparent shadow-[0_0_8px_rgba(255,255,255,0.3)]" />
            </motion.div>
          </motion.div>

          {/* Right half */}
          <motion.div
            exit={{ x: "100%" }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="fixed top-0 right-0 w-1/2 h-full z-[100] bg-[#0a0a0a]"
          >
            <motion.div
              initial={{ opacity: 0 }}
              exit={{ opacity: 1 }}
              transition={{ duration: 0.1 }}
              className="absolute top-0 left-0 bottom-0"
            >
              <div className="absolute top-0 left-0 bottom-0 w-[3px] bg-gradient-to-b from-transparent via-[#4ade80] to-transparent shadow-[0_0_15px_#4ade80,0_0_30px_#4ade80]" />
              <div className="absolute top-0 left-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-white/40 to-transparent shadow-[0_0_8px_rgba(255,255,255,0.3)]" />
            </motion.div>
          </motion.div>

          {/* Center content */}
          <motion.div
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[101] flex items-center justify-center pointer-events-none"
          >
            <div className="w-72 sm:w-96">
              {phase === "loading" && (
                <div className="relative">
                  <div className="h-[2px] w-full bg-zinc-800 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ x: "-100%" }}
                      animate={{ x: "100%" }}
                      transition={{ duration: 1, ease: "easeInOut", repeat: Infinity }}
                      className="h-full w-1/2 bg-gradient-to-r from-transparent via-[#4ade80] to-transparent"
                    />
                  </div>
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 1.2, ease: "easeInOut" }}
                    className="absolute top-0 left-0 h-[2px] w-full bg-gradient-to-r from-[#4ade80] to-[#fbbf24] origin-left rounded-full"
                  />
                </div>
              )}

              {phase === "logo" && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  className="flex items-center justify-center"
                >
                  <Image
                    src="/logo-badge.png"
                    alt="Elite Trafika"
                    width={380}
                    height={380}
                    className="drop-shadow-[0_0_40px_rgba(74,222,128,0.5)]"
                    priority
                  />
                </motion.div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
