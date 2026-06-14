import { Cormorant, Montserrat } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

const cormorant = Cormorant({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata = {
  title: `${site.name} — ${site.tagline}`,
  description:
    "Alfaiataria italiana sob medida. Ternos, smokings e camisaria criados peça a peça para o homem que entende o valor dos detalhes. Agende sua prova privativa.",
  keywords: [
    "alfaiataria",
    "terno sob medida",
    "ternos de luxo",
    "smoking",
    "alfaiataria italiana",
    "moda masculina de luxo",
  ],
  openGraph: {
    title: `${site.name} — ${site.tagline}`,
    description:
      "Ternos sob medida com tecidos italianos e atendimento privativo. Vista-se de presença.",
    type: "website",
    locale: "pt_BR",
  },
  robots: { index: true, follow: true },
};

export const viewport = {
  themeColor: "#0B0A09",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="pt-BR"
      className={`${cormorant.variable} ${montserrat.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
