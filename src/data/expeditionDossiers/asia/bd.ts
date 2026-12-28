import type { CountryExpeditionDossier } from '../../../types/expedition';

export const BANGLADESH_DOSSIER: CountryExpeditionDossier = {
  code: 'bd',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Criss-crossed by **hundreds of shimmering rivers** converging into Earth’s single largest river delta before plunging through Royal Bengal Tiger mangroves along the Bay of Bengal, Bangladesh thrives on fertile monsoon energy and proud linguistic heritage.',
    locationExplanation:
      'Set across the eastern **Bengal Delta** of Southern Asia, Bangladesh is surrounded across its north, west, and east by India, borders Myanmar briefly in the far southeast, and opens south to the **Bay of Bengal**.',
    nationalHighlight:
      'The **1952 Language Movement** (*Ekushey February*) that inspired UNESCO’s **International Mother Language Day**, the world’s largest mangrove forest (**Sundarbans**), and Earth’s longest unbroken natural sea beach (**Cox’s Bazar**) highlight Bangladesh.',
    krisA1: {
      expression: 'friendly',
      text: "Nomoshkar and assalamu alaikum! Welcome to Bangladesh! Look closely at the bright crimson circle sitting atop emerald green—why is it nudged slightly left toward the flagpole?!",
    },
    krisA2: {
      expression: 'explaining',
      text: "Look at how hundreds of braided blue river veins merge across flat Bangladesh on the map—where the mighty Padma (Ganges), Jamuna (Brahmaputra), and Meghna all pour out into the Bay of Bengal!",
    },
    krisA3: {
      expression: 'curious',
      text: "Discover why a student march in Dhaka back in 1952 inspired a global UNESCO UN Day—plus Earth's biggest mangrove tigers! Let's begin!",
    },
  },
  chapters: {
    flag: {
      intro:
        'Adopted officially on **17 January 1972** after independence—adapting the iconic 1971 **Swadhin Bangla** liberation banner designed originally by **Shiv Narayan Das** and finalized by artist **Quamrul Hassan**—Bangladesh pairs deep forest green with an optically centred crimson rising sun.',
      adoptedDate: '17 January 1972 (wartime golden-map prototype hoisted March 1971)',
      designerOrOrigin: 'Initial 1971 design by student leader Shiv Narayan Das; modern pure-disc version refined by painter Quamrul Hassan',
      overview:
        'A deep bottle-green field in 3:5 proportion charged with a bold crimson circle (radius 1/5 flag length) shifted slightly toward the hoist (`9/20ths` from hoist edge horizontally) so it appears visually centred while billowing.',
      symbolsAndColors: [
        {
          name: 'Deep Forest Green Field',
          hex: '#006A4E',
          proportionNote: 'Full rectangular background',
          officialMeaning:
            'Celebrates the lush emerald vegetation, monsoon paddy fields, and eternal youthfulness of Bengal’s fertile landscape.',
        },
        {
          name: 'Hoist-Offset Crimson Red Sun Disc',
          hex: '#F42A41',
          proportionNote: 'Large circle positioned cleanly 9/20ths from hoist (slightly off-centre)',
          officialMeaning:
            'Honours the **rising sun of independence** after dark struggle and the **blood shed** by freedom fighters and language-movement martyrs.',
        },
      ],
      evolution: [
        {
          era: '1971 (Liberation War)',
          title: 'Golden Map Inside Red Sun Banner',
          summary:
            'First unfurled on 2 March 1971 at Dhaka University, the wartime flag set a bright golden silhouette map of Bangladesh cleanly inside the crimson sun to show clear territorial unity.',
          colors: ['#006A4E', '#F42A41', '#FFCC00'],
          layout: 'emblem',
        },
        {
          era: '1972–Present',
          title: 'Clean Optical-Centred Rising Sun National Flag',
          summary:
            'Painter Quamrul Hassan simplified the flag on 17 January 1972 by removing the complex golden map outline so any tailor could stitch crisp symmetric circles effortlessly.',
          colors: ['#006A4E', '#F42A41'],
          layout: 'emblem',
        },
      ],
      recap: [
        'Deep green symbolises Bangladesh’s lush vegetation; crimson represents independence sunrise and sacrifice.',
        'The red disc sits intentionally 1/20th closer to the hoist (`9/20ths`) so waving fabric keeps it looking balanced.',
        'Adopted cleanly on 17 January 1972 after dropping the complex 1971 golden territory outline.',
      ],
      krisCommentary: {
        intro: {
          expression: 'curious',
          text: "Check that smart textile geometry trick! Notice Bangladesh's crimson sun sits shifted slightly **toward the flagpole (45% across width)**—same exact optical illusion used by **Palau** so wind billowing doesn't drag the circle off-edge!",
        },
        anatomy: {
          expression: 'explaining',
          text: "Careful on flag quizzes comparing **Japan** vs **Bangladesh** vs **Palau**: exact circle-on-solid layouts, yet each swaps hues completely—white+red (Japan), sky-blue+gold (Palau), forest-green+crimson (Bangladesh)!",
        },
        meanings: {
          expression: 'happy',
          text: "Green recalls monsoon emerald rice paddies spreading past every horizon across the Bengal delta!",
        },
        evolution: {
          expression: 'surprised',
          text: "During the **1971 Liberation War**, freedom fighters stitched a delicate **golden outline of Bangladesh** inside that red disc—dropped in 1972 purely so villagers could sew accurate banners effortlessly without printing stencils!",
        },
        recap: {
          expression: 'determined',
          text: "Next stop Chapter 02—Pala terracotta monasteries, fine muslin silk trade, 1952 Language martyrs, and 1971 independence!",
        },
      },
    },
    history: {
      intro:
        'Rooted in thriving ancient Bengal kingdoms (**Wari-Bateshwar**, **Mahasthangarh**, and Buddhist **Pala Empire** monasteries like **Paharpur**), Bengal grew famous worldwide for ultra-fine **Dhaka muslin** textiles before **1947 Partition**, the **1952 Language Movement**, and the **1971 Liberation War** forged Bangladesh.',
      ancientRoots:
        'River-port cities along the Brahmaputra and Ganges traded glass beads, copper, and silver punch-marked coins over 2,400 years ago; later, **Pala rulers** erected vast baked-brick monastic universities (**Somapura Mahavihara**) before the **Bengal Sultanate** and Mughals turned **Dhaka** into South Asia’s silk-and-muslin workshop.',
      milestones: [
        {
          period: '1947–1952',
          title: 'East Bengal & the Historic 1952 Bengali Language Movement',
          summary:
            'Joined to distant West Pakistan after 1947 Partition as "East Pakistan," Dhaka students protested courageously on **21 February 1952** (*Ekushey February*) demanding **Bangla** receive equal state-language status—sparking cultural pride later honoured worldwide by UNESCO.',
          keyFigure: 'Language Martyrs & Bangabandhu Sheikh Mujibur Rahman',
        },
        {
          period: '1971',
          title: 'Nine-Month Liberation War & Independence',
          summary:
            'Following swept 1970 election results denied, brutal military crackdowns ignited the **Bangladesh Liberation War** on **26 March 1971**; allied Mukti Bahini freedom fighters and Indian forces won full victory on **16 December 1971** (**Bijoy Dibosh**).',
          keyFigure: 'Sheikh Mujibur Rahman',
        },
        {
          period: '1972–Present',
          title: 'Famine Recovery, Cyclone Resilience & Garment Economy Surge',
          summary:
            'Recovering through cyclone early-warning shelters that slashed storm fatalities dramatically, microfinance innovation (**Grameen** pioneers), universal primary girls’ schooling, and world-leading textile/garment exports, Bangladesh continues rapid socioeconomic transformation amid 2024 political transitions.',
        },
      ],
      modernNation:
        'World’s second-largest apparel exporter, vibrant river-navigation economy across Dhaka and Chattogram ports, and global pioneer in **cyclone-warning preparedness** and rural clean solar irrigation.',
      recap: [
        'Ancient Bengal kingdoms (Paharpur, Mahasthangarh) and Mughal Dhaka’s famed muslin cloth prospered for centuries.',
        'Brave 21 February 1952 Language Movement students led directly to UNESCO’s global International Mother Language Day.',
        'Bangladesh achieved sovereign independence on 16 December 1971 after a fierce nine-month liberation struggle.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Few nations anywhere trace their very birth straight to love for **their mother language**! When students marched calmly on **21 February 1952** for Bengali (*Bangla*), they lit the spark carrying Bangladesh to 1971 independence!",
        },
        roots: {
          expression: 'curious',
          text: "Mughal **Dhaka muslin** spun from special riverbank *Phuti karpas* cotton grew so impossibly delicate and misty-sheer that merchants called it *baft-hawa*—'woven air'!",
        },
        timeline: {
          expression: 'happy',
          text: "Every **21 February**, people across Bangladesh lay barefoot flowers softly before Dhaka's **Shaheed Minar** monument—while **195 nations worldwide** celebrate **UNESCO International Mother Language Day** on the exact same date!",
        },
        modern: {
          expression: 'surprised',
          text: "Back in 1970, giant cyclones claimed hundreds of thousands of lives along flat delta shores—today Bangladesh's volunteer **cyclone early-warning alert networks and concrete stilt shelters** save millions smoothly!",
        },
        recap: {
          expression: 'determined',
          text: "Explore shifting river sand islands, Royal Bengal Tigers in flooded mangrove forests, and 120 km of Cox's Bazar beach in Chapter 03!",
        },
      },
    },
    country: {
      intro:
        'Forged dynamically out of rich Himalayan snowmelt silt washed down the **Ganges (Padma)**, **Brahmaputra (Jamuna)**, and **Meghna** rivers, Bangladesh forms **Earth’s largest active river delta** alongside lush southeastern bamboo hill ridges.',
      landscapeOverview:
        'Flat green **alluvial floodplains** braided with **700+ rivers and tributaries** cover roughly **85%** of Bangladesh—dotted with shifting silt islands (*chars*) and sunken **Haor** seasonal lake basins—while terraced tea valleys rise across **Sylhet** and forested **Chittagong Hill Tracts** along Myanmar/India borders reach roughly **~986–1,052 m** (**Keokradong / Saka Haphong**).',
      climateAndEcosystems:
        'Three vivid seasons—cool winter, warm summer, and heavy monsoon deluges feeding deep **Sundarbans** estuarine mangroves—sustain **Royal Bengal tigers**, rare **Ganges river dolphins**, estuarine crocodiles, and lush evergreen hill sanctuaries.',
      features: [
        {
          name: 'The Sundarbans Mangrove Forest',
          category: 'National Park',
          coords: [89.8, 22.0],
          metric: 'UNESCO ~10,000 km² tidal halophyte swamp (~60% inside Bangladesh)',
          summary: 'World’s largest continuous mangrove forest laced with tidal waterways and swimming Royal Bengal tigers.',
        },
        {
          name: 'Cox’s Bazar Natural Sea Beach',
          category: 'Coast',
          coords: [91.98, 21.42],
          metric: '~120 km uninterrupted natural sandy ocean shoreline',
          summary: 'Sweeping golden Bay of Bengal sands framed eastward by lush tropical hill cliffs.',
        },
        {
          name: 'Padma–Jamuna–Meghna Delta & Haor Wetlands',
          category: 'River',
          coords: [90.2, 23.4],
          metric: 'World’s largest river delta system (over 700 rivers)',
          summary: 'Shifting braided sand-silt arteries nourishing dense emerald rice, jute, and river ferries.',
        },
      ],
      majorCities: [
        { name: 'Dhaka', role: 'Buriganga River National Capital & Megacity', coords: [90.4125, 23.8103] },
        { name: 'Chattogram (Chittagong)', role: 'Southeastern Bay of Bengal Deep Seaport', coords: [91.7832, 22.3569] },
        { name: 'Sylhet', role: 'Northeastern Green Tea-Garden & Haor Gateway', coords: [91.8687, 24.8949] },
        { name: 'Khulna', role: 'Sundarbans Mangrove Port & Southern Hub', coords: [89.5403, 22.8456] },
      ],
      recap: [
        'Merged Ganges (Padma), Brahmaputra (Jamuna), and Meghna rivers create the world’s largest river delta.',
        'The Sundarbans holds Earth’s single largest tidal mangrove forest and famed Royal Bengal tigers.',
        'Cox’s Bazar boasts roughly 120 km of unbroken natural sandy shoreline.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Look at an aerial map of central Bangladesh: blue river ribbons split, braid, merge, and shift across emerald soil like veins inside a green tree leaf—**over 700 winding rivers** in one country!",
        },
        landscape: {
          expression: 'surprised',
          text: "Down south along tidal muddy channels of the **Sundarbans**, wild **Royal Bengal tigers** swim cleanly from island to island across wide salty mangrove creeks!",
        },
        climate: {
          expression: 'curious',
          text: "And because northeastern **Sylhet** sits right below Cherrapunji-Mawsynram monsoon slopes in India, summer rain floods shallow wetlands (**Haors**) turning whole plains into vast sparkling inland seas before dry winter rice planting begins!",
        },
        landmarks: {
          expression: 'happy',
          text: "Check the **6.15-km Padma Multipurpose Bridge** opened in 2022 across furious shifting silt currents—linking Dhaka directly south across Bangladesh's mightiest river span!",
        },
        recap: {
          expression: 'determined',
          text: "Explore floating rainwater gardens, UNESCO Mother Language Day origins, and colourful painted Dhaka rickshaws in Chapter 04!",
        },
      },
    },
    didYouKnow: {
      intro:
        'A student protest that created a global UN observance, clever flood-resilient floating vegetable gardens, and colourful mobile rickshaw folk art illuminate Bangladesh.',
      items: [
        {
          category: 'Culture',
          title: 'Bangladesh’s 1952 Martyrs Inspired UNESCO International Mother Language Day',
          detail:
            'Proposed by Bangladesh in honour of **Ekushey February** (21 February 1952), when Dhaka university students gave their lives defending Bengali’s right to recognition, UNESCO proclaimed **21 February** every year as **International Mother Language Day** celebrating linguistic diversity worldwide.',
        },
        {
          category: 'Innovation',
          title: 'Farmers Build Centuries-Old *Dhap* Floating Gardens Over Floodwaters',
          detail:
            'In southern flood-prone **Pirojpur** and **Gopalganj**, rural farmers weave thick mats of invasive **water hyacinth** (*kachuripana*) into buoyant compost rafts (*dhap*)—sowing okra, gourds, and spinach right on top of deep monsoon floodwaters and earning **FAO Globally Important Agricultural Heritage** recognition!',
        },
        {
          category: 'Culture',
          title: 'Dhaka’s Hand-Painted *Rickshaws* & Rickshaw Art Are UNESCO Intangible Heritage',
          detail:
            'Added to UNESCO’s Intangible Cultural Heritage list in **2023**, Dhaka’s vibrant human-powered **cycle rickshaws** transform everyday city streets into rolling folk-art galleries painted brightly with Bengal tigers, mosques, flowers, and cinema motifs.',
        },
      ],
      recap: [
        'Every 21 February, humanity honours UNESCO International Mother Language Day rooted in Dhaka’s 1952 movement.',
        'Buoyant water-hyacinth floating gardens (*dhap*) grow crisp vegetables cleanly atop seasonal floodwaters.',
        'Dhaka’s vibrant hand-painted rickshaws joined UNESCO’s Intangible Cultural Heritage list in 2023.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Floating hydroponic water-hyacinth farms older than modern greenhouses, a global language celebration, and rolling museum-art rickshaws—Chapter 04!",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Think how brilliant *dhap* floating vegetable beds are during climate floods—even when fields turn three metres deep underwater, floating hyacinth farms **rise seamlessly with the water** keeping food harvests thriving!",
        },
        discoveriesB: {
          expression: 'happy',
          text: "Also glance at world cricket or Dhaka streets—Bangladesh's **jamdani muslin** weavers (*UNESCO 2013*) hand-weave gossamer cotton threads straight onto wooden looms by pure count-and-memory!",
        },
        recap: {
          expression: 'proud',
          text: "Dhonnobad! Bangladesh is stamped in MY ATLAS! Ready to sail south down the Indian Ocean past lush Ceylon highlands to Sri Lanka?",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Sundarbans mangrove tigers, 1952 Mother Language pride, and buoyant delta farms—Bangladesh is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'The Sundarbans, Paharpur & Rickshaw Art Heritage', publisher: 'UNESCO World Heritage & ICH', url: 'https://whc.unesco.org/en/statesparties/bd', year: '2024' },
    { title: 'Floating Garden Agricultural Practices (Dhap) GIAHS', publisher: 'Food and Agriculture Organization (FAO)', url: 'https://www.fao.org/giahs', year: '2023' },
    { title: 'Bangladesh Country Profile & Delta Geography', publisher: 'World Bank / BBS', url: 'https://www.worldbank.org/en/country/bangladesh', year: '2023' },
  ],
};
