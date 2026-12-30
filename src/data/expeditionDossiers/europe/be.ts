import type { CountryExpeditionDossier } from '../../../types/expedition';

export const BELGIUM_DOSSIER: CountryExpeditionDossier = {
  code: 'be',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Bridging Germanic and Romance Europe at the crossroads of the North Sea plains, Belgium pairs medieval Flemish cloth halls and Brussels’ EU institutions with comic-strip heroes and world-famous waffles.',
    locationExplanation:
      'Tucked in Western Europe along the North Sea, Belgium borders the Netherlands, Germany, Luxembourg, and France.',
    nationalHighlight:
      'Its **13:15** near-square black-yellow-red tricolour traces back to the **1789 Brabant Revolution**, while **Brussels** serves as the de facto capital of both the **European Union** and **NATO**.',
    krisA1: {
      expression: 'friendly',
      text: 'Bonjour and Hallo! Welcome to Belgium. Look closely at the shape of that black, yellow, and red flag—at 13:15, it’s unusually stubby and almost square.',
    },
    krisA2: {
      expression: 'explaining',
      text: 'Flat North Sea polders and canal-lined Bruges rise gently south-eastward into the wooded hills of the Ardennes, linking Dutch-, French-, and German-speaking communities.',
    },
    krisA3: {
      expression: 'curious',
      text: 'Waterloo, the EU’s Brussels headquarters, *The Adventures of Tintin*, and the invention of the saxophone—shall we explore all four chapters?',
    },
  },
  chapters: {
    flag: {
      intro:
        'Enshrined in Belgium’s **1831** constitution (after horizontal stripes appeared during the **1830** Belgian Revolution and **1789** Brabant uprising), Belgium’s vertical black-yellow-red tricolour carries an iconic **13:15** nearly square official ratio.',
      adoptedDate: '23 January 1831 (1789 Brabant colours; 1830 revolution)',
      designerOrOrigin: 'Derived from Duchy of Brabant heraldry (1789) and 1830 revolutionary banners',
      overview:
        'Three equal vertical bands (`13:15` official state ratio, `2:3` often flown civilly)—black at the hoist, gold-yellow in the centre, and vermilion-red at the fly.',
      symbolsAndColors: [
        {
          name: 'Black',
          hex: '#000000',
          proportionNote: 'Hoist vertical third',
          officialMeaning:
            'Drawn from the black shield background of the historic Duchy of Brabant.',
        },
        {
          name: 'Gold Yellow',
          hex: '#FAE042',
          proportionNote: 'Central vertical third',
          officialMeaning:
            'Taken from the golden Lion of Brabant (*Leo Belgicus*) charged upon the medieval shield.',
        },
        {
          name: 'Vermilion Red',
          hex: '#ED2939',
          proportionNote: 'Fly vertical third',
          officialMeaning:
            'Inspired by the red tongue and claws of the Brabant lion and the red-gold-black 1789 revolutionary cockade.',
        },
      ],
      evolution: [
        {
          era: '1789–1790',
          title: 'Brabant Revolution Horizontal Tricolour',
          summary:
            'During the revolt against Habsburg Austrian rule, United Belgian States patriots flew horizontal red, black, and yellow stripes.',
          colors: ['#ED2939', '#000000', '#FAE042'],
          layout: 'horizontal',
        },
        {
          era: '1830',
          title: '1830 Revolution Horizontal Banner',
          summary:
            'Early 1830 independence fighters in Brussels initially sewed horizontal red-yellow-black bars before flipping them vertically.',
          colors: ['#ED2939', '#FAE042', '#000000'],
          layout: 'horizontal',
        },
        {
          era: '1831–Present',
          title: 'Kingdom of Belgium Vertical Tricolour',
          summary:
            'Rotated vertically in January 1831 with black placed at the hoist to distinguish it from the Dutch horizontal tricolour.',
          colors: ['#000000', '#FAE042', '#ED2939'],
          layout: 'vertical',
        },
      ],
      recap: [
        'Official national flag uses an unusual 13:15 near-square proportion.',
        'Colours derive from the medieval Duchy of Brabant’s golden lion with red claws on a black shield.',
        'Flipped from horizontal to vertical in 1831 to stand apart from the Dutch flag.',
      ],
      krisCommentary: {
        intro: {
          expression: 'surprised',
          text: 'Only Vatican City and Switzerland are true squares, while Belgium’s official 13:15 ratio comes remarkably close—making it look extra bold on flagpoles.',
        },
        anatomy: {
          expression: 'explaining',
          text: 'Notice black sits at the flagpole hoist, not red—don’t confuse Belgium (vertical black-yellow-red) with Germany (horizontal black-red-gold).',
        },
        meanings: {
          expression: 'curious',
          text: 'Every single colour comes from one medieval shield: the Duchy of Brabant’s black field, gold lion, and bright red claws and tongue.',
        },
        evolution: {
          expression: 'happy',
          text: 'In August 1830, patriots actually carried horizontal stripes through Brussels after an opera performance sparked the Belgian Revolution!',
        },
        recap: {
          expression: 'determined',
          text: 'Let’s dive into Chapter 02—wealthy Flemish cloth towns, Waterloo 1815, and Brussels’ transformation into Europe’s capital.',
        },
      },
    },
    history: {
      intro:
        'Called the "Cockpit of Europe" because major powers repeatedly clashed across its plains, Belgium grew from wealthy medieval Flemish textile guilds and **1830** independence into a founding pillar of European unity.',
      ancientRoots:
        'Julius Caesar famously wrote of the Celtic-Germanic **Belgae** tribes in 57 BCE; centuries later, medieval **Bruges**, **Ghent**, and **Antwerp** turned wool and sea trade into Europe’s richest northern cities.',
      milestones: [
        {
          period: '1815',
          title: 'Battle of Waterloo',
          summary:
            'Just south of Brussels, Allied forces under the Duke of Wellington and Gebhard von Blücher decisively defeated **Napoleon Bonaparte**, redrawing Europe’s map and briefly uniting Belgium with the Netherlands.',
          keyFigure: 'Duke of Wellington & Napoleon Bonaparte',
        },
        {
          period: '1830–1831',
          title: 'Belgian Revolution & Constitutional Monarchy',
          summary:
            'Sparked in Brussels in August 1830, Belgians won independence from the United Kingdom of the Netherlands and crowned **Leopold I** under a liberal 1831 constitution.',
          keyFigure: 'King Leopold I',
        },
        {
          period: '1957–Present',
          title: 'Founding Member of the EU & Federal State',
          summary:
            'As a founding signatory of the 1957 Treaties of Rome, Belgium welcomed **EU** and **NATO** headquarters to Brussels while evolving domestically into a federal state balancing Dutch, French, and German communities.',
        },
      ],
      modernNation:
        'Modern Belgium anchors European diplomacy, Antwerp’s global port and diamond trade, biomedical research, and multilingual federal governance.',
      recap: [
        'Medieval Flemish cities like Bruges and Ghent thrived on wool cloth and North Sea commerce.',
        'Napoleon’s 1815 defeat at Waterloo occurred just south of Brussels.',
        'Independent since 1830, Belgium is a founding EU member and multilingual federation.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: 'Climb Bruges’s medieval belfry and you can still picture ships unloading English wool while Flemish weavers turned it into luxury cloth for all of Europe.',
        },
        roots: {
          expression: 'curious',
          text: 'Even the name "Belgium" comes straight from Gallia Belgica—the Roman province named after the ancient Belgae tribes.',
        },
        timeline: {
          expression: 'surprised',
          text: 'Both World Wars swept across Belgian soil—remember the poppies of Flanders Fields from WWI—which is why Belgians championed peaceful European integration after 1945.',
        },
        modern: {
          expression: 'happy',
          text: 'Today Belgium has three official languages—Dutch in Flanders, French in Wallonia, and German in the eastern cantons—with bilingual Brussels in the middle.',
        },
        recap: {
          expression: 'determined',
          text: 'Now let’s trace Flanders’s canals and the forested Ardennes hills in Chapter 03.',
        },
      },
    },
    country: {
      intro:
        'Tilting gently from below-sea-level North Sea **polders** and **Flanders** lowlands toward the forested valleys of the **Ardennes**, Belgium packs dense cities and tranquil countryside into a compact triangle.',
      landscapeOverview:
        'Northern **Flanders** stretches flat across reclaimed coastal dunes, wide **Scheldt (Schelde)** river plains, and historic canals. Central **Brabant** rolls into fertile farmland before **Wallonia** rises across the **Meuse** valley into the **High Fens (Hautes Fagnes)** and **Signal de Botrange (694 m)**.',
      climateAndEcosystems:
        'Mild maritime winds bring frequent gentle rain and lush green pastures year-round, while the eastern Ardennes’ cool peat bogs and beech-oak forests shelter wild boar, roe deer, and black storks.',
      features: [
        {
          name: 'The Ardennes & Signal de Botrange',
          category: 'Mountain',
          coords: [6.0928, 50.5019],
          metric: '694 m (highest point in Belgium)',
          summary: 'Misty peat plateaus, winding forested gorges, and stone castles in eastern Wallonia.',
        },
        {
          name: 'Historic Bruges Canal Network',
          category: 'Coast',
          coords: [3.2247, 51.2093],
          metric: 'UNESCO medieval port & Gothic belfry city',
          summary: 'Brick-stepped gables and quiet waterways preserving Flanders’s golden age of trade.',
        },
        {
          name: 'Meuse Valley & Dinant Cliffs',
          category: 'River',
          coords: [4.9122, 50.2606],
          metric: 'Limestone gorge along the Meuse River',
          summary: 'Sheer riverside cliffs topped by a hilltop citadel in southern Belgium.',
        },
      ],
      majorCities: [
        { name: 'Brussels', role: 'Capital, EU & NATO Headquarters', coords: [4.3517, 50.8503] },
        { name: 'Antwerp', role: 'Major Scheldt Port & Diamond Hub', coords: [4.4025, 51.2194] },
        { name: 'Ghent', role: 'Medieval University & Canal City', coords: [3.7174, 51.0543] },
        { name: 'Liège', role: 'Eastern Meuse Industrial & Cultural City', coords: [5.5797, 50.6326] },
      ],
      recap: [
        'Lowland Flanders meets the rolling central plains and the 694 m Ardennes plateau.',
        'Belgium’s North Sea coast and dense railway-canal network connect major ports like Antwerp.',
        'Brussels sits centrally as a bilingual capital linking Flemish and Walloon regions.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: 'You can cross the entire country by train in just a couple of hours—from flat sandy North Sea beaches to mossy Ardennes forests.',
        },
        landscape: {
          expression: 'curious',
          text: 'Look at Signal de Botrange: hikers built a small six-metre stone tower on top of the 694-metre plateau just so visitors can stand at an even 700 metres!',
        },
        climate: {
          expression: 'friendly',
          text: 'Cool maritime showers keep Belgium’s fields green and nourish one of the densest highway and rail networks in Europe.',
        },
        landmarks: {
          expression: 'happy',
          text: 'In Brussels’s Grand-Place, gilded 17th-century guildhalls surround a cobblestone square so ornate it’s a UNESCO World Heritage treasure.',
        },
        recap: {
          expression: 'proud',
          text: 'Time for Chapter 04—the Atomium’s giant iron crystal, *Tintin* and *The Smurfs*, and Adolphe Sax’s saxophone!',
        },
      },
    },
    didYouKnow: {
      intro:
        'From giant atomic-age architecture and beloved comic-strip legends to the brass instrument that defined jazz, Belgium punches far above its size.',
      items: [
        {
          category: 'Architecture',
          title: 'The Atomium Magnifies an Iron Crystal 165 Billion Times',
          detail:
            'Built in Brussels for the **1958 World’s Fair (Expo 58)**, the **102-metre** stainless-steel **Atomium** depicts a single unit cell of an iron crystal magnified **165 billion times**, with escalators running inside the connecting tubes between nine spheres.',
        },
        {
          category: 'Culture',
          title: 'World Capital of Franco-Belgian Comics (*Tintin* & *The Smurfs*)',
          detail:
            'Belgian cartoonists pioneered the *ligne claire* ("clear line") comic style—giving the world **Hergé’s *Tintin***, **Peyo’s *The Smurfs*** (*Les Schtroumpfs*), and *Lucky Luke*, celebrated on dozens of painted building murals across Brussels.',
        },
        {
          category: 'Innovation',
          title: 'Adolphe Sax Invented the Saxophone in Dinant & Brussels',
          detail:
            'Born in **Dinant**, Belgian instrument maker **Adolphe Sax** patented the **saxophone** in **1846**, blending a woodwind single-reed mouthpiece with a conical brass body—forever transforming military bands, classical orchestras, and jazz.',
        },
      ],
      recap: [
        'Brussels’s 1958 Atomium depicts an iron crystal magnified 165 billion times.',
        'Belgium birthed *The Adventures of Tintin* and *The Smurfs*.',
        'Dinant-born Adolphe Sax invented the saxophone in the 1840s.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: 'How’s this for a trio: giant steel atoms, little blue cartoon Smurfs, and the brass horn at the heart of jazz!',
        },
        discoveriesA: {
          expression: 'surprised',
          text: 'When the Atomium opened in 1958, it was only meant to stand for six months—yet people loved its nine glowing spheres so much it became Brussels’s permanent icon.',
        },
        discoveriesB: {
          expression: 'happy',
          text: 'Walk through Dinant today and you’ll spot colourful giant saxophones lining the bridge across the Meuse in honour of Adolphe Sax.',
        },
        recap: {
          expression: 'proud',
          text: 'Merci and Dank u! Belgium is stamped in MY ATLAS. Next up: Bosnia and Herzegovina’s Ottoman stone bridge and star-lined flag!',
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: '13:15 tricolour, Bruges canals, and the Atomium—Belgium is stamped in MY ATLAS!',
  },
  sources: [
    { title: 'Grand-Place Brussels, Historic Centre of Brugge & Belfries', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org', year: '2024' },
    { title: 'Belgium History, Languages & Geography', publisher: 'Encyclopaedia Britannica', url: 'https://www.britannica.com/place/Belgium', year: '2024' },
    { title: 'Belgian Federal Government — Institutions & Flag', publisher: 'Belgium.be Official Portal', url: 'https://www.belgium.be', year: '2024' },
  ],
};
