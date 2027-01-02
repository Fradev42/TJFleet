# TODO voor de livegang

Taken uit de site-audit van 4 november 2026 die niet volledig af konden, omdat er eerst iets anders moet gebeuren.
Per taak staat waardoor ze geblokkeerd is, wie ze kan deblokkeren en wat er daarna nog te doen is.
Alles wat zonder deblokkering kon, is al gebouwd; meestal blijft er één kleine stap over.

Legende: 🔴 blokkerend voor livegang · 🟠 belangrijk · 🟢 kleiner

---

## 🔴 Voor de campagne van Collection Care live gaat (26 december 2026)

- [x] **Schermbeelden van het klantenportaal** op /werkwijze/ (30 december 2026, `src/components/Portaalbeelden.astro`): het echte portaal met een voorbeeldcollectie van bestaande modellen, nooit wagens van klanten. Nieuwe beelden maken: `scripts/portaalbeelden/maak.mjs`.
- [x] **Beloften over de app** kloppen met het portaal (beslissing Simon, 2 januari 2027). De site belooft geen goedkeuring met één tik, offertes, kosten, facturen, foto's of documenten in de app meer. Komt er zo'n functie in het portaal, pas dan de teksten aan: startpagina, /werkwijze/, /diensten/ en de gidsen.
- [ ] **Privacyverklaring:** het klantenportaal staat er nog niet in.

## 🟢 Keramische coating staat op non-actief (26 december 2026)

- [ ] 🔑 **Terugzetten zodra APEX Detailing keramische coating aanbiedt** (beslissing Simon). Tot dan belooft Collection Care alleen wax. De gids "Wax of keramische coating" blijft staan als uitleg en vermeldt dat we coating nu niet aanbieden.
  - **Daarna:** de vorige teksten terugzetten uit de git-geschiedenis (commit "Keramische coating op non-actief"), in `src/data/funnel.ts`, `src/components/SEO.astro` en onder `src/pages/`: `index`, `diensten`, `diensten/reiniging-en-coating`, `werkgebied/index` en `gids/wax-of-keramische-coating`. Het adres `/diensten/reiniging-en-coating/` is bewust niet gewijzigd. Ook de Google Ads-advertentie "Exclusieve wagens" nakijken.

## 🟠 00. Online afspraken en landingspagina's (16 december 2026)

- `/afspraak/`: bezoekers plannen zelf een kosteloze kennismaking (altijd in persoon, 90 minuten in de agenda), rechtstreeks in de agenda van het team. Dat is dezelfde agenda als APEX Detailing: de afspraken staan in apexdetailing.be/beheer/ (bruin gekleurd) en in het agenda-abonnement. Een detailingbeurt maakt dat moment dus ook onbeschikbaar voor een kennismaking, en omgekeerd.
- Alle knoppen "Kennismaking aanvragen" leiden nu naar `/afspraak/`. Het oude formulier op /contact/ blijft ("Of laat u terugbellen"), en verschijnt ook op /afspraak/ als de agenda niet bereikbaar is of als het verzenden door een storing mislukt (dan met de ingevulde gegevens erbij).
- Nieuwe landingspagina's (inhoud in `src/data/funnel.ts`): 4 doelgroepen onder `/voor/` en 8 steden onder `/werkgebied/`.
- Sinds 24 december 2026 is een afspraak pas definitief als het team ze bevestigt in apexdetailing.be/beheer/. De klant krijgt eerst een mail "nog te bevestigen" en daarna een mail "bevestigd". De site belooft dat binnen één werkdag. Het formulier vraagt ook waar de wagens staan en hoe we binnen raken.
- Mails: de klant krijgt ze van "APEX Collection Care <afspraken@send.apexdetailing.be>", met antwoordadres info@apexcollectioncare.be; het team krijgt een mail op info@apexcollectioncare.be.

Nog te doen door de eigenaars:
- [ ] 🔑 **Duur nakijken**: 90 minuten voor een kennismaking, plus 30 minuten buffer ervoor en erna. Aanpassen in de repo apex-detailing, `src/lib/merken.js`.
- [ ] 🔑 **Eén testafspraak** maken op www.apexcollectioncare.be/afspraak/ en ze daarna annuleren in /beheer/ (dan krijgt u ook de annuleringsmail te zien).
- [ ] De nieuwe pagina's laten indexeren in Google Search Console (sitemap opnieuw indienen).
- [x] Zwijnaarde is geen vestiging meer (Simon, 16 december 2026): weggehaald uit footer, contact, home, over ons, werkgebied en JSON-LD.

## 🔴 0. Uit de funnelaudit van 10 december 2026

Rapport: https://claude.ai/artifact/XrftoW9Q6VgNHBEiTixKmC. Gebouwd in deze ronde: compacte cookiebanner op gsm (bedekte ± 60 % van het scherm, ook boven het formulier), ontbrekende spatie in de bannertekst, WhatsApp-bericht met het onderwerp van de pagina, en een verwijzing naar APEX Detailing voor wie één wagen voor dagelijks gebruik heeft (dienst Reiniging en coating, contactpagina, footer).

Nog te doen door de eigenaars:
- [ ] 🔑 **Formulier testen**: stuur zelf één aanvraag via /contact/ en kijk of ze aankomt in info@apexcollectioncare.be (ook in de spam). De laatste bevestigde test dateert van 6 november 2026.
- [ ] 🔑 **Google Bedrijfsprofiel**: het telefoonnummer op 0473 76 09 09 zetten (sinds 30 december 2026), zodat Maps en de site hetzelfde zeggen.
- [ ] 🔑 **Bevestigingsmail** naar de aanvrager aanzetten (zie punt 14): wie niets terughoort, twijfelt of de aanvraag aankwam.
- [ ] Na een maand in GA4 nakijken: verhouding `generate_lead` en `whatsapp_klik` tot bezoeken van /contact/. Weinig aanvaarde cookies? Dan zegt het formulier zelf (de mails) meer dan GA4.

## ✅ 1. Eigen domein en doorverwijzingen (afgerond op 5 november 2026)

- `https://www.apexcollectioncare.be` is live. Nagekeken: canonical, robots.txt, sitemap (29 pagina's), 404-pagina, de 301 van `/gids/wagen-lang-stilstaan/`, de security-headers en het formulier (alleen een spamtest).
- In het Cloudflare-dashboard staan twee doorverwijzingen, allebei 301 met behoud van pad en querystring:
  - Redirect Rule **"Root naar www (301)"**: `apexcollectioncare.be` → `https://www.apexcollectioncare.be`;
  - Bulk Redirect **"pages.dev naar www (301)"** (lijst `apex_pages_dev_naar_www`): `apex-classic-car-care.pages.dev` → `https://www.apexcollectioncare.be`, zonder subdomeinen, zodat previews van andere branches blijven werken.
- Live nagekeken: `https://apex-classic-car-care.pages.dev/gids/oldtimer-verzekeren/?a=1` en `https://apexcollectioncare.be/gids/youngtimer/?a=1` geven 301 naar dezelfde pagina op www, en www zelf geeft 200.
- Verandert het domein toch, pas dan `site.url` in `src/config.ts` en beide doorverwijzingen aan.

## ✅ 1b. Noindex-blok voor pages.dev opgeruimd (5 november 2026)

- Het blok met `X-Robots-Tag: noindex` voor de pages.dev-host is uit `public/_headers` gehaald, want pages.dev verwijst nu door naar www. Nakijken na de volgende deploy: `curl -sI https://www.apexcollectioncare.be/ | grep -i x-robots-tag` geeft niets.

## ✅ 2. Contactformulier: e-maildienst ingesteld (6 november 2026)

- Het formulier op `/contact/` verstuurt aanvragen via **Resend** naar info@apexcollectioncare.be. Live getest op 6 november 2026: de functie aanvaardde een echte testaanvraag ("Test website (controle door Claude)") en gaf `ok` terug. Zonder ingestelde sleutel zou ze een fout geven.
- Code: `functions/api/kennismaking.js`, regels in `src/lib/formulier-logica.js`, tests met `npm test`. Spam wordt geweerd met een onzichtbaar lokaasveld; de inhoud wordt niet opgeslagen of gelogd.
- **Nakijken door de eigenaars:** kwam de testmail aan in de mailbox (ook in de spam kijken)? Staat in Cloudflare Pages geen variabele `MAIL_DRYRUN`? Die mag alleen lokaal bestaan, anders wordt er niets verstuurd.
- Een andere e-maildienst kan ook: alleen `stuurMail()` in `functions/api/kennismaking.js` aanpassen, en de privacyverklaring.
- **Optioneel:** Cloudflare Turnstile als extra spambescherming, pas na nakijken dat het geen cookies plaatst.

## ✅ 3. Privacyverklaring: verwerkers bij naam (6 november 2026)

- In `src/pages/privacy.astro`, onder "Wie verwerkt ze nog?", staan nu Cloudflare (hosting en formulier), **Resend** (Resend, Inc., Verenigde Staten) voor het versturen van de formuliermail, en **Zoho** (Zoho Mail) voor de mailbox, met de waarborgen bij verwerking buiten de EU. Datum: 6 november 2026.
- Verandert u van e-maildienst of mailbox, pas dan deze alinea en de datum aan.
- Wilt u het nauwkeuriger: kijk in Zoho na of uw account in het Europese datacentrum staat (adres `mail.zoho.eu`). Dan kan de zin over verwerking buiten de EU voor Zoho weg.

## 🟠 4. Getuigenis van een klant

- **Wat:** een echte getuigenis op Home (blok "Een eigenaar aan het woord").
- **Geblokkeerd door:** er is nog geen goedgekeurde getuigenis.
- **Deblokkeren:** de eigenaars: een getuigenis verzamelen, met schriftelijke toestemming van de klant om ze te publiceren.
- **Al gedaan:** het blok is verborgen zolang er geen getuigenis is.
- **Daarna:** in `src/config.ts` een item toevoegen aan `getuigenissen`, bv.
  `{ citaat: '…', naam: 'Marc V.', omschrijving: 'eigenaar van een collectie van 7 wagens, Latem' }`. Het blok verschijnt dan vanzelf.

## 🟠 5. Persoonlijke tekst op Over ons

- **Wat:** een korte, echte tekst over de oprichters en hun band met wagens.
- **Geblokkeerd door:** tekst van de eigenaars. De audit noemt "Simon/Thomas"; op de site staan **Jasper Descamps en Thomas Vancoillie**. Kijk na wie bedoeld wordt.
- **Al gedaan:** de placeholder en de verzonnen voorbeeldtekst ("groeiden op met de geur van olie…") zijn vervangen door een neutrale tekst zonder biografische claims (sectie "Waarom we begonnen").
- **Daarna:** de tekst aanpassen in `src/pages/over-ons.astro`, sectie `verhaal-titel`.

## 🟠 6. Partnerlogo's

- **Wat:** logo's van vaste partners op Over ons.
- **Geblokkeerd door:** de partners moeten toestemming geven, en de logobestanden moeten er zijn.
- **Al gedaan:** het raster met "LOGO PARTNER" is verborgen; de tekst over het netwerk van specialisten blijft.
- **Daarna:** de logo's in `public/partners/` zetten en per partner een item toevoegen aan `partners` in `src/config.ts`: `{ naam: '…', soort: 'Carrosserie', logo: '/partners/naam.svg' }`.

## ✅ 7. RPR-vermelding (5 november 2026)

- "RPR Gent, afdeling Gent" staat nu in de footer, op /contact/ (blok "Gegevens") en in de privacyverklaring. De waarde staat op één plek: `site.rpr` in `src/config.ts`.
- Afgeleid uit de maatschappelijke zetel. Sinds de adreswijziging van 16 december 2026 (Kapelstraat 38, 8880 Sint-Eloois-Winkel, gemeente Ledegem) is dat **RPR Gent, afdeling Kortrijk**. Kijk dit na op het KBO-uittreksel zodra de zetelwijziging daar staat; wijkt het af, pas dan alleen `site.rpr` aan.

## ✅ 8. Straatadres van de vestiging in Sint-Eloois-Winkel (16 december 2026)

- Simon gaf het adres door: **Kapelstraat 38, 8880 Sint-Eloois-Winkel**. Het is sinds 16 december 2026 ook de maatschappelijke zetel (`site.adres` in `src/config.ts`), dus het staat in de footer, op /contact/, in de privacyverklaring en als `address` in de JSON-LD.
- Zwijnaarde is sinds 16 december 2026 geen vestiging meer en staat nergens meer op de site.

## ✅ 9. Auteur per gids (afgerond op 4 november 2026)

- De 18 gidsen zijn 9/9 verdeeld, met de auteur expliciet in elke gids (prop `auteur` in `src/pages/gids/*.astro`):
  - **Thomas Vancoillie** (lak, rijklaar houden en technische verzorging): wax of keramische coating, exclusieve wagen die weinig rijdt, winterklaar maken, concours en rally, elektrische wagen lang stallen, oldtimer die weinig rijdt, leder/hout/cabriodak, restauratie, oldtimerkeuring.
  - **Jasper Descamps** (regels, papieren en waarde): LEZ, inschrijven, verzekeren, taxeren, dossier, collectie overdragen, oldtimers na 2030, youngtimers, diefstal voorkomen.
- Nieuwe gids? Zet `auteur="…"` erbij; zonder die prop geldt `standaardAuteur` in `src/config.ts`.

## ✅ 9b. Google Analytics 4 (2 december 2026)

- **Property:** `apexcollectioncare.be` in het account Frades, Measurement ID `G-59TRGMLMHR` (in `cookies.googleTagId`, `src/config.ts`). Sinds 16 december 2026 met Google Ads: `cookies.advertenties` staat op `true` en `cookies.versie` op 2, zodat iedereen opnieuw gevraagd wordt. De banner toont dan ook de categorie Marketing (`_gcl_au`). Conversie in Google Ads (account 409-055-3368) = de GA4-gebeurtenis `generate_lead`, geïmporteerd.
- **Instellingen in Analytics:** Google signals uit, gedetailleerde locatie- en apparaatgegevens uit voor de EU, bewaartermijn 14 maanden, geen koppeling met Ads, wel met Search Console. Enhanced measurement: paginaweergaven, scrolls, uitgaande klikken, formulierinteracties en bestanddownloads.
- **Op de site:** de cookiebanner vraagt alleen toestemming voor statistieken. Getest op 2 december 2026: vóór een keuze en na weigeren gaat er geen enkele aanvraag naar Google; na aanvaarden wordt alleen `analytics_storage` toegestaan, de advertentietoestemmingen blijven geweigerd. Lighthouse blijft 99–100 met de banner.
- **Privacyverklaring en cookiebeleid** vermelden Google Analytics, het doel en de rechtsgrond (toestemming). Datum: 2 december 2026.
- **Nog na te kijken na de livegang:** met de ontwikkelaarstools of een cookiescanner nakijken welke cookies Google echt plaatst, en de tabel `cookies.categorieen` bijwerken als dat afwijkt.
- Verandert de banner later wezenlijk (bv. Google Ads erbij: `advertenties: true`), verhoog dan `cookies.versie`. Iedereen krijgt de vraag dan opnieuw.

## 🟠 9c. SEO buiten de site

- **Stand op 5 november 2026** (verslag van de Chrome-extensie):

  | Dienst | Stand |
  |---|---|
  | Google Search Console | ✅ domeineigendom geverifieerd via DNS (TXT-record op `@`, niet verwijderen), sitemap ingediend (29 pagina's), indexering gevraagd voor de 6 kernpagina's. Nog niets geïndexeerd, normaal voor een nieuwe site. |
  | Bing Webmaster Tools | ✅ geïmporteerd uit Google, sitemap ingediend. |
  | Google Bedrijfsprofiel | ⏳ wacht op videoverificatie. Servicegebiedbedrijf (Oost- en West-Vlaanderen), adres verborgen, ma–vr 9–18 u, zaterdag op afspraak. Dat klopt met de site. |
  | Bing Places | ⏳ na de Google-verificatie importeren. |
  | Apple Business Connect | ⏳ nog te doen. |
  | Classics Online | ⏳ account nodig, kosten nakijken. |
  | Oldtimerweb.be (€180/jaar), BEHVA Professional Member (€250/jaar), Gouden Gids (adres verplicht publiek) | ✋ niet gedaan, beslissing van de eigenaars. |

- **Te doen door de eigenaars:**
  1. **Deze week:** de verificatievideo voor het Google Bedrijfsprofiel opnemen (Google Maps-app → APEX Collection Care → Verifiëren → Video). Zonder verificatie is het profiel onzichtbaar.
  2. **Na de verificatie:** logo en foto's toevoegen, Bing Places importeren uit Google, en Apple Business Connect invullen met dezelfde gegevens.
  3. **LinkedIn:** een bedrijfspagina voor APEX Collection Care maken, en APEX Collection Care met de website vermelden bij beide oprichters (nu staat er "Frades").
  4. **Over 1 à 2 weken:** in Search Console → Pagina's nakijken of de kernpagina's geïndexeerd zijn. Zo niet, opnieuw indexering aanvragen.
  5. **Beslissen** over één betaalde vermelding bij een vakorganisatie: BEHVA (nu 3 maanden gratis) of Oldtimerweb. En eventueel contact met de oldtimerclubs uit het verslag.
  6. **Eigen telefoonnummer (30 december 2026):** APEX Collection Care gebruikt 0473 76 09 09, op de site (bellen en WhatsApp) en op de visitekaartjes. Zet 0473 76 09 09 ook in het Google Bedrijfsprofiel, Bing Places, Apple Business Connect, LinkedIn en elke andere vermelding van APEX Collection Care waar 0495 81 60 07 staat.
- **Daarna, voor mij:** geef me de link van de LinkedIn-bedrijfspagina en de deellink van het Google Bedrijfsprofiel. Ik zet ze in `site.profielen` in `src/config.ts`, zodat ze als `sameAs` in de gegevens voor Google komen.

## ✅ 10. Teamfoto's (vervallen op 5 november 2026)

- Het blok met namen, LinkedIn en foto's is van Over ons gehaald, en de portretten zijn verwijderd. Er zijn dus geen teamfoto's meer nodig.

## 🟢 11. Prijsindicatie

- **Wat:** beslissen of er een "vanaf"-bedrag op de site komt.
- **Geblokkeerd door:** een beslissing van de eigenaars.
- **Al gedaan:** op /diensten/ staat de sectie "Wat kost het?" zonder bedragen: "U krijgt na de kennismaking een vaste prijs op maat, zonder verrassingen. Het eerste gesprek is kosteloos."
- **Daarna:** het bedrag toevoegen in `src/pages/diensten.astro`, sectie `prijs-titel`.

## ✅ 12. HSTS-header (5 november 2026)

- In `public/_headers` staat nu `Strict-Transport-Security: max-age=31536000`, voor alle pagina's.
- Bewust **zonder** `includeSubDomains`: dat dwingt HTTPS af op elk subdomein van apexcollectioncare.be, ook op subdomeinen voor e-mail of andere diensten die u later toevoegt. Weet u zeker dat elk subdomein HTTPS heeft, dan kunt u `; includeSubDomains` toevoegen. Voeg `preload` alleen toe als u het domein ook op hstspreload.org wilt laten opnemen; dat is moeilijk terug te draaien.

## ✅ 13. Foto's per gids en dienst (afgerond op 4 november 2026)

- Alle 18 gidsen en de twee dienstpagina's hebben een eigen foto in `src/assets/paginafotos/`, die ook de deelafbeelding is. De alt-teksten staan in `src/lib/paginafotos.ts`.
- Nieuwe gids of dienst? Zet een foto met de slug als naam in die map en voeg een alt-tekst toe. Prompts en controlelijst: `docs/prompt-gidsfotos.md`.

## 🟠 14. Bevestigingsmail naar de aanvrager aanzetten

- **Wat:** wie het formulier invult met een e-mailadres, krijgt een korte bevestiging ("We bellen u binnen één werkdag terug").
- **Geblokkeerd door:** niets meer: het formulier werkt (taak 2, 6 november 2026). Alleen de instelling in Cloudflare ontbreekt.
- **Al gedaan:** de bevestiging is gebouwd en getest. Ze bevat bewust geen ingevulde tekst, zodat het formulier niet misbruikt kan worden om berichten naar vreemden te sturen. Een fout bij de bevestiging laat de aanvraag zelf niet mislukken.
- **Prompt voor de Claude-extensie in Chrome:** `docs/prompt-bevestigingsmail.md`.
- **Daarna:** in Cloudflare Pages de variabele `MAIL_BEVESTIGING` op `1` zetten. Belooft u "binnen één werkdag", hou u er dan ook aan; anders past u de tekst aan in `bouwBevestiging` in `src/lib/formulier-logica.js` en op `/contact/bedankt/`.

## 🟠 15. Automatische controle in GitHub

- **Wat:** bij elke push de build, de formuliertests en de SEO- en linkcontrole, en elke maand de externe bronlinks.
- **Al gedaan:** `.github/workflows/controle.yml`, `scripts/controle.mjs` en `scripts/links-extern.mjs` (ook lokaal: `npm run controle`, `npm run links:extern`).
- **Daarna:**
  1. ✅ Actions staat aan: de workflow "Controle" draaide al 24 keer, de laatste runs allemaal groen (nagekeken op 5 november 2026). De maandelijkse controle van de externe links loopt elke 1e van de maand, voor het eerst op 1 december 2026.
  Voor de stappen 2 en 3 is er een prompt voor de Claude-extensie in Chrome: `docs/prompt-github-controle.md` (deel A: meldingen, deel B: productiebranch `main`, optioneel).
  2. Onder uw GitHub-profiel → *Settings → Notifications → Actions* nakijken dat u een e-mail krijgt als een run faalt.
  3. Overweeg een vaste productiebranch (`main`) in Cloudflare Pages, met de andere branches als preview. Zo ziet u een wijziging eerst op een previewadres voordat ze live gaat. Zet in GitHub dan een *branch protection rule* op `main` die een groene controle vraagt.

## 🟢 16. Monitoring van de site en het formulier

- **Planning:** komt later (beslist op 5 november 2026).
- **Wat:** een melding krijgen als de site of het formulier niet werkt.
- **Geblokkeerd door:** alleen nog een account bij een monitoringdienst, dat kunnen alleen de eigenaars aanmaken. De site staat live.
- **Daarna:** een gratis account bij bv. UptimeRobot of Better Stack, met een controle op `https://www.apexcollectioncare.be/` (elke 5 minuten) en een melding per e-mail of sms. Verstuur daarnaast elke maand zelf een testaanvraag via het formulier.

## 🟢 17. Meten wat werkt (conversies)

- **Wat:** klikken op "Bel ons", op het e-mailadres en verstuurde formulieren meten als conversie.
- **Al gedaan:** de site stuurt na toestemming `telefoon_klik`, `whatsapp_klik`, `email_klik` en `generate_lead` (na het formulier) naar Google Analytics.
- **Daarna (de eigenaars):** zodra `generate_lead`, `telefoon_klik` en `whatsapp_klik` een eerste keer binnenkomen (Analytics → Admin → Gebeurtenissen; dat kan een dag duren), ze met het **sterretje** als belangrijke gebeurtenis markeren. Test zelf door de site te openen, cookies te aanvaarden en op "Bel ons" te klikken.
- De door Google aangemaakte belangrijke gebeurtenissen `close_convert_lead` en `qualify_lead` mogen blijven: de site stuurt ze niet, dus ze blijven op nul.

## 🟢 18. Beslissingen en inhoud van de eigenaars

Dit kan ik niet zelf invullen; zodra u beslist, bouw ik het.

- **WhatsApp-knop** naast "Bel ons". Nodig: het nummer dat u daarvoor wilt gebruiken, en of iemand er ook op antwoordt.
- **Afspraak via een online agenda** (bv. Cal.com of Calendly) bij "Kennismaking aanvragen". Nodig: de dienst en de link. Vraagt een aanpassing van de CSP en mogelijk van het cookiebeleid.
- **Concrete garanties**, bv. "offerte binnen 5 werkdagen", "elke wagen verzekerd tijdens transport", "maandelijks opzegbaar". Nodig: wat u echt kunt beloven.
- **Korte video** (± 1 minuut) waarin jullie je voorstellen, zonder automatisch afspelen. Nodig: de video. Bij YouTube of Vimeo: CSP en cookiebeleid aanpassen, of de video zelf hosten.
- **Algemene voorwaarden** voor de dienstverlening. Die horen in uw offerte; een link op de site kan daarna.
- **Een test met twee of drie mensen uit de doelgroep:** laat ze een gids zoeken en een aanvraag doen, en kijk mee zonder te helpen.
- **Jaarlijkse controle van de gidsen**, elk jaar in januari, met `docs/controle-gidsen.md`. Zet een herinnering in uw agenda.

## 🟠 19. Cloudflare Web Analytics uitzetten

- **Beslist op 5 november 2026:** Web Analytics gaat uit. De site meet geen bezoekersaantallen, zoals de privacyverklaring en het cookiebeleid zeggen. In de code verandert er niets.
- **Stand:** live staat het nog aan. Cloudflare voegt op elke pagina een script van `static.cloudflareinsights.com` toe. De CSP blokkeert het, zodat er niets gemeten wordt, maar de browser toont een fout en Lighthouse geeft 92 voor Best Practices.
- **Deblokkeren:** de eigenaars, in het Cloudflare-dashboard:
  1. *Workers & Pages → apex-classic-car-care → Metrics*, of *Analytics & Logs → Web Analytics*: de site uitschakelen of verwijderen.
  2. Staat het script er daarna nog, start dan een nieuwe deploy (*Deployments → Retry deployment* op de laatste productiedeploy).
- **Daarna:** zeg het mij, dan kijk ik live na dat het script weg is en dat Lighthouse weer 100 geeft voor Best Practices.

## Nog na te lopen (uit eerdere rondes)

- **De gidsen** laten nalezen door iemand met vakkennis, vooral die over de LEZ, de keuring, de verkeersbelasting en het overdragen van een collectie (notaris).
- **De sfeerfoto's** tonen herkenbare merken (Jaguar, Aston Martin). Dat mag, maar kijk na of het model en het embleem kloppen: liefhebbers zien een fout meteen.
