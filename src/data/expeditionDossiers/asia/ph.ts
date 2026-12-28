import type { CountryExpeditionDossier } from '../../../types/expedition';

export const PHILIPPINES_DOSSIER: CountryExpeditionDossier = {
  code: 'ph',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Arcing across **7,641 lush tropical islands** along the Pacific Ring of Fire between the South China Sea and the deep Philippine Trench, the Philippines blends vibrant Austronesian roots, Spanish-era stone towns, and emerald Cordilleran mountain terraces.',
    locationExplanation:
      'Anchored in insular South-Eastern Asia north of Indonesia and east of Vietnam, the archipelago groups clearly into three major geographic zones: northern **Luzon**, central **Visayas**, and southern **Mindanao**.',
    nationalHighlight:
      'The **only national flag on Earth designed to be flipped upside down specifically during declared war**, **2,000-year-old Ifugao rice terraces**, and the famous **Taal crater-lake-island-crater** define the Philippines.',
    krisA1: {
      expression: 'friendly',
      text: "Mabuhay! Welcome to the Philippines! Remember one golden rule checking this blue-over-red triangle flag: **BLUE ON TOP** strictly means peace—while flipping **RED ON TOP** officially signals a state of war!",
    },
    krisA2: {
      expression: 'explaining',
      text: "Look closely across all 7,641 islands grouped into **Luzon, Visayas, and Mindanao**—represented cleanly by those three golden stars tucked inside the white triangle!",
    },
    krisA3: {
      expression: 'curious',
      text: "Ready to see an island sitting inside a lake, inside another volcano island, inside another volcanic lake?! Let's explore all four chapters!",
    },
  },
  chapters: {
    flag: {
      intro:
        'Conceived by revolutionary leader **Emilio Aguinaldo** and hand-stitched in Hong Kong by **Marcela Mariño de Agoncillo** ahead of its **12 June 1898** proclamation in Kawit, the Philippine flag holds a unique constitutional protocol swapping top blue and red stripes during wartime.',
      adoptedDate: '12 June 1898 (reaffirmed 1946; official shades defined 1998 Flag & Heraldic Code)',
      designerOrOrigin: 'Conceived by Gen. Emilio Aguinaldo; sewn by Marcela Agoncillo, Lorenza Agoncillo & Delfina Herbosa de Natividad (1898)',
      overview:
        'In 1:2 ratio, two equal horizontal bands of royal blue (top) and scarlet red (bottom), joined at the hoist by an equilateral white triangle enclosing a golden eight-rayed sun flanked by three five-pointed gold stars.',
      symbolsAndColors: [
        {
          name: 'Royal Blue & Scarlet Red Bands',
          hex: '#0038A8',
          proportionNote: 'Blue (#0038A8) top in peacetime, Scarlet Red (#CE1126) bottom (flipped in declared war)',
          officialMeaning:
            'Royal blue stands for peace, truth, and justice; scarlet red represents patriotism, valour, and courage—intentionally inverted crimson-above-blue solely when a state of war exists.',
        },
        {
          name: 'White Equilateral Triangle',
          hex: '#FFFFFF',
          proportionNote: 'Hoist triangle framing sun and stars',
          officialMeaning:
            'Honours equality, fraternity, and the Katipunan revolutionary heritage of liberty.',
        },
        {
          name: 'Eight-Rayed Golden Sun & Three Stars',
          hex: '#FCD116',
          proportionNote: 'Sun centred inside white triangle surrounded by corner stars',
          officialMeaning:
            'The **eight primary sun rays** commemorate the **first eight provinces** placed under Spanish martial law upon the 1896 revolution (Manila, Cavite, Bulacan, Pampanga, Nueva Ecija, Tarlac, Laguna, Batangas); **three corner stars** honour **Luzon**, **Visayas** (historically Panay), and **Mindanao**.',
        },
      ],
      evolution: [
        {
          era: '1892–1897',
          title: 'Katipunan Revolutionary Crimson Banners',
          summary:
            'Led by **Andrés Bonifacio**, secret independence society *Katipunan* flew crimson-red banners carrying white **"K"** scripts and early radiant suns.',
          colors: ['#CE1126', '#FFFFFF'],
          layout: 'solid',
        },
        {
          era: '1898–1901 & 1946–Present',
          title: 'Kawit Sun-and-Three-Stars National Flag',
          summary:
            'Unfurled from Emilio Aguinaldo’s balcony on 12 June 1898, restored legally at 4 July 1946 post-WWII independence, and codified cleanly in 1998.',
          colors: ['#0038A8', '#CE1126', '#FCD116'],
          layout: 'canton',
        },
      ],
      recap: [
        'Royal blue flies on top during peace; crimson red flips on top only in declared wartime.',
        'Eight sun rays honour the first eight provinces sparking the 1896 Philippine Revolution.',
        'Three golden corner stars represent Luzon, Visayas, and Mindanao island regions.',
      ],
      krisCommentary: {
        intro: {
          expression: 'surprised',
          text: "No other national flag carries a built-in wartime distress signal quite like the Philippines! Always check **royal blue at top**: even hanging vertically down a wall, blue sits cleanly on the viewer's left during peace!",
        },
        anatomy: {
          expression: 'curious',
          text: "Count each golden sun-ray bundle: **eight thick multi-tipped rays** ringing around the centre sun, commemorating eight brave Tagalog provinces rising back in 1896!",
        },
        meanings: {
          expression: 'happy',
          text: "Remember the three corner stars too: **Luzon** (top), **Visayas/Panay** (lower left), and **Mindanao** (lower fly)!",
        },
        evolution: {
          expression: 'explaining',
          text: "Over a long diplomatic century, Marcela Agoncillo's 1898 hand-sewn Hong Kong prototype became Asia's first modern democratic republic banner!",
        },
        recap: {
          expression: 'determined',
          text: "Next stop Chapter 02—Austronesian *balangay* sailboats, Manila Galleon oceans, José Rizal, and 1986 People Power!",
        },
      },
    },
    history: {
      intro:
        'Settled over millennia by ocean-navigating Austronesian **barangay** sailboat kingdoms, unified broadly under three centuries of Spanish Pacific trade (**1565–1898**), shaped by **José Rizal’s** writings and **1898** revolution, governed under U.S. administration until **1946**, and rallied in the **1986 EDSA People Power Revolution**.',
      ancientRoots:
        'Excavated **4th–13th century *Balangay* plank-built boats** at **Butuan**, ornate golden jewellery, and maritime **Laguna Copperplate Inscription (900 CE)** prove vibrant Tagalog, Visayan, and Mindanao (**Sulu & Maguindanao**) trade ties with Srivijaya and China centuries before Magellan’s 1521 landing.',
      milestones: [
        {
          period: '1565–1898',
          title: 'Manila Galleon Crossroads & Philippine Revolution',
          summary:
            'After **Lapulapu** repelled Ferdinand Magellan at Mactan (1521), **Miguel López de Legazpi** anchored **Manila (1571)**, launching 250-year **Manila–Acapulco Galleons** linking Asian silk/porcelain across the Pacific to Mexico before **José Rizal**, **Andrés Bonifacio**, and **Emilio Aguinaldo** forged Asia’s **First Republic (1898–1899)**.',
          keyFigure: 'Lapulapu, José Rizal & Andrés Bonifacio',
        },
        {
          period: '1899–1946',
          title: 'U.S. Period, WWII Resistance & Independence',
          summary:
            'Following the Philippine–American War and brutal 1941–1945 WWII invasion (leaving Manila heavily scarred alongside brave Bataan resistance), the United States formally recognised Philippine independence on **4 July 1946** (honouring **12 June 1898** today as Independence Day).',
        },
        {
          period: '1986–Present',
          title: 'Peaceful EDSA People Power & Island Growth',
          summary:
            'In **February 1986**, millions gathered peacefully wearing yellow along Manila’s **EDSA Avenue**, ending Ferdinand Marcos’s dictatorship without civil war and installing **Corazon Aquino**; today’s service, creative, and electronics economy spans seven-thousand islands.',
          keyFigure: 'Corazon Aquino',
        },
      ],
      modernNation:
        'Powered by vibrant **BPO technology services**, maritime sailors (supplying ~25%+ of global merchant marine officers!), rice-and-coconut agriculture, and global Filipino remittances, the Philippines links East Asia directly with the Pacific.',
      recap: [
        'Ancient *balangay* sailboats and the 900 CE Laguna Copperplate reflect deep pre-Spanish maritime states.',
        '250-year Manila–Acapulco Galleon trade connected East Asia directly across the Pacific to the Americas.',
        'Millions reclaimed democracy peacefully during the historic 1986 EDSA People Power Revolution.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Why did Spanish-Asian history weave **Philippines and Mexico** together? From 1565 to 1815, huge timber **Manila Galleons** crossed the empty Pacific yearly carrying Chinese porcelain and Mindanao spices from Manila to **Acapulco**—returning laden with Mexican silver pesos!",
        },
        roots: {
          expression: 'curious',
          text: "Even local village units today keep the exact name **Barangay**—coming straight from ancient Austronesian wooden plank boats (**balangay**) carrying whole kinship clans ashore!",
        },
        timeline: {
          expression: 'surprised',
          text: "Novelist-doctor **José Rizal** spoke over **twenty languages** and wrote *Noli Me Tángere* peacefully sparking national consciousness—making his 1896 execution inside Manila's Luneta Park ignite total revolution!",
        },
        modern: {
          expression: 'happy',
          text: "In February **1986**, citizens calmly handed flowers to tank crews along **EDSA highway**—becoming a global model for nonviolent democratic restoration!",
        },
        recap: {
          expression: 'determined',
          text: "Climb stairways carved 2,000 years ago into steep misty rice mountains and inspect nested lakes in Chapter 03!",
        },
      },
    },
    country: {
      intro:
        'Sculpted violently where the **Philippine Sea tectonic plate** plunges into the **10.5-kilometre-deep Philippine Trench**, the **7,641-island** archipelago mixes volcanic cones, limestone chocolate domes, subterranean rivers, and vibrant coral triangle reefs.',
      landscapeOverview:
        'Mountainous northern **Luzon** holds mist-hung **Cordillera Central** terraced rice valleys, **Mount Pulag**, symmetrical active volcano **Mount Mayon**, and nested **Taal Crater Lake**; central **Visayas** clusters coral reef passages around Bohol’s cone-shaped **Chocolate Hills**, while lush southern **Mindanao** culminates atop **Mount Apo (2,954 m)**.',
      climateAndEcosystems:
        'Sitting dead-centre inside the **Coral Triangle**—hosting Earth’s highest marine reef diversity—warm seas nurse **thresher sharks**, sea turtles, and **whale sharks** near Donsol while tropical forests shelter endangered **Philippine eagles** (*Pithecophaga jefferyi*) and tiny nocturnal **tarsiers**.',
      features: [
        {
          name: 'Rice Terraces of the Philippine Cordilleras',
          category: 'Landmark',
          coords: [121.055, 16.926],
          metric: 'UNESCO ~2,000-year hand-carved Ifugao mud-and-stone staircases',
          summary: 'Towering emerald highland rice-paddy steps fed organically by communal cloud-forest bamboo pipes.',
        },
        {
          name: 'Puerto Princesa Subterranean River (Palawan)',
          category: 'National Park',
          coords: [118.926, 10.167],
          metric: 'UNESCO 8.2-km navigable underground limestone river cavern',
          summary: 'Dramatic karst mountain marble cavern emptying navigable turquoise subterranean water directly into the sea.',
        },
        {
          name: 'Mount Apo & Mindanao Highlands',
          category: 'Mountain',
          coords: [125.271, 6.987],
          metric: '2,954 m (highest peak in the Philippines)',
          summary: 'Solitary volcanic massif sheltering giant Critically Endangered Philippine Eagles above Davao.',
        },
      ],
      majorCities: [
        { name: 'Manila (Metro Manila)', role: 'Bayfront National Capital & Historic Intramuros', coords: [120.9842, 14.5995] },
        { name: 'Cebu City', role: 'Central Visayas Trade & Heritage Port', coords: [123.8854, 10.3157] },
        { name: 'Davao City', role: 'Southern Mindanao Coastal Hub Near Mt Apo', coords: [125.6128, 7.1907] },
        { name: 'Baguio', role: 'Pine-Cool Cordillera Summer Highlands City', coords: [120.5960, 16.4023] },
      ],
      recap: [
        'Official geographic surveys count 7,641 Philippine islands spanning Luzon, Visayas, and Mindanao.',
        'Cordilleran Ifugao farmers carved enduring hand-irrigated rice staircases roughly 2,000 years ago.',
        'Mount Apo (2,954 m) in Mindanao is the highest mountain across the archipelago.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Wait until you count the archipelago again: modern mapping added hundreds of tiny rocky islets lifting the Philippines from classic '7,107' cleanly up to **7,641 official islands**!",
        },
        landscape: {
          expression: 'surprised',
          text: "Glide inside **Puerto Princesa Underground River** on Palawan Island in quiet paddle boats—massive stalactite cathedrals rise overhead while freshwater subterranean currents empty directly out into salty blue ocean!",
        },
        climate: {
          expression: 'curious',
          text: "Watch **Baguio** up in Luzon highlands vs lowland Manila—driving uphill clears tropical humidity cleanly into cool pine-scented mountain clouds!",
        },
        landmarks: {
          expression: 'happy',
          text: "Out in **Albay**, **Mount Mayon** sweeps upward in near-geometrical cone symmetry—famous worldwide alongside Bohol's **1,268 grass-covered limestone Chocolate Hills**!",
        },
        recap: {
          expression: 'determined',
          text: "Explore nested volcano lakes, ancient rice engineering, and tiny thumb-sized primates in Chapter 04!",
        },
      },
    },
    didYouKnow: {
      intro:
        'A three-level nested volcano lake puzzle south of Manila, a roaring Coral Triangle marine capital, and iconic Filipino *jeepneys* celebrate the archipelago.',
      items: [
        {
          category: 'Geography',
          title: 'Taal Volcano Features a Tiny Lake Inside a Volcano Island Inside a Caldera Lake',
          detail:
            'Barely 60 km south of Manila, **Taal Lake** sits inside a giant prehistoric caldera; rising from its middle is **Volcano Island**, whose main crater holds serene **Crater Lake**—with rocky pinnacle **Vulcan Point** peeking cleanly out inside that nested crater water!',
        },
        {
          category: 'Nature',
          title: 'The Philippines Forms the Apex of Earth’s Marine Biodiversity ("Coral Triangle")',
          detail:
            'Surrounded by warm currents around **Tubbataha Reefs** (UNESCO) and **Verde Island Passage**, scientists record **over 500 coral species and 2,000+ reef fish species**—making Philippine waters one of the richest marine ecosystems per square kilometre on Earth.',
        },
        {
          category: 'Culture',
          title: 'Hand-Crafted Colorful *Jeepneys* & *Tarsiers* Became Beloved National Icons',
          detail:
            'Following WWII, Filipino mechanics ingeniously stretched surplus US military Jeeps into dazzling chrome-and-painted **Jeepney** community buses—while lush Bohol preserves the saucer-eyed **Philippine tarsier**, one of the world’s tiniest primates fitting neatly inside a palm.',
        },
      ],
      recap: [
        'Taal south of Manila preserves one of geography’s neatest nested island-in-a-lake-in-an-island structures.',
        'Tubbataha and Verde Island Passage anchor the marine Coral Triangle’s dense reef biodiversity.',
        'Colorful hand-decorated jeepneys converted surplus post-WWII utility vehicles into beloved public transit art.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Russian-doll crater lakes, Coral Triangle rainbows underwater, and gleaming chrome jeepneys—Chapter 04!",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Keep track carefully around **Taal**: an islet (Vulcan Point) inside Crater Lake, atop Volcano Island, floating inside Taal Caldera Lake, sitting cleanly on **Luzon Island**—mind-bending geography!",
        },
        discoveriesB: {
          expression: 'happy',
          text: "Spot a tiny fuzzy **Philippine tarsier** clinging quietly to Bohol bamboo—its big unblinking eyes actually measure heavier individually than its own little brain!",
        },
        recap: {
          expression: 'proud',
          text: "Maraming salamat! The Philippines is stamped in MY ATLAS! Ready to sail straight southwest to city-state Singapore?",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "7,641 tropical islands, 2,000-year Cordillera terraces, and reversible blue-red flag protocol—Philippines is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Rice Terraces of the Philippine Cordilleras, Puerto Princesa & Tubbataha', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/ph', year: '2024' },
    { title: 'Flag & Heraldic Code of the Philippines (R.A. 8491)', publisher: 'Official Gazette of the Republic of the Philippines', url: 'https://www.officialgazette.gov.ph', year: '2024' },
    { title: 'Philippines Economic, Island Count & Geography Data', publisher: 'NAMRIA / World Bank / PSA', url: 'https://www.worldbank.org/en/country/philippines', year: '2023' },
  ],
};
