import type { CountryExpeditionDossier } from '../../../types/expedition';

export const ESTONIA_DOSSIER: CountryExpeditionDossier = {
  code: 'ee',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Where fairytale Hanseatic towers in Tallinn meet misty peat bogs, pine-covered Baltic islands, and one of Europe’s most digitally connected societies, Estonia bridges medieval charm and futuristic tech.',
    locationExplanation:
      'Northernmost of the three Baltic states, Estonia sits along the Gulf of Finland and Baltic Sea, bordering Latvia to the south and Russia to the east, just across the water from Finland.',
    nationalHighlight:
      'Estonia won back its freedom through the peaceful **Singing Revolution (1988–1991)** and later became the first nation on Earth to offer nationwide **online voting** and **e-Residency**.',
    krisA1: {
      expression: 'friendly',
      text: 'Tere! Welcome to Estonia. That crisp sky-blue, black, and white tricolour began back in 1881 as a university student fraternity banner in Tartu before becoming the national flag in 1918.',
    },
    krisA2: {
      expression: 'explaining',
      text: 'Over half of Estonia is draped in forest, alongside more than 2,200 Baltic Sea islands and flooded wetlands in Soomaa that locals call a "fifth season."',
    },
    krisA3: {
      expression: 'curious',
      text: 'Hanseatic Tallinn Old Town, a revolution powered by mass choir songs, and an adrenaline-pumping swing sport called *kiiking*—ready for all four chapters?',
    },
  },
  chapters: {
    flag: {
      intro:
        'Originally unfurled in **1881** by the Estonian Students’ Society (*Eesti Üliõpilaste Selts*) at Tartu University and adopted as the state flag on **21 November 1918** (restored **7 August 1990**), Estonia’s **7:11** tricolour evokes northern winter landscapes.',
      adoptedDate: '21 November 1918 (restored 7 August 1990; 1881 student origin)',
      designerOrOrigin: 'Estonian Students’ Society at Tartu University (1881)',
      overview:
        'Three equal horizontal bands (`7:11` official ratio)—sky-blue at the top, black in the centre, and white at the bottom.',
      symbolsAndColors: [
        {
          name: 'Sky Blue (*Sinine*)',
          hex: '#4891D9',
          proportionNote: 'Top horizontal third',
          officialMeaning:
            'Symbolises the northern sky, Baltic waters, loyalty, and devotion to truth and freedom.',
        },
        {
          name: 'Charcoal Black (*Must*)',
          hex: '#000000',
          proportionNote: 'Middle horizontal third',
          officialMeaning:
            'Honours Estonia’s dark fertile soil, traditional black peasant coats, and endurance through centuries of hardship.',
        },
        {
          name: 'Snow White (*Valge*)',
          hex: '#FFFFFF',
          proportionNote: 'Bottom horizontal third',
          officialMeaning:
            'Represents winter snowfields, purity, enlightenment, and bright hope for the future.',
        },
      ],
      evolution: [
        {
          era: '1881–1918',
          title: 'Tartu Student Society Banner',
          summary:
            'Created in 1881 and consecrated in Otepää in 1884, quietly becoming the cherished symbol of Estonian national awakening.',
          colors: ['#4891D9', '#000000', '#FFFFFF'],
          layout: 'horizontal',
        },
        {
          era: '1918–1940',
          title: 'First Republic Tricolour',
          summary:
            'Adopted formally by the independent Republic of Estonia in November 1918 before Soviet annexation in 1940.',
          colors: ['#4891D9', '#000000', '#FFFFFF'],
          layout: 'horizontal',
        },
        {
          era: '1990–Present',
          title: 'Restored Republic of Estonia Flag',
          summary:
            'Raised again atop Tallinn’s Pikk Hermann tower in 1989 and legally restored in 1990 ahead of 1991 independence.',
          colors: ['#4891D9', '#000000', '#FFFFFF'],
          layout: 'horizontal',
        },
      ],
      recap: [
        'Uses an uncommon 7:11 ratio with equal sky-blue, black, and white horizontal stripes.',
        'Originated in 1881 among Estonian students at Tartu University.',
        'Visually mirrors a winter Estonian forest edge: blue sky, dark pine-and-soil silhouette, and white snow.',
      ],
      krisCommentary: {
        intro: {
          expression: 'happy',
          text: 'Step outside into an Estonian winter forest and you can literally see the flag in nature: pale blue sky above, dark tree trunks in the middle, and crisp white snow below.',
        },
        anatomy: {
          expression: 'curious',
          text: 'Notice the `7:11` proportions—slightly wider than 2:3, giving those bold blue, black, and white bars a clean horizontal sweep.',
        },
        meanings: {
          expression: 'explaining',
          text: 'During the Soviet era, displaying blue-black-white was forbidden, so some brave families hid their original flags behind wallpaper or buried them in watertight jars!',
        },
        evolution: {
          expression: 'proud',
          text: 'On 24 February 1989—Estonia’s Independence Day—the blue-black-white tricolour rose back atop Pikk Hermann tower to huge cheers.',
        },
        recap: {
          expression: 'determined',
          text: 'Let’s dive into Chapter 02—Hanseatic merchants, the 1988 Singing Revolution, and Estonia’s leap into the digital age.',
        },
      },
    },
    history: {
      intro:
        'Speaking a **Finno-Ugric** language closely related to Finnish rather than Slavic or Baltic tongues, Estonians weathered German crusaders, Swedish and Russian empires, **1918** independence, WWII occupations, and a joyful **1991** rebirth.',
      ancientRoots:
        'Finno-Ugric peoples settled along the Baltic coast thousands of years ago; by the 13th century, German Livonian knights and Danish kings built stone fortresses, turning **Tallinn** (*Reval*) into a wealthy **Hanseatic League** port.',
      milestones: [
        {
          period: '1918–1940',
          title: 'First Republic & Tartu Peace Treaty',
          summary:
            'Estonia declared independence on **24 February 1918** and defended it in the War of Independence, enjoying two decades of parliamentary democracy until Soviet and Nazi occupations during WWII.',
          keyFigure: 'Konstantin Päts & Johan Laidoner',
        },
        {
          period: '1988–1991',
          title: 'The Singing Revolution & Baltic Way',
          summary:
            'Hundreds of thousands gathered at Tallinn’s Song Festival Grounds to sing banned patriotic hymns, joining two million Balts in the **1989 Baltic Way** human chain before restoring full independence on **20 August 1991**.',
        },
        {
          period: '2004–Present',
          title: 'EU, NATO & Global Digital Governance Pioneer',
          summary:
            'Joining both **NATO** and the **European Union** in **2004** (and adopting the euro in 2011), Estonia built **X-Road** digital infrastructure, paperless cabinet meetings, and nationwide e-services.',
        },
      ],
      modernNation:
        'Modern Estonia thrives on software startups (birthplace of Skype and Wise), green forestry, maritime trade, and agile digital public administration.',
      recap: [
        'Estonian is a Finno-Ugric language closely related to Finnish, not Slavic or Baltic.',
        'Medieval Tallinn flourished as a walled Hanseatic League trading city.',
        'The peaceful 1988–1991 Singing Revolution restored independence, leading to EU/NATO entry in 2004.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: 'Here’s a linguistic surprise: Estonian isn’t related to neighbouring Latvian or Russian at all—it’s a cousin of Finnish and distant relative of Hungarian!',
        },
        roots: {
          expression: 'curious',
          text: 'In medieval Tallinn, merchants stored grain and amber inside tall stepped-gable warehouses still standing inside the UNESCO Old Town walls.',
        },
        timeline: {
          expression: 'proud',
          text: 'During the 1988–1991 Singing Revolution, Estonians proved that hundreds of thousands of voices singing traditional choral songs could help topple an empire peacefully.',
        },
        modern: {
          expression: 'happy',
          text: 'Starting fresh in 1991 with limited legacy bureaucracy let Estonia leap straight into digital ID cards, online taxes, and internet voting.',
        },
        recap: {
          expression: 'determined',
          text: 'Let’s explore Chapter 03—over 2,200 Baltic islands, Soomaa’s "fifth season" floods, and vast pine forests.',
        },
      },
    },
    country: {
      intro:
        'Flat, lush, and deeply forested, Estonia sits on the low **East European Plain** fringed by **2,222 Baltic islands**, ancient raised peat bogs, and **Lake Peipus** along the eastern frontier.',
      landscapeOverview:
        'Glacial moraines gently ripple across southern Estonia, peaking at **Suur Munamägi ("Big Egg Mountain", 318 m)**—the highest point in all three Baltic states. Over **50%** of the country is woodland, while western **Saaremaa** and **Hiiumaa** islands preserve juniper pastures and meteorite craters.',
      climateAndEcosystems:
        'Cool maritime-continental seasons bring long bright "white nights" in June and snowy winters; raised peat bogs in **Soomaa National Park** flood naturally each spring, turning forest roads into canoe waterways.',
      features: [
        {
          name: 'Soomaa National Park ("Fifth Season")',
          category: 'National Park',
          coords: [25.055, 58.442],
          metric: '390 km² raised peat bogs & seasonal floodplains',
          summary: 'Spring snowmelt floods meadows and forest tracks, creating a fifth season navigated by wooden dugout canoes (*haabjas*).',
        },
        {
          name: 'Saaremaa Island & Kaali Crater',
          category: 'Island',
          coords: [22.669, 58.373],
          metric: 'Estonia’s largest island (2,673 km²)',
          summary: 'Windmills, limestone cliffs, juniper woods, and the Kaali meteorite crater formed thousands of years ago.',
        },
        {
          name: 'Suur Munamägi (Haanja Uplands)',
          category: 'Mountain',
          coords: [27.060, 57.714],
          metric: '318 m (highest peak in the Baltics)',
          summary: 'Forested glacial hill topped by a 29-metre observation tower overlooking southeastern lakes.',
        },
      ],
      majorCities: [
        { name: 'Tallinn', role: 'Capital, UNESCO Hanseatic Old Town & Tech Hub', coords: [24.7536, 59.4370] },
        { name: 'Tartu', role: 'Historic University & Cultural Capital', coords: [26.7290, 58.3780] },
        { name: 'Narva', role: 'Eastern Border Fortress City on Narva River', coords: [28.1903, 59.3797] },
        { name: 'Pärnu', role: 'Southwestern Baltic Summer Resort & Port', coords: [24.4971, 58.3859] },
      ],
      recap: [
        'More than 50% forested with 2,222 Baltic Sea islands led by Saaremaa and Hiiumaa.',
        'Suur Munamägi (318 m) is the highest point in all three Baltic nations.',
        'Soomaa’s spring floods create a famed "fifth season" explored by dugout canoe.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: 'Estonians joke that their country has five seasons instead of four: spring, summer, autumn, winter, and *flood season* in Soomaa!',
        },
        landscape: {
          expression: 'curious',
          text: 'Out on Saaremaa Island, a real iron meteorite slammed into the earth around 3,500 years ago, leaving a neat round green lake inside Kaali Crater.',
        },
        climate: {
          expression: 'happy',
          text: 'During winter cold snaps, shallow Baltic straits freeze thick enough that Estonians can even drive across official marked **ice roads** to islands!',
        },
        landmarks: {
          expression: 'proud',
          text: 'In Tallinn, red-tiled medieval watchtowers of the UNESCO Old Town overlook sleek modern glass tech offices just blocks away.',
        },
        recap: {
          expression: 'determined',
          text: 'Time for Chapter 04—paperless e-government, Tallinn’s UNESCO Old Town, and the wild 360-degree swing sport called *kiiking*!',
        },
      },
    },
    didYouKnow: {
      intro:
        'Online voting from anywhere on Earth, a UNESCO medieval walled city, and a thrilling Estonian sport of swinging completely upside down bring Chapter 04 to life.',
      items: [
        {
          category: 'Innovation',
          title: 'Global Pioneer of E-Governance, Online Voting & E-Residency',
          detail:
            'In **2005**, Estonia became the **first country in the world** to hold legally binding nationwide **internet elections**. Roughly 99% of public services—from registering a company to signing prescriptions—run securely online via cryptographic **digital ID**.',
        },
        {
          category: 'Architecture',
          title: 'Tallinn’s Historic Centre Is One of Northern Europe’s Best-Preserved Medieval Cities',
          detail:
            'Protected by UNESCO, Tallinn’s **Old Town** preserves nearly two kilometres of 14th-century limestone walls, 20 conical-roofed defence towers, and Northern Europe’s **oldest continuously operating pharmacy** (*Raeapteek*, open since **1422**).',
        },
        {
          category: 'Tradition',
          title: '*Kiiking*: The Estonian Sport of Swinging Full 360° Loops',
          detail:
            'Invented in Estonia in the **1990s**, **kiiking** (from *kiik*, meaning "swing") straps athletes onto rigid steel-shaft swings up to seven metres long, pumping their legs until they whirl **completely over the top bar** in full 360-degree circles!',
        },
      ],
      recap: [
        'Estonia became the first nation to offer nationwide online voting in 2005.',
        'Tallinn’s Old Town preserves 14th-century walls and *Raeapteek*, operating since 1422.',
        '*Kiiking* is a uniquely Estonian sport of pumping rigid swings full 360 degrees over the bar.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: 'Imagine renewing your passport, voting, and launching a business from your laptop—all in a city with a pharmacy open since 1422!',
        },
        discoveriesA: {
          expression: 'curious',
          text: 'That medieval *Raeapteek* pharmacy on Tallinn’s Town Hall Square has been mixing remedies for over 600 years—medieval customers once bought unicorn-horn powder there!',
        },
        discoveriesB: {
          expression: 'surprised',
          text: 'And *kiiking* is no playground swing: athletes strap their feet and wrists in tight because spinning a full 360-degree loop over a seven-metre steel bar takes serious core strength.',
        },
        recap: {
          expression: 'proud',
          text: 'Aitäh! Estonia is stamped in MY ATLAS. Next stop: Hungary’s Danube baths, Great Plain, and Rubik’s Cube!',
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: 'Singing Revolution, Soomaa’s fifth season, and *kiiking*—Estonia is stamped in MY ATLAS!',
  },
  sources: [
    { title: 'Historic Centre (Old Town) of Tallinn', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org', year: '2024' },
    { title: 'Estonia History, Geography & Singing Revolution', publisher: 'Encyclopaedia Britannica', url: 'https://www.britannica.com/place/Estonia', year: '2024' },
    { title: 'e-Estonia Digital Society Overview', publisher: 'e-Estonia Briefing Centre', url: 'https://e-estonia.com', year: '2024' },
  ],
};
