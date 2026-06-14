import Reveal from "@/components/Reveal";
import { ZoomParallax } from "@/components/ui/zoom-parallax";
import { Component as EtheralShadow } from "@/components/ui/etheral-shadow";
import { ArrowRight, WhatsApp } from "@/components/Icons";
import { wa, site } from "@/lib/site";

// Nomes das linhas — exibidos como legenda enxuta sob o zoom cinematográfico.
const lines = [
  "Ternos sob medida",
  "Smoking & Black Tie",
  "Casual Sartorial",
  "Camisaria & Acessórios",
];

// Ternos italianos refinados para o efeito de zoom parallax.
// Resoluções dimensionadas pelo quanto cada caixa amplia (índice 2 = smoking,
// que preenche a tela ao fim do zoom).
const parallaxImages = [
  {
    // destaque, centro
    src: "/terno-alfaiate2.png",
    alt: "Homem ajustando terno azul-marinho sob medida em atelier",
  },
  {
    // topo
    src: "https://i.pinimg.com/1200x/20/8c/c5/208cc5ee4fe1d64b4578afba95df475f.jpg",
    alt: "Terno italiano sob medida",
  },
  {
    // esquerda cima
    src: "https://i.pinimg.com/1200x/8a/72/0c/8a720cad654c75c3e7cf8ca57feb3a7d.jpg",
    alt: "Smoking e black tie sob medida",
  },
  {
    // direita
    src: "https://i.pinimg.com/736x/d9/23/e0/d923e003c91b05407bbb41707663a292.jpg",
    alt: "Terno italiano com lenço de bolso",
  },
  {
    // baixo
    src: "https://images.unsplash.com/photo-1611937663641-5cef5189d71b?q=85&w=1600&auto=format&fit=crop",
    alt: "Detalhe de lapela e lenço de seda",
  },
  {
    // esquerda baixo
    src: "https://images.unsplash.com/photo-1603394151492-5e9b974b090b?q=85&w=1920&auto=format&fit=crop",
    alt: "Abotoamento de terno sob medida",
  },
  {
    // direita baixo
    src: "https://i.pinimg.com/736x/09/f9/97/09f9975d3897fc76d356fda76f680465.jpg",
    alt: "Terno risca de giz com abotoamento duplo em atelier de alfaiataria",
  },
];

export default function Collections() {
  return (
    <section id="colecoes" className="relative bg-ink-soft py-28 lg:py-36">
      {/* Textura etérea bem sutil no fundo — apenas um respiro de profundidade */}
      <div className="pointer-events-none absolute inset-0 -z-10 select-none opacity-[0.12]">
        <EtheralShadow
          color="rgba(201, 162, 39, 1)"
          noise={{ opacity: 0.85, scale: 1.1 }}
          sizing="fill"
        />
      </div>

      <div className="container-lux">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal as="p" className="eyebrow justify-center">
            Coleções
          </Reveal>
          <Reveal as="h2" delay={80} className="heading mt-6 text-4xl sm:text-5xl">
            Peças pensadas para{" "}
            <span className="italic text-gold">cada ocasião.</span>
          </Reveal>
          <Reveal as="p" delay={140} className="mt-6 text-cream-muted">
            Role para percorrer nossas linhas — do terno sob medida à camisaria —
            e agende uma curadoria privativa para descobrir o que veste melhor a
            sua história.
          </Reveal>
        </div>
      </div>

      {/* Zoom parallax cinematográfico — revela o smoking em destaque ao final */}
      <div className="mt-16">
        <ZoomParallax
          images={parallaxImages}
          overlay={
            <div className="flex h-full w-full items-center justify-center">
              <div className="text-shadow-lux pointer-events-auto mx-auto max-w-xl px-6 text-center">
                <p className="eyebrow justify-center">Coleção em destaque</p>
                <h3 className="heading mt-5 text-shadow-lux text-shadow-letters text-4xl sm:text-6xl">
                  Smoking & <span className="italic text-gold">Black Tie</span>
                </h3>
                <p className="mx-auto mt-5 max-w-md leading-relaxed text-cream/95">
                  Para as noites que pedem reverência. Lapela em seda, caimento
                  impecável e o acabamento à mão que distingue um black tie de
                  verdade.
                </p>
                <a
                  href={wa(
                    `Olá! Tenho interesse na linha Smoking & Black Tie da ${site.name}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold mt-8"
                >
                  <WhatsApp width={16} height={16} />
                  Falar sobre o smoking
                </a>
              </div>
            </div>
          }
        />
      </div>

      {/* Legenda das linhas + chamada para ação */}
      <div className="container-lux mt-20 text-center">
        <Reveal>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-3 text-[0.74rem] uppercase tracking-widest text-cream-muted sm:gap-x-6">
            {lines.map((name, i) => (
              <span key={name} className="flex items-center gap-4 sm:gap-6">
                {i > 0 && (
                  <span className="h-1 w-1 rounded-full bg-gold/60" aria-hidden="true" />
                )}
                <span className="transition-colors duration-300 hover:text-cream">
                  {name}
                </span>
              </span>
            ))}
          </div>
        </Reveal>

        <Reveal delay={120} className="mt-10">
          <a
            href={wa(
              `Olá! Gostaria de agendar uma curadoria privativa na ${site.name}.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold"
          >
            Agendar curadoria privativa
            <ArrowRight width={16} height={16} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
