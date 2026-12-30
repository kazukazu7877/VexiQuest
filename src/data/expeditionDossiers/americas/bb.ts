import type { CountryExpeditionDossier } from '../../../types/expedition';

export const BARBADOS_DOSSIER: CountryExpeditionDossier = {
  code: 'bb',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Anchored slightly east of the main Lesser Antilles arc in the open Atlantic Ocean, Barbados is a breezy coral-limestone island famed for Georgian Bridgetown, cricket legends, and vibrant music.',
    locationExplanation:
      'Situated in the southeastern Caribbean about 160 km east of Saint Vincent and the Grenadines, Barbados sits on a raised accretionary prism—making it geologically distinct from its volcanic neighbours.',
    nationalHighlight:
      'Distinguished by its **broken trident** flag adopted in **1966**, **Historic Bridgetown and its Garrison** UNESCO World Heritage Site, **Harrison’s Cave** limestone caverns, and **2021** transition to a parliamentary republic.',
    krisA1: {
      expression: 'friendly',
      text: "Welcome to Barbados! Look closely at that black trident head centred on the gold band—its shaft is intentionally broken to symbolise breaking cleanly with colonial rule!",
    },
    krisA2: {
      expression: 'explaining',
      text: "Notice how Barbados sits slightly out in the Atlantic east of Saint Lucia and Saint Vincent—a terraced coral-limestone island rather than a steep volcanic cone.",
    },
    krisA3: {
      expression: 'curious',
      text: "Crystal-filled limestone caves, flying-fish traditions, and a 2021 republic milestone—shall we dive into Chapter 01?",
    },
  },
  chapters: {
    flag: {
      intro:
        'Adopted at independence on **30 November 1966**, the 2:3 Barbadian flag was designed by art teacher **Grantley W. Prescod**, chosen from over 1,000 competition entries for its crisp maritime and historical symbolism.',
      adoptedDate: '30 November 1966',
      designerOrOrigin: 'Grantley W. Prescod (Barbadian art educator)',
      overview:
        'Three equal vertical bands of ultramarine blue, gold, and ultramarine blue, with a black broken trident head centred in the gold stripe.',
      symbolsAndColors: [
        {
          name: 'Ultramarine Blue Outer Bands',
          hex: '#00267F',
          proportionNote: 'Left and right vertical thirds',
          officialMeaning:
            'Represents the surrounding Atlantic Ocean and the clear sky above Barbados.',
        },
        {
          name: 'Central Gold Band',
          hex: '#FFC726',
          proportionNote: 'Middle vertical third',
          officialMeaning:
            'Symbolises the golden sandy beaches encircling the island.',
        },
        {
          name: 'Black Broken Trident Head',
          hex: '#000000',
          proportionNote: 'Centred in the gold stripe',
          officialMeaning:
            'Recalls Neptune’s trident from the colonial badge, deliberately broken from its staff to mark the break with colonial rule; its three points represent democracy’s pillars—government of, for, and by the people.',
        },
      ],
      emblemNote:
        'In Barbados, the flag is affectionately nicknamed **The Broken Trident**, and Grantley Prescod also carefully omitted the trident shaft so the design remains bold and unmistakable from afar.',
      evolution: [
        {
          era: '1870–1966',
          title: 'Colony of Barbados British Blue Ensign',
          summary:
            'Colonial Barbados flew the British Blue Ensign defaced with a circular badge showing Britannia riding two sea-horses holding an unbroken trident.',
          colors: ['#012169', '#C8102E', '#FFFFFF'],
          layout: 'canton',
        },
        {
          era: '1958–1962',
          title: 'West Indies Federation Sun-and-Waves Flag',
          summary:
            'As a founding member of the short-lived West Indies Federation, Barbados also flew the federation’s blue-and-white wavy-stripe banner with a golden sun.',
          colors: ['#00267F', '#FFFFFF', '#FFC726'],
          layout: 'horizontal',
        },
        {
          era: '1966–Present',
          title: 'National Flag of Barbados ("The Broken Trident")',
          summary:
            'Raised on 30 November 1966 at the Garrison Savannah, Grantley Prescod’s ultramarine-gold-ultramarine flag remains unchanged through the 2021 republic transition.',
          colors: ['#00267F', '#FFC726', '#000000'],
          layout: 'vertical',
        },
      ],
      recap: [
        'Designed by Grantley W. Prescod and adopted on 30 November 1966.',
        'Ultramarine stands for sea and sky; gold represents Barbados’s sandy beaches.',
        'The black trident head is intentionally broken to signify independence and democratic pillars.',
      ],
      krisCommentary: {
        intro: {
          expression: 'surprised',
          text: "What a brilliant design twist—taking a symbol from the old colonial seal and snapping off the handle to declare a brand-new chapter!",
        },
        anatomy: {
          expression: 'explaining',
          text: "Spot the 2:3 vertical triband: two deep ultramarine flanks framing bright gold, with the three-pronged black trident head centred cleanly.",
        },
        meanings: {
          expression: 'curious',
          text: "Those three sharp prongs aren't just for the sea god Neptune—Barbadians also connect them to government of, for, and by the people.",
        },
        evolution: {
          expression: 'explaining',
          text: "Notice how Barbados kept this exact 1966 flag when it became a parliamentary republic in 2021—some symbols are simply timeless.",
        },
        recap: {
          expression: 'determined',
          text: "Next stop Chapter 02: indigenous Ichirouganaim, sugar-and-rum history, and the 2021 Republic.",
        },
      },
    },
    history: {
      intro:
        'From **Arawak** and **Kalinago** settlements to one of England’s earliest Caribbean sugar colonies, **1966** independence, and the **2021** transition to a republic, Barbados carries a remarkably influential island story.',
      ancientRoots:
        'Indigenous **Arawak** communities arrived by canoe around 400 CE, calling the island **Ichirouganaim** ("red land with white teeth" for its reefs), later followed by **Kalinago** seafarers before Portuguese mariners named it *Os Barbados* ("the bearded ones") after hanging fig-tree roots.',
      milestones: [
        {
          period: '1627–1834',
          title: 'English Settlement, Sugar Revolution & Enslavement',
          summary:
            'English colonists landed at Holetown in **1627** and established **Parliament in 1639** (the third oldest in the Commonwealth); by the 1640s, sugar cane and enslaved African labour turned Barbados into a brutally wealthy plantation society.',
          keyFigure: 'Bussa (leader of the 1816 emancipation rebellion)',
        },
        {
          period: '1937–1966',
          title: 'Democratic Reform & Independence',
          summary:
            'Labour protests in **1937** led to universal adult suffrage (**1951**) and full independence on **30 November 1966** under Father of Independence **Errol Barrow**.',
          keyFigure: 'Right Excellent Errol Walton Barrow',
        },
        {
          period: '2021–Present',
          title: 'Parliamentary Republic Transition',
          summary:
            'On **30 November 2021**, Barbados removed the British monarch as head of state and inaugurated **Dame Sandra Mason** as its first President while remaining in the Commonwealth.',
        },
      ],
      modernNation:
        'Modern Barbados pairs high literacy and strong healthcare with sustainable tourism, international business, renewable-energy goals, and global leadership on climate finance (the Bridgetown Initiative).',
      recap: [
        'Indigenous Arawak people called Barbados Ichirouganaim centuries before 1627.',
        'Parliament dates to 1639, while Errol Barrow led the island to independence in 1966.',
        'On 30 November 2021, Barbados became a parliamentary republic within the Commonwealth.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Why 'Barbados'? Portuguese sailors spotted bearded fig trees hanging down along the coast and called the place *Os Barbados*!",
        },
        roots: {
          expression: 'curious',
          text: "In 1816, an enslaved ranger named Bussa led a major uprising for freedom—honoured today as one of Barbados's National Heroes.",
        },
        timeline: {
          expression: 'explaining',
          text: "Errol Barrow became Barbados's first Prime Minister in 1966 and championed free secondary education for every child on the island.",
        },
        modern: {
          expression: 'happy',
          text: "In November 2021, Barbados celebrated becoming a republic on the exact 55th anniversary of its 1966 independence.",
        },
        recap: {
          expression: 'determined',
          text: "Let's explore coral terraces, Harrison's Cave, and pounding Atlantic surf at Bathsheba in Chapter 03.",
        },
      },
    },
    country: {
      intro:
        'Unlike steep volcanic peaks across the Windward Islands, Barbados is a **coral-capped limestone island** rising in gentle stepped terraces toward **Mount Hillaby**.',
      landscapeOverview:
        'Roughly 85% of the island is covered by porous **coral limestone**, allowing rainwater to carve underground rivers and caverns like **Harrison’s Cave**. Only the rugged northeastern **Scotland District** exposes older sedimentary clay and sandstone ridges culminating at **Mount Hillaby (340 m)**.',
      climateAndEcosystems:
        'Cooling northeast trade winds temper the tropical climate year-round, creating calm turquoise Caribbean swimming bays along the west coast and dramatic Atlantic reef swells on the east.',
      features: [
        {
          name: 'Historic Bridgetown and its Garrison',
          category: 'Landmark',
          coords: [-59.6132, 13.0969],
          metric: 'UNESCO World Heritage Site (17th–19th century)',
          summary: 'Serpentine colonial street layout, Careenage harbour, and historic brick military barracks.',
        },
        {
          name: "Harrison's Cave",
          category: 'Landmark',
          coords: [-59.5750, 13.1833],
          metric: '2.3-km crystallised limestone cavern system',
          summary: 'Subterranean stream-carved galleries filled with stalactites, stalagmites, and emerald pools.',
        },
        {
          name: 'Bathsheba & Soup Bowl Coast',
          category: 'Coast',
          coords: [-59.5244, 13.2133],
          metric: 'Atlantic mushroom-shaped coral boulders',
          summary: 'Dramatic east-coast surf break dotted with undercut limestone sea stacks.',
        },
      ],
      majorCities: [
        { name: 'Bridgetown', role: 'National Capital & Historic Port', coords: [-59.6132, 13.0969] },
        { name: 'Speightstown', role: 'Historic Northern Coastal Town', coords: [-59.6431, 13.2507] },
        { name: 'Oistins', role: 'Southern Fishing Harbour & Market Hub', coords: [-59.5333, 13.0667] },
      ],
      recap: [
        'Barbados is mostly porous coral limestone rather than volcanic rock.',
        'Mount Hillaby (340 m) overlooks the rugged northeastern Scotland District.',
        'Calm Caribbean bays line the west coast while Atlantic waves pound Bathsheba in the east.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Look at the contrast between Barbados's two coasts: glassy calm water on the west, roaring white Atlantic surf on the east!",
        },
        landscape: {
          expression: 'curious',
          text: "Because coral limestone acts like a giant natural sponge, rainwater sinks underground to carve crystal-lined caverns like Harrison's Cave.",
        },
        climate: {
          expression: 'explaining',
          text: "Constant Atlantic breezes keep Barbados noticeably cooler and less humid than many inland tropical valleys.",
        },
        landmarks: {
          expression: 'happy',
          text: "At Bathsheba, giant mushroom-shaped coral boulders sit right in the surf—carved narrow at their bases by centuries of Atlantic tides.",
        },
        recap: {
          expression: 'proud',
          text: "Now step into Chapter 04 for flying fish, historic rum craft, and global music star Rihanna.",
        },
      },
    },
    didYouKnow: {
      intro:
        'Historic sugar-cane distillation, national culinary pride, and world-famous pop and cricket icons shine across Barbados.',
      items: [
        {
          category: 'Food',
          title: 'Mount Gay (1703) Claims the World’s Oldest Commercial Rum Deed',
          detail:
            'A surviving **1703** property deed in St. Lucy records rum distillation at **Mount Gay**, making Barbados widely recognised as the birthplace of commercial rum—crafted from molasses fermented with coral-filtered spring water.',
        },
        {
          category: 'Food',
          title: 'Cou-Cou and Flying Fish Is the National Dish',
          detail:
            'Steamed or fried **flying fish** (which glide above Atlantic waves on wing-like pectoral fins) served over savoury cornmeal-and-okra **cou-cou** with spicy Bajan seasoning celebrates the island’s fishing heritage.',
        },
        {
          category: 'Culture',
          title: 'From Bridgetown Streets to National Hero Rihanna & Cricket Legends',
          detail:
            'Barbados has produced global cricket icon **Sir Garfield Sobers** and music/entrepreneurship superstar **Rihanna** (Robyn Rihanna Fenty), named a **National Hero of Barbados** at the 2021 republic inauguration.',
        },
      ],
      recap: [
        'A 1703 deed at Mount Gay marks Barbados as the cradle of commercial rum.',
        'Cou-cou and flying fish pairs cornmeal-okra pudding with local Atlantic flying fish.',
        'Sir Garfield Sobers and National Hero Rihanna carry Bajan culture worldwide.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Gliding fish, 320-year-old rum deeds, and a pop superstar named National Hero—Chapter 04 has range!",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Flying fish really can launch themselves out of ocean swells and glide dozens of metres on wide fins to escape predators.",
        },
        discoveriesB: {
          expression: 'happy',
          text: "And at Kensington Oval in Bridgetown, cricket is practically woven into everyday life—Barbados has produced more West Indies greats per capita than almost anywhere!",
        },
        recap: {
          expression: 'proud',
          text: "Barbados is stamped in MY ATLAS. Next, let's cross the Caribbean Sea to Central America's Belize Barrier Reef!",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "The Broken Trident, Harrison's Cave, and 1703 Mount Gay heritage—Barbados is stamped in MY ATLAS!",
  },
  sources: [
    {
      title: 'Historic Bridgetown and its Garrison',
      publisher: 'UNESCO World Heritage Centre',
      url: 'https://whc.unesco.org/en/list/1376',
      year: '2024',
    },
    {
      title: 'National Symbols, Broken Trident & Republic of Barbados',
      publisher: 'Government Information Service Barbados',
      url: 'https://gisbarbados.gov.bs',
      year: '2024',
    },
    {
      title: 'Barbados Overview & Development Indicators',
      publisher: 'World Bank',
      url: 'https://www.worldbank.org/en/country/barbados',
      year: '2023',
    },
  ],
};
