import type { CountryExpeditionDossier } from '../../../types/expedition';

export const BOTSWANA_DOSSIER: CountryExpeditionDossier = {
  code: 'bw',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Where seasonal Angolan mountain waters vanish into dazzling **Okavango** emerald water-lily mazes smack in the heart of arid **Kalahari sands**, Botswana pairs astonishing wildlife conservation with calm democratic governance.',
    locationExplanation:
      'Landlocked at the heart of Southern Africa, Botswana borders Namibia to the west and north, touches Zambia briefly across a **150-metre river tri-point corridor** near Kazungula, and meets Zimbabwe and South Africa across the east and south.',
    nationalHighlight:
      'Africa’s longest continuous multi-party democracy since **1966**, the world’s largest inland delta (**Okavango Delta**), and currency named literally **Pula ("Rain")** define Botswana.',
    krisA1: {
      expression: 'friendly',
      text: "Dumela! Welcome to Botswana! Notice those serene light-blue skies broken cleanly across the middle by one crisp black stripe edged in bright white—inspired straight from zebra stripes and precious rainwater!",
    },
    krisA2: {
      expression: 'explaining',
      text: "Zoom into northwestern Botswana on the map—watch how the Okavango River flows all the way out of Angola ONLY to fan open across arid sand without ever touching the ocean!",
    },
    krisA3: {
      expression: 'curious',
      text: "Why did Botswana name BOTH its national money AND national cheer after **rain**—and hold over 4,500 ancient paintings at Tsodilo? Let's explore!",
    },
  },
  chapters: {
    flag: {
      intro:
        'Unfurled on Independence Day, **30 September 1966**—designed cleanly by British colonial official **George Winstanley** and approved unanimously by founding leaders—Botswana’s sky-blue flag bearing a white-bordered black centre bar honours life-giving **rain** and racial harmony.',
      adoptedDate: '30 September 1966',
      designerOrOrigin: 'Designed by Bechuanaland civil servant George Winstanley in consultation with Seretse Khama’s government (1966)',
      overview:
        'A bright sky-blue field in 2:3 ratio divided horizontally across the centre by a black stripe bordered top and bottom by narrow snowy white bands (vertical proportions 9:1:4:1:9).',
      symbolsAndColors: [
        {
          name: 'Sky Blue Top & Bottom Fields',
          hex: '#75AADB',
          proportionNote: 'Upper and lower horizontal bands (75% of total height)',
          officialMeaning:
            'Symbolises Botswana’s clear sky and precious life-giving **water / rain** (*Pula*—also the national motto and currency).',
        },
        {
          name: 'Black & White Central Zebra Motif',
          hex: '#000000',
          proportionNote: 'Centre black bar (#000000) edged in white (#FFFFFF)',
          officialMeaning:
            'Represents peaceful racial harmony and cooperation among diverse African and minority communities—echoing the **zebra stripes** on Botswana’s national coat of arms.',
        },
      ],
      evolution: [
        {
          era: '1885–1966',
          title: 'Bechuanaland Protectorate (Union Jack Administration)',
          summary:
            'Until independence in 1966, the British Protectorate of Bechuanaland had no separate territorial ensign and flew Britain’s Union Flag.',
          colors: ['#012169', '#FFFFFF', '#CF142B'],
          layout: 'canton',
        },
        {
          era: '1966–Present',
          title: 'Republic of Botswana Sky-Blue & Zebra Banner',
          summary:
            'Raised across Gaborone on 30 September 1966 cleanly breaking away from Pan-African red/green palettes to emphasise water and equality.',
          colors: ['#75AADB', '#FFFFFF', '#000000'],
          layout: 'horizontal',
        },
      ],
      recap: [
        'Sky blue honours precious rainwater (*Pula*)—matching Botswana’s currency and celebratory cheer.',
        'The black-and-white central stripe symbolises racial unity and Botswana’s zebra emblem.',
        'Raised unchanged since Independence Day on 30 September 1966.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Look how refreshing Botswana's colours feel across arid Southern Africa—instead of gold or red, sky blue places **water and clear sky** at the very heart of national identity!",
        },
        anatomy: {
          expression: 'curious',
          text: "Spot the crisp zebra proportions: **9 parts sky blue**, **1 white**, **4 black**, **1 white**, **9 sky blue**! Check two zebras rearing cleanly around the national coat of arms too!",
        },
        meanings: {
          expression: 'happy',
          text: "Even the currency notes in Botswana say **Pula** ('Rain')—and small coins are **Thebe** ('Shield')!",
        },
        evolution: {
          expression: 'explaining',
          text: "Notice how peacefully Botswana preserved this exact 1966 Independence banner without a single edit for sixty years!",
        },
        recap: {
          expression: 'determined',
          text: "Next stop Chapter 02—Three Kings' diplomatic mission to London in 1895, Seretse Khama's principled leadership, and Africa's longest multi-party democracy!",
        },
      },
    },
    history: {
      intro:
        'Shaped by San (*Basarwa*) rock painters in **Tsodilo**, wise *Tswana* town-meeting **kgotla** traditions, **Three Chiefs’ 1895** diplomacy protecting Bechuanaland from Cecil Rhodes, and **Sir Seretse Khama’s** principled 1966 stewardship transforming one of Africa’s poorest nations into a democratic success.',
      ancientRoots:
        'For tens of thousands of years across **Tsodilo Hills**, **San** hunter-gatherers painted vivid eland and rhinoceros murals onto quartzite stone before **Batswana** clans established large, orderly agro-pastoral capitals anchored by open public community assemblies called **kgotla**.',
      milestones: [
        {
          period: '1885–1895',
          title: 'Protectorate of Bechuanaland & Three Chiefs in London',
          summary:
            'Seeking shield from encroaching neighbours, **Kgosi Khama III**, **Sebele I**, and **Bathoen I** sailed personally to London in **1895**—persuading Britain not to hand their lands over to **Cecil Rhodes’s** private company.',
          keyFigure: 'Kgosi Khama III, Sebele I & Bathoen I',
        },
        {
          period: '1966–1980',
          title: 'Seretse Khama, Independence & Prudent Diamond Discovery',
          summary:
            'Electing **Sir Seretse Khama** ahead of peaceful **30 September 1966** independence—then among Earth’s lowest-income countries with barely 12 km of paved road—leaders discovered vast **Orapa & Jwaneng diamonds**, negotiating fair 50-50 national revenues for clinics, water pipes, and public schools.',
          keyFigure: 'Sir Seretse Khama',
        },
        {
          period: '1980–Present',
          title: 'Unbroken Constitutional Democracy & Conservation',
          summary:
            'Sustaining clean multi-party elections and smooth transitions every term since 1966—including a historic 2024 peaceful electoral power transfer—Botswana invests heavily in education, diamond cutting/polishing locally in Gaborone, and elephant sanctuaries.',
        },
      ],
      modernNation:
        'Ranked among Earth’s top producers of gem-quality diamonds by value while setting aside over **40% of land area** into parks and reserves, modern Botswana anchors Southern African financial transparency and solar-ecotourism.',
      recap: [
        'Traditional Tswana kgotla town-hall dialogue laid strong foundations for modern consensus democracy.',
        'In 1895, Three Chiefs sailed to London successfully blocking Cecil Rhodes’s corporate takeover of their territory.',
        'Independent since 30 September 1966, Botswana directed diamond revenues into roads, schools, and clinics.',
      ],
      krisCommentary: {
        intro: {
          expression: 'surprised',
          text: "Imagine reaching Independence Day in 1966 with merely **twelve kilometres of paved road** across a country larger than France—and turning honest diamond partnerships into schools, hospitals, and highways cleanly inside a single generation!",
        },
        roots: {
          expression: 'curious',
          text: "At any traditional Batswana **kgotla** meeting, a classic Setswana proverb guides debate: *'Mmualebe o a bo a bua la gagwe'*—everyone holds the right to speak openly without interruption!",
        },
        timeline: {
          expression: 'explaining',
          text: "In **1895**, three heroic chiefs (**Khama III, Sebele I, and Bathoen I**) toured British towns giving public speeches so citizens backed protecting Bechuanaland from Rhodes's private takeover!",
        },
        modern: {
          expression: 'happy',
          text: "Just like Britain's 1966 independence, voters chose peaceful democratic renewal cleanly again across polling stations in **2024**!",
        },
        recap: {
          expression: 'determined',
          text: "Glide smoothly into silent water-lily mazes across the Okavango Delta in Chapter 03!",
        },
      },
    },
    country: {
      intro:
        'Blanketed across **70%+** of its surface by red sandy **Kalahari** (*Kgalagadi*) thornbush and desert grasslands—yet cradling one of planet Earth’s strangest geographical miracles up north (**Okavango Delta**)—Botswana rewards careful observers.',
      landscapeOverview:
        'Seasonal rains falling across Angolan highlands surge southeast down the **Okavango River**, spreading lazily across sandy **Botswana flatlands** to form lush reed islands, papyrus lagoons, and **Chief’s Island** inside the **Okavango Delta**; eastward lie blinding white **Makgadikgadi Salt Pans**, **Chobe River** floodplains, and rocky hills rising gently to **Otse Hill (1,491 m)**.',
      climateAndEcosystems:
        'Hot sunny summers spark dramatic brief afternoon storms after cool dry winter skies—sustaining **Africa’s single largest population of savanna elephants (~130,000)** roaming freely across **Chobe** and **Moremi** alongside desert lions and **Kalahari meerkats**.',
      features: [
        {
          name: 'Okavango Delta',
          category: 'River',
          coords: [22.9, -19.3],
          metric: 'UNESCO ~15,000–20,000 km² seasonal inland desert river delta',
          summary: 'Crystal clear freshwater channels fanning directly into Kalahari sands without reaching any ocean.',
        },
        {
          name: 'Makgadikgadi Pans National Park',
          category: 'Desert',
          coords: [25.25, -20.7],
          metric: '~16,000 km² remnant prehistoric mega-lake salt flats',
          summary: 'Blinding white alkaline clay plains where desert-adapted zebras migrate after seasonal summer rains.',
        },
        {
          name: 'Tsodilo Hills ("Louvre of the Desert")',
          category: 'Landmark',
          coords: [21.73, -18.76],
          metric: 'UNESCO 4,500+ ancient rock paintings across sacred quartzite inselbergs',
          summary: 'Sudden rocky outcrops protruding out of Kalahari dunes preserving millennia of San rock art.',
        },
      ],
      majorCities: [
        { name: 'Gaborone', role: 'Southeastern National Capital & SADC Hub', coords: [25.9231, -24.6282] },
        { name: 'Francistown', role: 'Historic Eastern Gold & Railway City', coords: [27.5144, -21.1700] },
        { name: 'Maun', role: 'Okavango Delta Safari & Mokoro Gateway', coords: [23.4167, -19.9833] },
        { name: 'Kasane', role: 'Chobe River & Four-Nation Tri-Point Corner', coords: [25.1500, -17.8167] },
      ],
      recap: [
        'The Okavango River vanishes entirely inside Botswana’s Kalahari sand basin—never touching the sea.',
        'Botswana holds Africa’s largest surviving savanna elephant herds (~130,000), especially along Chobe and Okavango.',
        'UNESCO Tsodilo Hills preserve over 4,500 ancient rock art panels rising from desert sand.',
      ],
      krisCommentary: {
        intro: {
          expression: 'surprised',
          text: "Wait until you think through **Okavango hydrology**: peak floods hit Botswana **DURING THE MIDDLE OF DRY WINTER** (June–August)! Why? Because rains falling up in Angola take four lazy flat months meandering downstream through sandy reeds!",
        },
        landscape: {
          expression: 'curious',
          text: "Across **Makgadikgadi Salt Pans**, prehistoric super-lake waters covered an area bigger than Switzerland thousands of years ago—leaving gleaming crusty salt bowls framed by colossal ancient baobab trees!",
        },
        climate: {
          expression: 'explaining',
          text: "In **Chobe National Park** every dry afternoon, literally thousands of massive elephants wade calmly shoulder-deep out onto lush grassy river islands!",
        },
        landmarks: {
          expression: 'happy',
          text: "Stand near northern **Kasane / Kazungula** and you can spot four nations nearly touching at once—Botswana, Zambia, Zimbabwe, and Namibia across the sweeping Zambezi-Chobe confluence!",
        },
        recap: {
          expression: 'determined',
          text: "Paddle a silent wooden *mokoro* dugout canoe and check Botswana's diamond-polishing hubs in Chapter 04!",
        },
      },
    },
    didYouKnow: {
      intro:
        'Wooden *mokoro* canoes gliding past hippos in desert water, earth’s highest elephant density, and a unique "Rain" national motto illuminate Botswana.',
      items: [
        {
          category: 'Culture',
          title: 'Botswana’s Money AND National Cheer Are Literally Named "Rain" (*Pula*)',
          detail:
            'Because Kalahari cattle pastures and crops depend intimately on scarce summer showers, **Pula** ("rain / blessing") serves simultaneously as **national motto**, **official currency**, and joyful civic applause (*"Pula!"*) shouted together at celebrations and graduations.',
        },
        {
          category: 'Nature',
          title: 'Okavango Explorers Glide Silently by Wooden *Mokoro* Pole Canoes',
          detail:
            'Shaped for generations from sausage-tree (*Kigelia*) logs—now sustainably crafted in fibreglass replicas to spare big trees—traditional flat-bottomed **mekoro** dugouts are poled standing silently through shallow crystal water lilies without noisy motorboat waves.',
        },
        {
          category: 'Nature',
          title: 'Over 40% of Botswana Is Protected Land Supporting ~130,000 Elephants',
          detail:
            'Combining **Chobe National Park**, **Central Kalahari Game Reserve** (larger than Switzerland alone!), and **Okavango** reserves, Botswana protects over two-fifths of national territory—sheltering roughly **one-third of all surviving African savanna elephants**.',
        },
      ],
      recap: [
        'Botswana’s Setswana motto and national currency (*Pula*) mean "Rain," reflecting its value across the Kalahari.',
        'Guides pole flat-bottomed mekoro dugouts quietly through shallow Okavango lily channels.',
        'Protected parks exceed 40% of national territory, safeguarding ~130,000 wild elephants.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Rain as national money, pole-driven canoes across desert reeds, and Earth's grandest elephant refuge—Chapter 04 shines!",
        },
        discoveriesA: {
          expression: 'happy',
          text: "Next time a crowd in Gaborone cheers **'Pula! Pula!'**, you know they're joyfully wishing everyone **'Rain and Good Fortune!'**",
        },
        discoveriesB: {
          expression: 'surprised',
          text: "Tiny thumb-sized **painted reed frogs** chime like silver bells across Okavango lily pads while guides carefully pole fiberglass *mekoro* silently past bathing hippos!",
        },
        recap: {
          expression: 'proud',
          text: "Ke itumetse! Botswana is stamped in MY ATLAS! Ready to climb straight above 1,400 metres into Lesotho—the Mountain Kingdom in the Sky?",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Okavango desert river mazes, Pula rainwater cheer, and Chobe elephant herds—Botswana is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Okavango Delta & Tsodilo Hills Rock Art', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/bw', year: '2024' },
    { title: 'Botswana Constitution, Flag & Economic Stewardship', publisher: 'Government of Botswana / Bank of Botswana', url: 'https://www.worldbank.org/en/country/botswana', year: '2023' },
    { title: 'Southern Africa Savanna Elephant Survey', publisher: 'Elephants Without Borders / IUCN', url: 'https://www.iucn.org', year: '2024' },
  ],
};
