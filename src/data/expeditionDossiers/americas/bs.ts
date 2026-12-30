import type { CountryExpeditionDossier } from '../../../types/expedition';

export const BAHAMAS_DOSSIER: CountryExpeditionDossier = {
  code: 'bs',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Strewn across 800 kilometres of crystal-clear Atlantic shallows just southeast of Florida, The Bahamas is an archipelago of more than 700 coral-limestone islands and 2,400 cays glowing in surreal shades of turquoise.',
    locationExplanation:
      'Positioned in the western Atlantic Ocean north of Cuba and Hispaniola and east of Florida, the Bahamian archipelago sits atop massive underwater carbonate banks rather than volcanic peaks.',
    nationalHighlight:
      'Home to **Dean’s Blue Hole** (202 m deep), the Lucayan Taíno heritage of **1492 Guanahani/San Salvador**, pink-sand **Harbour Island**, and Nassau’s exuberant **Junkanoo** street parades.',
    krisA1: {
      expression: 'friendly',
      text: "Welcome to The Bahamas! Look at those bright aquamarine stripes sandwiching warm gold with a sharp black triangle at the hoist—adopted at independence in July 1973.",
    },
    krisA2: {
      expression: 'explaining',
      text: "Notice how this archipelago stretches from Grand Bahama and Bimini near Florida all the way southeast to Great Inagua—700+ low limestone islands surrounded by shallow luminous banks.",
    },
    krisA3: {
      expression: 'curious',
      text: "A 202-metre underwater blue hole, rose-tinted coral beaches, and thunderous Junkanoo cowbells—ready for Chapter 01?",
    },
  },
  chapters: {
    flag: {
      intro:
        'Adopted on **10 July 1973**—the exact day The Bahamas became an independent Commonwealth realm—the 1:2 Bahamian flag pairs luminous sea-and-sun stripes with a black hoist triangle representing national unity.',
      adoptedDate: '10 July 1973',
      designerOrOrigin: 'Dr. Hervis Bain Jr. (composite national competition design)',
      overview:
        'Three equal horizontal stripes of aquamarine, gold, and aquamarine in 1:2 proportion, overlaid at the hoist by an equilateral black triangle pointing toward the fly.',
      symbolsAndColors: [
        {
          name: 'Aquamarine Outer Stripes',
          hex: '#00ABC9',
          proportionNote: 'Top and bottom horizontal thirds',
          officialMeaning:
            'Represents the surrounding luminous waters of the Bahamian archipelago and Atlantic Ocean.',
        },
        {
          name: 'Central Gold Stripe',
          hex: '#FAE042',
          proportionNote: 'Middle horizontal third',
          officialMeaning:
            'Symbolises the warm sunshine and golden sandy beaches—and the land’s natural resources—across the islands.',
        },
        {
          name: 'Black Hoist Triangle',
          hex: '#000000',
          proportionNote: 'Equilateral triangle at the staff edge',
          officialMeaning:
            'Represents the vigour, strength, and united resolve of the Bahamian people, pointing forward toward enterprise and development.',
        },
      ],
      evolution: [
        {
          era: '1869–1964',
          title: 'British Colony of the Bahama Islands Blue Ensign',
          summary:
            'Colonial vessels flew the British Blue Ensign carrying a circular badge depicting ships chasing pirates and the motto *Expulsis Piratis Restituta Commercia*.',
          colors: ['#012169', '#C8102E', '#FFFFFF'],
          layout: 'canton',
        },
        {
          era: '1964–1973',
          title: 'Self-Governing Crown Badge Ensign',
          summary:
            'During internal self-government, a revised colonial coat-of-arms badge appeared on the British Blue and Red Ensigns.',
          colors: ['#012169', '#FFFFFF', '#00ABC9'],
          layout: 'canton',
        },
        {
          era: '1973–Present',
          title: 'Independent Flag of The Bahamas',
          summary:
            'Raised at midnight on 10 July 1973 at Clifford Park in Nassau, replacing colonial ensigns with aquamarine, gold, and black.',
          colors: ['#00ABC9', '#FAE042', '#000000'],
          layout: 'horizontal',
        },
      ],
      recap: [
        'Adopted on 10 July 1973 when The Bahamas gained independence.',
        'Aquamarine stripes frame gold for sea, sun, and sandy islands.',
        'The black equilateral triangle at the hoist symbolises the strength and unity of the people.',
      ],
      krisCommentary: {
        intro: {
          expression: 'happy',
          text: "Look at that electric aquamarine blue—you can actually see that exact shade from an airplane window over the Exuma Cays!",
        },
        anatomy: {
          expression: 'explaining',
          text: "Keep the proportions crisp: 1:2 width, three equal horizontal bands, and a black equilateral triangle anchored cleanly at the hoist.",
        },
        meanings: {
          expression: 'curious',
          text: "People sometimes wonder why the triangle points right: it represents the nation's determination pressing forward into the future.",
        },
        evolution: {
          expression: 'explaining',
          text: "Old colonial badges even referenced driving out 18th-century pirates like Blackbeard before independence brought this clean modern geometry.",
        },
        recap: {
          expression: 'determined',
          text: "Now let's dive into Lucayan history, 1492 landfall, and 1973 independence in Chapter 02.",
        },
      },
    },
    history: {
      intro:
        'Shaped by **Lucayan Taíno** seafarers, Christopher Columbus’s **1492** Atlantic landfall, maritime privateering, African-descended emancipation, and peaceful **1973** independence, The Bahamas bridges Atlantic and Caribbean history.',
      ancientRoots:
        'Beginning around 600–800 CE, **Lucayan** (Arawak/Taíno) navigators settled the islands, fishing conch and reef fish and naming the shallow waters *Baja Mar* ("shallow sea" in later Spanish adaptation) and **Guanahani** (San Salvador).',
      milestones: [
        {
          period: '1492–1718',
          title: 'Guanahani Landfall & Era of Nassau Privateers',
          summary:
            'On **12 October 1492**, Columbus made first Americas landfall on **Guanahani** (modern San Salvador); tragic enslavement devastated the Lucayan population, and by the early 1700s Nassau briefly became a notorious pirate republic before Britain restored royal control in **1718**.',
          keyFigure: 'Woodes Rogers (Royal Governor, 1718)',
        },
        {
          period: '1783–1838',
          title: 'Loyalist Planters & Abolition of Slavery',
          summary:
            'After the American Revolution, British Loyalists and enslaved Africans arrived—doubling the population—until Britain’s **1834** Emancipation Act (full freedom in **1838**) reshaped island communities.',
        },
        {
          period: '1967–1973 & Present',
          title: 'Majority Rule & Independence',
          summary:
            'Following Majority Rule in **1967** under **Sir Lynden Pindling**, The Bahamas achieved full independence on **10 July 1973** as a sovereign Commonwealth realm.',
          keyFigure: 'Sir Lynden Pindling',
        },
      ],
      modernNation:
        'Modern Bahamas thrives as a global marine-tourism destination, maritime ship-registry hub, and international financial centre while investing in coral-reef and blue-carbon conservation.',
      recap: [
        'Lucayan Taíno navigators settled the islands centuries before 1492.',
        'San Salvador (Guanahani) marks Columbus’s first documented 1492 Americas landfall.',
        'Majority Rule (1967) paved the way for peaceful independence on 10 July 1973.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Even the name 'Bahamas' echoes Spanish *Baja Mar*—meaning 'shallow sea'—for the vast turquoise banks beneath the islands.",
        },
        roots: {
          expression: 'curious',
          text: "Lucayan artisans crafted smooth stone tools and carved wooden ceremonial stools called *duhos* long before 1492.",
        },
        timeline: {
          expression: 'surprised',
          text: "For a brief spell around 1715, Nassau had more pirates than Crown officials—until Governor Woodes Rogers arrived with royal pardons and warships!",
        },
        modern: {
          expression: 'happy',
          text: "Sir Lynden Pindling guided the transition to 1967 Majority Rule and 1973 independence peacefully through constitutional talks.",
        },
        recap: {
          expression: 'determined',
          text: "Ready for Chapter 03? Let's explore Exuma Cays, pink-sand beaches, and Dean's Blue Hole.",
        },
      },
    },
    country: {
      intro:
        'Unlike mountainous volcanic islands farther south, The Bahamas consists entirely of **low-lying coral limestone** platforms rising gently above vast shallow carbonate sandbars.',
      landscapeOverview:
        'Over **700 islands** (roughly 30 inhabited) and **2,400 cays** arc northwest–southeast across the Great and Little Bahama Banks. The highest natural point—**Mount Alvernia** on Cat Island—reaches just **63 metres**, while underwater sinkholes called **blue holes** plunge hundreds of metres straight down.',
      climateAndEcosystems:
        'Warm Gulf Stream currents sustain vibrant coral reefs, mangrove nurseries, wild Bahamian iguanas, and Great Inagua’s massive flocks of West Indian flamingos.',
      features: [
        {
          name: "Dean's Blue Hole (Long Island)",
          category: 'Lake',
          coords: [-75.0086, 23.1061],
          metric: '202 m deep (world’s deepest saltwater blue hole)',
          summary: 'A sapphire-dark marine sinkhole plunging steeply inside a calm horseshoe cove on Long Island.',
        },
        {
          name: 'Exuma Cays Land & Sea Park',
          category: 'National Park',
          coords: [-76.5833, 24.4667],
          metric: '456 km² protected marine reserve (est. 1958)',
          summary: 'Chain of 365 sunlit cays, tidal sandbars, and no-take coral reefs shielding queen conch and sea turtles.',
        },
        {
          name: 'Harbour Island Pink Sands',
          category: 'Coast',
          coords: [-76.6333, 25.5000],
          metric: '5-km rose-tinted coral beach',
          summary: 'Microscopic reddish shells of *Foraminifera* blend with crushed white coral to tint the shoreline soft pink.',
        },
      ],
      majorCities: [
        { name: 'Nassau', role: 'National Capital on New Providence Island', coords: [-77.3554, 25.0443] },
        { name: 'Freeport', role: 'Grand Bahama Maritime & Industrial Hub', coords: [-78.6967, 26.5285] },
        { name: 'Marsh Harbour', role: 'Abaco Islands Boating & Supply Centre', coords: [-77.0636, 26.5412] },
      ],
      recap: [
        'Over 700 limestone islands and 2,400 cays sit atop shallow turquoise Bahama Banks.',
        'Mount Alvernia on Cat Island (63 m) is the highest point, yet Dean’s Blue Hole drops 202 m deep.',
        'Nassau on New Providence Island hosts most of the nation’s population and government.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "From space, The Bahamas looks like glowing neon-blue paint brushed across the dark Atlantic—all thanks to shallow white limestone sandbars!",
        },
        landscape: {
          expression: 'surprised',
          text: "Imagine a country whose tallest hill is 63 metres high, yet right offshore Dean's Blue Hole drops 202 metres straight into the seabed!",
        },
        climate: {
          expression: 'curious',
          text: "Great Inagua in the far south shelters tens of thousands of bright pink West Indian flamingos—the national bird of The Bahamas.",
        },
        landmarks: {
          expression: 'happy',
          text: "Harbour Island's pink sand gets its blush tint naturally from tiny red-shelled marine organisms washing onto white coral grains.",
        },
        recap: {
          expression: 'proud',
          text: "Let's wrap up in Chapter 04 with Junkanoo street parades, underwater blue holes, and pink-sand science.",
        },
      },
    },
    didYouKnow: {
      intro:
        'Rhythmic midnight parades, record-setting marine sinkholes, and naturally rose-tinted beaches showcase Bahamian wonder.',
      items: [
        {
          category: 'Culture',
          title: 'Junkanoo’s Thunderous Boxing Day & New Year’s Parades',
          detail:
            'Every **26 December** and **1 January** before dawn, Nassau’s Bay Street erupts with **Junkanoo**—elaborate hand-pasted crepe-paper costumes, goatskin *goombay* drums, brass horns, and cowbells rooted in West African and enslaved-era holiday traditions.',
        },
        {
          category: 'Geography',
          title: 'Dean’s Blue Hole Plunges 202 Metres Beneath a Calm Cove',
          detail:
            'Formed during Ice Age low sea levels when rainwater dissolved limestone caverns, **Dean’s Blue Hole** on Long Island drops **202 metres**—making it one of the deepest known marine blue holes on Earth.',
        },
        {
          category: 'Nature',
          title: 'Why Harbour Island’s Sand Glows Pink',
          detail:
            'Tiny single-celled marine organisms called **Foraminifera** grow bright pink-red shells on nearby coral reefs; after they die, wave action grinds and mixes them into Harbour Island’s white coral sand.',
        },
      ],
      recap: [
        'Junkanoo fills Nassau’s streets on Boxing Day and New Year’s Day with handmade costumes and goombay drums.',
        'Dean’s Blue Hole on Long Island reaches 202 metres deep.',
        'Microscopic pink Foraminifera shells give Harbour Island’s beach its rosy colour.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Pre-dawn parades, 200-metre ocean sinkholes, and pink sand—Chapter 04 is pure Bahamian magic.",
        },
        discoveriesA: {
          expression: 'happy',
          text: "Junkanoo troupes spend months crafting towering feathered-and-crepe sculptures in secret workshops before marching through Nassau at 2 a.m.!",
        },
        discoveriesB: {
          expression: 'curious',
          text: "Standing in ankle-deep water at Dean's Blue Hole, you can watch the seafloor suddenly vanish into deep sapphire blue just a few metres offshore.",
        },
        recap: {
          expression: 'proud',
          text: "The Bahamas is stamped in MY ATLAS! Ready to sail southeast to coral-limestone Barbados?",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Aquamarine cays, Dean's Blue Hole, and Junkanoo rhythms—The Bahamas is stamped in MY ATLAS!",
  },
  sources: [
    {
      title: 'The Bahamas National Flag & Independence Symbols',
      publisher: 'Government of The Bahamas',
      url: 'https://www.bahamas.gov.bs',
      year: '2024',
    },
    {
      title: 'Exuma Cays Land and Sea Park & Marine Conservation',
      publisher: 'Bahamas National Trust',
      url: 'https://bnt.bs',
      year: '2024',
    },
    {
      title: 'The Bahamas Country Overview & Economic Data',
      publisher: 'World Bank',
      url: 'https://www.worldbank.org/en/country/bahamas',
      year: '2023',
    },
  ],
};
