import Reveal from "@/components/Reveal";
import { Quote } from "@/components/Icons";

const testimonials = [
  {
    quote:
      "Nunca um terno tinha vestido tão bem. A diferença de um corte sob medida é absurda — me sinto outro homem ao colocá-lo.",
    name: "Ricardo Almeida",
    role: "Advogado · São Paulo",
  },
  {
    quote:
      "Fiz o smoking do meu casamento na Sarti. Atendimento impecável, do espumante na chegada ao acabamento das lapelas. Inesquecível.",
    name: "Felipe Tavares",
    role: "Empresário",
  },
  {
    quote:
      "O ajuste vitalício me conquistou. Cinco anos depois, meu primeiro terno continua perfeito. É um investimento, não uma compra.",
    name: "André Monteiro",
    role: "Diretor financeiro",
  },
];

export default function Testimonials() {
  return (
    <section id="depoimentos" className="relative bg-ink py-28 lg:py-36">
      <div className="container-lux">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal as="p" className="eyebrow justify-center">
            Depoimentos
          </Reveal>
          <Reveal as="h2" delay={80} className="heading mt-6 text-4xl sm:text-5xl">
            A palavra de quem{" "}
            <span className="italic text-gold">veste presença.</span>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal
              key={t.name}
              delay={i * 100}
              className="thread-top group relative flex h-full flex-col border border-line bg-ink-soft p-8 transition-colors duration-500 hover:border-gold/40"
            >
              <Quote
                width={34}
                height={34}
                className="text-gold/60 transition-colors duration-500 group-hover:text-gold"
              />
              <p className="mt-6 flex-1 font-serif text-xl leading-relaxed text-cream/90">
                “{t.quote}”
              </p>
              <div className="mt-8 border-t border-line pt-5">
                <p className="font-medium tracking-wide text-cream">{t.name}</p>
                <p className="mt-1 text-[0.72rem] uppercase tracking-widest text-gold">
                  {t.role}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
