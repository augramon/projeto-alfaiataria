"use client";

import { useEffect, useState } from "react";
import { site, nav, wa } from "@/lib/site";
import { WhatsApp, Menu, Close } from "@/components/Icons";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Trava o scroll do body quando o menu mobile está aberto
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-lux ${
        scrolled || open
          ? "border-b border-line bg-ink/90 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav className="flex w-full items-center justify-between px-6 py-3 lg:px-8">
        {/* Logo */}
        <a
          href="#top"
          className="group"
          aria-label={`${site.name} — início`}
        >
          <span className="font-serif text-base tracking-[0.24em] text-cream transition-colors duration-300 group-hover:text-gold">
            {site.name}
          </span>
        </a>

        {/* Links desktop */}
        <ul className="hidden items-center gap-8 lg:flex">
          {nav.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="link-underline text-[0.8rem] uppercase tracking-widest"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA desktop */}
        <a
          href={wa(
            `Olá! Gostaria de agendar uma prova na ${site.name}.`
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden items-center border border-gold/40 px-5 py-2 text-[0.72rem] font-medium uppercase tracking-widest text-gold transition-all duration-300 ease-lux hover:bg-gold hover:text-ink lg:inline-flex"
        >
          Agendar prova
        </a>

        {/* Botão menu mobile */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="grid h-11 w-11 place-items-center text-cream lg:hidden"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
        >
          {open ? <Close /> : <Menu />}
        </button>
      </nav>

      {/* Menu mobile */}
      <div
        className={`overflow-hidden border-t border-line bg-ink/95 backdrop-blur-md transition-[max-height,opacity] duration-500 ease-lux lg:hidden ${
          open ? "max-h-[28rem] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="flex w-full flex-col gap-1 px-6 py-4 lg:px-8">
          {nav.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={() => setOpen(false)}
                className="block py-3 font-serif text-2xl text-cream/90 transition-all duration-300 ease-lux hover:translate-x-1.5 hover:text-gold"
              >
                {item.label}
              </a>
            </li>
          ))}
          <li className="pt-3">
            <a
              href={wa(`Olá! Gostaria de agendar uma prova na ${site.name}.`)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="btn-gold w-full"
            >
              <WhatsApp width={16} height={16} />
              Agendar prova
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
