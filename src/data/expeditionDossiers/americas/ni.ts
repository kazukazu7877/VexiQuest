import type { CountryExpeditionDossier } from '../../../types/expedition';

export const NICARAGUA_DOSSIER: CountryExpeditionDossier = {
  code: 'ni',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Stretching across the widest section of the Central American isthmus between the Pacific Ocean and the Caribbean Sea, Nicaragua is a land of smouldering volcanic cones, vast freshwater lakes, and deep poetic tradition.',
    locationExplanation:
      'Bordered by Honduras to the north and Costa Rica to the south, Nicaragua spans Pacific volcanic lowlands, cool central coffee highlands, and the lush Mosquito Coast along the Caribbean.',
    nationalHighlight:
      'Home to **Lake Nicaragua (Cocibolca)**—Central America’s largest freshwater lake, dotted with twin-volcano Ometepe Island and inhabited by rare freshwater bull sharks—alongside a flag whose coat of arms carries one of the very few **rainbows** with a purple band on Earth.',
    krisA1: {
      expression: 'friendly',
      text: "Hola, travellers! Welcome to Nicaragua. You can call me Mr. Kris, and if you zoom in on that crisp blue-and-white flag, you'll spot a tiny rainbow tucked inside a golden triangle.",
    },
    krisA2: {
      expression: 'explaining',
      text: "Follow the volcanic chain down the Pacific side and you'll reach Lake Nicaragua—a freshwater inland sea large enough to hold an entire twin-volcano island.",
    },
    krisA3: {
      expression: 'curious',
      text: "Sharks swimming in fresh water, ruined 16th-century León Viejo, and the birthplace of Spanish modernism's greatest poet—ready to explore all four chapters?",
    },
  },
  chapters: {
    flag: {
      intro:
        'Inspired by the **1823 United Provinces of Central America** banner, Nicaragua’s blue-white-blue horizontal triband was adopted on **4 September 1908** and legally codified in **1971** with its detailed central coat of arms.',
      adoptedDate: '4 September 1908 (codified 27 August 1971; 1823 Central American roots)',
      designerOrOrigin: 'United Provinces of Central America tradition (1823), refined by national decree in 1908',
      overview:
        'Three equal horizontal stripes—cobalt blue, white, cobalt blue—in a **3:5** ratio, centring the national coat of arms: an equilateral triangle enclosing five green volcanoes rising between two oceans beneath a Phrygian cap and a seven-colour rainbow.',
      symbolsAndColors: [
        {
          name: 'Cobalt Blue Stripes',
          hex: '#0067C6',
          proportionNote: 'Top and bottom horizontal thirds',
          officialMeaning:
            'Represents the **Pacific Ocean** and the **Caribbean Sea** flanking Nicaragua, as well as justice and loyalty.',
        },
        {
          name: 'Central White Stripe',
          hex: '#FFFFFF',
          proportionNote: 'Middle horizontal third',
          officialMeaning:
            'Stands for the **land** bridging both oceans, together with peace, integrity, and national purity.',
        },
        {
          name: 'Rainbow Violet Band (Coat of Arms)',
          hex: '#7B2CBF',
          proportionNote: 'Inner arc of the central rainbow',
          officialMeaning:
            'The rainbow symbolises **peace and future hope**; because its spectrum explicitly includes violet/purple, Nicaragua’s flag is one of the rarest national flags on Earth to feature purple.',
        },
      ],
      emblemNote:
        'The golden-bordered **equilateral triangle** signifies equality; **five volcanoes** honour the five original Central American federation states; the red **Phrygian cap** represents liberty.',
      evolution: [
        {
          era: '1823–1854',
          title: 'United Provinces of Central America Triband',
          summary:
            'Blue-white-blue horizontal stripes introduced when Central America declared independence from Spain and Mexico.',
          colors: ['#0067C6', '#FFFFFF'],
          layout: 'horizontal',
        },
        {
          era: '1854–1908',
          title: '19th-Century Republic Variants',
          summary:
            'Several short-lived horizontal designs—including white-yellow-scarlet and blue-white bands—reflected shifting political eras.',
          colors: ['#FFFFFF', '#FCD116', '#CE1126'],
          layout: 'horizontal',
        },
        {
          era: '1908–Present',
          title: 'Modern Blue–White–Blue National Flag',
          summary:
            'Restored the classic Central American triband in 1908, updating the central coat of arms slightly by law in 1971.',
          colors: ['#0067C6', '#FFFFFF', '#7B2CBF'],
          layout: 'horizontal',
        },
      ],
      recap: [
        'Adopted in 1908 (codified 1971) in a 3:5 ratio echoing the 1823 Central American federation.',
        'Blue stripes represent the Pacific and Caribbean; white stands for peace and the isthmus.',
        'Its central rainbow makes Nicaragua one of the very few national flags containing purple.',
      ],
      krisCommentary: {
        intro: {
          expression: 'curious',
          text: "Why do Nicaragua, El Salvador, and Honduras all share blue-white-blue stripes? They were once united neighbours in the 1823 Central American federation.",
        },
        anatomy: {
          expression: 'surprised',
          text: "Grab a magnifying glass for that central coat of arms—Nicaragua's rainbow includes a real violet band, making it one of the rarest flags on Earth to carry purple.",
        },
        meanings: {
          expression: 'explaining',
          text: "Inside the triangle of equality, five green volcanoes stand shoulder to shoulder between two seas, topped by a red Phrygian cap of liberty.",
        },
        evolution: {
          expression: 'happy',
          text: "After experimenting with yellow and scarlet stripes in the 1850s, Nicaragua returned to its heritage blue and white in 1908.",
        },
        recap: {
          expression: 'determined',
          text: "Flag decoded. Next up in Chapter 02: ancient footprints, colonial León, and poet Rubén Darío.",
        },
      },
    },
    history: {
      intro:
        'From ancient lakeside settlements preserved beneath volcanic ash to Spanish colonial cities, **1821** independence, and 20th-century struggles, Nicaragua’s story is closely bound to its volcanoes and strategic waterways.',
      ancientRoots:
        'Indigenous **Chorotega**, **Nicarao**, and **Miskito** communities farmed maize, cacao, and cotton across the fertile volcanic plains and Caribbean rivers long before European arrival; the 2,100-year-old **Footprints of Acahualinca** in Managua preserve early inhabitants walking toward Lake Managua.',
      milestones: [
        {
          period: '1524–1821',
          title: 'Spanish Colonisation, León Viejo & Granada',
          summary:
            'Spanish conquistadors founded **León Viejo** and **Granada** in **1524**. After a 1610 eruption of Momotombo volcano damaged León Viejo, citizens relocated the city—leaving its original ruins buried until 1967.',
          keyFigure: 'Francisco Hernández de Córdoba',
        },
        {
          period: '1821–1916',
          title: 'Independence & Rubén Darío’s Literary Revolution',
          summary:
            'Nicaragua gained independence from Spain in **1821** and became a sovereign republic in **1838**. Later, León-born poet **Rubén Darío** reshaped Spanish-language literature worldwide through *Modernismo*.',
          keyFigure: 'Rubén Darío',
        },
        {
          period: '1927–1990',
          title: 'Sandino, the 1979 Revolution & Democratic Transition',
          summary:
            'General **Augusto César Sandino** led resistance against U.S. intervention (1927–1933). Following decades of Somoza family rule, the **1979 Sandinista Revolution** reshaped the state before multi-party elections in **1990**.',
          keyFigure: 'Augusto César Sandino & Violeta Barrios de Chamorro',
        },
      ],
      modernNation:
        'Modern Nicaragua blends agriculture—coffee, cacao, beef, and sugar—with textiles, ecotourism around its volcanoes, and geothermal renewable power.',
      recap: [
        'Indigenous Chorotega, Nicarao, and Miskito peoples shaped the land long before 1524.',
        'León Viejo (1524) was buried by Momotombo ash in 1610 and survives as a UNESCO site.',
        'Nicaraguan poet Rubén Darío transformed modern Spanish-language poetry.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Even Nicaragua's name comes from Nicarao, an Indigenous chief who met Spanish explorers beside the great freshwater lake in the 1520s.",
        },
        roots: {
          expression: 'surprised',
          text: "In Managua, ancient human footprints pressed into wet volcanic mud over 2,000 years ago are still crystal clear today.",
        },
        timeline: {
          expression: 'proud',
          text: "If you love poetry, remember Rubén Darío—his 1888 book 'Azul' sparked the Modernismo movement across the entire Spanish-speaking world.",
        },
        modern: {
          expression: 'happy',
          text: "Today, Nicaragua taps heat straight from its own volcanic chain to generate clean geothermal electricity.",
        },
        recap: {
          expression: 'determined',
          text: "Time for Chapter 03—let's sail across Lake Cocibolca and hike into the Bosawás rainforest.",
        },
      },
    },
    country: {
      intro:
        'Nicaragua’s geography divides cleanly into three distinct worlds: the **Pacific volcanic corridor**, the cool **central highlands**, and the sweeping **Caribbean lowlands**.',
      landscapeOverview:
        'Along the western **Maribios** and volcanic chain, cones such as **Concepción**, **Momotombo**, and **Masaya** overlook the vast **Nicaraguan Depression**, which holds **Lake Managua (Xolotlán)** and **Lake Nicaragua (Cocibolca)** draining to the Caribbean via the **San Juan River**. Eastward, rugged pine and cloud-forest mountains slope into the vast **Mosquito Coast** wetlands and the **Corn Islands**.',
      climateAndEcosystems:
        'Tropical warmth prevails year-round, with a distinct dry season (*verano*) along the Pacific from December to April and heavy rain feeding the **Bosawás Biosphere Reserve**—the largest rainforest north of the Amazon.',
      features: [
        {
          name: 'Lake Nicaragua (Cocibolca) & Ometepe Island',
          category: 'Lake',
          coords: [-85.5833, 11.5],
          metric: '8,264 km² (largest lake in Central America)',
          summary: 'A freshwater inland sea containing volcanic Ometepe Island, formed by twin cones Concepción and Maderas.',
        },
        {
          name: 'Masaya Volcano National Park',
          category: 'National Park',
          coords: [-86.1611, 11.9844],
          metric: '635 m active caldera',
          summary: 'One of the world’s few volcanoes where visitors can peer directly into a glowing, bubbling lava lake.',
        },
        {
          name: 'Bosawás Biosphere Reserve',
          category: 'National Park',
          coords: [-85.15, 14.0],
          metric: '~20,000 km² cloud & lowland rainforest',
          summary: 'Central America’s largest protected forest, sheltering jaguars, harpy eagles, and Indigenous Mayangna and Miskito communities.',
        },
        {
          name: 'Corn Islands (Islas del Maíz)',
          category: 'Island',
          coords: [-83.0417, 12.175],
          metric: 'Twin Caribbean coral islands',
          summary: 'Turquoise reefs and coconut palms 70 km off Nicaragua’s Caribbean Mosquito Coast.',
        },
      ],
      majorCities: [
        { name: 'Managua', role: 'Lakeside National Capital', coords: [-86.2362, 12.115] },
        { name: 'León', role: 'Historic University & UNESCO Cathedral City', coords: [-86.878, 12.4379] },
        { name: 'Granada', role: 'Colonial Lakeshore City (1524)', coords: [-85.956, 11.9344] },
        { name: 'Bluefields', role: 'Main Caribbean Coast Port', coords: [-83.7635, 12.0137] },
      ],
      recap: [
        'Lake Nicaragua (Cocibolca) is Central America’s largest lake and holds twin-volcano Ometepe Island.',
        'The Maribios volcanic chain includes active Masaya and towering Momotombo.',
        'Bosawás forms part of the largest tropical rainforest corridor north of the Amazon.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Picture a giant diagonal trough slicing across western Nicaragua, holding two huge lakes lined by smoking volcanic cones.",
        },
        landscape: {
          expression: 'curious',
          text: "On Ometepe Island right in the middle of Lake Nicaragua, two volcanoes rise side by side—active Concepción and cloud-forested Maderas.",
        },
        climate: {
          expression: 'happy',
          text: "Cross to the Caribbean side and the landscape turns into lush lowland rainforest, coral cays, and English-creole coastal towns like Bluefields.",
        },
        landmarks: {
          expression: 'surprised',
          text: "At Masaya Volcano, you can literally drive right up to the crater rim and watch red-hot magma churning below.",
        },
        recap: {
          expression: 'proud',
          text: "Now let's dive into Chapter 04—freshwater bull sharks, volcanic sandboarding, and UNESCO cathedrals.",
        },
      },
    },
    didYouKnow: {
      intro:
        'From ocean sharks swimming in a freshwater lake to sledding down black volcanic ash, Nicaragua serves up unforgettable natural surprises.',
      items: [
        {
          category: 'Nature',
          title: 'Freshwater Bull Sharks Swim in Lake Nicaragua',
          detail:
            'Although Lake Nicaragua (*Cocibolca*) is completely fresh water, **bull sharks** (*Carcharhinus leucas*) migrate upstream from the Caribbean Sea through the **San Juan River**—adapting their kidneys to thrive far inland.',
        },
        {
          category: 'Geography',
          title: 'Volcano Boarding Down Black Basalt Ash on Cerro Negro',
          detail:
            'Born only in **1850**, **Cerro Negro** near León is Central America’s youngest volcano; adventurers hike its steep charcoal-black cone and slide down on wooden boards at speeds topping 60 km/h.',
        },
        {
          category: 'Architecture',
          title: 'León Cathedral’s Whitewashed Rooftop Domes',
          detail:
            'Built between 1747 and 1814, the **Cathedral of León** is Central America’s largest cathedral and a UNESCO World Heritage site—famous for its undulating whitewashed roof domes designed to withstand earthquakes and for housing **Rubén Darío’s** tomb.',
        },
      ],
      recap: [
        'Bull sharks travel up the San Juan River into freshwater Lake Nicaragua.',
        'Cerro Negro (born 1850) is famous for volcano boarding down black ash slopes.',
        'UNESCO-listed León Cathedral is the largest cathedral in Central America.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Sharks in a freshwater lake and sledding down an active volcano? Chapter 04 is packed with surprises.",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Scientists used to think Lake Nicaragua's sharks were landlocked forever—until tagging studies proved bull sharks actually leap the San Juan River rapids from the Caribbean.",
        },
        discoveriesB: {
          expression: 'happy',
          text: "And in León, visitors climb up onto the bright white roof of Central America's biggest cathedral for panoramic views of the Maribios volcanoes.",
        },
        recap: {
          expression: 'proud',
          text: "Nicaragua is stamped in MY ATLAS. Next stop: the twin-island federation of Saint Kitts and Nevis.",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Rainbow-crowned flag, freshwater sharks, and volcanic Ometepe—Nicaragua is stamped in MY ATLAS.",
  },
  sources: [
    { title: 'Nicaragua Country Profile & Geographical Facts', publisher: 'Encyclopædia Britannica', url: 'https://www.britannica.com/place/Nicaragua', year: '2024' },
    { title: 'Ruins of León Viejo & Cathedral of León World Heritage Listings', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org', year: '2024' },
    { title: 'Nicaragua Data & Biodiversity Overview', publisher: 'World Bank', url: 'https://www.worldbank.org/en/country/nicaragua', year: '2024' },
  ],
};
