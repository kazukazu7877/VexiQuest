import type { CountryExpeditionDossier } from '../../../types/expedition';

export const LESOTHO_DOSSIER: CountryExpeditionDossier = {
  code: 'ls',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Known affectionately as the **"Kingdom in the Sky,"** mountain kingdom Lesotho is the only sovereign state on Earth whose entire territory sits **above 1,000 metres elevation**—snow-dusted above surrounding South African plains.',
    locationExplanation:
      'Completely enclaved inside eastern **South Africa** in Southern Africa—making it one of only three sovereign enclave countries worldwide—Lesotho perches along high **Maloti** and **Drakensberg** alpine ridges.',
    nationalHighlight:
      'Earth’s highest lowest-point (**1,400 m** above sea level), King **Moshoeshoe I’s** invincible flat-topped fortress **Thaba Bosiu**, and woven **mokorotlo** straw hats define Lesotho.',
    krisA1: {
      expression: 'friendly',
      text: "Khotso! Welcome to Lesotho! Look right at that unique black conical hat sitting squarely in the snowy white centre band—that's the famous Basotho *mokorotlo* sunhat!",
    },
    krisA2: {
      expression: 'explaining',
      text: "Check the globe carefully! Lesotho sits **100% encircled inside South Africa**—like a towering mountain island resting cleanly up in southern clouds above 1,400 metres!",
    },
    krisA3: {
      expression: 'curious',
      text: "Wait until you discover why winter snow falls on African ski slopes here AND how a tiny single-file pass gave Moshoeshoe I a mountain fortress nobody ever conquered!",
    },
  },
  chapters: {
    flag: {
      intro:
        'Adopted on **4 October 2006** marking Lesotho’s 40th anniversary of independence, the current horizontal blue-white-green banner pairs traditional **Khotso, Pula, Nala** ("Peace, Rain, Prosperity") hues with a crisp black **mokorotlo** conical hat silhouette.',
      adoptedDate: '4 October 2006',
      designerOrOrigin: 'Adopted by the Parliament of Lesotho for the 40th Independence Anniversary (2006)',
      overview:
        'Three horizontal stripes in 2:3 ratio with uneven vertical proportions **3 : 4 : 3**—royal blue on top, wide snowy white in the centre bearing a black *mokorotlo* straw hat emblem, and emerald green below.',
      symbolsAndColors: [
        {
          name: 'Top Royal Blue Stripe',
          hex: '#00209F',
          proportionNote: 'Top 30% horizontal band',
          officialMeaning:
            'Symbolises the clear highland sky and **rain** (*Pula*) nourishing mountain headwaters.',
        },
        {
          name: 'Central White Band & Black *Mokorotlo*',
          hex: '#FFFFFF',
          proportionNote: 'Middle 40% white band with black traditional hat (#000000)',
          officialMeaning:
            'White embodies **peace** (*Khotso*); the woven **mokorotlo** conical hat topped with a distinctive knot represents Basotho cultural identity and heritage.',
        },
        {
          name: 'Bottom Green Stripe',
          hex: '#009543',
          proportionNote: 'Bottom 30% horizontal band',
          officialMeaning:
            'Represents fertile highland valleys and **prosperity** (*Nala*).',
        },
      ],
      evolution: [
        {
          era: '1966–1987',
          title: 'Independence Blue Hoist-Bars With White *Mokorotlo*',
          summary:
            'At 4 October 1966 independence, Lesotho flew a mostly blue flag bordered along the hoist by slim green and red bars plus a white *mokorotlo* hat at centre.',
          colors: ['#00209F', '#009543', '#D21034'],
          layout: 'vertical',
        },
        {
          era: '1987–2006',
          title: 'Diagonal Shield, Spear & Knobkerrie Flag',
          summary:
            'Following a 1987 military coup, diagonal white-blue-green triangles held a brown Basotho shield crossed behind an assegai spear and *knobkerrie* club.',
          colors: ['#FFFFFF', '#00209F', '#009543'],
          layout: 'canton',
        },
        {
          era: '2006–Present',
          title: 'Civilian Horizontal Peace Flag With Black *Mokorotlo*',
          summary:
            'Parliament returned proudly to civilian peace symbolism in October 2006, restoring the conical *mokorotlo* hat cleanly in black atop wide white.',
          colors: ['#00209F', '#FFFFFF', '#009543'],
          layout: 'horizontal',
        },
      ],
      recap: [
        'Uneven 3:4:3 horizontal blue-white-green stripes mirror national motto "Peace, Rain, Prosperity."',
        'Centred with a black traditional Basotho mokorotlo straw hat.',
        'Replaced the 1987 military-shield banner cleanly on 4 October 2006.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Look closely at why Lesotho changed its flag back in **2006**: citizens wanted away from the 1987 spear-and-club military motif—returning proudly to peaceful cultural roots with the beloved woven **mokorotlo hat**!",
        },
        anatomy: {
          expression: 'curious',
          text: "Spot how smart the **3 : 4 : 3** stripe spacing works: widening the central white band gives the pointed *mokorotlo* silhouette plenty of snowy sky breathing room!",
        },
        meanings: {
          expression: 'happy',
          text: "Say the Sesotho national motto **Khotso, Pula, Nala**—'Peace' (white), 'Rain' (blue), 'Prosperity' (green)!",
        },
        evolution: {
          expression: 'surprised',
          text: "Did you notice Lesotho and **Sierra Leone** share blue-white-green? Look vertically! Sierra Leone stacks **green on top**, whereas Lesotho flips **blue on top** AND adds the black mountain hat!",
        },
        recap: {
          expression: 'determined',
          text: "Next stop Chapter 02—let's climb King Moshoeshoe I's legendary flat-top stronghold Thaba Bosiu!",
        },
      },
    },
    history: {
      intro:
        'Forged in the 1820s by visionary strategist **King Moshoeshoe I**—who sheltered scattered refugees atop impenetrable flat-topped sandstone mesas during regional *Lifaqane* wars—Lesotho preserved distinct kingdomhood as **Basutoland** before **1966** independence.',
      ancientRoots:
        'San artists painted lively eland hunts onto highland caves (**Sehlabathebe**) for millennia before Sotho-speaking farmers terraced highland valleys; when regional wars disrupted southern plains in the early **1820s**, chief **Moshoeshoe I** rallied diverse survivors into one united **Basotho** nation.',
      milestones: [
        {
          period: '1824–1868',
          title: 'Fortress Thaba Bosiu & British Basutoland Protectorate',
          summary:
            'Moving base to sheer flat-topped mesa **Thaba Bosiu** ("Mountain at Night")—never stormed by enemy armies—**King Moshoeshoe I** cleverly petitioned **Queen Victoria** for protectorate status (**1868**) to prevent annexation into Boer Republics or South Africa.',
          keyFigure: 'King Moshoeshoe I',
        },
        {
          period: '1910–1966',
          title: 'Staying Distinct Outside South Africa & Independence',
          summary:
            'Declining absorption into the Union of South Africa in 1910, Basutoland won full sovereign independence as the **Kingdom of Lesotho** on **4 October 1966** under **King Moshoeshoe II** and Prime Minister **Leabua Jonathan**.',
          keyFigure: 'King Moshoeshoe II & Queen ’Mamohato',
        },
        {
          period: '1986–Present',
          title: 'Constitutional Monarchy & Highland Water Engineering',
          summary:
            'Restoring parliamentary elections in 1993 under constitutional monarch **King Letsie III**, modern Lesotho exports vital fresh water via massive **Katse Dam** alpine tunnels to Johannesburg alongside wool, mohair, and garment manufacturing.',
        },
      ],
      modernNation:
        'Operating as a constitutional monarchy where Sesotho and English unite a cohesive highland society, Lesotho pairs wool/mohair pastoralism and diamond mining (**Letseng Mine**) with water-royalty revenue.',
      recap: [
        'Founder King Moshoeshoe I defended unconquered mesa fortress Thaba Bosiu and united diverse refugees into the Basotho nation.',
        'Secured 1868 British protection specifically to avoid incorporation into neighbouring white-minority South Africa.',
        'Independent since 4 October 1966, Lesotho operates as a proud constitutional monarchy under King Letsie III.',
      ],
      krisCommentary: {
        intro: {
          expression: 'surprised',
          text: "Think about **King Moshoeshoe I**'s genius diplomacy: surrounded on all sides by fierce rivals in the 1850s–1860s, he sent brave messengers requesting direct British treaty protection specifically so Basutoland wouldn't be swallowed by South Africa!",
        },
        roots: {
          expression: 'curious',
          text: "Wait until you walk up steep basalt passes to **Thaba Bosiu**: attackers climbing narrow cliff crevices at night got pinned by boulders—and Moshoeshoe famously gifted retreating defeated foes **herds of cattle** so peace might last!",
        },
        timeline: {
          expression: 'explaining',
          text: "That tiny act of kindness—**gifting cattle after victory**—kept peace across valleys where others only stirred revenge!",
        },
        modern: {
          expression: 'happy',
          text: "Every **11 March**, Basotho honour **Moshoeshoe's Day** remembering the wise peaceful founder of their mountain kingdom!",
        },
        recap: {
          expression: 'determined',
          text: "Breathe crisp snowy highland air up at 3,482 metres in Chapter 03!",
        },
      },
    },
    country: {
      intro:
        'Perched dramatically across the crumpled basalt ramparts of Southern Africa’s **Maloti–Drakensberg Mountains**, Lesotho plunges nowhere below **1,400 metres** above sea level—holding snowfields, **400-metre-deep water reservoirs**, and sweeping pony trails.',
      landscapeOverview:
        'Western border sandstone river valleys around **Maseru** (still ~1,500–1,600 m high!) climb sharply eastward across steep basalt passes (**Sani Pass**, **Mafika Lisiu**) up to rolling alpine turf plateaus topped by **Thabana Ntlenyana (3,482 m)**—where southern Africa’s greatest river, the **Orange (Senqu)**, is born.',
      climateAndEcosystems:
        'Crisp sunny highland days plummet sharply below freezing every winter night, dusting upper basalt ridges with **real snow** supporting **Afriski Mountain Resort**, bearded vultures (**lammergeier**), and delicate spiral-leaved **spiral aloes** (*Aloe polyphylla*).',
      features: [
        {
          name: 'Thabana Ntlenyana (Maloti–Drakensberg)',
          category: 'Mountain',
          coords: [29.269, -29.468],
          metric: '3,482 m (highest peak in Southern Africa)',
          summary: 'Wind-swept alpine basalt summit rising along the steep eastern Drakensberg escarpment.',
        },
        {
          name: 'Maletsunyane Falls (Semonkong)',
          category: 'River',
          coords: [28.051, -29.869],
          metric: '192-metre sheer single-drop basalt gorge waterfall',
          summary: 'Spectacular single-plunge highland cascade freezing into giant white icicles during cold winters.',
        },
        {
          name: 'Katse Dam & Maloti Highlands',
          category: 'Landmark',
          coords: [28.506, -29.337],
          metric: '185-metre-high concrete arch dam (2,053 m above sea level)',
          summary: 'Engineering marvel storing crystal Senqu river meltwater pumped northward toward Gauteng across South Africa.',
        },
      ],
      majorCities: [
        { name: 'Maseru', role: 'Caledon River Capital & Gateway', coords: [27.4833, -29.3167] },
        { name: 'Teyateyaneng', role: 'Berean Sandstone Craft & Mohair Town', coords: [27.7489, -29.1472] },
        { name: 'Mafeteng', role: 'Southwestern Lowland Market Town', coords: [27.2374, -29.8230] },
        { name: 'Mokhotlong', role: 'Remote High-Altitude Eastern Pony Town', coords: [29.0667, -29.2889] },
      ],
      recap: [
        'With a lowest elevation of 1,400 m (junction of Orange & Makhaleng rivers), no sovereign country sits higher at its lowest point.',
        'Thabana Ntlenyana (3,482 m) in the Maloti Mountains is Southern Africa’s highest mountain.',
        'Lesotho exports crisp mountain meltwater north from high-altitude Katse Dam tunnels.',
      ],
      krisCommentary: {
        intro: {
          expression: 'surprised',
          text: "Even Lesotho's **very lowest river valley** (1,400 m) stands taller than Denver's Mile-High cliffs in Colorado or almost all of eastern Europe—there is literally zero lowland!",
        },
        landscape: {
          expression: 'curious',
          text: "Take **Maletsunyane Falls** near Semonkong: 192 metres straight down a dramatic echoing basalt chimney, famous for the world's longest commercial cliff abseil—and turning into sculpted ice columns every June!",
        },
        climate: {
          expression: 'happy',
          text: "Wait—can you actually ski in Africa?! Up at **3,050 m Afriski** inside northern Maloti slopes, crisp winter nights let snow slopes welcome snowboarders right in July!",
        },
        landmarks: {
          expression: 'explaining',
          text: "Basotho riders still travel steep grassy passes wrapped tightly in woven wool **Basotho blankets** perched aboard sure-footed little mountain **Basotho ponies**!",
        },
        recap: {
          expression: 'determined',
          text: "Discover Africa's rare sky-enclave geography, ancient dinosaur footprints, and *mokorotlo* hat architecture in Chapter 04!",
        },
      },
    },
    didYouKnow: {
      intro:
        'A sovereign nation sitting completely above 1,000 metres, real dinosaur trackways stamped into stone riverbeds, and woven sky-kingdom hats define Lesotho.',
      items: [
        {
          category: 'Geography',
          title: 'Lesotho Has the Highest "Lowest Point" of Any Country on Earth (1,400 m)',
          detail:
            'While Everest towers taller in Nepal, every inch of Lesotho stays above **1,400 metres**—where the **Makhaleng and Orange (Senqu) rivers** meet—making it Earth’s only independent country completely above **1,000 m**, AND one of just three enclaved states worldwide alongside Vatican City and San Marino.',
        },
        {
          category: 'Geography',
          title: 'Real Jurassic Dinosaur Footprints Cross Stone Creek Beds Nationwide',
          detail:
            'At **Subeng** near Leribe and **Moyeni**, clear three-toed tracks of ancient Triassic–Jurassic dinosaurs—including early *Lesothosaurus* named right after the kingdom—remain etched visibly into exposed sandstone river slabs.',
        },
        {
          category: 'Culture',
          title: 'The Woven *Mokorotlo* Straw Hat Double-Shaped Lesotho’s Flag & Buildings',
          detail:
            'Braided traditionally from tough *moseha* highland reeds modelled after Mount Qiloane’s pointed spire near Thaba Bosiu, the iconic **mokorotlo hat** sits atop Lesotho’s flag, vehicle licence plates, and the round thatch-inspired **Basotho Hat Craft Centre** in Maseru.',
        },
      ],
      recap: [
        'Every point inside Lesotho lies at least 1,400 m above sea level—higher than any other nation’s lowest point.',
        'Fossilised dinosaur trackways (including early *Lesothosaurus*) appear clearly along Subeng and Moyeni rock slabs.',
        'The Basotho *mokorotlo* reed hat inspired by Mount Qiloane links national identity, architecture, and the flag.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Earth's loftiest country base elevation, Jurassic footprint riverbeds, and hats copied onto Maseru buildings—Chapter 04 closes Africa on a high note!",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Stop right down by a sandstone stream in Leribe and spot crisp **200-million-year-old three-toed dinosaur tracks** pressed directly into solid stone!",
        },
        discoveriesB: {
          expression: 'happy',
          text: "And look at how Lesotho exports pure mountain 'white gold': clear clean **Katse Dam** water flows under mountain rock tunnels straight into taps across South Africa's Gauteng!",
        },
        recap: {
          expression: 'proud',
          text: "Kea leboha! All 23 new African expeditions are complete—and Lesotho is stamped in MY ATLAS! Ready to sail east into Asia for eleven remarkable new expeditions?",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "1,400 m sky valleys, Thaba Bosiu mesa courage, and Basotho ponies—Lesotho is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Maloti-Drakensberg Park (Sehlabathebe UNESCO Site)', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/list/985/', year: '2024' },
    { title: 'Kingdom of Lesotho — Flag, Constitution & Highest Lowest Point', publisher: 'Government of Lesotho / CIA / Britannica', url: 'https://www.worldbank.org/en/country/lesotho', year: '2023' },
    { title: 'Lesotho Highlands Water Project & Dinosaur Heritage', publisher: 'LHDA / Lesotho Tourism Development Corporation', url: 'https://visitlesotho.travel', year: '2024' },
  ],
};
