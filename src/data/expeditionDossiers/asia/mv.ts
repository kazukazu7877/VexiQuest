import type { CountryExpeditionDossier } from '../../../types/expedition';

export const MALDIVES_DOSSIER: CountryExpeditionDossier = {
  code: 'mv',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Scattering **1,192 sparkling white coral-sand islands** inside **26 natural ring atolls** across warm equatorial waters, Maldives is both **Earth’s lowest natural country** and Asia’s smallest nation by area and population.',
    locationExplanation:
      'Stretching **871 kilometres north-to-south** southwest of Sri Lanka and India across the central Indian Ocean in Southern Asia, Maldives’ coral rings bridge the Arabian Sea and Laccadive Sea.',
    nationalHighlight:
      'An astonishing average elevation barely **1.5 metres above sea**, the English word **"atoll"** borrowed straight from Maldivian **Dhivehi** (*atholhu*), and glowing bioluminescent beaches set Maldives apart.',
    krisA1: {
      expression: 'friendly',
      text: "Assalamu alaikum! Welcome to Maldives! Look at that bold crimson rectangle wrapping a deep emerald palm-green box with one crisp white waxing crescent!",
    },
    krisA2: {
      expression: 'explaining',
      text: "Zoom way into those sparkling dots southwest of India—99% of Maldives is actually turquoise ocean! Dry coral sand makes up barely 300 square kilometres total!",
    },
    krisA3: {
      expression: 'curious',
      text: "Ready to discover why **every single global geography textbook owes the word 'atoll' to Maldives** AND step inside a famous 2009 underwater cabinet meeting? Let's begin!",
    },
  },
  chapters: {
    flag: {
      intro:
        'Adopted in its clean border-framed form upon independence on **25 July 1965**—removing the traditional black-and-white diagonal hoist stripes (*Dhandimathi*)—Maldives’ crimson, emerald green, and white crescent banner honours freedom, coconut palms, and Islamic faith.',
      adoptedDate: '25 July 1965 (green crescent central design evolved through 1920s–1950s sultanate flags)',
      designerOrOrigin: 'Adapted from Maldivian Royal & National Standards upon 1965 British treaty independence',
      overview:
        'A broad crimson-red rectangle in 2:3 ratio enclosing an inner forest-green rectangle (1/2 length × 1/3 height centered), charged cleanly with a vertical white waxing crescent whose horns point toward the fly.',
      symbolsAndColors: [
        {
          name: 'Crimson Red Outer Frame',
          hex: '#D21034',
          proportionNote: 'Full outer border surrounding the central green rectangle',
          officialMeaning:
            'Symbolises the boldness, courage, and sacrifices of national heroes past, present, and future.',
        },
        {
          name: 'Emerald Green Inner Panel',
          hex: '#007E3A',
          proportionNote: 'Centred green rectangle',
          officialMeaning:
            'Celebrates peaceful progress, island prosperity, and the indispensable green **coconut palm trees** (*Dhivehi ruh*) sustaining atoll life.',
        },
        {
          name: 'White Crescent Moon',
          hex: '#FFFFFF',
          proportionNote: 'Centred upright crescent facing the fly',
          officialMeaning:
            'Represents peace alongside the Islamic heritage of the Maldivian state since the 12th century.',
        },
      ],
      evolution: [
        {
          era: '1903–1953',
          title: 'Sultanate Black–White *Dhandimathi* Hoist Banner',
          summary:
            'Traditional crimson sultanate flags added alternating diagonal black-and-white hoist bars (*Dhandimathi*) alongside the central green crescent box.',
          colors: ['#000000', '#FFFFFF', '#D21034'],
          layout: 'canton',
        },
        {
          era: '1965–Present',
          title: 'Republic of Maldives Clean Red–Green–Crescent Flag',
          summary:
            'Trimming away the black-and-white hoist stripes on Independence Day Eve in 1965 yielded today’s bold balanced national flag.',
          colors: ['#D21034', '#007E3A', '#FFFFFF'],
          layout: 'emblem',
        },
      ],
      recap: [
        'Crimson red honours ancestral heroes; emerald green celebrates island coconut palms and peace.',
        'The white crescent stands centred inside green representing Islamic heritage.',
        'Adopted on 25 July 1965 by simplifying older black-and-white striped sultanate standards.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Look closely at Maldives vs **Mauritania** or **Algeria**: Maldives wraps a crisp emerald rectangle **cleanly inside a thick red frame**—unlike any striped layout on Earth!",
        },
        anatomy: {
          expression: 'curious',
          text: "Notice how tall coconut palms mean **green** wasn't just abstract nature in Maldives—coconut wood built fishing *dhoni* hulls, fronds roofed coral houses, and sweet sap nourished atoll villages!",
        },
        meanings: {
          expression: 'happy',
          text: "Spot the crescent curve pointing strictly right toward the fly—flipped neatly opposite earlier 1920s hoist-facing versions!",
        },
        evolution: {
          expression: 'explaining',
          text: "Once the striped hoist band stepped aside in 1965, fishermen spotted that glowing red-and-green beacon clear across open lagoon swells!",
        },
        recap: {
          expression: 'determined',
          text: "Next stop Chapter 02—2,500-year cowrie-shell trade, coral-stone mosques, hero Muhammad Thakurufaanu, and 1965 independence!",
        },
      },
    },
    history: {
      intro:
        'Settled over **2,500 years ago** by seafarers out of South Asia and early Southeast Asia, Maldives thrived first as a Buddhist realm before converting cleanly to Islam in **1153**, resisting 16th-century Portuguese takeover, signing a British protection pact, and achieving independence in **1965**.',
      ancientRoots:
        'For centuries across the medieval Indian Ocean, Maldivian atolls supplied practically the global currency standard of small **money cowrie shells** (*Cypraea moneta*) shipped cleanly to West Africa, Bengal, and China alongside dried skipjack tuna and coconut fibre rope (*coir*).',
      milestones: [
        {
          period: '1153 & 1558–1573',
          title: 'Conversion to Islam & Muhammad Thakurufaanu’s Liberation',
          summary:
            'Following scholar **Abu al-Barakat’s** arrival in **1153**, Sultanates raised intricate carved **coral-stone mosques** (*Hukuru Miskiy*); in **1573**, folk hero **Muhammad Thakurufaanu** sailed nightly raids freeing Malé from 15 years of Portuguese garrison rule.',
          keyFigure: 'Sultan Muhammad Thakurufaanu al-Auzam',
        },
        {
          period: '1887–1965',
          title: 'British Protectorate Treaty & Independence',
          summary:
            'Signing a 1887 protection pact sparing internal governance while delegating foreign affairs to Britain, Prime Minister **Ibrahim Nasir** negotiated full sovereign independence on **26 July 1965** ahead of the **1968 Republic** proclamation.',
          keyFigure: 'Ibrahim Nasir',
        },
        {
          period: '2008–Present',
          title: 'Democratic Constitution & Global Sea-Level Advocacy',
          summary:
            'Adopting a multi-party democratic constitution in **2008** (remembering the 2004 Indian Ocean tsunami’s devastation cleanly), Maldives became a prominent global climate voice for low-lying island states alongside sustainable luxury ecotourism.',
        },
      ],
      modernNation:
        'Economically powered by sustainable pole-and-line skipjack tuna fishing (banning wasteful drift-nets!) and world-renowned coral-atoll hospitality, Maldives constantly adapts land reclamation and seawalls around capital **Malé** and **Hulhumalé**.',
      recap: [
        'Medieval Maldives exported millions of shiny cowrie shells used as currency across Asia and West Africa.',
        'National hero Muhammad Thakurufaanu expelled Portuguese rule in 1573; historic mosques still stand carved cleanly from interlocking brain-coral blocks.',
        'Maldives regained full sovereignty on 26 July 1965 and became a republic in 1968.',
      ],
      krisCommentary: {
        intro: {
          expression: 'surprised',
          text: "Wait until you hear what medieval Maldivian islands traded for food and silk: **billions of tiny white *cowrie seashells*** plucked off reefs—used straight as everyday pocket cash clear across Mali, Ghana, and China!",
        },
        roots: {
          expression: 'curious',
          text: "In downtown Malé, check **Old Friday Mosque (*Hukuru Miskiy*, 1656)**—craftsmen carved interlocking **Porites brain-coral blocks** so snugly together without messy mortar you can barely slide a knife blade between joints!",
        },
        timeline: {
          expression: 'explaining',
          text: "Even Maldives' modern pole-and-line fishing tradition protects sea dolphins cleanly—catching tuna **literally one fish at a time** with barbless bamboo/fiberglass hooks!",
        },
        modern: {
          expression: 'happy',
          text: "Over 99% literacy in melodic **Dhivehi** (*Thaana* script written **right-to-left**) makes Maldives deeply proud of its written island heritage!",
        },
        recap: {
          expression: 'determined',
          text: "Step gently across coral sandbars standing barely a foot above turquoise lagoons in Chapter 03!",
        },
      },
    },
    country: {
      intro:
        'Spanning **90,000 km²** of warm sapphire ocean across **26 oval ring-shaped coral atolls**, yet holding barely **300 km² of dry land** spread across **1,192 low islands**, Maldives claims the lowest terrain of any country on Earth.',
      landscapeOverview:
        'Built completely atop ancient sunken submarine volcanic rims topped by millennia of growing **calcium-carbonate coral reefs**, islands stay flat as dinner plates: average ground rises just **1.5 metres above tide**, peaking naturally at **~2.4 metres** on **Villingili Island (Addu Atoll)** with zero hills, zero rivers, and crystal-clear turquoise lagoons everywhere.',
      climateAndEcosystems:
        'Southwest (*Hulhangu*) and northeast (*Iruvai*) monsoons bathe vibrant coral gardens sheltering **manta rays**, **whale sharks** in **South Ari Atoll**, green sea turtles, and UNESCO **Baa Atoll Biosphere Reserve’s Hanifaru Bay** plankton banquets.',
      features: [
        {
          name: 'Baa Atoll Biosphere Reserve (Hanifaru Bay)',
          category: 'National Park',
          coords: [73.14, 5.17],
          metric: 'UNESCO ~1,397 km² coral marine reserve',
          summary: 'Funnel-shaped lagoon bay trapping monsoon plankton that draws hundreds of feeding manta rays.',
        },
        {
          name: 'Addu Atoll & Villingili Peak',
          category: 'Island',
          coords: [73.15, -0.68],
          metric: '~2.4 m natural high point · Southernmost equatorial atoll',
          summary: 'Heart-shaped southern atoll crossing below the Equator holding Maldives’ flat highest natural ground.',
        },
        {
          name: 'Malé & Hulhumalé Reclamation Atoll Hub',
          category: 'Landmark',
          coords: [73.5093, 4.1755],
          metric: 'Among Earth’s densest urban islands (~2 km × 1 km central core)',
          summary: 'High-rise capital island connected via the Sinamalé sea bridge to engineered elevated Hulhumalé.',
        },
      ],
      majorCities: [
        { name: 'Malé', role: 'Dense Island Capital & Coral-Mosque Core', coords: [73.5093, 4.1755] },
        { name: 'Addu City (Hithadhoo)', role: 'Southern Equatorial Urban Atoll Hub', coords: [73.0833, -0.6000] },
        { name: 'Fuvahmulah', role: 'Unique Single-Island Fresh-Lake Atoll', coords: [73.4239, -0.2988] },
        { name: 'Kulhudhuffushi', role: 'Northern Thiladhunmathi Hub', coords: [73.0700, 6.6221] },
      ],
      recap: [
        'Maldives encompasses 1,192 low coral islands grouped into 26 natural ring atolls.',
        'At ~2.4 metres natural max height (Villingili, Addu Atoll), Maldives is the lowest and flattest country on Earth.',
        'With zero surface rivers, islands collect tropical rain or desalinate seawater for drinking.',
      ],
      krisCommentary: {
        intro: {
          expression: 'surprised',
          text: "No rivers, no hills, not a single natural rock cliff anywhere outside coral! Standing on **Addu Atoll's 2.4-metre 'peak'** barely puts you taller than a garden basketball hoop!",
        },
        landscape: {
          expression: 'curious',
          text: "Fly over central **Malé**: it looks astonishingly like an entire shimmering skyscraper city floating neatly atop one single tidy rectangular coral island surrounded by turquoise waves!",
        },
        climate: {
          expression: 'happy',
          text: "Every August inside **Hanifaru Bay** (Baa Atoll), swirling tidal currents funnel thick krill blooms drawing **over 100 graceful giant manta rays** barrel-rolling together!",
        },
        landmarks: {
          expression: 'explaining',
          text: "Because Maldives stretches 871 km down past **0° latitude**, southernmost **Fuvahmulah** and **Addu** actually sit in the **Southern Hemisphere**!",
        },
        recap: {
          expression: 'determined',
          text: "Dive straight into the world's most dramatic climate summit in Chapter 04—held in full scuba gear underwater!",
        },
      },
    },
    didYouKnow: {
      intro:
        'An English geographical word born straight from Maldivian speech, a 2009 underwater scuba cabinet meeting, and Asia’s smallest state by land area and citizens shine.',
      items: [
        {
          category: 'Culture',
          title: 'The English Word *"Atoll"* Comes Straight From Maldivian *Dhivehi*',
          detail:
            'Charles Darwin himself popularised the term globally in **1842** after borrowing **"atoll"** directly from the Maldivian *Dhivehi* word **atholhu**—meaning an administrative ring of coral islands cradling an inner lagoon.',
        },
        {
          category: 'Innovation',
          title: 'Maldivian Ministers Held a Formal Cabinet Meeting Underwater in Scuba Gear',
          detail:
            'Ahead of 2009 UN climate talks, President Mohamed Nasheed and 11 cabinet ministers descended **6 metres underwater** off Girifushi Island—signing a real official climate resolution using waterproof markers to dramatise existential sea-level rise threats to low-lying atolls.',
        },
        {
          category: 'Geography',
          title: 'Maldives Is Both Asia’s Smallest Country AND Earth’s Flattest Nation',
          detail:
            'Covering barely **300 km²** of land inhabited by **~521,000 residents** (2023)—with **zero elevation above ~2.4 metres**—over **80% of Maldivian land** sits less than a single metre above sea level.',
        },
      ],
      recap: [
        'Geography’s word "atoll" derives directly from Maldivian Dhivehi *atholhu*.',
        'In 2009, Maldives’ cabinet signed climate pledges underwater in scuba gear to warn of rising oceans.',
        'At 300 km² and ~2.4 m maximum natural elevation, Maldives is Asia’s smallest and Earth’s flattest country.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "An ocean word donated to every atlas on Earth, underwater cabinet signatures, and bioluminescent sparkling shores—Chapter 04!",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Imagine wearing a diving regulator and bubbles while gesturing OK signs across a sunken ocean desk—signing official cabinet decrees in waterproof ink to remind humanity that sea levels matter!",
        },
        discoveriesB: {
          expression: 'happy',
          text: "On calm warm nights along **Vaadhoo** and **Mudhdhoo** shores, tiny glowing plankton (*ostracods* and dinoflagellates) turn wet footprints into starry neon blue constellations right along white coral sand!",
        },
        recap: {
          expression: 'proud',
          text: "Shukuriyya! Maldives is stamped in MY ATLAS! Ready to sail straight across the Strait of Malacca to fourteen-striped Malaysia?",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "26 coral atolls, Earth's lowest natural profile, and the *atholhu* ocean heritage—Maldives is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Baa Atoll Biosphere Reserve & Coral-Stone Mosques', publisher: 'UNESCO World Heritage & MAB', url: 'https://www.unesco.org', year: '2024' },
    { title: 'Maldives Atoll Geography, Cowrie History & Climate Adaptation', publisher: 'Government of Maldives / National Bureau of Statistics', url: 'https://www.worldbank.org/en/country/maldives', year: '2023' },
    { title: 'Pole-and-Line Tuna Sustainability & Hanifaru Bay Ecology', publisher: 'Marine Conservation Society / IUCN', url: 'https://www.iucn.org', year: '2024' },
  ],
};
