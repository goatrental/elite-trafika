import Image from "next/image";

export default function Footer() {
  return (
    <footer id="contact" className="border-t border-white/10 bg-black/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Image
                src="/logo-badge.png"
                alt="Elite Trafika"
                width={40}
                height={40}
                className="rounded-full"
              />
              <span className="text-lg font-bold tracking-wider text-green-brand">
                ELITE TRAFIKA
              </span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">
              Vaše prémiová destinace pro cannabis, lihoviny, tabák &amp;
              vapes. Jen to nejlepší, nic jiného.
            </p>
          </div>

          <div>
            <h4 className="text-sm uppercase tracking-widest text-gray-400 mb-4 font-semibold">
              Rychlé odkazy
            </h4>
            <div className="space-y-2">
              {[
                { href: "#home", label: "Domů" },
                { href: "#categories", label: "Produkty" },
                { href: "#tyson", label: "Mike Tyson Kolekce" },
                { href: "#about", label: "O nás" },
              ].map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="block text-gray-500 hover:text-green-brand transition-colors text-sm"
                >
                  {l.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm uppercase tracking-widest text-gray-400 mb-4 font-semibold">
              Kontakt
            </h4>
            <div className="space-y-3 text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4 text-green-brand shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>Hybešova 16, Karlovy Vary</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4 text-green-brand shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>Otevřeno denně 10:00 – 24:00</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/5 text-center text-xs text-gray-600">
          &copy; {new Date().getFullYear()} Elite Trafika. Všechna práva vyhrazena.
        </div>
      </div>
    </footer>
  );
}
