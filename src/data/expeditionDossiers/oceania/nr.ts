import type { CountryExpeditionDossier } from '../../../types/expedition';

export const NAURU_DOSSIER: CountryExpeditionDossier = {
  code: 'nr',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Set on a single raised oval limestone island barely six kilometres wide just south of the Equator, Nauru is the smallest island nation in the world and Earth’s smallest independent republic.',
    locationExplanation:
      'Isolated in the central Pacific southwest of Kiribati and northeast of the Solomon Islands (~42 kilometres south of the Equator), Nauru spans just 21 square kilometres framed by a single coastal ring road.',
    nationalHighlight:
      'Rare among nations, Nauru has no official capital city—parliament and ministries stand in coastal **Yaren District**—and its century-long phosphate-mining story shaped one of the modern Pacific’s most dramatic economic booms and transformations.',
    krisA1: {
      expression: 'curious',
      text: "Welcome to tiny Nauru! Look straight at the geography hidden inside this bold navy-and-gold banner: that crisp yellow horizontal line isn't decorative—it marks the EQUATOR right above a 12-pointed star!",
    },
    krisA2: {
      expression: 'explaining',
      text: "Zoom onto the map—no sprawling archipelago here! Nauru is literally one oval island 21 square kilometres small, circled by one continuous 19-kilometre ring road around green coastal beaches!",
    },
    krisA3: {
      expression: 'happy',
      text: "Wait until you discover why Nauru counts no official capital city AND what those 12 white star points honour—ready to open all four chapters?",
    },
  },
  chapters: {
    flag: {
      intro:
        'Hoisted on Independence Day, 31 January 1968, Nauru’s winning national design came from a local public contest finalized with Sydney flagmaker Evans—acting quite literally as a minimalist map of the island’s longitude/latitude and twelve ancestral clans.',
      adoptedDate: '31 January 1968',
      designerOrOrigin: 'Selected via public competition in Nauru (refined 1967–1968)',
      overview:
        'A 1:2 royal-blue flag bisected centrally by a narrow golden horizontal stripe, with a sharp 12-pointed white star placed in the lower hoist just below the yellow line.',
      symbolsAndColors: [
        {
          name: 'Royal Blue Field',
          hex: '#002B7F',
          proportionNote: 'Full upper and lower ocean ground',
          officialMeaning: 'Symbolises the surrounding expanse of the Pacific Ocean and the sky above Nauru.',
        },
        {
          name: 'Horizontal Golden-Yellow Bar',
          hex: '#FFC61E',
          proportionNote: '1/12th-height centred Equator stripe',
          officialMeaning:
            'Maps the Equator running just north of Nauru, splitting Earth visually beneath the sky and sea.',
        },
        {
          name: 'White 12-Pointed Star',
          hex: '#FFFFFF',
          proportionNote: 'Lower-hoist star (roughly 1/3 below yellow Equator)',
          officialMeaning:
            'Locates Nauru just south of the Equator; its white hue commemorates historic phosphate wealth while its 12 sharp points honour Nauru’s twelve original ancestral tribes.',
        },
      ],
      evolution: [
        {
          era: '1920–1968',
          title: 'Australian / UN Trust Mandate Era',
          summary:
            'Prior to 1968 sovereignty, administration flew Australia’s Blue Ensign alongside British Trusteeship authority shared by Australia, New Zealand, and the United Kingdom.',
          colors: ['#00008B', '#FFFFFF', '#FF0000'],
          layout: 'canton',
        },
        {
          era: '1968–Present',
          title: 'Republic of Nauru Equatorial Star Flag',
          summary:
            'Unveiled cleanly on 31 January 1968, replacing colonial ensigns altogether with a direct cartographic symbol of equatorial island independence.',
          colors: ['#002B7F', '#FFC61E', '#FFFFFF'],
          layout: 'horizontal',
        },
      ],
      recap: [
        'Adopted upon independence on 31 January 1968.',
        'The centred yellow bar represents the Equator just north of Nauru.',
        'Its white 12-pointed star signifies ancestral phosphate rock and Nauru’s 12 traditional clans.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Look how clever map-based flag design gets: fold this 1:2 rectangle cleanly across the middle yellow Equator line and the white star sits right beneath the Equator—exactly like Nauru sitting ~42 km south of 0° latitude!",
        },
        anatomy: {
          expression: 'curious',
          text: "Count those white star spikes carefully—not five, not eight, there are TWELVE sharp white points commemorating Nauru's original twelve indigenous matrilineal tribes!",
        },
        meanings: {
          expression: 'happy',
          text: "Even the stark white colour of the star was documented officially as a nod to chalk-white coral-island phosphate mineral beds.",
        },
        evolution: {
          expression: 'explaining',
          text: "Raised at midnight on January 31, 1968 under founding President Hammer DeRoburt, it replaced the Australian Blue Ensign instantly.",
        },
        recap: {
          expression: 'determined',
          text: "Next stop Chapter 02—twelve clans, phosphate hills, wartime endurance, and 1968 independence!",
        },
      },
    },
    history: {
      intro:
        'Settled across three thousand years by twelve seafaring clans, Nauru’s modern trajectory turned abruptly around 1900 when geologists realised the entire rocky plateau consisted of ultra-high-grade phosphate ore.',
      ancientRoots:
        'Austronesian Micronesian settlers reached Nauru by ~1000 BCE—organizing into **twelve distinct matrilineal tribes** sustained by reef fishing, pandanus harvests, and milkfish aquaculture raised inside sheltered inland **Buada Lagoon**.',
      milestones: [
        {
          period: '1888–1945',
          title: 'German Annexation, Phosphate Mining & WWII Truk Deportation',
          summary:
            'After Germany annexed Nauru in 1888 and commercial mining began following Albert Ellis’s 1900 phosphate discovery, Australia, Britain, and New Zealand jointly extracted deposits under post-WWI mandate until Japanese forces occupied the island in 1942 and deported two-thirds of surviving Nauruans to distant Chuuk (Truk) where hundreds perished.',
        },
        {
          period: '31 January 1968',
          title: 'Sovereignty & 1970s Phosphate Wealth Peak',
          summary:
            'Negotiated under founding President **Hammer DeRoburt**, Nauru achieved independence on 31 January 1968 and purchased full control of the phosphate industry in 1970—briefly lifting per-capita income to among the highest levels in the world.',
          keyFigure: 'Hammer DeRoburt',
        },
        {
          period: '1990s–Present',
          title: 'Ore Depletion, Maritime Licensing & Topside Rehabilitation',
          summary:
            'As accessible primary phosphate reserves neared exhaustion and poorly invested overseas trust holdings collapsed around 2000, Nauru pivoted toward pelagic tuna access licences, regional international processing agreements, and long-term efforts to reclaim mined interior limestone pinnacles.',
        },
      ],
      modernNation:
        'Contemporary Nauru remains an active voice across Pacific island forums, balancing small-state budgets while gradually restoring interior forest plots and building climate-resilient harbour infrastructure.',
      recap: [
        'Twelve ancestral tribes traditionally farmed inland milkfish ponds inside Buada Lagoon.',
        'Severe WWII occupation deported ~1,200 Nauruans to Truk before return on 31 January 1946.',
        'Independence (1968) and 1970 phosphate buyout brought fleeting extraordinary wealth before reserves waned.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "No Pacific island story warns more vividly about putting a nation's entire economic future into one non-renewable mine than Nauru!",
        },
        roots: {
          expression: 'curious',
          text: "Imagine sailors thousands of years ago releasing baby milkfish gently from coral tidepools right into landlocked Buada Lagoon—creating ancient freshwater aquaculture on a 21 km² rock!",
        },
        timeline: {
          expression: 'determined',
          text: "Every January 31st carries two deep meanings for Nauru: January 31, 1946 when WWII deportees returned home from Chuuk, and January 31, 1968 when Hammer DeRoburt raised the independent flag!",
        },
        modern: {
          expression: 'explaining',
          text: "Today scientists and island communities slowly crush mined coral limestone crevices and plant fertile soil back into Nauru's bare Topside interior.",
        },
        recap: {
          expression: 'happy',
          text: "Let's drive Nauru's 19-kilometre coastal ring road past Command Ridge and Buada Lagoon in Chapter 03!",
        },
      },
    },
    country: {
      intro:
        'Built like a single raised limestone bowl framed by sandy palm-fringed beaches and a narrow coastal terrace, Nauru has no navigable rivers, no sister islands, and roughly 19 km of total shoreline.',
      landscapeOverview:
        'Unlike low sunken lagoons, Nauru is a **makatea**—an uplifted coral limestone pedestal encircling a flat barren central plateau known locally as **Topside** pitted with tall jagged limestone pinnacles left between century-old phosphate excavations, peaking at **Command Ridge (71 m)** above verdant green **Buada Lagoon**.',
      climateAndEcosystems:
        'Tropical equatorial sun stays hot (~27–32 °C) year-round tempered by easterly breezes—though periodic *La Niña* shifts can bring severe multi-month dry spells making rooftop catchment and seawater desalination crucial.',
      features: [
        {
          name: 'Topside Limestone Pinnacle Plateau & Command Ridge',
          category: 'Landmark',
          coords: [166.917, -0.531],
          metric: '71 m (highest natural point in Nauru)',
          summary: 'Central raised makatea rock plateau dotted with dramatic white weathered coral pillars and WWII artillery sites.',
        },
        {
          name: 'Buada Lagoon',
          category: 'Lake',
          coords: [166.927, -0.539],
          metric: 'Only landlocked brackish basin on Nauru',
          summary: 'Sheltered palm-ringed depression nestled just southwest of the central mined plateau.',
        },
        {
          name: 'Anibare Bay Crescent Coast',
          category: 'Coast',
          coords: [166.951, -0.530],
          metric: 'Two-kilometre eastern coral reef crescent',
          summary: 'Windward turquoise bay flanked by weathered coastal coral stacks and white beach sand.',
        },
      ],
      majorCities: [
        { name: 'Yaren (De Facto Seat)', role: 'Parliament, Ministries & Airport Runway Precinct', coords: [166.9315, -0.5477] },
        { name: 'Aiwo', role: 'Western Phosphate Cantilever & Industrial Port', coords: [166.9130, -0.5335] },
        { name: 'Anabar / Meneng', role: 'Residential Coastal Districts Along Island Ring Road', coords: [166.9480, -0.5450] },
      ],
      recap: [
        'Nauru consists of one single raised coral-limestone island measuring only 21 km².',
        'Barren mined coral pillars on Topside contrast with palm greenery around inland Buada Lagoon.',
        'Island Highway rings virtually the entire habitable perimeter in ~19 kilometres.',
      ],
      krisCommentary: {
        intro: {
          expression: 'surprised',
          text: "Imagine circling an ENTIRE sovereign country in twenty minutes! Nauru's paved Island Ring Road loops cleanly all ~19 km around the coast past every coastal district!",
        },
        landscape: {
          expression: 'explaining',
          text: "Look inside Topside upland—tall spiky grey coral limestone spires resemble a stone forest after century-old shovels scooped away rich orange phosphate from every crevice between them.",
        },
        climate: {
          expression: 'curious',
          text: "Down near southwest Yaren, Parliament House sits right next to Nauru's international airport runway—literally steps from ocean spray on the coral reef edge!",
        },
        landmarks: {
          expression: 'happy',
          text: "Walking away from coastal salt breeze inland down into sheltered Buada Lagoon suddenly feels cooler beneath thick breadfruit canopies beside calm green water!",
        },
        recap: {
          expression: 'proud',
          text: "Wait until Chapter 04—Earth's smallest island country and the mystery of no official capital!",
        },
      },
    },
    didYouKnow: {
      intro:
        'Record-small sovereignty, no legal capital city, and distinctive island traditions highlight Nauru.',
      items: [
        {
          category: 'Geography',
          title: 'World’s Smallest Island Nation & Smallest Republic (21 km²)',
          detail:
            'Only Vatican City (0.44 km²) and Monaco (2.0 km²) occupy less surface area globally; inside Oceania, Nauru squeezes every school, hospital, port cantilever, and runway cleanly onto a single oval island.',
        },
        {
          category: 'Culture',
          title: 'No Designated Official Capital City',
          detail:
            'Constitutionally Nauru designates no formal capital city—leaving all fourteen administrative districts equal while Parliament House and ministries sit cleanly in southern **Yaren District** as the *de facto* seat.',
        },
        {
          category: 'Tradition',
          title: 'Taming Frigatebirds (*Itibwer*) & Nauruan Language Uniqueness',
          detail:
            'Traditional hunters caught wild black noddies and domesticated frigatebirds perched atop coastal wooden frames, while indigenous **Nauruan** stands as a distinct Micronesian language unrelated closely even to its closest Pacific neighbours.',
        },
      ],
      recap: [
        'At 21 km², Nauru is the smallest island republic on Earth.',
        'Yaren serves as the de facto government seat because Nauru defines zero formal capital city.',
        'Traditional frigatebird taming and unique Nauruan language reflect deep island heritage.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Ready for constitutional quirks and tiny-island geography in Chapter 04?",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Whenever trivia contests ask for capitals of every nation, Nauru catches players out—because Yaren is strictly a coastal administrative district, NOT an official capital city!",
        },
        discoveriesB: {
          expression: 'happy',
          text: "And at just 21 square kilometres total, the entire nation of Nauru would fit neatly three times inside Washington, D.C. or fifty times inside tiny Hong Kong!",
        },
        recap: {
          expression: 'proud',
          text: "Nauru stamped! Let's soar west to Palau's mushroom Rock Islands and golden stingless jellyfish next.",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "12-point equatorial star, Buada Lagoon, and Yaren ring road—Nauru is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Republic of Nauru Constitutional & Flag Overview', publisher: 'Government of Nauru / Nauru Information', url: 'https://www.nauru.gov.nr', year: '2024' },
    { title: 'Nauru Geography & History Reference', publisher: 'Pacific Islands Forum / Encyclopaedia Britannica', url: 'https://forumsec.org/nauru', year: '2024' },
    { title: 'Nauru Country Profile & Population', publisher: 'Nauru Bureau of Statistics / World Bank', url: 'https://www.worldbank.org/en/country/nauru', year: '2023' },
  ],
};
