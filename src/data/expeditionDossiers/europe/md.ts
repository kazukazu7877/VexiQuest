import type { CountryExpeditionDossier } from '../../../types/expedition';

export const MOLDOVA_DOSSIER: CountryExpeditionDossier = {
  code: 'md',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Nestled between the meandering Prut and Dniester rivers in Eastern Europe, Moldova is a land of terraced vineyards, ancient limestone cave monasteries, and deep-rooted Latin-speaking heritage.',
    locationExplanation:
      'Landlocked between Romania to the west and Ukraine to the north, east, and south, Moldova sits on the fertile borderlands of Southeastern and Eastern Europe.',
    nationalHighlight:
      'A 1:2 blue, yellow, and red vertical tricolour centred on the **Moldavian eagle-and-aurochs coat of arms**, alongside the world’s largest underground wine cellar collection at **Mileștii Mici**.',
    krisA1: {
      expression: 'friendly',
      text: 'Bună ziua! Welcome to Moldova. Look closely at the centre of that blue-yellow-red banner—an eagle holding an olive branch, sceptre, and a shield with an aurochs head.',
    },
    krisA2: {
      expression: 'explaining',
      text: 'Stretching across rolling black-earth hills between the Prut and Dniester rivers, Moldova sits just inland from the Black Sea.',
    },
    krisA3: {
      expression: 'curious',
      text: 'Medieval monasteries carved into river cliffs and 200 kilometres of underground wine tunnels—ready for Chapter 01?',
    },
  },
  chapters: {
    flag: {
      intro:
        'Adopted on **27 April 1990** during Moldova’s sovereignty movement, the national flag pairs a **1:2** vertical tricolour of blue, yellow, and red—reflecting shared cultural roots with Romania—with Moldova’s historic **coat of arms** centred on the yellow band.',
      adoptedDate: '27 April 1990 (emblem standardised 2010)',
      designerOrOrigin: 'Gheorghe Vrabie (coat of arms) on historic Moldavian-Romanian tricolour',
      overview:
        'Three equal vertical stripes—cobalt blue at the hoist, golden yellow in the middle, and crimson red at the fly—in a 1:2 proportion. The national coat of arms features a golden eagle holding an Orthodox cross, olive branch, and sceptre behind a red-and-blue shield bearing an aurochs head, star, rose, and crescent.',
      symbolsAndColors: [
        {
          name: 'Cobalt Blue Hoist Band',
          hex: '#0046AE',
          proportionNote: 'Hoist vertical third',
          officialMeaning:
            'Represents clear skies, liberty, and historical links to the Moldavian-Romanian cultural sphere.',
        },
        {
          name: 'Golden Yellow Centre Band',
          hex: '#FFD200',
          proportionNote: 'Middle vertical third',
          officialMeaning:
            'Symbolises fertile grain fields, warmth, and justice, framing the centred state coat of arms.',
        },
        {
          name: 'Crimson Red Fly Band',
          hex: '#CC092F',
          proportionNote: 'Fly vertical third',
          officialMeaning:
            'Honours courage, vitality, and sacrifices made for national sovereignty.',
        },
      ],
      emblemNote:
        'The shield’s **aurochs** (extinct wild European ox) head dates back to the 14th-century seal of the Principality of Moldavia.',
      evolution: [
        {
          era: '14th–19th Centuries',
          title: 'Principality of Moldavia Aurochs Banner',
          summary:
            'Medieval Moldavian princes flew red banners charged with the golden aurochs head flanked by a star, rose, and crescent.',
          colors: ['#CC092F', '#FFD200'],
          layout: 'emblem',
        },
        {
          era: '1952–1990',
          title: 'Moldavian SSR Red Flag',
          summary:
            'During Soviet rule, the republic flew a red banner split by a narrow green horizontal band with hammer, sickle, and star.',
          colors: ['#CC092F', '#007A33', '#FFD200'],
          layout: 'horizontal',
        },
        {
          era: '1990–Present',
          title: 'Republic of Moldova Tricolour with Arms',
          summary:
            'Adopted in April 1990 and retained at 1991 independence; the 1:2 ratio and centred eagle-and-aurochs shield distinguish it from Romania’s 2:3 plain tricolour.',
          colors: ['#0046AE', '#FFD200', '#CC092F'],
          layout: 'vertical',
        },
      ],
      recap: [
        'Adopted in April 1990, the flag places Moldova’s coat of arms on a 1:2 blue-yellow-red tricolour.',
        'The eagle’s shield preserves the medieval aurochs head, star, rose, and crescent of Moldavia.',
        'Its 1:2 proportions and central emblem distinguish it cleanly from Romania, Andorra, and Chad.',
      ],
      krisCommentary: {
        intro: {
          expression: 'curious',
          text: 'Blue, yellow, and red vertical stripes show up on several flags—so how do you spot Moldova in half a second?',
        },
        anatomy: {
          expression: 'explaining',
          text: 'Look for the long 1:2 shape and that golden eagle holding an olive branch and sceptre right in the middle of the yellow band.',
        },
        meanings: {
          expression: 'happy',
          text: 'On the eagle’s chest sits an aurochs—a huge wild ox that once roamed Europe’s forests and became Moldavia’s emblem over 600 years ago.',
        },
        evolution: {
          expression: 'explaining',
          text: 'Until 2010, the coat of arms only appeared on the front of many older Moldovan flags; today a unified law puts it cleanly on both sides.',
        },
        recap: {
          expression: 'determined',
          text: 'Let us explore Chapter 02—from Stephen the Great’s medieval principality to modern independence.',
        },
      },
    },
    history: {
      intro:
        'Shaped by **Dacian-Roman** roots, the medieval **Principality of Moldavia**, centuries of Russian and Romanian border shifts, and Soviet republic status, modern Moldova reclaimed independence in **1991**.',
      ancientRoots:
        'Ancient **Geto-Dacians** farmed the Prut–Dniester hills before Roman influence left a Romance-rooted language. By the **1350s**, the **Principality of Moldavia** emerged across both sides of the Prut River.',
      milestones: [
        {
          period: '1457–1504',
          title: 'Reign of Stephen the Great (*Ștefan cel Mare*)',
          summary:
            'Prince **Stephen the Great** defended Moldavia against Ottoman, Hungarian, and Polish armies for 47 years, founding dozens of stone monasteries and becoming Moldova’s most celebrated national hero.',
          keyFigure: 'Stephen the Great (Ștefan cel Mare)',
        },
        {
          period: '1812, 1918 & 1940',
          title: 'Bessarabia, Union with Romania & Soviet Era',
          summary:
            'In **1812** the eastern half (Bessarabia) was annexed by the Russian Empire; it united with Romania in **1918**, then was incorporated into the **Soviet Union** in 1940/1944 as the Moldavian SSR.',
        },
        {
          period: '27 August 1991–Present',
          title: 'Independent Republic of Moldova',
          summary:
            'Moldova declared independence on **27 August 1991** as the USSR dissolved, navigating constitutional neutrality, European integration talks (EU candidate status in 2022), and an unresolved status dispute over breakaway **Transnistria** east of the Dniester.',
        },
      ],
      modernNation:
        'Modern Moldova is an agricultural and winegrowing nation building digital tech parks in Chișinău while deepening cultural and economic ties with the European Union.',
      recap: [
        'Medieval Moldavia reached its golden age under Prince Stephen the Great (1457–1504).',
        'Known historically as Bessarabia, the land shifted between Russian, Romanian, and Soviet rule.',
        'Moldova declared independence on 27 August 1991 and became an EU candidate in 2022.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: 'Moldova’s borders tell a story of rivers: the Prut on the west and the Dniester on the east.',
        },
        roots: {
          expression: 'curious',
          text: 'Even though Moldova sits next to Slavic-speaking Ukraine, its main language—Romanian—is a Romance cousin of Italian, French, and Spanish.',
        },
        timeline: {
          expression: 'explaining',
          text: 'Walk into almost any Moldovan town square and you will spot a bronze statue of **Ștefan cel Mare**, who ruled for 47 years.',
        },
        modern: {
          expression: 'happy',
          text: 'Since gaining independence in 1991, Chișinău has grown a lively tech sector alongside centuries-old family vineyards.',
        },
        recap: {
          expression: 'determined',
          text: 'Let us head into Chapter 03 to explore Moldova’s rolling Codrii forests, black-earth hills, and river canyons.',
        },
      },
    },
    country: {
      intro:
        'Gently rolling hills of rich **chernozem** (black soil) stretch between the **Prut** and **Dniester** (*Nistru*) rivers, broken by limestone ridges, beech-oak **Codrii** woods, and dramatic river bends.',
      landscapeOverview:
        'Without high alpine peaks, Moldova’s terrain rises in broad wooded ridges peaking at **Bălănești Hill (430 m)** in the **Codrii** central uplands. Deeply incised valleys along the **Răut** and **Dniester** expose pale limestone cliffs studded with caves, while southern steppes flatten toward the Danube delta.',
      climateAndEcosystems:
        'A temperate continental climate brings warm, sunny summers ideal for vineyards and orchards, crisp winters, and oak-hornbeam-beech forests sheltering badgers, roe deer, and white storks.',
      features: [
        {
          name: 'Orheiul Vechi (Old Orhei)',
          category: 'Landmark',
          coords: [28.9708, 47.3025],
          metric: 'Limestone canyon & 13th-century cave monastery',
          summary: 'A sweeping horseshoe bend of the Răut River where monks carved chapels directly into towering chalky cliffs.',
        },
        {
          name: 'Bălănești Hill (Dealul Bălănești)',
          category: 'Mountain',
          coords: [28.0833, 47.2167],
          metric: '430 m (highest point in Moldova)',
          summary: 'Forested hilltop in the central Codrii uplands overlooking rolling agricultural valleys.',
        },
        {
          name: 'Dniester (Nistru) & Prut River Valleys',
          category: 'River',
          coords: [29.1833, 47.15],
          metric: 'Twin borderland rivers framing Moldova',
          summary: 'Slow-winding rivers nourishing fertile alluvial plains, wetlands, and limestone gorges.',
        },
      ],
      majorCities: [
        { name: 'Chișinău', role: 'Capital, Green Boulevard & Tech Hub', coords: [28.8638, 47.0105] },
        { name: 'Bălți', role: 'Northern Commercial & University Centre', coords: [27.9289, 47.7617] },
        { name: 'Tiraspol', role: 'Eastern Dniester Industrial City', coords: [29.6433, 46.8403] },
        { name: 'Cahul', role: 'Southern Spa & Danube-Gateway Town', coords: [28.1992, 45.9042] },
      ],
      recap: [
        'Moldova sits between the Prut and Dniester rivers on fertile chernozem hills.',
        'Bălănești Hill in the central Codrii forest reaches 430 m, the nation’s highest point.',
        'Orheiul Vechi’s limestone bend preserves medieval cave monasteries above the Răut River.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: 'Moldova is a land of soft horizons—rolling hills covered in dark fertile soil, orchards, and neat rows of grapevines.',
        },
        landscape: {
          expression: 'surprised',
          text: 'At Orheiul Vechi, the Răut River loops almost into a full circle, leaving a narrow limestone ridge honeycombed with centuries-old cave cells.',
        },
        climate: {
          expression: 'friendly',
          text: 'Warm Black Sea air currents give southern and central Moldova long sunny autumns—just right for ripening grapes and walnuts.',
        },
        landmarks: {
          expression: 'happy',
          text: 'Chișinău is nicknamed the "City of White Stone" because local limestone quarried underground was used to build its broad avenues.',
        },
        recap: {
          expression: 'proud',
          text: 'Now let us descend 80 metres underground in Chapter 04—into the largest wine cellar collection on Earth!',
        },
      },
    },
    didYouKnow: {
      intro:
        'Subterranean limestone quarries turned into underground wine cities, storks as symbols of hospitality, and rich folk carpets celebrate Moldova.',
      items: [
        {
          category: 'Food',
          title: 'Mileștii Mici Holds the World’s Largest Wine Collection',
          detail:
            'Carved out of abandoned limestone mines near Chișinău, **Mileștii Mici** stretches across roughly **200 kilometres** of underground galleries (around 55 km in active use) and holds **Guinness World Record** status for the largest wine collection—over 1.5 million bottles.',
        },
        {
          category: 'Culture',
          title: 'The White Stork Carrying Grapes',
          detail:
            'According to Moldovan legend, white storks brought bunches of grapes in their beaks to sustain besieged defenders at **Soroca Fortress**—making the grape-bearing stork a beloved emblem of hospitality and winemaking.',
        },
        {
          category: 'Architecture',
          title: 'Cricova’s Underground Streets Named After Grape Varieties',
          detail:
            'Like Mileștii Mici, the neighbouring **Cricova** cellar forms a full subterranean town where delivery vans drive down wide limestone avenues named *Cabernet*, *Chardonnay*, and *Fetească*.',
        },
      ],
      recap: [
        'Mileștii Mici holds the Guinness World Record for the largest wine collection in the world.',
        'Around 200 km of former limestone quarries form cool, constant-temperature cellar tunnels.',
        'A white stork carrying grapes is a classic Moldovan symbol of resilience and hospitality.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: 'Where do you put millions of bottles when you quarry limestone out of the hills? You turn the empty tunnels into underground cities.',
        },
        discoveriesA: {
          expression: 'surprised',
          text: 'At Mileștii Mici, the tunnels are so wide and long that visitors actually drive cars down the subterranean streets.',
        },
        discoveriesB: {
          expression: 'happy',
          text: 'Keep an eye out on Moldovan labels and gates for the white stork carrying a bunch of grapes—a folk symbol of welcome and good harvests.',
        },
        recap: {
          expression: 'proud',
          text: 'Mulțumesc! Moldova is stamped in MY ATLAS. Next we shrink down to the glamorous Mediterranean coast of Monaco!',
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: 'Aurochs-and-eagle tricolour, Orheiul Vechi cliffs, and Mileștii Mici tunnels—Moldova is stamped in MY ATLAS!',
  },
  sources: [
    { title: 'State Symbols, History & Administrative Overview of Moldova', publisher: 'Presidency & Government of the Republic of Moldova', url: 'https://gov.md', year: '2024' },
    { title: 'Orheiul Vechi Archaeological Landscape & Traditional Wall-Carpet Craftsmanship', publisher: 'UNESCO World Heritage & Intangible Heritage', url: 'https://whc.unesco.org', year: '2024' },
    { title: 'Largest Wine Collection — Mileștii Mici', publisher: 'Guinness World Records / National Bureau of Statistics of Moldova', url: 'https://www.guinnessworldrecords.com', year: '2024' },
  ],
};
