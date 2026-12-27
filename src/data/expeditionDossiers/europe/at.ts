import type { CountryExpeditionDossier } from '../../../types/expedition';

export const AUSTRIA_DOSSIER: CountryExpeditionDossier = {
  code: 'at',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Cradled across the Eastern Alps where snowy glacier peaks tumble down toward the meandering Danube river plain, Austria links centuries of symphonic music, Baroque Vienna palaces, and Alpine engineering.',
    locationExplanation:
      'Landlocked at the heart of Central Europe bordering Germany, the Czech Republic, Slovakia, Hungary, Slovenia, Italy, Switzerland, and Liechtenstein, Austria’s Alps occupy nearly two-thirds of its territory.',
    nationalHighlight:
      'One of Earth’s very oldest still-flown national flag designs—the red-white-red *Bindenschild* attested cleanly from **1230**—paired with Vienna’s famed UNESCO coffeehouses and the world’s earliest mountain Semmering railway.',
    krisA1: {
      expression: 'friendly',
      text: "Grüß Gott! Welcome to Austria! Look closely at those three clean horizontal bars—crimson, snowy white, crimson—a medieval design attested back to the year 1230!",
    },
    krisA2: {
      expression: 'explaining',
      text: "Follow the Danube flowing east past Vienna while the soaring Eastern Alps cover more than 62% of Austria—climbing up to 3,798-metre Grossglockner!",
    },
    krisA3: {
      expression: 'curious',
      text: "Over 900-year-old salt tunnels in Hallstatt, Europe's oldest continually working zoo in Schönbrunn, and the historic 1854 Semmering mountain train—shall we explore all four chapters?",
    },
  },
  chapters: {
    flag: {
      intro:
        'Rooted in the Babenberg ducal *Bindenschild* shield attested reliably in **1230** under Duke Frederick II of Austria (and famed in medieval chronicler legend around **1191 Acre**), Austria’s horizontal red-white-red triband stands alongside Denmark’s *Dannebrog* as one of the world’s oldest continuous national flag patterns.',
      adoptedDate: '1 May 1945 (Republic 21 October 1919; Babenberg coat-of-arms documented 1230)',
      designerOrOrigin: 'Medieval Babenberg Babenberg-Habsburg Bindenschild banner (13th century)',
      overview:
        'Three equal horizontal stripes in 2:3 ratio—crimson red, white, crimson red (*Bindenschild*); the state/service banner mounts Austria’s black single-headed eagle holding hammer, sickle (honouring workers & farmers), and broken chains (1945 liberation).',
      symbolsAndColors: [
        {
          name: 'Crimson Red Outer Bands',
          hex: '#ED2939',
          proportionNote: 'Top and bottom thirds',
          officialMeaning:
            'Historically derived from Babenberg red heraldry and famed siege legend—interpreted traditionally as civic courage and defence of the homeland.',
        },
        {
          name: 'Central White Band',
          hex: '#FFFFFF',
          proportionNote: 'Middle horizontal third',
          officialMeaning:
            'Symbolises peace, Danube waters crossing the realm, and civic purity (reputed in popular legend to mark the clean belt strip left unstained after battle).',
        },
      ],
      evolution: [
        {
          era: '1230–1804',
          title: 'Archduchy Babenberg–Habsburg *Bindenschild* Red–White–Red',
          summary:
            'Flown on Austrian vessels and heraldic banners across Central Europe centuries before modern nation-states consolidated.',
          colors: ['#ED2939', '#FFFFFF'],
          layout: 'horizontal',
        },
        {
          era: '1804–1918',
          title: 'Habsburg Imperial Black–Gold Dynasty Standard',
          summary:
            'While merchant fleets and provinces cherished red-white-red, imperial state administrations flew Habsburg black-over-gold before the 1918 Republic.',
          colors: ['#000000', '#FFD100'],
          layout: 'horizontal',
        },
        {
          era: '1919 / 1945–Present',
          title: 'Republic of Austria Red–White–Red Banner',
          summary:
            'Adopted formally by the First Republic in 1919 and restored cleanly on 1 May 1945 following WWII liberation.',
          colors: ['#ED2939', '#FFFFFF'],
          layout: 'horizontal',
        },
      ],
      recap: [
        'Attested reliably back to 1230 on medieval Babenberg ducal seals—among the oldest flag designs on Earth.',
        'Equal red-white-red horizontal bars frame a crisp symmetric 2:3 banner.',
        'Restored permanently on 1 May 1945 after World War II ended.',
      ],
      krisCommentary: {
        intro: {
          expression: 'surprised',
          text: "Think about holding virtually the EXACT same stripe layout since 1230! Only Denmark's white cross claims comparable continuous medieval longevity across Europe!",
        },
        anatomy: {
          expression: 'curious',
          text: "Remember never to confuse Austria (horizontal red-white-red stripes in 2:3 ratio) with vertical Peru (red-white-red upright columns) or deep maroon Latvia (narrow thin central white stripe)!",
        },
        meanings: {
          expression: 'explaining',
          text: "Popular medieval legend claims Duke Leopold V's blood-soaked white cloak stayed clean purely beneath his leather sword belt in 1191—while historians trace the actual seal clearly to 1230.",
        },
        evolution: {
          expression: 'happy',
          text: "Notice how Austria's State Eagle even carries broken silver ankle chains added in 1945 to symbolize hard-won liberation into peaceful neutral republic life.",
        },
        recap: {
          expression: 'determined',
          text: "Next stop Chapter 02—Hallstatt Iron Age salt miners, Habsburg musical Vienna, and 1955 neutrality!",
        },
      },
    },
    history: {
      intro:
        'Prehistoric Iron Age salt miners at Hallstatt inaugurate rich Austrian chapters passing through Roman Danube forts, six centuries of **Habsburg** European monarchy, classic Vienna symphonies, devastating 20th-century fractures, and sovereign post-1955 neutrality.',
      ancientRoots:
        'Rich alpine rock-salt galleries around **Hallstatt** nourished Europe’s entire Early Iron Age **Hallstatt Culture** (~800–450 BCE) trading salt across the continent; centuries later Roman frontier garrisons founded **Vindobona (Vienna)** and Carnuntum along the Danube.',
      milestones: [
        {
          period: '1278–1918',
          title: 'Habsburg Monarchy, Baroque Vienna & Austro-Hungarian Empire',
          summary:
            'Following **Rudolf I’s** 1278 victory, the Habsburg dynasty expanded across Central Europe via diplomatic marriages—turning Vienna into a global classical music beacon of **Mozart**, **Beethoven**, **Haydn**, and **Schubert** before ruling multi-ethnic Austria-Hungary until its 1918 WWI collapse.',
          keyFigure: 'Wolfgang Amadeus Mozart & Empress Maria Theresa',
        },
        {
          period: '1938–1945',
          title: 'Anschluss Annexation & WWII Tragedy',
          summary:
            'Annexed into Nazi Germany in March 1938 (*Anschluss*), Austria participated directly in WWII and Holocaust persecution before Allied liberation in 1945 partitioned the country temporarily into four occupation zones.',
        },
        {
          period: '1955 & 1995–Present',
          title: 'State Treaty Neutrality & European Union Hub',
          summary:
            'Signing the **1955 Austrian State Treaty** restored full sovereignty grounded in perpetual constitutional neutrality—turning Vienna into the third UN headquarters city before joining the EU in 1995.',
        },
      ],
      modernNation:
        'Modern Austria anchors alpine hydropower engineering, precision metallurgy, tourism, UNESCO cultural diplomacy in Vienna, and organic Alpine farming.',
      recap: [
        'Iron Age salt wealth around Hallstatt named an entire era of European archaeology.',
        'Six centuries of Habsburg Vienna incubated European Baroque palaces and classical symphonies.',
        'The 1955 State Treaty re-established full independence and perpetual constitutional neutrality.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Why did classical music composers from all across Europe flock to Vienna? Imperial and aristocratic salons made music Vienna's daily heartbeat!",
        },
        roots: {
          expression: 'curious',
          text: "Way back around 800 BCE, Iron Age miners crawled with wooden picks deep beneath mountain Hallstatt digging white rock-salt prized across Europe like 'white gold'!",
        },
        timeline: {
          expression: 'explaining',
          text: "Empress **Maria Theresa** in the 1700s reformed schooling across the empire—setting compulsory primary school attendance early on!",
        },
        modern: {
          expression: 'happy',
          text: "Since 1955 neutrality, Vienna's sleek modern **UNO-City** hosts nuclear safety inspectors (IAEA), UN industrial agencies, and peace summits.",
        },
        recap: {
          expression: 'determined',
          text: "Let's climb snowy High Tauern glaciers onto Grossglockner and stroll the Wachau Danube valley in Chapter 03!",
        },
      },
    },
    country: {
      intro:
        'Defined vividly by the soaring east–west spine of the **Eastern Alps** meeting the fertile flat **Danube Basin** and shallow steppe lake **Neusiedler See** in the east, Austria compresses high alpine glaciers beside flat wine valleys.',
      landscapeOverview:
        'Western and central provinces rise steeply across crystalline **Central Eastern Alps**—crowned by **Grossglockner (3,798 m)** and sculpted **Hohe Tauern** ice walls—grading northward into rolling **Salzkammergut** glacial lakes and lush **Wachau Valley** river vineyards along the **Danube**, while eastern **Burgenland** widens into sunny Pannonian flats.',
      climateAndEcosystems:
        'Moist Alpine valleys nourish dense spruce forests, chamois goats, marmots, and roaring hydro cascades while eastern Pannonian lowlands turn warm and dry enough for sweet late-harvest vineyards and migratory storks.',
      features: [
        {
          name: 'Grossglockner & Pasterze Glacier (Hohe Tauern)',
          category: 'Mountain',
          coords: [12.694, 47.074],
          metric: '3,798 m (highest peak in Austria)',
          summary: 'Pyramidal crystalline summit flanked by Austria’s longest valley glacier and dramatic High Alpine Road.',
        },
        {
          name: 'Hallstatt–Dachstein Salzkammergut',
          category: 'Lake',
          coords: [13.649, 47.562],
          metric: 'UNESCO lakeside salt-mine gorge & limestone massif',
          summary: 'Steep sheer alpine cliffs plunging cleanly beside mirror-still Lake Hallstatt’s stacked cliffside houses.',
        },
        {
          name: 'Wachau Danube Cultural Landscape',
          category: 'River',
          coords: [15.42, 48.36],
          metric: 'UNESCO ~36-km terraced vineyard river bend',
          summary: 'Abbeys, ruined hilltop castles, and apricot orchards hugging a sweeping Danube canyon west of Vienna.',
        },
      ],
      majorCities: [
        { name: 'Vienna (Wien)', role: 'Danube Capital & UN Diplomacy Hub', coords: [16.3738, 48.2082] },
        { name: 'Graz', role: 'Southern Styria University & Renaissance City', coords: [15.4395, 47.0707] },
        { name: 'Linz', role: 'Upper Danube Steel & Media-Arts Hub', coords: [14.2858, 48.3069] },
        { name: 'Salzburg', role: 'Alpine Fortress City & Mozart Birthplace', coords: [13.0550, 47.8095] },
      ],
      recap: [
        'Over 62% of Austria lies within the mountainous Eastern Alps peaking at 3,798 m Grossglockner.',
        'The Danube winds across northern plains through UNESCO Wachau canyon before reaching Vienna.',
        'Shallow eastern Neusiedler See sits nearly flat alongside the Hungarian Pannonian steppe.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Trace Austria west to east: towering icy Tyrol and Carinthian peaks flatten gradually eastward until Burgenland greets warm Hungarian plains beside shallow steppe Lake Neusiedl!",
        },
        landscape: {
          expression: 'surprised',
          text: "Wait until you notice how tightly steep limestone cliffs crowd Hallstatt—residents literally built lakeside timber houses clinging one atop another up sheer mountain rock!",
        },
        climate: {
          expression: 'curious',
          text: "Cold icy Alpine snowmelt fuels over half of Austria's entire national electricity cleanly through mountain hydroelectric reservoirs!",
        },
        landmarks: {
          expression: 'happy',
          text: "Down in western Salzburg, medieval Hohensalzburg Fortress overlooks Baroque church spires right against snowy mountain horizons.",
        },
        recap: {
          expression: 'proud',
          text: "Now step into Chapter 04—check the world's oldest continually operating zoo in Vienna and 1854 alpine railway engineering!",
        },
      },
    },
    didYouKnow: {
      intro:
        'Pioneering mountain rail engineering, eighteenth-century imperial zoological gardens, and living UNESCO coffeehouse culture celebrate Austria.',
      items: [
        {
          category: 'Architecture',
          title: 'Tiergarten Schönbrunn (1752) Is the World’s Oldest Continuous Zoo',
          detail:
            'Built in **1752** beside Schönbrunn Palace in Vienna originally as an imperial menagerie arranged radially around an octagonal pavilion, Tiergarten Schönbrunn remains the oldest continuously operating zoo anywhere on Earth—today leading modern panda and alpine-species conservation.',
        },
        {
          category: 'Innovation',
          title: 'The 1854 Semmering Railway Pioneered True High-Mountain Steam Rail',
          detail:
            'Engineered across 41 kilometres of rugged Styrian–Lower Austrian Alps by **Carl von Ghega** between 1848 and **1854**, sweeping two-tier stone viaduct arches and tunnels proved locomotives could climb steep mountain grades—earning UNESCO recognition.',
        },
        {
          category: 'Tradition',
          title: 'Viennese Coffeehouse Culture & New Year’s Waltz',
          detail:
            'Inscribed on UNESCO’s Intangible Cultural Heritage list, traditional Viennese cafés treat marble tables like cozy public living rooms where ordering one *Melange* includes newspapers, tap water, and zero rush to leave.',
        },
      ],
      recap: [
        'Vienna’s Tiergarten Schönbrunn (1752) is the oldest continually operating zoo in the world.',
        'Completed in 1854, the Semmering Railway mastered steep alpine terrain cleanly via stone viaducts.',
        'Unrushed Viennese coffeehouse culture holds protected UNESCO intangible heritage status.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Imagine riding steam-era mountain railway bridges from 1854 OR visiting a zoo operating nonstop since George Washington was a young man! Chapter 04 is fascinating!",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Engineers mocked Carl von Ghega when he proposed climbing alpine Semmering Pass by train in 1848—instead his soaring brick-and-stone viaduct arches still carry sleek high-speed trains effortlessly today!",
        },
        discoveriesB: {
          expression: 'happy',
          text: "And step inside any classic Vienna *Kaffeehaus*: waiters deliver your espresso on a small silver tray accompanied every single time by a crisp glass of cold mountain spring water!",
        },
        recap: {
          expression: 'proud',
          text: "Danke! Austria is stamped in MY ATLAS! Ready to journey far north to Viking fjords and midnight suns in Norway?",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "1230 Bindenschild banner, Grossglockner ice, and Semmering arches—Austria is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Federal Chancellery Austria — History, State Symbols & Neutrality (1955)', publisher: 'Bundeskanzleramt Österreich', url: 'https://www.bundeskanzleramt.gv.at', year: '2024' },
    { title: 'Historic Centre of Vienna, Schönbrunn, Semmering Railway & Hallstatt–Dachstein', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org', year: '2024' },
    { title: 'Austria Country Data, Energy & Demography', publisher: 'Statistik Austria / World Bank', url: 'https://www.worldbank.org/en/country/austria', year: '2023' },
  ],
};
