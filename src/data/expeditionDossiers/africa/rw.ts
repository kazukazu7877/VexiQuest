import type { CountryExpeditionDossier } from '../../../types/expedition';

export const RWANDA_DOSSIER: CountryExpeditionDossier = {
  code: 'rw',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Celebrated globally as the **"Land of a Thousand Hills"** (*Mille Collines*), high-altitude Rwanda terraces misty volcanic slopes above **Lake Kivu** while pairing ancient mountain-gorilla sanctuaries with remarkable modern rebuilding.',
    locationExplanation:
      'Landlocked at the crest of Central-East Africa’s **Albertine Rift**, Rwanda borders Uganda to the north, Tanzania to the east, Burundi to the south, and the Democratic Republic of the Congo across Lake Kivu to the west.',
    nationalHighlight:
      'Rare **Virunga mountain gorillas**, pioneering **2008 plastic-bag ban** paired with spotless streets, and monthly nationwide **Umuganda** civic cleanup shape contemporary Rwanda.',
    krisA1: {
      expression: 'friendly',
      text: "Muraho! Welcome to Rwanda! Notice that warm golden sun beaming cleanly right in the upper right corner of sky blue over yellow and emerald green!",
    },
    krisA2: {
      expression: 'explaining',
      text: "Spot tiny hillside Kigali right in the middle of Rwanda's rolling contours—wedged cleanly between volcano slopes up northwest and Nile-headwater marsh parks east!",
    },
    krisA3: {
      expression: 'curious',
      text: "Wait until you walk across a dizzying rainforest suspension bridge in Nyungwe and learn why Rwanda banned disposable plastic bags back in 2008—shall we explore?",
    },
  },
  chapters: {
    flag: {
      intro:
        'Adopted on **31 December 2001** by designer **Alphonse Kirimobenecyo**, Rwanda’s sky-blue, yellow, and green banner topped with a radiant 24-ray golden sun heralded national reconciliation and fresh unity after the 1994 tragedy.',
      adoptedDate: '31 December 2001',
      designerOrOrigin: 'Designed by Rwandan artist and engineer Alphonse Kirimobenecyo (2001)',
      overview:
        'Three horizontal stripes in 2:3 proportion—a double-height sky-blue upper band (50% height) over narrow yellow (25%) and emerald-green (25%) bands—bearing a stylized 24-ray golden sun in the upper-fly corner.',
      symbolsAndColors: [
        {
          name: 'Double-Height Sky Blue & 24-Ray Golden Sun',
          hex: '#20603D',
          proportionNote: 'Top half sky blue (#00A1DE) with bright golden sun (#E5BE01) at fly',
          officialMeaning:
            'Sky blue represents happiness and lasting peace; the radiant 24-ray sun symbolises enlightenment, unity, transparency, and hope overcoming darkness.',
        },
        {
          name: 'Yellow Band',
          hex: '#FAD201',
          proportionNote: 'Third-quarter horizontal stripe (25% height)',
          officialMeaning:
            'Symbolises economic development, sustainable hard work, and prosperity.',
        },
        {
          name: 'Green Band',
          hex: '#20603D',
          proportionNote: 'Bottom quarter horizontal stripe (25% height)',
          officialMeaning:
            'Celebrates Rwanda’s lush terraced hills, abundant vegetation, and hope for flourishing productivity.',
        },
      ],
      evolution: [
        {
          era: '1962–2001',
          title: 'Vertical Red–Yellow–Green Tricolour With Black "R"',
          summary:
            'Adopted ahead of 1962 independence, Rwanda’s former red-yellow-green vertical flag carried a big black central **"R"** simply to distinguish itself from Guinea’s identical stripes.',
          colors: ['#D21034', '#FAD201', '#1EB53A'],
          layout: 'vertical',
        },
        {
          era: '2001–Present',
          title: 'Sunlit Blue–Yellow–Green Reconciliation Banner',
          summary:
            'Introduced at the close of 2001 to retire the pre-1994 vertical tricolour and unify citizens around peace, light, and rebuilding.',
          colors: ['#00A1DE', '#FAD201', '#20603D'],
          layout: 'horizontal',
        },
      ],
      recap: [
        'Double-height sky blue holds a 24-ray golden sun symbolising unity and enlightenment.',
        'Replaced the 1962–2001 black-"R" vertical tricolour cleanly on 31 December 2001.',
        'Yellow represents steady work and development; green evokes Rwanda’s terraced hills.',
      ],
      krisCommentary: {
        intro: {
          expression: 'surprised',
          text: "Spot an awesome vexillology story! Before 2001, Rwanda's old vertical flag literally pasted a giant black letter **'R'** onto red-yellow-green solely so nobody mixed it up with **Guinea**!",
        },
        anatomy: {
          expression: 'curious',
          text: "Check the exact stripe heights: **50% sky blue on top**, then narrow **25% yellow** and **25% green**—plus **24 crisp sharp rays** on that golden sun!",
        },
        meanings: {
          expression: 'happy',
          text: "Alphonse Kirimobenecyo deliberately picked calm **sky blue** instead of red so Rwanda's national banner radiates peace, clarity, and daylight!",
        },
        evolution: {
          expression: 'explaining',
          text: "Changing the flag cleanly in late 2001 marked an intentional chapter turning toward reconciliation after 1994.",
        },
        recap: {
          expression: 'determined',
          text: "Next stop Chapter 02—let's study the royal Kingdom of Rwanda, 1994 tragedy, and remarkable post-genocide reconstruction!",
        },
      },
    },
    history: {
      intro:
        'Rooted in the pre-colonial **Kingdom of Rwanda**, subjected first to German then Belgian colonial identity cards that hardened social divisions, independent in **1962**, shattered by the horrific **1994 Genocide against the Tutsi**, and rebuilt into one of Africa’s cleanest green republics.',
      ancientRoots:
        'By the 15th–19th centuries, the centralised **Nyiginya Kingdom of Rwanda** (*Mwami* kings like **Kigeli IV Rwabugiri**) unified **Kinyarwanda**-speaking cattle, farming, and craft communities across fertile hillsides long before European boundary drawings.',
      milestones: [
        {
          period: '1890s–1962',
          title: 'German–Belgian Mandate, Ethnic Identity Cards & Independence',
          summary:
            'After brief German control, Belgian trusteeship solidified rigid colonial **identity cards** dividing Hutu, Tutsi, and Twa groups—sparking violent 1959 upheavals before Rwanda became an independent republic on **1 July 1962**.',
        },
        {
          period: '1994',
          title: 'Genocide Against the Tutsi & Liberation',
          summary:
            'Between April and July **1994**, extremist militias slaughtered roughly **800,000 Tutsi and moderate Hutu** citizens in 100 devastating days before RPF forces halted the killings, leaving cities ruined and communities deeply traumatised.',
        },
        {
          period: '2000–Present',
          title: 'Gacaca Reconciliation, Conservation & Modern Innovation',
          summary:
            'Honouring memory via annual **Kwibuka** memorials and community **Gacaca** courts, Rwanda invested heavily in universal healthcare, rural terraces, conservation tourism, and clean-tech hubs in **Kigali**—achieving the world’s highest share of women parliamentarians.',
        },
      ],
      modernNation:
        'Contemporary Rwanda relies on specialty washed highland **Arabica coffee** and black tea, **mountain-gorilla conservation**, conference tourism, medical-drone logistics, and digital services.',
      recap: [
        'Colonial identity cards sharpened divisions across a long-unified Kinyarwanda-speaking kingdom.',
        'Rwanda solemnly honours victims of the 1994 Genocide against the Tutsi while prioritizing national unity.',
        'Over the past quarter-century, Rwanda pioneered women-led parliamentary representation, healthcare expansion, and green cities.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Unlike many borderlines split across dozens of unrelated tribes, almost every citizen in Rwanda natively shares **one unifying mother tongue—Kinyarwanda**!",
        },
        roots: {
          expression: 'curious',
          text: "Traditional royal courts in Nyanza even kept celebrated *Inyambo* royal long-horned cattle trained to walk calmly alongside royal poetry chants!",
        },
        timeline: {
          expression: 'explaining',
          text: "Visiting the Kigali Genocide Memorial reminds travellers clearly how dangerously hate-filled colonial divisions escalated in 1994—and how deeply today's youth champion *Ndi Umunyarwanda* ('I am Rwandan') unity.",
        },
        modern: {
          expression: 'happy',
          text: "Today, Rwanda's Chamber of Deputies actually holds **over 60% women lawmakers**—consistently #1 globally!",
        },
        recap: {
          expression: 'determined',
          text: "Let's hike mist-wrapped Virunga volcanoes and lush emerald terraced slopes in Chapter 03!",
        },
      },
    },
    country: {
      intro:
        'Perching practically every village above **1,000 metres elevation**, Rwanda cascades eastward from jagged **Virunga Volcanoes** and **Congo–Nile Crest** rainforests across sculpted terraced hills down to **Akagera** savanna lakes.',
      landscapeOverview:
        'Northwestern sky-piercing **Virunga** volcanic cones—topped by **Mount Karisimbi (4,507 m)**—wall off western **Lake Kivu’s** clear rift waters while ancient montane canopy spreads across southwestern **Nyungwe Forest**; central terraced farmland drops slowly eastward toward hippo-filled wetlands of **Akagera National Park**.',
      climateAndEcosystems:
        'Highland elevation keeps midday temperatures spring-mild (~20–26 °C) year-round despite equatorial sunshine, nurturing rare **eastern mountain gorillas**, **golden monkeys**, and Nyungwe’s ancient **chimpanzees** alongside 700+ bird species.',
      features: [
        {
          name: 'Volcanoes National Park & Mount Karisimbi',
          category: 'Mountain',
          coords: [29.449, -1.506],
          metric: '4,507 m (Rwanda’s highest summit) · Bamboo gorilla refuge',
          summary: 'Misty volcanic chain sheltering iconic habituated mountain gorilla families immortalised by Dian Fossey.',
        },
        {
          name: 'Nyungwe Forest National Park',
          category: 'National Park',
          coords: [29.2, -2.48],
          metric: 'UNESCO ~1,019 km² ancient montane rainforest',
          summary: 'One of Africa’s oldest montane rainforests crossed by a thrilling 70-metre-high suspension canopy walkway.',
        },
        {
          name: 'Lake Kivu Western Rift',
          category: 'Lake',
          coords: [29.2, -2.0],
          metric: '2,700 km² deep rift lake (~1,460 m above sea level)',
          summary: 'Terraced coffee hillsides and peninsula bays framing the scenic DRC–Rwanda western border.',
        },
      ],
      majorCities: [
        { name: 'Kigali', role: 'Hillside National Capital & Clean-Tech Hub', coords: [30.0619, -1.9441] },
        { name: 'Musanze (Ruhengeri)', role: 'Virunga Gorilla Volcanoes Gateway', coords: [29.6347, -1.4998] },
        { name: 'Rubavu (Gisenyi)', role: 'Northern Lake Kivu Beach Port', coords: [29.2564, -1.7028] },
        { name: 'Huye (Butare)', role: 'Southern University & Ethnographic Town', coords: [29.7439, -2.5969] },
      ],
      recap: [
        'Nicknamed "Land of a Thousand Hills," Rwanda’s elevation stays mostly 1,400–2,500 m, cooling its equatorial climate.',
        'Mount Karisimbi (4,507 m) crowns the Virunga Volcanoes along the northwestern border.',
        'UNESCO-listed Nyungwe protects one of Africa’s oldest surviving Afromontane rainforests.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Why isn't Kigali roasting at +38 °C despite sitting right below the Equator? Look at the elevation gauge—Kigali sits nearly **1,560 metres high** in the cool crisp sky!",
        },
        landscape: {
          expression: 'curious',
          text: "Walk along the **Congo–Nile Crest** inside Nyungwe Forest—raindrops splashing one foot west drain down toward the Congo and Atlantic, while drops splashing one metre east feed the Nile toward Egypt!",
        },
        climate: {
          expression: 'happy',
          text: "Every steep volcanic ridge gets neatly hand-terraced into green banana, bean, sorghum, and high-altitude coffee steps fighting hillside soil erosion!",
        },
        landmarks: {
          expression: 'surprised',
          text: "Out east in **Akagera National Park**, lions and black rhinos recently returned successfully alongside giant swamp shoebill storks!",
        },
        recap: {
          expression: 'determined',
          text: "Next stop Chapter 04—check Rwanda's early 2008 plastic-bag ban, monthly Umuganda community mornings, and soaring mountain gorillas!",
        },
      },
    },
    didYouKnow: {
      intro:
        'Clean plastic-free streets shaped by monthly community teamwork, life-saving medical blood delivery drones, and recovering mountain gorillas make Rwanda stand out.',
      items: [
        {
          category: 'Innovation',
          title: 'Rwanda Enacted a Strict Nationwide Ban on Single-Use Plastic Bags in 2008',
          detail:
            'Long before most countries on Earth, Rwanda outlawed **non-biodegradable plastic bags** across shops and borders in **2008** (expanded to single-use plastics in 2019)—pairing legislation with **Umuganda**, the final Saturday morning of every month when neighbours nationwide clear drains, plant trees, and repair footpaths together.',
        },
        {
          category: 'Innovation',
          title: 'Autonomous Drones Deliver Urgent Blood Packs Straight to Remote Clinics',
          detail:
            'Because winding 1,000-hill roads slow rural emergency vans, Rwanda launched the world’s first national **medical drone delivery network** in **2016**, parachuting life-saving blood units cleanly to countryside clinics in minutes rather than hours.',
        },
        {
          category: 'Nature',
          title: 'Virunga Mountain Gorillas Are Recovering Thanks to Shared Conservation',
          detail:
            'Through strict community revenue-sharing around **Volcanoes National Park** (including the beloved annual **Kwita Izina** gorilla-naming ceremony), rare **mountain gorilla** populations across the Virunga massif rebounded past **1,000 individuals**, stepping down from Critically Endangered to Endangered.',
        },
      ],
      recap: [
        'Monthly Umuganda community cleanup and a strict 2008 plastic-bag ban help keep Kigali remarkably clean.',
        'Since 2016, rural clinics across steep hills receive emergency blood via rapid parachute drones.',
        'Community tourism and Kwita Izina naming festivals helped Virunga mountain gorilla numbers steadily rebound.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Plastic-free streets swept every final Saturday, hospital blood delivered by parachute drones, and gorilla naming days—Chapter 04 shines!",
        },
        discoveriesA: {
          expression: 'happy',
          text: "Visit Kigali on the **last Saturday morning** of any month between 8 and 11 AM: shops pause quietly as everyone pitches in together for **Umuganda**!",
        },
        discoveriesB: {
          expression: 'surprised',
          text: "And every September near Volcanoes National Park, park rangers, villagers, and conservationists celebrate **Kwita Izina**—traditionally naming every newborn wild baby gorilla!",
        },
        recap: {
          expression: 'proud',
          text: "Murakoze! Rwanda is stamped in MY ATLAS! Ready to sail down South-Eastern and Southern Africa to Botswana's Okavango waters?",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Virunga mountain gorillas, plastic-free terraced hills, and medical drones—Rwanda is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Nyungwe National Park & Memorial Sites of the Genocide', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/rw', year: '2024' },
    { title: 'Mountain Gorilla Census & Kwita Izina Conservation', publisher: 'Rwanda Development Board / IGCP / IUCN', url: 'https://www.iucn.org', year: '2024' },
    { title: 'Rwanda Country Profile & Statistics', publisher: 'World Bank / NISR', url: 'https://www.worldbank.org/en/country/rwanda', year: '2023' },
  ],
};
