import type { CountryExpeditionDossier } from '../../../types/expedition';

export const VENEZUELA_DOSSIER: CountryExpeditionDossier = {
  code: 've',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Where snow-dusted northern Andes plunge toward the Caribbean Sea, ancient sandstone *tepui* table mountains rise out of Amazonian mist, and the mighty Orinoco River fans into the Atlantic, Venezuela dazzles at every turn.',
    locationExplanation:
      'Positioned on South America’s northern Caribbean coast between Colombia, Brazil, and Guyana, Venezuela bridges the Andean world, the Caribbean Sea, and the Amazon–Orinoco basins.',
    nationalHighlight:
      'Home to **Angel Falls (*Salto Ángel*)**—Earth’s highest uninterrupted waterfall at **979 metres**—and **Catatumbo lightning** over Lake Maracaibo, the most lightning-dense spot on the planet.',
    krisA1: {
      expression: 'friendly',
      text: "Hola and welcome to Venezuela! You can call me Mr. Kris. Look at that radiant yellow, blue, and red tricolour—and count the eight white stars curving across the centre.",
    },
    krisA2: {
      expression: 'explaining',
      text: "Trace Venezuela's dramatic sweep: Caribbean beaches and snowy Andean peaks in the north, vast Llanos grasslands in the middle, and ancient flat-topped tepuis in the south.",
    },
    krisA3: {
      expression: 'curious',
      text: "A 979-metre waterfall, Earth's lightning capital over Lake Maracaibo, and Simón Bolívar's birthplace—ready to explore all four chapters?",
    },
  },
  chapters: {
    flag: {
      intro:
        'Rooted in the **1806** independence banner raised by **Francisco de Miranda**, Venezuela’s yellow-blue-red tricolour inspired the flags of Colombia and Ecuador—and gained its **eighth star** in **2006**.',
      adoptedDate: '12 March 2006 (eight-star update; Miranda tricolour 1806 / 1811)',
      designerOrOrigin: 'General Francisco de Miranda (1806 independence precursor)',
      overview:
        'Three equal horizontal stripes—yellow, blue, and red—in a **2:3** ratio, featuring a semicircular **arc of eight white five-pointed stars** centred on the blue stripe.',
      symbolsAndColors: [
        {
          name: 'Yellow Upper Stripe',
          hex: '#FFCC00',
          proportionNote: 'Top horizontal third',
          officialMeaning: 'Symbolises the **riches of Venezuelan soil**, sovereignty, and golden sunshine.',
        },
        {
          name: 'Blue Central Stripe',
          hex: '#00247D',
          proportionNote: 'Middle horizontal third',
          officialMeaning:
            'Represents the **Caribbean Sea** and skies stretching along Venezuela’s long coastline.',
        },
        {
          name: 'Red Lower Stripe',
          hex: '#CF142B',
          proportionNote: 'Bottom horizontal third',
          officialMeaning:
            'Honours the **blood shed** by patriots during the struggle for independence.',
        },
        {
          name: 'Arc of Eight White Stars',
          hex: '#FFFFFF',
          proportionNote: 'Centred in a gentle arc on the blue stripe',
          officialMeaning:
            'Seven stars honour the **seven original provinces** that signed the 1811 Act of Independence; the **eighth star** (added in **2006**) honours **Guayana province**, fulfilling a 1817 decree by **Simón Bolívar**.',
        },
      ],
      evolution: [
        {
          era: '1806–1811',
          title: 'Francisco de Miranda’s Tricolour',
          summary:
            'First hoisted aboard the ship *Leander* in 1806, establishing the yellow-blue-red horizontal bands of Gran Colombia.',
          colors: ['#FFCC00', '#00247D', '#CF142B'],
          layout: 'horizontal',
        },
        {
          era: '1930–2006',
          title: 'Seven-Star National Flag',
          summary:
            'Standardised in 1930 with seven white stars arranged in an arc across the blue band.',
          colors: ['#FFCC00', '#00247D', '#CF142B', '#FFFFFF'],
          layout: 'horizontal',
        },
        {
          era: '2006–Present',
          title: 'Eight-Star National Flag',
          summary:
            'Added the eighth star in March 2006 to honour historic Guayana province.',
          colors: ['#FFCC00', '#00247D', '#CF142B', '#FFFFFF'],
          layout: 'horizontal',
        },
      ],
      recap: [
        'Traced to Francisco de Miranda’s 1806 independence banner in a 2:3 ratio.',
        'Yellow stands for land wealth, blue for the Caribbean Sea, and red for independence courage.',
        'Eight white stars honour the seven 1811 provinces plus Guayana (added in 2006).',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Ever notice how Venezuela, Colombia, and Ecuador all share yellow, blue, and red horizontal stripes? All three trace back to Francisco de Miranda's 1806 flag.",
        },
        anatomy: {
          expression: 'curious',
          text: "Venezuela keeps all three stripes equal in width and curves eight bright white stars across the blue band.",
        },
        meanings: {
          expression: 'explaining',
          text: "Simón Bolívar actually proposed an eighth star for Guayana back in 1817—and Venezuela finally added that eighth star in 2006.",
        },
        evolution: {
          expression: 'happy',
          text: "That curved arc of stars makes Venezuela's flag easy to tell apart from Colombia and Ecuador at a single glance.",
        },
        recap: {
          expression: 'determined',
          text: "Flag decoded. Let's jump into Chapter 02—Carib peoples, Simón Bolívar, and modern oil-rich Venezuela.",
        },
      },
    },
    history: {
      intro:
        'Home to diverse **Carib**, **Arawak**, and **Yanomami** peoples, Venezuela was the cradle of **Simón Bolívar’s** South American independence campaign in **1811** before 20th-century oil discoveries transformed the nation.',
      ancientRoots:
        'Indigenous **Arawak**, **Carib**, **Timoto-Cuica** (Andean terrace farmers), and **Warao** delta canoe-builders thrived for millennia. In **1499**, European explorers seeing stilt houses on Lake Maracaibo nicknamed the coast *Venezuela* ("Little Venice").',
      milestones: [
        {
          period: '1811–1830',
          title: 'Independence & *El Libertador* Simón Bolívar',
          summary:
            'Venezuela became the first Spanish-American colony to declare full independence on **5 July 1811**. Caracas-born **Simón Bolívar** led armies across the Andes to liberate Venezuela, Colombia, Ecuador, Peru, and Bolivia before Venezuela left Gran Colombia in **1830**.',
          keyFigure: 'Simón Bolívar',
        },
        {
          period: '1914–1976',
          title: 'Lake Maracaibo Oil Boom & Democratic Pact',
          summary:
            'Huge oil strikes around **Lake Maracaibo** turned Venezuela into a founding member of **OPEC (1960)** and one of Latin America’s wealthiest democracies in the mid-20th century, nationalising oil in **1976**.',
        },
        {
          period: '1999–Present',
          title: 'Bolivarian Republic & Economic Crisis',
          summary:
            'Under **Hugo Chávez** (elected 1998) and successor **Nicolás Maduro**, Venezuela rewrote its constitution (1999) before severe economic contraction and political turmoil triggered a major humanitarian and migration crisis.',
        },
      ],
      modernNation:
        'Despite recent economic hardship, Venezuela holds the world’s largest proven crude oil reserves alongside rich biodiversity, *arepa* culinary pride, and acclaimed classical music programs like **El Sistema**.',
      recap: [
        'Stilt villages on Lake Maracaibo inspired the name Venezuela ("Little Venice") in 1499.',
        'Caracas-born Simón Bolívar led South America’s independence struggle after 1811.',
        '20th-century Lake Maracaibo oil wealth made Venezuela a founding member of OPEC.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Why 'Little Venice'? In 1499, Italian navigator Amerigo Vespucci spotted Indigenous stilt houses built right over Lake Maracaibo's water and thought of Venice.",
        },
        roots: {
          expression: 'proud',
          text: "Caracas-born Simón Bolívar—known simply as 'El Libertador'—helped free six modern South American nations from Spanish rule.",
        },
        timeline: {
          expression: 'curious',
          text: "In 1960, Venezuela helped found OPEC, and oil revenue once funded sweeping highways, cable cars, and Caracas's famous modernist university campus.",
        },
        modern: {
          expression: 'happy',
          text: "Venezuela's youth orchestra network 'El Sistema' has inspired hundreds of thousands of young musicians around the globe.",
        },
        recap: {
          expression: 'determined',
          text: "Onward to Chapter 03—let's soar above Angel Falls, Mount Roraima's tepuis, and the mighty Orinoco.",
        },
      },
    },
    country: {
      intro:
        'Few nations match Venezuela’s four-region variety: **Andean mountains** in the northwest, the **Maracaibo basin & Caribbean coast**, central **Llanos** savannas, and the ancient **Guiana Highlands**.',
      landscapeOverview:
        'In the west, the **Mérida Andes** rise to snowy **Pico Bolívar (4,978 m)** above **Lake Maracaibo**. Across the centre sweep the seasonally flooded **Llanos** plains drained by the **Orinoco River** (2,140 km). In the southeast, **Canaima National Park** preserves **tepuis**—billion-year-old sandstone table mountains like **Auyán-tepui** and **Mount Roraima**.',
      climateAndEcosystems:
        'Tropical warmth along the coast and lowlands turns crisp in high Andean *páramo* valleys; ecosystems shelter Orinoco crocodiles, giant river otters, capybaras, and **2,000+ orchid species**.',
      features: [
        {
          name: 'Angel Falls (*Salto Ángel*, Canaima National Park)',
          category: 'Landmark',
          coords: [-62.5361, 5.9701],
          metric: '979 m (world’s highest uninterrupted waterfall)',
          summary: 'Plunges 807 m free-fall off Auyán-tepui in UNESCO-listed Canaima National Park.',
        },
        {
          name: 'Mount Roraima',
          category: 'Mountain',
          coords: [-60.7625, 5.1433],
          metric: '2,810 m sandstone tepui plateau',
          summary: 'Iconic sheer-cliff table mountain inspiring Arthur Conan Doyle’s *The Lost World*.',
        },
        {
          name: 'Lake Maracaibo & Catatumbo Basin',
          category: 'Lake',
          coords: [-71.56, 9.8],
          metric: '~13,210 km² brackish coastal bay-lake',
          summary: 'South America’s largest lake, famed globally for nightly Catatumbo lightning storms.',
        },
        {
          name: 'Pico Bolívar (Sierra Nevada de Mérida)',
          category: 'Mountain',
          coords: [-71.0464, 8.5408],
          metric: '4,978 m (highest peak in Venezuela)',
          summary: 'Rugged Andean summit towering above the university city of Mérida.',
        },
      ],
      majorCities: [
        { name: 'Caracas', role: 'Mountain-Valley National Capital', coords: [-66.9036, 10.4806] },
        { name: 'Maracaibo', role: 'Western Oil & Lake Port', coords: [-71.6125, 10.6427] },
        { name: 'Valencia', role: 'Central Industrial & Agricultural Hub', coords: [-68.0077, 10.162] },
        { name: 'Ciudad Bolívar', role: 'Historic Orinoco River Gateway', coords: [-63.5333, 8.1222] },
      ],
      recap: [
        'Canaima’s Angel Falls (979 m) is Earth’s highest uninterrupted waterfall.',
        'Venezuela spans 4,978-m Pico Bolívar, the Llanos plains, the Orinoco Delta, and Guiana tepuis.',
        'Lake Maracaibo is South America’s largest lake (13,210 km²).',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "From snowy Andean peaks at 4,978 metres down to Caribbean coral cays like Los Roques, Venezuela packs four distinct worlds into one map.",
        },
        landscape: {
          expression: 'surprised',
          text: "Angel Falls is so tall—979 metres—that in the dry season much of the water turns into swirling mist before it even touches the canyon floor.",
        },
        climate: {
          expression: 'curious',
          text: "Out on the flooded Llanos grasslands, herds of capybaras—the world's largest rodents—wade beside pink river dolphins and scarlet ibis.",
        },
        landmarks: {
          expression: 'happy',
          text: "Caracas sits in a long green valley separated from the Caribbean Sea by the steep Ávila mountain ridge.",
        },
        recap: {
          expression: 'proud',
          text: "Ready for Chapter 04? Let's witness Earth's eternal lightning storm and the world's tallest waterfall.",
        },
      },
    },
    didYouKnow: {
      intro:
        'A sky-high waterfall, a nightly lightning storm that guided ancient sailors, and the world’s most famous crispy corn *arepas* close our South American journey.',
      items: [
        {
          category: 'Nature',
          title: 'Catatumbo Lightning: Earth’s Lightning Capital',
          detail:
            'Where warm Caribbean air collides with cool Andean winds over the mouth of the **Catatumbo River** at **Lake Maracaibo**, electric storms flash **150 to 260+ nights a year**—sometimes dozens of bolts per minute, earning the Guinness record for highest lightning concentration on Earth.',
        },
        {
          category: 'Geography',
          title: 'Angel Falls (*Kerepakupai Merú*): 979 Metres High',
          detail:
            'Called *Kerepakupai Merú* by Indigenous **Pemón** people, **Angel Falls** drops **979 metres** off flat-topped Auyán-tepui—more than twice the height of the Empire State Building.',
        },
        {
          category: 'Food',
          title: 'The Beloved *Arepa* & Single-Origin Criollo Cacao',
          detail:
            'Warm, crispy-on-the-outside **arepas** (cornmeal patties stuffed with cheese, beans, or shredded beef) are Venezuela’s daily staple—paired with prized **Chuao** and **Criollo** cacao grown along the Caribbean coast.',
        },
      ],
      recap: [
        'Catatumbo lightning over Lake Maracaibo is Earth’s most lightning-dense phenomenon.',
        'Angel Falls (979 m) is the highest uninterrupted waterfall on the planet.',
        'Cornmeal arepas and fine Criollo cacao are hallmarks of Venezuelan food culture.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Wait until you see the night sky over Lake Maracaibo—nature puts on a silent electric light show almost every single night.",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Sailors centuries ago called Catatumbo lightning the 'Lighthouse of Maracaibo' because the flashes were bright enough to navigate by from miles out at sea.",
        },
        discoveriesB: {
          expression: 'happy',
          text: "And if you ever get to taste a hot Venezuelan arepa stuffed with melted queso fresco, you'll understand why it's an everyday national treasure.",
        },
        recap: {
          expression: 'proud',
          text: "Venezuela is stamped in MY ATLAS! What an unforgettable expedition across the Americas.",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "979-metre Angel Falls, Catatumbo lightning, and eight shining stars—Venezuela is stamped in MY ATLAS.",
  },
  sources: [
    { title: 'Venezuela Country Profile, History & Geography', publisher: 'Encyclopædia Britannica', url: 'https://www.britannica.com/place/Venezuela', year: '2024' },
    { title: 'Canaima National Park & Ciudad Universitaria de Caracas', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org', year: '2024' },
    { title: 'Catatumbo Lightning & Lake Maracaibo Atmospheric Research', publisher: 'NASA Earth Observatory', url: 'https://earthobservatory.nasa.gov', year: '2023' },
  ],
};
