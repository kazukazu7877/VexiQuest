import type { CountryExpeditionDossier } from '../../../types/expedition';

export const ERITREA_DOSSIER: CountryExpeditionDossier = {
  code: 'er',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Sweeping from cool 2,300-metre highland boulevards lined with palm trees and Art Deco cafés down hair-raising escarpments to coral-ringed Red Sea islands, Eritrea stands at the crossroads of the Horn of Africa and Arabia.',
    locationExplanation:
      'Strategically hugging the southwestern **Red Sea** coast in the Horn of Africa, Eritrea borders Sudan to the north and west, Ethiopia to the south, Djibouti at the southeastern tip, and faces Yemen and Saudi Arabia across the sea.',
    nationalHighlight:
      'The **30-leaf olive wreath flag**, ancient Aksumite port **Adulis**, UNESCO Art Deco **"Little Rome" Asmara**, and the **Dahlak Archipelago** define Eritrea.',
    krisA1: {
      expression: 'friendly',
      text: "Selam! Welcome to Eritrea! Notice that vibrant red wedge pointing toward the breeze, glowing with a finely detailed golden olive wreath!",
    },
    krisA2: {
      expression: 'explaining',
      text: "Follow Eritrea's **1,150-km Red Sea coastline** southeast toward the narrow Bab-el-Mandeb Strait—watch how cool **Asmara** perches high above tropical **Massawa** just hours apart.",
    },
    krisA3: {
      expression: 'curious',
      text: "Ready to count exactly **30 leaves** on Eritrea's golden wreath and explore an entire African capital built as an Italian modernist open-air museum? Let's start.",
    },
  },
  chapters: {
    flag: {
      intro:
        'Adopted on **5 December 1995** in refined 1:2 proportions (adapted from the 1993 independence flag), Eritrea’s vivid red, green, and sky-blue triangular banner honours both the liberation struggle and a 1952 UN-era olive wreath.',
      adoptedDate: '5 December 1995 (initial post-independence version 24 May 1993)',
      designerOrOrigin: 'Adapted from the Eritrean People’s Liberation Front (EPLF) flag combined with the 1952 olive wreath',
      overview:
        'A 1:2 flag featuring a red isosceles triangle extending from the hoist to the fly edge, separating an upper green triangle from a lower sky-blue triangle, charged near the hoist with a golden upright olive branch encircled by a wreath of 30 olive leaves.',
      symbolsAndColors: [
        {
          name: 'Green Upper Triangle',
          hex: '#12AD2B',
          proportionNote: 'Upper-fly right triangle',
          officialMeaning:
            'Symbolises fertility, highland terraced farming, and natural abundance.',
        },
        {
          name: 'Sky-Blue Lower Triangle',
          hex: '#4189DD',
          proportionNote: 'Lower-fly right triangle',
          officialMeaning:
            'Represents the Red Sea, maritime life, and ocean wealth stretching along Eritrea’s long coast.',
        },
        {
          name: 'Red Hoist Triangle',
          hex: '#EA0437',
          proportionNote: 'Full-length wedge anchored along the hoist',
          officialMeaning:
            'Honours the courage, sacrifice, and blood shed during Eritrea’s thirty-year independence struggle.',
        },
        {
          name: 'Golden Olive Wreath & 30 Leaves',
          hex: '#FFC726',
          proportionNote: 'Centred in the hoist half of the red wedge',
          officialMeaning:
            'Echoing Eritrea’s 1952 flag, the upright branch and wreath stand for peace—with **30 golden leaves** commemorating each year of the 1961–1991 liberation war.',
        },
      ],
      evolution: [
        {
          era: '1952–1961',
          title: 'UN-Sponsored Sky-Blue & Olive Wreath Flag',
          summary:
            'During federation with Ethiopia, Eritrea flew a sky-blue UN-inspired banner bearing a green olive branch and wreath.',
          colors: ['#4189DD', '#12AD2B'],
          layout: 'emblem',
        },
        {
          era: '1993–Present',
          title: 'Independent State of Eritrea Flag',
          summary:
            'Combined the EPLF triangular green, red, and blue layout with the gold olive wreath—refined to a 1:2 ratio with 30 leaves in 1995.',
          colors: ['#EA0437', '#12AD2B', '#4189DD', '#FFC726'],
          layout: 'emblem',
        },
      ],
      recap: [
        'Green represents agriculture; sky-blue honours the Red Sea; red commemorates independence sacrifices.',
        'The golden olive wreath carries exactly 30 leaves—one for every year of the 1961–1991 struggle.',
        'Standardised in 1:2 proportions in December 1995.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Look closer at the **1995 refinement**—artists deliberately set the golden wreath to hold **exactly 30 leaves** (15 on each side) to mark the thirty years from 1961 to 1991.",
        },
        anatomy: {
          expression: 'curious',
          text: "Spot how that **red triangle** starts wide along the flagpole and narrows smoothly to a crisp point at the far right edge—no other African flag uses this exact full-width wedge.",
        },
        meanings: {
          expression: 'happy',
          text: "Pairing **green highland fields** above **sky-blue Red Sea waters** mirrors Eritrea's actual geography—cool farms high above the sea!",
        },
        evolution: {
          expression: 'surprised',
          text: "Notice where the **sky-blue colour** came from: back in **1952**, when the United Nations federated Eritrea with Ethiopia, Eritrea's very first flag borrowed the exact peaceful blue of the **UN flag**!",
        },
        recap: {
          expression: 'determined',
          text: "Time for Chapter 02—let's step back to ancient Red Sea ships docking at **Adulis**, Italian colonial architecture, and 1993 independence.",
        },
      },
    },
    history: {
      intro:
        'From ancient maritime trade at **Adulis** under the **Kingdom of Aksum** to Ottoman ports, **Italian Eritrea**, federation with Ethiopia, and a three-decade struggle ending in **1993** independence, Eritrea carries deep strategic history.',
      ancientRoots:
        'Before **300 BCE**, highland **Ona** culture towns flourished around Asmara, while Red Sea port **Adulis** grew into the thriving maritime gateway of the **Kingdom of Aksum**, exporting ivory, gold, obsidian, and frankincense across the Roman and Indian worlds.',
      milestones: [
        {
          period: '1890–1941',
          title: 'Italian Colony of Eritrea & Asmara’s Design',
          summary:
            'After taking **Massawa** in 1885 and signing the 1889 Treaty of Wuchale, Italy named its colony **Eritrea** (from Greek *Erythraia*, "Red") in **1890**, building railways and modernist **Asmara** until British forces captured it in **1941**.',
        },
        {
          period: '1952–1991',
          title: 'Federation, Annexation & the 30-Year Liberation War',
          summary:
            'United in a 1952 UN federation with Ethiopia and annexed outright in **1962**, Eritrean fighters launched a **30-year independence war** (1961–1991) culminating in **EPLF** forces entering Asmara in **May 1991**.',
          keyFigure: 'Isaias Afwerki',
        },
        {
          period: '24 May 1993–Present',
          title: 'Independent Statehood & Regional Dynamics',
          summary:
            'Following an overwhelming **99.8% UN-monitored referendum**, Eritrea became an independent sovereign state on **24 May 1993**, later experiencing a bitter 1998–2000 border war with Ethiopia before a historic 2018 peace thaw.',
        },
      ],
      modernNation:
        'Recognising nine ethnic nationalities—led by Tigrinya and Tigre speakers alongside Saho, Kunama, Afar, and others—Eritrea balances highland farming, gold-copper mining, and Red Sea ports while maintaining tight state-directed governance.',
      recap: [
        'Ancient port Adulis connected the Kingdom of Aksum to Red Sea and Indian Ocean trade.',
        'Italy named the colony Eritrea in 1890 and built modernist boulevards across Asmara.',
        'After a 30-year war (1961–1991) and 1993 referendum, Eritrea became independent on 24 May 1993.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Even the name **Eritrea** goes back over two thousand years—ancient Greek sailors called the Red Sea *Erythra Thalassa*, and Italy revived the classical name in **1890**.",
        },
        roots: {
          expression: 'curious',
          text: "At **Qohaito** and coastal **Adulis**, archaeologists still uncover carved Aksumite stone pillars, cisterns, and ancient amphorae left by Roman-era merchant ships.",
        },
        timeline: {
          expression: 'surprised',
          text: "During the 1930s, engineers built an astonishing **75-kilometre cableway**—the *Teleferica*—hauling cargo straight up jagged cliffs from Massawa to Asmara!",
        },
        modern: {
          expression: 'happy',
          text: "Every **24 May**, palm-lined streets in Asmara glow with flags and music celebrating Independence Day across the highlands.",
        },
        recap: {
          expression: 'determined',
          text: "Grab your sunglasses for Chapter 03—we're dropping from chilly 3,000-metre peaks into the blazing **Danakil Depression** and coral **Dahlak** islands.",
        },
      },
    },
    country: {
      intro:
        'Few countries pack such extreme vertical contrast: cool 2,400-metre central highlands plunge steeply eastward into blazing Red Sea desert basins below sea level and scatter outward across over 100 coral islands.',
      landscapeOverview:
        'Eritrea’s cool **Central Highlands**—extension of the Ethiopian Plateau, peaking at **Emba Soira (3,018 m)**—drop dramatically through misty green **Filfil** escarpment clouds down toward **Massawa**, western **Barka** plains, and the scorching southeastern **Danakil Depression** dipping below sea level.',
      climateAndEcosystems:
        'Highland Asmara enjoys crisp mountain breezes year-round, **Filfil** coastal slopes catch rare mist supporting wild olive and juniper groves, and the offshore **Dahlak Archipelago** shelters vibrant Red Sea coral reefs, dugongs, and nesting sea turtles.',
      features: [
        {
          name: 'Emba Soira',
          category: 'Mountain',
          coords: [39.52, 14.745],
          metric: '3,018 m (Eritrea’s highest peak)',
          summary: 'Towering highland summit overlooking the Great Rift escarpment in southern Debub region.',
        },
        {
          name: 'Dahlak Archipelago',
          category: 'Island',
          coords: [40.1, 15.7],
          metric: 'Over 120 coral islands in the southern Red Sea',
          summary: 'Historic pearl-diving islands surrounded by pristine coral reefs, manta rays, and migratory seabirds.',
        },
        {
          name: 'Adulis & Danakil Coastal Rift',
          category: 'Coast',
          coords: [39.66, 15.263],
          metric: 'Ancient Aksumite Red Sea port bordering Danakil lows',
          summary: 'Archaeological coastal plain near the Gulf of Zula where Eritrea’s highlands plunge toward arid Red Sea salt flats.',
        },
      ],
      majorCities: [
        { name: 'Asmara', role: 'Highland Capital & UNESCO Modernist City', coords: [38.9251, 15.3229] },
        { name: 'Massawa', role: 'Historic Red Sea Coral-Stone Port', coords: [39.45, 15.6081] },
        { name: 'Keren', role: 'Northern Valley Market & Silver Hub', coords: [38.4511, 15.7779] },
        { name: 'Assab', role: 'Southeastern Red Sea Port City', coords: [42.7394, 13.0092] },
      ],
      recap: [
        'Eritrea drops from Emba Soira (3,018 m) in the highlands to below-sea-level Danakil plains.',
        'More than 120 coral islands make up the Red Sea’s Dahlak Archipelago.',
        'Massawa links coastal Red Sea reefs to cool highland Asmara via steep mountain passes.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Drive just **115 kilometres** inland from steaming Red Sea port **Massawa** up to **Asmara**, and you climb over **2,300 metres**—experiencing three whole climate zones in one afternoon.",
        },
        landscape: {
          expression: 'surprised',
          text: "Out on the **Dahlak Archipelago**, traditional wooden *sambuk* sailboats still glide over gin-clear turquoise reefs where pearl divers worked since Roman times!",
        },
        climate: {
          expression: 'curious',
          text: "Wait till you see **Filfil Solomuna**: warm Red Sea air slams into the escarpment wall, creating a hidden green cloud forest right above scorching desert plains.",
        },
        landmarks: {
          expression: 'happy',
          text: "Down in **Massawa's** historic old town on Batse Island, Ottoman-era coral-block arches and shaded courtyards catch cool evening sea breezes.",
        },
        recap: {
          expression: 'determined',
          text: "Time for Chapter 04—let's tour UNESCO's **" + "Little Rome" + "** in Asmara, spot vintage steam locomotives, and sip traditional *buna* coffee!",
        },
      },
    },
    didYouKnow: {
      intro:
        'A capital city designated UNESCO World Heritage for futuristic 1930s architecture, vintage Italian-era steam trains still chugging up mountain cliffs, and passionate cycling culture shine across Eritrea.',
      items: [
        {
          category: 'Architecture',
          title: 'Asmara Is a UNESCO-Listed Open-Air Museum of 1930s Modernist Design',
          detail:
            'Nicknamed **"Little Rome"** by early architects, **Asmara** earned UNESCO World Heritage status in **2017** for over 400 intact Art Deco, Rationalist, and Futurist landmarks—most famously the cantilevered **Fiat Tagliero** airplane-shaped service station.',
        },
        {
          category: 'Innovation',
          title: 'Vintage 1930s Steam Locomotives Still Climb Eritrea’s Steep Mountain Rail',
          detail:
            'Constructed across 39 tunnels and dramatic stone viaducts between **Massawa** and **Asmara**, Eritrea’s narrow-gauge mountain railway still runs meticulously restored **1930s Mallet steam locomotives** for heritage excursions.',
        },
        {
          category: 'Culture',
          title: 'Road Cycling Is Eritrea’s Deeply Loved National Sport',
          detail:
            'Introduced over a century ago, road racing inspires weekend pelotons up **2,300-metre** highland climbs—producing Tour de France stage-winning trailblazers like **Biniam Girmay** alongside huge crowds cheering along Asmara’s palm boulevards.',
        },
      ],
      recap: [
        'Asmara won UNESCO World Heritage status in 2017 for its intact 1930s Modernist & Art Deco cityscape.',
        'Restored 1930s steam trains still wind across tunnels and stone bridges between Massawa and Asmara.',
        'Eritrea is an African cycling powerhouse producing world-tour champions like Biniam Girmay.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "An airplane-shaped 1938 gas station, steam trains chugging up mountain tunnels, and Tour de France heroes—Chapter 04!",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "When architect Giuseppe Pettazzi unveiled Asmara's **Fiat Tagliero** building in 1938 with 15-metre concrete airplane wings floating without support pillars, crews reportedly refused to remove the scaffolding until he stood beneath it himself!",
        },
        discoveriesB: {
          expression: 'happy',
          text: "And when **Biniam Girmay** sprinted to historic Tour de France stage victories and the green jersey in 2024, cycling fans across Asmara danced in the streets!",
        },
        recap: {
          expression: 'proud',
          text: "Yekenyeley! Eritrea is stamped in MY ATLAS! Ready to journey south to the royal highlands and ancient ochre mines of **Eswatini**?",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Thirty-leaf olive wreath, Asmara's UNESCO Art Deco wings, and Red Sea Dahlak reefs—Eritrea is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Asmara: A Modernist African City', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/list/1550/', year: '2024' },
    { title: 'Eritrea Overview & History', publisher: 'Encyclopædia Britannica', url: 'https://www.britannica.com/place/Eritrea', year: '2024' },
    { title: 'Eritrea Country Data', publisher: 'World Bank', url: 'https://www.worldbank.org/en/country/eritrea', year: '2023' },
  ],
};
