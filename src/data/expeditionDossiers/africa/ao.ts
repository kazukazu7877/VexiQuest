import type { CountryExpeditionDossier } from '../../../types/expedition';

export const ANGOLA_DOSSIER: CountryExpeditionDossier = {
  code: 'ao',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Sweeping from lush Cabinda equatorial forests and booming Luanda bays down across highland mist waterfalls and stark Namib dune cliffs, Angola stands as one of Africa’s grand Atlantic giants.',
    locationExplanation:
      'Bordering the South Atlantic Ocean in western-central Africa—with northern exclave Cabinda tucked between the Republic of the Congo and the DRC—Angola meets the DRC to the north and east, Zambia to the east, and Namibia to the south.',
    nationalHighlight:
      'Queen **Njinga’s** 17th-century diplomatic resistance, Africa’s cascading **Kalandula Falls**, and the critically saved endemic **giant sable antelope** define Angola.',
    krisA1: {
      expression: 'friendly',
      text: "Olá! Welcome to Angola! Notice that unmistakable golden emblem right across red and black—a curved cogwheel, gleaming machete, and bright five-pointed star!",
    },
    krisA2: {
      expression: 'explaining',
      text: "Zoom into two clever details on the map: Angola keeps oil-rich **Cabinda** separated slightly north across the Congo River mouth while Luanda anchors the long Atlantic coastline!",
    },
    krisA3: {
      expression: 'curious',
      text: "Wait until you explore misty Serra da Leba hairpin cliffs and learn how scientists rediscovered Angola's supposedly lost royal Giant Sable Antelope—shall we begin?",
    },
  },
  chapters: {
    flag: {
      intro:
        'Adopted on **11 November 1975** when independence dawned following the MPLA liberation campaign, Angola’s crimson-over-black banner places a bold golden half-cogwheel, machete, and five-pointed star cleanly at its centre.',
      adoptedDate: '11 November 1975',
      designerOrOrigin: 'Derived from the People’s Movement for the Liberation of Angola (MPLA) independence flag (1975)',
      overview:
        'Two equal horizontal bands in 2:3 ratio—crimson red on top, jet black below—charged at the middle with a golden half-gear wheel crossed diagonally by a golden machete (*catana*) alongside a five-pointed yellow star.',
      symbolsAndColors: [
        {
          name: 'Upper Red Band',
          hex: '#CC092F',
          proportionNote: 'Top horizontal half',
          officialMeaning:
            'Commemorates the blood shed by Angolans fighting for freedom from Portuguese colonial rule and national defence.',
        },
        {
          name: 'Lower Black Band',
          hex: '#000000',
          proportionNote: 'Bottom horizontal half',
          officialMeaning:
            'Represents the African continent and the strength of the Angolan people.',
        },
        {
          name: 'Golden Gear, Machete & Star',
          hex: '#FFCB00',
          proportionNote: 'Centred across the horizontal dividing line',
          officialMeaning:
            'The half-cogwheel stands for industrial workers and development; the machete honours rural agricultural labourers; and the five-pointed gold star symbolises solidarity and progress.',
        },
      ],
      evolution: [
        {
          era: 'Before 1975',
          title: 'Portuguese Overseas Province Banner',
          summary:
            'Throughout Portuguese administration prior to November 1975, government buildings across Luanda flew the national flag of Portugal.',
          colors: ['#046A38', '#DA291C', '#FFD100'],
          layout: 'vertical',
        },
        {
          era: '1975–Present',
          title: 'Republic of Angola Independence Flag',
          summary:
            'Unfurled across Luanda on 11 November 1975 and constitutionally confirmed ever since as one of Africa’s most distinctive emblems.',
          colors: ['#CC092F', '#000000', '#FFCB00'],
          layout: 'horizontal',
        },
      ],
      recap: [
        'Red stands for independence sacrifices; black honours the African continent.',
        'The golden half-cogwheel and machete symbolise industrial workers and rural farmers together.',
        'Adopted upon independence on 11 November 1975.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Few national flags anywhere depict real everyday working tools—Angola sets a curved factory gear cleanly beside a crisp farming machete and star!",
        },
        anatomy: {
          expression: 'curious',
          text: "Look carefully at the crescent half-cogwheel: it forms a neat visual bracket balancing the slanted golden machete blade!",
        },
        meanings: {
          expression: 'happy',
          text: "Gold shines powerfully right over the seam joining crimson red and deep black—readable from miles across breezy Luanda Bay!",
        },
        evolution: {
          expression: 'explaining',
          text: "Though constitutional artists proposed a colourful sun-disk flag draft back in 2003, parliament kept the historic 1975 independence banner unchanged.",
        },
        recap: {
          expression: 'determined',
          text: "Next stop Chapter 02—let's meet fearless 17th-century Queen Njinga of Ndongo and Matamba, plus Kongo royal capital Mbanza Kongo!",
        },
      },
    },
    history: {
      intro:
        'Anchored in the proud medieval **Kingdom of Kongo** (**Mbanza Kongo**) and warrior-diplomat **Queen Njinga Mbandi**, Angola endured five centuries of Portuguese coastal and inland rule before winning hard-won independence in **1975** and forging lasting peace in **2002**.',
      ancientRoots:
        'Bantu iron-working agricultural states flourished across northern hills long before Portuguese mariners anchored off **Soyo** in **1483**; at UNESCO-listed **Mbanza Kongo**, Kongo monarchs minted diplomatic ties with Lisbon and Rome before Atlantic slave demands strained sovereignty.',
      milestones: [
        {
          period: '1622–1663',
          title: 'Queen Njinga of Ndongo & Matamba',
          summary:
            'Outmaneuvering Portuguese governors in bold Luanda diplomacy and forging inland alliances across **Ndongo** and **Matamba**, **Queen Njinga Mbandi** preserved independent inland kingdoms for four decades.',
          keyFigure: 'Queen Njinga Mbandi',
        },
        {
          period: '1961–1975',
          title: 'Liberation War & Independence Day',
          summary:
            'Beginning anti-colonial struggle in **1961**, Angolan movements won independence on **11 November 1975** after Portugal’s 1974 Carnation Revolution, with **Agostinho Neto** sworn in as first president.',
          keyFigure: 'Agostinho Neto',
        },
        {
          period: '2002–Present',
          title: 'End of Civil War, Reconstruction & Lobito Corridor',
          summary:
            'Following a devastating Cold War-era conflict (1975–2002), peace in **April 2002** unlocked nationwide mine-clearing, rail reconstruction across the **Benguela / Lobito Corridor**, and economic diversification.',
        },
      ],
      modernNation:
        'As Africa’s major offshore Atlantic oil and diamond producer expanding agriculture, hydropower along the Kwanza River, and Lobito mineral rail links toward Zambia and DRC, modern Angola stands as a key southern-central hub.',
      recap: [
        'Mbanza Kongo served as capital of the powerful Kingdom of Kongo centuries ahead of modern statehood.',
        'Queen Njinga Mbandi famously resisted Portuguese conquest for nearly forty years in the 17th century.',
        'Independent since 11 November 1975, Angola consolidated national peace and reconstruction starting in 2002.',
      ],
      krisCommentary: {
        intro: {
          expression: 'surprised',
          text: "Heard the famous **1622 Luanda chair diplomacy** story? When a colonial governor offered **Queen Njinga** only a floor mat instead of a chair, an attendant knelt as a seat so she spoke strictly eye-to-eye as an equal sovereign!",
        },
        roots: {
          expression: 'curious',
          text: "High upon a flat verdant plateau in northern Zaire province, UNESCO **Mbanza Kongo** still guards the stone cathedral foundations (*Kulumbimbi*) built when Kongo kings corresponded directly with Europe!",
        },
        timeline: {
          expression: 'explaining',
          text: "Since peace returned in 2002, teams cleared vast fields and rebuilt the **1,344-km Benguela Railway** connecting Atlantic Lobito clear to central Africa!",
        },
        modern: {
          expression: 'happy',
          text: "Today lively coastal **semba** and **kizomba** music floats warmly along Luanda's palm-lined Ilha waterfront!",
        },
        recap: {
          expression: 'determined',
          text: "Wait until Chapter 03—cascading 105-metre Kalandula waterfalls, surreal sandstone Moon Cliffs, and foggy Huíla escarpments!",
        },
      },
    },
    country: {
      intro:
        'Climbing abruptly east from arid Atlantic beaches and coastal **Namib** sand deserts up steep mist-soaked **Bié Plateau** escarpments into lush Zambezi and Congo river headwaters, Angola holds dramatic elevation shifts.',
      landscapeOverview:
        'Narrow coastal lowlands rise sharply onto Angola’s sweeping **Central Bié Plateau**—crowned by **Mount Moco (2,620 m)**—sending roaring rivers down horseshoe **Kalandula Falls** on the Lucala while carving dazzling serpentine cliff roads down **Serra da Leba** toward southern coastal deserts meeting Namibia.',
      climateAndEcosystems:
        'Equatorial **Cabinda** (*Maiombe forest*) shelters western lowland gorillas and rainforest mahogany while southern **Iona National Park** transitions cleanly into sparse Fog-Desert **Welwitschia** plants and **Kalahari** floodplains.',
      features: [
        {
          name: 'Kalandula Falls (Lucala River)',
          category: 'River',
          coords: [16.004, -9.073],
          metric: '~105 m high × ~400 m wide horseshoe waterfall',
          summary: 'One of Africa’s widest and tallest curtain waterfalls plunging amidst lush Malanje mists.',
        },
        {
          name: 'Mount Moco & Bié Highlands',
          category: 'Mountain',
          coords: [15.176, -12.461],
          metric: '2,620 m (highest summit in Angola)',
          summary: 'Afromontane forest valleys and grassy peaks anchoring Angola’s central highland watershed.',
        },
        {
          name: 'Serra da Leba & Tundavala Gap',
          category: 'Landmark',
          coords: [13.24, -15.07],
          metric: '~1,000-metre sheer Chela escarpment drop',
          summary: 'Dramatic cliff gorge famous for breathtaking highway hairpin bends rising from Namib lowlands onto cool Huíla plateau.',
        },
      ],
      majorCities: [
        { name: 'Luanda', role: 'Atlantic Capital & Ilha Harbour', coords: [13.2343, -8.8383] },
        { name: 'Huambo', role: 'Central Highland Agricultural Hub', coords: [15.7392, -12.7761] },
        { name: 'Lobito / Benguela', role: 'Atlantic Port & Railway Terminus', coords: [13.5456, -12.3644] },
        { name: 'Lubango', role: 'Southern Escarpment & Serra da Leba City', coords: [13.4925, -14.9172] },
      ],
      recap: [
        'Angola rises from narrow Atlantic coasts up steep Serra da Leba cliffs onto the high Bié Plateau (peaking at Mount Moco, 2,620 m).',
        'Kalandula Falls plunges roughly 105 metres across a sweeping 400-metre horseshoe canyon.',
        'Northern Cabinda holds tropical rainforest while southern Iona enters the ancient coastal Namib Desert.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Trace Angola's rivers northward, eastward, and southward: rain falling onto central **Bié Plateau** hills splits cleanly toward the Congo, the Atlantic, and Botswana's Okavango Delta!",
        },
        landscape: {
          expression: 'surprised',
          text: "Standing atop **Tundavala Rift** near Lubango feels like standing on the edge of a balcony—green plateau behind you dropping straight down a sheer 1,000-metre cliff onto arid red plains!",
        },
        climate: {
          expression: 'curious',
          text: "Check Angola's northern exclave **Cabinda**: dense tropical canopy meets warm Gulf currents even while southern coastal Moçâmedes stays bone-dry desert!",
        },
        landmarks: {
          expression: 'happy',
          text: "Barely 40 km south of Luanda, wind and rain carved coastal cliffs into surreal crimson spires nicknamed **Miradouro da Lua**—the 'Viewpoint of the Moon'!",
        },
        recap: {
          expression: 'determined',
          text: "Wait until Chapter 04—check the triumphant rediscovery of Angola's royal Giant Sable Antelope and colossal ancient coastal waves!",
        },
      },
    },
    didYouKnow: {
      intro:
        'A conservation triumph rescuing an endemic antelope once feared extinct, towering Baobab sanctuaries, and a unique geographical exclave highlight Angola.',
      items: [
        {
          category: 'Nature',
          title: 'The Endemic Giant Sable Antelope Was Rediscovered After War Ended',
          detail:
            'Recognised across Angola as the proud **Palanca Negra Gigante** (*Hippotragus niger variani*) with curved scimitar horns spanning up to **1.6 metres**, biologists feared the animal wiped out by 2002 until hidden camera traps inside **Cangandala National Park** photographed living herds in **2004–2005**.',
        },
        {
          category: 'Geography',
          title: 'Cabinda Is Separated From Mainland Angola Across the Congo River',
          detail:
            'Containing coastal forests and major offshore energy fields, Angola’s northernmost province **Cabinda** forms a classic coastal **exclave**, tucked cleanly between the Republic of the Congo and a narrow **~35-km DRC corridor** reaching the Atlantic.',
        },
        {
          category: 'Culture',
          title: 'UNESCO Mbanza Kongo Bridges Central African Royal & Stone History',
          detail:
            'Established atop a verdant hill by the 14th century, **Mbanza Kongo** once anchored diplomacy linking central Africa to Europe and preserves *Kulumbimbi*—among sub-Saharan Africa’s oldest standing stone church walls.',
        },
      ],
      recap: [
        'Biologists rediscovered living herds of Angola’s endemic Giant Sable Antelope inside Cangandala after the war.',
        'Northern exclave Cabinda sits detached north of the Congo River mouth.',
        'Mbanza Kongo holds UNESCO Heritage status as capital of the historic Kingdom of Kongo.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "A legendary hidden antelope brought back from the brink, a coastal map puzzle in Cabinda, and Mbanza Kongo stone ruins—Chapter 04!",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Imagine biologists holding their breath over grainy forest camera photos in 2004—only to spot shimmering curved horns of Angola's royal **Palanca Negra** still thriving quietly in Cangandala!",
        },
        discoveriesB: {
          expression: 'happy',
          text: "Even Angola's national football team proudly goes by the nickname **Palancas Negras** in honour of that resilient antelope!",
        },
        recap: {
          expression: 'proud',
          text: "Obrigado! Angola is stamped in MY ATLAS! Ready to journey north up the Gulf of Guinea to Cameroon—'Africa in Miniature'?",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Queen Njinga's diplomacy, roaring Kalandula Falls, and Giant Sable herds—Angola is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Mbanza Kongo, Vestiges of the Capital of the former Kingdom of Kongo', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/list/1511/', year: '2024' },
    { title: 'Giant Sable Antelope (Palanca Negra) Conservation Project', publisher: 'National Geographic / Fundação Kissama', url: 'https://www.nationalgeographic.org', year: '2023' },
    { title: 'Angola Geography, Symbols & Economic Data', publisher: 'World Bank / INE Angola', url: 'https://www.worldbank.org/en/country/angola', year: '2023' },
  ],
};
