'use client';

import { useScroll, useTransform, motion } from 'framer-motion';
import { useEffect, useRef, useState, type ReactNode } from 'react';

interface Image {
    src: string;
    alt?: string;
}

interface ZoomParallaxProps {
    /** Array of images to be displayed in the parallax effect max 7 images */
    images: Image[];
    /** Optional content revealed smoothly on top of the final image as the zoom completes */
    overlay?: ReactNode;
}

export function ZoomParallax({ images, overlay }: ZoomParallaxProps) {
    const container = useRef(null);
    const { scrollYProgress } = useScroll({
        target: container,
        offset: ['start start', 'end end'],
    });

    // O zoom completa cedo no scroll; o restante é um "hold" com a imagem final
    // parada, durante o qual as informações ficam fixas na tela.
    const ZOOM_END = 0.4;

    const scale4 = useTransform(scrollYProgress, [0, ZOOM_END], [1, 4]);
    const scale5 = useTransform(scrollYProgress, [0, ZOOM_END], [1, 5]);
    const scale6 = useTransform(scrollYProgress, [0, ZOOM_END], [1, 6]);
    const scale8 = useTransform(scrollYProgress, [0, ZOOM_END], [1, 8]);
    const scale9 = useTransform(scrollYProgress, [0, ZOOM_END], [1, 9]);

    const scales = [scale4, scale5, scale6, scale5, scale6, scale8, scale9];

    // Revelação das informações via IntersectionObserver (determinístico):
    // um sentinela próximo ao fim do container dispara o estado, que mantém
    // o conteúdo fixo enquanto a seção está fixada na tela.
    const sentinel = useRef<HTMLDivElement>(null);
    const [revealed, setRevealed] = useState(false);

    useEffect(() => {
        const el = sentinel.current;
        if (!el) return;
        const observer = new IntersectionObserver(
            ([entry]) => setRevealed(entry.isIntersecting),
            { threshold: 0 },
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    return (
        <div ref={container} className="relative h-[300vh]">
            <div className="sticky top-0 h-screen overflow-hidden">
                {images.map(({ src, alt }, index) => {
                    const scale = scales[index % scales.length];

                    return (
                        <motion.div
                            key={index}
                            style={{ scale }}
                            className={`absolute top-0 flex h-full w-full items-center justify-center ${index === 1 ? '[&>div]:!-top-[30vh] [&>div]:!left-[5vw] [&>div]:!h-[30vh] [&>div]:!w-[35vw]' : ''} ${index === 2 ? '[&>div]:!-top-[10vh] [&>div]:!-left-[25vw] [&>div]:!h-[45vh] [&>div]:!w-[20vw]' : ''} ${index === 3 ? '[&>div]:!left-[27.5vw] [&>div]:!h-[25vh] [&>div]:!w-[25vw]' : ''} ${index === 4 ? '[&>div]:!top-[27.5vh] [&>div]:!left-[5vw] [&>div]:!h-[25vh] [&>div]:!w-[20vw]' : ''} ${index === 5 ? '[&>div]:!top-[27.5vh] [&>div]:!-left-[22.5vw] [&>div]:!h-[25vh] [&>div]:!w-[30vw]' : ''} ${index === 6 ? '[&>div]:!top-[22.5vh] [&>div]:!left-[25vw] [&>div]:!h-[15vh] [&>div]:!w-[15vw]' : ''} `}
                        >
                            <div className="relative h-[25vh] w-[25vw]">
                                <img
                                    src={src || '/placeholder.svg'}
                                    alt={alt || `Parallax image ${index + 1}`}
                                    className="h-full w-full object-cover"
                                />
                            </div>
                        </motion.div>
                    );
                })}

                {overlay ? (
                    // Surge ao fim do zoom e permanece fixo durante o hold.
                    <div
                        className={`absolute inset-0 z-10 transition-all duration-700 ease-out ${
                            revealed
                                ? 'translate-y-0 opacity-100'
                                : 'pointer-events-none translate-y-4 opacity-0'
                        }`}
                    >
                        {overlay}
                    </div>
                ) : null}
            </div>

            {/* Sentinela: ao entrar na viewport (perto do fim), revela o overlay. */}
            <div
                ref={sentinel}
                aria-hidden="true"
                className="pointer-events-none absolute left-0 h-px w-full"
                style={{ top: '78%' }}
            />
        </div>
    );
}
