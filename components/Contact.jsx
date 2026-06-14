"use client";

import { useState } from "react";
import Reveal from "@/components/Reveal";
import { site, wa } from "@/lib/site";
import {
  WhatsApp,
  MapPin,
  Clock,
  Phone,
  Mail,
  Instagram,
  ArrowRight,
} from "@/components/Icons";

const services = [
  "Terno sob medida",
  "Smoking / Black Tie",
  "Casual sartorial",
  "Camisaria & acessórios",
];

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: services[0],
    message: "",
  });

  const update = (key) => (e) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const text =
      `Olá, ${site.name}! Gostaria de agendar um atendimento.\n\n` +
      `• Nome: ${form.name || "—"}\n` +
      `• Telefone: ${form.phone || "—"}\n` +
      `• Interesse: ${form.service}\n` +
      (form.message ? `• Mensagem: ${form.message}\n` : "");
    window.open(wa(text), "_blank", "noopener,noreferrer");
  };

  return (
    <section id="contato" className="relative bg-ink-soft py-28 lg:py-36">
      <div className="container-lux grid gap-14 lg:grid-cols-2 lg:gap-20">
        {/* Lado informativo */}
        <div>
          <Reveal as="p" className="eyebrow">
            Contato
          </Reveal>
          <Reveal as="h2" delay={80} className="heading mt-6 text-4xl sm:text-5xl">
            Agende sua{" "}
            <span className="italic text-gold">prova privativa.</span>
          </Reveal>
          <Reveal as="p" delay={140} className="mt-7 max-w-md leading-relaxed text-cream-muted">
            Reserve um horário no ateliê ou fale conosco diretamente pelo
            WhatsApp. Responderemos com a atenção que o seu projeto merece.
          </Reveal>

          <Reveal delay={200} className="mt-10 space-y-5">
            <InfoRow Icon={MapPin} title="Ateliê">
              {site.address.line1}
              <br />
              {site.address.line2}
            </InfoRow>
            <InfoRow Icon={Clock} title="Horários">
              {site.hours.map((h) => (
                <span key={h.d} className="block">
                  {h.d}: <span className="text-cream/80">{h.h}</span>
                </span>
              ))}
            </InfoRow>
            <InfoRow Icon={Phone} title="Telefone">
              {site.phoneDisplay}
            </InfoRow>
            <InfoRow Icon={Mail} title="E-mail">
              {site.email}
            </InfoRow>
          </Reveal>

          <Reveal delay={260} className="mt-10 flex flex-wrap gap-4">
            <a
              href={wa(`Olá! Gostaria de agendar uma prova na ${site.name}.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold"
            >
              <WhatsApp width={16} height={16} />
              Falar no WhatsApp
            </a>
            <a
              href={site.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
            >
              <Instagram width={16} height={16} />
              {site.instagram}
            </a>
          </Reveal>
        </div>

        {/* Formulário */}
        <Reveal delay={120}>
          <form
            onSubmit={handleSubmit}
            className="border border-line bg-ink p-7 sm:p-9"
          >
            <p className="font-serif text-2xl text-cream">
              Solicite seu atendimento
            </p>
            <p className="mt-2 text-sm text-cream-muted">
              Preencha e enviaremos sua solicitação pelo WhatsApp.
            </p>

            <div className="mt-8 space-y-5">
              <Field
                id="name"
                label="Nome completo"
                value={form.name}
                onChange={update("name")}
                placeholder="Como podemos chamá-lo?"
                required
              />
              <Field
                id="phone"
                label="Telefone / WhatsApp"
                type="tel"
                value={form.phone}
                onChange={update("phone")}
                placeholder="(11) 90000-0000"
                required
              />

              <div className="group">
                <label
                  htmlFor="service"
                  className="mb-2 block text-[0.72rem] font-medium uppercase tracking-widest text-cream-muted transition-colors duration-300 group-focus-within:text-gold"
                >
                  Interesse
                </label>
                <select
                  id="service"
                  value={form.service}
                  onChange={update("service")}
                  className="w-full border border-line bg-ink-soft px-4 py-3 text-cream outline-none transition-colors focus:border-gold"
                >
                  {services.map((s) => (
                    <option key={s} value={s} className="bg-ink-soft">
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <div className="group">
                <label
                  htmlFor="message"
                  className="mb-2 block text-[0.72rem] font-medium uppercase tracking-widest text-cream-muted transition-colors duration-300 group-focus-within:text-gold"
                >
                  Mensagem{" "}
                  <span className="lowercase tracking-normal text-cream-muted/60">
                    (opcional)
                  </span>
                </label>
                <textarea
                  id="message"
                  rows={4}
                  value={form.message}
                  onChange={update("message")}
                  placeholder="Conte-nos sobre a ocasião, prazo ou preferências…"
                  className="w-full resize-none border border-line bg-ink-soft px-4 py-3 text-cream placeholder:text-cream-muted/50 outline-none transition-colors focus:border-gold"
                />
              </div>
            </div>

            <button type="submit" className="btn-gold mt-8 w-full">
              Enviar solicitação
              <ArrowRight width={16} height={16} />
            </button>
            <p className="mt-4 text-center text-[0.7rem] text-cream-muted/70">
              Ao enviar, você será direcionado ao nosso WhatsApp.
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

function InfoRow({ Icon, title, children }) {
  return (
    <div className="group flex gap-4">
      <span className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center border border-line text-gold transition-all duration-500 ease-lux group-hover:-translate-y-0.5 group-hover:border-gold group-hover:bg-gold group-hover:text-ink">
        <Icon width={18} height={18} />
      </span>
      <div>
        <p className="text-[0.7rem] font-medium uppercase tracking-widest text-cream-muted">
          {title}
        </p>
        <p className="mt-1 leading-relaxed text-cream">{children}</p>
      </div>
    </div>
  );
}

function Field({ id, label, ...rest }) {
  return (
    <div className="group">
      <label
        htmlFor={id}
        className="mb-2 block text-[0.72rem] font-medium uppercase tracking-widest text-cream-muted transition-colors duration-300 group-focus-within:text-gold"
      >
        {label}
      </label>
      <input
        id={id}
        className="w-full border border-line bg-ink-soft px-4 py-3 text-cream placeholder:text-cream-muted/50 outline-none transition-colors focus:border-gold"
        {...rest}
      />
    </div>
  );
}
