import type { CountryExpeditionDossier } from '../../../types/expedition';

export const REPUBLIC_OF_CONGO_DOSSIER: CountryExpeditionDossier = {
  code: 'cg',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Stretching from Atlantic beaches at Pointe-Noire across misty coastal mountains into vast Congo-basin rainforests, the Republic of the Congo faces its giant neighbour right across a narrow river crossing.',
    locationExplanation:
      'Situated on the Atlantic coast of Central Africa straddling the Equator, the Republic of the Congo (often called Congo-Brazzaville) borders Gabon to the west, Cameroon and the Central African Republic to the north, the Democratic Republic of the Congo to the east and south, and Angola’s Cabinda exclave to the southwest.',
    nationalHighlight:
      'The **diagonal Pan-African flag**, historic **Loango** and **Kongo** kingdoms, twin river capitals **Brazzaville and Kinshasa**, and deep **Odzala-Kokoua** rainforests define the Republic of the Congo.',
    krisA1: {
      expression: 'friendly',
      text: "Mbote! Welcome to the Republic of the Congo! Spot that crisp golden diagonal ribbon slicing cleanly between emerald green and bright red!",
    },
    krisA2: {
      expression: 'explaining',
      text: "Look closely at capital **Brazzaville** on the **Congo River**—across barely 1.6 kilometres of swirling water sits **Kinshasa**, capital of the Democratic Republic of the Congo.",
    },
    krisA3: {
      expression: 'curious',
      text: "Wait until you discover how Brazzaville served as Free France's wartime capital and explore hidden carbon-rich Congo peatlands—ready for Chapter 01?",
    },
  },
  chapters: {
    flag: {
      intro:
        'First adopted on **18 August 1958**—then temporarily replaced during the socialist People’s Republic era before being restored on **10 June 1991**—the Republic of the Congo’s diagonal Pan-African banner stands out immediately across Central Africa.',
      adoptedDate: '18 August 1958 (re-adopted 10 June 1991)',
      designerOrOrigin: 'Adopted upon autonomous republic status within the French Community (1958)',
      overview:
        'A 2:3 Pan-African flag divided diagonally from lower hoist to upper fly by a golden yellow band separating a green upper-hoist triangle from a red lower-fly triangle.',
      symbolsAndColors: [
        {
          name: 'Green Upper-Hoist Triangle',
          hex: '#009543',
          proportionNote: 'Upper-left triangle',
          officialMeaning:
            'Symbolises the country’s lush equatorial rainforests, fertile valleys, natural resources, and youth.',
        },
        {
          name: 'Golden Diagonal Band',
          hex: '#FBDE4A',
          proportionNote: 'Diagonal stripe running from bottom-left to top-right',
          officialMeaning:
            'Represents honesty, friendship, dignity, and national mineral and forest wealth.',
        },
        {
          name: 'Red Lower-Fly Triangle',
          hex: '#DC241F',
          proportionNote: 'Lower-right triangle',
          officialMeaning:
            'Honours independence struggle, national courage, and the blood shed for liberty.',
        },
      ],
      evolution: [
        {
          era: '1970–1991',
          title: 'People’s Republic of the Congo Flag',
          summary:
            'For two decades, the country flew a crimson red banner bearing a golden star, crossed hammer-and-hoe, and green palm wreath in the upper hoist.',
          colors: ['#DC241F', '#FBDE4A', '#009543'],
          layout: 'canton',
        },
        {
          era: '1958–1970 & 1991–Present',
          title: 'Diagonal Pan-African Tricolour',
          summary:
            'Restored in June 1991 during democratic reforms, bringing back the bold diagonal green-yellow-red design of 1958.',
          colors: ['#009543', '#FBDE4A', '#DC241F'],
          layout: 'emblem',
        },
      ],
      recap: [
        'Uses Pan-African green, yellow, and red arranged across a striking diagonal slash.',
        'Green stands for forests and natural abundance; yellow honours dignity; red recalls courage.',
        'Originally adopted in 1958 and restored in 1991 after the 1970–1991 red socialist banner.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Why does Congo-Brazzaville's flag slant diagonally instead of using straight bars? In 1958, leaders wanted the exact Pan-African palette to stand apart instantly from Mali, Guinea, and Ghana.",
        },
        anatomy: {
          expression: 'curious',
          text: "Trace that yellow stripe upward from the bottom-left mast toward the top-right breeze—it gives the whole cloth a sense of forward motion.",
        },
        meanings: {
          expression: 'happy',
          text: "Notice how lush **#009543 green** fits a country covered roughly two-thirds by dense tropical rainforests!",
        },
        evolution: {
          expression: 'surprised',
          text: "Between **1970 and 1991**, Congo became Africa's first officially Marxist-Leninist state and flew an all-red flag with a golden hammer and hoe before voting to restore this 1958 banner!",
        },
        recap: {
          expression: 'determined',
          text: "Let's paddle into Chapter 02—from coastal **Kingdom of Loango** brass-makers to wartime **Brazzaville** and modern independence.",
        },
      },
    },
    history: {
      intro:
        'Shaped by the coastal **Kingdom of Loango**, riverine **Teke** (*Tio*) traders along **Pool Malebo**, and French Equatorial Africa’s colonial hub at **Brazzaville**, the Republic of the Congo became independent in **1960**.',
      ancientRoots:
        'Well before European vessels anchored along the Loango Coast in the late 15th century, Bantu kingdoms—including **Loango**, **Kakongo**, and the inland **Teke Kingdom**—controlled ivory, copper smelting, raffia textiles, and lively canoe markets along Congo rapids.',
      milestones: [
        {
          period: '1880–1944',
          title: 'Brazza, French Congo & WWII Free France Capital',
          summary:
            'After explorer **Pierre Savorgnan de Brazza** signed an 1880 treaty with Teke king **Iloo I** (*Makoko*), **Brazzaville** grew as capital of French Equatorial Africa—and from **1940 to 1943**, **Charles de Gaulle** declared Brazzaville the symbolic capital of **Free France**.',
          keyFigure: 'King Iloo I (Makoko) & Félix Éboué',
        },
        {
          period: '15 August 1960',
          title: 'Independence & the Two Congos',
          summary:
            'Led by first president **Fulbert Youlou**, the former Middle Congo achieved independence on **15 August 1960** as the **Republic of the Congo**, distinct from neighbouring Belgian Congo across the river.',
          keyFigure: 'Fulbert Youlou',
        },
        {
          period: '1991–Present',
          title: 'Multiparty Era, Oil Economy & Forest Diplomacy',
          summary:
            'Following multiparty reforms in **1991** and civil conflicts in the late 1990s, peace accords rebuilt **Brazzaville** and coastal **Pointe-Noire**, positioning the nation as a vocal advocate for Congo Basin rainforest conservation.',
        },
      ],
      modernNation:
        'Anchored by offshore petroleum around Pointe-Noire, deepwater shipping, timber, and vibrant **Congolese rumba** music shared across the river, modern Congo-Brazzaville works to diversify beyond oil into eco-tourism and green forestry.',
      recap: [
        'Coastal Loango and the inland Teke Kingdom controlled regional copper, raffia, and river trade.',
        'Brazzaville served as Free France’s wartime capital during World War II.',
        'Gained independence from France on 15 August 1960.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Wonder why people say **Congo-Brazzaville**? Naming the capital right alongside the country distinguishes it neatly from **Congo-Kinshasa** across the river.",
        },
        roots: {
          expression: 'curious',
          text: "At **Mbé**, the **Teke Kingdom**'s royal court greeted river traders long before 1880—and today Teke traditional chiefs still carry rich ceremonial regalia.",
        },
        timeline: {
          expression: 'surprised',
          text: "In **1944**, Brazzaville hosted the historic **Brazzaville Conference**, where Free French leaders debated postwar reforms across France's African colonies!",
        },
        modern: {
          expression: 'happy',
          text: "Step onto Brazzaville streets on weekends and you'll spot sharply dressed **Sapeurs**—members of the *La Sape* elegance movement blending crisp tailoring and flair!",
        },
        recap: {
          expression: 'determined',
          text: "Next stop Chapter 03—let's cruise roaring **Pool Malebo** rapids and hike beneath ancient **Odzala-Kokoua** rainforest trees.",
        },
      },
    },
    country: {
      intro:
        'Rising from warm Atlantic lagoons near **Pointe-Noire** across the rugged **Mayombe** forest ridge onto grassy **Bateke Plateaus** and vast northern flooded Congo swamps, the Republic of the Congo holds startling ecological contrasts.',
      landscapeOverview:
        'Coastal plains meet the steep **Mayombe** escarpment before opening onto rolling **Niari Valley** farmlands and sandy **Bateke Plateaus**. East and north, tributaries like the **Sangha** and **Likouala** feed the immense **Congo River** as it widens into **Pool Malebo** between Brazzaville and Kinshasa.',
      climateAndEcosystems:
        'Equatorial humidity blankets northern forests with year-round rain, supporting dense **Odzala-Kokoua** swamp forests, **Nouabalé-Ndoki** mahogany sanctuaries, western lowland gorillas, forest elephants, and rare Congo peatlands.',
      features: [
        {
          name: 'Pool Malebo & Congo River Rapids',
          category: 'River',
          coords: [15.3, -4.28],
          metric: '~35 km lake-like widening separating Brazzaville & Kinshasa',
          summary: 'Broad island-dotted stretch of the Congo River just upstream of roaring Livingstone Falls cataracts.',
        },
        {
          name: 'Odzala-Kokoua National Park',
          category: 'National Park',
          coords: [14.85, 0.85],
          metric: '13,546 km² ancient rainforest & mineral clearings',
          summary: 'One of Africa’s oldest national parks, famed for western lowland gorillas, forest buffalo, and open savannah-forest mosaics.',
        },
        {
          name: 'Mount Nabeba',
          category: 'Mountain',
          coords: [13.99, 1.84],
          metric: '1,020 m (highest summit in the Republic of the Congo)',
          summary: 'Iron-rich forested massif rising in northern Sangha department near the Cameroonian frontier.',
        },
        {
          name: 'Pointe-Noire & Loango Coast',
          category: 'Coast',
          coords: [11.8, -4.6],
          metric: '~170 km South Atlantic shoreline & red canyon gorges',
          summary: 'Warm sandy beaches, coastal lagoons, and sculpted crimson sandstone cliffs at Diosso Gorge.',
        },
      ],
      majorCities: [
        { name: 'Brazzaville', role: 'Congo River Capital & Cultural Centre', coords: [15.2429, -4.2634] },
        { name: 'Pointe-Noire', role: 'Atlantic Deepwater Port & Oil Hub', coords: [11.8636, -4.7761] },
        { name: 'Dolisie', role: 'Niari Valley Rail & Forestry Town', coords: [12.6666, -4.1983] },
        { name: 'Ouesso', role: 'Northern Sangha Rainforest Gateway', coords: [16.0517, 1.6136] },
      ],
      recap: [
        'Two-thirds of the country lies covered by dense equatorial rainforests and flooded river basins.',
        'Pool Malebo separates Brazzaville and Kinshasa just above steep Congo River rapids.',
        'Odzala-Kokoua National Park safeguards vital populations of western lowland gorillas.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Take the **Congo–Ocean Railway** from Atlantic **Pointe-Noire** up through foggy **Mayombe** gorges to **Brazzaville**—you watch palm beaches turn straight into mountain jungle and grassy plateau.",
        },
        landscape: {
          expression: 'surprised',
          text: "Look at the **Congo River** just downstream from Brazzaville: giant **Livingstone Falls** rapids plunge so violently that ocean ships cannot sail past—which is why Brazzaville grew right at the navigable starting point!",
        },
        climate: {
          expression: 'curious',
          text: "Because the Equator cuts right across northern Congo, **Odzala-Kokoua** sits warm and misty almost every week of the year.",
        },
        landmarks: {
          expression: 'happy',
          text: "Near Pointe-Noire, rainwater carved bright orange-red coastal cliffs into sweeping amphitheatres called the **Diosso Gorges**!",
        },
        recap: {
          expression: 'determined',
          text: "Ready for Chapter 04? Wait till you see the world's closest twin capital cities across one river and discover hidden carbon-storing peatlands.",
        },
      },
    },
    didYouKnow: {
      intro:
        'Facing another national capital within shouting distance across a river, sheltering Earth’s largest tropical peatland complex, and dazzling fashion subcultures make Congo-Brazzaville extraordinary.',
      items: [
        {
          category: 'Geography',
          title: 'Brazzaville and Kinshasa Are the World’s Closest Capitals Across a River',
          detail:
            'Gazing south across **Pool Malebo** on the Congo River, skyscrapers of **Brazzaville** and **Kinshasa** stand barely **1.6 kilometres** apart at their narrowest crossing—closer than any other pair of sovereign national capitals separated by water.',
        },
        {
          category: 'Nature',
          title: 'Northern Congo Holds Earth’s Largest Tropical Peatland Carbon Sink',
          detail:
            'Shared with the DRC in the **Cuvette Centrale** wetlands, waterlogged **Congo peatlands** discovered and mapped by scientists store an estimated **29 billion tonnes of carbon**—roughly three years of global fossil-fuel emissions locked quietly beneath swamp trees.',
        },
        {
          category: 'Culture',
          title: 'Brazzaville’s "Sapeurs" Turn Everyday Streets Into High-Fashion Runways',
          detail:
            'Born in 20th-century Brazzaville and Kinshasa, **La Sape** (*Société des Ambianceurs et des Personnes Élégantes*) celebrates impeccable tailored suits, vivid silk socks, hats, and joyful grace as an art form of dignity and community pride.',
        },
      ],
      recap: [
        'Brazzaville and Kinshasa sit barely ~1.6 km apart across the Congo River.',
        'Cuvette Centrale swamp forests guard Earth’s largest tropical peatland carbon vault.',
        'Brazzaville’s famous Sapeurs elevate colourful tailored fashion into living street culture.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Twin capitals staring across one river, giant underground swamp carbon vaults, and crisp tailored Sapeur suits—Chapter 04!",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Stand on Brazzaville's riverside **Corniche** at sunset and you can literally watch commuters across **Kinshasa** lighting up the opposite skyline!",
        },
        discoveriesB: {
          expression: 'happy',
          text: "And keeping those squishy **Cuvette Centrale peatlands** wet and untouched helps regulate Earth's entire climate—an invisible treasure hidden under northern swamp palms!",
        },
        recap: {
          expression: 'proud',
          text: "Matondo! Republic of the Congo is stamped in MY ATLAS! Ready to sail northwest into Africa's only Spanish-speaking nation, **Equatorial Guinea**?",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Twin capitals on the Congo River, Odzala gorillas, and vast swamp peatlands—Republic of the Congo is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Odzala-Kokoua National Park & Sangha Conservation', publisher: 'African Parks / UNESCO', url: 'https://www.africanparks.org/the-parks/odzala-kokoua', year: '2024' },
    { title: 'Republic of the Congo Overview & Data', publisher: 'World Bank', url: 'https://www.worldbank.org/en/country/congo', year: '2023' },
    { title: 'Cuvette Centrale Peatlands Carbon Discovery', publisher: 'Nature / UNEP Congo Basin Peatlands', url: 'https://www.unep.org', year: '2023' },
  ],
};
