import type { CountryExpeditionDossier } from '../../../types/expedition';

export const TUVALU_DOSSIER: CountryExpeditionDossier = {
  code: 'tv',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Composed of nine narrow reef islands and ring coral atolls barely four to five metres above the central Pacific horizon, Tuvalu is the world’s fourth-smallest nation—pairing cherished communal *falekaupule* traditions with `.tv` digital global reach.',
    locationExplanation:
      'Strung gently northwest to southeast across western Polynesia between Kiribati and Fiji roughly halfway from Hawaii to Australia, Tuvalu spans just **26 square kilometres** of sandy coral terrain led by **Funafuti Atoll**.',
    nationalHighlight:
      'Literally meaning "Eight Standing Together" for its eight historically inhabited communities, Tuvalu combines digital-nation preservation diplomacy with coastal villages where the international runway doubles as a neighborhood evening park.',
    krisA1: {
      expression: 'curious',
      text: "Talofa! Welcome to Tuvalu! Don't think those nine golden stars were scattered randomly across the bright blue sky—they form an actual mini-MAP of Tuvalu's islands across the Pacific!",
    },
    krisA2: {
      expression: 'explaining',
      text: "Zoom tightly onto Funafuti Atoll along the chart—dry land wraps like a razor-thin crescent ribbon around a broad azure lagoon, narrowing barely fifty metres wide in places!",
    },
    krisA3: {
      expression: 'excited',
      text: "How did a 26-square-kilometre coral republic come to power famous '.tv' web domains worldwide—and win peaceful separation in 1974? Let's read all four chapters!",
    },
  },
  chapters: {
    flag: {
      intro:
        'Designed by Tuvaluan artist **Vione Natano** for independence on **1 October 1978**, Tuvalu’s bright azure-blue banner maps all nine islands across its fly half—and famously inspired intense citizen loyalty that brought the flag back cleanly in 1997 after a brief replacement.',
      adoptedDate: '1 October 1978 (restored permanently 11 April 1997)',
      designerOrOrigin: 'Designed by Vione Natano (1978)',
      overview:
        'A light sky-blue 1:2 flag showing the British Union Flag in the upper-left canton and nine golden-yellow five-pointed stars scattered across the fly side representing Tuvalu’s island geography.',
      symbolsAndColors: [
        {
          name: 'Nine Golden-Yellow Stars',
          hex: '#FFCE00',
          proportionNote: 'Mapped across the right-hand ocean field',
          officialMeaning:
            'Trace the approximate geographic distribution of Tuvalu’s nine reef-and-atoll communities: Nanumea, Nanumanga, Niutao, Nui, Vaitupu, Nukufetau, Funafuti, Nukulaelae, and Niulakita (each rendered upward or inverted neatly to sit cleanly as a map).',
        },
        {
          name: 'Light Blue Field',
          hex: '#009CDE',
          proportionNote: 'Full pastel-azure ocean ground',
          officialMeaning: 'Symbolises the expansive Pacific Ocean surrounding every Tuvaluan coral shore.',
        },
        {
          name: 'Union Flag Canton',
          hex: '#012169',
          proportionNote: 'Upper-hoist quarter',
          officialMeaning:
            'Honours Tuvalu’s constitutional heritage as a peaceful parliamentary realm within the Commonwealth of Nations.',
        },
      ],
      evolution: [
        {
          era: '1976–1978',
          title: 'Early Separation Territory Light-Blue & Royal Arms Flag',
          summary:
            'Right after dividing peacefully from the Gilbert Islands, interim territory ships flew a dark British Blue Ensign carrying Tuvalu’s *maneapa* and banana-leaf shield before choosing Vione Natano’s 1978 azure banner.',
          colors: ['#012169', '#FFCE00', '#FFFFFF'],
          layout: 'canton',
        },
        {
          era: '1995–1997',
          title: 'Brief Non-Union Experiment & 1997 Nine-Star Restoration',
          summary:
            'Between late 1995 and early 1997 a short-lived replacement omitted the Union Flag and temporarily reduced the star count—sparking lively popular protest across islands until Parliament restored the beloved 1978 nine-star flag in April 1997.',
          colors: ['#009CDE', '#FFCE00', '#CE1126'],
          layout: 'horizontal',
        },
      ],
      recap: [
        'Designed by Vione Natano for independence on 1 October 1978.',
        'Nine yellow stars mirror the relative geography of Tuvalu’s nine atolls and reef islands.',
        'Public affection restored the classic nine-star azure banner in 1997 after a short replacement.',
      ],
      krisCommentary: {
        intro: {
          expression: 'curious',
          text: "Count the yellow stars quickly—nine! Now compare them slowly against Tuvalu's map: Vione Natano mapped every island chain across the cloth just like an ocean chart!",
        },
        anatomy: {
          expression: 'explaining',
          text: "Notice tiny upside-down-looking stars mixed carefully among upright ones? Every star orientates consistently once you tilt the chart vertically along the real archipelago's compass axis!",
        },
        meanings: {
          expression: 'happy',
          text: "People cherish representing ALL NINE inhabited outer islands equally alongside Funafuti—not forgetting tiny southern Niulakita!",
        },
        evolution: {
          expression: 'surprised',
          text: "Think how fiercely citizens loved this banner: when government swapped it out in 1996 without Union Jack or all nine stars, outer islands famously kept flying their 1978 originals until Parliament brought this version straight back in 1997!",
        },
        recap: {
          expression: 'determined',
          text: "Flag inspected! Let's sail back to ancient Polynesian settlement, the peaceful 1974 referendum, and modern independence in Chapter 02!",
        },
      },
    },
    history: {
      intro:
        'Settled smoothly by Polynesian voyagers sailing north from Samoa and Tonga millennia ago, Tuvalu’s modern birth stands as one of history’s cleanest examples of peaceful colonial self-determination by ballot.',
      ancientRoots:
        'Linguistic evidence shows ancestors sailed northward out of **Samoa** (alongside Tongan contact and Micronesian **Nui** influence) roughly **2,000–3,000 years ago**, organizing self-reliant island *falekaupule* (traditional elders’ assemblies) across eight populated islands—literally inspiring the name **Tuvalu** (“Eight Standing Together”).',
      milestones: [
        {
          period: '1892–1916',
          title: 'Ellice Islands Protectorate & Gilbert Link',
          summary:
            'After mid-1800s whaler contact and tragic Peruvian “blackbirding” slave raids depleted outer populations around Funafuti and Nukulaelae in 1863, Britain formed the Ellice Protectorate (1892), merging it administratively with the Micronesian Gilbert Islands in 1916.',
        },
        {
          period: '1974–1978',
          title: 'Peaceful 92% Referendum & Independence (1 October 1978)',
          summary:
            'Fearing cultural overshadowing inside a larger Gilbertese majority, Ellice leaders led by **Sir Toaripi Lauti** secured a UN-observed 1974 separation referendum—over **92%** voted cleanly to chart an independent future as **Tuvalu** on **1 October 1978**.',
          keyFigure: 'Sir Toaripi Lauti',
        },
        {
          period: '2000–Present',
          title: 'UN Membership, `.tv` Domain & Global Climate Voice',
          summary:
            'Joining the United Nations in September 2000 alongside licensing its `.tv` top-level web suffix, Tuvalu emerged globally as a forceful advocate for small island nations confronting ocean warming and saltwater intrusion.',
        },
      ],
      modernNation:
        'Today Tuvalu funds public hospitals and schools through `.tv` domain fees, the international Tuvalu Trust Fund (established 1987), tuna access licences, and diaspora maritime remittances.',
      recap: [
        'Traditional Polynesian name “Tuvalu” means “Eight Standing Together” for the eight core islands.',
        'In 1974 over 92% of voters chose peaceful separation from the Gilbert Islands.',
        'Sir Toaripi Lauti led sovereign independence on 1 October 1978.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Why did Tuvalu split peacefully away from Kiribati back in 1975–78? Purely cultural heritage! Gilbertese citizens speak Micronesian, whereas Tuvaluans speak Polynesian closely linked to Samoa!",
        },
        roots: {
          expression: 'curious',
          text: "Even tiny southern island **Niulakita** wasn't regularly settled until people sailed down from Niutao in 1949—adding a ninth island home alongside the historic eight standing together!",
        },
        timeline: {
          expression: 'happy',
          text: "Over ninety-two percent of voters in 1974 peacefully separated by ballot—demonstrating how clear constitutional democracy can avoid bitterness even when splitting an archipelago.",
        },
        modern: {
          expression: 'determined',
          text: "Ever since Foreign Minister Simon Kofe famously recorded a climate speech standing knee-deep in seawater off Funafuti in 2021, the whole world hears Tuvalu's call clearly.",
        },
        recap: {
          expression: 'excited',
          text: "Let's measure tiny 26-square-kilometre Fongafale coral sandbars in Chapter 03!",
        },
      },
    },
    country: {
      intro:
        'Only Vatican City, Monaco, and Nauru contain less land than Tuvalu—nine slender sandy coral formations hovering less than five metres above restless central Pacific swells.',
      landscapeOverview:
        'Spread across three raised coral reef islands (**Nanumanga**, **Niutao**, **Niulakita** rising max **4.6 metres**) and six classic ring atolls encircling central lagoons (**Nanumea**, **Nui**, **Vaitupu**, **Nukufetau**, **Funafuti**, **Nukulaelae**), Tuvalu spans 26 km² of narrow coconut groves and sand ridges with zero rivers or streams.',
      climateAndEcosystems:
        'Warm tropical rainfall collects exclusively atop rooftop cisterns and shallow coral *pulaka* (giant swamp taro) pits dug deep inside atolls, while outer reefs nourish green sea turtles and colourful giant clams.',
      features: [
        {
          name: 'Funafuti Atoll & Te Namo Lagoon',
          category: 'Coast',
          coords: [179.194, -8.521],
          metric: '33-islet narrow coral crescent enclosing 275 km² lagoon',
          summary: 'Main population corridor along skinny Fongafale islet barely 20 to 400 metres wide.',
        },
        {
          name: 'Niulakita Highest Ridge',
          category: 'Island',
          coords: [179.47, -10.78],
          metric: '~4.6 m maximum national elevation',
          summary: 'Tiny oval southernmost reef island holding the lowest maximum elevation of any archipelago after Maldives.',
        },
        {
          name: 'Nanumea Northern Atoll Lagoon',
          category: 'Coast',
          coords: [176.12, -5.67],
          metric: 'Pair of sheltered emerald coral islets',
          summary: 'Northernmost Polynesian jewel renowned for traditional deep-sea outrigger fishing and woven baskets.',
        },
      ],
      majorCities: [
        { name: 'Funafuti (Fongafale)', role: 'National Capital Islet & Government Seat', coords: [179.1940, -8.5211] },
        { name: 'Motufoua (Vaitupu)', role: 'Lush Central Atoll & Secondary Boarding School', coords: [178.6800, -7.4850] },
      ],
      recap: [
        'Occupies 26 km² across six coral atolls and three compact reef islands.',
        'Highest point nationwide reaches barely ~4.6 metres on southern Niulakita.',
        'Narrow Fongafale islet on Funafuti separates roaring ocean breakers from a calm interior lagoon.',
      ],
      krisCommentary: {
        intro: {
          expression: 'surprised',
          text: "Stand outdoors on Fongafale islet—its narrowest neck measures barely TWENTY METRES across! On one elbow tumbles open ocean surf; just across the road gleams peaceful Funafuti lagoon!",
        },
        landscape: {
          expression: 'explaining',
          text: "At barely 4.6 metres high at its absolute crest, Tuvalu ranks right beside the Maldives as Earth's lowest-lying independent states facing ocean warming.",
        },
        climate: {
          expression: 'curious',
          text: "Islanders traditionally dug deep community **pulaka** trenches down near brackish ground water—enriching coral rubble carefully with leaves so giant taro roots grew even through dry seasons!",
        },
        landmarks: {
          expression: 'happy',
          text: "Inside the Funafuti Conservation Area across six uninhabited western reef islets, seabirds, green turtles, and coral shelves thrive protected from harvest.",
        },
        recap: {
          expression: 'proud',
          text: "Now step into Chapter 04—how `.tv` web addresses and community runway soccer keep Tuvalu connected!",
        },
      },
    },
    didYouKnow: {
      intro:
        'A famous three-letter internet domain, neighborhood airstrip games, and pioneering digital nationhood spotlight Tuvalu.',
      items: [
        {
          category: 'Innovation',
          title: 'Licensing Its `.tv` Domain Generates Crucial National Income',
          detail:
            'Every sovereign state receives a two-letter country-code internet suffix—and Tuvalu’s assigned **`.tv`** matched global television and streaming brands perfectly! Lease royalties have financed village schools, street paving, scholarships, and UN membership fees.',
        },
        {
          category: 'Culture',
          title: 'Funafuti’s International Runway Doubles as the Town Playground',
          detail:
            'With flat clear coral ground scarce on skinny Fongafale islet, locals stroll, play volleyball, kick evening football matches, and hold feasts squarely across the paved airport tarmac—clearing briskly whenever fire-truck warning sirens signal two-to-three weekly flights!',
        },
        {
          category: 'Geography',
          title: 'Launched a Pioneering “Digital Nation” Cultural Archive',
          detail:
            'Facing severe sea-level rise threats to its low ~4.6-metre coral islands, Tuvalu unveiled constitutional and 3D digital-twin preservation initiatives in 2022–2023 to safeguard maritime boundaries, laws, songs, and sovereignty permanently.',
        },
      ],
      recap: [
        'Tuvalu’s geographic internet suffix `.tv` delivers vital recurring public-budget revenue.',
        'Scarce level coral land turns Funafuti’s airstrip cleanly into a communal evening square between flights.',
        'Tuvalu pioneered constitutional “digital nation” archiving to defend future statehood and culture.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "A two-letter internet lottery ticket AND an international runway doubling cleanly as evening soccer turf? Only in Tuvalu—welcome to Chapter 04!",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Every time people watch live gaming streams or broadcasters ending in `.tv`, part of that domain's licensing story tracks clear back to coral Funafuti—funding clean water cisterns and student grants!",
        },
        discoveriesB: {
          expression: 'happy',
          text: "And picture late afternoon coolness in Funafuti when ocean breezes sweep the open airport asphalt—whole families spread mats right beside landing stripes talking until sunset!",
        },
        recap: {
          expression: 'proud',
          text: "Fakafetai lasi! Tuvalu is stamped in MY ATLAS! One final Oceania stop awaits: fiery volcanic Vanuatu!",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Nine-star archipelago map, 92% ballot independence, and `.tv` innovation—Tuvalu is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Government of Tuvalu — Constitution, Flag Restoration & Climate Archive', publisher: 'Tuvalu Government Information Service', url: 'https://gov.tv', year: '2024' },
    { title: 'Tuvalu Pacific History & 1974 Separation Referendum', publisher: 'Pacific Islands Forum / Encyclopaedia Britannica', url: 'https://forumsec.org/tuvalu', year: '2024' },
    { title: 'Tuvalu Country Profile & Population', publisher: 'Tuvalu Central Statistics Division / World Bank', url: 'https://www.worldbank.org/en/country/tuvalu', year: '2023' },
  ],
};
