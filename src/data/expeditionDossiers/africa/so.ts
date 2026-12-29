import type { CountryExpeditionDossier } from '../../../types/expedition';

export const SOMALIA_DOSSIER: CountryExpeditionDossier = {
  code: 'so',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Curving around the easternmost tip of the Horn of Africa along mainland Africa’s longest coastline, Somalia blends ancient frankincense seafaring, stone coastal mosques, and Neolithic rock art.',
    locationExplanation:
      'Wrapping the Horn of Africa where the Gulf of Aden meets the Indian Ocean, Somalia borders Djibouti to the northwest, Ethiopia to the west, and Kenya to the southwest.',
    nationalHighlight:
      'Mainland Africa’s **longest coastline (~3,025+ km)**, **5,000-year-old Laas Geel** cave paintings, and the **Star of Unity** flag define Somalia.',
    krisA1: {
      expression: 'friendly',
      text: "Salaam! Welcome to Somalia! Look at that unmistakable sky-blue field centred with one crisp five-pointed white star—timeless simplicity on the Horn of Africa!",
    },
    krisA2: {
      expression: 'explaining',
      text: "Trace Somalia's unmistakable 'number 7' silhouette wrapping around **Cape Guardafui**—facing both the Gulf of Aden above and the sweeping Indian Ocean below.",
    },
    krisA3: {
      expression: 'curious',
      text: "From ancient Egyptian frankincense expeditions to 5,000-year-old cow paintings and a celebrated tradition of oral poetry—ready to explore Somalia?",
    },
  },
  chapters: {
    flag: {
      intro:
        'Designed in **1954** by Somali scholar **Mohammed Awale Liban** and raised upon full independence in **1960**, Somalia’s sky-blue 2:3 banner centres a crisp five-pointed white star.',
      adoptedDate: '12 October 1954 (retained at independence on 1 July 1960)',
      designerOrOrigin: 'Designed by Mohammed Awale Liban (1954), inspired by the United Nations sky-blue flag',
      overview:
        'A light sky-blue field in 2:3 proportions bearing a single large five-pointed white star directly in the middle—honouring both United Nations support during Somalia’s trusteeship transition and pan-Somali cultural unity.',
      symbolsAndColors: [
        {
          name: 'Sky-Blue Field',
          hex: '#4189DD',
          proportionNote: 'Full 2:3 background',
          officialMeaning:
            'Originally chosen to honour the United Nations—which helped guide Somalia’s trusteeship path to independence—and widely interpreted as representing the clear sky and Indian Ocean.',
        },
        {
          name: 'White Five-Pointed Star ("Star of Unity")',
          hex: '#FFFFFF',
          proportionNote: 'Centred in the field',
          officialMeaning:
            'Represents the five historic Somali-inhabited territories across the Horn of Africa: former British Somaliland, former Italian Somaliland, Djibouti, Ethiopia’s Somali Region, and northeastern Kenya.',
        },
      ],
      evolution: [
        {
          era: '1950–1960',
          title: 'UN Trusteeship & Pre-Independence Dawn',
          summary:
            'Designed in 1954 during the UN Trust Territory period under Italian administration; flown alongside the UN and Italian flags ahead of independence.',
          colors: ['#4189DD', '#FFFFFF'],
          layout: 'emblem',
        },
        {
          era: '1960–Present',
          title: 'Republic of Somalia National Flag',
          summary:
            'Unfurled first in Hargeisa on 26 June 1960 and united in Mogadishu on 1 July 1960 when British and Italian Somaliland formed the Somali Republic.',
          colors: ['#4189DD', '#FFFFFF'],
          layout: 'emblem',
        },
      ],
      recap: [
        'Designed by Mohammed Awale Liban in 1954 and adopted for the united republic in July 1960.',
        'Sky blue honours the United Nations’ role in Somalia’s path to sovereignty, plus sky and ocean.',
        'The five points of the white star represent five Somali-inhabited regions across the Horn of Africa.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Spot the colour inspiration right away: **Mohammed Awale Liban** deliberately matched the crisp **UN sky-blue** hue to thank the United Nations for backing Somalia's independence timetable.",
        },
        anatomy: {
          expression: 'curious',
          text: "Each of the star's **five clean points** carries a specific geographical meaning—marking the five Somali communities across the Horn of Africa.",
        },
        meanings: {
          expression: 'happy',
          text: "Set against dazzling bright **Indian Ocean blue**, that crisp white star stands out cleanly along Mogadishu's breezy Lido Beach!",
        },
        evolution: {
          expression: 'explaining',
          text: "Somalia's 1954 design has flown unchanged for seven decades—making it one of Africa's oldest continuous national flag designs.",
        },
        recap: {
          expression: 'determined',
          text: "Next stop Chapter 02—voyage back to the incense-rich Land of Punt, medieval Ajuran stonework, and 1960 unification.",
        },
      },
    },
    history: {
      intro:
        'Identified by many historians with the ancient incense-rich **Land of Punt**, Somalia later thrived through medieval **Ajuran** and **Adal** sultanates before uniting British and Italian territories into an independent republic in **1960**.',
      ancientRoots:
        'Ancient Egyptian expeditions sailed down the Red Sea to **Punt** for prized frankincense, myrrh, and ebony, while Roman-era maritime guides (*Periplus of the Erythraean Sea*) described bustling Somali ports like **Opone**, **Malao**, and **Sarapion (Mogadishu)** trading across the Indian Ocean.',
      milestones: [
        {
          period: '13th–17th Century',
          title: 'Ajuran & Adal Maritime Sultanates',
          summary:
            'The **Ajuran Sultanate** engineered stone wells and hydraulic dams along the Shabelle River while **Mogadishu**, **Merca**, and **Zeila** minted coins, built coral-stone mosques, and traded with Arabia, India, and Ming China.',
        },
        {
          period: '1899–1960',
          title: 'Dervish Resistance & Independence Union',
          summary:
            'Poet-leader **Sayyid Mohammed Abdullah Hassan** led two decades of Dervish resistance (1899–1920) against colonial partition; on **26 June** and **1 July 1960**, northern and southern territories united into the Somali Republic under first president **Aden Abdullah Osman Daar**.',
          keyFigure: 'Aden Abdullah Osman Daar',
        },
        {
          period: '1991–Present',
          title: 'Federal Reconstruction & Resilience',
          summary:
            'Following state collapse in 1991 and protracted conflict, Somalis rebuilt bustling mobile-banking networks, port trade, and a **Federal Republic** established in **2012** alongside regional federalism and self-governing **Somaliland** in the northwest.',
        },
      ],
      modernNation:
        'Sustained by livestock exports, maritime trade corridors, coastal fisheries, and vibrant diaspora remittances, modern Somalia continues rebuilding public institutions, ports, and urban infrastructure.',
      recap: [
        'Ancient Somali coasts supplied Egypt and Rome with aromatic frankincense and myrrh.',
        'Medieval Mogadishu, Zeila, and the Ajuran Sultanate flourished as Indian Ocean trading powers.',
        'British and Italian Somaliland united on 1 July 1960; Somalia adopted its Federal Constitution in 2012.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Way back in **1470 BCE**, Egyptian Queen **Hatshepsut** carved reliefs at Luxor showing incense trees loaded onto ships from **Punt**—right along the Horn of Africa.",
        },
        roots: {
          expression: 'curious',
          text: "In **1331**, Moroccan traveller **Ibn Battuta** visited **Mogadishu** and praised its fine woven cloth exported all the way to Egypt and Jerusalem.",
        },
        timeline: {
          expression: 'surprised',
          text: "In 1967, Somalia’s first president **Aden Abdullah Osman Daar** became one of post-independence Africa’s earliest elected heads of state to hand over power peacefully after losing a ballot!",
        },
        modern: {
          expression: 'happy',
          text: "Today Mogadishu and Hargeisa run nearly cashless **mobile-money** economies—you can buy fresh mangoes or bus rides with a quick phone tap!",
        },
        recap: {
          expression: 'determined',
          text: "Ready for Chapter 03? Follow mainland Africa's longest coastline to rugged Cal Madow peaks and fertile Jubba river valleys.",
        },
      },
    },
    country: {
      intro:
        'Tracing a dramatic hook from arid Gulf of Aden escarpments down to warm Indian Ocean beaches and two southern perennial rivers, Somalia spans rocky plateaus, incense highlands, and coastal dunes.',
      landscapeOverview:
        'In the north, rugged **Cal Madow** limestone mountains drop sharply toward the Gulf of Aden—soaring to **Mount Shimbiris (2,460 m)**—while central and southern plains slope gently southward to the fertile **Shabelle** and **Jubba** rivers reaching Kismayo.',
      climateAndEcosystems:
        'Semi-arid pastures nourished by twin seasonal rains (*Gu* and *Deyr*) support pastoral camel and goat herds alongside coastal sea-turtle beaches and wild **frankincense** (*Boswellia*) trees clinging straight onto northern limestone cliffs.',
      features: [
        {
          name: 'Laas Geel Rock Art Caves',
          category: 'Landmark',
          coords: [44.444, 9.776],
          metric: 'Neolithic paintings (~3500–2500 BCE)',
          summary: 'Granite shelters near Hargeisa preserving vivid red, white, and ochre paintings of ceremonial cattle.',
        },
        {
          name: 'Cape Guardafui (Ras Asir)',
          category: 'Coast',
          coords: [51.28, 11.83],
          metric: 'Easternmost headland of the Horn of Africa',
          summary: 'Dramatic coastal promontory guarding the Guardafui Channel between the Gulf of Aden and Indian Ocean.',
        },
        {
          name: 'Shimbiris & Cal Madow Range',
          category: 'Mountain',
          coords: [47.20, 10.74],
          metric: '2,460 m (highest peak in Somalia)',
          summary: 'Cool juniper and frankincense mountain escarpment overlooking the Gulf of Aden.',
        },
        {
          name: 'Jubba & Shabelle River Valleys',
          category: 'River',
          coords: [42.60, 0.25],
          metric: 'Southern Somalia’s main agricultural rivers',
          summary: 'Waterways flowing from Ethiopian highlands to nourish banana, sesame, and maize farms.',
        },
      ],
      majorCities: [
        { name: 'Mogadishu', role: 'Indian Ocean Capital & Historic Stone Port', coords: [45.3182, 2.0469] },
        { name: 'Hargeisa', role: 'Northwestern Highland City Near Laas Geel', coords: [44.0650, 9.5600] },
        { name: 'Bosaso', role: 'Gulf of Aden Maritime & Frankincense Port', coords: [49.1816, 11.2842] },
        { name: 'Kismayo', role: 'Southern Indian Ocean Port Near Jubba Mouth', coords: [42.5454, -0.3582] },
      ],
      recap: [
        'Somalia holds mainland Africa’s longest coastline at over 3,025 km.',
        'Northern Cal Madow mountains peak at 2,460-metre Shimbiris above the Gulf of Aden.',
        'The Shabelle and Jubba rivers water southern farmland while northern cliffs yield natural frankincense.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Stretch Somalia's coastline out straight—from Djibouti around **Cape Guardafui** down to Kenya—and it spans more than **3,025 kilometres**, unmatched on the African mainland.",
        },
        landscape: {
          expression: 'curious',
          text: "Look at the **Shabelle River**: near Mogadishu it turns parallel to the coast behind tall sand dunes for hundreds of kilometres before joining the Jubba.",
        },
        climate: {
          expression: 'surprised',
          text: "Notice how **frankincense** (*Boswellia frereana*) grows right out of bare white limestone crevices in **Cal Madow**—anchoring itself to solid rock with bulbous trunks!",
        },
        landmarks: {
          expression: 'happy',
          text: "Stepping beneath the granite overhangs of **Laas Geel** reveals bright ceremonial cows painted 5,000 years ago—looking almost freshly brushed onto the stone!",
        },
        recap: {
          expression: 'determined',
          text: "Onward to Chapter 04—celebrate 'The Nation of Poets,' ancient coral mosques, and prized frankincense harvests.",
        },
      },
    },
    didYouKnow: {
      intro:
        'Unusually well-preserved Neolithic cow murals, an unrivalled oral poetry heritage, and one of Africa’s earliest coral-stone mosques highlight Somalia.',
      items: [
        {
          category: 'Culture',
          title: 'Somalia Is Celebrated Worldwide as a "Nation of Poets"',
          detail:
            'Centuries before written Somali standardised in **1972**, pastoralists composed intricate metered poems (*gabay*, *jiifto*) memorised word-for-word to settle clan disputes, record history, and inspire independence—earning Somalia renown as the **"Nation of Poets."**',
        },
        {
          category: 'Architecture',
          title: 'Laas Geel Preserves Some of Africa’s Brightest Neolithic Cave Art',
          detail:
            'Dating to roughly **3500–2500 BCE** outside Hargeisa, the granite alcoves of **Laas Geel** feature vivid multi-coloured paintings of humpless cattle wearing decorative neck collars alongside herders and dogs.',
        },
        {
          category: 'Tradition',
          title: 'Northern Somalia Is a Global Heartland of Wild Frankincense (*Lubaan*)',
          detail:
            'Harvesters scale steep **Sanaag** and **Bari** cliffs to tap *Boswellia* bark for golden resin tears (*beeyo* and *maydi*)—traded continuously for **over 4,000 years** for incense, medicine, and perfumery.',
        },
      ],
      recap: [
        'Somali oral poetry (*gabay*) historically served as journalism, law, and diplomacy.',
        'Laas Geel’s vividly coloured cave paintings date back roughly 5,000 years.',
        'Somalia remains one of the world’s premier sources of traditional wild frankincense.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Five-thousand-year-old painted cows, master poetic duels, and cliffside frankincense tears—Chapter 04!",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Before **1972**, Somali wasn't widely printed in Latin script—so families carried entire **libraries of history and law** inside perfectly rhymed verses!",
        },
        discoveriesB: {
          expression: 'happy',
          text: "Even ancient Mogadishu's **Fakr ad-Din Mosque** dates all the way to **1269**, built from gleaming coastal coral stone!",
        },
        recap: {
          expression: 'proud',
          text: "Mahadsanid! Somalia is stamped in MY ATLAS! Ready to fly inland up the White Nile to the world's newest sovereign UN country, South Sudan?",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Africa's longest mainland coast, 5,000-year-old Laas Geel art, and poetic heritage—Somalia is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Somalia: History, Geography & Flag', publisher: 'Encyclopædia Britannica', url: 'https://www.britannica.com/place/Somalia', year: '2024' },
    { title: 'Somalia Country Overview', publisher: 'World Bank', url: 'https://www.worldbank.org/en/country/somalia', year: '2024' },
    { title: 'Laas Geel Rock Art & Horn of Africa Heritage', publisher: 'UNESCO / British Museum African Rock Art', url: 'https://africanrockart.britishmuseum.org/country/somalia/', year: '2023' },
  ],
};
