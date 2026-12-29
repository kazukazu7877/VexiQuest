import type { CountryExpeditionDossier } from '../../../types/expedition';

export const AZERBAIJAN_DOSSIER: CountryExpeditionDossier = {
  code: 'az',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Known poetically as the **"Land of Fire"** where natural gas flames flicker straight out of hillside rock and **over half of Earth’s mud volcanoes** bubble toward the Caspian shore, Azerbaijan blends Silk Road craft with bold Caspian energy.',
    locationExplanation:
      'Straddling the eastern **South Caucasus** along the western shoreline of the **Caspian Sea**, Azerbaijan borders Russia to the north, Georgia to the northwest, Armenia to the west, Iran to the south, and has an exclave (**Nakhchivan**) touching Türkiye.',
    nationalHighlight:
      'The **1918 Azerbaijan Democratic Republic**—the Muslim-majority world’s first parliamentary republic granting women full voting rights—alongside **Baku’s walled Old City**, **Gobustan** rock art, and **Absheron mud volcanoes** define Azerbaijan.',
    krisA1: {
      expression: 'friendly',
      text: "Salam! Welcome to Azerbaijan. Spot the crisp **sky-blue, crimson red, and emerald green** horizontal stripes centred with a white crescent and an **eight-pointed star**.",
    },
    krisA2: {
      expression: 'explaining',
      text: "Look closely along Azerbaijan's eastern coast on the map—that giant inland water body is the **Caspian Sea**, sitting nearly 28 metres below global sea level.",
    },
    krisA3: {
      expression: 'curious',
      text: "Discover why hillside rocks catch fire naturally, why Azerbaijan hosts most of the planet's mud volcanoes, and what happened here in 1918.",
    },
  },
  chapters: {
    flag: {
      intro:
        'Adopted originally on **9 November 1918** by the Azerbaijan Democratic Republic and restored officially on **5 February 1991**, Azerbaijan’s **1:2** horizontal tricolour unites sky-blue, red, and green with a central white crescent and eight-pointed star.',
      adoptedDate: '5 February 1991 (first adopted 9 November 1918)',
      designerOrOrigin: 'Azerbaijan Democratic Republic cabinet design rooted in thinker Ali bey Huseynzade’s three-pillar motto',
      overview:
        'Three equal horizontal stripes—sky-blue on top, bright red across the middle, and green below—in 1:2 ratio, charged at centre with a white crescent moon and an eight-pointed star.',
      symbolsAndColors: [
        {
          name: 'Sky-Blue Top Stripe',
          hex: '#00B9E4',
          proportionNote: 'Top one-third horizontal stripe',
          officialMeaning:
            'Represents Azerbaijan’s **Turkic heritage** and clear Caspian skies.',
        },
        {
          name: 'Red Middle Stripe',
          hex: '#ED2939',
          proportionNote: 'Middle one-third horizontal stripe bearing the white emblem',
          officialMeaning:
            'Signifies **modernisation, progress, and democratic aspirations**.',
        },
        {
          name: 'Green Bottom Stripe',
          hex: '#3F9C35',
          proportionNote: 'Bottom one-third horizontal stripe',
          officialMeaning:
            'Reflects **Islamic cultural roots** and fertile valleys.',
        },
        {
          name: 'White Crescent & Eight-Pointed Star',
          hex: '#FFFFFF',
          proportionNote: 'Centred horizontally on the red band',
          officialMeaning:
            'The crescent symbolises **Islamic tradition**, while the eight-pointed star (*Rub el Hizb* style) is widely interpreted as representing the **eight branches of Turkic peoples** or the eight letters of *Azerbaijan* in classic Arabic script.',
        },
      ],
      evolution: [
        {
          era: '1918–1920',
          title: 'Azerbaijan Democratic Republic Banner',
          summary:
            'After flying a red crescent banner briefly in June 1918, the young republic adopted this sky-blue, red, and green tricolour on 9 November 1918 to express Turkic identity, modernity, and Islamic faith.',
          colors: ['#00B9E4', '#ED2939', '#3F9C35', '#FFFFFF'],
          layout: 'horizontal',
        },
        {
          era: '1952–1991 (Soviet Era)',
          title: 'Azerbaijan SSR Blue-Band Red Flag',
          summary:
            'During Soviet governance, the tricolour was replaced by a red flag featuring a bottom dark-blue stripe and golden hammer, sickle, and star.',
          colors: ['#ED2939', '#0033A0', '#F2A800'],
          layout: 'canton',
        },
        {
          era: '1991–Present',
          title: 'Restored 1918 National Flag',
          summary:
            'On 5 February 1991, Azerbaijan restored the 1918 tricolour as its national flag, celebrated every 9 November as State Flag Day.',
          colors: ['#00B9E4', '#ED2939', '#3F9C35', '#FFFFFF'],
          layout: 'horizontal',
        },
      ],
      recap: [
        'Sky-blue honours Turkic heritage; red signals progress and modernity; green reflects Islamic civilisation.',
        'A white crescent and eight-pointed star sit squarely on the middle red stripe.',
        'Originally adopted on 9 November 1918, the tricolour was restored in February 1991.',
      ],
      krisCommentary: {
        intro: {
          expression: 'curious',
          text: "Every stripe on Azerbaijan's flag traces back to philosopher Ali bey Huseynzade's famous early-1900s motto: *Turkify, Islamicize, Modernize*.",
        },
        anatomy: {
          expression: 'explaining',
          text: "Count the star tips carefully—not five, not six, but **eight crisp points** resting beside the crescent.",
        },
        meanings: {
          expression: 'friendly',
          text: "Notice how bright **turquoise-cyan** top band differs from darker navy flags—Azerbaijan's sky-blue is one of the brightest blues in world vexillology.",
        },
        evolution: {
          expression: 'happy',
          text: "Back in 2010, Baku even raised one of the world's tallest flagpoles at **National Flag Square**, flying a massive sky-blue-red-green tricolour over the windy Caspian bay.",
        },
        recap: {
          expression: 'determined',
          text: "Flag clear. Let's step into ancient Silk Road caravanserais and 1918's pioneering democracy in Chapter 02.",
        },
      },
    },
    history: {
      intro:
        'Rooted in ancient **Caucasian Albania** and the medieval **Shirvanshah** dynasty along Silk Road Caspian ports, Azerbaijan surged into the industrial age during Baku’s late-1800s oil boom before pioneering parliamentary democracy in **1918**.',
      ancientRoots:
        'From Stone Age petroglyphs carved along **Gobustan** cliffs to Zoroastrian fire temples and thriving **Sheki** and **Baku** Silk Road caravanserais, traders exchanged Caspian sturgeon, silk, saffron, and naphtha oil across Eurasia for centuries.',
      milestones: [
        {
          period: '1870s–1900s',
          title: 'First Baku Oil Boom & Industrial Architecture',
          summary:
            'Drilling the world’s first mechanically bored oil well near Baku in **1846**—and later Nobel-brother pipelines and tankers—transformed Baku almost overnight into a cosmopolitan boomtown supplying half the world’s kerosene by 1900.',
        },
        {
          period: '1918–1920',
          title: 'Azerbaijan Democratic Republic (First in Muslim World)',
          summary:
            'Proclaimed on **28 May 1918**, the **Azerbaijan Democratic Republic (ADR)** became the **first secular parliamentary republic in the Muslim-majority world** and granted **women equal voting rights in 1918**—ahead of the United States and many European nations—before the Red Army entered in 1920.',
          keyFigure: 'Mammad Amin Rasulzade',
        },
        {
          period: '1991–Present',
          title: 'Post-Soviet Independence & Caspian Energy Hub',
          summary:
            'Regaining independence on **18 October 1991**, Azerbaijan opened the **Baku–Tbilisi–Ceyhan** oil and gas corridors, hosted major cultural events across sleekly modernised Baku, and reshaped South Caucasus geopolitics during the 2020 and 2023 Karabakh conflicts.',
        },
      ],
      modernNation:
        'A Caspian energy and transit crossroads linking Europe and Central Asia via rail and pipeline while preserving UNESCO-listed **Icherisheher** (Old Baku), **Sheki Khans’ Palace**, and classical **Mugham** music.',
      recap: [
        'Ancient Gobustan hunters, Silk Road Shirvanshah citadels, and nineteenth-century Baku oil wells shaped Azerbaijan.',
        'In **1918**, the Azerbaijan Democratic Republic became the first Muslim-majority parliamentary republic and enfranchised women.',
        'Independent since 1991, Azerbaijan pairs Caspian energy corridors with restored Silk Road architecture.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Before Texas or Saudi Arabia ever struck gushers, wooden derricks crowded Baku's **Absheron Peninsula** in the late 1800s—generating half of Earth's oil.",
        },
        roots: {
          expression: 'curious',
          text: "Look inside **Baku's walled Icherisheher**: you'll find the mysterious **Maiden Tower** and the fifteenth-century **Palace of the Shirvanshahs** tucked beside medieval stone baths.",
        },
        timeline: {
          expression: 'surprised',
          text: "Pause on **1918** for a second: the short-lived **Azerbaijan Democratic Republic** gave women the vote in 1918—before the **United States (1920)** or full parity in the **UK (1928)**.",
        },
        modern: {
          expression: 'happy',
          text: "In **Sheki**, master woodworkers still assemble stained-glass *shebeke* windows out of thousands of colourful glass triangles using **zero glue and zero nails**.",
        },
        recap: {
          expression: 'determined',
          text: "History unlocked. Ready for bubbling mud volcanoes, burning hillsides, and a sea below sea level in Chapter 03?",
        },
      },
    },
    country: {
      intro:
        'Stretching from snowy **4,466-metre Greater Caucasus** ridges down through fertile **Kura–Aras** river steppes to the depressed **Caspian Sea shoreline (-28 m)**, Azerbaijan packs nine climate zones into a compact territory.',
      landscapeOverview:
        'The **Greater Caucasus** wall shelters northern valleys rising to **Mount Bazarduzu (4,466 m)**, while the **Lesser Caucasus** and misty **Talysh Mountains** border the west and south. Central lowlands drain eastward along the **Kura River** toward the **Absheron Peninsula** jutting into the Caspian.',
      climateAndEcosystems:
        'Ranging from snowy alpine tundra and temperate mountain beech forests to humid subtropical **Lankaran** tea gardens and dry semi-deserts, Azerbaijan protects **Caucasian leopards**, **goitered gazelles**, and wintering Caspian flamingos in parks like **Shirvan** and **Hirkan**.',
      features: [
        {
          name: 'Absheron Mud Volcanoes & Yanar Dag',
          category: 'Landmark',
          coords: [49.8914, 40.5017],
          metric: 'Over 350 mud volcanoes across Azerbaijan (>50% of world total)',
          summary: 'Gas-pressurised clay craters and perpetually burning sandstone hillsides along the Caspian coast.',
        },
        {
          name: 'Gobustan Rock Art Cultural Landscape',
          category: 'National Park',
          coords: [49.3761, 40.1128],
          metric: 'UNESCO ~6,000+ prehistoric petroglyphs dating back 12,000+ years',
          summary: 'Limestone plateaus preserving reed-boat engravings, hunting scenes, and bubbling mud mounds.',
        },
        {
          name: 'Mount Bazarduzu (Greater Caucasus)',
          category: 'Mountain',
          coords: [47.8583, 41.2208],
          metric: '4,466 m — Azerbaijan’s highest summit',
          summary: 'Glaciated limestone massif towering along the northern Caucasian divide.',
        },
      ],
      majorCities: [
        { name: 'Baku', role: 'Caspian Sea National Capital & Wind-Swept Port', coords: [49.8671, 40.4093] },
        { name: 'Ganja', role: 'Western Historic City & Nizami Ganjavi Birthplace', coords: [46.3606, 40.6828] },
        { name: 'Sumgayit', role: 'Absheron Coastal Industrial & Technology City', coords: [49.6686, 40.5897] },
        { name: 'Sheki', role: 'Mountain Silk Road Craft & Palace Town', coords: [47.1706, 41.1919] },
      ],
      recap: [
        'Azerbaijan drops from **Mount Bazarduzu (4,466 m)** to the **Caspian Sea** shoreline at **-28 metres** below sea level.',
        'Over **350 mud volcanoes**—more than half of all known mud volcanoes on Earth—erupt gently across Azerbaijan.',
        '**Gobustan’s** limestone cliffs preserve over 6,000 ancient carvings beside coastal semi-desert reserves.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Picture nine different climate zones packed into a country roughly the size of Austria—tea plantations in rainy **Lankaran**, snowy glaciers on **Bazarduzu**, and desert flats near Baku.",
        },
        landscape: {
          expression: 'surprised',
          text: "Because Baku sits right along the **Caspian Sea (-28 m)**, even walking down Baku's seafront promenade puts you **28 metres below global ocean level**.",
        },
        climate: {
          expression: 'curious',
          text: "Baku isn't nicknamed the *City of Winds* for nothing—strong northern **Khazri** gales sweep off the Caspian so briskly they inspired the sleek curved sails of Baku's modern **Flame Towers**.",
        },
        landmarks: {
          expression: 'happy',
          text: "Down on the **Gobustan** stone slopes, archaeologists even found a curious **'Gaval Dash' tambourine stone**—tap that balanced limestone slab with a pebble and it rings out like a giant drum.",
        },
        recap: {
          expression: 'determined',
          text: "Geography complete. Let's inspect fizzing cold-mud volcanoes, eternal hillside flames, and woven UNESCO carpets in Chapter 04.",
        },
      },
    },
    didYouKnow: {
      intro:
        'Over half the world’s **mud volcanoes**, perpetually burning **Yanar Dag** sandstone flames, and intricate **UNESCO-listed carpets** bring Azerbaijan’s "Land of Fire" motto to life.',
      items: [
        {
          category: 'Nature',
          title: 'Azerbaijan Hosts Over Half of Earth’s Mud Volcanoes',
          detail:
            'Out of roughly 700–800 known **mud volcanoes** worldwide, **over 350** cluster across Azerbaijan’s Absheron Peninsula and Caspian shallows—pushing cool, mineral-rich grey clay, salt water, and methane bubbles smoothly up from deep underground.',
        },
        {
          category: 'Geography',
          title: 'Natural Gas Keeps Yanar Dag’s Hillside Flames Burning Non-Stop',
          detail:
            'North of Baku at **Yanar Dag** ("Burning Mountain"), underground natural gas seeping steadily through porous sandstone feeds a **10-metre wall of orange flames** that flickers endlessly through wind, rain, and winter snow.',
        },
        {
          category: 'Culture',
          title: 'Azerbaijani Carpet Weaving & *Chovqan* Horseback Polo Are UNESCO Heritage',
          detail:
            'From geometric **Quba** and **Shirvan** wool rugs—even celebrated inside Baku’s rolled-carpet-shaped **National Carpet Museum**—to **Chovqan** riding games on agile **Karabakh horses**, traditional arts hold multiple UNESCO listings.',
        },
      ],
      recap: [
        'More than **350 mud volcanoes**—over 50% of the global total—bubble across Azerbaijan.',
        'Natural gas seepage fuels **Yanar Dag’s** perpetual hillside flames, inspiring the "Land of Fire" nickname.',
        'Hand-knotted carpets, *mugham* music, and *chovqan* equestrian heritage are protected by UNESCO.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Cold bubbling volcanoes, fire springing out of wet hillside rock, and a museum shaped like a giant rolled rug—welcome to Chapter 04.",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Unlike magma volcanoes, **mud volcanoes** like Gobustan's bubbling cones are actually cool to the touch—driven by underground gas pressure rather than molten lava.",
        },
        discoveriesB: {
          expression: 'happy',
          text: "Look up photos of **Baku's Azerbaijan National Carpet Museum** along the boulevard—architects literally shaped the entire building to look like a huge, unrolling woven rug.",
        },
        recap: {
          expression: 'proud',
          text: "Teshekkur edirem! Azerbaijan is stamped in MY ATLAS. Ready to sail south to the Persian Gulf's 'Two Seas' island kingdom next?",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Mud volcanoes, eternal hillside flames, and 1918 pioneering democracy—Azerbaijan is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Walled City of Baku, Gobustan Rock Art & Carpet Weaving', publisher: 'UNESCO World Heritage & ICH', url: 'https://whc.unesco.org/en/statesparties/az', year: '2024' },
    { title: 'Azerbaijan Mud Volcanoes & Absheron Geology', publisher: 'NASA Earth Observatory', url: 'https://earthobservatory.nasa.gov/images/90073/mud-volcanoes-of-azerbaijan', year: '2023' },
    { title: 'Azerbaijan Democratic Republic (1918) & Country Profile', publisher: 'Encyclopaedia Britannica', url: 'https://www.britannica.com/place/Azerbaijan', year: '2024' },
  ],
};
