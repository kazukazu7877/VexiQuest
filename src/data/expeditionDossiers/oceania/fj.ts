import type { CountryExpeditionDossier } from '../../../types/expedition';

export const FIJI_DOSSIER: CountryExpeditionDossier = {
  code: 'fj',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Anchored by verdant volcanic mountains and surrounded by more than 330 coral-fringed islands across the South Pacific, Fiji sits at the vivid cultural crossroads linking Melanesia and Polynesia.',
    locationExplanation:
      'Straddling the 180th meridian roughly 2,100 kilometres north of New Zealand and east of Vanuatu, Fiji spreads across the Koro Sea—centred on its two large mountainous islands, Viti Levu and Vanua Levu.',
    nationalHighlight:
      'Traditional carved double-hulled ocean canoes (*drua*), multi-ethnic Pacific-and-South-Asian heritage, and one of the longest coral barrier reef networks on Earth define this island crossroads.',
    krisA1: {
      expression: 'friendly',
      text: "Bula! Welcome to Fiji! Look at that bright turquoise-blue sky background behind the white Fiji coat-of-arms shield—nobody else in the Pacific uses this exact vivid shade!",
    },
    krisA2: {
      expression: 'explaining',
      text: "Spot Fiji on the chart—over three hundred volcanic and coral islands spread across the Koro Sea, anchored by big mountainous Viti Levu where coastal Suva meets the ocean.",
    },
    krisA3: {
      expression: 'curious',
      text: "Wait until you discover what crops hide inside the four quarters of Fiji's coat of arms shield—and why the 180° meridian cuts straight through Taveuni! Shall we explore all four chapters?",
    },
  },
  chapters: {
    flag: {
      intro:
        'Unveiled upon independence on 10 October 1970, Fiji’s national banner pairs the Union Flag canton and 1908 Fiji shield—redesigned by Robi Wilcock and Murray MacKenzie—against a pale azure-blue field honoring the surrounding Pacific Ocean.',
      adoptedDate: '10 October 1970 (shield granted 4 July 1908)',
      designerOrOrigin: 'Adapted from Fiji’s 1908 colonial ensign; competition layout refined by Robi Wilcock & Murray MacKenzie',
      overview:
        'A light sky-blue 1:2 flag bearing the Union Flag in the upper-hoist canton and Fiji’s national coat-of-arms shield centred in the fly half.',
      symbolsAndColors: [
        {
          name: 'Light Blue Field',
          hex: '#68BFE5',
          proportionNote: 'Full pale azure ground surrounding canton & fly shield',
          officialMeaning: 'Symbolises the surrounding South Pacific Ocean linking Fiji’s islands to the world.',
        },
        {
          name: 'Union Flag Canton',
          hex: '#012169',
          proportionNote: 'Upper-hoist quarter',
          officialMeaning: 'Reflects Fiji’s historical constitutional association with Britain and the Commonwealth.',
        },
        {
          name: 'National Shield (St George Cross, Lion & Four Crops)',
          hex: '#CE1126',
          proportionNote: 'Centred escutcheon in fly half',
          officialMeaning:
            'Beneath a British lion cradling a golden cocoa pod, the Cross of St George divides four Fijian emblems: sugarcane stalks, a coconut palm, a flying white dove holding an olive branch (peace), and a bunch of bananas.',
        },
      ],
      evolution: [
        {
          era: '1871–1874',
          title: 'Kingdom of Fiji White & Blue Vertical Dove Banner',
          summary:
            'Before 1874 cession to Britain, King Cakobau’s sovereign Kingdom of Fiji flew vertical white and light-blue halves charged with a crowned red shield and white peace dove.',
          colors: ['#FFFFFF', '#68BFE5', '#CE1126'],
          layout: 'vertical',
        },
        {
          era: '1924–1970',
          title: 'Colonial Dark Blue Ensign',
          summary:
            'Pre-independence British Blue Ensign placed Fiji’s white escutcheon (with full supporters and Takia canoe crest) onto a dark royal-blue maritime ground.',
          colors: ['#012169', '#FFFFFF', '#CE1126'],
          layout: 'canton',
        },
        {
          era: '1970–Present',
          title: 'Independent Sky-Blue Ensign',
          summary:
            'Lightened the royal blue to luminous Pacific sky blue at 1970 independence; a proposed 2015 redesign was officially dropped in 2016 after nationwide pride rallied around the existing flag following Olympic rugby gold.',
          colors: ['#68BFE5', '#012169', '#CE1126'],
          layout: 'canton',
        },
      ],
      recap: [
        'Adopted on 10 October 1970 when Fiji attained independence.',
        'Pale sky-blue canvas symbolizes the surrounding Pacific Ocean.',
        'Its white shield portrays St George’s Cross, a cocoa-holding lion, sugarcane, palm, dove, and bananas.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Look closely at the colour contrast here: Tuvalu and Fiji both brighten the usual dark navy ensign blue into luminous sky blue!",
        },
        anatomy: {
          expression: 'curious',
          text: "Magnify the white fly shield—see what's tucked into the four red cross corners? Real golden sugarcane, coconut palms, green bananas, and a flying dove of peace!",
        },
        meanings: {
          expression: 'happy',
          text: "Right at the top of the red bar, the crowned lion even cradles a cocoa pod between its paws—celebrating tropical agriculture!",
        },
        evolution: {
          expression: 'excited',
          text: "Here's a memorable modern twist: after announcing a flag contest in 2015, Fiji officially kept this light-blue flag in 2016 when Fijians cheered it across the Rio Olympics victory podium!",
        },
        recap: {
          expression: 'determined',
          text: "Now let's paddle out into Chapter 02—Lapita navigators, Levuka's old wooden port, and modern independent Fiji!",
        },
      },
    },
    history: {
      intro:
        'Archaeological Lapita pottery links Fiji’s first settlers directly to early Oceanic exploration ~3,000 years ago, followed by chiefly confederacies, British cession in 1874, South Asian indenture migrations, and independence in 1970.',
      ancientRoots:
        'Around 1000–800 BCE, skilled **Lapita seafarers** sailed eastward from Island Melanesia bringing distinct dentate-stamped earthenware, taro, pigs, and double-hulled canoe architecture—leaving settlements across Viti Levu and coastal cays while blending over centuries with later Polynesian contact via Tonga.',
      milestones: [
        {
          period: '1850s–1874',
          title: 'Bau Confederacy & 1874 Deed of Cession',
          summary:
            'High Chief Ratu Seru Epenisa Cakobau unified rival coastal confederacies as Tui Viti before external debts and plantation tensions led chiefly signatories to cede sovereignty peacefully to Queen Victoria at historic Levuka on 10 October 1874.',
          keyFigure: 'Ratu Seru Epenisa Cakobau',
        },
        {
          period: '1879–1916',
          title: 'Girmitiya Indenture Arrivals Shape Modern Fiji',
          summary:
            'Under colonial governor Arthur Gordon, Britain banned selling indigenous *iTaukei* land to outsiders while recruiting over 60,000 Indian indentured labourers (*Girmitiyas*) to work commercial sugarcane estates—creating Fiji’s deeply rooted Indo-Fijian community.',
        },
        {
          period: '10 October 1970–Present',
          title: 'Independence & Constitutional Republic Evolution',
          summary:
            'Prime Minister Ratu Sir Kamisese Mara guided Fiji into independent Commonwealth nationhood in 1970; though military coups punctuated politics between 1987 and 2006, Fiji restored multi-party parliamentary elections in 2014 and peaceful transitions in 2022.',
          keyFigure: 'Ratu Sir Kamisese Mara',
        },
      ],
      modernNation:
        'Modern Fiji serves as the South Pacific’s diplomatic and aviation crossroads—hosting the Pacific Islands Forum secretariat in Suva while growing ecotourism, pure spring water, sugar, gold, and textile trades.',
      recap: [
        'Lapita potters settled coastal Fiji roughly 3,000 years ago as major Pacific voyagers.',
        'Chiefly signatories signed the Deed of Cession at Levuka on 10 October 1874.',
        'Girmitiya heritage and iTaukei communal stewardship shaped multiracial modern independence in 1970.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Why does Fiji bridge Melanesia AND Polynesia visually and culturally? Because early Lapita voyagers launched eastward across the Pacific right out of these exact lagoons!",
        },
        roots: {
          expression: 'curious',
          text: "Drop into Ovalau island's UNESCO port town Levuka—clapboard churches and merchant verandahs still preserve Fiji's 1874 colonial treaty capital exactly as it stood!",
        },
        timeline: {
          expression: 'explaining',
          text: "Between 1879 and 1916, over sixty thousand Girmitiyas endured difficult plantation contracts yet forged enduring schools, temples, farms, and Fiji Hindi alongside iTaukei villages.",
        },
        modern: {
          expression: 'happy',
          text: "Today Suva literally acts like the diplomatic downtown of the whole South Pacific region, welcoming diplomats, marine scientists, and University of the South Pacific students!",
        },
        recap: {
          expression: 'determined',
          text: "Ready to hike misty Viti Levu peaks and dive the Great Sea Reef in Chapter 03?",
        },
      },
    },
    country: {
      intro:
        'Centered on two rugged volcanic mainlands ringed by hundreds of coral cays and barrier reefs, Fiji spans wet rainforest slopes on eastern shores and dry sugarcane plains to the west.',
      landscapeOverview:
        'High volcanic ridge **Mount Tomanivi (1,324 m)** crowns heavily forested central **Viti Levu**, feeding navigable rivers like the Rewa southward toward Suva while steep ranges shield western Nadi plains from southeast trade rains; northeast lies **Vanua Levu** flanked across deep channels by garden island **Taveuni** and the **Lau Group**.',
      climateAndEcosystems:
        'Warm tropical trade winds keep coasts balmy year-round; windward southeastern Suva sees lush rainfall nurturing orchids and tree ferns, while leeward western Mamanuca reefs glow golden beneath calm turquoise lagoons.',
      features: [
        {
          name: 'Viti Levu Highlands & Mount Tomanivi',
          category: 'Mountain',
          coords: [178.018, -17.615],
          metric: '1,324 m (highest peak in Fiji)',
          summary: 'Volcanic peak feeding the broad Rewa River valley and dividing wet eastern rainforests from sunny western valleys.',
        },
        {
          name: 'Great Sea Reef (Cakaulevu)',
          category: 'Coast',
          coords: [178.10, -16.25],
          metric: '~200 km third-longest barrier reef system on Earth',
          summary: 'Sprawling coral barrier cradling endangered marine turtles, reef sharks, and endemic fish off Vanua Levu.',
        },
        {
          name: 'Levuka Historical Port Town (Ovalau)',
          category: 'Island',
          coords: [178.833, -17.684],
          metric: 'UNESCO 19th-century Pacific treaty town',
          summary: 'Volcanic island timber port surrounded by green basalt cliffs off eastern Viti Levu.',
        },
      ],
      majorCities: [
        { name: 'Suva', role: 'Peninsular National Capital & Regional Port', coords: [178.4419, -18.1416] },
        { name: 'Nadi', role: 'Western International Aviation Hub', coords: [177.4167, -17.7765] },
        { name: 'Lautoka', role: 'Western Sugar City Harbor', coords: [177.4505, -17.6169] },
        { name: 'Labasa', role: 'Vanua Levu Northern Cane Center', coords: [179.3645, -16.4332] },
      ],
      recap: [
        'Viti Levu and Vanua Levu together account for roughly 87% of Fiji’s total land area.',
        'Eastern slopes catch heavy trade-wind rain while western Nadi stays noticeably sunnier and drier.',
        'The Great Sea Reef (Cakaulevu) ranks among Earth’s largest continuous coral barrier reef ecosystems.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Fly twenty minutes west across Viti Levu's central mountain spine—misty green jungle around Suva shifts abruptly into golden sunlit sugarcane valleys near Nadi!",
        },
        landscape: {
          expression: 'curious',
          text: "Look how huge Viti Levu is compared to Fiji's outer archipelagos: more than 330 islands sit within the republic, yet two volcanic mainlands carry nearly nine-tenths of its soil!",
        },
        climate: {
          expression: 'happy',
          text: "Off northern Vanua Levu, Cakaulevu—the Great Sea Reef—stretches over 200 kilometres protecting emerald fish nurseries right along deep ocean drop-offs.",
        },
        landmarks: {
          expression: 'excited',
          text: "And out east on Ovalau island, colorful painted timber cottages sit untouched along Levuka's seafront beach road where the 1874 cession treaty was signed!",
        },
        recap: {
          expression: 'proud',
          text: "Wait until Chapter 04—check the 180-degree date meridian crossing land and traditional yaqona diplomacy!",
        },
      },
    },
    didYouKnow: {
      intro:
        'Unusual meridian geometry, ancestral double-hulled navigation craft, and ceremonial kava customs complete Fiji.',
      items: [
        {
          category: 'Geography',
          title: 'The 180° Meridian Slices Straight Across Taveuni Island',
          detail:
            'While Fiji keeps one unified national clock (`UTC+12`) instead of splitting islands onto separate calendar days, the exact 180° East/West longitude line cuts directly over Taveuni’s Waiyevo hillside and eastern Vanua Levu.',
        },
        {
          category: 'Tradition',
          title: 'Yaqona (Kava) Ceremonies Seal Diplomacy and Village Welcomes',
          detail:
            'Prepared by pounding dried pepper-family *Piper methysticum* roots into water inside a carved four-legged wooden *tanoa* bowl, shared coconut shells of earthy *yaqona* honour guests before formal talks.',
        },
        {
          category: 'Innovation',
          title: 'Mastercraft Drua Double-Hulled Voyaging Canoes',
          detail:
            'Eighteenth- and nineteenth-century Fijian shipwrights and Tongan carpenters lashed gigantic symmetrical plank-built *drua* war and voyaging canoes exceeding 30 metres long—capable of fast tacking across rough open Pacific swells.',
        },
      ],
      recap: [
        'Taveuni stands right astride the 180° antimeridian while keeping one single Fijian civil calendar.',
        'Shared coconut cups of ceremonial yaqona (kava) anchor formal Fijian hospitality (*sevusevu*).',
        'Giant plank-built drua double canoes once dominated South Pacific inter-island voyaging.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Imagine standing cleanly with your left boot in East longitude and right boot in West longitude on Taveuni! Chapter 04 is up!",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "On Taveuni island, you can literally hop back and forth across 180° longitude without changing watches—because Fiji wisely routes the International Date Line around its borders!",
        },
        discoveriesB: {
          expression: 'happy',
          text: "And whenever communities greet guests formally (*sevusevu*), everyone sits cross-legged clapping hands sharply once ('cobo') before sipping yaqona from polished coconut half-shells!",
        },
        recap: {
          expression: 'proud',
          text: "Vinaka! Fiji is officially complete and stamped in MY ATLAS! Ready to sail north to Kiribati's coral equator next?",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Sky-blue ensign, Great Sea Reef corals, and Taveuni's 180° meridian—Fiji is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Fiji Flag, History & Constitutional Heritage', publisher: 'Government of Fiji / Department of Information', url: 'https://www.fiji.gov.fj', year: '2024' },
    { title: 'Levuka Historical Port Town', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/list/1399/', year: '2024' },
    { title: 'Fiji Country Profile & Population', publisher: 'Fiji Bureau of Statistics / World Bank', url: 'https://www.worldbank.org/en/country/fiji', year: '2023' },
  ],
};
