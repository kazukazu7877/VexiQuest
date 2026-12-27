import type { CountryExpeditionDossier } from '../../../types/expedition';

export const PORTUGAL_DOSSIER: CountryExpeditionDossier = {
  code: 'pt',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Facing straight out across the open North Atlantic along westernmost mainland Europe, Portugal pioneered global oceanic navigation, forged Europe’s oldest stable borders, and reaches halfway into the ocean via volcanic Madeira and the Azores.',
    locationExplanation:
      'Occupying the western strip of the Iberian Peninsula bordered solely by Spain to its north and east, Portugal pairs terraced Douro river vineyards and Lisbon cliffs with offshore Atlantic archipelagos.',
    nationalHighlight:
      'From the **armillary sphere** maritime instrument centred on its 1911 republican flag to half Earth’s natural cork supply and giant underwater canyon swells at Nazaré, ocean tides shape every chapter of Portuguese life.',
    krisA1: {
      expression: 'friendly',
      text: "Olá! Welcome to Portugal! Notice right away that green-and-red split isn't half-and-half—green covers two-fifths on the flagpole side while bright red claims three-fifths!",
    },
    krisA2: {
      expression: 'explaining',
      text: "Check westernmost Iberia on the map—plus swing southwest out into the deep Atlantic to spot volcanic Madeira and the nine Azores islands climbing up to 2,351-metre Mount Pico!",
    },
    krisA3: {
      expression: 'curious',
      text: "An alliance signed in 1373 that still endures, thirty-metre underwater-canyon surf waves at Nazaré, and a peaceful revolution fought with carnations—shall we open all four chapters?",
    },
  },
  chapters: {
    flag: {
      intro:
        'Following the October 1910 overthrow of the monarchy, a republican commission including painter **Columbano Bordalo Pinheiro** introduced Portugal’s green-and-crimson banner—officially ratified by Parliament on **30 June 1911**.',
      adoptedDate: '30 June 1911 (first hoisted 1 December 1910)',
      designerOrOrigin: 'Republican Flag Commission (including Columbano Bordalo Pinheiro, 1910–1911)',
      overview:
        'A 2:3 vertical bicolour divided asymmetrically into hoist green (2/5 width) and fly scarlet-red (3/5 width), overlaid over the vertical dividing line by a golden armillary sphere supporting the historic Portuguese shield.',
      symbolsAndColors: [
        {
          name: 'Scarlet Red & Emerald Green Fields',
          hex: '#DA291C',
          proportionNote: '3/5 fly crimson red alongside 2/5 hoist dark green (#006600)',
          officialMeaning:
            'Official 1911 Republican decrees interpreted dark green as hope for national renewal and bright scarlet red as courage and the blood spilled winning liberty.',
        },
        {
          name: 'Golden Armillary Sphere',
          hex: '#FFE900',
          proportionNote: 'Centred astronomical navigation globe over the colour boundary',
          officialMeaning:
            'Honours Portugal’s 15th- and 16th-century oceanic explorers who charted sea routes across Africa, India, and the Americas using armillary navigation spheres.',
        },
        {
          name: 'Five Quinas & Seven Golden Castles Shield',
          hex: '#003399',
          proportionNote: 'White shield dotted with five blue shields inside red border',
          officialMeaning:
            'Connects modern republican Portugal to medieval origins under first King Afonso Henriques (the five blue *quinas* holding white *bezants*) encircled by seven golden castles symbolizing territorial consolidation.',
        },
      ],
      evolution: [
        {
          era: '1830–1910',
          title: 'Constitutional Monarchy Blue and White Flag',
          summary:
            'Vertical royal blue and snowy white halved the banner behind the royal crowned shield—replaced abruptly in 1910 as too tied to monarchical rule.',
          colors: ['#003399', '#FFFFFF'],
          layout: 'vertical',
        },
        {
          era: '1911–Present',
          title: 'Green–Red Republican Banner with Armillary Sphere',
          summary:
            'Unveiled publicly on 1 December 1910 and codified cleanly in June 1911, pairing modern republican hues directly behind medieval Portuguese heraldry.',
          colors: ['#006600', '#DA291C', '#FFE900'],
          layout: 'vertical',
        },
      ],
      recap: [
        'Adopted after the 1910 Republic in an unusual 2:5 green to 3:5 crimson ratio.',
        'The golden armillary sphere pays tribute to Portugal’s global Age of Navigation.',
        'Centred heraldic *quinas* shields carry medieval lineage back to founder Afonso Henriques.',
      ],
      krisCommentary: {
        intro: {
          expression: 'curious',
          text: "Look how closely Portugal avoided a standard 50-50 vertical split: giving green strictly two-fifths keeps the golden armillary navigation sphere resting asymmetrically closer to the flagpole!",
        },
        anatomy: {
          expression: 'explaining',
          text: "Notice that intricate brass-like lattice globe behind the shield? It's an armillary sphere—an astronomical horizon ring instrument medieval Portuguese sailors used to sight stars far across oceans!",
        },
        meanings: {
          expression: 'happy',
          text: "Even after abolishing the monarchy in 1910, designers respectfully preserved the white-and-blue medieval shields inside the central crest.",
        },
        evolution: {
          expression: 'explaining',
          text: "Right up until 1910, Portugal actually flew white and royal blue—making green and crimson a radical visual fresh start for the Republic!",
        },
        recap: {
          expression: 'determined',
          text: "Flag verified! Next stop Chapter 02—European frontiers fixed in 1297, Lisbon's 1755 rebirth, and 1974 red carnations!",
        },
      },
    },
    history: {
      intro:
        'Emerging early along western Iberia in the 12th century, Portugal secured Europe’s oldest stable mainland frontier in 1297 before launching transatlantic and Indian Ocean maritime routes, rebuilding after Lisbon’s 1755 quake, and embracing peaceful democracy in 1974.',
      ancientRoots:
        'Prehistoric megalith builders, Celtic-speaking **Lusitanians**, and Roman *Lusitania* towns preceded centuries of Islamic *al-Andalus* scholarship until **Afonso Henriques** secured recognition of the independent Kingdom of Portugal in 1143 (stabilized by the **1297 Treaty of Alcañices**).',
      milestones: [
        {
          period: '1415–1580',
          title: 'Age of Exploration & Global Maritime Routes',
          summary:
            'Pioneering oceanic caravels with lateen sails under **Prince Henry the Navigator**, **Bartolomeu Dias** rounded the Cape of Good Hope (1488), **Vasco da Gama** reached India by sea (1498), and **Pedro Álvares Cabral** reached Brazil (1500)—forging Portuguese linguistic ties across four continents.',
          keyFigure: 'Vasco da Gama & Afonso Henriques',
        },
        {
          period: '1755 & 1910',
          title: 'Great Lisbon Earthquake & First Republic',
          summary:
            'After a colossal November 1755 earthquake, tsunami, and fire flattened Lisbon, Chief Minister **Marquis of Pombal** engineered grid avenues and anti-seismic *gaiola* timber frames; royal instability later sparked the October 1910 Republic.',
        },
        {
          period: '25 April 1974–Present',
          title: 'Carnation Revolution & European Democracy',
          summary:
            'Almost bloodless military captains backed by cheering citizens ended decades of authoritarian Estado Novo rule on **25 April 1974**—sticking red carnations into soldiers’ rifle barrels, decolonising overseas territories, and joining the European Communities in 1986.',
        },
      ],
      modernNation:
        'Today Portugal champions wind, hydro, and solar electricity alongside cork/wine exports, ocean robotics, coastal technology startups, and UNESCO cultural heritage tourism.',
      recap: [
        'Portugal’s mainland borders date essentially unchanged back to the 1297 Treaty of Alcañices.',
        'Vasco da Gama’s 1498 Indian Ocean voyage initiated global seaborne East–West trade.',
        'The peaceful April 1974 Carnation Revolution ushered in enduring modern European democracy.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Think about how unusual European map stability is: Portugal's eastern land borders have barely shifted a village since the 1297 Treaty of Alcañices!",
        },
        roots: {
          expression: 'curious',
          text: "Look how clever Marquis of Pombal's 1755 quake reconstruction was in Lisbon's Baixa district: soldiers even marched around giant wooden street models simulating tremors to design Portugal's first earthquake-resistant 'cage' (*gaiola*) frames!",
        },
        timeline: {
          expression: 'happy',
          text: "On April 25, 1974 in Lisbon, florist Celeste Caeiro handed red carnations to mutinous captains seeking democracy—soldiers tucked flowers cleanly into rifle muzzles instead of firing shots!",
        },
        modern: {
          expression: 'explaining',
          text: "Since joining the European family in 1986, Portugal transformed infrastructure while generating massive clean energy from Atlantic coastal winds and river dams.",
        },
        recap: {
          expression: 'determined',
          text: "Let's hike schist-terraced Douro valleys and climb the volcanic Azores peak Mount Pico in Chapter 03!",
        },
      },
    },
    country: {
      intro:
        'Divided naturally by the rushing Tagus (Tejo) River between cool rugged granite highlands north and rolling sun-warmed cork plains south, Portugal extends out across two dazzling mid-Atlantic volcanic island chains.',
      landscapeOverview:
        'Northern ranges including mainland crest **Torre (1,993 m)** in **Serra da Estrela** flank steep schist terraces carved by the **Douro River**; central valleys drain along the **Tagus** toward **Lisbon’s wide estuary**, sloping south over undulating **Alentejo** oak savannas down to **Algarve** sea caves—while volcanic **Madeira** and nine **Azores** islands rise straight from Mid-Atlantic Ridge ocean floors up to **Mount Pico (2,351 m)**.',
      climateAndEcosystems:
        'Crisp Atlantic moisture keeps northern green valleys misty while sunny southern Algarve enjoys Mediterranean summers; isolated Madeira preserves rare subtropical **Laurisilva** laurel cloud forest.',
      features: [
        {
          name: 'Mount Pico (Azores Archipelago)',
          category: 'Mountain',
          coords: [-28.40, 38.468],
          metric: '2,351 m (highest mountain in all Portugal)',
          summary: 'Symmetrical oceanic stratovolcano rising directly out of Mid-Atlantic Ridge deep waters on Pico Island.',
        },
        {
          name: 'Alto Douro Terraced River Valley',
          category: 'River',
          coords: [-7.55, 41.17],
          metric: 'UNESCO ~2,000-year hillside schist vineyards',
          summary: 'Hand-walled dry-stone mountain terraces winding dramatically above steep northern Douro gorges.',
        },
        {
          name: 'Ponta da Piedade & Algarve Sea Cliffs',
          category: 'Coast',
          coords: [-8.669, 37.081],
          metric: 'Carved ochre limestone grottoes & sea arches',
          summary: 'Sculpted southern Atlantic headlands framing sunlit coastal beaches and migratory seabird coves.',
        },
      ],
      majorCities: [
        { name: 'Lisbon', role: 'Estuary Capital Built Over Seven Hills', coords: [-9.1393, 38.7223] },
        { name: 'Porto', role: 'Northern Granite Port & Douro Mouth Hub', coords: [-8.6291, 41.1579] },
        { name: 'Coimbra', role: 'Historic Medieval University City (Est. 1290)', coords: [-8.4103, 40.2033] },
        { name: 'Funchal (Madeira)', role: 'Atlantic Island Botanical Port', coords: [-16.9241, 32.6669] },
      ],
      recap: [
        'Portugal spans mainland Iberia plus volcanic Madeira and the nine Azores islands out in the Atlantic.',
        'Mount Pico in the Azores (2,351 m) stands higher than mainland Serra da Estrela (1,993 m).',
        'Terraced Douro slopes and Alentejo cork oaks highlight contrasting north–south climates.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Look out far west from mainland Europe—not Lisbon alone! The Azores sit almost a third of the way across the Atlantic Ocean toward North America!",
        },
        landscape: {
          expression: 'curious',
          text: "Notice Portugal's highest mountain isn't even on mainland Europe—Azorean volcano Mount Pico towers 2,351 metres straight up out of Atlantic swells!",
        },
        climate: {
          expression: 'happy',
          text: "Along Madeira's steep misty cliffs, historic stone irrigation water channels (*levadas*) gently guide mountain mist right down to coastal banana terraces.",
        },
        landmarks: {
          expression: 'excited',
          text: "And up in northern Douro Valley, centuries of hand-stacked schist stone terraces turn fierce slate canyons into living vineyard steps!",
        },
        recap: {
          expression: 'proud',
          text: "Now wait until Chapter 04—30-metre canyon waves, natural cork harvests, and Europe's longest treaty!",
        },
      },
    },
    didYouKnow: {
      intro:
        'A 650-year treaty, towering underwater-canyon ocean surf, and sustainable nine-year cork tree bark make Portugal stand out.',
      items: [
        {
          category: 'Culture',
          title: 'The World’s Oldest Active Diplomatic Alliance (1373)',
          detail:
            'Dating back to the **Anglo–Portuguese Treaty of 1373** (and confirmed by the **1386 Treaty of Windsor**), Portugal and England/the UK share the longest continuously active mutual diplomatic alliance in recorded history—still invoked into modern centuries!',
        },
        {
          category: 'Nature',
          title: 'Produces Roughly Half the World’s Natural Cork Without Harming Trees',
          detail:
            'Slow-growing *Quercus suber* oak groves across Alentejo (*montados*) shed thick regenerative bark gently stripped by skilled harvesters with axes once every **nine years**—leaving the living oak standing cleanly for centuries while sequestering carbon!',
        },
        {
          category: 'Geography',
          title: 'Nazaré’s Submarine Canyon Amplifies 25–30 Metre Record Ocean Waves',
          detail:
            'Just off central fishing village **Nazaré** sits Europe’s largest submerged canyon (~5 km deep and 230 km long), bending and slamming deep Atlantic storm swells upward over shallow ledges into record-breaking surfer waves higher than eight-storey buildings.',
        },
      ],
      recap: [
        'Portugal and the United Kingdom share the world’s oldest still-valid alliance from 1373/1386.',
        'Alentejo *montado* oak forests supply roughly half Earth’s cork sustainably without cutting down trees.',
        'A five-kilometre-deep offshore canyon focuses colossal ocean waves right at Nazaré beach.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "How do trees shed natural wine stoppers AND aerospace heat shields every nine years without even felling a branch? Welcome to Chapter 04!",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Look at newly stripped Alentejo cork oaks—locals paint white numbers like '26' right on smooth cinnamon bark so nobody strips that exact living oak again until nine calm years later!",
        },
        discoveriesB: {
          expression: 'happy',
          text: "And out along rocky Praia do Norte at Nazaré, oceanographers map how a five-kilometre underwater canyon focusses two ocean swells directly on top of one another!",
        },
        recap: {
          expression: 'proud',
          text: "Obrigado! Portugal is stamped in MY ATLAS! Let's step right east across Iberia into sunny, diverse Spain next.",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Armillary navigation sphere, Mount Pico island, and sustainable Alentejo cork—Portugal is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Portal da República & História da Bandeira Portuguesa', publisher: 'Presidência da República Portuguesa', url: 'https://www.presidencia.pt', year: '2024' },
    { title: 'Alto Douro Wine Region, University of Coimbra & Laurisilva of Madeira', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org', year: '2024' },
    { title: 'Portugal Country Profile & Population', publisher: 'INE Portugal / World Bank', url: 'https://www.worldbank.org/en/country/portugal', year: '2023' },
  ],
};
