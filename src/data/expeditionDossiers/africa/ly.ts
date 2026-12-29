import type { CountryExpeditionDossier } from '../../../types/expedition';

export const LIBYA_DOSSIER: CountryExpeditionDossier = {
  code: 'ly',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Stretching from sparkling Mediterranean Roman colonnades deep into golden Saharan dune seas dotted with palm-ringed saltwater lakes, Libya bridges North African coastal history and desert grandeur.',
    locationExplanation:
      'Along North Africa’s central Mediterranean coast, Libya borders Tunisia and Algeria to the west, Niger and Chad to the south, and Sudan and Egypt to the east.',
    nationalHighlight:
      'UNESCO-listed **Leptis Magna**, ancient **Tadrart Acacus** Saharan rock art, and the **1951/2011 independence tricolour** define Libya.',
    krisA1: {
      expression: 'friendly',
      text: "Marhaba! Welcome to Libya! Notice the dramatic proportions of that 1951 tricolour—a broad central black band twice as tall as the red and green stripes!",
    },
    krisA2: {
      expression: 'explaining',
      text: "Sweep your eyes down the map from **Tripoli** and **Benghazi** along the Mediterranean—over ninety percent of Libya's vast expanse opens straight into the Sahara.",
    },
    krisA3: {
      expression: 'curious',
      text: "From marble Roman theatres beside coastal waves to palm lakes tucked inside towering desert sand dunes, shall we begin exploring Libya?",
    },
  },
  chapters: {
    flag: {
      intro:
        'Originally adopted on **24 December 1951** for the newly independent Kingdom of Libya and restored during **2011**, Libya’s 1:2 flag places a white crescent and star within a double-width black central band.',
      adoptedDate: '24 December 1951 (restored 2011)',
      designerOrOrigin: 'Designed by Omar Faiek Shennib (1951), based on the black Senussi banner of Cyrenaica',
      overview:
        'Three horizontal stripes in a **1:2:1 height ratio**—crimson red on top, a double-height black middle band, and green below—with a crisp white crescent moon and five-pointed star centred inside the black field.',
      symbolsAndColors: [
        {
          name: 'Top Red Band',
          hex: '#E70013',
          proportionNote: 'Top quarter of flag height',
          officialMeaning:
            'Represents the southwestern region of **Fezzan** and honours the blood shed by Libyans resisting foreign rule.',
        },
        {
          name: 'Broad Central Black Band',
          hex: '#000000',
          proportionNote: 'Middle half (twice as wide as red or green)',
          officialMeaning:
            'Symbolises eastern **Cyrenaica** (historic home of the black Senussi banner) and the dark years of occupation overcome by unity.',
        },
        {
          name: 'White Crescent & Star',
          hex: '#FFFFFF',
          proportionNote: 'Centred inside the black band',
          officialMeaning:
            'Traditional Islamic emblem representing the dawn of freedom, light, and faith.',
        },
        {
          name: 'Bottom Green Band',
          hex: '#239E46',
          proportionNote: 'Bottom quarter of flag height',
          officialMeaning:
            'Honours northwestern **Tripolitania**, its coastal olive and palm groves, and national prosperity.',
        },
      ],
      evolution: [
        {
          era: '1951–1969',
          title: 'Kingdom of Libya Independence Flag',
          summary:
            'Adopted on 24 December 1951 when Tripolitania, Cyrenaica, and Fezzan united as an independent kingdom under King Idris I.',
          colors: ['#E70013', '#000000', '#FFFFFF', '#239E46'],
          layout: 'horizontal',
        },
        {
          era: '1977–2011',
          title: 'Plain Green Jamahiriya Banner',
          summary:
            'Replaced in 1977 under Muammar Gaddafi with a completely plain solid green flag—famous for decades as the world’s only single-colour national banner.',
          colors: ['#239E46'],
          layout: 'solid',
        },
        {
          era: '2011–Present',
          title: 'Restored 1951 Tricolour',
          summary:
            'Reinstated by the National Transitional Council in 2011 as the historic independence flag of all three regions.',
          colors: ['#E70013', '#000000', '#FFFFFF', '#239E46'],
          layout: 'horizontal',
        },
      ],
      recap: [
        'Adopted in 1951 in 1:2 ratio and restored in 2011, with stripes sized 1:2:1.',
        'Red, black, and green unite Libya’s three historic regions: Fezzan, Cyrenaica, and Tripolitania.',
        'From 1977 to 2011, Libya uniquely flew an entirely plain solid green flag.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Spot that clever **1:2:1 stripe math**—unlike standard equal tricolours, Libya's central black stripe takes up half the entire flag height.",
        },
        anatomy: {
          expression: 'curious',
          text: "Notice how three colours tell Libya's regional map: **Tripolitania** (green), **Cyrenaica** (black), and **Fezzan** (red) locked neatly together.",
        },
        meanings: {
          expression: 'happy',
          text: "Designer **Omar Faiek Shennib** drew the crescent and star right at the heart of Cyrenaica's traditional black banner to signify a bright dawn after occupation.",
        },
        evolution: {
          expression: 'surprised',
          text: "Fun vexillology record: between 1977 and 2011, Libya flew a **completely plain green rectangle**—zero emblems, zero stripes—unique among every modern UN nation!",
        },
        recap: {
          expression: 'determined',
          text: "Next stop Chapter 02—walk marble streets of Roman Leptis Magna, desert Garamantes canals, and Omar Al-Mukhtar's resistance.",
        },
      },
    },
    history: {
      intro:
        'Crossroads of Amazigh clans, Phoenician traders, Greek **Cyrene**, Roman **Leptis Magna**, and desert **Garamantes** engineers, Libya resisted Italian colonial conquest under **Omar Al-Mukhtar** and won UN-backed independence in **1951**.',
      ancientRoots:
        'Greek colonists founded **Cyrene** in 631 BCE while Phoenicians built *Tripolis* ("Three Cities": Sabratha, Oea, and **Leptis Magna**); deep south in Fezzan, the ancient **Garamantes** civilisation engineered vast underground *foggara* irrigation channels across the Sahara.',
      milestones: [
        {
          period: '1911–1931',
          title: 'Omar Al-Mukhtar & Anti-Colonial Resistance',
          summary:
            'After Italy invaded Ottoman Libya in 1911, teacher and strategist **Omar Al-Mukhtar** ("Lion of the Desert") led nearly twenty years of desert guerrilla resistance across Cyrenaica until his capture and execution in 1931.',
          keyFigure: 'Omar Al-Mukhtar',
        },
        {
          period: '24 December 1951',
          title: 'Independent United Kingdom of Libya',
          summary:
            'Following World War II Allied administration, Libya became one of the very first African countries to gain post-war independence via United Nations resolution under **King Idris I**.',
          keyFigure: 'King Idris I',
        },
        {
          period: '1969–Present',
          title: 'Oil Era, 2011 Revolution & Political Transition',
          summary:
            'Major oil discoveries transformed revenues before **Muammar Gaddafi’s** 42-year rule (1969–2011) ended in the 2011 Arab Spring uprising, leaving ongoing UN-facilitated efforts to unify institutions and hold national elections.',
        },
      ],
      modernNation:
        'Endowed with Africa’s largest proven crude oil reserves alongside Mediterranean ports and Saharan solar potential, Libya’s people continue working toward unified governance, heritage protection, and economic reconstruction.',
      recap: [
        'Phoenicians, Greeks, Romans, and the Saharan Garamantes shaped classical Libya.',
        'Omar Al-Mukhtar led iconic 20-year resistance against Italian colonial rule.',
        'Libya achieved UN-backed independence on 24 December 1951 and underwent major political change in 2011.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Did you know Libya's Roman emperor **Septimius Severus** was born right on the North African coast at **Leptis Magna**—turning his hometown into a glittering marble showcase?",
        },
        roots: {
          expression: 'surprised',
          text: "Deep in the Fezzan desert around **Germa**, ancient **Garamantes** engineers dug hundreds of kilometres of underground *foggara* tunnels to grow wheat and grapes in the Sahara!",
        },
        timeline: {
          expression: 'curious',
          text: "Decades after 1931, **Omar Al-Mukhtar** remains such a towering national hero across Libya that his portrait appears on currency and public squares.",
        },
        modern: {
          expression: 'happy',
          text: "Hopefully peaceful reunification will soon let travellers once again stroll freely along coastal Mediterranean cafés and classic marble arches!",
        },
        recap: {
          expression: 'determined',
          text: "Time for Chapter 03—explore black volcanic Saharan craters, towering Ubari dunes, and Libya's cool Green Mountain.",
        },
      },
    },
    country: {
      intro:
        'Bordered along the north by fertile Mediterranean plains and the limestone plateau of **Jabal al-Akhdar** ("Green Mountain"), Libya opens swiftly south into dramatic gravel plains, volcanic calderas, and vast Saharan sand seas.',
      landscapeOverview:
        'Coastal oases around Tripoli and **Jabal Nafusa** give way inland to the sweeping **Libyan Desert** and **Murzuq** and **Ubari Sand Seas**, punctuated in the far south by sandstone canyons of **Tadrart Acacus** and the **Tibesti** foothills rising to **Bikku Bitti (2,267 m)**.',
      climateAndEcosystems:
        'A pleasant Mediterranean winter-rain climate warms coastal olive and citrus groves, while interior dunes bake under blazing Saharan sunshine cooled occasionally by clear night frosts and seasonal *ghibli* desert winds.',
      features: [
        {
          name: 'Leptis Magna Archaeological Site',
          category: 'Landmark',
          coords: [14.2906, 32.6392],
          metric: 'UNESCO Roman metropolis on the Mediterranean',
          summary: 'Monumental arches, amphitheatre, and marble basilica preserved beneath coastal sand.',
        },
        {
          name: 'Tadrart Acacus Sandstone Massif',
          category: 'Desert',
          coords: [10.33, 24.83],
          metric: 'UNESCO site preserving ~12,000+ years of rock art',
          summary: 'Wind-sculpted Saharan arches and caves painted when the desert was lush savannah.',
        },
        {
          name: 'Ubari Oasis Lakes',
          category: 'Lake',
          coords: [13.34, 26.69],
          metric: 'Emerald saltwater lakes amid ~100-metre dunes',
          summary: 'Palm-fringed pools such as Umm al-Maa fed by ancient Saharan fossil aquifers.',
        },
        {
          name: 'Waw an Namus Volcanic Caldera',
          category: 'Landmark',
          coords: [17.765, 24.915],
          metric: '~4-km-wide black basalt crater in central Sahara',
          summary: 'Dark volcanic ash cone circled by colourful mineral lakes and date palms.',
        },
      ],
      majorCities: [
        { name: 'Tripoli', role: 'Mediterranean Capital & Historic Medina', coords: [13.1913, 32.8872] },
        { name: 'Benghazi', role: 'Major Eastern Cyrenaica Port', coords: [20.0686, 32.1167] },
        { name: 'Misrata', role: 'Coastal Trade & Industrial Hub', coords: [15.0925, 32.3754] },
        { name: 'Sabha', role: 'Gateway Oasis of Southern Fezzan', coords: [14.4283, 27.0377] },
      ],
      recap: [
        'Over 90% of Libya lies within the Sahara Desert, balanced by fertile Mediterranean coastlines.',
        'Eastern Jabal al-Akhdar and western Jabal Nafusa rise above dry coastal plains, while Bikku Bitti (2,267 m) peaks in the south.',
        'Leptis Magna, Tadrart Acacus, Ubari Lakes, and Waw an Namus highlight Libya’s natural and historic wonders.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Picture a single country holding both **Roman sea theatres** and a pitch-black Saharan volcano filled with emerald lakes—that's Libya's sheer geographic scale.",
        },
        landscape: {
          expression: 'surprised',
          text: "From the air, **Waw an Namus** looks like a giant black ink drop splashed squarely onto golden desert sand, complete with turquoise and red crater pools inside!",
        },
        climate: {
          expression: 'curious',
          text: "Wait—how do palms grow in **Ubari's sand sea**? Beneath the Sahara lies a colossal ancient reservoir called the **Nubian Sandstone Aquifer**, bubbling up in low desert basins.",
        },
        landmarks: {
          expression: 'happy',
          text: "Walk the sunlit limestone streets of **Leptis Magna** and even the grooved marble market stalls still look ready for traders after nearly two thousand years!",
        },
        recap: {
          expression: 'determined',
          text: "Ready for Chapter 04? Uncover Ice Age giraffe paintings in the Sahara, a giant underground man-made river, and an ancient Greek city.",
        },
      },
    },
    didYouKnow: {
      intro:
        'A colossal pipeline carrying ancient Ice Age water beneath the Sahara, green-savannah rock paintings, and some of Rome’s finest surviving ruins define Libya.',
      items: [
        {
          category: 'Innovation',
          title: 'The Great Man-Made River Moves Fossil Water Across the Sahara',
          detail:
            'Pumping ancient groundwater accumulated tens of thousands of years ago beneath southern desert basins, Libya’s **Great Man-Made River** network spans roughly **2,800+ kilometres** of massive underground pipes carrying fresh water northward to Tripoli, Benghazi, and coastal farms.',
        },
        {
          category: 'Culture',
          title: 'Tadrart Acacus Rock Art Shows Giraffes and Elephants in a Once-Green Sahara',
          detail:
            'Protected as a UNESCO World Heritage site, **Tadrart Acacus** preserves thousands of engravings and paintings dating back to **12,000 BCE**—depicting **elephants, giraffes, rhinos, and cattle herds** roaming lush wetlands during the African Humid Period.',
        },
        {
          category: 'Architecture',
          title: 'Ghadames Was Nicknamed the "Pearl of the Desert" for Climate-Smart Mud Homes',
          detail:
            'Perched near the western tri-border oasis, UNESCO-listed **Ghadames** features covered whitewashed alleyways that shade pedestrians from scorching sun while rooftop terraces connected women’s walkways high above the street.',
        },
      ],
      recap: [
        'Libya’s Great Man-Made River carries ancient fossil aquifer water thousands of kilometres north.',
        'Tadrart Acacus rock art proves elephants and giraffes once grazed a green Sahara.',
        'Ghadames used whitewashed shaded alleys and interconnected rooftops for natural desert cooling.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Subterranean desert rivers, green-Sahara giraffe carvings, and naturally air-conditioned mud towns—welcome to Chapter 04!",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Look closely at **Tadrart Acacus** murals: seeing swimming humans, hippos, and elephants carved into sun-baked Saharan cliffs is time travel on stone!",
        },
        discoveriesB: {
          expression: 'happy',
          text: "And in **Ghadames**, clever mud-brick walls and shady covered corridors kept desert bedrooms cool even when noon temperatures soared past 45°C!",
        },
        recap: {
          expression: 'proud',
          text: "Shukran! Libya is stamped in MY ATLAS! Ready to fly southeast across the Rift Valley to Africa's sparkling 'Warm Heart', Malawi?",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Marble Leptis Magna, Tadrart Acacus rock art, and emerald Ubari oasis lakes—Libya is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Archaeological Site of Leptis Magna & Rock-Art Sites of Tadrart Acacus', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/list/183/', year: '2024' },
    { title: 'Libya: History, Geography & Flag', publisher: 'Encyclopædia Britannica', url: 'https://www.britannica.com/place/Libya', year: '2024' },
    { title: 'Libya Economic & Water Overview', publisher: 'World Bank', url: 'https://www.worldbank.org/en/country/libya', year: '2024' },
  ],
};
