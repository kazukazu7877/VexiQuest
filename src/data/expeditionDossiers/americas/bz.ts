import type { CountryExpeditionDossier } from '../../../types/expedition';

export const BELIZE_DOSSIER: CountryExpeditionDossier = {
  code: 'bz',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Tucked along the Caribbean coast of Central America where dense Maya-studded rainforest meets the second-largest barrier reef on Earth, Belize blends Caribbean warmth with Central American wildness.',
    locationExplanation:
      'Bordered by Mexico to the north, Guatemala to the west and south, and the Caribbean Sea to the east, Belize is the only Central American nation where **English** is the official language.',
    nationalHighlight:
      'Home to the UNESCO **Belize Barrier Reef Reserve System**, the circular **Great Blue Hole**, ancient Maya cities like **Caracol** and **Xunantunich**, and inland hurricane-safe capital **Belmopan**.',
    krisA1: {
      expression: 'friendly',
      text: "Welcome to Belize! Spot that royal blue banner edged top and bottom in red, with a white disc showing woodcutters beside a mahogany tree and the motto *Sub Umbra Floreo*.",
    },
    krisA2: {
      expression: 'explaining',
      text: "Look at Belize's coastline on the map: hundreds of mangrove cays and a 300-kilometre coral reef wall stretch right down the Caribbean edge.",
    },
    krisA3: {
      expression: 'curious',
      text: "Towering Maya pyramids, a 124-metre ocean sinkhole, and a capital city moved inland after a devastating hurricane—ready for Chapter 01?",
    },
  },
  chapters: {
    flag: {
      intro:
        'Adopted on **21 September 1981**—Independence Day—the 3:5 Belizean flag adapts the 1950 People’s United Party banner by adding red borders and placing the historic national **coat of arms** squarely at the centre.',
      adoptedDate: '21 September 1981 (standardised 2019)',
      designerOrOrigin: 'Everal Waight and Inez Sanchez (incorporating colonial/national arms)',
      overview:
        'Royal blue field bordered at top and bottom by narrow red horizontal stripes, with a centred white disc bearing the Belizean coat of arms encircled by a 50-leaf mahogany wreath.',
      symbolsAndColors: [
        {
          name: 'Royal Blue Field',
          hex: '#171696',
          proportionNote: 'Central horizontal field',
          officialMeaning:
            'Historically linked to the People’s United Party (PUP) and represents Belize’s Caribbean Sea and clear sky.',
        },
        {
          name: 'Red Top & Bottom Stripes',
          hex: '#D90F19',
          proportionNote: 'Narrow upper and lower edge bands',
          officialMeaning:
            'Added at independence to honour the opposition United Democratic Party (UDP), symbolising national unity across political lines.',
        },
        {
          name: 'White Disc & Mahogany Coat of Arms',
          hex: '#FFFFFF',
          proportionNote: 'Centred circle with 50-leaf wreath and shield',
          officialMeaning:
            'Features a **mahogany tree** (historic timber backbone), logging tools (paddle, squaring axe, beating axe, two-man saw), a sailing ship, Mestizo and Afro-Belizean woodcutters, and the Latin motto *Sub Umbra Floreo* ("Under the Shade I Flourish").',
        },
      ],
      emblemNote:
        'The **50 leaves** framing the white disc commemorate **1950**, the year Belize’s organised nationalist movement began.',
      evolution: [
        {
          era: '1919–1981',
          title: 'British Honduras Colonial Blue Ensign',
          summary:
            'During British colonial rule as British Honduras, official vessels flew the British Blue Ensign bearing the timber-and-ship shield.',
          colors: ['#012169', '#C8102E', '#FFFFFF'],
          layout: 'canton',
        },
        {
          era: '1950–1981',
          title: 'Unofficial Blue & White Nationalists’ Flag',
          summary:
            'The independence movement flew a plain royal blue flag with the white coat-of-arms disc before red stripes were added for bipartisanship.',
          colors: ['#171696', '#FFFFFF'],
          layout: 'emblem',
        },
        {
          era: '1981–Present',
          title: 'Independent Flag of Belize',
          summary:
            'Hoisted at independence on 21 September 1981, uniting royal blue, red edge bands, and the mahogany coat of arms (standardised by government decree in 2019).',
          colors: ['#171696', '#D90F19', '#FFFFFF'],
          layout: 'emblem',
        },
      ],
      recap: [
        'Adopted on 21 September 1981 with royal blue, red unity borders, and a centred coat of arms.',
        'The 50 mahogany leaves recall 1950, the birth year of Belize’s independence movement.',
        'The woodcutters, mahogany tree, and motto Sub Umbra Floreo honour Belize’s forestry heritage.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Look closely at the shield inside that white circle—it's one of the few national flags showing everyday working tools like a saw, axe, and paddle!",
        },
        anatomy: {
          expression: 'curious',
          text: "Those two narrow red stripes along the top and bottom were added right before independence so both major political parties felt represented.",
        },
        meanings: {
          expression: 'explaining',
          text: "Even the 50 green leaves around the emblem carry a secret date: 1950, when Belize's push toward self-rule kicked into high gear.",
        },
        evolution: {
          expression: 'happy',
          text: "In 2019, Belize issued official standardised artwork so every flag factory draws the woodcutters, ship, and mahogany tree identically.",
        },
        recap: {
          expression: 'determined',
          text: "Now let's travel back to Classic Maya cities, Baymen logwood cutters, and 1981 independence in Chapter 02.",
        },
      },
    },
    history: {
      intro:
        'Belize’s history stretches from **Classic Maya** temple-cities of over 100,000 people through British **Baymen** timber camps, **Garifuna** coastal arrivals, and **1981** independence.',
      ancientRoots:
        'For more than two millennia, **Maya** civilisation flourished across Belize—building towering stepped pyramids, astronomical plazas, and jade-traded centres at **Caracol**, **Xunantunich**, **Lamanai**, and **Altun Ha**.',
      milestones: [
        {
          period: '1638–1862',
          title: 'Baymen Logwood Cutters & British Honduras',
          summary:
            'English and Scottish sailors known as **Baymen** settled the coast to harvest logwood and mahogany using enslaved African labour; after repelling a Spanish fleet at the **1798 Battle of St. George’s Caye**, the territory formally became the colony of **British Honduras** in 1862.',
        },
        {
          period: '1961–1970',
          title: 'Hurricane Hattie & Building Belmopan',
          summary:
            'After **Hurricane Hattie** devastated coastal Belize City in **1961**, planners constructed a brand-new, hurricane-safe inland capital at **Belmopan** in **1970**.',
          keyFigure: 'George Cadle Price (Father of the Nation)',
        },
        {
          period: '1981–Present',
          title: 'Independent Belize',
          summary:
            'Renamed **Belize** in 1973, the country achieved full independence on **21 September 1981** under Prime Minister **George Cadle Price**, maintaining strong ties to both CARICOM and Central America.',
        },
      ],
      modernNation:
        'Today Belize is a multicultural democracy uniting Mestizo, Creole, Maya, Garifuna, Mennonite, and East Indian communities around ecotourism, reef protection, and agriculture.',
      recap: [
        'Ancient Maya cities like Caracol, Lamanai, and Xunantunich thrived across Belize.',
        'British Honduras (1862) grew out of Baymen mahogany and logwood settlements.',
        'After Hurricane Hattie (1961), Belmopan opened inland in 1970 before 1981 independence.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Walk through Belize's jungle and you're walking across an ancient Maya heartland—Caracol alone once rivalled Tikal in population!",
        },
        roots: {
          expression: 'curious',
          text: "At Altun Ha, archaeologists uncovered a massive carved jade head of the Maya sun god Kinich Ahau weighing nearly 4.5 kilograms.",
        },
        timeline: {
          expression: 'surprised',
          text: "Hurricane Hattie in 1961 flooded Belize City so severely that the government built an entire new capital city, Belmopan, 80 kilometres inland!",
        },
        modern: {
          expression: 'happy',
          text: "Belize sits uniquely in two worlds at once—culturally Caribbean in CARICOM, yet geographically part of Central America.",
        },
        recap: {
          expression: 'determined',
          text: "Let's snorkel the Belize Barrier Reef and hike the Maya Mountains in Chapter 03.",
        },
      },
    },
    country: {
      intro:
        'Belize packs dramatic ecological variety into a compact territory—sweeping from low mangrove coasts and **450+ offshore cays** up into the forested **Maya Mountains**.',
      landscapeOverview:
        'Northern Belize forms flat limestone plains dotted with lagoons, while the south rises steeply across the **Maya Mountains** and **Mountain Pine Ridge** to **Doyle’s Delight (1,124 m)**. Just offshore, the **300-km Belize Barrier Reef** shelters crystal lagoons and three rare Caribbean coral atolls.',
      climateAndEcosystems:
        'Tropical monsoon rains nourish broadleaf rainforests sheltering jaguars (protected at **Cockscomb Basin Wildlife Sanctuary**), Baird’s tapirs, scarlet macaws, and coastal West Indian manatees.',
      features: [
        {
          name: 'Belize Barrier Reef & Great Blue Hole',
          category: 'Coast',
          coords: [-87.5344, 17.3156],
          metric: 'UNESCO ~300-km reef & 124-m deep marine sinkhole',
          summary: 'Second-largest barrier reef system on Earth, punctuated at Lighthouse Reef by the circular Great Blue Hole.',
        },
        {
          name: 'Caracol Maya Archaeological Reserve',
          category: 'Landmark',
          coords: [-89.1175, 16.7639],
          metric: 'Caana pyramid rising 43 m above jungle canopy',
          summary: 'Belize’s largest ancient Maya metropolis set deep within the Chiquibul Forest.',
        },
        {
          name: 'Cockscomb Basin Wildlife Sanctuary',
          category: 'National Park',
          coords: [-88.4600, 16.7867],
          metric: 'World’s first jaguar preserve (est. 1986)',
          summary: 'Lush Maya Mountain watershed protecting jaguars, ocelots, and howler monkeys.',
        },
      ],
      majorCities: [
        { name: 'Belmopan', role: 'Inland Planned National Capital (est. 1970)', coords: [-88.7671, 17.2510] },
        { name: 'Belize City', role: 'Largest City & Historic Coastal Port', coords: [-88.1976, 17.5046] },
        { name: 'San Ignacio', role: 'Western Cayo River & Maya-Ruins Hub', coords: [-89.0696, 17.1588] },
      ],
      recap: [
        'The 300-km Belize Barrier Reef is the second-largest barrier reef on Earth.',
        'Inland rainforests rise into the Maya Mountains up to Doyle’s Delight (1,124 m).',
        'Belmopan serves as the hurricane-safe inland capital while Belize City remains the largest port.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "From space, the Great Blue Hole looks like a dark navy bull's-eye dropped right into bright turquoise coral shallows!",
        },
        landscape: {
          expression: 'curious',
          text: "Northern Belize is flat limestone and sugar cane, while southern Belize climbs quickly into misty jungle ridges and waterfalls.",
        },
        climate: {
          expression: 'explaining',
          text: "Cockscomb Basin became the world's very first dedicated jaguar preserve in 1986—a huge milestone for big-cat conservation.",
        },
        landmarks: {
          expression: 'happy',
          text: "Stand atop Caana ('Sky Place') at Caracol and you can see uninterrupted rainforest stretching across the border toward Guatemala.",
        },
        recap: {
          expression: 'proud',
          text: "Let's wrap up in Chapter 04 with the Great Blue Hole, English-speaking Central America, and Garifuna drumming.",
        },
      },
    },
    didYouKnow: {
      intro:
        'A giant circular ocean sinkhole, a unique linguistic status in Central America, and vibrant Garifuna music highlight Belize.',
      items: [
        {
          category: 'Geography',
          title: 'The Great Blue Hole Was Once a Dry Limestone Cave',
          detail:
            'Measuring **318 metres across** and **124 metres deep** inside Lighthouse Reef Atoll, the **Great Blue Hole** formed during Ice Age low sea levels as an underground cavern whose roof collapsed before rising oceans flooded it—popularised worldwide by **Jacques Cousteau** in 1971.',
        },
        {
          category: 'Culture',
          title: 'Central America’s Only English-Official Nation',
          detail:
            'Surrounded by Spanish-speaking neighbours, Belize is the **only country in Central America with English as its official language**—spoken alongside Belizean Kriol, Spanish, Maya languages, and Garifuna.',
        },
        {
          category: 'Tradition',
          title: 'Garifuna Language, Dance & Music Hold UNESCO Heritage Status',
          detail:
            'Coastal towns like **Dangriga** and **Hopkins** celebrate **Garifuna** culture—born from Afro-Indigenous Caribbean heritage—famous for *punta* drumming, turtle-shell percussion, and *cassava* bread.',
        },
      ],
      recap: [
        'The Great Blue Hole (318 m wide, 124 m deep) is a flooded Ice Age limestone sinkhole.',
        'Belize is the only country in Central America with English as its official language.',
        'Garifuna music, dance, and language are recognised by UNESCO as intangible cultural heritage.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Flooded Ice Age caves, multilingual classrooms, and Garifuna drums—Chapter 04 shows why Belize feels so distinctive.",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Divers descending inside the Great Blue Hole actually swim past giant submerged stalactites that only form in dry air—proof the cave sat above sea level thousands of years ago!",
        },
        discoveriesB: {
          expression: 'happy',
          text: "Listen to Belizean daily conversation and you'll hear English, melodic Kriol, Spanish, and Garifuna blending effortlessly.",
        },
        recap: {
          expression: 'proud',
          text: "Belize is stamped in MY ATLAS! Next, let's fly east to the volcanic rainforests of Dominica.",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Belize Barrier Reef, Great Blue Hole, and Caracol pyramids—Belize is stamped in MY ATLAS!",
  },
  sources: [
    {
      title: 'Belize Barrier Reef Reserve System',
      publisher: 'UNESCO World Heritage Centre',
      url: 'https://whc.unesco.org/en/list/764',
      year: '2024',
    },
    {
      title: 'National Symbols of Belize & Standardised Flag',
      publisher: 'Government of Belize Press Office',
      url: 'https://www.pressoffice.gov.bz',
      year: '2024',
    },
    {
      title: 'Belize Country Profile & Data',
      publisher: 'World Bank',
      url: 'https://www.worldbank.org/en/country/belize',
      year: '2023',
    },
  ],
};
