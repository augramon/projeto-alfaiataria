"use client";

import { useEffect, useState } from "react";
import { site, wa } from "@/lib/site";
import { WhatsApp } from "@/components/Icons";

export default function FloatingWhatsApp() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href={wa(`Olá! Gostaria de agendar uma prova na ${site.name}.`)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
      className={`fixed bottom-6 right-6 z-40 grid h-14 w-14 place-items-center rounded-full bg-gold text-ink shadow-[0_10px_40px_-8px_rgba(201,162,39,0.7)] transition-all duration-500 ease-lux hover:scale-110 hover:bg-gold-soft hover:shadow-[0_16px_50px_-8px_rgba(201,162,39,0.85)] ${
        show
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <WhatsApp width={26} height={26} />
    </a>
  );
}
