import type { CountryExpeditionDossier } from '../../../types/expedition';

export const HUNGARY_DOSSIER: CountryExpeditionDossier = {
  code: 'hu',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Bisected cleanly by the **Danube River** between Buda’s castle hills and Pest’s grand boulevards, Hungary stretches across the fertile **Great Hungarian Plain (*Alföld*)** and Central Europe’s largest freshwater lake.',
    locationExplanation:
      'Landlocked in the **Carpathian Basin** of Central-Eastern Europe, Hungary borders Slovakia to the north, Ukraine and Romania to the east, Serbia and Croatia to the south, and Slovenia and Austria to the west.',
    nationalHighlight:
      'Thermal Roman-and-Ottoman bathhouses in **Budapest**, Europe’s largest thermal lake at **Hévíz**, UNESCO **Hortobágy** steppe herdsmen, and inventions from the **Rubik’s Cube** to **Vitamin C** isolation mark Hungary.',
    krisA1: {
      expression: 'friendly',
      text: "Szia! Welcome to Hungary. Notice the crisp **1:2** horizontal tricolour—red, white, and green—echoing Hungary's historic 1848 civic reform movement.",
    },
    krisA2: {
      expression: 'explaining',
      text: "Trace the **Danube** flowing south right through **Budapest** on the map, separating hilly western Transdanubia and Lake Balaton from the flat eastern Puszta plain.",
    },
    krisA3: {
      expression: 'curious',
      text: "Did you know Hungarian (*Magyar*) belongs to the **Uralic** language family rather than Indo-European neighbours—making it distant kin to Finnish and Estonian? Let's explore.",
    },
  },
  chapters: {
    flag: {
      intro:
        'Adopted during the **1848–1849 Hungarian Revolution** and formally confirmed in its clean **1:2** horizontal tricolour form in **1957**, Hungary’s red, white, and green banner pairs medieval royal crest colours with 19th-century national ideals.',
      adoptedDate: '1 October 1957 (tricolour dates to the 1848 Revolution)',
      designerOrOrigin: 'Derived from Hungary’s medieval royal coat-of-arms tinctures and standardised in 1848',
      overview:
        'Three equal horizontal bands in **1:2** proportion—crimson red on top, pure white in the middle, and dark green below.',
      symbolsAndColors: [
        {
          name: 'Crimson Red Stripe',
          hex: '#CD2A3E',
          proportionNote: 'Top horizontal third',
          officialMeaning:
            'Traditionally symbolises **strength** and the sacrifices made for freedom and sovereignty.',
        },
        {
          name: 'Pure White Stripe',
          hex: '#FFFFFF',
          proportionNote: 'Middle horizontal third',
          officialMeaning:
            'Traditionally represents **fidelity**, hope, and peace.',
        },
        {
          name: 'Dark Green Stripe',
          hex: '#436F4D',
          proportionNote: 'Bottom horizontal third',
          officialMeaning:
            'Traditionally stands for **hope**, fertile agricultural plains, and renewal.',
        },
      ],
      evolution: [
        {
          era: '1848–1949',
          title: '1848 Revolution & Kossuth Coat-of-Arms Tricolour',
          summary:
            'Reformers united Hungary’s medieval red-white-green colours into a horizontal tricolour often bearing the crowned or Kossuth shield at the centre.',
          colors: ['#CD2A3E', '#FFFFFF', '#436F4D'],
          layout: 'horizontal',
        },
        {
          era: '1957–Present',
          title: 'Clean Republic of Hungary Tricolour',
          summary:
            'Following the 1956 uprising—when protesters famously cut out the Soviet-style emblem leaving a hole in the flag—the plain red-white-green tricolour was adopted in 1957.',
          colors: ['#CD2A3E', '#FFFFFF', '#436F4D'],
          layout: 'horizontal',
        },
      ],
      recap: [
        'Equal red, white, and green horizontal stripes in 1:2 ratio represent strength, fidelity, and hope.',
        'The 1848 Revolution popularised the modern tricolour from medieval royal shield colours.',
        'During 1956, protesters cut the central Soviet emblem out of the flag; the plain tricolour was confirmed in 1957.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Hungary's red-white-green stripes look clean and classic—though during the 1956 Budapest uprising, citizens famously snipped the Soviet-style crest right out of the centre!",
        },
        anatomy: {
          expression: 'curious',
          text: "Compare **Hungary** and **Italy** side by side: identical green, white, and red shades, yet Hungary runs horizontally in **1:2** while Italy stands vertically in **2:3**.",
        },
        meanings: {
          expression: 'friendly',
          text: "Strength, fidelity, and hope match those three horizontal bars from top to bottom.",
        },
        evolution: {
          expression: 'surprised',
          text: "That iconic 'flag with a hole in the middle' from October 1956 remains one of modern European history's most recognisable protest symbols.",
        },
        recap: {
          expression: 'determined',
          text: "Next stop Chapter 02—895 CE Magyar riders, King Stephen I, the Austro-Hungarian Dual Monarchy, and modern Budapest.",
        },
      },
    },
    history: {
      intro:
        'Settled in **895 CE** by **Magyar** tribes led by **Árpád** inside the Carpathian Basin, Hungary became a Christian kingdom in **1000 CE**, later co-anchored the **Austro-Hungarian Empire**, and rebuilt after twentieth-century wars into an EU member state.',
      ancientRoots:
        'Roman legions fortified the Danube frontier (*Aquincum* at modern Budapest) centuries before **Magyar horsemen** crossed the Carpathian passes in **895 CE**, establishing a lasting Central European state under **King Stephen I (St Stephen)** in **1000 CE**.',
      milestones: [
        {
          period: '1526–1867',
          title: 'Ottoman Era, Habsburg Rule & 1867 Compromise',
          summary:
            'After the **1526 Battle of Mohács** divided medieval Hungary among Ottoman and Habsburg spheres, the **1867 Austro-Hungarian Compromise (*Ausgleich*)** elevated Hungary as an equal partner in the **Dual Monarchy**—sparking Budapest’s golden age of bridges, metro rails, and neo-Gothic Parliament.',
          keyFigure: 'Lajos Kossuth & Ferenc Deák',
        },
        {
          period: '1920–1989',
          title: 'Treaty of Trianon, WWII & 1956 Uprising',
          summary:
            'Following WWI’s **1920 Treaty of Trianon** (which reduced Hungary’s territory by roughly two-thirds) and post-WWII Soviet alignment, Hungarians launched the **1956 Revolution** for democracy before peaceful transition in **1989**.',
        },
        {
          period: '1989–Present',
          title: 'Democratic Republic & European Union Integration',
          summary:
            'Opening its western border fence in **1989** to hasten Europe’s peaceful Cold War thaw, Hungary joined **NATO (1999)** and the **European Union (2004)**.',
        },
      ],
      modernNation:
        'A Central European manufacturing, pharmaceutical, agricultural, and cultural hub anchored by Budapest’s UNESCO Danube banks and thriving engineering sectors.',
      recap: [
        'Magyar tribes settled the Carpathian Basin in 895 CE and crowned King Stephen I in 1000 CE.',
        'The 1867 Austro-Hungarian Dual Monarchy spurred Budapest’s iconic Parliament and Continental Europe’s first underground metro (1896).',
        'Hungary transitioned peacefully to democracy in 1989 and joined the EU in 2004.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Look at how **Buda** (hilly royal castle bank) and **Pest** (flat commercial bank) officially merged into one unified city—**Budapest**—only in **1873**.",
        },
        roots: {
          expression: 'curious',
          text: "King **Stephen I** received his royal crown in the year **1000 CE**, and that golden **Holy Crown of Hungary** (with its famously tilted cross) still rests inside Parliament today.",
        },
        timeline: {
          expression: 'surprised',
          text: "Budapest opened **Continental Europe's very first underground electric metro line (M1)** back in **1896**—and its yellow wooden-trimmed stations still run cleanly today.",
        },
        modern: {
          expression: 'happy',
          text: "In summer 1989, Hungary's border opening helped thousands reunite peacefully across Central Europe.",
        },
        recap: {
          expression: 'determined',
          text: "Let's head out across the Danube, Lake Balaton, and the Puszta steppe in Chapter 03.",
        },
      },
    },
    country: {
      intro:
        'Framed gently by low northern hills and rolling **Transdanubian** vineyards to the west and the vast flat **Great Hungarian Plain** (*Alföld*) to the east, Hungary sits in a warm sheltered basin watered by the **Danube** and **Tisza** rivers.',
      landscapeOverview:
        'Two-thirds of Hungary lies below **200 metres** elevation across alluvial plains and UNESCO **Hortobágy National Park** grasslands, while northern volcanic **Mátra** hills reach **Kékes (1,014 m)** and **Lake Balaton** stretches 77 kilometres across western Transdanubia as Central Europe’s largest freshwater lake.',
      climateAndEcosystems:
        'A pleasant continental climate brings warm sunny summers and crisp winters; beneath the surface, fractured limestone aquifers feed **over 1,000 natural thermal springs**—sustaining historic spa towns and migrating **common cranes** across Hortobágy wetlands.',
      features: [
        {
          name: 'Lake Balaton',
          category: 'Lake',
          coords: [17.75, 46.85],
          metric: '592 km² — largest lake in Central Europe',
          summary: 'Shallow, sun-warmed freshwater lake framed by northern basalt vineyard hills of Badacsony and Tihany Peninsula.',
        },
        {
          name: 'Hortobágy Puszta Grasslands',
          category: 'National Park',
          coords: [21.15, 47.58],
          metric: 'UNESCO ~800 km² alkaline steppe & Nine-Arch Bridge',
          summary: 'Europe’s largest continuous natural grassland, sheltering grey cattle, Racka sheep, and huge autumn crane flocks.',
        },
        {
          name: 'Danube Bend & Kékes Peak',
          category: 'River',
          coords: [18.95, 47.78],
          metric: '417 km Hungarian Danube reach; Kékes 1,014 m nearby',
          summary: 'Dramatic horseshoe gorge at Visegrád where the Danube turns sharply south toward Budapest.',
        },
      ],
      majorCities: [
        { name: 'Budapest', role: 'Danube Capital & Thermal Spa Metropolis', coords: [19.0402, 47.4979] },
        { name: 'Debrecen', role: 'Eastern Great Plain University & Cultural Hub', coords: [21.6273, 47.5316] },
        { name: 'Szeged', role: 'Southern Tisza River & Paprika Heartland', coords: [20.1414, 46.253] },
        { name: 'Pécs', role: 'Southern Mecsek Hills & UNESCO Early Christian Tombs', coords: [18.2323, 46.0727] },
      ],
      recap: [
        'The Danube and Tisza rivers divide Hungary’s western Transdanubian hills from the flat eastern Great Plain.',
        'Lake Balaton is Central Europe’s largest freshwater lake; Kékes (1,014 m) is the highest peak.',
        'Over 1,000 natural thermal springs bubble beneath Hungary’s Carpathian Basin crust.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Look at how flat the **Great Hungarian Plain** sits—no wonder the **Tisza River** winds in huge lazy oxbow loops across eastern farmlands.",
        },
        landscape: {
          expression: 'curious',
          text: "Because **Lake Balaton** averages only about **3 metres deep**, summer sunshine warms its turquoise water quickly—earning it the nickname 'the Hungarian Sea'.",
        },
        climate: {
          expression: 'happy',
          text: "Every October, tens of thousands of wild **common cranes** stop over in **Hortobágy National Park** at dusk in an unforgettable sky ballet.",
        },
        landmarks: {
          expression: 'explaining',
          text: "Down in southern **Szeged**, sunny river plains produce world-famous bright crimson **Hungarian paprika**.",
        },
        recap: {
          expression: 'determined',
          text: "Ready for the Rubik's Cube, Vitamin C, and steaming winter chess games in Budapest bathhouses in Chapter 04?",
        },
      },
    },
    didYouKnow: {
      intro:
        'A professor’s 3D wooden teaching puzzle, Nobel-winning citrus science, and steaming chessboards in historic bathhouses highlight Hungary.',
      items: [
        {
          category: 'Innovation',
          title: 'Ernő Rubik Invented the Rubik’s Cube in Budapest in 1974',
          detail:
            'Architecture professor **Ernő Rubik** built his original wooden **Magic Cube** (*Bűvös kocka*) in **1974** simply to help students visualise 3D spatial movement—turning it into the world’s best-selling puzzle toy with hundreds of millions sold.',
        },
        {
          category: 'Innovation',
          title: 'Albert Szent-Györgyi Isolated Vitamin C Using Szeged Paprika',
          detail:
            'Hungarian biochemist **Albert Szent-Györgyi** won the **1937 Nobel Prize in Physiology or Medicine** after discovering that bright red **Szeged paprika** packed abundant ascorbic acid (**Vitamin C**) suitable for bulk isolation.',
        },
        {
          category: 'Culture',
          title: 'Budapest Hosts Europe’s Largest Thermal Bath Culture—Including Chess in Pools',
          detail:
            'Fed by natural geothermal springs exceeding **70 °C**, neo-Baroque **Széchenyi Thermal Bath** (opened **1913**) famously sees locals playing **chess on floating boards** outdoors even amid falling winter snow.',
        },
      ],
      recap: [
        'Ernő Rubik created the Rubik’s Cube in Budapest in 1974 as a 3D geometry model.',
        'Nobel laureate Albert Szent-Györgyi isolated Vitamin C from Hungarian paprika in Szeged.',
        'Geothermal Budapest supports historic 19th- and early-20th-century thermal bathhouses.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Twisting colour cubes, Nobel paprika breakthroughs, and outdoor winter pool chess—welcome to Chapter 04.",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "When **Ernő Rubik** twisted his very first prototype cube in 1974, even he needed **over a month** to figure out how to scramble it back cleanly.",
        },
        discoveriesB: {
          expression: 'happy',
          text: "Stepping into steaming outdoor **Széchenyi** thermal water while snowflakes drift down above yellow neo-Baroque domes is pure Budapest magic.",
        },
        recap: {
          expression: 'proud',
          text: "Köszönöm! Hungary is stamped cleanly in MY ATLAS.",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Danube bridges, Lake Balaton, and the 1974 Rubik’s Cube—Hungary is officially stamped in MY ATLAS.",
  },
  sources: [
    { title: 'Budapest Banks of the Danube, Hortobágy & Pécs', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/hu', year: '2024' },
    { title: 'Fundamental Law of Hungary — National Symbols (Article I)', publisher: 'Hungarian National Assembly', url: 'https://www.parlament.hu', year: '2023' },
    { title: 'Hungary Country Profile & Geography', publisher: 'World Bank / KSH', url: 'https://data.worldbank.org/country/hungary', year: '2023' },
  ],
};
