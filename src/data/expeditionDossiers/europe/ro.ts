import type { CountryExpeditionDossier } from '../../../types/expedition';

export const ROMANIA_DOSSIER: CountryExpeditionDossier = {
  code: 'ro',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Curving around the great stone arc of the Carpathian Mountains straight down to the Danube’s vast reed-filled Black Sea delta, Romania stands out across Eastern Europe as a living Romance-language link back to Roman Dacia.',
    locationExplanation:
      'Straddling Central, Eastern, and Southeastern Europe north of the lower Danube, Romania borders Ukraine, Moldova, Bulgaria, Serbia, and Hungary while opening southeastward onto the Black Sea coast.',
    nationalHighlight:
      'From wild brown bears roaming ancient Carpathian valleys to vibrant blue-walled **Bucovina painted monasteries** and the 300-bird-species **Danube Delta**, Romania pairs dramatic mountains with monumental wetlands.',
    krisA1: {
      expression: 'curious',
      text: "Bună! Welcome to Romania! Look at those upright cobalt-blue, golden-yellow, and vermilion bars—in December 1989 cheering citizens literally cut the old regime's crest straight out of the middle yellow bar, waving flags with round holes overhead!",
    },
    krisA2: {
      expression: 'explaining',
      text: "Trace the giant horseshoe curve of the Carpathian Mountains wrapping around green Transylvania on the map—steering the mighty Danube east into one vast reed labyrinth along the Black Sea!",
    },
    krisA3: {
      expression: 'excited',
      text: "A Romance sister language to Italian and Spanish right beside Slavic neighbours, Europe's second-largest river delta, and vivid exterior frescoes—let's unlock all four chapters!",
    },
  },
  chapters: {
    flag: {
      intro:
        'United during **1848 Wallachian constitutional movements** and codified across **1861–1867** union of Moldavia and Wallachia, Romania’s vertical blue-yellow-red tricolour was dramatically reclaimed in **December 1989** when protesters clipped out the Communist emblem.',
      adoptedDate: '27 December 1989 (original tricolour 1848 / 1861–1867)',
      designerOrOrigin: '1848–1867 Romanian Principalities union commission; restored 1989',
      overview:
        'Three equal vertical stripes (`2:3` proportion)—cobalt blue along the hoist, chrome yellow centrally, and vermilion red on the fly.',
      symbolsAndColors: [
        {
          name: 'Cobalt Blue Stripe',
          hex: '#002B7F',
          proportionNote: 'Flagpole vertical third',
          officialMeaning:
            'Historically tied to Moldavian heraldry and clear skies—traditional 1848/modern usage emphasizes **Liberty** (*Libertate*) and coastal waters.',
        },
        {
          name: 'Chrome Yellow Stripe',
          hex: '#FCD116',
          proportionNote: 'Middle vertical third',
          officialMeaning:
            'Reflects golden Wallachian plains and autumn grain harvests—paired in patriotic interpretation with **Justice** (*Dreptate*).',
        },
        {
          name: 'Vermilion Red Stripe',
          hex: '#CE1126',
          proportionNote: 'Outer fly vertical third',
          officialMeaning:
            'Commemorates **Fraternity** (*Frăție*) alongside courage and civic devotion uniting historic provinces.',
        },
      ],
      evolution: [
        {
          era: '1867–1947',
          title: 'United Principalities & Kingdom Tricolour',
          summary:
            'Standardised vertical blue-yellow-red cleanly across unified Moldavia and Wallachia in 1867, matching today’s stripe order without emblems on civil banners.',
          colors: ['#002B7F', '#FCD116', '#CE1126'],
          layout: 'vertical',
        },
        {
          era: '1948–1989',
          title: 'Socialist Republic Crest & The 1989 “Flag With a Hole”',
          summary:
            'Between 1948 and 1989 state flags overlaid a central communist coat of arms onto the yellow bar—prompting crowds in December 1989 to scissor the crest out live on city squares.',
          colors: ['#002B7F', '#FCD116', '#CE1126'],
          layout: 'vertical',
        },
        {
          era: '1989–Present',
          title: 'Constitutional Blue–Yellow–Red Tricolour',
          summary:
            'Restored formally on 27 December 1989 (and codified in Article 12 of the 1991 Constitution) using bright European cobalt blue.',
          colors: ['#002B7F', '#FCD116', '#CE1126'],
          layout: 'vertical',
        },
      ],
      recap: [
        'Adopted as unified Moldavian–Wallachian colours in the 1860s echoing 1848 “Liberty, Justice, Fraternity” ideals.',
        'During December 1989 Revolution rallies, citizens punched out the regime emblem leaving iconic hole-centred tricolours.',
        'Restored clean blue-yellow-red stripes fly under Article 12 of Romania’s Constitution.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "No 20th-century revolution had a more visceral visual symbol than Romania's **1989 flag with a circular hole**: demonstrators took scissors directly to yellow stripes to erase dictatorship overnight!",
        },
        anatomy: {
          expression: 'curious',
          text: "Notice how historians distinguish Romania and Chad closely: Romania uses lighter cobalt blue `#002B7F` dating from 1860s European heraldry, whereas Chad uses noticeably deeper midnight indigo.",
        },
        meanings: {
          expression: 'happy',
          text: "In 1848, Romanian reformers expressly summed up blue, yellow, and red in three clear civic watchwords: *Libertate, Dreptate, Frăție*—Liberty, Justice, Brotherhood.",
        },
        evolution: {
          expression: 'explaining',
          text: "Notice too Moldova's sister tricolour across the Prut River shares identical stripes adorned with the Moldavian aurochs shield reflecting deep shared heritage.",
        },
        recap: {
          expression: 'determined',
          text: "Now let's walk back to Dacian fortresses, Trajan's Roman legions, 1859 unification, and modern Bucharest in Chapter 02!",
        },
      },
    },
    history: {
      intro:
        'Shaped by proud ancient **Dacians** absorbed partially into Emperor Trajan’s Roman **Dacia** (leaving a lasting Romance language island), medieval **Moldavia**, **Wallachia**, and **Transylvania** forged modern **Romania** across 1859 and 1918 before enduring fascism, harsh Nicolae Ceaușescu rule, and 1989 democratic rebirth.',
      ancientRoots:
        'Ancient **Geto-Dacians** under **Burebista** and **Decebalus** fortified terraced Carpathian sanctuary citadels (**Sarmizegetusa Regia**) before **Roman Emperor Trajan** conquered core provinces in **106 CE**—blending Latin colonists into Daco-Roman ancestors whose Latin speech remarkably endured for two millennia.',
      milestones: [
        {
          period: '1300s–1600s',
          title: 'Medieval Voivodeships: Mircea, Vlad III & Stephen the Great',
          summary:
            'Principalities of **Wallachia**, **Moldavia** (famed for **Stephen the Great’s** painted churches and defences), and autonomous **Transylvania** navigated Ottoman, Hungarian, and Polish empires—briefly united in **1600** under Wallachian prince **Michael the Brave** (*Mihai Viteazul*).',
          keyFigure: 'Stephen the Great & Alexandru Ioan Cuza',
        },
        {
          period: '1859, 1877 & 1918',
          title: 'Little Union, Independence & Greater Romania',
          summary:
            'Electing **Alexandru Ioan Cuza** jointly in **1859** merged Moldavia and Wallachia before 1877–78 independence; after World War I sacrifices, **1 December 1918** Alba Iulia assemblies joined Transylvania, Bukovina, and Bessarabia into **Greater Romania**.',
        },
        {
          period: '1947–1989 & Present',
          title: 'Communist Era, 1989 Revolution & EU Democracy',
          summary:
            'After painful WWII authoritarian/Holocaust tragedies and decades under dictator **Nicolae Ceaușescu’s** austerity regime, December 1989 uprisings in **Timișoara** and Bucharest restored multi-party democracy—leading into **NATO (2004)** and **EU (2007)** membership.',
        },
      ],
      modernNation:
        'Today Romania fuels fast-growing cybersecurity and software hubs in Cluj and Bucharest, automotive and renewable hydropower engineering, and Carpathian conservation.',
      recap: [
        'Roman rule after 106 CE established Romance speech across the Carpathian–Danube region.',
        'Alexandru Ioan Cuza united Wallachia and Moldavia in 1859 before 1918 Transylvanian union.',
        'Triggered in Timișoara in December 1989, civic protests restored European multi-party democracy.',
      ],
      krisCommentary: {
        intro: {
          expression: 'surprised',
          text: "Think about linguistic survival: surrounded completely by Hungarian, Ukrainian, Bulgarian, and Serbian neighbours, Romanians still speak a **Latin Romance language** directly descended from Roman soldiers and colonists in 106 CE!",
        },
        roots: {
          expression: 'curious',
          text: "In medieval Wallachia, ruthless ruler **Vlad the Impaler (Vlad Țepeș)**—real historical inspiration behind later Bram Stoker *Dracula* folklore—is remembered inside Romania primarily as a fierce wartime defender of borders!",
        },
        timeline: {
          expression: 'explaining',
          text: "Wait until you notice why Romanians mark National Day every **December 1st**: honoring the historic 1918 Alba Iulia Great Union assembly!",
        },
        modern: {
          expression: 'happy',
          text: "Today dynamic universities in Bucharest, Cluj-Napoca, and Iași anchor one of Europe's busiest tech and multilingual software ecosystems.",
        },
        recap: {
          expression: 'excited',
          text: "Ready to explore wild brown bear mountains along the Transfăgărășan road and bird-filled Danube marshes in Chapter 03?",
        },
      },
    },
    country: {
      intro:
        'Organized geographically like a concentric amphitheatre around the bowl-shaped **Transylvanian Plateau** enclosed by towering **Carpathian Mountains**, sweeping plains slope down outward to the vast **Danube Delta** wetland.',
      landscapeOverview:
        'The wooded arc of the **Eastern** and **Southern Carpathians (Transylvanian Alps)**—towering to **Moldoveanu Peak (2,544 m)** in the jagged **Făgăraș** range—shields rolling hilly **Transylvania** inside while draining outward across fertile **Moldavian** hills and flat **Wallachian** wheatlands toward the wide **Danube**, splitting near **Tulcea** into Europe’s second-largest marsh delta.',
      climateAndEcosystems:
        'Cold snowy mountain forests shelter Europe’s largest remaining healthy wild populations of **brown bears**, grey wolves, and lynx outside Russia, whereas warm Black Sea breezes bathe reedy floating islands inside the **Danube Delta**.',
      features: [
        {
          name: 'Danube Delta Biosphere Reserve',
          category: 'National Park',
          coords: [29.15, 45.05],
          metric: 'UNESCO ~4,152 km² marsh, lakes & floating reed beds',
          summary: 'Labyrinthine freshwater delta channels hosting 300+ bird species (pelicans, eagles, herons) along the Black Sea.',
        },
        {
          name: 'Moldoveanu Peak (Făgăraș Carpathians)',
          category: 'Mountain',
          coords: [24.736, 45.600],
          metric: '2,544 m (highest peak in Romania)',
          summary: 'Glacial alpine crest looming above dramatic winding hairpin switchbacks of the Transfăgărășan pass.',
        },
        {
          name: 'Transylvanian Saxon Villages & Bucovina Foothills',
          category: 'Landmark',
          coords: [25.88, 47.53],
          metric: 'UNESCO fortified hilltop churches & painted monasteries',
          summary: 'Misty rolling hills dotted with 15th–16th-century fortified stone sanctuaries and timber farmsteads.',
        },
      ],
      majorCities: [
        { name: 'Bucharest (București)', role: 'Dâmbovița River Capital & Cultural Hub', coords: [26.1025, 44.4268] },
        { name: 'Cluj-Napoca', role: 'Heart of Transylvania Tech & University City', coords: [23.6236, 46.7712] },
        { name: 'Timișoara', role: 'Western Banat 1989 Revolution Spark City', coords: [21.2087, 45.7489] },
        { name: 'Constanța', role: 'Principal Black Sea Ancient Tomis Port', coords: [28.6348, 44.1598] },
      ],
      recap: [
        'Carpathian ridges arc neatly around Transylvania peaking at 2,544-m Moldoveanu.',
        'The Danube empties into the Black Sea across Romania’s UNESCO-listed Danube Delta.',
        'Carpathian old-growth woods shelter Europe’s largest EU brown-bear population.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "No European river delta compares cleanly in wildness to **Romania's Danube Delta**: floating woven peat reed islands (*plaur*) actually drift seasonally across shallow lily ponds!",
        },
        landscape: {
          expression: 'curious',
          text: "Notice how neatly the Carpathian arc bends around central Romania—splitting medieval Transylvanian castles safely across high passes from southern Wallachian wheat fields.",
        },
        climate: {
          expression: 'happy',
          text: "Over 50% of all great white pelicans breeding across Europe nest calmly inside untouched Danube Delta reed lagoons every spring!",
        },
        landmarks: {
          expression: 'excited',
          text: "High above Făgăraș valleys coils the breathtaking 90-km **Transfăgărășan mountain highway**, climbing hairpin bends past glassy glacial **Lake Bâlea** at 2,034 metres!",
        },
        recap: {
          expression: 'proud',
          text: "Wait until Chapter 04—check glowing Voroneț Blue monastic frescoes, the world's heaviest parliament palace, and Latin roots!",
        },
      },
    },
    didYouKnow: {
      intro:
        'Vivid outdoor medieval murals weathering centuries of snow, colossal neoclassical civic stone, and surprising Latin heritage conclude Romania.',
      items: [
        {
          category: 'Architecture',
          title: 'Bucovina’s 15th-Century Painted Monasteries Glow Outside in All Weather',
          detail:
            'Built across northern Moldavia under Stephen the Great and successors, **UNESCO-listed churches like Voroneț and Sucevița** painted vivid narrative scenes directly across **outer exterior walls**—using crushed azure mineral pigment nicknamed **“Voroneț Blue”** that survived five hundred snowy winters unfaded!',
        },
        {
          category: 'Culture',
          title: 'An Island of Romance Language Inside Eastern Europe',
          detail:
            'Despite centuries surrounded by Hungarian, Bulgarian, Ukrainian, and Turkish speakers, modern **Romanian** preserves core Latin grammar (including definite articles attached to word ends like *om-ul*, “the man”) descended directly from Roman Dacia.',
        },
        {
          category: 'Architecture',
          title: 'Bucharest’s Palace of the Parliament Is Earth’s Heaviest Building',
          detail:
            'Ordered under Nicolae Ceaușescu in 1984 and finished post-revolution for Parliament and museums, the vast neoclassical **Palace of the Parliament** incorporates ~700,000 tonnes of steel/bronze, 1 million cubic metres of Romanian marble, and crystal chandeliers weighing roughly **4.1 million tonnes total**!',
        },
      ],
      recap: [
        'Painted Monasteries of Bucovina preserve brilliant 15th–16th-century “Voroneț Blue” outer frescoes.',
        'Romanian stands uniquely as a Latin Romance language spoken across Southeastern Europe.',
        'Bucharest’s Palace of the Parliament ranks globally as the heaviest inhabited structure by mass.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Lapis-bright blue outdoor murals defying 500 snowy winters AND a four-million-tonne parliament hall? Welcome to Chapter 04!",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Chemists studied Voroneț monastery's bright blue pigment for decades—realizing masters painted grounded azurite mineral directly atop damp lime plaster (*al fresco*) beneath steep cantilevered wooden roofs shielding rain!",
        },
        discoveriesB: {
          expression: 'happy',
          text: "And spot tiny rural cemeteries up in Maramureș like Săpânța's **Merry Cemetery**, where carved azure oak crosses celebrate neighbours' lives joyfully through gentle folk rhymes!",
        },
        recap: {
          expression: 'proud',
          text: "Mulțumesc! Romania is stamped in MY ATLAS! Ready for our 20th European country: sweeping golden wheatlands and Kozak heritage across Ukraine!",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Latin Dacian heritage, 300-bird Danube Delta, and Voroneț Blue—Romania is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Constitution of Romania (Art. 12 National Flag) & Historical Symbols', publisher: 'Romanian Government / Chamber of Deputies', url: 'https://www.cdep.ro', year: '2024' },
    { title: 'Danube Delta, Painted Churches of Moldavia & Historic Centre of Sighișoara', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org', year: '2024' },
    { title: 'Romania Country Overview, Demography & Geography', publisher: 'INS Romania / World Bank', url: 'https://www.worldbank.org/en/country/romania', year: '2023' },
  ],
};
