import type { CountryExpeditionDossier } from '../../../types/expedition';

export const ISRAEL_DOSSIER: CountryExpeditionDossier = {
  code: 'il',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Spanning Mediterranean beaches, terraced Galilean hills, the **Negev Desert’s** vast erosion craters, and the **Dead Sea**—Earth’s lowest land elevation—Israel blends multi-millennia **Levantine** heritage with modern water-saving science.',
    locationExplanation:
      'Set along the southeastern **Mediterranean Sea** in **Western Asia** (the Levant), Israel borders Lebanon to the north, Syria to the northeast, Jordan and the West Bank to the east, Egypt and the Gaza Strip to the southwest, and reaches the **Red Sea** at Eilat.',
    nationalHighlight:
      'Ancient **Jerusalem** and desert **Masada**, **Tel Aviv’s** UNESCO **Bauhaus "White City"**, modern **drip-irrigation** technology, and the mineral-rich **Dead Sea** (~-430 m) define Israel.',
    krisA1: {
      expression: 'friendly',
      text: "Shalom! Welcome to Israel. Notice the pure white field crossed by two deep **tekhelet-blue** stripes framing the six-pointed **Star of David**—designed cleanly after a traditional woven *tallit* prayer shawl.",
    },
    krisA2: {
      expression: 'explaining',
      text: "Look closely along Israel's eastern valley on the map—that narrow blue ribbon holds the **Dead Sea**, sitting over **430 metres below global sea level**.",
    },
    krisA3: {
      expression: 'curious',
      text: "From ancient desert fortresses and 4,000 Bauhaus buildings to desert drip irrigation and a revived spoken ancient language, let's explore Israel.",
    },
  },
  chapters: {
    flag: {
      intro:
        'Adopted officially on **28 October 1948**, five months after statehood, Israel’s **8:11** flag displays two horizontal **blue stripes** and a central six-pointed **Star of David** (*Magen David*) on a white field.',
      adoptedDate: '28 October 1948 (earlier 1897 Zionist Congress banner design)',
      designerOrOrigin: 'Inspired by the traditional Jewish *tallit* prayer shawl; earliest version attributed to David Wolffsohn (1891–1897)',
      overview:
        'A white rectangular banner in exact 8:11 proportion crossed near top and bottom by two horizontal deep-blue stripes (each 5/32 of height) enclosing an outlined blue six-pointed Star of David at centre.',
      symbolsAndColors: [
        {
          name: 'White Field',
          hex: '#FFFFFF',
          proportionNote: 'Main background and horizontal border bands',
          officialMeaning:
            'Recalls the white linen or wool fabric of the traditional Jewish **tallit** (*prayer shawl*), symbolising purity and peace.',
        },
        {
          name: 'Two Deep Blue Stripes',
          hex: '#0038B8',
          proportionNote: 'Two horizontal bands near upper and lower edges',
          officialMeaning:
            'Inspired by the **tekhelet** (deep sky-blue) stripes woven across a *tallit* prayer shawl.',
        },
        {
          name: 'Outlined Star of David (*Magen David*)',
          hex: '#0038B8',
          proportionNote: 'Centred hexagram formed by two interlocking equilateral triangles',
          officialMeaning:
            'Known in Hebrew as **Magen David** ("Shield of David"), the six-pointed star serves as an ancient artistic motif and modern symbol of **Jewish identity and heritage**.',
        },
      ],
      evolution: [
        {
          era: '1891–1948',
          title: 'Early Zionist Congress Tallit Banner',
          summary:
            'Proposed by David Wolffsohn for the First Zionist Congress in **1897**—adapting an 1885–1891 Rishon LeZion pioneer banner—two blue stripes and a Star of David symbolised hope for a Jewish homeland.',
          colors: ['#FFFFFF', '#0038B8'],
          layout: 'emblem',
        },
        {
          era: '1948–Present',
          title: 'Official National Flag of Israel',
          summary:
            'Adopted by Israel’s Provisional Council of State on **28 October 1948** in **8:11** proportions, keeping the stark blue-and-white *tallit* motif.',
          colors: ['#FFFFFF', '#0038B8'],
          layout: 'emblem',
        },
      ],
      recap: [
        'Israel’s 8:11 flag adapts the stripes of a traditional Jewish *tallit* prayer shawl.',
        'Deep blue (#0038B8) and white frame the central six-pointed **Star of David** (*Magen David*).',
        'Adopted officially on **28 October 1948** from the 1897 Zionist Congress banner.',
      ],
      krisCommentary: {
        intro: {
          expression: 'curious',
          text: "Look at the **8:11** aspect ratio—almost a square compared to 1:2 flags! Those exact dimensions come straight from wrapping a **tallit prayer shawl** neatly as a banner.",
        },
        anatomy: {
          expression: 'explaining',
          text: "Watch closely: the **Star of David** isn't solid blue—it is formed from **six crisp interlocking lines** forming two overlapping equilateral triangles.",
        },
        meanings: {
          expression: 'friendly',
          text: "In biblical times, the prized blue dye **tekhelet** came from a tiny Mediterranean sea snail (*Hexaplex trunculus*), giving ancient ceremonial threads their vivid cobalt shade.",
        },
        evolution: {
          expression: 'surprised',
          text: "Before picking the *tallit* design in 1897, Theodor Herzl originally sketched a white flag with **seven golden stars** representing a seven-hour workday—before delegates chose Wolffsohn's blue-and-white shawl concept instead.",
        },
        recap: {
          expression: 'determined',
          text: "Flag clear. Next stop Chapter 02—ancient Levantine kingdoms, Jerusalem's layered history, and 1948 statehood.",
        },
      },
    },
    history: {
      intro:
        'At a crossroads sacred to **Judaism, Christianity, and Islam**, ancient **Israelite and Judean** kingdoms left stone fortresses like **Masada** before centuries of Roman, Byzantine, Islamic, Crusader, and Ottoman rule preceded **Israel’s 1948 founding** and ongoing regional conflict.',
      ancientRoots:
        'Iron Age **Israel and Judah** centred around **Jerusalem** and the First and Second Temples—documented in Dead Sea Scrolls preserved at **Qumran** and **Masada’s** first-century cliff fortress—before Roman devastation sparked the global Jewish diaspora alongside multi-faith communities remaining in the Levant.',
      milestones: [
        {
          period: '1880s–1947',
          title: 'Modern Zionism, British Mandate & UN Partition Plan',
          summary:
            'Seeking refuge from European persecution, waves of Jewish immigration built agricultural *kibbutzim* and **Tel Aviv** (1909) during late Ottoman and British Mandate rule, sparking tensions with local Arab Palestinians that led to the **1947 UN Partition Plan**.',
        },
        {
          period: '1948',
          title: 'Declaration of Independence & War',
          summary:
            'On **14 May 1948**, **David Ben-Gurion** proclaimed the **State of Israel**, followed immediately by the 1948 Arab–Israeli War—creating sovereign Israel alongside massive displacement of Palestinian Arabs (*Nakba*) and regional armistice lines.',
          keyFigure: 'David Ben-Gurion',
        },
        {
          period: '1967–Present',
          title: 'Tech Growth, Peace Treaties & Unresolved Conflict',
          summary:
            'Shaped by major wars including **1967** (bringing the West Bank, East Jerusalem, Gaza, and Golan Heights under Israeli control), peace treaties with **Egypt (1979)** and **Jordan (1994)**, and a high-tech economy, Israel faces deep unresolved conflict with Palestinians and regional neighbours.',
        },
      ],
      modernNation:
        'A parliamentary democracy recognised globally for biomedical research, semiconductors, and water technology, while navigating intense domestic debates and continuing Israeli–Palestinian conflict.',
      recap: [
        'Ancient kingdoms of **Israel and Judah**, **Dead Sea Scrolls**, and **Masada** anchor millennia of heritage.',
        '**David Ben-Gurion** declared the **State of Israel** on **14 May 1948** amid war and regional upheaval.',
        'Modern Israel combines high-tech innovation and peace treaties with Egypt and Jordan alongside unresolved Israeli–Palestinian conflict.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Few patches of Earth hold as many historical layers in one valley as **Jerusalem**—sacred simultaneously to Jews, Christians, and Muslims.",
        },
        roots: {
          expression: 'curious',
          text: "In **1947**, a young Bedouin shepherd tossing a stone into a desert cliff cave above the Dead Sea heard pottery shatter—accidentally discovering the **2,000-year-old Dead Sea Scrolls**.",
        },
        timeline: {
          expression: 'explaining',
          text: "The year **1948** carries two deeply felt histories side by side: celebrated by Israelis as independence, and mourned by Palestinians as the *Nakba* ('catastrophe') of displacement.",
        },
        modern: {
          expression: 'happy',
          text: "Despite scarce rainfall and tiny size, Israel's researchers helped pioneer USB flash drives, desalination membranes, and precision medical imaging.",
        },
        recap: {
          expression: 'determined',
          text: "History reviewed. Next stop Chapter 03—from snowy Galilee hills down to Earth's lowest dry-land basin at the Dead Sea.",
        },
      },
    },
    country: {
      intro:
        'Packing stark geographic contrasts into a narrow Mediterranean strip, Israel sweeps from green **Galilee** highlands and fertile **Coastal Plains** to the arid **Negev Desert** and the sunken **Dead Sea** rift.',
      landscapeOverview:
        'Sandy beaches line the **Mediterranean Coastal Plain**, rising eastward into terraced limestone **Judean and Galilean hills**. Farther east plunges the **Jordan Rift Valley**, dropping to the **Dead Sea** (~-430 m), while southern **Negev** plateaus hide giant erosion basins like **Makhtesh Ramon**.',
      climateAndEcosystems:
        'Sunny Mediterranean summers and brief winter rains nourish olive groves and citrus orchards in the north before fading into hyper-arid desert south of Be’er Sheva. Twice yearly, **hundreds of millions of migrating birds** funnel along the **Hula Valley** flyway between Europe and Africa.',
      features: [
        {
          name: 'The Dead Sea (Jordan Rift Valley)',
          category: 'Lake',
          coords: [35.3625, 31.1997],
          metric: '~430 m below sea level — Earth’s lowest land elevation',
          summary: 'Hypersaline rift lake (~34% salinity) famous for effortless floating and mineral mud.',
        },
        {
          name: 'Makhtesh Ramon (Negev Crater)',
          category: 'Desert',
          coords: [34.8122, 30.6019],
          metric: '40 km long erosion *makhtesh* geological amphitheatre',
          summary: 'Unique desert erosion basin exposing rainbow sandstone, ammonite fossils, and Nubian ibex.',
        },
        {
          name: 'Masada Desert Plateau',
          category: 'Landmark',
          coords: [35.3536, 31.3156],
          metric: 'UNESCO ancient cliff fortress overlooking Dead Sea flats',
          summary: 'First-century BCE Herodian palace-fortress perched atop an isolated flat-topped mesa.',
        },
      ],
      majorCities: [
        { name: 'Jerusalem', role: 'Historic Hilltop Capital & Multi-Faith Holy City', coords: [35.2137, 31.7683] },
        { name: 'Tel Aviv-Yafo', role: 'Mediterranean Tech, Port & Bauhaus Hub', coords: [34.7818, 32.0853] },
        { name: 'Haifa', role: 'Mount Carmel Port City & Bahá’í Terraces', coords: [34.9896, 32.7940] },
        { name: 'Be’er Sheva', role: 'Negev Desert Research & Capital Gateway', coords: [34.7913, 31.2518] },
      ],
      recap: [
        'The **Dead Sea** sits roughly **430 metres below sea level**, making its shores Earth’s lowest exposed land.',
        'The **Negev Desert** holds **Makhtesh Ramon**, a 40-km-long erosion crater rather than a meteor impact.',
        '**Galilee**, the **Coastal Plain**, and the **Rift Valley** sit within hours of each other.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "On a map, Israel is narrower than New Jersey, yet driving three hours takes you from **snowy Mount Hermon slopes** down into coral reefs on the **Red Sea**.",
        },
        landscape: {
          expression: 'surprised',
          text: "Step into the **Dead Sea** and try to tread water—you literally can't sink! Its water is roughly **ten times saltier than the ocean**, popping you up like a cork.",
        },
        climate: {
          expression: 'curious',
          text: "Careful on quizzes: **Makhtesh Ramon** in the Negev looks like an asteroid crater, yet geologists classify it as a **makhtesh**—carved slowly by an ancient river eroding soft sandstone inside a dome.",
        },
        landmarks: {
          expression: 'happy',
          text: "Every spring and autumn, birdwatchers gather in northern **Hula Valley** as **half a billion storks, cranes, and eagles** glide overhead along the Great Rift flyway.",
        },
        recap: {
          expression: 'determined',
          text: "Geography complete. Let's inspect desert drip-farming, Tel Aviv's Bauhaus squares, and Hebrew's revival in Chapter 04.",
        },
      },
    },
    didYouKnow: {
      intro:
        'Precision **drip-irrigation** invented for arid soil, **Tel Aviv’s 4,000 Bauhaus buildings**, and the modern **revival of spoken Hebrew** highlight Israel’s ingenuity.',
      items: [
        {
          category: 'Innovation',
          title: 'Modern Drip-Irrigation Agriculture Took Off in Israel’s Deserts',
          detail:
            'Pioneered in the 1960s by water engineer **Simcha Blass** at Kibbutz Hatzerim, slow-release **drip irrigation** delivers exact water droplets straight to plant roots—cutting agricultural water waste dramatically and turning arid **Negev** dunes into tomato and date farms.',
        },
        {
          category: 'Architecture',
          title: 'Tel Aviv’s "White City" Holds Over 4,000 UNESCO Bauhaus Buildings',
          detail:
            'Designed during the 1930s–1940s by Jewish architects trained at Germany’s **Bauhaus** school, Tel Aviv preserves the **world’s largest concentration of International Style modernist buildings**, adapted with shaded balconies and strip windows for sunny coastal breezes.',
        },
        {
          category: 'Culture',
          title: 'Hebrew Is the World’s Most Famous Revived Spoken Language',
          detail:
            'Used primarily for prayer and scholarly texts for nearly two millennia, **Hebrew** was revived into an everyday spoken tongue starting in late-1800s Jerusalem through linguist **Eliezer Ben-Yehuda**—today spoken daily by millions.',
        },
      ],
      recap: [
        'Precision **drip irrigation** and seawater desalination help Israel recycle nearly 90% of municipal wastewater for farms.',
        'Tel Aviv’s UNESCO **White City** holds the world’s largest cluster of **Bauhaus** architecture.',
        'Modern **Hebrew** represents history’s most sweeping revival of a classical written language into everyday speech.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Leaky hose pipes near a big backyard tree sparked a farming revolution, while an ancient liturgical language came back to life in playgrounds—Chapter 04!",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Engineer **Simcha Blass** spotted one giant healthy tree thriving beside a slow-leaking water coupling where neighbouring trees barely grew—sparking modern plastic **drip emitters** used worldwide today.",
        },
        discoveriesB: {
          expression: 'happy',
          text: "Look closely at Tel Aviv's **White City** balconies: sleek rounded corners and shaded 'thermometer' stairwell windows weren't just artistic—they cooled apartments long before air conditioning.",
        },
        recap: {
          expression: 'proud',
          text: "Toda! Israel is stamped in MY ATLAS. Ready to travel south to the dhow harbours of Kuwait next?",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Dead Sea buoyancy, desert drip irrigation, and Bauhaus boulevards—Israel is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'White City of Tel-Aviv & Masada Archaeological Site', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/il', year: '2024' },
    { title: 'Israel Country Profile, Geography & Flag History', publisher: 'Encyclopaedia Britannica', url: 'https://www.britannica.com/place/Israel', year: '2024' },
    { title: 'Dead Sea Elevation & Water Levels', publisher: 'U.S. Geological Survey / NASA Earth Observatory', url: 'https://earthobservatory.nasa.gov/', year: '2023' },
  ],
};
