import type { CountryExpeditionDossier } from '../../../types/expedition';

export const SYRIA_DOSSIER: CountryExpeditionDossier = {
  code: 'sy',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Cradle of **one of humanity’s earliest alphabets at Ugarit**, Silk Road stone colonnades at **Palmyra**, and ancient **Damascus** and **Aleppo**, Syria sits at the fertile crossroads between the Mediterranean and Mesopotamia.',
    locationExplanation:
      'Situated in **Western Asia** across the eastern Mediterranean **Levant**, Syria borders **Turkey** to the north, **Iraq** to the east, **Jordan** to the south, **Israel** and **Lebanon** to the southwest, and opens west onto the **Mediterranean Sea**.',
    nationalHighlight:
      '**Ugarit’s 14th-century BCE cuneiform alphabet**, **Damascus’s Great Umayyad Mosque**, **Hama’s towering wooden *noria* waterwheels**, and **Palmyra’s oasis ruins** anchor Syria’s extraordinary heritage.',
    krisA1: {
      expression: 'friendly',
      text: "Ahlan! Welcome to Syria—check the bold horizontal red, white, and black tricolour with twin green stars displayed here, plus an important 2024 flag update inside Chapter 01!",
    },
    krisA2: {
      expression: 'explaining',
      text: "Trace two mighty waterlines across Syria on the map: the **Euphrates** cutting diagonally across eastern steppe lands and the **Orontes** watering western orchards near Damascus and Hama.",
    },
    krisA3: {
      expression: 'curious',
      text: "Wait until we inspect clay tablets from **ancient Ugarit** that helped spark the **alphabet you're reading right now**! Ready for Chapter 01?",
    },
  },
  chapters: {
    flag: {
      intro:
        'The **red, white, and black horizontal tricolour with two centred green five-pointed stars** shown in our current atlas SVG (`public/flags/sy.svg`) originated in **1958** for the **United Arab Republic** (Syria and Egypt) and served as Syria’s national banner from **1980 until December 2024**, when the historic **green, white, and black three-red-starred Independence flag (1932)** returned as the country’s new official flag.',
      adoptedDate: '22 February 1958 (two-star tricolour; 1980–2024); 1932 Independence banner restored December 2024',
      designerOrOrigin: 'Two-star UAR tricolour (1958); historic three-star green-white-black Independence flag designed under the 1932 Syrian Republic',
      overview:
        'In the **2:3** banner displayed in `sy.svg`, equal **red, white, and black** horizontal stripes frame **two centred green five-pointed stars** (representing the 1958 Syrian–Egyptian union), whereas the **restored 1932 Independence flag** swaps red to **green on top**, keeps **white** in the middle with **three red stars**, and **black** below.',
      symbolsAndColors: [
        {
          name: 'Crimson Red Stripe (1958/1980–2024 Banner)',
          hex: '#CE1126',
          proportionNote: 'Top horizontal third (used as three central stars on the restored 1932 banner)',
          officialMeaning:
            'Symbolises **courage, struggle**, and sacrifices made for freedom and sovereignty.',
        },
        {
          name: 'Pure White Middle Stripe',
          hex: '#FFFFFF',
          proportionNote: 'Middle horizontal third across both historic banners',
          officialMeaning:
            'Represents **peace, clear future**, and recalls the Damascus-based **Umayyad** era.',
        },
        {
          name: 'Deep Black Bottom Stripe',
          hex: '#000000',
          proportionNote: 'Bottom horizontal third across both banners',
          officialMeaning:
            'Historically echoes the **Abbasid** colour and remembers eras of struggle before liberation.',
        },
        {
          name: 'Emerald Green Twin Stars (1958/1980–2024 Banner)',
          hex: '#007A3D',
          proportionNote: 'Two five-pointed stars centred on white (green forms top stripe on restored 1932 banner)',
          officialMeaning:
            'Paired originally for **Syria and Egypt** in 1958; green also reflects the **Rashidun/Fatimid** heritage and fertile valleys.',
        },
      ],
      evolution: [
        {
          era: '1932–1958 & Dec 2024–Present',
          title: 'Green–White–Black Three-Starred Independence Flag',
          summary:
            'Adopted by the First Syrian Republic in 1932 (with three red stars representing Aleppo, Damascus, and Deir ez-Zor/Jabal al-Druze), this banner returned in December 2024 following the end of Ba’ath rule.',
          colors: ['#007A3D', '#FFFFFF', '#000000', '#CE1126'],
          layout: 'horizontal',
        },
        {
          era: '1958–1961 & 1980–2024',
          title: 'Red–White–Black Two-Starred UAR Banner (Shown in Atlas SVG)',
          summary:
            'Created in 1958 when Syria merged with Egypt into the United Arab Republic and reinstated by Syria in 1980, this two-green-starred tricolour remains displayed in our current `sy.svg` asset.',
          colors: ['#CE1126', '#FFFFFF', '#000000', '#007A3D'],
          layout: 'horizontal',
        },
      ],
      recap: [
        'The 2:3 red-white-black banner with two green stars displayed here was created for the 1958 United Arab Republic and used from 1980 to December 2024.',
        'Its two green stars originally stood for Syria and Egypt during their brief political union.',
        'Following December 2024 events, Syria restored its historic 1932 green-white-black flag bearing three red stars.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Important flag update! Our atlas SVG currently displays Syria's **1980–2024 red-white-black banner with two green stars**—while in **December 2024**, Syria restored its historic **1932 green-white-black three-red-star Independence flag**.",
        },
        anatomy: {
          expression: 'curious',
          text: "Look at the two green stars on the **2:3** banner shown right here: they weren't originally two regions of Syria—they represented **Syria and Egypt** joining together in **1958**.",
        },
        meanings: {
          expression: 'friendly',
          text: "Notice how both Syrian banners share the classic **Pan-Arab four-colour palette**—red, white, black, and green—rearranged to reflect distinct chapters of modern Syrian history.",
        },
        evolution: {
          expression: 'surprised',
          text: "On the historic **1932 Independence flag** restored in late 2024, those **three red stars** originally stood for three historic Syrian regions—**Aleppo, Damascus, and Deir ez-Zor** (later linked with Mount Druze and Alawite areas)!",
        },
        recap: {
          expression: 'determined',
          text: "Let's journey five thousand years back to **Ebla, Ugarit, Palmyra**, and **Damascus** in Chapter 02.",
        },
      },
    },
    history: {
      intro:
        'From Bronze Age **Ebla** and alphabet-pioneering **Ugarit** through **Palmyra**, **Umayyad Damascus**, and medieval **Krak des Chevaliers**, Syria experienced **1946 independence**, decades of Ba’ath rule, devastating civil war from **2011**, and a historic **December 2024** transition.',
      ancientRoots:
        'Around **2400 BCE**, the royal archive at **Ebla** catalogued treaties on thousands of clay tablets, while coastal **Ugarit** invented a sleek **30-sign cuneiform alphabet** around the **14th century BCE**; later, **Damascus** became capital of the **Umayyad Caliphate (661–750 CE)** spanning from Spain to Central Asia.',
      milestones: [
        {
          period: '1920–1946',
          title: 'French Mandate & Independence of the Syrian Republic',
          summary:
            'Carved out of Ottoman Levantine provinces under a post-WWI **French Mandate**, Syrian nationalists achieved full evacuation of foreign troops and **independence on 17 April 1946**.',
        },
        {
          period: '1958–2011',
          title: 'United Arab Republic & Ba’ath Era',
          summary:
            'After briefly merging with Egypt (1958–1961), Syria entered decades of centralized **Ba’ath Party rule** under Hafez al-Assad (1971–2000) and his son Bashar al-Assad.',
        },
        {
          period: '2011–Present',
          title: 'Syrian Civil War & December 2024 Political Transition',
          summary:
            'Mass 2011 protests sparked a multi-sided civil war displacing over half Syria’s pre-war population and damaging ancient cities like Aleppo and Palmyra before rebel forces ended 54 years of Assad family rule in **December 2024**.',
        },
      ],
      modernNation:
        'Entering a delicate period of reconstruction and political transition after December 2024, Syrians are working to rebuild shattered neighbourhoods, reunite dispersed families, and safeguard world-famous archaeological heritage.',
      recap: [
        'Bronze Age Ebla and Ugarit pioneered royal libraries and one of Earth’s earliest alphabets.',
        'Damascus served as Umayyad Caliphate capital (661–750 CE), while Palmyra linked Roman and Silk Road caravans.',
        'Independent since 17 April 1946, Syria experienced devastating conflict from 2011 until the December 2024 transition.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Walk through old **Damascus** or **Aleppo** and you step over layers built by Aramaeans, Romans, Byzantines, Umayyads, Ayyubids, and Ottomans all stacked in one valley.",
        },
        roots: {
          expression: 'surprised',
          text: "Picture **Palmyra** around 270 CE: towering limestone column streets stood right out in the Syrian desert oasis where camel caravans unloaded Chinese silk and Indian spices!",
        },
        timeline: {
          expression: 'friendly',
          text: "Every **17 April**, Syrians remember **Evacuation Day (1946)** when the last colonial troops departed and the newly independent republic raised its banner cleanly over Damascus.",
        },
        modern: {
          expression: 'explaining',
          text: "More than a decade of war scarred treasures like Aleppo's covered souq and Palmyra's temples—yet local archaeologists and communities saved countless museum artefacts by hiding them underground before fighting reached town.",
        },
        recap: {
          expression: 'determined',
          text: "Let's sweep across coastal mountains, the **Orontes**, and the **Euphrates River Valley** in Chapter 03.",
        },
      },
    },
    country: {
      intro:
        'Stretching from rainy **Mediterranean pine ridges** eastward across fertile river basins into the sweeping **Syrian Desert**, Syria bridges green Levantine mountains and arid Mesopotamian plains.',
      landscapeOverview:
        'The **Coastal Range (Jabal al-Nusayriyah)** and **Anti-Lebanon Mountains**—culminating at snow-dusted **Mount Hermon (2,814 m)**—trap Mediterranean moisture along the west, while the **Euphrates (al-Furat)** carves a bright green agricultural ribbon across broad eastern steppes.',
      climateAndEcosystems:
        'Mild **Mediterranean coastal winters** turn swiftly inland into crisp semi-arid plateau grasslands (*badiya*) supporting olive groves, pistachio orchards around Aleppo, migratory storks, and fragile desert wildlife.',
      features: [
        {
          name: 'Euphrates River Valley',
          category: 'River',
          coords: [39.5, 35.5],
          metric: '~680 km Syrian stretch of Southwest Asia’s longest river',
          summary: 'Lifeblood desert river flowing southeast from Turkey past Raqqa and Deir ez-Zor toward Iraq.',
        },
        {
          name: 'Palmyra Desert Oasis',
          category: 'Landmark',
          coords: [38.267, 34.55],
          metric: 'UNESCO Silk Road palm oasis & monumental Roman-era ruins',
          summary: 'Spring-fed date-palm oasis framed by golden limestone colonnades amid the Syrian steppe.',
        },
        {
          name: 'Orontes River & Hama Norias',
          category: 'River',
          coords: [36.755, 35.134],
          metric: 'Ancient northward-flowing river famed for giant wooden waterwheels',
          summary: 'Fertile western valley feeding vegetable gardens, orchards, and historic creaking wooden *noria* wheels.',
        },
        {
          name: 'Krak des Chevaliers',
          category: 'Landmark',
          coords: [36.294, 34.757],
          metric: 'UNESCO medieval concentric stone hilltop fortress (~650 m elevation)',
          summary: 'Towering basalt-and-limestone citadel guarding the Homs Gap mountain pass between coast and interior.',
        },
      ],
      majorCities: [
        { name: 'Damascus', role: 'Barada Oasis Capital & One of Earth’s Oldest Cities', coords: [36.2765, 33.5138] },
        { name: 'Aleppo', role: 'Historic Northern Citadel & Silk Road Trade Metropolis', coords: [37.1343, 36.2021] },
        { name: 'Homs', role: 'Central Orontes Crossroads City', coords: [36.7163, 34.7324] },
        { name: 'Hama', role: 'Orontes River City of Giant Wooden *Norias*', coords: [36.755, 35.1318] },
        { name: 'Latakia', role: 'Principal Mediterranean Seaport', coords: [35.7877, 35.5236] },
      ],
      recap: [
        'Coastal and Anti-Lebanon mountains (Mount Hermon, 2,814 m) divide lush western shores from eastern steppes.',
        'The Euphrates River cuts diagonally across eastern Syria as its major desert water lifeline.',
        'Damascus’s Barada oasis, the Orontes valley, Palmyra, and Krak des Chevaliers define Syria’s landmarks.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Spot why **Damascus** survived thousands of years right beside dry desert: snowmelt from the Anti-Lebanon ridge pours out through the **Barada River** creating a lush green **Ghouta oasis**.",
        },
        landscape: {
          expression: 'curious',
          text: "Notice something unusual about the **Orontes River** flowing through **Hama**—unlike most Levant streams running south, the Orontes bends **northward** all the way out to the Mediterranean.",
        },
        climate: {
          expression: 'happy',
          text: "Around **Aleppo** and **Idlib**, ancient olive and **pistachio trees** thrive across chalky hills—Aleppo's green pistachios are prized across Middle Eastern bakeries!",
        },
        landmarks: {
          expression: 'surprised',
          text: "Perched above the Homs Gap, **Krak des Chevaliers** still boasts double stone curtain walls and stables built nearly **900 years ago**!",
        },
        recap: {
          expression: 'determined',
          text: "Time for **3,400-year-old clay alphabet tablets**, **musical notation**, and singing **wooden waterwheels** in Chapter 04.",
        },
      },
    },
    didYouKnow: {
      intro:
        'Humanity’s earliest alphabet tablets, the world’s oldest surviving written song, and giant wooden waterwheels highlight Syria’s deep ingenuity.',
      items: [
        {
          category: 'Innovation',
          title: 'Ugarit Gave the World an Early Alphabet—Plus Its Oldest Written Song',
          detail:
            'In coastal **Ugarit** around **1400 BCE**, scribes compressed hundreds of clumsy wedge signs into a sleek **30-letter cuneiform alphabet**—and left behind **Hurrian Hymn No. 6**, the oldest substantially preserved **notated musical melody** ever uncovered!',
        },
        {
          category: 'Architecture',
          title: 'Hama’s Giant Wooden *Noria* Waterwheels Hum Without a Drop of Fuel',
          detail:
            'Rising up to **21 metres tall** along the **Orontes River**, **Hama’s wooden *norias*** use river current alone to push paddles, scoop water inside wooden buckets, and tip it smoothly into elevated stone aqueducts **20 metres overhead**—creaking musically like wooden cellos.',
        },
        {
          category: 'Culture',
          title: 'Damascus Steel & *Damask* Silk Gave English Two Everyday Words',
          detail:
            'Though master smiths forged wavy ultra-strong **Damascus blades** using imported South Indian *wootz* steel ingots, medieval **Damascus** markets became so famous for patterned silk and fine metalware that **damask** cloth still carries the city’s name!',
        },
      ],
      recap: [
        '14th-century BCE Ugarit yielded both an early 30-letter alphabet and Hurrian Hymn No. 6, Earth’s oldest written song.',
        'Hama’s 21-metre wooden *noria* wheels lift Orontes river water onto high aqueducts using pure river current.',
        'Patterned *damask* fabric takes its name directly from Damascus’s medieval silk workshops.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "An ancient clay-tablet pop song, self-powered Ferris-wheel aqueducts, and world-famous silk—Chapter 04 is packed!",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Wait till you imagine historians reading **Hurrian Hymn No. 6** off a 3,400-year-old clay tablet from **Ugarit**—complete with tuning intervals for a nine-string lyre!",
        },
        discoveriesB: {
          expression: 'happy',
          text: "In **Hama**, locals even nicknamed each giant wooden waterwheel—like *Al-Muhammadiyya* (**21 m across**!), turning smoothly since the 14th century!",
        },
        recap: {
          expression: 'proud',
          text: "Shukran! Syria's ancient alphabets, waterwheels, and oasis columns are stamped in MY ATLAS!",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Ugarit's ancient alphabet, Hama's wooden norias, and Palmyra's columns—Syria is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Ancient Cities of Damascus, Aleppo, Palmyra & Krak des Chevaliers', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/sy', year: '2024' },
    { title: 'Syria Geography, History & Flag Transition', publisher: 'Encyclopaedia Britannica', url: 'https://www.britannica.com/place/Syria', year: '2024' },
    { title: 'Syria Country Profile', publisher: 'BBC News', url: 'https://www.bbc.com/news/world-middle-east-14703856', year: '2024' },
  ],
};
