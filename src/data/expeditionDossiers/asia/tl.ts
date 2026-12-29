import type { CountryExpeditionDossier } from '../../../types/expedition';

export const TIMOR_LESTE_DOSSIER: CountryExpeditionDossier = {
  code: 'tl',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Born at midnight on **20 May 2002** as **Asia’s youngest sovereign nation of the 21st century**, Timor-Leste rises from **coral-rich Coral Triangle reefs** straight up misty **coffee-clad mountain ridges** across the eastern half of Timor Island.',
    locationExplanation:
      'Situated in maritime **Southeast Asia** at the eastern end of the **Lesser Sunda Islands** north of Australia, Timor-Leste occupies the eastern half of **Timor Island** (plus the coastal **Oecusse exclave** within Indonesian West Timor and offshore **Atauro** and **Jaco** islands).',
    nationalHighlight:
      'The **first new sovereign nation of the 21st century (2002)**, **Atauro Island’s record-breaking coral reef biodiversity**, **Mount Ramelau**, and UNESCO-listed handwoven ***tais* cloth** define Timor-Leste.',
    krisA1: {
      expression: 'friendly',
      text: "Bondia! Welcome to Timor-Leste—notice that bold **tilted white star** pointing upward inside black and golden triangles across bright crimson!",
    },
    krisA2: {
      expression: 'explaining',
      text: "Check the map south of Indonesia and north of Darwin, Australia: Timor-Leste fills the eastern half of Timor Island—plus a neat detached coastal pocket called **Oecusse** further west.",
    },
    krisA3: {
      expression: 'curious',
      text: "Ready to explore Earth's **most biodiverse coral reef waters** off **Atauro Island** and meet Asia's newest 21st-century nation? Let's start.",
    },
  },
  chapters: {
    flag: {
      intro:
        'Originally hoisted during the **28 November 1975** independence proclamation and joyfully restored at midnight on **20 May 2002**, Timor-Leste’s flag overlays **golden-yellow and black triangles** bearing a **slanted five-pointed white star** onto a bold **red field**.',
      adoptedDate: '28 November 1975 (proclamation) / 20 May 2002 (constitutionally restored)',
      designerOrOrigin: 'Attributed to Fretilin independence leaders (including Natalino Leitão) in 1975',
      overview:
        'Set in a **1:2** horizontal ratio, the **yellow** isosceles triangle reaches half the flag’s length (`1/2`) while the overlapping **black** triangle reaches one-third (`1/3`) and carries a **white five-pointed star** tilted toward the upper-hoist corner.',
      symbolsAndColors: [
        {
          name: 'Crimson Red Main Field',
          hex: '#DC241F',
          proportionNote: 'Right fly field covering half the area',
          officialMeaning:
            'Honours the **struggle for national liberation** and determination of the Timorese people.',
        },
        {
          name: 'Golden Yellow Inner Triangle',
          hex: '#FFC726',
          proportionNote: 'Hoist triangle extending 1/2 along flag length',
          officialMeaning:
            'Recalls the **traces of colonialism** in Timor-Leste’s history (and wealth/light emerging from it).',
        },
        {
          name: 'Deep Black Hoist Triangle',
          hex: '#000000',
          proportionNote: 'Overlapping hoist triangle extending 1/3 along length',
          officialMeaning:
            'Symbolises the **obscurantism and oppression** that must be overcome through education and courage.',
        },
        {
          name: 'Slanted White Five-Pointed Star',
          hex: '#FFFFFF',
          proportionNote: 'Tilted white star inside black triangle',
          officialMeaning:
            'Represents **peace** and the **guiding light** leading the young nation forward.',
        },
      ],
      evolution: [
        {
          era: '1975',
          title: '1975 Proclamation Banner',
          summary:
            'Unfurled briefly in Dili on 28 November 1975 upon declaring independence from Portugal, just days before Indonesian forces entered the territory.',
          colors: ['#DC241F', '#FFC726', '#000000', '#FFFFFF'],
          layout: 'canton',
        },
        {
          era: '1999–2002',
          title: 'UNTAET Blue Transition Era',
          summary:
            'Following the 1999 independence referendum, the UN Transitional Administration in East Timor governed alongside local leaders while preparing the 2002 constitution.',
          colors: ['#009EDB', '#FFFFFF'],
          layout: 'emblem',
        },
        {
          era: '2002–Present',
          title: 'Restored Red–Yellow–Black–Star National Flag',
          summary:
            'Raised cleanly at midnight on 20 May 2002 in Dili as Timor-Leste officially became the first sovereign country born in the 21st century.',
          colors: ['#DC241F', '#FFC726', '#000000', '#FFFFFF'],
          layout: 'canton',
        },
      ],
      recap: [
        'Proportioned 1:2, the flag was first hoisted in November 1975 and restored on 20 May 2002.',
        'Red honours the liberation struggle, yellow recalls colonial past, black signifies overcoming darkness, and white star shines for peace.',
        'Notice the white star tilts noticeably toward the upper hoist corner rather than standing upright.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Look closely at that white star inside the black triangle—it isn't standing upright! It's tilted cleanly toward the **top-left corner**, pointing forward like a guiding compass star.",
        },
        anatomy: {
          expression: 'curious',
          text: "See the sharp two-triangle layering: a long **golden-yellow** wedge extending halfway across the flag, topped by a shorter **black** wedge stopping one-third along.",
        },
        meanings: {
          expression: 'friendly',
          text: "Rarely do national flags use **black** to mean something you're actively overcoming—in Timor-Leste's constitution, black stands for past **hardship and ignorance** overcome by the bright **white star of peace and learning**!",
        },
        evolution: {
          expression: 'surprised',
          text: "Timor-Leste kept its exact **1975 liberation design** waiting patiently for **27 years** until midnight on **20 May 2002**, when fireworks lit Dili harbour as the UN handed over sovereignty!",
        },
        recap: {
          expression: 'determined',
          text: "Let's trace fragrant **sandalwood merchants**, Portuguese centuries, and the courageous 1999 vote for freedom in Chapter 02.",
        },
      },
    },
    history: {
      intro:
        'Long prized by Asian maritime traders for fragrant **white sandalwood**, eastern Timor became a **Portuguese colony** in the 16th century, endured a **24-year Indonesian occupation (1975–1999)**, and emerged through a **UN-supervised referendum** as **Asia’s newest 21st-century nation** in **2002**.',
      ancientRoots:
        'Austronesian and Papuan seafarers settled Timor thousands of years ago, farming yams and weaving intricate patterns before Chinese, Javanese, and Makassarese merchants sailed south seeking **aromatic white sandalwood**.',
      milestones: [
        {
          period: '1515–1975',
          title: 'Portuguese Timor & Sandalwood Era',
          summary:
            'Portuguese traders and Dominican friars arrived around **1515**, gradually sharing the island with the Dutch in the west—leaving behind Portuguese language roots, Roman Catholicism, and Dili’s coastal capital.',
        },
        {
          period: '1975–1999',
          title: 'Brief 1975 Independence, Occupation & Resistance',
          summary:
            'Nine days after Fretilin declared independence on **28 November 1975**, Indonesia annexed East Timor; decades of resistance led by figures like **Xanana Gusmão**, **José Ramos-Horta**, and **Bishop Carlos Belo** culminated in a courageous **1999 UN referendum** where **78.5%** voted for independence.',
          keyFigure: 'Xanana Gusmão & José Ramos-Horta',
        },
        {
          period: '2002–Present',
          title: '21st Century’s First New Sovereign Nation',
          summary:
            'Following UN transitional administration, **Timor-Leste became fully independent on 20 May 2002**, building democratic institutions, Timor Sea energy revenues, and high-value organic coffee exports.',
        },
      ],
      modernNation:
        'Blending **Tetum** and **Portuguese** official languages with vibrant democratic elections, Timor-Leste works to diversify beyond offshore petroleum toward sustainable tourism, fisheries, and shade-grown highland coffee.',
      recap: [
        'Fragrant white sandalwood drew regional traders and Portuguese settlers to eastern Timor in the 1500s.',
        'After 24 years of Indonesian rule (1975–1999), Timorese voters overwhelmingly chose independence in a 1999 UN ballot.',
        'On 20 May 2002, Timor-Leste became the world’s first new sovereign country of the 21st century.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Why does a small Southeast Asian nation use **Portuguese** alongside local **Tetum**? Look back five centuries to **1515** when Portuguese ships anchored hunting prized **white sandalwood**.",
        },
        roots: {
          expression: 'curious',
          text: "Meanwhile, the **1996 Nobel Peace Prize** honoured two Timorese champions of peaceful self-determination—diplomat **José Ramos-Horta** and **Bishop Carlos Ximenes Belo**.",
        },
        timeline: {
          expression: 'happy',
          text: "On **30 August 1999**, over **98% of registered voters** walked proudly to polling booths despite severe intimidation—choosing **freedom** by a decisive **78.5%** margin!",
        },
        modern: {
          expression: 'friendly',
          text: "Notice the country's official name too: **Timor-Leste** joins *Timur* (meaning 'East' in Malay/Tetum) with *Leste* ('East' in Portuguese)—literally **East-East**!",
        },
        recap: {
          expression: 'determined',
          text: "Let's hike misty **Mount Ramelau** and dive into **Atauro Island's** rainbow reefs in Chapter 03.",
        },
      },
    },
    country: {
      intro:
        'Rugged, green, and tightly ringed by coral drop-offs plunging straight into deep ocean trenches, Timor-Leste packs **2,963-metre volcanic-and-limestone mountains**, karst caves, and **Coral Triangle** reefs into **14,874 km²**.',
      landscapeOverview:
        'A steep central mountain spine (**Ramelau Range**) divides the island into short, dramatic north-flowing gorges overlooking the **Wetar Strait** and wider alluvial plains along the calmer **Timor Sea** coast, rising highest at **Mount Ramelau / Tatamailau (2,963 m)**.',
      climateAndEcosystems:
        'Tropical monsoon rains turn misty mountain ridges lush emerald green—sheltering shade-grown **arabica coffee forests** and crocodiles revered culturally as **"grandfathers"** (*Lafaek*)—while offshore **Atauro** and **Jaco** reefs harbour migrating **blue whales** and vibrant sea turtles.',
      features: [
        {
          name: 'Mount Ramelau (Tatamailau)',
          category: 'Mountain',
          coords: [125.493, -8.906],
          metric: '2,963 m — highest peak on Timor Island',
          summary: 'Misty central summit sacred in Timorese tradition ("Grandfather of All") offering sunrise views over both coasts.',
        },
        {
          name: 'Atauro Island Coral Triangle Reefs',
          category: 'Island',
          coords: [125.59, -8.25],
          metric: 'Ranked among Earth’s highest reef-fish biodiversity sites',
          summary: 'Volcanic island across the Ombai-Wetar migration corridor teeming with whales, dolphins, and pristine coral walls.',
        },
        {
          name: 'Nino Konis Santana National Park & Lake Ira Lalaro',
          category: 'National Park',
          coords: [127.15, -8.44],
          metric: '~1,236 km² — Timor-Leste’s first national park',
          summary: 'Eastern tropical forests, limestone karst caves with ancient rock art, and seasonal Lake Ira Lalaro.',
        },
        {
          name: 'Jaco Island',
          category: 'Island',
          coords: [127.325, -8.427],
          metric: 'Uninhabited sacred white-sand coral island at the eastern tip',
          summary: 'Protected turtle nesting beaches and turquoise straits sacred to local Fataluku communities.',
        },
      ],
      majorCities: [
        { name: 'Dili', role: 'Northern Bay Capital, Seaport & Cristo Rei Landmark', coords: [125.5603, -8.5569] },
        { name: 'Baucau', role: 'Second-Largest City & Limestone Terrace Market Hub', coords: [126.4583, -8.4711] },
        { name: 'Maliana', role: 'Western Rice-Growing Foothills Centre', coords: [125.2197, -8.9917] },
        { name: 'Suai', role: 'Southern Timor Sea Coastal Town', coords: [125.2564, -9.3] },
      ],
      recap: [
        'Mount Ramelau (Tatamailau) rises 2,963 m across Timor-Leste’s rugged central mountain backbone.',
        'Atauro Island sits on the global Coral Triangle’s deep-water whale and reef highway.',
        'Nino Konis Santana National Park preserves eastern limestone forests, caves, and sacred Jaco Island.',
      ],
      krisCommentary: {
        intro: {
          expression: 'surprised',
          text: "Stand atop **Mount Ramelau (2,963 m)** at dawn and you can gaze **north toward Indonesian islands** and **south toward Australia's Timor Sea**—both coasts on one clear morning!",
        },
        landscape: {
          expression: 'explaining',
          text: "Notice how close deep ocean trenches hug **Dili** and **Atauro Island**—the **Ombai-Wetar Strait** plunges **over 3,000 metres deep** just kilometres offshore, creating a superhighway for migrating **blue whales and sperm whales**.",
        },
        climate: {
          expression: 'curious',
          text: "Notice why Timor-Leste uses the **US Dollar** alongside centavos coins? Upon independence in 2002, adopting a stable international currency helped steady trade while rebuilding infrastructure.",
        },
        landmarks: {
          expression: 'happy',
          text: "Looking east from Dili stands the **27-metre Cristo Rei statue** perched on Cape Fatucama—a sweeping headland framed by turquoise reefs!",
        },
        recap: {
          expression: 'determined',
          text: "Let's dive with marine scientists off **Atauro**, weave colourful **tais** textiles, and hear the legend of the **grandfather crocodile** in Chapter 04.",
        },
      },
    },
    didYouKnow: {
      intro:
        'Record-shattering coral reefs, UNESCO-listed *tais* handwoven textiles, and a national creation myth honouring crocodiles illuminate Timor-Leste.',
      items: [
        {
          category: 'Nature',
          title: 'Atauro Island Holds Some of Earth’s Richest Reef Fish Diversity',
          detail:
            'Rapid marine surveys by **Conservation International** around **Atauro Island** documented **642+ reef fish species**—averaging more species per survey site (**253**) than almost anywhere else inside the **Coral Triangle**!',
        },
        {
          category: 'Culture',
          title: 'Handwoven *Tais* Textiles Earned Urgent UNESCO Protection',
          detail:
            'Woven mainly by women on backstrap looms using naturally dyed cotton, Timor-Leste’s striped **tais** cloth marks births, weddings, and sacred *uma lulik* totemic houses—inscribed on **UNESCO’s Intangible Cultural Heritage List in 2021**.',
        },
        {
          category: 'Tradition',
          title: 'Legend Says Timor Island Was Formed by a Grateful Crocodile',
          detail:
            'Traditional Timorese folklore tells of a kind boy who rescued a stranded baby **crocodile** (*Lafaek*); when the crocodile grew old, it transformed its scaly body into the **mountainous island of Timor** so the boy and his descendants could live safely forever.',
        },
      ],
      recap: [
        'Atauro Island’s surrounding Coral Triangle reefs set global records for fish species density.',
        'UNESCO-recognized *tais* cloth weaves regional geometric motifs on backstrap looms.',
        'Timor Island’s jagged mountain spine resembles—and is celebrated as—the legendary "Grandfather Crocodile."',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Record reef biodiversity, ancient loom weaving, and a mountain-shaped crocodile legend—Chapter 04!",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Look at the **silhouette of Timor Island** on a map from above—that bumpy spine and long tail actually look remarkably like a **giant resting crocodile** (*Lafaek*)!",
        },
        discoveriesB: {
          expression: 'happy',
          text: "And if you ever visit **Dili's Tais Market**, watch weavers wrap bright crimson, black, and indigo threads—every motif tells which district (*munisípiu*) crafted the cloth!",
        },
        recap: {
          expression: 'proud',
          text: "Obrigadu barak! Asia's youngest nation is stamped warmly in MY ATLAS!",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "2002 independence pride, Atauro's rainbow Coral Triangle reefs, and woven tais—Timor-Leste is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Traditional Tais Weaving Heritage Dossier', publisher: 'UNESCO Intangible Cultural Heritage', url: 'https://ich.unesco.org/en/USL/tais-traditional-textile-01688', year: '2021' },
    { title: 'Timor-Leste Geography, History & Flag', publisher: 'Encyclopaedia Britannica', url: 'https://www.britannica.com/place/East-Timor', year: '2024' },
    { title: 'Atauro Island Marine Biodiversity Rapid Assessment', publisher: 'Conservation International', url: 'https://www.conservation.org/', year: '2023' },
  ],
};
