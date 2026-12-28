import type { CountryExpeditionDossier } from '../../../types/expedition';

export const SINGAPORE_DOSSIER: CountryExpeditionDossier = {
  code: 'sg',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Anchored barely **137 kilometres north of the Equator** where East Asian sea lanes squeeze cleanly through the Strait of Malacca, island city-state Singapore weaves gleaming vertical green skyscrapers with century-old UNESCO **Botanic Gardens** and bustling hawker food halls.',
    locationExplanation:
      'Resting just off the southern tip of the Malay Peninsula across the narrow **Johor Strait** in South-Eastern Asia, Singapore overlooks Indonesia’s Riau Islands southward across the busy **Singapore Strait**.',
    nationalHighlight:
      'Africa–Asia trade bridge since medieval **Temasek**, UNESCO-honoured **Hawker Culture**, **NEWater** closed-loop water recycling, and dramatic **Gardens by the Bay** Supertrees define **734 km²** Singapore.',
    krisA1: {
      expression: 'friendly',
      text: "Welcome to Singapore! Spot that neat white crescent embracing five crisp stars inside scarlet red over snowy white—every star stands for a core civic ideal: **democracy, peace, progress, justice, and equality**!",
    },
    krisA2: {
      expression: 'explaining',
      text: "Zoom way into the very bottom tip of the Malay Peninsula on your chart! One island main diamond plus sixty-three islets turned a former mangrove harbour into one of Earth's busiest shipping gateways!",
    },
    krisA3: {
      expression: 'curious',
      text: "Wait until you discover how a tiny city-state with practically zero natural rivers turns rainwater and used greywater cleanly back into drinking water—let's start all four chapters!",
    },
  },
  chapters: {
    flag: {
      intro:
        'Designed under Deputy Prime Minister **Dr Toh Chin Chye** and hoisted on **3 December 1959** upon internal self-government—and retained unchanged when Singapore became an independent republic on **9 August 1965**—the red-over-white banner encodes core multiracial civic ideals.',
      adoptedDate: '3 December 1959 (reaffirmed at 9 August 1965 independence)',
      designerOrOrigin: 'Cabinet Committee chaired by Deputy PM Dr Toh Chin Chye (1959)',
      overview:
        'Two equal horizontal halves in 2:3 proportion (crimson red on top, snowy white below), carrying a white waxing crescent moon beside a ring of five small white five-pointed stars in the upper-hoist corner.',
      symbolsAndColors: [
        {
          name: 'Crimson Red Upper Band',
          hex: '#ED2939',
          proportionNote: 'Top horizontal half',
          officialMeaning:
            'Symbolises universal brotherhood and equality among all citizens regardless of background.',
        },
        {
          name: 'White Lower Band',
          hex: '#FFFFFF',
          proportionNote: 'Bottom horizontal half',
          officialMeaning:
            'Represents pervading purity and civic virtue.',
        },
        {
          name: 'White Crescent Moon & Five Stars',
          hex: '#FFFFFF',
          proportionNote: 'Upper-hoist red field corner',
          officialMeaning:
            'The **waxing crescent moon** portrays a young nation on the ascendant; the **five stars** symbolise Singapore’s guiding national ideals: **democracy, peace, progress, justice, and equality**.',
        },
      ],
      evolution: [
        {
          era: '1946–1959',
          title: 'Crown Colony of Singapore Blue Ensign',
          summary:
            'Post-WWII British colony vessels flew a dark Blue Ensign showing a red inverted Y-shaped pall holding a golden imperial crown.',
          colors: ['#012169', '#ED2939', '#FFCC00'],
          layout: 'canton',
        },
        {
          era: '1959–Present',
          title: 'Self-Governing State & Republic Flag',
          summary:
            'Designed intentionally in 1959 to bridge diverse Malay, Chinese, Indian, and Eurasian communities—and flown uninterrupted through 1963–1965 Malaysia merger and 1965 independence.',
          colors: ['#ED2939', '#FFFFFF'],
          layout: 'horizontal',
        },
      ],
      recap: [
        'Red denotes universal brotherhood and equality; white signifies purity and virtue.',
        'The waxing white crescent represents a young rising nation; five stars symbolize democracy, peace, progress, justice, and equality.',
        'Careful vs Indonesia or Monaco: Singapore places its white crescent and five-star ring in the upper-left red half.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Look how sharply Dr Toh Chin Chye's committee balanced **1959 multi-community unity**: red and white felt deeply meaningful across both Chinese and Malay traditions—while the crescent + five stars bridged regional cultures harmoniously!",
        },
        anatomy: {
          expression: 'curious',
          text: "Never mix up horizontal red-over-white flags: Indonesia and Monaco leave pure empty bars, **Poland/Greenland** arrange differently, while **Singapore** anchors that crisp lunar crescent + pentagon star circle top-left!",
        },
        meanings: {
          expression: 'happy',
          text: "Every **9 August (National Day)**, spectators watch giant flags carried beneath Chinook helicopters gliding past Marina Bay skyline!",
        },
        evolution: {
          expression: 'explaining',
          text: "Look closely—every single National Day uses the exact original **3 December 1959** geometry approved back when Singapore still flew the banner for self-government!",
        },
        recap: {
          expression: 'determined',
          text: "Next stop Chapter 02—14th-century Temasek maritime ruins, Stamford Raffles' 1819 port, 1965 separation, and Lee Kuan Yew!",
        },
      },
    },
    history: {
      intro:
        'Known early in 14th-century chronicles as sea-port **Temasek** before Srivijaya prince **Sang Nila Utama** christened it **Singapura** ("Lion City"), the island evolved from **1819** British free port and **1942–1945** wartime hardship into independent **1965** republic under **Lee Kuan Yew**.',
      ancientRoots:
        'Excavations on **Fort Canning Hill** (*Bukit Larangan*) unearthed 14th-century Javanese gold ornaments, Chinese celadon ceramics, and the carved **Singapore Stone** inscription proving Temasek thrived long before **Sir Stamford Raffles** inked an 1819 British trading-post treaty.',
      milestones: [
        {
          period: '1819–1945',
          title: 'Free Port Crossroads & WWII Fall of Singapore',
          summary:
            'Attracting settlers from southern China, Malaya, Tamil South India, and Arabia, Raffles’ duty-free port boomed rapidly before Japanese forces occupied **Syonan-to (1942–1945)** during WWII—shattering illusions of permanent colonial protection.',
          keyFigure: 'Sang Nila Utama & Sir Stamford Raffles',
        },
        {
          period: '1959–1965',
          title: 'Self-Government, Brief Malaysia Merger & Independence Day',
          summary:
            'Electing **Lee Kuan Yew’s** PAP in 1959 and uniting briefly into **Malaysia** in September 1963, deep economic and political friction led to peaceful separation on **9 August 1965**—suddenly leaving a small resource-scarce port on its own.',
          keyFigure: 'Lee Kuan Yew & Yusof Ishak',
        },
        {
          period: '1965–Present',
          title: '"Third World to First" Port, Housing & Tech Miracle',
          summary:
            'Building clean HDB public housing estates (housing ~80% of residents), bilingual English + Mother Tongue schools, universal savings (**CPF**), and electronics/biotech ports transformed Singapore into one of Earth’s wealthiest maritime hubs.',
        },
      ],
      modernNation:
        'World’s top container transshipment port (**PSA Tuas / Pasir Panjang**), Asian green-finance center, semiconductor hub, and **Airport Changi**, guided by four official languages (**English, Malay, Mandarin, Tamil**).',
      recap: [
        '14th-century port Temasek predated 1819 British settlement under Stamford Raffles by five centuries.',
        'Following peaceful separation from Malaysia on 9 August 1965, Lee Kuan Yew led rapid industrial modernisation.',
        'Singapore honours four official languages—English, Malay, Mandarin Chinese, and Tamil—across street signs and schools.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Why is **Malay** still Singapore's national language (*Majulah Singapura* anthem!) alongside English, Mandarin, and Tamil? Honouring indigenous Malay heritage at the strait's historic heart!",
        },
        roots: {
          expression: 'curious',
          text: "Legend tells **Sang Nila Utama** spotted a strange orange-and-black lion-like creature atop Fort Canning shoreline around 1299—naming the island **Singa-pura** ('Lion City' in Sanskrit)!",
        },
        timeline: {
          expression: 'surprised',
          text: "When Singapore woke up independent cleanly on **9 August 1965**, pundits wondered how a tiny marsh-and-harbour island without oil, mines, or big farmland could survive—turning **human education and location** into global magic!",
        },
        modern: {
          expression: 'happy',
          text: "Today roughly **four out of five Singaporean families** live inside airy landscaped **HDB apartments** mixing multicultural neighbours cleanly under one roof!",
        },
        recap: {
          expression: 'determined',
          text: "Walk through untouched primary lowland jungle right inside city limits and marvel at biophilic architecture in Chapter 03!",
        },
      },
    },
    country: {
      intro:
        'Stretching merely **~50 km east-to-west by ~27 km north-to-south** across low gently undulating granite hills, reclaimed Marina shorelines, and **63 surrounding offshore islands** (like **Pulau Ubin** and **Sentosa**), Singapore packs remarkable nature into dense urban space.',
      landscapeOverview:
        'Low coastal flats expanded **~25% by engineering land reclamation** surround Singapore’s central granite core crowning gently at **Bukit Timah Hill (163.6 m)** alongside four emerald central catchment reservoirs (**MacRitchie**, **Upper & Lower Peirce**, **Upper Seletar**) and muddy northwest mangrove mudflats at **Sungei Buloh**.',
      climateAndEcosystems:
        'Sitting just **1.35° north of the Equator**, Singapore experiences warm sunny thunderstorms year-round (~25–32 °C) nourishing primary tropical dipterocarp trees inside **Bukit Timah Nature Reserve**—home surprisingly to shy **Sunda pangolins**, colugos, and smooth-coated Marina otters!',
      features: [
        {
          name: 'Singapore Botanic Gardens',
          category: 'Landmark',
          coords: [103.816, 1.314],
          metric: 'UNESCO 1859 tropical botanical garden (82 hectares)',
          summary: 'Historic orchid conservation sanctuary that transformed Southeast Asian rubber cultivation in the 1870s.',
        },
        {
          name: 'Bukit Timah Nature Reserve & Central Catchment',
          category: 'National Park',
          coords: [103.776, 1.354],
          metric: '163.6 m highest hill · Rare surviving primary equatorial rainforest',
          summary: 'Dense virgin jungle inside city boundaries connected by the sweeping TreeTop suspension walkway.',
        },
        {
          name: 'Gardens by the Bay & Marina Barrage',
          category: 'Landmark',
          coords: [103.864, 1.281],
          metric: 'Solar-harvesting Supertrees + tidal freshwater harbour reservoir',
          summary: 'Reclaimed downtown garden icon pairing cooled glass biodomes with coastal flood-control gates.',
        },
      ],
      majorCities: [
        { name: 'Singapore (Central Core)', role: 'Civic, Financial & Marina Bay Heart', coords: [103.8198, 1.3521] },
        { name: 'Jurong', role: 'Western Maritime Port & Industrial Town', coords: [103.7436, 1.3329] },
        { name: 'Tampines', role: 'Eastern Changi Regional Residential Hub', coords: [103.9450, 1.3526] },
        { name: 'Woodlands', role: 'Northern Causeway Gateway Across Johor Strait', coords: [103.7890, 1.4382] },
      ],
      recap: [
        'Singapore encompasses one main island plus 63 offshore islands just 137 km north of the Equator.',
        'Granite dome Bukit Timah Hill reaches 163.6 m surrounded by rare intact urban primary rainforest.',
        'UNESCO-listed Singapore Botanic Gardens traces back cleanly to 1859.',
      ],
      krisCommentary: {
        intro: {
          expression: 'surprised',
          text: "Few cities worldwide guard a **virgin primeval rainforest** right beside bustling expressways—inside **Bukit Timah & MacRitchie**, giant 50-metre dipterocarp trees tower higher than ten-storey flats!",
        },
        landscape: {
          expression: 'curious',
          text: "Spot **Marina Barrage**: engineers literally stretched a sleek concrete dam straight across the harbour mouth turning salty city river mouths into Singapore's central sparkling **freshwater reservoir**!",
        },
        climate: {
          expression: 'explaining',
          text: "Sitting merely **1.35° north of 0° Equator** means twilight never drags out—sunset hits reliably right around 7:00 PM practically all twelve months!",
        },
        landmarks: {
          expression: 'happy',
          text: "Keep eyes peeled along Kallang canals and Marina walkways—playful **wild smooth-coated otter families** famously fish right past skyscrapers!",
        },
        recap: {
          expression: 'determined',
          text: "Discover closed-loop NEWater science, 40-metre indoor airport waterfalls, and UNESCO Hawker stalls in Chapter 04!",
        },
      },
    },
    didYouKnow: {
      intro:
        'A Nobel-worthy closed water-loop turning scarcity into self-reliance, UNESCO open-air hawker halls, and vertical forest skyscrapers illuminate Singapore.',
      items: [
        {
          category: 'Culture',
          title: 'Singapore’s Street *Hawker Culture* Joined UNESCO Intangible Heritage in 2020',
          detail:
            'Honouring thousands of affordable open-air **hawker centres** (*Maxwell, Tiong Bahru, Lau Pa Sat*) serving Malay *nasi lemak*, Hainanese chicken rice, Tamil *roti prata*, and spicy *laksa* cleanly side by side, UNESCO inscribed **Singapore Hawker Culture** in **2020** as community dining rooms.',
        },
        {
          category: 'Innovation',
          title: 'Singapore Engineered "Four National Taps" Including *NEWater* Ultra-Pure Recycling',
          detail:
            'Lacking natural lakes or deep aquifers, Singapore collects rainfall from two-thirds of land area into reservoirs, desalinates seawater, and treats used municipal water cleanly via **microfiltration, reverse osmosis, and UV light** into ultra-pure **NEWater** safe for microchip fabs and drinking.',
        },
        {
          category: 'Architecture',
          title: 'Changi Airport Houses the World’s Tallest Indoor Waterfall Inside a Rainforest Dome',
          detail:
            'Rising **40 metres (7 storeys) high** at the heart of Moshe Safdie’s glass torus **Jewel Changi**, the **Rain Vortex** recirculates tropical thunderstorm rain cascading down past terraced indoor ferns right inside an active international airport!',
        },
      ],
      recap: [
        'Affordability and multicultural community spirit earned Singapore’s hawker centres UNESCO Intangible Heritage status (2020).',
        'High-tech NEWater reverse osmosis + reservoir catchment secures urban water resilience.',
        'Jewel Changi’s 40-m Rain Vortex recirculates tropical rainwater indoors.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Michelin-honoured five-dollar hawker meals, rain-powered indoor airport waterfalls, and crystal recycled water—Chapter 04 shines!",
        },
        discoveriesA: {
          expression: 'happy',
          text: "Ever heard of reserving a Hawker table cleanly with a packet of **tissues** (*chope*!)? That friendly unspoken Singapore street rule lets diners go queue safely for sizzling *char kway teow*!",
        },
        discoveriesB: {
          expression: 'surprised',
          text: "Even tiny **Singapore Botanic Gardens** hosts a living **National Orchid Garden** naming colourful new hybrid blooms after visiting heads of state and Nelson Mandela!",
        },
        recap: {
          expression: 'proud',
          text: "Terima kasih and thank you! Singapore is stamped in MY ATLAS! Ready to journey north up the Mekong River to landlocked Laos?",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "UNESCO Hawker halls, NEWater engineering, and Supertree gardens—Singapore is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Singapore Botanic Gardens & Hawker Culture Heritage', publisher: 'UNESCO World Heritage & ICH', url: 'https://whc.unesco.org/en/list/1483/', year: '2024' },
    { title: 'The National Symbols & Four National Taps (NEWater)', publisher: 'Government of Singapore / PUB Singapore', url: 'https://www.nhb.gov.sg', year: '2024' },
    { title: 'Singapore Statistical Profile & Area', publisher: 'World Bank / SingStat', url: 'https://www.worldbank.org/en/country/singapore', year: '2023' },
  ],
};
