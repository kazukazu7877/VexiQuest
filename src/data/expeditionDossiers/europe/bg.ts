import type { CountryExpeditionDossier } from '../../../types/expedition';

export const BULGARIA_DOSSIER: CountryExpeditionDossier = {
  code: 'bg',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Anchored by the Balkan and Rila mountains along the Black Sea coast, Bulgaria is the cradle of the Cyrillic alphabet, ancient Thracian gold treasures, and fragrant rose-oil valleys.',
    locationExplanation:
      'Situated in Southeastern Europe on the eastern Balkan Peninsula, Bulgaria borders Romania, Serbia, North Macedonia, Greece, and Turkey, with a long eastern Black Sea shoreline.',
    nationalHighlight:
      'It was in medieval **9th–10th century Bulgaria**—at the **Preslav** and **Ohrid** literary schools—that the **Cyrillic script** was developed and spread across the Slavic world.',
    krisA1: {
      expression: 'friendly',
      text: 'Zdraveyte! Welcome to Bulgaria. Look at those three crisp horizontal stripes—white, emerald green, and crimson red—adopted right after liberation in 1879.',
    },
    krisA2: {
      expression: 'explaining',
      text: 'From Danube plains in the north across the Balkan Mountains down to 2,925-metre Mount Musala and sunny Black Sea beaches, Bulgaria spans a remarkable sweep of landscapes.',
    },
    krisA3: {
      expression: 'curious',
      text: 'The birthplace of Cyrillic letters, Rila Monastery’s frescoed courtyard, and the Rose Valley’s liquid gold—ready to explore all four chapters?',
    },
  },
  chapters: {
    flag: {
      intro:
        'Adopted formally in the **Tarnovo Constitution of 16 April 1879** following liberation from Ottoman rule, Bulgaria’s 3:5 white-green-red tricolour adapts classic Pan-Slavic colours by replacing blue with emerald green.',
      adoptedDate: '16 April 1879 (restored without state emblem 27 November 1990)',
      designerOrOrigin: '1879 Tarnovo Constitution; inspired by 1861–1877 Bulgarian revolutionary banners',
      overview:
        'Three equal horizontal stripes (`3:5` ratio)—white at the top, emerald green in the centre, and crimson red at the bottom.',
      symbolsAndColors: [
        {
          name: 'White Band',
          hex: '#FFFFFF',
          proportionNote: 'Top horizontal third',
          officialMeaning:
            'Symbolises peace, freedom, and the pure spirit of the Bulgarian people.',
        },
        {
          name: 'Emerald Green Band',
          hex: '#00966E',
          proportionNote: 'Middle horizontal third',
          officialMeaning:
            'Honours Bulgaria’s fertile agricultural plains, Balkan forests, and youthful hope (replacing the blue stripe of other Slavic flags).',
        },
        {
          name: 'Crimson Red Band',
          hex: '#D62612',
          proportionNote: 'Bottom horizontal third',
          officialMeaning:
            'Commemorates the courage and sacrifices of heroes who fought for Bulgarian independence.',
        },
      ],
      evolution: [
        {
          era: '1879–1946',
          title: 'Principality & Kingdom of Bulgaria Tricolour',
          summary:
            'Clean white-green-red horizontal tricolour established by the 1879 Tarnovo Constitution.',
          colors: ['#FFFFFF', '#00966E', '#D62612'],
          layout: 'horizontal',
        },
        {
          era: '1948–1990',
          title: 'People’s Republic of Bulgaria Flag',
          summary:
            'Placed the socialist state coat of arms (lion framed by wheat ears and a red star) in the upper hoist corner of the white stripe.',
          colors: ['#FFFFFF', '#00966E', '#D62612'],
          layout: 'canton',
        },
        {
          era: '1990–Present',
          title: 'Republic of Bulgaria Tricolour',
          summary:
            'Removed the communist canton emblem in November 1990, returning to the classic 1879 white-green-red design.',
          colors: ['#FFFFFF', '#00966E', '#D62612'],
          layout: 'horizontal',
        },
      ],
      recap: [
        'Adopted in the 1879 Tarnovo Constitution in 3:5 proportions.',
        'Replaces Pan-Slavic blue with emerald green to honour Bulgaria’s forests and fields.',
        'Restored as a plain tricolour in 1990 when the socialist canton emblem was removed.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: 'Many Slavic flags use white, blue, and red—so Bulgaria stands out immediately with that vivid emerald green centre stripe.',
        },
        anatomy: {
          expression: 'curious',
          text: 'Be careful not to mix up Bulgaria (white-green-red from top to bottom) with Hungary (red-white-green from top to bottom).',
        },
        meanings: {
          expression: 'friendly',
          text: 'Before 1879, Bulgarian freedom fighters carried green flags emblazoned with a golden crowned lion and the motto "Liberty or Death."',
        },
        evolution: {
          expression: 'happy',
          text: 'Since November 1990, the crisp three-stripe banner has flown cleanly again without any extra coat of arms on the national flag.',
        },
        recap: {
          expression: 'determined',
          text: 'Next stop is Chapter 02—Thracian gold, medieval Bulgarian empires, and the scholars who gave us the Cyrillic alphabet!',
        },
      },
    },
    history: {
      intro:
        'From ancient **Thracian** kingdoms and Europe’s oldest worked gold at Varna to the powerful **First and Second Bulgarian Empires**, five centuries of Ottoman rule, and EU integration, Bulgaria shaped Slavic literacy and Balkan statehood.',
      ancientRoots:
        'Copper Age graves at **Varna** yielded the world’s oldest crafted gold artefacts (~4600–4200 BCE). Later, **Thracians** built painted tombs like Kazanlak before Roman provinces and Slavic-Bulgar tribes merged into the **First Bulgarian Empire** in **681 CE**.',
      milestones: [
        {
          period: '864–1018',
          title: 'Christianization & Birth of the Cyrillic Script',
          summary:
            'Under **Boris I** and **Simeon the Great**, disciples of Saints Cyril and Methodius at **Preslav** and **Ohrid** developed the **Cyrillic alphabet**, making Bulgaria the literary centre of the Slavic world.',
          keyFigure: 'Tsar Simeon the Great & Saint Clement of Ohrid',
        },
        {
          period: '1878 & 1908',
          title: 'Liberation & Full Independence',
          summary:
            'Following the 1876 April Uprising and the Russo-Turkish War (1877–1878), Bulgaria regained autonomy in **1878** and proclaimed full independence as a kingdom in **1908**.',
          keyFigure: 'Vasil Levski (revolutionary hero)',
        },
        {
          period: '1989–Present',
          title: 'Democratic Transition, NATO & EU Membership',
          summary:
            'Ending 45 years of communist rule in **1989**, Bulgaria transitioned to a parliamentary democracy, joining **NATO** in 2004 and the **European Union** in 2007.',
        },
      ],
      modernNation:
        'Modern Bulgaria balances Black Sea tourism, rose-oil agriculture, automotive and IT outsourcing in Sofia and Plovdiv, and deep cultural pride in its Slavic heritage.',
      recap: [
        'Founded in 681 CE, the First Bulgarian Empire became a medieval superpower under Simeon the Great.',
        'The Cyrillic script was created at Bulgarian literary schools in the late 9th century.',
        'Autonomous in 1878 and democratic since 1989, Bulgaria joined the EU in 2007.',
      ],
      krisCommentary: {
        intro: {
          expression: 'surprised',
          text: 'Every time you see Russian, Ukrainian, Serbian, or Mongolian written in Cyrillic letters, you’re looking at an alphabet born in medieval Bulgaria!',
        },
        roots: {
          expression: 'curious',
          text: 'Around 4500 BCE, ancient craftspeople near Varna on the Black Sea hammered out golden sceptres and beads older than Egypt’s pyramids.',
        },
        timeline: {
          expression: 'explaining',
          text: 'Even during nearly 500 years of Ottoman rule, remote mountain cloisters like Rila Monastery quietly preserved Bulgarian manuscripts and frescoes.',
        },
        modern: {
          expression: 'happy',
          text: 'When Bulgaria joined the European Union in 2007, Cyrillic officially became the third alphabet of the EU alongside Latin and Greek.',
        },
        recap: {
          expression: 'determined',
          text: 'Let’s head into Chapter 03—icy Rila glacial lakes, Balkan Mountain passes, and sunny Black Sea sands.',
        },
      },
    },
    country: {
      intro:
        'Crossed east-to-west by the **Balkan Mountains (Stara Planina)** that give the entire peninsula its name, Bulgaria steps down from the **Danubian Plain** in the north to alpine **Rila** and **Pirin** peaks and the **Black Sea** coast.',
      landscapeOverview:
        'South of the Balkan range lie the fertile **Upper Thracian Plain** and the **Rose Valley** around Kazanlak. Further southwest, rugged granite ranges rise to **Musala (2,925 m)**—the highest summit in the entire Balkans—studded with **Seven Rila Lakes**.',
      climateAndEcosystems:
        'Continental winters and warm summers inland shift to milder maritime weather along the Black Sea; dense beech, oak, and coniferous forests shelter brown bears, wolves, and over 400 bird species along the **Via Pontica** flyway.',
      features: [
        {
          name: 'Mount Musala & Seven Rila Lakes',
          category: 'Mountain',
          coords: [23.585, 42.179],
          metric: '2,925 m (highest peak in Bulgaria & the Balkans)',
          summary: 'Granite alpine massif crowned by glacial cirque lakes and Bulgaria’s Rila National Park.',
        },
        {
          name: 'Rila Monastery',
          category: 'Landmark',
          coords: [23.340, 42.133],
          metric: 'UNESCO 10th-century mountain monastery',
          summary: 'Striped stone arcades and vivid outdoor frescoes nestled deep in a forested Rila gorge.',
        },
        {
          name: 'Pirin National Park & Vihren',
          category: 'National Park',
          coords: [23.399, 41.767],
          metric: 'UNESCO marble peaks up to 2,914 m',
          summary: 'Glacial lakes, karst limestone ridges, and ancient Bosnian pine forests including 1,300-year-old Baikushev’s Pine.',
        },
      ],
      majorCities: [
        { name: 'Sofia', role: 'Capital beneath Mount Vitosha', coords: [23.3219, 42.6977] },
        { name: 'Plovdiv', role: 'Ancient Seven-Hills & Roman Theatre City', coords: [24.7453, 42.1354] },
        { name: 'Varna', role: 'Northern Black Sea Port & Golden Sands Hub', coords: [27.9147, 43.2141] },
        { name: 'Burgas', role: 'Southern Black Sea Port & Lagoon Gateway', coords: [27.4626, 42.5048] },
      ],
      recap: [
        'The Balkan Mountains (Stara Planina) divide northern Danubian plains from southern valleys.',
        'Mount Musala (2,925 m) in the Rila range is the highest peak in Southeastern Europe.',
        'UNESCO-listed Rila Monastery and Pirin National Park anchor Bulgaria’s mountain heritage.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: 'Notice how Sofia sits right at the foot of 2,290-metre Mount Vitosha—residents can ride a bus from downtown straight to mountain ski trails in half an hour.',
        },
        landscape: {
          expression: 'curious',
          text: 'Plovdiv, Bulgaria’s second city, has been continuously inhabited for over 6,000 years—with a gleaming white Roman marble theatre still hosting concerts today.',
        },
        climate: {
          expression: 'happy',
          text: 'In the sheltered valley between the Balkan and Sredna Gora ranges, misty morning dew creates ideal conditions for fragrant oil-bearing roses.',
        },
        landmarks: {
          expression: 'proud',
          text: 'Walking into Rila Monastery’s courtyard feels unforgettable: black-and-white striped arches frame vivid painted Bible scenes against pine-covered cliffs.',
        },
        recap: {
          expression: 'determined',
          text: 'Ready for Chapter 04? Let’s explore Kazanlak’s Rose Valley, probiotic Bulgarian yogurt, and Cyrillic’s global reach.',
        },
      },
    },
    didYouKnow: {
      intro:
        'Precious rose oil worth more than its weight in silver, a friendly bacterium named after Bulgaria, and an alphabet shared by 250 million people highlight Chapter 04.',
      items: [
        {
          category: 'Nature',
          title: 'The Rose Valley Produces Much of the World’s Rose Otto',
          detail:
            'Around **Kazanlak** and Karlovo, farmers hand-pick delicate *Rosa damascena* blossoms at dawn every May and June. It takes roughly **3,500 kilograms of petals** to steam-distill a single kilogram of pure Bulgarian **rose oil**, prized by luxury perfumers worldwide.',
        },
        {
          category: 'Food',
          title: 'Yogurt’s Signature Bacterium Is Named *Lactobacillus bulgaricus*',
          detail:
            'In **1905**, Bulgarian physician **Stamen Grigorov** identified the specific lactic-acid bacterium—*Lactobacillus delbrueckii subsp. bulgaricus*—that gives traditional Bulgarian *kiselo mlyako* yogurt its tangy taste and probiotic health benefits.',
        },
        {
          category: 'Culture',
          title: 'Bulgarian Cyrillic & the *Kukeri* Mask Tradition',
          detail:
            'Bulgaria celebrates **24 May** as a national holiday honouring the Cyrillic script and Slavic literature, while winter villages host **Kukeri** festivals where masked dancers jingle giant copper waist-bells to chase away evil spirits.',
        },
      ],
      recap: [
        'Kazanlak’s Rose Valley distills roughly 3,500 kg of petals per kilogram of rose oil.',
        'Dr. Stamen Grigorov discovered *Lactobacillus bulgaricus* in traditional Bulgarian yogurt in 1905.',
        '24 May celebrates the Cyrillic alphabet alongside living folk traditions like *Kukeri*.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: 'From dawn rose harvests to friendly yogurt bacteria, Bulgaria’s everyday traditions have shaped global science and perfume!',
        },
        discoveriesA: {
          expression: 'surprised',
          text: 'Pickers gather Rose Valley blooms before sunrise because morning sunlight evaporates the delicate fragrant oils right out of the petals.',
        },
        discoveriesB: {
          expression: 'happy',
          text: 'And if you ever meet someone nodding "no" when they mean "yes" in Bulgaria—stay alert! Traditional Bulgarian head-nods are famously reversed compared to most of Europe.',
        },
        recap: {
          expression: 'proud',
          text: 'Blagodarya! Bulgaria is stamped in MY ATLAS. Next stop: the copper-named Mediterranean island of Cyprus!',
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: 'Cyrillic script, 2,925-metre Musala, and Kazanlak rose oil—Bulgaria is stamped in MY ATLAS!',
  },
  sources: [
    { title: 'Rila Monastery, Pirin National Park & Thracian Tomb of Kazanlak', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org', year: '2024' },
    { title: 'Bulgaria Country Profile & History', publisher: 'Encyclopaedia Britannica', url: 'https://www.britannica.com/place/Bulgaria', year: '2024' },
    { title: 'Bulgaria Economic & Country Overview', publisher: 'World Bank', url: 'https://www.worldbank.org/en/country/bulgaria', year: '2024' },
  ],
};
