import type { CountryExpeditionDossier } from '../../../types/expedition';

export const LAOS_DOSSIER: CountryExpeditionDossier = {
  code: 'la',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Anchored along emerald **Mekong River** bends ringed by misty karst cliffs and golden saffron-robed temple towns, landlocked Laos carries the poetic legacy of the medieval **"Kingdom of a Million Elephants."**',
    locationExplanation:
      'The **only landlocked country in Southeast Asia**, Laos shares borders with China to the north, Vietnam all along the Annamite mountain spine to the east, Cambodia to the south, and Thailand and Myanmar along its western river edges.',
    nationalHighlight:
      'Mystery-shrouded Iron Age **Plain of Jars**, serene UNESCO peninsula town **Luang Prabang**, and **Si Phan Don ("4,000 Islands")** Mekong river cascades distinguish Laos.',
    krisA1: {
      expression: 'friendly',
      text: "Sabaidee! Welcome to Laos! Look closely at that big luminous snowy white circle floating calmly over dark indigo water—one of only two Asian flags pairing a pure white circle over blue!",
    },
    krisA2: {
      expression: 'explaining',
      text: "Check Laos on the Southeast Asian map: tucked snugly inland with **zero ocean coastlines**, yet threaded down nearly 1,900 km by the mighty life-giving **Mekong River**!",
    },
    krisA3: {
      expression: 'curious',
      text: "Hundreds of mysterious carved 2,500-year-old stone jars taller than humans sit scattered across northern hillsides—let's explore all four chapters!",
    },
  },
  chapters: {
    flag: {
      intro:
        'Adopted officially on **2 December 1975** upon creation of the Lao People’s Democratic Republic—reviving the historic **1945 Lao Issara ("Free Laos")** independence banner rather than copying hammer-and-star motifs—Laos honours the Mekong moon over national struggle.',
      adoptedDate: '2 December 1975 (originally flown briefly by 1945 Lao Issara movement)',
      designerOrOrigin: 'Lao Issara anti-colonial movement design (Maha Sila Viravong, 1945), restored as national banner 1975',
      overview:
        'Three horizontal stripes in 2:3 proportion with **1:2:1 vertical heights**—crimson red on top and bottom flanking a double-width dark royal blue middle band centred with a pure white circle.',
      symbolsAndColors: [
        {
          name: 'Crimson Red Outer Stripes',
          hex: '#CE1126',
          proportionNote: 'Top and bottom 25% horizontal edges',
          officialMeaning:
            'Commemorates the blood shed by Lao citizens across struggles for freedom, sovereignty, and unity.',
        },
        {
          name: 'Double-Width Dark Blue Stripe',
          hex: '#002868',
          proportionNote: 'Broad central 50% band',
          officialMeaning:
            'Represents the nation’s prosperity and the great lifegiving **Mekong River** winding down western Laos.',
        },
        {
          name: 'Central White Full Moon Disc',
          hex: '#FFFFFF',
          proportionNote: 'Centred circle (4/5 height of the blue band)',
          officialMeaning:
            'Symbolises justice, unity, and a luminous **full moon shining cleanly over the Mekong River**—remembering too the country’s bright path forward.',
        },
      ],
      evolution: [
        {
          era: '1952–1975',
          title: 'Kingdom of Laos Three-Headed White Elephant Flag (*Erawan*)',
          summary:
            'Under the royal Kingdom of Laos, a pure crimson flag displayed a sacred **three-headed white elephant (*Airavata*)** topped by a folded royal parasol standing atop a five-stepped pedestal.',
          colors: ['#CE1126', '#FFFFFF'],
          layout: 'emblem',
        },
        {
          era: '1945 & 1975–Present',
          title: 'Mekong Full Moon Triband Banner',
          summary:
            'Born during the 1945 **Lao Issara** liberation drive, Pathet Lao leaders restored this peaceful white-moon-over-Mekong flag cleanly in December 1975.',
          colors: ['#CE1126', '#002868', '#FFFFFF'],
          layout: 'horizontal',
        },
      ],
      recap: [
        'Crimson bars represent independence sacrifice; wide dark blue symbolises prosperity and the Mekong River.',
        'The crisp white disc depicts a radiant full moon shining across Mekong waters.',
        'Watch the difference from Belize/Cambodia: Laos strips away crests cleanly leaving bold red-blue-red with white circle.',
      ],
      krisCommentary: {
        intro: {
          expression: 'surprised',
          text: "Spot how unique Laos stood back in 1975! Almost every socialist state added gold stars or hammers—yet Laos revived its poetic **1945 full moon over the dark-blue Mekong River**!",
        },
        anatomy: {
          expression: 'curious',
          text: "Remember that **1 : 2 : 1** stripe spacing: top red strip (quarter), massive **half-height navy blue Mekong middle** (hosting the large white moon), and bottom red strip (quarter)!",
        },
        meanings: {
          expression: 'happy',
          text: "In an older royal era (1952–1975), Laos flew a vibrant red flag picturing the mythical three-headed elephant **Erawan** recalling 'Land of a Million Elephants'!",
        },
        evolution: {
          expression: 'explaining',
          text: "Scholar Maha Sila Viravong originally sketched the lunar blue-and-red standard back in 1945—connecting modern Laos cleanly to 1945 anti-colonial unity.",
        },
        recap: {
          expression: 'determined',
          text: "Next stop Chapter 02—Fa Ngum's 1353 'Kingdom of a Million Elephants', Luang Prabang monasteries, and overcoming devastating 1960s–70s war scars!",
        },
      },
    },
    history: {
      intro:
        'Anchored in the illustrious 14th-century **Kingdom of Lan Xang** (*"Land of a Million Elephants"*), fractured later into Luang Prabang, Vientiane, and Champasak realms under Siamese influence before French protectorate consolidation (**1893**), 1953 sovereignty, devastating Vietnam War spillover, and **1975** republic.',
      ancientRoots:
        'Along Xiangkhouang plains, mysterious **Iron Age jar-carving peoples** raised massive sandstone funerary vessels ~500 BCE–500 CE before Tai–Lao prince **Fa Ngum** unified Mekong basins in **1353**, inaugurating **Lan Xang** centred cleanly around serene temple capital **Luang Prabang**.',
      milestones: [
        {
          period: '1353–1893',
          title: 'Lan Xang Golden Age & Partition',
          summary:
            'Under King **Setthathirath** (who moved capital to **Vientiane** and built gilded **Pha That Luang** stupa), Lan Xang thrived across Buddhist learning until 18th-century dynastic splits opened Siamese rule and later **1893 French Indochina** treaties defining modern Mekong borders.',
          keyFigure: 'King Fa Ngum & King Setthathirath',
        },
        {
          period: '1953–1975',
          title: 'Independence, "Secret War" & Birth of Lao PDR',
          summary:
            'Independent from France under the **1953–1954 Geneva Accords**, peaceful Laos endured tragically heavy U.S. bombing along the eastern **Ho Chi Minh Trail** (1964–1973)—leaving millions of dangerous unexploded cluster munitions (*UXO*)—before **Pathet Lao** proclaimed the **Lao People’s Democratic Republic** on **2 December 1975**.',
        },
        {
          period: '1986–Present',
          title: 'Economic Opening, Mekong Bridges & Heritage Revival',
          summary:
            'Launching economic reforms (*Chintanakan Mai*, 1986) and joining ASEAN (1997), modern Laos develops **Mekong/tributary hydropower**, coffee on the **Bolaven Plateau**, and the sleek **2021 Vientiane–Kunming high-speed railway** linking inland cities.',
        },
      ],
      modernNation:
        'Today known internationally for serene hospitality, **UNESCO Luang Prabang**, vibrant handwoven Lao *sinh* silk textiles, **Bolaven** Arabica coffee, and steadfast grassroots **UXO clearance teams** making farmland safe.',
      recap: [
        'Founded in 1353 by Fa Ngum, Lan Xang was famed for centuries as the "Kingdom of a Million Elephants."',
        '1964–1973 bombing left Laos the most heavily bombed country per capita in history—still cleared carefully today.',
        'Since 1975, modern Laos preserves UNESCO temples while opening Mekong rail and clean-energy links.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Picture Laos's medieval pride right in its royal name **Lan Xang**: literally **'One Million Elephants'**—honouring both wild forest herds and peaceful state wisdom!",
        },
        roots: {
          expression: 'curious',
          text: "Along the southern Champasak foothills, pre-Angkor **Vat Phou** sandstone shrines date back cleanly to the 5th century—older even than Cambodia's famous Angkor Wat!",
        },
        timeline: {
          expression: 'surprised',
          text: "Here's an unforgettable modern courage story: brave Laotian **UXO Lao** clearance crews systematically sweep rice fields inch-by-inch disarming leftover 1960s–70s bombs—even melting scrap shell aluminum peacefully into handmade spoons and bangles at Ban Napia!",
        },
        modern: {
          expression: 'happy',
          text: "Since December 2021, sleek electric **Boten–Vientiane railway** trains zip through emerald mountains linking Luang Prabang and Vientiane smoothly!",
        },
        recap: {
          expression: 'determined',
          text: "Cruise wide misty Mekong islands and towering Vang Vieng karst spires in Chapter 03!",
        },
      },
    },
    country: {
      intro:
        'Dramatically mountainous across **70%+** of its landlocked **236,800 km²** territory—cradled between steep emerald jungle ridges of the **Annamite Cordillera (Truong Son)** and the curving western silver ribbon of the **Mekong River**—Laos charms every geography lover.',
      landscapeOverview:
        'Jagged limestone **karst towers** around **Nong Khiaw**, **Vang Vieng**, and **Khammouane** drop into winding tributary gorges feeding the broad **Mekong River**, while eastern **Annamite Ranges** peak atop **Phou Bia (2,819 m)** and southern basalt **Bolaven Plateau** waterfalls plunge down toward **Si Phan Don ("4,000 Islands")** and wide **Khone Phapheng Falls**.',
      climateAndEcosystems:
        'Tropical monsoons alternate lush wet green harvests (May–October) with crisp sunlit winters, sheltering rare **Saola ("Asian unicorns")** across eastern mist forests alongside **Irrawaddy freshwater dolphins** and **Indo-Chinese tigers/elephants** conservation corridors.',
      features: [
        {
          name: 'Plain of Jars (Xiangkhouang Plateau)',
          category: 'Landmark',
          coords: [103.153, 19.431],
          metric: 'UNESCO ~2,100+ carved Iron Age megalithic stone jars',
          summary: 'Mysterious ancient sandstone cylinders weighing up to 14 tonnes scattered across highland grass bowls.',
        },
        {
          name: 'Town of Luang Prabang & Kuang Si Falls',
          category: 'Landmark',
          coords: [102.135, 19.886],
          metric: 'UNESCO Nam Khan–Mekong peninsula + turquoise travertine pools',
          summary: 'Gilded royal monasteries and French-Indochinese timber villas flanked by milky-blue tiered limestone waterfalls.',
        },
        {
          name: 'Si Phan Don ("4,000 Islands") & Khone Phapheng Falls',
          category: 'River',
          coords: [105.94, 13.96],
          metric: 'Southeast Asia’s widest roaring Mekong river cataract (~10.8 km wide)',
          summary: 'Labyrinth of palm-fringed river islands breaking into deafening multi-channel white-water cascades near Cambodia.',
        },
      ],
      majorCities: [
        { name: 'Vientiane (Viangchan)', role: 'Mekong-Curve Capital & Pha That Luang Hub', coords: [102.6331, 17.9757] },
        { name: 'Luang Prabang', role: 'UNESCO Ancient Royal & Monastery Capital', coords: [102.1350, 19.8860] },
        { name: 'Pakse', role: 'Southern Champasak & Bolaven Coffee Gateway', coords: [105.7989, 15.1202] },
        { name: 'Savannakhet', role: 'Central East–West Mekong Trade Bridge City', coords: [104.7500, 16.5667] },
      ],
      recap: [
        'Laos is the sole landlocked country in Southeast Asia, threaded lengthwise by nearly 1,900 km of the Mekong River.',
        'Khone Phapheng Falls across Si Phan Don ("4,000 Islands") forms the widest cataract maze along the entire Mekong.',
        'Phou Bia rises to 2,819 m across rugged northern mountains.',
      ],
      krisCommentary: {
        intro: {
          expression: 'surprised',
          text: "Picture sailing lazily down the **Mekong River** past Savannakhet until the riverbed swells **14 kilometres wide** during monsoons—splitting around thousands of tiny bamboo islets called **Si Phan Don ('4,000 Islands')**!",
        },
        landscape: {
          expression: 'curious',
          text: "Just past Si Phan Don islands, **Khone Phapheng Falls** thunders across **10+ kilometres** of jagged volcanic shelves—historically blocking ocean freight ships from sailing clear from Saigon up into Laos!",
        },
        climate: {
          expression: 'explaining',
          text: "Cool basalt heights across southern **Bolaven Plateau (~1,000–1,350 m)** stay pleasantly crisp, growing rich specialty volcanic Arabica coffee right beside towering Tad Fane twin waterfalls!",
        },
        landmarks: {
          expression: 'happy',
          text: "Over in serene **Luang Prabang**, turquoise stepped pools at **Kuang Si Falls** glow powdery sky-blue from dissolved mountain limestone calcite!",
        },
        recap: {
          expression: 'determined',
          text: "Examine those giant prehistoric stone jars in Xiangkhouang and Luang Prabang's serene dawn alms tradition in Chapter 04!",
        },
      },
    },
    didYouKnow: {
      intro:
        'Thousands of enigmatic Iron Age stone megaliths, Southeast Asia’s widest roaring river cataract, and revered morning bamboo-sticky-rice alms traditions illuminate Laos.',
      items: [
        {
          category: 'Architecture',
          title: 'Over 2,100 Giant Carved Stone Jars Puzzle Archaeologists Across Xiangkhouang',
          detail:
            'Dating between roughly **500 BCE and 500 CE**, **UNESCO Plain of Jars** scatters more than **2,100 hollowed sandstone megaliths** standing up to **3 metres tall**—believed by recent burials and bone findings to have served prehistoric Iron Age mortuary rituals.',
        },
        {
          category: 'Culture',
          title: 'Every Dawn in Luang Prabang, Silent Alms Giving Honours Centred *Sticky Rice*',
          detail:
            'Before sunrise along quiet **Luang Prabang** temple lanes, saffron-robed Buddhist monks walk barefoot in silent file collecting steamed **khao niao (glutinous sticky rice)**—rolled cleanly into warm bite-sized balls inside woven **bamboo *tip khao* baskets** that anchor Lao daily cuisine.',
        },
        {
          category: 'Tradition',
          title: 'The Bamboo Mouth-Organ *Khene* Holds UNESCO Intangible Cultural Heritage',
          detail:
            'Crafted neatly from graduated **bamboo pipes fitted with metal free-reeds** (*Khene*, UNESCO 2017), skilled players breathe simultaneously inhaling AND exhaling to weave shimmering continuous polyphonic chords echoing gently through Mekong festivals (*Lam Vong*).',
        },
      ],
      recap: [
        'Over 2,100 Iron Age sandstone megaliths dot Xiangkhouang’s UNESCO Plain of Jars.',
        'Glutinous sticky rice (*khao niao*) served in woven bamboo baskets lies at the heart of Lao hospitality.',
        'The continuous-breathing bamboo *khene* mouth-organ is inscribed by UNESCO.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Enigmatic 14-tonne Iron Age stone jars, continuous circular-breathing bamboo organs, and fragrant basketed sticky rice—Chapter 04!",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Wait until you pick up one giant sandstone vessel at **Ban Hai Hin (Jar Site 1)**: hauled kilometres from rock quarries 2,000 years ago without iron cranes—some weigh **fourteen metric tonnes**!",
        },
        discoveriesB: {
          expression: 'happy',
          text: "Listen closely to a Lao **khene** bamboo organ playing softly by twilight: because thin metal reeds sound smoothly on BOTH breaths in and out, music never pauses!",
        },
        recap: {
          expression: 'proud',
          text: "Khop chai lai lai! Laos is stamped in MY ATLAS! Ready to journey northwest along the ancient Silk Road to doubly-landlocked Uzbekistan?",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Mekong moon banner, Luang Prabang dawn peace, and ancient Plain of Jars—Laos is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Town of Luang Prabang, Vat Phou, Megalithic Jar Sites & Khaen Music', publisher: 'UNESCO World Heritage & ICH', url: 'https://whc.unesco.org/en/statesparties/la', year: '2024' },
    { title: 'Khone Phapheng Mekong Geography & UXO Clearance', publisher: 'Mekong River Commission / UXO Lao', url: 'https://www.mrcmekong.org', year: '2024' },
    { title: 'Lao PDR Country Profile & Statistics', publisher: 'World Bank / LSB', url: 'https://www.worldbank.org/en/country/lao', year: '2023' },
  ],
};
