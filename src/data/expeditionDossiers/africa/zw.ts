import type { CountryExpeditionDossier } from '../../../types/expedition';

export const ZIMBABWE_DOSSIER: CountryExpeditionDossier = {
  code: 'zw',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Named directly for medieval granite palaces (*dzimba-dza-mabwe*, "houses of stone") and home to the thunderous mile-wide curtain of Victoria Falls, Zimbabwe crowns southern Africa’s high savanna plateau.',
    locationExplanation:
      'Landlocked across southern Africa’s highveld between the Zambezi and Limpopo rivers, Zimbabwe borders Zambia to the northwest, Mozambique to the east, South Africa to the south, and Botswana to the southwest.',
    nationalHighlight:
      'Medieval **Great Zimbabwe**, roaring **Mosi-oa-Tunya / Victoria Falls**, and the iconic **Zimbabwe Bird** define the nation.',
    krisA1: {
      expression: 'friendly',
      text: "Mhoro! Welcome to Zimbabwe! Look closely at that golden carved eagle perched squarely over a red star inside the white hoist triangle—an actual medieval stone sculpture on a national flag!",
    },
    krisA2: {
      expression: 'explaining',
      text: "Trace Zimbabwe's northern border along the **Zambezi River** on the map—watch where it plunges over a sheer basalt gorge to create roaring **Victoria Falls**.",
    },
    krisA3: {
      expression: 'curious',
      text: "Wait until you walk between towering curved granite walls built completely without mortar 700 years ago—ready to explore Zimbabwe?",
    },
  },
  chapters: {
    flag: {
      intro:
        'Adopted on **18 April 1980** upon full independence, Zimbabwe’s 1:2 flag pairs seven symmetrical horizontal stripes with a black-edged white hoist triangle bearing a red star and golden **Zimbabwe Bird**.',
      adoptedDate: '18 April 1980',
      designerOrOrigin: 'Designed by Richard Allport following ZANU-PF independence colours and the national Great Zimbabwe emblem',
      overview:
        'Seven equal horizontal stripes arranged symmetrically—green, gold, red, black in the centre, red, gold, green—joined at the hoist by a black-fimbriated white triangle housing a five-pointed red star behind the golden **Great Zimbabwe Soapstone Bird**.',
      symbolsAndColors: [
        {
          name: 'Green Outer Bands',
          hex: '#319208',
          proportionNote: 'Top and bottom horizontal stripes',
          officialMeaning:
            'Represents agriculture, fertile rural farmland, and the green landscapes of Zimbabwe.',
        },
        {
          name: 'Gold-Yellow Bands',
          hex: '#FFD200',
          proportionNote: 'Second and sixth horizontal stripes',
          officialMeaning:
            'Symbolises Zimbabwe’s rich mineral wealth—especially gold, platinum, and diamonds.',
        },
        {
          name: 'Red Bands & Five-Pointed Star',
          hex: '#DE2010',
          proportionNote: 'Third and fifth stripes, plus star behind bird',
          officialMeaning:
            'Honours the blood shed during the *Chimurenga* liberation struggle; the red star stands for internationalism and revolutionary aspirations.',
        },
        {
          name: 'Central Black Band',
          hex: '#000000',
          proportionNote: 'Middle seventh stripe and triangle border',
          officialMeaning:
            'Represents the heritage and majority Indigenous African people of Zimbabwe.',
        },
        {
          name: 'White Triangle & Golden Zimbabwe Bird',
          hex: '#FFFFFF',
          proportionNote: 'Hoist triangle charged with `#FFC618` soapstone bird',
          officialMeaning:
            'White stands for peace and reconciliation; the carved golden **Zimbabwe Bird** (*Hungwe*) reproduces one of eight medieval soapstone sculptures discovered at Great Zimbabwe.',
        },
      ],
      evolution: [
        {
          era: '1968–1979',
          title: 'Rhodesia Green-White-Green Era',
          summary:
            'During minority-rule Unilateral Declaration of Independence (1965–1979), Rhodesian authorities flew a green-white-green vertical banner charged with a colonial coat of arms.',
          colors: ['#006B3F', '#FFFFFF', '#006B3F'],
          layout: 'vertical',
        },
        {
          era: '1980–Present',
          title: 'Republic of Zimbabwe Independence Flag',
          summary:
            'Raised across Harare at midnight on 18 April 1980, placing the ancient carved Zimbabwe Bird prominently at the hoist.',
          colors: ['#319208', '#FFD200', '#DE2010', '#000000'],
          layout: 'horizontal',
        },
      ],
      recap: [
        'Adopted upon independence on 18 April 1980 in 1:2 proportions.',
        'Seven symmetrical stripes (green-gold-red-black-red-gold-green) honour crops, minerals, sacrifice, and African heritage.',
        'The hoist displays the medieval soapstone Zimbabwe Bird (*Hungwe*) over a red star on white for peace.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Count the stripes from top to bottom—**seven mirror-image bands** radiating symmetrically out from the central black stripe.",
        },
        anatomy: {
          expression: 'curious',
          text: "Look closely at the **golden eagle** on the hoist: notice its zigzag pedestal? That copies an actual **14th-century carved soapstone pillar** excavated at Great Zimbabwe.",
        },
        meanings: {
          expression: 'happy',
          text: "Putting a **700-year-old Shona stone sculpture** right inside a white peace triangle connects modern Zimbabwe seamlessly to its medieval roots!",
        },
        evolution: {
          expression: 'explaining',
          text: "At midnight on **18 April 1980** in Rufaro Stadium, cheering crowds watched the colonial banner come down and this proud seven-stripe emblem rise into history.",
        },
        recap: {
          expression: 'determined',
          text: "Next up is Chapter 02—walk inside Great Zimbabwe's mortarless granite walls, Mutapa trade networks, and the road to 1980 freedom.",
        },
      },
    },
    history: {
      intro:
        'Anchor of the medieval **Kingdom of Zimbabwe** (**11th–15th century**) and successor **Mutapa**, **Rozvi**, and **Ndebele** states, Zimbabwe endured British South Africa Company and white-minority Rhodesian rule before winning independence on **18 April 1980**.',
      ancientRoots:
        'Shona builders constructed **Great Zimbabwe** (*dzimba-dza-mabwe*) between 1100 and 1450 CE without a drop of mortar—commanding inland gold and ivory trade reaching Swahili ports like Kilwa and Sofala before spawning the **Mutapa** and **Rozvi** empires.',
      milestones: [
        {
          period: '1896–1897',
          title: 'First Chimurenga & Colonial Rule',
          summary:
            'After Cecil Rhodes’s British South Africa Company occupied Mashonaland and Matabeleland in the 1890s, Ndebele and Shona leaders—including spirit medium **Mbuya Nehanda**—mounted the **First Chimurenga** ("uprising") before colonial consolidation.',
          keyFigure: 'Mbuya Nehanda',
        },
        {
          period: '1965–1980',
          title: 'Liberation War & Independence Day',
          summary:
            'Following the 1965 minority-rule Unilateral Declaration of Independence, liberation movements ZANU and ZAPU waged the **Second Chimurenga** until the 1979 Lancaster House Agreement brought majority rule on **18 April 1980** with **Robert Mugabe** as prime minister.',
          keyFigure: 'Robert Mugabe & Joshua Nkomo',
        },
        {
          period: '2000–Present',
          title: 'Economic Turbulence & Post-2017 Era',
          summary:
            'Early post-1980 gains in literacy and healthcare gave way to severe hyperinflation and economic strain during the 2000s; following Robert Mugabe’s 2017 resignation under **Emmerson Mnangagwa**, Zimbabwe works to stabilise currency (**ZiG**) and rebuild agriculture and tourism.',
        },
      ],
      modernNation:
        'Famed for high adult literacy, vibrant **Shona stone sculpture**, and world-class wildlife parks along the Zambezi, modern Zimbabwe pairs lithium, platinum, and gold resources with agricultural recovery.',
      recap: [
        'Medieval Great Zimbabwe thrived as a gold-trading stone city between the 11th and 15th centuries.',
        'Mbuya Nehanda inspired resistance in 1896–1897 ahead of the later Chimurenga struggle.',
        'Zimbabwe achieved majority-rule independence on 18 April 1980.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Why is the country named **Zimbabwe**? Shona builders called royal stone enclosures *dzimba-dza-mabwe*—meaning literally **'houses of stone'**.",
        },
        roots: {
          expression: 'curious',
          text: "Excavators at **Great Zimbabwe** uncovered **Persian bowls, Syrian glass, and Ming Chinese porcelain**—proving inland southern Africa traded across the entire Indian Ocean.",
        },
        timeline: {
          expression: 'surprised',
          text: "During the 1980s, Zimbabwe expanded rural schools so rapidly that it achieved one of Africa's **highest literacy rates** within a single generation!",
        },
        modern: {
          expression: 'happy',
          text: "In 2024, Zimbabwe introduced **ZiG** (*Zimbabwe Gold*)—a currency backed partly by gold and foreign reserves to restore everyday price stability.",
        },
        recap: {
          expression: 'determined',
          text: "Time for Chapter 03—feel the spray of Victoria Falls and hike misty pine peaks in the Eastern Highlands.",
        },
      },
    },
    country: {
      intro:
        'Perched mostly atop a breezy **highveld plateau** between 1,200 and 1,600 metres above sea level, Zimbabwe slopes northward to the Zambezi gorges, southward to the Limpopo, and rises steeply along the misty **Eastern Highlands**.',
      landscapeOverview:
        'The rolling granite **Highveld**—dotted with balanced boulder *kopjes* across **Matobo Hills**—drops sharply north into the **Zambezi Valley** (carved by **Victoria Falls** and vast **Lake Kariba**) while rising along the Mozambique border to **Mount Nyangani (2,592 m)**.',
      climateAndEcosystems:
        'Elevated altitude keeps Harare and Bulawayo remarkably mild year-round, supporting **miombo woodlands**, teak forests in **Hwange National Park** (famed for huge elephant herds), and cloud-forest tree ferns along eastern ravines.',
      features: [
        {
          name: 'Victoria Falls (Mosi-oa-Tunya)',
          category: 'River',
          coords: [25.857, -17.924],
          metric: '~1,708 m wide × 108 m drop on the Zambezi; UNESCO site',
          summary: 'World’s largest single curtain of falling water, sending mist plumes visible dozens of kilometres away.',
        },
        {
          name: 'Great Zimbabwe National Monument',
          category: 'Landmark',
          coords: [30.933, -20.267],
          metric: '11-metre mortarless granite walls; UNESCO site',
          summary: 'Medieval capital of the Kingdom of Zimbabwe featuring the Great Enclosure and Conical Tower.',
        },
        {
          name: 'Mount Nyangani',
          category: 'Mountain',
          coords: [32.842, -18.300],
          metric: '2,592 m (highest peak in Zimbabwe)',
          summary: 'Misty dolerite summit crowning Nyanga National Park in the lush Eastern Highlands.',
        },
        {
          name: 'Matobo Hills',
          category: 'National Park',
          coords: [28.50, -20.55],
          metric: 'UNESCO balancing granite domes & San rock art',
          summary: 'Surreal stacked granite *kopjes* sheltering ancient painted caves and black and white rhinos.',
        },
      ],
      majorCities: [
        { name: 'Harare', role: 'Jacaranda-Lined Highveld Capital', coords: [31.0522, -17.8252] },
        { name: 'Bulawayo', role: 'Second City & Gateway to Matobo Hills', coords: [28.5833, -20.1500] },
        { name: 'Mutare', role: 'Eastern Highlands Valley City', coords: [32.6709, -18.9707] },
        { name: 'Victoria Falls', role: 'Zambezi Falls Tourism Hub', coords: [25.8307, -17.9329] },
      ],
      recap: [
        'Zimbabwe sits mainly on a mild granite Highveld plateau between the Zambezi and Limpopo rivers.',
        'Victoria Falls plunges 108 metres across a 1.7-km Zambezi basalt slot along the Zambian border.',
        'Mount Nyangani (2,592 m) crowns the Eastern Highlands while Matobo Hills preserves balancing granite boulders.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Even though Zimbabwe sits in the tropics, **Harare** rests nearly **1,500 metres high**—giving crisp starry evenings and blooming purple jacaranda avenues every October.",
        },
        landscape: {
          expression: 'surprised',
          text: "Stand before **Mosi-oa-Tunya** ('The Smoke That Thunders') during peak Zambezi flood: the roaring mist spray rises **over 400 metres high**, soaking everyone in a permanent rainforest right beside dry savanna!",
        },
        climate: {
          expression: 'curious',
          text: "Look at **Matobo Hills** near Bulawayo—millions of years of rain eroded giant granite blocks into gravity-defying towers balanced precariously tip-to-tip.",
        },
        landmarks: {
          expression: 'happy',
          text: "Further north on the Zambezi, **Lake Kariba** ranks as the **world's largest artificial reservoir by volume**, stretching 280 kilometres long!",
        },
        recap: {
          expression: 'determined',
          text: "Final stop Chapter 04—check out mortarless medieval masonry, the world's largest falling curtain of water, and shimmering mbira music.",
        },
      },
    },
    didYouKnow: {
      intro:
        'A mile-wide waterfall thunder, towering dry-stone walls stacked without mortar, and hypnotic thumb-piano melodies crown Zimbabwe.',
      items: [
        {
          category: 'Architecture',
          title: 'Great Zimbabwe’s Towering Granite Walls Stand Without a Drop of Mortar',
          detail:
            'Built between **1100 and 1450 CE**, the **Great Enclosure** at Great Zimbabwe curves **255 metres** around with walls reaching **11 metres high**—constructed from roughly **one million hand-trimmed granite blocks** wedged so precisely they needed zero mortar.',
        },
        {
          category: 'Geography',
          title: 'Victoria Falls Forms Earth’s Largest Single Sheet of Falling Water',
          detail:
            'Known locally as **Mosi-oa-Tunya** (*"The Smoke That Thunders"*), **Victoria Falls** spans **1,708 metres wide** and drops up to **108 metres** into a narrow zigzagging basalt gorge—creating moonbows (*lunar rainbows*) on bright full-moon nights.',
        },
        {
          category: 'Culture',
          title: 'Zimbabwe’s Mbira Thumb Piano Earned UNESCO Intangible Heritage Status',
          detail:
            'Crafted from wooden soundboards fitted with tempered metal keys—often played inside large resonant *deze* gourds—the **mbira dzavadzimu** weaves interlocking melodies central to Shona storytelling, ancestral ceremonies, and modern Zimbabwean pop.',
        },
      ],
      recap: [
        'Great Zimbabwe’s 11-metre curved walls used roughly a million dry-fitted granite blocks without mortar.',
        'Victoria Falls forms Earth’s largest continuous curtain of falling water and even creates nighttime moonbows.',
        'The traditional *mbira* thumb piano is recognised as UNESCO Intangible Cultural Heritage.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Mortarless medieval towers, nighttime waterfall rainbows, and resonant mbira melodies—Chapter 04!",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Wait—a **moonbow**?! When full moonlight strikes the rising mist cloud over **Victoria Falls**, you can actually watch glowing silver-hued rainbows arc across the gorge at midnight!",
        },
        discoveriesB: {
          expression: 'happy',
          text: "And close your eyes listening to a traditional **mbira** inside a calabash gourd—those shimmering metallic overtones sound like cascading water themselves!",
        },
        recap: {
          expression: 'proud',
          text: "Tatenda! Zimbabwe is stamped in MY ATLAS! What an expedition across Africa—from Atlantic mangroves to Saharan dunes and thundering Zambezi cliffs!",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Great Zimbabwe's dry-stone towers, Victoria Falls' thunder, and mbira harmonies—Zimbabwe is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Great Zimbabwe National Monument & Mosi-oa-Tunya / Victoria Falls', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/list/364/', year: '2024' },
    { title: 'Zimbabwe: History, Geography & Flag', publisher: 'Encyclopædia Britannica', url: 'https://www.britannica.com/place/Zimbabwe', year: '2024' },
    { title: 'Zimbabwe Country Overview', publisher: 'World Bank', url: 'https://www.worldbank.org/en/country/zimbabwe', year: '2024' },
  ],
};
