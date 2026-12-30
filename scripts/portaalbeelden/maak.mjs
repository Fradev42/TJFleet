// Maakt de schermbeelden van het klantenportaal voor /werkwijze/ (src/assets/portaal/).
// Vooraf, in een kopie van de repo apex-collection-care-portaal: bun install en daarna bunx vite dev --port 8099 --host 127.0.0.1
// Dan hier: mkdir -p out && node maak.mjs. Vereist Playwright en de lettertypes Inter en Gelasio (vervangt Georgia).
// Het echte portaal, lokaal gestart; elke oproep naar de databank wordt in de browser met verzonnen gegevens beantwoord.
// Alles wat niet naar localhost gaat, wordt hier opgevangen: er vertrekt niets naar de echte databank.
import { createRequire } from 'node:module';
import * as F from './fictief.mjs';
const { chromium } = createRequire(import.meta.url)('playwright');
const b64 = d => Buffer.from(JSON.stringify(d)).toString('base64url');
const nu = Math.floor(Date.now() / 1000);
const user = { id: F.USER, aud: 'authenticated', role: 'authenticated', email: 'voorbeeld@example.com', app_metadata: {}, user_metadata: {}, created_at: '2026-01-01T00:00:00Z' };
const session = { access_token: `${b64({ alg: 'HS256', typ: 'JWT' })}.${b64({ sub: F.USER, role: 'authenticated', aud: 'authenticated', exp: nu + 3600, iat: nu })}.fictief`, token_type: 'bearer', expires_in: 3600, expires_at: nu + 3600, refresh_token: 'fictief', user };
const cors = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*', 'access-control-expose-headers': '*' };
const rpc = { ac_list_vehicle_status_findings: () => F.findings,
  ac_list_vehicle_visit_outcomes: () => ({ outcomes: F.outcomes, next_vehicle: null, can_record: false, server_time: new Date().toISOString() }),
  ac_get_owner_vehicle_dates: b => F.dates(b.target_vehicle), ac_get_owner_vehicle_sheet: b => F.sheet(b.target_vehicle), ac_list_appointment_requests: () => F.appointments };
const browser = await chromium.launch();
async function open(viewport, mobile) {
  const ctx = await browser.newContext({ viewport, deviceScaleFactor: mobile ? 3 : 2, isMobile: mobile, hasTouch: mobile, locale: 'nl-BE', timezoneId: 'Europe/Brussels', reducedMotion: 'reduce' });
  await ctx.route(u => u.hostname !== 'localhost', async r => {
    const q = r.request(), url = new URL(q.url()), json = (d, s = 200) => r.fulfill({ status: s, headers: { ...cors, 'content-type': 'application/json' }, body: JSON.stringify(d) });
    if (q.method() === 'OPTIONS') return r.fulfill({ status: 204, headers: cors });
    const p = url.pathname, naam = p.split('/').pop();
    if (p.startsWith('/auth/v1/token')) return json(session);
    if (p.startsWith('/auth/v1/user')) return json(user);
    if (p.startsWith('/rest/v1/rpc/')) { if (!rpc[naam]) console.log('rpc?', naam); return json(rpc[naam]?.(q.postDataJSON() ?? {}) ?? []); }
    if (p.startsWith('/rest/v1/')) return json({ ac_collections: F.collections, ac_vehicles: F.vehicles, ac_requests: F.requests }[naam] ?? ((q.headers().accept ?? '').includes('pgrst.object') ? null : []));
    console.log('geblokkeerd', q.url().slice(0, 90)); return r.fulfill({ status: 404, headers: cors, body: '{}' });
  });
  const page = await ctx.newPage(); page.on('pageerror', e => console.log('fout', e.message));
  await page.goto('http://localhost:8099/#collecties');
  await page.getByLabel('E-mailadres').fill('voorbeeld@example.com');
  await page.getByLabel('Wachtwoord', { exact: true }).fill('verzonnen-wachtwoord');
  await page.getByRole('button', { name: 'Aanmelden', exact: true }).click();
  await page.locator('.owner-view').getByText('Roadster 2.8 (1969)').first().waitFor({ timeout: 15000 });
  await page.addStyleTag({ content: '@font-face{font-family:Georgia;src:local("Gelasio"),local("Gelasio Regular")}' });
  await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(1200);
  return page;
}
const shot = async (page, naam) => { await page.waitForTimeout(700); await page.screenshot({ path: `out/${naam}.png` }); };
for (const [soort, vp, mob] of [['gsm', { width: 390, height: 844 }, true], ['desktop', { width: 1280, height: 860 }, false]]) {
  const p = await open(vp, mob);
  const naar = async h => { await p.evaluate(x => { location.hash = x; }, h); await p.waitForTimeout(900); await p.evaluate(() => { document.activeElement?.blur(); scrollTo(0, 0); }); };
  await naar('collecties'); await shot(p, `${soort}-wagens`);
  await naar(`wagen-${F.V(3)}`); await shot(p, `${soort}-fiche`);
  await p.locator('.owner-sheet-more summary').click(); await p.locator('.owner-sheet-more').scrollIntoViewIfNeeded();
  await p.screenshot({ path: `out/${soort}-dossier-heel.png`, fullPage: true });
  await p.getByRole('heading', { name: 'Onderhoudshistorie' }).evaluate(e => scrollTo(0, e.getBoundingClientRect().top + scrollY - (innerWidth < 600 ? 290 : 300)));
  await p.waitForTimeout(400); await p.screenshot({ path: `out/${soort}-historiek.png` });
  await naar('waarschuwingen'); await shot(p, `${soort}-waarschuwingen`);
  await naar('aanvragen'); await shot(p, `${soort}-meldingen`);
  await naar('collecties'); await p.getByRole('button', { name: /Afspraak aanvragen/ }).first().click(); await shot(p, `${soort}-afspraak`);
  await p.context().close();
}
await browser.close();
