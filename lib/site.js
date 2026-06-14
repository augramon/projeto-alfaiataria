// =============================================================
//  CONFIGURAÇÃO DA MARCA
//  Edite estes valores para personalizar o site rapidamente.
//  (nome, contato, endereço, redes sociais)
// =============================================================

export const site = {
  name: "VITTORIO SARTI",
  shortName: "Sarti",
  monogram: "VS",
  since: "1987",
  tagline: "Alfaiataria italiana sob medida",

  // >>> TROQUE pelo número real (formato internacional, só dígitos) <<<
  whatsapp: "5599999999999",
  phoneDisplay: "+55 (99) 99999-9999",
  email: "contato@vittoriosarti.com.br",

  instagram: "@vittoriosarti",
  instagramUrl: "https://instagram.com/",

  address: {
    line1: "Rua Oscar Freire, 1200 — Jardins",
    line2: "São Paulo · SP",
    mapsUrl: "https://maps.google.com/?q=Rua+Oscar+Freire+São+Paulo",
  },

  hours: [
    { d: "Segunda a Sexta", h: "10h às 20h" },
    { d: "Sábado", h: "10h às 16h" },
    { d: "Domingo", h: "Sob agendamento" },
  ],
};

// Monta um link wa.me com mensagem opcional pré-preenchida
export function wa(message) {
  const base = `https://wa.me/${site.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const nav = [
  { label: "O Ateliê", href: "#atelie" },
  { label: "Coleções", href: "#colecoes" },
  { label: "Processo", href: "#processo" },
  { label: "Depoimentos", href: "#depoimentos" },
  { label: "Contato", href: "#contato" },
];
