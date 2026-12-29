import type { CountryExpeditionDossier } from '../../../types/expedition';

export const MYANMAR_DOSSIER: CountryExpeditionDossier = {
  code: 'mm',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'From **more than two thousand terracotta temples** rising out of morning mist across the Bagan plains to Himalayan glaciers in the far north and turquoise coral islands down south, Myanmar bridges South and Southeast Asia along the mighty Irrawaddy River.',
    locationExplanation:
      'Occupying the northwestern edge of mainland **Southeast Asia**, Myanmar borders Bangladesh and India to the west, China to the northeast, Laos and Thailand to the east, and opens southwest onto the **Bay of Bengal** and **Andaman Sea**.',
    nationalHighlight:
      'Ancient **Bagan’s brick stupa skyline**, the **Irrawaddy (Ayeyarwady) river highway**, **Inle Lake’s one-legged rowers**, and fragrant golden **thanaka** tree-bark paste showcase Myanmar’s deep cultural identity.',
    krisA1: {
      expression: 'friendly',
      text: "Mingalaba! Welcome to Myanmar—where a crisp **five-pointed white star** gleams across vibrant yellow, emerald green, and crimson stripes!",
    },
    krisA2: {
      expression: 'explaining',
      text: "Trace that long green valley running straight down Myanmar's spine on the map: that's the **Irrawaddy (Ayeyarwady) River**, framed on both sides by steep horseshoe mountain walls.",
    },
    krisA3: {
      expression: 'curious',
      text: "Wait until we paddle out onto **Inle Lake** to meet fishermen who steer oars with one leg around floating tomato gardens! Ready for Chapter 01?",
    },
  },
  chapters: {
    flag: {
      intro:
        'Adopted on **21 October 2010** under Myanmar’s 2008 constitution, the national flag pairs **three equal horizontal bands** of yellow, green, and red charged at the centre with a bold **white five-pointed star**.',
      adoptedDate: '21 October 2010',
      designerOrOrigin: 'Constitutional design codified in the 2008 State Flag Law (replacing the 1974–2010 blue-canton banner)',
      overview:
        'Proportioned **2:3**, the flag stacks horizontal yellow, green, and red stripes of equal height beneath a large crisp white star spanning cleanly across the middle green band into both outer stripes.',
      symbolsAndColors: [
        {
          name: 'Golden Yellow Band',
          hex: '#FECB00',
          proportionNote: 'Top horizontal third (1/3 height)',
          officialMeaning:
            'Symbolises **solidarity** among Myanmar’s diverse ethnic nationalities alongside wisdom and enduring peace.',
        },
        {
          name: 'Emerald Green Band',
          hex: '#34B233',
          proportionNote: 'Middle horizontal third (1/3 height)',
          officialMeaning:
            'Represents **tranquillity**, verdant monsoon forests, and fertile agricultural valleys.',
        },
        {
          name: 'Crimson Red Band',
          hex: '#EA2839',
          proportionNote: 'Bottom horizontal third (1/3 height)',
          officialMeaning:
            'Honours **courage, determination**, and sacrifices made in the quest for national freedom.',
        },
        {
          name: 'Large White Five-Pointed Star',
          hex: '#FFFFFF',
          proportionNote: 'Centred upright five-pointed star',
          officialMeaning:
            'Stands for the **perpetual unity** and purity of the nation as a whole.',
        },
      ],
      evolution: [
        {
          era: '1948–1974',
          title: 'Union of Burma Red Field & Blue Star Canton',
          summary:
            'Hoisted at independence in January 1948, the original Union banner set one large white star surrounded by five smaller stars inside a dark blue canton on a red field.',
          colors: ['#EA2839', '#00247D', '#FFFFFF'],
          layout: 'canton',
        },
        {
          era: '1974–2010',
          title: 'Gearwheel, Rice Stalk & 14 Stars Banner',
          summary:
            'The socialist-era flag replaced the six canton stars with a white cogwheel, golden-styled rice sheaf, and 14 stars representing Myanmar’s states and regions.',
          colors: ['#EA2839', '#00247D', '#FFFFFF'],
          layout: 'canton',
        },
        {
          era: '2010–Present',
          title: 'Yellow–Green–Red Tricolour with Central White Star',
          summary:
            'Introduced in October 2010, the modern tricolour echoed the 1943–1945 wartime Resistance/State of Burma palette while anchoring unity in a single large central white star.',
          colors: ['#FECB00', '#34B233', '#EA2839', '#FFFFFF'],
          layout: 'horizontal',
        },
      ],
      recap: [
        'Proportioned 2:3 with horizontal stripes of yellow, green, and red adopted in October 2010.',
        'Yellow represents solidarity, green stands for peace and lush nature, and red honours courage.',
        'The large central white five-pointed star symbolises enduring national unity.',
      ],
      krisCommentary: {
        intro: {
          expression: 'curious',
          text: "Don't mix up Myanmar's **2:3 yellow-green-red tricolour** with **Lithuania**! Both share those exact three horizontal stripe hues, yet Myanmar drops a giant crisp **white star** dead centre.",
        },
        anatomy: {
          expression: 'explaining',
          text: "Look closely at the white star's geometry: its top tip reaches well up into the yellow stripe while its bottom legs anchor inside the red band—locking all three colours together visually.",
        },
        meanings: {
          expression: 'happy',
          text: "Yellow for solidarity, green for tranquil forests, red for courage, and pure white for unity—clean and unmistakable from across a harbour!",
        },
        evolution: {
          expression: 'surprised',
          text: "Before 2010, Myanmar flew a **red flag with a blue canton** showing a rice stalk inside an industrial gearwheel ringed by 14 tiny white stars!",
        },
        recap: {
          expression: 'determined',
          text: "Flag mastered! Time to travel back to ancient **Pyu brick cities** and **Bagan's 2,200+ temples** in Chapter 02.",
        },
      },
    },
    history: {
      intro:
        'Shaped by the ancient **Pyu city-states** and the golden **Bagan Empire** that built thousands of brick pagodas, Myanmar later saw the **Toungoo** and **Konbaung dynasties**, British colonial rule as Burma, **1948 independence**, and turbulent modern political transitions.',
      ancientRoots:
        'Urban walled **Pyu settlements** such as Sri Ksetra irrigated rice fields and cast silver coins by the early centuries CE before **King Anawrahta** unified the Irrawaddy basin in **1044**, turning **Bagan** into a dazzling centre of Theravada Buddhist architecture.',
      milestones: [
        {
          period: '1044–1287',
          title: 'The Bagan Kingdom & Temple-Building Golden Age',
          summary:
            'Over two centuries, Bagan monarchs and artisans constructed roughly **10,000 Buddhist temples, pagodas, and monasteries**, of which **over 2,200** still crown the dry-zone plain today.',
          keyFigure: 'King Anawrahta',
        },
        {
          period: '1752–1885',
          title: 'Konbaung Dynasty & British Annexation',
          summary:
            'Following the expansionist Toungoo era, the **Konbaung dynasty** ruled from capitals including **Mandalay** until three Anglo-Burmese Wars brought the territory into British India by **1886**.',
          keyFigure: 'King Alaungpaya & King Mindon',
        },
        {
          period: '1948–Present',
          title: '1948 Independence & Contemporary Myanmar',
          summary:
            'Negotiated by independence architect **General Aung San** shortly before his 1947 assassination, Burma gained freedom on **4 January 1948**; following decades of military rule, the 2010s democratic opening ended abruptly in **2021** amid ongoing nationwide civil conflict.',
          keyFigure: 'General Aung San',
        },
      ],
      modernNation:
        'Renamed **Myanmar** internationally in **1989** with its administrative capital relocated from **Yangon** to planned **Naypyidaw** in **2005–2006**, the country balances rich multi-ethnic traditions against deep ongoing political and humanitarian challenges.',
      recap: [
        'Ancient Pyu cities and King Anawrahta’s 11th-century Bagan Empire built one of Asia’s greatest brick temple landscapes.',
        'The Konbaung dynasty was followed by British colonial rule until Burma won independence on 4 January 1948.',
        'Yangon served as historic capital until Naypyidaw became the administrative seat in 2005–2006.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Picture standing on a Bagan terrace at sunrise watching hot-air balloons drift quietly above **more than 2,200 brick stupas** left standing from the 11th to 13th centuries.",
        },
        roots: {
          expression: 'curious',
          text: "Did you know Myanmar's **UNESCO-listed Pyu Ancient Cities**—Halin, Beikthano, and Sri Ksetra—built sophisticated water-control moats and brick monasteries **over 1,500 years ago**?",
        },
        timeline: {
          expression: 'friendly',
          text: "Every **19 July**, Myanmar observes Martyrs' Day remembering **General Aung San** and fellow independence leaders who forged the 1947 **Panglong Agreement** before freedom arrived in January 1948.",
        },
        modern: {
          expression: 'explaining',
          text: "Even while modern headlines highlight deep political struggles since 2021, communities across Myanmar continue preserving ancient crafts, languages, and neighbourhood generosity.",
        },
        recap: {
          expression: 'determined',
          text: "Now let's zoom out over snowy Himalayan peaks, tropical coral archipelagos, and the **Irrawaddy River** in Chapter 03.",
        },
      },
    },
    country: {
      intro:
        'Shaped like a kite with a long southern coastal tail, Myanmar stretches from glaciated **5,881-metre** eastern Himalayan summits down fertile central plains to **800+ tropical islands** in the Andaman Sea.',
      landscapeOverview:
        'A broad north–south trough drained by the **Irrawaddy (Ayeyarwady)** and **Chindwin** rivers sits cradled between the steep **Arakan (Rakhine) Mountains** westward and the **Shan Plateau** and **Salween (Thanlwin)** gorge eastward, soaring north to **Hkakabo Razi (5,881 m)**—Southeast Asia’s highest mountain.',
      climateAndEcosystems:
        'Driven by the **Southwest Monsoon**, Myanmar spans alpine snowfields in Kachin State, a surprisingly sunny **Central Dry Zone** around Bagan and Mandalay, fertile Ayeyarwady Delta mangroves, and coral-rich reefs across the **Myeik (Mergui) Archipelago**.',
      features: [
        {
          name: 'Irrawaddy (Ayeyarwady) River Corridor',
          category: 'River',
          coords: [95.4, 19.0],
          metric: '~2,288 km principal waterway feeding the rice delta',
          summary: 'Myanmar’s lifeline river flowing from Kachin glacial tributaries past Mandalay and Bagan into the Andaman Sea.',
        },
        {
          name: 'Hkakabo Razi',
          category: 'Mountain',
          coords: [97.467, 28.323],
          metric: '5,881 m — highest peak in Myanmar & mainland Southeast Asia',
          summary: 'Snow-capped Himalayan summit guarding remote northern Kachin cloud forests near China and India.',
        },
        {
          name: 'Inle Lake',
          category: 'Lake',
          coords: [96.91, 20.55],
          metric: '~116 km² high-altitude Shan Plateau lake (~880 m elevation)',
          summary: 'Shallow freshwater lake famed for stilt-house villages, floating crop beds, and Intha leg-rowing boats.',
        },
        {
          name: 'Myeik (Mergui) Archipelago',
          category: 'Island',
          coords: [98.2, 12.1],
          metric: 'Over 800 limestone and granite islands in the Andaman Sea',
          summary: 'Coral-fringed southern island chain home to traditional sea-nomad Moken mariners and mangrove bays.',
        },
      ],
      majorCities: [
        { name: 'Naypyidaw', role: 'Planned Central Administrative Capital (since 2005–2006)', coords: [96.0785, 19.7633] },
        { name: 'Yangon', role: 'Largest Commercial Port & Shwedagon Pagoda Metropolis', coords: [96.1561, 16.8661] },
        { name: 'Mandalay', role: 'Last Royal Capital & Upper Irrawaddy Cultural Hub', coords: [96.0891, 21.9588] },
        { name: 'Bagan', role: 'UNESCO Dry-Zone Plain of 2,200+ Ancient Brick Monuments', coords: [94.8585, 21.1717] },
      ],
      recap: [
        'Hkakabo Razi (5,881 m) in Kachin State crowns Myanmar as mainland Southeast Asia’s tallest mountain.',
        'The 2,288-km Irrawaddy River connects northern valleys to the fertile rice-growing delta.',
        'Inle Lake on the Shan Plateau and the 800-island Myeik Archipelago highlight Myanmar’s geographic diversity.',
      ],
      krisCommentary: {
        intro: {
          expression: 'surprised',
          text: "Few people realise Myanmar reaches **snowy Himalayan glaciers**! Up at the northern tip near Tibet sits **Hkakabo Razi at 5,881 m**—higher than Africa's Kilimanjaro!",
        },
        landscape: {
          expression: 'explaining',
          text: "Because western **Rakhine Mountains** block heavy Bay of Bengal rain clouds, central **Bagan** sits inside a warm rain-shadow—which helped preserve fragile brick stupas for nearly a thousand years.",
        },
        climate: {
          expression: 'curious',
          text: "Down in the Irrawaddy River around Mandalay and Bhamo lives one of Earth's rarest freshwater whales—the snub-nosed **Irrawaddy river dolphin**, famous for cooperatively herding fish toward local cast-net boats.",
        },
        landmarks: {
          expression: 'happy',
          text: "Over in Yangon, the **99-metre Shwedagon Pagoda** glitters under real gold leaf and thousands of donated gemstones overlooking Kandawgyi Lake!",
        },
        recap: {
          expression: 'determined',
          text: "Save room for one-legged boat steering, golden bark face paint, and woven rattan **chinlone** circles in Chapter 04.",
        },
      },
    },
    didYouKnow: {
      intro:
        'Ingenuity on floating lake gardens, cooling golden tree-bark cosmetics, and cooperative circle-ball play reveal everyday life across Myanmar.',
      items: [
        {
          category: 'Innovation',
          title: 'Inle Lake’s One-Legged Boat Rowers & Floating Tomato Farms',
          detail:
            'On shallow **Inle Lake**, **Intha** fishers stand upright on narrow wooden skiffs, wrap **one leg gracefully around a long oar** to steer while keeping both hands free for conical wicker fish traps, and cultivate tomatoes on buoyant mats of lake weeds anchored by bamboo poles.',
        },
        {
          category: 'Tradition',
          title: 'People Wear *Thanaka*—a Fragrant Golden Tree-Bark Sunscreen',
          detail:
            'Ground with water on a flat circular **kyauk pyin** stone slab, pale creamy-yellow **thanaka** paste from fragrant *Murraya* and *Hesperethusa* bark cools the skin in tropical heat, blocks harsh UV rays, and is brushed into dainty leaf or circular patterns on cheeks.',
        },
        {
          category: 'Culture',
          title: '*Chinlone* Has Zero Opponents—Everyone Plays on One Team',
          detail:
            'Played for over 1,500 years with a hand-woven hollow **rattan cane ball**, Myanmar’s traditional sport **chinlone** swaps competitive scoring for artistry: six players stand in a circle keeping the ball airborne using heels, knees, and insteps together in rhythmic harmony.',
        },
      ],
      recap: [
        'Intha boatmen row with one leg wrapped around the oar so both hands stay free for nets and floating gardens.',
        'Ground *thanaka* bark paste works as natural fragrant sunscreen and traditional cheek art.',
        'Traditional *chinlone* turns rattan-ball juggling into a non-competitive cooperative dance.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Wait until you balance mentally on a wooden boat at **Inle Lake**—Chapter 04 shows how clever geography shapes tradition!",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Why stand up and row with one leg? Tall reeds hide fish beneath Inle Lake's surface—standing high lets boaters spot ripples early while keeping both hands ready on the bamboo spear-trap!",
        },
        discoveriesB: {
          expression: 'happy',
          text: "And *chinlone* might be the friendliest sport on Earth—nobody tries to defeat anyone else; every slick heel-flick aims to pass cleanly to your neighbour!",
        },
        recap: {
          expression: 'proud',
          text: "Kyeizu tinba deh—thank you! Myanmar's stamp shines bright in MY ATLAS!",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Bagan's 2,200 brick temples, Inle Lake leg-rowers, and Himalayan peaks—Myanmar is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Bagan & Pyu Ancient Cities World Heritage Dossiers', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/mm', year: '2024' },
    { title: 'Myanmar Geography, Flag & Historical Overview', publisher: 'Encyclopaedia Britannica', url: 'https://www.britannica.com/place/Myanmar', year: '2024' },
    { title: 'Myanmar Country Profile', publisher: 'BBC News', url: 'https://www.bbc.com/news/world-asia-pacific-12990563', year: '2024' },
  ],
};
