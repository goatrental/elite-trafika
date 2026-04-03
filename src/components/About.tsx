export default function About() {
  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-green-brand uppercase tracking-[0.3em] text-sm mb-3">
            Kdo jsme
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            O <span className="neon-green">Elite Trafika</span>
          </h2>
          <div className="w-24 h-0.5 bg-green-brand/50 mx-auto" />
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-gray-400 leading-relaxed mb-6 text-lg">
              Elite Trafika je vaše prémiová destinace pro cannabis, řemeslné
              lihoviny, kvalitní tabák a exkluzivní vape produkty. Vybíráme
              jen to nejlepší — od českých řemeslných piv po oficiální
              kolekci Mike Tysona.
            </p>
            <p className="text-gray-400 leading-relaxed mb-8">
              Ať hledáte vzácný absint, nejnovější vape mod nebo prémiové
              cannabis květy, náš zkušený personál vám pomůže najít přesně
              to, co potřebujete.
            </p>

            <div className="grid grid-cols-3 gap-4">
              {[
                { num: "500+", label: "Produktů" },
                { num: "50+", label: "Značek" },
                { num: "4.9", label: "Hodnocení" },
              ].map((s) => (
                <div key={s.label} className="text-center">
                  <div className="text-3xl font-bold text-green-brand">
                    {s.num}
                  </div>
                  <div className="text-xs text-gray-500 uppercase tracking-wider mt-1">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {[
              {
                icon: "✓",
                title: "Prémiový výběr",
                desc: "Pouze ty nejlepší produkty od ověřených dodavatelů a top značek.",
              },
              {
                icon: "✓",
                title: "Zkušený personál",
                desc: "Náš tým zná každý produkt a navede vás k perfektní volbě.",
              },
              {
                icon: "✓",
                title: "Nejlepší ceny",
                desc: "Konkurenční ceny na všechny produkty s pravidelnými akcemi a slevami.",
              },
              {
                icon: "✓",
                title: "Exkluzivní značky",
                desc: "Oficiální Mike Tyson kolekce a další exkluzivní partnerství.",
              },
            ].map((f) => (
              <div
                key={f.title}
                className="flex items-start gap-4 bg-white/[0.03] border border-green-brand/10 rounded-lg p-4"
              >
                <div className="w-8 h-8 rounded-full bg-green-brand/10 flex items-center justify-center text-green-brand font-bold shrink-0">
                  {f.icon}
                </div>
                <div>
                  <h4 className="font-semibold mb-1">{f.title}</h4>
                  <p className="text-sm text-gray-500">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
