import type { CountryExpeditionDossier } from '../../../types/expedition';

export const DOMINICAN_REPUBLIC_DOSSIER: CountryExpeditionDossier = {
  code: 'do',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Occupying the eastern two-thirds of mountainous **Hispaniola** in the Greater Antilles, the Dominican Republic pairs the oldest permanent European-founded city in the Americas with the Caribbean’s tallest peak and deepest salt lake.',
    locationExplanation:
      'Bordered by Haiti to the west and surrounded by the Atlantic Ocean to the north and the Caribbean Sea to the south, the Dominican Republic bridges Greater Antillean peaks, fertile Cibao valleys, and palm-fringed Punta Cana shores.',
    nationalHighlight:
      'Home to the **only national flag featuring an open Bible**, **Colonial City of Santo Domingo** (UNESCO, 1496), **Pico Duarte** (3,098 m—highest in the Caribbean), and **Lake Enriquillo** (−45 m—lowest point in the Caribbean).',
    krisA1: {
      expression: 'friendly',
      text: "Welcome to the Dominican Republic! Look at that crisp white cross dividing alternating blue and red quarters—and zoom into the centre shield to spot an open Bible!",
    },
    krisA2: {
      expression: 'explaining',
      text: "Hispaniola packs astonishing relief into one island: snow-dusted-cold Pico Duarte climbs to 3,098 metres, while salty Lake Enriquillo sits 45 metres below sea level!",
    },
    krisA3: {
      expression: 'curious',
      text: "The Americas' oldest cathedral in Santo Domingo, sky-blue larimar stone, and merengue rhythms—shall we explore Chapter 01?",
    },
  },
  chapters: {
    flag: {
      intro:
        'Conceived in **1844** by independence leader **Juan Pablo Duarte** and sewn by **Concepción Bona** and **María Trinidad Sánchez**, the 2:3 Dominican flag modified Haiti’s blue-and-red banner with a bold white cross of faith and sacrifice.',
      adoptedDate: '6 November 1844 (first flown 27 February 1844)',
      designerOrOrigin: 'Juan Pablo Duarte (sewn by Concepción Bona & María Trinidad Sánchez)',
      overview:
        'Quartered in alternating ultramarine blue (upper hoist, lower fly) and vermilion red (upper fly, lower hoist) separated by a centred white cross, bearing the national coat of arms at the intersection.',
      symbolsAndColors: [
        {
          name: 'White Cross',
          hex: '#FFFFFF',
          proportionNote: 'Full-width centred cross dividing the quarters',
          officialMeaning:
            'Symbolises salvation, purity, and the sacrifices made by independence patriots for a free nation.',
        },
        {
          name: 'Ultramarine Blue Quarters',
          hex: '#002D62',
          proportionNote: 'Top-left and bottom-right rectangles',
          officialMeaning:
            'Represents liberty, the sky above, and God’s protection over the Dominican nation.',
        },
        {
          name: 'Vermilion Red Quarters',
          hex: '#CE1126',
          proportionNote: 'Top-right and bottom-left rectangles',
          officialMeaning:
            'Honours the blood shed by the founders and patriots in the struggle for independence.',
        },
      ],
      emblemNote:
        'At the centre of the white cross sits the **Coat of Arms** displaying a golden cross, six draped flags, a **white-and-gold open Bible** (traditionally opened to John 8:32, *"The truth shall make you free"*), and ribbons reading *Dios, Patria, Libertad* and *República Dominicana*.',
      evolution: [
        {
          era: '1822–1844',
          title: 'Unified Hispaniola Haitian Bicolour',
          summary:
            'During the 22-year unification of Hispaniola under Haiti, the eastern territory flew Haiti’s horizontal blue-over-red banner.',
          colors: ['#00209F', '#D21034'],
          layout: 'horizontal',
        },
        {
          era: '1844',
          title: 'Trinitaria Independence Cross Flag (First Pattern)',
          summary:
            'Raised on 27 February 1844 at Puerta del Conde, originally placing two blue quarters across the top and two red quarters below.',
          colors: ['#002D62', '#CE1126', '#FFFFFF'],
          layout: 'emblem',
        },
        {
          era: '1844–Present',
          title: 'Alternating Quartered Flag of the Dominican Republic',
          summary:
            'Formalised in the November 1844 constitution with alternating blue and red quarters and the Bible-bearing coat of arms.',
          colors: ['#002D62', '#CE1126', '#FFFFFF'],
          layout: 'emblem',
        },
      ],
      recap: [
        'Designed by Juan Pablo Duarte and first raised on 27 February 1844.',
        'Alternating blue and red quarters are divided by a white cross of sacrifice and freedom.',
        'The centred coat of arms makes it the only national flag on Earth featuring an open Bible.',
      ],
      krisCommentary: {
        intro: {
          expression: 'surprised',
          text: "Spot the checkerboard twist: blue at top-left and bottom-right, red at top-right and bottom-left—plus an open Bible right in the heart of the cross!",
        },
        anatomy: {
          expression: 'explaining',
          text: "Look carefully at the alternating quarters so you never confuse them: blue-red across the top row, red-blue across the bottom row.",
        },
        meanings: {
          expression: 'curious',
          text: "Those three words on the top ribbon—*Dios, Patria, Libertad* (God, Homeland, Liberty)—served as the secret password of Duarte's independence group!",
        },
        evolution: {
          expression: 'explaining',
          text: "Two remarkable women, Concepción Bona and María Trinidad Sánchez, hand-stitched the very first Dominican independence flag in February 1844.",
        },
        recap: {
          expression: 'determined',
          text: "Now let's explore Taíno Quisqueya, 1496 Santo Domingo, and 1844 independence in Chapter 02.",
        },
      },
    },
    history: {
      intro:
        'Known originally to the **Taíno** as **Quisqueya** ("Mother of All Lands"), the Dominican Republic witnessed the earliest European colonial city in the Americas (**1496**), **1844** independence, and modern democratic growth.',
      ancientRoots:
        'Indigenous **Taíno** Arawak societies thrived across Hispaniola in five major *cacicazgos* (chiefdoms), cultivating cassava and maize and crafting stone *zemí* sculptures centuries before **1492**.',
      milestones: [
        {
          period: '1496–1509',
          title: 'Founding of Santo Domingo & First Colonial Institutions',
          summary:
            'Founded by **Bartholomew Columbus** in **1496** (and rebuilt on the Ozama River’s west bank in 1502), **Santo Domingo** became the oldest permanent European settlement in the Americas—housing the New World’s first cathedral, hospital, and university.',
        },
        {
          period: '1844 & 1865',
          title: 'La Trinitaria Independence & Restoration War',
          summary:
            'Led by **Juan Pablo Duarte**, **Matías Ramón Mella**, and **Francisco del Rosario Sánchez**, Dominicans declared independence on **27 February 1844**—and later fought the **1863–1865 Restoration War** to expel brief Spanish re-annexation.',
          keyFigure: 'Juan Pablo Duarte',
        },
        {
          period: '1930–1961 & Present',
          title: 'Trujillo Dictatorship & Democratic Era',
          summary:
            'After surviving the brutal 31-year dictatorship of **Rafael Trujillo** (assassinated 1961, preceded by the heroic **Mirabal Sisters**), the country consolidated multiparty democracy and grew into one of the Caribbean’s largest economies.',
          keyFigure: 'Las Hermanas Mirabal (Mirabal Sisters)',
        },
      ],
      modernNation:
        'Today the Dominican Republic leads the Caribbean in tourism, free-trade manufacturing, agricultural exports (cocoa, coffee, bananas), and baseball talent.',
      recap: [
        'Taíno people called the island Quisqueya before Spanish arrival in 1492.',
        'Santo Domingo (1496) is the oldest continually inhabited European-founded city in the Americas.',
        'Juan Pablo Duarte’s Trinitaria movement declared Dominican independence on 27 February 1844.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Every November 25, the world marks the International Day for the Elimination of Violence against Women—honouring the Dominican Republic's brave Mirabal Sisters!",
        },
        roots: {
          expression: 'curious',
          text: "Many English words we use daily—like *canoe*, *hammock*, *barbecue*, and *hurricane*—entered Spanish and English straight from Taíno!",
        },
        timeline: {
          expression: 'explaining',
          text: "Walk down Calle Las Damas in Santo Domingo and you're strolling the oldest paved European street in the entire Western Hemisphere.",
        },
        modern: {
          expression: 'happy',
          text: "From a small Caribbean nation of 11 million, Dominican baseball academies have sent more players to Major League Baseball than any country outside the US!",
        },
        recap: {
          expression: 'determined',
          text: "Ready for Chapter 03? Let's climb 3,098-metre Pico Duarte and visit below-sea-level Lake Enriquillo.",
        },
      },
    },
    country: {
      intro:
        'Four parallel mountain ranges slice northwest–southeast across the Dominican Republic—creating dramatic extremes from **alpine pine forests** down to **below-sea-level desert lakes**.',
      landscapeOverview:
        'The mighty **Cordillera Central** rises to **Pico Duarte (3,098 m)**—the highest mountain in all the Caribbean—flanked to the north by the lush agricultural **Cibao Valley** and to the southwest by the arid **Enriquillo Basin**, where hypersaline **Lake Enriquillo** sits **45 metres below sea level**.',
      climateAndEcosystems:
        'Trade winds drop heavy rain on northern and eastern slopes while southern valleys turn semi-arid; **Samaná Bay** hosts breeding **humpback whales** each winter, and Lake Enriquillo shelters American crocodiles and rhinoceros iguanas.',
      features: [
        {
          name: 'Pico Duarte (Cordillera Central)',
          category: 'Mountain',
          coords: [-70.9981, 19.0231],
          metric: '3,098 m (highest peak in the Caribbean)',
          summary: 'Pine-clad granite massif where winter night temperatures occasionally dip below freezing.',
        },
        {
          name: 'Lake Enriquillo (Lago Enriquillo)',
          category: 'Lake',
          coords: [-71.6333, 18.5000],
          metric: '−45 m elevation (lowest point in the Caribbean)',
          summary: 'Hypersaline rift-valley lake inhabited by American crocodiles, flamingos, and desert iguanas.',
        },
        {
          name: 'Colonial City of Santo Domingo',
          category: 'Landmark',
          coords: [-69.8833, 18.4733],
          metric: 'UNESCO Oldest European City in the Americas (1496)',
          summary: 'Cobblestone plazas, Alcázar de Colón palace, and 16th-century Catedral Primada de América.',
        },
      ],
      majorCities: [
        { name: 'Santo Domingo', role: 'National Capital & Historic Southern Port', coords: [-69.9312, 18.4861] },
        { name: 'Santiago de los Caballeros', role: 'Heart of the Fertile Cibao Valley', coords: [-70.6970, 19.4517] },
        { name: 'Punta Cana', role: 'Eastern Coral Coast & Tourism Hub', coords: [-68.4055, 18.5601] },
      ],
      recap: [
        'Pico Duarte (3,098 m) is the highest summit anywhere in the Caribbean.',
        'Lake Enriquillo (−45 m) is the lowest point in the Caribbean and home to crocodiles.',
        'Santo Domingo anchors the south coast while Santiago leads the fertile northern Cibao Valley.',
      ],
      krisCommentary: {
        intro: {
          expression: 'surprised',
          text: "Few countries pack tropical palm beaches, freezing 3,000-metre pine peaks, and a −45-metre desert salt lake into the same island!",
        },
        landscape: {
          expression: 'explaining',
          text: "The Cordillera Central acts like a giant rain wall—soaking the lush Cibao Valley on one side while leaving Lake Enriquillo cactus-dry on the other.",
        },
        climate: {
          expression: 'curious',
          text: "Every January through March, thousands of North Atlantic humpback whales gather in warm Samaná Bay to sing and nurse newborn calves.",
        },
        landmarks: {
          expression: 'happy',
          text: "Inside Santo Domingo's Zona Colonial, stone walls from the early 1500s stand beside lively cafés and merengue street musicians.",
        },
        recap: {
          expression: 'proud',
          text: "Let's uncover sky-blue larimar gems, golden amber fossils, and UNESCO merengue in Chapter 04.",
        },
      },
    },
    didYouKnow: {
      intro:
        'Rare volcanic gemstones, prehistoric resin fossils, and infectious Caribbean dance rhythms spotlight Dominican heritage.',
      items: [
        {
          category: 'Geography',
          title: 'Larimar Is a Ocean-Blue Gemstone Found Nowhere Else on Earth',
          detail:
            'Mined exclusively in the volcanic mountains of **Barahona** in the southwestern Dominican Republic, **larimar** is a rare blue variety of pectolite coloured by trace copper—named by jeweller Miguel Méndez after his daughter **Larissa** and the Spanish word for sea (*mar*).',
        },
        {
          category: 'Nature',
          title: 'Dominican Amber Preserves Ancient Insects in Crystal Clarity',
          detail:
            'Formed 15–40 million years ago from the resin of extinct *Hymenaea protera* trees, **Dominican amber** (especially rare blue amber) is prized by palaeontologists for preserving prehistoric bees, lizards, and flowers in extraordinary detail.',
        },
        {
          category: 'Culture',
          title: 'Merengue & Bachata Hold UNESCO Intangible Heritage Status',
          detail:
            'Born in the Dominican countryside with accordion, *tambora* double-headed drum, and *güira* metal scraper, **merengue** (inscribed 2016) and guitar-driven **bachata** (2019) are celebrated globally as UNESCO cultural treasures.',
        },
      ],
      recap: [
        'Ocean-blue larimar gemstone is mined only in Barahona, Dominican Republic.',
        'Dominican amber fossils preserve 15-to-40-million-year-old tropical life.',
        'Both merengue and bachata music-and-dance traditions hold UNESCO heritage status.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "One-of-a-kind blue stones, prehistoric amber, and UNESCO dance floors—Chapter 04 shines bright.",
        },
        discoveriesA: {
          expression: 'curious',
          text: "Hold a piece of larimar up to sunlight and its swirling white-and-turquoise bands look just like shallow Caribbean waves.",
        },
        discoveriesB: {
          expression: 'happy',
          text: "Hear the crisp *scrape-scrape* of a metal güira and the thump of a tambora drum, and you know a merengue song has started!",
        },
        recap: {
          expression: 'proud',
          text: "Dominican Republic is stamped in MY ATLAS! Next, let's fly west to volcanic El Salvador.",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Open-Bible flag, Pico Duarte, and 1496 Santo Domingo—Dominican Republic is stamped in MY ATLAS!",
  },
  sources: [
    {
      title: 'Colonial City of Santo Domingo',
      publisher: 'UNESCO World Heritage Centre',
      url: 'https://whc.unesco.org/en/list/526',
      year: '2024',
    },
    {
      title: 'Dominican Republic — National Symbols & History',
      publisher: 'Presidencia de la República Dominicana',
      url: 'https://presidencia.gob.do',
      year: '2024',
    },
    {
      title: 'Dominican Republic Country Overview',
      publisher: 'World Bank',
      url: 'https://www.worldbank.org/en/country/dominicanrepublic',
      year: '2023',
    },
  ],
};
