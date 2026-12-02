# Prompt voor de Claude-extensie in Chrome: Google Analytics 4 aanmaken (taak 9b)

**Zo gebruikt u deze prompt**
- Open Chrome en log in op het Google-account dat het bedrijf beheert (hetzelfde als voor Search Console).
- Plak alles vanaf "Je taak" in de Claude-extensie en kijk mee.
- Op het einde krijgt u een **Measurement ID** (begint met `G-`). Geef die aan Claude Code: de site is al voorbereid, alleen die ID ontbreekt.

---

## Je taak

Je helpt de eigenaar van **APEX Collection Care** om een Google Analytics 4-property aan te maken voor
https://www.apexcollectioncare.be. De website zelf is al klaar: ze laadt Google Analytics alleen nadat de bezoeker
toestemming gaf in de cookiebanner (Consent Mode v2). Je hoeft dus **geen code** op de site te plaatsen. Je maakt
alleen de property aan, stelt ze privacyvriendelijk in, en noteert de Measurement ID.

### Spelregels

**Stop en vraag het aan de eigenaar** wanneer er ingelogd moet worden, een code nodig is, of voorwaarden aanvaard moeten
worden (noem welke). Toon bij elke keuze hieronder wat je kiest voordat je verdergaat.

**Nooit:**
- iets betalen, Google Ads koppelen of een Ads-account aanmaken;
- de door Google voorgestelde installatiecode, een plugin of "Google tag" op de website plaatsen: dat regelt Claude Code;
- de instellingen van Search Console of het Bedrijfsprofiel wijzigen;
- gebruikers toevoegen of rechten wijzigen.

### Stap 1: account en property

1. Open https://analytics.google.com. Bestaat er al een Analytics-account voor APEX Collection Care of Frades BV?
   Toon het en vraag of je dat moet gebruiken. Zo niet: **Start measuring** of *Admin → Create → Account*.
2. **Account:** naam `APEX Collection Care`. Vink bij het delen van gegevens alles **uit**, behalve
   "Technical support" (technische ondersteuning). Toon de keuze.
3. **Property:** naam `apexcollectioncare.be`, tijdzone **België (GMT+01:00) Brussel**, valuta **Euro (€)**.
4. **Bedrijfsgegevens:** sector "Autos & Vehicles" (Auto's en voertuigen), grootte **Klein (1–10 werknemers)**.
   Doelen: kies "Leads genereren" (Generate leads) en "Gedrag op de website begrijpen" (Understand web traffic).
5. Aanvaard de voorwaarden alleen na een "ok" van de eigenaar. Kies het land **België**.

### Stap 2: datastroom

1. Kies platform **Web**.
2. Website-URL: `https://www.apexcollectioncare.be`. Naam: `Website`.
3. **Enhanced measurement** (uitgebreide metingen): laat aan: paginaweergaven, scrolls, uitgaande klikken,
   formulierinteracties. Zet **uit**: site search en videobetrokkenheid (de site heeft geen zoekfunctie en geen video's).
4. Klik op **Create stream**. Google toont daarna installatie-instructies: **sluit die zonder iets te installeren**.
5. Noteer de **Measurement ID** (bv. `G-AB12CD34EF`). Die is niet geheim.

### Stap 3: privacyvriendelijke instellingen

1. *Admin → Data collection and modification → Data collection*: **Google signals** blijft **uit**.
   Staat er een schakelaar voor "Granular location and device data collection": zet die **uit** voor de regio's in de EU,
   als dat kan. Toon wat je ziet.
2. *Admin → Data retention*: zet **Event data retention** op **14 maanden** (zo kan u seizoenen vergelijken; 2 maanden kan
   ook als de eigenaar dat verkiest). Sla op.
3. *Admin → Ads links / Product links*: koppel **niets**.

### Stap 4: belangrijke gebeurtenissen (conversies)

De website stuurt na toestemming deze gebeurtenissen door: `generate_lead` (formulier verstuurd), `telefoon_klik`
(klik op "Bel ons") en `email_klik` (klik op het e-mailadres).

1. *Admin → Data display → Key events* (Belangrijke gebeurtenissen) → **New key event**.
2. Maak er twee aan, met exact deze namen: `generate_lead` en `telefoon_klik`.
3. Lukt "New key event" niet zolang er nog geen gegevens zijn: noteer dat. Ze kunnen later aangevinkt worden onder
   *Events* zodra ze een eerste keer binnenkomen.

### Stap 5: koppeling met Search Console (optioneel)

Vraag de eigenaar of je Search Console mag koppelen (*Admin → Product links → Search Console links*), zodat zoekwoorden
in Analytics verschijnen. Kies de property `apexcollectioncare.be` (domein). Alleen na een "ok".

### Wat ik op het einde wil

Een kort logboek in het Nederlands, met:
- de **Measurement ID** (`G-…`);
- de naam van account en property, tijdzone en valuta;
- welke delen van Enhanced measurement aan en uit staan;
- Google signals (aan of uit), de bewaartermijn, en of er links met Ads of Search Console zijn;
- of de key events `generate_lead` en `telefoon_klik` aangemaakt zijn.

Geef het logboek aan de eigenaar. Die bezorgt de Measurement ID aan Claude Code, dat Google Analytics op de site aanzet.
