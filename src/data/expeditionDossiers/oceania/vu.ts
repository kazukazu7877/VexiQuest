import type { CountryExpeditionDossier } from '../../../types/expedition';

export const VANUATU_DOSSIER: CountryExpeditionDossier = {
  code: 'vu',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Forming a steep volcanic Y-shape of roughly 83 lush tropical islands across southern Melanesia, Vanuatu preserves over a hundred indigenous languages, continually glowing *Mount Yasur*, and ancestral vine land diving on Pentecost.',
    locationExplanation:
      'Arched northwest to southeast between the Solomon Islands, Fiji, and New Caledonia across the Coral Sea, the Republic of Vanuatu links forested **Espiritu Santo** in the north past central capital island **Efate** down to active volcano island **Tanna**.',
    nationalHighlight:
      'Uniquely governed before 1980 as a dual British–French colonial Condominium, Vanuatu today stands among Earth’s highest per-capita concentrations of distinct living languages unified calmly by shared **Bislama**.',
    krisA1: {
      expression: 'excited',
      text: "Halo! Welcome to Vanuatu! Look right onto the black hoist triangle framed inside that bright yellow Y—a curved golden boar's tusk cradling two crossed *namele* peace ferns!",
    },
    krisA2: {
      expression: 'explaining',
      text: "Follow Vanuatu's islands across the Coral Sea: notice they literally fan upward in a 'Y' fork—exactly mirroring the bold golden-yellow Y-stripe mapped cleanly across the flag!",
    },
    krisA3: {
      expression: 'curious',
      text: "From ancestral vine jumps off jungle towers on Pentecost to fiery Mount Yasur rumbling continually on Tanna—shall we complete Oceania across all four chapters?",
    },
  },
  chapters: {
    flag: {
      intro:
        'Adopted on **18 February 1980** ahead of independence on **30 July 1980**, Vanuatu’s national flag adapted **Kalontas Malon’s** Vanua’aku Pati liberation colours into a distinctive Y-shaped palladium carrying customary ni-Vanuatu emblems.',
      adoptedDate: '18 February 1980 (flown at independence 30 July 1980)',
      designerOrOrigin: 'Adapted from Kalontas Malon’s design; refined by local artists & parliamentary committee',
      overview:
        'Divided horizontally crimson-red above deep green, split toward the hoist by a black-bordered yellow Y-shaped pall framing a black triangle holding a circular golden boar’s tusk around crossed *namele* palm leaves.',
      symbolsAndColors: [
        {
          name: 'Yellow Y-Shaped Pall',
          hex: '#FDCE12',
          proportionNote: 'Horizontal bar branching symmetrically toward hoist corners',
          officialMeaning:
            'Maps the approximate **Y-shape** of the Vanuatu archipelago across Pacific waters while symbolizing golden sunshine warming the nation.',
        },
        {
          name: 'Crimson Red & Forest Green Bars',
          hex: '#D21034',
          proportionNote: 'Top crimson & bottom forest-green (#009543) fields',
          officialMeaning:
            'Red honours ceremonial pig sacrifice and common ancestral blood uniting families; green celebrates lush island soil and abundant natural wealth.',
        },
        {
          name: 'Black Triangle, Boar’s Tusk & Namele Ferns',
          hex: '#000000',
          proportionNote: 'Hoist triangle carrying yellow curved tusk and 39-leaflet crossed ferns',
          officialMeaning:
            'Black represents rich volcanic soil and ni-Vanuatu identity; the circular pig’s tusk symbolises customary wealth and chiefly status, while crossed *namele* cycad leaves signify peace and count the 39 seats of the founding Parliament.',
        },
      ],
      evolution: [
        {
          era: '1906–1980',
          title: 'Anglo-French New Hebrides Condominium Era',
          summary:
            'Before 1980 independence, dual colonial rule flew the British Union Flag and French Tricolour side by side over joint government buildings rather than one unified national banner.',
          colors: ['#012169', '#FFFFFF', '#D21034'],
          layout: 'canton',
        },
        {
          era: '1980–Present',
          title: 'Republic of Vanuatu Boar’s Tusk Y-Banner',
          summary:
            'First officially adopted in February 1980 uniting custom *kastom* symbols across every province cleanly for July 1980 independence.',
          colors: ['#D21034', '#009543', '#FDCE12', '#000000'],
          layout: 'emblem',
        },
      ],
      recap: [
        'Adopted in February 1980 uniting Kalontas Malon’s design with parliamentary peace imagery.',
        'The golden Y-stripe reflects the physical Y-alignment of Vanuatu’s islands across the Pacific.',
        'Curved boar’s tusk and 39-leaflet crossed *namele* leaves honour Melanesian *kastom* and democratic peace.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Count the crisp little palm leaflets carefully along those two crossed green *namele* leaves tucked inside the golden tusk: official flag geometry actually sets 39 leaflets marking Vanuatu's 39 founding MPs!",
        },
        anatomy: {
          expression: 'curious',
          text: "And look at that yellow Y-shape stretching across the flag—Vanuatu's archipelago literally splits north into twin arms above Efate like a tilted green 'Y'!",
        },
        meanings: {
          expression: 'happy',
          text: "In Melanesian village *kastom*, hanging a curved namele frond at a garden boundary silently signals 'do not trespass—peace is guaranteed here!'",
        },
        evolution: {
          expression: 'surprised',
          text: "Before 1980, colonial Port Vila famously had to fly British AND French flags on poles of strictly equal height side by side over the Condominium courthouse!",
        },
        recap: {
          expression: 'determined',
          text: "Now let's step back to Teouma Lapita burials, Chief Roi Mata's legacy, and 1980 freedom in Chapter 02!",
        },
      },
    },
    history: {
      intro:
        'Archaeology at Teouma exposes some of the Pacific’s earliest Lapita voyages alongside wise medieval chieftaincy around Efate, an eccentric Anglo-French dual-colony “Condominium,” and Father Walter Lini’s peaceful push to 1980 nationhood.',
      ancientRoots:
        'Around **3,000 years ago**, early **Lapita voyagers** anchored canoes at **Teouma (Efate)**—leaving richly incised pottery burials revealing eastward migrations—while centuries later revered high chief **Roi Mata** (~1600 CE) forged broad non-violent clan alliances remembered across UNESCO-listed Efate shrines.',
      milestones: [
        {
          period: '1906–1980',
          title: 'Anglo-French New Hebrides Condominium',
          summary:
            'Unable to agree who should annex the islands alone, Britain and France established a bizarre joint **Condominium** (“The Pandemonium”) running parallel courts, hospitals, police forces, English/French schools, and currencies side by side for 74 years.',
        },
        {
          period: '1942–1945',
          title: 'Espiritu Santo WWII Pacific Staging Hub',
          summary:
            'During World War II, hundreds of thousands of Allied personnel built huge airfields and deep supply bases across Efate and Espiritu Santo (“Million Dollar Point”), dramatically accelerating modern island contacts.',
        },
        {
          period: '30 July 1980–Present',
          title: 'Walter Lini & Independence as Vanuatu',
          summary:
            'Led by Anglican priest and independence champion **Father Walter Lini**, the new nation won peaceful independence on **30 July 1980**—naming the republic **Vanuatu** (“Our Land Forever”) and backing anti-nuclear Pacific solidarity.',
          keyFigure: 'Father Walter Lini & Chief Roi Mata',
        },
      ],
      modernNation:
        'Modern Vanuatu balances small-holder kava/copra/beef agriculture, ecotourism, coastal fisheries, and resilient reconstruction after severe tropical cyclones like Pam (2015) and Harold (2020).',
      recap: [
        'Ancient Teouma Lapita burials and UNESCO-listed Chief Roi Mata shrines illuminate deep island roots.',
        'Joint British–French rule from 1906 to 1980 split laws and schooling across one archipelago.',
        'Father Walter Lini led independence on 30 July 1980 under the name Vanuatu (“Our Land Forever”).',
      ],
      krisCommentary: {
        intro: {
          expression: 'surprised',
          text: "Picture living inside a tiny Pacific colony governed simultaneously by TWO empires—driving on whichever side of the road matched British or French police squads! People called the Condominium 'Pandemonium'!",
        },
        roots: {
          expression: 'curious',
          text: "Around 1600 CE on Efate, Chief Roi Mata united sparring villages through grand five-year peace feasts—remaining respected cleanly across UNESCO-protected burial caves on nearby Lelepa and Artok islands.",
        },
        timeline: {
          expression: 'explaining',
          text: "Notice how three official languages still live side by side cleanly in Vanuatu: **English**, **French**, and unifying Melanesian creole **Bislama**!",
        },
        modern: {
          expression: 'determined',
          text: "Facing intense Pacific cyclones along the Ring of Fire, rural ni-Vanuatu communities pioneer traditional cyclone-resilient *nakamal* storm architecture alongside climate diplomacy.",
        },
        recap: {
          expression: 'happy',
          text: "Let's hike glowing volcanic crater rims atop Mount Yasur and swim emerald blue holes on Espiritu Santo in Chapter 03!",
        },
      },
    },
    country: {
      intro:
        'Rising along an active oceanic plate collision forming the dramatic **New Hebrides Trench**, Vanuatu blends rugged cloud forests, sapphire limestone *blue holes*, and simmering volcanoes stretching ~1,300 kilometres north to south.',
      landscapeOverview:
        'Roughly 83 mostly mountainous volcanic and raised-reef islands scatter along twin arms: largest northwest island **Espiritu Santo** rises to **Mount Tabwemasana (1,879 m)** above sparkling freshwater karst pools; **Ambrym** and **Ambae** hold brooding lava calderas; central **Efate** shelters capital **Port Vila**, while southern **Tanna** sparks continuously atop **Mount Yasur**.',
      climateAndEcosystems:
        'Humid southeastern trade rains nourish wild banyan jungles, orchids, and dugong seagrass meadows inside deep reefs, while seasonal cyclones occasionally lash eastern coasts.',
      features: [
        {
          name: 'Mount Yasur Active Volcano (Tanna)',
          category: 'Mountain',
          coords: [169.447, -19.532],
          metric: '361 m continually erupting Strombolian crater',
          summary: 'Ash-plain crater erupting mild glowing lava fountains continuously for centuries near southern Tanna.',
        },
        {
          name: 'Mount Tabwemasana (Espiritu Santo)',
          category: 'Mountain',
          coords: [166.755, -15.363],
          metric: '1,879 m (highest peak in Vanuatu)',
          summary: 'Misty central volcanic massif rising above dense Santo cloud forests and turquoise Nanda Blue Hole.',
        },
        {
          name: 'Chief Roi Mata’s Domain (Efate–Lelepa–Artok)',
          category: 'Landmark',
          coords: [168.18, -17.63],
          metric: 'UNESCO cultural landscape & limestone cave',
          summary: 'Protected 17th-century chiefly residence, rock-art cavern, and sacred burial bay off northwestern Efate.',
        },
      ],
      majorCities: [
        { name: 'Port Vila (Efate)', role: 'Bayfront National Capital & Port', coords: [168.3273, -17.7333] },
        { name: 'Luganville (Espiritu Santo)', role: 'Northern Copra Port & WWII Relic Coast', coords: [167.1624, -15.5199] },
        { name: 'Isangel / Lenakel (Tanna)', role: 'Southern Tafea Administrative Hub', coords: [169.2800, -19.5300] },
      ],
      recap: [
        'Vanuatu extends roughly 1,300 km north–south across ~83 mountainous Pacific Ring of Fire islands.',
        'Mount Tabwemasana (1,879 m) crowns Espiritu Santo, while continually active Mount Yasur illuminates Tanna.',
        'Chief Roi Mata’s Domain on Efate safeguards rare untouched Pacific sacred sites.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "On clear nights down south on Tanna, crimson glow from continually rumbling Mount Yasur lights clouds softly miles away—guiding Pacific sailors like a natural volcano lighthouse for centuries!",
        },
        landscape: {
          expression: 'explaining',
          text: "Up north on Espiritu Santo, rainwater filtering down through ancient uplifted coral limestone bursts back up at surface level inside vivid sapphire freshwater pools called **blue holes**!",
        },
        climate: {
          expression: 'curious',
          text: "Lying squarely along an active tectonic subduction zone gives Vanuatu fertile volcanic soil alongside hot mineral springs—and frequent tectonic rumblings.",
        },
        landmarks: {
          expression: 'happy',
          text: "Even Port Vila's capital harbour curves around bright Iririki and Ifira islets perched neatly inside Mele Bay!",
        },
        recap: {
          expression: 'proud',
          text: "Now wait until Chapter 04—check the true origin of bungee jumping on Pentecost Island and Vanuatu's astonishing language density!",
        },
      },
    },
    didYouKnow: {
      intro:
        'Ancestral vine-diving ceremonies, world-record language diversity per citizen, and centuries-active crater trails highlight Vanuatu.',
      items: [
        {
          category: 'Tradition',
          title: 'Pentecost Island’s *Nagol* Land Diving Inspired Modern Bungee Jumping',
          detail:
            'Long before elastic cords existed, men on southern **Pentecost Island** hand-built towering 20-to-30-metre lashed sapling scaffolds each April–June (*Nagol*), tying measured flexible *liana* vines to their ankles and diving headfirst toward softened hillside earth so their hair brushed dirt to bless the annual yam crop—sparking 1970s Oxford/New Zealand experiments that launched global bungee jumping!',
        },
        {
          category: 'Culture',
          title: 'World’s Highest Language Density Per Capita (110+ Languages)',
          detail:
            'With roughly 334,000 citizens speaking over 110 distinct Indigenous Oceanic languages alongside English, French, and shared **Bislama**, Vanuatu averages barely 2,500–3,000 speakers per tongue—the highest language density per inhabitant anywhere on Earth.',
        },
        {
          category: 'Nature',
          title: 'Mount Yasur Has Rumbled Continually Since Before 1774 Records',
          detail:
            'When Captain James Cook sighted glowing Tanna sparks in August 1774, islanders were already living smoothly beneath Mount Yasur’s steady low-intensity puffs—remaining today one of the world’s longest continuously active and accessible volcanic craters.',
        },
      ],
      recap: [
        'Traditional seasonal *Nagol* vine jumping on Pentecost inspired modern bungee sports.',
        'Over 110 native tongues give ~334,000 residents Earth’s highest language density per citizen.',
        'Tanna’s Mount Yasur volcano has erupted steadily in mild bursts since at least the 1770s.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Ready for timber scaffolding vine dives AND over 110 languages across a population smaller than many cities? Chapter 04 awaits!",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Imagine calculating liana-vine stretch purely by eye without physics formulas—on Pentecost Island, jumpers rely solely on natural forest vine elasticity so tips snap taut centimetres off tilled soil!",
        },
        discoveriesB: {
          expression: 'happy',
          text: "Meanwhile national tongue Bislama bridges over a hundred island dialects with clever melodic simplicity—'Tenkyu tumas!' ('Thank you very much!') echoes cheerfully everywhere!",
        },
        recap: {
          expression: 'proud',
          text: "Vanuatu stamped! That marks ALL FOURTEEN Oceania countries 100% complete in MY ATLAS! Ready to soar to Europe next?",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Boar's tusk Y-banner, Pentecost *Nagol* towers, and Mount Yasur—Vanuatu completes ALL OF OCEANIA in MY ATLAS!",
  },
  sources: [
    { title: 'Government of Vanuatu — Flag, Bislama & Independence History', publisher: 'Vanuatu Government Portal', url: 'https://www.gov.vu', year: '2024' },
    { title: 'Chief Roi Mata’s Domain', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/list/1280/', year: '2024' },
    { title: 'Vanuatu Country Profile, Languages & Population', publisher: 'VNSO Vanuatu / World Bank', url: 'https://www.worldbank.org/en/country/vanuatu', year: '2023' },
  ],
};
