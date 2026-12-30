import type { CountryExpeditionDossier } from '../../../types/expedition';

export const HONDURAS_DOSSIER: CountryExpeditionDossier = {
  code: 'hn',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Spanning Central America from the coral-fringed **Bay Islands** of the Caribbean Sea to lush cloud forests and a short Pacific outlet on the Gulf of Fonseca, Honduras unites ancient **Maya Copán** stone art with vast tropical wilderness.',
    locationExplanation:
      'Bordered by Guatemala to the northwest, El Salvador to the southwest, and Nicaragua to the southeast, Honduras sits at the broad heart of the Central American isthmus.',
    nationalHighlight:
      'Renowned for **Copán** Maya hieroglyphic ruins (UNESCO), the **Río Plátano Biosphere Reserve** (UNESCO "Mosquitia" rainforest), **Roatán** on the Mesoamerican Reef, and the vibrant **scarlet macaw**.',
    krisA1: {
      expression: 'friendly',
      text: "Welcome to Honduras! Notice those bright turquoise-blue stripes—updated officially in 2022—framing five stars arranged like an X for the five Central American Federation republics!",
    },
    krisA2: {
      expression: 'explaining',
      text: "Look at Honduras's broad northern Caribbean coast: offshore Bay Islands like Roatán sit right along the Mesoamerican Barrier Reef while eastern La Mosquitia holds vast untamed jungle.",
    },
    krisA3: {
      expression: 'curious',
      text: "A 2,200-step Maya hieroglyphic staircase, scarlet macaws, and cloud-forest quetzals—ready for Chapter 01?",
    },
  },
  chapters: {
    flag: {
      intro:
        'Adopted originally on **16 February 1866**—and updated in **January 2022** to its constitutionally specified **turquoise-blue** (*azul turquesa*) shade—Honduras’s 1:2 banner honours the historic **Central American Federation**.',
      adoptedDate: '16 February 1866 (turquoise shade restored 27 January 2022)',
      designerOrOrigin: 'Adapted from 1823 United Provinces of Central America triband',
      overview:
        'Three equal horizontal stripes of turquoise-blue, white, and turquoise-blue in 1:2 ratio, with five five-pointed turquoise-blue stars arranged in a quincunx (X-pattern) in the white centre.',
      symbolsAndColors: [
        {
          name: 'Turquoise-Blue Outer Stripes',
          hex: '#00BCE4',
          proportionNote: 'Top and bottom horizontal thirds',
          officialMeaning:
            'Represents the clear Honduran sky and the two oceans (Caribbean Sea and Pacific Ocean) flanking Central America.',
        },
        {
          name: 'Central White Stripe',
          hex: '#FFFFFF',
          proportionNote: 'Middle horizontal third',
          officialMeaning:
            'Symbolises peace, purity of patriotic ideals, and the Honduran land linking the two seas.',
        },
        {
          name: 'Five Turquoise-Blue Stars',
          hex: '#00BCE4',
          proportionNote: 'Arranged in an X-shaped quincunx at the centre',
          officialMeaning:
            'Commemorates the **five original states** of the Central American Federation (Honduras, Guatemala, El Salvador, Nicaragua, and Costa Rica) and the hope of regional brotherhood.',
        },
      ],
      emblemNote:
        'Although the 1866 decree specified *azul turquesa*, darker navy blue became common over decades until **January 2022**, when the Honduran government officially restored bright **turquoise-blue** across state flags.',
      evolution: [
        {
          era: '1823–1838',
          title: 'United Provinces of Central America Banner',
          summary:
            'As a founding member of the Central American Federation, Honduras flew the shared blue-white-blue horizontal flag.',
          colors: ['#00BCE4', '#FFFFFF'],
          layout: 'horizontal',
        },
        {
          era: '1866–2022',
          title: 'Five-Star Flag (Dark Cobalt Era)',
          summary:
            'Added five stars in 1866 to symbolise regional unity, though printers commonly rendered the blue in deep navy/cobalt shades.',
          colors: ['#0073CF', '#FFFFFF'],
          layout: 'horizontal',
        },
        {
          era: '2022–Present',
          title: 'Restored Turquoise-Blue Flag of Honduras',
          summary:
            'Official 2022 standardisation restored bright turquoise-blue (*azul turquesa*) stripes and five stars matching the 1949/1866 legal description.',
          colors: ['#00BCE4', '#FFFFFF'],
          layout: 'horizontal',
        },
      ],
      recap: [
        'Adopted in 1866 based on the 1823 Central American blue-white-blue triband.',
        'Five stars arranged in an X represent the five original Central American Federation republics.',
        'In January 2022, Honduras officially restored bright turquoise-blue as the national shade.',
      ],
      krisCommentary: {
        intro: {
          expression: 'surprised',
          text: "Did you catch the 2022 colour shift? Honduras switched from dark navy back to bright turquoise-blue—matching the original 19th-century law!",
        },
        anatomy: {
          expression: 'explaining',
          text: "Easy way to tell Honduras apart from Nicaragua or El Salvador: look for those five blue stars arranged in a neat X right in the middle!",
        },
        meanings: {
          expression: 'curious',
          text: "Those five stars keep alive a two-century-old dream of unity among Honduras, Guatemala, El Salvador, Nicaragua, and Costa Rica.",
        },
        evolution: {
          expression: 'explaining',
          text: "For decades, cloth factories dyed the stripes dark navy simply because turquoise dye was harder to standardise—until 2022 brought turquoise back!",
        },
        recap: {
          expression: 'determined',
          text: "Next stop Chapter 02: Classic Maya Copán, Lempira's resistance, and 1821 independence.",
        },
      },
    },
    history: {
      intro:
        'From the artistic heights of **Classic Maya Copán** and indigenous **Lenca** resistance to **1821** independence and **Francisco Morazán’s** federalist vision, Honduras carries deep Central American roots.',
      ancientRoots:
        'Western Honduras hosted **Copán**, one of the most brilliant **Classic Maya** cities (426–820 CE), celebrated for intricate three-dimensional stone stelae, astronomy, and hieroglyphic sculpture, while **Lenca**, **Pech**, **Tolupan**, and **Miskito** peoples inhabited surrounding highlands and forests.',
      milestones: [
        {
          period: '1537–1539',
          title: 'Lenca Leader Lempira & Spanish Colonisation',
          summary:
            'In the western mountains, **Lenca** chieftain **Lempira** united over 200 communities in fierce resistance against Spanish conquistadors—honoured today on Honduras’s national currency, the *lempira*.',
          keyFigure: 'Lempira (Lenca leader)',
        },
        {
          period: '1821–1842',
          title: 'Independence & Francisco Morazán’s Federation',
          summary:
            'Following independence from Spain on **15 September 1821**, Honduran statesman **Francisco Morazán** led the **Federal Republic of Central America** as President before Honduras became an independent republic in 1838.',
          keyFigure: 'General Francisco Morazán',
        },
        {
          period: '1900s–Present',
          title: 'Banana Republic Era, Constitutional Democracy & Modern Growth',
          summary:
            'Early 20th-century foreign banana companies heavily shaped northern ports and railways; since **1982**, Honduras has maintained civilian constitutional government while tackling economic and climate challenges.',
        },
      ],
      modernNation:
        'Today Honduras blends coffee and textile exports, maritime shipping at Puerto Cortés, Bay Islands reef tourism, and rich Garifuna, Lenca, and Maya heritage.',
      recap: [
        'Classic Maya Copán flourished as an artistic and astronomical powerhouse until ~820 CE.',
        'Lenca leader Lempira’s 1530s resistance is honoured on Honduras’s currency.',
        'Independence arrived on 15 September 1821, championed regionally by Francisco Morazán.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Even Honduras's currency—the *lempira*—pays daily tribute to the indigenous Lenca leader who defended the western mountains in the 1530s!",
        },
        roots: {
          expression: 'curious',
          text: "Copán's Maya sculptors carved stone so deeply that kings and gods practically step right out of the pillars.",
        },
        timeline: {
          expression: 'explaining',
          text: "General Francisco Morazán, born in Tegucigalpa, remains one of Central America's most admired champions of education and regional unity.",
        },
        modern: {
          expression: 'happy',
          text: "Highland Honduran coffee—grown on misty slopes around Marcala and Santa Bárbara—has become one of Central America's top specialty exports!",
        },
        recap: {
          expression: 'determined',
          text: "Ready for Chapter 03? Let's explore Copán's jungle ruins, Mosquitia rainforest, and Roatán's coral reef.",
        },
      },
    },
    country: {
      intro:
        'Honduras is the second-largest country in Central America—a ruggedly mountainous land bordered by the **Mesoamerican Barrier Reef** in the north and wild **La Mosquitia** wetlands in the east.',
      landscapeOverview:
        'Mountain ranges cover roughly 80% of Honduras, peaking at **Cerro Las Minas (2,870 m)** in Celaque National Park. Fertile river valleys like the **Sula Valley** around San Pedro Sula contrast with eastern **La Mosquitia**, Central America’s largest intact tropical rainforest wilderness, and the offshore **Bay Islands** (**Roatán**, **Utila**, **Guanaja**).',
      climateAndEcosystems:
        'Caribbean trade winds drench eastern jungles—home to jaguars, harpy eagles, and tapirs—while central highland valleys enjoy mild spring-like temperatures and cloud forests.',
      features: [
        {
          name: 'Maya Site of Copán',
          category: 'Landmark',
          coords: [-89.1422, 14.8400],
          metric: 'UNESCO Classic Maya city & 63-step Hieroglyphic Stairway',
          summary: 'Intricately carved limestone stelae, ballcourt, and the longest known Maya hieroglyphic text.',
        },
        {
          name: 'Río Plátano Biosphere Reserve',
          category: 'National Park',
          coords: [-84.8833, 15.4833],
          metric: 'UNESCO ~5,250 km² Mosquitia rainforest & coastal lagoons',
          summary: 'Remote mountain-to-sea rainforest sheltering indigenous Pech, Miskito, and Tawahka communities.',
        },
        {
          name: 'Roatán & Bay Islands Reef',
          category: 'Island',
          coords: [-86.5269, 16.3292],
          metric: 'Southern tip of the Mesoamerican Barrier Reef',
          summary: 'Coral-fringed islands famous for whale sharks near Utila and vibrant turquoise reef walls.',
        },
      ],
      majorCities: [
        { name: 'Tegucigalpa', role: 'Highland National Capital', coords: [-87.2068, 14.0723] },
        { name: 'San Pedro Sula', role: 'Northern Industrial & Sula Valley Hub', coords: [-88.0250, 15.5042] },
        { name: 'La Ceiba', role: 'Caribbean Port & Bay Islands Gateway', coords: [-86.7919, 15.7597] },
      ],
      recap: [
        'Mountainous terrain covers ~80% of Honduras, peaking at Cerro Las Minas (2,870 m).',
        'UNESCO-listed Río Plátano protects vast eastern Mosquitia rainforest.',
        'Bay Islands like Roatán sit on the Mesoamerican Reef while Tegucigalpa anchors the central highlands.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Notice how Honduras's two biggest cities split roles: highland Tegucigalpa is the political capital, while lowland San Pedro Sula drives northern industry!",
        },
        landscape: {
          expression: 'curious',
          text: "Out east in La Mosquitia, there are almost no roads—people travel along winding rivers by carved *pipante* dugout canoes!",
        },
        climate: {
          expression: 'explaining',
          text: "Off Utila in the Bay Islands, gentle plankton-eating whale sharks glide past divers along the edge of the Mesoamerican Reef.",
        },
        landmarks: {
          expression: 'happy',
          text: "At Copán, wild scarlet macaws—Honduras's national bird—still fly squawking right over the ancient Maya plazas!",
        },
        recap: {
          expression: 'proud',
          text: "Let's wrap up our expedition in Chapter 04 with Copán's carved staircase, scarlet macaws, and Honduran baleadas.",
        },
      },
    },
    didYouKnow: {
      intro:
        'The longest Maya stone text ever carved, flying rainbow-feathered macaws, and beloved folded tortillas celebrate Honduras.',
      items: [
        {
          category: 'Architecture',
          title: 'Copán’s Hieroglyphic Stairway Holds the Longest Known Maya Text',
          detail:
            'Ascending a steep pyramid at **Copán**, the **Hieroglyphic Stairway** features **63 stone steps** carved with more than **2,200 Maya glyphs**—recording the dynastic history of Copán’s rulers in the longest continuous Maya inscription ever found.',
        },
        {
          category: 'Nature',
          title: 'The Scarlet Macaw (*Guacamaya*) Soars as the National Bird',
          detail:
            'Dressed in brilliant red, yellow, and cobalt feathers, the **scarlet macaw** (*Ara macao*) is Honduras’s national bird—revered in ancient Copán ballcourt carvings and thriving today through community protection around Copán Ruinas and La Mosquitia.',
        },
        {
          category: 'Food',
          title: 'Baleadas Are Honduras’s Favourite Street-Food Classic',
          detail:
            'Originating on the northern Caribbean coast, a **baleada** folds a thick, pillowy handmade **wheat-flour tortilla** around creamy mashed red beans, crumbly *queso duro* cheese, and tangy *mantequilla* crema—often topped with avocado or scrambled eggs.',
        },
      ],
      recap: [
        'Copán’s 63-step Hieroglyphic Stairway preserves over 2,200 Maya glyphs.',
        'The vibrant scarlet macaw is Honduras’s national bird and an ancient Maya symbol.',
        'Warm flour-tortilla baleadas stuffed with red beans and crema are an iconic Honduran staple.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "2,200 carved Maya glyphs, rainbow macaws, and warm baleadas—Chapter 04 brings Honduras to life.",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Imagine reading a royal history book carved straight onto 63 giant temple steps—that's Copán's Hieroglyphic Stairway!",
        },
        discoveriesB: {
          expression: 'happy',
          text: "And once you bite into a fresh flour tortilla baleada with warm red beans and creamy mantequilla, you'll see why Hondurans crave them everywhere!",
        },
        recap: {
          expression: 'proud',
          text: "Honduras is stamped in MY ATLAS! All ten Caribbean and Central American expeditions are complete!",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Turquoise five-star banner, Copán glyphs, and scarlet macaws—Honduras is stamped in MY ATLAS!",
  },
  sources: [
    {
      title: 'Maya Site of Copán & Río Plátano Biosphere Reserve',
      publisher: 'UNESCO World Heritage Centre',
      url: 'https://whc.unesco.org/en/list/129',
      year: '2024',
    },
    {
      title: 'Honduras — National Symbols, Flag & Cultural Heritage',
      publisher: 'Gobierno de la República de Honduras',
      url: 'https://www.presidencia.gob.hn',
      year: '2024',
    },
    {
      title: 'Honduras Country Profile & Statistics',
      publisher: 'World Bank',
      url: 'https://www.worldbank.org/en/country/honduras',
      year: '2023',
    },
  ],
};
