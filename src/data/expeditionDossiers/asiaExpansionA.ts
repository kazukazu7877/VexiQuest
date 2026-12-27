import type { CountryExpeditionDossier } from '../../types/expedition';

export const ASIA_EXPANSION_A: Record<string, CountryExpeditionDossier> = {
  vn: {
    code: 'vn',
    coverageStatus: 'complete',
    chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
    partA: {
      introHook:
        'Curving along the eastern edge of mainland Southeast Asia, Vietnam pairs limestone-towered bays and cloud-draped northern peaks with two vast rice-growing river deltas.',
      locationExplanation:
        'Stretching north to south for more than 1,650 kilometres, Vietnam borders China to the north and Laos and Cambodia to the west, facing a 3,260-kilometre coastline along the South China Sea (East Sea).',
      nationalHighlight:
        'Two fertile river mouths—the Red River Delta around Hanoi and the wide Mekong Delta around Ho Chi Minh City—anchor the narrow S-shaped central spine.',
      krisA1: {
        expression: 'friendly',
        text: "Welcome to Vietnam! Notice how a single sharp five-pointed golden star shines right out of that deep crimson field—no borders, no clutter.",
      },
      krisA2: {
        expression: 'explaining',
        text: "Trace its shape from top to bottom on the map: wide up north near Hanoi, squeezing to just 50 kilometres narrow in the middle before fanning out across the Mekong Delta!",
      },
      krisA3: {
        expression: 'curious',
        text: "Home to almost 99 million people and one of the largest subterranean caves ever surveyed—shall we explore all four chapters?",
      },
    },
    chapters: {
      flag: {
        intro:
          'Known in Vietnamese as Cờ đỏ sao vàng ("Red Flag with a Gold Star"), Vietnam’s national banner first flew during the 1940 southern uprising and became the Democratic Republic of Vietnam’s state emblem in September 1945.',
        adoptedDate: '30 November 1955 (refined star rays; original 5 September 1945 / November 1940)',
        designerOrOrigin: 'Attributed to revolutionary poet and teacher Nguyễn Hữu Tiến in 1940; unified nationwide in 1976',
        overview:
          'A crimson red field in 2:3 proportion charged squarely at the centre with a large five-pointed golden-yellow star whose tips reach cleanly outward without inner shading.',
        symbolsAndColors: [
          {
            name: 'Crimson Red Field',
            hex: '#DA251D',
            proportionNote: 'Full 2:3 rectangular ground',
            officialMeaning:
              'Symbolises revolution, national independence struggle, and the blood sacrificed by generations defending sovereignty.',
          },
          {
            name: 'Five-Pointed Gold Star',
            hex: '#FFFF00',
            proportionNote: 'Centred large five-pointed star',
            officialMeaning:
              'Yellow is traditionally linked with the Vietnamese people; the five sharp rays represent unity among five societal groups—intellectuals, farmers, workers, traders, and soldiers.',
          },
        ],
        evolution: [
          {
            era: '1940–1955',
            title: 'Early Five-Pointed Gold Star Banner',
            summary: 'Carried a slightly wider, thicker five-pointed star adopted in 1945 following the August Revolution.',
            colors: ['#DA251D', '#FFFF00'],
            layout: 'emblem',
          },
          {
            era: '1955–Present',
            title: 'Refined Straight-Edged Gold Star (Unified 1976)',
            summary: 'Tightened the geometric star angles in November 1955 and retained the banner across reunified Vietnam in 1976.',
            colors: ['#DA251D', '#FFFF00'],
            layout: 'emblem',
          },
        ],
        recap: [
          'First raised in 1940 and officially adopted in 1945, the design stayed unified in 1976.',
          'Its five star points stand for intellectuals, farmers, workers, merchants, and soldiers.',
          'In 1955 the star’s inner angles were sharpened into clean straight edges.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "Notice the clean geometry here: the five-pointed star was subtly slimmed down in 1955 so its outer rays look crisper from afar.",
          },
          anatomy: {
            expression: 'curious',
            text: "Five rays, five social pillars—every star point was given a civic role tying countryside farmers and city artisans together.",
          },
          meanings: {
            expression: 'happy',
            text: "In East and Southeast Asian symbolism, golden yellow also traditionally stood for the homeland's earth and heritage.",
          },
          evolution: {
            expression: 'explaining',
            text: "That same basic red-and-gold design endured from the 1945 Declaration of Independence in Ba Đình Square right through national reunification in 1976.",
          },
          recap: {
            expression: 'determined',
            text: "Flag chapter checked! Next: bronze drums, Bạch Đằng river stakes, and three kingdoms converging into modern Vietnam.",
          },
        },
      },
      history: {
        intro:
          'Vietnamese history stretches from Red River Bronze Age kingdoms through a thousand years of northern imperial rule, sovereign medieval dynasties, French colonialism, twentieth-century wars, and rapid economic modernisation.',
        ancientRoots:
          'Around the 1st millennium BCE, wet-rice cultivators in northern Vietnam cast massive, intricately incised Đông Sơn bronze drums celebrated across Southeast Asia, establishing the early kingdoms of Văn Lang and Âu Lạc around the Red River valley.',
        milestones: [
          {
            period: '938 CE',
            title: 'Victory on the Bạch Đằng River',
            summary:
              'After periodic uprisings including the Trưng Sisters (40 CE), commander Ngô Quyền trapped an invading Southern Han fleet using iron-tipped stakes concealed at high tide, inaugurating nearly nine centuries of dynastic independence.',
            keyFigure: 'Ngô Quyền & Trưng Sisters',
          },
          {
            period: '1010–1428',
            title: 'Thăng Long Capital & Lê Resistance',
            summary:
              'The Lý dynasty relocated the capital to Thăng Long (Hanoi) in 1010, Trần forces repelled three Mongol invasions under Trần Hưng Đạo, and Lê Lợi later restored independence and fostered legal and Confucian scholarship.',
          },
          {
            period: '1887–1954 & 1975',
            title: 'Colonial French Indochina, Divided War & Reunification',
            summary:
              'French rule absorbed Vietnam into French Indochina until Hồ Chí Minh’s 1945 declaration and the 1954 Điện Biên Phủ victory; two decades of devastating conflict ended with Saigon’s fall in 1975 and formal reunification in 1976.',
            keyFigure: 'Hồ Chí Minh',
          },
          {
            period: '1986–Present',
            title: 'Đổi Mới Reforms & Industrial Growth',
            summary:
              'Beginning in 1986, Đổi Mới market-oriented reforms opened agriculture, manufacturing, and trade, lifting millions from poverty.',
          },
        ],
        modernNation:
          'Today Vietnam blends lively port metropolises, artisan village traditions, and fast-growing electronics, textile, and agricultural exports.',
        recap: [
          'Ngô Quyền’s 938 CE tidal trap on the Bạch Đằng River ended a millennium of northern rule.',
          'Thăng Long (modern Hanoi) became the dynastic capital in 1010 under the Lý dynasty.',
          'Following 1975–76 reunification, the 1986 Đổi Mới reforms reshaped modern Vietnam’s economy.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "Wait until you hear how Ngô Quyền outsmarted warships in 938 CE—using nothing more high-tech than sharpened timber stakes and tide tables!",
          },
          roots: {
            expression: 'curious',
            text: "Museums across Vietnam still display massive Đông Sơn bronze drums carved with feathered boats and sunbeams over two thousand years ago.",
          },
          timeline: {
            expression: 'explaining',
            text: "Notice how Thăng Long—modern Hanoi—literally means 'Ascending Dragon', named by King Lý Thái Tổ in 1010.",
          },
          modern: {
            expression: 'happy',
            text: "Since Đổi Mới in 1986, Vietnam grew into one of Asia's fastest-transforming manufacturing and farming nations.",
          },
          recap: {
            expression: 'determined',
            text: "On to Chapter 03—let's map karsts, Fansipan peaks, and the massive Mekong Delta!",
          },
        },
      },
      country: {
        intro:
          'Shaped like an elongated S curving along ocean currents, Vietnam packs alpine cloud forests, flooded limestone islands, central basalt plateaus, and tropical wetlands inside one long strip.',
        landscapeOverview:
          'Northern mountains culminating at Fansipan in the Hoàng Liên Son range descend toward the densely farmed Red River Delta; southward, the Truong Son (Annamite) Range crowds tightly toward narrow central beaches before flattening into the fertile nine-branch Mekong Delta.',
        climateAndEcosystems:
          'Northern Vietnam sees distinct cool misty winters and hot monsoon summers, central coasts catch autumn typhoons over karst caves, while the southern delta stays warm year-round across wet and dry tropical seasons.',
        features: [
          {
            name: 'Hạ Long Bay',
            category: 'Coast',
            coords: [107.18, 20.91],
            metric: '~1,600 limestone islets (UNESCO)',
            summary: 'Submerged tower karst seascape dotted with caves and sheltered emerald lagoons in the Gulf of Tonkin.',
          },
          {
            name: 'Fansipan (Hoàng Liên Son)',
            category: 'Mountain',
            coords: [103.775, 22.303],
            metric: '3,147 m (highest in Indochina)',
            summary: 'Granite peak shrouded in terraced-rice valleys near Sapa in northwest Vietnam.',
          },
          {
            name: 'Phong Nha–Kẻ Bàng & Hang Sơn Đoòng',
            category: 'National Park',
            coords: [106.28, 17.54],
            metric: 'Over 9 km cavern passage (UNESCO)',
            summary: 'Ancient karst system housing underground rivers and collapses sunlit enough for sub-surface jungles.',
          },
        ],
        majorCities: [
          { name: 'Hanoi', role: 'National Capital on the Red River', coords: [105.8342, 21.0278] },
          { name: 'Ho Chi Minh City', role: 'Southern Economic & Mekong Hub', coords: [106.6297, 10.8231] },
          { name: 'Da Nang', role: 'Central Coastal Port', coords: [108.2022, 16.0544] },
          { name: 'Huế', role: 'Historic Imperial Citadel City', coords: [107.5909, 16.4637] },
        ],
        recap: [
          'Two river deltas—the Red River in the north and Mekong in the south—form Vietnam’s rice baskets.',
          'Fansipan rises 3,147 metres as the highest peak in mainland Southeast Asia west of Myanmar.',
          'Phong Nha–Kẻ Bàng’s limestone karsts hold some of the largest natural cave passages known.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "Look at how closely mountains hug the sea along central Vietnam—barely fifty kilometres wide near Quảng Bình right over those giant limestone caves!",
          },
          landscape: {
            expression: 'surprised',
            text: "Vietnamese folk tradition calls the Mekong River Delta 'Cửu Long'—Nine Dragons—for its nine river mouths emptying into the sea.",
          },
          climate: {
            expression: 'curious',
            text: "Because the country spans 15 degrees of latitude, travellers in winter coats up in Hanoi can fly south two hours into humid tropical heat!",
          },
          landmarks: {
            expression: 'excited',
            text: "And Hạ Long Bay isn't rock islands alone—slow tectonic sinking turned dry limestone peaks into floating karst pillars!",
          },
          recap: {
            expression: 'proud',
            text: "Now for water puppets, giant caves, and highland coffee in Chapter 04!",
          },
        },
      },
      didYouKnow: {
        intro:
          'Rural stagecraft on flooded paddies, underground forests, and highland beans round out Vietnam’s profile.',
        items: [
          {
            category: 'Geography',
            title: 'Hang Sơn Đoòng Houses Its Own Underground Jungle',
            detail:
              'Confirmed during a 2009 British–Vietnamese cave expedition inside Phong Nha–Kẻ Bàng, collapsed skylight ceilings let sunlight stream deep inside Hang Sơn Đoòng, nurturing tall trees, mists, and an underground river inside caverns big enough for multi-storey buildings.',
          },
          {
            category: 'Tradition',
            title: 'Water Puppetry (Múa Rối Nước) Started in Flooded Rice Fields',
            detail:
              'Originating in northern Red River delta villages as early as the 11th century, puppeteers stand waist-deep behind bamboo screens operating lacquered wooden figures across pond water with submerged rods and strings.',
          },
          {
            category: 'Food',
            title: 'World’s Second-Largest Coffee Producer',
            detail:
              'Introduced to Vietnam in the 19th century, coffee cultivation expanded dramatically across Central Highland volcanic red basalt soils after the 1980s, making Vietnam second globally behind only Brazil (and first in robusta output).',
          },
        ],
        recap: [
          'Collapsed limestone dolines allow real trees to grow inside Hang Sơn Đoòng.',
          'Water puppetry evolved naturally out of flooded Red River farming villages.',
          'Central Highland basalt soils made Vietnam Earth’s top producer of robusta coffee.',
        ],
        krisCommentary: {
          intro: {
            expression: 'excited',
            text: "Wait until you hear about stages built right over waist-deep ponds—let's check Chapter 04!",
          },
          discoveriesA: {
            expression: 'surprised',
            text: "Think about submerged bamboo poles guiding painted wooden dragons across pond ripples while drums rattle from behind a blind—nobody else does puppetry quite like that!",
          },
          discoveriesB: {
            expression: 'happy',
            text: "And pairing dark highland robusta coffee with condensed milk in Hanoi or Ho Chi Minh City has become iconic around the world.",
          },
          recap: {
            expression: 'proud',
            text: "Vietnam complete! Claim your MY ATLAS passport stamp below.",
          },
        },
      },
    },
    krisCompletion: {
      expression: 'proud',
      text: "Five-star gold, Bạch Đằng stakes, and Hạ Long Bay karsts—Vietnam is stamped in MY ATLAS!",
    },
    sources: [
      { title: 'Complex of Huế Monuments, Ha Long Bay & Phong Nha-Kẻ Bàng', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org', year: '2024' },
      { title: 'Vietnam National Symbols & Constitution', publisher: 'Government Portal of Vietnam', url: 'https://chinhphu.vn', year: '2024' },
      { title: 'Vietnam Country Overview', publisher: 'World Bank', url: 'https://www.worldbank.org/en/country/vietnam', year: '2023' },
    ],
  },

  th: {
    code: 'th',
    coverageStatus: 'complete',
    chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
    partA: {
      introHook:
        'Stretching from misty northern teak valleys down a sun-warmed tropical peninsula bordered by both the Gulf of Thailand and Andaman Sea, Thailand is anchored by the Chao Phraya River basin.',
      locationExplanation:
        'Located centrally on mainland Southeast Asia, Thailand shares borders with Myanmar, Laos, Cambodia, and Malaysia along the narrow Kra Isthmus.',
      nationalHighlight:
        'Thailand is the only nation in Southeast Asia never formally colonised by a European power—a diplomatic balancing act championed by 19th-century monarchs.',
      krisA1: {
        expression: 'friendly',
        text: "Next stop: Thailand! Notice its five-striped horizontal banner—called the Trairanga or 'three colours'—featuring a bold double-width dark blue band down the centre.",
      },
      krisA2: {
        expression: 'explaining',
        text: "Look at the map from north to south: mountains up around Chiang Mai drain straight down through Bangkok's river plains, while the narrow southern peninsula meets two separate seas!",
      },
      krisA3: {
        expression: 'happy',
        text: "Never formally colonised and rich in river-basin heritage—let's unpack all four chapters.",
      },
    },
    chapters: {
      flag: {
        intro:
          'Named Thong Trairong ("Tricolour Flag"), Thailand’s symmetrical five-band banner was promulgated by King Vajiravudh (Rama VI) in September 1917 during the First World War.',
        adoptedDate: '28 September 1917 (Royal Decree of King Rama VI)',
        designerOrOrigin: 'Introduced under King Vajiravudh (Rama VI), adapting Siam’s earlier red-and-white stripe designs',
        overview:
          'Five horizontal stripes—red, white, dark blue, white, red—in 2:3 ratio where outer stripes each occupy one-sixth of the height and the central dark blue stripe fills one-third (twice each other band).',
        symbolsAndColors: [
          {
            name: 'Red Bands',
            hex: '#A51931',
            proportionNote: 'Top and bottom outer sixths',
            officialMeaning: 'Signifies the land and the unity of the Thai people.',
          },
          {
            name: 'White Bands',
            hex: '#F4F5F8',
            proportionNote: 'Inner sixths flanking the blue centre',
            officialMeaning: 'Represents religion, spiritual purity, and moral conscience.',
          },
          {
            name: 'Central Navy Blue Band',
            hex: '#2D2A4A',
            proportionNote: 'Double-width middle third (2:6 height)',
            officialMeaning:
              'Represents the institution of the Thai monarchy, sitting literally at the centre surrounded by people and faith—also echoing Thailand’s 1917 WWI Allies alignment.',
          },
        ],
        evolution: [
          {
            era: '1855–1916',
            title: 'White Elephant on Crimson Ground',
            summary: 'Kingdom of Siam flew a revered white elephant emblem in the centre of a red banner before standardised tricolours arrived.',
            colors: ['#A51931', '#FFFFFF'],
            layout: 'emblem',
          },
          {
            era: '1916–1917',
            title: 'Red-and-White Five-Stripe Interim Flag',
            summary: 'Briefly replaced the hand-sewn elephant in 1916 with red-white-red-white-red stripes so it could never fly upside down accidentally.',
            colors: ['#A51931', '#FFFFFF', '#A51931', '#FFFFFF', '#A51931'],
            layout: 'horizontal',
          },
          {
            era: '1917–Present',
            title: 'Thong Trairong Tricolour',
            summary: 'Replaced the middle red stripe with dark blue on 28 September 1917, linking people, faith, and monarchy.',
            colors: ['#A51931', '#FFFFFF', '#2D2A4A', '#FFFFFF', '#A51931'],
            layout: 'horizontal',
          },
        ],
        recap: [
          'The Trairanga has three pillars baked into its colours: red (nation), white (religion), dark blue (monarchy).',
          'Making it symmetrical solved an awkward 1910s mishap where Siam’s earlier elephant flag was hoisted upside down!',
          'The blue centre band is exactly double the thickness of every other stripe.',
        ],
        krisCommentary: {
          intro: {
            expression: 'surprised',
            text: "Wait until you hear why Siam switched away from the classic White Elephant flag in 1916: people occasionally hung it upside down by mistake!",
          },
          anatomy: {
            expression: 'explaining',
            text: "Notice the symmetry rule: flip this five-band rectangle top-to-bottom and it looks completely identical either way!",
          },
          meanings: {
            expression: 'curious',
            text: "Red-white-blue-white-red maps onto 'Chat, Satsana, Phra Mahakasat'—Nation, Religion, and Monarchy—sitting in concentric harmony.",
          },
          evolution: {
            expression: 'happy',
            text: "Each September 28, Thailand still marks Thai National Flag Day celebrating King Rama VI's 1917 decree.",
          },
          recap: {
            expression: 'determined',
            text: "Symmetric design solved! Ready for Ayutthaya, Bangkok canals, and smart 19th-century diplomacy?",
          },
        },
      },
      history: {
        intro:
          'Thailand evolved across Tai river kingdoms—from 13th-century Sukhothai and cosmopolitan Ayutthaya to modern Bangkok’s Chakri dynasty—preserving formal independence through Europe’s colonial peak.',
        ancientRoots:
          'Early Mon-Khmer Dvaravati towns and southern Malay trading ports flourished across the Chao Phraya and peninsula long before Tai kingdoms consolidated northern river basins during the 13th century.',
        milestones: [
          {
            period: '1238–1438',
            title: 'Kingdom of Sukhothai',
            summary:
              'Celebrated as a formative Thai state where King Ramkhamhaeng developed an early Thai script (traditional date 1283) and expanded Theravada Buddhism across northern plains.',
            keyFigure: 'King Ramkhamhaeng',
          },
          {
            period: '1351–1767',
            title: 'Ayutthaya Maritime Metropolis',
            summary:
              'Island-moated Ayutthaya grew into one of Asia’s richest international trading capitals, receiving Japanese, Persian, Chinese, Portuguese, and French envoys before falling to Burmese armies in 1767.',
          },
          {
            period: '1782–1900s',
            title: 'Rattanakosin (Bangkok) & Buffer-State Diplomacy',
            summary:
              'Founding the Chakri dynasty in 1782 across the river at Bangkok, Kings Mongkut (Rama IV) and Chulalongkorn (Rama V) modernised railways, schools, and borders while negotiating treaties that kept Siam independent between British Burma and French Indochina.',
            keyFigure: 'King Chulalongkorn (Rama V)',
          },
          {
            period: '1932–Present',
            title: 'Constitutional Monarchy & Modern Economy',
            summary:
              'A bloodless 1932 transition established constitutional monarchy, the nation adopted the name Thailand in 1939, and late-20th-century growth transformed it into a hub for tourism, electronics, vehicles, and cuisine.',
          },
        ],
        modernNation:
          'Modern Thailand blends gilded riverfront temples and floating agricultural markets with deep-water automotive and electronics industries.',
        recap: [
          'Sukhothai (founded 1238) seeded traditional Thai writing and statehood.',
          'Ayutthaya thrived for over four centuries as a global maritime trading emporium.',
          'Skillful 19th-century modernisation kept Siam as Southeast Asia’s only uncolonised country.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "Notice how Ayutthaya sat on an engineered river island where three rivers met—foreign ships literally sailed right past brick monastery spires!",
          },
          roots: {
            expression: 'happy',
            text: "Sukhothai's stone inscriptions from 1292 give us one of the oldest readable glimpses of written Thai script.",
          },
          timeline: {
            expression: 'explaining',
            text: "Under Kings Mongkut and Chulalongkorn, Siam mapped its own borders, opened post offices, and sent students abroad so colonial powers never got an excuse to seize administration.",
          },
          modern: {
            expression: 'curious',
            text: "In 1939, Siam shifted officially to 'Thailand'—Prathet Thai—rooted in a word meaning 'free'.",
          },
          recap: {
            expression: 'determined',
            text: "History stamped! Next let's sweep from Chiang Mai mountains down the Andaman coast.",
          },
        },
      },
      country: {
        intro:
          'Thailand splits cleanly into four natural landscapes shaped by seasonal monsoon winds and the central Chao Phraya drainage.',
        landscapeOverview:
          'Forested northern ridges surrounding Chiang Mai drop south onto the flat, canal-laced Chao Phraya basin around Bangkok; eastward rises the dry sandstone Khorat Plateau edged by the Mekong River, while a narrow mountain peninsula divides Andaman limestone karsts from Gulf of Thailand beaches.',
        climateAndEcosystems:
          'Three classic tropical seasons—southwest rainy monsoon (May–October), cool dry breeze (November–February), and hot pre-monsoon (March–May)—nourish mountain evergreen forests, dry dipterocarp woodlands, and mangrove coasts.',
        features: [
          {
            name: 'Chao Phraya River Basin',
            category: 'River',
            coords: [100.50, 14.35],
            metric: '372 km main stem + tributaries',
            summary: 'Central alluvial plain feeding historic capitals Ayutthaya and Bangkok with deep rice paddies and orchard canals.',
          },
          {
            name: 'Doi Inthanon',
            category: 'Mountain',
            coords: [98.486, 18.588],
            metric: '2,565 m (Thailand’s highest)',
            summary: 'Granite Himalayan-foothill peak in Chiang Mai province crowned by cool moss cloud-forests.',
          },
          {
            name: 'Phang Nga & Andaman Limestone Karsts',
            category: 'Coast',
            coords: [98.50, 8.27],
            metric: 'Towering marine limestone sea stacks',
            summary: 'Dramatic drowned limestone towers, sea caves, and emerald coral lagoons off southern Thailand.',
          },
        ],
        majorCities: [
          { name: 'Bangkok (Krung Thep)', role: 'Royal Capital & Delta Metropolis', coords: [100.5018, 13.7563] },
          { name: 'Chiang Mai', role: 'Northern Cultural Highland City', coords: [98.9853, 18.7883] },
          { name: 'Ayutthaya', role: 'Historic UNESCO River Capital', coords: [100.569, 14.353] },
          { name: 'Phuket', role: 'Andaman Sea Island Hub', coords: [98.3923, 7.8804] },
        ],
        recap: [
          'The flat Chao Phraya plain feeds Ayutthaya and Bangkok through lush monsoon rice harvests.',
          'Northern hills peak at Doi Inthanon (2,565 m) while northeastern Khorat borders the Mekong.',
          'Southern Thailand faces both the Indian Ocean (Andaman) and Pacific side (Gulf of Thailand).',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "Look how neat the four regions are: cool ridges up north, semi-arid Khorat plateau east, fertile central bowl around Bangkok, and twin-sea islands down south!",
          },
          landscape: {
            expression: 'curious',
            text: "Up on Doi Inthanon's summit above Chiang Mai, nighttime winter frost can actually form right inside a tropical country!",
          },
          climate: {
            expression: 'happy',
            text: "In November, as monsoon floodwaters top out safely across rivers and canals, whole towns glow for Loy Krathong.",
          },
          landmarks: {
            expression: 'excited',
            text: "And Phang Nga Bay shares the exact same limestone geology type as northern Vietnam's Hạ Long Bay—drowned karst towers rising straight from calm seas!",
          },
          recap: {
            expression: 'proud',
            text: "Geography mastered! One more chapter—world records, lanterns, and floating markets.",
          },
        },
      },
      didYouKnow: {
        intro:
          'Record-breaking ceremonial names, ancient bronze casting, and light festivals shine in Thailand’s final chapter.',
        items: [
          {
            category: 'Culture',
            title: 'Bangkok’s Ceremonial Name Holds the World Record for Longest City Name',
            detail:
              'While international maps write Bangkok and locals say "Krung Thep", its full 168-letter ceremonial Pali-Sanskrit title (*Krung Thep Maha Nakhon Amon Rattanakosin...*) is officially listed by Guinness World Records as Earth’s longest place name.',
          },
          {
            category: 'Tradition',
            title: 'Loy Krathong Sets Waterways Aglow',
            detail:
              'Each November at the full moon of the twelfth lunar month, people launch small banana-leaf floats holding incense and candles (*krathongs*) onto rivers to give thanks for water and symbolically let past troubles drift away.',
          },
          {
            category: 'Nature',
            title: 'Kitti’s Hog-Nosed Bat — One of Earth’s Tinier Mammals',
            detail:
              'Discovered in Sai Yok limestone caves in western Kanchanaburi Province in 1973, Thailand’s Kitti’s hog-nosed bat weighs around two grams—roughly the size of a large bumblebee!',
          },
        ],
        recap: [
          'Bangkok’s full ceremonial Thai name spans 168 Romanised characters.',
          'Loy Krathong marks the end of rainy season on November full-moon rivers.',
          'Kanchanaburi’s caves shelter Kitti’s hog-nosed bat, weighing only around 2 grams.',
        ],
        krisCommentary: {
          intro: {
            expression: 'happy',
            text: "Thai schoolchildren actually learn a traditional pop song to recite Bangkok's full ceremonial name—let's check Chapter 04!",
          },
          discoveriesA: {
            expression: 'surprised',
            text: "A mammal weighing two grams—lighter than a single coin! Seeing bats no bigger than bumblebees roost inside western Kanchanaburi caves is astonishing.",
          },
          discoveriesB: {
            expression: 'excited',
            text: "And standing on a Chiang Mai bridge during Loy Krathong with thousands of candle floats drifting downriver looks pure magic.",
          },
          recap: {
            expression: 'proud',
            text: "All four Thailand chapters complete! Grab your MY ATLAS passport stamp below.",
          },
        },
      },
    },
    krisCompletion: {
      expression: 'proud',
      text: "Trairanga symmetry, Ayutthaya rivers, and Krung Thep—Thailand is stamped in MY ATLAS!",
    },
    sources: [
      { title: 'Historic City of Ayutthaya & Dong Phayayen-Khao Yai', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org', year: '2024' },
      { title: 'Thai National Flag History & Act', publisher: 'Government Public Relations Department (Thailand)', url: 'https://thailand.go.th', year: '2024' },
      { title: 'Thailand Overview', publisher: 'World Bank', url: 'https://www.worldbank.org/en/country/thailand', year: '2023' },
    ],
  },

  id: {
    code: 'id',
    coverageStatus: 'complete',
    chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
    partA: {
      introHook:
        'Spanning more than 17,000 volcanic islands across 5,100 kilometres along the Equator, Indonesia is Earth’s largest archipelago state and fourth most populous country.',
      locationExplanation:
        'Straddling the maritime crossroads between mainland Asia and Australia, Indonesia connects the Indian and Pacific Oceans across Sumatra, Java, Kalimantan (Borneo), Sulawesi, Maluku, and western New Guinea.',
      nationalHighlight:
        'More than 120 active volcanoes ring its fertile islands—creating rich volcanic farmlands while shaping reefs, deep straits, and unique wildlife zones divided by the Wallace Line.',
      krisA1: {
        expression: 'friendly',
        text: "Welcome to Indonesia! At first glance Sang Saka Merah Putih—red over white—looks disarmingly simple, yet those two colours trace centuries across island kingdoms!",
      },
      krisA2: {
        expression: 'explaining',
        text: "Measure it across the globe: Indonesia stretches wider west-to-east than the entire continental United States, linking three different time zones across warm tropical seas!",
      },
      krisA3: {
        expression: 'surprised',
        text: "Over 277 million citizens speaking hundreds of island tongues united by one shared language—let's explore all four chapters!",
      },
    },
    chapters: {
      flag: {
        intro:
          'Officially raised on Independence Day, 17 August 1945, Sang Saka Merah Putih ("Lofty Bicolour of Red and White") echoes a dual red-and-white tradition documented in Java as far back as the 13th-century Majapahit era.',
        adoptedDate: '17 August 1945 (codified in Article 35 of the 1945 Constitution)',
        designerOrOrigin: 'First hand-sewn by Fatmawati for the 1945 Independence Proclamation; drawn from classical Majapahit *Getih-Putih* banners',
        overview:
          'Two equal horizontal bands in 2:3 proportion—crimson red on top, pure white below. Despite sharing colours and stripe order with Monaco’s flag, Indonesia uses a wider 2:3 ratio rather than Monaco’s compact 4:5.',
        symbolsAndColors: [
          {
            name: 'Top Red Band',
            hex: '#FF0000',
            proportionNote: 'Upper horizontal half',
            officialMeaning:
              'Represents physical courage, human vitality (*raga* / body), and historic readiness to sacrifice for independence.',
          },
          {
            name: 'Bottom White Band',
            hex: '#FFFFFF',
            proportionNote: 'Lower horizontal half',
            officialMeaning:
              'Represents spiritual purity, inner soul (*sukma*), and clean moral intent; together *Merah-Putih* honours harmonious balance.',
          },
        ],
        evolution: [
          {
            era: '13th–15th Centuries',
            title: 'Majapahit Nine-Stripe Gula Kelapa Standards',
            summary: 'Classical Javanese kingdom flew red-and-white striped maritime ensigns inspired by palm sugar and coconut (*gula-kelapa*).',
            colors: ['#C8102E', '#FFFFFF', '#C8102E', '#FFFFFF'],
            layout: 'horizontal',
          },
          {
            era: '1928 & 1945–Present',
            title: 'Youth Pledge & 1945 Republic Merah-Putih',
            summary: 'Nationalist students rallied beneath the red-white bicolour in 1928 before Fatmawati’s sewn flag flew at Sukarno’s 1945 Proclamation.',
            colors: ['#FF0000', '#FFFFFF'],
            layout: 'horizontal',
          },
        ],
        recap: [
          'Red stands for body and courage; white stands for soul and purity.',
          'Unlike Monaco’s 4:5 banner, Indonesia’s Merah-Putih specifies wider 2:3 dimensions.',
          'Red-and-white symbolism dates centuries back to 13th-century Majapahit sea banners.',
        ],
        krisCommentary: {
          intro: {
            expression: 'curious',
            text: "Flag spotters' favourite question: how do you tell Indonesia from Monaco? Wait until you place them side-by-side—Indonesia uses a wider 2:3 ratio!",
          },
          anatomy: {
            expression: 'explaining',
            text: "Notice how classical Javanese kitchens actually named this pairing *gula-kelapa*—brownish-red palm sugar paired with bright white coconut flesh!",
          },
          meanings: {
            expression: 'happy',
            text: "Together red body and white spirit form a complete human pairing—strength tempered by clarity of purpose.",
          },
          evolution: {
            expression: 'proud',
            text: "The original 1945 flag sewn by First Lady Fatmawati—now fragile—was carefully preserved as *Bendera Pusaka*, the Sacred Heritage Flag!",
          },
          recap: {
            expression: 'determined',
            text: "Ready for Borobudur stone reliefs, Banda nutmeg islands, and August 1945 in Chapter 02?",
          },
        },
      },
      history: {
        intro:
          'Indonesian history unfolds as an oceanic saga uniting Hindu-Buddhist temple empires, thriving Islamic spice sultanates, three centuries of Dutch colonial trade, and pluralistic modern nationhood.',
        ancientRoots:
          'Skilled Austronesian navigators settled the islands thousands of years ago, building outrigger ocean vessels and carving monsoon sea lanes connecting India, China, and island spices long before written inscriptions in 5th-century Borneo.',
        milestones: [
          {
            period: '7th–14th Centuries',
            title: 'Srivijaya, Borobudur & Majapahit',
            summary:
              'Sumatra’s Srivijaya ruled Malacca Strait sea lanes while Central Java’s Sailendra and Mataram builders raised the colossal Buddhist monument Borobudur and Hindu Prambanan before East Java’s Majapahit integrated maritime trade across the archipelago.',
            keyFigure: 'Gajah Mada (Majapahit)',
          },
          {
            period: '1602–1942',
            title: 'Spice Routes & Dutch Colonial Rule',
            summary:
              'Islamic sultanates flourished across Aceh, Demak, Ternate, and Tidore before European fleets competed fiercely for Maluku’s cloves and Banda nutmeg, leading the Dutch East India Company (VOC) and later Dutch state to govern Batavia (Jakarta) until WWII.',
          },
          {
            period: '17 August 1945–1949',
            title: 'Proclamation of Independence',
            summary:
              'Following Japanese occupation, Sukarno and Mohammad Hatta proclaimed independence on 17 August 1945; four years of diplomacy and armed struggle secured international Dutch sovereignty recognition in December 1949.',
            keyFigure: 'Sukarno & Mohammad Hatta',
          },
          {
            period: '1998–Present',
            title: 'Reformasi & Democratic Decentralisation',
            summary:
              'Following the 1998 Reformasi transition, Indonesia grew into the world’s third-largest democracy and Southeast Asia’s largest economy.',
          },
        ],
        modernNation:
          'Guided by the national motto *Bhinneka Tunggal Ika* ("Unity in Diversity"), modern Indonesia bridges diverse island cultures, mega-cities, and maritime biodiversity.',
        recap: [
          'Srivijaya and Majapahit formed powerful pre-colonial maritime trade networks.',
          'Maluku and Banda spices reshaped European global navigation in the 16th century.',
          'Sukarno and Hatta declared independence on 17 August 1945.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "Before anyone drew modern borders, Srivijaya and Majapahit ruled waves as much as land—linking Java and Sumatra with ports all the way to Spice Islands!",
          },
          roots: {
            expression: 'surprised',
            text: "Imagine building Borobudur out of two million interlocking volcanic stone blocks with no mortar—and carving 2,600 relief panels across nine stepped terraces!",
          },
          timeline: {
            expression: 'curious',
            text: "Notice how tiny Run Island in the Bandas grew so coveted for nutmeg that in 1667 England traded claims on it for Dutch New Amsterdam—modern New York!",
          },
          modern: {
            expression: 'happy',
            text: "Modern Indonesia weaves hundreds of ethnic heritages together around *Bhinneka Tunggal Ika*—an Old Javanese phrase translating to 'Unity in Diversity'.",
          },
          recap: {
            expression: 'determined',
            text: "Onto volcanic arcs, Toba craters, and Komodo islands in Chapter 03!",
          },
        },
      },
      country: {
        intro:
          'Perched along converging Eurasian, Australian, and Pacific tectonic plates, Indonesia’s islands boast glowing crater lakes, lush rainforests, and coral-rich deep-water straits.',
        landscapeOverview:
          'Mountain spines trace Sumatra’s Barisan chain and Java’s string of symmetrical stratovolcanoes, contrasting with sweeping peat rainforest rivers across Kalimantan, spider-shaped mountain valleys in Sulawesi, and steep glaciers rising to 4,884 m atop Papua’s Puncak Jaya.',
        climateAndEcosystems:
          'Equatorial humidity brings monsoon rainfall across tropical evergreen forests and coral reef triangles; crucially, the deep-water **Wallace Line** splits Asian mammals (tigers, orangutans on Sumatra/Borneo) from Australasian marsupials and birds further east.',
        features: [
          {
            name: 'Mount Bromo & Tengger Caldera',
            category: 'Mountain',
            coords: [112.953, -7.942],
            metric: '2,329 m active caldera',
            summary: 'Steaming volcanic cone rising inside a 10-kilometre ancient sand-sea caldera in eastern Java.',
          },
          {
            name: 'Lake Toba (Danau Toba)',
            category: 'Lake',
            coords: [98.85, 2.68],
            metric: '100 km × 30 km volcanic lake',
            summary: 'Earth’s largest crater lake, formed by a colossal eruption roughly 74,000 years ago with Samosir Island inside.',
          },
          {
            name: 'Komodo National Park',
            category: 'National Park',
            coords: [119.48, -8.55],
            metric: 'Savanna & reef islands (UNESCO)',
            summary: 'Rugged Lesser Sunda hills and swirling currents sheltering wild Komodo dragons and manta reefs.',
          },
        ],
        majorCities: [
          { name: 'Jakarta', role: 'National Capital & Northwestern Java Megacity', coords: [106.8456, -6.2088] },
          { name: 'Surabaya', role: 'Historic Eastern Maritime Port', coords: [112.7521, -7.2575] },
          { name: 'Yogyakarta', role: 'Javanese Arts & Sultanate Hub', coords: [110.3695, -7.7956] },
          { name: 'Makassar', role: 'Eastern Gateway of Sulawesi', coords: [119.4327, -5.1477] },
        ],
        recap: [
          'Indonesia counts over 17,000 islands across three time zones along the Pacific Ring of Fire.',
          'Lake Toba in northern Sumatra fills Earth’s largest volcanic caldera.',
          'The deep-water Wallace Line separates Asian fauna in the west from Australasian species east.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "Look closely along Lombok and Sulawesi—there's an invisible deep-ocean trench called the Wallace Line where Asian mammals stop cold and cockatoos take over!",
          },
          landscape: {
            expression: 'surprised',
            text: "Imagine an island inside a lake inside a volcanic crater! Samosir Island sits right inside Sumatra's massive 100-kilometre Lake Toba!",
          },
          climate: {
            expression: 'curious',
            text: "Even on the warm Equator, climbing Papua's jagged Carstensz Pyramid (Puncak Jaya) reaches glaciers nearly five thousand metres up!",
          },
          landmarks: {
            expression: 'excited',
            text: "And watching sunrise paint the swirling ash sea around Mount Bromo in eastern Java shows why volcanoes keep soil so extraordinarily rich.",
          },
          recap: {
            expression: 'proud',
            text: "Almost done—Komodo dragons, nutmeg, and Javanese puppet theatre next!",
          },
        },
      },
      didYouKnow: {
        intro:
          'Rare prehistoric-looking reptiles, shadow puppets, and spice-trade swaps illuminate Indonesia’s final chapter.',
        items: [
          {
            category: 'Nature',
            title: 'Home of the Komodo Dragon — World’s Largest Living Lizard',
            detail:
              'Endemic exclusively to five islands in eastern Indonesia (principally Komodo, Rinca, and western Flores), adult Komodo dragons grow up to 3 metres long and hunt across dry savanna hills.',
          },
          {
            category: 'Culture',
            title: 'Wayang Kulit Shadow Puppetry & 700+ Languages',
            detail:
              'Over 700 distinct languages are spoken across Indonesia, yet Malay-rooted Bahasa Indonesia serves as a unifying civic bridge—paired with centuries-old UNESCO-listed *wayang kulit* leather shadow plays.',
          },
          {
            category: 'Food',
            title: 'The Tiny Banda Islands Were Once Earth’s Sole Source of Nutmeg',
            detail:
              'Long before global shipping, every nutmeg seed and mace blade sold across Eurasian spice markets grew exclusively on a volcanic cluster barely larger than a modern suburb in Indonesia’s Maluku archipelago.',
          },
        ],
        recap: [
          'Komodo dragons live wild solely across a handful of islands in eastern Indonesia.',
          'Over 700 languages flourish across the islands alongside unifying Bahasa Indonesia.',
          'The volcanic Banda Islands held a global natural monopoly on nutmeg for centuries.',
        ],
        krisCommentary: {
          intro: {
            expression: 'happy',
            text: "Giant lizards, oil-lamp shadow theatre, and world-changing spices—let's close out Indonesia cleanly!",
          },
          discoveriesA: {
            expression: 'surprised',
            text: "Think about an entire global trade empire fighting sea battles over one volcanic island cluster smaller than a town—all because nutmeg grew nowhere else on Earth!",
          },
          discoveriesB: {
            expression: 'curious',
            text: "And watching a single *dalang* shadow-master voice dozens of leather characters all night long backed by bronze gamelan chimes is unforgettable.",
          },
          recap: {
            expression: 'proud',
            text: "Indonesia complete! Grab your MY ATLAS passport stamp below.",
          },
        },
      },
    },
    krisCompletion: {
      expression: 'proud',
      text: "Merah-Putih, Lake Toba's giant caldera, and Banda nutmeg—Indonesia is stamped in MY ATLAS!",
    },
    sources: [
      { title: 'Borobudur, Komodo & Tropical Rainforest Heritage of Sumatra', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org', year: '2024' },
      { title: 'Constitution of 1945 (Art. 35) & Flag Regulations', publisher: 'Government of Indonesia', url: 'https://indonesia.go.id', year: '2024' },
      { title: 'Indonesia Statistical Profile', publisher: 'BPS Statistics Indonesia / World Bank', url: 'https://data.worldbank.org/country/indonesia', year: '2023' },
    ],
  },

  tr: {
    code: 'tr',
    coverageStatus: 'complete',
    chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
    partA: {
      introHook:
        'Bridging Europe and Asia across two narrow sea straits, Turkey’s Anatolian heartland holds 11,000-year-old Neolithic sanctuaries alongside Mediterranean bays and high volcanic plateaus.',
      locationExplanation:
        'Spanning Eastern Thrace in southeastern Europe and the mountainous Anatolian Peninsula in Western Asia, Turkey borders eight countries across Greece, Bulgaria, the Caucasus, Iran, Iraq, and Syria.',
      nationalHighlight:
        'Istanbul is the world’s only transcontinental metropolis straddling Europe and Asia directly across the narrow Bosphorus Strait, while inland Ankara serves as the modern republic’s capital.',
      krisA1: {
        expression: 'friendly',
        text: "Welcome to Turkey (Türkiye)! Look at that crisp white crescent moon and five-pointed star resting on crimson—one of the oldest unbroken flag emblems in modern Europe and Asia!",
      },
      krisA2: {
        expression: 'explaining',
        text: "Zoom right into the northwest straits: you can literally ferry from Europe over to Asia in fifteen minutes across Istanbul's Bosphorus before crossing Anatolia eastward!",
      },
      krisA3: {
        expression: 'curious',
        text: "Neolithic stone pillars, Ottoman domes, and fairy-chimney canyons—shall we unpack Turkey's four chapters?",
      },
    },
    chapters: {
      flag: {
        intro:
          'Known in Turkish as Al Bayrak ("Red Flag") or Ay Yıldız ("Moon and Star"), Turkey’s crimson emblem descends directly from late-Ottoman naval banners standardised during the 1844 Tanzimat reforms and codified by the 1936 Flag Law.',
        adoptedDate: '29 May 1936 (Flag Law No. 2994; 1844 five-pointed star adoption)',
        designerOrOrigin: 'Evolved from 18th–19th-century Ottoman state standards under Sultan Selim III & Sultan Abdülmecid I',
        overview:
          'A deep red field in exact 2:3 geometric ratio charged with a white waxing crescent and slightly tilted five-pointed white star on its hoist-facing side, whose radii and clearances follow statutory formulas.',
        symbolsAndColors: [
          {
            name: 'Crimson Red Ground',
            hex: '#E30A17',
            proportionNote: 'Full 2:3 background field',
            officialMeaning:
              'Historically linked with Ottoman crimson imperial banners and commemorated in Turkish national tradition for those who sacrificed in defence of homeland independence.',
            commonInterpretation:
              'Popular legend describes the moon and star reflected in a pool of fallen soldiers’ blood at battle, though historians trace both motifs to older Anatolian, Byzantine, and Ottoman state standards.',
          },
          {
            name: 'White Crescent & Five-Pointed Star',
            hex: '#FFFFFF',
            proportionNote: 'Mathematically calibrated off-hoist emblem',
            officialMeaning:
              'Longstanding emblems of sovereignty and statehood adopted systematically on Ottoman army and naval banners from the 1790s–1844 reforms onward.',
          },
        ],
        evolution: [
          {
            era: '1793–1844',
            title: 'Eight-Pointed Star Naval Standard',
            summary: 'Sultan Selim III paired a white crescent with an eight-pointed star on Ottoman crimson naval flags.',
            colors: ['#E30A17', '#FFFFFF'],
            layout: 'emblem',
          },
          {
            era: '1844–Present',
            title: 'Five-Pointed Ay Yıldız (Codified 1936)',
            summary: 'Five-pointed star adopted during 1844 Tanzimat reforms and enshrined with precise mathematical construction rules in the 1936 Republic Flag Law.',
            colors: ['#E30A17', '#FFFFFF'],
            layout: 'emblem',
          },
        ],
        recap: [
          'Sultan Abdülmecid’s 1844 reform shifted the star from eight points to five.',
          'The 1936 Flag Law fixes exact circle centres and ratios for the crescent and star.',
          'White-on-red crescents inspired several modern flags across North Africa and Asia.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "Wait until you look closely at those measurements—the 1936 Turkish Flag Law defines exact fractions of flag height for the crescent circles and tilt of the star!",
          },
          anatomy: {
            expression: 'curious',
            text: "Notice an easy drawing detail: the star's left point points gently straight into the curved opening of the crescent, tilted on axis!",
          },
          meanings: {
            expression: 'explaining',
            text: "Remember our rule: separate legend from history! Poets tell vivid battle-reflection stories, while archives trace the crescent-and-star straight back to 1790s Ottoman reforms and older Anatolian emblems.",
          },
          evolution: {
            expression: 'happy',
            text: "Changing from an eight-pointed star in 1844 to five clean points gave the silhouette striking distance clarity.",
          },
          recap: {
            expression: 'determined',
            text: "Next: Göbekli Tepe's stone T-pillars, Roman Constantinople, and building modern Ankara!",
          },
        },
      },
      history: {
        intro:
          'Few lands have sheltered so many layered empires—Neolithic temple builders, Hittites, Phrygians, Greeks, Romans, Byzantines, Seljuks, Ottomans, and the modern Republic.',
        ancientRoots:
          'Southeastern Anatolia preserves Göbekli Tepe, erected c. 9600–8200 BCE before pottery or metalworking, while Bronze Age Hattusa served as capital of the Hittite Empire and western Lydian kings coined early electrum money.',
        milestones: [
          {
            period: '330–1453 CE',
            title: 'Eastern Roman / Byzantine Constantinople',
            summary:
              'Emperor Constantine consecrated Constantinople across the Bosphorus; Emperor Justinian raised Hagia Sophia (537 CE), anchoring a millennium of Orthodox art, law, and trade.',
            keyFigure: 'Emperor Justinian I',
          },
          {
            period: '1071 & 1299–1922',
            title: 'Seljuk Arrival & Six-Century Ottoman Empire',
            summary:
              'Turkic Seljuk settlements after Manzikert (1071) gave rise in 1299 to the Ottoman state; Mehmed II took Constantinople in 1453 and Suleiman the Magnificent later presided over wide Eurasian and Mediterranean domains.',
            keyFigure: 'Mehmed II & Suleiman the Magnificent',
          },
          {
            period: '29 October 1923',
            title: 'Founding of the Republic of Turkey',
            summary:
              'Following WWI Ottoman collapse and the War of Independence, Mustafa Kemal Atatürk proclaimed the secular Republic with Ankara as its inland capital and reformed laws, Latin alphabet script, and education.',
            keyFigure: 'Mustafa Kemal Atatürk',
          },
        ],
        modernNation:
          'Today Türkiye balances dynamic industrial cities, Black Sea tea slopes, and archaeological stewardship bridging Mediterranean Europe and Southwest Asia.',
        recap: [
          'Göbekli Tepe (c. 9600 BCE) stands among the earliest monumental stone sanctuaries known.',
          'Constantinople served consecutively as Byzantine and Ottoman imperial capital.',
          'Atatürk founded the Republic of Turkey in October 1923 with Ankara as capital.',
        ],
        krisCommentary: {
          intro: {
            expression: 'surprised',
            text: "Stand at Göbekli Tepe in southeastern Anatolia and realise those carved animal-relief stone pillars predate Stonehenge by six thousand years!",
          },
          roots: {
            expression: 'explaining',
            text: "Think about how many scripts crossed Anatolia: Hittite cuneiform, Greek, Latin, Ottoman Arabic calligraphy—right up to Turkey's crisp 1928 Latin alphabet reform!",
          },
          timeline: {
            expression: 'curious',
            text: "Look closely at 1453 and 1923: Istanbul remained world capital for centuries under Byzantine and Ottoman emperors before Atatürk shifted governance centrally to Ankara in 1923.",
          },
          modern: {
            expression: 'happy',
            text: "Across modern cities today, Roman cisterns sit literally underneath tram tracks carrying twenty-first-century commuters!",
          },
          recap: {
            expression: 'determined',
            text: "Now let's fly over Cappadocia's volcanic spires and Ararat's snowcap in Chapter 03!",
          },
        },
      },
      country: {
        intro:
          'Ringed on three sides by Black, Aegean, and Mediterranean waters, Turkey climbs steeply inland onto the semi-arid Anatolian Plateau and rugged eastern Armenian–Taurus highlands.',
        landscapeOverview:
          'Coastal Pontic Mountains block humid Black Sea winds down green northern tea valleys, while the southern Taurus range frames turquoise coves; central Anatolia sits as an elevated steppe plateau sculpted by ancient volcanoes near Cappadocia before soaring east to Mount Ararat.',
        climateAndEcosystems:
          'Turkey experiences four contrasting climates simultaneously: mild subtropical Mediterranean summers along coasts, rainy cool Black Sea ridges, and crisp continental winters with deep snow across central and eastern plateaus.',
        features: [
          {
            name: 'Bosphorus Strait (Istanbul)',
            category: 'Coast',
            coords: [29.05, 41.12],
            metric: '31 km narrow sea passage',
            summary: 'Natural continental waterway joining the Black Sea and Sea of Marmara between Europe and Asia.',
          },
          {
            name: 'Cappadocia & Göreme Valleys',
            category: 'Landmark',
            coords: [34.83, 38.64],
            metric: 'Volcanic tuff spires (UNESCO)',
            summary: 'Soft eroded volcanic ash sculpted into conical "fairy chimneys", cave churches, and subterranean towns.',
          },
          {
            name: 'Mount Ararat (Ağrı Dağı)',
            category: 'Mountain',
            coords: [44.30, 39.70],
            metric: '5,137 m (Turkey’s highest peak)',
            summary: 'Ice-capped dormant twin-cone stratovolcano dominating far eastern Anatolia near Armenia and Iran.',
          },
        ],
        majorCities: [
          { name: 'Ankara', role: 'National Capital on Anatolian Plateau', coords: [32.8597, 39.9334] },
          { name: 'Istanbul', role: 'Transcontinental Port Metropolis', coords: [28.9784, 41.0082] },
          { name: 'İzmir', role: 'Aegean Port City', coords: [27.1428, 38.4237] },
          { name: 'Antalya', role: 'Mediterranean Coastal Gateway', coords: [30.7133, 36.8969] },
        ],
        recap: [
          'The Bosphorus divides European East Thrace from Asian Anatolia right through Istanbul.',
          'Volcanic eruptions in Cappadocia left soft tuff layers easily hollowed into ancient underground towns.',
          'Mount Ararat reaches 5,137 metres as Turkey’s highest volcanic summit.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "Notice how mountains pinch tightly along both north and south coasts, funneling travelers naturally through mountain passes onto the high central Anatolian steppe!",
          },
          landscape: {
            expression: 'excited',
            text: "In Cappadocia, residents literally carved multi-storey underground cities like Derinkuyu deep into soft volcanic stone—complete with air shafts and rolling stone doors!",
          },
          climate: {
            expression: 'curious',
            text: "Black Sea slopes around Rize stay rain-soaked enough to grow vibrant bright-green tea, while eastern Erzurum bundles under deep snow each winter!",
          },
          landmarks: {
            expression: 'happy',
            text: "Wait until you stand at Pamukkale's dazzling white calcite mineral pools cascading down hills above ancient Hierapolis—they look like frozen waterfalls!",
          },
          recap: {
            expression: 'proud',
            text: "Last chapter for Turkey: early coins, wild tulips, and coffeehouses!",
          },
        },
      },
      didYouKnow: {
        intro:
          'Early world coinage, botanical tulips, and 11,000-year-old temples headline Chapter 04.',
        items: [
          {
            category: 'Architecture',
            title: 'Göbekli Tepe Predates Stonehenge by Six Millennia',
            detail:
              'Carved near Şanlıurfa around 9600–8200 BCE by hunter-gatherers before farming cities existed, T-shaped limestone pillars weighing over ten tonnes make Göbekli Tepe the world’s oldest known monumental ritual complex.',
          },
          {
            category: 'Innovation',
            title: 'Some of History’s Earliest Stamped Coins Came from Anatolia',
            detail:
              'Around the late 7th century BCE, Kings of Lydia in western Anatolia (near modern Sart/Manisa) minted uniform electrum (natural gold-silver alloy) coins stamped with lion emblems—standardising portable money.',
          },
          {
            category: 'Nature',
            title: 'Wild Tulips Native to Anatolia Sparked Europe’s Craze',
            detail:
              'Cultivated tulips adored by 16th-century Ottoman palace gardeners originated across Asian steppes and Anatolian mountains before envoy Ogier Ghiselin de Busbecq sent bulbs westward to Vienna and Leiden.',
          },
        ],
        recap: [
          'Göbekli Tepe dates back to ~9600 BCE in southeastern Turkey.',
          'Ancient Lydia in western Turkey pioneered standardised metal coinage.',
          'Modern garden tulips owe their origins to Central Asian and Anatolian wild species nurtured in Istanbul.',
        ],
        krisCommentary: {
          intro: {
            expression: 'surprised',
            text: "Think how odd it feels that the famous 'Dutch' tulip actually came from Ottoman Anatolian gardens and Central Asian mountain meadows!",
          },
          discoveriesA: {
            expression: 'curious',
            text: "Even the English word 'tulip' derives from Turkish *tülbend* (muslin turban) because travellers thought the petals curved just like folded cloth!",
          },
          discoveriesB: {
            expression: 'happy',
            text: "And next time you reach for coins in a pocket, give a nod to ancient Lydia's mint masters 2,600 years ago.",
          },
          recap: {
            expression: 'proud',
            text: "Turkey finished! Claim your MY ATLAS stamp right below.",
          },
        },
      },
    },
    krisCompletion: {
      expression: 'proud',
      text: "Bosphorus crossings, Cappadocia caves, and Göbekli Tepe—Turkey is stamped in MY ATLAS!",
    },
    sources: [
      { title: 'Göbekli Tepe, Göreme & Historic Areas of Istanbul', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org', year: '2024' },
      { title: 'Turkish Flag Law No. 2893 & Presidency Symbols', publisher: 'Presidency of the Republic of Türkiye', url: 'https://www.tccb.gov.tr', year: '2024' },
      { title: 'Türkiye Country Data', publisher: 'TurkStat / World Bank', url: 'https://data.worldbank.org/country/turkiye', year: '2023' },
    ],
  },

  ir: {
    code: 'ir',
    coverageStatus: 'complete',
    chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
    partA: {
      introHook:
        'Perched across the mountainous Iranian Plateau between the Caspian Sea and Persian Gulf, Iran preserves millennia of Persian urban geometry, desert engineering, and literary tradition.',
      locationExplanation:
        'Strategically linking Western, Central, and Southern Asia, Iran borders seven nations from Iraq and Türkiye across the Caucasus, Caspian basin, Turkmenistan, Afghanistan, and Pakistan.',
      nationalHighlight:
        'Ringed by rugged Elburz and Zagros ranges sheltering oasis cities like Isfahan and Shiraz, Iran maintains a continuous recorded civilisation spanning more than three millennia.',
      krisA1: {
        expression: 'friendly',
        text: "Welcome to Iran! Look closely between the green, white, and red stripes—tiny crisp white Kufic letters sit right along the inner borders beside the central emblem!",
      },
      krisA2: {
        expression: 'explaining',
        text: "Look at the terrain bowl: snow-capped peaks north of Tehran rise above the Caspian Sea before interior basins drop into shimmering salt flats and oasis towns.",
      },
      krisA3: {
        expression: 'curious',
        text: "Persepolis stone carvings, underground *qanat* desert channels, and 5,609-metre Mount Damavand await—let's dive in!",
      },
    },
    chapters: {
      flag: {
        intro:
          'Adopted in July 1980 after the 1979 Revolution, Iran’s flag keeps the classic Persian green, white, and red tricolour established after the 1906 Constitutional Revolution while replacing the monarchic Lion-and-Sun emblem.',
        adoptedDate: '29 July 1980 (modern constitutional tricolour rooted in 1906–1907)',
        designerOrOrigin: 'Central emblem & Kufic Takbir border designed by Hamid Nadimi (1980)',
        overview:
          'Three equal horizontal bands—green top, white middle, red bottom—in 4:7 proportion (`1.75`). Eleven white geometric repetitions of *"Allahu Akbar"* edge both the lower green and upper red seams (22 total), surrounding a crimson central emblem.',
        symbolsAndColors: [
          {
            name: 'Green Stripe',
            hex: '#239F40',
            proportionNote: 'Top horizontal third',
            officialMeaning: 'Symbolises growth, vitality, unity, and spiritual faith across Persian and Islamic culture.',
          },
          {
            name: 'White Stripe & Red Emblem',
            hex: '#FFFFFF',
            proportionNote: 'Middle third with crimson monogram and 22 white Kufic borders',
            officialMeaning:
              'White represents peace and freedom; Hamid Nadimi’s four-crescent & central-sword monogram traces *Allah* while twenty-two Takbir repetitions commemorate 22 Bahman (11 February 1979), triumph day of the Revolution.',
          },
          {
            name: 'Red Stripe',
            hex: '#DA0000',
            proportionNote: 'Bottom horizontal third',
            officialMeaning: 'Symbolises bravery, strength, and sacrifice for sovereignty.',
          },
        ],
        evolution: [
          {
            era: '1907–1979',
            title: 'Constitutional Tricolour with Lion and Sun',
            summary: 'Paired pale green, white, and red with the historic Persian golden *Shir-o-Khorshid* (Lion and Sun) holding a curved shamshir.',
            colors: ['#63C67E', '#FFFFFF', '#DA0000'],
            layout: 'horizontal',
          },
          {
            era: '1980–Present',
            title: '1980 Takbir & Emblem Standard',
            summary: 'Deepened the green/red shades and added Hamid Nadimi’s crimson emblem alongside twenty-two white border inscriptions.',
            colors: ['#239F40', '#FFFFFF', '#DA0000'],
            layout: 'emblem',
          },
        ],
        recap: [
          'Exactly twenty-two white Kufic inscriptions frame the green-white and white-red seams.',
          'The central emblem merges four crescents and a vertical blade into calligraphic *Allah*.',
          'Before 1979, Iran’s tricolour displayed the historical Persian Lion and Sun emblem.',
        ],
        krisCommentary: {
          intro: {
            expression: 'curious',
            text: "Look really closely along where white meets green and red—those aren't decorative castle battlements! Every tiny pixel tooth spells 'Allahu Akbar' eleven times top and bottom.",
          },
          anatomy: {
            expression: 'explaining',
            text: "Adding up eleven on top plus eleven on the bottom gives twenty-two—marking 22 Bahman on the Iranian calendar, 11 February 1979.",
          },
          meanings: {
            expression: 'happy',
            text: "And notice how green-white-red dates back to 1906 constitutional lawmakers—Iran's tricolour shades actually became part of wider Persian/Tajik regional colours.",
          },
          evolution: {
            expression: 'explaining',
            text: "For generations prior to 1980, a sunlit lion carrying a sabre stood in that centre stripe—representing ancient astronomical Leo and royalty.",
          },
          recap: {
            expression: 'determined',
            text: "Flag inspected down to every Kufic line! Next: Cyrus the Great, Persepolis, and Isfahan domes in Chapter 02.",
          },
        },
      },
      history: {
        intro:
          'Continuously shaped around plateau kingdoms, Iranian history flows from ancient Elam and Cyrus’s Achaemenid Persia through Parthian, Sasanian, medieval Islamic scholarship, and 20th-century upheaval.',
        ancientRoots:
          'Ancient Elamite cities such as Susa rose near southwestern river plains during the 4th millennium BCE before Iranian-speaking Medes and Persians unified plateau kingdoms in the 6th century BCE.',
        milestones: [
          {
            period: '550–330 BCE',
            title: 'Achaemenid Empire & Persepolis',
            summary:
              'Cyrus the Great forged an empire spanning from Anatolia to the Indus valley, followed by Darius I who built the Royal Road, standardised coinage, and raised ceremonial Persepolis (*Takht-e Jamshid*).',
            keyFigure: 'Cyrus the Great & Darius I',
          },
          {
            period: '224–651 CE & Islamic Golden Age',
            title: 'Sasanian Art to Persian Literary Renaissance',
            summary:
              'After Sasanian rulers championed silk-road weaving and court scholarship, post-7th-century Persian scholars and poets—Avicenna (Ibn Sina), Omar Khayyam, Ferdowsi, Rumi, and Hafez—shaped medicine, mathematics, and world poetry.',
          },
          {
            period: '1501–1906',
            title: 'Safavid Isfahan & Constitutional Revolution',
            summary:
              'The Safavid dynasty reunified Iran (Isfahan’s Naqsh-e Jahan Square), while growing Qajar-era civic reform culminated in Iran’s 1906 Constitutional Revolution establishing an elected parliament (*Majles*).',
          },
          {
            period: '1979–Present',
            title: 'Islamic Republic & Contemporary Society',
            summary:
              'Mass protests led by Ayatollah Khomeini toppled the Pahlavi monarchy in February 1979, establishing the Islamic Republic and transforming Iran’s modern governance and regional politics.',
          },
        ],
        modernNation:
          'Modern Iranians maintain fierce pride in classic Persian calligraphy, cinema, engineering universities, and regional culinary heritage.',
        recap: [
          'Cyrus the Great launched the Achaemenid Empire in 550 BCE; Darius raised Persepolis.',
          'Persian polymaths such as Avicenna and poets like Hafez and Ferdowsi shaped Eurasian culture.',
          'Safavid Isfahan and the 1906 Constitution preceded the 1979 Islamic Republic.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "Stand before Darius the Great's Apadana staircase in Persepolis and you see relief carvings showing twenty-eight subject nations arriving harmoniously in regional dress!",
          },
          roots: {
            expression: 'curious',
            text: "Don't miss the Royal Road—Darius's couriers changed horses across relay stations spanning 2,500 kilometres from Susa clear out to western Sardis in days!",
          },
          timeline: {
            expression: 'happy',
            text: "Centuries later under Shah Abbas in Isfahan, city planners exclaimed 'Isfahan is half the world' looking out across turquoise-tiled mosques framing Naqsh-e Jahan Square.",
          },
          modern: {
            expression: 'explaining',
            text: "Today, bookshops and rooftop tea cafés around Tehran and Shiraz keep centuries-old Hafez poetry volumes right beside modern cinema posters.",
          },
          recap: {
            expression: 'determined',
            text: "History unlocked! Ready to climb 5,609-metre Mount Damavand and cross the Lut salt pans in Chapter 03?",
          },
        },
      },
      country: {
        intro:
          'More than half of Iran exceeds 1,000 metres above sea level—forming a rugged high plateau ringed tightly by mountain walls protecting lush coastal fringes.',
        landscapeOverview:
          'In the north, the sharp Alborz (Elburz) Range captures Caspian Sea moisture above forests and peaks cleanly at snow-capped Mount Damavand; along the west and south stretches the long folded limestone **Zagros Range**, cradling vast dry interior gravel plains, the Great Salt Desert (*Dasht-e Kavir*), and the sun-baked **Lut Desert** (*Dasht-e Lut*).',
        climateAndEcosystems:
          'Iran swings dramatically between humid forested Caspian lowlands (-28 m below sea level!), snowy mountain ski slopes above Tehran, hot arid central steppes watered by oasis streams, and warm coral coastline along the Persian Gulf and Strait of Hormuz.',
        features: [
          {
            name: 'Mount Damavand (Alborz)',
            category: 'Mountain',
            coords: [52.109, 35.952],
            metric: '5,609 m (highest peak in Middle East)',
            summary: 'Dormant snow-crowned volcanic stratovolcano towering northeast of Tehran in Persian mythology.',
          },
          {
            name: 'Lut Desert (Dasht-e Lut)',
            category: 'Desert',
            coords: [58.50, 30.50],
            metric: 'Hyper-arid yardang ridges (UNESCO)',
            summary: 'Wind-carved clay mega-ridges (*kaluts*) and dunes recording some of Earth’s highest satellite land-surface temperatures.',
          },
          {
            name: 'Zagros Mountains & Karun Basin',
            category: 'Mountain',
            coords: [49.80, 32.00],
            metric: '~1,600 km folded mountain arc',
            summary: 'Parallel limestone valleys and oak slopes feeding Iran’s sole navigable river, the Karun, toward Khuzestan.',
          },
        ],
        majorCities: [
          { name: 'Tehran', role: 'National Capital beneath the Alborz Mountains', coords: [51.3890, 35.6892] },
          { name: 'Isfahan', role: 'Architectural Oasis & Steel Hub', coords: [51.6660, 32.6539] },
          { name: 'Shiraz', role: 'Literary City near Ancient Persepolis', coords: [52.5311, 29.5918] },
          { name: 'Mashhad', role: 'Khorasan Pilgrim & Silk Road Hub', coords: [59.6168, 36.2605] },
        ],
        recap: [
          'Snowy Mount Damavand (5,609 m) towers north of Tehran near lush below-sea-level Caspian forests.',
          'Dasht-e Kavir and the Lut Desert occupy arid enclosed basins inside the mountain ring.',
          'Long folded Zagros ridges shelter fertile valleys from Kurdistan south to the Strait of Hormuz.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "Look at how Mount Damavand guards northern Tehran—looking northeast out of busy traffic straight at a 5,609-metre snow cone is an unforgettable skyline!",
          },
          landscape: {
            expression: 'surprised',
            text: "Wait until you contrast two spots barely a short flight apart: damp misty Caspian forests sitting minus-28 metres below sea level right next to towering Alborz snow peaks!",
          },
          climate: {
            expression: 'curious',
            text: "Because high mountain rings trap rain clouds along outer coasts, central plateaus around Yazd and Kerman evolved extraordinary desert cooling tricks.",
          },
          landmarks: {
            expression: 'excited',
            text: "Out inside the Lut Desert, wind alone carves huge skyscraper-sized clay pillars called *kaluts* standing in silent rows across kilometres!",
          },
          recap: {
            expression: 'proud',
            text: "One more Iranian stop—ancient desert ice-houses, *qanats*, and vernal equinox fireworks!",
          },
        },
      },
      didYouKnow: {
        intro:
          'Ingenuity beneath desert sand, ancient passive refrigeration, and vernal astronomy anchor Chapter 04.',
        items: [
          {
            category: 'Innovation',
            title: '2,500-Year-Old Underground Qanat Water Channels',
            detail:
              'Persian engineers tapped mountain foothills with gently sloped underground tunnels (*qanats*) stretching kilometres beneath desert surfaces—preventing evaporation while supplying farms without pumps; UNESCO protects historic Persian *qanats* that still flow today.',
          },
          {
            category: 'Architecture',
            title: 'Ancient Yakhchāl Ice-Houses Made Summer Ice in the Desert',
            detail:
              'Using thick mud-brick conical domes paired with *badgir* wind-catcher towers and shaded winter freezing canals, Persian architects stored mountain or canal ice comfortably intact across baking desert summers.',
          },
          {
            category: 'Tradition',
            title: 'Nowruz Begins at the Exact Astronomical Vernal Equinox',
            detail:
              'Celebrated across Iran and Central Asia for over 3,000 years, the Iranian New Year (*Nowruz*) strikes at the precise astronomical second the Sun crosses the celestial equator each March.',
          },
        ],
        recap: [
          'Gravity-fed underground *qanats* let desert oasis cities flourish for over 2,500 years.',
          'Conical mud-brick *yakhchāl* domes preserved ice sustainably without electricity.',
          'Nowruz starts cleanly at the exact astronomical instant of the spring equinox.',
        ],
        krisCommentary: {
          intro: {
            expression: 'excited',
            text: "Ancient desert air-conditioning and gravity aqueducts—these final Iranian engineering marvels are brilliant!",
          },
          discoveriesA: {
            expression: 'curious',
            text: "Standing under a Yazd *badgir* wind-catcher feels magical: warm desert breezes drop straight down tall mud shafts over underground water, cooling rooms by ten degrees naturally!",
          },
          discoveriesB: {
            expression: 'happy',
            text: "And setting a *Haft-Sin* spring table for Nowruz—celebrating exactly when Earth's tilt hits equinox—connects families across ten time zones cleanly.",
          },
          recap: {
            expression: 'proud',
            text: "Iran finished! Claim your MY ATLAS passport stamp below.",
          },
        },
      },
    },
    krisCompletion: {
      expression: 'proud',
      text: "Twenty-two Takbir seams, Damavand snow, and ancient qanats—Iran is stamped in MY ATLAS!",
    },
    sources: [
      { title: 'Persepolis, Lut Desert & The Persian Qanat', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org', year: '2024' },
      { title: 'Mount Damavand & National Geographic Overview', publisher: 'Britannica', url: 'https://www.britannica.com/place/Iran', year: '2024' },
      { title: 'Iran Demographic & Geographic Data', publisher: 'World Bank / Statistical Centre of Iran', url: 'https://data.worldbank.org/country/iran-islamic-rep', year: '2023' },
    ],
  },
};
