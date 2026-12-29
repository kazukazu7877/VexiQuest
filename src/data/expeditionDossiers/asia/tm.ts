import type { CountryExpeditionDossier } from '../../../types/expedition';

export const TURKMENISTAN_DOSSIER: CountryExpeditionDossier = {
  code: 'tm',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Anchored across vast golden sands of the **Karakum Desert**, marble-clad capital boulevards, ancient Silk Road oasis ruins at **Merv**, and Caspian shores, Turkmenistan bridges Central Asia and ancient Persia.',
    locationExplanation:
      'Bordered west by the landlocked **Caspian Sea**, Turkmenistan meets Kazakhstan and Uzbekistan across its northern steppe, and Iran and Afghanistan along rugged southern Kopet Dag ridges.',
    nationalHighlight:
      'UNESCO Silk Road metropolises **Merv** and **Parthian Nisa**, golden **Akhal-Teke** horses, and Earth’s only national flag woven directly with **five traditional tribal carpet medallions** define Turkmenistan.',
    krisA1: {
      expression: 'friendly',
      text: "Salam! Welcome to Turkmenistan. Look closely at that deep crimson vertical band near the flagpole—five detailed woven carpet medallions run straight down the silk.",
    },
    krisA2: {
      expression: 'explaining',
      text: "Check the map carefully: more than four-fifths of Turkmenistan lies beneath the golden Karakum Desert, while cities cluster along oasis foothills of the southern Kopet Dag range.",
    },
    krisA3: {
      expression: 'curious',
      text: "Why does Ashgabat hold Guinness records for white marble towers, and how has a desert gas crater burned steadily for decades? Let's find out.",
    },
  },
  chapters: {
    flag: {
      intro:
        'Adopted following independence (original version **19 February 1992**, refined in proportion and olive branches in **2001**), Turkmenistan flies one of the world’s most detailed national flags.',
      adoptedDate: '24 January 2001 (original post-Soviet independence design adopted 19 February 1992)',
      designerOrOrigin: 'Developed after independence combining national green with five historic Turkmen tribe carpet guls',
      overview:
        'An emerald-green field in 2:3 ratio displaying a white waxing crescent and five five-pointed stars beside a vertical burgundy-red hoist band patterned with five historic Turkmen carpet medallions (*göl*) above crossed golden olive branches.',
      symbolsAndColors: [
        {
          name: 'Emerald Green Field & Olive Branches',
          hex: '#28AE66',
          proportionNote: 'Primary green ground with bottom golden olive wreath',
          officialMeaning:
            'Celebrates spring renewal, Islamic cultural heritage, and Turkmenistan’s constitutional status of permanent neutrality (added via the olive wreath after UN neutrality recognition in 1995).',
        },
        {
          name: 'Five Carpet Medallions (Teke, Yomut, Saryk, Chowdur, Ersari)',
          hex: '#CA3745',
          proportionNote: 'Vertical burgundy carpet stripe along the hoist',
          officialMeaning:
            'Honours the traditional handwoven woollen carpet craft (*haly*) and the unity of the country’s five historic Turkmen tribal groupings.',
        },
        {
          name: 'White Crescent & Five Five-Pointed Stars',
          hex: '#FFFFFF',
          proportionNote: 'Set cleanly to the upper hoist beside the carpet band',
          officialMeaning:
            'The waxing crescent symbolises a bright peaceful future while the five stars represent both the five senses and Turkmenistan’s five administrative provinces (*welayatlar*): Ahal, Balkan, Daşoguz, Lebap, and Mary.',
        },
      ],
      evolution: [
        {
          era: '1953–1992',
          title: 'Turkmen SSR Soviet Banner',
          summary:
            'Flew a red field crossed by two light blue horizontal stripes bearing a golden hammer, sickle, and red-outlined star.',
          colors: ['#CC0000', '#0099CC', '#FFD700'],
          layout: 'horizontal',
        },
        {
          era: '1992–2001',
          title: 'Initial Independence Carpet Flag',
          summary:
            'Replaced Soviet emblems with the emerald field and vertical five-gul carpet band; olive branches were added in 1997 after permanent neutrality recognition.',
          colors: ['#28AE66', '#CA3745', '#FFFFFF'],
          layout: 'vertical',
        },
        {
          era: '2001–Present',
          title: 'Standardised 2:3 Neutrality & Carpet Banner',
          summary:
            'Adjusted exact dimensions cleanly to 2:3 proportion in January 2001 while preserving all five Turkmen carpet guls.',
          colors: ['#28AE66', '#CA3745', '#FAAE29'],
          layout: 'emblem',
        },
      ],
      recap: [
        'Five distinct tribal carpet guls (*Teke, Yomut, Saryk, Chowdur, Ersari*) run along the red hoist band.',
        'Crossed olive branches commemorate Turkmenistan’s 1995 UN-recognised permanent neutrality.',
        'Five white stars represent the nation’s five provinces alongside the waxing crescent.',
      ],
      krisCommentary: {
        intro: {
          expression: 'surprised',
          text: "No artist could ever sketch Turkmenistan's flag hurriedly in five seconds—five miniature geometric carpet patterns line that crimson band.",
        },
        anatomy: {
          expression: 'explaining',
          text: "Look closely below the five woven carpet medallions: two little crossed golden olive sprigs sit right there celebrating international neutrality.",
        },
        meanings: {
          expression: 'curious',
          text: "Each stacked medallion belongs to a real Turkmen weaving tradition from across oasis towns between Merv and the Caspian coast.",
        },
        evolution: {
          expression: 'happy',
          text: "Between 1992 and 2001, designers tweaked proportions three times cleanly until arriving at today's 2:3 banner.",
        },
        recap: {
          expression: 'determined',
          text: "Next stop Chapter 02—Silk Road caravanserais at Merv, Parthian royal fortresses, and desert oasis history.",
        },
      },
    },
    history: {
      intro:
        'Crossed by Alexander the Great, early **Parthian** kings, **Seljuk** Turks, and Mongol conquerors, Turkmenistan’s desert oases anchored some of Eurasia’s richest **Silk Road** trade cities before Russian conquest, Soviet statehood, and independence in **1991**.',
      ancientRoots:
        'Bronze Age **Margiana** (*Gonur Depe*, c. 2200–1700 BCE) engineered sophisticated mud-brick citadels and bronze seals along the Murghab delta long before ancient **Nisa** became an early royal capital of the **Parthian Empire** (3rd century BCE).',
      milestones: [
        {
          period: '11th–13th Century',
          title: 'Great Seljuk Metropolis of Merv',
          summary:
            'Under **Seljuk Sultan Sanjar**, irrigated **Merv** expanded with grand libraries, glazed tile domes, and Silk Road bazaars—ranked among the largest cities on Earth before Mongol invasions in **1221**.',
          keyFigure: 'Sultan Ahmad Sanjar',
        },
        {
          period: '1881–1991',
          title: 'Russian Empire Conquest & Soviet Republic',
          summary:
            'Following resistance at **Geok Tepe** (**1881**), Tsarist Russia laid the Trans-Caspian Railway across the Karakum; later, Soviet planners constructed the massive **Karakum Canal** bringing Amu Darya water westward.',
        },
        {
          period: '1991–Present',
          title: 'Independent Republic & Permanent Neutrality',
          summary:
            'Declaring independence on **27 October 1991** and earning formal **UN General Assembly Permanent Neutrality** status in **December 1995**, Turkmenistan developed vast natural gas reserves across the **Galkynysh** field.',
          keyFigure: 'Saparmurat Niyazov (first president, 1991–2006)',
        },
      ],
      modernNation:
        'Governed as an energy-exporting republic around gleaming white-marble **Ashgabat** and the expanded **Turkmenbashi** Caspian port, modern Turkmenistan leans heavily on natural gas exports, desert cotton oases, and Eurasian transit corridors.',
      recap: [
        'Bronze Age Gonur Depe and Parthian Nisa reveal over four millennia of oasis civilisation.',
        'Medieval Seljuk Merv thrived as one of the world’s premier Silk Road learning centres.',
        'Turkmenistan gained independence in October 1991 and received UN Permanent Neutrality status in 1995.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Picture huge camel caravans resting inside walled clay **Merv** halfway between China's Xi'an and the Mediterranean Sea.",
        },
        roots: {
          expression: 'curious',
          text: "At ancient **Nisa** outside Ashgabat, archaeologists uncovered carved **ivory drinking horns (*rhytons*)** blending Greek myth figures with Iranian horsemen.",
        },
        timeline: {
          expression: 'surprised',
          text: "Sultan Sanjar's great square brick **Mausoleum at Merv** still stands tall across open desert plain nearly nine hundred years later.",
        },
        modern: {
          expression: 'explaining',
          text: "Because Turkmenistan sits beside giant Caspian and Galkynysh gas fields, natural gas pipelines reach eastward all the way to China.",
        },
        recap: {
          expression: 'determined',
          text: "Time for Chapter 03—glowing desert craters, the 1,375-km Karakum Canal, and sunken Caspian salt plains.",
        },
      },
    },
    country: {
      intro:
        'More than **80% of Turkmenistan** lies inside the arid dunes and clay *takyr* flats of the **Karakum Desert**, bordered west by the **Caspian Sea** and south by earthquake-active **Kopet Dag** foothills.',
      landscapeOverview:
        'Moving southwest from the **Amu Darya** river valley across wind-carved **Karakum** ridges (`~350,000 km²`), land rises sharply along the **Kopet Dag** escarpment while **Koytendag (Kugitangtau)** in the far east climbs to **Aýrybaba (3,138 m)** and preserves over **1,500** fossilised Jurassic **dinosaur footprints**.',
      climateAndEcosystems:
        'Dry continental extremes bring sizzling +45 °C desert summers and brisk winters; rare **Karakum saxaul** scrub, migratory Caspian waterfowl at **Garabogazköl** lagoon, and rugged mountain **Persian leopards** and **markhor** goats inhabit remote sanctuaries.',
      features: [
        {
          name: 'Karakum Desert & Darvaza Gas Crater',
          category: 'Desert',
          coords: [58.4397, 40.2526],
          metric: '~350,000 km² desert; ~70 m wide burning crater since ~1971',
          summary: 'A collapsed subterranean natural-gas pocket flaring softly beneath desert starlight since early drilling.',
        },
        {
          name: 'Kopet Dag & Dinosaur Plateau (Koytendag)',
          category: 'Mountain',
          coords: [66.555, 37.788],
          metric: 'Aýrybaba Peak 3,138 m; hundreds of Late Jurassic dinosaur tracks',
          summary: 'Limestone gorges and steep ridges preserving long ancient theropod and sauropod trackways.',
        },
        {
          name: 'Garabogazköl Basin & Caspian Shore',
          category: 'Lake',
          coords: [53.6, 41.3],
          metric: 'Shallow hypersaline Caspian lagoon ~-28 m below sea level',
          summary: 'Evaporating inland salt bay rich in sodium sulphate minerals beside western coastal plains.',
        },
      ],
      majorCities: [
        { name: 'Ashgabat', role: 'Kopet Dag Oasis National Capital', coords: [58.3261, 37.9601] },
        { name: 'Türkmenabat', role: 'Amu Darya River Eastern Trade Hub', coords: [63.5786, 39.0733] },
        { name: 'Daşoguz', role: 'Northern Khorezm–Konye-Urgench Gateway', coords: [59.9666, 41.8363] },
        { name: 'Mary & Türkmenbaşy', role: 'Southern Merv Oasis & Western Caspian Port', coords: [61.8303, 37.5938] },
      ],
      recap: [
        'Over 80% of Turkmenistan comprises the arid Karakum ("Black Sand") Desert.',
        'Eastern Koytendag limestone cliffs reach 3,138 m and protect vast Jurassic dinosaur trackways.',
        'Irrigated oasis life depends heavily on the Amu Darya River and the trans-desert Karakum Canal.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "On a satellite view, green farmland traces a slender pale ribbon right along the base of southern mountains fed by the Karakum Canal.",
        },
        landscape: {
          expression: 'surprised',
          text: "Wait until you walk across limestone slabs in eastern **Koytendag**—real **150-million-year-old dinosaur footprints** run right up tilted rock hillsides.",
        },
        climate: {
          expression: 'curious',
          text: "Look at northwestern **Garabogazköl**—water rushes continuously from the Caspian Sea through a narrow channel and evaporates rapidly under dry desert wind.",
        },
        landmarks: {
          expression: 'explaining',
          text: "And at **Darvaza**, desert silence breaks into soft orange glow inside a crater roughly **70 metres wide**.",
        },
        recap: {
          expression: 'determined',
          text: "Let's uncover shimmering Akhal-Teke horses, marble city records, and desert carpets in Chapter 04.",
        },
      },
    },
    didYouKnow: {
      intro:
        'Metallic-coated desert horses, UNESCO handwoven carpets, and white-marble architecture showcase Turkmenistan’s cultural identity.',
      items: [
        {
          category: 'Nature',
          title: 'Akhal-Teke Horses Often Have a Shimmering Golden Coat',
          detail:
            'Bred across the Akhal oasis for millennia and placed right inside Turkmenistan’s national emblem, **Akhal-Teke** horses possess uniquely structured translucent hair shafts that bend light like silk, giving cream and palomino coats a gleaming **metallic gold sheen**.',
        },
        {
          category: 'Architecture',
          title: 'Ashgabat Holds a Guinness Record for White Marble Buildings',
          detail:
            'Rebuilt extensively after the devastating **1948 earthquake**, central Ashgabat entered the **2013 Guinness World Records** for the highest concentration of **white marble-clad buildings** anywhere on Earth—over **540 structures** sheathing avenues in bright stone.',
        },
        {
          category: 'Culture',
          title: 'Traditional Turkmen Carpet Making Is UNESCO Intangible Heritage',
          detail:
            'Inscribed by **UNESCO in 2019**, hand-knotted **Turkmen carpets** use fine sheep’s wool dyed naturally with pomegranate rind, madder root, and walnut husks in geometric medallions so treasured they even grace the national flag.',
        },
      ],
      recap: [
        'Akhal-Teke horses are celebrated globally for endurance and translucent light-reflecting coats.',
        'White-marble Ashgabat was rebuilt from the ground up following a massive 1948 earthquake.',
        'Handwoven tribal Turkmen carpets earned UNESCO Intangible Cultural Heritage recognition in 2019.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Gold-gleaming horses, desert marble records, and heirloom wool rugs—Chapter 04 has memorable treasures.",
        },
        discoveriesA: {
          expression: 'curious',
          text: "Scientific optics confirmed it: the hollow core inside an **Akhal-Teke** hair acts like a microscopic prism bouncing sunlight into metallic shimmer.",
        },
        discoveriesB: {
          expression: 'happy',
          text: "Every May, Turkmenistan actually celebrates **Carpet Day** honoring master weavers who tie hundreds of knots per square decimetre.",
        },
        recap: {
          expression: 'proud',
          text: "Sag bol! Turkmenistan is stamped cleanly in MY ATLAS. Care to journey southward to the Persian Gulf next?",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Ancient Silk Road Merv, shimmering Akhal-Teke horses, and five woven carpet emblems—Turkmenistan is stamped in MY ATLAS.",
  },
  sources: [
    { title: 'State Monuments of Ancient Merv, Parthian Nisa & Turkmen Carpet Craft', publisher: 'UNESCO World Heritage & ICH', url: 'https://whc.unesco.org/en/statesparties/tm', year: '2024' },
    { title: 'Highest Concentration of White Marble-Clad Buildings — Ashgabat', publisher: 'Guinness World Records / Government of Turkmenistan', url: 'https://www.guinnessworldrecords.com', year: '2023' },
    { title: 'Turkmenistan Country Overview & Geography', publisher: 'World Bank / UN', url: 'https://data.worldbank.org/country/turkmenistan', year: '2023' },
  ],
};
