import type { CountryExpeditionDossier } from '../../types/expedition';
import { AMERICAS_NORTH_EXPANSION } from './americasNorthExpansion';
import { AMERICAS_SOUTH_EXPANSION } from './americasSouthExpansion';

import { ANTIGUA_AND_BARBUDA_DOSSIER } from './americas/ag';
import { BAHAMAS_DOSSIER } from './americas/bs';
import { BARBADOS_DOSSIER } from './americas/bb';
import { BELIZE_DOSSIER } from './americas/bz';
import { DOMINICA_DOSSIER } from './americas/dm';
import { DOMINICAN_REPUBLIC_DOSSIER } from './americas/do';
import { EL_SALVADOR_DOSSIER } from './americas/sv';
import { GRENADA_DOSSIER } from './americas/gd';
import { HAITI_DOSSIER } from './americas/ht';
import { HONDURAS_DOSSIER } from './americas/hn';
import { NICARAGUA_DOSSIER } from './americas/ni';
import { SAINT_KITTS_AND_NEVIS_DOSSIER } from './americas/kn';
import { SAINT_LUCIA_DOSSIER } from './americas/lc';
import { SAINT_VINCENT_AND_THE_GRENADINES_DOSSIER } from './americas/vc';
import { TRINIDAD_AND_TOBAGO_DOSSIER } from './americas/tt';
import { GUYANA_DOSSIER } from './americas/gy';
import { PARAGUAY_DOSSIER } from './americas/py';
import { SURINAME_DOSSIER } from './americas/sr';
import { URUGUAY_DOSSIER } from './americas/uy';
import { VENEZUELA_DOSSIER } from './americas/ve';
export const AMERICAS_DOSSIERS: Record<string, CountryExpeditionDossier> = {
  us: {
    code: 'us',
    coverageStatus: 'complete',
    chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
    partA: {
      introHook:
        'Stretching across North America from Atlantic shores to Pacific volcanism in Hawaii and Arctic tundra in Alaska, the United States unites 50 states across immense geographical breadth.',
      locationExplanation:
        'Situated primarily in central North America between Canada to the north and Mexico to the south, the 48 contiguous states meet Alaska in the far northwest and volcanic islands in the central Pacific.',
      nationalHighlight:
        'Its 50-star, 13-stripe banner preserves a living visual tally—holding thirteen stripes for the founding colonies while updating the blue canton whenever new states joined the union.',
      krisA1: {
        expression: 'friendly',
        text: "Next stop: the United States! Notice how the flag actually tells two stories at once—13 red-and-white stripes for where it started, and 50 stars for every state today.",
      },
      krisA2: {
        expression: 'explaining',
        text: "Look at the continental span: from Washington, D.C. near the Potomac River out past the Mississippi plains and Rocky Mountains all the way to Alaska and Hawaii!",
      },
      krisA3: {
        expression: 'happy',
        text: "Third largest country by both land area and population—let's check how its flag evolved across 27 official revisions.",
      },
    },
    chapters: {
      flag: {
        intro:
          'Officially adopted in June 1777 and modified 26 times afterward as states joined, the Stars and Stripes carries one of the clearest arithmetic design systems in vexillology.',
        adoptedDate: '4 July 1960 (50-star version; original Flag Resolution 14 June 1777)',
        designerOrOrigin: 'Initial 1777 resolution by Continental Congress; current 50-star staggered layout arranged by Ohio high school student Robert G. Heft in 1958',
        overview:
          'Thirteen alternating red and white horizontal stripes (seven red, six white) in 10:19 ratio, with a dark navy blue upper-hoist canton displaying 50 five-pointed white stars.',
        symbolsAndColors: [
          {
            name: 'Thirteen Red & White Stripes',
            hex: '#B22234',
            proportionNote: 'Seven crimson red and six white alternating horizontal stripes',
            officialMeaning:
              'Represent the thirteen original Atlantic colonies that declared independence in 1776. Early 1777 Flag Resolution stated white signifies purity/innocence, red hardiness/valour, and blue vigilance/justice—adapted in 1782 from the Great Seal’s colour meanings.',
            commonInterpretation:
              'Though 1777 Congress did not attach colour meanings to the flag itself, Charles Thomson’s 1782 Great Seal report meanings (purity, valour, vigilance) became official State Department teaching.',
          },
          {
            name: 'Fifty White Stars on Navy Canton',
            hex: '#3C3B6E',
            proportionNote: 'Staggered rows of six and five white stars inside the blue canton',
            officialMeaning:
              'Each five-pointed star represents one of the fifty federated states, described by the 1777 resolution as "a new constellation."',
          },
        ],
        evolution: [
          {
            era: '1777–1795',
            title: '13-Star Independence Banner',
            summary: 'Thirteen stripes and thirteen stars often arranged in circles or staggered rows.',
            colors: ['#3C3B6E', '#B22234', '#FFFFFF'],
            layout: 'canton',
          },
          {
            era: '1795–1818',
            title: 'Star-Spangled 15-Stripe Flag',
            summary: 'Added two stars AND two extra stripes for Vermont and Kentucky before realising adding stripes indefinitely would squash them too thin!',
            colors: ['#3C3B6E', '#B22234', '#FFFFFF'],
            layout: 'canton',
          },
          {
            era: '1960–Present',
            title: 'Modern 50-Star Standard',
            summary: 'Set permanently at 13 stripes (since 1818) while adding a 50th star for Hawaii in July 1960.',
            colors: ['#3C3B6E', '#B22234', '#FFFFFF'],
            layout: 'canton',
          },
        ],
        recap: [
          'In 1818 Congress fixed the stripes at 13 forever after realising 15-stripe expansion wouldn’t scale cleanly.',
          'Fifty stars represent the 50 states, following Robert G. Heft’s 1958 school-project star grid.',
          'Official flag code defines exact 10:19 proportions.',
        ],
        krisCommentary: {
          intro: {
            expression: 'curious',
            text: "Wait until you hear the funny design crisis of 1795: Congress first added BOTH new stars AND new stripes whenever a state joined!",
          },
          anatomy: {
            expression: 'surprised',
            text: "After twenty states applied, lawmakers realised twenty narrow stripes would turn into fuzzy pinstripes at a distance—so in 1818 they locked stripes at 13 permanently!",
          },
          meanings: {
            expression: 'explaining',
            text: "Notice also that the 50-star grid was arranged by a 17-year-old Ohio student, Robert Heft, for a high school history class assignment—his teacher originally gave him a B-minus before Congress picked it!",
          },
          evolution: {
            expression: 'happy',
            text: "Because Flag Act rules say new stars take effect only on the 4th of July after statehood, the flag evolved seamlessly twenty-seven times.",
          },
          recap: {
            expression: 'determined',
            text: "Flag mechanics covered! Let's look at Indigenous nations, the 1787 Constitution, and modern US growth.",
          },
        },
      },
      history: {
        intro:
          'Long-standing Indigenous confederacies and Mississippian mound cities preceded European colonisation, revolutionary constitutional federalism, civil war over slavery, and 20th-century technological leadership.',
        ancientRoots:
          'Diverse Native American nations inhabited North America for more than 14,000 years—building adobe cliff dwellings at Mesa Verde, earth-mound trade capitals at Cahokia near St Louis, and sophisticated Haudenosaunee (Iroquois) Great Law governance.',
        milestones: [
          {
            period: '1776–1789',
            title: 'Independence & Federal Constitution',
            summary:
              'Thirteen British colonies declared independence in July 1776 and ratified the US Constitution (1788) and Bill of Rights (1791), establishing divided executive, legislative, and judicial branches.',
          },
          {
            period: '1861–1865',
            title: 'The Civil War & Thirteenth Amendment',
            summary:
              'Conflict over slavery and union tore the nation apart until Union victory preserved federal unity and the 1865 Thirteenth Amendment constitutionally abolished chattel slavery.',
            keyFigure: 'Abraham Lincoln & Harriet Tubman',
          },
          {
            period: '1920s–1960s',
            title: 'Industrial Scale, Suffrage & Civil Rights',
            summary:
              'Nineteenth Amendment women’s suffrage (1920), post-WWII economic expansion, and the 1960s Civil Rights Movement (Voting Rights Act 1965) dismantled Jim Crow segregation.',
            keyFigure: 'Martin Luther King Jr.',
          },
          {
            period: '1969–Present',
            title: 'Spaceflight & Digital Revolution',
            summary:
              'NASA’s Apollo 11 Moon landing (July 1969) alongside university and Silicon Valley computing research seeded modern personal computers and global internet networks.',
          },
        ],
        modernNation:
          'Today the United States ranks as the world’s largest economy by nominal GDP, powered by diverse immigration, research universities, agriculture, aerospace, and digital software.',
        recap: [
          'Cahokia and Mesa Verde reflect sophisticated pre-Columbian North American engineering.',
          'The 1861–1865 Civil War preserved the Union and abolished slavery nationwide.',
          'The 1960s Civil Rights Movement secured enforceable federal voting and equality protections.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "Around 1100 CE, Cahokia right across from modern St Louis held more inhabitants than London did at the time—people often forget how deeply urban North America's Indigenous past goes.",
          },
          roots: {
            expression: 'curious',
            text: "Scholars also study how Haudenosaunee diplomatic confederacies around the Great Lakes inspired colonial thinkers debating federated governance.",
          },
          timeline: {
            expression: 'explaining',
            text: "Notice how the 1865 Thirteenth Amendment and the 1965 Voting Rights Act sit exactly a century apart—proving constitutional promises took sustained civic organising across generations.",
          },
          modern: {
            expression: 'excited',
            text: "And July 1969: landing humans safely on the Moon inside ten years of setting the goal remains an astonishing engineering feat.",
          },
          recap: {
            expression: 'proud',
            text: "History chapter complete! Next, let's scan continent-wide landforms from Appalachian ridges to Pacific faults.",
          },
        },
      },
      country: {
        intro:
          'Few nations span such broad interior breadbaskets sandwiched neatly between coastal mountain corridors and ocean plains.',
        landscapeOverview:
          'Older rounded Appalachian mountains border the eastern seaboard before opening west across the vast Mississippi–Missouri river basin and Great Plains, climbing abruptly up the jagged Rocky Mountains, arid Colorado Plateau canyons, Sierra Nevada, and Pacific Coast Ranges.',
        climateAndEcosystems:
          'Climate sweeps from arctic tundra north of Brooks Range in Alaska to Everglades subtropical wetlands in Florida, dusty Mojave basins, and temperate rain-soaked coastal redwoods in California.',
        features: [
          {
            name: 'Grand Canyon & Colorado River',
            category: 'Landmark',
            coords: [-112.1129, 36.1069],
            metric: 'Up to 1,857 m deep (UNESCO)',
            summary: 'Monumental gorge exposing nearly two billion years of Earth’s geological strata.',
          },
          {
            name: 'Denali (Alaska Range)',
            category: 'Mountain',
            coords: [-151.0070, 63.0692],
            metric: '6,190 m (North America’s highest)',
            summary: 'Subarctic granite massif rising more steeply from base to summit than almost any inland mountain.',
          },
          {
            name: 'Mississippi–Missouri Basin',
            category: 'River',
            coords: [-90.1994, 38.6270],
            metric: '~6,275 km combined system',
            summary: 'Drains 31 US states and two Canadian provinces into the Gulf of Mexico.',
          },
        ],
        majorCities: [
          { name: 'Washington, D.C.', role: 'Federal Capital', coords: [-77.0369, 38.9072] },
          { name: 'New York City', role: 'Atlantic Port & Global Finance Hub', coords: [-74.0060, 40.7128] },
          { name: 'Chicago', role: 'Great Lakes Rail Crossroads', coords: [-87.6298, 41.8781] },
          { name: 'Los Angeles', role: 'Pacific Coastal Metro', coords: [-118.2437, 34.0522] },
        ],
        recap: [
          'The Mississippi–Missouri network drains nearly 40% of the contiguous 48 states.',
          'Denali in Alaska (6,190 m) is North America’s highest mountain.',
          'The US spans climates from Hawaiian volcanic tropics to Alaskan Arctic tundra.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "Look at the central map—the Mississippi River and its tributaries act like one gigantic natural conveyor belt carrying grain barge freight straight down to New Orleans!",
          },
          landscape: {
            expression: 'curious',
            text: "Fun elevation contrast: while Everest starts from an already high plateau, Alaska's Denali rises over 5,500 vertical metres directly off low valley floor!",
          },
          climate: {
            expression: 'happy',
            text: "And Washington, D.C. sits inside a special non-state federal district along the Potomac rather than inside any single state.",
          },
          landmarks: {
            expression: 'surprised',
            text: "Walking down into the Grand Canyon literally walks you backward through almost two billion years of rock layers.",
          },
          recap: {
            expression: 'determined',
            text: "One last US chapter—Yellowstone 1872, coastline parks, and GPS!",
          },
        },
      },
      didYouKnow: {
        intro:
          'Conservation milestones, quiet constitutional facts, and island volcanism mark the US profile.',
        items: [
          {
            category: 'Nature',
            title: 'World’s First National Park (Yellowstone, 1872)',
            detail:
              'Signed into law in March 1872 across Wyoming, Montana, and Idaho, Yellowstone established the modern national park model safeguarding geysers and wildlife habitats worldwide.',
          },
          {
            category: 'Geography',
            title: 'Tallest Mountain Measured Base-to-Peak Is Mauna Kea',
            detail:
              'Although Mount Everest has higher altitude above sea level, Hawaii’s shield volcano Mauna Kea rises ~10,210 metres from its Pacific Ocean seabed base—taller overall!',
          },
          {
            category: 'Culture',
            title: 'No Federal Official Language by Statute',
            detail:
              'While English is the primary language used across federal courts and laws, the United States Constitution and federal statutes have never declared an official national language.',
          },
          {
            category: 'Innovation',
            title: 'Library of Congress Scale',
            detail:
              'Holding over 173 million books, maps, photographs, recordings, and manuscripts in Washington, D.C., the Library of Congress ranks as the largest library collection in the world.',
          },
        ],
        recap: [
          'Yellowstone (1872) launched the world’s national park system.',
          'Hawaii’s Mauna Kea exceeds 10,200 m measured from the ocean floor.',
          'English is de facto rather than statutorily codified in the US Constitution.',
        ],
        krisCommentary: {
          intro: {
            expression: 'curious',
            text: "Quick trivia test: does the United States legally list English as its official federal language? Nope—not in the Constitution!",
          },
          discoveriesA: {
            expression: 'surprised',
            text: "And measuring Mauna Kea from the Pacific ocean floor makes it taller than Everest—nearly ten kilometres vertical!",
          },
          discoveriesB: {
            expression: 'happy',
            text: "Yellowstone's 1872 park law sparked a conservation idea now protecting wilderness on every continent.",
          },
          recap: {
            expression: 'proud',
            text: "Awesome voyage across all 50 states! Claim your United States stamp below.",
          },
        },
      },
    },
    krisCompletion: {
      expression: 'proud',
      text: "13 stripes, 50 stars, Mauna Kea, and Yellowstone—the United States is stamped in MY ATLAS!",
    },
    sources: [
      { title: 'Our Flag — US Government Printing Office', publisher: 'US House / Library of Congress', url: 'https://www.loc.gov', year: '2024' },
      { title: 'Yellowstone National Park Foundation History', publisher: 'US National Park Service', url: 'https://www.nps.gov', year: '2024' },
      { title: 'US Census Bureau & World Bank Profile', publisher: 'US Census Bureau', url: 'https://www.census.gov', year: '2023' },
    ],
  },

  mx: {
    code: 'mx',
    coverageStatus: 'complete',
    chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
    partA: {
      introHook:
        'A rugged highland nation linking North America with Central America across deserts, cloud forests, and twin ocean coasts, Mexico preserves monumental pre-Hispanic cities and vibrant craft.',
      locationExplanation:
        'Lying in southern North America between the United States to the north and Guatemala and Belize to the southeast, Mexico faces the Pacific Ocean on the west and the Gulf of Mexico and Caribbean Sea on the east.',
      nationalHighlight:
        'Mexico City stands atop a high volcanic basin where the Mexica (Aztec) founded island capital Tenochtitlan in 1325—the exact founding legend pictured on Mexico’s flag.',
      krisA1: {
        expression: 'excited',
        text: "Mexico! Look right inside the white band—an eagle perched on a prickly-pear cactus above water, holding a serpent. That coat of arms directly retells an Aztec prophecy from 1325!",
      },
      krisA2: {
        expression: 'explaining',
        text: "Look how Mexico narrows toward the Isthmus of Tehuantepec in the south, separating the Pacific cleanly from the Gulf of Mexico while the Yucatán Peninsula juts northeast.",
      },
      krisA3: {
        expression: 'happy',
        text: "Spanish alongside 68 officially recognised Indigenous languages makes Mexico remarkably rich culturally.",
      },
    },
    chapters: {
      flag: {
        intro:
          'Flying green, white, and red since independence in 1821, Mexico’s banner anchors modern republican identity in Mexica (Aztec) heritage at Lake Texcoco.',
        adoptedDate: '16 September 1968 (current coat of arms artwork; tricolour in use since 1821)',
        designerOrOrigin: 'Tricolour adopted under Agustín de Iturbide’s 1821 Army of the Three Guarantees; 1968 eagle drawn by Francisco Eppens Helguera',
        overview:
          'Three equal vertical bands of green, white, and red (4:7 ratio) bearing the Mexican Coat of Arms centred on white.',
        symbolsAndColors: [
          {
            name: 'Green, White & Red Bands',
            hex: '#006847',
            proportionNote: 'Three equal vertical bands in green, white, and red',
            officialMeaning:
              'Originally represented Independence (green), Religion/Purity (white), and Union (red) in 1821; secularised under President Benito Juárez in the 1850s to symbolise Hope (green), Unity (white), and the Blood of National Heroes (red).',
          },
          {
            name: 'Coat of Arms (Eagle on Nopal Cactus)',
            hex: '#8C6239',
            proportionNote: 'Centred emblem atop white stripe',
            officialMeaning:
              'Depicts the 1325 Mexica legend in which wanderers were instructed to build their capital where they saw a golden eagle perched atop a prickly-pear cactus (tenochtli) growing from a lake rock devouring a rattlesnake—surrounded by oak and laurel branches tied with ribbon.',
          },
        ],
        evolution: [
          {
            era: '1821–1823',
            title: 'Plan of Iguala Diagonal Tricolour',
            summary: 'Original Army of the Three Guarantees flag flew diagonal green, white, and red bands with three stars.',
            colors: ['#FFFFFF', '#006847', '#CE1126'],
            layout: 'horizontal',
          },
          {
            era: '1968–Present',
            title: 'Modern Coat of Arms Tricolour',
            summary: 'Francisco Eppens Helguera’s crisply styled golden eagle above pre-Hispanic blue lake-glyph water, adopted ahead of the 1968 Mexico City Olympics.',
            colors: ['#006847', '#FFFFFF', '#CE1126'],
            layout: 'emblem',
          },
        ],
        recap: [
          'The green-white-red colours originally stood for Independence, Religion, and Union (1821) before symbolising Hope, Unity, and Heroic Sacrifice.',
          'The central eagle emblem illustrates the 1325 founding of Tenochtitlan in Lake Texcoco.',
          'Francisco Eppens Helguera’s artwork became official in September 1968.',
        ],
        krisCommentary: {
          intro: {
            expression: 'curious',
            text: "Look closely below the cactus inside Mexico's coat of arms—see that turquoise U-shape tipped with shells? That's an authentic Aztec glyph meaning 'lake water'!",
          },
          anatomy: {
            expression: 'explaining',
            text: "And unlike Italy's 2:3 tricolour, Mexico uses slightly wider 4:7 proportions and a deeper forest green to anchor the central emblem cleanly.",
          },
          meanings: {
            expression: 'happy',
            text: "Secularising the stripe meanings in the mid-1800s let the flag unify citizens regardless of personal creed while keeping all three 1821 colours.",
          },
          evolution: {
            expression: 'explaining',
            text: "Across nearly two centuries, the perched eagle always remained—only the artwork style updated to clarify its feathers and turquoise glyphs.",
          },
          recap: {
            expression: 'determined',
            text: "Flag inspected! Next: Olmec jade heads, Maya astronomy, and Tenochtitlan.",
          },
        },
      },
      history: {
        intro:
          'Mesoamerica—stretching through central and southern Mexico—was one of Earth’s few independent cradles of agriculture, cities, mathematics, and original writing.',
        ancientRoots:
          'Starting with Olmec carved basalt heads (~1200 BCE), Monte Albán’s Zapotec terraces, monumental Teotihuacan, Classic Maya astronomers who tracked Venus cycles and used zero glyphs, and the Triple Alliance Mexica (Aztec) Empire at Tenochtitlan.',
        milestones: [
          {
            period: '1519–1810',
            title: 'Spanish Conquest & New Spain Era',
            summary:
              'Hernán Cortés and Indigenous allies toppled Tenochtitlan in 1521; devastating introduced epidemics slashed native populations while three centuries of Viceroyalty rule fused Spanish, Indigenous, and African heritage.',
          },
          {
            period: '1810–1821',
            title: 'War of Independence',
            summary:
              'Sparked by Miguel Hidalgo’s Grito de Dolores on 16 September 1810 and championed by leaders such as José María Morelos and Vicente Guerrero, Mexico won independence in 1821.',
            keyFigure: 'Miguel Hidalgo & Vicente Guerrero',
          },
          {
            period: '1857–1917',
            title: 'La Reforma & The Mexican Revolution',
            summary:
              'Benito Juárez defended constitutional secular reforms; decades later the 1910–1917 Mexican Revolution led by Emiliano Zapata and Francisco Madero created the landmark 1917 social Constitution.',
            keyFigure: 'Benito Juárez & Emiliano Zapata',
          },
          {
            period: '1920s–Present',
            title: 'Modern Democratic Federation',
            summary:
              'Built major public universities, muralism arts, urban industry, and competitive multi-party democracy confirmed across historic transitions since 2000.',
          },
        ],
        modernNation:
          'A federal republic of 32 entities (31 states plus Mexico City), Mexico ranks among the world’s top manufacturing exporters alongside dynamic automotive, aerospace, tourism, and culinary sectors.',
        recap: [
          'Maya and Zapotec societies invented writing and independent zero glyphs in Mesoamerica.',
          'Independence began on 16 September 1810 and completed in 1821.',
          'Mexico’s 1917 Constitution pioneered labour and land-reform protections globally.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "Think about how rare independent writing inventions are globally: Mesopotamia, Egypt, China, and right here in Mesoamerica!",
          },
          roots: {
            expression: 'curious',
            text: "When Europeans first walked into Tenochtitlan in 1519, they marvelled at gleaming white stone markets built across lake causeways—bigger than most European capitals.",
          },
          timeline: {
            expression: 'explaining',
            text: "Notice Benito Juárez—the Zapotec lawyer who became Mexico's first Indigenous president—modernised civil law in the 1850s and defended the republic against foreign invasion.",
          },
          modern: {
            expression: 'happy',
            text: "Mexico's 1917 Constitution was actually the first national charter worldwide to write social and labour rights directly into constitutional law.",
          },
          recap: {
            expression: 'proud',
            text: "History chapter complete! Let's look at Mexico's twin Sierra Madre ranges and the Yucatán limestone shelf.",
          },
        },
      },
      country: {
        intro:
          'Twin mountain walls frame an arid-to-temperate high plateau before stepping steeply down to tropical lowland beaches and limestone cenotes.',
        landscapeOverview:
          'Two parallel chains—the Sierra Madre Occidental and Sierra Madre Oriental—flank the elevated Mexican Plateau, meeting across the snowy Trans-Mexican Volcanic Belt (including Pico de Orizaba and Popocatépetl). Far east lies the flat karst shelf of Yucatán.',
        climateAndEcosystems:
          'Tropic of Cancer cuts straight across central Mexico, dividing cool Sonoran deserts north from cloud forests, monarch butterfly overwintering fir sanctuaries, coral reefs off Cozumel, and Lacandon rainforests south.',
        features: [
          {
            name: 'Pico de Orizaba (Citlaltépetl)',
            category: 'Mountain',
            coords: [-97.2678, 19.0305],
            metric: '5,636 m',
            summary: 'North America’s highest volcano and third-tallest continental summit, bridging Puebla and Veracruz.',
          },
          {
            name: 'Chichén Itzá & Yucatán Cenotes',
            category: 'Landmark',
            coords: [-88.5678, 20.6843],
            metric: 'UNESCO World Heritage',
            summary: 'Flat limestone plateau where underground freshwater rivers feed sinkhole pools called cenotes.',
          },
          {
            name: 'Copper Canyon (Barrancas del Cobre)',
            category: 'National Park',
            coords: [-107.75, 27.51],
            metric: '6 interconnected canyons',
            summary: 'Deep rugged canyon network in Chihuahua deeper in places than Arizona’s Grand Canyon.',
          },
        ],
        majorCities: [
          { name: 'Mexico City', role: 'National Capital (2,240 m elevation)', coords: [-99.1332, 19.4326] },
          { name: 'Guadalajara', role: 'Western Valley Hub', coords: [-103.3496, 20.6597] },
          { name: 'Monterrey', role: 'Northeastern Industrial City', coords: [-100.3161, 25.6866] },
        ],
        recap: [
          'Two long Sierra Madre chains cradle the central plateau where Mexico City sits at 2,240 m.',
          'Yucatán lacks surface rivers because porous limestone drains rainwater underground into cenotes.',
          'Pico de Orizaba (5,636 m) is North America’s highest volcanic peak.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "Look out over the Yucatán Peninsula on the map—notice almost NO major rivers wind across it? Because the flat limestone crust works like a giant Swiss cheese draining water into underground caves!",
          },
          landscape: {
            expression: 'curious',
            text: "And standing in Mexico City at 2,240 metres keeps afternoons surprisingly mild compared with humid coastal Veracruz at the exact same latitude.",
          },
          climate: {
            expression: 'happy',
            text: "Every autumn millions of orange monarch butterflies fly thousands of kilometres south from Canada straight into Michoacán's high oyamel fir forests!",
          },
          landmarks: {
            expression: 'surprised',
            text: "The Copper Canyon network in northwestern Chihuahua stretches deeper in total canyon relief than even the Grand Canyon.",
          },
          recap: {
            expression: 'determined',
            text: "One more Mexico chapter—chocolate, colour TV, and Chicxulub Crater!",
          },
        },
      },
      didYouKnow: {
        intro:
          'Ancient crops, cosmic impact craters, and modern engineering show Mexico’s global fingerprint.',
        items: [
          {
            category: 'Nature',
            title: 'Chicxulub Crater beneath Yucatán',
            detail:
              'Buried partly beneath coastal Yucatán and the Gulf of Mexico lies the 180-kilometre Chicxulub impact crater left ~66 million years ago by the asteroid tied to the extinction of non-avian dinosaurs.',
          },
          {
            category: 'Food',
            title: 'Domestication of Maize, Cacao & Chillies',
            detail:
              'Mesoamerican farmers in Mexico bred modern corn (maize) from wild teosinte grass thousands of years ago alongside tomatoes, avocados, vanilla orchids, chillies, and roasted cacao.',
          },
          {
            category: 'Innovation',
            title: 'Early Colour Television Pioneer (1940)',
            detail:
              'At age 23 in Mexico City, electrical engineer Guillermo González Camarena patented the chromoscopic adapter for early colour television in 1940—later used by NASA on Voyager probes.',
          },
          {
            category: 'Architecture',
            title: 'World’s Largest Pyramid by Volume (Cholula)',
            detail:
              'With a base measuring roughly 400 × 400 metres in Puebla, the Great Pyramid of Cholula encloses the largest monument volume ever piled by human hands (~4.45 million m³).',
          },
        ],
        recap: [
          'Mesoamerica domesticated maize, chillies, cacao, avocados, and vanilla.',
          'The 66-million-year-old Chicxulub impact crater sits along the northern Yucatán coast.',
          'Cholula’s Great Pyramid holds the largest base volume of any ancient pyramid worldwide.',
        ],
        krisCommentary: {
          intro: {
            expression: 'excited',
            text: "Kitchens everywhere in Italy, India, Thailand, and China owe tomatoes, chillies, corn, and chocolate to farmers right here in ancient Mexico!",
          },
          discoveriesA: {
            expression: 'surprised',
            text: "Look at the Yucatán coastline on the map again—those circular arcs of coastal cenotes literally trace the buried rim of the dinosaur-era Chicxulub asteroid crater!",
          },
          discoveriesB: {
            expression: 'happy',
            text: "And an engineer in Mexico City inventing colour TV circuitry at age 23? What an inventor.",
          },
          recap: {
            expression: 'proud',
            text: "¡Excelente! Confirm below to claim Mexico's coat-of-arms stamp in MY ATLAS.",
          },
        },
      },
    },
    krisCompletion: {
      expression: 'proud',
      text: "Tenochtitlan's eagle, limestone cenotes, and Cholula's pyramid—Mexico is stamped in MY ATLAS!",
    },
    sources: [
      { title: 'Ley sobre el Escudo, la Bandera y el Himno Nacionales', publisher: 'Gobierno de México', url: 'https://www.gob.mx', year: '2024' },
      { title: 'Historic Centre of Mexico City, Tenochtitlan & Chichén Itzá', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org', year: '2024' },
      { title: 'INEGI Mexico Demographic & Linguistic Statistics', publisher: 'INEGI', url: 'https://www.inegi.org.mx', year: '2023' },
    ],
  },

  ca: {
    code: 'ca',
    coverageStatus: 'complete',
    chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
    partA: {
      introHook:
        'Spanning half of North America from Atlantic coves to Pacific fjords and Arctic islands, Canada holds the longest coastline and more freshwater lakes than any other country.',
      locationExplanation:
        'Occupying northern North America, Canada borders only one country on land—the United States (across both the main southern boundary and Alaska to the northwest, plus a tiny 1.2 km Hans Island Arctic border shared peacefully with Greenland/Denmark since 2022).',
      nationalHighlight:
        'Over 60% of all natural freshwater lakes on Earth lie within Canada’s glacier-scoured Canadian Shield.',
      krisA1: {
        expression: 'excited',
        text: "Canada! Notice how crisp that 11-pointed red maple leaf looks inside a true square white panel—that design took decades of debate before becoming official in 1965!",
      },
      krisA2: {
        expression: 'explaining',
        text: "Look across the northern map: Hudson Bay reaches deep into Canada like an inland sea, while Ottawa sits in Ontario right across the river from French-speaking Quebec.",
      },
      krisA3: {
        expression: 'curious',
        text: "Almost ten million square kilometres yet around 40 million residents—most living within a couple hundred kilometres of the southern border.",
      },
    },
    chapters: {
      flag: {
        intro:
          'Chosen after extensive parliamentary design committees in 1964, Canada’s Maple Leaf flag replaced the British-canton Red Ensign with an unmistakable non-colonial national emblem.',
        adoptedDate: '15 February 1965 (National Flag of Canada Day)',
        designerOrOrigin: 'Proposed by historian George Stanley and standardised graphically by Patrick Matheson and Jacques Saint-Cyr',
        overview:
          'A 1:2 red-white-red vertical triband where the central white "Canadian pale" occupies a full 1:1 square—half the total width—charged with a stylised eleven-pointed red sugar maple leaf.',
        symbolsAndColors: [
          {
            name: 'Stylised Red Maple Leaf',
            hex: '#D80621',
            proportionNote: '11 sharp points tested in wind tunnels',
            officialMeaning:
              'Maple leaves had served as Canadian civic and military emblems since the 18th century; George Stanley’s 11-pointed geometry replaced an earlier 13-pointed draft because wind-tunnel testing showed fewer points stayed crisp rather than blurring in strong breezes.',
          },
          {
            name: 'Red & White "Canadian Pale"',
            hex: '#FFFFFF',
            proportionNote: 'Square central panel (1/2 flag width) + two 1/4 red edges',
            officialMeaning:
              'White and red were proclaimed Canada’s official colours by King George V in 1921 (linked traditionally to French white and English cross red, and Canada’s First World War Royal Military College colours).',
            commonInterpretation:
              'Many Canadians also read the two red flank bars visually as the Atlantic and Pacific oceans framing the nation.',
          },
        ],
        evolution: [
          {
            era: '1868–1965',
            title: 'Canadian Red Ensign',
            summary: 'Flew a red merchant field with the British Union Jack in the canton and Canada’s provincial/federal shield.',
            colors: ['#D80621', '#012169', '#FFFFFF'],
            layout: 'canton',
          },
          {
            era: '1965–Present',
            title: 'National Maple Leaf Flag',
            summary: 'Hoisted officially on Parliament Hill on 15 February 1965.',
            colors: ['#D80621', '#FFFFFF', '#D80621'],
            layout: 'vertical',
          },
        ],
        recap: [
          'Wind-tunnel tests trimmed the maple leaf from 13 points down to 11 so it stays sharp in motion.',
          'The central white square ("Canadian pale") fills 50% of total flag width, double standard triband widths.',
          'Officially raised on 15 February 1965 under Prime Minister Lester B. Pearson’s government.',
        ],
        krisCommentary: {
          intro: {
            expression: 'surprised',
            text: "They actually put prototype Canada flags inside a wind tunnel in 1964! Real wind tests proved a 13-pointed maple leaf blurred visually, so they simplified to 11 crisp points.",
          },
          anatomy: {
            expression: 'explaining',
            text: "And look at the white middle band: unlike equal thirds on Italy or France, Canada's white centre is a full square—called a 'Canadian pale' in vexillology now!",
          },
          meanings: {
            expression: 'happy',
            text: "Historian George Stanley got the exact vertical colour layout inspiration walking past Kingston's Royal Military College building.",
          },
          evolution: {
            expression: 'explaining',
            text: "Replacing the old Union-Jack Red Ensign in 1965 gave Canada an emblem instantly recognisable anywhere without needing coats of arms.",
          },
          recap: {
            expression: 'determined',
            text: "Ready for Chapter 02? Indigenous Confederacies, fur-trade canoes, and 1867 Confederation.",
          },
        },
      },
      history: {
        intro:
          'First Nations, Inuit, and Métis stewards shaped northern river trade routes millennia before French and British settlements federated smoothly without revolutionary war.',
        ancientRoots:
          'First Nations across coastal cedar forests, plains bison prairies, and eastern woodlands established deep legal systems—such as Haudenosaunee Great Law of Peace and West Coast potlatch governance—while Inuit communities adapted brilliantly across Arctic sea ice.',
        milestones: [
          {
            period: '1608–1763',
            title: 'New France & Fur Trade Alliances',
            summary:
              'Samuel de Champlain founded Quebec (1608); French voyageurs and Métis communities built continent-wide canoe networks alongside Indigenous allies before Britain gained New France in the 1763 Treaty of Paris.',
          },
          {
            period: '1867',
            title: 'Confederation of the Dominion of Canada',
            summary:
              'On 1 July 1867 (Canada Day), Ontario, Quebec, Nova Scotia, and New Brunswick united into a bilingual, self-governing federation—joined sequentially by provinces out to British Columbia and Pacific/Arctic territories.',
            keyFigure: 'Sir John A. Macdonald & George-Étienne Cartier',
          },
          {
            period: '1931 & 1982',
            title: 'Full Legislative Independence & Charter of Rights',
            summary:
              'The 1931 Statute of Westminster confirmed sovereign foreign independence; in 1982 Canada patriated its Constitution with the Charter of Rights and Freedoms protecting French, English, and Indigenous rights.',
          },
          {
            period: '1999–Present',
            title: 'Creation of Nunavut & Truth/Reconciliation',
            summary:
              'In 1999 Inuit self-governance reshaped the Arctic map by establishing Nunavut territory, alongside ongoing national reconciliation over historic residential schools.',
          },
        ],
        modernNation:
          'A federal parliamentary monarchy of 10 provinces and 3 territories, Canada operates with official French-English bilingualism and multicultural cities fueled by global immigration.',
        recap: [
          'On 1 July 1867 four founding provinces united into the Confederation of Canada.',
          'The 1982 Constitution Act patriated full constitutional amendment authority alongside the Charter of Rights.',
          'Nunavut was established in 1999 as an Inuit-governed Arctic territory.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "Think about how unusual Canada's path to sovereignty was: instead of a single revolutionary break, provinces federated gradually through constitutional statutes from 1867 to 1982!",
          },
          roots: {
            expression: 'curious',
            text: "Birchbark canoes engineered by Algonquin and Ojibwe craftsmen were light enough for two paddlers to carry overland past rapids yet tough enough to haul fur cargoes coast to coast.",
          },
          timeline: {
            expression: 'explaining',
            text: "Creating Nunavut in 1999 instantly redrew modern North America—handing an area three times the size of France to Inuit-led territorial administration.",
          },
          modern: {
            expression: 'happy',
            text: "And pairing official English and French across federal courts traces straight back to the 1774 Quebec Act and 1867 bargain.",
          },
          recap: {
            expression: 'proud',
            text: "History wrapped! Wait until you see Canada's Shield bedrock, Great Lakes, and crazy Bay of Fundy tides.",
          },
        },
      },
      country: {
        intro:
          'Scraped clean by kilometres-thick Ice Age sheets just ten thousand years ago, half of Canada consists of ancient exposed granite bedrock dotted by millions of lakes.',
        landscapeOverview:
          'The immense horseshoe-shaped Canadian Shield cradles Hudson Bay, flanked southeast by fertile St Lawrence lowlands and Appalachians, west across flat grain Prairies toward the towering Canadian Rockies, and north into rugged Arctic islands.',
        climateAndEcosystems:
          'Vast boreal taiga forests ("the spruce-fir belt") hold huge carbon stocks alongside polar bear coastal tundra on Hudson Bay and temperate coastal rainforests around Vancouver Island.',
        features: [
          {
            name: 'Canadian Rockies & Banff',
            category: 'Mountain',
            coords: [-116.1773, 51.4254],
            metric: 'Mt Robson 3,954 m (UNESCO)',
            summary: 'Turquoise glacier-fed alpine lakes and jagged sedimentary ridges along Alberta and British Columbia.',
          },
          {
            name: 'Great Lakes & St Lawrence Corridor',
            category: 'Lake',
            coords: [-81.0, 44.5],
            metric: '~21% of world liquid surface freshwater',
            summary: 'Four of the five Great Lakes sit squarely on the Canada–US frontier, draining east via the St Lawrence River.',
          },
          {
            name: 'Bay of Fundy',
            category: 'Coast',
            coords: [-65.0, 45.3],
            metric: 'Up to 16 m tidal swing',
            summary: 'Funnel-shaped Atlantic bay between New Brunswick and Nova Scotia producing Earth’s highest ocean tides.',
          },
        ],
        majorCities: [
          { name: 'Ottawa', role: 'Federal Capital', coords: [-75.6972, 45.4215] },
          { name: 'Toronto', role: 'Largest City & Lake Ontario Hub', coords: [-79.3832, 43.6532] },
          { name: 'Montreal', role: 'St Lawrence Bilingual Cultural City', coords: [-73.5673, 45.5017] },
          { name: 'Vancouver', role: 'Pacific Coastal Port', coords: [-123.1207, 49.2827] },
        ],
        recap: [
          'Canada possesses the longest coastline globally (~243,042 km including islands).',
          'Over 60% of the world’s natural lakes lie inside Canada’s glacial basins.',
          'The Bay of Fundy records Earth’s highest tidal range (~16 metres).',
        ],
        krisCommentary: {
          intro: {
            expression: 'excited',
            text: "Stand on the muddy seabed at the Bay of Fundy at low tide, wait six hours, and suddenly sixteen metres of seawater rushes right back over your head—highest tides on Earth!",
          },
          landscape: {
            expression: 'explaining',
            text: "All those scattered blue dots across northern Quebec and Ontario? Glaciers gouged bowls straight into billion-year-old granite bedrock and melted water filled them up!",
          },
          climate: {
            expression: 'curious',
            text: "Notice how far south Toronto sits compared with London or Paris—yet cold Arctic air spilling south gives Ottawa serious snowy winters, while Pacific currents keep Vancouver mild and rainy.",
          },
          landmarks: {
            expression: 'happy',
            text: "Mount Logan out in the Yukon actually edges higher than the Rockies at 5,959 metres—Canada's tallest summit.",
          },
          recap: {
            expression: 'determined',
            text: "Last chapter on Canada—Hans Island border, syrup trees, and Churchill bears!",
          },
        },
      },
      didYouKnow: {
        intro:
          'Arctic diplomacy, maple sap chemistry, and gravity quirks give Canada charming field notes.',
        items: [
          {
            category: 'Geography',
            title: 'World’s Longest Coastline (243,042 km)',
            detail:
              'Counting over 52,000 Arctic, Atlantic, and Pacific islands along deeply indented fjords, Canada’s coastline spans ~243,042 km—more than twice Indonesia’s.',
          },
          {
            category: 'Geography',
            title: 'Peaceful Border Agreement with Denmark (2022)',
            detail:
              'After nearly fifty years of polite diplomatic disagreement over tiny uninhabited Hans Island between Ellesmere Island and Greenland, Canada and Denmark split the rock cleanly down the middle in 2022—giving Canada a second tiny European land neighbour!',
          },
          {
            category: 'Food',
            title: 'Global Maple Syrup Capital',
            detail:
              'Roughly 70–75% of the world’s pure maple syrup originates in Canada (principally Quebec), boiled down at a ~40:1 ratio of spring tree sap to golden syrup.',
          },
          {
            category: 'Innovation',
            title: 'The Canadarm Robotic Space Heritage',
            detail:
              'Canadian robotics engineers built the iconic Canadarm and Canadarm2 robotic arms that assembled modules aboard the Space Shuttle and International Space Station.',
          },
        ],
        recap: [
          'Including Arctic islands, Canada’s 243,042 km coastline leads the world.',
          'A friendly 2022 treaty dividing Hans Island created a land border between Canada and Greenland (Denmark).',
          'Canada produces over 70% of global pure maple syrup.',
        ],
        krisCommentary: {
          intro: {
            expression: 'happy',
            text: "Ready for one of the friendliest border disputes ever resolved?!",
          },
          discoveriesA: {
            expression: 'surprised',
            text: "For decades Canadian and Danish crews visiting frozen Hans Island used to politely replace each other's flag and leave a complimentary bottle of whisky or schnapps behind—until splitting it 50/50 in 2022!",
          },
          discoveriesB: {
            expression: 'excited',
            text: "And spotting the word CANADA painted cleanly on the ISS Canadarm orbiting Earth? Pretty iconic space engineering.",
          },
          recap: {
            expression: 'proud',
            text: "Canada complete! Tap below to claim your Maple Leaf stamp in MY ATLAS.",
          },
        },
      },
    },
    krisCompletion: {
      expression: 'proud',
      text: "11-point maple leaf, Fundy tides, and 243,042 km of coastline—Canada is stamped in MY ATLAS!",
    },
    sources: [
      { title: 'History of the National Flag of Canada', publisher: 'Government of Canada (Canadian Heritage)', url: 'https://www.canada.ca', year: '2024' },
      { title: 'Statistics Canada — Coastline & Freshwater Area', publisher: 'Natural Resources Canada / StatCan', url: 'https://www.statcan.gc.ca', year: '2023' },
      { title: 'Hans Island Boundary Treaty', publisher: 'Global Affairs Canada', url: 'https://www.international.gc.ca', year: '2022' },
    ],
  },

  br: {
    code: 'br',
    coverageStatus: 'complete',
    chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
    partA: {
      introHook:
        'Covering nearly half of South America, Brazil blends the planet’s largest tropical rainforest, sweeping Cerrado savannas, Pantanal wetlands, and a bold modernist capital built inland.',
      locationExplanation:
        'Occupying central and eastern South America along a 7,491 km Atlantic coastline, Brazil shares borders with every South American country except Chile and Ecuador.',
      nationalHighlight:
        'The starry blue globe on Brazil’s flag accurately plots the Rio de Janeiro night sky as seen on the morning of 15 November 1889.',
      krisA1: {
        expression: 'excited',
        text: "Brazil! Wait until you look closely inside that blue celestial sphere—those aren't scattered decorative stars, it's a mirror-reversed star chart of Rio's morning sky in November 1889!",
      },
      krisA2: {
        expression: 'explaining',
        text: "Check out Brazil's borders: it touches ten neighbours across South America! Only Chile and Ecuador stay clear across the Andes.",
      },
      krisA3: {
        expression: 'happy',
        text: "Brasília sits high inland on the central plateau—purposely designed from scratch in 1960 to pull development away from the coast.",
      },
    },
    chapters: {
      flag: {
        intro:
          'Nicknamed the Auriverde ("Gold and Green"), Brazil’s banner overlays a starry republic globe directly onto the earlier imperial diamond-and-green canvas.',
        adoptedDate: '19 November 1889 (updated star count 11 May 1992 to 27 stars)',
        designerOrOrigin: 'Republican sky sphere conceived by Raimundo Teixeira Mendes, Miguel Lemos, and Manuel Pereira Reis atop Jean-Baptiste Debret’s 1822 green-and-gold base',
        overview:
          'A forest-green field (7:10 ratio) framing a large golden-yellow diamond, centred with a sky-blue disc displaying 27 five-pointed white stars across nine constellations and a white curved band reading "ORDEM E PROGRESSO" ("Order and Progress").',
        symbolsAndColors: [
          {
            name: 'Forest Green & Golden Yellow Diamond',
            hex: '#009C3B',
            proportionNote: 'Emerald green field charged with a bold golden yellow diamond',
            officialMeaning:
              'Historically originated in 1822 as the dynastic houses of Emperor Pedro I (Bragança green) and Empress Maria Leopoldina (Habsburg gold); modern popular civic teaching universally identifies green with Brazil’s forests and yellow with mineral/gold riches.',
          },
          {
            name: 'Celestial Blue Globe & 27 Stars',
            hex: '#002776',
            proportionNote: 'Twenty-seven white stars set inside the deep celestial blue globe',
            officialMeaning:
              'Each star represents one of Brazil’s 26 states plus the Federal District (Brasília), mapped to the exact southern sky over Rio de Janeiro at 8:30 a.m. sidereal time on 15 November 1889 (as viewed looking down from outside the celestial sphere!).',
          },
          {
            name: 'Ordem e Progresso Banner',
            hex: '#FFFFFF',
            proportionNote: 'Curved white ecliptic ribbon',
            officialMeaning:
              'Adapts French philosopher Auguste Comte’s positivist motto ("Love as a principle and order as the basis; progress as the goal").',
          },
        ],
        evolution: [
          {
            era: '1822–1889',
            title: 'Empire of Brazil Banner',
            summary: 'Displayed the imperial crown and coffee-and-tobacco branches crest inside the green and yellow diamond.',
            colors: ['#009C3B', '#FFDF00', '#002776'],
            layout: 'emblem',
          },
          {
            era: '1889–Present',
            title: 'Republic Starry Sphere Flag',
            summary: 'Replaced the royal crest with the 1889 southern sky dome—growing from 21 stars to 27 stars by 1992 as new states formed.',
            colors: ['#009C3B', '#FFDF00', '#002776'],
            layout: 'emblem',
          },
        ],
        recap: [
          'Green and yellow originally represented two royal families in 1822 before symbolising lush forests and mineral wealth.',
          'The 27 stars depict real constellations (like the Southern Cross and Scorpius) mapped to Rio on 15 November 1889.',
          'A sole lone star above the white banner (Spica) stands for Pará state, reaching across the northern Equator.',
        ],
        krisCommentary: {
          intro: {
            expression: 'curious',
            text: "Notice how there's only ONE tiny star sitting ABOVE the white ribbon while 26 cluster below? That lone northern star is Spica, representing Pará—the biggest northern state crossing into the Northern Hemisphere!",
          },
          anatomy: {
            expression: 'explaining',
            text: "And astronomers check that star map strictly: if someone reverses the Southern Cross tilt when printing a flag, vexillologists spot the astronomical bug right away.",
          },
          meanings: {
            expression: 'surprised',
            text: "Pretty wild historical twist too: green and gold started out representing Portuguese and Austrian royal families in 1822, yet Brazilians completely reimagined them into rainforests and golden sunshine!",
          },
          evolution: {
            expression: 'happy',
            text: "Whenever Brazil carved a new state—like Tocantins in 1988—lawmakers updated the flag legislation to tuck another star cleanly onto the globe.",
          },
          recap: {
            expression: 'determined',
            text: "Flag inspected! Next: Indigenous Amazonian networks, independence in 1822, and modern Brazil.",
          },
        },
      },
      history: {
        intro:
          'Distinct across South America as the lone Portuguese-speaking republic, Brazil emerged through Indigenous forest management, colonial plantation slavery, a bloodless royal separation in 1822, and modern democratic rebuilding.',
        ancientRoots:
          'Long before 1500, millions of Indigenous peoples across Tupi, Guarani, and Amazonian societies engineered fertile "terra preta" (black earth) orchard soils along river bluffs and sculpted geometric earthworks across Acre.',
        milestones: [
          {
            period: '1500–1822',
            title: 'Portuguese Colony & Sugar/Gold Cycles',
            summary:
              'Claimed by Pedro Álvares Cabral in 1500, colonial Brazil endured forced enslavement of ~4–5 million Africans across Atlantic plantations before hosting the fleeing Portuguese royal court in Rio de Janeiro (1808).',
          },
          {
            period: '1822 & 1888–1889',
            title: 'Empire, Abolition & Republic',
            summary:
              'Prince Pedro I declared independence on 7 September 1822; Princess Isabel signed the Lei Áurea abolishing slavery in 1888 (the last Americas nation to do so), followed a year later by proclamation of the Republic.',
          },
          {
            period: '1960 & 1964–1985',
            title: 'Brasília Construction & Military Era',
            summary:
              'President Juscelino Kubitschek inaugurated modernist inland capital Brasília in 1960 before a 1964 military coup began two decades of authoritarian rule ending peacefully in 1985.',
            keyFigure: 'Oscar Niemeyer & Lúcio Costa (Brasília architects)',
          },
          {
            period: '1988–Present',
            title: 'Citizen Constitution & Regional Power',
            summary:
              'Brazil’s 1988 Constitution cemented multi-party democracy while the country expanded aerospace, hydro/biofuel clean energy, and agricultural exports.',
          },
        ],
        modernNation:
          'South America’s most populous nation (over 216 million) and a major biodiversity steward, Brazil links Lusophone culture worldwide with vibrant urban life.',
        recap: [
          'Brazil is the only Portuguese-speaking sovereign state in the Americas.',
          'Rio de Janeiro uniquely served as capital of a European empire (Portugal) from 1808 to 1821.',
          'Brasília opened in 1960 as a planned modernist city sculpted by Lúcio Costa and Oscar Niemeyer.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "Ever wonder why Brazil speaks Portuguese while nearly all its ten neighbours speak Spanish? It traces straight back to a 1494 treaty line drawn across the Atlantic!",
          },
          roots: {
            expression: 'surprised',
            text: "Archaeologists flying LiDAR scanners over deforested Amazon ridges keep discovering ancient geometric ditched earthworks—ancient Amazonia held far larger towns than 19th-century explorers believed!",
          },
          timeline: {
            expression: 'curious',
            text: "Also look at 1808: fleeing Napoleon's troops, Portugal's entire royal court sailed to Rio—making Rio de Janeiro briefly the capital of a European empire!",
          },
          modern: {
            expression: 'happy',
            text: "Building Brasília from red savanna soil in just 41 months between 1956 and 1960 shaped an entire generation of modernist architecture.",
          },
          recap: {
            expression: 'proud',
            text: "History chapter ready! Let's trace the Amazon River, Pantanal wetlands, and Iguazu cataracts.",
          },
        },
      },
      country: {
        intro:
          'Unlike Andean neighbours, Brazil contains no young tectonic mountain ranges—instead hosting vast river basins, ancient eroded tablelands, and coastal granite domes.',
        landscapeOverview:
          'The northern half holds the immense flat Amazon Basin—draining ~20% of all river freshwater entering Earth’s oceans—while the central and southern Brazilian Highlands rise across rolling savanna plateaus (Cerrado) and coastal Atlantic escarpments.',
        climateAndEcosystems:
          'Spanning equatorial rainforests, seasonal flooded grasslands in the Pantanal (the world’s largest tropical wetland), arid northeastern Caatinga thorn scrub, and Araucaria pine highlands down south.',
        features: [
          {
            name: 'Amazon River & Rainforest Basin',
            category: 'River',
            coords: [-60.0217, -3.1190],
            metric: '~6,400 km / ~20% global river discharge',
            summary: 'Carries more freshwater volume into the ocean than the next seven largest rivers combined.',
          },
          {
            name: 'Pantanal Wetlands',
            category: 'National Park',
            coords: [-57.0, -17.7],
            metric: '~140,000–195,000 km²',
            summary: 'World’s largest tropical freshwater wetland sanctuary—prime home for jaguars, hyacinth macaws, and giant otters.',
          },
          {
            name: 'Iguazu Falls (Foz do Iguaçu)',
            category: 'Landmark',
            coords: [-54.4367, -25.6953],
            metric: '275 horseshoe cascades (UNESCO)',
            summary: 'Thundering stepped basalt waterfall wall straddling Brazil’s southern border with Argentina.',
          },
        ],
        majorCities: [
          { name: 'Brasília', role: 'Planned Inland Federal Capital', coords: [-47.8825, -15.7942] },
          { name: 'São Paulo', role: 'Americas’ Largest Metro Economy', coords: [-46.6333, -23.5505] },
          { name: 'Rio de Janeiro', role: 'Atlantic Granite-Bay Metropolis', coords: [-43.1729, -22.9068] },
          { name: 'Manaus', role: 'Amazon Meeting-of-Waters Hub', coords: [-60.0217, -3.1190] },
        ],
        recap: [
          'The Amazon discharges roughly one-fifth of all river freshwater entering Earth’s oceans.',
          'Brazil contains six huge terrestrial biomes including Amazonia, Cerrado, Atlantic Forest, and the Pantanal.',
          'Brasília sits ~1,172 m high inland as an airplane-shaped modernist capital.',
        ],
        krisCommentary: {
          intro: {
            expression: 'excited',
            text: "Stand at Manaus right where the dark tea-coloured Rio Negro meets the sandy brown Solimões—the two currents actually flow side by side for kilometres without mixing!",
          },
          landscape: {
            expression: 'explaining',
            text: "Because the Amazon drops barely a few centimetres per kilometre over thousands of miles, giant ocean cargo ships can actually sail all the way inland to Manaus!",
          },
          climate: {
            expression: 'happy',
            text: "Don't miss the Pantanal wetland south of the Amazon—flat seasonal flooding makes spotting wild jaguars along riverbanks way more reliable than inside dense jungle.",
          },
          landmarks: {
            expression: 'curious',
            text: "And check Brasília from an aerial view: Lúcio Costa laid out streets literally resembling an airplane fuselage and swept wings.",
          },
          recap: {
            expression: 'determined',
            text: "One more Brazil stop—flying rivers, sugarcane clean power, and river dolphins!",
          },
        },
      },
      didYouKnow: {
        intro:
          'Rainforest hydrology, renewable grid leadership, and clean engineering highlight Brazil’s facts.',
        items: [
          {
            category: 'Nature',
            title: '"Flying Rivers" Watering South America',
            detail:
              'Billions of Amazon trees transpire massive plumes of water vapour daily—creating atmospheric "flying rivers" blown westward against the Andes and curving south to water crops across central Brazil and Argentina.',
          },
          {
            category: 'Innovation',
            title: 'Over 85% Renewable Electricity Grid',
            detail:
              'Powered predominantly by monumental hydro dams (including Itaipu shared with Paraguay) alongside fast-growing wind and solar arrays, Brazil generates well over 80–89% of its electricity from renewables.',
          },
          {
            category: 'Architecture',
            title: 'Airplane-Shaped Capital Built in 41 Months',
            detail:
              'Inaugurated on 21 April 1960 and inscribed by UNESCO for modernist architecture, Brasília was built across untouched central savanna in under four years.',
          },
          {
            category: 'Geography',
            title: 'Largest Freshwater River Island on Earth (Bananal / Marajó)',
            detail:
              'Sitting right in the Amazon mouth, Marajó Island (~40,100 km²—nearly Switzerland’s size) ranks among the largest fluvial/deltaic islands globally, while Bananal Island inland is the world’s largest surrounded wholly by fresh river arms.',
          },
        ],
        recap: [
          'Amazon evapotranspiration sends moisture-laden "flying rivers" far south across the continent.',
          'Hydro, wind, and solar energy supply over four-fifths of Brazil’s electricity grid.',
          'Marajó at the Amazon mouth covers roughly the land area of Switzerland.',
        ],
        krisCommentary: {
          intro: {
            expression: 'excited',
            text: "Think of the Amazon rainforest not as 'the lungs of the planet', which scientists clarify is mostly balanced locally, but as an incredible planetary WATER PUMP!",
          },
          discoveriesA: {
            expression: 'surprised',
            text: "Trees breathing water vapour high into the air literally create invisible 'flying rivers' feeding rainclouds thousands of miles south!",
          },
          discoveriesB: {
            expression: 'happy',
            text: "And running nearly 90% of a G20 electricity grid on renewable hydro, wind, and solar shows real clean-power scale.",
          },
          recap: {
            expression: 'proud',
            text: "Brasil complete! Confirm below to stamp your MY ATLAS passport.",
          },
        },
      },
    },
    krisCompletion: {
      expression: 'proud',
      text: "1889 star globe, flying rivers, and Brasília—Brazil is officially stamped in MY ATLAS!",
    },
    sources: [
      { title: 'Constituição & National Symbols (Law No. 5,700)', publisher: 'Presidência da República do Brasil', url: 'https://www.gov.br', year: '2024' },
      { title: 'Brasília, Iguaçu & Pantanal Conservation Area', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org', year: '2024' },
      { title: 'IBGE Brazil Census & Electricity Balance', publisher: 'IBGE / Empresa de Pesquisa Energética', url: 'https://www.ibge.gov.br', year: '2023' },
    ],
  },

  pe: {
    code: 'pe',
    coverageStatus: 'complete',
    chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
    partA: {
      introHook:
        'Climbing from fog-shrouded Pacific deserts over 6,000-metre snow-capped Andes down into lush Amazonian headwaters, Peru preserved the heartland of the Inca Empire.',
      locationExplanation:
        'Lying on western South America along the Pacific Ocean, Peru borders Ecuador, Colombia, Brazil, Bolivia, and Chile—bisected vertically by the soaring Andean cordillera.',
      nationalHighlight:
        'Peru’s highlands gave the world domesticated potatoes—preserving more than 3,000 native heirloom potato varieties across Andean terraces today.',
      krisA1: {
        expression: 'friendly',
        text: "Welcome to Peru! Clean vertical red-white-red bands on civil flags—inspired reportedly by pink-and-white Andean flamingos spotted by liberator José de San Martín in 1820!",
      },
      krisA2: {
        expression: 'explaining',
        text: "Look at the dramatic three-strip profile on the map: bone-dry Pacific coast where Lima sits, sky-high Andes up the centre, and vast eastern Amazon forest covering nearly 60% of Peru!",
      },
      krisA3: {
        expression: 'happy',
        text: "Spanish alongside Quechua and Aymara reflects ancient Andean communities still thriving high in Cusco and Lake Titicaca.",
      },
    },
    chapters: {
      flag: {
        intro:
          'One of South America’s earliest republican flags, Peru’s crisp red-white-red triband first took shape during independence campaigns led by General José de San Martín in 1820–1825.',
        adoptedDate: '25 February 1825 (civil flag; original design 1820)',
        designerOrOrigin: 'Initial 1820 concept by General José de San Martín; current vertical triband set by Congress in 1825',
        overview:
          'Three equal vertical bands—crimson red, white, crimson red—in 2:3 proportion (state government ensigns add the national coat of arms bearing vicuña, cinchona tree, and golden cornucopia).',
        symbolsAndColors: [
          {
            name: 'Vertical Crimson Red Bands',
            hex: '#D91023',
            proportionNote: 'Left hoist and right fly thirds',
            officialMeaning:
              'Associated historically with San Martín’s sighting of bright red-and-white parihuana flamingos at Paracas Bay in 1820 and officially interpreted as bloodshed in the struggle for freedom (paired also with ancient Inca imperial crimson tassels).',
          },
          {
            name: 'White Centre Band',
            hex: '#FFFFFF',
            proportionNote: 'Central third (plain on civil flag; carries crest on state flag)',
            officialMeaning:
              'Symbolises peace, justice, and freedom. When used on state/government buildings, it features the Coat of Arms portraying a vicuña (fauna), cinchona tree (flora/quinine medicine), and coin-filled cornucopia (mineral wealth).',
          },
        ],
        evolution: [
          {
            era: '1820–1822',
            title: 'San Martín Diagonal Cross Flag',
            summary: 'Featured four diagonal red and white triangles with a laurelled sun emblem at centre.',
            colors: ['#D91023', '#FFFFFF'],
            layout: 'emblem',
          },
          {
            era: '1825–Present',
            title: 'Vertical Red-White-Red Triband',
            summary: 'Settled on crisp upright red-white-red verticals for clear visual recognition on ships and buildings.',
            colors: ['#D91023', '#FFFFFF', '#D91023'],
            layout: 'vertical',
          },
        ],
        recap: [
          'The colours red and white were famously inspired in 1820 by Andean parihuana flamingos at Paracas Bay.',
          'Simón Bolívar and the Peruvian Congress fixed the upright vertical stripes in February 1825.',
          'The state emblem honours Peru’s natural gifts: vicuña wool, fever-treating cinchona bark, and minerals.',
        ],
        krisCommentary: {
          intro: {
            expression: 'happy',
            text: "A flock of pink-and-white flamingos rising above Paracas Bay inspiring a national flag! Few countries have such a poetic origin story.",
          },
          anatomy: {
            expression: 'explaining',
            text: "Notice an easy comparison: Canada has red-white-red with a maple leaf and a wide white square, while Peru uses equal thirds without a leaf!",
          },
          meanings: {
            expression: 'curious',
            text: "Look inside the state coat of arms if you spot it on Peruvian embassies—that green tree is the native Cinchona tree, whose bark gave humanity quinine against malaria!",
          },
          evolution: {
            expression: 'explaining',
            text: "Switching from tricky diagonal triangles in 1820 to clean vertical thirds in 1825 made flags way easier for tailors to stitch sharply.",
          },
          recap: {
            expression: 'determined',
            text: "Flag inspected! Next up: Caral's ancient pyramids, Inca stone engineering, and Cusco.",
          },
        },
      },
      history: {
        intro:
          'Long before the Inca Empire linked 40,000 km of Andean stone roads, Peru nurtured the oldest known urban civilisation in all of the Americas.',
        ancientRoots:
          'Around 3000–1800 BCE—contemporary with Egypt’s Old Kingdom pyramids—the Caral–Supe civilisation raised sunken circular plazas and stone platform mounds north of Lima. Later Chavín, Moche goldsmiths, Nasca geoglyph makers, and Tiwanaku–Wari builders paved the cultural road to Cusco.',
        milestones: [
          {
            period: '1438–1532',
            title: 'Tawantinsuyu (The Inca Empire)',
            summary:
              'From Cusco, Inca emperors such as Pachacuti unified the Andes from Colombia to Chile—building earthquake-resistant mortarless stonework, freeze-dried chuño storehouses, and quipu knotted-cord records.',
            keyFigure: 'Emperor Pachacuti',
          },
          {
            period: '1532–1821',
            title: 'Spanish Conquest & Viceroyalty of Peru',
            summary:
              'Francisco Pizarro’s forces exploited Inca civil strife in 1532, establishing Lima as Spanish South America’s silver-rich viceregal capital—though Túpac Amaru II led fierce 1780 anti-colonial rebellions.',
          },
          {
            period: '1821–1824',
            title: 'Liberation by San Martín & Bolívar',
            summary:
              'José de San Martín declared Peruvian independence in Lima in 1821, sealed decisively on high Andean battlefields at Junín and Ayacucho in 1824 under Simón Bolívar and Antonio José de Sucre.',
          },
          {
            period: '20th Century–Present',
            title: 'Modern Andean Republic & Culinary Renaissance',
            summary:
              'Navigating coastal-highland inequality and recovering stability after late-century internal conflict, modern Peru thrives as a major copper/mineral producer, ecological destination, and global culinary leader.',
          },
        ],
        modernNation:
          'Today Peru is a unitary constitutional republic preserving extraordinary biodiversity alongside living Quechua and Aymara highland traditions.',
        recap: [
          'Caral (c. 3000 BCE) represents the oldest confirmed complex urban civilisation in the Americas.',
          'The Inca Empire mastered earthquake-resilient interlocking stone masonry without iron tools or mortar.',
          'Lima served as the Spanish Crown’s principal South American viceregal centre until 1821–1824.',
        ],
        krisCommentary: {
          intro: {
            expression: 'surprised',
            text: "Hold on—Caral just north of Lima was raising monumental stone plazas way back around 3000 BCE—at the exact same time Egyptians were planning pyramids!",
          },
          roots: {
            expression: 'curious',
            text: "Without written books, Inca administrators tracked censuses, taxes, and calendars across four mountain provinces on coloured knotted strings called 'quipus.'",
          },
          timeline: {
            expression: 'explaining',
            text: "And look closely at Cusco's Inca stone walls: when violent earthquakes crumbled tall Spanish colonial buildings right on top, the jigsaw-fitted dry Inca bases didn't budge a millimetre!",
          },
          modern: {
            expression: 'happy',
            text: "Today chefs worldwide look to Lima as a culinary pioneer celebrating native roots mixed with Japanese, Chinese, and Spanish traditions.",
          },
          recap: {
            expression: 'proud',
            text: "History reviewed! Next let's step across desert dunes, cloud forests, and the highest lake on Earth.",
          },
        },
      },
      country: {
        intro:
          'Peru divides starkly into three parallel vertical worlds—La Costa (desert coast), La Sierra (the soaring Andes), and La Selva (Amazonian jungle covering 60% of the nation).',
        landscapeOverview:
          'Cold Humboldt ocean currents keep the Pacific coast remarkably bone-dry despite mild clouds, rising quickly up snow-dusted Cordillera Blanca summits past 6,700 metres before plunging down warm Amazon headwaters where the Amazon River officially forms near Iquitos.',
        climateAndEcosystems:
          'Because Peru spans equatorial jungle, icy glaciers, and barren coastal dunes within 300 km east-west, it sustains 84 of the world’s 117 recognised Holdridge life zones—ranking among the most megadiverse nations on Earth.',
        features: [
          {
            name: 'Machu Picchu Citadel',
            category: 'Landmark',
            coords: [-72.5450, -13.1631],
            metric: '2,430 m cloud ridge (UNESCO)',
            summary: '15th-century royal Inca citadel terraced dramatically above the roaring Urubamba River canyon.',
          },
          {
            name: 'Lake Titicaca',
            category: 'Lake',
            coords: [-69.33, -15.84],
            metric: '3,812 m above sea level',
            summary: 'World’s highest navigable large freshwater lake, shared across the Altiplano plateau with Bolivia.',
          },
          {
            name: 'Huascarán (Cordillera Blanca)',
            category: 'Mountain',
            coords: [-77.6042, -9.1222],
            metric: '6,768 m (Peru’s highest peak)',
            summary: 'Tropical glaciated mountain crown inside Huascarán National Park.',
          },
        ],
        majorCities: [
          { name: 'Lima', role: 'National Capital (Coastal Oasis)', coords: [-77.0428, -12.0464] },
          { name: 'Cusco', role: 'Historic Inca Capital (3,399 m)', coords: [-71.9675, -13.5319] },
          { name: 'Arequipa', role: 'Volcanic "White City"', coords: [-71.5375, -16.4090] },
        ],
        recap: [
          'Three distinct north-south belts—Costa (desert), Sierra (Andes), and Selva (Amazon)—define Peru.',
          'Nearly 60% of Peru’s territory actually lies inside the Amazon Basin jungle.',
          'Lake Titicaca (3,812 m) is the highest commercially navigable lake in the world.',
        ],
        krisCommentary: {
          intro: {
            expression: 'curious',
            text: "Ask most people what landscape covers most of Peru and they picture rocky mountains—but nearly SIXTY PERCENT of Peru is deep green Amazon rainforest!",
          },
          landscape: {
            expression: 'explaining',
            text: "Look at Lima right on the ocean: because cold Antarctic water sweeps up the Pacific coast, coastal moisture condenses into grey coastal fog ('garúa') rather than falling as rain—making Lima one of the driest capitals on Earth!",
          },
          climate: {
            expression: 'happy',
            text: "Up on Lake Titicaca at 3,812 metres, the Uros community famously weave whole floating islands and boats out of lakeside totora reeds.",
          },
          landmarks: {
            expression: 'excited',
            text: "At Machu Picchu, Inca architects buried over half the structural mass underground in multi-layered stone gravel drainage so heavy mountain rains never washed terraces down the cliff!",
          },
          recap: {
            expression: 'determined',
            text: "Last chapter on Peru coming up—3,000 potatoes, Nasca desert lines, and Amazon headwaters!",
          },
        },
      },
      didYouKnow: {
        intro:
          'Crop domestication, giant desert lines, and deep canyons round out Peru’s surprises.',
        items: [
          {
            category: 'Food',
            title: 'More Than 3,000 Native Potato Varieties',
            detail:
              'Domesticated high in the Lake Titicaca basin roughly 7,000–10,000 years ago, Peru preserves thousands of purple, yellow, red, and black potato cultivars managed by Andean farming communities.',
          },
          {
            category: 'Architecture',
            title: 'The Mysterious Nasca Lines',
            detail:
              'Etched into arid southern desert pavement between ~500 BCE and 500 CE by scraping dark iron-rich pebbles away to expose pale clay below, colossal hummingbirds, monkeys, and geometric lines span kilometres—preserved by virtually zero rain.',
          },
          {
            category: 'Geography',
            title: 'Canyons Deeper Than the Grand Canyon',
            detail:
              'Carved by rivers slicing down to the Pacific, Peru’s Cotahuasi (~3,535 m deep) and Colca (~3,270 m deep) canyons plunge roughly twice as deep as Arizona’s Grand Canyon.',
          },
          {
            category: 'Nature',
            title: 'Source Streams of the Amazon River',
            detail:
              'Snowmelt tumbling off remote Andean ridges in southern Peru forms the Apurímac–Ucayali headwaters that join the Marañón near Iquitos to become the mainstem Amazon River.',
          },
        ],
        recap: [
          'Andean farmers originally domesticated the potato millennia ago.',
          'Cotahuasi and Colca canyons plunge roughly twice as deep as the Grand Canyon.',
          'The Amazon River begins high inside Peruvian Andean headwaters before flowing east across Brazil.',
        ],
        krisCommentary: {
          intro: {
            expression: 'happy',
            text: "Potatoes, giant desert drawings visible only from the sky, and roaring condor canyons—let's finish Peru cleanly!",
          },
          discoveriesA: {
            expression: 'surprised',
            text: "Wait until you think about Cotahuasi Canyon—over 3,500 metres straight from canyon rim down to the river! Watching wild Andean condors ride morning thermals inside Colca is unforgettable.",
          },
          discoveriesB: {
            expression: 'curious',
            text: "And the Nasca desert is so windless and dry that lines scraped lightly into pebbles two thousand years ago stayed crisp without washing away!",
          },
          recap: {
            expression: 'proud',
            text: "Peru complete! Tap below to claim your MY ATLAS passport stamp.",
          },
        },
      },
    },
    krisCompletion: {
      expression: 'proud',
      text: "Machu Picchu drainage, 3,000 potato varieties, and Titicaca—Peru is stamped in MY ATLAS!",
    },
    sources: [
      { title: 'Historic Sanctuary of Machu Picchu, Caral & Nasca Lines', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org', year: '2024' },
      { title: 'International Potato Center (CIP) — Andean Germplasm', publisher: 'CIP Peru', url: 'https://cipotato.org', year: '2024' },
      { title: 'INEI Peru Population & Geography Profile', publisher: 'INEI / World Bank', url: 'https://www.inei.gob.pe', year: '2023' },
    ],
  },
  ...AMERICAS_NORTH_EXPANSION,
  ...AMERICAS_SOUTH_EXPANSION,

  ag: ANTIGUA_AND_BARBUDA_DOSSIER,

  bs: BAHAMAS_DOSSIER,

  bb: BARBADOS_DOSSIER,

  bz: BELIZE_DOSSIER,

  dm: DOMINICA_DOSSIER,

  do: DOMINICAN_REPUBLIC_DOSSIER,

  sv: EL_SALVADOR_DOSSIER,

  gd: GRENADA_DOSSIER,

  ht: HAITI_DOSSIER,

  hn: HONDURAS_DOSSIER,

  ni: NICARAGUA_DOSSIER,

  kn: SAINT_KITTS_AND_NEVIS_DOSSIER,

  lc: SAINT_LUCIA_DOSSIER,

  vc: SAINT_VINCENT_AND_THE_GRENADINES_DOSSIER,

  tt: TRINIDAD_AND_TOBAGO_DOSSIER,

  gy: GUYANA_DOSSIER,

  py: PARAGUAY_DOSSIER,

  sr: SURINAME_DOSSIER,

  uy: URUGUAY_DOSSIER,

  ve: VENEZUELA_DOSSIER,
};
