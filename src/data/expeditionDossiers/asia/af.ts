import type { CountryExpeditionDossier } from '../../../types/expedition';

export const AFGHANISTAN_DOSSIER: CountryExpeditionDossier = {
  code: 'af',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Guarded by snow-crowned **Hindu Kush** peaks and crossed for millennia by Silk Road caravans carrying **Badakhshan lapis lazuli**, Afghanistan links Central, Southern, and Western Asia along dramatic high-altitude passes.',
    locationExplanation:
      'A landlocked country at the crossroads of **Southern and Central Asia**, Afghanistan borders Iran to the west, Turkmenistan, Uzbekistan, and Tajikistan to the north, China through the narrow **Wakhan Corridor** in the far northeast, and Pakistan to the east and south.',
    nationalHighlight:
      'Ancient **Bactrian and Gandharan** Silk Road crossroads, the soaring brick **Minaret of Jam**, turquoise travertine dams at **Band-e-Amir**, and towering **Noshaq** (7,492 m) showcase Afghanistan’s rugged heritage.',
    krisA1: {
      expression: 'friendly',
      text: "Salaam! Welcome to Afghanistan. Look at this black, crimson, and green vertical tricolour—inside the white emblem sits a mosque pulpit framed by sheaves of wheat and the solar year 1298.",
    },
    krisA2: {
      expression: 'explaining',
      text: "Trace that thin finger of land stretching east in the upper corner on the map—that's the **Wakhan Corridor**, threading between towering mountain ranges all the way to China.",
    },
    krisA3: {
      expression: 'curious',
      text: "From deep blue lapis lazuli prized by ancient pharaohs to natural turquoise lake dams high in Bamyan, let's explore Afghanistan chapter by chapter.",
    },
  },
  chapters: {
    flag: {
      intro:
        'Shown here is the 2:3 vertical tricolour of **black, crimson red, and green** adopted under Afghanistan’s **2004 constitution** (and slightly refined in **2013**), centring the white national emblem across the middle band.',
      adoptedDate: '4 January 2004 (2013 emblem refinement; Taliban white Shahada banner adopted in August 2021)',
      designerOrOrigin: 'Rooted in King Amanullah Khan’s 1928–1929 tricolour tradition and modernised by the 2004 Constitutional Loya Jirga',
      overview:
        'Three equal vertical bands of black (hoist), crimson red (centre), and green (fly) in 2:3 proportion, displaying a detailed white emblem with a mosque *mihrab* and *minbar*, twin small flags, wheat wreath, *Shahada*, and **1298 SH** (1919 CE).',
      symbolsAndColors: [
        {
          name: 'Black Hoist Band',
          hex: '#000000',
          proportionNote: 'Left one-third vertical stripe',
          officialMeaning:
            'Commonly interpreted to recall dark periods of foreign occupation and hardship before national sovereignty.',
          commonInterpretation:
            'Also linked by historians to the historic black banners carried during early Afghan dynasties.',
        },
        {
          name: 'Crimson Red Centre Band',
          hex: '#D32011',
          proportionNote: 'Middle one-third vertical stripe bearing the white emblem',
          officialMeaning:
            'Honours the courage and blood shed by Afghans defending their homeland and independence.',
        },
        {
          name: 'Green Fly Band',
          hex: '#007A36',
          proportionNote: 'Right one-third vertical stripe',
          officialMeaning:
            'Represents Islamic faith, agricultural abundance, and hopeful renewal for the future.',
        },
        {
          name: 'White National Emblem',
          hex: '#FFFFFF',
          proportionNote: 'Centred across the red stripe and overlapping slightly onto black and green',
          officialMeaning:
            'Features a mosque niche (*mihrab*) facing Mecca with a pulpit (*minbar*), two small banners, rising sun rays, wheat sheaves, the *Shahada* above, and **1298** (the Solar Hijri year matching **1919**, when Afghanistan regained full foreign-policy independence).',
        },
      ],
      emblemNote:
        'Notice the Solar Hijri date **1298** beneath the mosque—it marks **1919 CE**, rather than the Islamic lunar year, making Afghanistan’s emblem uniquely tied to the Persian-solar calendar.',
      evolution: [
        {
          era: '1928–1973',
          title: 'Royal Tricolour Era',
          summary:
            'King Amanullah Khan introduced Afghanistan’s signature black-red-green tricolour in 1928 after touring Europe and the Middle East, later paired with King Zahir Shah’s royal mosque-and-wheat coat of arms.',
          colors: ['#000000', '#D32011', '#007A36', '#FFFFFF'],
          layout: 'vertical',
        },
        {
          era: '2004–2021',
          title: 'Islamic Republic Tricolour',
          summary:
            'The 2004 constitution restored the classic vertical tricolour with the white emblem centred on crimson red, updated slightly in 2013 so the emblem bridged gently onto the outer stripes.',
          colors: ['#000000', '#D32011', '#007A36', '#FFFFFF'],
          layout: 'vertical',
        },
        {
          era: 'August 2021–Present (De Facto)',
          title: 'White Islamic Emirate Banner',
          summary:
            'Following the August 2021 return of the Taliban to Kabul, de facto authorities replaced the tricolour inside the country with a white flag bearing the black *Shahada* inscription, though many diplomatic missions and the UN seat continue displaying the 2013 tricolour.',
          colors: ['#FFFFFF', '#000000'],
          layout: 'emblem',
        },
      ],
      recap: [
        'The 2:3 tricolour shown uses black, crimson red, and green vertical bands with a centred white national emblem.',
        'The emblem’s mosque, wheat wreath, and Solar Hijri year **1298** commemorate **1919** independence.',
        'Afghanistan’s flag history has shifted across royal, republican, and post-2021 white *Shahada* banners.',
      ],
      krisCommentary: {
        intro: {
          expression: 'curious',
          text: "Afghanistan holds one of the highest flag-redesign counts of the past century—its banners changed more than twenty times between royal, communist, and modern eras.",
        },
        anatomy: {
          expression: 'explaining',
          text: "Zoom in on the white emblem: there's a mosque pulpit inside a prayer niche, two tiny flags tucked behind it, and a golden-style rising sun wrapped in wheat stalks.",
        },
        meanings: {
          expression: 'friendly',
          text: "Look at the Arabic numerals at the base: **١٢٩٨** reads **1298** in the Solar Hijri calendar, pointing straight to **1919 CE**.",
        },
        evolution: {
          expression: 'explaining',
          text: "While the 2013 tricolour remains the emblem many people associate with modern Afghanistan and international sports, the Taliban introduced a plain white flag with black calligraphy in August 2021.",
        },
        recap: {
          expression: 'determined',
          text: "Flag decoded. Now let's travel back to ancient Bactria, the Silk Road, and the 1747 founding of modern Afghanistan in Chapter 02.",
        },
      },
    },
    history: {
      intro:
        'Positioned at Asia’s strategic hinge, Afghanistan nurtured ancient **Bactrian** cities and Buddhist **Gandharan** monasteries along the Silk Road before **Ahmad Shah Durrani** forged the modern Afghan state in **1747**.',
      ancientRoots:
        'Archaeological sites such as **Mundigak** and **Shortugai** linked Indus Valley traders to Central Asian mines by 2000 BCE; later, **Bactria**, the **Kushan Empire**, and **Ghaznavid** and **Timurid** courts turned Balkh, Ghazni, and Herat into luminous centres of Persian poetry, astronomy, and tilework.',
      milestones: [
        {
          period: '1747',
          title: 'Founding of the Durrani Empire',
          summary:
            'A council (*loya jirga*) of tribal leaders in **Kandahar** elected **Ahmad Shah Durrani** ruler, uniting Afghan provinces into an empire stretching from Khorasan toward the Indus and Kashmir.',
          keyFigure: 'Ahmad Shah Durrani',
        },
        {
          period: '1919',
          title: 'Third Anglo-Afghan War & Full Sovereignty',
          summary:
            'After decades of nineteenth-century British–Russian "Great Game" rivalry, **King Amanullah Khan** secured complete diplomatic independence in the **1919 Treaty of Rawalpindi** and launched sweeping modernisation reforms.',
          keyFigure: 'King Amanullah Khan',
        },
        {
          period: '1979–Present',
          title: 'Conflict, Transitions & Resilience',
          summary:
            'Following the 1979 Soviet invasion, civil wars of the 1990s, the post-2001 Islamic Republic era, and the August 2021 Taliban takeover, ordinary Afghans continue preserving rich artisanal, literary, and agricultural traditions amid immense hardship.',
        },
      ],
      modernNation:
        'A multi-ethnic society of Pashtuns, Tajiks, Hazaras, Uzbeks, and smaller communities whose cultural resilience endures through hospitality, hand-knotted carpets, classical *ghazal* poetry, and saffron farming.',
      recap: [
        'Ancient Bactria, Gandhara, and Timurid Herat made Afghan cities glittering Silk Road hubs.',
        'Ahmad Shah Durrani unified the modern Afghan state in 1747; Amanullah Khan regained full sovereignty in 1919.',
        'Decades of conflict since 1979 reshaped politics, yet cultural and craft heritage remains deeply rooted.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Geographers once called Afghanistan the 'roundabout of the ancient world' because caravans heading between China, India, Persia, and the Mediterranean almost always crossed its valleys.",
        },
        roots: {
          expression: 'surprised',
          text: "Standing 65 metres tall in a steep gorge along the Hari River, the twelfth-century brick **Minaret of Jam** survived centuries hidden away from major roads with intricate terracotta calligraphy still intact.",
        },
        timeline: {
          expression: 'curious',
          text: "Notice how traditional **Loya Jirga** grand councils have shaped key turning points—from electing Ahmad Shah Durrani in 1747 to adopting the 2004 constitution.",
        },
        modern: {
          expression: 'friendly',
          text: "In western **Herat**, farmers have turned dry fields into some of the world's finest **saffron** harvests, prized globally for deep aroma and crimson threads.",
        },
        recap: {
          expression: 'determined',
          text: "History packed! Next up in Chapter 03: towering Hindu Kush ice peaks, the narrow Wakhan Corridor, and electric-blue alpine lakes.",
        },
      },
    },
    country: {
      intro:
        'Anchored by the jagged **Hindu Kush** mountain spine slicing northeast to southwest, Afghanistan climbs from irrigated northern river plains and southern sand deserts to glaciated **7,000-metre** peaks.',
      landscapeOverview:
        'Mountains above 2,000 metres cover nearly two-thirds of the country, culminating at **Noshaq (7,492 m)** in the **Wakhan Corridor** between the Pamir and Karakoram ranges. To the north lie fertile Amu Darya steppes, while the arid **Registan** and **Sistan** basins stretch across the south and west.',
      climateAndEcosystems:
        'Continental extremes bring crisp snowy winters and hot, dry summers, feeding seasonal meltwater rivers (**Helmand**, **Kabul**, **Hari**). High alpine valleys shelter elusive **snow leopards**, **Marco Polo sheep**, and **Siberian ibex**, alongside wild pistachio woodlands.',
      features: [
        {
          name: 'Mount Noshaq & Wakhan Corridor',
          category: 'Mountain',
          coords: [71.8333, 36.4333],
          metric: '7,492 m — Afghanistan’s highest peak',
          summary: 'Glaciated Hindu Kush summit anchoring the remote high-mountain Wakhan Corridor.',
        },
        {
          name: 'Band-e-Amir National Park',
          category: 'Lake',
          coords: [67.1850, 34.8410],
          metric: 'Six sapphire travertine lakes at ~2,900 m elevation',
          summary: 'Natural mineral-rich limestone dams holding brilliant cobalt and turquoise alpine water in Bamyan.',
        },
        {
          name: 'Minaret of Jam & Hari River Gorge',
          category: 'Landmark',
          coords: [64.5159, 34.3964],
          metric: '65 m tall twelfth-century UNESCO brick tower',
          summary: 'Intricately carved Ghurid minaret rising dramatically at the confluence of the Hari and Jam rivers.',
        },
      ],
      majorCities: [
        { name: 'Kabul', role: 'High-Altitude National Capital (~1,790 m)', coords: [69.2075, 34.5553] },
        { name: 'Herat', role: 'Western Silk Road Cultural & Tilework Hub', coords: [62.2030, 34.3529] },
        { name: 'Mazar-i-Sharif', role: 'Northern Balkh Oasis & Blue Mosque City', coords: [67.1109, 36.7090] },
        { name: 'Kandahar', role: 'Southern Historical Capital & Pomegranate Valley', coords: [65.7101, 31.6289] },
      ],
      recap: [
        'The **Hindu Kush** dominates central and northeastern Afghanistan, rising to **Noshaq (7,492 m)**.',
        '**Band-e-Amir** in Bamyan forms six vivid blue alpine lakes behind natural travertine mineral dams.',
        'Snowmelt from high peaks nourishes oasis cities like Kabul, Herat, and Kandahar across arid basins.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Look at the elevation shading across Afghanistan—the **Hindu Kush** acts like a giant stone wall dividing Central Asian steppes from the Indus plains.",
        },
        landscape: {
          expression: 'surprised',
          text: "Hard to believe until you see it: **Band-e-Amir** isn't built with concrete! Mineral-rich spring water slowly deposited natural white travertine walls that dammed six cobalt-blue lakes in the middle of dusty Bamyan canyon.",
        },
        climate: {
          expression: 'curious',
          text: "Even Kabul sits higher than Denver—around **1,790 metres** above sea level—so winter snowstorms blanketing the city give way to crisp, sunny summers.",
        },
        landmarks: {
          expression: 'happy',
          text: "Wait until you hear about the blue stone mined in Badakhshan's mountain caves—that's waiting in Chapter 04.",
        },
        recap: {
          expression: 'determined',
          text: "Geography mastered. Let's uncover ancient royal gemstones, thousand-year-old wind-catchers, and soaring kite festivals in Chapter 04.",
        },
      },
    },
    didYouKnow: {
      intro:
        'Royal blue **lapis lazuli** prized by Egyptian pharaohs and Renaissance painters, medieval wind-powered grain mills, and **Buzkashi** equestrian tradition reveal Afghanistan’s ingenuity.',
      items: [
        {
          category: 'Geography',
          title: 'Badakhshan Supplied the Ancient World’s Finest Lapis Lazuli',
          detail:
            'For over **6,000 years**, miners at **Sar-e-Sang** high in Afghanistan’s Badakhshan mountains extracted deep ultramarine **lapis lazuli**—inlaid into **Tutankhamun’s** golden burial mask in Egypt and ground into rare blue pigment for **Renaissance** paintings.',
        },
        {
          category: 'Innovation',
          title: 'Medieval Afghan & Persian Engineers Built Vertical-Axis Windmills',
          detail:
            'Long before European post windmills appeared, tenth-century engineers across arid **Sistan** (straddling western Afghanistan and eastern Iran) erected **panemone windmills** (*asbad*) harnessing fierce seasonal winds to grind wheat and lift irrigation water.',
        },
        {
          category: 'Culture',
          title: 'Nowruz Spring & Kite-Flying Traditions Brighten Mountain Valleys',
          detail:
            'Welcoming the vernal equinox (**Nowruz**) on 21 March brings *haft-mewa* seven-fruit compote, poetry gatherings, and festive **kite-flying** (*gudiparan bazi*), where colourful tissue-paper kites dance over Kabul’s terraced hillsides.',
        },
      ],
      recap: [
        'Badakhshan’s Sar-e-Sang mines supplied lapis lazuli to ancient Egypt and European master painters.',
        'Early vertical-axis windmills (*asbad*) harnessed Sistan’s desert gales over a thousand years ago.',
        'Nowruz spring feasts and seasonal kite-flying showcase enduring Afghan community warmth.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Imagine Tutankhamun's royal funeral mask gleaming with blue stone hauled across deserts and mountains straight from northern Afghanistan!",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Renaissance painters in Italy literally called lapis-lazuli pigment **ultramarine**—meaning 'beyond the sea'—because it arrived by caravan and ship all the way from Badakhshan.",
        },
        discoveriesB: {
          expression: 'happy',
          text: "And those tenth-century Sistan windmills spun vertically like revolving doors inside brick wind-towers, catching steady 120-day desert gales without ever shifting direction.",
        },
        recap: {
          expression: 'proud',
          text: "Tashakor! Afghanistan is stamped in MY ATLAS. Ready to travel northwest toward the Caucasus peaks next?",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Badakhshan lapis lazuli, Band-e-Amir's turquoise dams, and Silk Road minarets—Afghanistan is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Minaret and Archaeological Remains of Jam & Band-e-Amir', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/af', year: '2024' },
    { title: 'Afghanistan Country Profile & Geography', publisher: 'Encyclopaedia Britannica', url: 'https://www.britannica.com/place/Afghanistan', year: '2024' },
    { title: 'Sar-e-Sang Lapis Lazuli & Ancient Silk Road Trade', publisher: 'Metropolitan Museum of Art / Heilbrunn Timeline', url: 'https://www.metmuseum.org/toah', year: '2023' },
  ],
};
