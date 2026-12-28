import type { CountryExpeditionDossier } from '../../../types/expedition';

export const MAURITANIA_DOSSIER: CountryExpeditionDossier = {
  code: 'mr',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Where wind-swept Saharan sand ridges drop abruptly into emerald North Atlantic seabird marshes, Mauritania links medieval desert stone caravan libraries with dramatic geological landmarks visible from space.',
    locationExplanation:
      'Located along northwest Africa’s Atlantic seaboard bridging the Maghreb and West Africa, Mauritania borders Western Sahara to the north, Algeria to the northeast, Mali across the east and south, and Senegal along the Senegal River.',
    nationalHighlight:
      'The **Richat Structure** ("Eye of the Sahara"), medieval desert manuscript *ksour* of **Chinguetti** and **Ouadane**, and **Banc d’Arguin** coastal bird sanctuary distinguish Mauritania.',
    krisA1: {
      expression: 'friendly',
      text: "Marhaban! Welcome to Mauritania! Spot those two bold crimson stripes framing the top and bottom edges around the golden crescent and star!",
    },
    krisA2: {
      expression: 'explaining',
      text: "Look at the map between ocean and desert: Atlantic capital Nouakchott sits right beside shimmering salt marshes while ancient stone libraries hide deep inside rocky Adrar canyons!",
    },
    krisA3: {
      expression: 'curious',
      text: "Want to see a giant 40-kilometre bullseye ring astronauts use as an orbital landmark AND one of Earth's longest desert trains? Let's begin!",
    },
  },
  chapters: {
    flag: {
      intro:
        'Originally raised ahead of independence on **1 April 1959** as a pure green flag bearing a golden crescent and star, Mauritania added matching **crimson red top and bottom stripes** following a constitutional referendum on **15 August 2017**.',
      adoptedDate: '15 August 2017 (original green-and-gold design 1 April 1959)',
      designerOrOrigin: '1959 independence assembly design; 2017 crimson borders added by national constitutional amendment',
      overview:
        'An emerald-green rectangle bordered top and bottom by two equal red horizontal bands in 2:3 ratio, centred with a wide upward-facing golden crescent below a five-pointed golden star.',
      symbolsAndColors: [
        {
          name: 'Central Green Field',
          hex: '#006233',
          proportionNote: 'Broad middle band spanning 60% of flag height',
          officialMeaning:
            'Symbolises Islam, hope, and the fertile future envisioned for the arid republic.',
        },
        {
          name: 'Golden Crescent & Five-Pointed Star',
          hex: '#FFC400',
          proportionNote: 'Centred in the green field',
          officialMeaning:
            'Yellow represents the sweeping sands of the Sahara Desert, framing the crescent and star of the Islamic Republic.',
        },
        {
          name: 'Red Top & Bottom Stripes',
          hex: '#D01C1F',
          proportionNote: 'Upper and lower 20% horizontal edge bands (added 2017)',
          officialMeaning:
            'Added in 2017 to commemorate the blood and sacrifice of citizens defending Mauritanian territory and sovereignty.',
        },
      ],
      evolution: [
        {
          era: '1959–2017',
          title: 'Green & Gold Crescent Republic Flag',
          summary:
            'For nearly six decades following 1960 independence, Mauritania flew a plain green field with a bright golden crescent and star—uniquely missing red entirely among West African neighbours.',
          colors: ['#006233', '#FFC400'],
          layout: 'emblem',
        },
        {
          era: '2017–Present',
          title: 'Red-Bordered National Banner',
          summary:
            'First hoisted formally on Independence Day, 28 November 2017, after voters approved adding red upper and lower stripes in the August 2017 referendum.',
          colors: ['#D01C1F', '#006233', '#FFC400'],
          layout: 'horizontal',
        },
      ],
      recap: [
        'Two horizontal crimson bands (added in 2017) frame a central green field with a golden crescent and star.',
        'Green represents Islamic heritage and hope; yellow recalls Saharan sands.',
        'Red honours sacrifices made in defence of the nation.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Wait—have you ever seen an old atlas showing Mauritania purely green and yellow? That flag stayed unchanged from 1959 right up until 2017!",
        },
        anatomy: {
          expression: 'curious',
          text: "Look at the crescent's upward 'smile' opening straight toward the top edge—much wider and flatter than Turkey's or Tunisia's tight crescent curve!",
        },
        meanings: {
          expression: 'happy',
          text: "Combining green, bright yellow gold, and deep red puts Mauritanian symbolism neatly right across both Saharan heritage and Pan-African hues!",
        },
        evolution: {
          expression: 'surprised',
          text: "In November 2017, soldiers and schoolchildren hoisted the updated crimson-bordered design across Nouakchott on Independence Day!",
        },
        recap: {
          expression: 'determined',
          text: "Next stop Chapter 02—gold caravans of Audaghust, Almoravid riders, and Chinguetti's desert scholars!",
        },
      },
    },
    history: {
      intro:
        'Stepping-stone between Berber-Arab North Africa and sub-Saharan **Ghana** and **Mali** empires, Mauritania launched the 11th-century **Almoravid** movement before French colonial rule and peaceful November 1960 independence.',
      ancientRoots:
        'Along the southern Mauritania grasslands, ancient **Soninke** towns linked into the wealthy **Ghana (Wagadu) Empire** trading salt slabs from Taghaza and Idjil for gold dust—most famously at oasis entrepôt **Aoudaghost** (*Audaghust*).',
      milestones: [
        {
          period: '11th–17th Century',
          title: 'Almoravid Movement & Desert Ksour Caravan Cities',
          summary:
            'In the mid-11th century, nomadic Sanhaja scholars forged the **Almoravid Empire** uniting Morocco and southern Spain, while **Chinguetti**, **Ouadane**, **Tichitt**, and **Oualata** blossomed as stone desert university towns.',
          keyFigure: 'Abdallah ibn Yasin & Imam Al-Hadrami',
        },
        {
          period: '1903–1960',
          title: 'French Protectorate, Coppolani & Sovereign Independence',
          summary:
            'Proclaimed a French protectorate in **1903** (then full colony in 1920), coastal towns developed alongside **Saint-Louis** across the Senegal River before President **Moktar Ould Daddah** led Mauritania to independence on **28 November 1960**.',
          keyFigure: 'Moktar Ould Daddah',
        },
        {
          period: '1960–Present',
          title: 'Nouakchott Desert Capital & Modern State',
          summary:
            'Building a brand-new coastal capital at **Nouakchott** from tiny fishing-village dunes in **1957–1960**, modern Mauritania balances Saharan fishing fleets, iron-ore trains, and offshore natural gas.',
        },
      ],
      modernNation:
        'Mauritania supplies some of Atlantic Africa’s richest coastal fisheries, exports high-grade hematite iron ore from northern Zouérat mines, and develops desert solar-hydrogen energy.',
      recap: [
        'Ancient Soninke oasis Aoudaghost traded Saharan salt and gold inside the medieval Ghana Empire.',
        'Eleventh-century Sanhaja tribesmen launched the far-reaching Almoravid dynasty across northwest Africa.',
        'Nouakchott grew from desert village dunes just before Independence Day on 28 November 1960.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Wait until you hear how young Nouakchott is! Mauritania had almost zero big cities in 1957—administrators literally picked windy coastal fishing dunes at Nouakchott to build their capital from scratch!",
        },
        roots: {
          expression: 'curious',
          text: "Camel trains walking south across Idjil carried flat white rock-salt bricks literally traded weight-for-weight in Mali gold towns!",
        },
        timeline: {
          expression: 'happy',
          text: "Four medieval stone desert caravan cities—**Ouadane, Chinguetti, Tichitt, and Oualata**—share one combined UNESCO Heritage title for safeguarding ancient Arabic libraries!",
        },
        modern: {
          expression: 'surprised',
          text: "Did you notice one quirky link? Until Nouakchott arose in 1957, France even governed colonial Mauritania from **Saint-Louis**—inside neighbouring Senegal!",
        },
        recap: {
          expression: 'determined',
          text: "Zoom way up into space in Chapter 03—check the Richat bullseye crater and Atlantic flamingo flats!",
        },
      },
    },
    country: {
      intro:
        'Dominated across nearly **90%** of its 1,030,700 km² expanse by endless **Saharan plateaus**, iron mountains, and sweeping *barchan* dunes, Mauritania meets cold rich Atlantic upwelling along **750 km** of pristine desert beaches.',
      landscapeOverview:
        'Sandy plains slope steadily northeast toward rocky **Adrar** and **Tagant** sandstone tablelands—home to the surreal concentric **Richat Structure** and black iron summit **Kediet ej Jill (915 m)**—before curving southward to lush floodplain rice groves lining the **Senegal River** valley.',
      climateAndEcosystems:
        'Dry Harmattan winds sweep most interior dunes while cold offshore **Canary Current** waters chill foggy coastal towns like **Nouadhibou** and create the vast **Banc d’Arguin** mudflats—winter sanctuary for over **2 million migratory shorebirds**.',
      features: [
        {
          name: 'Richat Structure ("Eye of the Sahara")',
          category: 'Desert',
          coords: [-11.402, 21.124],
          metric: '~40 km wide concentric eroded geological dome',
          summary: 'Deeply eroded igneous dome whose giant circular stone rings shine unmistakably from space.',
        },
        {
          name: 'Banc d’Arguin National Park',
          category: 'National Park',
          coords: [-16.3, 20.1],
          metric: 'UNESCO ~12,000 km² Atlantic mudflat & seagrass sanctuary',
          summary: 'Desert dunes plunging directly into crystal tidal banks packed with pelicans, flamingos, and shorebirds.',
        },
        {
          name: 'Adrar Sandstone Plateaus & Chinguetti',
          category: 'Landmark',
          coords: [-12.366, 20.463],
          metric: 'UNESCO stone oasis libraries & palm canyons',
          summary: 'Rugged red cliff gorges sheltering historic stone libraries and date orchards around Atar.',
        },
      ],
      majorCities: [
        { name: 'Nouakchott', role: 'Atlantic Coastal Capital', coords: [-15.9582, 18.0735] },
        { name: 'Nouadhibou', role: 'Northern Fishing Port & Ore Railhead', coords: [-17.0347, 20.9333] },
        { name: 'Atar', role: 'Adrar Canyon & Oasis Gateway', coords: [-13.0499, 20.5177] },
        { name: 'Rosso', role: 'Senegal River Agricultural Ferry Crossing', coords: [-15.8050, 16.5138] },
      ],
      recap: [
        'Sahara dunes and Adrar rock tablelands cover nearly nine-tenths of Mauritania.',
        'Cold offshore Canary Current upwelling feeds Banc d’Arguin’s rich marine pastures and millions of seabirds.',
        'Kediet ej Jill (915 m) rises dark and metallic above iron-mining Zouérat.',
      ],
      krisCommentary: {
        intro: {
          expression: 'surprised',
          text: "Picture blinding golden Sahara sand sliding straight down into cold blue Atlantic surf without one tree in between—that's coastal Mauritania!",
        },
        landscape: {
          expression: 'curious',
          text: "Geologists long wondered if a giant asteroid smashed the **Eye of the Sahara**! Close rock hammers proved it's actually an ancient volcanic dome pushed up softly from underground and worn into bullseye rings by desert wind!",
        },
        climate: {
          expression: 'happy',
          text: "Up in **Banc d'Arguin**, *Imraguen* fishermen still wade calmly along sandy shoals whistling to attract wild Atlantic bottlenose dolphins that herd silver mullet right into wooden shore nets!",
        },
        landmarks: {
          expression: 'explaining',
          text: "Down south along the Senegal River around Rosso, narrow emerald rice and millet bands contrast dramatically with red desert sands right north!",
        },
        recap: {
          expression: 'determined',
          text: "Catch a ride beside Earth's heaviest desert iron-ore train and dusty 700-year-old camel books in Chapter 04!",
        },
      },
    },
    didYouKnow: {
      intro:
        'A two-and-a-half-kilometre Saharan iron-ore train, living 700-year-old desert libraries, and dolphin-partnered coastal fishing celebrate Mauritania.',
      items: [
        {
          category: 'Innovation',
          title: 'Mauritania Operates One of the Longest & Heaviest Trains on Earth',
          detail:
            'Hauling iron ore **704 kilometres** from northern **Zouérat** mines around dark **Kediet ej Jill** across sweeping Sahara sand to ocean docks at **Nouadhibou**, the **SNIM desert freight train** regularly stretches over **2.5 kilometres long** with up to 200 ore cars.',
        },
        {
          category: 'Culture',
          title: 'Chinguetti’s Family Libraries Safeguard Centuries-Old Desert Books',
          detail:
            'Founded as an Islamic crossroads along western camel trails, dusty walled **Chinguetti** (*"City of Libraries"*) keeps generations-old leather-bound manuscripts dating back as far as the **11th–14th centuries** preserved cleanly by desert families inside cool stone vaults.',
        },
        {
          category: 'Geography',
          title: 'Astronauts Use the 40-km "Eye of the Sahara" as a Space Landmark',
          detail:
            'Stretching **40 kilometres across** near Ouadane, concentric eroded sandstone and basalt ridges of the **Richat Structure** stand out so crisply against surrounding tan dunes that Gemini, Shuttle, and ISS crews spotted it regularly from orbit.',
        },
      ],
      recap: [
        'Mauritania’s SNIM desert iron-ore train exceeds two kilometres long across open Sahara track.',
        'Chinguetti families care for medieval Arabic manuscripts preserved for centuries in cool dry desert stone rooms.',
        'The 40-km Richat Structure dome forms a natural target visible unmistakably from Earth orbit.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Two-kilometre Saharan freight trains, library vaults hidden behind wooden doors in shifting sand, and an astronaut target—Chapter 04!",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Imagine watching 200 steel ore cars rumble quietly across star-lit Saharan sand while local passengers occasionally ride right atop the iron heaps for free!",
        },
        discoveriesB: {
          expression: 'happy',
          text: "Up in Chinguetti, desert sand steadily blows into courtyard streets—yet proud elderly librarians unroll delicate parchment ink pages crisp as yesterday!",
        },
        recap: {
          expression: 'proud',
          text: "Shukran! Mauritania is stamped in MY ATLAS! Ready to sail south down the West African Atlantic coast to Sierra Leone?",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Eye of the Sahara rings, Chinguetti camel libraries, and two-kilometre desert ore trains—Mauritania is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Ancient Ksour of Ouadane, Chinguetti, Tichitt and Oualata & Banc d’Arguin', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/mr', year: '2024' },
    { title: 'Richat Structure (Guelb er Richat) Geological Observation', publisher: 'NASA Earth Observatory', url: 'https://earthobservatory.nasa.gov', year: '2023' },
    { title: 'Mauritania Economic & Demographic Data', publisher: 'World Bank / ONS Mauritanie', url: 'https://www.worldbank.org/en/country/mauritania', year: '2023' },
  ],
};
