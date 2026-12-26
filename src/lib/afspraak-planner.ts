/**
 * Browserkant van /afspraak/: vrije dagen en uren ophalen uit de gedeelde agenda (API van APEX Detailing,
 * zie config.ts → afspraak) en de kennismaking aanvragen (het team bevestigt ze daarna). Geen cookies; enkel de bron van het eerste
 * bezoek uit sessionStorage (zie Base.astro), zodat we weten via welke pagina klanten binnenkomen.
 */
import { telefoonGeldig, emailGeldig } from './formulier-logica.js';
import { nieuwKenmerk } from './aanvraag-kenmerk';

type Dag = { datum: string; vrij: number };

const WD = ['zo', 'ma', 'di', 'wo', 'do', 'vr', 'za'];
const DAGEN = ['zondag', 'maandag', 'dinsdag', 'woensdag', 'donderdag', 'vrijdag', 'zaterdag'];
const MAANDEN = ['januari', 'februari', 'maart', 'april', 'mei', 'juni', 'juli', 'augustus', 'september', 'oktober', 'november', 'december'];
const datumObj = (d: string) => new Date(`${d}T12:00:00Z`);
const kortDatum = (d: string) => { const x = datumObj(d); return `${x.getUTCDate()} ${MAANDEN[x.getUTCMonth()].slice(0, 3)}`; };
const langDatum = (d: string) => { const x = datumObj(d); return `${DAGEN[x.getUTCDay()]} ${x.getUTCDate()} ${MAANDEN[x.getUTCMonth()]}`; };
const uur = (m: number) => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`;

const MELDINGEN: Record<string, string> = {
  naam: 'Vul uw naam in.',
  telefoon: 'Vul een telefoonnummer in waarop we u kunnen bereiken, bijvoorbeeld 0470 12 34 56.',
  email: 'Vul een geldig e-mailadres in. Hierop krijgt u onze bevestiging.',
  gemeente: 'Vul het adres in waar de wagens staan.',
  aantal: 'Kies hoeveel wagens u hebt.',
};
const SERVERFOUTEN: Record<string, string> = {
  'moment-niet-meer-vrij': 'Dat moment is net door iemand anders gekozen. Kies hierboven een ander uur.',
  'te-veel-pogingen': 'Te veel pogingen na elkaar. Wacht een kwartier, of bel ons.',
  'te-veel-boekingen': 'Er zijn vandaag al enkele afspraken vanaf deze verbinding gemaakt. Bel ons gerust voor een extra afspraak.',
  'te-veel-op-nummer': 'Op dit telefoonnummer staan al twee afspraken gepland. Bel ons als u er nog een wilt.',
};

/** Antwoordt de agenda niet binnen deze tijd, dan tonen we het terugbelformulier. */
const WACHTTIJD = 6000;
/** Versturen mag langer duren: de server stuurt dan ook de mails. */
const WACHTTIJD_VERSTUREN = 20000;

export function planner() {
  const form = document.querySelector<HTMLFormElement>('[data-planner]');
  if (!form) return;
  const api = form.dataset.api!;
  const $ = <T extends Element = HTMLElement>(s: string) => document.querySelector<T>(s)!;
  const laden = $('[data-laden]');
  const dagenEl = $('[data-dagen]');
  const meer = $<HTMLButtonElement>('[data-meer-dagen]');
  const urenBlok = $('[data-uren-blok]');
  const urenEl = $('[data-uren]');
  const urenKop = $('[data-uren-kop]');
  const foutMoment = $('[data-fout-moment]');
  const status = $('[data-status]');
  const overzicht = $('[data-overzicht]');
  const overzichtTekst = $('[data-overzicht-tekst]');
  const samenvatting = $('[data-samenvatting]');
  const fout = $('[data-fout]');
  const knop = $<HTMLButtonElement>('[data-verstuur]');
  const veld = (n: string) => form.querySelector<HTMLInputElement>(`[name="${n}"]`)!;

  let dagen: Dag[] = [];
  let toonAantal = 10;
  let datum = '';
  let start: number | null = null;
  let vraag = 0;

  /** Het terugbelformulier in de plaats van de agenda: bij een storing (ook tijdens het verzenden), of als alles volzet is. */
  function reserve(reden: 'storing' | 'volzet' | 'verzenden') {
    laden.hidden = true;
    form.hidden = true;
    $('[data-reserve]').hidden = false;
    $(`[data-reserve-${reden}]`).hidden = false;
  }

  /** Mislukt het verzenden door een storing, dan zet dit alles wat al ingevuld was klaar in het terugbelformulier. */
  function reserveMetGegevens() {
    const keuze = (n: string) => {
      const s = form!.querySelector<HTMLSelectElement>(`select[name="${n}"]`)!;
      return s.value ? s.selectedOptions[0].text : '';
    };
    const interesse = [...form!.querySelectorAll<HTMLInputElement>('[name="interesse"]:checked')].map((v) => v.closest('label')!.textContent!.trim());
    const doel = document.querySelector<HTMLFormElement>('form.formulier');
    if (doel) {
      const zet = (n: string, waarde: string) => { doel.querySelector<HTMLInputElement>(`[name="${n}"]`)!.value = waarde; };
      for (const n of ['naam', 'telefoon', 'email']) zet(n, veld(n).value.trim());
      zet('boodschap', [
        ['Gewenst moment', `${langDatum(datum)} om ${uur(start!)}`],
        ['Adres', veld('gemeente').value.trim()],
        ['Aantal wagens', keuze('aantal')],
        ['Wagens', veld('wagens').value.trim()],
        ['Stalling', keuze('stalling')],
        ['Toegang en parkeren', veld('toegang').value.trim()],
        ['Interesse', interesse.join(', ')],
        ['Boodschap', veld('boodschap').value.trim()],
      ].filter(([, w]) => w).map(([k, w]) => `${k}: ${w}`).join('\n'));
    }
    reserve('verzenden');
    const melding = $('[data-reserve-melding]');
    melding.focus({ preventScroll: true });
    melding.scrollIntoView({ block: 'center' });
  }

  function verbergFoutMoment() {
    foutMoment.hidden = true;
    foutMoment.textContent = '';
  }

  async function haal(pad: string) {
    const stop = new AbortController();
    const klok = setTimeout(() => stop.abort(), WACHTTIJD);
    try {
      const res = await fetch(`${api}/${pad}`, { headers: { Accept: 'application/json' }, signal: stop.signal });
      if (!res.ok) throw new Error(String(res.status));
      return await res.json();
    } finally {
      clearTimeout(klok);
    }
  }

  function werkOverzichtBij() {
    const klaar = datum && start !== null;
    overzicht.hidden = !klaar;
    if (klaar) {
      overzichtTekst.textContent = `Kennismaking bij u thuis, ${langDatum(datum)} om ${uur(start!)}`;
    }
  }

  function tekenDagen() {
    dagenEl.replaceChildren(...dagen.slice(0, toonAantal).map((d) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'dag';
      b.dataset.datum = d.datum;
      b.disabled = d.vrij === 0;
      b.setAttribute('aria-pressed', String(d.datum === datum));
      b.setAttribute('aria-label', `${langDatum(d.datum)}${d.vrij ? '' : ', volzet'}`);
      b.innerHTML = `<span class="dag__wd">${WD[datumObj(d.datum).getUTCDay()]}</span><span class="dag__dm">${kortDatum(d.datum)}</span>`;
      b.addEventListener('click', () => kiesDag(d.datum));
      return b;
    }));
    meer.hidden = toonAantal >= dagen.length;
  }

  /** Enkel de markering aanpassen, niet de knoppen: zo blijft de focus op de gekozen dag staan. */
  function markeerDag() {
    dagenEl.querySelectorAll<HTMLElement>('.dag').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.datum === datum)));
  }

  async function laadDagen() {
    const nr = ++vraag;
    datum = ''; start = null;
    urenBlok.hidden = true;
    werkOverzichtBij();
    dagenEl.textContent = 'Vrije dagen worden geladen…';
    try {
      const data = await haal(`beschikbaarheid?soort=thuis`);
      if (nr !== vraag) return;
      dagen = data.dagen || [];
      if (!dagen.some((d) => d.vrij > 0)) {
        reserve('volzet');
        return;
      }
      tekenDagen();
    } catch {
      if (nr === vraag) reserve('storing');
    }
  }

  async function kiesDag(d: string) {
    datum = d; start = null;
    verbergFoutMoment();
    markeerDag();
    werkOverzichtBij();
    urenBlok.hidden = false;
    urenKop.textContent = `Vrije uren op ${langDatum(d)}`;
    urenEl.textContent = 'Uren worden geladen…';
    status.textContent = '';
    const nr = ++vraag;
    try {
      const data = await haal(`beschikbaarheid?soort=thuis&datum=${d}`);
      if (nr !== vraag) return;
      const starts: number[] = data.starts || [];
      if (!starts.length) {
        urenEl.textContent = 'Deze dag is intussen volzet. Kies een andere dag.';
        status.textContent = urenEl.textContent;
        return;
      }
      status.textContent = `${starts.length === 1 ? 'Eén vrij uur' : `${starts.length} vrije uren`} op ${langDatum(d)}. Kies hieronder een uur.`;
      urenEl.replaceChildren(...starts.map((s) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'uur';
        b.textContent = uur(s);
        b.setAttribute('aria-pressed', 'false');
        b.addEventListener('click', () => {
          start = s;
          urenEl.querySelectorAll('.uur').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
          verbergFoutMoment();
          werkOverzichtBij();
        });
        return b;
      }));
    } catch {
      if (nr !== vraag) return;
      urenEl.textContent = 'De uren konden niet geladen worden. Kies de dag opnieuw of bel ons.';
      status.textContent = urenEl.textContent;
    }
  }

  function controleer() {
    const f: string[] = [];
    if (!veld('naam').value.trim()) f.push('naam');
    if (!telefoonGeldig(veld('telefoon').value.trim())) f.push('telefoon');
    if (!emailGeldig(veld('email').value.trim())) f.push('email');
    if (!veld('gemeente').value.trim()) f.push('gemeente');
    if (!(form.querySelector<HTMLSelectElement>('[name="aantal"]')!).value) f.push('aantal');
    return f;
  }

  function toonFouten(f: string[]) {
    for (const n of Object.keys(MELDINGEN)) {
      const el = form.querySelector<HTMLElement>(`[name="${n}"]`)!;
      const m = document.getElementById(`a-${n}-fout`)!;
      const heeft = f.includes(n);
      el.setAttribute('aria-invalid', String(heeft));
      m.hidden = !heeft;
      m.textContent = heeft ? MELDINGEN[n] : '';
    }
    samenvatting.hidden = f.length === 0;
    samenvatting.textContent = f.length === 1 ? 'Eén veld is nog niet correct ingevuld.' : `${f.length} velden zijn nog niet correct ingevuld.`;
    if (f.length) form.querySelector<HTMLElement>(`[name="${f[0]}"]`)?.focus();
  }

  meer.addEventListener('click', () => {
    const eerste = toonAantal;
    toonAantal += 10;
    tekenDagen();
    // Verder op de eerste nieuwe dag: de knop zelf kan verdwenen zijn.
    [...dagenEl.querySelectorAll<HTMLButtonElement>('.dag')].slice(eerste).find((b) => !b.disabled)?.focus();
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    fout.hidden = true;
    if (!datum || start === null) {
      foutMoment.hidden = false;
      foutMoment.textContent = datum ? 'Kies nog een uur.' : 'Kies eerst een dag en een uur.';
      const doel = (datum && urenEl.querySelector<HTMLElement>('.uur')) || dagenEl.querySelector<HTMLElement>('.dag:not(:disabled)');
      doel?.focus({ preventScroll: true });
      foutMoment.scrollIntoView({ block: 'center' });
      return;
    }
    const f = controleer();
    toonFouten(f);
    if (f.length) return;

    const fd = new FormData(form);
    let bron = '';
    try { bron = sessionStorage.getItem('apex-bron') || ''; } catch { /* privé-modus */ }
    const invoer = {
      soort: 'thuis', datum, start,
      naam: fd.get('naam'), telefoon: fd.get('telefoon'), email: fd.get('email'), gemeente: fd.get('gemeente'),
      aantal: fd.get('aantal'), wagens: fd.get('wagens'), stalling: fd.get('stalling'), toegang: fd.get('toegang'), interesse: fd.getAll('interesse'), boodschap: fd.get('boodschap'),
      herkomst: fd.get('herkomst'), website: fd.get('website'), bron,
    };
    knop.disabled = true;
    knop.textContent = 'Bezig met versturen…';
    const stop = new AbortController();
    const klok = setTimeout(() => stop.abort(), WACHTTIJD_VERSTUREN);
    try {
      const res = await fetch(`${api}/boeken`, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(invoer), signal: stop.signal });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) return gelukt(data);
      if (res.status >= 500) return reserveMetGegevens();
      const veldfouten = (Array.isArray(data.fouten) ? data.fouten : []).filter((n: string) => n in MELDINGEN);
      if (veldfouten.length) toonFouten(veldfouten);
      else {
        fout.textContent = SERVERFOUTEN[data.fout] || 'Het versturen is niet gelukt. Probeer het opnieuw, of bel ons.';
        fout.hidden = false;
        if (data.fout === 'moment-niet-meer-vrij') kiesDag(datum);
      }
    } catch {
      // Zonder internet lukt ook het terugbelformulier niet: dan blijft alles staan om opnieuw te proberen.
      if (navigator.onLine) return reserveMetGegevens();
      fout.textContent = 'U hebt geen internetverbinding. Probeer het opnieuw zodra u weer verbinding hebt, of bel ons.';
      fout.hidden = false;
    } finally {
      clearTimeout(klok);
    }
    knop.disabled = false;
    knop.textContent = 'Vraag deze kennismaking aan';
  });

  function gelukt(data: { blokken?: { datum: string; start: number }[]; mail?: boolean }) {
    const b = data.blokken?.[0];
    form.hidden = true;
    const kaart = $('[data-gelukt]');
    kaart.hidden = false;
    if (b) $('[data-gelukt-moment]').textContent = `Kennismaking bij u thuis, ${langDatum(b.datum)} om ${uur(b.start)}`;
    $('[data-gelukt-mail]').textContent = data.mail
      ? `U krijgt nu een e-mail met uw aanvraag op ${veld('email').value.trim()}, en een tweede e-mail zodra uw afspraak bevestigd is. Kijk ook even in uw spam.`
      : 'We bellen of mailen u nog om het moment te bevestigen.';
    kaart.focus();
    kaart.scrollIntoView({ behavior: 'smooth', block: 'start' });
    // CookieBanner.astro meet de aanvraag (Google Analytics en Google Ads), enkel met toestemming.
    // Zonder geboekt moment was het een robot die het lokaasveld invulde: die telt niet mee.
    if (!b) return;
    document.dispatchEvent(new CustomEvent('apex:aanvraag', { detail: { id: nieuwKenmerk(), formulier: 'afspraak' } }));
  }

  // Start: werkt de agenda? Anders meteen het gewone formulier.
  haal('beschikbaarheid?status')
    .then((s) => {
      if (!s.ok) throw new Error('niet ok');
      laden.hidden = true;
      form.hidden = false;
      return laadDagen();
    })
    .catch(() => reserve('storing'));
}
