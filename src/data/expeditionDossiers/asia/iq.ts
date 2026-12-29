import type { CountryExpeditionDossier } from '../../../types/expedition';

export const IRAQ_DOSSIER: CountryExpeditionDossier = {
  code: 'iq',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Watered by the twin **Tigris and Euphrates** rivers across the fertile heart of ancient **Mesopotamia**, Iraq saw humanity invent **cuneiform writing**, urban laws, wheeled carts, and medieval algebra.',
    locationExplanation:
      'Located in **Western Asia** at the northern end of the **Persian Gulf**, Iraq borders Türkiye to the north, Iran to the east, Kuwait and Saudi Arabia to the south, and Jordan and Syria to the west.',
    nationalHighlight:
      'Sumerian **Uruk** (~3200 BCE), **Hammurabi’s Babylon**, Abbasid **Baghdad’s House of Wisdom**, the UNESCO **Ahwar Marshes**, and ancient **Erbil Citadel** showcase Iraq’s unmatched historical depth.',
    krisA1: {
      expression: 'friendly',
      text: "Marhaba! Welcome to Iraq. Spot the classic Pan-Arab **red, white, and black** horizontal bands carrying green Arabic **Kufic calligraphy** across the middle.",
    },
    krisA2: {
      expression: 'explaining',
      text: "Trace those two curving blue rivers meeting near the Persian Gulf on the map—the **Tigris** and **Euphrates**, literally why Greeks named this valley **Mesopotamia**, 'the land between the rivers'.",
    },
    krisA3: {
      expression: 'curious',
      text: "From humanity's earliest clay-tablet writing in Uruk to Baghdad scholars pioneering algebra and optics, let's explore Iraq chapter by chapter.",
    },
  },
  chapters: {
    flag: {
      intro:
        'Adopted provisionally on **22 January 2008**, Iraq’s **2:3** Pan-Arab tricolour pairs horizontal **red, white, and black** bands with the green **Kufic** inscription *"Allahu Akbar"* ("God is Great") centred on white.',
      adoptedDate: '22 January 2008 (evolving from Iraq’s 1963 Pan-Arab tricolour)',
      designerOrOrigin: '2008 Iraqi Parliament revision removing the three stars from the 1963–2004 Arab Liberation tricolour',
      overview:
        'Three equal horizontal stripes—red at the top, white in the centre bearing bold green Kufic script, and black along the bottom—in 2:3 proportion.',
      symbolsAndColors: [
        {
          name: 'Red Top Stripe',
          hex: '#CE1126',
          proportionNote: 'Top one-third horizontal band',
          officialMeaning:
            'Represents **courage, sacrifice, and struggle** for freedom within the Pan-Arab colour tradition.',
        },
        {
          name: 'White Centre Stripe',
          hex: '#FFFFFF',
          proportionNote: 'Middle one-third horizontal band bearing the inscription',
          officialMeaning:
            'Symbolises **generosity, peaceful intentions, and bright futures**.',
        },
        {
          name: 'Black Bottom Stripe',
          hex: '#000000',
          proportionNote: 'Bottom one-third horizontal band',
          officialMeaning:
            'Recalls the **Abbasid Caliphate’s historic black banners** flown from medieval Baghdad and triumph over past oppression.',
        },
        {
          name: 'Green Kufic *Takbir* Inscription',
          hex: '#007A3D',
          proportionNote: 'Centred horizontally on the white band',
          officialMeaning:
            'Reads *"Allahu Akbar"* ("God is Great") styled in geometric **Kufic script**—honouring both Islamic faith and the heritage of **Kufa**, Iraq, where Kufic calligraphy was born.',
        },
      ],
      evolution: [
        {
          era: '1921–1958',
          title: 'Hashemite Kingdom Flag',
          summary:
            'Iraq’s first modern national flag combined black, white, and green horizontal stripes with a red trapezoid at the hoist bearing two seven-pointed white stars.',
          colors: ['#000000', '#FFFFFF', '#007A3D', '#CE1126'],
          layout: 'canton',
        },
        {
          era: '1963–2004',
          title: 'Three-Star Arab Liberation Tricolour',
          summary:
            'Adopted in 1963 with red, white, and black horizontal stripes and three green stars (originally envisioning union with Egypt and Syria), with handwritten *Takbir* text added in 1991.',
          colors: ['#CE1126', '#FFFFFF', '#000000', '#007A3D'],
          layout: 'horizontal',
        },
        {
          era: '2008–Present',
          title: 'Kufic Script National Flag',
          summary:
            'In January 2008, parliament removed the three stars—which had grown associated with the former Ba’athist regime—and rendered the green *Allahu Akbar* inscription in classic geometric Kufic lettering.',
          colors: ['#CE1126', '#FFFFFF', '#000000', '#007A3D'],
          layout: 'horizontal',
        },
      ],
      recap: [
        'Iraq’s 2:3 flag uses Pan-Arab red, white, and black horizontal stripes.',
        'The central green **Kufic** script reads *"Allahu Akbar"* and honours Kufa’s calligraphy legacy.',
        'Adopted in January 2008 after removing the earlier three green stars.',
      ],
      krisCommentary: {
        intro: {
          expression: 'curious',
          text: "Spot the geometric beauty in Iraq's middle band: those crisp squared green letters aren't ordinary handwriting—they use **Kufic script**, born right here in **Kufa, Iraq** back in the seventh century.",
        },
        anatomy: {
          expression: 'explaining',
          text: "Compare **Iraq** with **Egypt**, **Syria**, and **Yemen**: all four share the **red-white-black** Arab Liberation stripes, yet each carries a totally distinct centre—Iraq has Kufic text, Egypt a golden eagle, Syria stars, and Yemen clean white.",
        },
        meanings: {
          expression: 'friendly',
          text: "That bottom **black stripe** ties straight back to medieval **Baghdad**—the Abbasid caliphs proudly marched beneath black standards.",
        },
        evolution: {
          expression: 'surprised',
          text: "Back in **2008**, removing the three stars turned the flag's focus cleanly onto shared Iraqi heritage while keeping Pan-Arab unity colours intact.",
        },
        recap: {
          expression: 'determined',
          text: "Flag clear. Next stop Chapter 02—humanity's earliest cities, Hammurabi's stone law code, and Baghdad's golden House of Wisdom.",
        },
      },
    },
    history: {
      intro:
        'As **Mesopotamia** ("Cradle of Civilisation"), Iraq hosted the world’s earliest cities in **Sumer**, the **Babylonian** and **Assyrian** empires, and the **Abbasid Golden Age** of Baghdad before twentieth-century statehood and modern recovery.',
      ancientRoots:
        'Around **3200 BCE**, scribes in **Uruk** pressed reed styluses into damp clay to create **cuneiform**—humanity’s earliest writing system—while later rulers like **Hammurabi** carved civic laws onto basalt steles in **Babylon** and **Ashurbanipal** assembled Nineveh’s famed clay-tablet library.',
      milestones: [
        {
          period: '762–1258 CE',
          title: 'Round City of Baghdad & House of Wisdom',
          summary:
            'Founded by Caliph **al-Mansur** in **762 CE**, circular **Baghdad** blossomed into Eurasia’s greatest centre of scholarship at **Bayt al-Hikma** (*House of Wisdom*), where polymaths like **al-Khwarizmi** (algebra) and **Ibn al-Haytham** (optics) translated and expanded world science.',
          keyFigure: 'Muhammad ibn Musa al-Khwarizmi',
        },
        {
          period: '1921–1958',
          title: 'Modern Kingdom & 1958 Republic',
          summary:
            'Carved from Ottoman provinces after World War I under British mandate, Iraq became an independent kingdom in **1932** before a **1958** revolution established the modern Iraqi Republic.',
        },
        {
          period: '1979–Present',
          title: 'Wars, Sanctions & Post-2003 Reconstruction',
          summary:
            'Following decades under **Saddam Hussein**, devastating conflicts (1980–1988, 1991, and 2003), and the defeat of ISIS in 2017, Iraqis today work steadily to rebuild **Mosul**, **Baghdad**, and **Basra** under federal parliamentary governance.',
        },
      ],
      modernNation:
        'A federal republic uniting Arab and Kurdish regions, protecting revitalised southern reed wetlands, and reopening historic museums and archaeological parks.',
      recap: [
        'Sumerians in **Uruk** pioneered **cuneiform** writing (~3200 BCE); **Babylon** and **Nineveh** shaped ancient law and libraries.',
        'Medieval **Baghdad’s House of Wisdom** nurtured breakthroughs in **algebra**, **algorithms**, and **optics**.',
        'Independent since 1932 and a republic since 1958, Iraq today rebuilds after late-twentieth-century wars.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Think about how much of your school day began in Iraq: **60-minute hours, 360-degree circles, written stories, and algebra** all trace straight back to Mesopotamian and Baghdadi thinkers.",
        },
        roots: {
          expression: 'curious',
          text: "One of the earliest signed literary tales in human history—the **Epic of Gilgamesh**—was baked onto twelve clay tablets here over four thousand years ago.",
        },
        timeline: {
          expression: 'surprised',
          text: "Every time you hear the modern tech word **'algorithm'**, you're actually pronouncing the Latinised name of **al-Khwarizmi**, who taught mathematics in ninth-century **Baghdad**.",
        },
        modern: {
          expression: 'happy',
          text: "In **Mosul** and **Erbil**, local artisans and UNESCO teams have been painstakingly restoring historic brick domes, churches, and mosques brick by salvaged brick.",
        },
        recap: {
          expression: 'determined',
          text: "Timeline complete. Next up Chapter 03—the twin Tigris and Euphrates rivers, snowy Zagros peaks, and flooded southern reed marshes.",
        },
      },
    },
    country: {
      intro:
        'Shaped by the vast alluvial floodplain carved between the **Tigris** and **Euphrates** rivers, Iraq spans snowy **Zagros** mountain ridges in the northeast, gravelly **western deserts**, and lush southern **Ahwar marshes**.',
      landscapeOverview:
        'Northern **Iraqi Kurdistan** rises sharply into rocky **Zagros Mountains** peaking at **Cheekha Dar (3,611 m)** near Iran. Central and southern Iraq flatten into fertile **Mesopotamian** plains before the Tigris and Euphrates merge at **al-Qurna** into the **Shatt al-Arab** waterway emptying into the Persian Gulf.',
      climateAndEcosystems:
        'Broiling dry summers (often exceeding 45 °C across southern plains) contrast with cool, crisp winters and mountain snowfall up north. Re-flooded **Ahwar wetlands** shelter migratory pelicans, marbled teal, water buffalo, and rare **Euphrates softshell turtles**.',
      features: [
        {
          name: 'The Ahwar (Mesopotamian Marshes)',
          category: 'National Park',
          coords: [47.1500, 31.0500],
          metric: 'UNESCO World Heritage wetland oasis at river confluence',
          summary: 'Restored reed-bed wetlands sheltering Marsh Arab villages, water buffalo, and migratory birds.',
        },
        {
          name: 'Ancient Babylon & Euphrates Plain',
          category: 'Landmark',
          coords: [44.4208, 32.5422],
          metric: 'UNESCO archaeological capital of ancient Babylonia',
          summary: 'Excavated mud-brick processional ways, ziggurat foundations, and Lion of Babylon monument.',
        },
        {
          name: 'Cheekha Dar (Zagros Highlands)',
          category: 'Mountain',
          coords: [44.9167, 36.7750],
          metric: '3,611 m — Iraq’s highest summit',
          summary: 'Snow-dusted Zagros limestone ridge towering above northern Kurdish valleys.',
        },
      ],
      majorCities: [
        { name: 'Baghdad', role: 'Tigris River National Capital & Cultural Metropolis', coords: [44.3661, 33.3152] },
        { name: 'Erbil', role: 'Kurdistan Region Capital & Ancient Walled Citadel', coords: [44.0092, 36.1911] },
        { name: 'Basra', role: 'Southern Date-Palm Port on Shatt al-Arab', coords: [47.7804, 30.5085] },
        { name: 'Mosul', role: 'Northern Tigris Historic Trade City (Near Nineveh)', coords: [43.1300, 36.3400] },
      ],
      recap: [
        'The **Tigris and Euphrates** irrigate Iraq’s central plains before joining as the **Shatt al-Arab**.',
        'Northern **Zagros** mountains reach **3,611 m** at **Cheekha Dar**; southern **Ahwar marshes** form a vast wetland oasis.',
        '**Baghdad**, **Erbil**, **Mosul**, and **Basra** anchor Iraq’s historic river corridors.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Without the **Tigris and Euphrates** carrying snowmelt down from Anatolian mountains, central Iraq would look just like the arid Syrian Desert—those twin rivers built whole civilisations.",
        },
        landscape: {
          expression: 'surprised',
          text: "Drained nearly to dust in the 1990s, southern Iraq's **Ahwar Marshes** bounced back dramatically once local communities reopened earthen dikes after 2003—turning parched mud back into glowing emerald reed lagoons.",
        },
        climate: {
          expression: 'curious',
          text: "While summer temperatures in **Basra** regularly top 48 °C, winter hikers in northern **Zagros valleys** near Erbil enjoy crisp ski-season snow.",
        },
        landmarks: {
          expression: 'happy',
          text: "Floating gracefully among southern marsh reeds, look for arched **mudhif** guest halls woven completely out of bundled giant reeds—using zero nails or wood.",
        },
        recap: {
          expression: 'determined',
          text: "Rivers traced. Let's inspect 6,000-year-old Erbil Citadel, woven reed halls, and the world's oldest written complaints in Chapter 04.",
        },
      },
    },
    didYouKnow: {
      intro:
        'A **6,000-year-old walled hilltop citadel** still inhabited today, floating **mudhif reed cathedrals**, and **cuneiform customer-complaint tablets** illuminate Iraq.',
      items: [
        {
          category: 'Architecture',
          title: 'Erbil Citadel Is One of Earth’s Oldest Continuously Inhabited Sites',
          detail:
            'Rising 30 metres above modern **Erbil** atop stacked layers of Assyrian, Persian, and Ottoman settlements, UNESCO-listed **Erbil Citadel** shows evidence of continuous urban life stretching back **6,000 years**.',
        },
        {
          category: 'Tradition',
          title: 'Marsh Arabs Weave Giant *Mudhif* Guest Halls Entirely from Reeds',
          detail:
            'Using techniques depicted on **5,000-year-old Sumerian seals**, southern Marsh Arab builders lash tall bundles of lakeside *qasab* reeds into soaring parabolic arches called **mudhifs**—cool, resilient community halls built without a single nail.',
        },
        {
          category: 'Culture',
          title: 'Ancient Ur Preserved the World’s Oldest Known Customer Complaint',
          detail:
            'Unearthed in southern Iraq’s ancient **Ur** and dating to roughly **1750 BCE**, a tiny baked clay tablet records merchant **Nanni** scolding copper supplier **Ea-nasir** in crisp cuneiform for delivering sub-standard ingots and treating his messenger rudely.',
        },
      ],
      recap: [
        '**Erbil Citadel** sits atop ~6,000 years of layered human settlement.',
        'Southern Iraq’s woven reed **mudhif** halls echo 5,000-year-old Sumerian architecture.',
        'An ancient clay tablet from **Ur** (~1750 BCE) records history’s oldest known customer complaint.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "6,000-year-old neighbourhoods, nail-free reed cathedrals, and a 3,770-year-old bad copper review—Chapter 04 delivers.",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Imagine writing an angry store review onto wet clay and baking it in a kiln! Ea-nasir kept so many complaint tablets stacked inside his house in Ur that archaeologists found his whole shelf.",
        },
        discoveriesB: {
          expression: 'happy',
          text: "And whenever Baghdad hosts cultural evenings along the Tigris, ask for **masgouf**—whole river carp butterflied and roasted slowly beside open tamarisk wood embers.",
        },
        recap: {
          expression: 'proud',
          text: "Shukran! Iraq is stamped in MY ATLAS. Ready to head west to the Mediterranean shores of Israel next?",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Twin Mesopotamian rivers, 6,000-year-old Erbil, and Baghdad's House of Wisdom—Iraq is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'The Ahwar of Southern Iraq, Erbil Citadel & Babylon', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/iq', year: '2024' },
    { title: 'Iraq Country Profile & Mesopotamian History', publisher: 'Encyclopaedia Britannica', url: 'https://www.britannica.com/place/Iraq', year: '2024' },
    { title: 'Mesopotamia & Cuneiform Collections (Tablet of Ea-nasir)', publisher: 'The British Museum', url: 'https://www.britishmuseum.org/collection', year: '2023' },
  ],
};
