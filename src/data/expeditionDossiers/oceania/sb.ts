import type { CountryExpeditionDossier } from '../../../types/expedition';

export const SOLOMON_ISLANDS_DOSSIER: CountryExpeditionDossier = {
  code: 'sb',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Spanning nearly a thousand emerald volcanic islands, sunken reefs, and massive coral lagoons east of Papua New Guinea, the Solomon Islands guards the world’s largest raised coral atoll alongside living seashell-currency artisans.',
    locationExplanation:
      'Stretching southeast in two parallel island arcs across Melanesia between Papua New Guinea and Vanuatu, this 992-island archipelago encloses crystal lagoons around Guadalcanal, Malaita, New Georgia, and outer Santa Cruz.',
    nationalHighlight:
      'Guadalcanal’s misty peaks rise above historic **Iron Bottom Sound**, while Malaita artisans still hand-polish iridescent crimson-and-white seashell discs used in ceremonial exchanges.',
    krisA1: {
      expression: 'friendly',
      text: "Halo! Welcome to the Solomon Islands! Notice how that crisp yellow sunshine stripe cuts diagonally between Pacific ocean blue and emerald green—anchoring five crisp white stars!",
    },
    krisA2: {
      expression: 'explaining',
      text: "Follow the double chain of volcanic islands across Melanesia—from mountainous Guadalcanal holding capital Honiara right over to Marovo Lagoon and raised coral Rennell Island down south!",
    },
    krisA3: {
      expression: 'curious',
      text: "Shell-disc necklaces acting as genuine legal ceremonial currency and Earth's largest raised coral atoll—shall we unlock all four chapters?",
    },
  },
  chapters: {
    flag: {
      intro:
        'Adopted officially on 18 November 1977 ahead of independence on 7 July 1978 following a public competition and refinement, the five-starred diagonal banner highlights sea, sunshine, lush forests, and island unity.',
      adoptedDate: '18 November 1977 (flown at independence 7 July 1978)',
      designerOrOrigin: 'Selected via 1977 public design contest (inspired by regional five-province symbolism)',
      overview:
        'A 1:2 flag bisected diagonally from lower hoist to upper fly by a narrow golden-yellow stripe, placing five white five-pointed stars in an X-arrangement inside the deep blue upper-hoist triangle opposite a forest-green lower-fly triangle.',
      symbolsAndColors: [
        {
          name: 'Deep Blue Triangle & Five White Stars',
          hex: '#0051BA',
          proportionNote: 'Upper-hoist half + five 5-pointed stars',
          officialMeaning:
            'Blue represents the surrounding ocean, coastal skies, and freshwater rivers; the five white stars originally represented the country’s five principal founding island districts (retained cleanly even as provinces grew to nine).',
        },
        {
          name: 'Diagonal Golden-Yellow Stripe',
          hex: '#FCD116',
          proportionNote: 'Bottom-left to top-right diagonal bar',
          officialMeaning: 'Symbolises warm tropical sunshine energizing land and coastal waters.',
        },
        {
          name: 'Lush Green Triangle',
          hex: '#215B33',
          proportionNote: 'Lower-fly diagonal triangle',
          officialMeaning: 'Honours dense tropical rainforests, rich fertile volcanic soil, and island flora.',
        },
      ],
      evolution: [
        {
          era: '1906–1977',
          title: 'British Solomon Islands Protectorate Blue Ensign',
          summary:
            'Under British Protectorate rule, administration flew a navy Blue Ensign placing a white roundel/crest featuring a sea turtle, crossed spears, war shield, and frigatebirds.',
          colors: ['#012169', '#FFFFFF', '#CE1126'],
          layout: 'canton',
        },
        {
          era: '1977–Present',
          title: 'Five-Star Diagonal Independence Banner',
          summary:
            'Dropped colonial insignia completely in November 1977, unifying deep blue, sunshine gold, and rainforest green cleanly for 1978 nationhood.',
          colors: ['#0051BA', '#FCD116', '#215B33'],
          layout: 'emblem',
        },
      ],
      recap: [
        'Adopted in November 1977 and carried into independence on 7 July 1978.',
        'Five white stars symbolize the major island groups united by blue Pacific waters.',
        'Golden diagonal sunshine links ocean waters cleanly with deep forest green.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Look how geometric balance shapes the Solomon Islands flag: split cleanly sky-to-land across one golden diagonal sunbeam!",
        },
        anatomy: {
          expression: 'curious',
          text: "Even though the country later subdivided into nine administrative provinces plus Honiara, Solomon Islanders loved the neat five-star X constellation so much they kept all five stars symbolizing core regional archipelagos!",
        },
        meanings: {
          expression: 'happy',
          text: "Blue waters, emerald volcanic valleys, and bright golden sunshine paint the archipelago straight from nature onto cloth.",
        },
        evolution: {
          expression: 'explaining',
          text: "Right before 1977, the colonial Protectorate flew Britain's navy Blue Ensign tucked with a tiny coat-of-arms turtle and war club!",
        },
        recap: {
          expression: 'determined',
          text: "Let's trace 30,000-year ancient settlement, mistaken Spanish treasure explorers, and WWII Guadalcanal in Chapter 02!",
        },
      },
    },
    history: {
      intro:
        'Human footprints across northern Solomon islands trace over thirty millennia back alongside skilled Austronesian navigators, 1568 Spanish explorers, 1893 colonial rule, decisive World War II battles at Guadalcanal, and 1978 independence.',
      ancientRoots:
        'Pleistocene seafarers crossed open waters into **Buka** and **Guadalcanal** roughly **30,000 years ago**, followed millennia later around ~1500 BCE by Oceanic **Lapita** outriggers (and later Polynesian arrivals to outlier islands like **Rennell**, **Bellona**, and **Tikopia**).',
      milestones: [
        {
          period: '1568 & 1893',
          title: 'Mendaña’s “Solomon” Naming & British Protectorate',
          summary:
            'Sailing from Peru in 1568, Spanish explorer **Álvaro de Mendaña** mistook alluvial gold on Guadalcanal for King Solomon’s fabled wealth, naming the islands accordingly; harsh 19th-century labour recruitment (*blackbirding*) preceded the 1893 British Protectorate.',
        },
        {
          period: '1942–1943',
          title: 'Battle of Guadalcanal Turning Point',
          summary:
            'From August 1942 to February 1943, fierce land, sea, and air clashes around **Henderson Field** and “**Iron Bottom Sound**” saw Coastwatchers and brave local scouts like **Sir Jacob Vouza** guide Allied forces to halt wartime Japanese Pacific expansion.',
          keyFigure: 'Sir Jacob Vouza',
        },
        {
          period: '7 July 1978–Present',
          title: 'Independence & National Reconciliation',
          summary:
            'Led peacefully to independence in July 1978 under founding Prime Minister **Sir Peter Kenilorea**, the Solomons weathered fierce 1998–2003 Malaitan–Guadalcanal land tensions (“The Tensions”) stabilized by Pacific neighbours before rebuilding steady parliamentary life.',
          keyFigure: 'Sir Peter Kenilorea',
        },
      ],
      modernNation:
        'Today the Solomon Islands exports sustainable/timber forest harvests, yellowfin and skipjack tuna, gold, and copra while conserving unmatched reef biodiversity inside rural provinces.',
      recap: [
        'Settlement dates back ~30,000 years before Spanish explorer Mendaña named the islands in 1568.',
        'Heroic local scout Jacob Vouza aided Allied victory in the pivotal 1942–43 Guadalcanal Campaign.',
        'Sir Peter Kenilorea guided parliamentary independence on 7 July 1978.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Why are islands clear over in Oceania named after ancient King Solomon? A hopeful 1568 Spanish captain jumped cleanly to the wrong conclusion over tiny glints of Guadalcanal pyrite and alluvial gold!",
        },
        roots: {
          expression: 'curious',
          text: "Wait until you notice tiny outer islands like **Tikopia** and **Rennell**: despite sitting deep inside Melanesia, Polynesian canoe crews settled there long ago preserving closely related Polynesian speech and customs!",
        },
        timeline: {
          expression: 'determined',
          text: "In August 1942, courageous Solomon Islands policeman Jacob Vouza survived severe wartime torture refusing to betray Allied Marine positions along Tenaru River—earning lifelong national heroism.",
        },
        modern: {
          expression: 'happy',
          text: "Since 2003 peace restoration supported alongside Pacific neighbours, communities continue strengthening provincial conservation and rural education.",
        },
        recap: {
          expression: 'excited',
          text: "Let's snorkel vast Marovo Lagoon and climb Mount Popomanaseu in Chapter 03!",
        },
      },
    },
    country: {
      intro:
        'Running along the Pacific Ring of Fire through twin steep jungle-draped volcanic belts framed by vast barrier reefs, the Solomon Islands showcases soaring cloud forest peaks alongside Earth’s largest raised coral atoll.',
      landscapeOverview:
        'Two lush mountainous chains span roughly 1,500 kilometres: **Guadalcanal** lifts **Mount Popomanaseu (2,335 m)** above fertile coastal plains; **New Georgia** wraps massive volcanic cones inside turquoise **Marovo Lagoon**; steep green ridges crown **Malaita**, while far south limestone **East Rennell** forms an immense raised coral ring holding inland **Lake Tegano**.',
      climateAndEcosystems:
        'Hot equatorial humidity sustains giant buttressed canopy trees, cascading waterfalls, and reefs packed inside the **Coral Triangle** marine biodiversity hotspot—though cyclones and seismic uplift occasionally shift coastal shorelines.',
      features: [
        {
          name: 'East Rennell & Lake Tegano',
          category: 'Lake',
          coords: [160.45, -11.75],
          metric: 'UNESCO ~86 × 15 km largest raised coral atoll on Earth',
          summary: 'Tectonically uplifted coral ring surrounding vast brackish Lake Tegano dotted with limestone islets.',
        },
        {
          name: 'Mount Popomanaseu (Guadalcanal)',
          category: 'Mountain',
          coords: [160.06, -9.70],
          metric: '2,335 m (highest peak in Solomon Islands)',
          summary: 'Cloud-draped central mountain crown rising sharply south of Honiara.',
        },
        {
          name: 'Marovo Lagoon (New Georgia Islands)',
          category: 'Coast',
          coords: [158.12, -8.48],
          metric: '~700 km² double-barrier coral saltwater lagoon',
          summary: 'Huge sheltered island-studded volcanic lagoon famed for black-lipped pearl oysters and woodcarving.',
        },
      ],
      majorCities: [
        { name: 'Honiara (Guadalcanal)', role: 'Northern Coastal Capital & Port', coords: [159.9729, -9.4456] },
        { name: 'Auki (Malaita)', role: 'Malaita Provincial Hub beside Langa Langa Lagoon', coords: [160.7034, -8.7676] },
        { name: 'Gizo (Western Province)', role: 'Lagoon Commercial & Dive Town', coords: [156.8419, -8.1030] },
      ],
      recap: [
        'Comprises 992 islands spanning active volcanic belts inside the Coral Triangle biodiversity zone.',
        'East Rennell holds Earth’s largest raised coral atoll around expansive brackish Lake Tegano.',
        'Mount Popomanaseu (2,335 m) on Guadalcanal is the highest national summit.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Compare Malaita and Guadalcanal on the chart cleanly: dense parallel volcanic spines leave dramatic deep blue straits between towering green jungles!",
        },
        landscape: {
          expression: 'surprised',
          text: "East Rennell was once a typical sunken oceanic coral atoll—until slow tectonic plate collisions pushed the ENTIRE 86-kilometre reef slab high above waves, trapping brackish Lake Tegano inside!",
        },
        climate: {
          expression: 'curious',
          text: "Even today, seismic tremors can uplift coral shelves suddenly—around Ranongga Island in 2007, an earthquake pushed coastal reefs three whole metres higher out of the surf in seconds!",
        },
        landmarks: {
          expression: 'excited',
          text: "Just west near Vangunu and Gatokae islands, double-barrier reefs enclose gleaming emerald Marovo Lagoon dotted with scores of forested volcanic cones!",
        },
        recap: {
          expression: 'proud',
          text: "Now let's check handcrafted Langa Langa seashell currency and sunken warships in Chapter 04!",
        },
      },
    },
    didYouKnow: {
      intro:
        'Patiently drilled traditional shell currency, monumental coral geology, and living underwater history conclude the Solomon Islands.',
      items: [
        {
          category: 'Tradition',
          title: 'Malaitan *Tafuliae* Shell Money Still Circulates Ceremonially',
          detail:
            'In Malaita’s **Langa Langa Lagoon**, skilled artisans break, heat-treat, hand-drill, and sand thousands of tiny crimson, white, and black seashell beads strung into valuable multi-strand belts (*tafuliae* / *bata*)—accepted alongside national bank notes for land settlements, customary reconciliation, and weddings.',
        },
        {
          category: 'Geography',
          title: 'East Rennell Houses the World’s Largest Raised Coral Atoll',
          detail:
            'Spanning roughly 86 kilometres by 15 kilometres enclosed by steep limestone cliffs ~120 metres high, East Rennell’s former central lagoon (Lake Tegano) holds brackish coastal waters, endemic sea kraits (*Laticauda crockeri*), and limestone cave sanctuaries.',
        },
        {
          category: 'Culture',
          title: 'Iron Bottom Sound Preserves Nearly 50 Historic 1942 Vessels',
          detail:
            'Between Guadalcanal, Savo, and the Florida Islands lies **Iron Bottom Sound**—resting place of dozens of Allied and Japanese naval vessels and aircraft from the six-month Guadalcanal Campaign now encrusted in bright tropical reef life.',
        },
      ],
      recap: [
        'Artisans along Malaita’s Langa Langa Lagoon still craft traditional drilled seashell currency.',
        'East Rennell forms Earth’s largest uplifted coral limestone atoll (UNESCO).',
        'Savo Sound gained the nickname “Iron Bottom Sound” from decisive 1942 maritime battles.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Strands of patiently polished seashells acting as legal customary wealth alongside paper dollars? Chapter 04 has the whole craft process!",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Making one single traditional Malaitan shell-money belt takes WEEKS: elders carefully bake thorny red *Spondylus* shells gently over coconut husks to deepen rich ruby hues before hand-drilling every bead!",
        },
        discoveriesB: {
          expression: 'happy',
          text: "And out across remote Lake Tegano on East Rennell, scientists even found rare banded sea kraits living strictly landlocked inside brackish coral waters!",
        },
        recap: {
          expression: 'proud',
          text: "Tagio tumas! Solomon Islands is stamped in MY ATLAS! Time to sail east to Tonga—the Pacific's unbroken kingdom!",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Five white stars, Lake Tegano's raised atoll, and Langa Langa shell money—Solomon Islands is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Solomon Islands Government Portal & Independence History', publisher: 'Office of the Prime Minister and Cabinet', url: 'https://solomons.gov.sb', year: '2024' },
    { title: 'East Rennell Raised Coral Atoll', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/list/854/', year: '2024' },
    { title: 'Solomon Islands Country Profile & Population', publisher: 'SINSO / World Bank', url: 'https://www.worldbank.org/en/country/solomonislands', year: '2023' },
  ],
};
