import type { CountryExpeditionDossier } from '../../../types/expedition';

export const VATICAN_CITY_DOSSIER: CountryExpeditionDossier = {
  code: 'va',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Enclosed completely within stone Leonine walls in western **Rome**, **Vatican City** is Earth’s smallest independent sovereign state—housing **St Peter’s Basilica**, **Michelangelo’s Sistine Chapel**, and **centuries of Renaissance art and astronomical archives**.',
    locationExplanation:
      'An independent city-state **enclave** located entirely inside **Rome, Italy** in **Southern Europe**, resting atop **Vatican Hill** just west of the **Tiber River**.',
    nationalHighlight:
      'One of only **two square sovereign flags** on Earth alongside Switzerland, the **world’s smallest UN-recognised state (`0.44 km²`)**, **1929 Lateran Treaty** sovereignty, and the historic **Pontifical Swiss Guard** define Vatican City.',
    krisA1: {
      expression: 'friendly',
      text: "Salve! Welcome to Vatican City. Look closely at that crisp **1:1 square** outline—only Switzerland and Vatican City fly square national flags among sovereign states.",
    },
    krisA2: {
      expression: 'explaining',
      text: "Zoom straight into Rome on the map: Vatican City covers just **0.44 square kilometres**—small enough to stroll along its entire outer border in under an hour.",
    },
    krisA3: {
      expression: 'curious',
      text: "Even at under half a square kilometre, Vatican City has its own railway track, radio station, observatory, and post office—let's explore all four chapters.",
    },
  },
  chapters: {
    flag: {
      intro:
        'Adopted officially on **7 June 1929** following the **Lateran Treaty** establishing the modern Vatican City State, this iconic **1:1 square** yellow-and-white banner displays the crossed **Keys of Saint Peter** beneath the papal tiara.',
      adoptedDate: '7 June 1929 (yellow-and-white Papal States colours date to 1808)',
      designerOrOrigin: 'Adopted under the 1929 Fundamental Law of Vatican City State from 1808 Papal Guard colours',
      overview:
        'A **1:1 square** flag divided vertically into two equal halves—**gold (yellow)** at the hoist and **white** on the fly—charged on the white half with the **crossed gold and silver Keys of Saint Peter** tied with a red cord beneath the triple-crowned **papal tiara**.',
      symbolsAndColors: [
        {
          name: 'Gold (Yellow) & White Halves',
          hex: '#FFE000',
          proportionNote: 'Left vertical yellow (#FFE000) and right vertical white (#FFFFFF) halves',
          officialMeaning:
            'Trace back to **1808** when Pope Pius VII replaced red-and-yellow with **gold and silver-white**—traditional heraldic metals echoing the gold and silver Keys of the Kingdom.',
        },
        {
          name: 'Crossed Keys of Saint Peter & Papal Tiara',
          hex: '#CE9D09',
          proportionNote: 'Centred on the white fly half',
          officialMeaning:
            'The **gold and silver keys** symbolise spiritual and earthly authority entrusted to Saint Peter, topped by the historic **triple papal tiara**.',
        },
      ],
      evolution: [
        {
          era: '1808–1870',
          title: 'Papal States Yellow–White Banner',
          summary:
            'Pope Pius VII adopted the yellow-and-white vertical colours in 1808 for Papal forces until Italian unification absorbed the Papal States in 1870.',
          colors: ['#FFE000', '#FFFFFF'],
          layout: 'vertical',
        },
        {
          era: '1929–Present',
          title: 'Vatican City State Square Flag',
          summary:
            'Confirmed on 7 June 1929 after the Lateran Treaty created Vatican City as an independent sovereign state.',
          colors: ['#FFE000', '#FFFFFF', '#CE9D09'],
          layout: 'vertical',
        },
      ],
      recap: [
        'Vatican City and Switzerland are the only two sovereign states with strictly 1:1 square national flags.',
        'Gold and white halves match the heraldic gold and silver Keys of Saint Peter on the white side.',
        'Adopted on 7 June 1929 alongside the Lateran Treaty establishing Vatican City State.',
      ],
      krisCommentary: {
        intro: {
          expression: 'surprised',
          text: "Spot the rare geometry quiz favourite: **Vatican City** and **Switzerland** are the only two sovereign states on Earth with **1:1 square flags**.",
        },
        anatomy: {
          expression: 'explaining',
          text: "Look closely at those two crossed keys on the white half—**one is gold (pointing outward) and one is silver**, tied neatly together by a crimson cord.",
        },
        meanings: {
          expression: 'curious',
          text: "Notice too that in traditional heraldry rules, placing yellow ('gold') next to white ('silver') breaks the ordinary rule of tinctures—done intentionally for the **Keys of Peter**.",
        },
        evolution: {
          expression: 'friendly',
          text: "Adopted right in June 1929 when Vatican City emerged from the Lateran Treaty.",
        },
        recap: {
          expression: 'determined',
          text: "Next stop Chapter 02—from ancient Roman Circus of Nero and Constantine's basilica through the Papal States to the 1929 Lateran Treaty.",
        },
      },
    },
    history: {
      intro:
        'Built atop **Vatican Hill** where **Emperor Constantine** erected the first basilica over **Saint Peter’s** burial site in the **4th century**, the **Holy See** governed the central Italian **Papal States** for over a millennium before the **1929 Lateran Treaty** established compact **Vatican City**.',
      ancientRoots:
        'In classical Rome, *Ager Vaticanus* hosted Emperor Caligula and Nero’s chariot circus beside marshes west of the Tiber; around **324–326 CE**, **Emperor Constantine** built **Old St Peter’s Basilica**, drawing European pilgrims for over a thousand years.',
      milestones: [
        {
          period: '1506–1626',
          title: 'Renaissance Reconstruction & Sistine Masterworks',
          summary:
            'Under **Pope Julius II** and **Pope Paul V**, architects **Bramante, Michelangelo, Raphael, and Bernini** built modern **St Peter’s Basilica**, painted the **Sistine Chapel** ceiling (**1508–1512**), and framed the vast colonnaded square.',
          keyFigure: 'Michelangelo Buonarroti & Gian Lorenzo Bernini',
        },
        {
          period: '1870–1929',
          title: 'The Roman Question & 1929 Lateran Treaty',
          summary:
            'After Italian unification ended the Papal States in **1870**, popes remained within the Vatican for 59 years until **11 February 1929**, when the **Lateran Treaty** recognised Vatican City as an independent microstate.',
          keyFigure: 'Pope Pius XI & Cardinal Pietro Gasparri',
        },
        {
          period: '1929–Present',
          title: 'UNESCO City-State & Global Diplomatic Presence',
          summary:
            'Declared a **UNESCO World Heritage Site** in its entirety in **1984**, Vatican City serves as the territorial base of the **Holy See**, which holds Permanent Observer status at the United Nations.',
        },
      ],
      modernNation:
        'An **ecclesiastical sovereign city-state** governed by the Pope through the Governorate, maintaining diplomatic ties across over 180 nations and guarding priceless manuscripts inside the **Vatican Apostolic Library**.',
      recap: [
        'Emperor Constantine built the original St Peter’s Basilica around 326 CE; Renaissance masters rebuilt it in 1506–1626.',
        'The 11 February 1929 Lateran Treaty formally established independent Vatican City State.',
        'The entire 0.44 km² state was inscribed as a UNESCO World Heritage Site in 1984.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Stand in **St Peter's Square** and you are looking at nearly **two thousand years** of Roman and Renaissance history stacked onto one hillside.",
        },
        roots: {
          expression: 'curious',
          text: "That tall ancient Egyptian red-granite **obelisk** in the centre of St Peter's Square was actually hauled from Egypt to Rome under Emperor Caligula in **37 CE**.",
        },
        timeline: {
          expression: 'surprised',
          text: "In **1506**, Pope Julius II hired **Swiss mercenaries** as his personal bodyguard—and **520+ years later**, the **Pontifical Swiss Guard** still protects Vatican gates.",
        },
        modern: {
          expression: 'happy',
          text: "In **1984**, UNESCO inscribed the **entire country** of Vatican City—all 44 hectares—onto the World Heritage list.",
        },
        recap: {
          expression: 'determined',
          text: "Let's walk every square metre from St Peter's dome to the manicured Vatican Gardens in Chapter 03.",
        },
      },
    },
    country: {
      intro:
        'Occupying **44 hectares (`0.44 km²`)** atop gentle **Vatican Hill** (`~75 m` peak), Vatican City divides naturally between monumental **St Peter’s Basilica and Square** on the east and lush walled **Vatican Gardens** and **Vatican Museums** across the western ridge.',
      landscapeOverview:
        'Surrounded along three sides by massive 9th- and 16th-century **Leonine and Renaissance walls**, roughly **half of Vatican City** comprises manicured **Vatican Gardens** (*Giardini Vaticani*) terraced with Italian fountains, umbrella pines, and cypresses, while **St Peter’s Dome** rises **136.57 metres** above the travertine piazza.',
      climateAndEcosystems:
        'Enjoying Rome’s sunny Mediterranean climate, the quiet walled **Vatican Gardens** provide an unexpected urban sanctuary for songbirds, hedgehogs, and centuries-old botanical trees.',
      features: [
        {
          name: 'St Peter’s Basilica & Bernini Colonnade',
          category: 'Landmark',
          coords: [12.4539, 41.9022],
          metric: '136.57 m tall dome — world’s largest Christian basilica interior',
          summary: 'Monumental Renaissance church embracing St Peter’s elliptical travertine square with 284 Doric columns.',
        },
        {
          name: 'Vatican Gardens (Giardini Vaticani)',
          category: 'Plain',
          coords: [12.45, 41.9035],
          metric: '~23 hectares (~50% of total national territory)',
          summary: 'Terraced medieval-to-Baroque botanical parkland climbing gentle Vatican Hill.',
        },
        {
          name: 'Vatican Museums & Sistine Chapel',
          category: 'Landmark',
          coords: [12.4544, 41.9065],
          metric: '~7 km of historic gallery corridors & Renaissance fresco halls',
          summary: 'Palace wings housing classical sculptures, Raphael Rooms, and Michelangelo’s ceiling.',
        },
      ],
      majorCities: [
        { name: 'Vatican City (Città del Vaticano)', role: 'Sovereign City-State & St Peter’s Piazza', coords: [12.4534, 41.9029] },
        { name: 'Governorate & Leonine Quarter', role: 'Administrative Seat, Museums & Railway Station', coords: [12.4508, 41.9016] },
      ],
      recap: [
        'Covering 0.44 km², Vatican City is Earth’s smallest internationally recognised sovereign state.',
        'Roughly half of the country consists of green terraced Vatican Gardens atop Vatican Hill.',
        'St Peter’s Basilica dome reaches 136.57 metres above Bernini’s colonnaded piazza.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "On a scaled map of Rome, **Vatican City** covers roughly **one-eighth the size of New York's Central Park**.",
        },
        landscape: {
          expression: 'curious',
          text: "Surprise—nearly **half of Vatican City** isn't stone palaces at all, but peaceful green **Vatican Gardens** dotted with fountains and umbrella pines.",
        },
        climate: {
          expression: 'friendly',
          text: "Climb the narrow spiral steps inside **Michelangelo's St Peter's Dome** and you can see clear across all of Vatican City and historic Rome at once.",
        },
        landmarks: {
          expression: 'explaining',
          text: "Remember there is no airport inside Vatican City—just a **heliport** tucked into the western garden corner.",
        },
        recap: {
          expression: 'determined',
          text: "Discover Earth's shortest national railway, colourful Swiss Guard uniforms, and papal astronomers in Chapter 04.",
        },
      },
    },
    didYouKnow: {
      intro:
        'A 300-metre railway network, a centuries-old Renaissance guard, and one of Europe’s earliest astronomical observatories highlight Vatican City.',
      items: [
        {
          category: 'Geography',
          title: 'Vatican City Operates the World’s Shortest National Railway (~300 Metres)',
          detail:
            'Built in **1930–1934** connecting Italy’s Rome–Viterbo line through a stone arch into **Città del Vaticano** marble station, the **Vatican Railway** contains roughly **300 metres** of track inside sovereign borders—making it Earth’s shortest national rail network.',
        },
        {
          category: 'Tradition',
          title: 'The Pontifical Swiss Guard Dates Continuously Back to 1506',
          detail:
            'Serving **over five centuries** since arriving for Pope Julius II in **January 1506**, the **Pontifical Swiss Guard** remains one of the world’s oldest active military units, famously wearing blue-gold-red Renaissance gala uniforms.',
        },
        {
          category: 'Innovation',
          title: 'The Gregorian Calendar & Vatican Observatory Connect Science and History',
          detail:
            'Guided by Vatican astronomers **Luigi Lilio** and **Christopher Clavius**, **Pope Gregory XIII** introduced our modern **Gregorian calendar** in **1582**, and the **Vatican Observatory** (*Specola Vaticana*) still runs active astrophysics research today.',
        },
      ],
      recap: [
        'At ~300 metres inside Vatican borders, the Vatican Railway is Earth’s shortest national rail system.',
        'The Pontifical Swiss Guard has served continuously since January 1506.',
        'Vatican astronomers helped design the 1582 Gregorian calendar still used globally.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "World's shortest railway, 520-year-old Swiss Guards, and the 1582 calendar reform—here is Chapter 04.",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Notice too: ATMs inside Vatican City famously offer **Latin** alongside Italian and English on their welcome screens.",
        },
        discoveriesB: {
          expression: 'curious',
          text: "Even **Vatican Radio** (founded in 1931 with Guglielmo Marconi) broadcasts from antennas inside those quiet hilltop gardens.",
        },
        recap: {
          expression: 'proud',
          text: "Gratias tibi! Vatican City is stamped cleanly in MY ATLAS.",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "1:1 square keys banner, St Peter’s Dome, and the 300-metre railway—Vatican City is stamped in MY ATLAS.",
  },
  sources: [
    { title: 'Vatican City — Complete Inscribed Property', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/list/286/', year: '2024' },
    { title: 'Official State Portal of Vatican City (vaticanstate.va) — Flag, History & Geography', publisher: 'Governorate of Vatican City State', url: 'https://www.vaticanstate.va/en/', year: '2024' },
    { title: 'Vatican Observatory & Gregorian Calendar Heritage', publisher: 'Vatican Observatory', url: 'https://www.vaticanobservatory.org', year: '2023' },
  ],
};
