# APEX-thema overnemen in een ander project

Drie bestanden, en `voorbeeld.png` om te zien hoe het eruitziet:

| Bestand | Voor |
|---|---|
| `apex-thema.css` | Gewone CSS: HTML, Astro, Vue, Svelte, React zonder Tailwind |
| `shadcn-tailwind.css` | Projecten met Tailwind en shadcn/ui, zoals Lovable |
| `DESIGN.md` | De regels in woorden, voor u en voor AI-hulpmiddelen |

## 1. Lettertypes laden

**Met npm (aanbevolen, alles van de eigen server):**
```bash
npm install @fontsource/libre-caslon-text @fontsource-variable/source-sans-3
```
en bovenaan het hoofdbestand (bv. `main.ts`, `layout.astro` of `_app.tsx`):
```js
import '@fontsource/libre-caslon-text/400.css';
import '@fontsource-variable/source-sans-3/wght.css';
```

**Of via Google Fonts** (eenvoudiger, maar dan laadt Google mee; vermeld dat in de privacyverklaring):
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Libre+Caslon+Text&family=Source+Sans+3:wght@400;600;650;700&display=swap" rel="stylesheet">
```
Gebruikt u Google Fonts, vervang dan in de CSS `'Source Sans 3 Variable'` door `'Source Sans 3'` (staat er al als tweede keuze).

## 2a. Gewone CSS

Kopieer `apex-thema.css` naar het project en laad het na de lettertypes:
```js
import './apex-thema.css';
```
Daarna werken onder meer: `.wrap`, `.sectie`, `.sectie--vlak`, `.sectie--groen`, `.knop`, `.knop--tweede`, `.knop--groot`,
`.kaart`, `.bovenschrift`, `.intro`, `.raster--2`, `.raster--3`, en de kleurvariabelen (`var(--kleur-accent)` enz.).

## 2b. Tailwind en shadcn/ui (Lovable)

1. Open `src/index.css` (of `app/globals.css`).
2. Vervang het bestaande `:root { --background: …; … }`-blok door het blok uit `shadcn-tailwind.css`. Laat een
   `.dark { … }`-blok weg of verwijder het: het thema heeft geen donkere modus.
3. Voeg de lettertypes en kleuren toe aan de Tailwind-configuratie: zie het commentaar onderaan `shadcn-tailwind.css`.

In Lovable kunt u ook gewoon vragen: *"Pas het thema aan volgens DESIGN.md en shadcn-tailwind.css"* en beide bestanden
meegeven.

## 3. DESIGN.md

Leg `DESIGN.md` in de hoofdmap van het nieuwe project. Claude Code, de skill impeccable en Lovable gebruiken het als
leidraad, zodat nieuwe pagina's in dezelfde stijl blijven.
