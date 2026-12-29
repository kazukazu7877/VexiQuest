import type { CountryExpeditionDossier } from '../../../types/expedition';

export const LIBERIA_DOSSIER: CountryExpeditionDossier = {
  code: 'lr',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Founded by freed African Americans alongside indigenous coastal peoples and guarding West Africa’s largest surviving block of Upper Guinean rainforest, Liberia stands as Africa’s oldest modern republic.',
    locationExplanation:
      'Facing the North Atlantic Ocean along the Pepper Coast, Liberia borders Sierra Leone to the northwest, Guinea to the north, and Côte d’Ivoire to the east.',
    nationalHighlight:
      'Liberia’s **1847 independence**, **Ellen Johnson Sirleaf’s** historic presidency, and **Sapo National Park’s** endangered pygmy hippos define the nation.',
    krisA1: {
      expression: 'friendly',
      text: "Hello from Monrovia! Look closely at Liberia's crisp 10:19 banner—red and white stripes with one bold white star shining out of a deep blue canton!",
    },
    krisA2: {
      expression: 'explaining',
      text: "Count the stripes carefully: **eleven stripes**, not thirteen! Each stripe honours one of the eleven signers of Liberia's 1847 Declaration of Independence.",
    },
    krisA3: {
      expression: 'curious',
      text: "From Africa's first elected female head of state to elusive forest pygmy hippos and giant cargo ships flying the Lone Star—shall we explore Liberia?",
    },
  },
  chapters: {
    flag: {
      intro:
        'Unfurled on **24 August 1847**—celebrated annually as **Flag Day**—Liberia’s "Lone Star" banner was sewn by seven Liberian women led by **Susannah Lewis** in Monrovia.',
      adoptedDate: '24 August 1847',
      designerOrOrigin: 'Committee of seven Liberian women led by Susannah Elizabeth Lewis (1847), modelled after the U.S. flag',
      overview:
        'Eleven equal alternating horizontal stripes—six crimson red and five white—in 10:19 proportions, with a square deep-blue canton spanning five stripes at the upper hoist bearing a single large five-pointed white star.',
      symbolsAndColors: [
        {
          name: 'Eleven Red & White Stripes',
          hex: '#BF0A30',
          proportionNote: '6 red and 5 white alternating stripes',
          officialMeaning:
            'Each of the eleven stripes honours one of the eleven signers of Liberia’s 1847 Declaration of Independence; red represents courage and valour.',
        },
        {
          name: 'White Stripes & Star',
          hex: '#FFFFFF',
          proportionNote: '5 horizontal stripes and large centred canton star',
          officialMeaning:
            'White represents moral excellence and purity, while the single five-pointed star shines as the lone independent modern republic on the continent at the time of adoption.',
        },
        {
          name: 'Deep Blue Canton',
          hex: '#002868',
          proportionNote: 'Upper-left square spanning 5 stripes high',
          officialMeaning:
            'Symbolises the African continent, within which the newly founded republic of Liberia shone like a bright star.',
        },
      ],
      evolution: [
        {
          era: '1827–1847',
          title: 'Colony of Liberia Cross Flag',
          summary:
            'Before full independence, the American Colonization Society’s settlement flew red-and-white stripes with a white cross (instead of a star) in the blue canton.',
          colors: ['#BF0A30', '#FFFFFF', '#002868'],
          layout: 'canton',
        },
        {
          era: '1847–Present',
          title: 'The Lone Star Flag of Liberia',
          summary:
            'Adopted on 24 August 1847 as Liberia proclaimed Africa’s first modern republic, replacing the canton cross with a single five-pointed white star.',
          colors: ['#BF0A30', '#FFFFFF', '#002868'],
          layout: 'canton',
        },
      ],
      recap: [
        'Adopted on 24 August 1847—a public holiday marked every year as National Flag Day.',
        'Eleven alternating red-and-white stripes honour the eleven signers of the Declaration of Independence.',
        'The lone white star in the blue square symbolised the continent’s sole sovereign modern republic in 1847.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Don't mistake this for the U.S. banner at a glance! Count **11 stripes** and **one giant white star**—and remember the blue canton represents Africa itself.",
        },
        anatomy: {
          expression: 'curious',
          text: "Check the precise **10:19 proportions**: the blue square sits exactly five stripes tall, resting squarely upon the sixth red stripe.",
        },
        meanings: {
          expression: 'happy',
          text: "Seven talented women in Monrovia led by **Susannah Lewis** hand-stitched the very first Lone Star flag just weeks after independence in July 1847!",
        },
        evolution: {
          expression: 'explaining',
          text: "Before 1847, the settlement flag actually had a white cross inside the blue canton—switching to a single star signalled full sovereign republic status.",
        },
        recap: {
          expression: 'determined',
          text: "Onward to Chapter 02—step into 1822 Providence Island, 1847 independence, and modern democratic recovery.",
        },
      },
    },
    history: {
      intro:
        'Shaped by sixteen indigenous peoples—including **Kpelle**, **Bassa**, **Kru**, and **Vai** communities—alongside freed African Americans arriving from **1822**, Liberia declared independence on **26 July 1847** and rebuilt a peaceful democracy after years of civil war.',
      ancientRoots:
        'Long before European caravels dubbed the shore the "Grain Coast" for spicy *melegueta* pepper, Mandé, Mel, and Kwa-speaking societies farmed upland rice, smelted iron, and developed the indigenous **Vai syllabary** writing system around 1833.',
      milestones: [
        {
          period: '1822–1847',
          title: 'Settlement & Africa’s Oldest Modern Republic',
          summary:
            'Freed Black settlers sponsored by the American Colonization Society established **Monrovia** (named after U.S. President James Monroe) in 1822; on **26 July 1847**, Liberia declared independence with **Joseph Jenkins Roberts** elected first president.',
          keyFigure: 'Joseph Jenkins Roberts',
        },
        {
          period: '1989–2003',
          title: 'Civil Wars & Women’s Peace Movement',
          summary:
            'Following a 1980 military coup and devastating civil conflicts from 1989 to 2003, grassroots Christian and Muslim women led by **Leymah Gbowee** helped pressure warring factions into the **2003 Accra Peace Agreement**.',
          keyFigure: 'Leymah Gbowee',
        },
        {
          period: '2006–Present',
          title: 'Historic Democratic Milestones',
          summary:
            'Elected in 2005 and inaugurated in **January 2006**, **Ellen Johnson Sirleaf** became Africa’s first elected female president and shared the 2011 Nobel Peace Prize; peaceful handovers continued with **George Weah** (2018) and **Joseph Boakai** (2024).',
          keyFigure: 'Ellen Johnson Sirleaf',
        },
      ],
      modernNation:
        'Rebuilding roads, ports, and schools after civil war and the 2014–2016 Ebola outbreak, Liberia balances rubber, iron ore, and maritime registry revenues with forest conservation and democratic renewal.',
      recap: [
        'Liberia declared independence on 26 July 1847 under first president Joseph Jenkins Roberts.',
        'Women peace activists helped end 14 years of civil war in 2003.',
        'Ellen Johnson Sirleaf became Africa’s first elected female head of state in 2006.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Together with Ethiopia, Liberia stood as one of the only two countries on the African continent never carved into a European colony during the 1880s Scramble for Africa.",
        },
        roots: {
          expression: 'curious',
          text: "Around 1833 in northwestern Liberia, scholar **Momolu Duwalu Bukele** invented the **Vai script**—a full phonetic syllabary still studied by linguists worldwide.",
        },
        timeline: {
          expression: 'surprised',
          text: "In 2003, thousands of Liberian women dressed in white sat peacefully outside peace talks in Ghana—linking arms to refuse exit until leaders signed a truce!",
        },
        modern: {
          expression: 'happy',
          text: "Football fans also know former president **George Weah**—to this day the only African player ever to win the prestigious **Ballon d'Or**!",
        },
        recap: {
          expression: 'determined',
          text: "Now let's head into Chapter 03—explore misty Mount Wuteve, wide Saint Paul rivers, and the green canopy of Sapo National Park.",
        },
      },
    },
    country: {
      intro:
        'Stepping up from sandy Atlantic surf and mangrove lagoons across rolling rubber-lined hills to misty Nimba and Wologizi highlands, Liberia holds West Africa’s richest unbroken stretch of Upper Guinean rainforest.',
      landscapeOverview:
        'A flat, lagoon-fringed coastal belt gives way to undulating rainforest plateaus crossed by parallel rivers—the **Mano**, **Lofa**, **Saint Paul**, **Saint John**, and **Cestos**—rising toward **Mount Wuteve (1,440 m)** in the northern Wologizi Range.',
      climateAndEcosystems:
        'Abundant May–October Atlantic rains turn coastal Liberia into one of the wettest spots in Africa, sustaining towering *ceiba* and ironwood trees home to **pygmy hippos**, **forest elephants**, **Diana monkeys**, and **zebra duikers**.',
      features: [
        {
          name: 'Sapo National Park',
          category: 'National Park',
          coords: [-8.48, 5.38],
          metric: '~1,804 km² core Upper Guinean rainforest',
          summary: 'Liberia’s largest protected wilderness, shielding pygmy hippos, chimpanzees, and forest elephants.',
        },
        {
          name: 'Mount Wuteve',
          category: 'Mountain',
          coords: [-9.92, 8.15],
          metric: '1,440 m (highest summit in Liberia)',
          summary: 'Cloud-draped granite peak rising out of the forested Wologizi Mountains near Voinjama.',
        },
        {
          name: 'Lake Piso',
          category: 'Lake',
          coords: [-11.25, 6.75],
          metric: '~103 km² coastal brackish lagoon',
          summary: 'Mangrove-rimmed lake near Robertsport famous for birdlife, sea turtles, and Atlantic surf breaks.',
        },
        {
          name: 'Saint Paul River',
          category: 'River',
          coords: [-10.50, 6.65],
          metric: '~491 km river meeting the sea near Monrovia',
          summary: 'Major freshwater artery powering the Mount Coffee hydroelectric dam.',
        },
      ],
      majorCities: [
        { name: 'Monrovia', role: 'Atlantic Capital on Cape Mesurado', coords: [-10.7605, 6.3156] },
        { name: 'Gbarnga', role: 'Central Bong Crossroads City', coords: [-9.4712, 6.9956] },
        { name: 'Buchanan', role: 'Iron-Ore & Atlantic Port City', coords: [-10.0467, 5.8808] },
        { name: 'Harper', role: 'Southeastern Cape Palmas Coastal Town', coords: [-7.7169, 4.3750] },
      ],
      recap: [
        'Liberia holds over 40% of West Africa’s remaining Upper Guinean tropical rainforest.',
        'Mount Wuteve (1,440 m) crowns the northern Wologizi highlands.',
        'Sapo National Park and Lake Piso protect signature rainforest and coastal ecosystems.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Trace Liberia's rivers from top to bottom on the map—almost all of them flow neatly southwest in parallel lines straight into the Atlantic Ocean.",
        },
        landscape: {
          expression: 'curious',
          text: "High in Lofa County, **Mount Wuteve** rises to 1,440 metres out of misty valleys—while coastal **Robertsport** beside Lake Piso draws surfers from around the world.",
        },
        climate: {
          expression: 'surprised',
          text: "Monrovia averages over **4,500 millimetres** of rain a year—that's roughly four times rainier than London!",
        },
        landmarks: {
          expression: 'happy',
          text: "Deep inside southeastern **Sapo National Park**, the forest floor stays cool and shaded beneath giant canopy trees over 50 metres tall!",
        },
        recap: {
          expression: 'determined',
          text: "Ready for Chapter 04? Meet pocket-sized pygmy hippos, find out why huge ocean liners fly Liberia's flag, and inspect Nobel laureate history.",
        },
      },
    },
    didYouKnow: {
      intro:
        'Shy forest-dwelling pygmy hippos, a massive global shipping registry, and dual Nobel Peace laureates highlight Liberia’s global footprint.',
      items: [
        {
          category: 'Nature',
          title: 'Liberia Is the Stronghold of the Elusive Pygmy Hippopotamus',
          detail:
            'Standing barely **75 to 85 centimetres** tall at the shoulder—roughly one-tenth the weight of a common river hippo—the endangered **pygmy hippopotamus** (*Choeropsis liberiensis*) roams quietly alone through Liberia’s damp **Sapo** and **Gola** forest streams.',
        },
        {
          category: 'Innovation',
          title: 'The Liberian Flag Flies on One of the World’s Largest Cargo Fleets',
          detail:
            'Established in **1948**, the **Liberian International Ship & Corporate Registry** ranks among the top two open maritime registries on Earth—meaning thousands of container ships, tankers, and cruise vessels worldwide proudly paint Liberia’s Lone Star on their sterns.',
        },
        {
          category: 'Culture',
          title: 'Two Liberian Women Shared the 2011 Nobel Peace Prize Together',
          detail:
            'President **Ellen Johnson Sirleaf** and peace organizer **Leymah Gbowee** jointly received the **2011 Nobel Peace Prize** (alongside Yemen’s Tawakkol Karman), celebrating both women-led nonviolent peacebuilding and Africa’s first elected female president.',
        },
      ],
      recap: [
        'Endangered pygmy hippos—far smaller and more solitary than river hippos—thrive in Liberia’s rainforests.',
        'Liberia operates one of the world’s largest merchant shipping registries.',
        'Ellen Johnson Sirleaf and Leymah Gbowee both won the 2011 Nobel Peace Prize.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Mini rainforest hippos, global ocean supertankers, and dual Nobel Peace Prize winners—welcome to Chapter 04!",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Next time you spot a giant container ship docked in Rotterdam, Singapore, or Los Angeles, check the stern—odds are surprisingly high it flies Liberia's **Lone Star**!",
        },
        discoveriesB: {
          expression: 'happy',
          text: "And in Liberian forests, **pygmy hippos** prefer moss-covered stream banks over crowded rivers—looking like shiny dark river boulders on short sturdy legs!",
        },
        recap: {
          expression: 'proud',
          text: "Fantastic job! Liberia is stamped in MY ATLAS! Ready to cross the Sahara northward to ancient Roman ruins and oasis lakes in Libya?",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Eleven Lone Star stripes, 1847 independence, and Sapo's pygmy hippos—Liberia is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Liberia History, Geography & Flag', publisher: 'Encyclopædia Britannica', url: 'https://www.britannica.com/place/Liberia', year: '2024' },
    { title: 'Nobel Peace Prize 2011: Ellen Johnson Sirleaf & Leymah Gbowee', publisher: 'The Nobel Foundation', url: 'https://www.nobelprize.org/prizes/peace/2011/summary/', year: '2023' },
    { title: 'Liberia Country Overview', publisher: 'World Bank', url: 'https://www.worldbank.org/en/country/liberia', year: '2024' },
  ],
};
