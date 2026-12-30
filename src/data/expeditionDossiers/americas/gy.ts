import type { CountryExpeditionDossier } from '../../../types/expedition';

export const GUYANA_DOSSIER: CountryExpeditionDossier = {
  code: 'gy',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Known in Indigenous Arawak as the "Land of Many Waters", Guyana blankets the ancient Guiana Shield in towering rainforests, thundering amber waterfalls, and broad Atlantic rivers.',
    locationExplanation:
      'Perched on South America’s northern Atlantic shoulder between Venezuela, Brazil, and Suriname, Guyana is culturally and politically tied closely to the English-speaking Caribbean.',
    nationalHighlight:
      'The **only English-official country in South America**, crowned by **Kaieteur Falls**—the world’s largest single-drop waterfall by volume at **226 metres**—and Whitney Smith’s bold **"Golden Arrowhead"** flag.',
    krisA1: {
      expression: 'friendly',
      text: "Welcome to Guyana! You can call me Mr. Kris. Look at that striking 'Golden Arrowhead' flag—overlapping yellow and red triangles slicing cleanly across emerald green.",
    },
    krisA2: {
      expression: 'explaining',
      text: "Even though Guyana sits right on South America's northern coast, it's the continent's only English-official nation and a founding member of Caribbean CARICOM.",
    },
    krisA3: {
      expression: 'curious',
      text: "A single-drop waterfall five times taller than Niagara, pristine Guiana Shield forests, and giant river fish—ready to explore all four chapters?",
    },
  },
  chapters: {
    flag: {
      intro:
        'Adopted at independence on **26 May 1966**, Guyana’s **"Golden Arrowhead"** flag was designed by renowned American vexillologist **Dr. Whitney Smith** (with thin black and white fimbriations added at the College of Arms).',
      adoptedDate: '26 May 1966',
      designerOrOrigin: 'Dr. Whitney Smith (1966)',
      overview:
        'A **3:5** green field spanned from hoist to fly tip by a white-edged golden-yellow triangle, overlapped at the hoist by a black-edged red isosceles triangle.',
      symbolsAndColors: [
        {
          name: 'Green Field',
          hex: '#009E49',
          proportionNote: 'Upper and lower outer triangles',
          officialMeaning: 'Represents Guyana’s vast **forests and agricultural** potential.',
        },
        {
          name: 'Golden Arrowhead (Yellow Triangle)',
          hex: '#FCD116',
          proportionNote: 'Long central triangle reaching the fly edge',
          officialMeaning:
            'Symbolises Guyana’s **mineral wealth** (gold and bauxite) and forward-pointing arrow toward a bright future.',
        },
        {
          name: 'White Fimbriation',
          hex: '#FFFFFF',
          proportionNote: 'Bordering the yellow arrowhead',
          officialMeaning: 'Honours the country’s **many great rivers and waters**.',
        },
        {
          name: 'Red Hoist Triangle',
          hex: '#CE1126',
          proportionNote: 'Inner hoist triangle',
          officialMeaning:
            'Represents the **zeal and dynamic energy** required in building the young nation.',
        },
        {
          name: 'Black Fimbriation',
          hex: '#000000',
          proportionNote: 'Bordering the red triangle',
          officialMeaning: 'Signifies the **endurance** and perseverance of the Guyanese people.',
        },
      ],
      evolution: [
        {
          era: '1906–1966',
          title: 'British Guiana Colonial Blue Ensign',
          summary:
            'Carried the Union Jack canton and a circular badge depicting a three-masted sailing ship at sea.',
          colors: ['#00247D', '#CE1126', '#FFFFFF'],
          layout: 'canton',
        },
        {
          era: '1966–Present',
          title: 'The "Golden Arrowhead" National Flag',
          summary:
            'Raised on Independence Day, 26 May 1966, and nicknamed the Golden Arrowhead across the nation.',
          colors: ['#009E49', '#FCD116', '#CE1126', '#000000'],
          layout: 'emblem',
        },
      ],
      recap: [
        'Designed by vexillologist Whitney Smith and adopted on 26 May 1966.',
        'Green stands for forests, gold for mineral wealth, white for rivers, red for zeal, and black for endurance.',
        'Nicknamed the "Golden Arrowhead" for its bold forward-pointing triangles.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Fun fact for flag fans: Guyana's Golden Arrowhead was designed by Dr. Whitney Smith—the very scholar who coined the word 'vexillology'.",
        },
        anatomy: {
          expression: 'explaining',
          text: "Without those crisp black and white borders, red, yellow, and green would blur together; those thin lines follow classic heraldic rules and symbolise endurance and rivers.",
        },
        meanings: {
          expression: 'curious',
          text: "That long yellow triangle stretches all the way across the flag like an arrowhead pointing toward the future.",
        },
        evolution: {
          expression: 'happy',
          text: "In 1966, Guyana traded its British colonial ship badge for a geometric flag loved across the Caribbean.",
        },
        recap: {
          expression: 'determined',
          text: "Let's head into Chapter 02—Dutch river forts, British Guiana, and 1966 independence.",
        },
      },
    },
    history: {
      intro:
        'Shaped by **Arawak**, **Carib**, and **Wapishana** peoples long before Dutch trading posts and British sugar estates, Guyana won independence in **1966** as a uniquely South American–Caribbean nation.',
      ancientRoots:
        'Indigenous **Lokono (Arawak)**, **Kalinago (Carib)**, **Akawaio**, **Macushi**, and **Wapishana** communities hunted, fished, and farmed cassava across Guyana’s rivers and Rupununi savannas—giving the land its name *Guiana* ("Land of Many Waters").',
      milestones: [
        {
          period: '1616–1831',
          title: 'Dutch Colonies to British Guiana',
          summary:
            'Dutch traders built **Fort Kyk-Over-Al** (1616) and coastal seawall polders across **Essequibo**, **Demerara**, and **Berbice**. Britain captured the territories during the Napoleonic Wars, uniting them as **British Guiana** in **1831**.',
          keyFigure: 'Cuffy (1763 Berbice Uprising Leader)',
        },
        {
          period: '1834–1953',
          title: 'Emancipation, Indenture & Democratic Awakening',
          summary:
            'After **1834** emancipation, newly freed Afro-Guyanese villagers bought former estates cooperatively while over 230,000 **Indian indentured workers** (plus Portuguese and Chinese migrants) arrived—creating Guyana’s vibrant multi-ethnic society.',
        },
        {
          period: '1966 & 1970–Present',
          title: 'Independence & Co-operative Republic',
          summary:
            'Led by **Forbes Burnham** (alongside rival independence pioneer **Cheddi Jagan**), Guyana gained independence on **26 May 1966** and became a republic on **23 February 1970**.',
          keyFigure: 'Forbes Burnham & Cheddi Jagan',
        },
      ],
      modernNation:
        'Today Guyana pairs rainforest conservation and bauxite, gold, and rice production with major offshore oil discoveries that are rapidly transforming Georgetown’s skyline.',
      recap: [
        'Indigenous peoples named the region Guiana, meaning "Land of Many Waters".',
        'Dutch engineers built coastal polders and seawalls before Britain formed British Guiana in 1831.',
        'Guyana became independent in 1966 and a republic in 1970.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Why is Guyana's coast below sea level? Dutch settlers in the 1600s and 1700s built dikes, canals, and kokers—just like in the Netherlands.",
        },
        roots: {
          expression: 'proud',
          text: "In 1763, enslaved leader Cuffy led the famous Berbice uprising against Dutch plantation rule—he's honoured today as Guyana's National Hero.",
        },
        timeline: {
          expression: 'curious',
          text: "Because Britain ruled Guyana until 1966, cricket—not football—is the nation's beloved pastime, and Georgetown is home to the CARICOM Secretariat.",
        },
        modern: {
          expression: 'surprised',
          text: "Recent offshore oil finds have made Guyana one of the fastest-growing economies in the world while it still keeps over 85% of its land forested.",
        },
        recap: {
          expression: 'determined',
          text: "Time for Chapter 03—let's fly deep into the Guiana Shield to see Kaieteur Falls and Mount Roraima.",
        },
      },
    },
    country: {
      intro:
        'Over **85% covered in pristine tropical rainforest**, Guyana’s geography rises from fertile below-sea-level Atlantic mudflats to ancient sandstone **tepui** plateaus on the **Guiana Shield**.',
      landscapeOverview:
        'Three mighty rivers—the **Essequibo**, **Demerara**, and **Berbice**—flow northward through dense **Iwokrama** rainforest toward the Atlantic. In the west, the **Pakaraima Mountains** rise to **Mount Roraima (2,810 m)** where Guyana, Venezuela, and Brazil meet, while the south opens into the **Rupununi Savanna**.',
      climateAndEcosystems:
        'Equatorial warmth and two rainy seasons sustain jaguars, giant river otters, harpy eagles, **arapaima** (the world’s largest scaled freshwater fish), and the brilliant orange **Guianan cock-of-the-rock**.',
      features: [
        {
          name: 'Kaieteur Falls (Potaro River)',
          category: 'Landmark',
          coords: [-59.4808, 5.1753],
          metric: '226 m sheer single drop (~251 m total)',
          summary: 'World’s largest single-drop waterfall by volume, plunging off the Pakaraima sandstone escarpment.',
        },
        {
          name: 'Iwokrama Forest Reserve',
          category: 'National Park',
          coords: [-58.6833, 4.6667],
          metric: '3,710 km² sustainable rainforest',
          summary: 'Living Guiana Shield research sanctuary protecting jaguars, giant river otters, and canopy wildlife.',
        },
        {
          name: 'Mount Roraima (Pakaraima Range)',
          category: 'Mountain',
          coords: [-60.7625, 5.1433],
          metric: '2,810 m tri-border tepui summit',
          summary: 'Towering flat-topped Precambrian sandstone table mountain shared by Guyana, Venezuela, and Brazil.',
        },
      ],
      majorCities: [
        { name: 'Georgetown', role: 'Atlantic Capital & CARICOM Headquarters', coords: [-58.1551, 6.8013] },
        { name: 'Linden', role: 'Demerara River Bauxite Mining Hub', coords: [-58.3071, 6.0081] },
        { name: 'New Amsterdam', role: 'Historic Berbice River Port', coords: [-57.5171, 6.2479] },
      ],
      recap: [
        'Over 85% of Guyana remains covered by tropical rainforest on the ancient Guiana Shield.',
        'Kaieteur Falls drops 226 metres in a single thunderous plunge on the Potaro River.',
        'Major rivers—Essequibo, Demerara, and Berbice—shape the interior and coastal plains.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Almost everyone in Guyana lives along a narrow coastal strip—leaving the vast interior rainforest wild and largely roadless.",
        },
        landscape: {
          expression: 'surprised',
          text: "Kaieteur Falls isn't just tall—it's five times taller than Niagara Falls and pours tannin-dark amber water straight into a misty gorge.",
        },
        climate: {
          expression: 'curious',
          text: "Out in the flooded Rupununi Savanna, you can spot giant Victoria amazonica water lilies whose floating pads grow up to two metres wide.",
        },
        landmarks: {
          expression: 'happy',
          text: "In Georgetown, 19th-century wooden architecture like St. George's Cathedral—one of the world's tallest wooden churches—lines tree-shaded canals.",
        },
        recap: {
          expression: 'proud',
          text: "Let's wrap up Guyana in Chapter 04 with giant arapaima fish, golden frogs, and wooden cathedrals.",
        },
      },
    },
    didYouKnow: {
      intro:
        'A thunderous waterfall hidden in untouched jungle, a tiny frog living inside a single bromeliad plant, and a towering wooden cathedral highlight Guyana.',
      items: [
        {
          category: 'Geography',
          title: 'Kaieteur Falls: Five Times Taller Than Niagara',
          detail:
            'Plunging **226 metres** in one uninterrupted leap (251 metres including cascades), **Kaieteur Falls** is the world’s largest single-drop waterfall by water volume—surrounded by untouched rainforest with no commercial crowds.',
        },
        {
          category: 'Nature',
          title: 'The Tiny Golden Rocket Frog of Kaieteur Gorge',
          detail:
            'Found nowhere else outside Kaieteur’s misty plateau, the fingernail-sized **golden rocket frog** (*Anomaloglossus beebei*) spends its entire life inside the water-filled leaves of giant **tank bromeliad** plants.',
        },
        {
          category: 'Architecture',
          title: 'St. George’s Cathedral: A Timber Giant in Georgetown',
          detail:
            'Opened in **1892** and built largely from local **greenheart** hardwood, **St. George’s Anglican Cathedral** in Georgetown rises **43.5 metres** high—making it one of the tallest freestanding wooden buildings on Earth.',
        },
      ],
      recap: [
        'Kaieteur Falls (226 m) is the world’s largest single-drop waterfall by volume.',
        'The endemic golden rocket frog lives inside bromeliad plants beside Kaieteur’s mist.',
        'Georgetown’s 1892 St. George’s Cathedral is one of the tallest wooden churches in the world.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Ready for three astonishing Guyanese discoveries? Tiny frogs, giant waterfalls, and soaring timber towers await.",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Think about that tiny golden rocket frog—an entire lifetime spent inside one giant rainforest bromeliad watered daily by Kaieteur's mist.",
        },
        discoveriesB: {
          expression: 'happy',
          text: "And Georgetown's St. George's Cathedral was built in 1892 from super-dense Guyanese greenheart wood that resists rot and termites naturally.",
        },
        recap: {
          expression: 'proud',
          text: "Guyana is stamped in MY ATLAS. Next, we travel south to bilingual, landlocked Paraguay.",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Golden Arrowhead, Kaieteur thunder, and Guiana Shield forests—Guyana is stamped in MY ATLAS.",
  },
  sources: [
    { title: 'Guyana Country Profile, Geography & History', publisher: 'Encyclopædia Britannica', url: 'https://www.britannica.com/place/Guyana', year: '2024' },
    { title: 'Kaieteur National Park & Protected Areas Overview', publisher: 'Protected Areas Commission Guyana', url: 'https://pac.gov.gy', year: '2024' },
    { title: 'Guyana Forest & Economic Overview', publisher: 'World Bank', url: 'https://www.worldbank.org/en/country/guyana', year: '2024' },
  ],
};
