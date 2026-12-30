import type { CountryExpeditionDossier } from '../../../types/expedition';

export const RUSSIA_DOSSIER: CountryExpeditionDossier = {
  code: 'ru',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Spanning eleven time zones from the Baltic Sea to the Bering Strait, the Russian Federation links historic European river capitals with vast Siberian taiga, volcanic Kamchatka, and Earth’s deepest freshwater lake.',
    locationExplanation:
      'Straddling Eastern Europe and Northern Asia, Russia borders fourteen countries from Norway and Finland to China, Mongolia, and Kazakhstan across the Northern Hemisphere.',
    nationalHighlight:
      'The classic 2:3 **white-blue-red horizontal tricolour** traced to Peter the Great’s 1690s fleet, paired with **Lake Baikal**, **Mount Elbrus**, and the **Trans-Siberian Railway**.',
    krisA1: {
      expression: 'friendly',
      text: 'Privet! Welcome to Russia—the largest country on Earth by land area. Its white-blue-red tricolour later inspired the Pan-Slavic colours across Eastern Europe.',
    },
    krisA2: {
      expression: 'explaining',
      text: 'West of the Ural Mountains sit Moscow and St Petersburg; east of them stretch Siberia’s endless forests, permafrost, and Pacific volcanoes.',
    },
    krisA3: {
      expression: 'curious',
      text: 'A lake holding one-fifth of the world’s liquid surface freshwater and Yuri Gagarin’s 1961 spaceflight—ready for Chapter 01?',
    },
  },
  chapters: {
    flag: {
      intro:
        'Rooted in Tsar **Peter the Great’s** 1690s merchant and naval ensigns inspired by the Netherlands, Russia’s white, blue, and red horizontal tricolour was restored on **22 August 1991** as the Soviet era ended.',
      adoptedDate: '22 August 1991 (originally Peter the Great c. 1693–1705)',
      designerOrOrigin: 'Tsar Peter the Great (adapted from 17th-century Dutch maritime tricolours)',
      overview:
        'Three equal horizontal stripes—white on top, deep blue in the middle, and red at the bottom—in a 2:3 ratio.',
      symbolsAndColors: [
        {
          name: 'White Top Band',
          hex: '#FFFFFF',
          proportionNote: 'Top horizontal third',
          officialMeaning:
            'While Russian law fixes no official symbolism, popular tradition associates white with nobility, frankness, and peace.',
        },
        {
          name: 'Blue Middle Band',
          hex: '#0039A6',
          proportionNote: 'Middle horizontal third',
          officialMeaning:
            'Commonly interpreted as loyalty, honesty, and steadfastness (and traditionally linked to the sky and rivers).',
        },
        {
          name: 'Red Bottom Band',
          hex: '#D52B1E',
          proportionNote: 'Bottom horizontal third',
          officialMeaning:
            'Widely associated with courage, generosity, and love for the homeland.',
        },
      ],
      emblemNote:
        'The 1848 Prague Slavic Congress adopted Russia’s white-blue-red palette as the **Pan-Slavic colours**, influencing flags such as Serbia, Slovakia, Slovenia, and Croatia.',
      evolution: [
        {
          era: '1693–1917',
          title: 'Tsarist Merchant & Civil Tricolour',
          summary:
            'Introduced by Peter the Great for Russian ships and declared the official national flag in 1896 ahead of Nicholas II’s coronation.',
          colors: ['#FFFFFF', '#0039A6', '#D52B1E'],
          layout: 'horizontal',
        },
        {
          era: '1918–1991',
          title: 'Soviet Union Red Banner',
          summary:
            'Following the 1917 Bolshevik Revolution, the USSR flew a red flag with gold hammer, sickle, and star until December 1991.',
          colors: ['#D52B1E', '#FFD700'],
          layout: 'canton',
        },
        {
          era: '1991–Present',
          title: 'Russian Federation White–Blue–Red Tricolour',
          summary:
            'Reinstated in August 1991 and standardised in 1993 as a 2:3 white-blue-red horizontal tricolour.',
          colors: ['#FFFFFF', '#0039A6', '#D52B1E'],
          layout: 'horizontal',
        },
      ],
      recap: [
        'Peter the Great popularised the white-blue-red tricolour in the 1690s for Russian maritime trade.',
        'Russia’s colours became the blueprint for the 1848 Pan-Slavic flag family.',
        'Restored on 22 August 1991, the 2:3 tricolour has no single legally mandated colour symbolism.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: 'Before 1693, Russia had no single merchant flag—Peter the Great sketched this clean white-blue-red design after studying Dutch shipyards.',
        },
        anatomy: {
          expression: 'curious',
          text: 'Notice the order from top to bottom: white, blue, red. Flip them or shift the blue to the top and you get the Netherlands or Serbia.',
        },
        meanings: {
          expression: 'explaining',
          text: 'Even though official Russian law leaves the colours undefined, generations of citizens read white as peace, blue as faithfulness, and red as courage.',
        },
        evolution: {
          expression: 'happy',
          text: 'Every 22 August, Russia celebrates National Flag Day marking the 1991 restoration of the tricolour.',
        },
        recap: {
          expression: 'determined',
          text: 'Let us travel across a millennium of history in Chapter 02—from Kyivan Rus’ and Muscovy to Peter the Great, the USSR, and modern Russia.',
        },
      },
    },
    history: {
      intro:
        'Emerging from medieval **Rus’** river principalities, Russia expanded from the **Grand Duchy of Moscow** into a transcontinental empire, transformed into the **Soviet Union** in 1922, and re-emerged as the **Russian Federation** in 1991.',
      ancientRoots:
        'East Slavic towns along the Dnieper and Volkhov rivers united in **Kyivan Rus’** (9th–13th centuries), adopting Orthodox Christianity in **988 CE** before Mongol rule fragmented the principalities.',
      milestones: [
        {
          period: '1480–1725',
          title: 'Rise of Muscovy, Siberian Expansion & Peter the Great',
          summary:
            'Moscow unified northern Rus’ lands, expanded east across Siberia to the Pacific by the 1640s, and under **Peter the Great** built **St Petersburg** (1703) as a modernising European empire.',
          keyFigure: 'Peter the Great & Catherine the Great',
        },
        {
          period: '1917–1991',
          title: 'Revolution, World War II & the Soviet Union',
          summary:
            'The **1917 Revolutions** ended Romanov rule and created the **USSR** (1922). After enduring immense losses to help defeat Nazi Germany in **WWII**, the Soviet Union became a nuclear and space-age superpower until dissolving in **December 1991**.',
        },
        {
          period: '1991–Present',
          title: 'The Russian Federation',
          summary:
            'Reconstituted as an independent federation in **1991**, Russia remains a permanent UN Security Council member and major energy, grain, and scientific power, marked by stark tensions and conflict in Eastern Europe since 2014 and 2022.',
        },
      ],
      modernNation:
        'Modern Russia spans 80+ federal subjects—home to over 190 ethnic groups—combining European industrial cities with vast Siberian mineral, timber, and Arctic shipping corridors.',
      recap: [
        'Medieval Rus’ adopted Orthodox Christianity in 988 CE before Moscow led the unification of the Russian state.',
        'Peter the Great modernised the Russian Empire and founded St Petersburg in 1703.',
        'The USSR existed from 1922 to 1991, succeeded by the Russian Federation.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: 'How did a forest duchy around Moscow grow all the way to the Pacific Ocean? Along interconnected river portages across Siberia.',
        },
        roots: {
          expression: 'curious',
          text: 'In the 1500s and 1600s, trappers and Cossacks crossed from the Urals to the Sea of Okhotsk in under sixty years.',
        },
        timeline: {
          expression: 'explaining',
          text: 'Building the **Trans-Siberian Railway** (1891–1916) finally tied Moscow and Vladivostok together across 9,289 kilometres of steel track.',
        },
        modern: {
          expression: 'explaining',
          text: 'Because Russia spans two continents, its constitution recognises dozens of republics and minority languages from Tatar and Bashkir to Yakut.',
        },
        recap: {
          expression: 'determined',
          text: 'Time to cross eleven time zones in Chapter 03—from European Mount Elbrus to Siberian Lake Baikal.',
        },
      },
    },
    country: {
      intro:
        'Covering **17.1 million km²**—one-ninth of Earth’s land area—Russia stretches from flat European plains and the **Caucasus** across the **Ural Mountains** into **Siberia** and the volcanic **Kamchatka Peninsula**.',
      landscapeOverview:
        'West of the **Urals**, the **East European Plain** drains southward via Europe’s longest river, the **Volga**, while the **Caucasus Mountains** rise to **Mount Elbrus (5,642 m)**, Europe’s highest peak. East of the Urals lie the swampy **West Siberian Plain**, the **Central Siberian Plateau** holding **Lake Baikal**, and the **Ring of Fire** volcanoes of **Kamchatka**.',
      climateAndEcosystems:
        'From Arctic tundra and the world’s largest **boreal taiga** forest to temperate steppe and humid Black Sea resorts, Russia shelters Amur tigers, snow leopards, polar bears, and Baikal’s endemic freshwater seals (*nerpa*).',
      features: [
        {
          name: 'Lake Baikal',
          category: 'Lake',
          coords: [108.165, 53.5587],
          metric: '1,642 m deep (deepest lake on Earth; ~20% of unfrozen surface freshwater)',
          summary: 'Ancient crescent-shaped Siberian rift lake famed for crystal clarity and endemic Baikal seals.',
        },
        {
          name: 'Mount Elbrus (Caucasus)',
          category: 'Mountain',
          coords: [42.4453, 43.3499],
          metric: '5,642 m (highest peak in Russia and Europe)',
          summary: 'Twin-coned dormant stratovolcano crowned by permanent glaciers in the North Caucasus.',
        },
        {
          name: 'Volcanoes of Kamchatka',
          category: 'National Park',
          coords: [160.6389, 56.0567],
          metric: 'UNESCO ~29 active volcanoes & geyser valleys',
          summary: 'Pacific Ring of Fire peninsula of smoking cones, hot springs, and salmon-filled rivers.',
        },
      ],
      majorCities: [
        { name: 'Moscow', role: 'Capital, Kremlin & Trans-European Hub', coords: [37.6173, 55.7558] },
        { name: 'Saint Petersburg', role: 'Baltic Cultural Port & Hermitage City', coords: [30.3351, 59.9343] },
        { name: 'Novosibirsk', role: 'Siberian Science & Rail Metropolis', coords: [82.9357, 55.0084] },
        { name: 'Vladivostok', role: 'Pacific Port & Trans-Siberian Terminus', coords: [131.8869, 43.1155] },
      ],
      recap: [
        'At 17.1 million km² across 11 time zones, Russia is the world’s largest country.',
        'Lake Baikal plunges 1,642 m deep and holds roughly 20% of Earth’s unfrozen surface freshwater.',
        'Mount Elbrus (5,642 m) in the Caucasus is the highest mountain in both Russia and Europe.',
      ],
      krisCommentary: {
        intro: {
          expression: 'surprised',
          text: 'When schoolchildren in Moscow are eating breakfast, students in Pacific Kamchatka are already finishing dinner.',
        },
        landscape: {
          expression: 'explaining',
          text: 'Follow the Volga River 3,531 kilometres southward across the European plain—it is the longest river in all of Europe and empties into the Caspian Sea.',
        },
        climate: {
          expression: 'curious',
          text: 'Way out in northeastern Siberia, towns like Oymyakon and Verkhoyansk regularly drop below minus 50 degrees Celsius in winter.',
        },
        landmarks: {
          expression: 'happy',
          text: 'Every winter, Lake Baikal freezes so thick and clear you can see turquoise ice fractures and fish swimming far below your boots.',
        },
        recap: {
          expression: 'proud',
          text: 'Ready for Chapter 04? Let us launch into space with Yuri Gagarin and ride the longest railway on Earth.',
        },
      },
    },
    didYouKnow: {
      intro:
        'Pioneering human spaceflight, the world’s longest continuous railway, and an ancient Siberian lake full of freshwater seals highlight Russia.',
      items: [
        {
          category: 'Innovation',
          title: 'Yuri Gagarin Became the First Human in Space (1961)',
          detail:
            'On **12 April 1961**, Soviet cosmonaut **Yuri Gagarin** orbited Earth aboard *Vostok 1* in 108 minutes—launching the era of human spaceflight just four years after *Sputnik 1* (1957).',
        },
        {
          category: 'Architecture',
          title: 'The Trans-Siberian Railway: 9,289 km of Continuous Track',
          detail:
            'Running from **Moscow** to **Vladivostok** across eight time zones, the **Trans-Siberian Railway** (completed 1916) remains the longest single railway line in the world, taking roughly seven days end to end.',
        },
        {
          category: 'Nature',
          title: 'Baikal’s *Nerpa*: The World’s Only Exclusively Freshwater Seal',
          detail:
            'Isolated deep inside Siberia thousands of kilometres from any ocean, **Lake Baikal** is home to the **nerpa**—the planet’s only seal species living solely in freshwater.',
        },
      ],
      recap: [
        'Cosmonaut Yuri Gagarin made the first human orbital spaceflight on 12 April 1961.',
        'The 9,289-km Trans-Siberian Railway links Moscow with Vladivostok on the Pacific.',
        'Lake Baikal’s *nerpa* is Earth’s only exclusively freshwater seal species.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: 'From the first orbit around Earth to seals living in the middle of Siberia, Chapter 04 covers massive scale.',
        },
        discoveriesA: {
          expression: 'surprised',
          text: 'Think about Lake Baikal: it holds more water than all five North American Great Lakes combined, yet it sits deep inside Asia.',
        },
        discoveriesB: {
          expression: 'happy',
          text: 'And aboard the Trans-Siberian express, passengers watch birch forests turn into Siberian taiga, cross the Yenisei and Amur rivers, and arrive at the Pacific.',
        },
        recap: {
          expression: 'proud',
          text: 'Spasibo! Russia is stamped in MY ATLAS. Next we shrink down to a tiny Italian hilltop republic—San Marino!',
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: '11 time zones, Lake Baikal, and 1690s tricolour—Russia is stamped in MY ATLAS!',
  },
  sources: [
    { title: 'Constitution & State Symbols of the Russian Federation', publisher: 'Official Portal of the Russian Federation', url: 'http://government.ru', year: '2024' },
    { title: 'Lake Baikal, Volcanoes of Kamchatka & Moscow Kremlin', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org', year: '2024' },
    { title: 'Russia Geographic Area, Population & Demography', publisher: 'World Bank / Britannica', url: 'https://www.worldbank.org/en/country/russianfederation', year: '2024' },
  ],
};
