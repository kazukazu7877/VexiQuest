import type { CountryExpeditionDossier } from '../../../types/expedition';

export const GEORGIA_DOSSIER: CountryExpeditionDossier = {
  code: 'ge',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Climbing steeply from warm Black Sea citrus groves up past jagged **Greater Caucasus** glaciers where medieval stone defense towers stand silent guard, Georgia blends an ancient **8,000-year winemaking tradition** with three unique indigenous alphabets.',
    locationExplanation:
      'Nestled strategically across the South Caucasus mountain crossroads between Eastern Europe and Western Asia (assigned to Western Asia in VexiQuest’s UN regional geography), Georgia faces the Black Sea west while bordering Russia north and Turkey, Armenia, and Azerbaijan south.',
    nationalHighlight:
      'Earth’s **oldest archaeological winemaking jars** (c. 6000 BCE, **Qvevri**), the planet’s **deepest known limestone caves** (**Veryovkina & Krubera**, >2,200 m down), and the **Five-Cross Flag** distinguish Georgia.',
    krisA1: {
      expression: 'friendly',
      text: "Gamarjoba! Welcome to Georgia! Count those bold crimson crosses—one sweeping big cross over white cradling four delicate curved **Bolnisi crosses** tucked into each quarter!",
    },
    krisA2: {
      expression: 'explaining',
      text: "Zoom along the towering snowy spine of the **Greater Caucasus** forming Georgia's entire northern wall—dropping right down past historic Tbilisi to Black Sea beaches at Batumi!",
    },
    krisA3: {
      expression: 'curious',
      text: "Why did medieval European knights look for the 'Golden Fleece' here, and how did Georgia build Earth's deepest caves? Let's explore!",
    },
  },
  chapters: {
    flag: {
      intro:
        'Adopted officially on **14 January 2004** following Georgia’s 2003 Rose Revolution—reviving the medieval **Kingdom of Georgia Five-Cross Standard** attested on 14th-century maritime charts—the banner displays five crimson crosses against snowy white.',
      adoptedDate: '14 January 2004 (medieval royal Five-Cross design documented 14th century)',
      designerOrOrigin: 'Restored from medieval Bagrationi Kingdom of Georgia heraldry (Pietro Vesconte portolan charts, c. 1320s)',
      overview:
        'A snowy white rectangle in 2:3 ratio divided cleanly edge-to-edge by a central crimson St George’s cross, bearing one small flared-arm crimson **Bolnisi cross** in each of the four white quarters.',
      symbolsAndColors: [
        {
          name: 'White Background Field',
          hex: '#FFFFFF',
          proportionNote: 'Full rectangle framing five red crosses',
          officialMeaning:
            'Symbolises innocence, purity, peace, and wisdom.',
        },
        {
          name: 'Large Central Red Cross (St George)',
          hex: '#FF0000',
          proportionNote: 'Edge-to-edge symmetric cross (width 1/5 height)',
          officialMeaning:
            'Honours **St George** (*Giorgi*), Georgia’s revered patron saint, symbolising courage, justice, love, and spiritual strength.',
        },
        {
          name: 'Four Crimson *Bolnisi* Crosses',
          hex: '#FF0000',
          proportionNote: 'Centred in all four corner quarters',
          officialMeaning:
            'Modelled directly after 5th-century stone carvings at **Bolnisi Sioni** church, uniting classical **Christian Five-Cross** heritage with historic Georgian royal statehood (*Bagrationi* Golden Age).',
        },
      ],
      evolution: [
        {
          era: '13th–15th Century',
          title: 'Medieval Bagrationi Kingdom Five-Cross Standard',
          summary:
            'Genoese maritime maps (such as Pietro Vesconte’s 1321 chart) drew the Five-Cross red-on-white banner flying squarely over Tbilisi and Black Sea ports during Georgia’s medieval Golden Age.',
          colors: ['#FFFFFF', '#FF0000'],
          layout: 'emblem',
        },
        {
          era: '1918–1921 & 1990–2004',
          title: 'Wine-Dark Maroon Flag With Black–White Canton',
          summary:
            'During the brief 1918–1921 Democratic Republic and the first 13 years after 1991 Soviet collapse, Georgia flew deep cornelian-red (*shindisperi*) boxed by black-and-white stripes in the upper hoist.',
          colors: ['#800020', '#000000', '#FFFFFF'],
          layout: 'canton',
        },
        {
          era: '2004–Present',
          title: 'Restored Five-Cross National Flag',
          summary:
            'Enacted by Parliament in January 2004 cleanly replacing the maroon 1990 design with crisp bright white and five crimson Bolnisi-St George crosses.',
          colors: ['#FFFFFF', '#FF0000'],
          layout: 'emblem',
        },
      ],
      recap: [
        'Known historically as the Five-Cross Flag, reviving 14th-century Kingdom of Georgia maritime emblems.',
        'White signifies purity and peace; crimson red honours courage and St George alongside 5th-century Bolnisi crosses.',
        'Adopted in its current crisp form on 14 January 2004.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Do NOT mix up England's St George cross with Georgia! Both paint a bold crimson cross on snowy white—yet **Georgia adds four curved *Bolnisi* crosses neatly inside every white corner**!",
        },
        anatomy: {
          expression: 'curious',
          text: "Notice those four tiny corner crosses aren't simple straight '+' shapes—their flared curved arms match genuine **5th-century stone carvings** found at **Bolnisi Sioni Basilica** south of Tbilisi!",
        },
        meanings: {
          expression: 'happy',
          text: "Remember too how Georgians call themselves **Sakartvelo**—while international names derive either from Persian/Greek *Georgia* (*Gurjistan*) or patron St George!",
        },
        evolution: {
          expression: 'surprised',
          text: "Check historic 1990–2003 stamps or Olympic jerseys: back then Georgia actually flew a deep **dark wine-burgundy** flag with black-and-white hoist boxes before switching back cleanly to the bright Five-Cross flag in 2004!",
        },
        recap: {
          expression: 'determined',
          text: "Next stop Chapter 02—Colchis Golden Fleece legends, Queen Tamar's 12th-century Golden Age, and modern Tbilisi!",
        },
      },
    },
    history: {
      intro:
        'Steeped in ancient Bronze Age **Colchis** (celebrated in Greek *Argonauts* myth) and **Iberia**—converting early to Christianity around **337 CE** and blooming during **King David IV & Queen Tamar’s 11th–13th century Golden Age**—Georgia safeguarded its distinct language across Ottoman/Persian invasions, Russian/Soviet incorporation, and **1991** independence.',
      ancientRoots:
        'Dating back over 1.8 million years at early hominid site **Dmanisi** (oldest confirmed hominid skulls outside Africa!) and flourishing in Classical **Colchis** and **Kartli/Iberia**, Georgians crafted distinct curvilinear **Asomtavruli**, **Nuskhuri**, and graceful **Mkhedruli** alphabets now recognised by UNESCO.',
      milestones: [
        {
          period: '1089–1213',
          title: 'Medieval Golden Age of King David IV & Queen Tamar',
          summary:
            'Reclaiming Tbilisi in **1122** and founding **Gelati Monastery** Academy, **David IV "the Builder"** and great ruler **Queen Tamar** ushered peace, religious tolerance, and **Shota Rustaveli’s** masterpiece epic *The Knight in the Panther’s Skin*.',
          keyFigure: 'King David IV & Queen Tamar',
        },
        {
          period: '1801–1991',
          title: 'Russian Empire, 1918 Democratic Republic & Soviet Era',
          summary:
            'Absorbed piecemeal by Tsarist Russia after 1801, Georgia built Asia-Europe’s earliest brief parliamentary **Democratic Republic (1918–1921)** granting equal female voting rights before Red Army incorporation into the USSR until **9 April 1991** independence.',
        },
        {
          period: '2003–Present',
          title: 'Rose Revolution, Reforms & Euro-Caucasus Hub',
          summary:
            'Following turbulent 1990s civil conflicts and the peaceful **2003 Rose Revolution** reforming bureaucracy and policing (amid unresolved territorial disputes in **Abkhazia** and **South Ossetia**), modern Georgia serves as an open Black Sea–Caspian energy, wine, and mountain tourism corridor earning EU candidate status in **2023**.',
        },
      ],
      modernNation:
        'Powered by **Black Sea rail-pipeline transit**, mountain **hydroelectricity**, distinctive ancient-method **Qvevri wines**, copper mining, and flourishing culinary hospitality (*Supra* feasts), Georgia bridges Caucasus valleys and Europe.',
      recap: [
        'At Dmanisi, archaeologists unearthed 1.8-million-year-old human ancestors—oldest known outside Africa.',
        'King David IV and Queen Tamar led Georgia’s 12th-century Cultural Golden Age anchored around Tbilisi and Gelati.',
        'Georgia’s three historical alphabets and 1991 independence highlight remarkable cultural endurance.',
      ],
      krisCommentary: {
        intro: {
          expression: 'surprised',
          text: "Wait until you check archaeological news from southern **Dmanisi**: **1.8 million years ago**, early hominid ancestors walked out of Africa right into lush Georgian hills—making Dmanisi Eurasia's oldest known prehistoric site!",
        },
        roots: {
          expression: 'curious',
          text: "Read a street sign in **Tbilisi**: Georgia's swirling **Mkhedruli** letters look uniquely curved like calligraphy waves, completely unrelated to Cyrillic, Greek, or Arabic scripts!",
        },
        timeline: {
          expression: 'happy',
          text: "Queen **Tamar** (ruled 1184–1213) was so respected as a sovereign monarch that Georgians still honour her as *Mepe*—meaning King/Sovereign—in poetry and frescoes!",
        },
        modern: {
          expression: 'explaining',
          text: "Down in western **Kutaisi** and Batumi, gleaming cable-cars, stone canyons, and seaside botanical gardens welcome millions of hikers every year.",
        },
        recap: {
          expression: 'determined',
          text: "Climb 5,193-metre Greater Caucasus peaks and medieval stone defense towers in Chapter 03!",
        },
      },
    },
    country: {
      intro:
        'Rimmed across its entire northern sky by Europe–Asia’s soaring snow-wall **Greater Caucasus Range** and bordered south by green forested **Lesser Caucasus** ridges, compact **69,700 km²** Georgia cascades westward into humid Black Sea palm groves and dry eastern steppe valleys.',
      landscapeOverview:
        'Glacier-armoured **Greater Caucasus** peaks soar to **Mount Shkhara (5,193 m)** above isolated medieval tower valleys (**Upper Svaneti** & **Tusheti**) and dramatic **Mount Kazbek (5,054 m)**; rivers split cleanly across **Likhi Range**—flowing westward via the **Rioni** toward humid **Colchis marshes** or eastward down the **Mtkvari (Kura)** past cliff-carved **Tbilisi**.',
      climateAndEcosystems:
        'Warm humid Black Sea breezes bathe coastal tea and tangerine hills near Batumi while **Kakheti**’s sunny eastern river valleys ripen sweet grapes below snowy alpine peaks sheltering Caucasian turs, brown bears, and rare migratory raptors (**Batumi bottleneck**).',
      features: [
        {
          name: 'Mount Shkhara & Upper Svaneti Towers',
          category: 'Mountain',
          coords: [43.112, 43.001],
          metric: '5,193 m (highest peak in Georgia) · UNESCO medieval stone *koshki*',
          summary: 'Towering ice wall overlooking isolated alpine valleys bristling with 9th–13th century family watchtowers.',
        },
        {
          name: 'Uplistsikhe & Vardzia Cliff Cave Cities',
          category: 'Landmark',
          coords: [43.284, 41.378],
          metric: '12th-century multi-storey honeycomb monastic city in rock cliff',
          summary: 'Over 600 interconnected rooms, halls, and secret tunnels carved vertically into sheer Erusheti volcanic stone.',
        },
        {
          name: 'Kolkhida (Colchic) Rainforests & Wetlands',
          category: 'National Park',
          coords: [41.7, 42.1],
          metric: 'UNESCO ~80-million-year-old subtropical wetland & rainforest refuge',
          summary: 'Ancient wet coastal forest relic preserving unique plants alongside Mtirala and Kobuleti boardwalk swamps.',
        },
      ],
      majorCities: [
        { name: 'Tbilisi', role: 'Mtkvari Gorge National Capital & Sulfur Baths', coords: [44.8271, 41.7151] },
        { name: 'Batumi', role: 'Black Sea Subtropical Port & Boulevard City', coords: [41.6168, 41.6367] },
        { name: 'Kutaisi', role: 'Western Rioni Colchis Hub Near Prometheus Cave', coords: [42.7059, 42.2679] },
        { name: 'Rustavi', role: 'Southeastern Industrial Hub Near Tbilisi', coords: [45.0000, 41.5495] },
      ],
      recap: [
        'Greater Caucasus granite ridges climb cleanly to 5,193-m Mount Shkhara along northern borders.',
        'Subtropical humid Black Sea coastlines contrast sharply with dry sun-drenched eastern Kakheti vineyards.',
        'UNESCO Upper Svaneti preserves hundreds of medieval stone family watchtowers below snow-draped cliffs.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Trace rain hitting central Georgia's **Likhi mountain spine**: clouds piling east off the **Black Sea** dump lush tropical rains across Batumi banana palms—while leaving **Kakheti** cleanly sunny and dry for vineyards right past the mountain tunnel!",
        },
        landscape: {
          expression: 'surprised',
          text: "Walk through high **Ushguli** in Upper Svaneti (sitting over 2,100 m up!): literally **dozens of 25-metre square medieval stone defense towers** soar above every wooden house with glacier-iced **Mount Shkhara** filling the backyard!",
        },
        climate: {
          expression: 'curious',
          text: "Every autumn above coastal **Batumi**, over **one MILLION migrating birds of prey** funnel past the tight Black Sea shoreline and Caucasus cliff corridor!",
        },
        landmarks: {
          expression: 'happy',
          text: "Right below central **Tbilisi**'s painted wooden balconies bubble naturally steaming **sulfur springs (*Abanotubani*)**—which actually gave Tbilisi its name (*'tbili'* = warm)!",
        },
        recap: {
          expression: 'determined',
          text: "Uncover 8,000-year-old buried clay wine jars AND Earth's deepest limestone abysses in Chapter 04!",
        },
      },
    },
    didYouKnow: {
      intro:
        'Eight-thousand-year-old buried clay wine vessels, the planet’s deepest underground cave chambers, and three distinct living UNESCO alphabets distinguish Georgia.',
      items: [
        {
          category: 'Culture',
          title: 'Archaeologists Confirm Georgia’s 8,000-Year *Qvevri* Winemaking Heritage',
          detail:
            'Dated to **~6000 BCE** via grape-seed residue inside clay amphorae near Shulaveri, Georgia preserves Earth’s **oldest continuous winemaking tradition**—fermenting juice naturally underground inside beeswax-lined **Qvevri** egg-shaped clay jars (UNESCO Intangible Heritage, **2013**).',
        },
        {
          category: 'Geography',
          title: 'Karst Caverns in Georgia Hold the Deepest Caves Known on Planet Earth',
          detail:
            'Carved deeply down fractured **Arabika Massif** limestone above the Black Sea, **Veryovkina Cave (~2,212–2,223 m)** and neighbouring **Krubera–Voronya Cave (~2,197 m)** descend deeper beneath surface rock than any other surveyed caves on Earth.',
        },
        {
          category: 'Tradition',
          title: 'Traditional Georgian *Supra* Feasts & Polyphonic Singing Hold UNESCO Honour',
          detail:
            'Anchored by a poetic toastmaster (**Tamada**) guiding multi-course hospitality with cheese-filled **Khachapuri** bread and **Khinkali** dumplings, ancient three-part vocal **Georgian Polyphonic Singing** even rides aboard NASA’s **Voyager Golden Record** into interstellar space!',
        },
      ],
      recap: [
        '6000 BCE clay Qvevri residues confirm Georgia as Earth’s earliest known continuous wine-producing region.',
        'Western Caucasus Arabika karst contains Earth’s two deepest explored caves: Veryovkina and Krubera (>2,190 m deep).',
        'Georgian polyphonic song *Chakrulo* was sent outward into deep space aboard NASA’s Voyager Golden Record.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "6000 BCE underground wine jars, two-kilometre-deep mountain caves, and Georgian folk singing flying past Pluto on NASA's Voyager—Chapter 04!",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Pause a second over NASA's **1977 Voyager Golden Record** playlist: alongside Bach, Beethoven, and Chuck Berry sits **Georgian traditional choir song *Chakrulo***—floating clear past our solar system!",
        },
        discoveriesB: {
          expression: 'happy',
          text: "Look closely at **Adjaruli Khachapuri** served hot along Black Sea cafes—a golden crisp boat-shaped loaf cradling bubbling melted sulguni cheese topped right from the oven!",
        },
        recap: {
          expression: 'proud',
          text: "Didi madloba! Georgia is stamped in MY ATLAS! Ready to sail straight south across Arabia's Frankincense Sea to Oman?",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Svaneti stone towers, 8,000-year *Qvevri* wine history, and Voyager polyphony—Georgia is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Upper Svaneti, Gelati Monastery, Colchic Rainforests, Alphabets & Qvevri', publisher: 'UNESCO World Heritage & ICH', url: 'https://whc.unesco.org/en/statesparties/ge', year: '2024' },
    { title: 'Dmanisi Hominid Discoveries & Earliest Winemaking Residue (6000 BCE)', publisher: 'PNAS / Georgian National Museum', url: 'https://museum.ge', year: '2023' },
    { title: 'Georgia Country Profile & Statistics', publisher: 'World Bank / Geostat', url: 'https://www.worldbank.org/en/country/georgia', year: '2023' },
  ],
};
