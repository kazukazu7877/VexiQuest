import type { CountryExpeditionDossier } from '../../../types/expedition';

export const CABO_VERDE_DOSSIER: CountryExpeditionDossier = {
  code: 'cv',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Rising like ten volcanic stepping-stones out in the central Atlantic west of Senegal, Cabo Verde blends Portuguese-African Creole heritage, smoky crater cones, and soulful *morna* acoustic music.',
    locationExplanation:
      'Located roughly 570 kilometres off Senegal’s Atlantic coast in Western Africa’s Macaronesian waters, Cabo Verde spreads across two wind-swept arcs: the northern *Barlavento* (Windward) and southern *Sotavento* (Leeward) islands.',
    nationalHighlight:
      'Active **Pico do Fogo (2,829 m)** volcano, UNESCO Creole historic cradle **Cidade Velha**, and a vibrant ring of ten golden stars representing the republic’s islands set Cabo Verde apart.',
    krisA1: {
      expression: 'friendly',
      text: "Bem-vindo to Cabo Verde! Count the golden stars circling the lower left corner—every single one stands for a main island rising out in the blue Atlantic!",
    },
    krisA2: {
      expression: 'explaining',
      text: "Zoom way out off Senegal's western coast on the map! Those ten rugged volcanic islands split cleanly into Windward Barlavento islands up north and Leeward Sotavento islands down south!",
    },
    krisA3: {
      expression: 'curious',
      text: "Discover why locals walk straight inside an active 2,800-metre volcano crater to grow sweet grapes and coffee—let's start all four chapters!",
    },
  },
  chapters: {
    flag: {
      intro:
        'Adopted on **22 September 1992** by designer **Pedro Gregório Lopes**, Cabo Verde replaced its original 1975 Pan-African party banner with a deep oceanic blue flag encircled by ten golden Atlantic stars.',
      adoptedDate: '22 September 1992',
      designerOrOrigin: 'Designed by architect Pedro Gregório Lopes; adopted 1992 upon multi-party constitutional reform',
      overview:
        'A dark Atlantic-blue field in 10:17 (~1.7:1) proportion crossed near the bottom by horizontal white–red–white bands (heights 1:1:1 within the stripe zone), pierced toward the hoist by a ring of ten five-pointed yellow stars.',
      symbolsAndColors: [
        {
          name: 'Deep Atlantic Blue Field',
          hex: '#003893',
          proportionNote: 'Upper half plus bottom narrow strip',
          officialMeaning:
            'Symbolises the boundless Atlantic Ocean surrounding the archipelago and clear skies overhead.',
        },
        {
          name: 'White & Red Horizontal Bands',
          hex: '#CF2027',
          proportionNote: 'White borders flanking a central crimson stripe along the lower zone',
          officialMeaning:
            'White stripes represent peace and unity; the central red band signifies effort, work, and determination in building the island nation.',
        },
        {
          name: 'Circle of Ten Yellow Stars',
          hex: '#F7D116',
          proportionNote: 'Ten evenly spaced five-pointed stars centred over the stripe intersection at 3/8 hoist length',
          officialMeaning:
            'Represents the nation’s ten principal islands united in solidarity across oceanic waters.',
        },
      ],
      evolution: [
        {
          era: '1975–1992',
          title: 'Independence Pan-African PAIGC Banner',
          summary:
            'At 5 July 1975 independence alongside Guinea-Bissau under PAIGC leadership, Cabo Verde flew a red-hoist, yellow-and-green fly banner with a black star inside two shells/corn ears.',
          colors: ['#CE1126', '#FCD116', '#009E49'],
          layout: 'vertical',
        },
        {
          era: '1992–Present',
          title: 'Blue Ten-Star Oceanic Republic Flag',
          summary:
            'Following multi-party democracy and a distinct national identity away from union with Guinea-Bissau, parliament adopted Pedro Gregório Lopes’s ten-star Atlantic design.',
          colors: ['#003893', '#FFFFFF', '#CF2027'],
          layout: 'horizontal',
        },
      ],
      recap: [
        'Adopted on 22 September 1992 to emphasise Cabo Verde’s Atlantic maritime and democratic identity.',
        'Ten golden stars in a circle represent the archipelago’s ten principal volcanic islands.',
        'Blue honours ocean and sky; white signals peace; crimson symbolises civic perseverance and labour.',
      ],
      krisCommentary: {
        intro: {
          expression: 'surprised',
          text: "Spot why Cabo Verde's flag switched completely in 1992! For seventeen years after 1975, it looked almost twin-identical to mainland Guinea-Bissau's Pan-African banner!",
        },
        anatomy: {
          expression: 'curious',
          text: "Look carefully at the ring of stars: it isn't centred horizontally at all—it sits cleanly at 3/8ths toward the flagpole, waving bravely even in gentle harbour breezes!",
        },
        meanings: {
          expression: 'happy',
          text: "Count carefully: 1, 2, 3... ten bright golden stars—Santo Antão, São Vicente, Santa Luzia, São Nicolau, Sal, Boa Vista, Maio, Santiago, Fogo, and Brava!",
        },
        evolution: {
          expression: 'explaining',
          text: "Nine of those ten islands hold vibrant towns and villages today, while uninhabited little Santa Luzia stays a wild protected nature reserve!",
        },
        recap: {
          expression: 'determined',
          text: "Next stop Chapter 02—uninhabited Atlantic cliffs turned into Africa's earliest Creole society!",
        },
      },
    },
    history: {
      intro:
        'Uninhabited until Portuguese sailors sighted the islands around **1460**, Cabo Verde evolved at the crossroads of West Africa, Europe, and the Americas—forging an original **Crioulo** society that achieved sovereign independence in **1975**.',
      ancientRoots:
        'Before mid-15th-century Atlantic voyages, no permanent human population lived on Cabo Verde’s rugged cliffs; starting in **1462**, Portuguese settlers and forcibly enslaved West African peoples populated **Santiago** around **Ribeira Grande** (**Cidade Velha**), building the first European-laid colonial stone settlement in the tropics.',
      milestones: [
        {
          period: '1462–19th Century',
          title: 'Cidade Velha, Creole Synthesis & Maritime Crossroads',
          summary:
            'Serving as an Atlantic provisioning port where ships stopped for fresh water, cotton cloth weaving, and salted fish—and enduring bleak transatlantic slave-trade crossings—islanders blended West African and Portuguese heritage into **Kabuverdianu** Creole language and culture.',
          keyFigure: 'Amílcar Cabral (20th-century liberation thinker)',
        },
        {
          period: '1956–1975',
          title: 'Liberation Struggle & Sovereign Independence',
          summary:
            'Although armed combat centred mainly on mainland Guinea-Bissau under intellectual **Amílcar Cabral**, political mobilisation brought Cabo Verde sovereign independence on **5 July 1975**.',
        },
        {
          period: '1991–Present',
          title: 'Peaceful Multi-Party Republic & Diaspora Bridge',
          summary:
            'Establishing regular peaceful democratic transfers of power since **1991**, Cabo Verde today thrives on renewable wind/solar power, maritime tourism, and ties with a global diaspora outnumbering home islanders.',
        },
      ],
      modernNation:
        'Recognised widely across West Africa for peaceful governance, universal schooling, and coastal conservation, Cabo Verde maintains close cultural links across Africa, Portugal, Brazil, and New England.',
      recap: [
        'Cabo Verde had no permanent human inhabitants until 15th-century Portuguese and West African arrivals settled Cidade Velha (1462).',
        'Islands forged an original West African–Portuguese Creole language, cuisine, and musical heritage.',
        'Independent since 5 July 1975, Cabo Verde adopted stable multi-party elections in 1991.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Think about how astonishing Cabo Verde's origin story is: empty volcanic islands before 1460 became one of the Atlantic's very first Creole cultural bridges!",
        },
        roots: {
          expression: 'curious',
          text: "Over on Santiago island, 16th-century **Pelourinho** pillories and stone church ruins at UNESCO **Cidade Velha** look straight across the exact bay Columbus once sailed past in 1498!",
        },
        timeline: {
          expression: 'explaining',
          text: "Liberation leader **Amílcar Cabral** wasn't only a political writer—he trained as a soil agronomist fighting erosion on dry island hillsides!",
        },
        modern: {
          expression: 'happy',
          text: "More people of Cabo Verdean heritage actually live abroad—from Lisbon and Rotterdam to Boston and Providence—than inside the islands themselves!",
        },
        recap: {
          expression: 'determined',
          text: "Let's hike volcanic Chã das Caldeiras and windswept desert dunes in Chapter 03!",
        },
      },
    },
    country: {
      intro:
        'Every island across Cabo Verde carries an astonishingly different skyline—from flat sandy salt pans on **Sal** and **Boa Vista** to razor-sharp mist-wrapped basalt canyons on **Santo Antão** and the soaring cone of **Fogo**.',
      landscapeOverview:
        'Western and northern islands (**Santo Antão**, **São Nicolau**, **Santiago**, **Fogo**, **Brava**) heave jagged volcanic ridges straight out of deep blue water—crowning at **Pico do Fogo (2,829 m)**—while eastern islands (**Sal**, **Boa Vista**, **Maio**) flatten into wind-sculpted Saharan dust plains and dazzling white sand dunes.',
      climateAndEcosystems:
        'Northeast trade winds keep climates arid nearly year-round (brief August–October rains), creating crisp **dragon-tree** cloud microclimates high up volcanic rims while eastern beaches host one of Earth’s largest **loggerhead sea-turtle** nesting rookeries.',
      features: [
        {
          name: 'Pico do Fogo & Chã das Caldeiras',
          category: 'Mountain',
          coords: [-24.341, 14.950],
          metric: '2,829 m active volcanic cone & 9-km caldera bowl',
          summary: 'Towering basalt summit cradling fertile ash-soil vineyards directly inside its ancient crater floor.',
        },
        {
          name: 'Cidade Velha (Ribeira Grande de Santiago)',
          category: 'Landmark',
          coords: [-23.605, 14.916],
          metric: 'UNESCO 1462 historic Atlantic stone settlement',
          summary: 'Restored coastal fortress, cobbled Rua da Banana, and oldest European colonial church ruins in the tropics.',
        },
        {
          name: 'Paul Valley Terraces (Santo Antão)',
          category: 'Island',
          coords: [-25.02, 17.13],
          metric: 'Lush green terraced volcanic gorge',
          summary: 'Steep emerald sugar-cane, yam, and banana terraces fed by trade-wind mountain mist.',
        },
      ],
      majorCities: [
        { name: 'Praia', role: 'National Capital on Santiago Island', coords: [-23.5133, 14.9330] },
        { name: 'Mindelo', role: 'Cultural Harbour & Music Capital (São Vicente)', coords: [-24.9889, 16.8901] },
        { name: 'Santa Maria', role: 'Southern Beach & Salt-Flat Town (Sal)', coords: [-22.9056, 16.5978] },
        { name: 'São Filipe', role: 'Historic Cliffside Town Facing Fogo', coords: [-24.4962, 14.8959] },
      ],
      recap: [
        'Eastern islands like Sal and Boa Vista are flat sandy limestone flats; western islands rise dramatically in volcanic cliffs.',
        'Pico do Fogo (2,829 m) is Cabo Verde’s tallest active volcanic mountain.',
        'Boa Vista and Sal beaches shelter globally significant loggerhead sea turtle nesting sites.',
      ],
      krisCommentary: {
        intro: {
          expression: 'surprised',
          text: "Fly twenty minutes between Boa Vista and Santo Antão and you'd swear you landed on two different planets—golden Sahara-blown sand beaches to mist-hung alpine green canyons!",
        },
        landscape: {
          expression: 'curious',
          text: "Look inside **Chã das Caldeiras** on Fogo: farmers plant gnarled grapevines right in warm black lava gravel because fog moisture condenses daily across porous basalt stones!",
        },
        climate: {
          expression: 'happy',
          text: "Dry Sahara winds crossing 500 km of ocean sprinkle fertile mineral dust right onto island hillsides while gentle Atlantic breezes spin coastal wind turbines!",
        },
        landmarks: {
          expression: 'explaining',
          text: "Harbour town **Mindelo** sits cleanly inside a giant drowned volcanic caldera flooding right into a crescent deep-water port!",
        },
        recap: {
          expression: 'determined',
          text: "Tune your acoustic guitar for Chapter 04—*morna* melodies, crater coffee harvests, and Atlantic sea turtles!",
        },
      },
    },
    didYouKnow: {
      intro:
        'UNESCO barefoot soulful melodies, lava-grown coffee and wine inside an active volcano, and moonlit turtle beaches bring Cabo Verde alive.',
      items: [
        {
          category: 'Culture',
          title: 'Soulful Acoustic *Morna* Music Joined UNESCO’s Intangible Heritage',
          detail:
            'Sung primarily in **Kabuverdianu Creole** with *cavaquinho* ukulele, clarinet, and acoustic guitars—and immortalised worldwide by **"Barefoot Diva" Cesária Évora**—bittersweet *morna* ballads capture longing (*sodade*) across sea separations and earned UNESCO recognition in **2019**.',
        },
        {
          category: 'Nature',
          title: 'Vineyards & Shade Coffee Thrive Inside Active Chã das Caldeiras Crater',
          detail:
            'Even though **Pico do Fogo** last erupted vigorously in **2014–2015**, mineral-rich black volcanic ash inside its high 1,700-metre caldera grows crisp *Chã* wine grapes, sweet figs, and prized shade coffee without artificial irrigation.',
        },
        {
          category: 'Nature',
          title: 'Boa Vista Hosts One of the World’s Top Three Loggerhead Turtle Colonies',
          detail:
            'Every June through October, tens of thousands of female **loggerhead sea turtles** (*Caretta caretta*) haul quietly onto **Boa Vista**, **Sal**, and **Maio** moonlit sands to dig nests protected by local nocturnal eco-patrols.',
        },
      ],
      recap: [
        'Iconic singer Cesária Évora carried Cabo Verde’s UNESCO-listed acoustic morna music worldwide.',
        'Farmers cultivate volcanic wines and Arabica coffee inside Fogo’s active 2,829 m volcano caldera.',
        'Eastern islands host one of Earth’s largest Atlantic loggerhead sea-turtle breeding grounds.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Guitar ballads born on Mindelo piers, espresso grown on warm volcanic cinders, and midnight turtle hatchlings—Chapter 04 awaits!",
        },
        discoveriesA: {
          expression: 'happy',
          text: "Listen once to Cesária Évora singing *Sodade* and you can practically hear gentle Atlantic swells rolling onto Mindelo cobblestones!",
        },
        discoveriesB: {
          expression: 'surprised',
          text: "Imagine tasting fresh black-lava Arabica coffee harvested right beside jagged cooled basalt flows from the 2014 Fogo eruption!",
        },
        recap: {
          expression: 'proud',
          text: "Obrigadu! Cabo Verde is stamped in MY ATLAS! Ready to cross back onto mainland West Africa to Côte d'Ivoire?",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Ten golden stars, Pico do Fogo's ash vineyards, and soulful morna songs—Cabo Verde is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Cidade Velha & Morna Cultural Practice of Cabo Verde', publisher: 'UNESCO World Heritage & ICH', url: 'https://whc.unesco.org/en/list/1310/', year: '2024' },
    { title: 'Cabo Verde — National Constitution, Flag Law & Island Geography', publisher: 'Government of Cabo Verde / INE', url: 'https://www.worldbank.org/en/country/caboverde', year: '2023' },
    { title: 'Loggerhead Turtle Conservation in Cabo Verde', publisher: 'IUCN Marine Turtle Specialist Notes', url: 'https://www.iucn.org', year: '2024' },
  ],
};
