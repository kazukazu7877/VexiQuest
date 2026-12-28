import type { CountryExpeditionDossier } from '../../../types/expedition';

export const SRI_LANKA_DOSSIER: CountryExpeditionDossier = {
  code: 'lk',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Known historically as **"Serendib"**—inspiring the English word *serendipity*—emerald teardrop island Sri Lanka lifts misty **Ceylon tea mountains** and 2,300-year-old ancient stone stupas directly out of warm Indian Ocean trade currents.',
    locationExplanation:
      'Floating southeast of peninsular India across the shallow **Palk Strait** and **Adam’s Bridge (Rama’s Bridge)** coral shoals in Southern Asia, Sri Lanka bridges Arabian Sea and Bay of Bengal shipping lanes.',
    nationalHighlight:
      'The world’s **first elected female Prime Minister (Sirimavo Bandaranaike, 1960)**, 5th-century sky citadel **Sigiriya**, and **8 UNESCO World Heritage Sites** compactly grace Sri Lanka.',
    krisA1: {
      expression: 'friendly',
      text: "Ayubowan and vanakkam! Welcome to Sri Lanka! Notice how proud that golden Simha lion looks clutching a gleaming sword right inside the crimson square—framed neatly beside green and saffron-orange stripes!",
    },
    krisA2: {
      expression: 'explaining',
      text: "Check Sri Lanka's double-hub layout on the map: historic seaside **Colombo** drives commerce while leafy suburb **Sri Jayawardenepura Kotte** serves as official legislative capital!",
    },
    krisA3: {
      expression: 'curious',
      text: "How did this palm-ringed island inspire the word *serendipity* AND launch the world's first democratically elected woman Prime Minister? Let's start!",
    },
  },
  chapters: {
    flag: {
      intro:
        'Rooted in the historic crimson **Royal Kandyan Banner** of the last Kingdom of Kandy, Sri Lanka’s **Lion Flag** added green and saffron hoist bands in **1951** and four **sacred *Bo* leaves** in **1972** to embrace every island community.',
      adoptedDate: '22 May 1972 (1978 Constitutional confirmation; Lion & stripes design from 1951)',
      designerOrOrigin: 'Evolved from the 1815 Royal Banner of the Kingdom of Kandy via the 1948–1951 Flag Committee',
      overview:
        'A golden-yellow bordered rectangular banner in 1:2 ratio divided vertically at the hoist into two narrow bars (emerald green and saffron orange) and a wide crimson rectangle on the fly holding a golden walking Lion gripping a *kastane* sword flanked by four corner *bo* (pipal) leaves.',
      symbolsAndColors: [
        {
          name: 'Golden Lion & Maroon-Red Field',
          hex: '#8D153A',
          proportionNote: 'Right fly panel bearing the golden lion & *kastane* sword',
          officialMeaning:
            'Descending straight from Kandy’s royal standard, the lion (*Simha*) symbolises bravery and Sinhala heritage; maroon-crimson evokes national dignity and resilience.',
        },
        {
          name: 'Four Golden *Bo* (Pipal) Leaves',
          hex: '#FFBE29',
          proportionNote: 'Placed cleanly in all four corners of the red rectangle (added 1972)',
          officialMeaning:
            'Represent the four Buddhist **Brahma-viharas**: *Metta* (loving-kindness), *Karuna* (compassion), *Mudita* (sympathetic joy), and *Upekkha* (equanimity).',
        },
        {
          name: 'Green & Saffron-Orange Hoist Stripes',
          hex: '#00534E',
          proportionNote: 'Left vertical green (#00534E) and saffron-orange (#EB7400) bands (added 1951)',
          officialMeaning:
            'Represent Sri Lanka’s Muslim (**green**) and Tamil (**saffron/orange**) communities standing unified beside the lion within one golden border.',
        },
      ],
      evolution: [
        {
          era: 'Before 1815',
          title: 'Royal Banner of the Kingdom of Kandy',
          summary:
            'Captured by Britain in 1815 upon ceding Kandy, the historic crimson royal banner carried the sword-bearing golden lion without hoist stripes.',
          colors: ['#8D153A', '#FFBE29'],
          layout: 'emblem',
        },
        {
          era: '1951–1972',
          title: 'Dominion of Ceylon Lion & Community Stripes Flag',
          summary:
            'Following 1948 independence, Sri Lankan leaders restored the Kandy lion alongside green and saffron vertical bars recognising minority inclusivity.',
          colors: ['#00534E', '#EB7400', '#8D153A'],
          layout: 'vertical',
        },
        {
          era: '1972–Present',
          title: 'Republic Four-*Bo*-Leaf Standard',
          summary:
            'Upon becoming the Republic of Sri Lanka in 1972, rounded traditional corner spires were reshaped cleanly into four distinct *bo* tree leaves.',
          colors: ['#FFBE29', '#8D153A', '#00534E'],
          layout: 'emblem',
        },
      ],
      recap: [
        'Green and saffron-orange hoist stripes recognise Muslim and Tamil citizens alongside the maroon panel.',
        'The golden Kandy lion clutching a kastane sword is flanked by four sacred *bo* leaves signifying kindness, compassion, joy, and balance.',
        'Retained continuously in its current four-*bo*-leaf 1:2 form since 1972.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Look carefully into the corners around Sri Lanka's golden lion: those aren't ordinary spears—they are delicate golden **Bodhi (*Bo*) tree leaves** added in 1972 representing compassion and loving-kindness!",
        },
        anatomy: {
          expression: 'curious',
          text: "Notice how every detail—from the green-and-orange left columns to the sword-bearing lion—sits tightly enclosed inside one crisp continuous golden **unity border**!",
        },
        meanings: {
          expression: 'happy',
          text: "That Kandy Lion banner actually slept inside Chelsea Hospital archives in London from 1815 until independence leaders tracked it back home!",
        },
        evolution: {
          expression: 'explaining',
          text: "Adding the green and orange bars in 1951 deliberately wove multi-community representation into one visual design.",
        },
        recap: {
          expression: 'determined',
          text: "Next stop Chapter 02—2,300-year-old stupas of Anuradhapura, sky-palace Sigiriya, 1948 independence, and pioneering 1960 elections!",
        },
      },
    },
    history: {
      intro:
        'Anchored in ancient dry-zone irrigation kingdoms of **Anuradhapura** and **Polonnaruwa**, spice-port rivalry across Portuguese, Dutch, and British colonial rule (*Ceylon*), peaceful **1948 independence**, and **1960** democratic milestone before rebuilding after civil war (**1983–2009**), Sri Lanka bridges deep antiquity and modern resilience.',
      ancientRoots:
        'From the 4th century BCE onward, early **Sinhala** kings at UNESCO **Anuradhapura** built colossal white brick stupas (*Jetavanaramaya*) and stone irrigation reservoirs (*wewa*), while northern and eastern **Tamil** kingdoms including **Jaffna** nourished South Asian Hindu maritime scholarship and temple arts.',
      milestones: [
        {
          period: '1505–1948',
          title: 'Portuguese, Dutch & British *Ceylon* Spice Eras',
          summary:
            'Drawn by fragrant wild **Ceylon cinnamon**, pearls, and rubies, Portuguese (1505) and Dutch (1658) mariners held coasts until **Britain** annexed even highland **Kandy** in **1815**, introducing vast tea plantations and railways before peaceful independence on **4 February 1948**.',
          keyFigure: 'King Kashyapa I (Sigiriya) & D.S. Senanayake',
        },
        {
          period: '1960 & 1972',
          title: 'World’s First Woman Prime Minister & Republic of Sri Lanka',
          summary:
            'In **July 1960**, voters elected **Sirimavo Bandaranaike** as Prime Minister—making modern history as **Earth’s very first elected female head of government**; in **1972**, Ceylon adopted the traditional historic name **Sri Lanka** ("Resplendent Island").',
          keyFigure: 'Sirimavo Bandaranaike',
        },
        {
          period: '1983–Present',
          title: 'Civil Conflict Recovery, Education & Coastal Renewal',
          summary:
            'Following a painful 26-year civil war ending in **2009** and recovering through **2022–2024 economic reforms**, Sri Lanka maintains over **92% adult literacy**, universal free public healthcare/schooling, and vibrant sapphire, spice, apparel, and eco-tourism industries.',
        },
      ],
      modernNation:
        'Famous for fine **Ceylon black tea**, aromatic sweet cinnamon, natural star sapphires, and busy **Port of Colombo** maritime transshipment along Asia–Europe sea lanes.',
      recap: [
        'Ancient Anuradhapura and Polonnaruwa engineered vast stone reservoirs sustaining civilization for over a millennium.',
        'Sirimavo Bandaranaike made history in 1960 as the world’s first elected female Prime Minister.',
        'Renamed Sri Lanka ("Resplendent Island") in 1972 after 1948 independence, the island preserves 8 UNESCO Heritage treasures.',
      ],
      krisCommentary: {
        intro: {
          expression: 'surprised',
          text: "Check that historic 1960 record—nearly twenty years before Margaret Thatcher in Britain or Angela Merkel in Germany, Sri Lankan voters chose **Sirimavo Bandaranaike** as the planet's first elected woman Prime Minister!",
        },
        roots: {
          expression: 'curious',
          text: "Even Roman Emperor Claudius welcomed ambassadors straight from ancient Sri Lanka admiring flawless island **sapphires, pearls, and true cinnamon bark**!",
        },
        timeline: {
          expression: 'explaining',
          text: "Ancient engineers built gigantic **man-made lake tanks (*wewa*)** connected by sloped canals so gently slanted (*1 inch per mile!*) across north-central plains that water still irrigates emerald paddy fields today!",
        },
        modern: {
          expression: 'happy',
          text: "Remember capital **Sri Jayawardenepura Kotte** just inland from commercial **Colombo**—a historic 15th-century moat-fortress city serving today as Parliament's lakeside seat!",
        },
        recap: {
          expression: 'determined',
          text: "Climb misty emerald tea mountains and sheer rock citadel Sigiriya in Chapter 03!",
        },
      },
    },
    country: {
      intro:
        'Compact at **65,610 km²** yet shifting climates quickly across two alternating monsoons, Sri Lanka circles outward from steep mist-hung **Central Highlands** tea slopes down into dry north-central jungle ruins and golden palm beaches.',
      landscapeOverview:
        'Lush south-central mountains lift dramatically to misty **Pidurutalagala (2,524 m)** and sacred **Sri Pada / Adam’s Peak**, feeding radial rivers (**Mahaweli Ganga**) cascading down **Horton Plains** cliff-drops ("World’s End"); surrounding lowlands hold **Yala** leopard thorn-scrub and **Galle** coral bays.',
      climateAndEcosystems:
        'Because **two opposite monsoons** (*Yala* southwest & *Maha* northeast) swap halves each year, sunlit skies always shine on one coast while **Sinharaja** UNESCO rainforest shelters colorful endemic whistling thrushes, **Sri Lankan elephants**, and Earth’s highest density of **leopards** in **Yala National Park**.',
      features: [
        {
          name: 'Ancient Rock Fortress of Sigiriya',
          category: 'Landmark',
          coords: [80.76, 7.957],
          metric: 'UNESCO ~180-m vertical granite magma plug citadel (5th century CE)',
          summary: 'Colossal carved stone lion paws guarding sky gardens, water fountains, and frescoes atop shear red cliff.',
        },
        {
          name: 'Central Highlands (Horton Plains & Knuckles)',
          category: 'Mountain',
          coords: [80.76, 7.01],
          metric: 'Pidurutalagala 2,524 m · UNESCO biodiversity hotspot & tea valleys',
          summary: 'Cool misty cloud-forest plateaus feeding roaring cascades and lush emerald terraced tea estates.',
        },
        {
          name: 'Sinharaja Forest & Yala Leopard Sanctuaries',
          category: 'National Park',
          coords: [80.5, 6.4],
          metric: 'UNESCO primary lowland rainforest + dry-zone coastal leopard reserve',
          summary: 'Emerald endemic jungle contrasting cleanly with dry coastal elephant lagoons and gathering blue whales offshore.',
        },
      ],
      majorCities: [
        { name: 'Sri Jayawardenepura Kotte', role: 'Official Legislative Capital (Greater Colombo)', coords: [79.9187, 6.8941] },
        { name: 'Colombo', role: 'Commercial Harbour & Largest City', coords: [79.8612, 6.9271] },
        { name: 'Kandy', role: 'Central Highland Sacred Temple City', coords: [80.6337, 7.2906] },
        { name: 'Galle', role: 'Southwestern Dutch-Era Coral Fort City', coords: [80.2170, 6.0535] },
      ],
      recap: [
        'Sri Lanka’s Central Highlands peak at Pidurutalagala (2,524 m) surrounded by rolling emerald tea valleys.',
        'Two opposing monsoons bring alternating rain and sunshine cleanly to southwest and northeast shores.',
        'Sigiriya’s 5th-century sky citadel and UNESCO Sinharaja Forest crown island cultural and natural diversity.',
      ],
      krisCommentary: {
        intro: {
          expression: 'surprised',
          text: "Picture boarding a slow bright-blue scenic train climbing out of **Kandy** past mist waterfalls straight up to **Ella and Nuwara Eliya**: air drops crisply from tropical +31 °C down to sweater-chilly +15 °C tea hedges!",
        },
        landscape: {
          expression: 'curious',
          text: "Climb 1,200 stone steps past giant sculpted stone lion paws onto flat **Sigiriya Rock**: ancient builders pumped cool fountain jets gracefully skyward atop solid rock using clever gravity pressure pipes!",
        },
        climate: {
          expression: 'explaining',
          text: "No matter what month you sail around Sri Lanka, sunny clear beaches wait cleanly—southwest Dec–March, northeast May–September!",
        },
        landmarks: {
          expression: 'happy',
          text: "And right along **Mirissa** and **Trincomalee** deep submarine trenches barely 10 km offshore, majestic **blue whales** glide alongside cheerful spinner dolphin pods!",
        },
        recap: {
          expression: 'determined',
          text: "Unlock the surprising Sri Lankan folk tale that coined the word *serendipity* and visit the Anuradhapura Sacred Fig Tree in Chapter 04!",
        },
      },
    },
    didYouKnow: {
      intro:
        'A Persian fairy tale about ancient Ceylon that created a beloved English word, the world’s oldest human-planted tree with written history, and true Ceylon cinnamon shine.',
      items: [
        {
          category: 'Culture',
          title: 'Sri Lanka’s Ancient Name *Serendib* Coined the English Word "Serendipity"',
          detail:
            'In **1754**, writer Horace Walpole invented the word **"serendipity"** (finding wonderful surprises by happy accident) right after reading *The Three Princes of Serendip*—a classic Persian tale set across medieval Sri Lanka (*Serendib*).',
        },
        {
          category: 'Nature',
          title: 'Anuradhapura Protects the Oldest Human-Planted Tree With Continuous Written Records',
          detail:
            'Brought as a cutting from India’s original Bodhi tree and planted ceremonially in **288 BCE** in Anuradhapura, sacred fig tree **Jaya Sri Maha Bodhi** has been continuously tended for **over 2,300 years**—Earth’s oldest reliably documented planted tree.',
        },
        {
          category: 'Innovation',
          title: 'True "Ceylon Cinnamon" Comes From Rolling Sweet Paper-Thin Inner Tree Bark',
          detail:
            'Unlike darker thicker cassia sold widely worldwide, sweet fragrant **"True Cinnamon"** (*Cinnamomum verum*, native to Sri Lanka) is hand-peeled from young shoots into delicate layered **paper-thin quills** prized since ancient Roman times.',
        },
      ],
      recap: [
        'Horace Walpole coined "serendipity" in 1754 from a tale of *Serendib* (Sri Lanka).',
        'Planted in 288 BCE, Anuradhapura’s Jaya Sri Maha Bodhi is Earth’s oldest dated human-planted tree.',
        'Sri Lanka natively produces delicate fragrant "true cinnamon" (*Cinnamomum verum*) rolled in fine layers.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "A fairy-tale word inventor, a 2,300-year-old living planted fig tree, and the planet's true cinnamon curls—Chapter 04!",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Stand peacefully beneath golden-prop supports shading **Jaya Sri Maha Bodhi** in Anuradhapura: gardeners have watched, watered, and recorded that single living tree across **twenty-three unbroken centuries**!",
        },
        discoveriesB: {
          expression: 'happy',
          text: "Check a stick of rolled cinnamon closely next time—soft crumbly multi-layered paper curls mean authentic aromatic **Ceylon cinnamon**, not stiff single-bark cassia!",
        },
        recap: {
          expression: 'proud',
          text: "Bohoma sthuthi and nandry! Sri Lanka is stamped in MY ATLAS! Ready to sail straight across warm coral channels to Earth's flattest coral nation—Maldives?",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Sigiriya sky palace, 1960 history, and 2,300-year Bodhi wisdom—Sri Lanka is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Sacred City of Anuradhapura, Ancient City of Sigiriya, Galle & Central Highlands', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/lk', year: '2024' },
    { title: 'National Flag, Capitals & Sirimavo Bandaranaike Historical Record', publisher: 'Parliament of Sri Lanka / Britannica', url: 'https://www.worldbank.org/en/country/srilanka', year: '2023' },
    { title: 'True Ceylon Cinnamon Heritage', publisher: 'FAO / Spice Council Sri Lanka', url: 'https://www.fao.org', year: '2023' },
  ],
};
