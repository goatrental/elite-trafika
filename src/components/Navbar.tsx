"use client";

import { useState } from "react";
import Image from "next/image";

const links = [
  { href: "#home", label: "Domů" },
  { href: "#categories", label: "Produkty" },
  { href: "#tyson", label: "Mike Tyson" },
  { href: "#about", label: "O nás" },
  { href: "#contact", label: "Kontakt" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-green-brand/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <a href="#home" className="flex items-center gap-3">
            <Image
              src="/logo-badge.png"
              alt="Elite Trafika"
              width={48}
              height={48}
              className="rounded-full"
            />
            <span className="text-xl font-bold tracking-wider neon-green hidden sm:block">
              ELITE TRAFIKA
            </span>
          </a>

          <div className="hidden md:flex items-center gap-8">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="nav-link text-sm uppercase tracking-widest text-gray-300 hover:text-green-brand transition-colors"
              >
                {l.label}
              </a>
            ))}
          </div>

          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-gray-300 hover:text-green-brand"
            aria-label="Otevřít menu"
          >
            <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {open ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-black/95 backdrop-blur-md border-t border-green-brand/20">
          <div className="px-4 py-4 space-y-3">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="block text-sm uppercase tracking-widest text-gray-300 hover:text-green-brand transition-colors py-2"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
