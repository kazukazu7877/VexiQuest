import type { CountryExpeditionDossier } from '../../../types/expedition';

export const MAURITIUS_DOSSIER: CountryExpeditionDossier = {
  code: 'mu',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Floating roughly **900 kilometres east of Madagascar** in turquoise Indian Ocean lagoons ringed by sharp basalt spires, volcanic Mauritius blends African, South Asian, European, and Chinese heritage into a vibrant democracy.',
    locationExplanation:
      'Positioned among the Mascarene Islands east of Madagascar in Eastern Africa’s Indian Ocean waters, the republic includes main volcanic island **Mauritius**, autonomous outer **Rodrigues**, plus remote Cargados Carajos and Agalega atolls.',
    nationalHighlight:
      'Home historically to the vanished **dodo**, rainbow-banded **Seven Coloured Earths of Chamarel**, UNESCO **Le Morne** Maroon cliff sanctuary, and Le Morne’s surreal **"Underwater Waterfall"** optical illusion!',
    krisA1: {
      expression: 'friendly',
      text: "Bonzour and namaste! Welcome to Mauritius! Look at those four cheerful rainbow bars stacked cleanly top to bottom—crimson red, deep ocean blue, sunny yellow, and bright island green!",
    },
    krisA2: {
      expression: 'explaining',
      text: "Zoom way east past Madagascar across the Indian Ocean! Mauritius sits right inside a calm lagoon ring sculpted out of ancient shield-volcano rims alongside distant sister island **Rodrigues**!",
    },
    krisA3: {
      expression: 'curious',
      text: "Ready to uncover why a flightless 17th-century pigeon became famous worldwide—and how sand currents paint a jaw-dropping 3D waterfall underwater?! Let's start!",
    },
  },
  chapters: {
    flag: {
      intro:
        'Unfurled at independence on **12 March 1968** from heraldic colours registered in 1906 and arranged by Mauritian designer **Gurudutt Moher**, Mauritius’s **Quadband** flag celebrates freedom, the Indian Ocean, golden sunshine, and evergreen hills.',
      adoptedDate: '12 March 1968',
      designerOrOrigin: 'Arranged by Mauritian heraldic committee & artist Gurudutt Moher from the 1906 colonial coat of arms',
      overview:
        'Four equal horizontal stripes in 2:3 proportion—red at the top, indigo-royal blue second, bright golden yellow third, and emerald green along the bottom.',
      symbolsAndColors: [
        {
          name: 'Red Stripe',
          hex: '#EA2839',
          proportionNote: 'Top horizontal quarter',
          officialMeaning:
            'Symbolises the struggle for freedom, courage, and independence.',
        },
        {
          name: 'Deep Blue Stripe',
          hex: '#1A206D',
          proportionNote: 'Second horizontal quarter',
          officialMeaning:
            'Honours the vast Indian Ocean wrapping cleanly around Mauritius and Rodrigues.',
        },
        {
          name: 'Golden Yellow Stripe',
          hex: '#FFD500',
          proportionNote: 'Third horizontal quarter',
          officialMeaning:
            'Represents the bright new light of independence shining across the island.',
        },
        {
          name: 'Green Stripe',
          hex: '#00A551',
          proportionNote: 'Bottom horizontal quarter',
          officialMeaning:
            'Celebrates the lush year-round tropical agriculture and verdant volcanic peaks.',
        },
      ],
      evolution: [
        {
          era: '1906–1968',
          title: 'British Mauritius Blue Ensign (Dodo & Sambar Coat of Arms)',
          summary:
            'Prior to independence, British colonial ensigns carried Mauritius’s 1906 crest pairing a flightless dodo beside a sambar stag supporting red, blue, yellow, and green motifs.',
          colors: ['#012169', '#EA2839', '#00A551'],
          layout: 'canton',
        },
        {
          era: '1968–Present',
          title: 'Republic of Mauritius Four-Stripe Quadband Flag',
          summary:
            'Hoisted on 12 March 1968 and kept unaltered when Mauritius became a parliamentary republic in 1992.',
          colors: ['#EA2839', '#1A206D', '#FFD500'],
          layout: 'horizontal',
        },
      ],
      recap: [
        'Mauritius flies a rare four-horizontal-stripe flag: red, blue, yellow, green from top to bottom.',
        'Colours derive from the island’s historic 1906 coat of arms.',
        'Hoisted on Independence Day, 12 March 1968.',
      ],
      krisCommentary: {
        intro: {
          expression: 'surprised',
          text: "Count how many horizontal stripes Mauritius uses—**FOUR** equal bands! Almost every striped flag chooses two or three, making red-blue-yellow-green stand straight out cleanly!",
        },
        anatomy: {
          expression: 'curious',
          text: "Careful keeping **Central African Republic** separate from **Mauritius**! Both share red, blue, yellow, green, yet CAR cuts straight down the middle with a vertical red stripe and star, whereas Mauritius stacks cleanly!",
        },
        meanings: {
          expression: 'happy',
          text: "Think of Mauritian nature straight across the bands: volcanic red sunset, deep blue reef lagoon, sunny golden beaches, and emerald sugar hills!",
        },
        evolution: {
          expression: 'explaining',
          text: "Back in 1906, the colonial coat of arms tucked an extinct dodo and sambar stag around key emblems—those four heraldic tinctures inspired the crisp 1968 stripes!",
        },
        recap: {
          expression: 'determined',
          text: "Next stop Chapter 02—deserted Dutch ships, brave Le Morne freedom cliffs, Aapravasi Ghat arrivals, and peaceful 1968 independence!",
        },
      },
    },
    history: {
      intro:
        'Uninhabited until Dutch, French (*Île de France*), and British colonial turns populated the volcanic island first with enslaved African peoples and later hundreds of thousands of Indian indentured labourers, Mauritius forged a resilient multi-faith parliamentary democracy in **1968**.',
      ancientRoots:
        'Known fleetingly on medieval Arab maritime charts (*Dina Arobi*) without permanent towns, uninhabited Mauritius received its name from **1598 Dutch** arrivals honouring Prince Maurice of Nassau—whose brief stay accidentally introduced pigs, rats, and monkeys wiping out the tame flightless **dodo** by ~1681.',
      milestones: [
        {
          period: '1715–1835',
          title: 'French *Île de France*, British Conquest & *Maroons* of Le Morne',
          summary:
            'Turning **Port Louis** into a prized spice-and-sugar harbour (**1715–1810**) before British capture, enslaved Africans escaping harsh estates forged defiant cliff communities atop rugged **Le Morne Brabant** until British abolition arrived in **1835**.',
          keyFigure: 'Mahé de Labourdonnais & Maroon Resistance Leaders',
        },
        {
          period: '1834–1910',
          title: 'Aapravasi Ghat & Global Labour Heritage',
          summary:
            'Seeking estate workers after emancipation, Britain channeled nearly **half a million indentured workers** (principally from India, alongside Africa and China) through Port Louis’s stone gateway **Aapravasi Ghat**, transforming island demographics, food, and languages (*Morisien* Creole).',
        },
        {
          period: '1968–Present',
          title: 'Seewoosagur Ramgoolam, Independence & Economic Diversification',
          summary:
            'Winning independence smoothly on **12 March 1968** under **Sir Seewoosagur Ramgoolam** (becoming a republic in 1992), Mauritius diversified beyond single-crop sugarcane into textiles, financial services, lagoon tourism, and high human development.',
          keyFigure: 'Sir Seewoosagur Ramgoolam',
        },
      ],
      modernNation:
        'Consistent multi-party elections since 1968, free universal healthcare and schooling, and pioneering marine conservation make Mauritius one of Africa’s most prosperous small island economies.',
      recap: [
        'UNESCO-listed Le Morne Brabant honours enslaved African Maroons who sheltered atop its steep basalt summit.',
        'Port Louis’s Aapravasi Ghat received nearly 500,000 indentured workers in the 19th century, shaping Mauritian society.',
        'Sir Seewoosagur Ramgoolam led peaceful independence on 12 March 1968.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Why do Mauritians celebrate Chinese New Year, Diwali, Eid, Easter, and Cavadee right beside lively **Sega** drums? Because five continents' stories met right on one volcanic reef!",
        },
        roots: {
          expression: 'curious',
          text: "Wait until you look up at towering **Le Morne Brabant** rock above emerald lagoons—enslaved Maroons fortified hidden summit caves so fiercely it became UNESCO's symbol of freedom resistance!",
        },
        timeline: {
          expression: 'surprised',
          text: "Down by Port Louis docks, restored stone stairs of **Aapravasi Ghat** trace the 1849 'Great Experiment' that connected Indian villages to global Mauritius, Trinidad, and Fiji communities!",
        },
        modern: {
          expression: 'happy',
          text: "Almost every citizen chats warmly in lyrical French-rooted **Morisien Creole** while reading newspapers in English and French!",
        },
        recap: {
          expression: 'determined',
          text: "Check seven-coloured rainbow volcanic sand dunes and an astonishing 'underwater waterfall' in Chapter 03!",
        },
      },
    },
    country: {
      intro:
        'Formed millions of years ago by ancient **Mascarene hotspot** volcanoes and eroded into jagged crater rims and lush sugar-cane plains wrapped inside an almost unbroken **coral barrier reef**, Mauritius packs dazzling geology into **2,040 km²**.',
      landscapeOverview:
        'Flat northern sugar-cane fields sweep upward into cool misty central plateaus around **Curepipe** and steep sculpted basalt spines—including **Pieter Both**, **Le Pouce**, and **Piton de la Petite Rivière Noire (828 m)** in **Black River Gorges**—before tumbling past waterfalls toward dazzling sandy coral coves.',
      climateAndEcosystems:
        'Southeast trade winds nourish mountain forest reserves saving endangered **Mauritius kestrels** and **pink pigeons** from extinction while coral lagoons teem with parrotfish, rays, and offshore sperm whales.',
      features: [
        {
          name: 'Le Morne Cultural Landscape & Underwater Illusion',
          category: 'Landmark',
          coords: [57.318, -20.461],
          metric: 'UNESCO 556-m sheer coastal basalt monolith + shelf drop-off',
          summary: 'Historic Maroon mountain peninsula bordered by swirling white sand shelves creating an "underwater waterfall" illusion.',
        },
        {
          name: 'Chamarel Seven Coloured Earths & Black River Gorges',
          category: 'National Park',
          coords: [57.373, -20.440],
          metric: '828 m highest summit area + iron-tinted rainbow basalt dunes',
          summary: 'Lush upland gorges flanking exposed multi-hued volcanic mineral dunes that never wash away.',
        },
        {
          name: 'Aapravasi Ghat (Port Louis)',
          category: 'Landmark',
          coords: [57.503, -20.159],
          metric: 'UNESCO 1849–1923 stone immigration depot',
          summary: 'Restored harbourfront stone gateway commemorating indentured ancestors arriving across the Indian Ocean.',
        },
      ],
      majorCities: [
        { name: 'Port Louis', role: 'Sheltered Harbour Capital & Citadel', coords: [57.5012, -20.1609] },
        { name: 'Beau Bassin-Rose Hill', role: 'Central Plateau Urban Cultural Hub', coords: [57.4661, -20.2333] },
        { name: 'Curepipe', role: 'Misty Highland Trou aux Cerfs Crater Town', coords: [57.5265, -20.3163] },
        { name: 'Port Mathurin', role: 'Autonomous Sister Island Rodrigues Town', coords: [63.4167, -19.6833] },
      ],
      recap: [
        'Mauritius is an ancient volcanic island ringed almost completely by a protective turquoise coral reef.',
        'Piton de la Petite Rivière Noire reaches 828 m above Black River Gorges National Park.',
        'Remote autonomy Rodrigues Island lies ~560 km farther east inside the Indian Ocean.',
      ],
      krisCommentary: {
        intro: {
          expression: 'surprised',
          text: "Check high-altitude satellite shots off southwest **Le Morne** beach: currents sweeping fine white coral sand and silt off a shallow coastal shelf down a steep deep-ocean drop-off create a jaw-dropping optical illusion of a giant **underwater waterfall**!",
        },
        landscape: {
          expression: 'curious',
          text: "At **Chamarel**, weathering basalt lava turned rust-red, ochre, violet, indigo, and olive sands that miraculously separate cleanly back into rainbow swirls even after tropical cyclones!",
        },
        climate: {
          expression: 'explaining',
          text: "Wait until you drive merely twenty minutes from sunny coastal beaches up to rainy Curepipe crater (**Trou aux Cerfs**) — temperatures drop 5–6 °C cleanly in misty air!",
        },
        landmarks: {
          expression: 'happy',
          text: "Port Louis sits snugly cradled behind a natural horseshoe wall of dramatic Moka volcano spikes like **Pieter Both**!",
        },
        recap: {
          expression: 'determined',
          text: "Check the world-famous vanished dodo bird and one of ornithology's greatest bird-rescue triumphs in Chapter 04!",
        },
      },
    },
    didYouKnow: {
      intro:
        'A lost flightless pigeon immortalised in every natural history museum, the miraculous comeback of the Mauritius kestrel, and rainbow geological sand swirls set Mauritius apart.',
      items: [
        {
          category: 'Nature',
          title: 'Mauritius Was the Sole Home of the Famous Flightless *Dodo*',
          detail:
            'Standing roughly **1 metre tall** with zero predators before sailors landed in 1598, the chunky forest pigeon *Raphus cucullatus* (**dodo**) lacked fear of humans and was driven extinct within **~80 years** by sailors and introduced rats/pigs—becoming humanity’s iconic warning about island extinction.',
        },
        {
          category: 'Nature',
          title: 'Carl Jones & Teams Rescued the *Mauritius Kestrel* From Just 4 Known Birds',
          detail:
            'By **1974**, habitat clearing and pesticides left the endemic **Mauritius kestrel** (*Falco punctatus*) at just **four surviving birds on Earth**; decades of patient cliff-box conservation by Carl Jones and Mauritian biologists lifted numbers back to hundreds—one of Earth’s greatest bird recoveries.',
        },
        {
          category: 'Geography',
          title: 'Le Morne’s Famous "Underwater Waterfall" Is a Coastal Sand Illusion',
          detail:
            'Seen cleanly from helicopters or satellites off **Le Morne Peninsula**, no actual subterranean water falls underwater—instead pale turquoise lagoon sand tumbles constantly over a submarine cliff trench, painting dazzling **3D cascading streaks** beneath clear surface water.',
        },
      ],
      recap: [
        'Once home exclusively to Mauritius, the flightless dodo vanished by the late 1600s.',
        'Conservationists famously saved the Mauritius kestrel from just 4 surviving individuals in 1974.',
        'Submarine sand and silt currents off Le Morne produce a stunning optical "underwater waterfall" illusion.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "An unforgettable lost pigeon, a raptor pulled back from just four living birds, and a trick-of-the-light seafloor drop-off—Chapter 04 shines!",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Every time someone says 'dead as a dodo,' they're remembering Mauritius's gentle metre-tall island pigeon—and inspiring scientists to save its surviving forest neighbours like the **pink pigeon** and **echo parakeet**!",
        },
        discoveriesB: {
          expression: 'happy',
          text: "Think about **four birds** total in 1974—practically fit inside one living room—now soaring free across emerald Black River cliffs again!",
        },
        recap: {
          expression: 'proud',
          text: "Mersi boukou! Mauritius is stamped in MY ATLAS! Ready to fly northwest toward the granitic palms of Seychelles?",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Le Morne's underwater illusion, saved Mauritius kestrels, and rainbow Chamarel dunes—Mauritius is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Le Morne Cultural Landscape & Aapravasi Ghat', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/mu', year: '2024' },
    { title: 'Mauritius Kestrel Recovery & Endemic Conservation', publisher: 'Mauritian Wildlife Foundation / IUCN', url: 'https://www.mauritian-wildlife.org', year: '2024' },
    { title: 'Mauritius Country Profile & Statistics', publisher: 'World Bank / Statistics Mauritius', url: 'https://www.worldbank.org/en/country/mauritius', year: '2023' },
  ],
};
