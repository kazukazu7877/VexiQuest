import type { CountryExpeditionDossier } from '../../../types/expedition';

export const LATVIA_DOSSIER: CountryExpeditionDossier = {
  code: 'lv',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Set along the curved **Gulf of Riga** where medieval Hanseatic spires meet Europe’s finest **Art Nouveau** streets and vast pine-and-birch forests covering half the country, Latvia blends Baltic folklore with modern digital life.',
    locationExplanation:
      'At the heart of the **Baltic States** in Northern Europe, Latvia borders Estonia to the north, Russia to the east, Belarus to the southeast, Lithuania to the south, and faces the **Baltic Sea** to the west.',
    nationalHighlight:
      'Attested back to **1280** in the *Livonian Rhymed Chronicle*, Latvia’s dark carmine-red-white-red banner waves above **Riga’s UNESCO Old Town**, Europe’s widest waterfall (**Ventas Rumba**), and Baltic **Song and Dance** choral festivals.',
    krisA1: {
      expression: 'friendly',
      text: "Sveiki! Welcome to Latvia. Look closely at that deep **carmine-maroon** shade and narrow **1/5-height** white stripe—an ancient Baltic design recorded in 1280.",
    },
    krisA2: {
      expression: 'explaining',
      text: "Follow the **Daugava River** northwestward on the map straight into the sheltered **Gulf of Riga**, flanked by four historic regions: Kurzeme, Zemgale, Vidzeme, and Latgale.",
    },
    krisA3: {
      expression: 'curious',
      text: "Did you know more than **50% of Latvia** is green woodland, or that Riga holds over **800 Art Nouveau buildings**? Let's explore.",
    },
  },
  chapters: {
    flag: {
      intro:
        'Re-adopted formally upon restoring independence (**1990**; first national standard **1918–1940**), Latvia’s carmine-red and white banner is documented in the **1280 *Livonian Rhymed Chronicle***—making it one of the oldest flag descriptions in Europe.',
      adoptedDate: '27 February 1990 (originally adopted 1918; attested in 1280 chronicle)',
      designerOrOrigin: 'Standardised in 1917–1921 by artist Ansis Cīrulis based on the 13th-century Cēsis chronicle banner',
      overview:
        'A **1:2** horizontal banner in deep **carmine-red** (*Latvian red*) divided horizontally in **2:1:2** proportions by a crisp **narrow white stripe** across the centre.',
      symbolsAndColors: [
        {
          name: 'Deep Carmine-Red ("Latvian Red") Bands',
          hex: '#9E3039',
          proportionNote: 'Top and bottom bands, each 2/5 of total flag height',
          officialMeaning:
            'Derived from medieval chronicled Cēsis banners; legend recounts a wounded Latgalian leader wrapped in a white sheet stained red except beneath his body, symbolising courage and sacrifice.',
        },
        {
          name: 'Narrow White Central Stripe',
          hex: '#FFFFFF',
          proportionNote: 'Middle horizontal band (1/5 of flag height)',
          officialMeaning:
            'Represents truth, honour, and the clear dividing ribbon of peace and Daugava river heritage.',
        },
      ],
      evolution: [
        {
          era: 'c. 1280',
          title: 'Chronicle Banner of Cēsis (Wenden)',
          summary:
            'The *Livonian Rhymed Chronicle* records local militia carrying a "red banner with a white stripe" in 1279–1280—the earliest written reference to the design.',
          colors: ['#9E3039', '#FFFFFF'],
          layout: 'horizontal',
        },
        {
          era: '1918–1940 & 1990–Present',
          title: 'Republic of Latvia National Flag',
          summary:
            'Adopted as the Republic’s flag in 1918–1921, suppressed during Soviet rule (1940–1990), and triumphantly restored in February 1990.',
          colors: ['#9E3039', '#FFFFFF'],
          layout: 'horizontal',
        },
      ],
      recap: [
        'Uses a distinctive deep carmine-red ("Latvian red") rather than bright scarlet, in 2:1:2 stripe proportions.',
        'Attested in the 1280 *Livonian Rhymed Chronicle*, among Europe’s oldest documented flag patterns.',
        'Restored officially on 27 February 1990 ahead of full Baltic independence.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Spot the two instant clues separating **Latvia** from **Austria**: Latvia uses a rich **deep maroon-carmine**, and its white stripe is **half as tall** as each red band (2:1:2 in 1:2 ratio).",
        },
        anatomy: {
          expression: 'curious',
          text: "Notice how crisp that narrow white ribbon looks cutting cleanly across dark carmine.",
        },
        meanings: {
          expression: 'friendly',
          text: "While medieval chroniclers wrote down the red-white-red banner around 1280, modern artist Ansis Cīrulis picked that signature deep maroon tone in 1917.",
        },
        evolution: {
          expression: 'surprised',
          text: "Even during Soviet decades when displaying the flag carried harsh penalties, families quietly kept folded maroon-white-maroon banners hidden inside attics until **1988–1990**.",
        },
        recap: {
          expression: 'determined',
          text: "Next stop Chapter 02—Hanseatic Riga merchants, 1918 statehood, the 1989 Baltic Way human chain, and modern Latvia.",
        },
      },
    },
    history: {
      intro:
        'Inhabited by Baltic **Latgalian, Semigallian, Couronian, and Finnic Liv** peoples trading amber along the Daugava River, Latvia grew around Hanseatic **Riga** before winning independence in **1918**, enduring WWII and Soviet occupation, and uniting peacefully in **1991**.',
      ancientRoots:
        'Baltic amber travelled from Kurzeme beaches clear to ancient Rome centuries before German Livonian crusaders founded **Riga** in **1201 CE**, turning its Daugava harbour into a major **Hanseatic League** timber, flax, and grain port.',
      milestones: [
        {
          period: '1918–1940',
          title: 'First Republic of Latvia & Cultural Awakening',
          summary:
            'Proclaiming independence on **18 November 1918**, Latvians built a parliamentary republic, standardised education in Latvian, and expanded Riga’s modern industry before **1940 Soviet** and **1941–1944 Nazi** occupations.',
          keyFigure: 'Jānis Čakste (first President) & Kārlis Ulmanis',
        },
        {
          period: '1989–1991',
          title: 'The Baltic Way & Restored Independence',
          summary:
            'On **23 August 1989**, roughly two million Estonians, Latvians, and Lithuanians linked hands in a **675-km human chain** from Tallinn through **Riga** to Vilnius—leading cleanly to restored Latvian independence in **August 1991**.',
        },
        {
          period: '2004–Present',
          title: 'European Union, NATO & Eurozone Member',
          summary:
            'Joining both **NATO** and the **European Union** in **2004** and adopting the **Euro** in **2014**, modern Latvia thrives in forestry, timber design, logistics, and clean tech.',
        },
      ],
      modernNation:
        'A Baltic parliamentary republic led by Riga’s creative tech and port sectors while preserving deep rural traditions of choral *dainas* folk songs and midsummer *Jāņi* celebrations.',
      recap: [
        'Founded in 1201, Riga prospered as a leading medieval Hanseatic League Baltic trading port.',
        'Latvia first declared independence on 18 November 1918 and restored sovereignty in August 1991.',
        'The 1989 Baltic Way human chain linked Riga peacefully with Tallinn and Vilnius.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Every **18 November**, Riga's Freedom Monument (*Brīvības piemineklis*) glows with thousands of candles honouring 1918 independence.",
        },
        roots: {
          expression: 'curious',
          text: "Long before modern borders, golden **Baltic amber** washed ashore on western Kurzeme beaches was traded down Europe's Amber Road.",
        },
        timeline: {
          expression: 'surprised',
          text: "Imagine **two million people** holding hands across three nations without smartphones—the **1989 Baltic Way** stretched right across Riga's Daugava bridges.",
        },
        modern: {
          expression: 'happy',
          text: "Today Latvia's vast sustainable spruce and birch forests power modern timber architecture and wood-export engineering across Europe.",
        },
        recap: {
          expression: 'determined',
          text: "Time for Chapter 03—let's explore Europe's widest waterfall, Gauja sandstone caves, and 500 km of sandy Baltic beaches.",
        },
      },
    },
    country: {
      intro:
        'Gently carved by Ice Age glaciers into rolling moraine hills, amber-washed sandy coastlines, mossy raised peat bogs, and winding **Daugava** and **Gauja** river valleys, Latvia is one of Europe’s greenest nations.',
      landscapeOverview:
        'Roughly **52% of Latvia** is covered in pine, spruce, and birch forests alongside **over 2,200 lakes**; eastern **Vidzeme** hills climb modestly to **Gaiziņkalns (311.5 m)** while western **Kurzeme** hosts **Ventas Rumba**—a **249-metre-wide** limestone cascade across the Venta River.',
      climateAndEcosystems:
        'Temperate maritime–continental seasons bring breezy ~20 °C summers and snowy Baltic winters; **Kemeri National Park** boardwalks cross ancient sulfur-spring raised bogs while **Gauja National Park** shelters black storks, beavers, and Devonian red sandstone cliffs.',
      features: [
        {
          name: 'Ventas Rumba Waterfall (Kuldīga)',
          category: 'River',
          coords: [21.976, 56.969],
          metric: '249 m wide (up to 275 m in spring flood) — Europe’s widest natural waterfall',
          summary: 'Low ~2-metre dolomite ledge across the Venta River where jumping salmon and vimba fish leap upstream each spring.',
        },
        {
          name: 'Gauja National Park & Gutmanis Cave',
          category: 'National Park',
          coords: [24.84, 57.17],
          metric: '917 km² park; Gutmanis is the Baltics’ widest sandstone grotto',
          summary: 'Steep Devonian sandstone river valley lined with medieval Turaida and Sigulda castles.',
        },
        {
          name: 'Cape Kolka & Slītere Pine Coast',
          category: 'Coast',
          coords: [22.605, 57.758],
          metric: 'Meeting point of the open Baltic Sea and Gulf of Riga',
          summary: 'Dramatic sandy horn where two sea currents collide beside white-sand beaches and migratory bird flyways.',
        },
      ],
      majorCities: [
        { name: 'Riga', role: 'Daugava River National Capital & Baltic Metropolis', coords: [24.1052, 56.9496] },
        { name: 'Daugavpils', role: 'Southeastern Latgale Hub & Daugavpils Fortress', coords: [26.5362, 55.8747] },
        { name: 'Liepāja', role: 'Western Ice-Free Baltic Seaport & Karosta Coast', coords: [21.0108, 56.5047] },
        { name: 'Jelgava & Kuldīga', role: 'Zemgale Baroque Palace & Kurzeme Heritage Towns', coords: [23.7128, 56.6511] },
      ],
      recap: [
        'Forests cover over half of Latvia alongside more than 2,200 glacial lakes and raised peat bogs.',
        'Ventas Rumba at Kuldīga is Europe’s widest natural waterfall at roughly 249 metres across.',
        'Cape Kolka marks where the open Baltic Sea meets the Gulf of Riga.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "No jagged alpine peaks here—Latvia's highest hill, **Gaiziņkalns**, stands **311.5 metres** tall, yet glacial valleys like Gauja feel dramatic and lush.",
        },
        landscape: {
          expression: 'surprised',
          text: "At **Ventas Rumba**, the waterfall isn't tall—only two metres high—but stretching **249 metres** bank-to-bank makes it the widest natural cascade in Europe.",
        },
        climate: {
          expression: 'curious',
          text: "In spring at **Kuldīga**, locals watch migratory **vimba** fish literally leap right through the air over Ventas Rumba's foaming limestone lip.",
        },
        landmarks: {
          expression: 'happy',
          text: "Meanwhile, **Kemeri Bog** wooden boardwalks wind past hundreds of mirror-still dark bog pools reflecting northern skies.",
        },
        recap: {
          expression: 'determined',
          text: "Discover 15,000-singer UNESCO choral festivals, 800 Art Nouveau facades, and 500-year-old winter tree traditions in Chapter 04.",
        },
      },
    },
    didYouKnow: {
      intro:
        'A city packed with Art Nouveau sculpture, colossal open-air choir festivals, and an early Riga winter tree custom highlight Latvia.',
      items: [
        {
          category: 'Architecture',
          title: 'Riga Holds One of the World’s Largest Concentrations of Art Nouveau Buildings',
          detail:
            'Over **one-third of central Riga’s buildings**—around **800 structures**, especially along **Alberta Street** (*Alberta iela*)—feature ornate **Art Nouveau** (*Jugendstil*) stone faces, peacocks, and floral balconies built during Riga’s 1900–1914 boom.',
        },
        {
          category: 'Culture',
          title: 'Every Five Years, Over 15,000 Singers Unite at the Latvian Song Festival',
          detail:
            'Inscribed by **UNESCO** alongside Estonia and Lithuania, the **Latvian Song and Dance Festival** (held since **1873**) gathers tens of thousands of choir singers on Riga’s giant **Mežaparks Open-Air Stage** singing traditional *dainas* in four-part harmony.',
        },
        {
          category: 'Tradition',
          title: 'Riga Claims One of Europe’s Earliest Documented Public Christmas Trees (1510)',
          detail:
            'A brass octagonal plaque in Riga’s **Town Hall Square** commemorates the **1510 Brotherhood of Blackheads** winter celebration—one of the earliest recorded public decorated evergreen trees in European history.',
        },
      ],
      recap: [
        'Riga’s UNESCO Historic Centre features roughly 800 Art Nouveau buildings.',
        'The quinquennial Latvian Song and Dance Festival unites 15,000+ choir singers in Riga.',
        'Riga celebrates a documented 1510 public decorated winter tree tradition.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Art Nouveau dragons on stone balconies and giant forest amphitheatres filled with 15,000 choir voices—here is Chapter 04.",
        },
        discoveriesA: {
          expression: 'curious',
          text: "Walk down **Alberta Street** in Riga and remember to look **up**—architect **Mikhail Eisenstein** covered upper floors in sphinxes, lions, and geometric tilework.",
        },
        discoveriesB: {
          expression: 'happy',
          text: "Also note **1915** denim pioneer **Jacob Davis**—born **Jākobs Jufess** in **Riga**—who co-patented copper-riveted blue jeans with Levi Strauss!",
        },
        recap: {
          expression: 'proud',
          text: "Paldies! Latvia is stamped cleanly in MY ATLAS.",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "1280 carmine banner, Ventas Rumba, and Riga’s Art Nouveau streets—Latvia is stamped in MY ATLAS.",
  },
  sources: [
    { title: 'Historic Centre of Riga & Baltic Song and Dance Celebrations', publisher: 'UNESCO World Heritage & ICH', url: 'https://whc.unesco.org/en/list/852/', year: '2024' },
    { title: 'Law on the National Flag of Latvia', publisher: 'Saeima / Official Portal of Latvia (latvia.eu)', url: 'https://www.latvia.eu', year: '2023' },
    { title: 'Latvia Country Overview & Forest Statistics', publisher: 'Central Statistical Bureau of Latvia / World Bank', url: 'https://data.worldbank.org/country/latvia', year: '2023' },
  ],
};
