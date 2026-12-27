import type { CountryExpeditionDossier } from '../../../types/expedition';

export const PAPUA_NEW_GUINEA_DOSSIER: CountryExpeditionDossier = {
  code: 'pg',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Spanning towering cloud-forest ridges over 4,500 metres high, winding tropical river swamps, and active volcanic island arcs east of Indonesia, Papua New Guinea holds more distinct living languages than any other nation on Earth.',
    locationExplanation:
      'Occupying the rugged eastern half of New Guinea—Earth’s second-largest island—together with New Britain, New Ireland, Bougainville, and 600 surrounding islands across Melanesia north of Australia’s Cape York.',
    nationalHighlight:
      'From 9,000-year-old mountain farming terraces at UNESCO-listed Kuk Swamp to the soaring golden Raggiana bird-of-paradise on its flag, PNG bridges deep highland antiquity with modern Pacific nationhood.',
    krisA1: {
      expression: 'excited',
      text: "Gutpela de! Welcome to Papua New Guinea! Designed by fifteen-year-old schoolgirl Susan Karike in 1971, look how boldly that golden Raggiana bird-of-paradise soars diagonally above the Southern Cross stars!",
    },
    krisA2: {
      expression: 'explaining',
      text: "Look how vast Papua New Guinea stretches across Melanesia—high central valleys climb past 4,500 metres while immense Fly and Sepik rivers coil gently down toward coral bays!",
    },
    krisA3: {
      expression: 'curious',
      text: "Over 840 living languages spoken inside one single republic AND independent wetland farming dating back 9,000 years—shall we explore all four chapters?",
    },
  },
  chapters: {
    flag: {
      intro:
        'Winner of a nationwide 1971 design drive while Papua New Guinea prepared for self-rule, the current diagonal red-and-black banner was created by 15-year-old Gulf Province student **Susan Karike Huhume** and kept unaltered at full independence on 16 September 1975.',
      adoptedDate: '1 July 1971 (retained at independence on 16 September 1975)',
      designerOrOrigin: 'Designed by 15-year-old student Susan Karike Huhume (1971)',
      overview:
        'A 3:4 flag split diagonally from upper hoist to lower fly: a vivid scarlet upper-right triangle bearing a golden-yellow soaring Raggiana bird-of-paradise (*Paradisaea raggiana*), above a jet-black lower-left triangle carrying the five white stars of Crux (Southern Cross).',
      symbolsAndColors: [
        {
          name: 'Scarlet Red & Black Diagonal Halves',
          hex: '#CE1126',
          proportionNote: 'Upper-fly red & lower-hoist black (#000000) diagonal fields',
          officialMeaning:
            'Red and black draw directly upon ancestral pigments prized across countless PNG Highlands and coastal village ceremonial carvings, barkcloths, and ochre face painting; red further evokes vitality while black honors Melanesian identity.',
        },
        {
          name: 'Golden Raggiana Bird-of-Paradise (Kumul)',
          hex: '#FCD116',
          proportionNote: 'Flight silhouette inside upper crimson corner',
          officialMeaning:
            'PNG’s national emblem (Kumul), symbolizing natural heritage, pride, and peaceful soaring sovereignty across diverse provinces.',
        },
        {
          name: 'Southern Cross Constellation',
          hex: '#FFFFFF',
          proportionNote: 'Five stars (four 7-pointed, one 5-pointed) inside black triangle',
          officialMeaning:
            'Charts Papua New Guinea’s Southern Hemisphere sky position and historical oceanic kinship alongside regional Pacific neighbours.',
        },
      ],
      evolution: [
        {
          era: '1970–1971',
          title: 'Early Vertical Blue–Yellow–Green Proposal',
          summary:
            'An official 1970 committee drafted vertical blue, yellow, and green stripes with the bird-of-paradise—widely rejected by citizens as feeling disconnected from traditional red-and-black palettes.',
          colors: ['#003F87', '#FCD116', '#007A3D'],
          layout: 'vertical',
        },
        {
          era: '1971–Present',
          title: 'Susan Karike’s Diagonal Red–Black Bird-of-Paradise Flag',
          summary:
            'Turning a committee trial sketch diagonal and replacing blue-green with bold crimson and black won broad nationwide unity cleanly ahead of 1975 independence.',
          colors: ['#CE1126', '#000000', '#FCD116'],
          layout: 'emblem',
        },
      ],
      recap: [
        'Created in 1971 by 15-year-old student Susan Karike Huhume and flown since September 1975 independence.',
        'Crimson red and black celebrate widely shared indigenous ceremonial ochre and charcoal pigments.',
        'Gold Raggiana bird-of-paradise plumes and the five-star Southern Cross unite sky and forest emblems.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Think about shaping your entire nation's timeless flag at age fifteen! Susan Karike objected gently to a green-blue official committee draft—saying black and red actually echoed villagers' ancestral colours!",
        },
        anatomy: {
          expression: 'curious',
          text: "Look carefully down at the Southern Cross stars inside the black triangle: four larger 7-pointed stars plus tiny 5-pointed Epsilon Crucis—showing careful Southern Hemisphere astronomical accuracy!",
        },
        meanings: {
          expression: 'happy',
          text: "Highland Sing-Sing dancers across PNG traditionally wear brilliant Raggiana bird-of-paradise plumes ('Kumul')—so picturing the bird soaring aloft right in gold feels deeply local!",
        },
        evolution: {
          expression: 'explaining',
          text: "That diagonal split separates golden bird-of-paradise daylight sky cleanly above nocturnal starry Southern Cross navigation below.",
        },
        recap: {
          expression: 'determined',
          text: "Let's walk back nine millennia into Kuk Swamp gardens and along the misty 1942 Kokoda Track in Chapter 02!",
        },
      },
    },
    history: {
      intro:
        'Archaeology in New Guinea uncovers ancient human settlement alongside independent agricultural origins older than bronze—prior to late colonial partition, gruelling World War II highland campaigns, and peaceful 1975 union.',
      ancientRoots:
        'Human foragers crossed low Ice Age straits into **Sahul (New Guinea–Australia)** at least **45,000–50,000 years ago**; amazingly, isolated Highland farmers around Wahgi Valley independently engineered drained swamp ditches at **Kuk (UNESCO)** ~7,000–9,000 years ago cultivating taro, yams, and early banana varieties centuries before contact elsewhere.',
      milestones: [
        {
          period: '1884–1921',
          title: 'Colonial Partition, “First Contact” & Australian Administration',
          summary:
            'Claimed north by Germany (*Kaiser-Wilhelmsland*) and south by Britain (transferred to Australia in 1906), rugged central Highland valleys containing nearly a million inhabitants remained completely unknown to outsiders until coastal planes and gold prospectors crossed mountain barriers in the 1930s.',
        },
        {
          period: '1942–1945',
          title: 'Kokoda Track & Pacific War',
          summary:
            'During fierce 1942 jungle fighting along narrow **Kokoda** mountain ridges and Milne Bay, local Papuan and New Guinean stretcher-bearers (“Fuzzy Wuzzy Angels”) helped Australian troops halt overland invasion toward Port Moresby.',
        },
        {
          period: '16 September 1975–Present',
          title: 'Grand Chief Michael Somare & Parliamentary Democracy',
          summary:
            'Avoiding violent anticolonial warfare, founding Prime Minister **Michael Somare** united hundreds of diverse communities peacefully into independent Papua New Guinea in 1975—weathering regional Bougainville conflict (1988–1998 peace accord) while upholding multi-party elections.',
          keyFigure: 'Grand Chief Sir Michael Somare',
        },
      ],
      modernNation:
        'Today PNG exports liquefied natural gas, gold, copper, palm oil, coffee, and cocoa alongside vibrant tourism across Sepik river villages and Kokoda trails.',
      recap: [
        'People arrived at least 45,000+ years ago; Kuk Swamp independently farmed crops ~7,000–9,000 years ago.',
        'Densely populated Highland valleys were first charted by outsiders only during the 1930s.',
        'Grand Chief Michael Somare guided peaceful independence cleanly on 16 September 1975.',
      ],
      krisCommentary: {
        intro: {
          expression: 'surprised',
          text: "Wait until you pause over this mind-boggling 1930s milestone: while radios and skyscrapers buzzed in London and New York, nearly ONE MILLION Highland farmers lived tucked peacefully behind cloud ridges unknown to global maps!",
        },
        roots: {
          expression: 'explaining',
          text: "Archaeological ditches dug inside Kuk Early Agricultural Site prove Highland New Guineans invented independent wet-swamp agriculture alongside Mesopotamia and China!",
        },
        timeline: {
          expression: 'determined',
          text: "Across freezing muddy ridges of the 96-km Kokoda Track in 1942, courageous Papuan carriers hauled wounded Allied soldiers through tropical downpours safely back to coast hospitals.",
        },
        modern: {
          expression: 'happy',
          text: "In 1975, Grand Chief Michael Somare unified hundreds of proud village clans smoothly around one parliamentary constitution without shattering independence solidarity.",
        },
        recap: {
          expression: 'excited',
          text: "Let's climb 4,509-metre Mount Wilhelm and cruise meandering Sepik wetlands in Chapter 03!",
        },
      },
    },
    country: {
      intro:
        'Vast, steep, and wildly biodiverse, Papua New Guinea packs Oceania’s tallest national summit, gigantic meandering lowland river floodplains, and smoking Bismarck volcanic rings inside rugged tropical wilderness.',
      landscapeOverview:
        'The soaring **Central Cordillera / Bismarck Range** arches right across the mainland—culminating in granitic **Mount Wilhelm (4,509 m)** where frost even dusts tropical summits—sloping north into sinuous loops of the **Sepik River** and south across gigantic flooded **Fly River** deltas, while islands like **New Britain** ring active Rabaul calderas.',
      climateAndEcosystems:
        'Lush lowland monsoon jungles housing tree kangaroos and cassowaries ascend smoothly into misty moss-draped mountain cloud forests and crisp highland alpine tussock meadows.',
      features: [
        {
          name: 'Mount Wilhelm (Enduwa Kombuglu)',
          category: 'Mountain',
          coords: [145.03, -5.78],
          metric: '4,509 m (tallest peak in Papua New Guinea)',
          summary: 'Glacially carved granite summit in Chimbu Province rising cleanly above highland valleys.',
        },
        {
          name: 'Sepik River Basin',
          category: 'River',
          coords: [143.65, -4.15],
          metric: '1,126 km longest New Guinea river (un-dammed)',
          summary: 'Broad sweeping brown corridor famous for stilt-built spirit houses (*haus tambaran*) and freshwater wetlands.',
        },
        {
          name: 'Kuk Early Agricultural Site',
          category: 'Landmark',
          coords: [144.33, -5.78],
          metric: 'UNESCO ~9,000-year highland drained swamp fields',
          summary: 'Wahgi Valley wetland revealing continuous buried drainage systems across millennia.',
        },
      ],
      majorCities: [
        { name: 'Port Moresby', role: 'Coastal Gulf National Capital', coords: [147.1803, -9.4438] },
        { name: 'Lae', role: 'Huon Gulf Industrial & Highlands Highway Port', coords: [146.9999, -6.7155] },
        { name: 'Mount Hagen', role: 'Western Highlands Agricultural & Cultural Hub', coords: [144.2306, -5.8575] },
        { name: 'Madang', role: 'Scenic North Coast Harbour Town', coords: [145.7887, -5.2215] },
      ],
      recap: [
        'Occupies 462,840 km²—roughly 84% of all non-Australian land across Oceania.',
        'Central Highlands soar to 4,509 m at Mount Wilhelm beside misty fertile valleys.',
        'The Sepik and Fly rivers meander unimpeded across sprawling swampy lowlands into Pacific reefs.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Picture geography keeping communities distinct: towering 4,000-metre mountain ridges and dense jungle valleys kept even Port Moresby unconnected by road to northern Lae or Highland towns!",
        },
        landscape: {
          expression: 'curious',
          text: "Climbers reaching summit boulders up on 4,509-metre Mount Wilhelm actually find brisk frost dustings only five degrees south of the Equator!",
        },
        climate: {
          expression: 'surprised',
          text: "Meanwhile down along the 1,126-km Sepik River—wild and completely free of dams—villagers paddle dugout canoes shaped cleanly like crocodiles right between riverside spirit houses!",
        },
        landmarks: {
          expression: 'excited',
          text: "Across New Britain island up north, harbour caldera volcanoes like Mount Tavurvur puff dramatic white plumes beside deep coral bays at Rabaul.",
        },
        recap: {
          expression: 'proud',
          text: "Now step into Chapter 04—check PNG's jaw-dropping linguistic diversity and shimmering birds-of-paradise!",
        },
      },
    },
    didYouKnow: {
      intro:
        'Unmatched global language diversity, feathered evolutionary marvels, and Tok Pisin unifying creativity highlight Papua New Guinea.',
      items: [
        {
          category: 'Culture',
          title: 'Over 840 Living Languages — Most Linguistically Diverse Nation on Earth',
          detail:
            'Because steep ridges separated neighbouring valleys for thousands of years, citizens speak roughly 840 distinct languages (over 10–12% of ALL surviving languages worldwide!). Widely shared English-based creole **Tok Pisin** and **Hiri Motu** join **English** as everyday nationwide bridge tongues.',
        },
        {
          category: 'Nature',
          title: 'Bird-of-Paradise Kingdom (Nearly Every Species Lives in New Guinea)',
          detail:
            'Protected from placental carnivores by ancient island isolation, roughly 38+ spectacular bird-of-paradise (*Paradisaeidae*) species evolved iridescent emerald breast shields and ribbon tail plumes here—showcased each August at Highland **Mount Hagen** and **Goroka** cultural festivals.',
        },
        {
          category: 'Innovation',
          title: 'Kuk Early Agricultural Swamp Reveals 9,000 Years of Farming',
          detail:
            'Excavated in Western Highlands’ Wahgi Valley, fossilised drainage mounds and starch grains confirm Highland communities domesticated taro, yam, and sugary *Musa* bananas independently millennia before European metalworking.',
        },
      ],
      recap: [
        'PNG preserves over 840 living languages—unmatched anywhere globally—bridged nationwide by Tok Pisin.',
        'New Guinea’s isolated forests host the world’s highest diversity of shimmering birds-of-paradise.',
        'Highland farmers engineered wetland drainage at Kuk Swamp thousands of years BCE.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Over 840 living languages inside ONE country—about one in every eight languages spoken across planet Earth? Chapter 04 explains!",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Walk just over a steep mountain pass from one Wahgi valley ridge to another and village speech shifts completely! That's why lively Tok Pisin bridges markets smoothly from Port Moresby to Rabaul.",
        },
        discoveriesB: {
          expression: 'happy',
          text: "Wait until you hear Highland Goroka and Mount Hagen Sing-Sing drummers beat painted hourglass *kundu* drums while dancing beneath real iridescent plumes!",
        },
        recap: {
          expression: 'proud',
          text: "Papua New Guinea stamped in MY ATLAS! Ready to sail east into Polynesian Samoa next?",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Kumul gold plumes, Mount Wilhelm peaks, and 840+ living languages—Papua New Guinea is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Papua New Guinea National Symbols, Constitution & History', publisher: 'Office of the Prime Minister / PNG Government', url: 'https://www.pmnec.gov.pg', year: '2024' },
    { title: 'Kuk Early Agricultural Site', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/list/887/', year: '2024' },
    { title: 'Papua New Guinea Country Profile & Languages Data', publisher: 'National Statistical Office PNG / World Bank', url: 'https://www.worldbank.org/en/country/png', year: '2023' },
  ],
};
