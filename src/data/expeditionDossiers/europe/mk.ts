import type { CountryExpeditionDossier } from '../../../types/expedition';

export const NORTH_MACEDONIA_DOSSIER: CountryExpeditionDossier = {
  code: 'mk',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Ringed by rugged Balkan mountain ranges around one of Earth’s oldest lakes, North Macedonia bridges ancient Paeonian-Byzantine roots, Slavic literary birthplaces, and dramatic limestone canyons.',
    locationExplanation:
      'Landlocked in the central Balkan Peninsula, North Macedonia borders Serbia and Kosovo to the north, Bulgaria to the east, Greece to the south, and Albania to the west.',
    nationalHighlight:
      'A blazing **eight-rayed golden Sun of Liberty** on a 1:2 crimson field, alongside UNESCO **Lake Ohrid**—Europe’s oldest and deepest tectonic lake—and **Matka Canyon**.',
    krisA1: {
      expression: 'friendly',
      text: 'Zdravo! Welcome to North Macedonia. Look at those eight bold golden rays bursting from the centre—that is the "New Sun of Liberty" from the national anthem.',
    },
    krisA2: {
      expression: 'explaining',
      text: 'Split down the middle by the Vardar River valley, North Macedonia rises into forested peaks above 2,700 metres along its western rim.',
    },
    krisA3: {
      expression: 'curious',
      text: 'A three-million-year-old tectonic lake, the birthplace of Cyrillic scholarship, and a 2018 name-treaty breakthrough—ready for Chapter 01?',
    },
  },
  chapters: {
    flag: {
      intro:
        'Adopted on **5 October 1995**, North Macedonia’s flag features a stylized **golden eight-rayed sun** (*Sun of Liberty*) expanding across a **1:2** crimson-red field—symbolising the "new sun of liberty" celebrated in the anthem *Denes nad Makedonija*.',
      adoptedDate: '5 October 1995',
      designerOrOrigin: 'Miroslav Grčev',
      overview:
        'A 1:2 crimson-red field charged at the centre with a golden-yellow solar disc emitting eight widening rays toward the edges and corners.',
      symbolsAndColors: [
        {
          name: 'Crimson Red Field',
          hex: '#D20000',
          proportionNote: 'Full 1:2 rectangular background',
          officialMeaning:
            'Honours historical struggles for freedom, courage, and the 1903 Kruševo Republic banner.',
        },
        {
          name: 'Golden Eight-Rayed Sun',
          hex: '#FFE600',
          proportionNote: 'Centred disc with 8 tapering rays',
          officialMeaning:
            'Represents the "new sun of liberty" rising over the nation, radiating warmth, optimism, and unity across all directions.',
        },
      ],
      emblemNote:
        'Designed by architect **Miroslav Grčev** in 1995 to replace the 1992 **16-rayed Vergina Sun** after diplomatic talks with Greece.',
      evolution: [
        {
          era: '1946–1992',
          title: 'Socialist Republic Red Flag with Gold-Edged Star',
          summary:
            'Within Yugoslavia, the republic flew a plain red banner with a gold-rimmed red star in the upper hoist.',
          colors: ['#D20000', '#FFE600'],
          layout: 'canton',
        },
        {
          era: '1992–1995',
          title: 'First Independence Flag (16-Ray Vergina Sun)',
          summary:
            'Upon independence, the country adopted a 16-rayed golden star-sun on red, sparking a dispute over ancient Macedonian symbols.',
          colors: ['#D20000', '#FFE600'],
          layout: 'emblem',
        },
        {
          era: '1995–Present',
          title: 'Eight-Rayed Sun of Liberty',
          summary:
            'Adopted in October 1995 under an interim accord, keeping the crimson-and-gold theme in a bold modern sunburst.',
          colors: ['#D20000', '#FFE600'],
          layout: 'emblem',
        },
      ],
      recap: [
        'Adopted in October 1995, the 1:2 crimson flag displays an eight-rayed golden Sun of Liberty.',
        'Designer Miroslav Grčev created the eight-ray sunburst to replace the disputed 1992 16-ray Vergina Sun.',
        'The imagery echoes the national anthem’s call for a "new sun of liberty."',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: 'Flags can sometimes solve diplomatic standoffs—North Macedonia’s 1995 sunburst is a textbook example of creative vexillology.',
        },
        anatomy: {
          expression: 'curious',
          text: 'Count the rays carefully: four point to the corners, two point up and down, and two stretch horizontally left and right—eight in total.',
        },
        meanings: {
          expression: 'happy',
          text: 'Red and gold have been beloved local colours for over a century, linking back to the brief 1903 Kruševo Republic.',
        },
        evolution: {
          expression: 'explaining',
          text: 'Replacing the 16-ray Vergina Sun in 1995 helped open trade and diplomatic doors while keeping the unmistakable crimson-and-gold spirit.',
        },
        recap: {
          expression: 'determined',
          text: 'Now let us step into Chapter 02—from ancient Paeonia and Ohrid’s Slavic scholars to the 2018 Prespa Agreement.',
        },
      },
    },
    history: {
      intro:
        'Crossed by ancient trade roads linking the Aegean to the Danube, North Macedonia’s heritage spans **Paeonian** and **Macedonian** kingdoms, Byzantine **Ohrid** scholarship, Ottoman centuries, Yugoslavia, and **1991** independence.',
      ancientRoots:
        'In antiquity, the region formed **Paeonia** and later northern **Macedon** under **Philip II** and **Alexander the Great** before becoming a Roman province. In the **9th–10th centuries**, **Saint Clement** and **Saint Naum** made **Ohrid** a premier cradle of Slavic literacy and **Cyrillic** learning.',
      milestones: [
        {
          period: '1903 & 1944',
          title: 'Ilinden Uprising & Yugoslav Republic',
          summary:
            'The **1903 Ilinden Uprising** briefly proclaimed the **Kruševo Republic** against Ottoman rule; after WWII, Macedonia became a constituent republic of **Socialist Yugoslavia** in 1944–1945.',
          keyFigure: 'Goce Delčev & Nikola Karev',
        },
        {
          period: '8 September 1991',
          title: 'Peaceful Independence from Yugoslavia',
          summary:
            'Voters overwhelmingly backed independence in September 1991—making it the only former Yugoslav republic to secede without war—though a long naming dispute with Greece delayed international integration.',
        },
        {
          period: '2018–Present',
          title: 'Prespa Agreement & Euro-Atlantic Integration',
          summary:
            'Under the **2018 Prespa Agreement** (enacted February 2019), the country adopted the constitutional name **Republic of North Macedonia**, unlocking **NATO membership (2020)** and **EU accession talks**.',
        },
      ],
      modernNation:
        'Today North Macedonia is a parliamentary republic with growing automotive-parts manufacturing, agriculture, IT outsourcing in Skopje, and heritage tourism around Ohrid.',
      recap: [
        'Saints Clement and Naum made medieval Ohrid a major centre of early Slavic literacy.',
        'North Macedonia seceded peacefully from Yugoslavia in September 1991.',
        'The 2018 Prespa Agreement resolved the name dispute with Greece and enabled NATO entry in 2020.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: 'Few crossroads in Europe have seen so many empires—Paeonian, Greek, Roman, Byzantine, Bulgarian, Serbian, Ottoman, and Yugoslav.',
        },
        roots: {
          expression: 'curious',
          text: 'Back in 886 CE, Saint Clement of Ohrid taught thousands of students in one of Europe’s earliest universities, helping spread Slavic alphabets.',
        },
        timeline: {
          expression: 'surprised',
          text: 'When Yugoslavia broke apart in 1991, North Macedonia was the one republic that managed to separate completely peacefully.',
        },
        modern: {
          expression: 'happy',
          text: 'The 2018 Prespa Agreement, signed right beside Lake Prespa, finally settled a 27-year naming dispute between neighbours.',
        },
        recap: {
          expression: 'determined',
          text: 'Let us explore Chapter 03—from three-million-year-old Lake Ohrid to Mount Korab and Matka Canyon.',
        },
      },
    },
    country: {
      intro:
        'Roughly **80% mountainous**, North Macedonia centres on the fertile **Vardar River** valley flanked by high tectonic massifs and ancient glacial-tectonic lakes in the southwest.',
      landscapeOverview:
        'The **Šar** and **Korab** ranges along the western border rise to **Mount Korab (2,764 m)**, shared with Albania. Between high ridges lie fertile basins (*Pelagonia*, *Polog*), the dramatic **Matka Canyon** west of Skopje, and twin tectonic basins holding **Lake Ohrid** and **Lake Prespa**.',
      climateAndEcosystems:
        'A transitional Mediterranean-continental climate brings hot, dry summers in the Vardar valley and snowy alpine winters on high peaks—sustaining rare **Balkan lynx**, golden eagles, and over 200 endemic aquatic species in Lake Ohrid.',
      features: [
        {
          name: 'Lake Ohrid & Ohrid Old Town',
          category: 'Lake',
          coords: [20.7333, 41.0333],
          metric: 'UNESCO ~288 m deep; ~2–3 million years old',
          summary: 'Europe’s oldest and deepest tectonic lake, famed for crystal-clear waters and over 200 endemic species.',
        },
        {
          name: 'Mount Korab (Golem Korab)',
          category: 'Mountain',
          coords: [20.5467, 41.7903],
          metric: '2,764 m (highest peak in North Macedonia)',
          summary: 'Towering limestone-and-schist massif straddling the border with Albania.',
        },
        {
          name: 'Matka Canyon (Treska River)',
          category: 'Landmark',
          coords: [21.2978, 41.9514],
          metric: 'Limestone gorge & deep underwater Vrelo Cave',
          summary: 'Steep emerald-river canyon just 15 km from Skopje, lined with medieval cliffside monasteries.',
        },
      ],
      majorCities: [
        { name: 'Skopje', role: 'Capital on the Vardar River & Stone Bridge Hub', coords: [21.4254, 41.9981] },
        { name: 'Bitola', role: 'Southern Cultural City ("City of Consuls")', coords: [21.3347, 41.0314] },
        { name: 'Ohrid', role: 'UNESCO Lakeside Heritage & Monastery Town', coords: [20.8019, 41.1231] },
        { name: 'Tetovo', role: 'Northwestern Šar Mountain Foothill City', coords: [20.9714, 42.0106] },
      ],
      recap: [
        'Lake Ohrid is Europe’s oldest continuously existing lake, plunging 288 m deep.',
        'Mount Korab (2,764 m) is the highest summit, rising on the western border with Albania.',
        'The Vardar River bisects the country from the Šar Mountains southward toward the Aegean.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: 'Look at the relief map: North Macedonia is a natural amphitheatre of mountains cradling fertile river basins and ancient lakes.',
        },
        landscape: {
          expression: 'surprised',
          text: 'Lake Ohrid is so ancient—two to three million years old—that biologists call it a living museum of evolution, like a miniature Lake Baikal in Europe.',
        },
        climate: {
          expression: 'curious',
          text: 'Higher-elevation Lake Prespa actually feeds Lake Ohrid underground through porous karst limestone tunnels beneath Mount Galičica.',
        },
        landmarks: {
          expression: 'happy',
          text: 'In Skopje, the 15th-century Ottoman Stone Bridge still links the historic Old Bazaar straight across the Vardar to modern Macedonia Square.',
        },
        recap: {
          expression: 'proud',
          text: 'Ready for Chapter 04? Let us check out Ohrid’s shimmering fish-scale pearls and Skopje’s Nobel-winning humanitarian.',
        },
      },
    },
    didYouKnow: {
      intro:
        'Fish-scale pearls from Lake Ohrid, a world-famous Skopje birthplace, and one of Earth’s deepest underwater caves highlight North Macedonia.',
      items: [
        {
          category: 'Tradition',
          title: 'Ohrid Pearls Made from Endemic Fish Scales',
          detail:
            'Authentic **Ohrid pearls** are not grown inside oysters—two local artisan families coat mother-of-pearl beads with a secret iridescent emulsion made from the scales of the **plasica** fish native to **Lake Ohrid**.',
        },
        {
          category: 'Culture',
          title: 'Skopje Was the Birthplace of Mother Teresa',
          detail:
            'Born **Anjezë Gonxhe Bojaxhiu** in **Skopje** in **1910**, the 1979 **Nobel Peace Prize** laureate **Mother Teresa** spent her childhood in the city, today honoured by the Memorial House near Macedonia Square.',
        },
        {
          category: 'Nature',
          title: 'Vrelo Cave in Matka Canyon Ranks Among the World’s Deepest Underwater Caves',
          detail:
            'Tucked inside **Matka Canyon**, **Vrelo Cave** plunges more than **230 metres** beneath the water surface—making it one of the deepest known submerged karst caves on the planet.',
        },
      ],
      recap: [
        'Traditional Ohrid pearls are handcrafted using shimmering emulsion from endemic *plasica* fish scales.',
        'Nobel Peace Prize laureate Mother Teresa was born in Skopje in 1910.',
        'Vrelo Cave in Matka Canyon reaches over 230 m below water, ranking among Earth’s deepest flooded caves.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: 'Pearls made without oysters and an underwater cave deeper than a 60-storey skyscraper—Chapter 04 has wonderful surprises.',
        },
        discoveriesA: {
          expression: 'surprised',
          text: 'Only the Talev and Filev families in Ohrid know the exact century-old recipe for turning Lake Ohrid fish scales into luminous pearls.',
        },
        discoveriesB: {
          expression: 'happy',
          text: 'And boaters gliding through Matka Canyon pass right beside the entrance to Vrelo Cave, whose underwater shaft still tempts deep-cave divers.',
        },
        recap: {
          expression: 'proud',
          text: 'Blagodaram! North Macedonia is stamped in MY ATLAS. Next we cross Eurasia’s widest expanse into Russia!',
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: 'Sun of Liberty, ancient Lake Ohrid, and Matka Canyon—North Macedonia is stamped in MY ATLAS!',
  },
  sources: [
    { title: 'State Symbols, Prespa Agreement & Country Overview', publisher: 'Government of the Republic of North Macedonia', url: 'https://vlada.mk', year: '2024' },
    { title: 'Natural and Cultural Heritage of the Ohrid Region', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org', year: '2024' },
    { title: 'North Macedonia Demographic & Geographic Data', publisher: 'State Statistical Office of North Macedonia', url: 'https://www.stat.gov.mk', year: '2024' },
  ],
};
