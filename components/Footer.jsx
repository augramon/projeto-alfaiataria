import { site, nav, wa } from "@/lib/site";
import { Instagram, Mail, Phone } from "@/components/Icons";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-ink">
      <div className="container-lux py-16">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          {/* Marca */}
          <div>
            <div className="flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center border border-gold/50 font-serif text-sm tracking-widest text-gold">
                {site.monogram}
              </span>
              <span className="font-serif text-lg tracking-[0.18em] text-cream">
                {site.name}
              </span>
            </div>
            <p className="mt-5 max-w-xs leading-relaxed text-cream-muted">
              Alfaiataria italiana sob medida desde {site.since}. A arte de
              vestir presença, ponto a ponto.
            </p>
          </div>

          {/* Navegação */}
          <div>
            <p className="text-[0.72rem] font-medium uppercase tracking-widest text-gold">
              Navegação
            </p>
            <ul className="mt-5 space-y-3">
              {nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="link-underline">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contato */}
          <div>
            <p className="text-[0.72rem] font-medium uppercase tracking-widest text-gold">
              Contato
            </p>
            <ul className="mt-5 space-y-3 text-cream-muted">
              <li className="flex items-center gap-3">
                <Phone width={16} height={16} className="text-gold" />
                {site.phoneDisplay}
              </li>
              <li className="flex items-center gap-3">
                <Mail width={16} height={16} className="text-gold" />
                {site.email}
              </li>
              <li className="flex items-center gap-3">
                <Instagram width={16} height={16} className="text-gold" />
                <a
                  href={site.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline"
                >
                  {site.instagram}
                </a>
              </li>
            </ul>
            <p className="mt-5 leading-relaxed text-cream-muted">
              {site.address.line1}
              <br />
              {site.address.line2}
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-line pt-7 text-center sm:flex-row sm:text-left">
          <p className="text-[0.72rem] uppercase tracking-widest text-cream-muted/70">
            {/* © {new Date().getFullYear()} {site.name}. Todos os direitos */}
            © {new Date().getFullYear()} {site.name}. Todos os direitos
            reservados.
          </p>
          <p className="text-[0.72rem] uppercase tracking-widest text-cream-muted/70">
            Feito por RAMAUG_DEV
          </p>
        </div>
      </div>
    </footer>
  );
}
