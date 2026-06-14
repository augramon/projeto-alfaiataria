import Reveal from "@/components/Reveal";
import Figure from "@/components/Figure";
import { Globe, Sparkle, Shield, Gem, Scissors, Ruler } from "@/components/Icons";

const items = [
  {
    Icon: Globe,
    title: "Tecidos italianos",
    desc: "Lãs Super 150's e linhos das mais renomadas tecelagens de Biella.",
  },
  {
    Icon: Ruler,
    title: "Modelagem exclusiva",
    desc: "Um molde criado do zero para o seu corpo — nunca um padrão de prateleira.",
  },
  {
    Icon: Scissors,
    title: "Costura artesanal",
    desc: "Lapelas, casas e acabamentos feitos à mão por alfaiates mestres.",
  },
  {
    Icon: Sparkle,
    title: "Atendimento privativo",
    desc: "Horário reservado, taça de espumante e consultoria de estilo dedicada.",
  },
  {
    Icon: Shield,
    title: "Ajuste vitalício",
    desc: "Seu corpo muda, o caimento acompanha. Ajustes gratuitos para sempre.",
  },
  {
    Icon: Gem,
    title: "Peça única",
    desc: "Forro, botões e monograma personalizados. Nenhuma igual à sua.",
  },
];

export default function Differentials() {
  return (
    <section className="relative bg-ink-soft py-28 lg:py-36">
      <div className="container-lux grid gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        {/* Coluna fixa de apresentação */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal as="p" className="eyebrow">
            Por que a Sarti
          </Reveal>
          <Reveal as="h2" delay={80} className="heading mt-6 text-4xl sm:text-5xl">
            O luxo está no que{" "}
            <span className="italic text-gold">não se vê.</span>
          </Reveal>
          <Reveal as="p" delay={140} className="mt-7 leading-relaxed text-cream-muted">
            Um terno verdadeiramente sob medida se revela nos detalhes invisíveis:
            o interior estruturado à mão, o tecido que respira, o caimento que
            parece natural. É esse rigor silencioso que nos distingue.
          </Reveal>

          <Reveal delay={220} className="group mt-10">
            <Figure
              src="https://images.unsplash.com/photo-1491336477066-31156b5e4f35?q=85&w=1200&auto=format&fit=crop"
              alt="Detalhe de lapela de terno italiano"
              caption="Foto — detalhe de alfaiataria italiana"
              className="aspect-[3/2] w-full"
              imgClassName="transition-transform duration-[1400ms] ease-lux group-hover:scale-105"
            />
          </Reveal>
        </div>

        {/* Grade de diferenciais */}
        <div className="grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2">
          {items.map((it, i) => (
            <Reveal
              key={it.title}
              delay={i * 70}
              className="thread-top group relative bg-ink p-8 transition-colors duration-500 hover:bg-surface"
            >
              <span className="inline-grid h-12 w-12 place-items-center border border-gold/30 text-gold transition-all duration-500 ease-lux group-hover:-translate-y-0.5 group-hover:bg-gold group-hover:text-ink">
                <it.Icon width={22} height={22} />
              </span>
              <h3 className="mt-6 font-serif text-2xl text-cream">{it.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-cream-muted">
                {it.desc}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
