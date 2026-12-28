import type { CountryExpeditionDossier } from '../../../types/expedition';

export const ZAMBIA_DOSSIER: CountryExpeditionDossier = {
  code: 'zm',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Anchored along high grassy Zambezi plateaus where the colossal **Victoria Falls** (*Mosi-oa-Tunya*—"The Smoke That Thunders") sends rainbows soaring skyward, Zambia unites peaceful independence heritage with vast wildlife valleys.',
    locationExplanation:
      'Landlocked across south-central Eastern Africa, Zambia borders the DRC and Tanzania to the north, Malawi and Mozambique to the east, Zimbabwe, Botswana, and Namibia along the southern Zambezi, and Angola to the west.',
    nationalHighlight:
      'Africa’s birthplace of the **walking safari** in **South Luangwa**, copper mining heritage, and **ten million migrating straw-coloured fruit bats** inside **Kasanka** highlight Zambia.',
    krisA1: {
      expression: 'friendly',
      text: "Muli bwanji! Welcome to Zambia! Spot how smartly Zambia tucked its red-black-orange triad down into the bottom corner—freeing the golden African Fish Eagle to soar openly in bright green sky!",
    },
    krisA2: {
      expression: 'explaining',
      text: "Check Zambia's distinctive butterfly outline on the map—drawn neatly around the Copperbelt notch, Lake Bangweulu swamps, and the roaring Zambezi bend down by Livingstone!",
    },
    krisA3: {
      expression: 'curious',
      text: "Did you know an eccentric 1960s Zambian science teacher built homemade space rockets dreaming of Zambia astronauts, while Kasanka welcomes ten million bats every November? Let's start!",
    },
  },
  chapters: {
    flag: {
      intro:
        'Designed by acclaimed artist **Gabriel Ellison** and hoisted at independence on **24 October 1964**, Zambia’s emerald banner frames three vertical fly corner stripes beneath a soaring **African Fish Eagle** (*Haliaeetus vocifer*).',
      adoptedDate: '24 October 1964 (green brightness gently standardized in 1996 legislation)',
      designerOrOrigin: 'Designed by artist and civil servant Gabriel Ellison MBE (1964)',
      overview:
        'A broad forest-green field in 2:3 ratio containing a three-stripe vertical red–black–orange block in the lower-fly corner, topped cleanly by a golden-brown swooping African Fish Eagle.',
      symbolsAndColors: [
        {
          name: 'Emerald Green Field',
          hex: '#198A00',
          proportionNote: 'Primary canvas surrounding fly corner',
          officialMeaning:
            'Celebrates Zambia’s abundant forest woodlands, natural vegetation, and agricultural richness.',
        },
        {
          name: 'Red, Black & Copper-Orange Vertical Bars',
          hex: '#DE2010',
          proportionNote: 'Lower-fly three-stripe vertical block (#DE2010 / #000000 / #EF7D00)',
          officialMeaning:
            'Red recalls the struggle for independence; black stands for the Zambian people; orange honours Zambia’s vital copper and mineral resources.',
        },
        {
          name: 'Soaring African Fish Eagle',
          hex: '#EF7D00',
          proportionNote: 'Upper-fly above the three vertical stripes',
          officialMeaning:
            'The eagle symbolises the freedom of Zambia and the people’s ability to rise above the nation’s challenges.',
        },
      ],
      evolution: [
        {
          era: '1939–1964',
          title: 'Northern Rhodesia Blue Colonial Ensign',
          summary:
            'Prior to independence, Northern Rhodesia flew a British Blue Ensign showing a fish eagle clutching a silver fish above black-and-white Victoria Falls zigzags.',
          colors: ['#012169', '#000000', '#FFFFFF'],
          layout: 'canton',
        },
        {
          era: '1964–Present',
          title: 'Republic of Zambia Eagle & Copper Corner Flag',
          summary:
            'Unfurled on 24 October 1964 with bright emerald green refined officially in 1996 so the golden eagle pops clearly.',
          colors: ['#198A00', '#DE2010', '#EF7D00'],
          layout: 'emblem',
        },
      ],
      recap: [
        'Green represents forests and land; black stands for the people; orange celebrates Zambia’s famed copper heritage.',
        'Designed by Gabriel Ellison in 1964—one of very few national flags putting its main colour pattern in the *bottom-right fly*.',
        'The African Fish Eagle in flight symbolises freedom rising above obstacles.',
      ],
      krisCommentary: {
        intro: {
          expression: 'surprised',
          text: "Check a pure vexillology oddity—almost every corner badge on Earth sits top-left near the pole. **Gabriel Ellison** flipped rules cleanly by placing red-black-orange down in the **bottom fly**!",
        },
        anatomy: {
          expression: 'curious',
          text: "Why copper-orange instead of usual bright yellow? Because **copper ore** built Northern Rhodesia's famed Copperbelt towns and gave Zambia its gleaming export identity!",
        },
        meanings: {
          expression: 'happy',
          text: "Notice how the **African Fish Eagle** wings stretch horizontally right above the vertical stripes—creating effortless sky motion!",
        },
        evolution: {
          expression: 'explaining',
          text: "In 1996, Parliament lightened the dark hunter-green background slightly into fresh emerald so the eagle silhouette remains sharp everywhere.",
        },
        recap: {
          expression: 'determined',
          text: "Next stop Chapter 02—Broken Hill Stone Age fossils, Copperbelt railways, and Kenneth Kaunda's 1964 independence!",
        },
      },
    },
    history: {
      intro:
        'Crossed by ancient **Tonga**, **Lozi**, **Bemba**, and **Lunda** kingdoms across Zambezi-Luapula basins, Zambia saw 1890s British South Africa Company copper mining expand into **Northern Rhodesia** before **Kenneth Kaunda** led peaceful **1964** independence.',
      ancientRoots:
        'From deep 300,000-year-old Stone Age sites near **Kalambo Falls** and **Kabwe** to early Bantu copper-ingot cross-bar currencies forged around Kansanshi and **Ingombe Ilede**, river kingdoms thrived trading ivory and copper down toward Indian Ocean Swahili ports.',
      milestones: [
        {
          period: '1855 & 1890s–1953',
          title: 'Mosioatunya Sighted Worldwide & Copperbelt Boom',
          summary:
            'After Makololo guides brought **David Livingstone** to **Mosi-oa-Tunya** ("Victoria Falls") in **1855**, **Cecil Rhodes’s** company claimed mineral rights, building **Copperbelt** mines (**Ndola, Kitwe**) and uniting Northern Rhodesia briefly into the 1953–1963 Central African Federation.',
          keyFigure: 'King Lewanika of Barotseland & Kenneth Kaunda',
        },
        {
          period: '1964–1991',
          title: 'Independence, "One Zambia, One Nation" & Frontline Solidarity',
          summary:
            'Under founding president **Kenneth Kaunda**, the **Republic of Zambia** gained independence on **24 October 1964**—supporting neighbouring southern African liberation movements despite costly trade blockades (building the Chinese-assisted **TAZARA** railway to Tanzania’s port).',
          keyFigure: 'Dr Kenneth Kaunda',
        },
        {
          period: '1991–Present',
          title: 'Multi-Party Peaceful Transitions & Democratic Stability',
          summary:
            'Restoring multi-party democracy peacefully in **1991**, Zambia stands widely admired across southern Africa for calm electoral power handovers between competing political parties without armed civil conflict.',
        },
      ],
      modernNation:
        'Today Zambia stands as Africa’s second-largest copper producer while diversifying rapidly into maize agriculture, **Kariba** and **Kafue** hydropower, emerald mining (world’s largest emerald deposits near Kagem), and low-impact wildlife tourism.',
      recap: [
        'Pre-colonial Ingombe Ilede and Lozi/Bemba kingdoms traded cast copper ingots centuries before British rule.',
        'Dr Kenneth Kaunda led Zambia smoothly to independence on 24 October 1964 with the motto "One Zambia, One Nation."',
        'Zambia pioneered peaceful multi-party democratic transfers of power starting in 1991.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Zambia never suffered a large-scale civil war after independence—passing power peacefully between presidents across historic 1991, 2011, and 2021 elections!",
        },
        roots: {
          expression: 'curious',
          text: "At ancient **Ingombe Ilede** near Lake Kariba, archaeologists unearthed **X-shaped copper currency bars**, glass Indian Ocean trade beads, and gold bangles showing Zambezi traders linked coast and interior centuries ago!",
        },
        timeline: {
          expression: 'surprised',
          text: "When neighbours cut rail access during 1970s Rhodesian sanctions, Zambia partnered with Tanzania to blast **1,860 km of railway** (**TAZARA**) clear to Dar es Salaam!",
        },
        modern: {
          expression: 'happy',
          text: "Zambians still fondly cherish Kenneth Kaunda's white pocket handkerchief and guitar singing *Tiyende Pamodzi* ('Let's walk together')!",
        },
        recap: {
          expression: 'determined',
          text: "Now feel misty thunder roaring off Victoria Falls and wade across Luangwa oxbow lagoons in Chapter 03!",
        },
      },
    },
    country: {
      intro:
        'Spreading smoothly across an airy **1,000–1,400 metre plateau** sculpted by three massive river basins—the roaring **Zambezi**, meandering **Kafue**, and wildlife-packed **Luangwa**—Zambia wraps deep wilderness parks around bustling mining and lake communities.',
      landscapeOverview:
        'Flat golden **Barotseland floodplains** along the upper **Zambezi** feed southward into thunderous **Victoria Falls** (*Mosi-oa-Tunya*) where basalt gorges zigzag dramatically downward; northeastward rise **Bangweulu** papyrus wetlands and **Muchinga Escarpment**, crowning finally along the Malawi border at **Mafinga Central (2,339 m)**.',
      climateAndEcosystems:
        'Warm dry May–October winters yield emerald November–April rains across sweeping *miombo* woodlands, feeding one of Earth’s richest **lion, leopard, African wild dog**, and hippo refuges across **South Luangwa**, **Lower Zambezi**, and colossal **Kafue National Park**.',
      features: [
        {
          name: 'Victoria Falls (Mosi-oa-Tunya)',
          category: 'River',
          coords: [25.857, -17.924],
          metric: 'UNESCO 1,708 m wide × 108 m drop (largest sheet of falling water)',
          summary: 'Mile-wide Zambezi curtain plunging vertically into a narrow basalt chasm, casting 20-km mist plumes.',
        },
        {
          name: 'South Luangwa National Park',
          category: 'National Park',
          coords: [31.78, -13.08],
          metric: '9,050 km² oxbow lagoon savanna ("Birthplace of Walking Safaris")',
          summary: 'Wildlife-teeming river valley pioneered in the 1950s by Norman Carr for quiet foot-tracking expeditions.',
        },
        {
          name: 'Lake Bangweulu Swamps & Kasanka',
          category: 'Lake',
          coords: [29.9, -11.4],
          metric: 'Vast wetland basin hosting seasonal fruit bats & rare shoebills',
          summary: 'Shallow northern grass marshes bridging rainforest bats, wild sitatunga antelopes, and traditional fisheries.',
        },
      ],
      majorCities: [
        { name: 'Lusaka', role: 'Central Plateau National Capital', coords: [28.3228, -15.3875] },
        { name: 'Ndola & Kitwe', role: 'Northern Copperbelt Mining & Industry Twin Hubs', coords: [28.6366, -12.9587] },
        { name: 'Livingstone', role: 'Victoria Falls Tourist & Heritage Capital', coords: [25.8542, -17.8419] },
        { name: 'Chipata', role: 'Eastern Plateau Luangwa Valley Gateway', coords: [32.6464, -13.6339] },
      ],
      recap: [
        'Mosi-oa-Tunya (Victoria Falls) stretches 1.7 km wide along Zambia’s southern Zambezi border with Zimbabwe.',
        'South Luangwa Valley pioneered guided on-foot walking safaris across oxbow lagoons.',
        'Elevated plateau terrain keeps Zambia pleasantly mild despite tropical latitude.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Why did local Kololo peoples call Victoria Falls **Mosi-oa-Tunya**? Because rising white waterfall spray towers over **400 metres into the sky**—visible like billowing smoke from 30 km away!",
        },
        landscape: {
          expression: 'surprised',
          text: "Check the satellite lines just below Victoria Falls: over millennia, Zambezi water sliced straight down cracks in dark basalt, carving **eight consecutive zigzag canyons**!",
        },
        climate: {
          expression: 'curious',
          text: "Every spring along the **Upper Zambezi** around Mongu, rising floodwaters spark **Kuomboka**—the Lozi King's dazzling painted royal barge ceremony paddling thousands ashore to dry highland hills!",
        },
        landmarks: {
          expression: 'happy',
          text: "Along calm eastern **South Luangwa**, hippo grunts echo across golden winter grass where guides walk softly beside towering winterthorn groves!",
        },
        recap: {
          expression: 'determined',
          text: "Brace for ten million bats filling twilight skies and Zambia's iconic walking safari story in Chapter 04!",
        },
      },
    },
    didYouKnow: {
      intro:
        'Ten million bats darkening Kasanka skies, pioneering walking safaris, and a joyful 1960s Zambian Space Academy legend celebrate Zambia.',
      items: [
        {
          category: 'Nature',
          title: 'Ten Million Fruit Bats Form Earth’s Largest Mammal Migration in Kasanka',
          detail:
            'Every **October–December**, up to **8–10 million straw-coloured fruit bats** (*Eidolon helvum*) converge inside a single small swamp forest patch in **Kasanka National Park** to feast on wild *masuku* loquats—creating Earth’s highest mammal biomass density.',
        },
        {
          category: 'Innovation',
          title: 'Zambia Pioneered Guided African Walking Safaris in South Luangwa',
          detail:
            'Breaking away from vehicle-only viewing in the **1950s**, conservationist **Norman Carr** and local Zambian trackers built bush camps in **South Luangwa** teaching travellers to read animal tracks silently on foot—investing safari earnings back with village communities.',
        },
        {
          category: 'Culture',
          title: 'Edward Makuka Nkoloso’s 1964 "Zambia Space Academy" Inspired Artists Worldwide',
          detail:
            'In the hopeful glow of **1964 independence**, idealistic Lusaka science teacher **Edward Makuka Nkoloso** launched an exuberant backyard training team for **"Afronauts"** hoping to reach Mars—remembered affectionately in films and art exhibitions as a joyful emblem of post-colonial cosmic optimism.',
        },
      ],
      recap: [
        'Kasanka National Park hosts Earth’s largest mammal migration—up to 10 million fruit bats every November.',
        'South Luangwa pioneered guided walking safaris and community wildlife tourism.',
        'Edward Makuka Nkoloso’s 1964 Space Academy dream became a beloved icon of Afrofuturist imagination.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Ten million bats swirling like dusk clouds over Kasanka, barefoot-quiet Luangwa safaris, and 1964 backyard Mars dreams—Chapter 04!",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Standing in Kasanka at sunset when ten million fruit bats lift off simultaneously turns the orange horizon into swirling velvet ribbons—yet they pollinate giant forests across Central Africa!",
        },
        discoveriesB: {
          expression: 'happy',
          text: "Walking single-file with skilled Zambian scouts teaches you tiny wonders cars zoom past—emerald chameleon tracks, leopard claw bark marks, and weaving honeyguide calls!",
        },
        recap: {
          expression: 'proud',
          text: "Zikomo! Zambia is stamped in MY ATLAS! Ready to journey east down the Zambezi toward coastal Mozambique?",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Mosi-oa-Tunya rainbows, Kasanka's ten million bats, and South Luangwa walks—Zambia is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Mosi-oa-Tunya / Victoria Falls (UNESCO World Heritage)', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/list/509/', year: '2024' },
    { title: 'Kasanka Straw-Coloured Fruit Bat Migration & South Luangwa', publisher: 'Zambia Tourism Agency / Kasanka Trust', url: 'https://www.zambiatourism.com', year: '2024' },
    { title: 'Zambia Country Profile & Copper Data', publisher: 'World Bank / ZamStats', url: 'https://www.worldbank.org/en/country/zambia', year: '2023' },
  ],
};
