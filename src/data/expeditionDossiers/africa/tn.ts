import type { CountryExpeditionDossier } from '../../../types/expedition';

export const TUNISIA_DOSSIER: CountryExpeditionDossier = {
  code: 'tn',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Crowning Africa’s northernmost Mediterranean cape at Cape Angela before unfolding southward through fragrant olive groves and Sahara salt flats, Tunisia weaves ancient Carthaginian harbours with modern constitutional history.',
    locationExplanation:
      'Tucked cleanly along the central Mediterranean shoreline facing Sicily across the Strait of Sicily, Tunisia borders Algeria to the west and Libya to the southeast.',
    nationalHighlight:
      'Ancient maritime Carthage, the Great Mosque of **Kairouan** (670 CE), and underground *troglodyte* sandstone homes of **Matmata** sit within one compact 163,610 km² republic.',
    krisA1: {
      expression: 'friendly',
      text: "Ahlan! Welcome to Tunisia! Notice how bright and clean this flag looks—nearly all crimson red with one snowy white centre disc cradling a red star and crescent!",
    },
    krisA2: {
      expression: 'explaining',
      text: "Look closely at the top tip of Tunisia on the map—Cape Angela sits closer to Europe than any other mainland point in Africa, only ~140 km from Sicily!",
    },
    krisA3: {
      expression: 'curious',
      text: "From Phoenician ships in ancient Carthage to Saharan salt flats that shimmer like mirrors, let's explore Tunisia's four chapters!",
    },
  },
  chapters: {
    flag: {
      intro:
        'Adopted originally around **1831** under Husainid ruler **Al-Husayn II ibn Mahmud** as a maritime ensign to distinguish Tunisian ships across the Mediterranean, Tunisia’s crimson banner bearing a white circle and red star-and-crescent became the modern national flag at 1956 independence.',
      adoptedDate: '3 July 1959 constitution (naval standard introduced c. 1827–1831)',
      designerOrOrigin: 'Husainid Beylik maritime ensign ordered under Al-Husayn II ibn Mahmud (~1831); subtle proportions refined in 1999 law',
      overview:
        'A rich crimson-red field in 2:3 ratio centred with a crisp white disc containing a five-pointed red star encircled by a red waxing crescent tilted cleanly toward the fly.',
      symbolsAndColors: [
        {
          name: 'Crimson Red Field',
          hex: '#E70013',
          proportionNote: 'Full rectangular ground surrounding the white disc',
          officialMeaning:
            'Historically linked to Ottoman naval crimson and symbolises the blood of citizens who defended Tunisian liberty and independence.',
        },
        {
          name: 'Central White Disc',
          hex: '#FFFFFF',
          proportionNote: 'Centred circle spanning half the flag height',
          officialMeaning:
            'Represents peace, clarity, and sunlit warmth radiating outward.',
        },
        {
          name: 'Red Crescent & Five-Pointed Star',
          hex: '#E70013',
          proportionNote: 'Inside the white circle',
          officialMeaning:
            'Emblematic of Islamic unity, the Five Pillars of Islam, and continuous Tunisian state identity since the 1830s.',
        },
      ],
      evolution: [
        {
          era: '1831–1881',
          title: 'Beylik of Tunis Naval Ensign',
          summary:
            'Adopted after the 1827 Battle of Navarino so Mediterranean mariners could immediately recognise Tunisian ships; nearly identical to today’s flag.',
          colors: ['#E70013', '#FFFFFF'],
          layout: 'emblem',
        },
        {
          era: '1881–1956',
          title: 'French Protectorate Continuity',
          summary:
            'Unlike fully annexed colonies, the Husainid Beylik preserved Tunisia’s red-and-white crescent flag locally throughout the 75-year French Protectorate.',
          colors: ['#E70013', '#FFFFFF'],
          layout: 'emblem',
        },
        {
          era: '1956–Present',
          title: 'Republic of Tunisia National Flag',
          summary:
            'Confirmed seamlessly at March 1956 independence and standardised with geometric precision in June 1999 legislation.',
          colors: ['#E70013', '#FFFFFF'],
          layout: 'emblem',
        },
      ],
      recap: [
        'Traces smoothly back to ~1831 under Al-Husayn II ibn Mahmud, making it Africa’s oldest continuously flown national design.',
        'Crimson red stands for struggle and heritage; the centred white disc frames peace.',
        'Note the key visual contrast with Turkey: Tunisia’s crescent and star sit red inside a central white circle.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Wait—don't mix up Tunisia and Turkey on flag quizzes! Turkey draws a white star-and-crescent straight on red, while Tunisia flips them red inside a bright white disc!",
        },
        anatomy: {
          expression: 'curious',
          text: "Look at the five-pointed star inside that white sun circle: Tunisian flag law carefully keeps one star point aimed neatly right into the crescent horns!",
        },
        meanings: {
          expression: 'happy',
          text: "Because Tunisia carried this emblem continually back to 1831, historians rank it right alongside Morocco and Ethiopia for enduring flag continuity in Africa!",
        },
        evolution: {
          expression: 'explaining',
          text: "A 1999 statutory update locked down exact disc diameter and crescent tilt so schools and embassies sew identical proportions everywhere!",
        },
        recap: {
          expression: 'determined',
          text: "Next stop Chapter 02—legendary Carthage harbour, Kairouan scholars, 1956 independence, and modern Tunisia!",
        },
      },
    },
    history: {
      intro:
        'From **Carthage**—Rome’s greatest Mediterranean maritime rival—to Islamic scholarly **Kairouan** and pioneer constitutional reforms in **1861** and **2011**, Tunisia punches far above its geographical size in world history.',
      ancientRoots:
        'Following **Berber** (*Amazigh*) farming societies, Phoenician navigators from Tyre founded **Carthage** (*Qart-Hadasht*, "New City") near Tunis around **814 BCE**, building double circular warships ports before Roman conquest transformed Carthage and **El Jem** into thriving North African granaries.',
      milestones: [
        {
          period: '670–1574 CE',
          title: 'Kairouan Scholarship & Hafsid Era',
          summary:
            'Founded in **670 CE**, **Kairouan** became the intellectual beacon of Maghrebi Islam, later blooming under the **Hafsid Dynasty** (1229–1574) as Tunis attracted scholars, artisans, and Mediterranean trade.',
          keyFigure: 'Queen Elyssa (Dido) & General Hannibal Barca',
        },
        {
          period: '1861–1956',
          title: 'First Arab Constitution, Protectorate & Independence',
          summary:
            'Tunisia abolished slavery in **1846** and proclaimed the Arab world’s first written constitution in **1861**; after becoming a French protectorate in 1881, **Habib Bourguiba’s** independence movement won full sovereignty on **20 March 1956**.',
          keyFigure: 'Habib Bourguiba',
        },
        {
          period: '2011–Present',
          title: 'Tunisian Revolution & Nobel Peace Heritage',
          summary:
            'In **2011**, civic protests sparked the Arab Spring and launched democratic constitutional debate, earning Tunisia’s **National Dialogue Quartet** the **2015 Nobel Peace Prize** amidst ongoing economic and political reform.',
        },
      ],
      modernNation:
        'Independent Tunisia led early regional reforms in universal public schooling, women’s personal status protections (1956), coastal tourism, olive oil exports, and electronics manufacturing.',
      recap: [
        'Phoenicians founded Carthage in 814 BCE before Roman amphitheatres like El Jem rose across fertile plains.',
        'Tunisia abolished slavery in 1846 and adopted the Arab world’s first modern constitution in 1861.',
        'Winning independence on 20 March 1956, Tunisians launched transformative civic reform in 2011.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Think of Tunisia as the central crossroads of the Mediterranean—every ship sailing east-to-west passed right by Tunis!",
        },
        roots: {
          expression: 'curious',
          text: "Wait until you inspect Carthage's ancient *Cothon* naval harbour—over 200 Carthaginian warships could shelter hidden behind a central circular island command tower!",
        },
        timeline: {
          expression: 'surprised',
          text: "Tunisia outlawed slavery cleanly back in **1846**—years before several major Atlantic powers—and drafted a formal constitution in 1861!",
        },
        modern: {
          expression: 'happy',
          text: "And at **El Jem**, a huge 35,000-seat Roman limestone Colosseum still stands remarkably complete amidst sunny olive orchards!",
        },
        recap: {
          expression: 'determined',
          text: "Head into Chapter 03 to trek from pine-covered northern capes down to dazzling white salt pans!",
        },
      },
    },
    country: {
      intro:
        'Small enough to cross north-to-south in a single day yet spanning damp cork forests, fertile **Medjerda River** valleys, central **Sahel** olive terraces, and deep **Grand Erg Oriental** dunes, Tunisia shifts climates rapidly.',
      landscapeOverview:
        'Northern spurs of the **Tell Atlas** (**Kroumirie Mountains** and **Dorsale**, rising to **Jebel ech Chambi at 1,544 m**) trap lush sea rains while eastern **Gulf of Hammamet** and **Djerba Island** flatten into golden beaches; farther south stretches shimmering salt depression **Chott el Djerid** bordering wind-carved sand dunes.',
      climateAndEcosystems:
        'Mediterranean winters soak northern oak forests—home to wild Barbary stags—whereas south of Gafsa annual rainfall plunges below 100 mm, dotted with spring-fed **Douz** and **Tozeur** date palm oases.',
      features: [
        {
          name: 'Chott el Djerid Salt Lake',
          category: 'Lake',
          coords: [8.42, 33.7],
          metric: '~7,000 km² seasonal salt pan (largest in the Sahara)',
          summary: 'Crusted pink-white salt plain famous for shimmering desert mirages and raised causeway roads.',
        },
        {
          name: 'Jebel ech Chambi',
          category: 'Mountain',
          coords: [8.68, 35.2],
          metric: '1,544 m (highest summit in Tunisia)',
          summary: 'Pine-clad Atlas limestone ridge guarding Tunisia’s western border near Kasserine.',
        },
        {
          name: 'Amphitheatre of El Jem',
          category: 'Landmark',
          coords: [10.7069, 35.2964],
          metric: 'UNESCO 3rd-century ~35,000-seat Roman stone arena',
          summary: 'North Africa’s grandest standing Roman monument soaring above central steppe plains.',
        },
      ],
      majorCities: [
        { name: 'Tunis', role: 'Mediterranean Capital & UNESCO Medina', coords: [10.1815, 36.8065] },
        { name: 'Sfax', role: 'Southern Olive-Oil & Maritime Hub', coords: [10.7600, 34.7406] },
        { name: 'Sousse', role: 'Sahel Port & Medieval Ribat Fortress', coords: [10.6369, 35.8256] },
        { name: 'Kairouan', role: 'Historic Inland Scholarly Oasis', coords: [10.0963, 35.6781] },
      ],
      recap: [
        'Tunisia narrows smoothly from rainy Mediterranean Tell hills down into arid Sahara salt basins.',
        'Jebel ech Chambi (1,544 m) crowns the Dorsale range while Chott el Djerid forms the Sahara’s widest salt pan.',
        'Cape Angela marks the northernmost continental tip of Africa.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "On a globe, Tunisia looks compact—yet driving south takes you from rainy pine ridges past millions of silvery olive trees straight onto dazzling white salt flats!",
        },
        landscape: {
          expression: 'surprised',
          text: "Crossing **Chott el Djerid** feels surreal: baked white salt crusts crunch like frozen snow under bright Sahara sun, creating floating desert mirages!",
        },
        climate: {
          expression: 'curious',
          text: "Millions of drought-hardy *Chemlali* olive trees make Tunisia one of the planet's largest olive-oil producers across arid central plains!",
        },
        landmarks: {
          expression: 'happy',
          text: "Around Sousse and Monastir, ancient coastal stone *ribats* once flashed fire signals along the Mediterranean shore!",
        },
        recap: {
          expression: 'determined',
          text: "Wait until Chapter 04—let's step inside subterranean Matmata crater homes and Africa's northernmost point!",
        },
      },
    },
    didYouKnow: {
      intro:
        'Underground desert climate control, Africa’s northernmost rocky headland, and vibrant ceramic towns celebrate Tunisian ingenuity.',
      items: [
        {
          category: 'Architecture',
          title: 'Matmata Families Carved Cool Underground Courtyard Homes',
          detail:
            'To escape scorching +45 °C Sahara heat without electricity, Amazigh builders in **Matmata** excavated deep open-air vertical pits into soft sandstone, carving shady rooms straight sideways into cliff walls—so cool inside that temperatures stay mild all summer (and famous later as cinema film sets!).',
        },
        {
          category: 'Geography',
          title: 'Cape Angela Marks Mainland Africa’s True Northernmost Point',
          detail:
            'Near **Bizerte** at **37°20′49″ N**, rocky Mediterranean **Ras ben Sakka / Cape Angela** extends farther north than Algiers, Gibraltar, or Tangier—making Tunisia the northern geographic crown of the African continent.',
        },
        {
          category: 'Culture',
          title: 'Harissa & Traditional Kairouan Carpet Knotting Hold UNESCO Heritage',
          detail:
            'Sun-dried smoked red *baklouti* chilli paste **harissa**—blended with garlic, caraway, coriander, and olive oil—anchors Tunisian kitchens nationwide and earned UNESCO Intangible Cultural Heritage recognition in **2022**.',
        },
      ],
      recap: [
        'Matmata’s sunken sandstone courtyard homes keep residents naturally cool beneath blazing desert summer sun.',
        'Cape Angela near Bizerte stands as the northernmost continental point of Africa.',
        'Fiery sun-cured harissa paste holds official UNESCO Intangible Cultural Heritage status.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Hidden cool underground caves, Africa's top geographic signpost, and UNESCO's tangiest spice paste—welcome to Chapter 04!",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Stepping down an entrance tunnel into a Matmata sunken pit courtyard drops the air temperature noticeably right in mid-July!",
        },
        discoveriesB: {
          expression: 'happy',
          text: "And up near Bizerte, a bronze continent sculpture right on Cape Angela points cleanly across the waves as Africa's northern tip!",
        },
        recap: {
          expression: 'proud',
          text: "Yaatik essaha! Tunisia is stamped in MY ATLAS! Ready to sail south toward Benin's stilt villages next?",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Cape Angela, ancient Carthage, and sunken Matmata courtyards—Tunisia is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Historic Sites of Carthage, Kairouan, El Jem & Medina of Tunis', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/tn', year: '2024' },
    { title: 'Harissa Knowledge, Skills & Culinary Practices (UNESCO 2022)', publisher: 'UNESCO Intangible Cultural Heritage', url: 'https://ich.unesco.org/en/RL/harissa-knowledge-skills-and-culinary-and-social-practices-01710', year: '2022' },
    { title: 'Tunisia Country Profile & Statistics', publisher: 'World Bank / INS Tunisie', url: 'https://www.worldbank.org/en/country/tunisia', year: '2023' },
  ],
};
