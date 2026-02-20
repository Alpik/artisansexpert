# artisansEXPERT

Landing page showcase pour une marque d'artisans du bâtiment. Projet portfolio — design dark luxury, typographie éditoriale, animations CSS.

## Stack

- **Next.js 16** (App Router)
- **TypeScript**
- **Tailwind CSS v4**
- **Cormorant Garamond + Syne** via `next/font/google`
- **react-hook-form** + **EmailJS** pour le formulaire de contact
- **lucide-react** pour les icônes

## Design

Palette sombre avec accents or chaud (`#BF9944`). L'idée était de créer quelque chose qui ressemble à une marque premium — pas la landing page artisan standard avec du bleu et des ronds.

Quelques choix notables :
- Cormorant Garamond (300 italic) pour les titres display — le contraste avec Syne Black sur le hero est le point central du design
- Grille de séparation `gap-px` avec fond gold border au lieu de cards classiques
- Animations CSS pures (pas de lib) : `heroFadeUp`, `expandLine`, compteurs JS au scroll
- Navbar transparente → glass blur au scroll

## Structure

```
app/
  layout.tsx        # fonts + metadata
  page.tsx          # assemblage des sections
  globals.css       # design system (variables CSS, animations)

components/
  layout/           # Navbar, Footer, MobileCTA
  sections/         # Hero, Services, BeforeAfter, GalleryPreview, Testimonials
  forms/            # QuoteForm (EmailJS)

lib/
  constants.ts      # données marque, services, témoignages
```

## Setup

```bash
npm install
npm run dev
```

Pour activer le formulaire de contact, remplacer dans `components/forms/QuoteForm.tsx` :

```ts
await emailjs.send(
  "YOUR_SERVICE_ID",
  "YOUR_TEMPLATE_ID",
  { ... },
  "YOUR_PUBLIC_KEY"
)
```

par vos identifiants [EmailJS](https://www.emailjs.com/).

## Build

```bash
npm run build
npm run start
```
