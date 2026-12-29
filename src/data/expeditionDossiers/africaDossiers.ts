import type { CountryExpeditionDossier } from '../../types/expedition';
import { AFRICA_EXPANSION } from './africaExpansion';
import { ALGERIA_DOSSIER } from './africa/dz';
import { ANGOLA_DOSSIER } from './africa/ao';
import { BENIN_DOSSIER } from './africa/bj';
import { BOTSWANA_DOSSIER } from './africa/bw';
import { CABO_VERDE_DOSSIER } from './africa/cv';
import { CAMEROON_DOSSIER } from './africa/cm';
import { COTE_DIVOIRE_DOSSIER } from './africa/ci';
import { DRC_DOSSIER } from './africa/cd';
import { DJIBOUTI_DOSSIER } from './africa/dj';
import { GABON_DOSSIER } from './africa/ga';
import { LESOTHO_DOSSIER } from './africa/ls';
import { MALI_DOSSIER } from './africa/ml';
import { MAURITANIA_DOSSIER } from './africa/mr';
import { MAURITIUS_DOSSIER } from './africa/mu';
import { MOZAMBIQUE_DOSSIER } from './africa/mz';
import { RWANDA_DOSSIER } from './africa/rw';
import { SAO_TOME_AND_PRINCIPE_DOSSIER } from './africa/st';
import { SEYCHELLES_DOSSIER } from './africa/sc';
import { SIERRA_LEONE_DOSSIER } from './africa/sl';
import { TOGO_DOSSIER } from './africa/tg';
import { TUNISIA_DOSSIER } from './africa/tn';
import { UGANDA_DOSSIER } from './africa/ug';
import { ZAMBIA_DOSSIER } from './africa/zm';

import { BURKINA_FASO_DOSSIER } from './africa/bf';
import { BURUNDI_DOSSIER } from './africa/bi';
import { CAR_DOSSIER } from './africa/cf';
import { CHAD_DOSSIER } from './africa/td';
import { COMOROS_DOSSIER } from './africa/km';
import { REPUBLIC_OF_CONGO_DOSSIER } from './africa/cg';
import { EQUATORIAL_GUINEA_DOSSIER } from './africa/gq';
import { ERITREA_DOSSIER } from './africa/er';
import { ESWATINI_DOSSIER } from './africa/sz';
import { GAMBIA_DOSSIER } from './africa/gm';
import { GUINEA_DOSSIER } from './africa/gn';
import { GUINEA_BISSAU_DOSSIER } from './africa/gw';
import { LIBERIA_DOSSIER } from './africa/lr';
import { LIBYA_DOSSIER } from './africa/ly';
import { MALAWI_DOSSIER } from './africa/mw';
import { NIGER_DOSSIER } from './africa/ne';
import { SOMALIA_DOSSIER } from './africa/so';
import { SOUTH_SUDAN_DOSSIER } from './africa/ss';
import { SUDAN_DOSSIER } from './africa/sd';
import { ZIMBABWE_DOSSIER } from './africa/zw';
export const AFRICA_DOSSIERS: Record<string, CountryExpeditionDossier> = {
  eg: {
    code: 'eg',
    coverageStatus: 'complete',
    chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
    partA: {
      introHook:
        'A transcontinental bridge linking northeastern Africa and Asia across the Sinai Peninsula, Egypt’s modern cities and ancient monuments cling closely to the green ribbon of the River Nile.',
      locationExplanation:
        'Bounded north by the Mediterranean Sea and east by the Red Sea, Egypt shares land borders with Libya, Sudan, and Israel/Gaza Strip, linked across the Suez Canal shipping lane.',
      nationalHighlight:
        'Roughly 95% of Egypt’s 112 million residents live along the narrow Nile valley and delta—barely 4% of the nation’s land area.',
      krisA1: {
        expression: 'friendly',
        text: "Welcome to Egypt! Notice the golden Eagle of Saladin perched squarely in the middle of the white band—this classic tricolour inspired several neighbouring Arab nations' flags.",
      },
      krisA2: {
        expression: 'explaining',
        text: "Look at the map from Cairo northward: the Nile spreads out like an upside-down lotus fan right into the Mediterranean Sea, while Sinai connects Africa to Asia.",
      },
      krisA3: {
        expression: 'surprised',
        text: "Think about how concentrated life is here: more than 100 million people live along one river corridor slicing through desert!",
      },
    },
    chapters: {
      flag: {
        intro:
          'Egypt’s modern red, white, and black horizontal banner traces directly to the 1952 Egyptian Revolution and became the template for the Arab Liberation Flag.',
        adoptedDate: '4 October 1984 (tricolour format dating to 1958 United Arab Republic)',
        designerOrOrigin: 'Originating with the 1952 Free Officers Liberation Banner; golden Eagle of Saladin added in 1984',
        overview:
          'Three equal horizontal stripes—red, white, black—in 2:3 proportion, charged at the centre with the golden Eagle of Saladin supporting a shield reading "Jumhuriyat Misr al-Arabiyya" (Arab Republic of Egypt) in Kufic Arabic script.',
        symbolsAndColors: [
          {
            name: 'Red Band',
            hex: '#CE1126',
            proportionNote: 'Top horizontal third',
            officialMeaning:
              'Represents the period before and during the 1952 Revolution, struggle for independence, and sacrifice.',
          },
          {
            name: 'White Band & Eagle of Saladin',
            hex: '#FFFFFF',
            proportionNote: 'Centre third bearing the golden eagle emblem',
            officialMeaning:
              'White symbolises the bloodless promise of the 1952 Revolution and peace; the golden Eagle (adopted widely in Arab heraldry and traditionally linked to 12th-century ruler Saladin’s Cairo Citadel relief) represents strength and sovereignty.',
          },
          {
            name: 'Black Band',
            hex: '#000000',
            proportionNote: 'Bottom horizontal third',
            officialMeaning:
              'Represents the end of colonial and monarchical oppression.',
          },
        ],
        evolution: [
          {
            era: '1922–1958',
            title: 'Kingdom Green Crescent & Three Stars',
            summary: 'Featured a white crescent and three white stars on green representing Egypt, Nubia, and Sudan (or major communities).',
            colors: ['#007A3D', '#FFFFFF'],
            layout: 'emblem',
          },
          {
            era: '1958–1984',
            title: 'United Arab Republic & Federation Banners',
            summary: 'Shifted to the red-white-black Liberation tricolour bearing twin green stars (1958–71) and later the Hawk of Quraish.',
            colors: ['#CE1126', '#FFFFFF', '#000000'],
            layout: 'horizontal',
          },
          {
            era: '1984–Present',
            title: 'Arab Republic Golden Eagle Standard',
            summary: 'Placed the golden Eagle of Saladin in the white band in October 1984.',
            colors: ['#CE1126', '#FFFFFF', '#000000'],
            layout: 'emblem',
          },
        ],
        recap: [
          'The 1952 Egyptian Liberation stripes became the model for Iraqi, Syrian, and Yemeni tricolours.',
          'The central golden Eagle of Saladin bears Egypt’s Arabic name beneath its talons.',
          'Prior to 1958, modern Egypt flew a green flag with a crescent and three stars.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "Notice how red, white, and black appear across several Middle Eastern flags? Egypt's 1952 Arab Liberation banner kicked off that entire visual family!",
          },
          anatomy: {
            expression: 'curious',
            text: "Look closely right beneath the golden eagle's claws—that tiny ribbon isn't blank decoration; it actually spells out 'Arab Republic of Egypt' in geometric Kufic calligraphy.",
          },
          meanings: {
            expression: 'explaining',
            text: "Why the Eagle of Saladin? Historians trace the emblem to an ancient sandstone eagle carving mounted on Saladin's 12th-century Cairo Citadel wall.",
          },
          evolution: {
            expression: 'happy',
            text: "Going from green-and-crescent in 1922 to the red-white-black Liberation tricolour marked Egypt's shift from kingdom to republic.",
          },
          recap: {
            expression: 'determined',
            text: "Ready for Chapter 02? Pharaohs, Alexandria scholars, and building the Suez Canal.",
          },
        },
      },
      history: {
        intro:
          'Egypt’s documented political history stretches back over 5,000 years from the unification of Upper and Lower Egypt through Roman, Arab-Islamic, Ottoman, and modern republican eras.',
        ancientRoots:
          'Around 3100 BCE, early rulers (traditionally Narmer) united the Nile valley, launching three millennia of Old, Middle, and New Kingdom dynasties that erected Giza’s pyramids, carved hieroglyphic temple libraries, and invented 365-day solar calendars.',
        milestones: [
          {
            period: 'c. 2560 BCE & 1300s BCE',
            title: 'Old Kingdom Pyramids & New Kingdom Empire',
            summary:
              'Khufu’s Great Pyramid rose at Giza; centuries later rulers such as Hatshepsut, Thutmose III, and Ramesses II expanded Nubian and Levantine diplomacy.',
          },
          {
            period: '332 BCE–641 CE',
            title: 'Ptolemaic Alexandria & Roman Province',
            summary:
              'Founded by Alexander the Great, Alexandria became the ancient Mediterranean’s scholarship hub with its Great Library and Pharos Lighthouse before Rome annexed Egypt under Augustus.',
          },
          {
            period: '641–1800s',
            title: 'Islamic Cairo & Suez Construction',
            summary:
              'After 641 CE Egypt grew into a centre of Arabic learning (including Al-Azhar University, founded 970 CE). Under Muhammad Ali Pasha’s 19th-century dynasty, the Suez Canal opened in 1869.',
          },
          {
            period: '1952–Present',
            title: 'Republic & Modern State',
            summary:
              'British influence ended following the 1952 Revolution and 1956 Suez Crisis; nationalisation of the Suez Canal and the Aswan High Dam (completed 1970) transformed water and power supply.',
          },
        ],
        modernNation:
          'Today Egypt serves as a cultural crossroads of Africa and the Arab world, anchoring vital global maritime trade along the Suez Canal.',
        recap: [
          'Upper and Lower Egypt united around 3100 BCE along the Nile corridor.',
          'Founded in 970 CE in Cairo, Al-Azhar ranks among the oldest continuously running universities globally.',
          'Opening in 1869, the Suez Canal connected the Mediterranean and Red Seas directly.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "Remember a cool sense-of-scale fact: Cleopatra lived closer in time to landing on the Moon than to the construction of the Great Pyramid of Giza!",
          },
          roots: {
            expression: 'surprised',
            text: "Twenty-five hundred years separated Giza's pyramids from Roman Alexandria—ancient Egypt itself had ancient ruins tourists visited in antiquity!",
          },
          timeline: {
            expression: 'curious',
            text: "Notice 1869: opening the Suez Canal instantly cut weeks off sea voyages between Europe and Asia without rounding southern Africa.",
          },
          modern: {
            expression: 'happy',
            text: "Building the Aswan High Dam in 1970 tamed devastating annual Nile floods while storing Lake Nasser water for dry years.",
          },
          recap: {
            expression: 'proud',
            text: "History complete! Let's examine how the Nile literally created Egypt's farmland out of sand.",
          },
        },
      },
      country: {
        intro:
          'Greek historian Herodotus famously called Egypt "the gift of the Nile"—without that single northward-flowing river, almost the entire country would remain Saharan stone and sand.',
        landscapeOverview:
          'Egypt encompasses four stark regions: the Western Desert (part of the Sahara, punctuated by emerald oases and the deep Qattara Depression), the rugged Eastern Desert mountains rising beside the Red Sea, the triangular Sinai Peninsula, and the lush Nile corridor.',
        climateAndEcosystems:
          'Among the driest countries on Earth—Cairo averages barely 25 millimetres of rain per year—Egypt relies on distant Ethiopian highland rains feeding Lake Nasser, plus coral-rich reefs teeming along the Red Sea coast.',
        features: [
          {
            name: 'The Nile River & Delta',
            category: 'River',
            coords: [31.1, 30.8],
            metric: '~1,500 km inside Egypt',
            summary: 'Flows north from Sudan past Aswan and Luxor before fanning into a 240 km Mediterranean agricultural delta.',
          },
          {
            name: 'Suez Canal',
            category: 'Landmark',
            coords: [32.34, 30.58],
            metric: '193 km sea-level waterway',
            summary: 'Connects Port Said on the Mediterranean directly to Suez on the Red Sea.',
          },
          {
            name: 'Sinai Peninsula & Mount Catherine',
            category: 'Mountain',
            coords: [33.9549, 28.5092],
            metric: '2,629 m (Egypt’s highest peak)',
            summary: 'Granite desert triangle linking African Egypt across the Gulf of Suez into Western Asia.',
          },
        ],
        majorCities: [
          { name: 'Cairo', role: 'National Capital', coords: [31.2357, 30.0444] },
          { name: 'Alexandria', role: 'Historic Mediterranean Port', coords: [29.9187, 31.2001] },
          { name: 'Luxor', role: 'Ancient Thebes Valley Hub', coords: [32.6396, 25.6872] },
        ],
        recap: [
          'The Nile flows SOUTH to NORTH—explaining why "Upper Egypt" sits further south toward Sudan and "Lower Egypt" sits north at the delta!',
          'Sinai makes Egypt a transcontinental country spanning Africa and Asia.',
          'The 193 km Suez Canal carries ~12% of global seaborne trade.',
        ],
        krisCommentary: {
          intro: {
            expression: 'curious',
            text: "Careful with directions in Egypt: 'Upper Egypt' is in the SOUTH and 'Lower Egypt' is in the NORTH!",
          },
          landscape: {
            expression: 'explaining',
            text: "Why? Because the Nile flows downhill northward toward the Mediterranean—so southern Egypt sits at higher elevation upstream!",
          },
          climate: {
            expression: 'surprised',
            text: "Twenty-five millimetres of rain a year in Cairo—some suburbs go entire summers without seeing a single raindrop.",
          },
          landmarks: {
            expression: 'happy',
            text: "And Sinai's Red Sea shoreline hosts vibrant coral reefs right against orange granite mountains.",
          },
          recap: {
            expression: 'determined',
            text: "Last chapter on Egypt coming up—only surviving Ancient Wonder and solar alignments!",
          },
        },
      },
      didYouKnow: {
        intro:
          'Ancient surveying precision, desert fossils, and living linguistic clues round out Egypt’s highlights.',
        items: [
          {
            category: 'Architecture',
            title: 'Last Surviving Ancient Wonder of the World',
            detail:
              'Built around 2560 BCE, the Great Pyramid of Giza (~138.5 m today; originally ~146.6 m) held the title of tallest human-made structure on Earth for more than 3,800 years until Lincoln Cathedral’s spire.',
          },
          {
            category: 'Innovation',
            title: '365-Day Civil Calendar Pioneers',
            detail:
              'Ancient Egyptian astronomers tracked the annual heliacal rising of Sirius right before Nile floods to divide the year into 12 thirty-day months plus five festival days.',
          },
          {
            category: 'Nature',
            title: 'Wadi Al-Hitan ("Valley of the Whales")',
            detail:
              'In Egypt’s Western Desert, a UNESCO paleontological site preserves 40-million-year-old fossilised skeletons of early whales—complete with vestigial hind legs from when Egypt sat beneath an ancient sea!',
          },
          {
            category: 'Culture',
            title: 'Living Echoes of Ancient Language',
            detail:
              'Modern Coptic, still chanted as the liturgical language of Egypt’s Coptic Christian Church, descends directly from the final spoken stage of Ancient Egyptian.',
          },
        ],
        recap: [
          'The Great Pyramid of Giza held Earth’s human-made height record for over 3,800 years.',
          'Wadi Al-Hitan fossils prove Egypt’s Sahara once lay beneath a prehistoric ocean.',
          'The Coptic liturgical tongue preserves the direct lineage of Ancient Egyptian.',
        ],
        krisCommentary: {
          intro: {
            expression: 'excited',
            text: "Fossil whales with tiny back legs lying out in the middle of the Sahara Desert? Wait until you read this!",
          },
          discoveriesA: {
            expression: 'surprised',
            text: "Over 3,800 years as the tallest building on the planet—imagine how precise Giza's builders had to be without cranes or steel.",
          },
          discoveriesB: {
            expression: 'curious',
            text: "Seeing 40-million-year-old whale skeletons at Wadi Al-Hitan shows just how dramatically continents and oceans shift over geological time.",
          },
          recap: {
            expression: 'proud',
            text: "Egypt complete! Tap below to stamp the Nile expedition into MY ATLAS.",
          },
        },
      },
    },
    krisCompletion: {
      expression: 'proud',
      text: "Upper Egypt south, Wadi Al-Hitan fossils, and Giza—Egypt is officially stamped in MY ATLAS!",
    },
    sources: [
      { title: 'Wadi Al-Hitan (Whale Valley) & Memphis/Giza', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org', year: '2024' },
      { title: 'Suez Canal Maritime Navigation Stats', publisher: 'Suez Canal Authority', url: 'https://www.suezcanal.gov.eg', year: '2023' },
      { title: 'Egypt Country Overview', publisher: 'World Bank / UN DESA', url: 'https://data.worldbank.org/country/egypt-arab-rep', year: '2023' },
    ],
  },

  ke: {
    code: 'ke',
    coverageStatus: 'complete',
    chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
    partA: {
      introHook:
        'Straddling the Equator along Africa’s eastern coast, Kenya stretches from coral-fringed Indian Ocean beaches up to snow-capped equatorial peaks and the Great Rift Valley.',
      locationExplanation:
        'Situated in Eastern Africa along the Indian Ocean, Kenya shares borders with Ethiopia, South Sudan, Uganda, Tanzania, and Somalia, touching Lake Victoria at its western edge.',
      nationalHighlight:
        'Nairobi holds a rare urban distinction: it is the only national capital bordered directly by an unfenced big-game national park.',
      krisA1: {
        expression: 'excited',
        text: "Kenya! Look at that traditional Maasai shield and crossed spears sitting cleanly across black, red, green, and white bands—an unforgettable heraldic design.",
      },
      krisA2: {
        expression: 'explaining',
        text: "Trace Kenya on the map: the Equator passes nearly straight across its middle, slicing past Mount Kenya's icy summit!",
      },
      krisA3: {
        expression: 'happy',
        text: "Swahili and English connect more than forty vibrant regional languages across Kenya's plateaus and valleys.",
      },
    },
    chapters: {
      flag: {
        intro:
          'Adopted upon independence in December 1963, Kenya’s flag derives from independence-movement colours enhanced with a traditional Maasai warrior shield and twin crossed spears.',
        adoptedDate: '12 December 1963',
        designerOrOrigin: 'Derived from the KANU independence movement banner, adapted by a parliamentary flag committee',
        overview:
          'Three horizontal bands of black, dark red, and green separated by thin white fimbriation stripes (2:3 ratio), with a centred traditional Maasai shield in red, white, and black overlying two crossed white spears.',
        symbolsAndColors: [
          {
            name: 'Black Band',
            hex: '#000000',
            proportionNote: 'Top horizontal third',
            officialMeaning:
              'Represents the people of Kenya.',
          },
          {
            name: 'Red Band',
            hex: '#BB0000',
            proportionNote: 'Middle band framed in white',
            officialMeaning:
              'Symbolises the struggle for freedom and shared humanity.',
          },
          {
            name: 'Green Band & White Stripes',
            hex: '#006600',
            proportionNote: 'Bottom green band with thin white dividing fimbriation',
            officialMeaning:
              'Green represents Kenya’s fertile land and natural resources; white stands for peace and honesty.',
          },
          {
            name: 'Maasai Shield & Crossed Spears',
            hex: '#BB0000',
            proportionNote: 'Central cultural emblem',
            officialMeaning:
              'Signifies readiness to defend freedom and Kenya’s indigenous cultural heritage.',
          },
        ],
        evolution: [
          {
            era: '1950s–1963',
            title: 'KANU Independence Tricolour',
            summary: 'Kenya African National Union flew black, red, and green bands prior to independence.',
            colors: ['#000000', '#BB0000', '#006600'],
            layout: 'horizontal',
          },
          {
            era: '1963–Present',
            title: 'Modern Kenya National Flag',
            summary: 'Added white peace dividers and the central Maasai shield with twin spears on 12 December 1963.',
            colors: ['#000000', '#BB0000', '#006600'],
            layout: 'emblem',
          },
        ],
        recap: [
          'Black, red, and green represent Kenya’s people, freedom struggle, and fertile landscapes.',
          'Thin white stripes added in 1963 denote peace and separate the primary colours cleanly.',
          'The central Maasai shield and twin spears signify defence of liberty.',
        ],
        krisCommentary: {
          intro: {
            expression: 'happy',
            text: "Adding thin white stripes between black, red, and green in 1963 wasn't just peaceful symbolism—graphically, it also makes the dark bands pop cleanly!",
          },
          anatomy: {
            expression: 'explaining',
            text: "Notice how balanced the shield is: symmetric red, black, and white curved markings resting neatly over crossed spears.",
          },
          meanings: {
            expression: 'curious',
            text: "Those black-red-green colours also echoed broader Pan-African solidarity banners across mid-century East Africa.",
          },
          evolution: {
            expression: 'happy',
            text: "Midnight on 12 December 1963 saw this flag raised atop Mount Kenya as well as inside Uhuru Gardens!",
          },
          recap: {
            expression: 'determined',
            text: "Flag inspected! Let's look into the cradle of human prehistory, Swahili coastal towns, and independence.",
          },
        },
      },
      history: {
        intro:
          'Home to some of the world’s earliest human fossil sites and centuries-old Indian Ocean trade ports, Kenya gained independence in 1963 and grew into East Africa’s primary economic hub.',
        ancientRoots:
          'Along Lake Turkana and the East African Rift, paleoanthropologists uncovered million-year-old hominin fossils shedding crucial light on human origins. Later, coastal cities like Lamu and Mombasa thrived as Swahili monsoon trading ports linking East Africa with Arabia, Persia, and India.',
        milestones: [
          {
            period: '12th–16th Century',
            title: 'Swahili Maritime City-States',
            summary:
              'Coral-stone mosques and dhow harbours at Lamu, Malindi, and Mombasa flourished through gold, ivory, mangrove timber, and spice maritime commerce.',
          },
          {
            period: '1895–1920',
            title: 'East Africa Protectorate & Uganda Railway',
            summary:
              'British authorities laid the Mombasa–Kisumu railway across the highlands—founding Nairobi originally as a dusty railway supply depot in 1899.',
          },
          {
            period: '1952–1963',
            title: 'Anti-Colonial Struggle & Independence',
            summary:
              'Following the Mau Mau uprising and constitutional talks, Kenya won independence on 12 December 1963 with Jomo Kenyatta as first Prime Minister and President.',
            keyFigure: 'Jomo Kenyatta & Wangari Maathai (later environmental leader)',
          },
          {
            period: '2010–Present',
            title: 'Constitutional Devolution & Green Innovation',
            summary:
              'Kenya’s 2010 Constitution established 47 devolved county governments, alongside pioneering mobile finance (M-Pesa) and geothermal Rift Valley electricity.',
          },
        ],
        modernNation:
          'Kenya operates today as an East African hub for conservation science, renewable geothermal energy, digital payments, tea and horticulture exports, and diplomacy (hosting UN Environment headquarters in Nairobi).',
        recap: [
          'Lake Turkana preserves vital fossils from early human evolution.',
          'Nairobi originated in 1899 as a mid-route supply yard on the Uganda Railway.',
          'Kenya achieved independence on 12 December 1963 and adopted a devolved 47-county constitution in 2010.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "Think about Lamu's Swahili dhows riding seasonal Indian Ocean monsoon winds northeast to India, then riding the reverse wind home months later!",
          },
          roots: {
            expression: 'surprised',
            text: "In 1899, Nairobi wasn't an ancient fortress—it started out literally as a swampy railway camp halfway between the Mombasa coast and Lake Victoria!",
          },
          timeline: {
            expression: 'explaining',
            text: "Nobel Peace laureate Wangari Maathai also launched Kenya's Green Belt Movement here in 1977—planting over 50 million trees while empowering rural women.",
          },
          modern: {
            expression: 'happy',
            text: "And Nairobi is the ONLY city in the Global South hosting two full UN agency headquarters—UNEP and UN-Habitat.",
          },
          recap: {
            expression: 'proud',
            text: "History wrapped! Wait until we check Kenya's Rift Valley lakes and equatorial snow.",
          },
        },
      },
      country: {
        intro:
          'The Eastern branch of the Great Rift Valley slices dramatically north-to-south across Kenya, creating volcanic highlands, alkaline flamingo lakes, and sweeping wildlife savannas.',
        landscapeOverview:
          'Humid coastal plains rise inland across dry nyika bushland to fertile central volcanic highlands exceeding 1,500 metres, dropped abruptly into the steep trench of the Rift Valley containing Lakes Turkana, Naivasha, and Nakuru.',
        climateAndEcosystems:
          'High elevation gives Nairobi cool spring-like evenings even on the Equator, while northern deserts stay arid and the southwestern Maasai Mara welcomes millions of migrating wildebeest and zebras each dry season.',
        features: [
          {
            name: 'Mount Kenya (Batian Peak)',
            category: 'Mountain',
            coords: [37.3084, -0.1521],
            metric: '5,199 m (Africa’s 2nd tallest)',
            summary: 'Extinct ancient volcano wearing equatorial glaciers barely 16 km south of the Equator.',
          },
          {
            name: 'Great Rift Valley Lakes (Nakuru & Turkana)',
            category: 'Lake',
            coords: [36.08, -0.35],
            metric: 'UNESCO World Heritage System',
            summary: 'Soda-alkaline rift lakes nourishing huge flocks of lesser flamingos and diverse birdlife.',
          },
          {
            name: 'Maasai Mara National Reserve',
            category: 'National Park',
            coords: [35.14, -1.49],
            metric: '1,510 km² savanna',
            summary: 'Northern extension of the Serengeti ecosystem famed for river-crossing seasonal migrations.',
          },
        ],
        majorCities: [
          { name: 'Nairobi', role: 'National Capital (1,795 m elevation)', coords: [36.8219, -1.2921] },
          { name: 'Mombasa', role: 'Historic Island Port', coords: [39.6682, -4.0435] },
          { name: 'Kisumu', role: 'Lake Victoria Inland Port', coords: [34.7617, -0.0917] },
        ],
        recap: [
          'Mount Kenya (5,199 m) carries equatorial glaciers despite sitting virtually on 0° latitude.',
          'The Great Rift Valley cuts a dramatic volcanic trough full of freshwater and soda lakes.',
          'Nairobi sits nearly 1,800 metres high—explaining its cool nights year-round.',
        ],
        krisCommentary: {
          intro: {
            expression: 'excited',
            text: "Snow sitting directly on the Equator! Because Mount Kenya rises past 5,100 metres, alpine frost clings right onto volcanic rock at 0° latitude.",
          },
          landscape: {
            expression: 'explaining',
            text: "Trace that long chain of Rift Valley lakes vertically from Turkana down through Naivasha—geologists say the African plate is slowly stretching apart right beneath them!",
          },
          climate: {
            expression: 'curious',
            text: "And why are soda lakes like Nakuru bright pink sometimes? Alkaline water grows dense blue-green spirulina algae, which feeds thousands of flamingos.",
          },
          landmarks: {
            expression: 'happy',
            text: "Mombasa Old Town rests on a coral island linked by bridges to the mainland.",
          },
          recap: {
            expression: 'determined',
            text: "One final Kenya chapter—runners, geothermal Rift steam, and mobile banking!",
          },
        },
      },
      didYouKnow: {
        intro:
          'Clean Rift Valley energy, high-altitude endurance, and digital leapfrogging showcase modern Kenya.',
        items: [
          {
            category: 'Innovation',
            title: 'World Pioneer in Mobile Money (M-Pesa, 2007)',
            detail:
              'Launched in Kenya in 2007, SMS-based mobile transfer system M-Pesa let millions of citizens without traditional bank accounts pay bills and send money directly via basic phones.',
          },
          {
            category: 'Nature',
            title: 'Capital City with Lions Inside Its Limits',
            detail:
              'Established in 1946 just 7 km south of skyscrapers, Nairobi National Park hosts wild rhinos, giraffes, and lions against a modern skyline backdrop.',
          },
          {
            category: 'Geography',
            title: 'Africa’s Leading Geothermal Power Producer',
            detail:
              'Tapping volcanic steam beneath Rift fields like Olkaria, geothermal plants supply nearly half of Kenya’s national electricity cleanly around the clock.',
          },
          {
            category: 'Tradition',
            title: 'Rift Valley Distance Running Heritage',
            detail:
              'Towns atop the Nandi Hills (~2,000+ m altitude) such as Iten have nurtured a disproportionate share of Olympic and world marathon champions—including Eliud Kipchoge and Faith Kipyegon.',
          },
        ],
        recap: [
          'M-Pesa in Kenya revolutionised branchless mobile finance across East Africa starting in 2007.',
          'Geothermal steam from the Rift Valley supplies close to half of Kenya’s electricity.',
          'Nairobi National Park protects wildlife mere minutes from downtown high-rises.',
        ],
        krisCommentary: {
          intro: {
            expression: 'excited',
            text: "Look how Kenya connects natural Rift steam and clean tech together!",
          },
          discoveriesA: {
            expression: 'surprised',
            text: "Almost half of Kenya's power grid running smoothly off underground Rift Valley volcanoes—most people don't picture Kenya as a clean-energy powerhouse!",
          },
          discoveriesB: {
            expression: 'happy',
            text: "And seeing wild giraffes silhouetted against Nairobi skyscrapers is one of travel's wildest visual contrasts.",
          },
          recap: {
            expression: 'proud',
            text: "Kenya complete! Tap below to stamp that Maasai shield into MY ATLAS.",
          },
        },
      },
    },
    krisCompletion: {
      expression: 'proud',
      text: "Equatorial glaciers, Rift flamingos, and M-Pesa—Kenya is officially stamped in MY ATLAS!",
    },
    sources: [
      { title: 'Kenya Flag & Symbols', publisher: 'National Museums of Kenya / Government of Kenya', url: 'https://www.museums.or.ke', year: '2024' },
      { title: 'Kenya Lake System in the Great Rift Valley', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org', year: '2024' },
      { title: 'Kenya Energy & Economic Indicators', publisher: 'World Bank / EPRA Kenya', url: 'https://data.worldbank.org/country/kenya', year: '2023' },
    ],
  },

  ma: {
    code: 'ma',
    coverageStatus: 'complete',
    chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
    partA: {
      introHook:
        'Facing both the Atlantic Ocean and the Mediterranean Sea across from Spain, Morocco blends Amazigh (Berber), Arab, Andalusian, and Saharan traditions.',
      locationExplanation:
        'Sitting on Africa’s northwestern corner along the narrow 14 km Strait of Gibraltar, Morocco rises from Mediterranean and Atlantic beaches into three parallel Atlas Mountain ranges before opening into the Sahara.',
      nationalHighlight:
        'Fez is home to the University of al-Qarawiyyin, founded in 859 CE by Fatima al-Fihri and recognised by UNESCO as the world’s oldest continuously operating higher-learning institution.',
      krisA1: {
        expression: 'friendly',
        text: "Morocco! Look at that striking deep crimson field carrying a crisp five-pointed green star—often called the Seal of Solomon in Moroccan heraldry.",
      },
      krisA2: {
        expression: 'explaining',
        text: "Look how close Morocco sits to Europe on the map—across the Strait of Gibraltar, Spain lies just fourteen kilometres north!",
      },
      krisA3: {
        expression: 'happy',
        text: "Notice Rabat on the Atlantic coast is the official capital, even though Casablanca, Marrakech, and Fez are equally famous worldwide.",
      },
    },
    chapters: {
      flag: {
        intro:
          'Morocco used plain crimson dynastic banners for over three centuries before adding the interlaced green pentagram in November 1915 to distinguish Moroccan ships at sea.',
        adoptedDate: '17 November 1915 (royal dahir of Sultan Yusef)',
        designerOrOrigin: 'Added under Sultan Yusef’s 1915 decree atop traditional Alaouite red banners',
        overview:
          'A deep red field (2:3 proportion) charged at centre with an interlaced, green-fimbriated five-pointed linear star (pentagram).',
        symbolsAndColors: [
          {
            name: 'Crimson Red Field',
            hex: '#C1272D',
            proportionNote: 'Full 2:3 background',
            officialMeaning:
              'Historically the royal colour of the ruling Alaouite (and earlier Saadian) Sharifian dynasties since the 16th–17th centuries; traditionally represents valour and strength.',
          },
          {
            name: 'Green Interlaced Pentagram',
            hex: '#006233',
            proportionNote: 'Centred interwoven five-pointed star',
            officialMeaning:
              'Green is the traditional colour of Islam and hope; the five-pointed star ("Seal of Solomon" / Suleiman’s Seal) symbolises wisdom, peace, and the five pillars of Islam.',
          },
        ],
        evolution: [
          {
            era: '1666–1915',
            title: 'Plain Crimson Alaouite Banner',
            summary: 'Morocco flew an unadorned crimson standard for nearly 250 years.',
            colors: ['#C1272D'],
            layout: 'solid',
          },
          {
            era: '1915–Present',
            title: 'Crimson with Green Interlaced Star',
            summary: 'Added the green five-pointed star so Moroccan merchant flags stood distinct internationally.',
            colors: ['#C1272D', '#006233'],
            layout: 'emblem',
          },
        ],
        recap: [
          'For roughly 250 years Morocco flew a solid crimson banner.',
          'The green interlaced five-pointed star was added in November 1915.',
          'Notice how the star lines visibly weave over and under one another rather than forming a flat filled polygon.',
        ],
        krisCommentary: {
          intro: {
            expression: 'curious',
            text: "Zoom in on Morocco's green star: it isn't a solid filled triangle star—five dark-outlined ribbons literally braid over and under each other!",
          },
          anatomy: {
            expression: 'explaining',
            text: "And notice Morocco flew plain crimson for two and a half centuries until 1915, when ships needed an emblem that wouldn't blend into plain red maritime signals.",
          },
          meanings: {
            expression: 'happy',
            text: "Red links back to Sharifian heritage while green honours Islamic tradition and wisdom.",
          },
          evolution: {
            expression: 'explaining',
            text: "Since 1915 the design has remained unchanged right into modern constitutional monarchy.",
          },
          recap: {
            expression: 'determined',
            text: "Flag inspected! Next up: Amazigh kingdoms, Al-Qarawiyyin, and Moroccan medinas.",
          },
        },
      },
      history: {
        intro:
          'Never absorbed by the Ottoman Empire, Morocco maintained sovereign Sharifian dynasties across centuries of trans-Saharan, Atlantic, and Mediterranean exchange.',
        ancientRoots:
          'Indigenous Amazigh (Berber) peoples inhabited North Africa millennia before Phoenician ports and the Roman province of Mauretania Tingitana (capital at Volubilis) linked Morocco’s olive oil and grain to Mediterranean commerce.',
        milestones: [
          {
            period: '788 & 859 CE',
            title: 'Idrisid Founding of Fez & Al-Qarawiyyin',
            summary:
              'Idris I founded the first Islamic Moroccan state; decades later Fatima al-Fihri established Al-Qarawiyyin Mosque and learning centre in Fez (859 CE).',
            keyFigure: 'Fatima al-Fihri',
          },
          {
            period: '11th–13th Century',
            title: 'Almoravid & Almohad Empires',
            summary:
              'Originating in Morocco, these Amazigh dynasties founded Marrakech (1070) and ruled territories spanning much of Iberia (al-Andalus) and the Maghreb, patronising scholar Ibn Rushd (Averroes).',
          },
          {
            period: '1666–1956',
            title: 'Alaouite Dynasty & Protectorate Era',
            summary:
              'The Alaouite dynasty stabilised sovereignty (becoming the first nation to recognise US independence in 1777). Divided into French/Spanish protectorates in 1912, Morocco regained full independence in 1956.',
            keyFigure: 'Sultan Mohammed V',
          },
          {
            period: '1999–Present',
            title: 'Modern Constitutional Monarchy & Infrastructure',
            summary:
              'Under 2011 constitutional reforms recognising Amazigh as an official language alongside Arabic, Morocco invested heavily in Atlantic ports (Tanger-Med), solar power, and Africa’s first high-speed rail line.',
          },
        ],
        modernNation:
          'Blending Arabic and Amazigh cultural roots with Mediterranean trade links, Morocco bridges Sub-Saharan Africa and Europe economically and diplomatically.',
        recap: [
          'Fatima al-Fihri founded Al-Qarawiyyin in Fez in 859 CE.',
          'Morocco became the first nation to recognise United States sovereignty in 1777.',
          'Reformed in 2011, the Constitution honours both Arabic and Amazigh as official languages.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "Notice an important historical contrast: almost all of North Africa spent centuries inside the Ottoman Empire, whereas Morocco held onto independent Sharifian dynasties!",
          },
          roots: {
            expression: 'happy',
            text: "And look at Fatima al-Fihri in 859 CE—using her family inheritance in Fez to build Al-Qarawiyyin, attracting scholars like Maimonides and Ibn Khaldun across faiths.",
          },
          timeline: {
            expression: 'surprised',
            text: "Fun diplomatic milestone: in December 1777 Sultan Mohammed III opened Moroccan ports to American ships—making Morocco the VERY FIRST country to recognise the young United States!",
          },
          modern: {
            expression: 'explaining',
            text: "Today Morocco's Al Boraq trains zip between Tangier and Casablanca at 320 km/h—the fastest railway on the entire African continent.",
          },
          recap: {
            expression: 'proud',
            text: "History complete! Let's climb Morocco's snow-dusted Atlas ranges and wind down to Saharan dunes.",
          },
        },
      },
      country: {
        intro:
          'Snowy ski slopes overlooking desert valleys: Morocco’s Atlas Mountains catch moist Atlantic air, watering lush orchards north of the peaks while casting dry Saharan rain shadows south.',
        landscapeOverview:
          'The Rif chain hugs the Mediterranean north coast, while the Middle, High, and Anti-Atlas mountains slice diagonally northeast-to-southwest, crowned by Toubkal before sloping southeast into red stone hammadas and Erg Chebbi dunes.',
        climateAndEcosystems:
          'Coastal plains stay breezy and Mediterranean; inside high mountain cedar forests live endangered Barbary macaques, while deep southern river oases sustain millions of date palms.',
        features: [
          {
            name: 'Jebel Toubkal (High Atlas)',
            category: 'Mountain',
            coords: [-7.9158, 31.0592],
            metric: '4,167 m (North Africa’s highest)',
            summary: 'Granite-and-volcanic summit rising dramatically barely 60 km south of Marrakech.',
          },
          {
            name: 'Strait of Gibraltar Coastline',
            category: 'Coast',
            coords: [-5.5, 35.88],
            metric: '14.3 km to Spain',
            summary: 'Narrow oceanic chokepoint separating Africa and Europe between the Atlantic and Mediterranean.',
          },
          {
            name: 'Aït Benhaddou (Ounila Valley)',
            category: 'Landmark',
            coords: [-7.1319, 31.0472],
            metric: 'UNESCO World Heritage',
            summary: 'Fortified earthen-clay ksar guarding historic trans-Saharan caravan crossings across the High Atlas.',
          },
        ],
        majorCities: [
          { name: 'Rabat', role: 'National Capital', coords: [-6.8498, 34.0209] },
          { name: 'Casablanca', role: 'Largest City & Atlantic Port', coords: [-7.5898, 33.5731] },
          { name: 'Fez', role: 'Medieval Medina & Scholar Centre', coords: [-5.0078, 34.0181] },
          { name: 'Marrakech', role: 'Atlas Foothills Crossroads', coords: [-7.9811, 31.6295] },
        ],
        recap: [
          'The Atlas Mountains block moist Atlantic clouds, separating green Mediterranean plains from dry Sahara.',
          'Jebel Toubkal (4,167 m) is North Africa’s highest mountain.',
          'Rabat is the administrative capital while Casablanca serves as commercial hub.',
        ],
        krisCommentary: {
          intro: {
            expression: 'excited',
            text: "Ever pictured skiing in Africa right above palm trees? Drive one hour south of Marrakech into the High Atlas in January and you'll hit snowfields on Toubkal!",
          },
          landscape: {
            expression: 'explaining',
            text: "Check out the rain-shadow effect on the map: everything northwest of the High Atlas gets winter rain for olives and wheat, while the southeast side turns straight into rocky desert.",
          },
          climate: {
            expression: 'curious',
            text: "And Atlantic coastal waters off Morocco carry cool Canary Current breezes—so Casablanca stays much milder in summer than inland Marrakech.",
          },
          landmarks: {
            expression: 'happy',
            text: "Aït Benhaddou's packed red earth towers have stood along caravan passes for centuries.",
          },
          recap: {
            expression: 'determined',
            text: "One last stop in Morocco: solar mirrors, climbing goats, and the world's oldest university!",
          },
        },
      },
      didYouKnow: {
        intro:
          'Ancient scholarship, renewable desert solar power, and agile goats give Morocco unique claims.',
        items: [
          {
            category: 'Culture',
            title: 'World’s Oldest Continuously Operating University',
            detail:
              'Founded in 859 CE in Fez by Fatima al-Fihri, Al-Qarawiyyin holds recognition from both UNESCO and Guinness World Records as the oldest continually operating degree-granting institution.',
          },
          {
            category: 'Nature',
            title: 'Argan-Tree Climbing Goats of Sous',
            detail:
              'In southwestern Morocco’s semi-arid plains, nimble local goats famously balance high inside thorny argan tree canopies to eat oily argan fruit—found natively almost exclusively in Morocco.',
          },
          {
            category: 'Innovation',
            title: 'Noor Ouarzazate Concentrated Solar Complex',
            detail:
              'Rising out in the sunlit Sahara near Ouarzazate, giant curved mirror arrays focus heat onto molten salt towers—generating clean electricity even hours after sunset.',
          },
          {
            category: 'Architecture',
            title: 'Chefchaouen’s Blue-Washed Medina',
            detail:
              'Nestled in the Rif Mountains, Chefchaouen is renowned globally for narrow stone alleys washed in varied shades of cobalt and powder blue.',
          },
        ],
        recap: [
          'Al-Qarawiyyin (859 CE) in Fez is Earth’s oldest continuously operating university.',
          'Native argan trees grow primarily in southwestern Morocco.',
          'Ouarzazate’s Noor solar complex stores desert heat in molten salts for nighttime power.',
        ],
        krisCommentary: {
          intro: {
            expression: 'happy',
            text: "From a ninth-century library in Fez to Saharan molten-salt solar towers, let's check our final four Morocco stories.",
          },
          discoveriesA: {
            expression: 'surprised',
            text: "Wait until you see photos of Moroccan goats balanced ten feet up in thorny argan branches like furry acrobats!",
          },
          discoveriesB: {
            expression: 'excited',
            text: "And storing desert sunlight inside super-heated molten salt so power keeps flowing after dark in Ouarzazate is brilliant clean engineering.",
          },
          recap: {
            expression: 'proud',
            text: "Morocco complete! Confirm below to add Morocco to your MY ATLAS stamps.",
          },
        },
      },
    },
    krisCompletion: {
      expression: 'proud',
      text: "Al-Qarawiyyin 859 CE, High Atlas peaks, and green star on crimson—Morocco is stamped in MY ATLAS!",
    },
    sources: [
      { title: 'Medina of Fez (Al-Qarawiyyin) & Ksar of Ait-Ben-Haddou', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org', year: '2024' },
      { title: 'Morocco Energy Transition (Noor Complex)', publisher: 'MASEN / World Bank', url: 'https://data.worldbank.org/country/morocco', year: '2023' },
      { title: 'High Commission for Planning Morocco (HCP)', publisher: 'Kingdom of Morocco', url: 'https://www.hcp.ma', year: '2023' },
    ],
  },

  et: {
    code: 'et',
    coverageStatus: 'complete',
    chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
    partA: {
      introHook:
        'Perched atop cool volcanic plateaus in the Horn of Africa, Ethiopia follows its own 13-month calendar, counts hours from dawn, and hosts Africa’s diplomatic capital.',
      locationExplanation:
        'Landlocked in Eastern Africa (Horn of Africa), Ethiopia borders Eritrea, Djibouti, Somalia, Kenya, South Sudan, and Sudan—holding Africa’s second-largest national population.',
      nationalHighlight:
        'Ethiopia is the botanical birthplace of Arabica coffee and never experienced formal long-term European colonial rule.',
      krisA1: {
        expression: 'happy',
        text: "Ethiopia! Those vibrant green, yellow, and red stripes inspired the entire Pan-African colour family—plus a geometric golden star blazing on blue.",
      },
      krisA2: {
        expression: 'explaining',
        text: "Look how elevated Ethiopia's core is on the map—Addis Ababa sits over 2,300 metres high atop cool highlands, feeding the Blue Nile westward into Sudan!",
      },
      krisA3: {
        expression: 'curious',
        text: "Over 126 million people, dozens of languages using Ge'ez script, and a 13-month calendar still ticking on Ethiopian walls.",
      },
    },
    chapters: {
      flag: {
        intro:
          'Used continuously since the late 19th century, Ethiopia’s green, yellow, and red tricolour became the proud inspiration for flags across newly independent African nations in the 1950s–60s.',
        adoptedDate: '6 February 1996 (current emblem specification; tricolour in continuous state use since 1897)',
        designerOrOrigin: 'Formalised under Emperor Menelik II in 1897 from earlier royal pennants; federal emblem added 1996',
        overview:
          'Three equal horizontal stripes—green, yellow, red—in 1:2 proportions with a centred blue disc bearing a radiant golden five-pointed pentagram.',
        symbolsAndColors: [
          {
            name: 'Green, Yellow & Red Tricolour',
            hex: '#078930',
            proportionNote: 'Three equal horizontal stripes in green, yellow, and red',
            officialMeaning:
              'Official constitutional notes tie green to fertile land and work, yellow to peace, hope, and religious/ethnic harmony, and red to strength and sacrifice defending sovereignty.',
          },
          {
            name: 'Blue Disc & Radiant Golden Pentagram',
            hex: '#0F47AF',
            proportionNote: 'Centred federal coat of arms',
            officialMeaning:
              'Blue denotes peace; the five interwoven yellow lines of the star represent equality among Ethiopia’s peoples, genders, and faiths while radiating rays depict a bright future.',
          },
        ],
        evolution: [
          {
            era: '1897–1974',
            title: 'Imperial Lion of Judah Banner',
            summary: 'Bore the green-yellow-red horizontal tricolour charged with a crowned golden lion holding a staff.',
            colors: ['#078930', '#FCDD09', '#DA121A'],
            layout: 'emblem',
          },
          {
            era: '1996–Present',
            title: 'Federal Democratic Tricolour',
            summary: 'Placed the luminous golden pentagram atop an azure blue circle in 1996.',
            colors: ['#078930', '#FCDD09', '#DA121A'],
            layout: 'emblem',
          },
        ],
        recap: [
          'Ethiopia’s green, yellow, and red inspired dozens of Pan-African independence flags (Ghana, Senegal, Mali, Cameroon).',
          'The central blue disc and interwoven golden star signify federal equality and peace.',
          'Ethiopia preserved continuous green-yellow-red tricolour usage since 1897.',
        ],
        krisCommentary: {
          intro: {
            expression: 'excited',
            text: "Whenever you spot green, yellow, and red on flags across Africa—from Ghana to Senegal to Cameroon—you're actually seeing echoes of Ethiopia's 1897 banner!",
          },
          anatomy: {
            expression: 'explaining',
            text: "Notice the flag's 1:2 wide proportions and those thin golden light rays radiating smoothly between the star's five arms.",
          },
          meanings: {
            expression: 'happy',
            text: "Because Ethiopia stayed sovereign through the colonial era, newly freed African nations in the late 1950s looked directly to Addis Ababa's colours as a symbol of independence.",
          },
          evolution: {
            expression: 'curious',
            text: "Before 1974, the Imperial Lion of Judah walked right across the yellow stripe holding a ceremonial banner.",
          },
          recap: {
            expression: 'determined',
            text: "Flag clear! Ready for Aksum stone obelisks, Lalibela rock churches, and the Battle of Adwa?",
          },
        },
      },
      history: {
        intro:
          'Ethiopia preserves one of the world’s earliest Christian kingdoms (Aksum), monumental rock-cut architecture, and unique continuous sovereignty.',
        ancientRoots:
          'Rising from the Sabaean-influenced kingdom of Dʿmt, the Empire of Aksum (c. 1st–8th century CE) minted gold coins, raised towering monolithic granite stelae, adopted Christianity in the 4th century CE, and maintained its own Ge’ez script.',
        milestones: [
          {
            period: '12th–13th Century',
            title: 'Zagwe Dynasty & Lalibela Churches',
            summary:
              'Craftsmen carved eleven monolithic stone churches—including Bete Giyorgis—straight downward out of living red volcanic tuff at Lalibela.',
            keyFigure: 'King Gebre Mesqel Lalibela',
          },
          {
            period: '1896',
            title: 'Victory at the Battle of Adwa',
            summary:
              'Under Emperor Menelik II and Empress Taytu Betul, Ethiopian armies defeated an invading Italian expeditionary force—securing international recognition of Ethiopia’s independence.',
            keyFigure: 'Menelik II & Empress Taytu Betul',
          },
          {
            period: '1935–1941 & 1963',
            title: 'Brief Fascist Occupation & OAU Founding',
            summary:
              'Following five years of Italian Fascist wartime occupation (1936–1941), Emperor Haile Selassie returned and later helped establish the Organisation of African Unity (now African Union) in Addis Ababa in 1963.',
          },
          {
            period: '1991–Present',
            title: 'Federal Republic & Regional Growth',
            summary:
              'After the fall of the 1974–1991 Derg military regime, Ethiopia formed a multi-ethnic federation and grew into one of East Africa’s fastest expanding economies despite regional challenges.',
          },
        ],
        modernNation:
          'Hosting the African Union headquarters in Addis Ababa, Ethiopia serves as a cornerstone of continental diplomacy alongside ambitious hydro, rail, and agricultural investments.',
        recap: [
          'Aksum was an ancient trading power minting gold coinage and using native Ge’ez writing.',
          'Ethiopia remained uncolonised outside a brief WWII wartime occupation (1936–1941), anchored by the 1896 Adwa victory.',
          'Addis Ababa hosts the African Union headquarters.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "Aksum in northern Ethiopia stood alongside Rome, Persia, and China in ancient writings as one of the four great empires of the early Common Era!",
          },
          roots: {
            expression: 'surprised',
            text: "Carving the Lalibela churches didn't stack stone upward—masons chiselled downward straight into solid volcanic bedrock leaving hollow courtyards!",
          },
          timeline: {
            expression: 'determined',
            text: "At Adwa in 1896, Empress Taytu played a decisive strategic role organising logistics and leading troops—an unforgettable victory that echoed worldwide.",
          },
          modern: {
            expression: 'happy',
            text: "In 1963 African leaders naturally chose Addis Ababa to anchor the new Organisation of African Unity.",
          },
          recap: {
            expression: 'proud',
            text: "History chapter checked! Next: the highest highland plateau on the African continent.",
          },
        },
      },
      country: {
        intro:
          'Ethiopia rises like a cool island plateau surrounded by arid Rift lowlands—forming Africa’s main elevated water tower.',
        landscapeOverview:
          'The Rift Valley splits the rugged Ethiopian Highlands into two steep halves, sending the Blue Nile tumbling through gorges from Lake Tana while the jagged Simien Mountains rise past 4,500 metres and the Danakil Depression plunges well below sea level in the northeast.',
        climateAndEcosystems:
          'High elevation cools tropical sun into temperate days around Addis Ababa while creating extraordinary endemism: gelada baboons, Ethiopian wolves, and walia ibex live in alpine Afro-montane moorlands found nowhere else.',
        features: [
          {
            name: 'Simien Mountains (Ras Dashen)',
            category: 'Mountain',
            coords: [38.3725, 13.2353],
            metric: '4,550 m (UNESCO)',
            summary: 'Dramatic jagged escarpments dubbed the "Roof of Africa" sheltering gelada monkeys and Ethiopian wolves.',
          },
          {
            name: 'Lake Tana & Blue Nile Falls',
            category: 'Lake',
            coords: [37.33, 12.0],
            metric: '~3,000 km²',
            summary: 'Highland lake supplying over 80% of the Nile’s seasonal floodwater via the Blue Nile.',
          },
          {
            name: 'Danakil Depression (Dallol)',
            category: 'Desert',
            coords: [40.30, 14.24],
            metric: '-125 m below sea level',
            summary: 'One of the hottest, lowest, and most volcanically active salt flats on Earth.',
          },
        ],
        majorCities: [
          { name: 'Addis Ababa', role: 'National & AU Capital (2,355 m)', coords: [38.7469, 9.0192] },
          { name: 'Dire Dawa', role: 'Eastern Rail & Trade City', coords: [41.8661, 9.5931] },
          { name: 'Bahir Dar', role: 'Lake Tana Highland Port', coords: [37.3908, 11.5742] },
        ],
        recap: [
          'Addis Ababa sits at ~2,355 m elevation, keeping temperatures crisp year-round.',
          'Ethiopia’s highlands supply the lion’s share of the Nile River’s annual water volume via the Blue Nile.',
          'The Danakil Depression sinks over 120 metres below sea level in neon sulphur salt plains.',
        ],
        krisCommentary: {
          intro: {
            expression: 'surprised',
            text: "Think of Ethiopia's temperature range: freeze your fingers at dawn on 4,500 m Simien ridges, then drop into the Danakil salt pans where afternoon air tops 45°C!",
          },
          landscape: {
            expression: 'explaining',
            text: "Notice Lake Tana up northwest? Although the White Nile flows a longer route from Uganda, Ethiopia's seasonal Blue Nile carries far more actual flood volume toward Egypt!",
          },
          climate: {
            expression: 'happy',
            text: "Because highland peaks are isolated like sky islands, animals like the Ethiopian wolf evolved uniquely right on those grassy ridges.",
          },
          landmarks: {
            expression: 'curious',
            text: "Even Addis Ababa sits higher than the top of Mount Kosciuszko in Australia!",
          },
          recap: {
            expression: 'determined',
            text: "Ready for Chapter 04—13 months, sunrise clocks, and wild coffee!",
          },
        },
      },
      didYouKnow: {
        intro:
          'Botany, unique timekeeping, and prehistoric heritage make Ethiopia genuinely one of a kind.',
        items: [
          {
            category: 'Tradition',
            title: '13 Months of Sunshine (Ge’ez Calendar)',
            detail:
              'Ethiopia’s official civil calendar contains 12 thirty-day months plus a short 13th month (Pagume) of five or six days, running roughly seven to eight years behind the Gregorian calendar.',
          },
          {
            category: 'Culture',
            title: 'Twelve-Hour Dawn-Reset Clock',
            detail:
              'Living near the Equator where sunrise stays close to 6:00 a.m. year-round, Ethiopians count daytime hours starting at dawn—meaning 7:00 a.m. international time is called "1 o’clock" (1:00) locally!',
          },
          {
            category: 'Food',
            title: 'Birthplace of Arabica Coffee',
            detail:
              'Wild Coffea arabica originated natively inside southwestern Ethiopian cloud forests (such as Kaffa), where traditional roasted buna coffee ceremonies welcome guests.',
          },
          {
            category: 'Nature',
            title: 'Lucy (Dinkinesh) Fossil Discovery',
            detail:
              'Unearthed in Ethiopia’s Afar Rift in 1974, the 3.2-million-year-old Australopithecus afarensis skeleton nicknamed Dinkinesh ("You are marvellous" in Amharic) revolutionised paleoanthropology.',
          },
        ],
        recap: [
          'Ethiopia runs on a 13-month civil calendar ~7–8 years behind the Gregorian year.',
          'Ethiopian time starts Hour 1 around sunrise (~7:00 a.m. international).',
          'Wild Coffea arabica trees are native to Ethiopia’s southwestern cloud forests.',
        ],
        krisCommentary: {
          intro: {
            expression: 'excited',
            text: "Ever met someone in Addis Ababa at '3 o'clock' and wondered why they meant 9 a.m.?! Watch how cool Ethiopian timekeeping is!",
          },
          discoveriesA: {
            expression: 'surprised',
            text: "When daylight breaks near 6 a.m. all year long, calling 7 a.m. 'hour one of the day' actually makes complete seasonal sense!",
          },
          discoveriesB: {
            expression: 'happy',
            text: "And next time someone orders an Arabica espresso anywhere on Earth, remember those beans trace their wild family tree straight back to Ethiopian forests.",
          },
          recap: {
            expression: 'proud',
            text: "Awesome voyage! Confirm below to claim your Ethiopia passport stamp.",
          },
        },
      },
    },
    krisCompletion: {
      expression: 'proud',
      text: "13-month calendars, Lalibela churches, and wild Arabica coffee—Ethiopia is stamped in MY ATLAS!",
    },
    sources: [
      { title: 'Rock-Hewn Churches of Lalibela & Simien Mountains', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org', year: '2024' },
      { title: 'Arabica Coffee Origins & Genetic Diversity', publisher: 'Royal Botanic Gardens, Kew', url: 'https://www.kew.org', year: '2023' },
      { title: 'Ethiopia Overview', publisher: 'World Bank / UN DESA', url: 'https://data.worldbank.org/country/ethiopia', year: '2023' },
    ],
  },

  za: {
    code: 'za',
    coverageStatus: 'complete',
    chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
    partA: {
      introHook:
        'Crowning the southern tip of Africa where the Atlantic and Indian Oceans meet, South Africa brings together twelve official languages, three capital cities, and dramatic plateau cliffs.',
      locationExplanation:
        'Positioned at Africa’s southern extremity, South Africa borders Namibia, Botswana, Zimbabwe, Mozambique, and Eswatini—and completely encloses the mountain kingdom of Lesotho.',
      nationalHighlight:
        'South Africa operates an unusual three-capital division of powers across Pretoria (executive), Cape Town (legislative), and Bloemfontein (judicial).',
      krisA1: {
        expression: 'excited',
        text: "South Africa! Look at that bold green 'Y' convergence fusing six colours into a seamless geometric path forward—one of modern vexillology's sharpest designs.",
      },
      krisA2: {
        expression: 'explaining',
        text: "Watch the map pins closely: South Africa actually splits government across three capitals—Pretoria up north, Cape Town down on the Atlantic peninsula, and Bloemfontein right in the central plateau!",
      },
      krisA3: {
        expression: 'happy',
        text: "With 12 official languages (including South African Sign Language added in 2023!), there is huge cultural variety across nine provinces.",
      },
    },
    chapters: {
      flag: {
        intro:
          'Adopted hastily as a joyful interim symbol just days before South Africa’s first multi-racial democratic election in April 1994, the six-colour banner won overwhelming public affection and stayed permanent.',
        adoptedDate: '27 April 1994',
        designerOrOrigin: 'Designed by State Herald Frederick Brownell in March 1994',
        overview:
          'Horizontal red and blue bands separated by a central green Y-shaped pall edged in white (outer) and yellow/gold (hoist triangle), cradling a black hoist chevron in 2:3 ratio.',
        symbolsAndColors: [
          {
            name: 'The Central Green "Y" Converging Path',
            hex: '#007749',
            proportionNote: 'Horizontal Y-band merging from hoist toward fly',
            officialMeaning:
              'State Herald Frederick Brownell deliberately designed the converging arms as diverse elements of society coming together and walking forward in unity along a shared road.',
          },
          {
            name: 'Black, Yellow & Red/White/Blue Palette',
            hex: '#000000',
            proportionNote: 'Six colours: black, gold, green, white, chilli red, and blue',
            officialMeaning:
              'Official government guidance emphasises that no single official rigid symbolism is legislated for each individual hue; historically the palette intentionally fused liberation movement colours (black, green, gold) with older Dutch/British-rooted red, white, and blue.',
          },
        ],
        evolution: [
          {
            era: '1928–1994',
            title: 'Apartheid-Era Oranje-Blanje-Blou',
            summary: 'Orange, white, and blue horizontal banner bearing tiny Union and Boer republic flags inside the white stripe.',
            colors: ['#FF8200', '#FFFFFF', '#002395'],
            layout: 'emblem',
          },
          {
            era: '1994–Present',
            title: 'Democratic Six-Colour "Rainbow" Banner',
            summary: 'Adopted on 27 April 1994 for the first universal democratic election and written permanently into the 1996 Constitution.',
            colors: ['#DE3831', '#007749', '#002395'],
            layout: 'emblem',
          },
        ],
        recap: [
          'Designed by State Herald Frederick Brownell in 1994 right ahead of democratic elections.',
          'No rigid statutory symbolism is assigned to individual colours, though the central "Y" famously represents unity and forward convergence.',
          'Blends African National Congress and historic Euro-South African visual colours peacefully.',
        ],
        krisCommentary: {
          intro: {
            expression: 'happy',
            text: "Believe it or not, Frederick Brownell sketched this six-colour design inside barely a week in 1994 after hundreds of public submissions didn't quite click—and people loved it instantly!",
          },
          anatomy: {
            expression: 'explaining',
            text: "Follow the lines with your eyes from the left toward the right: separate paths joining at the centre and flowing onward together as one green road.",
          },
          meanings: {
            expression: 'curious',
            text: "It's refreshing that South Africa's government explicitly states the colours have no strict official decree—allowing citizens of every background to embrace that shared convergence.",
          },
          evolution: {
            expression: 'explaining',
            text: "Replacing the old 1928 banner on Freedom Day—27 April 1994—marked an immediate visual break with the apartheid era.",
          },
          recap: {
            expression: 'determined',
            text: "Confirm when ready to trace South Africa's deep fossil heritage, apartheid resistance, and constitutional democracy.",
          },
        },
      },
      history: {
        intro:
          'Home to ancient San hunter-gatherers and Bantu ironworking kingdoms long before European ships anchored at the Cape, South Africa overcame decades of legalised racial apartheid in 1994.',
        ancientRoots:
          'Indigenous San and Khoikhoi communities inhabited southern Africa for tens of thousands of years—leaving intricate rock art across the Drakensberg—while medieval stone trade towns such as Mapungubwe (11th–13th century) smelted gold along the Limpopo.',
        milestones: [
          {
            period: '1652–1910',
            title: 'Cape Settlement, Zulu Kingdom & Union',
            summary:
              'Dutch East India provisioning at Table Bay (1652) and later British annexation triggered wars with Xhosa, Zulu (under Shaka Zulu), and Boer republics, culminating in the 1910 Union of South Africa.',
            keyFigure: 'King Shaka Zulu',
          },
          {
            period: '1948–1990',
            title: 'The Apartheid Era & Resistance',
            summary:
              'Instituted systematically in 1948, apartheid stripped the Black majority of voting, land, and movement rights—prompting prolonged resistance by leaders including Nelson Mandela, Walter Sisulu, Steve Biko, and Desmond Tutu.',
            keyFigure: 'Nelson Mandela & Desmond Tutu',
          },
          {
            period: '1990–1994',
            title: 'Release & Democratic Transition',
            summary:
              'Released in February 1990 after 27 years in prison, Nelson Mandela negotiated peaceful transition with F. W. de Klerk, culminating in South Africa’s first democratic elections on 27 April 1994.',
          },
          {
            period: '1996–Present',
            title: 'Constitutional Democracy',
            summary:
              'Adopted one of the world’s most progressive human-rights constitutions in 1996 while confronting enduring economic inequality through civic institutions.',
          },
        ],
        modernNation:
          'A G20 parliamentary republic with sub-Saharan Africa’s most industrialised economy, South Africa blends mineral wealth, clean astronomy initiatives, manufacturing, and biodiversity conservation.',
        recap: [
          'Mapungubwe traded southern African gold across the Indian Ocean 800 years ago.',
          'Systemic apartheid segregation (1948–1994) ended via negotiated transition led by Nelson Mandela.',
          'Freedom Day (27 April 1994) marks the birth of universal non-racial democracy.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "South Africa's story asks for thoughtful attention—from ancient gold cities like Mapungubwe to the long moral struggle that dismantled apartheid in 1994.",
          },
          roots: {
            expression: 'curious',
            text: "Gold rhinoceros figurines discovered at Mapungubwe near the Zimbabwe border prove organized royal trade thrived inland centuries before European ships rounded Cape Point.",
          },
          timeline: {
            expression: 'explaining',
            text: "Seeing long queues stretching kilometres across every township and suburb on 27 April 1994—as millions voted for the very first time—remains an unforgettable historical moment.",
          },
          modern: {
            expression: 'happy',
            text: "Wait too—South Africa actually dismantled its own nuclear weapons program voluntarily in the early 1990s, the only country ever to build and completely give them up!",
          },
          recap: {
            expression: 'proud',
            text: "History complete! Let's check Table Mountain, the Drakensberg escarpment, and unique floral biodiversity next.",
          },
        },
      },
      country: {
        intro:
          'Imagine an inverted saucer: a vast elevated inland plateau (the Highveld) ringed by a steep mountain rim called the Great Escarpment dropping dramatically down toward narrow oceanic coastlines.',
        landscapeOverview:
          'Most of the interior sits 1,000–1,800 metres above sea level, walled along the east by the jagged Drakensberg ("Dragon Mountains"). Out south, cold Benguela currents off the Atlantic clash near Cape Agulhas with warm Indian Ocean Agulhas currents.',
        climateAndEcosystems:
          'Remarkably, the southwestern Cape hosts the Cape Floristic Region—the smallest of Earth’s six recognised floral kingdoms yet packed with over 9,000 native fynbos plant species, ~70% endemic!',
        features: [
          {
            name: 'Table Mountain & Cape Peninsula',
            category: 'Mountain',
            coords: [18.4098, -33.9628],
            metric: '1,085 m sandstone plateau',
            summary: 'Flat-topped sandstone landmark towering directly above Cape Town’s Atlantic harbour.',
          },
          {
            name: 'uKhahlamba-Drakensberg Park',
            category: 'National Park',
            coords: [29.35, -29.3],
            metric: 'Up to 3,482 m (UNESCO)',
            summary: 'Basalt cliffs holding southern Africa’s richest gallery of San rock paintings.',
          },
          {
            name: 'Kruger National Park',
            category: 'National Park',
            coords: [31.49, -24.0],
            metric: '19,485 km²',
            summary: 'One of Africa’s premier lowveld savanna wildlife reserves stretching along Mozambique’s border.',
          },
        ],
        majorCities: [
          { name: 'Pretoria (Tshwane)', role: 'Executive Capital', coords: [28.2293, -25.7479] },
          { name: 'Cape Town', role: 'Legislative Capital', coords: [18.4241, -33.9249] },
          { name: 'Bloemfontein', role: 'Judicial Capital', coords: [26.1596, -29.0852] },
          { name: 'Johannesburg', role: 'Largest City & Economic Hub', coords: [28.0473, -26.2041] },
        ],
        recap: [
          'Pretoria (executive), Cape Town (legislative), and Bloemfontein (judicial) split South Africa’s capital branches.',
          'The Cape Floristic Region contains over 9,000 plant species inside less than 0.5% of Africa’s area.',
          'Cape Agulhas—not the Cape of Good Hope—is Africa’s true southernmost point dividing the Atlantic and Indian oceans.',
        ],
        krisCommentary: {
          intro: {
            expression: 'curious',
            text: "Quick geography check: people often think Cape of Good Hope is the bottommost tip of Africa—actually Cape Agulhas slightly southeast takes that prize!",
          },
          landscape: {
            expression: 'explaining',
            text: "Three capitals might sound hectic until you remember why: in 1910, uniting rival coastal Cape Colony and northern inland provinces balanced political power across the map!",
          },
          climate: {
            expression: 'surprised',
            text: "Wild botany detail: tiny Table Mountain alone hosts more native plant species than the entire United Kingdom!",
          },
          landmarks: {
            expression: 'happy',
            text: "Because cold Atlantic kelp waters meet warm Indian currents right down south, South Africa supports everything from penguins at Boulders Beach to tropical coral reefs near Mozambique.",
          },
          recap: {
            expression: 'determined',
            text: "One last chapter on South Africa—giant telescopes, Nobel-honoured Vilakazi Street, and the Cradle of Humankind!",
          },
        },
      },
      didYouKnow: {
        intro:
          'Medical history, astronomy, and paleontology intersect in memorable ways across South African provinces.',
        items: [
          {
            category: 'Culture',
            title: 'Only Street Home to Two Nobel Peace Laureates',
            detail:
              'Vilakazi Street in Orlando West, Soweto (Johannesburg) housed both Nelson Mandela (1993 Nobel Peace Prize) and Archbishop Desmond Tutu (1984 Nobel Peace Prize).',
          },
          {
            category: 'Innovation',
            title: 'World’s First Human Heart Transplant (1967)',
            detail:
              'On 3 December 1967 at Groote Schuur Hospital in Cape Town, surgeon Christiaan Barnard led the team that performed the world’s first successful human-to-human heart transplant.',
          },
          {
            category: 'Nature',
            title: 'Vredefort Crater — Largest Verified Impact Structure',
            detail:
              'Roughly 120 km southwest of Johannesburg lies the 2-billion-year-old Vredefort Dome—the largest verified asteroid impact crater structure known on Earth (~300 km original rim).',
          },
          {
            category: 'Geography',
            title: 'Cold-Water African Penguins on Sandy Beaches',
            detail:
              'Spotted African penguins breed right inside mainland coastal colonies such as Boulders Beach near Cape Town, sustained by chilly Antarctic-fed Benguela currents.',
          },
        ],
        recap: [
          'Vilakazi Street in Soweto is the only residential street associated with two Nobel Peace laureates.',
          'Cape Town’s Groote Schuur Hospital hosted the first human heart transplant in 1967.',
          'The 2-billion-year-old Vredefort Dome is Earth’s largest verified asteroid impact scar.',
        ],
        krisCommentary: {
          intro: {
            expression: 'excited',
            text: "Wait until you see the mix of science and human history in South Africa's final chapter!",
          },
          discoveriesA: {
            expression: 'happy',
            text: "Think about one single street—Vilakazi Street in Soweto—having both Desmond Tutu and Nelson Mandela as former neighbours!",
          },
          discoveriesB: {
            expression: 'surprised',
            text: "And a 2-billion-year-old asteroid impact scar 300 kilometres wide sitting quietly beneath farmlands southwest of Johannesburg!",
          },
          recap: {
            expression: 'proud',
            text: "South Africa ready! Claim your MY ATLAS stamp below.",
          },
        },
      },
    },
    krisCompletion: {
      expression: 'proud',
      text: "Three capitals, Cape fynbos, and the Vredefort Crater—South Africa is officially stamped in MY ATLAS!",
    },
    sources: [
      { title: 'National Flag of South Africa', publisher: 'Government of South Africa (gov.za)', url: 'https://www.gov.za', year: '2024' },
      { title: 'Vredefort Dome, Mapungubwe & Cape Floral Region', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org', year: '2024' },
      { title: 'South Africa Data & 12 Official Languages (2023 Amendment)', publisher: 'Statistics South Africa / World Bank', url: 'https://www.statssa.gov.za', year: '2023' },
    ],
  },
  ...AFRICA_EXPANSION,
  dz: ALGERIA_DOSSIER,
  ao: ANGOLA_DOSSIER,
  bj: BENIN_DOSSIER,
  bw: BOTSWANA_DOSSIER,
  cv: CABO_VERDE_DOSSIER,
  cm: CAMEROON_DOSSIER,
  ci: COTE_DIVOIRE_DOSSIER,
  cd: DRC_DOSSIER,
  dj: DJIBOUTI_DOSSIER,
  ga: GABON_DOSSIER,
  ls: LESOTHO_DOSSIER,
  ml: MALI_DOSSIER,
  mr: MAURITANIA_DOSSIER,
  mu: MAURITIUS_DOSSIER,
  mz: MOZAMBIQUE_DOSSIER,
  rw: RWANDA_DOSSIER,
  st: SAO_TOME_AND_PRINCIPE_DOSSIER,
  sc: SEYCHELLES_DOSSIER,
  sl: SIERRA_LEONE_DOSSIER,
  tg: TOGO_DOSSIER,
  tn: TUNISIA_DOSSIER,
  ug: UGANDA_DOSSIER,
  zm: ZAMBIA_DOSSIER,

  bf: BURKINA_FASO_DOSSIER,

  bi: BURUNDI_DOSSIER,

  cf: CAR_DOSSIER,

  td: CHAD_DOSSIER,

  km: COMOROS_DOSSIER,

  cg: REPUBLIC_OF_CONGO_DOSSIER,

  gq: EQUATORIAL_GUINEA_DOSSIER,

  er: ERITREA_DOSSIER,

  sz: ESWATINI_DOSSIER,

  gm: GAMBIA_DOSSIER,

  gn: GUINEA_DOSSIER,

  gw: GUINEA_BISSAU_DOSSIER,

  lr: LIBERIA_DOSSIER,

  ly: LIBYA_DOSSIER,

  mw: MALAWI_DOSSIER,

  ne: NIGER_DOSSIER,

  so: SOMALIA_DOSSIER,

  ss: SOUTH_SUDAN_DOSSIER,

  sd: SUDAN_DOSSIER,

  zw: ZIMBABWE_DOSSIER,
};
