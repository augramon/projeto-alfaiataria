# VITTORIO SARTI — Vitrine de Alfaiataria de Luxo

Site institucional (vitrine + contato via WhatsApp) para loja de ternos de luxo.
Construído em **Next.js 14 (App Router)** + **Tailwind CSS**, estética _dark luxe_
(preto + dourado), tipografia **Cormorant + Montserrat** e animações elegantes
que respeitam o desempenho e a acessibilidade.

## Como rodar

```bash
npm install        # instala dependências (já feito)
npm run dev        # ambiente de desenvolvimento → http://localhost:3000
npm run build      # build de produção
npm run start      # roda o build de produção
```

## Estrutura

```
app/
  layout.jsx        # fontes (Cormorant/Montserrat), SEO, metadados
  page.jsx          # composição das seções
  globals.css       # tokens, estilos base, animação de reveal, reduced-motion
components/
  Navbar.jsx        # menu fixo (transparente → sólido) + menu mobile
  Hero.jsx          # capa full-screen com zoom lento
  Manifesto.jsx     # "O Ateliê" — história e diferenciais de ofício
  Collections.jsx   # grade de coleções (categorias)
  Process.jsx       # 4 etapas do atendimento
  Differentials.jsx # por que a Sarti (vantagens)
  Testimonials.jsx  # depoimentos
  Contact.jsx       # formulário que abre o WhatsApp pré-preenchido
  Footer.jsx        # rodapé
  FloatingWhatsApp.jsx
  Reveal.jsx        # animação de entrada no scroll (IntersectionObserver)
  Figure.jsx        # imagem com placeholder elegante / fallback
  Icons.jsx         # ícones SVG (sem emojis)
lib/
  site.js           # >>> EDITE AQUI: nome, WhatsApp, endereço, redes <<<
```

## Personalização rápida

1. **Dados da loja** — edite `lib/site.js`:
   - `whatsapp`: número real no formato internacional só com dígitos (ex.: `5511988887777`)
   - nome, e-mail, endereço, Instagram, horários.
2. **Fotos** — troque os `src` (URLs do Unsplash) nos componentes
   `Hero`, `Manifesto`, `Collections` e `Differentials` pelas fotos reais da loja.
   Se uma imagem não carregar, aparece automaticamente um placeholder elegante
   (nunca imagem quebrada).
3. **Cores / fontes** — ajuste os tokens em `tailwind.config.js` (paleta `gold`,
   `ink`, `cream`) e o par de fontes em `app/layout.jsx`.
4. **Textos** — todo o conteúdo está em português, direto nos componentes.

## Decisões de design

- **Desempenho:** página estática (~92 kB de JS no 1º load); animações usam só
  `transform`/`opacity`; imagens com `loading="lazy"`; fontes self-hosted.
- **Acessibilidade:** contraste alto, foco visível para teclado, `prefers-reduced-motion`
  respeitado, labels nos campos de formulário, alvos de toque ≥ 44px.
- **Conversão:** CTA de WhatsApp fixo na navbar, botão flutuante e formulário que
  encaminha a solicitação direto para o WhatsApp (sem necessidade de backend).
