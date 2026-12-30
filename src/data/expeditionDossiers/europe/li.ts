import type { CountryExpeditionDossier } from '../../../types/expedition';

export const LIECHTENSTEIN_DOSSIER: CountryExpeditionDossier = {
  code: 'li',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Perched along the upper **Rhine Valley** between high **Rätikon Alpine** peaks and fairytale hillside castles, the Principality of Liechtenstein packs precision engineering and peaceful mountain villages into just **160 km²**.',
    locationExplanation:
      'A German-speaking microstate in **Western/Central Europe** nestled squarely between **Switzerland** to the west and south and **Austria** to the east and north—making it one of only **two doubly landlocked countries** on Earth.',
    nationalHighlight:
      'The **1937 Olympic crown addition** to avoid matching Haiti’s flag, **doubly landlocked** geography (alongside Uzbekistan), and world-leading **precision manufacturing** define Liechtenstein.',
    krisA1: {
      expression: 'friendly',
      text: "Hoi! Welcome to Liechtenstein. Notice that gleaming **golden princely crown** tucked into the upper-left corner—it has a brilliant 1936 Olympic story behind it.",
    },
    krisA2: {
      expression: 'explaining',
      text: "Check the map borders carefully: landlocked **Liechtenstein** is surrounded solely by **Switzerland** and **Austria**, both landlocked themselves—making it doubly landlocked.",
    },
    krisA3: {
      expression: 'curious',
      text: "How does a tiny Alpine country of roughly 40,000 people make more jobs than residents and export high-tech dental ceramics and optical lenses worldwide? Let's find out.",
    },
  },
  chapters: {
    flag: {
      intro:
        'Adopted in its modern crowned form on **24 June 1937** (and slightly refined in crown detail in **1982**), Liechtenstein’s royal-blue-over-red banner famously gained its golden princely crown after an Olympic surprise.',
      adoptedDate: '24 June 1937 (crowned version; blue-and-red stripes adopted 1921)',
      designerOrOrigin: 'Princely House of Liechtenstein livery colours updated in 1937 with the ducal/princely crown',
      overview:
        'Two equal horizontal bands in **3:5** proportion—royal blue on top and crimson red below—charged in the upper hoist with a **golden princely crown** (*Fürstenhut*) trimmed in black.',
      symbolsAndColors: [
        {
          name: 'Royal Blue Upper Band',
          hex: '#002B7F',
          proportionNote: 'Top horizontal half',
          officialMeaning:
            'Represents the **clear Alpine sky** rising above the Rhine Valley.',
        },
        {
          name: 'Crimson Red Lower Band',
          hex: '#CE1126',
          proportionNote: 'Bottom horizontal half',
          officialMeaning:
            'Symbolises warm **hearth fires** glowing inside mountain homes during crisp winters.',
        },
        {
          name: 'Golden Princely Crown',
          hex: '#FFD83D',
          proportionNote: 'Placed in the upper-left hoist corner',
          officialMeaning:
            'Represents the **unity of the people and the Princely House of Liechtenstein**; added in 1937 to distinguish the flag unmistakably from Haiti’s.',
        },
      ],
      evolution: [
        {
          era: '1921–1937',
          title: 'Uncrowned Blue-over-Red Banner',
          summary:
            'Adopted by the 1921 Constitution using the traditional blue and red house colours without any crown emblem.',
          colors: ['#002B7F', '#CE1126'],
          layout: 'horizontal',
        },
        {
          era: '1937–Present',
          title: 'Crowned Principality Flag',
          summary:
            'Following the 1936 Berlin Summer Olympics, where officials discovered Haiti flew an identical uncrowned blue-over-red flag, Liechtenstein added the golden princely crown on 24 June 1937.',
          colors: ['#002B7F', '#CE1126', '#FFD83D'],
          layout: 'horizontal',
        },
      ],
      recap: [
        'Royal blue stands for clear skies; red recalls warm evening hearth fires.',
        'The golden princely crown in the upper hoist symbolises unity between citizens and the Prince.',
        'The crown was added in 1937 directly after the 1936 Olympics revealed an identical flag with Haiti.',
      ],
      krisCommentary: {
        intro: {
          expression: 'surprised',
          text: "At the **1936 Berlin Olympics**, Liechtenstein's tiny team marched in and spotted **Haiti** carrying the **exact same uncrowned blue-and-red banner**.",
        },
        anatomy: {
          expression: 'explaining',
          text: "Next year in June 1937, Liechtenstein tucked that crisp **golden princely crown** into the upper-hoist corner so nobody could ever mix them up again (and Haiti added its white coat-of-arms rectangle too).",
        },
        meanings: {
          expression: 'happy',
          text: "Skies above, warm hearth embers below—such a cosy Alpine colour pairing.",
        },
        evolution: {
          expression: 'curious',
          text: "Earlier 19th-century Liechtenstein banners actually ran **yellow-and-red** from the Princely House coat of arms before switching to blue-and-red in 1921.",
        },
        recap: {
          expression: 'determined',
          text: "Next stop Chapter 02—how the wealthy Vienna-based Liechtenstein family bought two tiny Rhine territories in 1699 and 1712 to earn a sovereign seat.",
        },
      },
    },
    history: {
      intro:
        'Born inside the Holy Roman Empire when the **Princely House of Liechtenstein** purchased **Schellenberg (1699)** and **Vaduz (1712)** to gain an imperial seat, the tiny principality preserved sovereignty in **1806** and aligned closely with neutral **Switzerland** after WWI.',
      ancientRoots:
        'Rhaetian and Roman travellers crossed Rhine valley tracks near Balzers before medieval castles (**Gutenberg** and **Vaduz**) guarded tiny feudal lordships of **Schellenberg** and **Vaduz**.',
      milestones: [
        {
          period: '1719',
          title: 'Creation of the Imperial Principality of Liechtenstein',
          summary:
            'Emperor Charles VI united Schellenberg and Vaduz on **23 January 1719** as the sovereign **Principality of Liechtenstein**, granting Prince Anton Florian a direct vote in the Imperial Diet—making it the only state named after its ruling dynasty.',
          keyFigure: 'Prince Johann Adam Andreas I & Anton Florian',
        },
        {
          period: '1806–1923',
          title: 'Full Sovereignty & Swiss Customs Union',
          summary:
            'Joining Napoleon’s Confederation of the Rhine in **1806** confirmed full independence; after Austria-Hungary’s 1918 collapse, Liechtenstein pivoted westward in **1923–1924** to adopt the **Swiss franc** and a Swiss customs union.',
        },
        {
          period: '1984–Present',
          title: 'Modern Constitutional Monarchy, UN & EEA',
          summary:
            'Granting women’s national voting rights in **1984** and joining the **United Nations (1990)** and **European Economic Area (1995)**, Liechtenstein grew into a high-tech industrial exporter.',
        },
      ],
      modernNation:
        'A peaceful **constitutional hereditary monarchy** combining active citizen referendums with thriving precision manufacturing (**Hilti**, **Ivoclar**, **Oerlikon Balzers**), using the **Swiss franc** without having its own standing army since **1868**.',
      recap: [
        'United in 1719 from Schellenberg and Vaduz so the Liechtenstein princes could sit in the Imperial Diet.',
        'Disbanded its tiny 80-man army in 1868 and adopted the Swiss franc under a 1923–1924 customs union.',
        'Joined the United Nations in 1990 and the European Economic Area in 1995.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Liechtenstein is the **only country in Europe still keeping its 18th-century Holy Roman Empire principality name and dynasty intact**.",
        },
        roots: {
          expression: 'curious',
          text: "Think about this origin twist: the wealthy Liechtenstein princes lived near Vienna and bought **Schellenberg** and **Vaduz** sight unseen just to qualify for a seat in the Imperial Diet in **1719**.",
        },
        timeline: {
          expression: 'surprised',
          text: "In **1868**, Liechtenstein disbanded its entire 80-soldier army to save money—and hasn't kept a standing army since.",
        },
        modern: {
          expression: 'happy',
          text: "Thanks to the 1923 Swiss customs treaty, there are no border passport booths between Switzerland and Liechtenstein today.",
        },
        recap: {
          expression: 'determined',
          text: "Let's climb from the flat Rhine River meadows up to Grauspitz's snowy ridge in Chapter 03.",
        },
      },
    },
    country: {
      intro:
        'Divided cleanly between the flat alluvial **Rhine Valley** floor in the west—housing **Vaduz**, **Schaan**, and vineyards—and steep limestone ridges of the **Rätikon Alps** climbing eastward toward Austria, Liechtenstein spans just **25 km north to south**.',
      landscapeOverview:
        'Almost half of Liechtenstein rises as forested **Alpine slopes** reaching **Vorder Grauspitz (2,599 m)** along the Swiss border, while the **Alpine Rhine** forms the entire 27-kilometre western frontier before flowing northward toward Lake Constance.',
      climateAndEcosystems:
        'Warm southern **Föhn winds** foster surprisingly mild valley vineyards growing Pinot Noir beside the Rhine, while higher **Malbun** valleys (1,600 m) receive deep winter snow and shelter chamois, marmots, and golden eagles.',
      features: [
        {
          name: 'Vorder Grauspitz & Rätikon Alps',
          category: 'Mountain',
          coords: [9.581, 47.053],
          metric: '2,599 m — highest summit in Liechtenstein',
          summary: 'Craggy limestone peak crowning the southern Rätikon border ridge above Lawena Valley.',
        },
        {
          name: 'Alpine Rhine Valley Floor',
          category: 'River',
          coords: [9.5, 47.15],
          metric: '27 km western border river; ~430 m lowest valley floor',
          summary: 'Fertile glacial valley channel carrying snowmelt northward past Vaduz and Schaan.',
        },
        {
          name: 'Malbun High Alpine Valley & Vaduz Castle Ridge',
          category: 'Landmark',
          coords: [9.607, 47.102],
          metric: '1,600 m ski basin & 12th-century princely hilltop keep',
          summary: 'Scenic mountain village framed by steep pine slopes and the stone residence overlooking Vaduz.',
        },
      ],
      majorCities: [
        { name: 'Vaduz', role: 'Princely Capital & Parliament Seat', coords: [9.5209, 47.141] },
        { name: 'Schaan', role: 'Largest Municipality & Industrial Centre', coords: [9.5107, 47.1667] },
        { name: 'Triesen & Balzers', role: 'Southern Valley Towns & Gutenberg Castle', coords: [9.5036, 47.0667] },
        { name: 'Malbun', role: 'High-Altitude Alpine Resort Hamlet', coords: [9.6078, 47.1022] },
      ],
      recap: [
        'Liechtenstein covers 160 km² between the Alpine Rhine River and the eastern Rätikon Alps.',
        'Vorder Grauspitz (2,599 m) is the highest peak; warm Föhn winds nurture Rhine Valley vineyards.',
        'Schaan is the largest town by population while Vaduz serves as the capital.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "You can hike the **entire width** of Liechtenstein across from the Rhine to the Austrian border ridge inside a single energetic afternoon.",
        },
        landscape: {
          expression: 'curious',
          text: "Warm dry **Föhn winds** spilling down off the Alps actually heat Vaduz's valley enough to ripen prized red Pinot Noir wine grapes.",
        },
        climate: {
          expression: 'happy',
          text: "Up in **Malbun**, families ski powdery slopes at 1,600 m just fifteen minutes uphill from sunny Rhine cafés.",
        },
        landmarks: {
          expression: 'friendly',
          text: "High above downtown Vaduz sits medieval **Vaduz Castle**—still the private home of the Princely Family today.",
        },
        recap: {
          expression: 'determined',
          text: "Discover doubly landlocked trivia, more jobs than citizens, and rare postage-stamp fame in Chapter 04.",
        },
      },
    },
    didYouKnow: {
      intro:
        'A tiny two-country geographic club, an economy with more jobs than residents, and prized philatelic stamps spotlight Liechtenstein.',
      items: [
        {
          category: 'Geography',
          title: 'Liechtenstein and Uzbekistan Are Earth’s Only Doubly Landlocked Countries',
          detail:
            'To reach an open ocean from Liechtenstein, you must cross **at least two international borders** (through landlocked Switzerland or Austria first)—a rare geographic status shared only with **Uzbekistan** in Central Asia.',
        },
        {
          category: 'Innovation',
          title: 'Liechtenstein Has More Jobs Than Residents',
          detail:
            'Powerhouse industrial firms—especially **Hilti** (construction tools), **Ivoclar** (dental ceramics), and vacuum-coating leaders—create roughly **42,000+ jobs** for a population under **40,000**, drawing over half of daily workers across bridges from Switzerland and Austria.',
        },
        {
          category: 'Culture',
          title: 'Artistic Postage Stamps Built Worldwide Collector Fame',
          detail:
            'Since issuing its first stamp in **1912**, Liechtenstein’s finely engraved miniature **postage stamps** became prized collector pieces globally, even earning a dedicated **Postal Museum** right on Vaduz’s main pedestrian promenade.',
        },
      ],
      recap: [
        'Only Liechtenstein and Uzbekistan are doubly landlocked sovereign states.',
        'High-tech manufacturing creates more daily jobs in Liechtenstein than total residents.',
        'Fine engraved postage stamps remain a beloved cultural hallmark of Vaduz.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Doubly landlocked borders and more jobs than people—here are Chapter 04's highlights.",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Think about that daily rush hour across tiny **Rhine River bridges**: over **20,000 Swiss and Austrian commuters** cross into Liechtenstein every morning to work.",
        },
        discoveriesB: {
          expression: 'happy',
          text: "Also note the **75-km Liechtenstein Trail** (*Liechtenstein-Weg*)—a walking route winding cleanly through **all 11 municipalities** in one scenic weekend.",
        },
        recap: {
          expression: 'proud',
          text: "Danke! Liechtenstein is stamped cleanly in MY ATLAS.",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Doubly landlocked Alps, the 1937 Olympic crown, and Vaduz Castle—Liechtenstein is stamped in MY ATLAS.",
  },
  sources: [
    { title: 'Official Portal of the Principality of Liechtenstein — Geography, Flag & History', publisher: 'Principality of Liechtenstein (liechtenstein.li)', url: 'https://www.liechtenstein.li', year: '2024' },
    { title: 'Liechtenstein Country Profile & Employment Statistics', publisher: 'Office of Statistics Liechtenstein / World Bank', url: 'https://data.worldbank.org/country/liechtenstein', year: '2023' },
    { title: 'Flag History & 1936 Olympic Crown Story', publisher: 'Encyclopaedia Britannica', url: 'https://www.britannica.com/topic/flag-of-Liechtenstein', year: '2024' },
  ],
};
