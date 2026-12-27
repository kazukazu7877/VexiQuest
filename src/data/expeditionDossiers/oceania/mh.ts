import type { CountryExpeditionDossier } from '../../../types/expedition';

export const MARSHALL_ISLANDS_DOSSIER: CountryExpeditionDossier = {
  code: 'mh',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Formed exclusively of twenty-nine low coral atolls and five isolated coral islands arranged neatly into two parallel chains north of the Equator, the Marshall Islands pioneered coconut-frond wave charts guiding open-ocean canoes.',
    locationExplanation:
      'Situated halfway between Hawaii and Papua New Guinea in eastern Micronesia, the Republic of the Marshall Islands separates its parallel island arcs into the western **Ralik** ("Sunset") and eastern **Ratak** ("Sunrise") chains.',
    nationalHighlight:
      'Rising barely two metres on average above turquoise lagoons, its history spans brilliant ancestral *rebbelib* stick-chart navigation alongside twentieth-century nuclear testing scars on Bikini and Enewetak atolls.',
    krisA1: {
      expression: 'friendly',
      text: "Yokwe! Welcome to the Marshall Islands! Notice those twin diagonal stripes widening as they climb skyward—representing both island chains and growing vitality beneath a 24-pointed star!",
    },
    krisA2: {
      expression: 'explaining',
      text: "Inspect the chart carefully: almost every piece of Marshallese soil forms thin coral rings framing vast sheltered blue lagoons arranged along two north–south parallel chains!",
    },
    krisA3: {
      expression: 'curious',
      text: "From ingenious sea-swell stick maps woven with shells to the UNESCO-listed lagoons of Bikini Atoll—shall we unlock all four chapters?",
    },
  },
  chapters: {
    flag: {
      intro:
        'Designed by former First Lady **Emlain Kabua** and adopted upon constitutional self-rule on 1 May 1979, the Marshallese flag uses widening diagonal bands and a 24-ray star to chart geography, history, and coastal aspiration.',
      adoptedDate: '1 May 1979',
      designerOrOrigin: 'Designed by Emlain Kabua (selected in public competition, 1979)',
      overview:
        'A 10:19 dark cobalt-blue field cut diagonally upward from lower-left to upper-right by two broadening conjoined stripes (orange above white), paired with a large 24-pointed white star in the upper hoist.',
      symbolsAndColors: [
        {
          name: 'Deep Cobalt-Blue Field',
          hex: '#003893',
          proportionNote: 'Background across upper & lower triangles',
          officialMeaning: 'Represents the vast Pacific Ocean cradling the island republic.',
        },
        {
          name: 'Orange Expanding Stripe (Ratak)',
          hex: '#DD7500',
          proportionNote: 'Upper widening diagonal band',
          officialMeaning:
            'Honours the eastern **Ratak** ("Sunrise") chain as well as courage, wealth, and national strength.',
        },
        {
          name: 'White Expanding Stripe (Ralik)',
          hex: '#FFFFFF',
          proportionNote: 'Lower widening diagonal band',
          officialMeaning:
            'Honours the western **Ralik** ("Sunset") chain while symbolizing peace and purity; both bands widen toward the fly to express perpetual growth and Equator-spanning reach.',
        },
        {
          name: '24-Point White Star',
          hex: '#FFFFFF',
          proportionNote: '20 short rays + 4 elongated cardinal compass rays',
          officialMeaning:
            'The 24 total rays count the country’s 24 municipalities/electoral districts; the four longer cross-like cardinal rays represent Christian faith and navigation compass points, sitting just north of the diagonal strip just as the islands lie just north of the Equator.',
        },
      ],
      evolution: [
        {
          era: '1965–1979',
          title: 'Trust Territory of the Pacific Islands Banner',
          summary:
            'Under UN-supervised US Trust administration, all districts shared a light UN-blue banner bearing six white stars representing regional island territories.',
          colors: ['#5B92E5', '#FFFFFF'],
          layout: 'emblem',
        },
        {
          era: '1979–Present',
          title: 'Marshall Islands Diagonal Star Flag',
          summary:
            'Adopted May 1, 1979 upon enactment of the sovereign Marshallese Constitution and retained intact upon 1986 Compact independence.',
          colors: ['#003893', '#DD7500', '#FFFFFF'],
          layout: 'emblem',
        },
      ],
      recap: [
        'Designed by First Lady Emlain Kabua and raised officially on 1 May 1979.',
        'Expanding orange and white ribbons symbolize the eastern Ratak (Sunrise) and western Ralik (Sunset) island chains.',
        'Its 24-point star marks 24 municipalities, anchored just north of the diagonal “Equator” band.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Look how clever the geometric storytelling is here—Emlain Kabua turned the two widening diagonal stripes into the nation's twin Sunrise and Sunset archipelagos AND an Equator marker!",
        },
        anatomy: {
          expression: 'curious',
          text: "Notice how four extra-long rays stick neatly North-South-East-West out of that 24-point star? Just like a maritime compass rose guiding outrigger skippers!",
        },
        meanings: {
          expression: 'happy',
          text: "Widening stripes flare outward from hairline narrow at the flagpole toward generous width at the fly—visual shorthand for growth and vitality.",
        },
        evolution: {
          expression: 'explaining',
          text: "Until 1979, boats flying Trust Territory colours carried six shared stars; designing a deeply personal constitution flag gave Marshallese municipalities pride on every harbour.",
        },
        recap: {
          expression: 'determined',
          text: "Flag clear! Now let's study ancient Micronesian settlement, colonial shifts, and the solemn nuclear legacy in Chapter 02.",
        },
      },
    },
    history: {
      intro:
        'Settled over three thousand years ago by skilled Oceanic navigators, the Marshall Islands passed successively under German, Japanese, and US Cold War administration before winning sovereign self-government and fighting fiercely for nuclear-test justice.',
      ancientRoots:
        'Early Micronesian navigators settled coastal atolls before **1000 BCE**, developing intricate matrilineal clan land tenure (*bwij*) under paramount chiefs (*Iroijlaplap*) while connecting distant lagoons in sailing canoes mapped on woven palm-rib **stick charts**.',
      milestones: [
        {
          period: '1885–1944',
          title: 'German Protectorate, Japanese Mandate & WWII Battles',
          summary:
            'Following Spain’s loose claim and copra-trading German rule (1885), Japan administered the islands under a League of Nations Mandate from 1919 until intense 1944 Pacific battles at Kwajalein and Enewetak.',
        },
        {
          period: '1946–1958',
          title: 'Bikini & Enewetak Atomic Testing (Castle Bravo 1954)',
          summary:
            'Between 1946 and 1958 the United States conducted 67 nuclear and thermonuclear tests across Bikini and Enewetak atolls—forcibly relocating islanders and showering radioactive fallout onto Rongelap and Utrik during the colossal 1954 Castle Bravo detonation.',
        },
        {
          period: '1979 & 1986–Present',
          title: 'Constitution Day & Compact of Free Association',
          summary:
            'Establishing self-rule under founding President **Amata Kabua** in 1979, the Republic entered an independent Compact of Free Association in October 1986 alongside full UN admission in 1991.',
          keyFigure: 'Amata Kabua',
        },
      ],
      modernNation:
        'Today the Marshall Islands champions global sea-level-rise diplomacy, tuna vessel flagging/fisheries, and continuous international medical and environmental advocacy for test-affected outer atolls.',
      recap: [
        'Matrilineal land stewardship (*bwij*) linked generations across narrow coral islets for millennia.',
        'Sixty-seven US nuclear tests between 1946 and 1958 profoundly scarred Bikini, Enewetak, and downwind communities.',
        'Founding President Amata Kabua guided constitutional sovereignty (1979) and the 1986 Compact.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Understanding the Marshall Islands means holding two stories together: fearless ocean wave-mappers on one side, and extraordinary resilience after Cold War atomic trials on the other.",
        },
        roots: {
          expression: 'curious',
          text: "Historically, family land inheritance ran through MOTHERS ('bwij')—giving women central grounding voices over ancestral lagoon parcels across generations.",
        },
        timeline: {
          expression: 'determined',
          text: "When the 15-megaton Castle Bravo test detonated on Bikini in 1954—roughly a thousand times stronger than Hiroshima's bomb—ash fell like strange snow onto inhabited Rongelap kilometres away.",
        },
        modern: {
          expression: 'happy',
          text: "Even tiny island nations swing immense moral weight today: Marshallese diplomats helped push the milestone 1.5°C Paris climate benchmark across UN halls.",
        },
        recap: {
          expression: 'determined',
          text: "Let's skim across 29 coral atolls—including Kwajalein's giant lagoon and Bikini—in Chapter 03!",
        },
      },
    },
    country: {
      intro:
        'Without a single mountain, valley, or freshwater river anywhere in the nation, the Marshall Islands relies entirely on narrow circular coral necklaces rising barely metres above clear Pacific waters.',
      landscapeOverview:
        'Arranged into western **Ralik** and eastern **Ratak** parallels, 29 ring atolls and 5 solitary islands contribute only 181 km² of sandy land yet encircle over 11,600 km² of rich turquoise lagoons—topping out naturally at only **~10 metres on Likiep Atoll**!',
      climateAndEcosystems:
        'Warm trade winds cool tropical coastal palms; rich coral walls harbour sea turtles, manta rays, and reef sharks inside deep clear passages connecting **Majuro**, **Kwajalein**, **Arno**, and **Bikini**.',
      features: [
        {
          name: 'Kwajalein Atoll Lagoon',
          category: 'Coast',
          coords: [167.45, 9.18],
          metric: '~2,174 km² (one of Earth’s largest atoll lagoons)',
          summary: '90-plus crescent islets cradling a colossal turquoise lagoon over 100 km across.',
        },
        {
          name: 'Bikini Atoll UNESCO Site',
          category: 'Island',
          coords: [165.38, 11.60],
          metric: 'UNESCO ~73 m submerged naval wreck & crater lagoon',
          summary: 'Striking turquoise ring lagoon preserved both as solemn atomic heritage monument and recovering reef habitat.',
        },
        {
          name: 'Majuro Coral Ring & Laura Beach',
          category: 'Coast',
          coords: [171.18, 7.12],
          metric: '64-islet ring surrounding deep capital lagoon',
          summary: 'Graceful elongated palm-lined crescent linked along its rim from Djarrit to agricultural Laura.',
        },
      ],
      majorCities: [
        { name: 'Majuro (Delap–Uliga–Djarrit)', role: 'National Capital Ribbon & Sea Port', coords: [171.1845, 7.1164] },
        { name: 'Ebeye (Kwajalein)', role: 'Dense Western Lagoon Community', coords: [167.7376, 8.7785] },
        { name: 'Jaluit (Jabor)', role: 'Historic Southern Administrative Atoll', coords: [169.6433, 5.9150] },
      ],
      recap: [
        'Total land area spans merely 181 km², whereas enclosed lagoons cover ~11,673 km².',
        'Natural terrain tops out near 10 metres above sea level (zero mountains or surface streams).',
        'Two island arcs—Ralik (west) and Ratak (east)—form the republic’s backbone.',
      ],
      krisCommentary: {
        intro: {
          expression: 'surprised',
          text: "Picture walking across the widest spot of Majuro capital—from crashing Pacific surf on one beach straight across coconut groves to the calm blue lagoon takes just a few minutes on foot!",
        },
        landscape: {
          expression: 'explaining',
          text: "Notice how coral atolls form slowly: volcanic cones sank over millions of years underneath the waves, leaving circular living coral reefs ringed neatly like necklaces atop ocean waters!",
        },
        climate: {
          expression: 'curious',
          text: "With natural peaks barely ten metres tall, king tides and rising Pacific seas threaten precious garden soils and rainwater catchment directly.",
        },
        landmarks: {
          expression: 'determined',
          text: "UNESCO inscribed Bikini Atoll in 2010 specifically so the world remembers the dawn of the Atomic Age and its human cost upon Pacific communities.",
        },
        recap: {
          expression: 'proud',
          text: "Now step into Chapter 04—check how Micronesian navigators read ocean bounce waves using coconut ribs and shells!",
        },
      },
    },
    didYouKnow: {
      intro:
        'Geometric wave-refraction maps, swimming-fashion history, and pioneering marine conservation distinguish the Marshall Islands.',
      items: [
        {
          category: 'Innovation',
          title: 'Coconut-Rib Stick Charts (*Mattang* & *Rebbelib*) Mapped Ocean Swells',
          detail:
            'Centuries before modern oceanography radar, Marshallese master navigators built tactile lattice frameworks of bent palm fronds and tied cowrie shells showing how deep Pacific swells bounce, bend, and cross around hidden low atolls (*booj*)—memorizing every chart completely on land before sailing!',
        },
        {
          category: 'Culture',
          title: 'Gave Its Name to the Two-Piece “Bikini” Swimsuit in 1946',
          detail:
            'Days after US nuclear test Operation Crossroads rocked Bikini Atoll in July 1946, Parisian fashion designer Louis Réard unveiled his daring two-piece garment—naming it “bikini” assuming it would stir an equally explosive cultural sensation.',
        },
        {
          category: 'Nature',
          title: 'Declared the World’s Largest Shark Sanctuary (2011)',
          detail:
            'Protecting nearly two million square kilometres of surrounding exclusive waters (`~1,990,530 km²`), the Marshall Islands prohibited all commercial shark fishing and fin trade across its pelagic sea.',
        },
      ],
      recap: [
        'Traditional stick charts (*rebbelib*) trained mariners to feel reflected sea swells from outrigger hulls.',
        'Bikini Atoll lent its name to the modern two-piece swimsuit in July 1946.',
        'Nearly 2 million km² of Marshallese waters serve as a strict shark conservation sanctuary.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Imagine navigating hundreds of miles of open Pacific with NO compass or GPS—feeling gentle boat-hull pitches to detect unseen islands! Chapter 04 explains how!",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Look closely at a Marshallese stick chart (*rebbelib*)—those curved strips aren't roads! They trace SWELLED WAVES refracting around tiny shell islands—memorized before leaving beach sight so nobody risked losing delicate wood charts overboard!",
        },
        discoveriesB: {
          expression: 'happy',
          text: "Plus in 2011, declaring almost two million square kilometres of ocean completely off-limits to commercial shark fishing protected ocean apex predators across western Micronesia.",
        },
        recap: {
          expression: 'proud',
          text: "Marshall Islands stamped in MY ATLAS! Ready to sail west into the 607 islands of Micronesia next?",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "24-ray compass star, Ralik & Ratak lagoons, and ocean stick charts—Marshall Islands is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Marshall Islands Flag, History & Constitutional Heritage', publisher: 'Office of the President / RMI Government', url: 'https://rmigovernment.org', year: '2024' },
    { title: 'Bikini Atoll Nuclear Test Site', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/list/1339/', year: '2024' },
    { title: 'Marshall Islands Country Profile & Population', publisher: 'EPPSO RMI / World Bank', url: 'https://www.worldbank.org/en/country/marshallislands', year: '2023' },
  ],
};
