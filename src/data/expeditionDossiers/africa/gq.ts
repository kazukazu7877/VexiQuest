import type { CountryExpeditionDossier } from '../../../types/expedition';

export const EQUATORIAL_GUINEA_DOSSIER: CountryExpeditionDossier = {
  code: 'gq',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Split uniquely between volcanic islands in the Gulf of Guinea and lush rainforest mainland Río Muni, Equatorial Guinea stands out as Africa’s sole sovereign Spanish-speaking nation.',
    locationExplanation:
      'Located along West-Central Africa’s Gulf of Guinea coast, Equatorial Guinea’s mainland territory (**Río Muni**) borders Cameroon to the north and Gabon to the east and south, while capital **Malabo** sits offshore on volcanic **Bioko Island**.',
    nationalHighlight:
      'The **ceiba tree coat of arms**, **Spanish** official language heritage, volcanic **Pico Basilé** on Bioko, and **Monte Alén** mainland rainforests define Equatorial Guinea.',
    krisA1: {
      expression: 'friendly',
      text: "¡Hola and bienvenue! Welcome to Equatorial Guinea! Spot that bright blue hoist triangle and the giant silk-cotton **ceiba tree** right in the centre of the white stripe!",
    },
    krisA2: {
      expression: 'explaining',
      text: "Look closely at the map—Equatorial Guinea's capital **Malabo** isn't on the mainland at all! It perches on **Bioko Island** near Cameroon, while **Río Muni** and tiny **Annobón** lie hundreds of kilometres apart.",
    },
    krisA3: {
      expression: 'curious',
      text: "Ready to climb a 3,000-metre island volcano, discover why Spanish echoes across Central Africa, and visit a brand-new planned jungle capital? Let's dive in.",
    },
  },
  chapters: {
    flag: {
      intro:
        'Adopted upon independence on **12 October 1968** (with its coat of arms restored in **1979**), Equatorial Guinea’s flag pairs three horizontal green, white, and red stripes with a blue hoist triangle and six-star silk-cotton tree shield.',
      adoptedDate: '12 October 1968 (restored 21 August 1979)',
      designerOrOrigin: 'Adopted at independence from Spain in 1968',
      overview:
        'Three equal horizontal bands in 2:3 ratio—green over white over red—anchored by a sky-blue hoist triangle and a centred silver shield featuring a green silk-cotton (*ceiba*) tree beneath six gold six-pointed stars and the motto *Unidad, Paz, Justicia*.',
      symbolsAndColors: [
        {
          name: 'Green Stripe & Blue Triangle',
          hex: '#3E9A00',
          proportionNote: 'Top horizontal green stripe; hoist triangle in blue (#0073CE)',
          officialMeaning:
            'Green represents dense tropical jungles and fertile agriculture; blue (#0073CE) symbolises the Gulf of Guinea ocean connecting island and mainland territories.',
        },
        {
          name: 'White Centre & Red Bottom Band',
          hex: '#FFFFFF',
          proportionNote: 'Middle white stripe; bottom stripe in red (#E32118)',
          officialMeaning:
            'White stands for peace and unity; red (#E32118) honours the struggle and blood shed for independence.',
        },
        {
          name: 'Ceiba Tree & Six Gold Stars Shield',
          hex: '#FFD100',
          proportionNote: 'Six gold stars above a brown-and-green silk-cotton tree on white shield',
          officialMeaning:
            'The *ceiba* (silk-cotton tree) marks where historical treaties were signed; the six stars stand for the mainland **Río Muni** plus five islands (**Bioko, Annobón, Corisco, Elobey Grande, Elobey Chico**).',
        },
      ],
      evolution: [
        {
          era: '1973–1979',
          title: 'Macías Nguema Regime Emblem',
          summary:
            'During the 1970s dictatorship, the historic ceiba shield was replaced with an emblem showing a spear, axe, rooster, and party slogans.',
          colors: ['#3E9A00', '#FFFFFF', '#E32118', '#0073CE'],
          layout: 'emblem',
        },
        {
          era: '1968–1973 & 1979–Present',
          title: 'Ceiba Coat of Arms National Flag',
          summary:
            'Restored in August 1979, returning the traditional silk-cotton tree and six stars uniting mainland and islands.',
          colors: ['#3E9A00', '#FFFFFF', '#E32118', '#0073CE', '#FFD100'],
          layout: 'horizontal',
        },
      ],
      recap: [
        'Green stands for forests; blue symbolises the sea linking mainland and islands; white means peace; red honours freedom.',
        'The coat of arms features the sacred silk-cotton ceiba tree.',
        'Six gold stars represent mainland Río Muni plus five offshore islands.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Count those **six gold stars** arched neatly above the tree shield—every star maps one geographic piece of the country: mainland **Río Muni** plus five Atlantic islands.",
        },
        anatomy: {
          expression: 'curious',
          text: "Notice that giant **ceiba (God tree)** in the shield: legend says an 1840s sovereignty agreement between local Bubi or coastal leaders and Spain took place right beneath its shade.",
        },
        meanings: {
          expression: 'happy',
          text: "Because Equatorial Guinea spans volcanic islands and mainland jungle separated by open ocean, that **blue triangle** feels like the watery glue holding every star together!",
        },
        evolution: {
          expression: 'surprised',
          text: "In 1979, right after overthrowing dictator Francisco Macías Nguema, one of the new government's very first moves was restoring the original 1968 ceiba tree coat of arms!",
        },
        recap: {
          expression: 'determined',
          text: "Next stop Chapter 02—let's find out how Portuguese, British, and Spanish ships shaped Africa's only Spanish-speaking republic.",
        },
      },
    },
    history: {
      intro:
        'Settled by **Bubi** islanders on Bioko and **Fang**, **Ndowe**, and **Annobonese** communities across coast and islands, the territory passed from Portuguese navigators to **Spanish Guinea** before independence in **1968**.',
      ancientRoots:
        'Bantu-speaking **Bubi** farmers crossed to **Bioko** (*Fernando Po*) centuries ago, developing yam agriculture and volcanic stone tools, while mainland forests were home to **Fang** and coastal **Ndowe** (*Playeros*) trading communities. Portuguese explorer Fernão do Pó sighted Bioko in **1472**.',
      milestones: [
        {
          period: '1778–1968',
          title: 'Treaty of El Pardo & Spanish Guinea',
          summary:
            'Portugal ceded Fernando Po (Bioko) and Annobón to Spain in **1778**; after brief British anti-slavery naval patrols founded Port Clarence (Malabo) in **1827**, Spain developed **Spanish Guinea** into fertile cocoa plantations until independence on **12 October 1968**.',
        },
        {
          period: '1968–1995',
          title: 'Post-Independence Turmoil & Regime Continuity',
          summary:
            'First president **Francisco Macías Nguema** ruled brutally until his **1979** ouster by nephew **Teodoro Obiang Nguema Mbasogo**, who later steered the country through dramatic economic transformation.',
          keyFigure: 'Teodoro Obiang Nguema Mbasogo',
        },
        {
          period: '1995–Present',
          title: 'Offshore Oil Boom & Ciudad de la Paz',
          summary:
            'Vast offshore oil and gas discoveries off Bioko in the mid-1990s fuelled rapid highway, port, and skyscraper construction—including the new inland planned city **Ciudad de la Paz** (*Oyala*) in Río Muni.',
        },
      ],
      modernNation:
        'Recognising **Spanish**, **French**, and **Portuguese** as official languages alongside local **Fang**, **Bubi**, and **Annobonese** tongues, Equatorial Guinea works to diversify beyond hydrocarbons into ports, agriculture, and ecotourism.',
      recap: [
        'Ceded from Portugal to Spain in 1778, becoming Spanish Guinea.',
        'Won independence on 12 October 1968—making it Africa’s sole Spanish-speaking sovereign nation.',
        'Offshore oil discoveries since 1995 transformed infrastructure and sparked planned city Ciudad de la Paz.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Wonder why a Central African country speaks **Spanish** while neighbours Cameroon and Gabon speak French? Thank the **1778 Treaty of El Pardo** between Portugal and Spain.",
        },
        roots: {
          expression: 'curious',
          text: "Notice **Malabo's** old streets: before Spain took over administration directly, British anti-slavery patrols settled freed Africans there in **1827**, leaving a distinct English-based creole called **Pichinglis** still heard around town.",
        },
        timeline: {
          expression: 'surprised',
          text: "Equatorial Guinea also joined the **Franc Zone** in 1985 and added **Portuguese** in 2010—giving this tiny nation **three** European official languages alongside indigenous tongues!",
        },
        modern: {
          expression: 'happy',
          text: "Deep inside mainland Río Muni forest, avenues and university halls now rise at **Ciudad de la Paz**—built as a planned inland administrative hub.",
        },
        recap: {
          expression: 'determined',
          text: "Chapter 03 is next—let's hike cloudy **Pico Basilé** crater and explore mainland **Monte Alén** jungles.",
        },
      },
    },
    country: {
      intro:
        'Unusually split between oceanic volcanic peaks and mainland Congo-basin hills, Equatorial Guinea packs cloud-draped craters, sea-turtle black sand beaches, and dense coastal rainforests.',
      landscapeOverview:
        'Volcanic **Bioko Island**—rising steeply off Cameroon along the Cameroon Volcanic Line—climbs straight to **Pico Basilé (3,011 m)**. Far across the Gulf of Guinea, mainland **Río Muni** climbs from sandy mangrove coasts into misty **Crystal Mountains** ridges around **Monte Alén**, while remote **Annobón** sits south of the Equator.',
      climateAndEcosystems:
        'Tropical equatorial monsoons drench Bioko’s southern slopes—especially **Ureca**, among Africa’s wettest spots—nourishing seven rare primate species on Bioko plus forest elephants, western lowland gorillas, and giant goliath frogs in mainland **Monte Alén National Park**.',
      features: [
        {
          name: 'Pico Basilé (Bioko Island)',
          category: 'Mountain',
          coords: [8.763, 3.588],
          metric: '3,011 m (highest peak in Equatorial Guinea)',
          summary: 'Towering dormant shield volcano overlooking Malabo harbour and distant Mount Cameroon across the sea.',
        },
        {
          name: 'Monte Alén National Park',
          category: 'National Park',
          coords: [10.3, 1.65],
          metric: '~2,000 km² rainforest sanctuary in central Río Muni',
          summary: 'Misty mainland rainforest protecting gorillas, chimpanzees, forest elephants, and rare amphibians.',
        },
        {
          name: 'Annobón Volcanic Island',
          category: 'Island',
          coords: [5.633, -1.425],
          metric: 'Remote 17 km² volcanic outpost south of the Equator',
          summary: 'Isolated crater-lake island 670 km southwest of Malabo preserving unique Creole traditions and seabird cliffs.',
        },
      ],
      majorCities: [
        { name: 'Malabo', role: 'Volcanic Island Capital on Bioko', coords: [8.7832, 3.7504] },
        { name: 'Bata', role: 'Largest City & Mainland Coastal Port', coords: [9.7658, 1.8639] },
        { name: 'Ebebiyín', role: 'Tri-Border Mainland Market City', coords: [11.3353, 2.1511] },
        { name: 'Ciudad de la Paz', role: 'Planned Jungle Administrative City', coords: [10.822, 1.594] },
      ],
      recap: [
        'Equatorial Guinea combines mainland Río Muni with volcanic islands including Bioko and Annobón.',
        'Pico Basilé rises to 3,011 m directly on Bioko Island.',
        'Monte Alén National Park safeguards dense mainland rainforest biodiversity.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Quick map puzzle: **Bioko Island** sits much closer to Cameroon than to mainland **Río Muni**—and tiny **Annobón** sits way down south of the Equator near São Tomé.",
        },
        landscape: {
          expression: 'surprised',
          text: "Wait until you see **Malabo**: city avenues and harbour piers curve right inside the sunken half of an ancient seaside volcanic crater!",
        },
        climate: {
          expression: 'curious',
          text: "Along southern Bioko's **Ureca** coast, monsoon winds slam straight up steep volcanic slopes, dumping over **10,000 mm of rain** a year in wet peaks—one of the rainiest corners of Earth.",
        },
        landmarks: {
          expression: 'happy',
          text: "Every dry season on those black volcanic sands at Ureca, massive **leatherback** and **green sea turtles** haul ashore between lush jungle waterfalls!",
        },
        recap: {
          expression: 'determined',
          text: "Chapter 04 awaits—let's spot the world's largest frog, check Equatorial Guinea's rare Spanish-language status, and explore Bioko's endemic primates.",
        },
      },
    },
    didYouKnow: {
      intro:
        'Being Africa’s sole sovereign Spanish-speaking republic, harbouring cat-sized frogs, and protecting isolated island monkeys give Equatorial Guinea memorable records.',
      items: [
        {
          category: 'Culture',
          title: 'It Is Africa’s Only Sovereign Country With Spanish as Primary Official Language',
          detail:
            'Because of nearly two centuries of Spanish governance ending in **1968**, Equatorial Guinea—home to the **Academia Ecuatoguineana de la Lengua Española**—is the only sovereign nation in Africa where Spanish anchors education, law, and media.',
        },
        {
          category: 'Nature',
          title: 'Mainland Rivers Shelter the World’s Largest Living Frog: the Goliath Frog',
          detail:
            'Found only in fast-flowing rainforest cascades of Cameroon and mainland **Río Muni**, the endangered **Goliath frog** (*Conraua goliath*) grows over **30 centimetres long** and weighs up to **3.2 kilograms**—building rocky nursery pools for tadpoles.',
        },
        {
          category: 'Geography',
          title: 'Despite Its Name, the Equator Passes Between Mainland Río Muni and Annobón',
          detail:
            'Although **Río Muni** and **Bioko** lie slightly north of 0° latitude while tiny **Annobón** sits at **1°25′S**, the Equator slices across the ocean right between the country’s islands and mainland.',
        },
      ],
      recap: [
        'Equatorial Guinea is Africa’s only sovereign Spanish-speaking state.',
        'Mainland Río Muni streams host the giant Goliath frog, Earth’s largest frog species.',
        'The Equator passes through Equatorial Guinea’s maritime waters between Río Muni and Annobón.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Spanish-language African radio, cat-sized rainforest frogs, and an Equator line slicing through blue ocean—Chapter 04!",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "A **Goliath frog** as heavy as a housecat?! Even crazier: biologists discovered adult Goliath frogs actually shift **2-kilogram boulders** with their legs to wall off safe tadpole ponds!",
        },
        discoveriesB: {
          expression: 'happy',
          text: "And tune into Malabo radio stations: you'll hear warm African rhythms paired with crisp **Spanish** announcers, plus lively **Fang** and **Bubi** phrasing!",
        },
        recap: {
          expression: 'proud',
          text: "¡Muchas gracias! Equatorial Guinea is stamped in MY ATLAS! Ready to fly east to the Red Sea cliffs and modernist gems of **Eritrea**?",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Volcanic Pico Basilé, Spanish-speaking African heritage, and Río Muni's Goliath frogs—Equatorial Guinea is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Equatorial Guinea Country Profile & Data', publisher: 'World Bank', url: 'https://www.worldbank.org/en/country/equatorialguinea', year: '2023' },
    { title: 'Bioko Biodiversity Protection Program (BBPP)', publisher: 'Drexel University / INDEFOR-AP', url: 'https://bioko.org', year: '2024' },
    { title: 'Equatorial Guinea History & Geography', publisher: 'Encyclopædia Britannica', url: 'https://www.britannica.com/place/Equatorial-Guinea', year: '2024' },
  ],
};
