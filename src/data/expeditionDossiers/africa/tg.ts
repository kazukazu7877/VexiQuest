import type { CountryExpeditionDossier } from '../../../types/expedition';

export const TOGO_DOSSIER: CountryExpeditionDossier = {
  code: 'tg',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Stretching like a slim ribbon over 500 kilometres northward from sparkling palm-fringed beaches around Lomé to sandstone caves and earthen tower villages in the far north, Togo bridges Gulf of Guinea lagoons with Sahelian trade trails.',
    locationExplanation:
      'Sandwiched neatly between Ghana to the west and Benin to the east along West Africa’s Atlantic coast, Togo reaches north to border Burkina Faso.',
    nationalHighlight:
      'Sculptor-painter **Paul Ahyi** deliberately crafted Togo’s five-stripe banner to **Golden Ratio** proportions—complemented inland by UNESCO **Koutammakou** clay castles.',
    krisA1: {
      expression: 'friendly',
      text: "Woezor! Welcome to Togo! Look carefully at those five crisp green and yellow stripes plus the bold red corner square—its proportions were shaped mathematically using the famous Golden Ratio!",
    },
    krisA2: {
      expression: 'explaining',
      text: "Look how tall and slender Togo looks on the West African coast—only ~56 km of Atlantic coastline around capital Lomé, yet extending inland over 540 km north!",
    },
    krisA3: {
      expression: 'curious',
      text: "From German-era steel jetties and Koutammakou mud-tower castles to bustling coastal Lomé markets, let's explore all four chapters!",
    },
  },
  chapters: {
    flag: {
      intro:
        'Designed by acclaimed Togolese painter, sculptor, and architect **Paul Ahyi** and hoisted on Independence Day (**27 April 1960**), Togo’s five alternating green-and-yellow stripes and red star canton stand out mathematically for following **Golden Ratio** (*φ ≈ 1.618*) proportions.',
      adoptedDate: '27 April 1960',
      designerOrOrigin: 'Designed by artist Paul Ahyi using Golden Ratio (1:1.618 / ~5:8) geometry',
      overview:
        'Five alternating horizontal stripes—three green and two yellow—paired with a square crimson canton spanning the upper three stripe heights and centred with a five-pointed white star.',
      symbolsAndColors: [
        {
          name: 'Red Canton & White Star',
          hex: '#D21034',
          proportionNote: 'Square upper-hoist corner spanning top 3 stripes',
          officialMeaning:
            'Red honours the loyalty, devotion, and courage of martyrs who sacrificed for independence; the white five-pointed star represents hope, purity, and national sovereignty.',
        },
        {
          name: 'Green Stripes (3)',
          hex: '#006A4E',
          proportionNote: 'Top, middle, and bottom horizontal bars',
          officialMeaning:
            'Symbolises Togo’s fertile agricultural plains, forests, and youth optimism (and, in traditional Pan-African readings, the five national regions).',
        },
        {
          name: 'Yellow Stripes (2)',
          hex: '#FFCE00',
          proportionNote: 'Two horizontal bars alternating between green',
          officialMeaning:
            'Represents mineral wealth (such as phosphates), hard work, and the bright faith guiding civic unity.',
        },
      ],
      evolution: [
        {
          era: '1957–1960',
          title: 'Autonomous Republic Green & French-Canton Flag',
          summary:
            'During late-colonial internal autonomy under France, Togo briefly flew a green field bearing two white stars and a French tricolour canton.',
          colors: ['#006A4E', '#002395', '#FFFFFF'],
          layout: 'canton',
        },
        {
          era: '1960–Present',
          title: 'Paul Ahyi Golden-Ratio Pan-African Banner',
          summary:
            'Unfurled on 27 April 1960; the exact five-stripe Pan-African star design remains Togo’s unchanged national flag today.',
          colors: ['#006A4E', '#FFCE00', '#D21034'],
          layout: 'canton',
        },
      ],
      recap: [
        'Togolese artist Paul Ahyi sculpted Togo’s proportions cleanly after the mathematical Golden Ratio (~1:1.618).',
        'Five green-and-yellow stripes meet a crimson star canton adopting classic Pan-African colours.',
        'Hoisted on 27 April 1960 without alteration since Independence Day.',
      ],
      krisCommentary: {
        intro: {
          expression: 'curious',
          text: "Count the flags on Earth designed intentionally by a fine-art sculptor using mathematics—Togo's **Paul Ahyi** built every stripe edge right onto **Golden Ratio** harmony!",
        },
        anatomy: {
          expression: 'explaining',
          text: "Count carefully from top to bottom: green, yellow, green, yellow, green—five clean alternating bars wrapping snugly beneath that bold red-and-white Liberia-style square corner!",
        },
        meanings: {
          expression: 'happy',
          text: "Three green stripes plus two yellow ones also neatly match the **five geographical regions** spanning Maritime south to Savanes north!",
        },
        evolution: {
          expression: 'surprised',
          text: "Even better—Paul Ahyi didn't just design Togo's flag; he carved Lomé's Independence Monument and created UNESCO-awarded art pieces!",
        },
        recap: {
          expression: 'determined',
          text: "Next stop Chapter 02—let's trace how German Togoland split between Britain and France before 1960 independence!",
        },
      },
    },
    history: {
      intro:
        'Settled by **Ewe**, **Mina**, **Kabye**, and **Tem** communities long before coastal European forts arrived, Togo experienced German colonial **Togoland** rule (1884–1914) followed by League/UN division into British and French territories ahead of **1960** sovereignty.',
      ancientRoots:
        'From central **Notsé** walled clay compounds along the Haho river to northern **Tamberma** highland valleys, agricultural and iron-smelting societies crafted intricate kente-style Ewe textiles and stoneware across Gulf of Guinea trade paths.',
      milestones: [
        {
          period: '1884–1918',
          title: 'German Protectorate of Togoland & WWI Partition',
          summary:
            'After 1884 coastal treaties at **Togoville** (*Togo* meaning "behind the lagoon water"), Germany built Lomé’s railway and port before Allied forces seized Togoland in 1914 and divided it into British (western, later joining Ghana in 1957) and French mandates.',
          keyFigure: 'King Mlapa III of Togoville',
        },
        {
          period: '1960–1967',
          title: 'Sylvanus Olympio & Turbulent Early Independence',
          summary:
            'Led by founding Prime Minister and President **Sylvanus Olympio**, French Togoland achieved independence on **27 April 1960**; Africa’s first post-colonial military coup killed Olympio in 1963, initiating decades of single-party rule under Gnassingbé Eyadéma.',
          keyFigure: 'Sylvanus Olympio',
        },
        {
          period: '1990s–Present',
          title: 'Constitutional Debates & Maritime Gateway Growth',
          summary:
            'Returning to multi-party elections in the 1990s—though marked by ongoing debates over presidential term limits—Togo turned **Lomé Port** into West Africa’s deepest natural-access container transshipment gateway.',
        },
      ],
      modernNation:
        'Today Togo expands **Lomé Port** logistics serving landlocked Burkina Faso, Niger, and Mali, exports phosphate rock and clinker cement, and harnesses solar power across rural towns.',
      recap: [
        'Historical lakeside village Togoville (behind Lake Togo lagoon) gave the entire country its name.',
        'Divided between Britain and France after WWI, French Togoland won independence under Sylvanus Olympio on 27 April 1960.',
        'Modern Lomé operates one of West Africa’s busiest deepwater shipping ports.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Why are Ghana's eastern Volta region and western Togo packed with Ewe speakers? Because WWI partitioned German Togoland down the middle—western half voted to join Ghana in 1956, eastern half became Togo!",
        },
        roots: {
          expression: 'curious',
          text: "Take a wooden pirogue across **Lake Togo** to **Togoville**—still reached directly by water just as when 1884 coastal treaties were signed!",
        },
        timeline: {
          expression: 'explaining',
          text: "Ewe *Kete* strip-weavers around Notsé still craft bright golden geometric handwoven cloths prized at festivals across West Africa.",
        },
        modern: {
          expression: 'happy',
          text: "Because **Port of Lomé** reaches over 16 metres natural depth, huge cargo vessels unload straight onto rail-and-highway corridors heading north to Burkina Faso and Niger!",
        },
        recap: {
          expression: 'determined',
          text: "Climb misty Mont Agou and explore northern earthen cave granaries in Chapter 03!",
        },
      },
    },
    country: {
      intro:
        'Bisected diagonally by forested green highlands linking Ghana’s Volta hills toward Benin’s Atacora cliffs, Togo packs palm lagoons, coffee-growing mountain plateaus, and dry northern **Oti River** savannahs into a compact 56,785 km² strip.',
      landscapeOverview:
        'Warm surf breaks across **Lomé’s** narrow sandy barrier coast enclosing peaceful coastal **Lake Togo**; inland, undulating southern plains rise steeply into the **Togo Mountains (Monts Togo)** culminating at **Mount Agou (986 m)** near lush **Kpalimé**, before sloping down across central **Mono River** basins toward arid rocky **Savanes** sandstone mesas.',
      climateAndEcosystems:
        'Southern Togo gets bimodal tropical rains sustaining cocoa, coffee, and tall teak groves around humid Kpalimé valleys, while northern **Fazao-Malfakassa** and **Kéran** reserves shift cleanly between lush savanna grass and cool dry winter Harmattan gusts.',
      features: [
        {
          name: 'Koutammakou, Land of the Batammariba',
          category: 'Landmark',
          coords: [1.133, 10.067],
          metric: 'UNESCO ~50,000-hectare earthen mud-tower landscape',
          summary: 'Sculptural conical clay *Takienta* dwellings woven carefully into rocky hillside sanctuaries.',
        },
        {
          name: 'Mount Agou & Kpalimé Highlands',
          category: 'Mountain',
          coords: [0.755, 6.872],
          metric: '986 m (highest peak in Togo)',
          summary: 'Lush coffee-and-cacao mountain ridge rising abruptly above colourful butterfly forest waterfalls.',
        },
        {
          name: 'Nok & Maproug Cliff Caves',
          category: 'Landmark',
          coords: [0.21, 10.7],
          metric: 'Historic fortified sandstone refuge granaries',
          summary: 'Earthen cliff-shelf mud granaries tucked cleanly beneath towering northern Savanes sandstone overhangs.',
        },
      ],
      majorCities: [
        { name: 'Lomé', role: 'Atlantic Capital & Deepwater Maritime Port', coords: [1.2255, 6.1375] },
        { name: 'Sokodé', role: 'Central Plateau & Tem Heritage City', coords: [1.1333, 8.9833] },
        { name: 'Kara', role: 'Northern Valley Market & Cultural Hub', coords: [1.1861, 9.5511] },
        { name: 'Kpalimé', role: 'Western Highland Craft & Coffee Town', coords: [0.6333, 6.9000] },
      ],
      recap: [
        'Togo stretches 540+ km inland from Lake Togo barrier lagoons up to Savanes sandstone escarpments.',
        'Mount Agou (986 m) near Kpalimé tops the forested Togo Mountains.',
        'UNESCO Koutammakou preserves iconic conical Takienta mud-tower villages in northern Kara.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Drive inland just two hours northwest of sunny Lomé and coastal humidity gives way to misty waterfall trails and butterfly valleys curling up **Mount Agou**!",
        },
        landscape: {
          expression: 'surprised',
          text: "High up sheer sandstone cliffs near **Nano** and **Nok**, ancestors sculpted bottle-shaped clay granaries right inside cool narrow rock ledges inaccessible without woven rope ladders!",
        },
        climate: {
          expression: 'curious',
          text: "Around Kpalimé plateaus, rich cocoa and shade-grown robusta coffee trees scent misty mountain trails every morning.",
        },
        landmarks: {
          expression: 'happy',
          text: "Across northern Koutammakou, families model wet clay by hand into tall protective towers topped with conical thatch caps—architecture doubling as living sculpture!",
        },
        recap: {
          expression: 'determined',
          text: "Next stop Chapter 04—check the entrepreneurial women cloth traders of Lomé, Golden Ratio flag art, and hidden cave granaries!",
        },
      },
    },
    didYouKnow: {
      intro:
        'West Africa’s famed *"Nana Benz"* wax-print merchants, Golden Ratio vexillology, and earthen UNESCO family fortresses celebrate Togo.',
      items: [
        {
          category: 'Culture',
          title: 'Lomé’s Pioneering *"Nana Benz"* Merchants Shaped Regional Textile Trade',
          detail:
            'In the mid-20th century, astute Togolese women textile wholesalers nicknamed **"Nana Benz"** (for driving imported Mercedes-Benz sedans earned through commercial success) built bustling West African networks distributing colorful **wax-print** (*pagne*) fabrics straight from **Lomé’s Grand Marché** across dozens of countries.',
        },
        {
          category: 'Innovation',
          title: 'Paul Ahyi Used Golden Ratio Proportions to Design Togo’s Flag',
          detail:
            'Unlike typical 2:3 or 1:2 rectangles, Togo’s official flag geometry intentionally follows the **Golden Ratio** (*1 : 1.618*), matching harmonic visual ratios admired since classical sculpture and architecture.',
        },
        {
          category: 'Architecture',
          title: 'Koutammakou’s *Takienta* Mud Towers Double as Solar Climate Shields',
          detail:
            'Thick hand-kneaded laterite-clay walls in northern **Koutammakou** store heat slowly by day and keep interior sleeping rooms cool through warm Sahel nights, while upper terrace roofs cure harvested beans and peppers cleanly away from livestock.',
        },
      ],
      recap: [
        'Togo’s entrepreneurial Nana Benz merchants became famous across West Africa for wholesale textile commerce in Lomé.',
        'Artist Paul Ahyi aligned Togo’s national flag geometry with the classical Golden Ratio.',
        'Hand-moulded clay Takienta homesteads in Koutammakou act as natural passive thermal shelters.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Golden-ratio flag math, trailblazing market women who drove trade from coastal Lomé to Kinshasa, and passive-cooling clay castles—Chapter 04!",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Walk through Lomé's **Grand Marché** today and vibrant stacks of batik and Dutch-wax fabrics still turn narrow aisles into dazzling kaleidoscopes!",
        },
        discoveriesB: {
          expression: 'happy',
          text: "Check a protractor against Togo's official flag ratios—width vs height literally mirrors **phi (1.618)**!",
        },
        recap: {
          expression: 'proud',
          text: "Akpe! Togo is stamped in MY ATLAS! Ready to journey down the Atlantic coast to Angola's thundering waterfalls?",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Golden Ratio stripes, Koutammakou clay castles, and Lomé cloth markets—Togo is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Koutammakou, the Land of the Batammariba', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/list/1140/', year: '2024' },
    { title: 'Flag Proportions & Design by Paul Ahyi', publisher: 'République Togolaise / Britannica', url: 'https://www.worldbank.org/en/country/togo', year: '2023' },
    { title: 'Togo Maritime Port & Geography', publisher: 'Port Autonome de Lomé / World Bank', url: 'https://www.togo-port.net', year: '2024' },
  ],
};
