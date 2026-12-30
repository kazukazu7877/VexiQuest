import type { CountryExpeditionDossier } from '../../../types/expedition';

export const GRENADA_DOSSIER: CountryExpeditionDossier = {
  code: 'gd',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Fragrant with nutmeg, cinnamon, and cocoa drifting down volcanic hillsides toward horseshoe **St. George’s Harbour**, Grenada is celebrated worldwide as the **Isle of Spice**.',
    locationExplanation:
      'Anchored at the southern end of the Windward Islands north of Trinidad and Tobago, the tri-island state comprises **Grenada** plus **Carriacou** and **Petite Martinique** in the southern Grenadines.',
    nationalHighlight:
      'Famous for its **nutmeg-pod national flag**, **Grand Etang** volcanic crater lake, the world’s **first underwater sculpture park** at Molinere Bay, and leading global nutmeg and mace production.',
    krisA1: {
      expression: 'friendly',
      text: "Welcome to Grenada—the Isle of Spice! Spot that yellow-and-red nutmeg pod tucked right inside the left green triangle of its vibrant 1974 flag!",
    },
    krisA2: {
      expression: 'explaining',
      text: "Look at the southern tip of the Windward Islands: main island Grenada anchors the south while Carriacou and Petite Martinique stretch northward into the Grenadines.",
    },
    krisA3: {
      expression: 'curious',
      text: "Crater lakes, chocolate estates, and coral-encrusted sculptures resting beneath clear Caribbean waves—ready for Chapter 01?",
    },
  },
  chapters: {
    flag: {
      intro:
        'Adopted on **7 February 1974**—Independence Day—and designed by Grenadian artist **Anthony C. George**, the 3:5 flag of Grenada bursts with warm spice colours, seven stars, and a split **nutmeg pod**.',
      adoptedDate: '7 February 1974',
      designerOrOrigin: 'Anthony C. George (Grenadian artist)',
      overview:
        'A red border bearing six five-pointed yellow stars (three top, three bottom) frames a rectangle divided diagonally into two yellow (top/bottom) and two green (hoist/fly) triangles, with a red central disc holding a seventh yellow star and a nutmeg pod in the hoist green triangle.',
      symbolsAndColors: [
        {
          name: 'Red Border & Central Disc',
          hex: '#CE1126',
          proportionNote: 'Outer frame and centred circle',
          officialMeaning:
            'Symbolises harmony, unity, and the courage and vitality of the Grenadian people.',
        },
        {
          name: 'Golden Yellow Triangles & Seven Stars',
          hex: '#FCD116',
          proportionNote: 'Top/bottom triangles and 7 stars',
          officialMeaning:
            'Yellow represents warm sunshine and friendliness; the **six border stars** honour Grenada’s six mainland parishes, while the **central star** honours the capital parish (Saint George) and Carriacou & Petite Martinique.',
        },
        {
          name: 'Lush Green Side Triangles',
          hex: '#007A5E',
          proportionNote: 'Hoist and fly triangles',
          officialMeaning:
            'Represents the island’s fertile volcanic soil and lush tropical vegetation.',
        },
      ],
      emblemNote:
        'Inside the left green triangle sits a golden-and-red **split nutmeg pod**—honouring Grenada’s signature spice crop and its historic nickname, the **Isle of Spice**.',
      evolution: [
        {
          era: '1875–1967',
          title: 'Colonial Grenada British Blue Ensign',
          summary:
            'Colonial vessels flew the British Blue Ensign carrying a circular badge depicting a sailing ship approaching St. George’s and the motto *Clarior e Tenebris*.',
          colors: ['#012169', '#C8102E', '#FFFFFF'],
          layout: 'canton',
        },
        {
          era: '1967–1974',
          title: 'Associated Statehood Tricolour with Nutmeg',
          summary:
            'During internal self-government, Grenada flew a horizontal blue-yellow-green tricolour with a nutmeg branch centred on white.',
          colors: ['#0072C6', '#FCD116', '#007A5E'],
          layout: 'horizontal',
        },
        {
          era: '1974–Present',
          title: 'Independent Flag of Grenada',
          summary:
            'Anthony C. George’s bold diagonal red-yellow-green banner with seven stars and the nutmeg pod debuted at independence on 7 February 1974.',
          colors: ['#CE1126', '#FCD116', '#007A5E'],
          layout: 'emblem',
        },
      ],
      recap: [
        'Designed by Anthony C. George and adopted at independence on 7 February 1974.',
        'Seven yellow stars represent Grenada’s parishes and island dependencies.',
        'The nutmeg pod in the hoist green triangle celebrates the Isle of Spice.',
      ],
      krisCommentary: {
        intro: {
          expression: 'happy',
          text: "How cool is this: Grenada literally put its most famous agricultural treasure—a split nutmeg pod—right onto its national flag!",
        },
        anatomy: {
          expression: 'explaining',
          text: "Count the stars carefully: three along the top red border, three along the bottom, and one larger star shining in the centre red disc.",
        },
        meanings: {
          expression: 'curious',
          text: "Notice how red wraps all the way around the outside like a protective frame of unity and courage.",
        },
        evolution: {
          expression: 'explaining',
          text: "Even before 1974, Grenada's temporary 1967 Associated Statehood flag featured a nutmeg branch—clearly no Grenadian flag feels complete without it!",
        },
        recap: {
          expression: 'determined',
          text: "Next stop Chapter 02: Kalinago Camajuya, Julien Fédon's rebellion, and 1974 independence.",
        },
      },
    },
    history: {
      intro:
        'Shaped by **Kalinago** defenders, French and British colonial rivalries, **Julien Fédon’s** 1795 anti-slavery uprising, **1974** independence, and **1983** political upheaval, Grenada’s history is deeply eventful.',
      ancientRoots:
        'Earlier **Arawak** settlements gave way to **Kalinago** navigators who called the island **Camajuya**; in **1650**, fierce Kalinago resistance culminated tragically at **Leapers’ Hill (Sauteurs)** in the north rather than surrendering to French forces.',
      milestones: [
        {
          period: '1763–1834',
          title: 'British Rule, Fédon’s Rebellion & Spice Transition',
          summary:
            'Ceded by France to Britain in **1763**, Grenada saw **Julien Fédon** lead a major 1795–1796 revolt of enslaved and free Black Grenadians; after **1834** emancipation, planters introduced **nutmeg** in **1843**, transforming the economy.',
          keyFigure: 'Julien Fédon',
        },
        {
          period: '1974',
          title: 'Independence Under Sir Eric Gairy',
          summary:
            'Grenada became an independent Commonwealth nation on **7 February 1974**, led by Prime Minister **Sir Eric Gairy**.',
        },
        {
          period: '1979–1983 & Present',
          title: 'Revolution, 1983 Intervention & Democratic Stability',
          summary:
            'Following **Maurice Bishop’s** 1979 socialist revolution and internal turmoil in **October 1983**, a US-Caribbean intervention restored constitutional elections in **1984**, ushering in decades of peaceful democracy.',
          keyFigure: 'Maurice Bishop',
        },
      ],
      modernNation:
        'Today Grenada thrives on organic cocoa and nutmeg exports, medical-university education (St. George’s University), yachting, and eco-cultural tourism.',
      recap: [
        'Indigenous Kalinago defenders fought French colonisation at Sauteurs (Leapers’ Hill) in 1650.',
        'Nutmeg trees introduced in 1843 earned Grenada its title as the Isle of Spice.',
        'Independence arrived on 7 February 1974, with constitutional democracy restored in 1984.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Why did nutmeg take over Grenada after 1843? Sugar prices were falling, and rich volcanic mountain soil turned out to be paradise for spice trees!",
        },
        roots: {
          expression: 'curious',
          text: "Northern town Sauteurs still remembers the 1650 Kalinago defenders who chose freedom over capture on its steep sea cliff.",
        },
        timeline: {
          expression: 'explaining',
          text: "In 1795, Julien Fédon nearly toppled British colonial rule on the island—inspiring generations of Grenadian freedom struggles.",
        },
        modern: {
          expression: 'happy',
          text: "Today, Grenada's spice cooperatives export whole nutmeg, lacy red mace, cinnamon, and single-origin dark chocolate bars worldwide.",
        },
        recap: {
          expression: 'determined',
          text: "Let's hike volcanic Grand Etang crater lake and dive Molinere Bay in Chapter 03.",
        },
      },
    },
    country: {
      intro:
        'Volcanic peaks draped in rainforest, crater lakes, and reef-ringed Grenadine cays define Grenada’s compact **344 km²** tri-island geography.',
      landscapeOverview:
        'A rugged volcanic ridge runs down central Grenada, peaking at **Mount Saint Catherine (840 m)** and cradling **Grand Etang Lake** inside an extinct crater. Along the southwest coast, horseshoe-shaped **St. George’s Harbour** is framed by pastel hillside homes and **Grand Anse Beach**, while **Carriacou** and **Petite Martinique** lie 35 km northeast.',
      climateAndEcosystems:
        'Tropical mountain rains nourish dense rainforests, Annandale waterfalls, and endemic **Grenada doves** (*Leptotila wellsi*), while clear coastal waters support coral reefs and sea-turtle nesting beaches like Levera.',
      features: [
        {
          name: 'Grand Etang Lake & Forest Reserve',
          category: 'Lake',
          coords: [-61.6967, 12.0972],
          metric: '530-m-high extinct volcanic crater lake',
          summary: 'Misty rainforest reserve surrounding a cobalt crater lake home to Mona monkeys and tropical birds.',
        },
        {
          name: 'Mount Saint Catherine',
          category: 'Mountain',
          coords: [-61.6750, 12.1619],
          metric: '840 m (highest peak in Grenada)',
          summary: 'Forested dormant stratovolcano flanked by hot springs and cascading rivers.',
        },
        {
          name: 'Molinere Underwater Sculpture Park',
          category: 'Coast',
          coords: [-61.7650, 12.0833],
          metric: 'World’s first underwater sculpture park (2006)',
          summary: 'Submerged concrete figures encrusted with living coral and sponges off Grenada’s west coast.',
        },
      ],
      majorCities: [
        { name: "St. George's", role: 'National Capital & Horseshoe Harbour', coords: [-61.7486, 12.0561] },
        { name: 'Gouyave', role: 'Western Fishing & Nutmeg Processing Town', coords: [-61.7294, 12.1647] },
        { name: 'Hillsborough', role: 'Main Port Town on Carriacou', coords: [-61.4556, 12.4828] },
      ],
      recap: [
        'Mount Saint Catherine (840 m) crowns volcanic Grenada beside Grand Etang crater lake.',
        'Carriacou and Petite Martinique form Grenada’s northern Grenadine islands.',
        'St. George’s wraps around a picturesque volcanic-crater harbour on the southwest coast.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Look at St. George's Harbour on a map—that curve is actually the rim of an ancient flooded volcanic crater!",
        },
        landscape: {
          expression: 'curious',
          text: "Up at Grand Etang, you stand beside a freshwater crater lake 530 metres above the sea surrounded by bamboo and tree ferns.",
        },
        climate: {
          expression: 'explaining',
          text: "Carriacou—called 'Isle of Reefs'—sits just north of Grenada and stays slightly drier, famed for traditional wooden boatbuilding.",
        },
        landmarks: {
          expression: 'happy',
          text: "Grand Anse Beach stretches over three kilometres of soft golden sand right south of St. George's.",
        },
        recap: {
          expression: 'proud',
          text: "Let's wrap up in Chapter 04 with underwater art reefs, two-in-one nutmeg spices, and Grenada's oil-down.",
        },
      },
    },
    didYouKnow: {
      intro:
        'A coral-covered gallery beneath the sea, a fruit that yields two distinct spices, and a bubbling national pot highlight Grenada.',
      items: [
        {
          category: 'Architecture',
          title: 'Molinere Bay Hosts the World’s First Underwater Sculpture Park',
          detail:
            'Created in **2006** by British sculptor **Jason deCaires Taylor** after Hurricane Ivan damaged nearby reefs, **Molinere Underwater Sculpture Park** features over 75 submerged pH-neutral sculptures—including the famous ring of children (*Vicissitudes*)—designed to grow living artificial coral reefs.',
        },
        {
          category: 'Food',
          title: 'One Nutmeg Fruit Produces Two Completely Different Spices',
          detail:
            'When a ripe yellow **nutmeg** pod splits open on the tree, the dark inner seed is **nutmeg**, while the bright crimson lacy web wrapped around it dries into **mace**—giving Grenada two prized culinary spices from one harvest.',
        },
        {
          category: 'Food',
          title: 'Oil Down Is Grenada’s One-Pot National Dish',
          detail:
            'Simmered outdoors over wood fires in a large pot, **oil down** layers breadfruit, salted meat or fish, callaloo greens, dumplings, turmeric, and rich **coconut milk** until every drop is absorbed.',
        },
      ],
      recap: [
        'Molinere Underwater Sculpture Park (2006) was the world’s first submerged art reef.',
        'One nutmeg fruit yields both nutmeg (the inner seed) and mace (the crimson outer aril).',
        'Breadfruit-and-coconut-milk oil down is Grenada’s beloved national dish.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Underwater statues growing real coral and a fruit that gives two spices at once—Chapter 04 is a treat.",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Snorkellers floating above Molinere Bay watch tropical parrotfish and sea fans colonising life-size underwater sculptures!",
        },
        discoveriesB: {
          expression: 'happy',
          text: "Visit Gouyave's Nutmeg Processing Station and you can smell warm nutmeg and mace drying on wooden trays across the whole street.",
        },
        recap: {
          expression: 'proud',
          text: "Grenada is stamped in MY ATLAS! Ready to sail northwest to historic Haiti?",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Nutmeg-pod banner, Grand Etang crater lake, and underwater sculptures—Grenada is stamped in MY ATLAS!",
  },
  sources: [
    {
      title: 'Grenada — National Symbols, Flag & Independence',
      publisher: 'Government of Grenada',
      url: 'https://www.gov.gd',
      year: '2024',
    },
    {
      title: 'Grenada Country Profile & Commonwealth Membership',
      publisher: 'Commonwealth Secretariat',
      url: 'https://thecommonwealth.org/our-member-countries/grenada',
      year: '2024',
    },
    {
      title: 'Grenada Country Overview & Economic Data',
      publisher: 'World Bank',
      url: 'https://www.worldbank.org/en/country/grenada',
      year: '2023',
    },
  ],
};
