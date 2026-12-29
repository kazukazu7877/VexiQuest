import type { CountryExpeditionDossier } from '../../../types/expedition';

export const BURUNDI_DOSSIER: CountryExpeditionDossier = {
  code: 'bi',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Perched atop lush green ridges overlooking crystalline Lake Tanganyika, Burundi pairs sacred royal drumming traditions with some of the Nile and Congo basins’ highest headwaters.',
    locationExplanation:
      'A compact, densely populated nation in East Africa’s Great Lakes region, Burundi borders Rwanda to the north, Tanzania to the east and south, and the Democratic Republic of the Congo across Lake Tanganyika to the west.',
    nationalHighlight:
      'The three-star **saltire flag**, twin capitals **Gitega** and **Bujumbura**, **Lake Tanganyika**, and UNESCO **Karyenda** royal drummers define Burundi.',
    krisA1: {
      expression: 'friendly',
      text: "Mwiriwe! Welcome to Burundi! Look closely inside that crisp white circle—three six-pointed red stars outlined neatly in bright green!",
    },
    krisA2: {
      expression: 'explaining',
      text: "Here's a neat geography detail: in **2019**, hilltop **Gitega** officially became Burundi's political capital while lakeside **Bujumbura** stayed its bustling economic heart.",
    },
    krisA3: {
      expression: 'curious',
      text: "Wait until you hear how Burundian royal drummers balance heavy hollowed-tree drums and discover a spring linked to the mighty Nile—ready for Chapter 01?",
    },
  },
  chapters: {
    flag: {
      intro:
        'Originally adopted on **28 June 1967** (replacing an earlier royal drum emblem) and finalised in **1982** with its current 3:5 proportions, Burundi’s flag uses a bold white diagonal cross dividing green and red triangles around three central stars.',
      adoptedDate: '28 June 1967 (3:5 ratio standardised 27 September 1982)',
      designerOrOrigin: 'Post-republican national design adapted after the 1966 abolition of the monarchy',
      overview:
        'A 3:5 white saltire (diagonal cross) dividing red top and bottom triangles from green hoist and fly triangles, centred on a white disc bearing three six-pointed red stars fimbriated in green.',
      symbolsAndColors: [
        {
          name: 'Green Triangles',
          hex: '#1EB53A',
          proportionNote: 'Left (hoist) and right (fly) wedges',
          officialMeaning:
            'Symbolises hope, agricultural fertility, and optimism for Burundi’s future.',
        },
        {
          name: 'Red Triangles',
          hex: '#CE1126',
          proportionNote: 'Top and bottom wedges',
          officialMeaning:
            'Commemorates the suffering and struggles endured in winning national independence.',
        },
        {
          name: 'White Saltire, Disc & Three Stars',
          hex: '#FFFFFF',
          proportionNote: 'Diagonal cross, central circle, and three green-edged red stars',
          officialMeaning:
            'White stands for peace; the three six-pointed stars represent Burundi’s national motto—*Unity, Work, Progress* (*Ubumwe, Ibikorwa, Amajambere*)—as well as the country’s three main communities.',
        },
      ],
      evolution: [
        {
          era: '1962–1966',
          title: 'Kingdom of Burundi Royal Banner',
          summary:
            'At independence in 1962, the central white disc displayed a traditional *karyenda* sacred drum and a sorghum stalk representing the *mwami* monarchy.',
          colors: ['#CE1126', '#1EB53A', '#FFFFFF'],
          layout: 'emblem',
        },
        {
          era: '1967–Present',
          title: 'Republic of Burundi Three-Star Flag',
          summary:
            'After the republic was proclaimed, three six-pointed stars replaced the royal drum and sorghum, with the 3:5 ratio confirmed in 1982.',
          colors: ['#CE1126', '#FFFFFF', '#1EB53A'],
          layout: 'emblem',
        },
      ],
      recap: [
        'White saltire stands for peace; green symbolises hope; red honours independence struggles.',
        'Three six-pointed red stars edged in green represent Unity, Work, Progress and Burundi’s people.',
        'Before 1967, the central disc showed a royal karyenda drum and sorghum stalk.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Count the points on those three red stars—**six points** each, not five! That makes Burundi's flag stand out right away across Africa.",
        },
        anatomy: {
          expression: 'curious',
          text: "Notice how each red star gets a crisp **green outline** so it pops vividly against the snowy white circle—classic heraldic contrast.",
        },
        meanings: {
          expression: 'happy',
          text: "Together, the three stars mirror Burundi's three-word motto: **Unity, Work, Progress**—arranged in a balanced triangle!",
        },
        evolution: {
          expression: 'surprised',
          text: "In November 1966, for just a few days after the monarchy ended, someone briefly flew a version with the drum erased—leaving an empty white circle until the three stars arrived!",
        },
        recap: {
          expression: 'determined',
          text: "Let's march into Chapter 02—from the pre-colonial **Kingdom of Burundi** (*mwami* kings) to 1962 independence and modern **Gitega**.",
        },
      },
    },
    history: {
      intro:
        'Rooted in the pre-colonial **Kingdom of Burundi** governed by *mwami* monarchs and regional *ganwa* princes, Burundi emerged from German and Belgian colonial rule in **1962** before navigating decades of conflict toward constitutional renewal.',
      ancientRoots:
        'By the 16th and 17th centuries, a unified **Kingdom of Burundi** coalesced around highland pastures and sacred royal capitals near **Gitega** and **Muramvya**. Under kings bearing rotating dynastic names (*Ntare*, *Mwezi*, *Mutaga*, *Mwambutsa*), royal drum sanctuaries anchored law and seasonal harvest festivals (*Umuganuro*).',
      milestones: [
        {
          period: '1890–1962',
          title: 'German East Africa, Belgian Ruanda-Urundi & Independence',
          summary:
            'Incorporated into German East Africa in **1890** and administered by Belgium after World War I as **Ruanda-Urundi**, Burundi regained independence on **1 July 1962** under **King Mwambutsa IV** after nationalist leader **Prince Louis Rwagasore** inspired broad unity before his 1961 assassination.',
          keyFigure: 'Prince Louis Rwagasore',
        },
        {
          period: '1966–2005',
          title: 'Republic, Conflict & Arusha Peace Accords',
          summary:
            'Following the **1966** overthrow of the monarchy and devastating cycles of ethnic and civil conflict in **1972** and **1993–2005**, the **Arusha Peace Agreement** paved the way for power-sharing governance.',
        },
        {
          period: '2019–Present',
          title: 'Return of the Political Capital to Gitega',
          summary:
            'In **January 2019**, Burundi formally shifted its political capital from lakeside **Bujumbura** back to central **Gitega**, honouring its historical heartland while Bujumbura remains the commercial gateway.',
        },
      ],
      modernNation:
        'Speaking **Kirundi** nationwide alongside French and English, Burundi relies heavily on highland coffee, tea plantations, Lake Tanganyika fisheries, and regional trade within the East African Community.',
      recap: [
        'The pre-colonial Kingdom of Burundi flourished under mwami kings and royal drum traditions.',
        'Independent on 1 July 1962 after German and Belgian rule, with Prince Louis Rwagasore honoured as national hero.',
        'Gitega became Burundi’s official political capital in 2019 while Bujumbura stayed the economic hub.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Burundi wasn't drawn as a random colonial line—its borders closely follow the historic **Kingdom of Burundi** ruled for centuries by the *mwami*.",
        },
        roots: {
          expression: 'curious',
          text: "Think of those four royal names—*Ntare, Mwezi, Mutaga, Mwambutsa*—rotating in an exact four-generation cycle so historians can trace Burundian dynasties back to the 1600s.",
        },
        timeline: {
          expression: 'surprised',
          text: "Burundi's **1 July 1962** Independence Day shares the exact same date as neighbouring **Rwanda**, when Belgian-administered Ruanda-Urundi split into two independent nations!",
        },
        modern: {
          expression: 'happy',
          text: "Moving the political capital up to cool, central **Gitega** in 2019 put government right near the country's geographic middle!",
        },
        recap: {
          expression: 'determined',
          text: "Ready for Chapter 03? We're gazing out across deep **Lake Tanganyika** and tracing waters headed for both the **Congo** and the **Nile**.",
        },
      },
    },
    country: {
      intro:
        'Straddling the steep **Albertine Rift** divide between Central and East Africa, Burundi packs towering mountain ridges, terraced banana hills, and the deep blue trench of **Lake Tanganyika** into one of Africa’s smallest mainland territories.',
      landscapeOverview:
        'Rising sharply east from **Lake Tanganyika (772 m)** along the **Congo–Nile Crest**, ridges peak at **Mount Heha (2,684 m)** before sloping gently eastward across central highland plateaus drained by the **Ruvubu** and **Kagera** river systems.',
      climateAndEcosystems:
        'Highland elevations temper Burundi’s equatorial latitude into pleasant spring-like mornings and misty dry-season ridges, sheltering chimpanzees in **Kibira National Park**, hippos in the **Rusizi** delta, and hundreds of endemic cichlid fishes along Lake Tanganyika’s rocky shores.',
      features: [
        {
          name: 'Lake Tanganyika Shoreline',
          category: 'Lake',
          coords: [29.23, -3.34],
          metric: 'World’s 2nd deepest & 2nd oldest freshwater lake (1,470 m max depth)',
          summary: 'Rift-valley inland sea teeming with over 250 colourful endemic cichlid fish species.',
        },
        {
          name: 'Mount Heha',
          category: 'Mountain',
          coords: [29.4986, -3.6033],
          metric: '2,684 m (Burundi’s highest summit)',
          summary: 'Highland peak along the Burundi Highlands overlooking Lake Tanganyika to the west.',
        },
        {
          name: 'Ruvubu National Park & Headwaters',
          category: 'National Park',
          coords: [30.35, -3.1],
          metric: '508 km² gallery forest and savannah along the Ruvubu River',
          summary: 'Major tributary corridor feeding the Kagera River toward Lake Victoria and the White Nile.',
        },
      ],
      majorCities: [
        { name: 'Gitega', role: 'Political Capital (since 2019)', coords: [29.9306, -3.4271] },
        { name: 'Bujumbura', role: 'Economic Capital & Lake Tanganyika Port', coords: [29.3614, -3.3614] },
        { name: 'Ngozi', role: 'Northern Highland Coffee Hub', coords: [29.8306, -2.9075] },
        { name: 'Rumonge', role: 'Lakeshore Fishing & Palm-Oil Town', coords: [29.4386, -3.9736] },
      ],
      recap: [
        'Burundi straddles the Congo–Nile Divide, sending west-flowing streams to Tanganyika and east-flowing waters toward the Nile.',
        'Lake Tanganyika forms the western border and holds extraordinary freshwater biodiversity.',
        'Mount Heha reaches 2,684 m above terraced central plateaus.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Stand on the **Congo–Nile Crest** during a rainstorm: droplets falling on the western slope rush down to Lake Tanganyika and the Atlantic via the Congo—while eastern drops head all the way to Egypt via the Nile.",
        },
        landscape: {
          expression: 'surprised',
          text: "Look how dramatically the land drops from **Mount Heha (2,684 m)** right down to **Bujumbura (772 m)** along the lakeshore—nearly two kilometres of elevation change in a short drive!",
        },
        climate: {
          expression: 'curious',
          text: "Underneath Lake Tanganyika's clear surface swim **over 250 cichlid fish species** found nowhere else on Earth—each rocky cove hosts its own bright colour morphs.",
        },
        landmarks: {
          expression: 'happy',
          text: "In northern **Kibira National Park**, cool cloud-forest mist clings to ancient bamboo groves sheltering lively troops of chimpanzees and colobus monkeys.",
        },
        recap: {
          expression: 'determined',
          text: "Wait until Chapter 04—let's hear thunderous **Karyenda** drums and visit a hilltop pyramid marking a famous Nile source.",
        },
      },
    },
    didYouKnow: {
      intro:
        'From sacred royal drums played in hypnotic choreography to a stone pyramid celebrating the southernmost Nile spring and one shared mother tongue across the entire country, Burundi is full of surprises.',
      items: [
        {
          category: 'Tradition',
          title: 'Burundi’s Royal Drummers Are UNESCO Intangible Cultural Heritage',
          detail:
            'Inscribed by UNESCO in **2014**, the **Ritual Dance of the Royal Drum** features drummers balancing massive hollowed *cordia* wood drums (*karyenda* and *ingoma*) atop their heads as they march, leap, and beat thunderous polyrhythms together.',
        },
        {
          category: 'Geography',
          title: 'Rutovu Hosts the Famous Southernmost Source of the Nile Marker',
          detail:
            'At **Kasumo** near **Rutovu** in southern Burundi, a small stone pyramid marks the southernmost headwater spring feeding the **Ruvyironza → Ruvubu → Kagera → White Nile** journey roughly **6,650 km** to the Mediterranean Sea.',
        },
        {
          category: 'Culture',
          title: 'Nearly Every Citizen Shares One National Language: Kirundi',
          detail:
            'Unlike most African nations with dozens of distinct tongues, virtually all Burundians speak **Kirundi** as a shared first language, richly filled with proverbs (*imigani*), praise poetry, and call-and-response greetings.',
        },
      ],
      recap: [
        'UNESCO-honoured royal drummers carry giant wooden drums atop their heads in synchronised ceremonies.',
        'A spring near Rutovu in southern Burundi marks the southernmost headwater of the Nile system.',
        'Kirundi unites nearly the entire population through shared language and oral poetry.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Thundering royal drums, a tiny spring feeding the mighty Nile, and a nation speaking one poetic tongue—Chapter 04!",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Seeing **Burundi's royal drummers** balance a heavy wooden drum on one hand and their head while spinning mid-air to the beat is unforgettable!",
        },
        discoveriesB: {
          expression: 'happy',
          text: "And imagine dipping your fingers into a quiet mossy trickle at **Rutovu**—knowing that tiny stream joins the Kagera, Lake Victoria, and eventually flows past Cairo's pyramids!",
        },
        recap: {
          expression: 'proud',
          text: "Murakoze! Burundi is stamped in MY ATLAS! Next up, let's head deep into the rainforests of the **Central African Republic**!",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Six-pointed stars, deep Lake Tanganyika, and thunderous Karyenda royal drums—Burundi is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Ritual Dance of the Royal Drum', publisher: 'UNESCO Intangible Cultural Heritage', url: 'https://ich.unesco.org/en/RL/ritual-dance-of-the-royal-drum-00989', year: '2024' },
    { title: 'Burundi Country Overview & Data', publisher: 'World Bank', url: 'https://www.worldbank.org/en/country/burundi', year: '2023' },
    { title: 'Lake Tanganyika Biodiversity & Geography', publisher: 'Encyclopædia Britannica', url: 'https://www.britannica.com/place/Burundi', year: '2024' },
  ],
};
