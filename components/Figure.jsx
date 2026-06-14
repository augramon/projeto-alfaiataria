"use client";

import { useState } from "react";

/**
 * Imagem com placeholder elegante embutido.
 * Se a foto (src) não carregar, permanece um fundo gradiente sofisticado
 * com a legenda — garantindo que NUNCA apareça imagem quebrada.
 *
 * Troque os `src` por fotos reais da loja quando disponíveis.
 */
export default function Figure({
  src,
  alt = "",
  caption,
  className = "",
  imgClassName = "",
  priority = false,
}) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-surface-2 ${className}`}>
      {/* Placeholder / fallback sempre presente atrás da foto */}
      <div className="absolute inset-0 grid place-items-center bg-gradient-to-br from-surface-2 via-ink-soft to-ink">
        <div className="flex flex-col items-center gap-3 px-6 text-center">
          <span className="font-serif text-3xl text-gold/40">VS</span>
          {caption && (
            <span className="max-w-[18rem] text-[0.7rem] uppercase tracking-widest text-cream-muted/60">
              {caption}
            </span>
          )}
        </div>
      </div>

      {!failed && (
        <img
          src={src}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-[1200ms] ease-lux ${
            loaded ? "opacity-100" : "opacity-0"
          } ${imgClassName}`}
        />
      )}

      {/* Véu escuro para legibilidade e coesão dark-luxe */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
    </div>
  );
}
