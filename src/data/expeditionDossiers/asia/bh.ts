import type { CountryExpeditionDossier } from '../../../types/expedition';

export const BAHRAIN_DOSSIER: CountryExpeditionDossier = {
  code: 'bh',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'An archipelago of **over 30 low-lying islands** in the Persian Gulf where freshwater springs bubble right beneath salty seawater, Bahrain served for 4,000 years as ancient **Dilmun’s** pearl-diving and spice-trading crossroads.',
    locationExplanation:
      'Positioned off the eastern coast of **Saudi Arabia** inside the **Persian Gulf** (Western Asia), Bahrain connects to the Arabian mainland via the **25-kilometre King Fahd Causeway** and lies northwest of Qatar.',
    nationalHighlight:
      'Ancient **Dilmun** burial mounds and **Qal’at al-Bahrain**, the **UNESCO Pearling Path** of Muharraq, and offshore freshwater springs that gave **al-Bahrayn** ("Two Seas") its name define Bahrain.',
    krisA1: {
      expression: 'friendly',
      text: "Marhaba! Welcome to Bahrain. Count those crisp **five white triangles** zig-zagging down between white and crimson red—each point stands for one of the Five Pillars of Islam.",
    },
    krisA2: {
      expression: 'explaining',
      text: "Zoom in closely on the Persian Gulf map—Bahrain is an island cluster linked straight across shallow turquoise water to Saudi Arabia by a sleek **25-kilometre bridge causeway**.",
    },
    krisA3: {
      expression: 'curious',
      text: "Wait until you discover why ancient divers swam down into salty ocean water to fill leather bags with pure drinking water! Let's begin.",
    },
  },
  chapters: {
    flag: {
      intro:
        'Standardised in its modern **five-point serrated** form on **14 February 2002**, Bahrain’s **3:5** flag pairs a vertical white hoist band with a rich crimson fly separated by **five crisp white triangles**.',
      adoptedDate: '14 February 2002 (earlier red-and-white serrated banners date to the 1820s and 1932)',
      designerOrOrigin: 'Evolved from nineteenth-century Persian Gulf maritime treaty banners; standardised by Royal Decree in 2002',
      overview:
        'A 3:5 rectangular flag divided vertically into a white hoist (one-quarter width) and a crimson red fly (three-quarters width) separated by a serrated zig-zag line of exactly **five white triangular points**.',
      symbolsAndColors: [
        {
          name: 'White Hoist & Five Serrated Points',
          hex: '#FFFFFF',
          proportionNote: 'Left hoist quarter plus five sharp zig-zag points pointing right',
          officialMeaning:
            'White represents **peace** and historic maritime truces, while the **five serrated points** explicitly symbolise the **Five Pillars of Islam**.',
        },
        {
          name: 'Crimson Red Fly Field',
          hex: '#CE1126',
          proportionNote: 'Right three-quarters of the flag',
          officialMeaning:
            'Connects Bahrain to the classic **crimson banners** long flown by Persian Gulf emirates and coastal seafarers.',
        },
      ],
      evolution: [
        {
          era: '1820–1932',
          title: 'White-Hoist Maritime Truce Flag',
          summary:
            'Following 1820 Gulf maritime treaties, Bahrain added a plain white vertical band beside its traditional red banner to distinguish peaceful merchant ships at sea.',
          colors: ['#FFFFFF', '#CE1126'],
          layout: 'vertical',
        },
        {
          era: '1932–2002',
          title: 'Multi-Point Serrated Banner',
          summary:
            'Introduced in 1932 to clearly differentiate Bahrain’s flag from plain or similar Gulf banners, the dividing edge carried 28 points at first, later trimmed to **8 white points** in 1972 after independence.',
          colors: ['#FFFFFF', '#CE1126'],
          layout: 'vertical',
        },
        {
          era: '2002–Present',
          title: 'Five-Pillar Standardised Flag',
          summary:
            'On 14 February 2002, when Bahrain became a constitutional kingdom, a royal decree reduced the zig-zag points from eight to **five** so the geometry directly honoured the Five Pillars of Islam.',
          colors: ['#FFFFFF', '#CE1126'],
          layout: 'vertical',
        },
      ],
      recap: [
        'Bahrain’s 3:5 flag joins a white hoist and crimson fly via **five sharp white points**.',
        'The five points represent the **Five Pillars of Islam**, finalised in **February 2002**.',
        'Careful comparison rule: **Bahrain** has 5 bold points in red-crimson; **Qatar** has 9 narrower points in maroon.',
      ],
      krisCommentary: {
        intro: {
          expression: 'curious',
          text: "Flag twins alert! **Bahrain** and **Qatar** look almost identical from across a room—so always count the zig-zag teeth and check the shade of red.",
        },
        anatomy: {
          expression: 'explaining',
          text: "Here's your quick memory trick: **Bahrain = Bright crimson + 5 bold triangles** (Five Pillars of Islam); **Qatar = Darker maroon + 9 tighter triangles** on a super-long banner.",
        },
        meanings: {
          expression: 'friendly',
          text: "That white stripe wasn't decorative fluff originally—nineteenth-century Gulf sailors added white along the flagpole specifically so passing ships knew they sailed peacefully.",
        },
        evolution: {
          expression: 'surprised',
          text: "Before 1972, Bahrain's flag actually had **28 tiny zig-zag points**—then eight after independence—until 2002 trimmed them cleanly down to five.",
        },
        recap: {
          expression: 'determined',
          text: "Flag points counted! Next stop Chapter 02—4,000-year-old Dilmun merchant ports, gleaming pearls, and Bahrain's modern kingdom.",
        },
      },
    },
    history: {
      intro:
        'Celebrated in ancient Mesopotamian clay tablets as the sacred paradise land of **Dilmun**, Bahrain thrived as a Bronze Age copper-and-pearl trading hub linking Sumer to the Indus Valley long before modern Gulf banking and Formula 1 racing arrived.',
      ancientRoots:
        'Around **2200 BCE**, Dilmun merchants at **Qal’at al-Bahrain** weighed Indus Valley ivory, Omani copper, and gleaming Gulf pearls on standardised stone weights, leaving tens of thousands of limestone **Dilmun Burial Mounds** across the island.',
      milestones: [
        {
          period: '1783 & Nineteenth Century',
          title: 'Al Khalifa Rule & Global Pearling Boom',
          summary:
            'After the **Al Khalifa** family settled Bahrain in **1783**, **Muharraq** and Manama grew into the world’s premier natural-pearl trading capitals, employing thousands of divers until cultured Japanese pearls and the 1930s Depression reshaped the trade.',
        },
        {
          period: '1932',
          title: 'First Arabian Gulf Oil Discovery',
          summary:
            'On **1 June 1932**, oil struck beneath **Jebel ad Dukhan**—making Bahrain the **very first country on the Arab side of the Persian Gulf** to discover and export petroleum, funding schools, hospitals, and early economic diversification.',
        },
        {
          period: '1971 & 2002–Present',
          title: 'Independent Kingdom & Regional Financial Hub',
          summary:
            'Gaining full independence from British protection on **15 August 1971** and becoming a constitutional **Kingdom** in **2002**, Bahrain built a diversified economy anchored in Islamic finance, aluminium smelting, tourism, and motorsport.',
        },
      ],
      modernNation:
        'A cosmopolitan island kingdom blending heritage souqs and **UNESCO Pearling Path** merchant houses in Muharraq with sleek Manama glass towers and international Grand Prix hospitality.',
      recap: [
        'Bronze Age **Dilmun** linked Mesopotamia and the Indus Valley from Qal’at al-Bahrain’s walled harbour.',
        'Bahrain struck oil in **1932**—first on the Arabian Gulf coast—after centuries as a world **pearling capital**.',
        'Independent since **1971** and a kingdom since **2002**, Bahrain diversifies through finance, industry, and heritage.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Look how far back Bahrain's global trade runs: **Sumerian scribes in Iraq** wrote hymns praising Dilmun's sweet fresh water and luminous dates four thousand years ago.",
        },
        roots: {
          expression: 'curious',
          text: "Archaeologists at **Qal'at al-Bahrain** excavated seven stacked historical cities in one mound—Dilmun warehouses, Kassite palaces, Hellenistic forts, and a sixteenth-century Portuguese citadel.",
        },
        timeline: {
          expression: 'surprised',
          text: "Because Bahrain struck oil early in **1932** with modest reserves, leaders realised sooner than neighbours that oil wouldn't last forever—pushing Bahrain into banking, aluminium, and finance decades ago.",
        },
        modern: {
          expression: 'happy',
          text: "In **2004**, Bahrain also hosted the **Middle East's very first Formula 1 Grand Prix** under desert floodlights at Sakhir.",
        },
        recap: {
          expression: 'determined',
          text: "History logged. Let's explore offshore freshwater springs, desert 'Tree of Life', and protected islands in Chapter 03.",
        },
      },
    },
    country: {
      intro:
        'Composed of **Bahrain Island**, **Muharraq**, **Sitra**, and over thirty smaller flat limestone islets plus the southern **Hawar** archipelago, Bahrain is one of Asia’s smallest and most densely urbanised nations.',
      landscapeOverview:
        'Gentle limestone plains rise gradually toward a central rocky basin crowned by **Jebel ad Dukhan ("Mountain of Smoke")** at just **134 metres** above sea level. Lush date-palm gardens fed by natural artesian aquifers green the northern coast, while southern plains turn arid and gravelly.',
      climateAndEcosystems:
        'Long, scorching, humid summers ease into mild, breezy winters ideal for desert camping. Shallow Gulf seagrass beds around the **Hawar Islands** shelter the world’s second-largest population of threatened **dugongs** alongside **Socotra cormorants** and **Arabian oryx** reserves.',
      features: [
        {
          name: 'Qal’at al-Bahrain (Ancient Dilmun Harbour)',
          category: 'Landmark',
          coords: [50.5206, 26.2336],
          metric: 'UNESCO ~4,000-year stratified archaeological tell',
          summary: 'Layered ancient harbour fortress tracing Dilmun, Persian, and Portuguese maritime history.',
        },
        {
          name: 'Hawar Islands Marine Sanctuary',
          category: 'Island',
          coords: [50.7667, 25.6500],
          metric: 'Southern archipelago protecting sea cows (dugongs) & seabirds',
          summary: 'Shallow turquoise flats sheltering huge Socotra cormorant colonies and rare dugongs.',
        },
        {
          name: 'Jebel ad Dukhan & Tree of Life Plain',
          category: 'Desert',
          coords: [50.5439, 26.0389],
          metric: '134 m — Bahrain’s highest natural elevation',
          summary: 'Limestone central escarpment overlooking 1932’s historic Oil Well No. 1 and the lone desert mesquite tree.',
        },
      ],
      majorCities: [
        { name: 'Manama', role: 'Northern Coastal Capital & Financial District', coords: [50.5860, 26.2285] },
        { name: 'Muharraq', role: 'Historic Pearling Capital & Island Hub', coords: [50.6119, 26.2572] },
        { name: 'Riffa', role: 'Central Limestone Plateau Royal & Residential City', coords: [50.5550, 26.1300] },
      ],
      recap: [
        'Bahrain spans over 30 low-lying Gulf islands peaking at **134 m** at **Jebel ad Dukhan**.',
        'Shallow seagrass meadows around the **Hawar Islands** support vital **dugong** herds.',
        'Northern green belt aquifers once watered lush date groves beside ancient **Qal’at al-Bahrain**.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Look closely at the Gulf shoreline: Bahrain isn't a single rock—clever bridges and reclaimed islands knit **Manama**, **Muharraq**, and **Sitra** into one seamless island metropolis.",
        },
        landscape: {
          expression: 'curious',
          text: "Out in the arid southern desert stands Bahrain's famous **400-year-old Tree of Life** (*Shajarat-al-Hayat*)—a lone green *Prosopis cineraria* tree thriving mysteriously with zero surface water in sight.",
        },
        climate: {
          expression: 'surprised',
          text: "Those shallow warm seagrass beds off the **Hawar Islands** host hundreds of gentle **dugongs**—shy marine mammals nicknamed sea cows.",
        },
        landmarks: {
          expression: 'happy',
          text: "Driving across the **25-km King Fahd Causeway** feels like skimming straight over turquoise glass between Bahrain and Saudi Arabia.",
        },
        recap: {
          expression: 'determined',
          text: "Islands explored. Ready for underwater freshwater springs, ancient pearl-diving songs, and UNESCO burial hills in Chapter 04?",
        },
      },
    },
    didYouKnow: {
      intro:
        'Fresh drinking springs gushing beneath **salty ocean waves**, **Muharraq’s UNESCO Pearling Path**, and thousands of Bronze Age **Dilmun mounds** make Bahrain extraordinary.',
      items: [
        {
          category: 'Geography',
          title: 'Underwater Freshwater Springs Gave *al-Bahrayn* ("Two Seas") Its Name',
          detail:
            'Pressurised mainland aquifers flow underneath the Persian Gulf seabed and bubble up offshore through **submerged artesian springs** (*kawkab*)—allowing ancient Bahraini pearl divers and sailors to dive down into salty seawater with goatskin bags to collect pure **sweet drinking water**.',
        },
        {
          category: 'Tradition',
          title: 'Muharraq’s UNESCO Pearling Path Celebrates 4,000 Years of Free-Diving',
          detail:
            'Before cultured pearls transformed markets, Bahraini *ghawas* divers plunged up to **20 metres** on a single breath using only horn nose-clips, stone sinkers, and woven baskets—inspiring rhythmic *fijiri* sea songs and **Muharraq’s** preserved merchant houses.',
        },
        {
          category: 'Architecture',
          title: 'Tens of Thousands of Bronze Age Dilmun Burial Mounds Dot the Island',
          detail:
            'Inscribed as a UNESCO World Heritage site in **2019**, Bahrain preserves more than **11,700 surviving limestone burial mounds**—ranging from simple family chambers to grand two-storey royal tombs—built between **2200 and 1750 BCE**.',
        },
      ],
      recap: [
        'Submerged freshwater springs bubbling under salty Gulf waters inspired the Arabic name *al-Bahrayn* ("Two Seas").',
        'Muharraq’s **UNESCO Pearling Path** preserves historic oyster-bed sea heritage and sea shanties (*fijiri*).',
        'Over **11,700 Bronze Age Dilmun Burial Mounds** form one of antiquity’s largest necropolises.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Fresh drinking water hidden inside the salty ocean, single-breath pearl divers, and 11,000 Bronze Age tombs—let's unpack Chapter 04.",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Imagine sailors far from shore lowering hollow bamboo poles or diving straight over a submerged spring to refill their ship's freshwater barrels right out of the sea.",
        },
        discoveriesB: {
          expression: 'happy',
          text: "Walk through **Muharraq's narrow coral-stone alleys** along the **Pearling Path** and you can still step inside restored nineteenth-century pearl-merchant mansions cooled by traditional wind-towers.",
        },
        recap: {
          expression: 'proud',
          text: "Shukran! Bahrain is stamped in MY ATLAS. Ready to fly east across Southeast Asia to Borneo's rainforest sultanate next?",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Dilmun pearls, offshore freshwater springs, and five serrated flag points—Bahrain is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Pearling, Testimony of an Island Economy & Dilmun Burial Mounds', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/bh', year: '2024' },
    { title: 'Bahrain Country Profile & Flag Standardisation', publisher: 'Encyclopaedia Britannica', url: 'https://www.britannica.com/place/Bahrain', year: '2024' },
    { title: 'Qal’at al-Bahrain & Offshore Freshwater Springs', publisher: 'Bahrain Authority for Culture and Antiquities', url: 'https://culture.gov.bh/en/', year: '2023' },
  ],
};
