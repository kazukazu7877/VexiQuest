import type { CountryExpeditionDossier } from '../../../types/expedition';

export const SOUTH_SUDAN_DOSSIER: CountryExpeditionDossier = {
  code: 'ss',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Born on 9 July 2011 as the world’s youngest sovereign United Nations state, South Sudan spreads across sweeping White Nile wetlands and grasslands that host one of Earth’s mightiest wildlife migrations.',
    locationExplanation:
      'Landlocked at the heart of eastern-central Africa, South Sudan borders Sudan to the north, Ethiopia to the east, Kenya, Uganda, and the Democratic Republic of the Congo to the south, and the Central African Republic to the west.',
    nationalHighlight:
      '**2011 independence**, the vast **Sudd** Nile wetlands, and the **white-eared kob** migration define South Sudan.',
    krisA1: {
      expression: 'friendly',
      text: "Welcome to South Sudan—the newest sovereign nation on Earth! Notice how crisp white borders frame black, red, and green beside a royal blue triangle and golden Star of Bethlehem!",
    },
    krisA2: {
      expression: 'explaining',
      text: "Follow the **White Nile** straight north from capital **Juba** on the map—watch it spread out into the emerald, reed-filled **Sudd** wetland basin right across the country's heart.",
    },
    krisA3: {
      expression: 'curious',
      text: "Wait until you see millions of antelopes surging across Boma–Badingilo savannas and floating papyrus islands big enough to shift river paths—shall we begin?",
    },
  },
  chapters: {
    flag: {
      intro:
        'Adopted officially upon independence on **9 July 2011** after serving since **2005** under the Comprehensive Peace Agreement, South Sudan’s 1:2 banner features six colours uniting Africa’s Pan-African palette with the blue Nile.',
      adoptedDate: '9 July 2011 (originally adopted in 2005 as SPLM/Southern Sudan flag)',
      designerOrOrigin: 'Adopted from the Sudan People’s Liberation Movement (SPLM) banner designed during the liberation era',
      overview:
        'Three horizontal stripes of black, red, and green separated by narrow white fimbriations in 1:2 proportions, joined at the hoist by a royal blue equilateral triangle holding a slightly tilted golden five-pointed star.',
      symbolsAndColors: [
        {
          name: 'Black, Red & Green Stripes',
          hex: '#000000',
          proportionNote: 'Top black stripe (plus red middle and green bottom)',
          officialMeaning:
            'Black represents the people of South Sudan; red (#DA121A) honours the blood shed in the struggle for freedom; green (#078930) symbolises fertile land, agriculture, and natural abundance.',
        },
        {
          name: 'White Fimbriations',
          hex: '#FFFFFF',
          proportionNote: 'Narrow horizontal borders framing the red stripe',
          officialMeaning:
            'Symbolises the peace achieved after decades of painful conflict and bloodshed.',
        },
        {
          name: 'Royal Blue Hoist Triangle',
          hex: '#0F47AF',
          proportionNote: 'Equilateral triangle at the hoist',
          officialMeaning:
            'Represents the life-giving waters of the **Nile River** flowing through the country.',
        },
        {
          name: 'Golden Five-Pointed Star ("Star of Bethlehem")',
          hex: '#FCDD09',
          proportionNote: 'Centred inside the blue triangle (pointing slightly upward-left)',
          officialMeaning:
            'Guides the nation like a beacon of unity, hope, and determination among South Sudan’s states.',
        },
      ],
      evolution: [
        {
          era: '1956–2011',
          title: 'United Sudan Flag Eras',
          summary:
            'From 1956 until July 2011, southern provinces flew the national banners of Sudan (blue-yellow-green 1956–1970, then red-white-black-green from 1970 onward).',
          colors: ['#D21034', '#FFFFFF', '#000000', '#007229'],
          layout: 'horizontal',
        },
        {
          era: '2011–Present',
          title: 'Republic of South Sudan Flag',
          summary:
            'Raised across Juba on 9 July 2011 as South Sudan became the 193rd UN member state, sharing structural kinship with neighbouring Kenya’s fimbriated tricolour.',
          colors: ['#000000', '#DA121A', '#078930', '#0F47AF'],
          layout: 'horizontal',
        },
      ],
      recap: [
        'Adopted nationally on Independence Day, 9 July 2011, in 1:2 proportions.',
        'White stripes stand for hard-won peace; black, red, and green honour people, sacrifice, and fertile land.',
        'The blue triangle symbolises the Nile River, lit by the golden Star of Bethlehem.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Spot the smart design trick shared with Kenya: adding thin **white stripes** keeps deep black, bright red, and rich green crisp from afar.",
        },
        anatomy: {
          expression: 'curious',
          text: "Look closely at the **golden star** inside the blue triangle—unlike upright stars on most flags, South Sudan's star tilts slightly upward toward the top hoist corner.",
        },
        meanings: {
          expression: 'happy',
          text: "And notice that vibrant **royal blue triangle**—few flags honour a single river so boldly, paying tribute to the White Nile flowing clear across the country!",
        },
        evolution: {
          expression: 'explaining',
          text: "Just five days after Independence Day in July 2011, this exact flag soared up the flagpole outside UN Headquarters in New York as member state number **193**.",
        },
        recap: {
          expression: 'determined',
          text: "Next stop Chapter 02—learn about historic Nilotic kingdoms, the 2005 Peace Agreement, and the unforgettable 2011 independence referendum.",
        },
      },
    },
    history: {
      intro:
        'Home to diverse Nilotic, Central Sudanic, and Bantu-speaking societies—including the **Dinka**, **Nuer**, **Shilluk (Chollo)**, **Bari**, and **Azande**—South Sudan endured decades of devastating civil wars before voting overwhelmingly for independence in **2011**.',
      ancientRoots:
        'Cattle-herding Nilotic communities settled along the upper Nile floodplains more than a thousand years ago, building influential polities such as the **Shilluk (Chollo) Kingdom** along the White Nile and the **Azande Kingdom** in the forested southwest.',
      milestones: [
        {
          period: '1955–2005',
          title: 'Two Civil Wars & the Comprehensive Peace Agreement',
          summary:
            'Beginning even prior to Sudan’s 1956 independence, long north–south struggles over autonomy, identity, and resources culminated in the **2005 Comprehensive Peace Agreement** led by **John Garang de Mabior**.',
          keyFigure: 'John Garang de Mabior',
        },
        {
          period: '9 July 2011',
          title: 'Referendum & Birth of the World’s Newest Nation',
          summary:
            'Following a peaceful January 2011 referendum in which **98.83%** of voters chose separation, the Republic of South Sudan declared independence on **9 July 2011** under President **Salva Kiir Mayardit**.',
          keyFigure: 'Salva Kiir Mayardit',
        },
        {
          period: '2013–Present',
          title: 'Civil Conflict, 2018 Peace Deal & Nation-Building',
          summary:
            'Internal conflict erupted in December 2013 before the **2018 Revitalised Peace Agreement** forged a unity framework; South Sudan continues working toward constitutional elections, paved roads, and diversified farming beyond oil.',
        },
      ],
      modernNation:
        'Rich in oil fields, fertile Nile clay plains, and extraordinary wildlife, modern South Sudan works to build schools, highways connecting regional neighbours, and durable peace across more than 60 ethnic communities.',
      recap: [
        'Historic Shilluk, Azande, Dinka, Nuer, and Bari societies shaped upper Nile culture.',
        'The 2005 Comprehensive Peace Agreement paved the way for a 2011 independence vote.',
        'South Sudan became independent on 9 July 2011, becoming UN member state 193.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Imagine celebrating Independence Day in **2011**—a moment most explorers alive today can vividly remember watching on live maps.",
        },
        roots: {
          expression: 'curious',
          text: "Along the northern White Nile near Malakal, the **Chollo (Shilluk) Kingdom** has preserved continuous royal traditions (*Reth*) stretching back more than five centuries.",
        },
        timeline: {
          expression: 'surprised',
          text: "In January 2011's historic independence referendum, an astonishing **98.83% of voters** cast ballots for creating a brand-new country!",
        },
        modern: {
          expression: 'happy',
          text: "Across Juba and regional towns, young entrepreneurs, musicians, and basketball stars are putting South Sudan firmly on the global map!",
        },
        recap: {
          expression: 'determined',
          text: "Onward to Chapter 03—explore the massive Sudd papyrus marsh, Mount Kinyeti, and epic antelope grasslands.",
        },
      },
    },
    country: {
      intro:
        'Anchored by the slow, broad **White Nile** (*Bahr el-Jabal*) spreading into one of Earth’s largest freshwater wetlands, South Sudan transitions from emerald marshlands and vast flood-savannas to forested southern mountains.',
      landscapeOverview:
        'As the White Nile descends from Uganda past **Juba**, its slope flattens dramatically into the sprawling **Sudd** marsh basin before reuniting northward past Malakal; southern borderlands rise sharply into lush **Imatong Mountains** topped by **Mount Kinyeti (3,187 m)**.',
      climateAndEcosystems:
        'Warm tropical wet-and-dry seasons transform low clay plains into vast shallow lakes from May to October, fueling sprawling **papyrus swamps**, **acacia savannas**, and **shoebill stork** habitats.',
      features: [
        {
          name: 'The Sudd Wetlands',
          category: 'Lake',
          coords: [30.50, 7.50],
          metric: '~30,000–57,000+ km² seasonal Nile floodplain',
          summary: 'One of Earth’s largest freshwater wetlands, laced with floating papyrus mats and rare shoebill storks.',
        },
        {
          name: 'Boma & Badingilo National Parks',
          category: 'National Park',
          coords: [34.15, 6.15],
          metric: 'Savanna corridor hosting ~6 million migrating antelopes',
          summary: 'Eastern plains famous for the colossal seasonal migration of white-eared kob, tiang, and reedbuck.',
        },
        {
          name: 'Mount Kinyeti (Imatong Mountains)',
          category: 'Mountain',
          coords: [32.90, 3.95],
          metric: '3,187 m (highest summit in South Sudan)',
          summary: 'Cool mist-forested mountain massif along the southern Ugandan borderland.',
        },
      ],
      majorCities: [
        { name: 'Juba', role: 'White Nile Capital & Commercial Gateway', coords: [31.5825, 4.8594] },
        { name: 'Wau', role: 'Western Bahr el Ghazal Trade & Rail Hub', coords: [27.9953, 7.7029] },
        { name: 'Malakal', role: 'Northern White Nile & Sobat Confluence City', coords: [31.6605, 9.5334] },
        { name: 'Bor', role: 'Jonglei Hub Along the Eastern Sudd Edge', coords: [31.5594, 6.2065] },
      ],
      recap: [
        'The Sudd is one of Earth’s largest tropical freshwater wetlands, absorbing and evaporating massive White Nile flows.',
        'Eastern Boma and Badingilo savannas host a mega-migration of millions of antelopes.',
        'Southern Imatong Mountains rise to 3,187 m at Mount Kinyeti.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Picture the **White Nile** hitting a giant natural speed bump: across the flat **Sudd**, water slows down so much that roughly **half of the river evaporates** before reaching Khartoum.",
        },
        landscape: {
          expression: 'surprised',
          text: "Down near the Uganda border, **Mount Kinyeti** climbs to **3,187 metres**—high enough for cool bamboo forests and mountain streams!",
        },
        climate: {
          expression: 'curious',
          text: "Even the Arabic word *sudd* literally means **'barrier'**—named because drifting islands of tangled **papyrus** used to block explorer boats completely.",
        },
        landmarks: {
          expression: 'happy',
          text: "Look out over the **Sudd** at dawn and you might spot the dinosaur-like **shoebill stork** standing statue-still beside floating water hyacinths!",
        },
        recap: {
          expression: 'determined',
          text: "Wait until Chapter 04—check out aerial wildlife surveys revealing Earth's largest land mammal migration right here in South Sudan.",
        },
      },
    },
    didYouKnow: {
      intro:
        'A wildlife spectacle recently confirmed as the planet’s largest land-mammal migration, floating wetland islands, and the title of youngest sovereign state distinguish South Sudan.',
      items: [
        {
          category: 'Nature',
          title: 'Boma–Badingilo Hosts the Largest Land Mammal Migration on Earth',
          detail:
            'A **2023–2024** aerial wildlife census led by African Parks and South Sudanese rangers counted roughly **5 million white-eared kob**, plus hundreds of thousands of **tiang**, **Mongalla gazelles**, and **Bohor reedbuck**—making South Sudan’s **Great Nile Migration** larger even than the famous Serengeti wildebeest migration.',
        },
        {
          category: 'Geography',
          title: 'South Sudan Is the World’s Youngest Sovereign Country',
          detail:
            'Gaining independence on **9 July 2011** and admitted five days later as the **193rd member of the United Nations**, South Sudan remains the newest internationally recognised sovereign state on the global map.',
        },
        {
          category: 'Nature',
          title: 'The Sudd’s Floating Papyrus Islands Literally Move River Channels',
          detail:
            'Spanning an area larger than Belgium during peak floods, the **Sudd** forms massive mats of **papyrus and water reeds** that break loose as drifting islands—reshaping lagoons and sheltering **800,000+ migratory birds** alongside the rare **Nile lechwe**.',
        },
      ],
      recap: [
        'Aerial surveys confirmed ~6 million migrating antelopes across Boma and Badingilo—Earth’s largest mammal migration.',
        'South Sudan is the world’s youngest sovereign UN nation (9 July 2011).',
        'Floating papyrus mats in the Sudd shelter Nile lechwe and rare shoebill storks.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Six million galloping antelopes, drifting papyrus islands, and a brand-new 2011 flag—Chapter 04!",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Move over Serengeti?! Recent **aerial tracking in 2023–2024** revealed roughly **five million white-eared kob** streaming across Boma–Badingilo—truly jaw-dropping!",
        },
        discoveriesB: {
          expression: 'happy',
          text: "And speaking of height and athleticism, South Sudan's tall Nilotic heritage recently propelled its national **basketball team** straight onto the Olympic stage!",
        },
        recap: {
          expression: 'proud',
          text: "Awesome! South Sudan is stamped in MY ATLAS! Follow the White Nile downstream northward into Sudan—land of more ancient pyramids than Egypt!",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "The world's newest nation, the vast Sudd wetlands, and six million migrating antelopes—South Sudan is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'South Sudan Country Overview & Economic Data', publisher: 'World Bank', url: 'https://www.worldbank.org/en/country/southsudan', year: '2024' },
    { title: 'Great Nile Migration Aerial Survey Findings (Boma & Badingilo)', publisher: 'African Parks', url: 'https://www.africanparks.org/the-parks/boma-badingilo', year: '2024' },
    { title: 'South Sudan: History, Geography & Flag', publisher: 'Encyclopædia Britannica', url: 'https://www.britannica.com/place/South-Sudan', year: '2024' },
  ],
};
