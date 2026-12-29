import type { CountryExpeditionDossier } from '../../types/expedition';
import { ASIA_EXPANSION_A } from './asiaExpansionA';
import { ASIA_EXPANSION_B } from './asiaExpansionB';
import { BANGLADESH_DOSSIER } from './asia/bd';
import { GEORGIA_DOSSIER } from './asia/ge';
import { LAOS_DOSSIER } from './asia/la';
import { MALAYSIA_DOSSIER } from './asia/my';
import { MALDIVES_DOSSIER } from './asia/mv';
import { MONGOLIA_DOSSIER } from './asia/mn';
import { OMAN_DOSSIER } from './asia/om';
import { PHILIPPINES_DOSSIER } from './asia/ph';
import { SINGAPORE_DOSSIER } from './asia/sg';
import { SRI_LANKA_DOSSIER } from './asia/lk';
import { UZBEKISTAN_DOSSIER } from './asia/uz';

import { AFGHANISTAN_DOSSIER } from './asia/af';
import { ARMENIA_DOSSIER } from './asia/am';
import { AZERBAIJAN_DOSSIER } from './asia/az';
import { BAHRAIN_DOSSIER } from './asia/bh';
import { BRUNEI_DOSSIER } from './asia/bn';
import { IRAQ_DOSSIER } from './asia/iq';
import { ISRAEL_DOSSIER } from './asia/il';
import { KUWAIT_DOSSIER } from './asia/kw';
import { KYRGYZSTAN_DOSSIER } from './asia/kg';
import { LEBANON_DOSSIER } from './asia/lb';
import { MYANMAR_DOSSIER } from './asia/mm';
import { NORTH_KOREA_DOSSIER } from './asia/kp';
import { PALESTINE_DOSSIER } from './asia/ps';
import { QATAR_DOSSIER } from './asia/qa';
import { SYRIA_DOSSIER } from './asia/sy';
import { TAJIKISTAN_DOSSIER } from './asia/tj';
import { TIMOR_LESTE_DOSSIER } from './asia/tl';
import { TURKMENISTAN_DOSSIER } from './asia/tm';
import { UAE_DOSSIER } from './asia/ae';
import { YEMEN_DOSSIER } from './asia/ye';
export const ASIA_DOSSIERS: Record<string, CountryExpeditionDossier> = {
  in: {
    code: 'in',
    coverageStatus: 'complete',
    chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
    partA: {
      introHook:
        'Stretching from the high Karakoram and Himalayan peaks in the north to the meeting of the Arabian Sea and Bay of Bengal in the south, India is a subcontinent of remarkable geographic and linguistic variety.',
      locationExplanation:
        'Located in Southern Asia, India occupies most of the Indian subcontinent. It shares land borders with Pakistan, China, Nepal, Bhutan, Bangladesh, and Myanmar, while Sri Lanka lies just across the Palk Strait. Its southern peninsula projects deep into the Indian Ocean.',
      nationalHighlight:
        'Adopted by the Constituent Assembly in July 1947, India’s constitutional framework recognises 22 Scheduled Languages alongside Hindi and English in Union administration.',
      krisA1: {
        expression: 'friendly',
        text: "Welcome to India. Look closely at that deep navy wheel at the centre of the flag — it has a history going back more than two thousand years.",
      },
      krisA2: {
        expression: 'explaining',
        text: "Check out the map. From the northern Himalayan arc down to Kanyakumari and the island chains in the Bay of Bengal and Arabian Sea, New Delhi sits up on the Indo-Gangetic plain.",
      },
      krisA3: {
        expression: 'curious',
        text: "Think about administering a country with 1.43 billion residents and 22 scheduled languages. Every region here has its own script, calendar traditions, and geography.",
      },
    },
    chapters: {
      flag: {
        intro:
          'Known domestically as the Tiranga (the Tricolour), India’s national flag evolved out of early twentieth-century independence movements before its formal adoption in 1947.',
        adoptedDate: '22 July 1947 (Constituent Assembly of India)',
        designerOrOrigin: 'Adapted from Pingali Venkayya’s 1921 design by the Constituent Assembly Flag Committee',
        overview:
          'Three equal horizontal bands of deep saffron at the top, white in the middle, and India green at the bottom, proportions 2:3, bearing a 24-spoked navy blue Ashoka Chakra in the centre.',
        symbolsAndColors: [
          {
            name: 'India Saffron (Kesari)',
            hex: '#FF671F',
            proportionNote: 'Top horizontal band (one-third of flag height)',
            officialMeaning:
              'Official Government of India flag code notes and Dr Sarvepalli Radhakrishnan’s 1947 explanation associate saffron with courage, renunciation, and selfless service.',
            commonInterpretation:
              'Frequently interpreted simply as strength and national sacrifice.',
          },
          {
            name: 'White & Navy Ashoka Chakra',
            hex: '#FFFFFF',
            proportionNote: 'Middle white band with a twenty-four-spoked navy blue wheel',
            officialMeaning:
              'The white band represents truth and peace. The Ashoka Chakra replicates the dharma wheel from the 3rd-century BCE Lion Capital of Ashoka at Sarnath, signifying lawful order and continual motion.',
            commonInterpretation:
              'The 24 spokes are also commonly linked by citizens to the 24 hours of a day, though its formal basis is the Mauryan Dharma Chakra.',
          },
          {
            name: 'India Green',
            hex: '#046A38',
            proportionNote: 'Bottom horizontal band (one-third of flag height)',
            officialMeaning:
              'Represents fertility, growth, and auspicious relation to the land and plant life that sustain society.',
            commonInterpretation:
              'Often read more broadly as prosperity and harmony across communities.',
          },
        ],
        emblemNote:
          'By law under the Flag Code of India, 2002, official manufacture traditionally specified hand-spun, hand-woven khadi cloth, updated in 2021 to permit machine-made polyester as well.',
        evolution: [
          {
            era: '1906',
            title: 'Calcutta Flag (Unofficial Prototype)',
            summary: 'Green, yellow, and red stripes with eight lotus flowers and Devanagari script raised at Parsee Bagan Square in Kolkata.',
            colors: ['#046A38', '#F2C94C', '#C0392B'],
            layout: 'horizontal',
          },
          {
            era: '1921–1931',
            title: 'Pingali Venkayya’s Swaraj Design',
            summary: 'Introduced saffron/red, white, and green bands with Mahatma Gandhi’s spinning wheel (charkha) across the stripes.',
            colors: ['#FF671F', '#FFFFFF', '#046A38'],
            layout: 'horizontal',
          },
          {
            era: '1947–Present',
            title: 'National Flag of India (Tiranga)',
            summary: 'Replaced the spinning wheel with the symmetric Ashoka Chakra so the wheel would appear identical from both sides of the cloth.',
            colors: ['#FF671F', '#06038D', '#046A38'],
            layout: 'emblem',
          },
        ],
        recap: [
          'Adopted on 22 July 1947, weeks before independence on 15 August 1947.',
          'Proportions are strictly 2:3 with three equal horizontal bands.',
          'The 24-spoked Ashoka Chakra replaced the charkha so the emblem looked identical front and back.',
        ],
        krisCommentary: {
          intro: {
            expression: 'happy',
            text: "Let's unpack the Tiranga. Almost everyone recognises the three stripes, yet the reason behind that blue wheel is genuinely clever.",
          },
          anatomy: {
            expression: 'explaining',
            text: "Notice the navy blue wheel only spans the white band, not all three. Putting it right on white kept it crisp and reversible when sewn.",
          },
          meanings: {
            expression: 'curious',
            text: "I like how Dr Radhakrishnan framed the colours in 1947—less about conquering territory, more about restraint, truth, and working the land.",
          },
          evolution: {
            expression: 'surprised',
            text: "That symmetry detail really surprised me when I first learned it: a spinning wheel looks backwards from the reverse side, whereas the Ashoka Chakra reads cleanly from either side!",
          },
          recap: {
            expression: 'determined',
            text: "Three chapters left in India. Ready to stamp The Flag as complete once you've checked the notes below?",
          },
        },
      },
      history: {
        intro:
          'India’s history spans five millennia of urban planning, classical philosophical traditions, maritime trade empires, colonial rule, and modern constitutional democracy.',
        ancientRoots:
          'Around 2600–1900 BCE, the Indus Valley Civilisation built grid-planned brick cities like Mohenjo-daro, Harappa, Lothal, and Dholavira with covered drainage systems and standardised weights. Later centuries along the Ganges plain saw the composition of Vedic texts, the Upanishads, and the emergence of Buddhism and Jainism.',
        milestones: [
          {
            period: 'c. 322–185 BCE',
            title: 'The Mauryan Empire',
            summary:
              'United most of the subcontinent under Chandragupta Maurya and Ashoka, whose rock edicts across India and neighbouring lands promoted non-violence and public welfare.',
            keyFigure: 'Emperor Ashoka',
          },
          {
            period: 'c. 320–550 CE',
            title: 'Classical & Gupta Era',
            summary:
              'Witnessed advances in Sanskrit literature, temple architecture, astronomy, and mathematics, including formal work on the decimal zero by scholars such as Aryabhata.',
            keyFigure: 'Aryabhata',
          },
          {
            period: '9th–17th Century',
            title: 'Regional Kingdoms, Cholas & Mughals',
            summary:
              'Maritime Chola fleets traded across Southeast Asia while later Delhi Sultanates, Vijayanagara rulers, and the Mughal Empire reshaped architecture, administration, and arts.',
          },
          {
            period: '1757–1947',
            title: 'British Rule & Independence Movement',
            summary:
              'East India Company expansion turned into direct British Crown rule after 1857. Mass movements—from non-cooperation to constitutional campaigns—secured independence in August 1947.',
            keyFigure: 'Mahatma Gandhi & Constituent Assembly',
          },
          {
            period: '1950–Present',
            title: 'The Sovereign Republic',
            summary:
              'On 26 January 1950 India adopted its Constitution, establishing universal adult suffrage and a parliamentary federal republic.',
            keyFigure: 'Dr B. R. Ambedkar (Drafting Committee Chair)',
          },
        ],
        modernNation:
          'Today India operates a federal parliamentary system across 28 states and 8 union territories, balancing agrarian livelihoods with a major global services, manufacturing, and space research economy.',
        recap: [
          'The Indus Valley Civilisation pioneered planned urban drainage over 4,000 years ago.',
          'Ancient Indian scholars helped formalise decimal place-value notation and zero.',
          'Modern constitutional democracy began on 26 January 1950 under a constitution drafted by B. R. Ambedkar’s committee.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "Covering five thousand years in one chapter is no small task, so we'll follow the big shifts in how people organised cities and states.",
          },
          roots: {
            expression: 'curious',
            text: "Indus Valley cities like Dholavira and Lothal had standardised brick ratios and dockyard engineering before Rome even existed.",
          },
          timeline: {
            expression: 'explaining',
            text: "Step through these five periods. Notice how trade, math, and regional kingdoms overlapped rather than happening in a neat straight line.",
          },
          modern: {
            expression: 'happy',
            text: "Granting every adult the right to vote right away in 1950 was bold—many commentators back then thought a country that vast couldn't pull off democratic elections.",
          },
          recap: {
            expression: 'proud',
            text: "Halfway through India's dossier once we wrap up History.",
          },
        },
      },
      country: {
        intro:
          'Few countries pack such distinct physical zones within one set of borders: glaciated alpine ridges, alluvial floodplains, an ancient basalt plateau, arid dunes, and monsoon coastal belts.',
        landscapeOverview:
          'Three great physiographic regions define mainland India: the towering Himalayan fold mountains in the north, the fertile Indo-Gangetic-Brahmaputra plain fed by perennial snowmelt rivers, and the geologically ancient Deccan Plateau bordered by the Western and Eastern Ghats escarpments.',
        climateAndEcosystems:
          'Driven by the seasonal reversal of Indian Ocean monsoon winds, climate shifts from alpine tundra in Ladakh and tropical rainforests in the Western Ghats and Northeast to the arid Thar Desert in Rajasthan.',
        features: [
          {
            name: 'The Himalayas & Kangchenjunga',
            category: 'Mountain',
            coords: [88.1475, 27.7025],
            metric: '8,586 m (highest peak in India)',
            summary: 'Forms India’s northern climatic barrier and feeds glacier-sourced river systems.',
          },
          {
            name: 'River Ganga (Ganges)',
            category: 'River',
            coords: [82.9739, 25.3176],
            metric: '2,525 km',
            summary: 'Flows from the Gangotri glacier across northern plains to join the Brahmaputra in the world’s largest delta.',
          },
          {
            name: 'Thar Desert',
            category: 'Desert',
            coords: [70.9083, 26.9157],
            metric: '~200,000 km²',
            summary: 'Arid sandy region in northwestern Rajasthan shaped by shifting dunes and seasonal salt lakes.',
          },
          {
            name: 'Western Ghats',
            category: 'National Park',
            coords: [76.5, 11.4],
            metric: 'UNESCO World Heritage',
            summary: 'A 1,600 km mountain chain older than the Himalayas and one of the world’s top biodiversity hotspots.',
          },
        ],
        majorCities: [
          { name: 'New Delhi', role: 'National Capital', coords: [77.2090, 28.6139] },
          { name: 'Mumbai', role: 'Financial & Port Hub', coords: [72.8777, 19.0760] },
          { name: 'Bengaluru', role: 'Technology & Research Centre', coords: [77.5946, 12.9716] },
          { name: 'Kolkata', role: 'Eastern Cultural & River Port', coords: [88.3639, 22.5726] },
        ],
        recap: [
          'Landforms span the young Himalayan fold belt, alluvial plains, and the ancient Deccan Plateau.',
          'Seasonal monsoon winds govern agriculture and water cycles across almost the entire country.',
          'The Western Ghats and Eastern Himalayas rank among Earth’s richest biodiversity zones.',
        ],
        krisCommentary: {
          intro: {
            expression: 'excited',
            text: "Now this is geography on an epic scale—mountains, plains, a desert, and tropical islands all on one map.",
          },
          landscape: {
            expression: 'explaining',
            text: "Notice how the Himalayas act like a giant wall: they block freezing Central Asian winds in winter and trap moist monsoon clouds in summer.",
          },
          climate: {
            expression: 'curious',
            text: "Because the monsoon depends on warming land pulling ocean air inland, a shift of just two weeks can affect harvests across millions of farms.",
          },
          landmarks: {
            expression: 'happy',
            text: "Fun detail on the map: the Western Ghats are actually geologically much older than the Himalayas!",
          },
          recap: {
            expression: 'determined',
            text: "One final chapter left for India—let's check out some unexpected discoveries next.",
          },
        },
      },
      didYouKnow: {
        intro:
          'Beyond well-known monuments, India holds surprising stories in engineering, botany, timekeeping, and everyday civic life.',
        items: [
          {
            category: 'Architecture',
            title: 'World’s Highest Railway Arch Bridge',
            detail:
              'The Chenab Rail Bridge in Jammu & Kashmir spans the Chenab gorge at 359 metres above the riverbed—taller than the Eiffel Tower.',
            contextNote: 'Completed in 2022 as part of the Udhampur–Srinagar–Baramulla rail link.',
          },
          {
            category: 'Architecture',
            title: 'Stepwells Built for Monsoon Storage',
            detail:
              'Across Gujarat and Rajasthan, ancient stone stepwells like Rani ki Vav descend several storeys underground to keep water cool and shaded year-round.',
          },
          {
            category: 'Nature',
            title: 'Living Root Bridges of Meghalaya',
            detail:
              'Khasi and Jaintia communities weave aerial roots of rubber fig trees (Ficus elastica) across monsoon-swollen streams—bridges that grow stronger over decades.',
          },
          {
            category: 'Innovation',
            title: 'Single-Orbit Mars Milestone',
            detail:
              'In September 2014, ISRO’s Mangalyaan spacecraft became the first Asian probe to reach Martian orbit and the first from any nation to succeed on its debut attempt.',
          },
        ],
        recap: [
          'The Chenab Rail Bridge rises 359 metres above its valley floor.',
          'Meghalaya’s living root bridges strengthen naturally with age.',
          'Traditional stepwells solved seasonal water scarcity with subterranean engineering.',
        ],
        krisCommentary: {
          intro: {
            expression: 'happy',
            text: "These are the details that don't always fit into geography textbooks—my favourite kind of field notes.",
          },
          discoveriesA: {
            expression: 'surprised',
            text: "Wait until you picture living tree-root bridges! Concrete cracks in torrential monsoon rain, while woven fig roots actually anchor tighter.",
          },
          discoveriesB: {
            expression: 'excited',
            text: "Reaching Mars orbit on the very first attempt—that's engineering precision.",
          },
          recap: {
            expression: 'proud',
            text: "You've covered all four chapters on India! Confirm below to stamp India in MY ATLAS.",
          },
        },
      },
    },
    krisCompletion: {
      expression: 'proud',
      text: "And that's India added to your Atlas! From the Tiranga to Meghalaya's root bridges, you've earned this stamp.",
    },
    sources: [
      { title: 'Flag Code of India, 2002', publisher: 'Ministry of Home Affairs, Government of India', url: 'https://www.mha.gov.in', year: '2021 update' },
      { title: 'India Profile & Data', publisher: 'World Bank / UN DESA', url: 'https://data.worldbank.org/country/india', year: '2023' },
      { title: 'Western Ghats & Rani ki Vav', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org', year: '2024' },
    ],
  },

  jp: {
    code: 'jp',
    coverageStatus: 'complete',
    chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
    partA: {
      introHook:
        'An arc of mountainous volcanic islands along the western edge of the Pacific Ocean, Japan pairs centuries-old crafts with densely engineered modern cities.',
      locationExplanation:
        'Located in Eastern Asia, Japan is an island archipelago separated from mainland Korea and China by the Sea of Japan and the East China Sea. Nearly 70% of its residents live along narrow coastal plains on four principal islands: Honshu, Hokkaido, Kyushu, and Shikoku.',
      nationalHighlight:
        'While composed of over 14,100 surveyed islands (2023 Geospatial Information Authority update), mountainous terrain leaves less than one-fifth of the land flat enough for cities or farming.',
      krisA1: {
        expression: 'excited',
        text: "Ah, Japan! Notice how crisp and minimal that flag looks—just a crimson sun centred on pure white. There's a quiet confidence to it.",
      },
      krisA2: {
        expression: 'explaining',
        text: "Take a look at the map. Japan is made up of thousands of islands, yet most of its population lives along narrow coastal strips on its four main islands. That's quite a geographical story, isn't it?",
      },
      krisA3: {
        expression: 'happy',
        text: "Tokyo is our capital pin right on Tokyo Bay. Let's look over Japan's key figures before diving into the flag chapter.",
      },
    },
    chapters: {
      flag: {
        intro:
          'Officially called the Nisshōki ("sun-mark flag") and popularly known as the Hinomaru ("circle of the sun"), Japan’s banner is among the simplest yet oldest national motifs in the world.',
        adoptedDate: '13 August 1999 (Act on National Flag and Anthem); used since 1870 on merchant ships',
        designerOrOrigin: 'Derived from traditional sun emblems used by medieval samurai banners and Edo-era shogunate vessels',
        overview:
          'A crimson red disc centred on a pure white rectangular field in 2:3 proportion, where the disc diameter equals three-fifths of the flag’s height.',
        symbolsAndColors: [
          {
            name: 'Crimson Sun Disc (Nisshō)',
            hex: '#BC002D',
            proportionNote: 'Centred circle, diameter = 3/5 of vertical height',
            officialMeaning:
              'Symbolises the rising sun—matching Japan’s own name Nihon / Nippon ("origin of the sun"), given by its eastern position across the sea from China.',
            commonInterpretation:
              'Often associated with warmth, vitality, and sincerity in Japanese visual culture.',
          },
          {
            name: 'White Field',
            hex: '#FFFFFF',
            proportionNote: 'Clean background ratio 2:3',
            officialMeaning:
              'Historically used on banners and ceremonial dress as a symbol of clarity, honesty, and clean beginnings.',
            commonInterpretation:
              'Frequently interpreted simply as purity and peace.',
          },
        ],
        emblemNote:
          'Earlier 19th-century specifications differed slightly in red shade and disc placement; the 1999 law standardised both exact geometry and crimson shade.',
        evolution: [
          {
            era: '1603–1868',
            title: 'Edo Maritime Banner',
            summary: 'Shogunate ships flew sun-disc pennants to distinguish Japanese merchant vessels cleanly at sea.',
            colors: ['#FFFFFF', '#BC002D'],
            layout: 'emblem',
          },
          {
            era: '1870–1999',
            title: 'Meiji Specification Hinomaru',
            summary: 'Adopted for state vessels in 1870 with the sun disc offset one-hundredth toward the hoist.',
            colors: ['#FFFFFF', '#D80027'],
            layout: 'emblem',
          },
          {
            era: '1999–Present',
            title: 'Modern Nisshōki Standard',
            summary: 'Formalised under the 1999 statute with the sun disc strictly centred and uniform crimson shade.',
            colors: ['#FFFFFF', '#BC002D'],
            layout: 'emblem',
          },
        ],
        recap: [
          'Popularly called Hinomaru; legally titled Nisshōki under the 1999 Act.',
          'Ratio is strictly 2:3 with a centred crimson disc equal to 60% of the height.',
          'Sun banners appeared on samurai and Edo maritime flags centuries before modern nationhood.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "Now, this is the part I find interesting. A flag as simple as a red circle on white looks effortless—yet it took until 1999 to pin down the exact legal shade and centring!",
          },
          anatomy: {
            expression: 'curious',
            text: "Wait—did you spot that detail? In the 1870 merchant specification, the sun wasn't even dead-centre; it leaned slightly toward the flagpole.",
          },
          meanings: {
            expression: 'explaining',
            text: "Japan sits east of mainland Asia, so travellers and chroniclers literally looked toward the sunrise across the water. That's where Nihon—'sun origin'—comes from.",
          },
          evolution: {
            expression: 'happy',
            text: "Samurai commanders once painted gold or red suns onto folding fans as well as battle flags so troops could spot leaders cleanly.",
          },
          recap: {
            expression: 'determined',
            text: "Ready to mark The Flag finished once you've scrolled through every screen?",
          },
        },
      },
      history: {
        intro:
          'Japan’s island geography allowed periods of selective borrowing from continental Asia to alternate with centuries of domestic reinvention.',
        ancientRoots:
          'Hunter-gatherers of the Jōmon period (c. 14,000–300 BCE) crafted some of the world’s earliest surviving cord-marked pottery. Wet-rice agriculture and bronze-iron metalworking expanded rapidly during the Yayoi era, leading to centralised Yamato rule by the 4th–6th centuries CE.',
        milestones: [
          {
            period: '794–1185 CE',
            title: 'Heian Court Culture',
            summary:
              'With the capital at Kyoto, Japan developed kana phonetic scripts alongside classical Chinese characters, producing Murasaki Shikibu’s The Tale of Genji.',
            keyFigure: 'Murasaki Shikibu',
          },
          {
            period: '1603–1868',
            title: 'Edo Period Peace & Seclusion',
            summary:
              'Under the Tokugawa shogunate, over two centuries of internal peace nurtured urban literacy, kabuki theatre, and woodblock prints while sharply limiting foreign trade.',
            keyFigure: 'Tokugawa Ieyasu',
          },
          {
            period: '1868–1912',
            title: 'Meiji Restoration & Rapid Industrialisation',
            summary:
              'Imperial authority returned and Japan abolished the feudal samurai class, building railways, universities, and constitutional institutions in a single generation.',
          },
          {
            period: '1945–Present',
            title: 'Post-War Pacifist Constitution & Reconstruction',
            summary:
              'Following World War II, Japan adopted its 1947 Constitution, rebuilt into a leading manufacturing and scientific power, and pioneered high-speed rail in 1964.',
          },
        ],
        modernNation:
          'Japan is today a parliamentary constitutional monarchy with the world’s fourth-largest economy by nominal GDP, navigating demographic ageing through robotics, clean transit, and precision engineering.',
        recap: [
          'The Jōmon era produced pottery dating back well over 10,000 years.',
          'Over 250 years of Edo peace forged distinct urban arts and high literacy rates.',
          'Meiji reforms in 1868 transformed a feudal island state into an industrial power in decades.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "Because oceans sit between Japan and its neighbours, it could absorb new ideas—like writing and Buddhism—and then reshape them quietly for centuries.",
          },
          roots: {
            expression: 'surprised',
            text: "Jōmon pottery goes back more than ten thousand years! People were shaping clay vessels before agriculture even arrived on the islands.",
          },
          timeline: {
            expression: 'curious',
            text: "Notice the leap from 1868 onward. Going from samurai domains to steam trains and universities inside thirty years is an extraordinary turnaround.",
          },
          modern: {
            expression: 'happy',
            text: "Look at 1964 too—opening the first Shinkansen bullet train right before the Tokyo Olympics sent a clear signal about peacetime rebuilding.",
          },
          recap: {
            expression: 'proud',
            text: "History complete when you're ready! Let's check out Japan's dramatic landscapes next.",
          },
        },
      },
      country: {
        intro:
          'Sitting astride four colliding tectonic plates along the Pacific "Ring of Fire," Japan’s physical landscape is shaped by earthquakes, volcanoes, steep cedar ranges, and short, rushing rivers.',
        landscapeOverview:
          'A spine of forested mountains—including the Japanese Alps—runs down Honshu, breaking lowlands into isolated river basins such as the Kantō Plain (around Tokyo) and Kansai Plain (Kyoto and Osaka). Over 100 active volcanoes dot the archipelago.',
        climateAndEcosystems:
          'Spanning 3,000 kilometres from subarctic Hokkaido in the north to subtropical Okinawa in the south, Japan sees heavy winter snow on the Sea of Japan coast, crisp spring cherry blossoms, summer typhoons, and lush deciduous forests.',
        features: [
          {
            name: 'Mount Fuji',
            category: 'Mountain',
            coords: [138.7274, 35.3606],
            metric: '3,776 m',
            summary: 'Japan’s highest peak—a nearly symmetrical dormant stratovolcano southwest of Tokyo.',
          },
          {
            name: 'Japanese Alps (Hida Range)',
            category: 'Mountain',
            coords: [137.618, 36.289],
            metric: 'Peaks > 3,000 m',
            summary: 'Rugged central mountain chain whose snowpack feeds rivers toward both coasts.',
          },
          {
            name: 'Lake Biwa',
            category: 'Lake',
            coords: [136.10, 35.25],
            metric: '670 km²',
            summary: 'Japan’s largest freshwater lake and one of the oldest ancient lakes on Earth, near Kyoto.',
          },
          {
            name: 'Seto Inland Sea',
            category: 'Coast',
            coords: [133.5, 34.3],
            metric: '3,000+ islets',
            summary: 'Sheltered sea between Honshu, Shikoku, and Kyushu renowned for calm currents and terraced coastal islands.',
          },
        ],
        majorCities: [
          { name: 'Tokyo', role: 'National Capital & Greater Metro Hub', coords: [139.6917, 35.6895] },
          { name: 'Osaka', role: 'Commercial & Culinary Port', coords: [135.5023, 34.6937] },
          { name: 'Kyoto', role: 'Former Imperial Capital (794–1868)', coords: [135.7681, 35.0116] },
          { name: 'Sapporo', role: 'Northern Capital on Hokkaido', coords: [141.3545, 43.0618] },
        ],
        recap: [
          'Approximately 73% of Japan is mountainous terrain along active tectonic plate boundaries.',
          'Its climate stretches from subarctic snowy Hokkaido to coral islands in Okinawa.',
          'Mount Fuji (3,776 m) and Lake Biwa are central physical and cultural anchors on Honshu.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "If you trace Japan vertically, it stretches almost as far north-to-south as Maine down to Florida—so the weather changes fast as you travel.",
          },
          landscape: {
            expression: 'surprised',
            text: "Because mountains rise so steeply right near the coast, Japanese rivers don't meander gently like the Nile or Amazon—they rush down fast, which is why flood control was historically huge.",
          },
          climate: {
            expression: 'happy',
            text: "Winter winds crossing the Sea of Japan pick up moisture and dump metres of powder snow onto Honshu's western mountains—making northern Japan one of the snowiest inhabited places anywhere.",
          },
          landmarks: {
            expression: 'curious',
            text: "Notice how close Kyoto sits to Lake Biwa—for over a thousand years, water and timber routes off that lake kept the old imperial capital supplied.",
          },
          recap: {
            expression: 'determined',
            text: "Almost done with Japan! Just Chapter 04 left.",
          },
        },
      },
      didYouKnow: {
        intro:
          'Long civic stability and island craft traditions produced some extraordinary real-world superlatives across Japan.',
        items: [
          {
            category: 'Tradition',
            title: 'World’s Oldest Continuously Operating Businesses',
            detail:
              'Nishiyama Onsen Keiunkan, a hot-spring inn founded in 705 CE in Yamanashi Prefecture, has remained open under continuous family stewardship for more than 1,300 years.',
          },
          {
            category: 'Innovation',
            title: 'Tōkaidō Shinkansen Safety Record',
            detail:
              'Since Japan’s high-speed bullet train network began service in October 1964, passenger operations have recorded zero passenger fatalities from derailments or collisions.',
          },
          {
            category: 'Geography',
            title: '2023 Island Recount',
            detail:
              'Using modern digital aerial mapping in 2023, Japan’s Geospatial Information Authority revised its official island count from 6,852 to 14,125 islands—over twice the 1987 figure.',
          },
          {
            category: 'Food',
            title: 'Washoku & Regional Broth',
            detail:
              'Traditional Japanese cuisine (Washoku) is recognised by UNESCO as Intangible Cultural Heritage, relying heavily on umami-rich dashi stocks brewed from kelp and dried fish.',
          },
        ],
        recap: [
          'A 2023 survey doubled Japan’s official island count to 14,125 islands.',
          'The 705 CE Nishiyama Onsen Keiunkan ranks among the oldest continuously run businesses on Earth.',
          'Shinkansen bullet trains have run since 1964 with an unmatched passenger collision safety record.',
        ],
        krisCommentary: {
          intro: {
            expression: 'happy',
            text: "Here's our final batch of notes on Japan—from an inn open since 705 CE to an island count update!",
          },
          discoveriesA: {
            expression: 'surprised',
            text: "Founded in 705 CE! Think about how many centuries of guests have soaked in that same mountain hot spring.",
          },
          discoveriesB: {
            expression: 'excited',
            text: "And the 2023 recount is such a great reminder that even on a fully mapped planet, sharper surveying tools still surprise geographers!",
          },
          recap: {
            expression: 'proud',
            text: "Brilliant work on Japan! Complete this chapter whenever you're ready to claim your stamp.",
          },
        },
      },
    },
    krisCompletion: {
      expression: 'proud',
      text: "You've explored Japan from the Nisshōki all the way to the Japanese Alps. Welcome to your Atlas, Japan!",
    },
    sources: [
      { title: 'Geospatial Information Authority of Japan — Island Survey', publisher: 'GSI Japan', url: 'https://www.gsi.go.jp', year: '2023' },
      { title: 'Act on National Flag and Anthem (Law No. 127)', publisher: 'Government of Japan', url: 'https://www.japan.go.jp', year: '1999' },
      { title: 'Washoku, traditional dietary cultures of the Japanese', publisher: 'UNESCO Intangible Cultural Heritage', url: 'https://ich.unesco.org', year: '2013' },
    ],
  },

  np: {
    code: 'np',
    coverageStatus: 'complete',
    chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
    partA: {
      introHook:
        'A landlocked Himalayan country spanning tropical river plains up to the highest summit on Earth, Nepal is immediately recognisable worldwide by its twin-pennant national flag.',
      locationExplanation:
        'Wedged along the southern slopes of the central Himalayas between China (Tibet) to the north and India to the south, east, and west, Nepal rises dramatically over just 200 kilometres of north-south width.',
      nationalHighlight:
        'Eight of the world’s fourteen peaks exceeding 8,000 metres lie within or straddle Nepal’s borders, including Mount Everest (Sagarmatha / Chomolungma).',
      krisA1: {
        expression: 'excited',
        text: "Hold everything—look at the shape of Nepal's flag! You won't see another rectangle-breaking silhouette like this among any other sovereign state.",
      },
      krisA2: {
        expression: 'explaining',
        text: "Look how narrow Nepal is north to south—yet in that short span, elevation drops from nearly nine kilometres high down to lowland Terai plains.",
      },
      krisA3: {
        expression: 'happy',
        text: "Kathmandu sits inside a fertile mountain valley surrounded by terraced hills. Ready to inspect the geometry of that iconic flag?",
      },
    },
    chapters: {
      flag: {
        intro:
          'Nepal’s flag is the only non-rectangular national flag in the world, formed by joining two crimson triangular pennants trimmed with a deep blue border.',
        adoptedDate: '16 December 1962 (with constitutional geometry construction specification)',
        designerOrOrigin: 'Modern standardised construction drawn by architect Shankar Nath Rimal from historic Nepali pennants',
        overview:
          'Two stacked triangles: crimson field framed by a dark blue border, displaying a stylised white crescent moon with eight rays in the upper triangle and a twelve-rayed white sun in the lower triangle.',
        symbolsAndColors: [
          {
            name: 'Crimson Red',
            hex: '#DC143C',
            proportionNote: 'Twin triangular pennant fields',
            officialMeaning:
              'Matches the hue of Nepal’s national flower (rhododendron / Lali Gurans) and traditionally signifies courage and energy.',
          },
          {
            name: 'Deep Blue Border',
            hex: '#003893',
            proportionNote: 'Continuous outer trim',
            officialMeaning:
              'Represents peace and harmony enveloping the nation.',
          },
          {
            name: 'Crescent Moon & Twelve-Rayed Sun',
            hex: '#FFFFFF',
            proportionNote: 'Upper moon (8 visible rays) and lower sun (12 rays)',
            officialMeaning:
              'Historically represented the royal and prime ministerial lineages, while also expressing a wish that Nepal endure as long as the sun and moon.',
            commonInterpretation:
              'The moon is also commonly associated with coolness in the mountains and the sun with the warmth of the southern Terai.',
          },
        ],
        emblemNote:
          'Article 9 and Schedule 1 of Nepal’s Constitution preserve a famous step-by-step compass-and-straightedge geometric recipe so every line and curve is mathematically unambiguous.',
        evolution: [
          {
            era: 'Pre-1962',
            title: 'Traditional Twin Pennants with Faces',
            summary: 'Historical Shah & Rana-era pennants featured human faces drawn inside the sun and crescent moon.',
            colors: ['#DC143C', '#003893', '#FFFFFF'],
            layout: 'emblem',
          },
          {
            era: '1962–Present',
            title: 'Constitutional Geometric Banner',
            summary: 'Removed the facial features from the celestial emblems and fixed exact mathematical construction rules.',
            colors: ['#DC143C', '#003893', '#FFFFFF'],
            layout: 'emblem',
          },
        ],
        recap: [
          'The sole non-rectangular sovereign flag on Earth.',
          'Its constitution includes a strict Euclidean ruler-and-compass drawing specification.',
          'The twin-triangle silhouette preserves traditional South Asian temple & military pennants.',
        ],
        krisCommentary: {
          intro: {
            expression: 'curious',
            text: "How do you standardise a double-triangle flag without people cutting the angles wrong? Nepal actually wrote geometric construction instructions directly into its constitution!",
          },
          anatomy: {
            expression: 'explaining',
            text: "Notice how the blue border wraps smoothly around the step between the upper and lower triangles. You have to construct it step by step with circles and line intersections.",
          },
          meanings: {
            expression: 'happy',
            text: "And crimson isn't random—it matches the Lali Gurans rhododendron blossoms that turn Nepali mountain hillsides bright red in spring.",
          },
          evolution: {
            expression: 'surprised',
            text: "Did you catch that? Before 1962, the sun and moon on Nepal's flag actually had little faces smiling out from the red cloth!",
          },
          recap: {
            expression: 'determined',
            text: "All done with the flag mechanics? Confirm to move on to Nepal's mountain history.",
          },
        },
      },
      history: {
        intro:
          'Shaped by valley kingdoms along Himalayan trade passes and fierce mountain independence, Nepal was never colonised by a foreign European empire.',
        ancientRoots:
          'In southern Nepal’s Lumbini gardens around the 6th–5th century BCE, Siddhartha Gautama—the historical Buddha—was born. Meanwhile, the Kathmandu Valley flourished early under Kirat and Licchavi rulers as a crossroads between Indian plains and Tibetan trade routes.',
        milestones: [
          {
            period: '12th–18th Century',
            title: 'Malla Golden Age of Valley Architecture',
            summary:
              'Kathmandu, Patan, and Bhaktapur thrived as rival Malla city-states famed for wood-carved courtyards, bronze casting, and pagoda-roofed temples.',
          },
          {
            period: '1768–1769',
            title: 'Unification under Prithvi Narayan Shah',
            summary:
              'Starting from the hill state of Gorkha, Prithvi Narayan Shah unified dozens of fragmented principalities into the modern Kingdom of Nepal.',
            keyFigure: 'King Prithvi Narayan Shah',
          },
          {
            period: '1816',
            title: 'Treaty of Sugauli',
            summary:
              'After the Anglo-Nepalese War, Nepal preserved sovereignty while establishing its modern eastern, western, and southern borders with British India.',
          },
          {
            period: '2008–Present',
            title: 'Federal Democratic Republic',
            summary:
              'Following peaceful political transitions, Nepal abolished the 240-year monarchy in 2008 and promulgated a federal democratic constitution in 2015.',
          },
        ],
        modernNation:
          'Today Nepal is a secular federal republic governed across seven provinces, balancing high-altitude hydropower potential, remittances, heritage tourism, and terraced mountain farming.',
        recap: [
          'Lumbini in southern Nepal is the UNESCO-listed birthplace of Siddhartha Gautama (Buddha).',
          'Malla kings created the Kathmandu Valley’s renowned Durbar Squares.',
          'Unified in 1768–1769, Nepal retained formal independence throughout the colonial era.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "Trade through high Himalayan passes made the Kathmandu Valley rich enough to build some of Asia's most intricate courtyard architecture.",
          },
          roots: {
            expression: 'curious',
            text: "Lumbini sits down near the flat southern border, whereas high-altitude Buddhist monasteries developed far north—geography links Nepal's plains and peaks closely.",
          },
          timeline: {
            expression: 'explaining',
            text: "Prithvi Narayan Shah famously described unified Nepal as 'a yam between two boulders'—recognising early on that diplomacy between northern and southern neighbours mattered.",
          },
          modern: {
            expression: 'happy',
            text: "Nepal's transition in 2008 and its 2015 constitution opened a brand-new republican chapter.",
          },
          recap: {
            expression: 'proud',
            text: "Chapter 2 finished! Next up: the steepest vertical geography lesson on the planet.",
          },
        },
      },
      country: {
        intro:
          'Few places on Earth pack such extreme elevation contrast into so narrow a strip of land—rising from under 70 metres above sea level to 8,848.86 metres.',
        landscapeOverview:
          'Nepal divides neatly into three parallel east-west belts: the low alluvial Terai plains in the south, the steep forested Mid-Hills (including the Kathmandu and Pokhara valleys), and the High Himalayas along the northern border.',
        climateAndEcosystems:
          'Because altitude drops temperature roughly 6.5°C per vertical kilometre, ecosystems change abruptly from subtropical grasslands sheltering greater one-horned rhinos and Bengal tigers in Chitwan to alpine snowfields frequented by snow leopards.',
        features: [
          {
            name: 'Mount Everest (Sagarmatha)',
            category: 'Mountain',
            coords: [86.9250, 27.9881],
            metric: '8,848.86 m',
            summary: 'Earth’s highest mountain above sea level, shared on the crest between Nepal and Tibet (China).',
          },
          {
            name: 'Annapurna Massif & Kali Gandaki',
            category: 'Mountain',
            coords: [83.8203, 28.5961],
            metric: '8,091 m peak',
            summary: 'Home to one of the deepest river gorges in the world carved between Annapurna I and Dhaulagiri.',
          },
          {
            name: 'Chitwan National Park',
            category: 'National Park',
            coords: [84.3333, 27.5000],
            metric: '952 km² (UNESCO)',
            summary: 'Subtropical Terai riverine reserve famous for conservation of the greater one-horned rhinoceros.',
          },
        ],
        majorCities: [
          { name: 'Kathmandu', role: 'National Capital', coords: [85.3240, 27.7172] },
          { name: 'Pokhara', role: 'Lake Gateway to Annapurna', coords: [83.9856, 28.2096] },
          { name: 'Lalitpur (Patan)', role: 'Historic Artisan City', coords: [85.3188, 27.6644] },
        ],
        recap: [
          'Three distinct elevation belts—Terai lowlands, Mid-Hills, High Himalayas—run parallel east to west.',
          'Mount Everest stands at 8,848.86 m, officially re-measured jointly in 2020.',
          'Subtropical jungles and alpine glaciers sit barely 150 km apart.',
        ],
        krisCommentary: {
          intro: {
            expression: 'excited',
            text: "Look at the vertical slice of Nepal—it's practically a staircase to the edge of the troposphere!",
          },
          landscape: {
            expression: 'explaining',
            text: "The Kali Gandaki river actually existed before parts of the Himalayas finished rising, so it sawed a canyon straight down between two 8,000-metre giants.",
          },
          climate: {
            expression: 'surprised',
            text: "It always catches travellers off guard: southern Nepal has humid monsoon forests with rhinoceroses, just a short flight from glacial base camps!",
          },
          landmarks: {
            expression: 'happy',
            text: "Pokhara sits beside Phewa Lake with the Annapurna skyline reflected right in the water on clear mornings.",
          },
          recap: {
            expression: 'determined',
            text: "Ready for the last chapter on Nepal? Wait until you see how their calendar works.",
          },
        },
      },
      didYouKnow: {
        intro:
          'Mountain life, calendar traditions, and alpine feats give Nepal memorable distinctions.',
        items: [
          {
            category: 'Tradition',
            title: 'Living by the Bikram Sambat Calendar',
            detail:
              'Nepal’s official civil calendar, Bikram Sambat, runs roughly 56.7 years ahead of the Gregorian calendar—meaning New Year (Baishakh 1) falls in mid-April.',
          },
          {
            category: 'Geography',
            title: 'A 15-Minute Offset Time Zone',
            detail:
              'Nepal Standard Time sits at UTC+05:45—one of only a handful of nations using a quarter-hour time offset, aligned to Mount Gaurishankar’s meridian.',
          },
          {
            category: 'Culture',
            title: 'Eight of Fourteen 8,000-Metre Summits',
            detail:
              'Everest, Kangchenjunga, Lhotse, Makalu, Cho Oyu, Dhaulagiri, Manaslu, and Annapurna all stand partly or wholly inside Nepal, making Sherpa mountaineers central to Himalayan exploration.',
          },
          {
            category: 'Nature',
            title: 'World’s Highest Freshwater Lakes System',
            detail:
              'The Gokyo Lakes at 4,700–5,000 metres in Sagarmatha National Park form the highest freshwater wetland complex recognised under the Ramsar Convention.',
          },
        ],
        recap: [
          'Bikram Sambat official dates sit ~57 years ahead of the Gregorian calendar.',
          'Nepal’s UTC+05:45 time zone is calibrated to Mount Gaurishankar.',
          'Eight of Earth’s fourteen 8,000ers lie in Nepal.',
        ],
        krisCommentary: {
          intro: {
            expression: 'curious',
            text: "Wait until you check your watch in Kathmandu—UTC+5:45!",
          },
          discoveriesA: {
            expression: 'surprised',
            text: "Bikram Sambat means newspapers in Nepal already printed the 2080s years while the rest of the world was in the 2020s!",
          },
          discoveriesB: {
            expression: 'happy',
            text: "And Sherpa climbers don't just guide—they hold the knowledge that has made safe Himalayan high-altitude expeditions possible.",
          },
          recap: {
            expression: 'proud',
            text: "Nepal is ready for MY ATLAS! Confirm chapter completion to earn that twin-triangle country stamp.",
          },
        },
      },
    },
    krisCompletion: {
      expression: 'proud',
      text: "Twin pennants secured! Nepal is officially stamped in your MY ATLAS journal.",
    },
    sources: [
      { title: 'Constitution of Nepal (Schedule 1 — National Flag)', publisher: 'Nepal Law Commission', url: 'https://lawcommission.gov.np', year: '2015' },
      { title: 'Joint Announcement of Mount Everest Height (8,848.86 m)', publisher: 'Survey Department of Nepal', url: 'https://dos.gov.np', year: '2020' },
      { title: 'Lumbini & Chitwan National Park', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org', year: '2024' },
    ],
  },

  kh: {
    code: 'kh',
    coverageStatus: 'complete',
    chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
    partA: {
      introHook:
        'Centered on a broad lowland basin watered by the Mekong and the remarkable Tonlé Sap lake, Cambodia preserves the monumental temple complexes of the ancient Khmer Empire.',
      locationExplanation:
        'Situated on the Indochinese Peninsula in Mainland Southeast Asia, Cambodia borders Thailand to the northwest, Laos to the northeast, Vietnam to the east, and opens onto the Gulf of Thailand in the southwest.',
      nationalHighlight:
        'Cambodia is one of very few nations whose flag depicts an identifiable architectural monument—the three central towers of Angkor Wat.',
      krisA1: {
        expression: 'excited',
        text: "Look right into the white middle band of Cambodia's flag—that silhouette isn't decorative scrollwork, it's the real stone silhouette of Angkor Wat!",
      },
      krisA2: {
        expression: 'explaining',
        text: "On the map, notice how Phnom Penh sits right where the Mekong meets the Tonlé Sap river in southern Cambodia.",
      },
      krisA3: {
        expression: 'happy',
        text: "With Khmer as its national language and over 16.9 million residents, Cambodia blends river life with extraordinary stone heritage.",
      },
    },
    chapters: {
      flag: {
        intro:
          'Cambodia’s tricolour of deep blue and crimson prominently showcases a detailed white illustration of Angkor Wat, tying modern nationhood directly to 12th-century Khmer architecture.',
        adoptedDate: 'Re-adopted 29 June 1993 (originally introduced 1948)',
        designerOrOrigin: 'Derived from royal/national banners established in 1948 prior to full independence',
        overview:
          'Horizontal bands in 1:2:1 height proportions—blue top and bottom framing a wider red centre strip bearing a white depiction of Angkor Wat’s three visible towers.',
        symbolsAndColors: [
          {
            name: 'Royal Blue',
            hex: '#032EA1',
            proportionNote: 'Top and bottom quarter-height stripes',
            officialMeaning:
              'Represents Cambodia’s royalty, peaceful skies, and the motto linking nation, religion, and monarch.',
          },
          {
            name: 'Red',
            hex: '#E00025',
            proportionNote: 'Wide central half-height band',
            officialMeaning:
              'Signifies the nation, bravery, and the determination of the Cambodian people.',
          },
          {
            name: 'White Angkor Wat Silhouette',
            hex: '#FFFFFF',
            proportionNote: 'Centred 12th-century temple emblem',
            officialMeaning:
              'Stands for cultural heritage, integrity, and spiritual devotion.',
          },
        ],
        evolution: [
          {
            era: '1948–1970',
            title: 'Kingdom of Cambodia Original Banner',
            summary: 'Introduced the 1:2:1 blue-red-blue design with the detailed white Angkor Wat silhouette.',
            colors: ['#032EA1', '#E00025', '#FFFFFF'],
            layout: 'horizontal',
          },
          {
            era: '1970–1993',
            title: 'Successive Turbulent Regimes',
            summary: 'Several flags replaced or altered the design through civil conflict, though Angkor Wat remained on every regime’s emblem.',
            colors: ['#DA121A', '#FCDD09'],
            layout: 'emblem',
          },
          {
            era: '1993–Present',
            title: 'Constitutional Monarchy Restoration',
            summary: 'Restored the original 1948 national flag in 1993 under UN-brokered democratic elections.',
            colors: ['#032EA1', '#E00025', '#FFFFFF'],
            layout: 'horizontal',
          },
        ],
        recap: [
          'Only a handful of sovereign flags depict an actual building; Cambodia’s features Angkor Wat.',
          'Bands follow an asymmetric 1:2:1 ratio (blue-red-blue).',
          'Re-adopted cleanly in 1993 from the 1948 independence banner.',
        ],
        krisCommentary: {
          intro: {
            expression: 'curious',
            text: "Notice how rare buildings are on national flags? You've got Cambodia's Angkor Wat and Afghanistan's mosque emblem—not many others!",
          },
          anatomy: {
            expression: 'explaining',
            text: "Look at the band spacing: the middle red stripe is double the thickness of the top and bottom blue stripes so Angkor Wat has breathing room.",
          },
          meanings: {
            expression: 'explaining',
            text: "Even through drastic political changes between 1970 and 1993, every government kept Angkor Wat at the heart of its flag design.",
          },
          evolution: {
            expression: 'happy',
            text: "Restoring the crisp 1948 banner in 1993 reconnected Cambodia to its post-colonial independence era.",
          },
          recap: {
            expression: 'determined',
            text: "Ready to explore the empire that carved Angkor Wat out of sandstone?",
          },
        },
      },
      history: {
        intro:
          'From hydraulic cities built by Khmer engineers to resilient modern recovery after twentieth-century tragedy, Cambodia’s history runs deep.',
        ancientRoots:
          'Early Mekong Delta maritime kingdoms like Funan (1st–6th century CE) and Chenla forged regional trade links with India and China, adopting Sanskrit terminology, Hindu-Buddhist cosmology, and brick-temple engineering.',
        milestones: [
          {
            period: '802–1431 CE',
            title: 'The Angkor / Khmer Empire',
            summary:
              'Founded by Jayavarman II, Angkor grew into one of the largest pre-industrial urban complexes on Earth, peaking under Suryavarman II (builder of Angkor Wat) and Jayavarman VII.',
            keyFigure: 'Suryavarman II & Jayavarman VII',
          },
          {
            period: '1863–1953',
            title: 'French Protectorate',
            summary:
              'King Norodom signed a protectorate treaty with France in 1863; Cambodia regained full independence in 1953 under King Norodom Sihanouk.',
            keyFigure: 'Norodom Sihanouk',
          },
          {
            period: '1975–1979',
            title: 'Khmer Rouge Regime',
            summary:
              'Under Pol Pot’s radical agrarian dictatorship, cities were emptied and an estimated 1.5–2 million Cambodians perished from execution, forced labour, and famine.',
          },
          {
            period: '1991–Present',
            title: 'Peace Agreements & Restoration',
            summary:
              'The 1991 Paris Peace Accords restored the constitutional monarchy in 1993 and initiated decades of rebuilding heritage and infrastructure.',
          },
        ],
        modernNation:
          'Modern Cambodia combines agriculture, garment manufacturing, and heritage conservation around Siem Reap and Phnom Penh while rebuilding institutions for a predominantly young population.',
        recap: [
          'The Khmer Empire built vast hydraulic reservoirs (barays) supporting Angkor’s million-scale urban zone.',
          'Cambodia secured independence from French protectorate rule in 1953.',
          'Rebuilding after the late-1970s genocide remains central to modern Cambodian civic memory.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "To understand Cambodia, it helps to see Angkor not just as one temple, but as an entire hydraulic city built around huge stone reservoirs.",
          },
          roots: {
            expression: 'curious',
            text: "Laser scanning from aircraft (LiDAR) under jungle canopies recently showed Angkor's city streets stretched far wider than archaeologists once believed.",
          },
          timeline: {
            expression: 'explaining',
            text: "Reading about the late 1970s is sobering—understanding how thoroughly society was disrupted makes the resilience of Cambodia's families and artists stand out.",
          },
          modern: {
            expression: 'happy',
            text: "Today Cambodia has one of the youngest populations in Southeast Asia, leading heritage preservation around Siem Reap.",
          },
          recap: {
            expression: 'proud',
            text: "History chapter complete! Next, let's see why Cambodia's biggest lake literally changes direction twice a year.",
          },
        },
      },
      country: {
        intro:
          'Cambodia’s central plain acts like a shallow bowl ringed by mountains, governed by the annual flood pulse of the Mekong River.',
        landscapeOverview:
          'Central lowlands house the Tonlé Sap lake and Mekong alluvial floodplains, flanked to the southwest by the Cardamom and Dâmrei Mountains along the coast and to the north by the Dângrêk sandstone escarpment.',
        climateAndEcosystems:
          'Tropical monsoon seasons drive alternating wet floods (May–October) and dry heat (November–April), sustaining flooded mangrove-like freshwater forests around Tonlé Sap that serve as Southeast Asia’s crucial fish nursery.',
        features: [
          {
            name: 'Tonlé Sap Lake',
            category: 'Lake',
            coords: [104.0, 12.88],
            metric: 'Expands ~2,500 -> 16,000 km² seasonally',
            summary: 'Southeast Asia’s largest freshwater lake; its connecting river reverses direction seasonally.',
          },
          {
            name: 'Angkor Archaeological Park',
            category: 'Landmark',
            coords: [103.8670, 13.4125],
            metric: '400+ km² (UNESCO)',
            summary: 'Sprawling temple-and-canal complex containing Angkor Wat, Bayon, and Ta Prohm.',
          },
          {
            name: 'Cardamom Mountains (Phnom Aural)',
            category: 'Mountain',
            coords: [104.17, 12.03],
            metric: '1,813 m (highest peak)',
            summary: 'Dense rainforest range sheltering clouded leopards, Asian elephants, and Siamese crocodiles.',
          },
        ],
        majorCities: [
          { name: 'Phnom Penh', role: 'National Capital (River Confluence)', coords: [104.9282, 11.5564] },
          { name: 'Siem Reap', role: 'Gateway to Angkor', coords: [103.8564, 13.3671] },
          { name: 'Battambang', role: 'Agricultural & Heritage Hub', coords: [103.1982, 13.0957] },
        ],
        recap: [
          'The Tonlé Sap River flows northwest into the lake during monsoon rains and drains southeast in dry season.',
          'Flooded forests around Tonlé Sap supply a huge share of Cambodia’s protein through freshwater fisheries.',
          'The Cardamom Mountains protect one of Indochina’s last intact rainforest corridors.',
        ],
        krisCommentary: {
          intro: {
            expression: 'excited',
            text: "Look closely at Tonlé Sap Lake on the map—this might be the single coolest river trick in all of Asia!",
          },
          landscape: {
            expression: 'surprised',
            text: "Wait for this: during monsoon season, the Mekong surges so high it literally forces the Tonlé Sap River to flow backwards uphill into the lake, swelling it up to six times its dry-season size!",
          },
          climate: {
            expression: 'explaining',
            text: "When the dry season arrives, all that stored water drains back out, leaving rich silt behind for farmers and driving huge fish migrations.",
          },
          landmarks: {
            expression: 'happy',
            text: "At Ta Prohm near Siem Reap, massive silk-cotton tree roots still drape straight over the ancient sandstone walls.",
          },
          recap: {
            expression: 'determined',
            text: "One more chapter left in Cambodia—let's check the Did You Know dossier.",
          },
        },
      },
      didYouKnow: {
        intro:
          'Architecture, river hydrology, and script design reveal clever details across Cambodian culture.',
        items: [
          {
            category: 'Architecture',
            title: 'World’s Largest Religious Monument',
            detail:
              'Measured by total enclosure area (~162.6 hectares including its massive outer moat), Angkor Wat ranks as the largest religious complex ever constructed.',
          },
          {
            category: 'Culture',
            title: 'Khmer Holds a Script Length Distinction',
            detail:
              'Used since the 7th century, the Khmer alphabet contains 74 letters (consonants, dependent vowels, and independent vowels)—recognised among the largest alphasyllabary alphabets still in everyday use.',
          },
          {
            category: 'Geography',
            title: 'Floating Villages on Stilts',
            detail:
              'Communities on Tonlé Sap such as Kampong Phluk build houses on wooden stilts up to 8–9 metres tall to stay dry above seasonal floodwaters.',
          },
          {
            category: 'Food',
            title: 'Prahok & River Flavours',
            detail:
              'Cambodian cuisine is known for subtle, balanced aromatics—lemongrass, galangal, turmeric, and kaffir lime pounded into kroeung pastes paired with fermented fish (prahok).',
          },
        ],
        recap: [
          'Angkor Wat covers roughly 162.6 hectares within its rectangular moat.',
          'Khmer script preserves over 70 characters descended from ancient South Indian Brahmi.',
          'Stilt and floating villages adapt directly to Tonlé Sap’s dramatic seasonal water swings.',
        ],
        krisCommentary: {
          intro: {
            expression: 'happy',
            text: "Last stop in Cambodia! Let's appreciate how both ancient stone and wooden stilt houses solved water engineering.",
          },
          discoveriesA: {
            expression: 'explaining',
            text: "Nine-metre wooden stilts look surreal in the dry season—people climb high ladders up to their front doors, then pull boats right up to the porch in October.",
          },
          discoveriesB: {
            expression: 'curious',
            text: "And kroeung spice pastes smell incredible—lemongrass and wild lime rather than heavy chilli heat.",
          },
          recap: {
            expression: 'proud',
            text: "All four chapters wrapped up cleanly! Claim your Cambodia stamp in MY ATLAS.",
          },
        },
      },
    },
    krisCompletion: {
      expression: 'proud',
      text: "Angkor Wat, reversing rivers, and all four chapters complete—Cambodia is now stamped in your MY ATLAS!",
    },
    sources: [
      { title: 'Angkor World Heritage Property', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/list/668', year: '2024' },
      { title: 'Tonlé Sap Biosphere & Hydrology', publisher: 'Mekong River Commission', url: 'https://www.mrcmekong.org', year: '2023' },
      { title: 'Cambodia Demographic Profile', publisher: 'World Bank / UN DESA', url: 'https://data.worldbank.org/country/cambodia', year: '2023' },
    ],
  },

  kr: {
    code: 'kr',
    coverageStatus: 'complete',
    chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
    partA: {
      introHook:
        'Occupying the rugged southern half of the Korean Peninsula, South Korea blends ancient scholar-kingdom heritage with one of the world’s most connected technology economies.',
      locationExplanation:
        'Located in Eastern Asia on the southern half of the Korean Peninsula, South Korea is bordered by North Korea across the 38th-parallel Demilitarized Zone (DMZ) and surrounded on three sides by the Yellow Sea, Korea Strait, and East Sea.',
      nationalHighlight:
        'Its phonetic alphabet, Hangul—commissioned in the 1440s so everyday citizens could learn to read swiftly—ranks among the most scientifically designed writing systems ever invented.',
      krisA1: {
        expression: 'happy',
        text: "South Korea! Look at the four sets of black bars surrounding that red-and-blue swirl—there's a whole philosophy of balance built right into the Taegukgi.",
      },
      krisA2: {
        expression: 'explaining',
        text: "On the peninsula map, Seoul sits in the northwest along the Han River, ringed by granite mountains.",
      },
      krisA3: {
        expression: 'curious',
        text: "51.7 million residents on a mountainous peninsula roughly the size of Iceland—that density explains why coastal cities and rail links here are so tightly woven together.",
      },
    },
    chapters: {
      flag: {
        intro:
          'Named the Taegukgi ("Supreme Ultimate flag"), South Korea’s flag pairs traditional East Asian cosmology with modern national identity.',
        adoptedDate: '25 January 1950 (current Republic of Korea specification; origins 1882–1883)',
        designerOrOrigin: 'Introduced by Joseon envoy Bak Yeong-hyo aboard ship to Japan in 1882',
        overview:
          'A white field bearing a red-and-blue interlocking Taegeuk circle in the centre, flanked diagonally by four distinct black trigrams (Gwae).',
        symbolsAndColors: [
          {
            name: 'White Background',
            hex: '#FFFFFF',
            proportionNote: 'Full 2:3 field',
            officialMeaning:
              'Official Ministry of the Interior guidelines explain white as brightness, purity, and Korea’s traditional preference for peace-loving white clothing.',
          },
          {
            name: 'Taegeuk (Red & Blue Circle)',
            hex: '#CD2E3A',
            proportionNote: 'Centred circle split cleanly into red and blue halves by an S-curve',
            officialMeaning:
              'Represents cosmic harmony between opposing yet complementary forces: red (Yang / active warm energy) above and blue (Yin / calm receptive energy) below.',
          },
          {
            name: 'Four Black Trigrams (Geon, Gon, Gam, Ri)',
            hex: '#000000',
            proportionNote: 'Diagonal bars in each corner',
            officialMeaning:
              'Borrowed from classical I Ching cosmology to depict sky (upper-left), earth (lower-right), water (upper-right), and fire (lower-left) rotating harmoniously around the Taegeuk.',
          },
        ],
        evolution: [
          {
            era: '1882',
            title: 'Bak Yeong-hyo’s Early Taegeukgi',
            summary: 'First flown publicly by Joseon diplomats in 1882 and adopted by King Gojong in March 1883.',
            colors: ['#FFFFFF', '#CD2E3A', '#0047A0'],
            layout: 'emblem',
          },
          {
            era: '1949–Present',
            title: 'Republic of Korea Standardised Taegukgi',
            summary: 'Formalised exact 2:3 ratio, bar thickness, and diagonal symmetry for the modern Republic of Korea.',
            colors: ['#FFFFFF', '#CD2E3A', '#0047A0'],
            layout: 'emblem',
          },
        ],
        recap: [
          'The red-and-blue Taegeuk symbolises complementary cosmic forces in constant motion.',
          'The four corner trigrams stand for heaven (sky), earth, water, and fire.',
          'Officially flown since Joseon diplomacy in 1882–1883 and standardised in 1949–1950.',
        ],
        krisCommentary: {
          intro: {
            expression: 'curious',
            text: "Each corner of the Taegukgi carries a different pattern of solid and broken bars—none of the four corners are identical!",
          },
          anatomy: {
            expression: 'explaining',
            text: "Read them clockwise: three solid bars top-left for heaven, two broken plus solid top-right for water, three broken bottom-right for earth, and solid-broken-solid bottom-left for fire.",
          },
          meanings: {
            expression: 'happy',
            text: "It's neat how the white cloth links back to centuries when Koreans wore undyed natural hemp and cotton garments.",
          },
          evolution: {
            expression: 'explaining',
            text: "Standardising the exact curves and corner spacing in 1949 ended decades of hand-drawn variations.",
          },
          recap: {
            expression: 'determined',
            text: "Flag inspected! Next, let's trace Korea's history from Three Kingdoms to modern transformation.",
          },
        },
      },
      history: {
        intro:
          'Korea developed a distinct language, ceramic tradition, and printing heritage over centuries of unified peninsular dynasties before rapid 20th-century upheaval.',
        ancientRoots:
          'During the Three Kingdoms period (Goguryeo, Baekje, and Silla; 1st century BCE–7th century CE), kingdoms across the peninsula adopted Buddhism, forged ironwork, and constructed astronomical observatories like Cheomseongdae in Gyeongju.',
        milestones: [
          {
            period: '918–1392',
            title: 'Goryeo Dynasty',
            summary:
              'Gave Korea its international name; monks carved the Tripitaka Koreana onto over 81,000 wooden blocks and artisans produced the earliest known movable metal-type books in 1234–1377.',
          },
          {
            period: '1392–1897',
            title: 'Joseon Dynasty & Hangul',
            summary:
              'Capital established at Hanyang (modern Seoul); King Sejong the Great promulgated Hangul in 1446 so common people could master reading without years of classical Chinese study.',
            keyFigure: 'King Sejong the Great',
          },
          {
            period: '1910–1953',
            title: 'Colonial Rule, Division & Korean War',
            summary:
              'Imperial Japan annexed Korea from 1910 to 1945. Post-WWII Cold War division led to separate states in 1948 and the devastating Korean War (1950–1953 armistice).',
          },
          {
            period: '1960s–Present',
            title: 'Miracle on the Han River & Democracy',
            summary:
              'South Korea shifted from an impoverished post-war country into a global leader in semiconductors, shipbuilding, and electronics, consolidating full democracy in 1987.',
          },
        ],
        modernNation:
          'Today a vibrant presidential democracy, South Korea leads global research spending per capita alongside internationally influential cinema, design, and music.',
        recap: [
          'Korean metal movable-type printing (Jikji, 1377) predates Gutenberg’s European press by decades.',
          'King Sejong introduced Hangul in 1446 specifically to boost everyday literacy.',
          'South Korea transitioned into full democracy in 1987 alongside dramatic economic growth.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "Wait until you see how much printing technology came out of medieval Korea—before Europe's Renaissance!",
          },
          roots: {
            expression: 'surprised',
            text: "In 1377, Korean monks printed Jikji using movable cast metal type—nearly eighty years before Gutenberg's press in Mainz!",
          },
          timeline: {
            expression: 'excited',
            text: "And King Sejong's Hangul letters in 1446 were literally shaped to mimic the position of your tongue and lips when speaking each sound.",
          },
          modern: {
            expression: 'happy',
            text: "Seeing South Korea transform from war ruins in 1953 into a robotics and green-transit leader within two lifetimes is remarkable.",
          },
          recap: {
            expression: 'proud',
            text: "History chapter wrapped! Let's check the granite mountains and tidal islands of the peninsula.",
          },
        },
      },
      country: {
        intro:
          'Mountains cover roughly 70% of South Korea, dropping toward deeply indented southern and western tidal coasts studded with more than 3,000 islands.',
        landscapeOverview:
          'The Taebaek Mountain Range runs like a steep spine close to the eastern coast, leaving narrow rocky beaches facing the East Sea while sending longer rivers—the Han and Nakdong—flowing west and south across alluvial basins.',
        climateAndEcosystems:
          'A humid continental and humid subtropical monsoon climate delivers four distinct seasons: mild blossom springs, warm rainy summers, crisp scarlet-maple autumns, and cold, bright Siberian winters.',
        features: [
          {
            name: 'Hallasan (Jeju Volcanic Island)',
            category: 'Island',
            coords: [126.5312, 33.3617],
            metric: '1,947 m (highest peak)',
            summary: 'Shield volcano crowning subtropical Jeju Island, famed for lava tubes and crater lakes.',
          },
          {
            name: 'Seoraksan National Park',
            category: 'Mountain',
            coords: [128.4655, 38.1194],
            metric: 'Taebaek Range',
            summary: 'Jagged granite ridges and forested valleys along the northeastern mountain spine.',
          },
          {
            name: 'Han River Basin',
            category: 'River',
            coords: [126.97, 37.53],
            metric: '494 km',
            summary: 'Flows directly through the heart of Seoul toward the Yellow Sea tidal flats.',
          },
        ],
        majorCities: [
          { name: 'Seoul', role: 'National Capital', coords: [126.9780, 37.5665] },
          { name: 'Busan', role: 'Deep-Water Maritime Port', coords: [129.0756, 35.1796] },
          { name: 'Incheon', role: 'Yellow Sea Gateway & Airport Hub', coords: [126.7052, 37.4563] },
        ],
        recap: [
          'The Taebaek Range hugs the east coast, draining longer rivers toward the western and southern plains.',
          'Jeju’s volcanic Hallasan (1,947 m) is South Korea’s tallest peak.',
          'Korea experiences four sharp seasons shaped by East Asian monsoon winds.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "Notice how asymmetric the peninsula's mountains are? East coast drops straight into deep blue water, while the west coast spreads out into huge mudflats and islands.",
          },
          landscape: {
            expression: 'curious',
            text: "Look down south at Jeju Island—it formed from volcanic eruptions entirely separate from the mainland's granite backbone.",
          },
          climate: {
            expression: 'happy',
            text: "Dry winters and crisp autumns make hiking granite trails around Seoul a national pastime—locals call mountain trekking almost a weekend ritual.",
          },
          landmarks: {
            expression: 'explaining',
            text: "Busan sits on the southeastern corner facing the Korea Strait, linking the whole country's container shipping to the Pacific.",
          },
          recap: {
            expression: 'determined',
            text: "Final chapter next: fermented food science, Hangul Day, and mudflats!",
          },
        },
      },
      didYouKnow: {
        intro:
          'Every country keeps surprises hidden in everyday language, coastal mud, and traditional architecture.',
        items: [
          {
            category: 'Innovation',
            title: 'Hangul Day Celebrates an Alphabet',
            detail:
              'South Korea observes a dedicated national holiday (9 October) honouring the 1446 publication of Hunminjeongeum, the manual introducing Hangul.',
          },
          {
            category: 'Architecture',
            title: 'Ondol Radiant Underfloor Heating',
            detail:
              'For more than 2,000 years, Korean homes channelled warm smoke from kitchen hearths horizontally beneath flat stone floors—inspiring modern hydronic floor heating.',
          },
          {
            category: 'Food',
            title: 'Kimjang Communal Fermentation',
            detail:
              'Recognised by UNESCO, autumn Kimjang gathers families and neighbours to prepare spiced, fermented kimchi together to last through cold winter months.',
          },
          {
            category: 'Nature',
            title: 'UNESCO Tidal Flats (Getbol)',
            detail:
              'South Korea’s southwestern Getbol mudflats sustain hundreds of migratory bird species between Siberia and Australia along the East Asian–Australasian Flyway.',
          },
        ],
        recap: [
          'Hangul is celebrated annually on its own national holiday (9 October).',
          'Traditional ondol stone floors pioneered whole-room radiant heating millennia ago.',
          'Getbol coastal mudflats are UNESCO-listed migratory bird refuges.',
        ],
        krisCommentary: {
          intro: {
            expression: 'happy',
            text: "Ready for four details you can't guess just from a city skyline?",
          },
          discoveriesA: {
            expression: 'surprised',
            text: "Having kitchen fires automatically heat your bedroom stones two thousand years ago with Ondol—practical engineering at its best.",
          },
          discoveriesB: {
            expression: 'happy',
            text: "And a national holiday just for celebrating an alphabet? As a geography nerd, I love that.",
          },
          recap: {
            expression: 'proud',
            text: "All four South Korea chapters verified! Tap complete to unlock your stamp.",
          },
        },
      },
    },
    krisCompletion: {
      expression: 'proud',
      text: "From Hangul to Hallasan, South Korea is now recorded in your MY ATLAS journal!",
    },
    sources: [
      { title: 'National Flag (Taegukgi) Specifications', publisher: 'Ministry of the Interior and Safety, ROK', url: 'https://www.mois.go.kr', year: '2024' },
      { title: 'Getbol, Korean Tidal Flats & Kimjang', publisher: 'UNESCO World Heritage & ICH', url: 'https://whc.unesco.org', year: '2021' },
      { title: 'Republic of Korea Statistics', publisher: 'World Bank / UN DESA', url: 'https://data.worldbank.org', year: '2023' },
    ],
  },

  cn: {
    code: 'cn',
    coverageStatus: 'complete',
    chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
    partA: {
      introHook:
        'Spanning East Asia from Pacific estuaries to the Tibetan Plateau and Gobi steppe, China encompasses millennia of continuous civilisation and dramatic physical contrast.',
      locationExplanation:
        'Occupying much of eastern Asia, China borders 14 countries on land—more land neighbours than any country except Russia—and opens east onto the Yellow, East China, and South China Seas.',
      nationalHighlight:
        'With roughly 9.6 million square kilometres across five geographical regions, its two great river systems—the Yellow River and the Yangtze—nourished early agrarian states.',
      krisA1: {
        expression: 'friendly',
        text: "Next stop: China. Notice those five golden stars tucked neatly in the upper corner—four smaller stars tilted purposefully toward the large one.",
      },
      krisA2: {
        expression: 'explaining',
        text: "Look at the map elevation contrast: flat coastal plains in the east, towering plateaus way out in the west, and Beijing up near the northern rim.",
      },
      krisA3: {
        expression: 'curious',
        text: "Despite spanning the width of nearly five geographical time zones, the entire country keeps one single official clock—Beijing Time!",
      },
    },
    chapters: {
      flag: {
        intro:
          'Adopted shortly before the founding of the People’s Republic in 1949, the "Five-Star Red Flag" was selected from nearly three thousand public contest submissions.',
        adoptedDate: '27 September 1949 (first raised 1 October 1949)',
        designerOrOrigin: 'Designed by economist and graphic artist Zeng Liansong',
        overview:
          'A vivid red 2:3 banner featuring one large golden-yellow five-pointed star in the upper hoist corner accompanied by an arc of four smaller yellow stars, each rotated so one point aims squarely at the large star’s centre.',
        symbolsAndColors: [
          {
            name: 'Red Field',
            hex: '#EE1C25',
            proportionNote: 'Full 2:3 field',
            officialMeaning:
              'Official constitutional symbolism denotes the Communist revolution; red is also deeply rooted in historic Chinese festive culture as an auspicious colour.',
          },
          {
            name: 'Large Golden Star',
            hex: '#FFFF00',
            proportionNote: 'Upper hoist canton',
            officialMeaning:
              'Represents the leadership of the Communist Party of China.',
          },
          {
            name: 'Four Smaller Golden Stars',
            hex: '#FFFF00',
            proportionNote: 'Arched beside the main star, pointing toward its centre',
            officialMeaning:
              'Represent the four social classes originally cited in 1949 coalition unity (workers, peasants, urban petty bourgeoisie, and national bourgeoisie) united around the central leadership.',
          },
        ],
        evolution: [
          {
            era: '1889–1912',
            title: 'Qing Dynasty Dragon Banner',
            summary: 'Golden-yellow standard bearing an azure dragon catching the sun.',
            colors: ['#F2C94C', '#1D4ED8'],
            layout: 'emblem',
          },
          {
            era: '1912–1928',
            title: 'Five-Coloured Republic Banner',
            summary: 'Early Republic of China horizontal stripes representing major ethnic groups.',
            colors: ['#D80027', '#F2C94C', '#1D4ED8', '#FFFFFF', '#111111'],
            layout: 'horizontal',
          },
          {
            era: '1949–Present',
            title: 'Five-Star Red Flag',
            summary: 'Zeng Liansong’s contest-winning design adopted in September 1949.',
            colors: ['#EE1C25', '#FFFF00'],
            layout: 'canton',
          },
        ],
        recap: [
          'Designed by Zeng Liansong out of 2,992 public submissions in 1949.',
          'Each of the four smaller stars is tilted so one point aims directly at the centre of the large star.',
          'Earlier Chinese flags included the Qing azure dragon and the 1912 five-stripe banner.',
        ],
        krisCommentary: {
          intro: {
            expression: 'curious',
            text: "Look carefully at those four small stars—they aren't upright! Every single one is tilted slightly.",
          },
          anatomy: {
            expression: 'explaining',
            text: "Draw an imaginary line through the axis of each small star and it passes right through the middle of the big star—that's Zeng Liansong's geometric touch.",
          },
          meanings: {
            expression: 'explaining',
            text: "Interestingly, Zeng had originally placed a hammer-and-sickle inside the big star, and the 1949 committee simplified it out for cleaner graphic balance.",
          },
          evolution: {
            expression: 'happy',
            text: "China's flag history spans everything from the imperial Qing dragon banner to modern geometric stripes.",
          },
          recap: {
            expression: 'determined',
            text: "Confirm below when ready, and let's trace dynasties and invention in Chapter 02.",
          },
        },
      },
      history: {
        intro:
          'Written Chinese script connects records continuously back more than 3,000 years—making China one of the longest continuous literate traditions on Earth.',
        ancientRoots:
          'Oracle bone inscriptions from the Shang Dynasty (c. 1600–1046 BCE) represent the earliest surviving body of Chinese writing, followed by Zhou philosophical flowering in which Confucius, Laozi, and Mencius shaped regional ethics.',
        milestones: [
          {
            period: '221 BCE–220 CE',
            title: 'Qin Unification & Han Golden Era',
            summary:
              'Qin Shi Huang unified warring states, standardised scripts, roads, and axles, and linked early northern walls; the Han Dynasty later opened Silk Road trade toward Central Asia.',
            keyFigure: 'Qin Shi Huang',
          },
          {
            period: '618–1279',
            title: 'Tang & Song Inventions Era',
            summary:
              'Woodblock and movable clay printing, gunpowder, papermaking refinements, paper banknotes, and the magnetic mariner’s compass diffused outward from cosmopolitan Song and Tang cities.',
          },
          {
            period: '1368–1911',
            title: 'Ming & Qing Empires',
            summary:
              'Ming artisans rebuilt the stone-and-brick Great Wall and Forbidden City, while the Qing expanded imperial borders into Inner Asia before facing 19th-century turmoil.',
          },
          {
            period: '1912–Present',
            title: 'Republic, PRC Founding & Reform',
            summary:
              'After the 1911 Xinhai Revolution and decades of conflict, the People’s Republic formed in 1949, followed from 1978 onward by economic reforms that urbanised hundreds of millions.',
          },
        ],
        modernNation:
          'Today the world’s second-largest economy by nominal GDP, China leads global manufacturing, high-speed rail mileage, and renewable equipment manufacturing.',
        recap: [
          'Qin unification (221 BCE) standardised writing, currency, and cart-axle widths.',
          'The Four Great Inventions—papermaking, printing, compass, and gunpowder—transformed global history.',
          'Post-1978 economic opening reshaped China into a major urban industrial power.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "Because Chinese characters express meaning rather than changing drastically with pronunciation, literate readers can still recognise echoes of ancient bronze inscriptions.",
          },
          roots: {
            expression: 'surprised',
            text: "Imagine carving questions onto ox shoulder blades and turtle shells over three thousand years ago—that's how Shang Dynasty oracle bones survived!",
          },
          timeline: {
            expression: 'curious',
            text: "Standardising axle widths under the Qin sounds boring until you realise rutted dirt roads couldn't handle mismatched carts across kingdoms!",
          },
          modern: {
            expression: 'explaining',
            text: "Look at how fast rail and coastal cities expanded since 1978—one of the largest peaceful rural-to-urban shifts in history.",
          },
          recap: {
            expression: 'proud',
            text: "History reviewed! Next up: three giant steps of terrain descending toward the Pacific.",
          },
        },
      },
      country: {
        intro:
          'Geographers often picture China as a giant three-step staircase descending eastward from Tibet’s 4,500-metre roof toward fertile Pacific deltas.',
        landscapeOverview:
          'The highest step is the Qinghai–Tibet Plateau bounded by the Himalayas and Kunlun Mountains. Dropping down forms inland basins and northern steppes (Tarim Basin, Loess Plateau, Gobi margins), and the lowest step holds the densely farmed North China and Yangtze plains.',
        climateAndEcosystems:
          'East Asia’s monsoon brings wet green summers to southern karst valleys and bamboo highlands while leaving northwestern interior deserts—the Taklamakan and Gobi—extremely arid.',
        features: [
          {
            name: 'Yangtze River (Chang Jiang)',
            category: 'River',
            coords: [114.305, 30.593],
            metric: '6,300 km (3rd longest globally)',
            summary: 'Asia’s longest river, cutting through the Three Gorges before emptying past Shanghai.',
          },
          {
            name: 'Qinghai–Tibet Plateau',
            category: 'Mountain',
            coords: [89.0, 32.0],
            metric: 'Avg > 4,500 m',
            summary: 'Earth’s highest and largest plateau, source of the Yangtze, Yellow, and Mekong rivers.',
          },
          {
            name: 'Guilin & South China Karst',
            category: 'Landmark',
            coords: [110.299, 25.274],
            metric: 'UNESCO World Heritage',
            summary: 'Towering limestone peaks sculpted over millions of years by subtropical rainfall.',
          },
        ],
        majorCities: [
          { name: 'Beijing', role: 'National Capital', coords: [116.4074, 39.9042] },
          { name: 'Shanghai', role: 'Yangtze Delta Financial Port', coords: [121.4737, 31.2304] },
          { name: 'Chengdu', role: 'Sichuan Basin Hub', coords: [104.0665, 30.5728] },
        ],
        recap: [
          'China descends eastward in three broad elevation steps from Tibet to coastal deltas.',
          'The 6,300 km Yangtze is Asia’s longest river.',
          'Both extreme arid deserts (Taklamakan) and humid karst forests sit within one country.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "Picture a staircase sloping left-to-right across the map: sky-high Tibet on the left, basins and plateaus in the middle, rich river deltas meeting the ocean on the right.",
          },
          landscape: {
            expression: 'surprised',
            text: "Because most big rivers originate high on that Tibetan step, almost all of China's greatest waterways flow west-to-east!",
          },
          climate: {
            expression: 'happy',
            text: "Bamboo valleys in Sichuan sit right where moist ocean air hits high plateau cliffs—creating prime habitat for wild giant pandas.",
          },
          landmarks: {
            expression: 'explaining',
            text: "Notice Guilin's limestone towers—water slowly dissolved ancient seabed rock into steep green cones.",
          },
          recap: {
            expression: 'determined',
            text: "One last chapter on China—high-speed rail, single time zone, and an ancient canal!",
          },
        },
      },
      didYouKnow: {
        intro:
          'Long-distance engineering, unified clocks, and botanical discoveries stand out across China’s record.',
        items: [
          {
            category: 'Geography',
            title: 'One Time Zone Across Five Geographical Zones',
            detail:
              'Despite stretching nearly 60 degrees of longitude west-to-east, mainland China runs officially on UTC+08:00 (Beijing Time), meaning sunrise in far-west Kashgar happens hours after Shanghai.',
          },
          {
            category: 'Architecture',
            title: 'The 1,776 km Grand Canal',
            detail:
              'Expanded dramatically under the Sui Dynasty (6th–7th century CE), the Beijing–Hangzhou Grand Canal remains the longest human-made waterway on Earth.',
          },
          {
            category: 'Innovation',
            title: 'Largest High-Speed Rail Network',
            detail:
              'China operates over 45,000 kilometres of dedicated high-speed passenger railway tracks—exceeding the rest of the world’s high-speed rail mileage combined.',
          },
          {
            category: 'Nature',
            title: 'Living Fossil Ginkgo Trees',
            detail:
              'Ginkgo biloba survived in wild mountain refuges of eastern China for tens of millions of years while dying out elsewhere, later spreading globally as hardy city shade trees.',
          },
        ],
        recap: [
          'The Grand Canal (1,776 km) is Earth’s longest artificial waterway.',
          'All mainland China officially observes UTC+08:00 Beijing Time.',
          'Wild ginkgo trees survived extinction events inside sheltered eastern Chinese valleys.',
        ],
        krisCommentary: {
          intro: {
            expression: 'happy',
            text: "Let's wrap up China with four standout notes from clocks to living fossils.",
          },
          discoveriesA: {
            expression: 'surprised',
            text: "Imagine eating breakfast at 10 a.m. in summer daylight out west just because the official clock matches Beijing three time zones away!",
          },
          discoveriesB: {
            expression: 'excited',
            text: "And the Grand Canal moved grain barges north-to-south across multiple rivers centuries before steam engines existed.",
          },
          recap: {
            expression: 'proud',
            text: "All four China chapters finished! Collect your MY ATLAS stamp below.",
          },
        },
      },
    },
    krisCompletion: {
      expression: 'proud',
      text: "Five-star flag, three terrain steps, and the Grand Canal—China is officially stamped in MY ATLAS!",
    },
    sources: [
      { title: 'Grand Canal & South China Karst', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org', year: '2024' },
      { title: 'Law of the People’s Republic of China on the National Flag', publisher: 'National People’s Congress', url: 'http://www.npc.gov.cn', year: '2020' },
      { title: 'China Country Profile', publisher: 'World Bank / UN DESA', url: 'https://data.worldbank.org/country/china', year: '2023' },
    ],
  },
  ...ASIA_EXPANSION_A,
  ...ASIA_EXPANSION_B,
  bd: BANGLADESH_DOSSIER,
  ge: GEORGIA_DOSSIER,
  la: LAOS_DOSSIER,
  my: MALAYSIA_DOSSIER,
  mv: MALDIVES_DOSSIER,
  mn: MONGOLIA_DOSSIER,
  om: OMAN_DOSSIER,
  ph: PHILIPPINES_DOSSIER,
  sg: SINGAPORE_DOSSIER,
  lk: SRI_LANKA_DOSSIER,
  uz: UZBEKISTAN_DOSSIER,

  af: AFGHANISTAN_DOSSIER,

  am: ARMENIA_DOSSIER,

  az: AZERBAIJAN_DOSSIER,

  bh: BAHRAIN_DOSSIER,

  bn: BRUNEI_DOSSIER,

  iq: IRAQ_DOSSIER,

  il: ISRAEL_DOSSIER,

  kw: KUWAIT_DOSSIER,

  kg: KYRGYZSTAN_DOSSIER,

  lb: LEBANON_DOSSIER,

  mm: MYANMAR_DOSSIER,

  kp: NORTH_KOREA_DOSSIER,

  ps: PALESTINE_DOSSIER,

  qa: QATAR_DOSSIER,

  sy: SYRIA_DOSSIER,

  tj: TAJIKISTAN_DOSSIER,

  tl: TIMOR_LESTE_DOSSIER,

  tm: TURKMENISTAN_DOSSIER,

  ae: UAE_DOSSIER,

  ye: YEMEN_DOSSIER,
};
