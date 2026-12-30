import type { CountryExpeditionDossier } from '../../../types/expedition';

export const LITHUANIA_DOSSIER: CountryExpeditionDossier = {
  code: 'lt',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Once Europe’s largest medieval state stretching from the **Baltic Sea to the Black Sea**, Lithuania blends Baroque **Vilnius** spires, sweeping **Curonian Spit** wind-carved sand dunes, and a fierce love of basketball.',
    locationExplanation:
      'Southernmost of the three **Baltic States** in Northern Europe, Lithuania borders Latvia to the north, Belarus to the east and south, Poland and Russia’s Kaliningrad exclave to the southwest, and opens west onto the **Baltic Sea**.',
    nationalHighlight:
      'One of Europe’s **oldest living Indo-European languages**, the **1990** breakthrough declaring restored independence first among Soviet republics, and UNESCO’s **Curonian Spit** dunes define Lithuania.',
    krisA1: {
      expression: 'friendly',
      text: "Labas! Welcome to Lithuania. Look at that warm **yellow, green, and red** tricolour—golden grain fields above green pine forests and historic courage below.",
    },
    krisA2: {
      expression: 'explaining',
      text: "Check the Baltic coast on the map: that slender curved sandbar sheltering a lagoon near Klaipėda is the **Curonian Spit**, shared cleanly with Kaliningrad.",
    },
    krisA3: {
      expression: 'curious',
      text: "Why do linguists study **Lithuanian** to unlock ancient Sanskrit and Latin roots—and what stands atop the famous **Hill of Crosses**? Let's find out.",
    },
  },
  chapters: {
    flag: {
      intro:
        'Adopted originally on **19 April 1918** upon independence (and formally re-hoisted in **1988–1990** before full Soviet breakup), Lithuania’s yellow-green-red tricolour pairs bright folk-textile hues with national optimism.',
      adoptedDate: '20 March 1989 (original independence adoption 19 April 1918; 3:5 ratio confirmed 2004)',
      designerOrOrigin: 'Designed in 1918 by a Council of Lithuania commission including Jonas Basanavičius, Tadas Daugirdas, and Antanas Žmuidzinavičius',
      overview:
        'Three equal horizontal stripes in **3:5** proportion—bright yellow on top, dark forest green in the middle, and crimson red at the bottom.',
      symbolsAndColors: [
        {
          name: 'Golden Yellow Top Stripe',
          hex: '#FDB913',
          proportionNote: 'Top horizontal third',
          officialMeaning:
            'Symbolises the **sun, light, and golden ripening fields** of prosperity.',
        },
        {
          name: 'Forest Green Middle Stripe',
          hex: '#006A44',
          proportionNote: 'Middle horizontal third',
          officialMeaning:
            'Represents Lithuania’s **lush green countryside, forests**, and enduring hope.',
        },
        {
          name: 'Crimson Red Bottom Stripe',
          hex: '#C1272D',
          proportionNote: 'Bottom horizontal third',
          officialMeaning:
            'Honours the **earth, courage**, and blood shed defending the Lithuanian homeland.',
        },
      ],
      evolution: [
        {
          era: '14th–18th Century',
          title: 'Vytis Charging Knight Banner',
          summary:
            'The Grand Duchy of Lithuania carried a crimson banner displaying **Vytis**—a white armoured knight on horseback—which still serves today as Lithuania’s State Historical Flag and coat of arms.',
          colors: ['#C1272D', '#FFFFFF', '#FDB913'],
          layout: 'emblem',
        },
        {
          era: '1918–1940 & 1989–Present',
          title: 'Yellow–Green–Red National Tricolour',
          summary:
            'Created in 1918 from traditional Lithuanian woven sash hues and restored publicly in 1988–1989 during the Sąjūdis independence revival.',
          colors: ['#FDB913', '#006A44', '#C1272D'],
          layout: 'horizontal',
        },
      ],
      recap: [
        'Yellow represents sunlight and prosperity; green honours forests and hope; red recalls courage and earth.',
        'Designed in 1918 and restored in 1989 (scaled to 3:5 proportion in 2004).',
        'Medieval Grand Duchy **Vytis** (charging knight) remains Lithuania’s historical state banner.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Wait—don't confuse **Lithuania** with Pan-African tricolours like **Ghana** or **Ethiopia**! Notice Lithuania sits cleanly in Europe without stars or emblems, pairing warm ochre-gold, forest green, and deep crimson.",
        },
        anatomy: {
          expression: 'curious',
          text: "Why yellow, green, and red in 1918? Designer **Antanas Žmuidzinavičius** drew straight from traditional handwoven Lithuanian folk sashes.",
        },
        meanings: {
          expression: 'friendly',
          text: "Sunlight above, woodland meadows in the middle, and ancestral courage below.",
        },
        evolution: {
          expression: 'surprised',
          text: "Lithuania also legally flies a second special **State Historical Flag** on castles and anniversaries—showing medieval white knight **Vytis** galloping across crimson.",
        },
        recap: {
          expression: 'determined',
          text: "Next stop Chapter 02—King Mindaugas (1253), the vast Grand Duchy of Lithuania, Vilnius University (1579), and March 1990.",
        },
      },
    },
    history: {
      intro:
        'United under **King Mindaugas** in **1253** and expanded under **Gediminas** and **Vytautas the Great** into Europe’s largest 14th–15th-century realm, Lithuania joined Poland in the **1569 Commonwealth**, survived partitions and Soviet rule, and became the **first Soviet republic to declare restored independence in 1990**.',
      ancientRoots:
        'Baltic tribes built wooden hillforts along the Nemunas and Neris rivers (like **Kernavė**, UNESCO) before **Mindaugas** united them and was crowned Lithuania’s sole Christian king in **1253**; later, **Grand Duke Gediminas** invited European artisans and scholars to **Vilnius** in **1323**.',
      milestones: [
        {
          period: '1385–1795',
          title: 'Grand Duchy Peak & Polish–Lithuanian Commonwealth',
          summary:
            'At its 15th-century height under **Vytautas the Great**, Lithuania stretched from the Baltic Sea to the Black Sea; the **1569 Union of Lublin** merged Poland and Lithuania into one of Europe’s early constitutional parliamentary commonwealths until **1795 partitions**.',
          keyFigure: 'Grand Duke Gediminas & Vytautas the Great',
        },
        {
          period: '1918–1990',
          title: 'Interwar Republic & First to Break From the USSR',
          summary:
            'Independent from **16 February 1918** until **1940** Soviet annexation, Lithuania’s elected parliament passed the **Act of the Re-Establishment of the State on 11 March 1990**—becoming the very first republic to declare restored independence from the Soviet Union.',
          keyFigure: 'Vytautas Landsbergis & Jonas Basanavičius',
        },
        {
          period: '2004–Present',
          title: 'EU, NATO & Eurozone Integration',
          summary:
            'Joining **NATO** and the **European Union** in **2004** and adopting the **Euro** in **2015**, modern Lithuania grew a dynamic biotech, laser-optics, and fintech hub.',
        },
      ],
      modernNation:
        'A vibrant Baltic democracy combining preserved medieval lake castles (**Trakai**), Europe’s oldest eastern university (**Vilnius University, 1579**), and world-leading scientific laser manufacturing.',
      recap: [
        'Crowned in 1253, King Mindaugas forged a realm that later spanned Baltic-to-Black Sea under Vytautas.',
        'On 11 March 1990, Lithuania became the first Soviet republic to declare restored independence.',
        'Modern Lithuania excels in laser photonics, fintech, and renewable Baltic wind energy.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "On a 1420 map of Europe, the **Grand Duchy of Lithuania** actually covered more territory than France or Spain.",
        },
        roots: {
          expression: 'curious',
          text: "Walk across the wooden footbridge to red-brick **Trakai Island Castle** sitting inside Lake Galvė—built by Grand Dukes Kęstutis and Vytautas in the 14th century.",
        },
        timeline: {
          expression: 'surprised',
          text: "On **11 March 1990**, Vilnius lawmakers voted boldly to restore independence **more than a year before** the USSR dissolved—defended peacefully at Vilnius TV Tower in January 1991.",
        },
        modern: {
          expression: 'happy',
          text: "Today Lithuanian companies build a huge share of the world's ultra-fast scientific **femtosecond lasers** used in medicine and physics.",
        },
        recap: {
          expression: 'determined',
          text: "Let's roam shifting Curonian Spit sand dunes and forested lake districts in Chapter 03.",
        },
      },
    },
    country: {
      intro:
        'Shaped by receding Ice Age sheets into gentle green plains, **over 2,800 lakes**, winding **Nemunas** river valleys, and the **98-km Curonian Spit** sand peninsula, Lithuania combines calm waterways with coastal dunes.',
      landscapeOverview:
        'Lowlands and rolling glacial moraines (**Aukštojas Hill, 294 m**, the highest point) weave past pine-rimmed lakes in **Aukštaitija National Park**, while the **Nemunas River** empties into the **Curonian Lagoon** behind the narrow wind-sculpted dunes of the **Curonian Spit**.',
      climateAndEcosystems:
        'Cool maritime–continental weather brings crisp snowy winters and mild ~20 °C summers; wetlands and mixed pine-oak forests shelter white storks (Lithuania’s national bird), moose, wolves, and migrating Baltic seabirds.',
      features: [
        {
          name: 'Curonian Spit (Kuršių nerija)',
          category: 'Coast',
          coords: [21.02, 55.3],
          metric: 'UNESCO 98 km curved sand-dune peninsula (shared with Kaliningrad)',
          summary: 'Towering drifting Parnidis and Dead Dunes separating the open Baltic Sea from the calm Curonian Lagoon.',
        },
        {
          name: 'Nemunas River & Delta Wetlands',
          category: 'River',
          coords: [21.35, 55.32],
          metric: '937 km river corridor (longest river crossing Lithuania)',
          summary: 'Major Baltic waterway meandering past Kaunas and medieval castles before branching into bird-rich delta meadows.',
        },
        {
          name: 'Trakai Lake District & Aukštaitija Lakes',
          category: 'Lake',
          coords: [24.933, 54.652],
          metric: 'Over 2,800 lakes statewide; Lake Drūkšiai & Lake Galvė',
          summary: 'Glacial freshwater basins dotted with forested islands and historic lakeside settlements.',
        },
      ],
      majorCities: [
        { name: 'Vilnius', role: 'Baroque Old Town National Capital (Neris & Vilnia Rivers)', coords: [25.2797, 54.6872] },
        { name: 'Kaunas', role: 'Interwar Modernist Hub at Nemunas–Neris Confluence', coords: [23.9036, 54.8985] },
        { name: 'Klaipėda', role: 'Ice-Free Baltic Seaport & Curonian Ferry Gateway', coords: [21.1443, 55.7033] },
        { name: 'Šiauliai', role: 'Northern Plain Hub near the Hill of Crosses', coords: [23.3137, 55.9349] },
      ],
      recap: [
        'Over 2,800 glacial lakes dot Lithuania, drained primarily by the 937-km Nemunas River.',
        'The UNESCO Curonian Spit forms a dramatic 98-km sandbar separating Baltic surf from a tranquil lagoon.',
        'White storks nest across rural rooftops and meadows as Lithuania’s beloved national bird.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Look at the **Curonian Spit** on a zoomed-in map—some sections measure barely **400 metres wide** between crashing Baltic waves and the calm lagoon.",
        },
        landscape: {
          expression: 'curious',
          text: "When 18th-century logging let sand dunes bury whole fishing villages on the Spit, villagers spent decades hand-planting hardy dwarf mountain pines to anchor the dunes.",
        },
        climate: {
          expression: 'happy',
          text: "In summer countryside drives, you'll spot giant twig **white stork nests** balanced atop wooden poles and barns everywhere.",
        },
        landmarks: {
          expression: 'explaining',
          text: "Meanwhile, **Kaunas** earned UNESCO World Heritage status in **2023** for its extraordinary 1920s–1930s interwar modernist architecture.",
        },
        recap: {
          expression: 'determined',
          text: "Explore one of Europe's oldest spoken languages, 100,000 hillside crosses, and basketball fever in Chapter 04.",
        },
      },
    },
    didYouKnow: {
      intro:
        'A language treasured by linguists like a living fossil, a hill covered in over 100,000 crosses, and nationwide basketball passion define Lithuania.',
      items: [
        {
          category: 'Culture',
          title: 'Lithuanian Preserves Ancient Indo-European Roots Older Than Modern Romance Languages',
          detail:
            'Linguists prize **Lithuanian** (*lietuvių kalba*) as the **most conservative living Indo-European language**, retaining archaic noun cases and sound patterns closely resembling **Sanskrit** and **Ancient Greek** (*sūnus* for son, *avis* for sheep).',
        },
        {
          category: 'Tradition',
          title: 'More Than 100,000 Crosses Stand Upon the Hill of Crosses near Šiauliai',
          detail:
            'Beginning in the 1830s and rebuilt repeatedly by citizens even after Soviet bulldozers cleared it in the 1960s–70s, **Kryžių kalnas (Hill of Crosses)** holds **over 100,000** wooden and iron crosses celebrating faith and peaceful endurance.',
        },
        {
          category: 'Culture',
          title: 'Basketball Functions Like a National Religion Across Lithuania',
          detail:
            'After winning consecutive **EuroBasket championships in 1937 and 1939** led by Pranas Lubinas (Frank Lubin), **basketball** (*krepšinis*) became Lithuania’s defining sport—producing NBA stars like **Arvydas Sabonis** and **Jonas Valančiūnas**.',
        },
      ],
      recap: [
        'Linguists study Lithuanian for preserving archaic Indo-European grammar akin to Sanskrit.',
        'The Hill of Crosses near Šiauliai displays over 100,000 crosses left by pilgrims and visitors.',
        'Basketball has been Lithuania’s premier national passion since back-to-back EuroBasket titles in 1937 and 1939.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Living linguistic history, 100,000 hillside crosses, and basketball-mad towns—welcome to Chapter 04.",
        },
        discoveriesA: {
          expression: 'curious',
          text: "Linguist Antoine Meillet once remarked that anyone wanting to hear how **early Indo-European** sounded should listen to a Lithuanian farmer speaking.",
        },
        discoveriesB: {
          expression: 'happy',
          text: "And if Lithuania plays a major basketball game, entire city streets go quiet while families watch together.",
        },
        recap: {
          expression: 'proud',
          text: "Ačiū! Lithuania is stamped cleanly in MY ATLAS.",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Curonian Spit sand dunes, Trakai Island Castle, and living Indo-European heritage—Lithuania is stamped in MY ATLAS.",
  },
  sources: [
    { title: 'Vilnius Historic Centre, Curonian Spit, Kernavė & Kaunas Modernist Architecture', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/lt', year: '2024' },
    { title: 'State Symbols & History — Office of the President of Lithuania', publisher: 'Republic of Lithuania (lrp.lt)', url: 'https://www.lrp.lt', year: '2023' },
    { title: 'Lithuania Country Profile & Demographics', publisher: 'Statistics Lithuania / World Bank', url: 'https://data.worldbank.org/country/lithuania', year: '2023' },
  ],
};
