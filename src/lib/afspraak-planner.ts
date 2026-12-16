/**
 * Browserkant van /afspraak/: vrije dagen en uren ophalen uit de gedeelde agenda (API van APEX Detailing,
 * zie config.ts → afspraak) en de kennismaking inplannen. Geen cookies; enkel de bron van het eerste
 * bezoek uit sessionStorage (zie Base.astro), zodat we weten via welke pagina klanten binnenkomen.
 */
import { telefoonGeldig, emailGeldig } from './formulier-logica.js';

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
  email: 'Vul een geldig e-mailadres in. Hierop krijgt u de bevestiging.',
  gemeente: 'Vul in waar we moeten zijn (of uw gemeente bij een telefonische kennismaking).',
  aantal: 'Kies hoeveel wagens u hebt.',
};
const SERVERFOUTEN: Record<string, string> = {
  'moment-niet-meer-vrij': 'Dat moment is net door iemand anders gekozen. Kies hierboven een ander uur.',
  'te-veel-pogingen': 'Te veel pogingen na elkaar. Wacht een kwartier, of bel ons.',
  'te-veel-boekingen': 'Er zijn vandaag al enkele afspraken vanaf deze verbinding gemaakt. Bel ons gerust voor een extra afspraak.',
  'te-veel-op-nummer': 'Op dit telefoonnummer staan al twee afspraken gepland. Bel ons als u er nog een wilt.',
};

declare global { interface Window { gtag?: (...a: unknown[]) => void } }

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

  const soort = () => (form.querySelector<HTMLInputElement>('[name="soort"]:checked')?.value || 'thuis');

  function reserve() {
    laden.hidden = true;
    form.hidden = true;
    $('[data-reserve]').hidden = false;
  }

  async function haal(pad: string) {
    const res = await fetch(`${api}/${pad}`, { headers: { Accept: 'application/json' } });
    if (!res.ok) throw new Error(String(res.status));
    return res.json();
  }

  function werkOverzichtBij() {
    const klaar = datum && start !== null;
    overzicht.hidden = !klaar;
    if (klaar) {
      const wat = soort() === 'telefoon' ? 'Telefonische kennismaking' : 'Kennismaking bij u thuis';
      overzichtTekst.textContent = `${wat}, ${langDatum(datum)} om ${uur(start!)}`;
    }
  }

  function tekenDagen() {
    dagenEl.replaceChildren(...dagen.slice(0, toonAantal).map((d) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'dag';
      b.disabled = d.vrij === 0;
      b.setAttribute('aria-pressed', String(d.datum === datum));
      b.setAttribute('aria-label', `${langDatum(d.datum)}${d.vrij ? '' : ', volzet'}`);
      b.innerHTML = `<span class="dag__wd">${WD[datumObj(d.datum).getUTCDay()]}</span><span class="dag__dm">${kortDatum(d.datum)}</span>`;
      b.addEventListener('click', () => kiesDag(d.datum));
      return b;
    }));
    meer.hidden = toonAantal >= dagen.length;
  }

  async function laadDagen() {
    const nr = ++vraag;
    datum = ''; start = null;
    urenBlok.hidden = true;
    werkOverzichtBij();
    dagenEl.textContent = 'Vrije dagen worden geladen…';
    try {
      const data = await haal(`beschikbaarheid?soort=${soort()}`);
      if (nr !== vraag) return;
      dagen = data.dagen || [];
      if (!dagen.some((d) => d.vrij > 0)) {
        dagenEl.innerHTML = '<p>De komende weken is alles volzet. Bel ons, dan zoeken we samen een moment.</p>';
        return;
      }
      tekenDagen();
    } catch {
      if (nr === vraag) reserve();
    }
  }

  async function kiesDag(d: string) {
    datum = d; start = null;
    foutMoment.hidden = true;
    tekenDagen();
    werkOverzichtBij();
    urenBlok.hidden = false;
    urenKop.textContent = `Vrije uren op ${langDatum(d)}`;
    urenEl.textContent = 'Uren worden geladen…';
    const nr = ++vraag;
    try {
      const data = await haal(`beschikbaarheid?soort=${soort()}&datum=${d}`);
      if (nr !== vraag) return;
      const starts: number[] = data.starts || [];
      if (!starts.length) { urenEl.textContent = 'Deze dag is intussen volzet. Kies een andere dag.'; return; }
      urenEl.replaceChildren(...starts.map((s) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'uur';
        b.textContent = uur(s);
        b.setAttribute('aria-pressed', 'false');
        b.addEventListener('click', () => {
          start = s;
          urenEl.querySelectorAll('.uur').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
          foutMoment.hidden = true;
          werkOverzichtBij();
        });
        return b;
      }));
    } catch {
      if (nr === vraag) urenEl.textContent = 'De uren konden niet geladen worden. Probeer opnieuw of bel ons.';
    }
  }

  function zetSoortTeksten() {
    const s = soort();
    const label = form.querySelector<HTMLLabelElement>('label[for="a-gemeente"]')!;
    const hint = document.getElementById('a-gemeente-hint')!;
    label.firstChild!.textContent = `${label.dataset[s === 'thuis' ? 'labelThuis' : 'labelTelefoon']} `;
    hint.textContent = hint.dataset[s === 'thuis' ? 'hintThuis' : 'hintTelefoon']!;
    veld('gemeente').autocomplete = s === 'thuis' ? 'street-address' : 'address-level2';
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

  form.addEventListener('change', (e) => {
    if ((e.target as HTMLInputElement).name === 'soort') { zetSoortTeksten(); laadDagen(); }
  });
  meer.addEventListener('click', () => { toonAantal += 10; tekenDagen(); });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    fout.hidden = true;
    if (!datum || start === null) {
      foutMoment.hidden = false;
      (dagenEl.querySelector<HTMLElement>('.dag:not(:disabled)'))?.focus();
      return;
    }
    const f = controleer();
    toonFouten(f);
    if (f.length) return;

    const fd = new FormData(form);
    let bron = '';
    try { bron = sessionStorage.getItem('apex-bron') || ''; } catch { /* privé-modus */ }
    const invoer = {
      soort: soort(), datum, start,
      naam: fd.get('naam'), telefoon: fd.get('telefoon'), email: fd.get('email'), gemeente: fd.get('gemeente'),
      aantal: fd.get('aantal'), wagens: fd.get('wagens'), interesse: fd.getAll('interesse'), boodschap: fd.get('boodschap'),
      herkomst: fd.get('herkomst'), website: fd.get('website'), bron,
    };
    knop.disabled = true;
    knop.textContent = 'Bezig met inplannen…';
    try {
      const res = await fetch(`${api}/boeken`, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(invoer) });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) return gelukt(data);
      if (Array.isArray(data.fouten) && data.fouten.length) toonFouten(data.fouten);
      else {
        fout.textContent = SERVERFOUTEN[data.fout] || 'Het inplannen is niet gelukt. Probeer het opnieuw, of bel ons.';
        fout.hidden = false;
        if (data.fout === 'moment-niet-meer-vrij') kiesDag(datum);
      }
    } catch {
      fout.textContent = 'Geen verbinding met de agenda. Probeer het opnieuw, of bel ons.';
      fout.hidden = false;
    }
    knop.disabled = false;
    knop.textContent = 'Bevestig mijn kennismaking';
  });

  function gelukt(data: { blokken?: { datum: string; start: number }[]; mail?: boolean; agenda?: { ics: string; google: string } }) {
    const b = data.blokken?.[0];
    form.hidden = true;
    const kaart = $('[data-gelukt]');
    kaart.hidden = false;
    if (b) $('[data-gelukt-moment]').textContent = `${soort() === 'telefoon' ? 'Telefonische kennismaking' : 'Kennismaking bij u thuis'}, ${langDatum(b.datum)} om ${uur(b.start)}`;
    $('[data-gelukt-mail]').textContent = data.mail
      ? `U krijgt zo een bevestiging per e-mail op ${veld('email').value.trim()}. Kijk ook even in uw spam.`
      : 'We bellen of mailen u nog om het moment te bevestigen.';
    const ics = $<HTMLAnchorElement>('[data-ics]');
    const google = $<HTMLAnchorElement>('[data-google]');
    if (data.agenda) { ics.href = data.agenda.ics; google.href = data.agenda.google; } else { ics.parentElement!.hidden = true; }
    kaart.focus();
    kaart.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.gtag?.('event', 'generate_lead', { formulier: 'afspraak', soort: soort() });
    // Google Ads-conversie "Afspraak Collection Care" (enkel verstuurd als de bezoeker marketingcookies aanvaardde).
    const ads = (window as any).__apexCookies?.adsAfspraak as string | undefined;
    if (ads) window.gtag?.('event', 'conversion', { send_to: ads });
  }

  // Start: werkt de agenda? Anders meteen het gewone formulier.
  zetSoortTeksten();
  haal('beschikbaarheid?status')
    .then((s) => {
      if (!s.ok) throw new Error('niet ok');
      laden.hidden = true;
      form.hidden = false;
      return laadDagen();
    })
    .catch(reserve);
}
