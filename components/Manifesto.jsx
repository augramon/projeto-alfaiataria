import Reveal from "@/components/Reveal";
import Figure from "@/components/Figure";

export default function Manifesto() {
  return (
    <section id="atelie" className="relative bg-ink py-28 lg:py-36">
      <div className="container-lux grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        {/* Imagem */}
        <Reveal className="order-2 lg:order-1">
          <div className="group relative">
            <Figure
              src="https://images.unsplash.com/photo-1472417583565-62e7bdeda490?q=85&w=1200&auto=format&fit=crop"
              alt="Homem em terno italiano sob medida"
              caption="Foto — terno italiano sob medida"
              className="aspect-[4/5] w-full"
              imgClassName="transition-transform duration-[1400ms] ease-lux group-hover:scale-105"
            />
            {/* Selo flutuante */}
            <div className="absolute -bottom-6 -right-4 hidden border border-gold/40 bg-ink/95 px-7 py-5 backdrop-blur-sm sm:block">
              <p className="font-serif text-4xl text-gold">1987</p>
              <p className="mt-1 text-[0.65rem] uppercase tracking-widest text-cream-muted">
                onde tudo começou
              </p>
            </div>
          </div>
        </Reveal>

        {/* Texto */}
        <div className="order-1 lg:order-2">
          <Reveal as="p" className="eyebrow">
            O Ateliê
          </Reveal>

          <Reveal as="h2" delay={80} className="heading mt-6 text-4xl sm:text-5xl">
            Cada ponto é uma{" "}
            <span className="italic text-gold">assinatura.</span>
          </Reveal>

          <Reveal as="p" delay={160} className="mt-8 text-lg leading-relaxed text-cream/75">
            Há mais de três décadas, a {""}
            <span className="text-cream">VITTORIO SARTI</span> veste homens que
            entendem que elegância não se compra pronta — se constrói. Nosso
            ateliê une a tradição da alfaiataria italiana ao olhar contemporâneo,
            transformando tecido em identidade.
          </Reveal>

          <Reveal as="p" delay={220} className="mt-5 leading-relaxed text-cream-muted">
            Do primeiro corte ao último acabamento, cada terno passa por mãos
            experientes e por três provas dedicadas. Nada é industrial. Tudo é
            pessoal.
          </Reveal>

          <Reveal delay={280} className="mt-10 grid grid-cols-2 gap-px overflow-hidden border border-line bg-line">
            {[
              ["Lã Super 150's", "Tecidos de Biella, Itália"],
              ["Modelagem própria", "Exclusiva para o seu corpo"],
              ["Costura à mão", "Lapelas e acabamentos"],
              ["Três provas", "Ajuste milimétrico"],
            ].map(([t, d]) => (
              <div
                key={t}
                className="thread-top group relative bg-ink-soft p-6 transition-colors duration-500 hover:bg-surface"
              >
                <p className="font-serif text-xl text-cream transition-colors duration-500 group-hover:text-gold">
                  {t}
                </p>
                <p className="mt-1 text-sm text-cream-muted">{d}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
