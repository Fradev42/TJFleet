/**
 * ─────────────────────────────────────────────────────────────
 *  GEGEVENS VAN DEZE SITE.
 *  Wat voor alle APEX-merken gelijk is (adres, btw, telefoon) komt uit de repo apex-detailing, huisstijl/bron.mjs.
 *  Pas dit bestand aan; de rest van de site leest het automatisch.
 *  Wat er nog moet gebeuren voor de livegang: zie TODO-LIVEGANG.md.
 * ─────────────────────────────────────────────────────────────
 */

import { bedrijf, merk } from './huisstijl/bedrijf.js';

export const site = {
  /** Naam van de dienst, zoals ze overal op de site verschijnt. */
  naam: 'APEX Collection Care',

  /**
   * Tekst van het logo, voor schermlezers en zoekmachines.
   * Het logo staat in public/logo/: logo.svg (liggend, kop op tablet/desktop en footer), apex-2-gestapeld-kleur.svg (kop op smartphone),
   * de monogrammen (app-voorbeeld) en de crème/groene varianten. Favicon: public/favicon.svg. Na een nieuw logo: npm run merkbeelden.
   */
  logoAlt: 'APEX Collection Care',

  /** Korte ondertitel bij de naam (logo-regel in de kop). */
  baseline: 'Beheer en verzorging van klassieke en exclusieve wagens',

  /**
   * Basis-URL van de website, zonder slash op het einde. DE ENIGE PLEK waar het domein staat:
   * canonicals, Open Graph, sitemap, robots.txt en JSON-LD worden hieruit opgebouwd
   * (astro.config.mjs leest deze waarde als `site`).
   */
  url: 'https://www.apexcollectioncare.be',

  /**
   * Eigen telefoonnummer van APEX Collection Care, hetzelfde als op de visitekaartjes
   * (beslist 30 december 2026). APEX Detailing heeft een ander nummer.
   */
  telefoon: merk.telefoon,

  /** WhatsApp-nummer, internationaal zonder + of spaties. Voorlopig nog het gedeelde nummer, niet dat van `telefoon`. */
  whatsapp: bedrijf.whatsapp,

  email: merk.email,

  /**
   * Vestigingen zoals ze op de site getoond worden (zonder straat en huisnummer).
   * De vestiging in Sint-Eloois-Winkel is sinds 16 december 2026 ook de maatschappelijke zetel (site.adres).
   */
  vestigingen: [
    { gemeente: 'Sint-Eloois-Winkel', postcode: '8880', provincie: 'West-Vlaanderen' },
  ],

  /**
   * Volledig adres van de maatschappelijke zetel (wettelijke vermelding, WER), adreswijziging 16 december 2026:
   * getoond in de footer, op /contact/ en in de privacyverklaring.
   */
  adres: bedrijf.adres,

  /** Juridische naam van de onderneming, getoond bij het adres en het ondernemingsnummer. */
  juridischeNaam: bedrijf.juridischeNaam,

  /** Ondernemingsnummer, bv. 'BE 0123.456.789'. */
  btwNummer: bedrijf.btwNummer,
  /** Rechtspersonenregister (WER): de ondernemingsrechtbank van de maatschappelijke zetel (Ledegem: Gent, afdeling Kortrijk). */
  rpr: bedrijf.rpr,
  /**
   * Officiële profielen van het bedrijf elders, voor schema.org (sameAs). Helpt Google om site en profielen te koppelen.
   * Ook getoond in de footer. Handles gekozen 16 december 2026. Het Google Bedrijfsprofiel komt erbij na de verificatie (link "Delen").
   */
  profielen: [
    { naam: 'Instagram', url: 'https://www.instagram.com/apexcollectioncare/' },
    { naam: 'Facebook', url: 'https://www.facebook.com/apexcollectioncare' },
    { naam: 'LinkedIn', url: 'https://www.linkedin.com/company/apex-collection-care/' },
  ] as { naam: string; url: string }[],

  /** Openingsuren voor schema.org (zaterdag op afspraak hoort hier bewust niet bij). */
  openingsuren: { dagen: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], van: '09:00', tot: '18:00' },

  /** Bereikbaarheid, getoond op de contactpagina. */
  bereikbaarheid: [
    'Klanten: altijd bereikbaar via hun vaste aanspreekpunt',
    'Nieuwe aanvragen: maandag tot vrijdag van 9 tot 18 uur',
    'Zaterdag op afspraak',
    'Afspraken bij u thuis of in uw stalling, in heel Oost- en West-Vlaanderen',
  ],

  /** Werkgebied, voor de tekst en voor schema.org. */
  regio: ['Oost-Vlaanderen', 'West-Vlaanderen'],
  /** Werkgebied zoals het in lopende tekst verschijnt. */
  regioTekst: 'Oost- en West-Vlaanderen',
} as const;

/**
 * Contactformulier (kennismaking aanvragen) op /contact/.
 * Het formulier post naar een Cloudflare Pages Function (functions/api/kennismaking.js),
 * die de aanvraag als e-mail doorstuurt. Instellen: zie TODO-LIVEGANG.md.
 *  - actief: false  → geen formulier, enkel een uitnodiging om te bellen of te mailen.
 */
export const formulier = {
  actief: true,
  /** Adres van de Pages Function (zelfde domein als de site). */
  actie: '/api/kennismaking',
  /** Pagina waarop de bezoeker belandt na verzenden. */
  bedanktPagina: '/contact/bedankt/',
};

/**
 * Statistieken via Plausible (zonder cookies). Standaard UIT.
 * Zet `ingeschakeld` op true en vul uw domein in om het te activeren.
 */
export const plausible = {
  ingeschakeld: false,
  /** Afgeleid van site.url; hier niets invullen. */
  domein: new URL(site.url).hostname.replace(/^www\./, ''),
  script: 'https://plausible.io/js/script.js',
};

/**
 * Team: de auteurs van de gidsen (naam en LinkedIn bij elke gids) en de medewerkers in de gegevens voor Google.
 * Niet meer getoond op Over ons.
 */
export const team = [
  {
    naam: 'Thomas Vancoillie',
    rol: 'Medeoprichter',
    linkedin: 'https://www.linkedin.com/in/thomas-vancoillie-a189903b1/',
  },
  {
    naam: 'Jasper Descamps',
    rol: 'Medeoprichter',
    linkedin: 'https://www.linkedin.com/in/jasper-descamps/',
  },
] as const;

/**
 * Getuigenissen op Home. LEEG = het blok "Een eigenaar aan het woord" wordt niet getoond.
 * Enkel echte getuigenissen invullen, met schriftelijke toestemming van de klant.
 * Voorbeeld: { citaat: '…', naam: 'Marc V.', omschrijving: 'eigenaar van een collectie van 7 wagens, Latem' }
 */
export const getuigenissen: { citaat: string; naam: string; omschrijving: string }[] = [];

/**
 * Partners op Over ons. LEEG = het logoraster wordt niet getoond (de tekst over het netwerk blijft).
 * Enkel partners invullen die toestemming gaven. Logo's in public/partners/, bv. logo: '/partners/naam.svg'.
 */
export const partners: { naam: string; soort: string; logo: string }[] = [];

/**
 * Cookies en Google-tag.
 * ZOLANG `googleTagId` LEEG IS: geen cookies, geen banner, geen Google-code. De site belooft dan "geen cookies".
 * Vult u een ID in, dan verschijnen automatisch de cookiebanner, de knop "Cookie-instellingen" in de footer
 * en de cookietabel op /cookiebeleid/. Google wordt pas geladen NA toestemming (Consent Mode v2, standaard alles geweigerd).
 *  - 'G-XXXXXXXXXX'  = Google Analytics 4 (gtag.js)
 *  - 'AW-XXXXXXXXX'  = Google Ads (gtag.js)
 *  - 'GTM-XXXXXXX'   = Google Tag Manager
 * Werk na het invullen ook de cookietabel hieronder bij met de cookies die de tag echt plaatst (zie TODO-LIVEGANG.md).
 */
export const cookies = {
  googleTagId: 'G-59TRGMLMHR',
  /** false = alleen Google Analytics (statistieken). true = ook Google Ads: dan verschijnt de categorie "Marketing" in de banner. */
  advertenties: true,
  /** Google Ads (account 409-055-3368): tag-ID en conversielabels. "Afspraak" stuurt de campagne; telefoon en WhatsApp
   *  tellen klikken op die links, enkel ter info (secundair). Enkel gebruikt als advertenties true is. */
  googleAds: { id: 'AW-18011519566', afspraakLabel: 'bAZ3CPHG4M0dEM70x4xD', telefoonLabel: 'mKU7CJz62NUdEM70x4xD', whatsappLabel: 'ObZlCJ_62NUdEM70x4xD' },
  /** Na hoeveel dagen we de bezoeker opnieuw om toestemming vragen. */
  bewaarDagen: 180,
  /** Verhoog dit getal als de categorieën of het beleid wezenlijk veranderen: iedereen krijgt de vraag dan opnieuw. */
  versie: 2,
  /** Cookietabel voor /cookiebeleid/, per categorie. */
  categorieen: [
    {
      sleutel: 'noodzakelijk',
      titel: 'Noodzakelijk',
      uitleg: 'Nodig om de site te laten werken en uw cookiekeuze te onthouden. Hiervoor vragen we geen toestemming.',
      altijdAan: true,
      items: [
        { naam: 'apex-cookiekeuze', aanbieder: 'APEX Collection Care', doel: 'Onthoudt uw cookiekeuze (opgeslagen in uw browser, niet als cookie, en niet naar ons verstuurd).', duur: '180 dagen' },
      ],
    },
    {
      sleutel: 'statistieken',
      titel: 'Statistieken',
      uitleg: 'Helpen ons begrijpen hoe bezoekers de site gebruiken, zodat we ze kunnen verbeteren. Enkel met uw toestemming.',
      altijdAan: false,
      items: [
        { naam: '_ga', aanbieder: 'Google (Google Analytics)', doel: 'Onderscheidt bezoekers voor bezoekersstatistieken.', duur: '2 jaar' },
        { naam: '_ga_59TRGMLMHR', aanbieder: 'Google (Google Analytics)', doel: 'Bewaart de status van uw bezoek voor statistieken.', duur: '2 jaar' },
      ],
    },
    {
      sleutel: 'marketing',
      titel: 'Marketing',
      uitleg: 'Meten of onze advertenties werken en tonen u relevantere advertenties. Enkel met uw toestemming.',
      altijdAan: false,
      items: [
        { naam: '_gcl_au', aanbieder: 'Google (Google Ads)', doel: 'Meet welke advertentie tot een bezoek of aanvraag leidde.', duur: '90 dagen' },
        { naam: '_gcl_aw', aanbieder: 'Google (Google Ads)', doel: 'Onthoudt op welke advertentie u klikte. Enkel als u via een advertentie op onze site komt.', duur: '90 dagen' },
      ],
    },
  ],
};
/** Staan er Google-cookies op de site? Afgeleid; hier niets aanpassen. */
export const cookiesActief = cookies.googleTagId.trim() !== '';
/** De categorieën die echt gebruikt worden: zonder advertenties valt "Marketing" weg. */
export const actieveCategorieen = cookies.categorieen.filter((c) => c.sleutel !== 'marketing' || cookies.advertenties);

/** Standaardauteur van de gidsen (sleutel = naam in `team`). Per gids te overschrijven met de prop `auteur`. */
export const standaardAuteur = 'Jasper Descamps';

/** Hoofdmenu. Volgorde = volgorde in de navigatie. */
export const menu = [
  { href: '/', label: 'Home' },
  { href: '/diensten/', label: 'Diensten' },
  { href: '/werkwijze/', label: 'Werkwijze' },
  { href: '/gids/', label: 'Gidsen' },
  { href: '/over-ons/', label: 'Over ons' },
  { href: '/contact/', label: 'Contact' },
] as const;

// Afgeleide waarden — hier hoeft u niets aan te passen.
export const telHref = `tel:${site.telefoon.link}`;
export const mailHref = `mailto:${site.email}`;
/** Opent WhatsApp met een begroeting die de bezoeker zelf nog kan aanpassen. */
export const whatsappHref = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent('Goedendag, ik heb een vraag over ')}`;
/** Tekst van de WhatsApp-knop, overal dezelfde. */
export const whatsappKnopTekst = 'Contacteer ons via WhatsApp';
export const vestigingRegels = site.vestigingen.map((v) => `${v.postcode} ${v.gemeente}`);
export const zetelTekst = `${site.adres.straat}, ${site.adres.postcode} ${site.adres.gemeente}`;
export const adresRegels = [
  site.adres.straat,
  `${site.adres.postcode} ${site.adres.gemeente}`,
];

/**
 * Zustermerk voor wie één wagen voor dagelijks gebruik heeft (geen collectie): APEX Detailing, met online planner.
 * ?bron=collection-care zorgt dat die boekingen in /beheer/?herkomst van APEX Detailing als "Site APEX Collection Care" verschijnen.
 */
export const zustermerk = {
  naam: 'APEX Detailing',
  url: 'https://apexdetailing.be/?bron=collection-care',
  afspraakUrl: 'https://apexdetailing.be/afspraak/?bron=collection-care',
};

/**
 * Online afspraakpagina /afspraak/ (16 december 2026): kennismaking altijd in persoon, bij u thuis of in de stalling, rechtstreeks
 * in de gedeelde agenda van het team (dezelfde als APEX Detailing, zichtbaar in apexdetailing.be/beheer/).
 * De vrije momenten en het inplannen lopen via de API van APEX Detailing (CORS, enkel voor deze site).
 * Lokaal testen met een andere API: PUBLIC_AFSPRAAK_API=http://localhost:8788/api/cc npm run build
 * Werkt de agenda niet, dan toont de pagina het gewone kennismakingsformulier van /contact/.
 */
export const afspraak = {
  pagina: '/afspraak/',
  api: (import.meta.env?.PUBLIC_AFSPRAAK_API as string | undefined) || 'https://apexdetailing.be/api/cc',
  /** Tekst van de knoppen die naar de afspraakpagina leiden, overal dezelfde. */
  knop: 'Plan een kennismaking',
  /** Korte vorm, enkel waar weinig plaats is: de kop en de vaste balk op gsm. */
  knopKort: 'Kennismaken',
};
