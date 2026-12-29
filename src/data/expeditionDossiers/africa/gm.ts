import type { CountryExpeditionDossier } from '../../../types/expedition';

export const GAMBIA_DOSSIER: CountryExpeditionDossier = {
  code: 'gm',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Snaking like a bright blue ribbon carved deep inside Senegal, The Gambia is mainland Africa’s smallest nation—a river-born land of smiling Atlantic coasts, mangrove creeks, and ancient stone circles.',
    locationExplanation:
      'A slender West African nation hugging both banks of the lower **Gambia River**, The Gambia opens westward onto the Atlantic Ocean and is completely surrounded on its north, east, and south by Senegal.',
    nationalHighlight:
      'Pa Louis Thomasi’s **river-map flag**, **Mali and Kaabu** heritage, **Kunta Kinteh Island**, and UNESCO **Senegambian Stone Circles** define The Gambia.',
    krisA1: {
      expression: 'friendly',
      text: "Abaraka and welcome to The Gambia! Look at that clever flag—a deep blue river flowing smoothly between white riverbanks, lush green forest, and warm red sun!",
    },
    krisA2: {
      expression: 'explaining',
      text: "Zoom in on the Atlantic coast: island capital **Banjul** guards the sandy mouth of the **Gambia River**, while the whole country winds inland for over 300 kilometres like a narrow green sleeve.",
    },
    krisA3: {
      expression: 'curious',
      text: "Wait until you discover why The Gambia's borders are barely 50 km wide—and visit mysterious thousand-year-old stone circles! Ready for Chapter 01?",
    },
  },
  chapters: {
    flag: {
      intro:
        'Designed by young Gambian accountant **Pa Louis Thomasi** and hoisted at midnight on **18 February 1965**, The Gambia’s flag paints a vivid geographic portrait of the nation in five crisp horizontal bands.',
      adoptedDate: '18 February 1965',
      designerOrOrigin: 'Designed by Pa Louis Thomasi in a pre-independence national design competition',
      overview:
        'Five horizontal bands in 2:3 ratio (proportions 6:1:4:1:6): crimson red on top, thin white fimbriation, deep navy blue in the middle, thin white fimbriation, and forest green along the bottom.',
      symbolsAndColors: [
        {
          name: 'Upper Red Band',
          hex: '#CE1126',
          proportionNote: 'Top one-third (6/18 of flag height)',
          officialMeaning:
            'Symbolises the warm golden sun and the sunlit West African savannah plains.',
        },
        {
          name: 'Central Blue Band',
          hex: '#0C1C8C',
          proportionNote: 'Middle stripe (4/18 of flag height)',
          officialMeaning:
            'Represents the winding **Gambia River**, the nation’s geographic spine, trade artery, and namesake.',
        },
        {
          name: 'Lower Green Band',
          hex: '#3A7728',
          proportionNote: 'Bottom one-third (6/18 of flag height)',
          officialMeaning:
            'Honours lush riverbank mangroves, fertile groundnut farmlands, and agricultural abundance.',
        },
        {
          name: 'Thin White Stripes',
          hex: '#FFFFFF',
          proportionNote: 'Two narrow borders (1/18 each) framing the blue river',
          officialMeaning:
            'Signifies peace, unity, and purity separating the blue river cleanly from red sky and green earth.',
        },
      ],
      evolution: [
        {
          era: '1889–1965',
          title: 'British Colony & Protectorate of The Gambia',
          summary:
            'Colonial vessels and offices flew a British Blue Ensign featuring a circular badge showing an elephant standing beside a palm tree and hills.',
          colors: ['#012169', '#FFFFFF', '#C8102E'],
          layout: 'canton',
        },
        {
          era: '1965–Present',
          title: 'Pa Louis Thomasi’s River-and-Savannah Flag',
          summary:
            'Unchanged since Independence Day in February 1965—one of Africa’s cleanest landscape-inspired national banners.',
          colors: ['#CE1126', '#FFFFFF', '#0C1C8C', '#3A7728'],
          layout: 'horizontal',
        },
      ],
      recap: [
        'Designed by Pa Louis Thomasi and adopted upon independence on 18 February 1965.',
        'Red represents sun and savannah; blue represents the Gambia River; green honours forests and crops.',
        'Two narrow white stripes symbolise peace and unity framing the river.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "The Gambia's flag is literally a **cross-section painting of the country**—red savannah sky above, deep blue river in the middle, and green farm banks below.",
        },
        anatomy: {
          expression: 'curious',
          text: "Notice those razor-crisp **white borders** around the blue stripe—without them, dark blue touching deep red and green would blur from far away! Good design rule.",
        },
        meanings: {
          expression: 'happy',
          text: "Even better: unlike many red flags where red means bloodshed, Gambian **#CE1126 red** celebrates bright tropical sunshine and warm savannah soil!",
        },
        evolution: {
          expression: 'surprised',
          text: "When **Pa Louis Thomasi** submitted his drawing before 1965, he beat hundreds of entries—and his river-and-sky banner has flown untouched for over sixty years!",
        },
        recap: {
          expression: 'determined',
          text: "Step aboard a river pirogue for Chapter 02—let's trace **Mali** and **Kaabu** empires, **Kunta Kinteh Island**, and **1965** independence.",
        },
      },
    },
    history: {
      intro:
        'Rooted along riverine trade routes of the medieval **Mali** and **Kaabu** empires before enduring centuries of Atlantic slave trading at **James Island** (**Kunta Kinteh Island**), The Gambia won peaceful independence from Britain in **1965**.',
      ancientRoots:
        'Megalthic burial circles erected between **300 BCE and 1500 CE** reveal prosperous early farming towns along the river valley. By the 13th–16th centuries, Mandinka **Kaabu** provinces—linked to the **Mali Empire**—governed thriving salt, gold, and kola-nut river ports.',
      milestones: [
        {
          period: '1651–1807',
          title: 'Portuguese Traders, Fort James & Kunta Kinteh Island',
          summary:
            'After Portuguese navigators sailed upstream in 1455, Baltic Courlanders and then Britain built **Fort James** on tiny **Kunta Kinteh Island**—which became a tragic departure fortress during the transatlantic slave trade until Britain abolished the trade in **1807** and founded **Bathurst** (now **Banjul**) in 1816.',
        },
        {
          period: '1889–1965',
          title: 'Britain’s River Strip & Independence Under Dawda Jawara',
          summary:
            'An 1889 Anglo-French border treaty carved Britain’s narrow river colony straight inside French Senegal, before **Sir Dawda Jawara** led The Gambia to independence on **18 February 1965** (and republic status in 1970).',
          keyFigure: 'Sir Dawda Jawara',
        },
        {
          period: '2017–Present',
          title: 'Democratic Renewal & Regional Tourism Hub',
          summary:
            'Following 22 years of authoritarian rule under Yahya Jammeh (1994–2016), peaceful regional mediation restored elected governance under **Adama Barrow** in **2017**, revitalising civic institutions and Atlantic eco-tourism.',
        },
      ],
      modernNation:
        'Nicknamed **"The Smiling Coast of Africa,"** The Gambia speaks **Mandinka**, **Wolof**, **Fula**, and **Jola** alongside official **English**, thriving on groundnuts, fishing, remittances, and warm Atlantic winter tourism.',
      recap: [
        'Mandinka Kaabu states linked the Gambia River valley to the medieval Mali Empire.',
        'Kunta Kinteh Island preserves sobering UNESCO history of the transatlantic slave trade.',
        'Achieved independence on 18 February 1965 under Sir Dawda Jawara.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Ever wonder why The Gambia forms such a long, skinny wedge tucked inside Senegal? In **1889**, British and French diplomats literally drew borders roughly **one cannon-shot** or 10 miles on either side of the river.",
        },
        roots: {
          expression: 'curious',
          text: "Oral historians called **griots** (*jali*) still pluck shimmering **21-string koras** along the Gambia River, singing epic histories of the **Mali** and **Kaabu** empires word for word.",
        },
        timeline: {
          expression: 'surprised',
          text: "Famous author **Alex Haley** traced his ancestor **Kunta Kinteh** to Gambian village **Juffureh**—inspiring Britain's former James Island to be officially renamed **Kunta Kinteh Island** in **2011**!",
        },
        modern: {
          expression: 'happy',
          text: "At independence in 1965, Banjul had **Bathurst** as its name until 1973, when it adopted **Banjul**—from the local Mandinka word for bamboo fibre gathered on the island!",
        },
        recap: {
          expression: 'determined',
          text: "Let's launch into Chapter 03—cruising wild **Baboon Islands** mangrove creeks and exploring Atlantic beaches.",
        },
      },
    },
    country: {
      intro:
        'Defined almost completely by the wide, slow-moving **Gambia River** and its lush tidal mangrove creeks (*bolongs*), mainland Africa’s smallest nation never rises far above sea level yet bursts with birdlife and river wetlands.',
      landscapeOverview:
        'Barely **24 to 50 kilometres wide**, The Gambia stretches roughly **320 kilometres** inland along one of Africa’s gentlest navigable rivers. Sandy Atlantic beaches around Banjul and Bakau transition eastward through mangrove swamps, rice paddies, and red sandstone laterite plateaus topping out near **Red Rock (53 m)**.',
      climateAndEcosystems:
        'Pleasant dry trade winds blow November through May ahead of tropical summer rains, nurturing over **560 bird species**, West African manatees, hippos, and rehabilitated chimpanzees inside the mid-river **River Gambia National Park**.',
      features: [
        {
          name: 'Gambia River & Baboon Islands',
          category: 'River',
          coords: [-14.9, 13.6667],
          metric: '320 km navigable lower river corridor & chimpanzee sanctuary',
          summary: 'Broad tidal lifeline flanked by red mangrove creeks and the protected islands of River Gambia National Park.',
        },
        {
          name: 'Kunta Kinteh Island',
          category: 'Island',
          coords: [-16.3614, 13.3175],
          metric: 'UNESCO World Heritage historic fort island in the river estuary',
          summary: 'Small eroded river island guarding Fort James ruins central to transatlantic slave trade memory.',
        },
        {
          name: 'Wassu Stone Circles',
          category: 'Landmark',
          coords: [-14.8736, 13.6914],
          metric: 'UNESCO Senegambian Megalithic Circles (over 1,000 monuments)',
          summary: 'Carefully carved cylindrical laterite pillars up to 2.5 metres tall marking ancient royal burial grounds.',
        },
      ],
      majorCities: [
        { name: 'Banjul', role: 'Island Estuary Capital', coords: [-16.579, 13.4549] },
        { name: 'Serekunda', role: 'Largest Urban & Commercial Centre', coords: [-16.6781, 13.4383] },
        { name: 'Brikama', role: 'Western Woodcarving & Music Hub', coords: [-16.6494, 13.2714] },
        { name: 'Janjanbureh', role: 'Historic Upriver Island Town', coords: [-14.7667, 13.5333] },
      ],
      recap: [
        'The Gambia is mainland Africa’s smallest country, hugging the winding Gambia River for ~320 km.',
        'Tidal mangrove creeks (*bolongs*) shelter manatees, hippos, and over 560 bird species.',
        'UNESCO sites include coastal Kunta Kinteh Island and upriver Wassu Stone Circles.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Picture a map without fences: ocean tides push salty Atlantic water **150+ kilometres** inland up the flat **Gambia River**, turning middle creeks into emerald mangrove forests.",
        },
        landscape: {
          expression: 'surprised',
          text: "How flat is The Gambia? Its highest natural ridge—nicknamed **Red Rock** in the east—measures barely **53 metres** above sea level!",
        },
        climate: {
          expression: 'curious',
          text: "Birdwatchers flock here from around the world: **over 560 bird species**—from turquoise **Abyssinian rollers** to glowing carmine bee-eaters—flash along riverside *bolongs*.",
        },
        landmarks: {
          expression: 'happy',
          text: "Head upriver to **River Gambia National Park** on the Baboon Islands, where rescued chimpanzees live peacefully wild on forested river islets!",
        },
        recap: {
          expression: 'determined',
          text: "Chapter 04 awaits—let's investigate **Wassu's thousand-year-old stone rings**, marble-voting drums, and sacred crocodiles.",
        },
      },
    },
    didYouKnow: {
      intro:
        'From thousands of carved stone burial rings older than medieval castles to voting with marbles dropped into drums, The Gambia packs memorable traditions into a tiny river map.',
      items: [
        {
          category: 'Architecture',
          title: 'UNESCO Senegambian Stone Circles Outnumber Stonehenge in Monument Count',
          detail:
            'Shared across central Gambia and Senegal, **over 1,000 megalithic stone circles**—highlighted at **Wassu** and **Kerbatch**—feature carefully quarried laterite columns weighing up to several tonnes erected between **300 BCE and 1500 CE**.',
        },
        {
          category: 'Innovation',
          title: 'Gambian Elections Famously Use Marbles Dropped Into Metal Drums',
          detail:
            'Introduced to ensure every citizen can vote cleanly regardless of literacy, Gambian voters drop a glass **marble** into a sealed metal drum painted with their chosen candidate’s colour and photo—sounding an audible **bell** inside to prevent double voting!',
        },
        {
          category: 'Tradition',
          title: 'Kachikally Crocodile Pool in Bakau Is Considered a Sacred Healing Sanctuary',
          detail:
            'Tucked inside lush tropical woodland right near Bakau’s town streets, the **Kachikally Crocodile Pool** shelters dozens of famously docile **West African crocodiles** revered locally as blessings for peace and fertility.',
        },
      ],
      recap: [
        'Over 1,000 Senegambian Stone Circles mark ancient carved-stone burial sites along the river basin.',
        'The Gambia uses a distinctive marble-and-bell-drum voting system designed for clear, accessible elections.',
        'Bakau’s Kachikally Pool preserves revered community crocodiles in coastal woodland.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "A thousand carved stone rings, ringing election marbles, and sacred woodland crocodiles—Chapter 04!",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Listen closely inside a Gambian polling booth: *clink-ding!* That little **bicycle bell** inside each metal drum lets election officials hear one marble drop per voter—simple, clever, and tamper-evident!",
        },
        discoveriesB: {
          expression: 'happy',
          text: "And standing beside the tall red-brown pillars at **Wassu** as weaverbirds chatter overhead makes you wonder what grand ancient kings rested beneath those rings a thousand years ago.",
        },
        recap: {
          expression: 'proud',
          text: "Abaraka! The Gambia is stamped in MY ATLAS! Ready to keep exploring the rest of Africa's amazing flags and stories?",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Pa Louis Thomasi's river flag, Kunta Kinteh Island, and Wassu Stone Circles—The Gambia is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Kunta Kinteh Island & Stone Circles of Senegambia', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/gm', year: '2024' },
    { title: 'The Gambia Country Overview & Data', publisher: 'World Bank', url: 'https://www.worldbank.org/en/country/gambia', year: '2023' },
    { title: 'History & Geography of The Gambia', publisher: 'Encyclopædia Britannica', url: 'https://www.britannica.com/place/The-Gambia', year: '2024' },
  ],
};
