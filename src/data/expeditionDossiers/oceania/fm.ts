import type { CountryExpeditionDossier } from '../../../types/expedition';

export const MICRONESIA_DOSSIER: CountryExpeditionDossier = {
  code: 'fm',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Spanning 2,900 kilometres across the western Pacific Caroline Islands through 607 volcanic peaks and coral atolls, the Federated States of Micronesia connects four distinct island states from stone-money Yap to basalt-built Nan Madol on Pohnpei.',
    locationExplanation:
      'Stretching east to west just north of Papua New Guinea and south of Guam, Micronesia unites four sovereign federated states: **Yap**, **Chuuk**, **Pohnpei** (seat of Palikir capital), and **Kosrae**.',
    nationalHighlight:
      'From basalt-log megalithic canals off Pohnpei’s shore to carved limestone *Rai* currency discs in Yap, Micronesia preserves monumental ancient Pacific engineering.',
    krisA1: {
      expression: 'friendly',
      text: "Kaselehlie! Welcome to the Federated States of Micronesia! Notice that peaceful light sky-blue field dotted neatly by four crisp white five-pointed stars!",
    },
    krisA2: {
      expression: 'explaining',
      text: "Look how far this republic stretches east to west along the map: 607 emerald islands scattered almost 3,000 kilometres across the Caroline archipelago—that's nearly as wide as Australia!",
    },
    krisA3: {
      expression: 'curious',
      text: "Wait until you hear about giant stone coins too heavy to move by hand and a canal city constructed entirely from stacked volcanic rock pillars—shall we dive into all four chapters?",
    },
  },
  chapters: {
    flag: {
      intro:
        'Adopted on 30 November 1978 ahead of constitutional self-rule in May 1979 (and confirmed permanently under 1986 independence), Micronesia’s light sky-blue banner grew out of the six-star Trust Territory flag.',
      adoptedDate: '30 November 1978 (constitutional enactment 10 May 1979)',
      designerOrOrigin: 'Congress of Micronesia (simplified from 1965 UN Trust Territory six-star banner)',
      overview:
        'A light UN-sky-blue flag (ratio 10:19) featuring a centred ring/diamond of four five-pointed white stars, each pointing directly outward from the centre.',
      symbolsAndColors: [
        {
          name: 'Sky-Blue Field',
          hex: '#75B2DD',
          proportionNote: 'Full pastel-azure field',
          officialMeaning:
            'Symbolises the encompassing Pacific Ocean as well as freedom, international peace, and historic inspiration from the United Nations flag.',
        },
        {
          name: 'Four White Five-Pointed Stars',
          hex: '#FFFFFF',
          proportionNote: 'Oriented outward in compass symmetry',
          officialMeaning:
            'Represent the four united constituent states of the federation—**Yap**, **Chuuk**, **Pohnpei**, and **Kosrae**—joined harmoniously in peace.',
        },
      ],
      evolution: [
        {
          era: '1965–1978',
          title: 'Trust Territory of the Pacific Islands Six-Star Flag',
          summary:
            'Featured six white stars representing all UN Trust districts (including Marshall Islands, Palau, and Northern Marianas before political separation).',
          colors: ['#5B92E5', '#FFFFFF'],
          layout: 'emblem',
        },
        {
          era: '1978–Present',
          title: 'Four-Star Federation Banner',
          summary:
            'Reduced cleanly to four outward-pointing white stars when four Caroline districts ratified the FSM federal constitution in 1978–1979.',
          colors: ['#75B2DD', '#FFFFFF'],
          layout: 'emblem',
        },
      ],
      recap: [
        'Adopted in November 1978 ahead of Micronesia’s 1979 federal constitution.',
        'Four white five-pointed stars stand strictly for the four federated states: Yap, Chuuk, Pohnpei, and Kosrae.',
        'Its light blue shade echoes both surrounding Pacific seas and the 1965 UN Trust Territory legacy.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Notice how straightforward and readable the symbolism is here: four states united across one ocean, displayed as four crisp compass-spaced stars!",
        },
        anatomy: {
          expression: 'curious',
          text: "Zoom closely onto those white stars—every single one aims its outer tip straight away from the centre, rather than pointing strictly upward!",
        },
        meanings: {
          expression: 'happy',
          text: "Because four geographically distant island states keep distinct languages and legislatures under a loose federation, setting all four equal in a balanced diamond captures unity without ranking.",
        },
        evolution: {
          expression: 'explaining',
          text: "Back in 1965 the earlier Trust Territory flag carried six stars—two dropped away smoothly once Marshall Islands and Palau charted separate constitutional paths.",
        },
        recap: {
          expression: 'determined',
          text: "Now let's steer outriggers into ancient Saudeleur stone canals and modern Micronesian statehood in Chapter 02!",
        },
      },
    },
    history: {
      intro:
        'Micronesian history bridges daring long-distance Caroline canoe navigation and the basalt-built *Saudeleur* capital at Nan Madol with sequential Spanish, German, Japanese, and US rule leading to 1986 independence.',
      ancientRoots:
        'Settled across two to four millennia by Austronesian voyagers sailing northward from eastern Melanesia and maritime Southeast Asia, island societies built remarkable chiefdoms—most famously the **Saudeleur Dynasty** on Pohnpei (c. 1100–1628 CE), whose builders stacked prismatic volcanic rock pillars to construct the intertidal canal metropolis **Nan Madol** alongside Lelu stone compounds on Kosrae.',
      milestones: [
        {
          period: '1885–1945',
          title: 'Spanish, German & Japanese Mandate Rule (Truk Lagoon)',
          summary:
            'After late-19th-century Spanish claims were sold to Germany (1899), Japan seized the Carolines in 1914 and fortified deep **Chuuk (Truk) Lagoon** as a massive Pacific fleet base before Allied carrier raids (*Operation Hailstone*, February 1944) sank dozens of vessels across its seafloor.',
        },
        {
          period: '1947–1979',
          title: 'UN Trust Territory & Constitutional Self-Government',
          summary:
            'Placed under US-administered UN Trust oversight after World War II, Yap, Chuuk, Pohnpei, and Kosrae drafted and ratified the Constitution of the Federated States of Micronesia (1978–79) led by founding President **Tosiwo Nakayama**.',
          keyFigure: 'Tosiwo Nakayama',
        },
        {
          period: '3 November 1986–Present',
          title: 'Compact of Free Association & UN Sovereignty',
          summary:
            'Implementing its sovereign Compact of Free Association with the United States in November 1986 and joining the United Nations in 1991, FSM stewards vast tuna resources and ocean conservation partnerships across all four states.',
        },
      ],
      modernNation:
        'Today the Federated States of Micronesia governs locally through four strong state assemblies (Yap’s traditional chiefs still hold formal constitutional council oversight!) alongside ocean-fisheries diplomacy.',
      recap: [
        'Saudeleur builders stacked prismatic basalt pillars onto coral reef flats to create Nan Madol (~12th century).',
        'Chuuk Lagoon served as Japan’s principal Pacific naval base until the February 1944 Allied raid.',
        'Founding President Tosiwo Nakayama guided federal unity through 1979 self-rule and 1986 independence.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "People sometimes picture ancient Pacific islands solely as thatched fishing villages—until they sail around Nan Madol's towering volcanic stone seawalls off Pohnpei!",
        },
        roots: {
          expression: 'surprised',
          text: "Between roughly 1200 and 1600 CE, the Saudeleur rulers engineered over ninety human-made stone islets laced by sheltered seawater canals right atop shallow coral reefs!",
        },
        timeline: {
          expression: 'explaining',
          text: "Founding President Tosiwo Nakayama—who helped turn the four varied Caroline districts into one peaceful federal republic—fought thoughtfully for local customs alongside constitutional unity.",
        },
        modern: {
          expression: 'curious',
          text: "Look how respectful Yap State remains even today: traditional Pilung and Tamol Councils of Chiefs actually exercise formal veto powers in Yap's modern constitution!",
        },
        recap: {
          expression: 'happy',
          text: "Let's hike rain-soaked emerald Pohnpei cliffs and snorkel sunken Chuuk Lagoon reefs in Chapter 03!",
        },
      },
    },
    country: {
      intro:
        'Unlike low-atoll neighbours to the east and south, Micronesia pairs steep cloud-wreathed basalt mountain peaks wrapped in mangroves with sprawling turquoise lagoons and outer coral islets.',
      landscapeOverview:
        'Its 607 islands fall clearly into mountainous **volcanic high islands**—led by lush central **Pohnpei** crowning **Mount Nanlaud (782 m)**, **Kosrae**, **Chuuk’s submerged caldera peaks**, and terraced **Yap**—surrounded by dozens of outer low coral atolls spreading across 2,900 kilometres.',
      climateAndEcosystems:
        'Moisture-heavy Pacific trade winds collide straight against Pohnpei and Kosrae volcanic ridges—unleashing torrential mountain rains nourishing waterfalls, tree ferns, mangroves, and vibrant lagoon coral ecosystems.',
      features: [
        {
          name: 'Nan Madol Ceremonial Islets (Pohnpei)',
          category: 'Landmark',
          coords: [158.335, 6.845],
          metric: 'UNESCO ~92+ stone islets on reef canals',
          summary: 'Interlocking volcanic basalt-crystal halls nicknamed the “Venice of the Pacific” off eastern Pohnpei.',
        },
        {
          name: 'Chuuk Lagoon Reef Basin',
          category: 'Coast',
          coords: [151.78, 7.42],
          metric: '225-km barrier reef & sunken volcanic peaks',
          summary: 'Vast turquoise shield lagoon housing forested high islands alongside historic 1944 shipwrecks turned coral gardens.',
        },
        {
          name: 'Mount Nanlaud (Pohnpei)',
          category: 'Mountain',
          coords: [158.21, 6.87],
          metric: '782 m (highest peak in FSM)',
          summary: 'Jungle-blanketed volcanic crest catching extreme equatorial rainfall feeding island cascades.',
        },
      ],
      majorCities: [
        { name: 'Palikir (Pohnpei)', role: 'Inland Valley National Capital', coords: [158.1610, 6.9147] },
        { name: 'Weno (Chuuk)', role: 'Largest Urban Center & Commercial Port', coords: [151.8421, 7.4467] },
        { name: 'Colonia (Yap)', role: 'Western Stone-Money State Port', coords: [138.1214, 9.5144] },
        { name: 'Tofol (Kosrae)', role: 'Eastern Volcanic State Seat', coords: [163.0080, 5.3247] },
      ],
      recap: [
        'FSM combines steep volcanic mountain islands (like Pohnpei at 782 m) with wide outer coral atolls.',
        'Palikir sits tucked inside green hillside valleys on Pohnpei, while Weno (Chuuk) is the largest town.',
        'Barrier reefs encircling Chuuk Lagoon and UNESCO-listed Nan Madol highlight coastal diversity.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Look how contrasting these four states look side by side: rugged forested Kosrae and Pohnpei peaks catch mountain waterfalls, while Yap's rolling hills look straight out across deep oceanic trenches!",
        },
        landscape: {
          expression: 'curious',
          text: "Wait until you look at Chuuk from above—it's actually the rocky mountaintops of an ancient drowned volcano poking gently inside a gigantic 65-kilometre ring lagoon!",
        },
        climate: {
          expression: 'surprised',
          text: "Mountain gauges atop Pohnpei's ridges record over 7,600 millimetres of rain a year—among the wettest spots anywhere on Earth!",
        },
        landmarks: {
          expression: 'excited',
          text: "Off eastern Pohnpei, coastal mangrove canoes still glide gently through Nan Madol's centuries-old basalt rock corridors!",
        },
        recap: {
          expression: 'proud',
          text: "Now wait until Chapter 04—huge limestone money discs sailed 400 kilometres over open ocean!",
        },
      },
    },
    didYouKnow: {
      intro:
        'Stone-wheel finance backed by oral ledger memory, megalithic reef construction, and world-class rainfall records define Micronesia.',
      items: [
        {
          category: 'Tradition',
          title: 'Yap’s Massive Carved *Rai* Stone Money Can Weigh Over 4 Tonnes',
          detail:
            'Centuries ago Yapese mariners sailed open ocean canoes 400+ kilometres southwest to Palau to quarry donut-shaped crystalline limestone wheels up to 3.6 metres across. Once placed permanently along Yap village paths (*malal*), ownership transfers orally—sometimes even if a storm sank the stone cleanly underwater—making oral ledger memory the real value!',
        },
        {
          category: 'Architecture',
          title: 'Nan Madol Stacked Prismatic Basalt “Logs” Without Mortar',
          detail:
            'Builders floated naturally hexagonal volcanic basalt columns—some weighing tens of tonnes—along coastal rafts and crisscrossed them log-cabin style inside shallow reef water to raise temples, tombs, and residences.',
        },
        {
          category: 'Geography',
          title: 'Pohnpei’s Upland Valleys Rank Among Earth’s Wettest Tropical Climates',
          detail:
            'While low coastal atolls pray for showers, humid central peaks on Pohnpei trigger continuous relief downpours exceeding 7,600 mm annually—nearly eight times London’s yearly rainfall.',
        },
      ],
      recap: [
        'Ownership of Yap’s giant limestone Rai wheels passes through trusted community oral records rather than physical moving.',
        'Nan Madol’s basalt columns were stacked mortar-free like giant stone timber logs across coral flats.',
        'Mountainous Pohnpei catches intense continuous trade-wind rainfall above coastal lagoons.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Ready for four-tonne carved stone discs that behave weirdly like an ancient public ledger? Open Chapter 04!",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Economists still love studying Yap's Rai stones! If a massive stone wheel stayed parked outside a neighbour's path—even resting deep on the seabed after a raft sank—everybody agreed whose family owned it!",
        },
        discoveriesB: {
          expression: 'happy',
          text: "Meanwhile on Pohnpei, hikers marvel how crystal volcanic columns shaped naturally by cooling lava locked cleanly together mortar-free into soaring ceremonial walls at Nan Madol!",
        },
        recap: {
          expression: 'proud',
          text: "Micronesia complete! Claim your MY ATLAS stamp and hop south to tiny coral-plateau Nauru next.",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Four compass stars, basalt Nan Madol canals, and Yap's Rai stones—Micronesia is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Federated States of Micronesia Constitution & Flag History', publisher: 'Government of the Federated States of Micronesia', url: 'https://gov.fm', year: '2024' },
    { title: 'Nan Madol: Ceremonial Centre of Eastern Micronesia', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/list/1503/', year: '2024' },
    { title: 'Micronesia Country Profile & Population', publisher: 'FSM Statistics / World Bank', url: 'https://www.worldbank.org/en/country/micronesia', year: '2023' },
  ],
};
