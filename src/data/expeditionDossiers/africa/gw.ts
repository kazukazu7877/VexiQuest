import type { CountryExpeditionDossier } from '../../../types/expedition';

export const GUINEA_BISSAU_DOSSIER: CountryExpeditionDossier = {
  code: 'gw',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Woven from winding tidal rivers, lush mangrove mazes, and the 88-island Bijagós Archipelago, Guinea-Bissau is a vibrant Lusophone Atlantic gem famous for cashews and rare ocean-swimming hippos.',
    locationExplanation:
      'Tucked onto West Africa’s Atlantic coast, Guinea-Bissau borders Senegal to the north, Guinea to the south and east, and opens westward onto the Bijagós islands.',
    nationalHighlight:
      '**Amílcar Cabral’s** liberation legacy, the UNESCO-biosphere **Bijagós Archipelago**, and global-scale **cashew farming** define Guinea-Bissau.',
    krisA1: {
      expression: 'friendly',
      text: "Olá! Welcome to Guinea-Bissau! Spot that crisp black five-pointed star centred inside the red hoist bar—an enduring tribute to the Black Star of Africa!",
    },
    krisA2: {
      expression: 'explaining',
      text: "Zoom into the Atlantic coastline around Bissau: the ocean doesn't meet a straight beach here—it dissolves into dozens of forested islands and sprawling tidal creeks.",
    },
    krisA3: {
      expression: 'curious',
      text: "Ever heard of hippopotamuses wading through salty Atlantic surf, or a small coastal nation ranking among Earth's top cashew growers? Let's dive in.",
    },
  },
  chapters: {
    flag: {
      intro:
        'Adopted on **24 September 1973** upon the declaration of independence, Guinea-Bissau’s 1:2 flag places a vertical crimson band and black star beside horizontal yellow and green stripes.',
      adoptedDate: '24 September 1973',
      designerOrOrigin: 'Adapted directly from the flag of the African Party for the Independence of Guinea and Cape Verde (PAIGC)',
      overview:
        'A horizontal bicolour of gold-yellow over emerald green occupying two-thirds of the fly, joined at the hoist by a one-third vertical red stripe centred with a five-pointed black star—honouring Ghana’s 1957 Pan-African star motif.',
      symbolsAndColors: [
        {
          name: 'Vertical Red Hoist Band',
          hex: '#CE1126',
          proportionNote: 'Left one-third vertical band',
          officialMeaning:
            'Commemorates the labour, perseverance, and bloodshed of Guinean fighters during the liberation struggle against Portuguese colonial rule.',
        },
        {
          name: 'Black Five-Pointed Star',
          hex: '#000000',
          proportionNote: 'Centred inside the red hoist band',
          officialMeaning:
            'The "Black Star of Africa," representing the unity, dignity, and freedom of the African continent and its peoples.',
        },
        {
          name: 'Upper Yellow Band',
          hex: '#FCD116',
          proportionNote: 'Top horizontal half of the fly',
          officialMeaning:
            'Symbolises the warm sun and the fruits of daily agricultural labour.',
        },
        {
          name: 'Lower Green Band',
          hex: '#009E49',
          proportionNote: 'Bottom horizontal half of the fly',
          officialMeaning:
            'Represents the nation’s dense mangroves, forests, fertile rice paddies, and hope for the future.',
        },
      ],
      evolution: [
        {
          era: '1956–1973',
          title: 'PAIGC Liberation Banner (With Letters)',
          summary:
            'Designed by the PAIGC independence movement led by Amílcar Cabral, featuring the same red-yellow-green geometry and black star with "PAIGC" beneath the star.',
          colors: ['#CE1126', '#FCD116', '#009E49', '#000000'],
          layout: 'emblem',
        },
        {
          era: '1973–Present',
          title: 'Republic of Guinea-Bissau National Flag',
          summary:
            'Unfurled at Boé on 24 September 1973 as the national banner simply by removing the party initials beneath the black star.',
          colors: ['#CE1126', '#000000', '#FCD116', '#009E49'],
          layout: 'emblem',
        },
      ],
      recap: [
        'Adopted on 24 September 1973 in long 1:2 proportions.',
        'Directly adapted from the PAIGC liberation banner; Cape Verde also used a closely related design until 1992.',
        'Red honours liberation sacrifices, black star symbolises Africa, and yellow and green represent sun and forests.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Look how closely Guinea-Bissau's design echoed **Ghana's Black Star**—red, yellow, green, and a crisp five-pointed black star uniting two coasts of West Africa.",
        },
        anatomy: {
          expression: 'curious',
          text: "Notice the extra-long **1:2 proportions**: the yellow and green bands occupy twice the width of the red hoist panel, giving the black star clean breathing room.",
        },
        meanings: {
          expression: 'happy',
          text: "For almost twenty years after independence, island nation **Cabo Verde** flew nearly the exact same flag with two golden husks around the star, honouring shared PAIGC roots!",
        },
        evolution: {
          expression: 'explaining',
          text: "Removing just five initials—'PAIGC'—transformed a freedom movement's banner cleanly into a sovereign republic's flag in 1973.",
        },
        recap: {
          expression: 'determined',
          text: "Onward to Chapter 02—step back to the mighty Kaabu Empire and meet thinker-agronomist Amílcar Cabral.",
        },
      },
    },
    history: {
      intro:
        'Rooted in the proud **Kaabu Empire** that succeeded Mali across Senegambia, Guinea-Bissau endured centuries of Portuguese coastal trading before **Amílcar Cabral’s** PAIGC movement won hard-fought independence in **1973–1974**.',
      ancientRoots:
        'Founded in the 16th century as a western province of the Mali Empire, the **Kaabu Empire** (centred at **Kansala** in modern Gabú region) thrived for three centuries on gold, salt, and rice agriculture while coastal towns such as **Cacheu** (1588) and **Bissau** became fortified Portuguese posts.',
      milestones: [
        {
          period: '1537–1867',
          title: 'Rise and Fall of the Kaabu Empire',
          summary:
            'Led by Mandinka *nyancho* warrior lineages, Kaabu united eastern Guinea-Bissau and neighbouring plains until the dramatic 1867 siege of **Kansala** ended its imperial era.',
        },
        {
          period: '1956–1974',
          title: 'Amílcar Cabral & the Liberation Struggle',
          summary:
            'Agronomist **Amílcar Cabral** co-founded the **PAIGC** in 1956 and led a highly organised rural independence campaign beginning in 1963; though Cabral was assassinated in January 1973, Guinea-Bissau declared independence at **Madina do Boé** on **24 September 1973** (recognised by Portugal on **10 September 1974**).',
          keyFigure: 'Amílcar Cabral',
        },
        {
          period: '1994–Present',
          title: 'Multi-Party Republic & Cashew Economy',
          summary:
            'Transitioning to multi-party elections in 1994 after earlier single-party rule under **Luís Cabral** and **João Bernardo Vieira**, Guinea-Bissau continues strengthening democratic stability alongside smallholder agriculture.',
        },
      ],
      modernNation:
        'Speaking vibrant **Guinea-Bissau Crioulo** alongside official Portuguese, modern Bissau-Guineans rely heavily on smallholder cashew harvests, coastal fishing, and community-protected island ecosystems.',
      recap: [
        'The Mandinka Kaabu Empire ruled eastern Guinea-Bissau from the 1500s until 1867.',
        'Amílcar Cabral founded the PAIGC and led one of Africa’s most influential anti-colonial struggles.',
        'Independence was declared on 24 September 1973 and formally recognised by Portugal in September 1974.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Why did **Portugal's 1974 Carnation Revolution** happen in Lisbon? Historians point straight to exhausted Portuguese troops returning from gruelling wars—especially right here in Guinea-Bissau.",
        },
        roots: {
          expression: 'curious',
          text: "In oral epics sung by West African *jeli* griots on the **kora**, the bravery of the **Kaabu Empire** at Kansala still echoes five centuries later.",
        },
        timeline: {
          expression: 'surprised',
          text: "Long before becoming a liberation theorist, **Amílcar Cabral** walked thousands of kilometres across the countryside conducting Guinea-Bissau's first agricultural census—learning every village firsthand!",
        },
        modern: {
          expression: 'happy',
          text: "Walk through Bissau's bustling markets and almost everyone greets you in musical **Crioulo**—a bridge language blending Portuguese vocabulary with West African grammar!",
        },
        recap: {
          expression: 'determined',
          text: "Ready for Chapter 03? Glide across tidal Geba estuaries out into the 88-island Bijagós Archipelago.",
        },
      },
    },
    country: {
      intro:
        'Low-lying and intimately sculpted by the Atlantic Ocean, Guinea-Bissau is a landscape of drowned river valleys, sweeping mangrove swamps, palm-studded savannahs, and 88 offshore islands.',
      landscapeOverview:
        'Most of the country sits below 50 metres in elevation, laced by wide tidal rivers—the **Cacheu**, **Mansôa**, **Geba**, and **Corubal**—before gently rising to **Monte Torin (~262 m)** near the Boé hills in the southeast and breaking offshore into the **Bijagós Archipelago**.',
      climateAndEcosystems:
        'Tropical monsoons bring intense rains from June to October, nourishing extensive **mangrove forests** that guard coastlines, shelter West African manatees, and feed coastal flooded *bolanha* rice paddies.',
      features: [
        {
          name: 'Bijagós Archipelago',
          category: 'Island',
          coords: [-15.95, 11.25],
          metric: '88 islands & islets; UNESCO Biosphere Reserve',
          summary: 'Tidal sandbanks and sacred forested islands hosting nesting green sea turtles and rare saltwater hippos.',
        },
        {
          name: 'Rio Cacheu Mangroves Natural Park',
          category: 'National Park',
          coords: [-16.15, 12.28],
          metric: '~886 km² protected tidal estuary',
          summary: 'One of West Africa’s largest intact mangrove blocks, vital for migratory birds and manatees.',
        },
        {
          name: 'Geba River Estuary',
          category: 'River',
          coords: [-15.35, 11.85],
          metric: '~544 km river flowing past Bissau',
          summary: 'Broad sediment-rich estuary connecting inland Bafatá rice basins to the Atlantic port of Bissau.',
        },
      ],
      majorCities: [
        { name: 'Bissau', role: 'Atlantic Estuary Capital & Main Port', coords: [-15.5977, 11.8817] },
        { name: 'Bafatá', role: 'Inland Birthplace of Amílcar Cabral', coords: [-14.6619, 12.1658] },
        { name: 'Gabú', role: 'Eastern Savanna & Kaabu Heritage Hub', coords: [-14.2222, 12.2800] },
        { name: 'Cacheu', role: 'Historic 16th-Century River Port', coords: [-16.1653, 12.2744] },
      ],
      recap: [
        'Tidal rivers like the Cacheu, Geba, and Corubal reach far inland across low coastal plains.',
        'The 88-island Bijagós Archipelago forms a UNESCO Biosphere Reserve of lagoons and sacred groves.',
        'Dense mangrove belts anchor fisheries, manatee habitats, and coastal rice farming.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "On a satellite photo, Guinea-Bissau looks almost amphibious—brown sediment plumes from the **Geba** and **Corubal** rivers swirl smoothly right into teal Bijagós channels.",
        },
        landscape: {
          expression: 'surprised',
          text: "Out of **88 islands** in the Bijagós, only around 20 have permanent towns—leaving dozens of mudflats, palm groves, and turtle beaches remarkably wild!",
        },
        climate: {
          expression: 'curious',
          text: "Look closely at flooded **bolanha rice fields**: farmers build clever mud dikes to flush out salty ocean water during the rainy season so freshwater rice thrives beside mangroves.",
        },
        landmarks: {
          expression: 'happy',
          text: "Visit **Bafatá** in the interior: colorful colonial riverfront buildings sit quietly beside mango trees where independence hero Amílcar Cabral was born in 1924.",
        },
        recap: {
          expression: 'determined',
          text: "Wait until Chapter 04—check out ocean-going hippos on Orango Island, cashew orchards, and matrilineal island traditions.",
        },
      },
    },
    didYouKnow: {
      intro:
        'Rare hippos swimming between Atlantic islands, matrilineal island communities, and a booming cashew crop make Guinea-Bissau truly one of a kind.',
      items: [
        {
          category: 'Nature',
          title: 'Orango Island Is Famous for Saltwater-Swimming Hippos',
          detail:
            'Within **Orango National Park** in the Bijagós Archipelago, a rare population of **hippopotamuses** (*Hippopotamus amphibius*) adapts to island life by wading and swimming across salty mangrove lagoons and coastal surf—returning to freshwater pools to drink.',
        },
        {
          category: 'Food',
          title: 'Raw Cashew Nuts Power the Entire National Harvest',
          detail:
            'Despite its compact size, Guinea-Bissau consistently ranks among the **top cashew producers globally**, with **raw cashew nuts** (*caju*) generating roughly **80% to 90% of export earnings** while farmers also press sweet cashew apples into juice and traditional *kadjú* spirit.',
        },
        {
          category: 'Tradition',
          title: 'Bijagós Society Preserves Sacred Islands and Women’s Leadership Roles',
          detail:
            'Across the **Bijagós Archipelago**, traditional matrilineal customs give **women** central authority over household inheritance, initiation ceremonies, and sacred forest stewardship—helping protect sea turtles inside **Poilão Island** sanctuaries.',
        },
      ],
      recap: [
        'Orango Island shelters rare hippos comfortable wading through salty Atlantic channels.',
        'Cashew nuts are Guinea-Bissau’s signature export, cultivated by most rural families.',
        'Matrilineal traditions across the Bijagós islands help safeguard sacred groves and green sea turtles.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Hippos catching Atlantic waves, golden cashew harvests, and turtle-protecting islands—let's unpack Chapter 04!",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Wait—hippos in the ocean?! Yes! Around **Orango Island**, hippos stroll past white sandy beaches between mangrove creeks and island lagoons!",
        },
        discoveriesB: {
          expression: 'happy',
          text: "Every spring, the air across rural Guinea-Bissau smells sweet and fruity when bright red and yellow **cashew apples** ripen underneath curved cashew nuts!",
        },
        recap: {
          expression: 'proud',
          text: "Obrigado! Guinea-Bissau is stamped in MY ATLAS! Ready to sail southeast down the Atlantic to Africa's oldest modern republic, Liberia?",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Black Star pride, cashew orchards, and Orango's saltwater hippos—Guinea-Bissau is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Bolama-Bijagós Biosphere Reserve Profile', publisher: 'UNESCO Man and the Biosphere Programme', url: 'https://www.unesco.org/en/mab/boloma-bijagos', year: '2024' },
    { title: 'Guinea-Bissau Country Overview & Agriculture', publisher: 'World Bank', url: 'https://www.worldbank.org/en/country/guineabissau', year: '2024' },
    { title: 'Guinea-Bissau: History, Geography & Culture', publisher: 'Encyclopædia Britannica', url: 'https://www.britannica.com/place/Guinea-Bissau', year: '2024' },
  ],
};
