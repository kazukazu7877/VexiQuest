import type { CountryExpeditionDossier } from '../../../types/expedition';

export const LUXEMBOURG_DOSSIER: CountryExpeditionDossier = {
  code: 'lu',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Tucked between wooded Ardennes hills and Moselle river vineyards, the Grand Duchy of Luxembourg blends medieval cliffside fortifications with modern European Union institutions and multilingual daily life.',
    locationExplanation:
      'Landlocked in Western Europe between Belgium, France, and Germany, Luxembourg sits at the crossroads of Romance and Germanic Europe.',
    nationalHighlight:
      'A crisp 3:5 horizontal tricolour with a distinctive **sky-blue** bottom band paired with Luxembourg City’s UNESCO **Bock casemates** and the world’s first nationwide **free public transport** system.',
    krisA1: {
      expression: 'friendly',
      text: "Moien! Welcome to Luxembourg. Look closely at that bottom stripe—it's a bright sky-blue rather than the deep navy you see on the Dutch flag.",
    },
    krisA2: {
      expression: 'explaining',
      text: 'This compact Grand Duchy bridges the rugged Ardennes plateau in the north with gentle farmland and Moselle wine slopes in the south.',
    },
    krisA3: {
      expression: 'curious',
      text: 'Medieval underground tunnels, a tiny Moselle village called Schengen, and free trains nationwide—shall we open Chapter 01?',
    },
  },
  chapters: {
    flag: {
      intro:
        'Luxembourg’s horizontal tricolour of red, white, and **sky-blue** (in a **3:5** ratio) traces its colours directly to the medieval coat of arms of the **House of Luxembourg**: a red lion rampant on a field of alternating white and blue stripes.',
      adoptedDate: '23 June 1972 (law standardising design; in use since 1845)',
      designerOrOrigin: 'Derived from the 13th-century House of Luxembourg heraldic arms',
      overview:
        'Three equal horizontal stripes—red on top, white in the centre, and light sky-blue below—set in a 3:5 proportion. Since 1972, legislation has formally specified the lighter cyan-blue shade to distinguish it clearly from the Netherlands.',
      symbolsAndColors: [
        {
          name: 'Red Top Band',
          hex: '#ED2939',
          proportionNote: 'Top horizontal third',
          officialMeaning:
            'Taken from the red crowned lion of the medieval House of Luxembourg, widely associated with courage and vitality.',
        },
        {
          name: 'White Centre Band',
          hex: '#FFFFFF',
          proportionNote: 'Middle horizontal third',
          officialMeaning:
            'Derived from the silver-white bars of the ducal shield, representing peace and harmony.',
        },
        {
          name: 'Sky-Blue Bottom Band',
          hex: '#00A1DE',
          proportionNote: 'Bottom horizontal third',
          officialMeaning:
            'Drawn from the azure stripes of the House of Luxembourg; the bright sky-blue tone sets the flag apart from the darker Dutch tricolour.',
        },
      ],
      emblemNote:
        'At sea and in aviation, Luxembourg often flies the *Roude Léiw* civil ensign featuring the red lion over ten white-and-blue stripes.',
      evolution: [
        {
          era: '13th Century–1815',
          title: 'House of Luxembourg Lion Banner',
          summary:
            'Medieval counts and dukes carried a crowned red lion over alternating silver-white and blue horizontal bars.',
          colors: ['#ED2939', '#FFFFFF', '#00A1DE'],
          layout: 'emblem',
        },
        {
          era: '1845–1972',
          title: 'Early Grand Ducal Tricolour',
          summary:
            'Adopted informally in 1845 following the 1839 Treaty of London, though its blue shade varied until officially fixed.',
          colors: ['#ED2939', '#FFFFFF', '#00A1DE'],
          layout: 'horizontal',
        },
        {
          era: '1972–Present',
          title: 'Standardised 3:5 Sky-Blue Tricolour',
          summary:
            'The 1972 flag law codified exact proportions (3:5 or 1:2) and the bright Pantone sky-blue bottom stripe.',
          colors: ['#ED2939', '#FFFFFF', '#00A1DE'],
          layout: 'horizontal',
        },
      ],
      recap: [
        'Red, white, and sky-blue come from the medieval House of Luxembourg’s red lion over white-and-blue bars.',
        'The 3:5 ratio and lighter cyan-blue bottom band distinguish Luxembourg from the 2:3 navy-blue Dutch flag.',
        'The modern design was formally codified by law in June 1972.',
      ],
      krisCommentary: {
        intro: {
          expression: 'curious',
          text: 'At a quick glance, Luxembourg and the Netherlands look like twins, yet two smart details tell them apart right away.',
        },
        anatomy: {
          expression: 'explaining',
          text: 'First, Luxembourg uses a brighter sky-blue (#00A1DE) on the bottom; second, its 3:5 shape is slightly longer than the Dutch 2:3 banner.',
        },
        meanings: {
          expression: 'happy',
          text: 'Even though the tricolour looks French-inspired, all three hues actually come straight from a 13th-century heraldic shield.',
        },
        evolution: {
          expression: 'explaining',
          text: 'Many Luxembourgers also love flying the *Roude Léiw*—the red lion over ten blue-and-white stripes—on boats and at sporting events.',
        },
        recap: {
          expression: 'determined',
          text: 'Now let us step into Chapter 02 to see how a medieval fortress grew into a founding pillar of the European Union.',
        },
      },
    },
    history: {
      intro:
        'From a tenth-century clifftop castle called *Lucilinburhuc* to Europe’s most coveted fortress—and later a peaceful champion of European integration—Luxembourg’s history turns on geography and diplomacy.',
      ancientRoots:
        'Celtic Treveri tribes and later Roman road-builders settled the **Alzette** and **Moselle** valleys before Count **Siegfried** acquired the rocky **Bock** promontory in **963 CE**, laying the foundation of Luxembourg City.',
      milestones: [
        {
          period: '14th–18th Centuries',
          title: 'House of Luxembourg & the "Gibraltar of the North"',
          summary:
            'The medieval House of Luxembourg produced four Holy Roman Emperors (starting with **Henry VII**). Later Spanish, French (**Vauban**), and Austrian engineers carved kilometres of rock-hewn casemates into the city cliffs.',
          keyFigure: 'Count Siegfried & Marshal Vauban',
        },
        {
          period: '1839 & 1867',
          title: 'Treaties of London & Sovereign Neutrality',
          summary:
            'The **1839 Treaty of London** partitioned western territory to Belgium and confirmed an independent Grand Duchy; the **1867 Treaty of London** dismantled the outer fortress walls and guaranteed permanent neutrality.',
        },
        {
          period: '1952 & 1985–Present',
          title: 'EU Founding Member & the Schengen Agreement',
          summary:
            'One of six founding members of the European Coal and Steel Community (1952) and host to the **European Court of Justice**, Luxembourg also hosted the **1985 Schengen Agreement** creating Europe’s border-free travel zone.',
        },
      ],
      modernNation:
        'Today the Grand Duchy is a constitutional monarchy and multilingual service economy (speaking **Luxembourgish**, French, and German) known for green finance, satellite communications, and European institutions.',
      recap: [
        'Founded around Count Siegfried’s 963 CE rock fortress, Luxembourg became known as the "Gibraltar of the North."',
        'The 1839 and 1867 Treaties of London secured its borders, sovereignty, and fortress dismantling.',
        'Luxembourg is an original EU founding state and namesake of the 1985 Schengen border-free treaty.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: 'Because Luxembourg sat right between France and German lands, empires spent centuries fortifying its steep sandstone cliffs.',
        },
        roots: {
          expression: 'curious',
          text: 'In 963 CE, Count Siegfried traded lands with a local abbey for one rocky spur above the Alzette River—a fortress that later gave the whole country its name.',
        },
        timeline: {
          expression: 'surprised',
          text: 'In 1867, European powers agreed to tear down the outer fortress walls so no rival army could use them again, turning battlements into leafy parks.',
        },
        modern: {
          expression: 'happy',
          text: 'By 1985, five neighbours met on a riverboat near the tiny wine village of Schengen to sign the agreement that opened borders across much of Europe.',
        },
        recap: {
          expression: 'determined',
          text: 'Time to explore Chapter 03—from misty Ardennes ridges to sandstone gorges and Moselle vineyards.',
        },
      },
    },
    country: {
      intro:
        'Despite covering just **2,586 km²**, Luxembourg splits neatly into two distinct landscapes: the forested **Oesling** highlands in the north and the fertile **Gutland** valleys and sandstone canyons in the south.',
      landscapeOverview:
        'The northern **Oesling** forms part of the **Ardennes** massif, rising to **Kneiff (560 m)** across deep river gorges carved by the **Sûre** and **Our**. Southward, the **Gutland** opens into rolling farmland, the mossy sandstone labyrinths of **Mullerthal** ("Little Switzerland"), and the sunny **Moselle** wine valley on the German border.',
      climateAndEcosystems:
        'A temperate maritime climate brings mild summers, crisp misty autumns, and ample rainfall that sustains dense beech-and-oak forests, wild boar, red deer, and river otters.',
      features: [
        {
          name: 'Bock Casemates & Old Quarters of Luxembourg City',
          category: 'Landmark',
          coords: [6.1369, 49.6114],
          metric: 'UNESCO ~17 km of surviving rock-cut galleries',
          summary: 'Multi-level defensive tunnels carved directly into steep sandstone cliffs above the winding Alzette River.',
        },
        {
          name: 'Mullerthal ("Little Switzerland")',
          category: 'National Park',
          coords: [6.3086, 49.7931],
          metric: 'UNESCO Global Geopark sandstone gorges',
          summary: 'Moss-covered Luxembourg Sandstone crags, narrow crevices, and the Schiessentümpel waterfall.',
        },
        {
          name: 'Oesling Ardennes & Kneiff',
          category: 'Mountain',
          coords: [6.0369, 50.1575],
          metric: '560 m (highest point in Luxembourg)',
          summary: 'Forested northern plateau cut by steep meanders of the Our and Upper Sûre rivers.',
        },
      ],
      majorCities: [
        { name: 'Luxembourg City', role: 'Capital, UNESCO Fortress & EU Judicial Seat', coords: [6.1319, 49.6116] },
        { name: 'Esch-sur-Alzette', role: 'Second City & Former Steel Hub ("Minett")', coords: [5.9806, 49.4958] },
        { name: 'Differdange', role: 'Southwestern Industrial & Science Centre', coords: [5.8914, 49.5242] },
        { name: 'Echternach', role: 'Oldest Town & Mullerthal Gateway', coords: [6.4189, 49.8117] },
      ],
      recap: [
        'Northern Oesling belongs to the forested Ardennes plateau and reaches 560 m at Kneiff.',
        'Southern Gutland features farmland, Mullerthal sandstone gorges, and Moselle vineyards.',
        'Luxembourg City’s cliffs and Bock casemates form a dramatic UNESCO World Heritage site.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: 'Split Luxembourg on a map: the upper third is rugged Oesling forest, while the lower two-thirds are gentle Gutland valleys.',
        },
        landscape: {
          expression: 'curious',
          text: 'Walk through the Mullerthal trails and you squeeze between towering mossy sandstone walls that look like a miniature Alpine canyon.',
        },
        climate: {
          expression: 'friendly',
          text: 'Along the eastern Moselle River, south-facing slate and limestone slopes catch enough warmth for crisp white wines and sparkling *Crémant*.',
        },
        landmarks: {
          expression: 'happy',
          text: 'In Luxembourg City, modern glass elevators connect the lower riverside Petrusse and Grund neighbourhoods straight up to the old cliffside centre.',
        },
        recap: {
          expression: 'proud',
          text: 'Ready for Chapter 04? Let us check out free nationwide transit and a centuries-old hopping procession.',
        },
      },
    },
    didYouKnow: {
      intro:
        'Pioneering fare-free mobility, a lively medieval abbey tradition, and trilingual schooling make small Luxembourg full of surprises.',
      items: [
        {
          category: 'Innovation',
          title: 'World’s First Country with Free Nationwide Public Transport',
          detail:
            'On **29 February 2020**, Luxembourg abolished fares across all second-class trains, trams, and public buses nationwide—for residents and visitors alike—to cut road congestion and carbon emissions.',
        },
        {
          category: 'Tradition',
          title: 'The Hopping Procession of Echternach',
          detail:
            'Every Whit Tuesday since the Middle Ages, thousands of pilgrims dance forward in rhythmic side-to-side hops through **Echternach** to honour Saint Willibrord, earning **UNESCO Intangible Cultural Heritage** status.',
        },
        {
          category: 'Culture',
          title: 'Three Official Languages in Everyday Schooling',
          detail:
            'Children in Luxembourgish public schools typically begin learning in **Luxembourgish**, switch to **German** for early reading and writing, and add **French** by primary school, switching easily between all three.',
        },
      ],
      recap: [
        'Since February 2020, all standard trains, trams, and buses across Luxembourg have been completely free.',
        'Echternach’s centuries-old Hopping Procession is a UNESCO-listed living tradition.',
        'Public education blends Luxembourgish, German, and French across different subjects.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: 'Imagine stepping off a plane in a European capital and riding every train, tram, and bus across the entire country without buying a single ticket.',
        },
        discoveriesA: {
          expression: 'surprised',
          text: 'Since February 2020, you only pay if you choose first-class train seats—every standard bus, tram, and train ride is free.',
        },
        discoveriesB: {
          expression: 'happy',
          text: 'And if you visit Echternach on Whit Tuesday, you will see brass bands leading rows of dancers linked by white handkerchiefs through the historic streets.',
        },
        recap: {
          expression: 'proud',
          text: 'Äddi! Luxembourg is stamped in MY ATLAS. Shall we sail south to the limestone islands of Malta next?',
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: 'Sky-blue tricolour, Bock casemates, and free nationwide trains—Luxembourg is stamped in MY ATLAS!',
  },
  sources: [
    { title: 'National Symbols, Flag Law (1972) & History of Luxembourg', publisher: 'Information and Press Service of the Luxembourg Government (SIP)', url: 'https://luxembourg.public.lu', year: '2024' },
    { title: 'City of Luxembourg: its Old Quarters and Fortifications & Echternach Hopping Procession', publisher: 'UNESCO World Heritage & Intangible Heritage', url: 'https://whc.unesco.org', year: '2024' },
    { title: 'Luxembourg Country Profile & Transport Data', publisher: 'STATEC Luxembourg / World Bank', url: 'https://statistiques.public.lu', year: '2024' },
  ],
};
