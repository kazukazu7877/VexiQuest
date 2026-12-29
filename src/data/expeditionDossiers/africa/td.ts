import type { CountryExpeditionDossier } from '../../../types/expedition';

export const CHAD_DOSSIER: CountryExpeditionDossier = {
  code: 'td',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Spanning glowing Saharan sandstone arches, volcanic peaks above 3,400 metres, and bustling Sahelian river markets, Chad bridges North and Central Africa across a dramatic desert-to-savannah sweep.',
    locationExplanation:
      'Africa’s fifth-largest country and largest landlocked state, Chad borders Libya to the north, Sudan to the east, the Central African Republic to the south, and Cameroon, Nigeria, and Niger to the west.',
    nationalHighlight:
      'The **7-million-year-old Toumaï** hominid fossil, medieval **Kanem–Bornu** empire, UNESCO **Ennedi Massif**, and **Emi Koussi** volcano define Chad.',
    krisA1: {
      expression: 'friendly',
      text: "Marhaba and bienvenue! Welcome to Chad! Spot those three crisp vertical stripes—deep navy blue, golden yellow, and bold crimson red!",
    },
    krisA2: {
      expression: 'explaining',
      text: "Notice capital **N'Djamena** sitting right where the **Chari** and **Logone** rivers meet near the Cameroon frontier—and trace **Lake Chad** just northwest along four borders.",
    },
    krisA3: {
      expression: 'curious',
      text: "Wait until you find out why Chad's flag looks nearly identical to a European country's banner—and meet Saharan rock-pool crocodiles hidden in Ennedi canyons.",
    },
  },
  chapters: {
    flag: {
      intro:
        'Adopted on **6 November 1959** while Chad prepared for independence, the vertical tricolour blends French blue-and-red heritage with Pan-African gold and red.',
      adoptedDate: '6 November 1959',
      designerOrOrigin: 'Adopted by Chad’s legislative assembly ahead of 1960 independence',
      overview:
        'Three equal vertical bands in 2:3 ratio: indigo blue at the hoist, golden yellow in the centre, and crimson red at the fly.',
      symbolsAndColors: [
        {
          name: 'Indigo Blue Stripe',
          hex: '#002664',
          proportionNote: 'Hoist third',
          officialMeaning:
            'Represents the clear sky, hope, and the southern river waters sustaining agriculture around the Chari–Logone basin.',
        },
        {
          name: 'Golden Yellow Stripe',
          hex: '#FECB00',
          proportionNote: 'Central third',
          officialMeaning:
            'Symbolises the bright sun shining overhead and the sweeping Saharan desert sands of northern Chad.',
        },
        {
          name: 'Crimson Red Stripe',
          hex: '#C60C30',
          proportionNote: 'Fly third',
          officialMeaning:
            'Honours progress, unity, and the sacrifices made by Chadians fighting for national freedom.',
        },
      ],
      evolution: [
        {
          era: '1900–1959',
          title: 'French Equatorial Africa Tricolour',
          summary:
            'During French colonial governance within French Equatorial Africa, territorial offices flew the blue-white-red French flag.',
          colors: ['#002395', '#FFFFFF', '#ED2939'],
          layout: 'vertical',
        },
        {
          era: '1959–Present',
          title: 'Republic of Chad Tricolour',
          summary:
            'Adopted in November 1959 by replacing French white with Pan-African yellow—producing one of the world’s most famous flag twin pairs.',
          colors: ['#002664', '#FECB00', '#C60C30'],
          layout: 'vertical',
        },
      ],
      recap: [
        'Adopted on 6 November 1959 in blue, yellow, and red vertical stripes.',
        'Blue reflects sky and southern waters; yellow stands for sun and northern desert; red honours sacrifice.',
        'Shares virtually identical colours and layout with the flag of Romania.',
      ],
      krisCommentary: {
        intro: {
          expression: 'surprised',
          text: "Do a double take! Chad's **blue-yellow-red** tricolour looks almost indistinguishable from **Romania's flag**—only Chad's blue uses a slightly deeper indigo shade!",
        },
        anatomy: {
          expression: 'explaining',
          text: "Why the coincidence? Chad started from France's blue-white-red and swapped white for Pan-African yellow in 1959—right when Romania still displayed a communist coat of arms in its middle.",
        },
        meanings: {
          expression: 'happy',
          text: "When Romania removed its communist emblem in **1989**, both countries suddenly ended up flying near-twin tricolours—making them vexillology's most famous look-alikes!",
        },
        evolution: {
          expression: 'curious',
          text: "Even Chad's own stripes trace a clean map of the country's landscape: bright desert sun meeting southern water and sky.",
        },
        recap: {
          expression: 'determined',
          text: "Let's ride into Chapter 02—across the caravan trails of **Kanem–Bornu** and **Ouaddaï**, all the way to modern **N'Djamena**.",
        },
      },
    },
    history: {
      intro:
        'Crossroads of trans-Saharan camel caravans, Chad nurtured powerhouse Sahelian kingdoms like **Kanem–Bornu** and **Ouaddaï** centuries before French colonisation and independence in **1960**.',
      ancientRoots:
        'Back when the Sahara was lush green savannah ("Green Sahara"), lakeside fishers and pastoralists left vibrant rock paintings across **Ennedi** and **Tibesti**. By the 9th century CE, the **Kanem Empire** rose northeast of Lake Chad, growing into **Kanem–Bornu** as a major Islamic scholarship and trade power.',
      milestones: [
        {
          period: '16th–19th Centuries',
          title: 'Empires of Kanem–Bornu, Baguirmi & Ouaddaï',
          summary:
            'Centred around Lake Chad and eastern **Abéché**, **Kanem–Bornu**, **Baguirmi**, and the **Ouaddaï Sultanate** linked Sahelian grain and metalwork with North African Mediterranean markets.',
        },
        {
          period: '1900–1960',
          title: 'French Rule & Independence Under François Tombalbaye',
          summary:
            'Formed as a French colony after the 1900 Battle of Kousséri—and later serving as a vital 1940 Free France base under Governor **Félix Éboué**—Chad achieved independence on **11 August 1960** led by **François Tombalbaye**.',
          keyFigure: 'Félix Éboué & François Tombalbaye',
        },
        {
          period: '1990–Present',
          title: 'Oil Era, Lake Chad Cooperation & Political Transition',
          summary:
            'After decades of civil conflicts and border clashes with Libya, Chad launched oil exports via Cameroon in **2003** and today plays a central regional role around the Lake Chad Basin Commission.',
        },
      ],
      modernNation:
        'With **French** and **Arabic** as official languages alongside more than 120 local tongues, modern Chad balances livestock herding, cotton, gum arabic, and energy revenue while protecting fragile Saharan ecosystems.',
      recap: [
        'Medieval Kanem–Bornu and Ouaddaï Sultanate linked Lake Chad to trans-Saharan trade.',
        'Governor Félix Éboué rallied Chad as the first French African territory to back Free France in 1940.',
        'Chad became independent on 11 August 1960.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Picture camel caravans loaded with salt, leather, and manuscripts crossing the Sahara to **Kanem** around the 1000s CE—Lake Chad wasn't remote at all, it was a busy trade hub.",
        },
        roots: {
          expression: 'curious',
          text: "In **1940**, while France fell in Europe, Chad's Guyanese-born governor **Félix Éboué** stood up in Fort-Lamy (now N'Djamena) and declared Chad for Free France.",
        },
        timeline: {
          expression: 'surprised',
          text: "In **1973**, Fort-Lamy was renamed **N'Djamena**—from an Arabic word meaning 'place of rest'!",
        },
        modern: {
          expression: 'happy',
          text: "Today, livestock markets, gum arabic harvests, and bustling riverside ferries keep N'Djamena humming along the Chari River.",
        },
        recap: {
          expression: 'determined',
          text: "Chapter 03 is jaw-dropping—get ready for **Emi Koussi**, **Ennedi's** giant sandstone arches, and shifting **Lake Chad**.",
        },
      },
    },
    country: {
      intro:
        'Stretching nearly **1,700 kilometres** north to south, Chad passes from extreme Saharan volcanic peaks and sandstone canyons down through the Sahel into lush southern floodplains.',
      landscapeOverview:
        'Northern Chad holds the stark **Tibesti Mountains**—crowned by dormant shield volcano **Emi Koussi (3,415 m)**, highest summit in the Sahara—and the sculptured **Ennedi Massif** plateaus. Southward, vast flat basins slope toward **Lake Chad** and the fertile **Chari–Logone** wetlands.',
      climateAndEcosystems:
        'Hyper-arid desert covers the northern half, shifting into thorny Sahel scrub around N’Djamena and tropical wooded savannah in the south, where **Zakouma National Park** protects thriving herds of Kordofan giraffes, lions, and savannah elephants.',
      features: [
        {
          name: 'Ennedi Massif & Guelta d’Archei',
          category: 'Desert',
          coords: [21.774, 16.905],
          metric: 'UNESCO natural & cultural sandstone canyon landscape',
          summary: 'Towering stone arches, prehistoric rock art, and a hidden desert canyon oasis holding rare Saharan crocodiles.',
        },
        {
          name: 'Emi Koussi (Tibesti Mountains)',
          category: 'Mountain',
          coords: [18.549, 19.803],
          metric: '3,415 m (highest mountain in Chad & the Sahara)',
          summary: 'Giant volcanic caldera rising above arid northern plains with dramatic inner craters and hot springs.',
        },
        {
          name: 'Lake Chad Basin',
          category: 'Lake',
          coords: [14.3, 13.2],
          metric: 'Shallow seasonal endorheic freshwater lake shared by 4 nations',
          summary: 'Historic Sahelian wetland whose surface expands and shrinks dramatically with annual rains and climate shifts.',
        },
      ],
      majorCities: [
        { name: "N'Djamena", role: 'Chari–Logone River Capital', coords: [15.0557, 12.1348] },
        { name: 'Moundou', role: 'Southern Cotton & Brewing Hub', coords: [16.0833, 8.5667] },
        { name: 'Sarh', role: 'Southeastern Chari River City', coords: [18.3923, 9.1429] },
        { name: 'Abéché', role: 'Historic Eastern Ouaddaï Crossroads', coords: [20.8324, 13.8292] },
      ],
      recap: [
        'Chad transitions from hyper-arid Sahara in the north through the Sahel to humid southern plains.',
        'Emi Koussi (3,415 m) in the Tibesti Mountains is the Sahara’s highest summit.',
        'Ennedi Massif and seasonal Lake Chad highlight Chad’s extraordinary desert-and-water contrasts.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Think of Chad as a giant bowl tilted slightly westward: almost every river in the south—especially the **Chari**—pours straight into **Lake Chad** with no outlet to the sea.",
        },
        landscape: {
          expression: 'surprised',
          text: "Tucked deep inside the rocky canyons of **Ennedi**, **Guelta d'Archei** traps rain in permanent shaded pools—home to a tiny isolated colony of **Nile crocodiles** surviving in the middle of the Sahara!",
        },
        climate: {
          expression: 'curious',
          text: "Notice how **Lake Chad** changes shape year by year—swelling after wet summers and breaking into reed-filled marshes during drier decades.",
        },
        landmarks: {
          expression: 'happy',
          text: "Also in northern Chad lie the **Lakes of Ounianga**—eighteen brightly coloured desert lakes fed by underground fossil aquifers right beneath scorching sand dunes!",
        },
        recap: {
          expression: 'determined',
          text: "Wait until Chapter 04—we're digging into 7-million-year-old fossil history with **Toumaï** and checking out why Chad's lakes stay fresh.",
        },
      },
    },
    didYouKnow: {
      intro:
        'A world-famous 7-million-year-old hominid skull, freshwater desert lakes defying evaporation, and thriving elephant sanctuaries put Chad high on science’s map.',
      items: [
        {
          category: 'Nature',
          title: 'The 7-Million-Year-Old "Toumaï" Skull Was Discovered in Chad’s Djurab Desert',
          detail:
            'Unearthed in **2001** in northern Chad by a Franco-Chadian team including **Ahounta Djimdoumalbaye** and Michel Brunet, *Sahelanthropus tchadensis*—nicknamed **Toumaï** ("Hope of Life" in Dazaga)—ranks among the oldest known fossils on the human evolutionary tree.',
        },
        {
          category: 'Geography',
          title: 'The UNESCO Lakes of Ounianga Stay Fresh Inside the Hyper-Arid Sahara',
          detail:
            'Surrounded by orange dunes receiving almost zero rainfall, **18 interconnected desert lakes** at Ounianga survive via ancient underground water, with floating reed mats shielding Lake Yoan and sister basins from drying out.',
        },
        {
          category: 'Nature',
          title: 'Zakouma National Park Achieved One of Africa’s Great Elephant Comebacks',
          detail:
            'After severe poaching reduced Zakouma’s elephants to barely **450** in 2010, strengthened community-led protection sparked a steady recovery with hundreds of new calves born in safety.',
        },
      ],
      recap: [
        'Toumaï (*Sahelanthropus tchadensis*), ~7 million years old, was discovered in Chad’s Djurab Desert in 2001.',
        'The 18 desert Lakes of Ounianga are fed by underground fossil groundwater in the Sahara.',
        'Zakouma National Park’s elephant herds rebounded sharply thanks to local conservation efforts.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "A 7-million-year-old fossil skull, eighteen oasis lakes under scorching dunes, and roaring Zakouma wildlife—Chapter 04!",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Before **Toumaï** turned up in Chad in 2001, scientists mostly searched only East Africa's Rift Valley for early human ancestors—Chad redrew the entire map!",
        },
        discoveriesB: {
          expression: 'happy',
          text: "And watching hundreds of elephants cross **Zakouma's** floodplains at dusk—with huge flocks of red-billed quelea birds wheeling overhead—is pure wildlife magic.",
        },
        recap: {
          expression: 'proud',
          text: "Shukran! Chad is stamped in MY ATLAS! Ready to trade Saharan dunes for spicy Indian Ocean volcanoes in **Comoros**?",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Ennedi sandstone arches, Toumaï's desert discovery, and towering Emi Koussi—Chad is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Ennedi Massif & Lakes of Ounianga', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/td', year: '2024' },
    { title: 'Chad Country Overview & Economic Data', publisher: 'World Bank', url: 'https://www.worldbank.org/en/country/chad', year: '2023' },
    { title: 'Sahelanthropus tchadensis (Toumaï) Fossil Profile', publisher: 'Smithsonian National Museum of Natural History', url: 'https://humanorigins.si.edu/evidence/human-fossils/species/sahelanthropus-tchadensis', year: '2024' },
  ],
};
