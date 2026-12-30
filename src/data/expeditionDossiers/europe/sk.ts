import type { CountryExpeditionDossier } from '../../../types/expedition';

export const SLOVAKIA_DOSSIER: CountryExpeditionDossier = {
  code: 'sk',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Crowned by jagged alpine spires of the **High Tatras** and dotted with more medieval hilltop castles per capita than almost anywhere on Earth, Slovakia bridges Carpathian wilderness with Danube river cities.',
    locationExplanation:
      'Landlocked at the centre of **Central-Eastern Europe**, Slovakia borders Poland to the north, Ukraine to the east, Hungary to the south, Austria to the southwest, and the Czech Republic to the northwest.',
    nationalHighlight:
      'Over **6,000 limestone and ice caves** beneath the **Slovak Karst**, UNESCO **Spiš Castle** ruins, wooden Carpathian churches, and the peaceful **1993 Velvet Divorce** distinguish Slovakia.',
    krisA1: {
      expression: 'friendly',
      text: "Ahoj! Welcome to Slovakia. Look closely at the off-centre shield—that white **double cross** rises cleanly over three blue Carpathian mountain peaks.",
    },
    krisA2: {
      expression: 'explaining',
      text: "Check **Bratislava** in the far southwestern corner on the map: sitting right on the **Danube** where Slovakia meets **Austria and Hungary**—making it the only national capital bordering two foreign countries!",
    },
    krisA3: {
      expression: 'curious',
      text: "How did Slovakia end up with more than **180 medieval castles** and **6,000 subterranean caves**? Let's explore Chapter 01 first.",
    },
  },
  chapters: {
    flag: {
      intro:
        'Adopted formally on **3 September 1992** ahead of peaceful Czechoslovak separation on **1 January 1993**, Slovakia’s white-blue-red banner adds an off-centre historical shield to prevent confusion with Russia’s identical tricolour.',
      adoptedDate: '3 September 1992 (raised officially 1 January 1993)',
      designerOrOrigin: 'Slovak National Council (1992); shield designed by Ladislav Čisárik and Ladislav Vrtel from medieval Nitra/Upper Hungary arms',
      overview:
        'Three equal horizontal stripes in **2:3** proportion—white on top, royal blue in the centre, and red below—charged off-centre toward the hoist with a **red shield** outlined in white bearing a **white patriarchal double cross** over **three blue mountain peaks**.',
      symbolsAndColors: [
        {
          name: 'White, Blue & Red Pan-Slavic Stripes',
          hex: '#0B4EA2',
          proportionNote: 'White (#FFFFFF) top, blue (#0B4EA2) middle, red (#EE1C25) bottom',
          officialMeaning:
            'Trace back to the 1848 Slovak national movement in traditional **Pan-Slavic** colours representing peace, clear skies, and courage.',
        },
        {
          name: 'Double Cross & Three Blue Peaks Shield',
          hex: '#EE1C25',
          proportionNote: 'Red shield positioned slightly toward the hoist',
          officialMeaning:
            'The **white double (patriarchal) cross** honours 9th-century **Great Moravia** and saints Cyril and Methodius; the **three blue peaks** historically denote the Carpathian ranges of **Tatra, Fatra, and Mátra**.',
        },
      ],
      evolution: [
        {
          era: '1920–1992',
          title: 'Czechoslovak Blue-Triangle Banner',
          summary:
            'Inside Czechoslovakia, Slovaks shared the white-over-red flag fitted with a blue hoist triangle (retained by the Czech Republic in 1993).',
          colors: ['#FFFFFF', '#EE1C25', '#0B4EA2'],
          layout: 'canton',
        },
        {
          era: '1992/1993–Present',
          title: 'Slovak Republic Shield Tricolour',
          summary:
            'Restored the 1848 white-blue-red tricolour with the medieval double-cross-on-three-peaks shield off-centre so it could never be mistaken for Russia’s flag.',
          colors: ['#FFFFFF', '#0B4EA2', '#EE1C25'],
          layout: 'horizontal',
        },
      ],
      recap: [
        'White-blue-red stripes derive from 1848 Pan-Slavic traditions, matching 2:3 ratio.',
        'The red shield depicts a white double cross over three blue peaks (Tatra, Fatra, Mátra).',
        'Adding the off-centre shield in 1992 distinguishes Slovakia clearly from Russia’s plain tricolour.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Spot the crisp visual clue separating **Slovakia** from **Slovenia**: both place a white-blue-red shield off-centre on white-blue-red stripes, yet **Slovakia's shield is bold red with a tall white double cross**.",
        },
        anatomy: {
          expression: 'curious',
          text: "Look at the three blue hilltops at the bottom of Slovakia's shield—those represent **Tatra, Fatra, and Mátra** (with Mátra sitting just south across the border in Hungary today).",
        },
        meanings: {
          expression: 'friendly',
          text: "That double-barred cross traces all the way back to **9th-century Great Moravia** when Byzantine brothers Cyril and Methodius arrived.",
        },
        evolution: {
          expression: 'explaining',
          text: "When Czechoslovakia divided peacefully at midnight on **31 December 1992**, both republics agreed neither would copy the shared blue-triangle banner—though the Czech Republic kept it and Slovakia debuted this shield flag.",
        },
        recap: {
          expression: 'determined',
          text: "Next stop Chapter 02—9th-century Great Moravia, medieval silver mining at Banská Štiavnica, and the 1993 Velvet Divorce.",
        },
      },
    },
    history: {
      intro:
        'Heartland of **9th-century Great Moravia**, **Slovakia** spent nearly nine centuries within the Kingdom of Hungary—famous for royal silver towns like **Banská Štiavnica**—before co-founding **Czechoslovakia (1918)** and establishing sovereign statehood in **1993**.',
      ancientRoots:
        'Celtic Oppida and Roman frontier camps along the Danube preceded Slavic settlement; around **833 CE**, **Prince Pribina** and **Rastislav** built **Great Moravia**, where **Saints Cyril and Methodius** introduced the **Glagolitic script** in **863 CE**.',
      milestones: [
        {
          period: '14th–18th Century',
          title: 'Royal Mining Cities & Coronation Bratislava',
          summary:
            'Silver and gold mines at **Kremnica** and **Banská Štiavnica** (home to the world’s first Mining Academy, **1762**) enriched Central Europe, while **Bratislava (Pressburg)** served as Hungary’s **coronation capital (1536–1783)** during Ottoman wars.',
          keyFigure: 'Ľudovít Štúr (codified standard Slovak in 1843)',
        },
        {
          period: '1918–1992',
          title: 'Czechoslovakia, 1944 Uprising & Velvet Revolution',
          summary:
            'Joining Czechs to form **Czechoslovakia** in **1918**, Slovaks rose heroically in the **1944 Slovak National Uprising** against Nazi occupation, later ending communist rule in the peaceful **1989 Velvet Revolution** alongside **Alexander Dubček**.',
          keyFigure: 'Milan Rastislav Štefánik & Alexander Dubček',
        },
        {
          period: '1993–Present',
          title: 'Velvet Divorce, EU & Eurozone Membership',
          summary:
            'On **1 January 1993**, the **Slovak Republic** and Czech Republic separated cleanly without a single shot fired; Slovakia joined **NATO** and the **EU (2004)** and adopted the **Euro (2009)**.',
        },
      ],
      modernNation:
        'A leading European per-capita automotive and electronics manufacturer combining historic Danube trade at Bratislava with Alpine eco-tourism in the High Tatras.',
      recap: [
        'Great Moravia hosted Saints Cyril and Methodius in 863 CE, pioneering Slavic literacy.',
        'Bratislava served as a royal coronation city for over two centuries before 1918 Czechoslovakia.',
        'Independent since the peaceful 1 January 1993 Velvet Divorce, Slovakia joined the EU in 2004.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Few modern nation births match the calm **1993 Velvet Divorce**—Czechs and Slovaks drafted separation treaties peacefully in months without conflict.",
        },
        roots: {
          expression: 'curious',
          text: "In **1762**, Empress Maria Theresa founded Europe's **first technical university for mining and forestry** right inside **Banská Štiavnica**.",
        },
        timeline: {
          expression: 'surprised',
          text: "Walk inside **St Martin's Cathedral in Bratislava**—you'll spot a gleaming replica of St Stephen's crown on its spire remembering **11 kings and 8 queens** crowned there between 1563 and 1830.",
        },
        modern: {
          expression: 'happy',
          text: "Today Slovakia builds **more cars per person** than almost any other nation on Earth.",
        },
        recap: {
          expression: 'determined',
          text: "Let's hike the jagged High Tatras peaks and tour underground ice caves in Chapter 03.",
        },
      },
    },
    country: {
      intro:
        'Sweeping across the rugged **Carpathian Mountain arc** from granite alpine peaks in the north down to fertile **Danubian** grain flats in the south, Slovakia packs dramatic elevation shifts into a compact heartland.',
      landscapeOverview:
        'Northern ranges culminate in the jagged **High Tatras**—Europe’s smallest alpine mountain range yet soaring sharply to **Gerlachovský štít (2,655 m)**—while central and eastern karst plateaus hide **over 6,000 caves** (including **Dobšiná Ice Cave** and **Ochtinská Aragonite Cave**) above the **Váh** and **Danube** rivers.',
      climateAndEcosystems:
        'Temperate continental winters turn Tatras peaks snowy for months while lush mixed beech-and-spruce forests (roughly 41% of land area) shelter **European brown bears, Eurasian lynx, grey wolves**, and rare **Tatra chamois**.',
      features: [
        {
          name: 'High Tatras (Gerlachovský štít)',
          category: 'Mountain',
          coords: [20.133, 49.164],
          metric: '2,655 m summit — highest point of the entire Carpathian range',
          summary: 'Granite glacial spires, emerald mountain *pleso* tarns, and chamois ridges shared along the Polish border.',
        },
        {
          name: 'Slovak Karst & Dobšiná Ice Cave',
          category: 'National Park',
          coords: [20.303, 48.868],
          metric: 'UNESCO cave network (over 6,000 caves documented nationwide)',
          summary: 'Subterranean chambers holding ancient perennial glacier ice and fragile aragonite crystal formations.',
        },
        {
          name: 'Danube & Váh River Valleys',
          category: 'River',
          coords: [17.11, 48.14],
          metric: 'Váh 403 km (longest river entirely inside Slovakia)',
          summary: 'Broad fertile agricultural plains and medieval fortress valleys flowing south into the Danube.',
        },
      ],
      majorCities: [
        { name: 'Bratislava', role: 'Danube Border National Capital', coords: [17.1077, 48.1486] },
        { name: 'Košice', role: 'Eastern Metropolis & Gothic St Elisabeth Cathedral', coords: [21.2611, 48.7164] },
        { name: 'Prešov & Žilina', role: 'Northeastern & Váh-Valley Industrial Hubs', coords: [21.2393, 49.0018] },
        { name: 'Banská Bystrica', role: 'Central Mountain Hub & 1944 Uprising City', coords: [19.1462, 48.7363] },
      ],
      recap: [
        'Gerlachovský štít (2,655 m) crowns the High Tatras as the highest summit of the entire Carpathian arc.',
        'Slovakia protects more than 6,000 subterranean caves, including UNESCO aragonite and perennial ice caves.',
        'The Váh is Slovakia’s longest river, emptying south into the Danube.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Even though the **High Tatras** span barely 26 km across, their steep granite peaks look just like a pocket-sized version of the Swiss Alps.",
        },
        landscape: {
          expression: 'surprised',
          text: "Inside **Dobšiná Ice Cave**, underground glacier sheets remain **frozen solid year-round** even during warm 30 °C July afternoons outdoors.",
        },
        climate: {
          expression: 'curious',
          text: "And look at **Bratislava** on the border—only **60 km** along the Danube from **Vienna**, making them the two closest capitals in continental Europe (apart from Rome and Vatican City).",
        },
        landmarks: {
          expression: 'happy',
          text: "Eastern **Spiš Castle** covers over **4 hectares** atop a bright travertine hill—one of Central Europe's largest castle complexes.",
        },
        recap: {
          expression: 'determined',
          text: "Ready for record castle counts, Bratislava's unique two-border geography, and rare crystal caves in Chapter 04?",
        },
      },
    },
    didYouKnow: {
      intro:
        'A capital touching two neighbours, world-leading castle density, and rare crystalline aragonite caverns spotlight Slovakia.',
      items: [
        {
          category: 'Geography',
          title: 'Bratislava Is the Only National Capital Bordering Two Sovereign Countries',
          detail:
            'Situated cleanly at the Danube tripoint, **Bratislava’s** city boundaries touch **both Austria and Hungary** simultaneously—a unique urban geography among all sovereign national capitals worldwide.',
        },
        {
          category: 'Architecture',
          title: 'Slovakia Boasts Over 180 Castles and 425 Châteaux for 5.4 Million People',
          detail:
            'Guarding historic Carpathian valleys and trade routes, Slovakia holds **one of Earth’s highest concentrations of castles and manor houses per capita**, crowned by sprawling UNESCO **Spiš Castle** and fairy-tale **Bojnice Castle**.',
        },
        {
          category: 'Nature',
          title: 'Ochtinská Aragonite Cave Is One of Only Three Known Show Caves of Its Kind',
          detail:
            'Discovered accidentally by miners in **1954**, UNESCO-listed **Ochtinská Aragonite Cave** sparkles with delicate starburst needles of white **aragonite mineral** instead of ordinary limestone stalactites.',
        },
      ],
      recap: [
        'Bratislava is the only sovereign capital city whose municipal borders touch two foreign countries.',
        'More than 180 medieval castles and 425 châteaux dot Slovakia’s valleys.',
        'Ochtinská Aragonite Cave displays rare mineral crystal needles rather than ordinary stalactites.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "A tripoint capital city, castles on every hilltop, and crystal mineral caves—welcome to Chapter 04.",
        },
        discoveriesA: {
          expression: 'curious',
          text: "On a bike path along Bratislava's Petržalka bank, you can ride straight into **Austria** in five minutes and **Hungary** in fifteen.",
        },
        discoveriesB: {
          expression: 'happy',
          text: "Also try **bryndzové halušky**—warm potato dumplings tossed with tangy sheep's cheese and crispy smoked bacon bits, Slovakia's beloved mountain dish.",
        },
        recap: {
          expression: 'proud',
          text: "Ďakujem! Slovakia is stamped cleanly in MY ATLAS.",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "High Tatras granite peaks, 6,000 karst caves, and Bratislava’s tripoint Danube—Slovakia is stamped in MY ATLAS.",
  },
  sources: [
    { title: 'Caves of Aggtelek Karst and Slovak Karst, Levoča & Spiš Castle', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/sk', year: '2024' },
    { title: 'Constitution of the Slovak Republic — State Symbols (Article 9)', publisher: 'National Council of the Slovak Republic', url: 'https://www.nrsr.sk', year: '2023' },
    { title: 'Slovakia Country Profile & Geography', publisher: 'Statistical Office of SR / World Bank', url: 'https://data.worldbank.org/country/slovak-republic', year: '2023' },
  ],
};
