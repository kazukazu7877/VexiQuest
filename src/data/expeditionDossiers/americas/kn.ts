import type { CountryExpeditionDossier } from '../../../types/expedition';

export const SAINT_KITTS_AND_NEVIS_DOSSIER: CountryExpeditionDossier = {
  code: 'kn',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Rising as two lush emerald volcanic peaks out of the eastern Caribbean Sea, the Federation of Saint Kitts and Nevis pairs centuries-old stone fortresses with peaceful coral-fringed bays.',
    locationExplanation:
      'Located in the northern Leeward Islands of the Lesser Antilles, Saint Kitts and Nevis are separated by a narrow 3-kilometre channel known as **The Narrows**.',
    nationalHighlight:
      'At just **261 km²**, Saint Kitts and Nevis is the **smallest sovereign country in the Americas** by both area and population—yet it was Britain’s 1623 "Mother Colony of the West Indies" and preserves the towering UNESCO **Brimstone Hill Fortress**.',
    krisA1: {
      expression: 'friendly',
      text: "Welcome to Saint Kitts and Nevis! You can call me Mr. Kris. Look at that bold diagonal black band—it carries two bright white stars above two neighbouring volcanic islands.",
    },
    krisA2: {
      expression: 'explaining',
      text: "Zoom into the eastern Caribbean Leeward Islands: only three kilometres of sparkling blue water separate Saint Kitts from Nevis.",
    },
    krisA3: {
      expression: 'curious',
      text: "The smallest independent nation in the Americas, a 17th-century 'Gibraltar of the West Indies', and the only remaining scenic sugar railway—shall we begin?",
    },
  },
  chapters: {
    flag: {
      intro:
        'Selected from a national design competition ahead of independence on **19 September 1983**, the flag of Saint Kitts and Nevis was created by local student **Edrice Lewis** (then 19 years old).',
      adoptedDate: '19 September 1983',
      designerOrOrigin: 'Edrice Lewis (winner of 1983 national competition)',
      overview:
        'A **2:3** banner divided diagonally from lower hoist to upper fly by a black band edged in yellow, separating an upper-hoist green triangle from a lower-fly red triangle, with two white five-pointed stars set along the black band.',
      symbolsAndColors: [
        {
          name: 'Green Upper Triangle',
          hex: '#009E49',
          proportionNote: 'Upper-hoist diagonal half',
          officialMeaning: 'Symbolises the **fertile volcanic land** and lush tropical agriculture of the islands.',
        },
        {
          name: 'Red Lower Triangle',
          hex: '#CE1126',
          proportionNote: 'Lower-fly diagonal half',
          officialMeaning:
            'Honours the people’s **struggle from slavery through colonialism to independence**.',
        },
        {
          name: 'Black Diagonal Band & Yellow Fimbriation',
          hex: '#000000',
          proportionNote: 'Central rising diagonal band',
          officialMeaning:
            'Black represents the islands’ **African heritage**; the yellow borders (`#FCD116`) signify **year-round sunshine**.',
        },
        {
          name: 'Yellow Edge Borders',
          hex: '#FCD116',
          proportionNote: 'Thin fimbriations flanking the black band',
          officialMeaning: 'Represents bright Caribbean **sunshine** framing the nation’s heritage.',
        },
        {
          name: 'Two White Stars',
          hex: '#FFFFFF',
          proportionNote: 'Centred along the diagonal black band',
          officialMeaning:
            'Officially represent **hope and liberty**, and are also popularly linked to the **two federated islands** of Saint Kitts and Nevis.',
        },
      ],
      evolution: [
        {
          era: '1958–1962',
          title: 'West Indies Federation "Sun & Seas" Flag',
          summary:
            'Saint Kitts-Nevis-Anguilla flew the blue wavy-striped federation banner topped with an orange sun disc.',
          colors: ['#0067C6', '#FFFFFF', '#FCD116'],
          layout: 'horizontal',
        },
        {
          era: '1967–1983',
          title: 'Associated State Green–Yellow–Blue Triband',
          summary:
            'A vertical green, yellow, and blue tricolour featuring a three-branched palm tree emblem representing Saint Kitts, Nevis, and Anguilla.',
          colors: ['#009E49', '#FCD116', '#0067C6'],
          layout: 'vertical',
        },
        {
          era: '1983–Present',
          title: 'Independence Diagonal Flag by Edrice Lewis',
          summary:
            'Adopted at midnight on 19 September 1983 when the twin-island federation became independent.',
          colors: ['#009E49', '#FCD116', '#000000', '#CE1126'],
          layout: 'emblem',
        },
      ],
      recap: [
        'Designed by 19-year-old student Edrice Lewis and adopted at independence on 19 September 1983.',
        'Green stands for fertile land, red for the struggle for freedom, black for African heritage, and yellow for sunshine.',
        'The two white stars officially mean hope and liberty, while popularly evoking the twin islands.',
      ],
      krisCommentary: {
        intro: {
          expression: 'happy',
          text: "How cool is this? A 19-year-old student named Edrice Lewis won the national contest to design this flag in 1983.",
        },
        anatomy: {
          expression: 'explaining',
          text: "Notice how the yellow borders cleanly separate the black band from both the green and red triangles—that keeps every colour crisp from afar.",
        },
        meanings: {
          expression: 'curious',
          text: "Most people guess the two white stars stand for Saint Kitts and Nevis—and they do in popular spirit—though the official charter defines them as hope and liberty.",
        },
        evolution: {
          expression: 'explaining',
          text: "Before 1983, a vertical green-yellow-blue flag carried a three-branched palm when Anguilla was still part of the same territory.",
        },
        recap: {
          expression: 'determined',
          text: "Onward to Chapter 02—let's uncover why historians call Saint Kitts the 'Mother Colony of the West Indies'.",
        },
      },
    },
    history: {
      intro:
        'Named *Liamuiga* ("fertile land") and *Oualie* ("land of beautiful waters") by Indigenous Kalinago people, the twin islands became the earliest English and French Caribbean settlements in the 1620s before achieving **1983** independence.',
      ancientRoots:
        'Pre-Columbian **Saladoid** and **Kalinago (Carib)** peoples fished the reefs, farmed cassava, and carved rock petroglyphs—such as those still visible at Wingfield Estate—centuries before Christopher Columbus sighted the islands in **1493**.',
      milestones: [
        {
          period: '1623–1783',
          title: '"Mother Colony" & Anglo-French Sugar Rivalry',
          summary:
            'English settlers under **Thomas Warner** arrived in **1623** (followed closely by French colonists), making Saint Kitts the springboard for British and French Caribbean expansion. Enslaved African labourers powered vast sugar plantations while Britain and France fought repeatedly over the islands until the **1783 Treaty of Versailles**.',
          keyFigure: 'Thomas Warner',
        },
        {
          period: '1834–1967',
          title: 'Emancipation, Labour Movement & Associated Statehood',
          summary:
            'Following **1834** emancipation, sugar workers organised for voting and labour rights under **Robert Llewellyn Bradshaw**, leading to full internal self-government as an Associated State in **1967**.',
          keyFigure: 'Robert Llewellyn Bradshaw',
        },
        {
          period: '1983–Present',
          title: 'Twin-Island Federation Independence',
          summary:
            'Under Prime Minister **Kennedy Simmonds**, Saint Kitts and Nevis became an independent Commonwealth realm on **19 September 1983**, with Nevis retaining its own island assembly.',
          keyFigure: 'Dr. Kennedy Simmonds',
        },
      ],
      modernNation:
        'After closing its state sugar industry in **2005**, Saint Kitts and Nevis shifted smoothly into sustainable tourism, offshore financial services, and clean geothermal energy exploration.',
      recap: [
        'Kalinago peoples called Saint Kitts "Liamuiga" (fertile land) long before 1493.',
        'Settled in 1623, Saint Kitts served as Britain’s "Mother Colony of the West Indies".',
        'Independence arrived on 19 September 1983 as a unique two-island federation.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Tiny as they look on a globe, these two islands shaped the entire early colonial history of the Caribbean.",
        },
        roots: {
          expression: 'curious',
          text: "Christopher Columbus spotted the islands in 1493 and saw Nevis's cloud-wrapped peak looking like snow—calling it 'Nuestra Señora de las Nieves'.",
        },
        timeline: {
          expression: 'surprised',
          text: "During the 1600s, English and French colonists actually split Saint Kitts in half—with the British in the middle and the French on both ends—before decades of battles.",
        },
        modern: {
          expression: 'happy',
          text: "In 2005, after more than 350 years of sugar cane, the country retired its sugar mills and turned its historic narrow-gauge railway into a scenic tourist train.",
        },
        recap: {
          expression: 'determined',
          text: "Ready for Chapter 03? Let's climb Mount Liamuiga's crater and explore Brimstone Hill Fortress.",
        },
      },
    },
    country: {
      intro:
        'Both Saint Kitts and Nevis are steep **volcanic islands** crowned by rainforest-clad peaks that slope down through former cane fields to golden and black-sand beaches.',
      landscapeOverview:
        '**Saint Kitts** (168 km²) rises northwest to **Mount Liamuiga (1,156 m)**, whose cloud-ringed crater lake sits above emerald slopes, narrowing southward to the **Southeast Peninsula** salt ponds. Across the 3-km **Narrows**, circular **Nevis** (93 km²) centres on **Nevis Peak (985 m)**.',
      climateAndEcosystems:
        'Warm trade winds temper the tropical maritime climate year-round; upper volcanic slopes harbour elfin cloud forests, tree ferns, and introduced green vervet monkeys, while coastal reefs shelter sea turtles.',
      features: [
        {
          name: 'Mount Liamuiga',
          category: 'Mountain',
          coords: [-62.8022, 17.3686],
          metric: '1,156 m (highest peak in the federation)',
          summary: 'Dormant stratovolcano topped by a dramatic mile-wide rainforest crater.',
        },
        {
          name: 'Brimstone Hill Fortress National Park',
          category: 'Landmark',
          coords: [-62.8358, 17.3458],
          metric: 'UNESCO 240-m volcanic hill citadel',
          summary: 'Massive 17th–18th-century stone fortress built by enslaved African artisans, nicknamed the "Gibraltar of the West Indies".',
        },
        {
          name: 'Nevis Peak',
          category: 'Mountain',
          coords: [-62.5833, 17.15],
          metric: '985 m cloud-wrapped stratovolcano',
          summary: 'Central volcanic cone of Nevis surrounded by historic stone windmills and warm mineral springs.',
        },
      ],
      majorCities: [
        { name: 'Basseterre', role: 'National Capital & Cruise Port (Saint Kitts)', coords: [-62.7177, 17.3026] },
        { name: 'Charlestown', role: 'Capital of Nevis & Historic Port', coords: [-62.6267, 17.1431] },
        { name: 'Sandy Point Town', role: 'Historic Northwest Coastal Town', coords: [-62.8486, 17.3592] },
      ],
      recap: [
        'At 261 km² total, Saint Kitts and Nevis is the smallest sovereign nation in the Americas.',
        'Mount Liamuiga (1,156 m) and Nevis Peak (985 m) anchor the two volcanic islands.',
        'The 3-kilometre Narrows channel separates Saint Kitts from Nevis.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Look at the map: Saint Kitts looks a bit like a cricket bat pointing toward round, volcanic Nevis just three kilometres away.",
        },
        landscape: {
          expression: 'surprised',
          text: "Nevis Peak almost always wears a ring of white clouds—that misty crown is why early Spanish sailors named it 'Las Nieves', meaning 'The Snows'.",
        },
        climate: {
          expression: 'curious',
          text: "Where the Atlantic Ocean meets the Caribbean Sea along the Southeast Peninsula, you can stand on a narrow ridge with two different seas within walking distance.",
        },
        landmarks: {
          expression: 'proud',
          text: "Brimstone Hill Fortress rises 240 metres sheer above the coast—built from dark volcanic stone by skilled enslaved masons.",
        },
        recap: {
          expression: 'happy',
          text: "Let's wrap up in Chapter 04 with the Caribbean's last scenic sugar train and a famous U.S. Founding Father born on Nevis.",
        },
      },
    },
    didYouKnow: {
      intro:
        'A historic narrow-gauge railway, a surprising American connection on Nevis, and the Americas’ tiniest sovereign scale make this twin-island nation unforgettable.',
      items: [
        {
          category: 'Geography',
          title: 'Smallest Sovereign State in the Americas',
          detail:
            'Covering just **261 km²** (roughly 48,000 residents), Saint Kitts and Nevis is the smallest independent country in the Western Hemisphere in both land area and population.',
        },
        {
          category: 'Innovation',
          title: 'The Last Scenic Sugar Railway in the Caribbean',
          detail:
            'Built between **1912 and 1926** to haul sugar cane around Saint Kitts’ coastal ring, the 30-mile narrow-gauge **St. Kitts Scenic Railway** still carries passengers on double-decker observation cars past old stone windmills.',
        },
        {
          category: 'Culture',
          title: 'Birthplace of U.S. Founding Father Alexander Hamilton',
          detail:
            'Before helping shape the United States Constitution and becoming the first U.S. Treasury Secretary, **Alexander Hamilton** was born in **Charlestown, Nevis** (c. 1755/1757), where his stone childhood home now houses the Museum of Nevis History.',
        },
      ],
      recap: [
        'Saint Kitts and Nevis (261 km²) is the smallest sovereign nation in the Americas.',
        'The St. Kitts Scenic Railway (1912) is the Caribbean’s last operating sugar-cane railway.',
        'U.S. Founding Father Alexander Hamilton was born in Charlestown, Nevis.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Small islands, huge stories! Let's check out three remarkable facts in Chapter 04.",
        },
        discoveriesA: {
          expression: 'happy',
          text: "Riding the open-air upper deck of the St. Kitts Scenic Railway gives you a 360-degree tour right around Mount Liamuiga's green slopes and coastal cliffs.",
        },
        discoveriesB: {
          expression: 'surprised',
          text: "And if you ever look at a U.S. ten-dollar bill, remember Alexander Hamilton started his life right on the waterfront of Charlestown, Nevis.",
        },
        recap: {
          expression: 'proud',
          text: "Saint Kitts and Nevis is stamped in MY ATLAS. Next, let's sail south to the twin volcanic Pitons of Saint Lucia.",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Brimstone Hill stone, twin white stars, and the Americas' smallest nation—Saint Kitts and Nevis is stamped in MY ATLAS.",
  },
  sources: [
    { title: 'Saint Kitts and Nevis Country Profile & History', publisher: 'Encyclopædia Britannica', url: 'https://www.britannica.com/place/Saint-Kitts-and-Nevis', year: '2024' },
    { title: 'Brimstone Hill Fortress National Park World Heritage Listing', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/list/910/', year: '2024' },
    { title: 'Saint Kitts and Nevis Country Overview', publisher: 'World Bank', url: 'https://www.worldbank.org/en/country/caribbean', year: '2024' },
  ],
};
