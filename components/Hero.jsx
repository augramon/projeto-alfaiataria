"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { site, wa } from "@/lib/site";
import { WhatsApp, ArrowDown } from "@/components/Icons";
import SmoothScrollHero from "@/components/ui/smooth-scroll-hero";

// Altura de scroll usada pela animação do topo. O conteúdo é sincronizado
// com essa mesma distância de rolagem.
const SCROLL_HEIGHT = 1500;

export default function Hero() {
  return (
    <section id="top" className="relative w-full">
      <SmoothScrollHero
        scrollHeight={SCROLL_HEIGHT}
        desktopImage="/atelier-hero.png"
        mobileImage="/atelier-hero.png"
        initialClipPercentage={25}
        finalClipPercentage={75}
      >
        <HeroContent />
      </SmoothScrollHero>
    </section>
  );
}

function HeroContent() {
  const { scrollY } = useScroll();

  // Escurecimento radial suave atrás do texto: legibilidade no centro,
  // bordas preservando a imagem do fundo.
  const scrimOpacity = useTransform(scrollY, [300, SCROLL_HEIGHT], [0, 0.9]);

  // Indicador de scroll some assim que o conteúdo começa a aparecer.
  const hintOpacity = useTransform(scrollY, [0, 500], [1, 0]);

  return (
    <div className="relative flex h-full items-center justify-center">
      {/* Scrim radial discreto, sem ofuscar a imagem */}
      <motion.div
        style={{ opacity: scrimOpacity }}
        className="absolute inset-0 bg-[radial-gradient(62%_62%_at_50%_50%,rgba(11,10,9,0.62)_0%,rgba(11,10,9,0.28)_46%,transparent_74%)]"
      />

      <div className="container-lux relative">
        <div className="pointer-events-auto mx-auto max-w-4xl text-center">
          <Stagger range={[650, 1050]}>
            <p className="eyebrow justify-center">{site.tagline}</p>
          </Stagger>

          <Stagger range={[820, 1240]}>
            <h1 className="heading mt-8 text-shadow-lux text-6xl leading-[1.02] sm:text-7xl lg:text-[8.5rem]">
              Vista-se de <span className="italic text-gold">presença.</span>
            </h1>
          </Stagger>

          <Stagger range={[1000, 1360]}>
            <p className="mx-auto mt-8 max-w-xl text-balance text-base font-light leading-relaxed tracking-wide text-cream/85 text-shadow-lux sm:text-lg">
              Ternos sob medida em tecidos italianos, com modelagem exclusiva e
              atendimento privativo.
            </p>
          </Stagger>

          <Stagger range={[1180, SCROLL_HEIGHT]}>
            <div className="mt-12 flex justify-center">
              <a
                href={wa(
                  `Olá! Gostaria de agendar uma prova privativa na ${site.name}.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold"
              >
                <WhatsApp width={16} height={16} />
                Agendar prova
              </a>
            </div>
          </Stagger>
        </div>
      </div>

      {/* Indicador de scroll inicial */}
      <motion.a
        href="#atelie"
        aria-label="Rolar para explorar"
        style={{ opacity: hintOpacity }}
        className="pointer-events-auto absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[0.65rem] uppercase tracking-widest text-cream-muted motion-safe:animate-bounce sm:flex"
      >
        Role para explorar
        <ArrowDown width={20} height={20} />
      </motion.a>
    </div>
  );
}

// Revela o conteúdo (fade + leve subida) ao longo de uma faixa de scrollY,
// criando o efeito escalonado conforme a imagem do topo se expande.
function Stagger({ range, children }) {
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, range, [0, 1]);
  const y = useTransform(scrollY, range, [28, 0]);

  return (
    <motion.div style={{ opacity, y }} className="will-change-transform">
      {children}
    </motion.div>
  );
}
