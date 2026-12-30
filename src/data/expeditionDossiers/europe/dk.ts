import type { CountryExpeditionDossier } from '../../../types/expedition';

export const DENMARK_DOSSIER: CountryExpeditionDossier = {
  code: 'dk',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Linking the North and Baltic Seas across the flat Jutland Peninsula and more than 400 windswept islands, Denmark blends Viking Age runestones, cycling capitals, and renewable-energy leadership.',
    locationExplanation:
      'Southernmost of the Nordic countries, Denmark borders Germany to the south and connects to Sweden via the Øresund Bridge, while its Kingdom also includes autonomous Greenland and the Faroe Islands.',
    nationalHighlight:
      'Denmark flies the **Dannebrog**—recognized as the **world’s oldest continuously used national flag design**, inspiring the Nordic cross shared across Northern Europe.',
    krisA1: {
      expression: 'friendly',
      text: 'Hej! Welcome to Denmark. You’re looking at the famous *Dannebrog*—the oldest continuously used national flag pattern on Earth, with roots reaching back to the 13th and 14th centuries.',
    },
    krisA2: {
      expression: 'explaining',
      text: 'Made up of the Jutland Peninsula plus Zealand, Funen, and hundreds of islands, Denmark has no high mountains—just sweeping coasts, chalk cliffs, and bridges across the sea.',
    },
    krisA3: {
      expression: 'curious',
      text: 'Viking Jelling stones, Hans Christian Andersen fairy tales, LEGO bricks, and offshore wind turbines—ready to explore all four chapters?',
    },
  },
  chapters: {
    flag: {
      intro:
        'Known affectionately as the **Dannebrog** ("Danish cloth"), Denmark’s crimson flag with an off-centre white Nordic cross is attested reliably in 14th-century heraldry and legendarily dated to **15 June 1219**—making it the world’s oldest continuous national flag.',
      adoptedDate: '14th century attested (legendary origin 15 June 1219; codified 1748/1854)',
      designerOrOrigin: 'Medieval Kingdom of Denmark banner (legend of 1219 Battle of Lindanise)',
      overview:
        'A crimson-red field (`28:37` official civil ratio) divided by an off-centre white Scandinavian cross whose vertical bar sits closer to the hoist.',
      symbolsAndColors: [
        {
          name: 'Dannebrog Crimson Red',
          hex: '#C60C30',
          proportionNote: 'Four rectangular quarters around the cross',
          officialMeaning:
            'Historically associated with royal Danish crusading banners and national courage.',
        },
        {
          name: 'White Nordic Cross',
          hex: '#FFFFFF',
          proportionNote: 'Off-centre horizontal and vertical cross',
          officialMeaning:
            'Represents Christianity and peace; shifting the vertical arm toward the hoist keeps the cross visually balanced when flying in strong sea winds.',
        },
      ],
      evolution: [
        {
          era: '1219–14th Century',
          title: 'Early Royal *Dannebrog* Banner',
          summary:
            'Legend tells of the red-and-white banner falling from the sky during King Valdemar II’s 1219 campaign in Estonia; 14th-century armorials depict it clearly.',
          colors: ['#C60C30', '#FFFFFF'],
          layout: 'emblem',
        },
        {
          era: '1748–1854',
          title: 'Standardized Maritime & State Proportions',
          summary:
            'Royal decrees fixed the exact `28:37` civil proportions and swallowtail (*Splitflag*) used by the Crown and navy.',
          colors: ['#C60C30', '#FFFFFF'],
          layout: 'emblem',
        },
        {
          era: '1854–Present',
          title: 'National & Civil *Dannebrog*',
          summary:
            'Opened to all Danish citizens in 1854, becoming an everyday symbol flown at birthdays, gardens, and national celebrations.',
          colors: ['#C60C30', '#FFFFFF'],
          layout: 'emblem',
        },
      ],
      recap: [
        'World’s oldest continuously used national flag pattern, attested since the 1300s (legendary 1219).',
        'Uses distinctive 28:37 proportions with an off-centre white Nordic cross on crimson.',
        'Inspired the Nordic cross flags of Sweden, Norway, Finland, and Iceland.',
      ],
      krisCommentary: {
        intro: {
          expression: 'surprised',
          text: 'Every Nordic cross flag across Northern Europe—Sweden, Norway, Finland, Iceland—traces its family tree right back to Denmark’s *Dannebrog*!',
        },
        anatomy: {
          expression: 'curious',
          text: 'Notice the unusual `28:37` proportions and the off-centre cross: when a flag whips in Baltic Sea gusts, shifting the vertical bar toward the pole makes it look centred to the eye.',
        },
        meanings: {
          expression: 'explaining',
          text: 'Danes celebrate **Valdemarsdag** every 15 June, remembering the 1219 legend that the white cross descended from storm clouds to rally King Valdemar II’s troops.',
        },
        evolution: {
          expression: 'happy',
          text: 'In Denmark, you don’t just see the *Dannebrog* on government buildings—families hoist mini paper *Dannebrog* flags on birthday cakes and Christmas trees!',
        },
        recap: {
          expression: 'determined',
          text: 'Let’s step into Chapter 02—Viking sea kings, the Kalmar Union, and modern welfare democracy.',
        },
      },
    },
    history: {
      intro:
        'From seafaring **Vikings** who unified the kingdom under **Harald Bluetooth** to the medieval **Kalmar Union** uniting all Scandinavia and peaceful modern **constitutional monarchy**, Denmark shaped Northern Europe for over a millennium.',
      ancientRoots:
        'During the **Viking Age (8th–11th centuries)**, Danish fleets sailed to England, Normandy, and Ireland. Around **965 CE**, King **Harald Bluetooth** carved the **Jelling Runestones**, uniting Denmark and adopting Christianity.',
      milestones: [
        {
          period: '1397–1523',
          title: 'The Kalmar Union',
          summary:
            'Under **Queen Margaret I**, Denmark, Norway, and Sweden united under a single crown in the **Kalmar Union**, creating a powerhouse spanning from Finland to Greenland.',
          keyFigure: 'Queen Margaret I',
        },
        {
          period: '1849',
          title: 'Peaceful Shift to Constitutional Monarchy',
          summary:
            'King **Frederick VII** signed Denmark’s **June 1849 Constitution**, peacefully ending absolute monarchy and establishing parliamentary democracy.',
          keyFigure: 'King Frederick VII',
        },
        {
          period: '1940–Present',
          title: 'WWII Resistance, Rescue & European Integration',
          summary:
            'Occupied by Nazi Germany in 1940, Danish citizens famously ferried over 7,200 Danish Jews across the Øresund to safety in neutral Sweden in 1943; Denmark later joined the **EEC/EU** in **1973**.',
        },
      ],
      modernNation:
        'Modern Denmark leads globally in wind turbines, shipping (Maersk), pharmaceuticals, and high-trust social welfare—while retaining the euro opt-out in favour of the Danish krone.',
      recap: [
        'Harald Bluetooth’s 10th-century Jelling Stones mark Denmark’s Christian unification.',
        'Queen Margaret I forged the 1397 Kalmar Union linking Denmark, Norway, and Sweden.',
        'A peaceful 1849 constitution created Denmark’s modern parliamentary monarchy.',
      ],
      krisCommentary: {
        intro: {
          expression: 'curious',
          text: 'Ever wondered why wireless **Bluetooth** technology has that name and rune logo? Tech engineers named it after Viking king **Harald Bluetooth**, who united rival tribes!',
        },
        roots: {
          expression: 'explaining',
          text: 'At Roskilde, archaeologists raised five real 11th-century Viking warships from the fjord mud—proving how light and fast Danish longships truly were.',
        },
        timeline: {
          expression: 'proud',
          text: 'In October 1943, ordinary Danish fishers and townspeople launched a breathtaking overnight boatlift, saving nearly the entire Jewish community across the strait to Sweden.',
        },
        modern: {
          expression: 'happy',
          text: 'Today Denmark’s monarchy is one of the world’s oldest continuous royal lines, alongside a vibrant parliamentary democracy.',
        },
        recap: {
          expression: 'determined',
          text: 'Let’s head outdoors in Chapter 03—sweeping Wadden Sea tidal flats, bright white Møns Klint cliffs, and island-hopping bridges.',
        },
      },
    },
    country: {
      intro:
        'Low-lying and sculpted by Ice Age glaciers, Denmark comprises the **Jutland Peninsula** plus **443 named islands** (around 70 inhabited), meaning no spot in the country sits more than **52 kilometres** from the sea.',
      landscapeOverview:
        'Rolling moraine hills and beech woods peak modestly at **Møllehøj (170.86 m)** in eastern Jutland. Along the southwest coast, the **Wadden Sea** reveals vast tidal mudflats, while eastern **Møns Klint** towers in sheer white chalk cliffs above turquoise Baltic waters.',
      climateAndEcosystems:
        'A breezy temperate maritime climate brings mild winters, cool summers, and steady westerly winds ideal for offshore wind farms; coastal wetlands host millions of migratory geese, seals, and wading birds.',
      features: [
        {
          name: 'Møns Klint Chalk Cliffs',
          category: 'Coast',
          coords: [12.551, 54.964],
          metric: 'Up to 128 m sheer Cretaceous chalk cliffs',
          summary: 'Dazzling white 70-million-year-old chalk headlands topped by beech forests above the Baltic Sea.',
        },
        {
          name: 'Wadden Sea National Park',
          category: 'National Park',
          coords: [8.550, 55.280],
          metric: 'UNESCO tidal mudflat ecosystem',
          summary: 'Vast shifting sandbanks, harbour seals, and twice-daily tides shared with Germany and the Netherlands.',
        },
        {
          name: 'Kronborg Castle & Øresund Strait',
          category: 'Landmark',
          coords: [12.622, 56.039],
          metric: 'UNESCO Renaissance fortress (Elsinore)',
          summary: 'Sea-guarding castle immortalized as Shakespeare’s Elsinore at the narrowest entrance to the Baltic.',
        },
      ],
      majorCities: [
        { name: 'Copenhagen', role: 'Capital on Zealand & Øresund Bridge Hub', coords: [12.5683, 55.6761] },
        { name: 'Aarhus', role: 'Jutland’s Second City & Viking-Founded Port', coords: [10.2039, 56.1629] },
        { name: 'Odense', role: 'Funen Island Hub & Hans Christian Andersen Birthplace', coords: [10.4024, 55.4038] },
        { name: 'Aalborg', role: 'Northern Limfjord Industrial & University City', coords: [9.9217, 57.0488] },
      ],
      recap: [
        'Jutland and over 400 islands keep every Danish town within 52 km of the coast.',
        'The highest natural point, Møllehøj, reaches just 170.86 metres.',
        'UNESCO Wadden Sea mudflats and 128-metre Møns Klint chalk cliffs highlight coastal diversity.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: 'Because Denmark is broken into so many islands, Danes became master bridge-builders—linking Funen, Zealand, and even Sweden across sweeping sea spans.',
        },
        landscape: {
          expression: 'surprised',
          text: 'Stand beneath Møns Klint’s gleaming white 128-metre chalk walls and you can actually hunt for 70-million-year-old fossilized sea urchins right on the beach.',
        },
        climate: {
          expression: 'curious',
          text: 'All that steady North Sea breeze isn’t just for sailboats—Denmark regularly generates over half of its electricity from wind power!',
        },
        landmarks: {
          expression: 'happy',
          text: 'Up at Kronborg Castle in Helsingør, you can look right across the narrow Øresund strait to Sweden—the very castle Shakespeare picked as Hamlet’s Elsinore.',
        },
        recap: {
          expression: 'proud',
          text: 'Now for Chapter 04—interlocking plastic LEGO bricks, Copenhagen’s bicycle superhighways, and cozy *hygge*!',
        },
      },
    },
    didYouKnow: {
      intro:
        'A carpenter’s workshop that gave the world LEGO, a capital where bicycles outnumber cars, and wind turbines spinning offshore capture Denmark’s playful ingenuity.',
      items: [
        {
          category: 'Innovation',
          title: 'LEGO Was Invented in Billund in 1932–1958',
          detail:
            'Carpenter **Ole Kirk Christiansen** founded **LEGO** (from Danish *leg godt*, meaning "play well") in **Billund** in 1932, patenting the iconic interlocking stud-and-tube plastic brick in **1958**. Bricks made today still snap seamlessly onto bricks from 1958!',
        },
        {
          category: 'Culture',
          title: 'Copenhagen’s Bicycles Outnumber Its Residents',
          detail:
            'With over **380 kilometres** of raised, curbed cycle tracks and dedicated harbour bike bridges, more than half of Copenhagen commuters ride **bicycles** daily—rain, wind, or winter snow.',
        },
        {
          category: 'Tradition',
          title: 'Wind Power Pioneer & Cozy *Hygge* Living',
          detail:
            'Denmark built the world’s **first offshore wind farm** at Vindeby in **1991** and leads in clean energy—while embracing *hygge*, the cherished art of candlelit warmth, pastries, and relaxed time with friends.',
        },
      ],
      recap: [
        'LEGO (*leg godt*, "play well") was founded in Billund and patented its modern brick in 1958.',
        'Copenhagen’s dedicated bike network makes cycling the everyday commute for most residents.',
        'Denmark pioneered the world’s first offshore wind farm in 1991.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: 'Think about it: Billund, a quiet town in central Jutland, invented a little interlocking brick that sparked imaginations on every continent!',
        },
        discoveriesA: {
          expression: 'surprised',
          text: 'And the compatibility rule is extraordinary: a LEGO brick moulded in 1958 still clicks cleanly onto a brand-new brick pulled from a box today.',
        },
        discoveriesB: {
          expression: 'happy',
          text: 'In Copenhagen, morning rush hour sounds completely different—instead of car horns, you hear bicycle bells ringing along wide bike-only lanes.',
        },
        recap: {
          expression: 'proud',
          text: 'Tak! Denmark is stamped in MY ATLAS. Next stop: Estonia’s medieval Tallinn spires, digital-ID innovation, and Singing Revolution!',
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: '1219 Dannebrog, Møns Klint chalk cliffs, and Billund’s LEGO bricks—Denmark is stamped in MY ATLAS!',
  },
  sources: [
    { title: 'Jelling Mounds, Runic Stones, Kronborg Castle & Wadden Sea', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org', year: '2024' },
    { title: 'Denmark History, Geography & Constitutional Monarchy', publisher: 'Encyclopaedia Britannica', url: 'https://www.britannica.com/place/Denmark', year: '2024' },
    { title: 'Official Portal of Denmark — Energy, Cycling & Culture', publisher: 'Denmark.dk (Ministry of Foreign Affairs)', url: 'https://denmark.dk', year: '2024' },
  ],
};
