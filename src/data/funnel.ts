/**
 * Landingspagina's die bezoekers naar de online afspraak (/afspraak/) leiden (16 december 2026).
 *  - doelgroepen: /voor/<slug>/ (wie bent u, wat is uw situatie)
 *  - steden:      /werkgebied/<slug>/ (wie zoekt op "oldtimer onderhoud Gent" e.d.)
 * Elke pagina eindigt bij dezelfde vraag: plan een kosteloze kennismaking.
 * Schrijfregels: aanspreekvorm "u", geen verzonnen klanten, cijfers of prijzen; enkel wat elders op de site
 * al beloofd wordt (geen eigen garage of stalling, geen commissie, werken bij de klant ter plaatse).
 */
export type Sectie = { titel: string; alineas: string[]; lijst?: string[] };
export type Vraag = { vraag: string; antwoord: string };
export type Link = { href: string; label: string };
export type Funnelpagina = {
  slug: string;
  /** Korte naam voor menu's, kruimelpad en de lijst op /werkgebied/. */
  kort: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  secties: Sectie[];
  vragen: Vraag[];
  links: Link[];
  /** Onderwerp voor het WhatsApp-bericht. */
  waOnderwerp: string;
};

export const doelgroepen: Funnelpagina[] = [
  {
    slug: 'verzamelaars',
    kort: 'Verzamelaars',
    title: 'Beheer van uw autocollectie',
    description: 'Vijf, tien of meer wagens? Wij houden onderhoud, keuring, papieren en verzorging van uw hele collectie bij, bij u thuis. Plan een kosteloze kennismaking.',
    h1: 'Uw autocollectie beheerd, zonder dat u alles zelf moet bijhouden',
    intro: 'Met elke wagen die erbij komt, groeit ook de lijst: keuringen, onderhoud, verzekeringen, batterijen, banden. Wij nemen dat werk over, zodat u enkel nog hoeft te kiezen met welke wagen u vertrekt.',
    secties: [
      {
        titel: 'Herkenbaar?',
        alineas: ['Wie meerdere wagens heeft, kent het: elke wagen heeft zijn eigen data en zijn eigen gebreken.'],
        lijst: [
          'Een keuring die u net te laat opmerkt, of een O-plaat waarvan u niet meer weet wanneer hij opnieuw moet.',
          'Een batterij die leeg is net wanneer de zon schijnt en u wilt rijden.',
          'Facturen en documenten verspreid over mappen, mails en schuiven.',
          'Een garage voor de ene wagen, een specialist voor de andere, en niemand die het geheel overziet.',
        ],
      },
      {
        titel: 'Wat wij voor uw collectie doen',
        alineas: [
          'Wij maken één overzicht van al uw wagens: wat moet wanneer gebeuren, en wie doet het. U krijgt tijdig bericht, wij maken de afspraken en regelen het vervoer.',
          'Ter plaatse reinigen en verzorgen we de wagens zelf, en houden we ze rijklaar: batterij, banden en vloeistoffen. Mechanisch werk en restauraties laten we doen door vaste specialisten, die we voor u kiezen en opvolgen.',
          'Per wagen bouwen we een volledig dossier op, met historiek, facturen en foto’s. Dat beschermt de waarde, en bij verkoop, schade of een overdracht is alles meteen terug te vinden.',
        ],
      },
      {
        titel: 'U blijft baas over uw wagens',
        alineas: [
          'Uw wagens blijven bij u thuis of in uw eigen stalling. Wij hebben geen eigen garage of stalling, verkopen geen wagens en nemen geen commissie van de specialisten die we inschakelen. Zonder uw akkoord gebeurt er niets.',
        ],
      },
    ],
    vragen: [
      { vraag: 'Vanaf hoeveel wagens is dit de moeite?', antwoord: 'Dat hangt minder af van het aantal dan van hoeveel tijd u er zelf in wilt steken. Sommige eigenaars geven ons één dienst uit handen, anderen het volledige beheer. In de kennismaking bekijken we wat bij u past.' },
      { vraag: 'Kunnen jullie ook een gemengde collectie aan?', antwoord: 'Ja. Veel collecties zijn gemengd: oldtimers, youngtimers en recente exclusieve wagens. Elke wagen krijgt de zorg die past bij zijn leeftijd en gebruik.' },
      { vraag: 'Wat kost het?', antwoord: 'Dat hangt af van het aantal wagens en wat u uit handen geeft. Na de kosteloze kennismaking krijgt u een voorstel op maat.' },
    ],
    links: [
      { href: '/gids/oldtimer-dossier-documenten/', label: 'Gids: het dossier van een oldtimer' },
      { href: '/gids/oldtimerkeuring/', label: 'Gids: de oldtimerkeuring in Vlaanderen' },
      { href: '/gids/oldtimer-verzekeren/', label: 'Gids: een oldtimer verzekeren' },
    ],
    waOnderwerp: 'het beheer van mijn collectie',
  },
  {
    slug: 'oldtimer-geerfd',
    kort: 'Oldtimer geërfd',
    title: 'Een oldtimer of autocollectie geërfd?',
    description: 'U erfde een oldtimer of een collectie en weet niet waar te beginnen? Wij brengen de wagens en papieren in kaart en zoeken een taxateur als dat nodig is.',
    h1: 'Een oldtimer of collectie geërfd? Wij helpen u op weg',
    intro: 'Een geërfde wagen is vaak meer dan een voertuig: er hangt een verhaal aan. Tegelijk komen er vragen op u af waar u niet op zat te wachten. Wij brengen rust: eerst kijken, dan beslissen.',
    secties: [
      {
        titel: 'De eerste vragen',
        alineas: ['Wie een wagen of een collectie erft, krijgt meestal dezelfde vragen:'],
        lijst: [
          'Wat is de wagen waard, en heb ik een taxatie nodig voor de nalatenschap of de verzekering?',
          'Staan de papieren in orde: inschrijving, keuring, verzekering, en voor een oldtimer de O-plaat?',
          'In welke staat is de wagen? Wat moet er dringend gebeuren voor hij verder achteruitgaat?',
          'Houden, rijden, of toch verkopen? En hoe beslist u dat met de familie?',
        ],
      },
      {
        titel: 'Hoe wij helpen',
        alineas: [
          'We komen langs, bekijken de wagens en zoeken de documenten bij elkaar. U krijgt een helder overzicht: in welke staat elke wagen is, wat er in orde moet komen en wat dringend is.',
          'Moet er een taxatie komen, dan zoeken we een onafhankelijke expert. Moet een wagen naar de keuring of een specialist, dan regelen we de afspraak en het vervoer. Intussen houden we de wagens in goede staat, zodat er geen tijdsdruk is.',
          'Beslist u om de wagens te houden, dan kunnen we ze verder beheren. Wilt u verkopen, dan helpt het volledige dossier om een eerlijke prijs te krijgen. Wij verkopen zelf geen wagens en nemen geen commissie, dus ons advies blijft onafhankelijk.',
        ],
      },
    ],
    vragen: [
      { vraag: 'De wagen staat al jaren stil. Kan hij nog rijden?', antwoord: 'Start hem liever niet zomaar. Na lange stilstand zijn olie, brandstof, remmen en banden vaak aan vervanging toe. We bekijken eerst wat er nodig is en laten het veilig opstarten door een specialist.' },
      { vraag: 'Geven jullie advies over erfrecht of belastingen?', antwoord: 'Nee, dat is werk voor uw notaris of fiscalist. Wij zorgen voor de wagens, de documenten en een taxatie door een expert, zodat zij met juiste gegevens kunnen werken.' },
      { vraag: 'We zijn met meerdere erfgenamen. Hoe gaat dat?', antwoord: 'Dan spreken we af wie ons aanspreekpunt is, en houden we alle betrokkenen op de hoogte met hetzelfde overzicht.' },
    ],
    links: [
      { href: '/gids/oldtimercollectie-overdragen/', label: 'Gids: een oldtimercollectie overdragen' },
      { href: '/gids/oldtimer-laten-taxeren/', label: 'Gids: een oldtimer laten taxeren' },
      { href: '/gids/oldtimer-inschrijven/', label: 'Gids: een oldtimer inschrijven' },
    ],
    waOnderwerp: 'een geërfde wagen',
  },
  {
    slug: 'tweede-verblijf-aan-zee',
    kort: 'Wagen aan de kust',
    title: 'Uw wagen aan de kust in goede handen',
    description: 'Staat uw oldtimer of exclusieve wagen in uw tweede verblijf aan zee? Wij houden hem rijklaar en beschermd tegen zilte lucht, ook als u er niet bent.',
    h1: 'Uw wagen aan zee rijklaar, ook als u er niet bent',
    intro: 'Een tweede verblijf in Knokke-Heist, De Haan of Nieuwpoort, en een wagen die er klaarstaat voor de mooie dagen. Alleen staat hij er ook de rest van het jaar, en de zeelucht is niet mals voor lak, chroom en remmen.',
    secties: [
      {
        titel: 'Waarom een wagen aan zee extra zorg vraagt',
        alineas: [
          'Zilte, vochtige lucht versnelt roest, vooral op chroom, remschijven en de onderkant. Een wagen die weken stilstaat, krijgt een lege batterij en platte plekken in de banden. En als u aankomt voor een weekend, wilt u rijden, niet sleutelen.',
        ],
      },
      {
        titel: 'Wat wij doen',
        alineas: ['Wij komen langs op een vast ritme dat we met u afspreken, ook als u er niet bent:'],
        lijst: [
          'de wagen reinigen en de lak beschermen met wax, met aandacht voor chroom en de onderkant;',
          'batterij, banden en vloeistoffen nakijken, zodat hij start wanneer u aankomt;',
          'de garage of carport bekijken op vocht en ventilatie;',
          'onderhoud en keuring op tijd plannen, en het vervoer regelen naar de garage of naar huis.',
        ],
      },
      {
        titel: 'Eén aanspreekpunt',
        alineas: ['Staat een deel van uw wagens thuis en een deel aan zee, dan houden we alles in één overzicht. U hoort van ons wanneer er iets is.'],
      },
    ],
    vragen: [
      { vraag: 'Hoe komen jullie binnen als ik er niet ben?', antwoord: 'Dat spreken we vooraf met u af, bijvoorbeeld met een sleutel in een kluisje of via een buur of de beheerder. Wij noteren elk bezoek.' },
      { vraag: 'Komen jullie tot aan de kust?', antwoord: 'Ja, in heel West- en Oost-Vlaanderen, van Knokke-Heist tot De Panne.' },
      { vraag: 'Kunnen jullie de wagen ook naar huis brengen voor de winter?', antwoord: 'Ja. Samen met een vaste transportpartner vervoeren we hem in een gesloten trailer heen en terug.' },
    ],
    links: [
      { href: '/werkgebied/knokke-heist/', label: 'Oldtimers en exclusieve wagens in Knokke-Heist' },
      { href: '/gids/oldtimer-winterklaar-maken/', label: 'Gids: uw oldtimer winterklaar maken' },
      { href: '/diensten/transport/', label: 'Transport in een gesloten trailer' },
    ],
    waOnderwerp: 'mijn wagen aan de kust',
  },
  {
    slug: 'exclusieve-wagens',
    kort: 'Exclusieve wagens',
    title: 'Beheer van exclusieve wagens',
    description: 'Een Porsche, Ferrari of Aston Martin die vooral stilstaat? Wij houden hem rijklaar, beschermen de lak en plannen onderhoud op tijd, bij u thuis.',
    h1: 'Een exclusieve wagen die vooral stilstaat, verdient meer dan een hoes',
    intro: 'Een sportwagen of grand tourer rijdt vaak maar enkele duizenden kilometers per jaar. Toch veroudert hij: de batterij, de banden, de remvloeistof. Wij zorgen dat hij klaarstaat wanneer u wilt rijden.',
    secties: [
      {
        titel: 'Wat stilstaan met een wagen doet',
        alineas: [
          'Moderne exclusieve wagens trekken ook stilstaand stroom, en een lege 12V-batterij geeft al snel foutmeldingen. Banden krijgen platte plekken, remschijven roesten aan, en het onderhoud is vaak per jaar voorgeschreven, niet per kilometer. Wie dat mist, riskeert ook zijn garantie of de waarde bij verkoop.',
        ],
      },
      {
        titel: 'Onze aanpak',
        alineas: ['Wij komen bij u thuis en volgen uw wagen op zoals u dat wilt:'],
        lijst: [
          'detailing aan huis: grondige reiniging met de hand, vanbinnen en vanbuiten, en bescherming van de lak met wax;',
          'rijklaar houden: batterij aan de onderhoudslader, bandenspanning, vloeistoffen;',
          'onderhoud en keuring op tijd, bij de dealer of de specialist van uw keuze, met vervoer heen en terug;',
          'een volledig dossier met elke beurt en factuur, handig bij verkoop of schade.',
        ],
      },
    ],
    vragen: [
      { vraag: 'Brengen jullie de wagen naar de dealer?', antwoord: 'Ja. We maken de afspraak, brengen de wagen of laten hem vervoeren in een gesloten trailer, en volgen op wat er gebeurt. U keurt elke extra kost eerst goed.' },
      { vraag: 'Doen jullie ook keramische coating of folie?', antwoord: 'Een keramische coating bieden we op dit moment niet aan. Wij beschermen de lak met wax. Voor beschermfolie werken we met een specialist, en wij regelen het vervoer heen en terug. In onze gids leest u wat bij uw wagen past.' },
      { vraag: 'Ook voor een elektrische wagen?', antwoord: 'Ja. Een elektrische wagen die lang stilstaat, vraagt vooral aandacht voor het laadniveau en de kleine 12V-batterij.' },
    ],
    links: [
      { href: '/gids/exclusieve-wagen-weinig-rijden/', label: 'Gids: een exclusieve wagen die weinig rijdt' },
      { href: '/gids/wax-of-keramische-coating/', label: 'Gids: wax of keramische coating?' },
      { href: '/gids/diefstal-dure-wagen-voorkomen/', label: 'Gids: diefstal van een dure wagen voorkomen' },
    ],
    waOnderwerp: 'mijn exclusieve wagen',
  },
  {
    slug: 'oldtimer-onderhoud-restauratie',
    kort: 'Onderhoud en restauratie',
    title: 'Oldtimer onderhoud en restauratie',
    description: 'Geen garage, wel iemand die de juiste vakman voor uw oldtimer kiest en het werk opvolgt, van onderhoud tot restauratie. Plan een kosteloze kennismaking.',
    h1: 'Uw oldtimer laten onderhouden of restaureren, zonder zelf een garage te zoeken',
    intro: 'Wij hebben geen eigen garage. Wij kiezen met u de juiste specialist, regelen het vervoer en volgen het werk op. Het poetsen en rijklaar houden doen we zelf, bij u thuis.',
    secties: [
      {
        titel: 'Herkenbaar?',
        alineas: ['Een goede vakman vinden voor een oldtimer kost tijd. En daarna begint het opvolgen pas.'],
        lijst: [
          'Uw garage werkt liever niet meer aan een wagen van die leeftijd.',
          'U kreeg een offerte voor een restauratie en weet niet of die klopt.',
          'De wagen staat al maanden bij een restaurateur en u hoort weinig.',
          'Uw oldtimer rijdt niet en moet toch naar de garage.',
        ],
      },
      {
        titel: 'Onderhoud: wat wij zelf doen en wat de vakman doet',
        alineas: [
          'Bij u ter plaatse reinigen en poetsen we uw oldtimer met de hand en beschermen we de lak met wax. We houden hem rijklaar: de batterij geladen, de banden op spanning en de vloeistoffen op peil.',
          'Mechanisch onderhoud en herstellingen laten we uitvoeren door vaste specialisten die we goed kennen. Wij maken de afspraak, regelen het vervoer en houden bij wanneer het volgende onderhoud of de keuring eraan komt.',
        ],
      },
      {
        titel: 'Restauratie, van offerte tot de wagen weer thuis staat',
        alineas: ['Voor een restauratie werken we met een vaste kring van mecaniciens, carrossiers, bekleders en restaurateurs. Dit nemen wij van u over:'],
        lijst: [
          'We bekijken samen de wagen en wat u ermee wilt: rijden, bewaren of volledig herstellen.',
          'Voor grotere werken vragen we vergelijkbare offertes op en leggen we ze naast elkaar.',
          'We volgen de werken op en houden u op de hoogte, tot de wagen terug bij u staat.',
          'Facturen, foto’s en documenten komen in het dossier van uw wagen.',
        ],
      },
      {
        titel: 'Vervoer in een gesloten trailer',
        alineas: ['Moet uw oldtimer naar de garage, de keuring of de restaurateur, dan regelen wij het transport heen en terug met een vaste transportpartner. Ook als de wagen niet rijdt.'],
      },
      {
        titel: 'U beslist, wij voeren uit',
        alineas: ['Wij nemen geen commissie van de specialisten die we inschakelen, dus ons advies is er alleen voor u. Elke kost leggen we eerst aan u voor. Zonder uw akkoord gebeurt er niets.'],
      },
    ],
    vragen: [
      { vraag: 'Zijn jullie een oldtimergarage?', antwoord: 'Nee. Wij hebben geen eigen garage en doen zelf geen mechanisch werk. Wij kiezen met u de juiste specialist, regelen het vervoer en volgen het werk op.' },
      { vraag: 'Komen jullie ook aan huis?', antwoord: 'Ja. Reinigen, poetsen en rijklaar houden doen we bij u thuis of in uw eigen stalling, in heel Oost- en West-Vlaanderen. Voor werk in de garage regelen we het vervoer.' },
      { vraag: 'Mag ik mijn eigen garage of restaurateur houden?', antwoord: 'Ja. Hebt u al een vakman die u vertrouwt, dan werken wij met die vakman verder en nemen we de afspraken en de opvolging over.' },
      { vraag: 'Wat kost het?', antwoord: 'Dat hangt af van uw wagen en wat u uit handen geeft. Na de kosteloze kennismaking krijgt u een voorstel op maat. De vakman maakt voor zijn werk een offerte, die u vooraf goedkeurt.' },
    ],
    links: [
      { href: '/gids/oldtimer-restauratie-kosten/', label: 'Gids: een oldtimer laten restaureren' },
      { href: '/gids/oldtimer-onderhoud-weinig-rijden/', label: 'Gids: onderhoud van een oldtimer die weinig rijdt' },
      { href: '/diensten/transport/', label: 'Meer over transport in een gesloten trailer' },
    ],
    waOnderwerp: 'het onderhoud of de restauratie van mijn oldtimer',
  },
];

/** Gemeenschappelijke vraag voor elke stadspagina. */
const vraagThuis: Vraag = { vraag: 'Moet ik mijn wagens ergens naartoe brengen?', antwoord: 'Nee. Wij hebben geen eigen garage of stalling en komen naar u: bij u thuis of in uw eigen stalling. Moet een wagen naar een specialist of de keuring, dan regelen wij het vervoer.' };
/** Zelfde beloftes als in de advertenties voor de steden (één vast aanspreekpunt, geen commissie, poetsen en detailing). */
const vraagAanspreekpunt: Vraag = { vraag: 'Wie volgt mijn wagens op?', antwoord: 'U krijgt één vast aanspreekpunt: een van de oprichters. Wij nemen geen commissie van de garages en specialisten die we voor u inschakelen, en zonder uw akkoord gebeurt er niets.' };
const vraagPoetsen: Vraag = { vraag: 'Poetsen jullie de wagens ook zelf?', antwoord: 'Ja. Wij reinigen en poetsen uw oldtimer, klassieke wagen of sportwagen met de hand, vanbinnen en vanbuiten, bij u ter plaatse. Zo’n grondige beurt heet ook wel detailing. Voor mechanisch werk schakelen we vaste specialisten in.' };

export const steden: Funnelpagina[] = [
  {
    slug: 'gent',
    kort: 'Gent',
    title: 'Oldtimer onderhoud en beheer in Gent',
    description: 'Beheer en verzorging van oldtimers en exclusieve wagens in Gent en omgeving: onderhoud, keuring, LEZ-registratie en transport. Wij komen bij u langs.',
    h1: 'Oldtimers en exclusieve wagens in Gent, zorgeloos beheerd',
    intro: 'In en rond Gent staan veel mooie wagens in garages en stallingen die te weinig rijden. Wij komen bij u langs, houden ze in topconditie en regelen alles wat erbij komt kijken, ook de lage-emissiezone.',
    secties: [
      {
        titel: 'Rijden in Gent met een oudere wagen',
        alineas: [
          'Gent heeft een lage-emissiezone. Voor veel oldtimers is een registratie nodig voor u de stad in rijdt, en een youngtimer valt vaak tussen twee stoelen. Wij zoeken voor elke wagen uit wat geldt en houden de registraties bij.',
        ],
      },
      {
        titel: 'Wat wij doen, bij u ter plaatse',
        alineas: ['Of uw wagens nu in de stad, in Sint-Denijs-Westrem, Merelbeke of Destelbergen staan:'],
        lijst: [
          'reinigen en de lak beschermen met wax;',
          'rijklaar houden: batterij, banden en vloeistoffen;',
          'onderhoud en keuring op tijd, bij vaste specialisten in de regio;',
          'transport in een gesloten trailer naar garage, restaurateur of evenement.',
        ],
      },
    ],
    vragen: [vraagThuis, vraagAanspreekpunt, vraagPoetsen, { vraag: 'Regelen jullie de LEZ-registratie?', antwoord: 'Ja. We kijken per wagen na of hij de zone in mag en wat ervoor nodig is, en houden de registratie bij. Een registratie in Gent geldt ook voor Antwerpen; Brussel heeft eigen regels.' }],
    links: [
      { href: '/gids/oldtimer-lez-gent-antwerpen-brussel/', label: 'Gids: met uw oldtimer in de lage-emissiezone' },
      { href: '/werkgebied/sint-martens-latem/', label: 'Sint-Martens-Latem en de Leiestreek' },
      { href: '/werkgebied/aalst/', label: 'Aalst en de Denderstreek' },
      { href: '/gids/youngtimer/', label: 'Gids: youngtimers' },
    ],
    waOnderwerp: 'mijn wagens in Gent',
  },
  {
    slug: 'sint-martens-latem',
    kort: 'Sint-Martens-Latem',
    title: 'Oldtimers beheren in Latem',
    description: 'Oldtimers en exclusieve wagens in Latem, Deurle, De Pinte en de Leiestreek: wij verzorgen ze bij u thuis en regelen onderhoud, keuring en transport.',
    h1: 'Uw wagens in Sint-Martens-Latem en de Leiestreek, in goede handen',
    intro: 'Langs de Leie, van Latem en Deurle tot De Pinte, Nazareth en Deinze, staan veel wagens in een privégarage. Wij komen bij u langs en zorgen dat ze er altijd op hun best bij staan.',
    secties: [
      {
        titel: 'Discreet, bij u thuis',
        alineas: [
          'Wij werken in uw eigen garage of stalling, met eigen materiaal. Wij tonen geen wagens, namen of adressen zonder uw akkoord, en één van de oprichters is uw vaste aanspreekpunt.',
        ],
      },
      {
        titel: 'Wat we doen',
        alineas: ['We stemmen het af op uw wagens en hoe vaak u rijdt:'],
        lijst: [
          'verzorging vanbinnen en vanbuiten, met wax;',
          'rijklaar houden voor de mooie dagen en de toerritten in de streek;',
          'onderhoud, keuring en restauratie via vaste specialisten, opgevolgd door ons;',
          'een volledig dossier per wagen.',
        ],
      },
    ],
    vragen: [vraagThuis, vraagAanspreekpunt, vraagPoetsen, { vraag: 'Ook in Deurle, De Pinte en Deinze?', antwoord: 'Ja, in de hele Leiestreek en verder in heel Oost- en West-Vlaanderen.' }],
    links: [
      { href: '/voor/verzamelaars/', label: 'Voor verzamelaars met meerdere wagens' },
      { href: '/gids/leder-hout-cabriodak-verzorgen/', label: 'Gids: leder, hout en cabriodak verzorgen' },
      { href: '/werkgebied/gent/', label: 'Oldtimers en exclusieve wagens in Gent' },
    ],
    waOnderwerp: 'mijn wagens in Latem',
  },
  {
    slug: 'brugge',
    kort: 'Brugge',
    title: 'Oldtimer onderhoud in Brugge',
    description: 'Oldtimers, youngtimers en exclusieve wagens in Brugge en omgeving: verzorging, onderhoud, keuring en transport, bij u thuis geregeld.',
    h1: 'Oldtimers en exclusieve wagens in Brugge, zonder zorgen',
    intro: 'Van Sint-Kruis en Assebroek tot Oostkamp, Jabbeke en Damme: wij komen bij u langs en zorgen dat uw wagens rijklaar en beschermd blijven.',
    secties: [
      {
        titel: 'Tussen stad en kust',
        alineas: [
          'Rond Brugge rijden veel eigenaars graag naar de kust of door het Meetjesland. Wij maken de wagen vooraf rijklaar en houden hem daarna in goede staat, ook als hij weken stilstaat.',
        ],
      },
      {
        titel: 'Onze diensten in het Brugse',
        alineas: ['Bij u thuis of in uw stalling:'],
        lijst: [
          'reiniging en bescherming van de lak;',
          'batterij, banden en vloeistoffen op peil;',
          'onderhoud en keuring op tijd, met vervoer heen en terug;',
          'hulp bij papieren, verzekering en inschrijving.',
        ],
      },
      {
        titel: 'Kasseien en zeelucht',
        alineas: [
          'De Brugse binnenstad heeft veel kasseien. De trillingen kunnen bij een oudere wagen sierlijsten, bouten en rubbers losser maken. Rijdt u er geregeld, dan letten we bij elk bezoek op wat rammelt of loskomt, en laten we het zo nodig herstellen door een specialist.',
          'Naar Blankenberge en Zeebrugge is het van hieruit niet ver. Zout en zand van een rit langs zee verwijdert u best snel, ook onderaan de wagen, voor ze zich vastzetten. Ook dat hoort bij de verzorging.',
        ],
      },
    ],
    vragen: [vraagThuis, vraagAanspreekpunt, vraagPoetsen, { vraag: 'Ik rijd alleen in de zomer. Is opvolging in de winter dan nodig?', antwoord: 'Juist dan. In de winter lijdt een wagen vooral onder vocht en een lege batterij. We maken hem winterklaar en zetten hem in het voorjaar weer rijklaar.' }],
    links: [
      { href: '/werkgebied/knokke-heist/', label: 'Oldtimers en exclusieve wagens in Knokke-Heist' },
      { href: '/voor/tweede-verblijf-aan-zee/', label: 'Een wagen in uw tweede verblijf aan zee' },
      { href: '/gids/oldtimer-onderhoud-weinig-rijden/', label: 'Gids: onderhoud van een oldtimer die weinig rijdt' },
    ],
    waOnderwerp: 'mijn wagens in Brugge',
  },
  {
    slug: 'knokke-heist',
    kort: 'Knokke-Heist',
    title: 'Oldtimer verzorging in Knokke-Heist',
    description: 'Wagen in Knokke, Het Zoute of Duinbergen? Wij houden hem rijklaar en beschermd tegen de zeelucht, ook als u er niet bent. Plan een kosteloze kennismaking.',
    h1: 'Uw wagen in Knokke-Heist rijklaar, het hele jaar door',
    intro: 'In Knokke, Het Zoute, Albertstrand en Duinbergen staan veel bijzondere wagens, vaak in een tweede verblijf. Wij zorgen dat ze klaarstaan wanneer u aankomt.',
    secties: [
      {
        titel: 'Zeelucht en stilstand',
        alineas: [
          'Zilte lucht tast chroom, remmen en de onderkant aan, en een wagen die weken wacht op een weekend heeft een lege batterij. Wij komen op een vast ritme langs, ook als u er niet bent, en laten u weten hoe het met uw wagen gaat.',
        ],
      },
      {
        titel: 'Wat we doen',
        alineas: ['Ter plaatse, in uw garage of parkeerplaats:'],
        lijst: [
          'reinigen en beschermen met wax;',
          'batterij aan de onderhoudslader, banden en vloeistoffen nakijken;',
          'onderhoud en keuring plannen, met transport heen en terug;',
          'de wagen klaarzetten voor een rit, een concours of de terugkeer naar huis.',
        ],
      },
    ],
    vragen: [vraagThuis, vraagAanspreekpunt, vraagPoetsen, { vraag: 'Kunnen jullie langskomen als ik in het buitenland ben?', antwoord: 'Ja. We spreken vooraf af hoe we binnenkomen en houden u op de hoogte.' }],
    links: [
      { href: '/voor/tweede-verblijf-aan-zee/', label: 'Een wagen in uw tweede verblijf aan zee' },
      { href: '/gids/oldtimer-concours-rally-voorbereiden/', label: 'Gids: met uw oldtimer naar een concours of rally' },
      { href: '/werkgebied/brugge/', label: 'Oldtimers en exclusieve wagens in Brugge' },
    ],
    waOnderwerp: 'mijn wagen in Knokke-Heist',
  },
  {
    slug: 'kortrijk',
    kort: 'Kortrijk',
    title: 'Oldtimer onderhoud in Kortrijk',
    description: 'Oldtimers en exclusieve wagens in Kortrijk, Kuurne, Harelbeke en Wevelgem: verzorging, onderhoud, keuring en transport, bij u thuis. Vlakbij onze vestiging.',
    h1: 'Oldtimers en exclusieve wagens in Kortrijk en omgeving',
    intro: 'Kortrijk ligt vlakbij onze vestiging in Sint-Eloois-Winkel. Van Kuurne en Harelbeke tot Wevelgem, Zwevegem en Lendelede: wij zijn snel bij u.',
    secties: [
      {
        titel: 'Dichtbij, dus snel ter plaatse',
        alineas: [
          'Omdat we in de buurt zijn, kunnen we vaker en flexibeler langskomen. Handig als u op korte termijn wilt rijden, of als er na een rit iets nagekeken moet worden.',
        ],
      },
      {
        titel: 'Wat wij doen',
        alineas: ['Bij u thuis of in uw stalling:'],
        lijst: [
          'reiniging met de hand en bescherming van de lak;',
          'rijklaar houden: batterij, banden en vloeistoffen;',
          'onderhoud, keuring en restauratie via vaste specialisten in de regio;',
          'papieren, verzekering en een volledig dossier per wagen.',
        ],
      },
      {
        titel: 'Een rit over de grens',
        alineas: [
          'Vanuit Kortrijk bent u snel op de E17 en in Noord-Frankrijk. Rijdt u met een oudere wagen over de grens, kijk dan vooraf na of uw verzekering en bijstand daar gelden, en of de stad waar u heen rijdt eigen milieuregels heeft.',
          'Zetten wij een wagen klaar voor zo’n rit, dan kijken we de banden, de vloeistoffen en de batterij na, en leggen we de papieren samen: inschrijvingsbewijs, keuringsbewijs en verzekeringsbewijs.',
        ],
      },
    ],
    vragen: [vraagThuis, vraagAanspreekpunt, vraagPoetsen, { vraag: 'Kunnen jullie op korte termijn langskomen?', antwoord: 'Vaak wel, omdat we vlakbij zitten. In onze online agenda ziet u de eerstvolgende vrije momenten. Is het dringend, bel ons dan.' }],
    links: [
      { href: '/werkgebied/roeselare/', label: 'Oldtimers en exclusieve wagens in Roeselare' },
      { href: '/werkgebied/waregem/', label: 'Oldtimers en exclusieve wagens in Waregem' },
      { href: '/gids/oldtimerkeuring/', label: 'Gids: de oldtimerkeuring in Vlaanderen' },
    ],
    waOnderwerp: 'mijn wagens in Kortrijk',
  },
  {
    slug: 'roeselare',
    kort: 'Roeselare',
    title: 'Oldtimer onderhoud in Roeselare',
    description: 'Oldtimers en exclusieve wagens in Roeselare, Izegem, Ledegem en Moorslede: wij verzorgen ze bij u thuis en regelen onderhoud, keuring en transport.',
    h1: 'Oldtimers en exclusieve wagens in Roeselare en omgeving',
    intro: 'Onze vestiging in Sint-Eloois-Winkel ligt tussen Roeselare en Kortrijk. Van Rumbeke en Izegem tot Ledegem, Moorslede en Hooglede: we zijn er snel.',
    secties: [
      {
        titel: 'Uw buren in Midden-West-Vlaanderen',
        alineas: [
          'We kennen de streek en de specialisten die er werken: mecaniciens, carrossiers en bekleders. Wij kiezen met u de juiste vakman en volgen het werk op tot uw wagen terug thuis staat.',
        ],
      },
      {
        titel: 'Wat wij doen',
        alineas: ['Ter plaatse, bij u thuis:'],
        lijst: [
          'verzorging vanbinnen en vanbuiten;',
          'rijklaar houden voor toerritten en evenementen;',
          'onderhoud en keuring op tijd, met vervoer;',
          'een volledig dossier per wagen.',
        ],
      },
      {
        titel: 'Een wagen in een loods of bij uw bedrijf',
        alineas: [
          'Niet elke wagen staat in een garage naast het huis. Staat de uwe in een loods of bij uw bedrijf, dan komen we daar langs.',
          'Een grote, onverwarmde ruimte vraagt wel extra aandacht. Bij wisselende temperaturen vormt zich condens op koud metaal, en stof werkt als schuurpapier wanneer u het droog wegveegt. We bekijken met u of een ademende hoes, een onderhoudslader of een andere plek in de ruimte het verschil maakt.',
        ],
      },
    ],
    vragen: [vraagThuis, vraagAanspreekpunt, vraagPoetsen, { vraag: 'Mag de kennismaking ook op mijn bedrijf?', antwoord: 'Ja, als de wagens daar staan. Vul bij uw afspraak het adres in waar we ze kunnen bekijken.' }],
    links: [
      { href: '/werkgebied/kortrijk/', label: 'Oldtimers en exclusieve wagens in Kortrijk' },
      { href: '/gids/oldtimer-restauratie-kosten/', label: 'Gids: een oldtimer laten restaureren' },
      { href: '/voor/verzamelaars/', label: 'Voor verzamelaars met meerdere wagens' },
    ],
    waOnderwerp: 'mijn wagens in Roeselare',
  },
  {
    slug: 'waregem',
    kort: 'Waregem',
    title: 'Oldtimer onderhoud in Waregem',
    description: 'Oldtimers en exclusieve wagens in Waregem, Anzegem, Zulte en Deerlijk: verzorging, onderhoud, keuring en transport, bij u thuis geregeld.',
    h1: 'Oldtimers en exclusieve wagens in Waregem en omgeving',
    intro: 'Van Waregem en Desselgem tot Anzegem, Deerlijk en Zulte: wij komen bij u langs en houden uw wagens in topconditie.',
    secties: [
      {
        titel: 'Rijklaar wanneer u wilt',
        alineas: [
          'Een wagen die maanden stilstaat, wil niet altijd meteen mee. Wij houden hem op een vast ritme in orde, zodat u kunt vertrekken wanneer het weer meezit.',
        ],
      },
      {
        titel: 'Wat wij doen',
        alineas: ['Bij u thuis of in uw stalling:'],
        lijst: [
          'reiniging en bescherming met wax;',
          'batterij, banden en vloeistoffen;',
          'onderhoud, keuring en restauratie via vaste specialisten;',
          'transport in een gesloten trailer.',
        ],
      },
      {
        titel: 'Tussen de Leie en de Vlaamse Ardennen',
        alineas: [
          'Van Waregem rijdt u zo naar de Leie of naar de Vlaamse Ardennen, een dankbare streek voor een zondagse rit. Hellingen vragen wel meer van remmen en koeling dan een rit op het vlakke.',
          'Vertel ons waar u graag rijdt. Dan stemmen we het plan daarop af: wat er voor het seizoen nagekeken moet worden, wat een specialist best doet en wanneer de wagen opnieuw gereinigd wordt.',
        ],
      },
    ],
    vragen: [vraagThuis, vraagAanspreekpunt, vraagPoetsen, { vraag: 'Hoe vaak komen jullie langs?', antwoord: 'Dat spreken we per wagen met u af, volgens het gebruik en de plek waar hij staat. Een wagen die veel rijdt, vraagt meer zorg dan een wagen in een droge garage.' }],
    links: [
      { href: '/werkgebied/kortrijk/', label: 'Oldtimers en exclusieve wagens in Kortrijk' },
      { href: '/voor/exclusieve-wagens/', label: 'Exclusieve wagens die weinig rijden' },
      { href: '/gids/oldtimer-winterklaar-maken/', label: 'Gids: uw oldtimer winterklaar maken' },
    ],
    waOnderwerp: 'mijn wagens in Waregem',
  },
  {
    slug: 'aalst',
    kort: 'Aalst',
    title: 'Oldtimer onderhoud en beheer in Aalst',
    description: 'Oldtimers en exclusieve wagens in Aalst, Erpe-Mere, Lede en Denderleeuw: verzorging, onderhoud, keuring en transport, bij u thuis.',
    h1: 'Oldtimers en exclusieve wagens in Aalst en de Denderstreek',
    intro: 'Van Aalst en Erembodegem tot Lede, Erpe-Mere en Haaltert: wij komen bij u langs en nemen de zorg voor uw wagens over.',
    secties: [
      {
        titel: 'Eén aanspreekpunt voor al uw wagens',
        alineas: [
          'Geen lijstjes meer met keuringsdata en onderhoudsbeurten. Wij houden alles bij, laten u tijdig weten wat er moet gebeuren en regelen de afspraken en het vervoer.',
        ],
      },
      {
        titel: 'Wat wij doen',
        alineas: ['Bij u ter plaatse:'],
        lijst: [
          'reiniging en bescherming van de lak;',
          'rijklaar houden;',
          'onderhoud en keuring op tijd;',
          'papieren, verzekering en LEZ, ook voor ritten naar Gent, Antwerpen of Brussel.',
        ],
      },
      {
        titel: 'Tussen twee lage-emissiezones',
        alineas: [
          'Aalst ligt tussen Gent en Brussel, twee steden met een lage-emissiezone en met verschillende regels. Een registratie in Gent geldt ook in Antwerpen, maar niet in Brussel.',
          'Hebt u meerdere wagens, dan is het dus niet vanzelfsprekend met welke u waar naartoe mag. We zoeken dat per wagen uit, volgens leeftijd, nummerplaat en euronorm, en houden de registraties bij.',
        ],
      },
    ],
    vragen: [vraagThuis, vraagAanspreekpunt, vraagPoetsen, { vraag: 'Mag ik met mijn oldtimer naar Brussel?', antwoord: 'Voor oldtimers van 30 jaar of ouder met een O-plaat is er voorlopig een uitzondering. Kijk per wagen vooraf na of u ze moet aanvragen. Dat doen wij graag voor u.' }],
    links: [
      { href: '/werkgebied/gent/', label: 'Oldtimers en exclusieve wagens in Gent' },
      { href: '/gids/oldtimer-lez-gent-antwerpen-brussel/', label: 'Gids: met uw oldtimer in de lage-emissiezone' },
      { href: '/gids/oldtimer-verzekeren/', label: 'Gids: een oldtimer verzekeren' },
    ],
    waOnderwerp: 'mijn wagens in Aalst',
  },
];
