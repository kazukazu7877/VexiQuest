import type { CountryExpeditionDossier } from '../../../types/expedition';

export const SAINT_VINCENT_AND_THE_GRENADINES_DOSSIER: CountryExpeditionDossier = {
  code: 'vc',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Pairing one dramatic volcanic main island with a sparkling chain of 32 coral islands and cays, Saint Vincent and the Grenadines is a paradise of rainforest peaks, reef-ringed lagoons, and resilient Garifuna heritage.',
    locationExplanation:
      'Stretching southward in the eastern Caribbean Windward Islands between Saint Lucia and Grenada, the nation links mountainous Saint Vincent with Bequia, Mustique, Canouan, Union Island, and the Tobago Cays.',
    nationalHighlight:
      'Crowned by active **La Soufrière volcano (1,234 m)** and home to the **St. Vincent Botanical Gardens (1765)**—the oldest botanical garden in the Western Hemisphere—alongside its unmistakable "V-of-gems" flag.',
    krisA1: {
      expression: 'friendly',
      text: "Welcome to Saint Vincent and the Grenadines! You can call me Mr. Kris. Look at those three green diamonds arranged in a 'V'—locals fondly call them 'The Gems' of the Antilles.",
    },
    krisA2: {
      expression: 'explaining',
      text: "Trace the island arc south from Saint Vincent: 32 Grenadine islands and cays string out like stepping stones toward Grenada.",
    },
    krisA3: {
      expression: 'curious',
      text: "Heroic Garifuna resistance, a 1,234-metre active volcano, and the oldest botanical garden in the Americas—ready for all four chapters?",
    },
  },
  chapters: {
    flag: {
      intro:
        'Adopted on **21 October 1985** after a six-year transition from the 1979 independence design, the flag was created by Swiss graphic designer **Julien van der Wal** and celebrates the islands as **"The Gems of the Antilles"**.',
      adoptedDate: '21 October 1985 (independence 27 October 1979)',
      designerOrOrigin: 'Julien van der Wal (1985)',
      overview:
        'A **2:3** vertical triband of blue, double-wide yellow ("Canadian pale"), and green, centring **three green diamonds (lozenges)** arranged in a downward **V** for **Vincent**.',
      symbolsAndColors: [
        {
          name: 'Sky Blue Hoist Band',
          hex: '#0072C6',
          proportionNote: 'Left quarter width',
          officialMeaning: 'Represents the tropical **sky** and the surrounding **Caribbean Sea**.',
        },
        {
          name: 'Central Gold-Yellow Pale',
          hex: '#FCD116',
          proportionNote: 'Double-wide central half ("Canadian pale")',
          officialMeaning:
            'Symbolises warm **sunshine**, the **golden sands** of the Grenadines, and the bright spirit of the people.',
        },
        {
          name: 'Green Fly Band & Three Diamonds',
          hex: '#009E60',
          proportionNote: 'Right quarter width + three central lozenges',
          officialMeaning:
            'Stands for the **lush vegetation** of Saint Vincent and the vitality of its people; the **three green diamonds** form a **V** for Vincent and honour the islands as the **"Gems of the Antilles"**.',
        },
      ],
      evolution: [
        {
          era: '1979–1985',
          title: 'Breadfruit-Leaf Independence Flag',
          summary:
            'Adopted at independence on 27 October 1979 with blue-yellow-green stripes separated by thin white fimbriations and a central breadfruit leaf bearing the coat of arms.',
          colors: ['#0072C6', '#FCD116', '#009E60'],
          layout: 'vertical',
        },
        {
          era: '1985–Present',
          title: 'Three-Gems ("V") National Flag',
          summary:
            'Replaced the complex breadfruit-and-crest emblem in October 1985 with three bold green diamonds in a V.',
          colors: ['#0072C6', '#FCD116', '#009E60'],
          layout: 'vertical',
        },
      ],
      recap: [
        'Adopted on 21 October 1985 in a 2:3 ratio with a double-wide yellow "Canadian pale".',
        'Three green diamonds form a "V" for Saint Vincent and represent "The Gems of the Antilles".',
        'Blue stands for sea and sky, yellow for sunshine and sand, and green for lush island flora.',
      ],
      krisCommentary: {
        intro: {
          expression: 'curious',
          text: "Spot the clever double meaning in those three green diamonds: they form a 'V' for Vincent while nodding to the islands' nickname, 'The Gems of the Antilles'.",
        },
        anatomy: {
          expression: 'explaining',
          text: "Notice how the yellow middle stripe is twice as wide as the blue or green stripes—vexillologists call that extra-wide centre a 'Canadian pale'.",
        },
        meanings: {
          expression: 'happy',
          text: "Blue sea, golden sand, and lush green hills—every stripe mirrors what you see stepping off a boat in the Grenadines.",
        },
        evolution: {
          expression: 'surprised',
          text: "From 1979 to 1985, the flag actually carried a green breadfruit leaf with the coat of arms in the middle before switching to today's crisp three-diamond design.",
        },
        recap: {
          expression: 'determined',
          text: "Flag mastered. Let's head to Chapter 02 to meet Paramount Chief Joseph Chatoyer and the Garifuna story.",
        },
      },
    },
    history: {
      intro:
        'Named *Hairouna* ("Land of the Blessed") by Indigenous Caribs, Saint Vincent was one of the Caribbean’s fiercest bastions of Indigenous and **Garifuna** resistance before British colonial rule and peaceful independence in **1979**.',
      ancientRoots:
        '**Ciboney**, **Arawak**, and **Kalinago** seafarers settled *Hairouna* long before European contact. Later, enslaved Africans who survived shipwrecks and escaped plantations mingled with Kalinago communities to form the **Garifuna (Black Caribs)**.',
      milestones: [
        {
          period: '1763–1797',
          title: 'Garifuna Resistance & Paramount Chief Joseph Chatoyer',
          summary:
            'Following Britain’s **1763** claim, **Paramount Chief Joseph Chatoyer** united Garifuna defenders in two wars to protect their lands. After Chatoyer fell in **1795**, British forces exiled thousands of Garifuna people to Central America in **1797**.',
          keyFigure: 'Paramount Chief Joseph Chatoyer',
        },
        {
          period: '1834–1969',
          title: 'Emancipation, Arrowroot & Banana Era',
          summary:
            'After **1834** emancipation, indentured labourers from India and Madeira joined Afro-Vincentian farmers growing arrowroot starch and bananas, paving the way for self-government in **1969**.',
        },
        {
          period: '1979–Present',
          title: 'Independence & Volcanic Resilience',
          summary:
            'Under **Milton Cato**, Saint Vincent and the Grenadines achieved independence on **27 October 1979**—just months after an eruption of La Soufrière (and weathered another major eruption in **2021**).',
          keyFigure: 'Milton Cato',
        },
      ],
      modernNation:
        'Modern Saint Vincent and the Grenadines balances agriculture—arrowroot, bananas, and root crops—with yachting tourism in the Grenadines and marine conservation.',
      recap: [
        'Paramount Chief Joseph Chatoyer led heroic Garifuna resistance against British takeover in the late 1700s.',
        'Garifuna survivors exiled in 1797 carried their culture to Honduras, Belize, and Guatemala.',
        'Independence was achieved on 27 October 1979 under Milton Cato.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Saint Vincent's history is a story of remarkable courage—Indigenous Kalinago and African newcomers forged the Garifuna nation right here.",
        },
        roots: {
          expression: 'proud',
          text: "Today, Paramount Chief Joseph Chatoyer is honoured as Saint Vincent and the Grenadines' first National Hero every March 14.",
        },
        timeline: {
          expression: 'curious',
          text: "Even after 1797 exiles carried Garifuna language and drumming to Central America, a vibrant Garifuna heritage remains deeply rooted on Saint Vincent.",
        },
        modern: {
          expression: 'happy',
          text: "When La Soufrière erupted explosively in April 2021, neighbouring Caribbean islands rallied immediately to support evacuees.",
        },
        recap: {
          expression: 'determined',
          text: "On to Chapter 03—let's explore volcanic La Soufrière and the turquoise coral reefs of the Tobago Cays.",
        },
      },
    },
    country: {
      intro:
        'Saint Vincent and the Grenadines pairs **one dramatic volcanic mainland** (344 km²) with **32 coral-rimmed Grenadine islands and cays** (45 km² combined).',
      landscapeOverview:
        'On **Saint Vincent**, steep rainforest ridges climb to active **La Soufrière (1,234 m)** in the north, feeding rushing waterfalls and black-sand volcanic beaches. Southward across the **Bequia Channel**, low-lying coral and volcanic **Grenadines**—including **Bequia**, **Mustique**, **Canouan**, **Union Island**, and the uninhabited **Tobago Cays**—offer calm white-sand bays and barrier reefs.',
      climateAndEcosystems:
        'A warm tropical climate feeds dense mountain rainforests home to the endangered **St. Vincent parrot (*Amazona guildingii*)**, while the **Tobago Cays Marine Park** protects green sea turtles, eagle rays, and coral gardens.',
      features: [
        {
          name: 'La Soufrière Volcano',
          category: 'Mountain',
          coords: [-61.18, 13.33],
          metric: '1,234 m (highest peak; active stratovolcano)',
          summary: 'Towering northern crater volcano whose fertile ash enriches surrounding valleys.',
        },
        {
          name: 'Tobago Cays Marine Park',
          category: 'Island',
          coords: [-61.3567, 12.6333],
          metric: '5 uninhabited cays & Horseshoe Reef',
          summary: 'Protected turquoise lagoon famous for sea turtles, coral reefs, and traditional wooden sailboats.',
        },
        {
          name: 'Bequia',
          category: 'Island',
          coords: [-61.2333, 13.0167],
          metric: '18 km² (largest Grenadine island)',
          summary: 'Seafaring island renowned for traditional wooden boatbuilding and Admiralty Bay.',
        },
      ],
      majorCities: [
        { name: 'Kingstown', role: 'National Capital & Main Port', coords: [-61.2248, 13.1579] },
        { name: 'Port Elizabeth (Bequia)', role: 'Grenadines Yachting Hub', coords: [-61.2356, 13.0111] },
        { name: 'Georgetown', role: 'Windward Coast Town near La Soufrière', coords: [-61.1181, 13.2806] },
      ],
      recap: [
        'Active La Soufrière (1,234 m) crowns mountainous Saint Vincent in the north.',
        'Thirty-two Grenadine islands and cays stretch south from Bequia to Petit Saint Vincent.',
        'The Tobago Cays Marine Park shelters coral reefs and green sea turtles.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Compare the two halves of this country: dramatic black-sand volcanic peaks on Saint Vincent, and calm white-sand coral lagoons across the Grenadines.",
        },
        landscape: {
          expression: 'curious',
          text: "Out of 32 Grenadine islands and cays, only about nine are permanently inhabited—the rest are wild seabird sanctuaries and coral cays.",
        },
        climate: {
          expression: 'happy',
          text: "On the Tobago Cays, Horseshoe Reef blocks the Atlantic swells, creating a natural swimming pool full of sea turtles.",
        },
        landmarks: {
          expression: 'surprised',
          text: "In Kingstown, historic stone arches earned the capital the nickname 'City of Arches'.",
        },
        recap: {
          expression: 'proud',
          text: "Let's finish in Chapter 04 with a 1765 botanical garden and the world's main source of natural arrowroot.",
        },
      },
    },
    didYouKnow: {
      intro:
        'A 260-year-old botanical sanctuary, an ancient breadfruit tree, and arrowroot starch grown in volcanic soil star in Chapter 04.',
      items: [
        {
          category: 'Nature',
          title: 'Oldest Botanical Gardens in the Western Hemisphere (1765)',
          detail:
            'Founded in **1765** in Kingstown, the **St. Vincent Botanical Gardens** is the oldest continuously operating botanical garden in the Americas—still growing a descendant of the **breadfruit tree** brought by **Captain William Bligh** in 1793.',
        },
        {
          category: 'Food',
          title: 'Global Pioneer in Natural Arrowroot Starch',
          detail:
            'Saint Vincent’s rich volcanic soils made the island the world’s leading producer of **arrowroot** (*Maranta arundinacea*), an easily digestible natural starch used in fine baking and biscuits.',
        },
        {
          category: 'Culture',
          title: 'Bequia’s Living Wooden Boatbuilding Tradition',
          detail:
            'On **Bequia**, master shipwrights still hand-craft colourful wooden double-ender sailboats using skills passed down for generations.',
        },
      ],
      recap: [
        'St. Vincent Botanical Gardens (1765) is the oldest botanical garden in the Western Hemisphere.',
        'It still nurtures a breadfruit tree descended from Captain Bligh’s 1793 voyage.',
        'Saint Vincent is famed for arrowroot starch and Bequia’s wooden boatbuilders.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Who knew a tiny island capital holds the oldest botanical garden in the entire Western Hemisphere?",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Founded in 1765, Kingstown's Botanical Gardens still grows a breadfruit tree descended from Captain Bligh's famous 1793 voyage.",
        },
        discoveriesB: {
          expression: 'happy',
          text: "And next time you see super-smooth arrowroot biscuits, there's a great chance that root starch began in Saint Vincent's volcanic soil.",
        },
        recap: {
          expression: 'proud',
          text: "Saint Vincent and the Grenadines is stamped in MY ATLAS. Next stop: the twin-island birthplace of the steelpan, Trinidad and Tobago.",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Three green gems, La Soufrière volcano, and 1765 botanical gardens—Saint Vincent and the Grenadines is stamped in MY ATLAS.",
  },
  sources: [
    { title: 'Saint Vincent and the Grenadines Country Profile', publisher: 'Encyclopædia Britannica', url: 'https://www.britannica.com/place/Saint-Vincent-and-the-Grenadines', year: '2024' },
    { title: 'St. Vincent and the Grenadines National Symbols & History', publisher: 'Government of Saint Vincent and the Grenadines', url: 'https://www.gov.vc', year: '2024' },
    { title: 'St. Vincent and the Grenadines Overview', publisher: 'World Bank', url: 'https://www.worldbank.org/en/country/caribbean', year: '2024' },
  ],
};
