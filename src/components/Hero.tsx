"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Hero({ loaded }: { loaded?: boolean }) {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center bg-[#0a0a0a]"
    >
      <div className="relative z-10 text-center px-4">
        <div className="flex justify-center mb-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={loaded ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
            transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
          >
            <Image
              src="/logo-badge.png"
              alt="Elite Trafika Cannabis Store"
              width={380}
              height={380}
              className="drop-shadow-[0_0_40px_rgba(74,222,128,0.4)]"
              priority
            />
          </motion.div>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={loaded ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.6 }}
          className="text-lg sm:text-xl text-gray-500 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Prémiový Cannabis &bull; Lihoviny &bull; Vapes &bull;
          Mike Tyson Kolekce
        </motion.p>

        <motion.a
          initial={{ opacity: 0, y: 20 }}
          animate={loaded ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.9 }}
          href="#categories"
          className="inline-flex items-center gap-2 px-8 py-4 border border-green-brand/50 text-green-brand uppercase tracking-widest text-sm hover:bg-green-brand/10 hover:border-green-brand transition-all duration-300 rounded-sm"
        >
          Prohlédnout produkty
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </motion.a>
      </div>
    </section>
  );
}
