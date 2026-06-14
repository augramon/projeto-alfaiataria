import Reveal from "@/components/Reveal";
import { Calendar, Ruler, Scissors, Gem } from "@/components/Icons";

const steps = [
  {
    n: "01",
    Icon: Calendar,
    title: "Agendamento",
    desc: "Marque uma visita privativa ao ateliê. Sem pressa, sem fila — apenas você e o seu projeto.",
  },
  {
    n: "02",
    Icon: Ruler,
    title: "Medidas & Tecidos",
    desc: "Tiramos mais de 20 medidas e selecionamos juntos o tecido, o forro e cada detalhe da peça.",
  },
  {
    n: "03",
    Icon: Scissors,
    title: "Provas",
    desc: "Três provas dedicadas garantem o caimento perfeito. Ajustamos até o último milímetro.",
  },
  {
    n: "04",
    Icon: Gem,
    title: "Entrega",
    desc: "Sua peça finalizada, pronta para vestir presença. Com ajuste vitalício incluído.",
  },
];

export default function Process() {
  return (
    <section id="processo" className="relative overflow-hidden bg-ink py-28 lg:py-36">
      <div className="bg-weave pointer-events-none absolute inset-0 opacity-60" />
      <div className="container-lux relative">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal as="p" className="eyebrow justify-center">
            O Processo
          </Reveal>
          <Reveal as="h2" delay={80} className="heading mt-6 text-4xl sm:text-5xl">
            Do tecido ao{" "}
            <span className="italic text-gold">terno perfeito.</span>
          </Reveal>
          <Reveal as="p" delay={140} className="mt-6 text-cream-muted">
            Quatro etapas conduzidas com a calma que a alta alfaiataria exige.
          </Reveal>
        </div>

        <div className="mt-16 grid overflow-hidden border border-line sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal
              key={s.n}
              delay={i * 90}
              className="thread-top group relative -ml-px -mt-px border border-line bg-ink-soft p-8 transition-colors duration-500 hover:bg-surface"
            >
              <span className="font-serif text-5xl text-gold/25 transition-colors duration-500 group-hover:text-gold/50">
                {s.n}
              </span>
              <s.Icon
                width={28}
                height={28}
                className="mt-6 text-gold transition-transform duration-500 ease-lux group-hover:-translate-y-1"
              />
              <h3 className="mt-5 font-serif text-2xl text-cream">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-cream-muted">
                {s.desc}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
