# Prompt voor de Claude-extensie in Chrome: Google Analytics en de cookiebanner testen

**Zo gebruikt u deze prompt**
- Open Chrome en log in op het Google-account waarmee Google Analytics beheerd wordt (account Frades).
- Plak alles vanaf "Je taak" in de Claude-extensie en kijk mee.
- Duur: ongeveer een kwartier. Er wordt **geen** formulier verstuurd en er wordt niemand gebeld.

---

## Je taak

Je test of Google Analytics 4 en de cookiebanner op https://www.apexcollectioncare.be correct werken. De site laadt
Google Analytics (Measurement ID `G-59TRGMLMHR`) pas nadat de bezoeker in de cookiebanner toestemming geeft, en alleen
voor statistieken. Werk de stappen in volgorde af en houd een logboek bij. Je verandert niets aan de website of aan de
instellingen van Analytics, behalve in stap 6 (sterretjes), en alleen na een "ok".

### Spelregels

- **Stop en vraag het aan de eigenaar** wanneer er ingelogd moet worden, of als iets er anders uitziet dan hier staat.
- **Nooit:** het contactformulier versturen, een telefoonnummer echt bellen (sluit een venster of dialoog voor bellen
  meteen), instellingen in Analytics wijzigen behalve in stap 6, of gebruikers en koppelingen aanpassen.
- Gebruik waar je kunt je hulpmiddelen om **netwerkaanvragen** en de **console** van het tabblad te lezen. Noteer
  aanvragen naar `googletagmanager.com` en `google-analytics.com`.

### Stap 1: schone start

1. Open een nieuw tabblad op https://www.apexcollectioncare.be/.
2. Verschijnt er geen cookiebanner, dan is er eerder al een keuze gemaakt op deze computer. Scroll naar de footer en klik
   op **Cookie-instellingen**: de banner gaat dan open. Noteer of je dat moest doen.
3. Noteer: staat de banner onderaan in beeld, met de titel "Cookies op deze website"? Welke knoppen zijn er? Staan de
   knoppen **Alles weigeren** en **Alles aanvaarden** even groot naast elkaar? Staat er nergens "Marketing" of
   "advertenties"?
4. Klik op **Zelf kiezen**. Noteer welke keuzes er zijn. Verwacht: "Noodzakelijk" (vast aan) en "Statistieken"
   (niet aangevinkt). Klik nog niets aan.

### Stap 2: vóór een keuze gaat er niets naar Google

1. Herlaad de pagina (de banner staat er weer, of open hem via Cookie-instellingen als je eerder al koos).
2. Bekijk de netwerkaanvragen sinds het herladen. **Verwacht: geen enkele aanvraag naar `googletagmanager.com` of
   `google-analytics.com`.** Noteer wat je ziet.
3. Bekijk de console: staan er rode fouten? Noteer ze letterlijk.

### Stap 3: weigeren

1. Klik op **Alles weigeren**. De banner verdwijnt.
2. Klik op twee andere pagina's, bv. **Diensten** en **Gidsen**.
3. **Verwacht: nog steeds geen aanvragen naar Google.** Noteer wat je ziet.

### Stap 4: aanvaarden

1. Scroll naar de footer en klik op **Cookie-instellingen**. Klik nu op **Alles aanvaarden**.
2. **Verwacht:** een aanvraag naar `https://www.googletagmanager.com/gtag/js?id=G-59TRGMLMHR`, en daarna aanvragen naar
   `…google-analytics.com/g/collect` met `tid=G-59TRGMLMHR`. Noteer ze.
3. Ga naar **Contact** (`/contact/`). Klik op een link **"Bel ons"** of op het telefoonnummer. Sluit meteen elk venster
   of elke vraag om te bellen (bv. "FaceTime openen" of "Kies een app"): er mag niet echt gebeld worden.
   **Verwacht:** een aanvraag naar `google-analytics.com/g/collect` met `en=telefoon_klik`. Noteer of je ze ziet.
4. Klik op het e-mailadres `info@apexcollectioncare.be` en sluit meteen het mailprogramma zonder een mail te maken.
   **Verwacht:** een aanvraag met `en=email_klik`.

### Stap 5: Analytics, Realtime

1. Open https://analytics.google.com → property **apexcollectioncare.be** → **Rapporten → Realtime** (Realtime-overzicht).
2. **Verwacht:** minstens 1 actieve gebruiker in de laatste 30 minuten, en bij "Aantal gebeurtenissen" o.a.
   `page_view`, `telefoon_klik` en `email_klik`. Het kan 1 à 2 minuten duren. Noteer wat er staat.

### Stap 6: belangrijke gebeurtenissen markeren

1. Ga naar **Admin → Weergave van gegevens → Gebeurtenissen** (Data display → Events).
2. Staat `telefoon_klik` in de lijst? Vraag de eigenaar of je het **sterretje** ("Markeren als belangrijke gebeurtenis")
   mag aanzetten, en doe het na een "ok".
3. `generate_lead` verschijnt pas nadat iemand het formulier echt verstuurt. Noteer dat het nog ontbreekt; dat is normaal.
4. Verschijnen gebeurtenissen nog niet onder Gebeurtenissen (dat kan tot 24 uur duren), noteer dat dan en doe stap 6
   later opnieuw.

### Stap 7: toestemming intrekken

1. Ga terug naar https://www.apexcollectioncare.be/, open **Cookie-instellingen**, klik op **Zelf kiezen**, vink
   **Statistieken** uit en klik op **Mijn keuze opslaan**.
2. **Verwacht:** de pagina herlaadt, daarna geen aanvragen meer naar Google.
3. Bekijk, als je hulpmiddelen dat toelaten, de cookies van www.apexcollectioncare.be. **Verwacht:** geen cookies
   `_ga` of `_ga_59TRGMLMHR` meer. Noteer wat je ziet.

### Stap 8: smartphone (optioneel)

Vraag de eigenaar de site te openen op zijn smartphone, in een privévenster. Verwacht: de banner staat **boven** de vaste
balk met "Bel ons" en "Contact" onderaan, en alle knoppen zijn volledig zichtbaar en aan te tikken.

### Wat ik op het einde wil

Een kort logboek in het Nederlands, met per stap: geslaagd, niet geslaagd (met wat je wel zag) of overgeslagen (met
reden). Vermeld letterlijk de consolefouten en de netwerkaanvragen die afwijken van wat verwacht werd. Zet bovenaan één
zin: "Alles werkt" of "Er is een probleem bij stap …".

Geef het logboek aan de eigenaar. Die bezorgt het aan Claude Code.
