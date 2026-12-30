import type { CountryExpeditionDossier } from '../../../types/expedition';

export const MONTENEGRO_DOSSIER: CountryExpeditionDossier = {
  code: 'me',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Where dark forested Dinaric peaks plunge almost vertically into the emerald waters of the Adriatic, Montenegro pairs medieval coastal citadels with Europe’s deepest river canyon.',
    locationExplanation:
      'Set on the Balkan Peninsula along the Adriatic Sea, Montenegro borders Croatia, Bosnia and Herzegovina, Serbia, Kosovo, and Albania.',
    nationalHighlight:
      'A 1:2 gold-bordered crimson banner bearing a **golden double-headed eagle**, alongside the UNESCO **Bay of Kotor** and the **1,300-metre Tara River Canyon**.',
    krisA1: {
      expression: 'friendly',
      text: 'Zdravo! Welcome to Montenegro—literally "Black Mountain." Look at that striking crimson flag trimmed in gold with a proud double-headed eagle.',
    },
    krisA2: {
      expression: 'explaining',
      text: 'In just a short drive from the Adriatic coast, limestone peaks shoot past 2,500 metres into dramatic karst highlands.',
    },
    krisA3: {
      expression: 'curious',
      text: 'A 1494 Cyrillic printing press, a 1,300-metre canyon, and a 2,000-year-old olive tree—shall we start Chapter 01?',
    },
  },
  chapters: {
    flag: {
      intro:
        'Adopted on **13 July 2004** (two years before Montenegro’s 2006 independence restoration), the national flag displays a **gold-bordered crimson field** charged with the royal **golden double-headed eagle** of the Petrović-Njegoš dynasty.',
      adoptedDate: '13 July 2004 (retained upon 2006 independence)',
      designerOrOrigin: 'Modernised from the 19th-century Kingdom of Montenegro royal standard',
      overview:
        'A 1:2 crimson-red rectangle framed by a thin golden border, centred with a crowned golden double-headed eagle holding a sceptre and orb, carrying a blue shield with a golden lion passant over green ground.',
      symbolsAndColors: [
        {
          name: 'Crimson Red Field',
          hex: '#C40308',
          proportionNote: 'Main 1:2 rectangular field',
          officialMeaning:
            'Recalls the historic Montenegrin *Alaj-barjak* battle banner, symbolising courage, sovereignty, and blood shed for freedom.',
        },
        {
          name: 'Golden Border & Double-Headed Eagle',
          hex: '#D3AE3B',
          proportionNote: 'Outer frame and centred royal eagle',
          officialMeaning:
            'Represents unity between church and state in historic Montenegro, royal dignity, and enduring national pride.',
        },
        {
          name: 'Blue Shield & Lion Passant',
          hex: '#1C5B9E',
          proportionNote: 'Chest escutcheon on the eagle',
          officialMeaning:
            'Honours the historic coat of arms of **Cetinje** and the Petrović-Njegoš rulers, with the golden lion symbolising episcopal authority.',
        },
      ],
      emblemNote:
        'Historically, Montenegrin flags often featured red-blue-white Pan-Slavic stripes; the 2004 design revived the **crimson-and-gold** royal war banner (*Alaj-barjak*).',
      evolution: [
        {
          era: '1852–1918',
          title: 'Principality & Kingdom Red–Blue–White / Alaj-barjak',
          summary:
            'Independent Montenegro flew Pan-Slavic red-blue-white tricolours with the white eagle alongside crimson-and-gold military standards.',
          colors: ['#C40308', '#1C5B9E', '#FFFFFF'],
          layout: 'horizontal',
        },
        {
          era: '1946–1993',
          title: 'Socialist Republic Red–Blue–White with Red Star',
          summary:
            'As a constituent republic of Yugoslavia, Montenegro flew the Pan-Slavic tricolour charged with a red star.',
          colors: ['#C40308', '#1C5B9E', '#FFFFFF'],
          layout: 'horizontal',
        },
        {
          era: '2004–Present',
          title: 'Gold-Bordered Crimson Eagle Banner',
          summary:
            'Adopted in July 2004 to establish a distinct national identity ahead of the 2006 independence referendum.',
          colors: ['#C40308', '#D3AE3B'],
          layout: 'emblem',
        },
      ],
      recap: [
        'Adopted in 2004, the 1:2 flag places a golden double-headed eagle inside a gold-bordered crimson field.',
        'The blue chest shield bears a golden lion passant from Montenegro’s historic Petrović-Njegoš arms.',
        'Crimson and gold revive the historic *Alaj-barjak* standard rather than the earlier Pan-Slavic stripes.',
      ],
      krisCommentary: {
        intro: {
          expression: 'surprised',
          text: 'Out of all the former Yugoslav republics, Montenegro is the only one that chose a rich crimson-and-gold banner instead of a striped tricolour.',
        },
        anatomy: {
          expression: 'explaining',
          text: 'Look closely at the eagle’s chest: inside that blue shield, a golden lion strides across a green hill beneath a golden sky.',
        },
        meanings: {
          expression: 'curious',
          text: 'Why a double-headed eagle? Like neighbours Serbia and Albania, Montenegro drew on Byzantine imperial heraldry to express sovereignty.',
        },
        evolution: {
          expression: 'explaining',
          text: 'Between 1993 and 2004 Montenegro briefly used a light-blue-centred tricolour, before adopting this bold 2004 design.',
        },
        recap: {
          expression: 'determined',
          text: 'Let us head into Chapter 02—from medieval Zeta and mountain prince-bishops to 2006 independence.',
        },
      },
    },
    history: {
      intro:
        'Protected by steep Dinaric limestone ridges, Montenegro preserved fierce mountain autonomy from medieval **Duklja** and **Zeta** through centuries of **Petrović-Njegoš** rule, **1878** recognition, Yugoslav federation, and **2006** independence.',
      ancientRoots:
        'Illyrian tribes and Roman province **Praevalitana** preceded Slavic settlement in medieval **Duklja** and **Zeta**. Venetian merchants later named the forested massif **Montenegro** (*Crna Gora*—"Black Mountain").',
      milestones: [
        {
          period: '1697–1878',
          title: 'Prince-Bishops (*Vladikas*) & Congress of Berlin Sovereignty',
          summary:
            'Ruled by hereditary **Petrović-Njegoš** prince-bishops in mountain capital **Cetinje**—including poet-ruler **Petar II Petrović-Njegoš**—Montenegro won formal international recognition at the **1878 Congress of Berlin**.',
          keyFigure: 'Petar II Petrović-Njegoš',
        },
        {
          period: '1918–1992',
          title: 'Kingdom into Yugoslavia',
          summary:
            'Becoming a kingdom in 1910, Montenegro merged into the **Kingdom of Serbs, Croats and Slovenes** in 1918 and later formed the smallest of **Socialist Yugoslavia’s** six republics.',
        },
        {
          period: '21 May / 3 June 2006–Present',
          title: 'Restored Sovereign Independence',
          summary:
            'Following a peaceful **May 2006 referendum** (55.5% in favour), Montenegro restored full independence on **3 June 2006**, joined **NATO in 2017**, and uses the euro unilaterally while pursuing EU membership.',
        },
      ],
      modernNation:
        'Today Montenegro balances coastal and mountain eco-tourism with maritime ports, hydropower, and European integration.',
      recap: [
        'Medieval Zeta and the highland Petrović-Njegoš dynasty kept mountain autonomy alive in Cetinje.',
        'The 1878 Congress of Berlin recognised Montenegro as an independent European state.',
        'Montenegro peacefully restored independence on 3 June 2006 after a referendum.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: 'How did a small mountain land resist full Ottoman conquest for centuries? Sheer limestone cliffs and fierce highland clans.',
        },
        roots: {
          expression: 'curious',
          text: 'Even the name *Crna Gora*—translated into Venetian Italian as *Monte Negro*—came from the dark pine forests cloaking Mount Lovćen.',
        },
        timeline: {
          expression: 'explaining',
          text: 'Petar II Petrović-Njegoš was both a 19th-century ruler and one of South Slavic literature’s greatest poets, buried atop Mount Lovćen.',
        },
        modern: {
          expression: 'happy',
          text: 'In 2006, Montenegro and Serbia parted ways peacefully by referendum—making Montenegro one of the world’s newest UN member states.',
        },
        recap: {
          expression: 'determined',
          text: 'Time for Chapter 03—let us sail into the Bay of Kotor and peer down the 1,300-metre Tara Canyon.',
        },
      },
    },
    country: {
      intro:
        'Montenegro packs an astonishing range of relief into **13,812 km²**: a sunlit Adriatic coast indented by the **Bay of Kotor**, high limestone **Dinaric Alps**, and **Lake Skadar** on the Albanian border.',
      landscapeOverview:
        'Along the coast, Venetian-walled ports hug the winding **Bay of Kotor** (*Boka Kotorska*)—a submerged river canyon (ria) framed by **Mount Lovćen**. Inland, karst plateaus rise toward **Durmitor National Park**, reaching **2,523 m** at **Zla Kolata** (Prokletije range) and **2,522 m** at **Bobotov Kuk**, split by the **Tara River Canyon**.',
      climateAndEcosystems:
        'Mediterranean summers warm olive and citrus groves along the coast, while snowy alpine winters blanket spruce forests, glacial "mountain eyes" lakes, brown bears, and Dalmatian pelicans on Lake Skadar.',
      features: [
        {
          name: 'Bay of Kotor (Boka Kotorska)',
          category: 'Coast',
          coords: [18.7683, 42.4247],
          metric: 'UNESCO ~28-km Adriatic submerged river ria',
          summary: 'Steep limestone peaks plunging straight into calm, fjord-like turquoise bays ringed by medieval stone towns.',
        },
        {
          name: 'Durmitor & Tara River Canyon',
          category: 'National Park',
          coords: [19.0481, 43.1536],
          metric: 'UNESCO ~1,300 m deep canyon (deepest in Europe)',
          summary: 'Glacial karst massif and emerald-water gorge carved by the Tara River.',
        },
        {
          name: 'Lake Skadar (Skadarsko Jezero)',
          category: 'Lake',
          coords: [19.2917, 42.1961],
          metric: 'Largest freshwater lake in the Balkans (~370–530 km²)',
          summary: 'Lily-padded karst wetland shared with Albania, vital for migrating birds and Dalmatian pelicans.',
        },
      ],
      majorCities: [
        { name: 'Podgorica', role: 'Capital & Morača Valley Hub', coords: [19.2594, 42.4304] },
        { name: 'Nikšić', role: 'Second City & Highland Industrial Centre', coords: [18.9444, 42.7731] },
        { name: 'Kotor', role: 'UNESCO Walled Venetian Bay Town', coords: [18.7712, 42.4247] },
        { name: 'Cetinje', role: 'Historic Royal Capital Beneath Mount Lovćen', coords: [18.9142, 42.3906] },
      ],
      recap: [
        'The Bay of Kotor is a dramatic submerged river canyon often mistaken for Europe’s southernmost fjord.',
        'Durmitor’s Tara River Canyon plunges ~1,300 m—the deepest river gorge in Europe.',
        'Lake Skadar on the southern border is the largest lake in the Balkan Peninsula.',
      ],
      krisCommentary: {
        intro: {
          expression: 'surprised',
          text: 'You can swim in the warm Adriatic before lunch and stand beside snow patches in Durmitor’s limestone peaks by mid-afternoon.',
        },
        landscape: {
          expression: 'explaining',
          text: 'Geographers love pointing out that the Bay of Kotor isn’t carved by glaciers like Norway’s fjords—it is an ancient river canyon flooded by rising seas.',
        },
        climate: {
          expression: 'curious',
          text: 'In the far north, the Tara River cuts a 1,300-metre-deep gash through Durmitor—second in depth worldwide only to the Grand Canyon system.',
        },
        landmarks: {
          expression: 'happy',
          text: 'Above Kotor, a zigzagging stone footpath climbs 1,350 steps straight up the cliff to San Giovanni Fortress.',
        },
        recap: {
          expression: 'proud',
          text: 'Ready for Chapter 04? Let us check out a 2,000-year-old olive tree and the Balkans’ first printed book.',
        },
      },
    },
    didYouKnow: {
      intro:
        'Millennia-old olive trees, Europe’s earliest South Slavic printing press, and Europe’s only wild rainforest remnant in Biogradska Gora shine in Montenegro.',
      items: [
        {
          category: 'Nature',
          title: 'Stara Maslina: Over 2,000 Years Old and Still Bearing Olives',
          detail:
            'Growing near **Bar** on the southern coast, the ancient olive tree **Stara Maslina** is estimated at **over 2,000 years old**—making it one of the oldest living trees in Europe, and it still produces olives.',
        },
        {
          category: 'Innovation',
          title: 'Cetinje’s 1494 Oktoih: First Cyrillic Printed Book in Southeastern Europe',
          detail:
            'Just decades after Gutenberg, **Đurađ Crnojević** set up a printing press at **Cetinje** and printed the *Oktoih* (*Octoechos*) in **1494**, the earliest state-sponsored Cyrillic book in Southeastern Europe.',
        },
        {
          category: 'Geography',
          title: 'The "Ecological State" Written into the Constitution',
          detail:
            'In **1991**, Montenegro declared itself an **Ecological State**—an aspiration later written into its **2007 constitution** alongside protection for primeval forests like **Biogradska Gora**.',
        },
      ],
      recap: [
        'Bar’s *Stara Maslina* olive tree has survived for more than 2,000 years.',
        'The Crnojević printing press at Cetinje produced the 1494 *Oktoih*, a landmark in Cyrillic publishing.',
        'Montenegro’s constitution explicitly defines it as an ecological state.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: 'An olive tree that was already a sapling during the Roman Empire and a 1494 mountain printing press—let us dive into Chapter 04.',
        },
        discoveriesA: {
          expression: 'surprised',
          text: 'Think of Stara Maslina near Bar: its gnarled trunk has weathered two millennia of storms and still sprouts silvery leaves and olives every autumn.',
        },
        discoveriesB: {
          expression: 'happy',
          text: 'And up in Biogradska Gora National Park, ancient beech and fir trees over 400 years old form one of Europe’s last true primeval forests.',
        },
        recap: {
          expression: 'proud',
          text: 'Hvala! Montenegro is stamped in MY ATLAS. Next we head southeast to ancient Lake Ohrid and the sunburst flag of North Macedonia!',
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: 'Crimson-and-gold eagle, Bay of Kotor, and 1,300-m Tara Canyon—Montenegro is stamped in MY ATLAS!',
  },
  sources: [
    { title: 'State Symbols & Constitution of Montenegro', publisher: 'Government of Montenegro', url: 'https://www.gov.me', year: '2024' },
    { title: 'Natural and Culturo-Historical Region of Kotor & Durmitor National Park', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org', year: '2024' },
    { title: 'Montenegro Geography, Population & Statistical Yearbook', publisher: 'MONSTAT Statistical Office of Montenegro', url: 'https://www.monstat.org', year: '2024' },
  ],
};
