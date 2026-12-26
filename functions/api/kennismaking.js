/**
 * Cloudflare Pages Function: POST /api/kennismaking
 *
 * Ontvangt het kennismakingsformulier, controleert het en stuurt het als e-mail door.
 * De inhoud wordt niet opgeslagen en niet gelogd.
 *
 * Instellingen (Cloudflare Pages → Settings → Variables and Secrets):
 *   RESEND_API_KEY   (secret)  API-sleutel van de e-maildienst (Resend, https://resend.com)
 *   MAIL_FROM                  afzender op een geverifieerd domein, bv. "Website APEX <website@apexcollectioncare.be>"
 *   MAIL_TO                    ontvanger, standaard info@apexcollectioncare.be
 *   MAIL_BEVESTIGING = "1"     ook een korte bevestiging sturen naar de aanvrager, als die een e-mailadres opgaf
 *   MAIL_DRYRUN = "1"          alleen voor lokaal testen: niets versturen, wel "gelukt" antwoorden
 */
import { site } from '../../src/config.ts';
import { leesFormulier, controleer, isSpam, bouwEmail, bouwBevestiging, FOUTMELDINGEN } from '../../src/lib/formulier-logica.js';
import { maakAntwoord, stuurMail } from '../../src/huisstijl/formulier-server.js';
import { mailVanTekst } from '../../src/huisstijl/mail.js';
import { PAGINASTIJL } from '../../src/huisstijl/paginastijl.js';

const BEDANKT = '/contact/bedankt/';
const TELEFOON = site.telefoon.weergave;
const TEL_LINK = `tel:${site.telefoon.link}`;
const STANDAARD_ONTVANGER = 'info@apexcollectioncare.be';

/** public/_headers geldt niet voor antwoorden van functies: zelfde bescherming hier, voor de foutpagina zonder JavaScript. */
const KOPPEN = {
  'Strict-Transport-Security': 'max-age=31536000',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'X-Frame-Options': 'DENY',
  'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'",
};
const metKoppen = (res) => {
  const koppen = new Headers(res.headers);
  for (const [naam, waarde] of Object.entries(KOPPEN)) koppen.set(naam, waarde);
  return new Response(res.body, { status: res.status, headers: koppen });
};

const maak = maakAntwoord({
  naam: site.naam, telefoon: site.telefoon, bedankt: BEDANKT, formulier: '/contact/#formulier', foutmeldingen: FOUTMELDINGEN, stijl: PAGINASTIJL,
});
const antwoord = (request, uitkomst) => metKoppen(maak(request, uitkomst));

const verstuur = (env, mail) => stuurMail(env, {
  to: [env.MAIL_TO || STANDAARD_ONTVANGER],
  subject: mail.onderwerp,
  text: mail.tekst,
  ...(mail.antwoordAan ? { reply_to: mail.antwoordAan } : {}),
});

/** Bevestiging naar de aanvrager; een fout hierbij laat de aanvraag zelf niet mislukken. */
async function bevestig(env, gegevens) {
  if (env.MAIL_BEVESTIGING !== '1') return;
  const b = bouwBevestiging(gegevens, { naam: 'APEX Collection Care', telefoon: TELEFOON, email: env.MAIL_TO || STANDAARD_ONTVANGER });
  if (!b) return;
  try {
    await stuurMail(env, { to: [b.aan], subject: b.onderwerp, text: b.tekst, html: mailVanTekst(b.titel, b.tekst), reply_to: env.MAIL_TO || STANDAARD_ONTVANGER });
  } catch (fout) {
    console.error('Bevestiging niet verstuurd:', fout instanceof Error ? fout.message : 'onbekend');
  }
}

export async function onRequestPost({ request, env }) {
  // Enkel aanvragen van de eigen site aanvaarden. Elke browser stuurt Origin mee bij een POST; ontbreekt hij, dan is het een script.
  if (request.headers.get('Origin') !== new URL(request.url).origin) return metKoppen(new Response('Forbidden', { status: 403 }));

  let gegevens;
  try {
    gegevens = leesFormulier(await request.formData());
  } catch {
    return antwoord(request, { ok: false, status: 400 });
  }
  // Spam: doe alsof het gelukt is, maar verstuur niets.
  if (isSpam(gegevens)) return antwoord(request, { ok: true, status: 200 });

  const fouten = controleer(gegevens);
  if (fouten.length) return antwoord(request, { ok: false, fouten, status: 400 });

  try {
    await verstuur(env, bouwEmail(gegevens));
    await bevestig(env, gegevens);
    return antwoord(request, { ok: true, status: 200 });
  } catch (fout) {
    // Nooit de inhoud van het formulier loggen, enkel de technische oorzaak.
    console.error('Kennismaking niet verstuurd:', fout instanceof Error ? fout.message : 'onbekend');
    return antwoord(request, { ok: false, status: 502 });
  }
}

export const onRequest = () => metKoppen(new Response('Method Not Allowed', { status: 405, headers: { Allow: 'POST' } }));
