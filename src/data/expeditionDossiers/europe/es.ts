import type { CountryExpeditionDossier } from '../../../types/expedition';

export const SPAIN_DOSSIER: CountryExpeditionDossier = {
  code: 'es',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Crossing sunlit plateaus, snow-capped Pyrenees valleys, and twin Mediterranean and Atlantic archipelagos, Spain weaves Roman aqueducts, Moorish Andalusian palaces, and Renaissance art into Europe’s second-most mountainous large country.',
    locationExplanation:
      'Covering over four-fifths of the Iberian Peninsula between Portugal, France, Andorra, and coastal Gibraltar, the Kingdom of Spain spans both the Mediterranean **Balearic Islands** and Atlantic volcanic **Canary Islands**.',
    nationalHighlight:
      'Home to Europe’s only desert landscapes alongside misty Celtic green north coasts, **Spain** protects one of the highest totals of UNESCO World Heritage monuments anywhere on Earth.',
    krisA1: {
      expression: 'friendly',
      text: "¡Hola! Welcome to Spain! Notice that bright wide yellow stripe in the centre—twice as tall as either red bar—framing five historic medieval kingdoms inside the off-centre crest!",
    },
    krisA2: {
      expression: 'explaining',
      text: "Check the map geometry: much of central Spain sits high up atop an elevated dry tableland called the Meseta—rimmed steeply by Pyrenees peaks up north and Sierra Nevada south, plus Mount Teide out on volcanic Tenerife!",
    },
    krisA3: {
      expression: 'curious',
      text: "Centuries-long cathedral construction in Barcelona and a mountain village language whistled cleanly across kilometres of ravines—shall we explore all four chapters?",
    },
  },
  chapters: {
    flag: {
      intro:
        'Originated in **1785** when King Charles III ordered a vivid red-and-gold naval ensign to keep Spanish galleons distinguishable from white Bourbon flags at sea, the modern *Rojigualda* constitutional version took effect on **19 December 1981**.',
      adoptedDate: '19 December 1981 (original Rojigualda 28 May 1785; national 1843)',
      designerOrOrigin: 'Selected by King Charles III from Antonio Valdés y Bazán’s naval designs (1785)',
      overview:
        'A 2:3 horizontal triband (`1:2:1` red, double-width golden yellow, red—known as a *Spanish fess*) carrying the national coat of arms positioned one-third of the length from the hoist.',
      symbolsAndColors: [
        {
          name: 'Double-Width Yellow & Outer Red Bands (*Rojigualda*)',
          hex: '#F1BF00',
          proportionNote: '2/4 central yellow flanked by 1/4 red bands (#AA151B)',
          officialMeaning:
            'Chosen originally for peak maritime visibility at long distance and echoing historic Crown of Aragon/Castile heraldry—no official symbolic poem was codified in 1785, though popular usage celebrates sunlight, wheat, and patriot courage.',
        },
        {
          name: 'Five-Realm Shield & Bourbon Escutcheon',
          hex: '#AA151B',
          proportionNote: 'Centred 1/3 along hoist inside yellow bar',
          officialMeaning:
            'Quarters Castile (castle), León (lion), Aragon (vertical bars), and Navarre (chains), anchored below by Granada’s pomegranate and centred on three Bourbon fleurs-de-lis.',
        },
        {
          name: 'Pillars of Hercules & *Plus Ultra* Scroll',
          hex: '#0039A6',
          proportionNote: 'Crowned silver columns flanking shield',
          officialMeaning:
            'Represent Gibraltar and Ceuta flanking the Mediterranean gateway, wrapped with Charles V’s motto *Plus Ultra* (“Further Beyond”), transforming the ancient Mediterranean boundary into Atlantic exploration.',
        },
      ],
      evolution: [
        {
          era: '1785–1931',
          title: 'Charles III *Rojigualda* Royal & National Flag',
          summary:
            'Created in 1785 specifically for the navy because Bourbon white flags blended identically with French, Neapolitan, and English vessels in smoke of battle.',
          colors: ['#AA151B', '#F1BF00'],
          layout: 'horizontal',
        },
        {
          era: '1931–1939',
          title: 'Second Spanish Republic Tricolour (Red–Yellow–Purple)',
          summary:
            'Briefly substituted dark purple along the lower stripe honouring Castile’s historic comuneros prior to the Spanish Civil War and dictatorship shifts.',
          colors: ['#AA151B', '#F1BF00', '#630B57'],
          layout: 'horizontal',
        },
        {
          era: '1981–Present',
          title: 'Constitutional Parliamentary Monarchy Flag',
          summary:
            'Removed 1938–1977 autocratic eagle iconography under Law 39/1981, uniting the democratic constitutional crest cleanly.',
          colors: ['#AA151B', '#F1BF00'],
          layout: 'horizontal',
        },
      ],
      recap: [
        'Born in 1785 as an ultra-visible red-yellow-red maritime signal chosen by King Charles III.',
        'The 1:2:1 unequal stripe rhythm (Spanish fess) showcases five historic Iberian kingdoms inside its shield.',
        'Law 39/1981 enacted today’s constitutional banner supporting parliamentary democracy.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Why are Spain's three horizontal stripes 1:2:1 instead of equal thirds? Naval captains in 1785 needed bright yellow wide enough so ships spotted allies cleanly miles through coastal haze!",
        },
        anatomy: {
          expression: 'curious',
          text: "Look closely at the motto wrapping those two silver columns beside Spain's shield: '*Plus Ultra*' ('Further Beyond') replaced ancient warning scrolls saying 'Nothing Further Beyond' once ships crossed the Atlantic!",
        },
        meanings: {
          expression: 'happy',
          text: "Right inside the pointed bottom corner of the shield sits a little golden pomegranate (*granada*) celebrating Andalusian Granada alongside Castile, León, Aragon, and Navarre!",
        },
        evolution: {
          expression: 'explaining',
          text: "Back during the 1930s Second Republic, citizens flew a rare violet-purple bottom bar before democratic 1978–1981 reforms established the current constitutional design.",
        },
        recap: {
          expression: 'determined',
          text: "Next stop Chapter 02—Altamira bison caves, Moorish Córdoba libraries, 1492, and Spain's 1978 democratic transition!",
        },
      },
    },
    history: {
      intro:
        'Paleolithic cave painters at Altamira open an astonishing timeline spanning Phoenician/Roman *Hispania*, centuries of glittering Islamic **Al-Andalus** science, 16th-century global empire, tragic 1930s civil conflict, and modern European democracy.',
      ancientRoots:
        'Upper Paleolithic artists painted vivid red ochre bison deep inside northern **Altamira** caves ~36,000–14,000 years ago; later Iberians and Celtiberians mingled with Phoenician ports (*Gadir*/Cádiz) and Roman **Hispania**, raising towering granite aqueducts across **Segovia** and yielding emperors Trajan and Hadrian.',
      milestones: [
        {
          period: '711–1492',
          title: 'Al-Andalus, Córdoba Golden Age & 1492 Turning Point',
          summary:
            'Umayyad and Andalusi rule turned Córdoba, Seville, and Alhambra-crowned Granada into dazzling centres of algebra, medicine, irrigated citrus gardens, and translation—ending in 1492 as Catholic Monarchs **Isabella I** and **Ferdinand II** unified crowns, expelled Jews and later Muslims, and sponsored **Columbus’s** Atlantic voyage.',
          keyFigure: 'Isabella I, Ferdinand II & Averroes (Ibn Rushd)',
        },
        {
          period: '1500s–1650s & 1812',
          title: 'Siglo de Oro Literature & 1812 Cádiz Constitution',
          summary:
            'Global silver trade funded Miguel de Cervantes (*Don Quixote*, 1605) and Diego Velázquez amid devastating Habsburg wars; during Napoleonic resistance, reformers drafted Europe’s early liberal **1812 Constitution of Cádiz** (*La Pepa*).',
        },
        {
          period: '1936–1978 & Present',
          title: 'Civil War, Dictatorship & 1978 Constitutional Transition',
          summary:
            'Following the bloody 1936–1939 Spanish Civil War and General Francisco Franco’s long dictatorship, Spain executed a celebrated peaceful **Transición** after 1975—ratifying its **1978 democratic Constitution** devolving broad autonomy across 17 regions before joining the EU in 1986.',
        },
      ],
      modernNation:
        'Today Spain anchors high-speed rail networks, renewable wind and solar power grids, aerospace/automotive engineering, world-renowned olive oil, and vibrant diverse regional languages (Spanish, Catalan, Basque, Galician).',
      recap: [
        'Medieval Islamic Al-Andalus and Roman Hispania left priceless libraries, bridges, and Alhambra palaces.',
        'The 1492 union launched vast overseas empire alongside literary triumphs like Cervantes’s *Don Quixote*.',
        'Spain’s 1978 Constitution restored democracy and autonomy to 17 diverse regional communities.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Few European countries blend layers of ancient cultures like Spain: Roman aqueduct stones standing minutes from glowing Moorish geometric tile arches!",
        },
        roots: {
          expression: 'curious',
          text: "Back in 10th-century Córdoba, Moorish streets were actually paved and candle-lit at night alongside giant libraries while scholars translated Greek astronomy into Arabic, Hebrew, and Latin!",
        },
        timeline: {
          expression: 'explaining',
          text: "In 1605 Miguel de Cervantes published *Don Quixote* right in Madrid—widely hailed as the first modern European novel.",
        },
        modern: {
          expression: 'happy',
          text: "Since transitioning smoothly to democracy under the 1978 Constitution, Spain built one of Earth's largest high-speed rail webs linking Madrid cleanly with Seville and Barcelona.",
        },
        recap: {
          expression: 'determined',
          text: "Ready to explore the high central Meseta tableland, snowy Pyrenees, and volcanic Mount Teide in Chapter 03?",
        },
      },
    },
    country: {
      intro:
        'Dominated centrally by an elevated mountain-rimmed tableland (*Meseta Central*), Spain packs green Atlantic Basque valleys, Europe’s sole semi-arid Tabernas badlands, and two dramatic island groups into one varied peninsula.',
      landscapeOverview:
        'The central **Meseta** plateau rises ~600–800 m high crossed by rocky granite ridges near Madrid; north stand towering snowy **Pyrenees** (3,404 m Aneto) and rain-washed **Picos de Europa**; south climb **Sierra Nevada** ridges (**Mulhacén 3,479 m** mainland crest) overlooking Mediterranean coves—outmatched nationally only by active volcanic **Teide (3,715 m)** towering atop Atlantic **Tenerife**.',
      climateAndEcosystems:
        'Northern “Green Spain” matches lush coastal rain valleys while central plains bake dry in July and turn crisp in winter; Mediterranean coastlines shelter flamingos around the **Ebro Delta** and endangered **Iberian lynx** across Andalusian scrublands.',
      features: [
        {
          name: 'Mount Teide Volcano (Tenerife, Canaries)',
          category: 'Mountain',
          coords: [-16.642, 28.272],
          metric: '3,715 m (highest peak in Spain & Atlantic Ocean)',
          summary: 'Towering snow-dusted stratovolcano inside UNESCO-listed Las Cañadas caldera on Tenerife.',
        },
        {
          name: 'The Alhambra & Sierra Nevada Highlands',
          category: 'Mountain',
          coords: [-3.311, 37.053],
          metric: 'Mulhacén 3,479 m (highest mainland peak)',
          summary: 'Snowy Andalusian peaks overlooking Moorish Granada palaces just 40 km north of subtropical beaches.',
        },
        {
          name: 'Doñana National Park Wetlands (Guadalquivir)',
          category: 'National Park',
          coords: [-6.45, 37.00],
          metric: 'UNESCO Atlantic marshland & dune sanctuary',
          summary: 'Vital resting estuary for millions of Africa-bound migratory waterbirds and the rare Iberian lynx.',
        },
      ],
      majorCities: [
        { name: 'Madrid', role: 'Central Meseta Capital (650 m Elevation)', coords: [-3.7038, 40.4168] },
        { name: 'Barcelona', role: 'Mediterranean Catalan Port & Gaudí Showcase', coords: [2.1734, 41.3851] },
        { name: 'Seville', role: 'Lower Guadalquivir River Trade Hub', coords: [-5.9845, 37.3891] },
        { name: 'Bilbao', role: 'Northern Basque Industrial & Design Port', coords: [-2.9350, 43.2630] },
      ],
      recap: [
        'Much of central Spain rests on the elevated 600–800 m Meseta Central plateau.',
        'Volcanic Mount Teide on Tenerife (3,715 m) outranks mainland Sierra Nevada peak Mulhacén (3,479 m).',
        'Green Atlantic north, arid Almería southeast, and wet Guadalquivir deltas span diverse ecosystems.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "No other major western European country sits higher on average than Spain! Leaving coastal Valencia to visit Madrid actually climbs right up a steep plateau highway!",
        },
        landscape: {
          expression: 'curious',
          text: "Down south in Granada you can actually admire Moorish palace fountains framed cleanly against bright white snowfields atop Sierra Nevada!",
        },
        climate: {
          expression: 'surprised',
          text: "Out in Almería's Tabernas valley lies continental Europe's true arid desert badlands—where classic dusty Western movies were filmed instead of Arizona!",
        },
        landmarks: {
          expression: 'excited',
          text: "Out in the Atlantic off Africa, snowy 3,715-metre Mount Teide makes Tenerife look practically like a floating volcanic mountain island.",
        },
        recap: {
          expression: 'proud',
          text: "Now wait until Chapter 04—over a century building Barcelona's Sagrada Família AND La Gomera's whistled language!",
        },
      },
    },
    didYouKnow: {
      intro:
        'Unrivalled whistled mountain communication, century-spanning modernist stone towers, and biodiversity conservation triumphs wrap up Spain.',
      items: [
        {
          category: 'Tradition',
          title: '*Silbo Gomero* Whistles Clear Spanish Sentences 3+ Kilometres',
          detail:
            'In steep misty volcanic ravines of Canary Island **La Gomera**, residents perfected a UNESCO-protected whistled register (*Silbo Gomero*) translating every Spanish syllable cleanly into pitched whistles heard effortlessly across deep canyons up to 5 km apart—still taught compulsorily in local schools!',
        },
        {
          category: 'Architecture',
          title: 'Barcelona’s *Sagrada Família* Has Risen for Over 140 Years',
          detail:
            'Begun in **1882** and reshaped fundamentally by Catalan visionary **Antoni Gaudí** from 1883 using catenary nature curves without flat walls, his basilica has climbed past the lifetimes of four generations toward spire completion in the 2020s.',
        },
        {
          category: 'Nature',
          title: 'Saved the Endangered Iberian Lynx From Near Extinction',
          detail:
            'With barely 100 wild cats left around 2002, coordinated captive breeding and rabbit-corridor restoration across Andalusia, Castilla–La Mancha, and Portugal lifted **Iberian lynx** populations back above 2,000 individuals by 2023–2024!',
        },
      ],
      recap: [
        '*Silbo Gomero* on La Gomera whistles complete Spanish words miles across steep ravines (UNESCO).',
        'Antoni Gaudí’s towering Sagrada Família basilica has been built continually since 1882.',
        'Conservation corridors helped Iberian lynx recover from under 100 individuals to 2,000+.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Imagine texting friends across deep mountain gorges just by whistling melodies! Wait till Chapter 04!",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Linguists proved *Silbo Gomero* isn't a handful of coded signals—it actually encodes ALL Spanish vowels and consonants clearly via whistle pitch shifts heard three kilometres away!",
        },
        discoveriesB: {
          expression: 'happy',
          text: "And watching Spain bring the spotted Iberian lynx cleanly back from less than 100 wild cats to over two thousand shows real conservation dedication!",
        },
        recap: {
          expression: 'proud',
          text: "¡Gracias! Spain is officially stamped in MY ATLAS! Ready to sail northwest to the green cliffs of Ireland next?",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Rojigualda *Plus Ultra*, volcanic Mount Teide, and *Silbo Gomero* whistles—Spain is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Constitución Española & Ley 39/1981 sobre la Bandera Nacional', publisher: 'Agencia Estatal Boletín Oficial del Estado (BOE)', url: 'https://www.boe.es', year: '2024' },
    { title: 'Alhambra, Works of Antoni Gaudí, Doñana & Silbo Gomero', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org', year: '2024' },
    { title: 'Spain Country Overview, Demography & Geography', publisher: 'INE Spain / World Bank', url: 'https://www.worldbank.org/en/country/spain', year: '2023' },
  ],
};
