import type { CountryExpeditionDossier } from '../../../types/expedition';

export const MALTA_DOSSIER: CountryExpeditionDossier = {
  code: 'mt',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Set on sun-bleached limestone islands in the central Mediterranean, Malta packs 5,500-year-old megalithic temples, golden Knight-era bastions, and a unique Semitic language into Europe’s southernmost island republic.',
    locationExplanation:
      'An archipelago of three inhabited islands—Malta, Gozo, and Comino—lying just south of Sicily and north of Tunisia along the vital sea corridor between the western and eastern Mediterranean.',
    nationalHighlight:
      'A 2:3 white-and-red vertical bicolour bearing the silver **George Cross** in its canton, paired with **Ġgantija** and the **Ħal Saflieni Hypogeum**—stone monuments older than Stonehenge and the Egyptian pyramids.',
    krisA1: {
      expression: 'friendly',
      text: 'Merħba! Welcome to Malta. Notice that silver cross tucked into the top-left corner of the white half—it is a real wartime medal awarded to an entire nation.',
    },
    krisA2: {
      expression: 'explaining',
      text: 'Floating 93 kilometres south of Sicily, these honey-coloured limestone islands guarded Mediterranean sea lanes for millennia.',
    },
    krisA3: {
      expression: 'curious',
      text: 'Temples carved around 3600 BCE, a 1565 siege of fortified Valletta, and Europe’s only Semitic national tongue in Latin script—let us begin Chapter 01!',
    },
  },
  chapters: {
    flag: {
      intro:
        'Malta’s vertical white-and-red bicolour (2:3 ratio) pairs traditional island colours traced to **1091** under Count Roger of Sicily with the silver **George Cross** awarded by King George VI in **1942** for civilian endurance during World War II.',
      adoptedDate: '21 September 1964 (Independence; George Cross added 1943)',
      designerOrOrigin: 'Traditional Maltese bicolour with British George Cross canton',
      overview:
        'Two equal vertical bands—white at the hoist and deep crimson red at the fly—charged in the upper-hoist corner with a silver George Cross outlined in red.',
      symbolsAndColors: [
        {
          name: 'White Hoist Band',
          hex: '#FFFFFF',
          proportionNote: 'Hoist vertical half',
          officialMeaning:
            'Traditional Maltese heraldic white associated with peace, purity, and the historic banner of Mdina.',
        },
        {
          name: 'Red Fly Band',
          hex: '#CF142B',
          proportionNote: 'Fly vertical half',
          officialMeaning:
            'Traditional Maltese crimson symbolising courage, sacrifice, and the blood shed defending the islands.',
        },
        {
          name: 'Silver George Cross',
          hex: '#C0C0C0',
          proportionNote: 'Upper-hoist canton, fimbriated in red',
          officialMeaning:
            'Awarded collectively to the people of Malta on 15 April 1942 "to bear witness to a heroism and devotion that will long be famous in history."',
        },
      ],
      emblemNote:
        'The George Cross itself bears the motto "For Gallantry" around Saint George and the Dragon, edged in red on the white half since 1943.',
      evolution: [
        {
          era: '19th Century–1943',
          title: 'Traditional White–Red Civil Banner',
          summary:
            'Maltese patriots flew the simple vertical white-and-red bicolour without any canton badge.',
          colors: ['#FFFFFF', '#CF142B'],
          layout: 'vertical',
        },
        {
          era: '1943–1964',
          title: 'British Colony Flag with Blue Canton Badge',
          summary:
            'After 1942, the George Cross initially appeared inside a blue canton on the local Maltese bicolour.',
          colors: ['#FFFFFF', '#CF142B', '#003580'],
          layout: 'canton',
        },
        {
          era: '1964–Present',
          title: 'Independent Republic of Malta Flag',
          summary:
            'Upon independence in 1964, the blue square was removed, leaving the silver George Cross fimbriated in red directly on the white half.',
          colors: ['#FFFFFF', '#CF142B'],
          layout: 'vertical',
        },
      ],
      recap: [
        'Equal vertical white and red halves preserve Malta’s centuries-old island colours.',
        'The silver George Cross honours Malta’s collective WWII bravery during relentless Axis air raids.',
        'The current 2:3 design became the national flag upon independence on 21 September 1964.',
      ],
      krisCommentary: {
        intro: {
          expression: 'surprised',
          text: 'Very few national flags carry a military decoration awarded to an entire population—Malta’s George Cross is one of the rarest emblems in vexillology.',
        },
        anatomy: {
          expression: 'explaining',
          text: 'Look closely at the silver cross: it sits on the white hoist half with a crisp red outline so every point stands out clearly against the white.',
        },
        meanings: {
          expression: 'curious',
          text: 'Why white and red? Local tradition links them to Count Roger I of Sicily, who supposedly tore his chequered banner in 1091 to give Malta a shield.',
        },
        evolution: {
          expression: 'explaining',
          text: 'Between 1943 and 1964 the cross sat inside a blue square; at independence in 1964 Malta dropped the blue box for a cleaner look.',
        },
        recap: {
          expression: 'determined',
          text: 'Let us travel back over 5,500 years in Chapter 02—from Neolithic stone-temple builders to Knights and modern republic life.',
        },
      },
    },
    history: {
      intro:
        'Few places on Earth pack so many civilisations into 316 square kilometres: prehistoric **temple builders**, Phoenicians, Romans, Arabs, the **Knights of St John**, Britain, and an independent EU island state.',
      ancientRoots:
        'Around **3600–2500 BCE**, Neolithic islanders raised massive freestanding limestone complexes at **Ġgantija** and **Ħaġar Qim**, and carved the subterranean **Ħal Saflieni Hypogeum**—centuries before Stonehenge or Egypt’s Great Pyramids.',
      milestones: [
        {
          period: '1530–1798',
          title: 'The Knights of St John & the 1565 Great Siege',
          summary:
            'Granted Malta by Emperor Charles V, the Knights Hospitaller withstood the **1565 Ottoman Great Siege** under Grand Master **Jean Parisot de Valette**, then built the grid-planned fortress capital of **Valletta**.',
          keyFigure: 'Jean Parisot de Valette',
        },
        {
          period: '1800–1964',
          title: 'British Mediterranean Fortress & WWII Endurance',
          summary:
            'Becoming a British Crown Colony in 1814, Malta served as a vital Royal Navy base. During **World War II**, its Grand Harbour endured one of the heaviest sustained air bombardments in history.',
        },
        {
          period: '1964, 1974 & 2004–Present',
          title: 'Independence, Republic & European Union',
          summary:
            'Malta gained independence in **1964**, became a republic in **1974**, joined the **European Union in 2004**, and adopted the euro in 2008.',
        },
      ],
      modernNation:
        'Today Malta thrives on maritime shipping, digital and financial services, tourism, and Mediterranean diplomacy while preserving its bilingual **Maltese** and **English** heritage.',
      recap: [
        'Malta’s megalithic temples (~3600 BCE) rank among the oldest freestanding stone buildings on Earth.',
        'After surviving the 1565 Great Siege, the Knights of St John built fortified Valletta.',
        'Independent since 1964 and a republic since 1974, Malta joined the EU in 2004.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: 'Every empire crossing the central Mediterranean wanted Malta’s deep natural harbours—leaving layers of temples, catacombs, and bastions behind.',
        },
        roots: {
          expression: 'surprised',
          text: 'Think about that timeline: Maltese builders were hauling multi-tonne limestone slabs at Ġgantija around 3600 BCE, long before Pharaoh Khufu’s pyramid.',
        },
        timeline: {
          expression: 'explaining',
          text: 'After 1565, Grand Master Valette designed Valletta on a steep peninsula with a straight street grid so sea breezes could cool the fortress city.',
        },
        modern: {
          expression: 'happy',
          text: 'Today those same golden bastions frame film sets, maritime registries, and bustling harbour cafés.',
        },
        recap: {
          expression: 'determined',
          text: 'Let us explore Malta’s sea cliffs, turquoise lagoons, and three main islands in Chapter 03.',
        },
      },
    },
    country: {
      intro:
        'Composed of **Malta**, greener **Gozo**, and tiny car-free **Comino**, the archipelago has no permanent rivers or high mountains—just terraced limestone plateaus plunging into vivid Mediterranean coves.',
      landscapeOverview:
        'Tilted slabs of **Globigerina** and **Coralline limestone** slope gently down toward harbours in the northeast while breaking off dramatically in the southwest at **Dingli Cliffs (253 m)**. Sea caves and natural arches—including the **Blue Grotto**—dot the rocky coast.',
      climateAndEcosystems:
        'A classic Mediterranean climate delivers hot, dry summers and mild, breezy winters; scrubland *garrigue* bursts with wild thyme, capers, and Malta’s national plant, the rock centaury (*Widnet il-Baħar*).',
      features: [
        {
          name: 'Ġgantija & Megalithic Temples (Gozo)',
          category: 'Landmark',
          coords: [14.2691, 36.0472],
          metric: 'UNESCO ~3600–3200 BCE limestone temple complex',
          summary: 'Colossal upright coralline limestone blocks standing on Gozo’s Xagħra plateau.',
        },
        {
          name: 'Dingli Cliffs (Ta’ Dmejrek)',
          category: 'Coast',
          coords: [14.3831, 35.8531],
          metric: '253 m (highest point in Malta)',
          summary: 'Sheer southwestern sea cliffs overlooking the uninhabited islet of Filfla.',
        },
        {
          name: 'Blue Grotto & Wied iż-Żurrieq',
          category: 'Coast',
          coords: [14.4567, 35.8211],
          metric: 'Sea cavern complex on southern Malta',
          summary: 'Natural limestone sea arches where morning sunlight turns underwater caverns electric cobalt blue.',
        },
      ],
      majorCities: [
        { name: 'Valletta', role: 'UNESCO Walled Capital & Grand Harbour Hub', coords: [14.5146, 35.8989] },
        { name: 'Birkirkara', role: 'Largest Urban Municipality in Central Malta', coords: [14.4611, 35.8972] },
        { name: 'Mdina', role: 'Ancient Walled "Silent City" on Inland Hilltop', coords: [14.4031, 35.8858] },
        { name: 'Victoria (Rabat)', role: 'Citadel Capital of Gozo', coords: [14.2428, 36.0444] },
      ],
      recap: [
        'Three inhabited islands—Malta, Gozo, and Comino—rise from honey-coloured limestone.',
        'Malta has no permanent rivers; Dingli Cliffs mark the highest elevation at 253 m.',
        'Grand Harbour and Marsamxett Harbour flank Valletta’s fortified peninsula.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: 'Zoom in on Malta’s coastline: the northeastern side opens into deep natural harbours, while the southwest rises into sheer cliffs.',
        },
        landscape: {
          expression: 'curious',
          text: 'Tiny Comino sits right between Malta and Gozo, famous for its shallow Blue Lagoon where white sand makes the water glow.',
        },
        climate: {
          expression: 'friendly',
          text: 'With no rivers on the islands, Maltese farmers have relied for centuries on dry-stone terraces and rainwater cisterns carved into limestone.',
        },
        landmarks: {
          expression: 'happy',
          text: 'Walk through hilltop Mdina—nicknamed the "Silent City"—and narrow limestone alleys echo with centuries of noble palaces.',
        },
        recap: {
          expression: 'proud',
          text: 'Ready for Chapter 04? Let us uncover Malta’s underground temple, unique language, and colourful harbour boats.',
        },
      },
    },
    didYouKnow: {
      intro:
        'Subterranean Neolithic architecture, Europe’s only Semitic national language in Latin script, and eye-painted fishing boats make Malta unmistakable.',
      items: [
        {
          category: 'Architecture',
          title: 'The Ħal Saflieni Hypogeum: A Three-Level Underground Necropolis',
          detail:
            'Carved downward through solid limestone around **4000–2500 BCE** in Paola, the **Ħal Saflieni Hypogeum** is the world’s only known prehistoric subterranean temple, complete with an "Oracle Room" famous for its deep acoustic resonance.',
        },
        {
          category: 'Culture',
          title: 'Europe’s Only Official Semitic Language Written in Latin Script',
          detail:
            '**Maltese** (*Malti*) evolved from medieval **Siculo-Arabic** layered with Italian, Sicilian, and English vocabulary—making it the sole official Semitic language in the European Union and the only one written natively in the Latin alphabet.',
        },
        {
          category: 'Tradition',
          title: 'Eye-Painted *Luzzu* Fishing Boats of Marsaxlokk',
          detail:
            'Brightly painted wooden **luzzu** boats bobbing in Marsaxlokk Harbour carry a pair of carved eyes on the bow—an ancient Phoenician-rooted protective symbol known as the **Eye of Horus or Osiris**.',
        },
      ],
      recap: [
        'The Ħal Saflieni Hypogeum is a multi-storey prehistoric temple carved downward into solid rock.',
        'Maltese is the EU’s only official Semitic language and uses a modified Latin alphabet.',
        'Traditional *luzzu* boats display protective eyes painted on their bows.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: 'An underground stone temple, a Semitic-European language hybrid, and boats that watch the sea—Chapter 04 is packed with gems.',
        },
        discoveriesA: {
          expression: 'surprised',
          text: 'Inside the Hypogeum, builders carved false doorways and spiral red-ochre ceilings three levels below ground using only stone and bone tools.',
        },
        discoveriesB: {
          expression: 'happy',
          text: 'Listen to Maltese spoken aloud: you hear Arabic-rooted grammar mixed seamlessly with Italian words like *bonġu* and English terms.',
        },
        recap: {
          expression: 'proud',
          text: 'Grazzi! Malta is stamped in MY ATLAS. Next stop: the rolling vineyards and cave monasteries of Moldova!',
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: 'George Cross bicolour, 3600 BCE temples, and Valletta bastions—Malta is stamped in MY ATLAS!',
  },
  sources: [
    { title: 'Flags, Symbols and Heritage of Malta', publisher: 'Government of Malta / Heritage Malta', url: 'https://heritagemalta.mt', year: '2024' },
    { title: 'Megalithic Temples of Malta, Ħal Saflieni Hypogeum & City of Valletta', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org', year: '2024' },
    { title: 'Malta Country Overview & Demographic Data', publisher: 'National Statistics Office Malta / World Bank', url: 'https://nso.gov.mt', year: '2024' },
  ],
};
