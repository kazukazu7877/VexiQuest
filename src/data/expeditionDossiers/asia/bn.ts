import type { CountryExpeditionDossier } from '../../../types/expedition';

export const BRUNEI_DOSSIER: CountryExpeditionDossier = {
  code: 'bn',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Tucked along **Borneo’s** emerald northern coast where **over 70% of the land** remains primary tropical rainforest, Brunei pairs golden-domed mosques with **Kampong Ayer**—a centuries-old stilt water village spanning the Brunei River.',
    locationExplanation:
      'Split into **two separate coastal enclaves** along the northern shore of **Borneo Island** in **South-Eastern Asia**, Brunei borders only the **Malaysian state of Sarawak** on land and opens north to the **South China Sea**.',
    nationalHighlight:
      'The historic **Brunei Sultanate** of Sultan Bolkiah, pristine **Ulu Temburong** rainforest canopy walkways, and **Kampong Ayer**—one of the world’s largest stilt communities—define Brunei.',
    krisA1: {
      expression: 'friendly',
      text: "Selamat datang! Welcome to Brunei Darussalam. Look closely at that **golden-yellow field** sliced diagonally by white and black—right in the middle sits a bright red crest shaped with twin upturned hands.",
    },
    krisA2: {
      expression: 'explaining',
      text: "Zoom in on northern **Borneo** on the map—notice Brunei is actually split into **two separate wedges** tucked neatly inside Malaysian Sarawak.",
    },
    krisA3: {
      expression: 'curious',
      text: "From treetop canopy bridges towering above untouched jungle to wooden neighbourhood schools built completely on river stilts, let's explore Brunei.",
    },
  },
  chapters: {
    flag: {
      intro:
        'Adopted officially on **29 September 1959** while a British protectorate and retained verbatim upon full independence in **1984**, Brunei’s **1:2** flag combines a royal **yellow field**, diagonal **white and black** stripes, and a central **red state crest**.',
      adoptedDate: '29 September 1959 (retained at independence on 1 January 1984)',
      designerOrOrigin: 'Introduced under Brunei’s 1959 Constitution by Sultan Omar Ali Saifuddien III (evolving from the 1906 yellow-diagonal banner)',
      overview:
        'A rich golden-yellow field in 1:2 proportion cut diagonally from upper hoist toward lower fly by parallel white (upper) and black (lower) bands, centred with the red Brunei crest.',
      symbolsAndColors: [
        {
          name: 'Royal Yellow Field',
          hex: '#F7E017',
          proportionNote: 'Main upper and lower triangular fields',
          officialMeaning:
            'Traditional royal colour of **Malay sultans** and Brunei’s monarchy.',
        },
        {
          name: 'White & Black Diagonal Stripes',
          hex: '#FFFFFF',
          proportionNote: 'Upper diagonal parallelogram (white, wider) over lower black stripe',
          officialMeaning:
            'Honour Brunei’s two chief historic ministers (**Pengiran Bendahara** in white and **Pengiran Pemancha** in black) who assisted the Sultan.',
        },
        {
          name: 'Black Diagonal Stripe',
          hex: '#000000',
          proportionNote: 'Narrower lower diagonal band parallel to white',
          officialMeaning:
            'Balances white to commemorate the **Pengiran Pemancha** ministerial office.',
        },
        {
          name: 'Red State Emblem',
          hex: '#CF1126',
          proportionNote: 'Centred crest spanning the diagonal divide',
          officialMeaning:
            'Pairs a **crescent** (Islam) with the Jawi motto *"Always in service with God’s guidance"*, a royal **parasol** (*payung ubor-ubor*) for monarchy, **four-feathered wings** for justice, peace, prosperity, and tranquillity, and **upturned hands** pledging government welfare.',
        },
      ],
      emblemNote:
        'Inside the red crescent reads an Arabic Jawi script motto translating to *"Always in service with God’s guidance"*, while the ribbon below declares **"Brunei Darussalam"** ("Abode of Peace").',
      evolution: [
        {
          era: '1906–1959',
          title: 'Early Protectorate Diagonal Banner',
          summary:
            'Adopted in 1906 after Brunei signed the supplementary British Residency treaty, the original banner carried the bright yellow field and white-over-black diagonal bands without the central red crest.',
          colors: ['#F7E017', '#FFFFFF', '#000000'],
          layout: 'emblem',
        },
        {
          era: '1959–Present',
          title: 'Constitutional & Independent National Flag',
          summary:
            'Upon adopting its 1959 written constitution, Brunei added the intricate crimson national crest at centre, keeping the exact flag when regaining full sovereignty in 1984.',
          colors: ['#F7E017', '#FFFFFF', '#000000', '#CF1126'],
          layout: 'emblem',
        },
      ],
      recap: [
        'Yellow represents Brunei’s monarchy; diagonal white and black stripes honour two chief royal ministers.',
        'The central crimson crest combines a royal parasol, four-feathered justice wings, a Jawi motto crescent, and supportive hands.',
        'Adopted with the 1959 constitution and kept unchanged at independence in 1984.',
      ],
      krisCommentary: {
        intro: {
          expression: 'curious',
          text: "Why do white and black slice **diagonally** instead of straight across? Those two slanted stripes honour Brunei's two historic prime ministers (*wazirs*) supporting the Sultan.",
        },
        anatomy: {
          expression: 'explaining',
          text: "Spot every tiny piece inside that red emblem: a **royal fringed umbrella**, two **open hands**, four **feathers**, and a **crescent moon** cradling golden-style Jawi calligraphy.",
        },
        meanings: {
          expression: 'happy',
          text: "Even **yellow** carries deep tradition across Southeast Asia—for centuries, bright saffron-yellow silk belonged exclusively to Malay royal courts.",
        },
        evolution: {
          expression: 'surprised',
          text: "Between 1906 and 1959, Brunei flew almost the exact same yellow-white-black diagonal flag completely blank in the middle before adding the red emblem in **1959**.",
        },
        recap: {
          expression: 'determined',
          text: "Crest decoded. Next stop Chapter 02—Brunei's sixteenth-century maritime empire across Borneo and the Philippines.",
        },
      },
    },
    history: {
      intro:
        'Reaching a Golden Age during the **fifteenth and sixteenth centuries** under **Sultan Bolkiah**, when the **Brunei Sultanate** held sway across coastal Borneo and parts of the Philippines, Brunei survived nineteenth-century contraction as a British protectorate before regaining independence in **1984**.',
      ancientRoots:
        'Chinese Tang and Song chronicles recorded thriving camphor, spices, and hornbill-ivory trade with **"Po-ni"** along Brunei Bay; by the fourteenth century, the Sultanate embraced Islam and forged close maritime ties across Southeast Asia.',
      milestones: [
        {
          period: '1485–1524',
          title: 'Golden Age of Sultan Bolkiah',
          summary:
            'Under **Sultan Bolkiah** (the "Singing Admiral"), Brunei’s fleet projected influence around coastal Borneo, **Sulu**, and **Manila Bay**—recorded in awe by Antonio Pigafetta when Magellan’s surviving ships anchored off Brunei in **1521**.',
          keyFigure: 'Sultan Bolkiah',
        },
        {
          period: '1888–1929',
          title: 'British Protectorate & Seria Oil Discovery',
          summary:
            'After ceding Sarawak and Sabah regions to James Brooke and British companies during the 1800s, Brunei became a British protectorate in **1888**; the **1929 oil strike at Seria** later funded modern infrastructure and welfare.',
        },
        {
          period: '1984–Present',
          title: 'Full Independence & Rain-Forest Conservation',
          summary:
            'Becoming fully independent on **1 January 1984** under **Sultan Hassanal Bolkiah**—one of the world’s longest-reigning monarchs—Brunei provides tax-free healthcare and education while joining ASEAN and protecting primary Borneo jungles.',
          keyFigure: 'Sultan Hassanal Bolkiah',
        },
      ],
      modernNation:
        'An oil-and-gas-backed Islamic Malay monarchy (**Melayu Islam Beraja**) investing in clean rainforest preservation, eco-tourism in Temburong, and ASEAN diplomacy.',
      recap: [
        'Under **Sultan Bolkiah** (c. 1500), Brunei commanded a major maritime empire spanning Borneo and Luzon ports.',
        'The **1929 Seria oil strike** transformed Brunei’s finances during its British-protected era.',
        'Independent since **1984**, Brunei retains intact tropical rainforests alongside high living standards.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "When Magellan's expedition sailed into Brunei Bay in **1521**, Italian chronicler Antonio Pigafetta described elephants draped in silk and a bustling water city of **25,000 wooden houses**.",
        },
        roots: {
          expression: 'curious',
          text: "Fun word trail: early European explorers liked the sound of **Brunei** so much they gradually stretched the name across the entire island—giving us the English word **Borneo**.",
        },
        timeline: {
          expression: 'surprised',
          text: "Because **1929 oil discoveries** in **Seria** brought immense wealth without requiring clear-cutting timber, Brunei avoided the massive deforestation seen on neighbouring parts of Borneo.",
        },
        modern: {
          expression: 'happy',
          text: "Today, the iconic **Sultan Omar Ali Saifuddien Bridge** (opened 2020) links Brunei's two separated coastal halves right across **30 kilometres** of Brunei Bay.",
        },
        recap: {
          expression: 'determined',
          text: "History stamped. Ready to climb 50-metre rainforest canopy bridges in Chapter 03?",
        },
      },
    },
    country: {
      intro:
        'Split into a western lowland enclave (**Brunei–Muara, Tutong, Belait**) and a wild forested eastern enclave (**Temburong**), Brunei preserves some of **Southeast Asia’s healthiest untouched dipterocarp rainforests**.',
      landscapeOverview:
        'Coastal peat swamps and sandy South China Sea beaches climb inland toward rolling jungle ridges and **Temburong’s** steep granite highlands, peaking at **Bukit Pagon (1,850 m)** along the Sarawak frontier.',
      climateAndEcosystems:
        'Equatorial warmth and year-round monsoon showers sustain **70%+ intact forest cover**, harbouring **proboscis monkeys**, **Bornean clouded leopards**, **helmeted hornbills**, and towering 60-metre **tualang** canopy trees.',
      features: [
        {
          name: 'Ulu Temburong National Park',
          category: 'National Park',
          coords: [115.1667, 4.5500],
          metric: '~50,000 hectares of protected primary Borneo rainforest',
          summary: 'Roadless pristine jungle reached by longboat, featuring soaring treetop steel canopy walkways.',
        },
        {
          name: 'Kampong Ayer & Brunei River',
          category: 'Landmark',
          coords: [114.9425, 4.8825],
          metric: 'Historic stilt village of interconnected wooden walkways',
          summary: 'Centuries-old water settlement with stilt mosques, schools, clinics, and water taxis.',
        },
        {
          name: 'Bukit Pagon',
          category: 'Mountain',
          coords: [115.3244, 4.3036],
          metric: '1,850 m — Brunei’s highest mountain',
          summary: 'Moss-draped sandstone summit rising along the remote southeastern Temburong border.',
        },
      ],
      majorCities: [
        { name: 'Bandar Seri Begawan', role: 'Brunei River Capital & Mosque Skyline', coords: [114.9481, 4.9031] },
        { name: 'Kuala Belait', role: 'Western Border Port at Belait River Mouth', coords: [114.1919, 4.5836] },
        { name: 'Seria', role: '1929 Oil-Heritage Coastal Town', coords: [114.3247, 4.6064] },
        { name: 'Tutong', role: 'Central Riverine & White-Sand Coastal Town', coords: [114.6492, 4.8028] },
      ],
      recap: [
        'Brunei is divided into **western lowlands** and mountainous **Temburong** in the east.',
        'Over **70% of the nation remains forested**, highlighted by **Ulu Temburong National Park**.',
        '**Kampong Ayer** sits directly over the Brunei River opposite Bandar Seri Begawan’s golden domes.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Look at the map again: the **Temburong** eastern half was completely cut off by land until the sleek 30-km cross-bay bridge opened in **2020**.",
        },
        landscape: {
          expression: 'surprised',
          text: "Inside **Ulu Temburong National Park**, visitors hike up a hillside and climb **five-storey metal towers** right up into the emerald **rainforest canopy**—watching hornbills glide right at eye level.",
        },
        climate: {
          expression: 'curious',
          text: "Right at sunrise along the Brunei River mangroves, look into the branches for **proboscis monkeys**—famous for their huge, comical long noses and belly-flop river swims.",
        },
        landmarks: {
          expression: 'happy',
          text: "Golden-domed **Sultan Omar Ali Saifuddien Mosque** reflects cleanly in an artificial lagoon right beside a concrete replica of a sixteenth-century **royal barge**.",
        },
        recap: {
          expression: 'determined',
          text: "Forest canopy checked. Let's boat through the 'Venice of the East' and explore royal museum treasures in Chapter 04.",
        },
      },
    },
    didYouKnow: {
      intro:
        'A **thousand-year-old stilt water city**, **Heart of Borneo** intact rainforest conservation, and **zero-tax welfare** fuelled by coastal energy reveal Brunei’s unique character.',
      items: [
        {
          category: 'Architecture',
          title: 'Kampong Ayer Is Often Called the "Venice of the East"',
          detail:
            'Spanning clusters of timber houses linked by **tens of kilometres of wooden boardwalks** over the Brunei River, **Kampong Ayer** has hosted thriving water communities for centuries—complete with **stilt fire stations, clinics, mosques, and primary schools**.',
        },
        {
          category: 'Nature',
          title: 'Over 70% of Brunei Remains Cloaked in Tropical Rainforest',
          detail:
            'While surrounding tropical regions lost huge forest tracts, Brunei enforces strict **anti-logging laws**—keeping over **70%** of its land green under the tri-national **Heart of Borneo** conservation initiative.',
        },
        {
          category: 'Culture',
          title: 'Brunei’s Monarch Is One of the World’s Longest-Reigning Living Royals',
          detail:
            'Ascending the throne in **1967**, **Sultan Hassanal Bolkiah** lives at **Istana Nurul Iman**—an opulent riverfront palace featuring **1,788 rooms** and a grand banquet hall welcoming tens of thousands of citizens during annual **Hari Raya** open-house festivities.',
        },
      ],
      recap: [
        '**Kampong Ayer** is one of Earth’s largest stilt settlements, complete with river-stilt schools and fire stations.',
        'Strict conservation keeps over **70% of Brunei** covered in lush Borneo rainforest.',
        'Istana Nurul Iman’s 1,788 rooms open warmly to public guests every **Hari Raya** celebration.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Floating fire engines, ancient jungle preservation, and 1,788 palace rooms welcoming neighbours for Eid sweets—Chapter 04!",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Think about going to school in **Kampong Ayer**—instead of yellow school buses, kids hop onto zippy wooden **water-taxis** (*perahu*) zipping cleanly beneath shaded stilt bridges.",
        },
        discoveriesB: {
          expression: 'happy',
          text: "And if you ever sample Bruneian food, look out for **ambuyat**—a glossy sticky dish made from interior sago palm starch, twirled gracefully with twin bamboo sticks called *chandas*.",
        },
        recap: {
          expression: 'proud',
          text: "Terima kasih! Brunei is stamped in MY ATLAS. Ready to travel west to the cradle of ancient Mesopotamia next?",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Kampong Ayer stilt schools, Ulu Temburong canopy walks, and golden sultanate banners—Brunei is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Brunei Darussalam Country Profile & Flag History', publisher: 'Encyclopaedia Britannica', url: 'https://www.britannica.com/place/Brunei', year: '2024' },
    { title: 'Heart of Borneo Conservation & Forest Cover', publisher: 'WWF Global / Brunei Forestry Department', url: 'https://wwf.panda.org/discover/knowledge_hub/where_we_work/borneo_forests/', year: '2023' },
    { title: 'Kampong Ayer Heritage & Ulu Temburong', publisher: 'Brunei Tourism / ASEAN Heritage', url: 'https://www.bruneitourism.com/', year: '2024' },
  ],
};
