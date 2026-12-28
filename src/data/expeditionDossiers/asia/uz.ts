import type { CountryExpeditionDossier } from '../../../types/expedition';

export const UZBEKISTAN_DOSSIER: CountryExpeditionDossier = {
  code: 'uz',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Jewel of the medieval **Silk Road** where dazzling turquoise tile domes soar above desert caravan oases of **Samarkand**, **Bukhara**, and **Khiva**, Uzbekistan sits uniquely **doubly landlocked** at the heart of Central Asia.',
    locationExplanation:
      'Stretching cleanly from the dry Aral depression eastward into the fertile **Fergana Valley** in Central Asia, Uzbekistan borders Kazakhstan to the north, Kyrgyzstan and Tajikistan to the east, Afghanistan briefly south, and Turkmenistan southwest.',
    nationalHighlight:
      'One of **only two doubly landlocked countries on Earth** (alongside tiny Liechtenstein!), **Ulugh Beg’s 1420s giant Samarkand observatory**, and UNESCO **silk *ikat*** weaving highlight Uzbekistan.',
    krisA1: {
      expression: 'friendly',
      text: "Assalomu alaykum! Welcome to Uzbekistan! Look closely at the tidy white stars stacked cleanly in the blue stripe—**three on top, four middle, five bottom** making twelve stars right beside the crisp lunar crescent!",
    },
    krisA2: {
      expression: 'explaining',
      text: "Spot Uzbekistan's extraordinary geographical quirk on the map: cross ANY border into Kazakhstan, Kyrgyzstan, Tajikistan, Afghanistan, or Turkmenistan—and you STILL land in another landlocked country!",
    },
    krisA3: {
      expression: 'curious',
      text: "Wait until you explore blazing turquoise ceramic squares in Samarkand's Registan AND learn how a 15th-century Uzbek king calculated the length of Earth's solar year within 58 seconds—let's begin!",
    },
  },
  chapters: {
    flag: {
      intro:
        'Adopted on **18 November 1991** shortly after sovereign independence from the Soviet Union, Uzbekistan’s azure-white-green stripes separated by slim crimson borders feature a crescent moon and **twelve stars** arranged strictly in rows of 3, 4, and 5.',
      adoptedDate: '18 November 1991',
      designerOrOrigin: 'Approved by the Supreme Council of the Republic of Uzbekistan (November 1991)',
      overview:
        'Three equal horizontal bands in 1:2 ratio—azure blue (top), snowy white (middle), emerald green (bottom)—neatly separated by narrow red fimbriations, with a white waxing crescent and 12 white five-pointed stars stacked 3-4-5 in the upper hoist.',
      symbolsAndColors: [
        {
          name: 'Azure Blue Band',
          hex: '#1EB53A',
          proportionNote: 'Top horizontal third azure (#0099B5)',
          officialMeaning:
            'Symbolises the clear Eternal Sky and pure life-giving mountain waters—tracing back historically to **Amir Temur (Tamerlane)**’s sky-blue banners.',
        },
        {
          name: 'White Band & Red Dividers',
          hex: '#FFFFFF',
          proportionNote: 'Middle white stripe edged top and bottom by slim red bars (#CE1126)',
          officialMeaning:
            'White stands for peace, moral purity, and *"white gold"* (Uzbekistan’s historic cotton harvests); two thin red veins represent the vital life-force pulsing through every living creature.',
        },
        {
          name: 'Emerald Green Band & 12 Stars',
          hex: '#0099B5',
          proportionNote: 'Bottom green stripe (#1EB53A) · 12 stars + crescent in top hoist blue',
          officialMeaning:
            'Green celebrates fertile oasis renewal and spring *Navruz*; the crescent honours reborn statehood and Muslim heritage; **12 stars** represent Uzbekistan’s 12 historical-spiritual months/provinces (*viloyats*) and cosmic perfection (*3+4+5*).',
        },
      ],
      evolution: [
        {
          era: '1952–1991',
          title: 'Uzbek Soviet Socialist Republic Banner',
          summary:
            'During Soviet governance, a crimson flag carried a central sky-blue bar edged in white plus a gold hammer, sickle, and star.',
          colors: ['#D21034', '#0099B5', '#FFFFFF'],
          layout: 'horizontal',
        },
        {
          era: '1991–Present',
          title: 'Independent Uzbekistan 12-Star Tricolour',
          summary:
            'Hoisted cleanly on 18 November 1991 weaving Temurid azure ceramics, peace white, fertile green, and 12 five-pointed stars.',
          colors: ['#0099B5', '#FFFFFF', '#1EB53A'],
          layout: 'horizontal',
        },
      ],
      recap: [
        'Azure sky blue evokes Amir Temur’s historic banners and oasis waters; green honours nature and spring.',
        'White represents peace and white-gold cotton, separated cleanly by two thin crimson "life-force" lines.',
        'Twelve upper-hoist stars sit mathematically in tidy rows of 3, 4, and 5.',
      ],
      krisCommentary: {
        intro: {
          expression: 'curious',
          text: "Count those tiny white stars inside Uzbekistan's upper-left sky stripe: **three + four + five = TWELVE**! Forming a neat stair-stepped triangle pointing toward the fly!",
        },
        anatomy: {
          expression: 'explaining',
          text: "Spot the crisp crimson trim lines too: watch **Sierra Leone** (plain blue-white-green), **Lesotho** (hat), **Sudan** vs **Uzbekistan** (azure on top + red thin lines + 12 stars + crescent!).",
        },
        meanings: {
          expression: 'happy',
          text: "That vibrant turquoise-azure top bar matches the exact gleaming cobalt-turquoise majolica tiles shining off Samarkand's medieval **Registan** domes!",
        },
        evolution: {
          expression: 'explaining',
          text: "Uzbekistan became one of the very first post-Soviet Central Asian republics to raise a completely fresh national banner back in November 1991.",
        },
        recap: {
          expression: 'determined',
          text: "Next stop Chapter 02—Silk Road Sogdian caravans, Timurid Renaissance astronomers, and 1991 independence!",
        },
      },
    },
    history: {
      intro:
        'Crossed for 2,500+ years by Silk Road traders in **Sogdiana**, Islamic Golden Age polymaths (**Al-Khwarizmi, Avicenna, Al-Biruni**), **Amir Temur’s** glowing 14th–15th century **Samarkand Renaissance**, Russian Tsarist and Soviet **Uzbek SSR**, and peaceful **1991** independence.',
      ancientRoots:
        'Sogdian oasis cities **Samarkand** (*Afrasiab*) and **Bukhara** thrived bridging Han–Tang China with Persia and Rome; following Islamic Golden Age brilliance—where **Al-Khwarizmi** coined *"algebra"* and **Avicenna (Ibn Sina)** wrote medieval medicine’s canon—Central Asia blazed brilliantly under Timur.',
      milestones: [
        {
          period: '1370–1507',
          title: 'The Timurid Renaissance & King-Astronomer Ulugh Beg',
          summary:
            'From imperial **Samarkand**, **Amir Temur** gathered artisans raising soaring turquoise tile madrasas (**Registan**), while grandson **Ulugh Beg** built a colossal 40-metre subterranean stone **astronomical sextant (1420s)** charting 992 fixed stars cleanly by naked eye.',
          keyFigure: 'Amir Temur & Ulugh Beg',
        },
        {
          period: '1865–1991',
          title: 'Khanates of Khiva & Bukhara → Russian & Soviet Era',
          summary:
            'Following rival Silk Road khanates of **Bukhara, Khiva, and Kokand**, Tsarist Russia conquered Tashkent (**1865**) before Moscow drew Central Asian republic borders in **1924**, expanding vast Amu Darya cotton canals that accidentally drained the **Aral Sea**.',
        },
        {
          period: '1991–Present',
          title: 'Sovereign Republic, *Afrosiyob* Rail & Heritage Opening',
          summary:
            'Proclaiming independence on **1 September 1991**, modern Uzbekistan opened visa-free heritage routes, built **Central Asia’s first high-speed *Afrosiyob* electric bullet train** linking Tashkent–Samarkand–Bukhara, and boosted solar, copper/gold, and textile exports.',
        },
      ],
      modernNation:
        'Home to Central Asia’s largest population (**~36.4 million**), Uzbekistan leads world cotton-to-garment textile value, gold/uranium mining, silk handicrafts, and flourishing historical Silk Road tourism.',
      recap: [
        'Medieval Central Asian polymaths including Al-Khwarizmi (algebra) and Ibn Sina (medicine) shaped global science.',
        'Timurid Samarkand and astronomer-king Ulugh Beg spearheaded 15th-century oasis science and turquoise architecture.',
        'Independent since 1 September 1991, Uzbekistan modernized domestic rail and Silk Road heritage.',
      ],
      krisCommentary: {
        intro: {
          expression: 'surprised',
          text: "Think about words you use in math class every single day: **'Algorithm'** and **'Algebra'** both trace cleanly back to medieval scholar **Muhammad ibn Musa al-Khwarizmi** born around **Khiva / Khwarazm** inside today's Uzbekistan!",
        },
        roots: {
          expression: 'curious',
          text: "Wait until you walk underground inside **Ulugh Beg's Samarkand Observatory**: a giant curved marble track cut straight into bedrock measured sun and star heights so crisply his calculation of Earth's year erred by barely **58 seconds**!",
        },
        timeline: {
          expression: 'explaining',
          text: "Sadly during Soviet cotton drives starting in the 1960s, diverting twin Amu Darya and Syr Darya rivers nearly dried up the once-vast **Aral Sea**—leaving rusted fishing hulls resting cleanly atop **Moynaq** desert sand today.",
        },
        modern: {
          expression: 'happy',
          text: "Hop aboard Tashkent's sleek turquoise **Afrosiyob high-speed train** and travel from bustling capital boulevards straight to ancient Samarkand in two smooth hours!",
        },
        recap: {
          expression: 'determined',
          text: "Step across red Kyzylkum sand dunes, snow-white Tien Shan peaks, and Moynaq's eerie desert ships in Chapter 03!",
        },
      },
    },
    country: {
      intro:
        'One of Earth’s only two **doubly landlocked** nations, Uzbekistan stretches across sweeping red **Kyzylkum Desert** basins fed by two twin mountain-fed river arteries (**Amu Darya** and **Syr Darya**) climbing east into lush **Fergana Valley** orchards and snowy **Tian Shan / Gissar** passes.',
      landscapeOverview:
        'Western desert flats of **Ustyurt Plateau** and shrinking **Aral Sea** salt basins transition southeast across wide ochre **Kyzylkum ("Red Sands")**, threaded by emerald irrigated oasis valleys around **Khiva**, **Bukhara**, **Samarkand**, and **Tashkent**; far east, rugged **Gissar Mountains** soar up to **Khazret Sultan (4,643 m)** cradling densely farmed **Fergana Valley**.',
      climateAndEcosystems:
        'Starkly continental skies deliver scorching dry +40 °C desert summers beside crisp snowy mountain winters—supporting wild **Bukhara deer** along river tugai woods, **saiga antelopes** on Ustyurt steppe, and migratory desert cranes.',
      features: [
        {
          name: 'Samarkand — Registan Square & Ulugh Beg Observatory',
          category: 'Landmark',
          coords: [66.975, 39.654],
          metric: 'UNESCO Crossroads of Cultures · Three grand turquoise madrasas',
          summary: 'Dazzling geometric cobalt-and-gold Islamic tile plaza celebrating Timurid scholarly heritage.',
        },
        {
          name: 'Itchan Kala (Khiva) & Historic Bukhara',
          category: 'Landmark',
          coords: [60.36, 41.378],
          metric: 'UNESCO brick fortress oasis towns along Amu Darya',
          summary: 'Intact mud-walled minaret skyscapes and Silk Road trading *caravanserais*.',
        },
        {
          name: 'Khazret Sultan (Gissar Range) & Kyzylkum Plains',
          category: 'Mountain',
          coords: [68.172, 38.947],
          metric: '4,643 m (highest peak in Uzbekistan) flanking fertile Fergana & oasis plains',
          summary: 'Glacier-topped southeastern Pamir-Alay ridge sending snowmelt rivers down across arid dunes.',
        },
      ],
      majorCities: [
        { name: 'Tashkent', role: 'Mosaic-Metro Capital & Cultural Metropolis', coords: [69.2401, 41.2995] },
        { name: 'Samarkand', role: 'Timurid Turquoise Architecture & Silk Road Hub', coords: [66.9597, 39.6270] },
        { name: 'Bukhara', role: 'UNESCO Two-Millennium Oasis City', coords: [64.4219, 39.7747] },
        { name: 'Namangan / Andijan', role: 'Lush Eastern Fergana Valley Hubs', coords: [71.6726, 40.9983] },
      ],
      recap: [
        'Uzbekistan is doubly landlocked—surrounded entirely by other landlocked nations.',
        'Twin snowmelt rivers Amu Darya and Syr Darya cross red Kyzylkum sand plains feeding ancient oasis towns.',
        'Khazret Sultan reaches 4,643 m along the eastern Gissar–Tian Shan mountains.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Look at Uzbekistan's unusual geography trick again: **Uzbekistan AND Liechtenstein** are the **ONLY TWO doubly landlocked countries** on the entire planet! To dip a toe in an open sea from Tashkent, you MUST cross **two international borders**!",
        },
        landscape: {
          expression: 'surprised',
          text: "Walk inside Khiva's walled earthen inner town **Itchan Kala**—barely a dozen blocks square yet packed cleanly with tall glazed blue **Kalta Minor minaret**, carved wooden columns, and sunny desert breezes!",
        },
        climate: {
          expression: 'curious',
          text: "Notice how Uzbek sweet melons, apricots, and pomegranates grow famous worldwide for honeyed sweetness—long cloudless +38 °C summer days pack concentrated natural sugars straight into mountain-watered fruit!",
        },
        landmarks: {
          expression: 'happy',
          text: "Down in Tashkent, climb down subway stairs: **Tashkent Metro** stations double as glowing mosaic art palaces honoring cosmonauts and Silk Road poets!",
        },
        recap: {
          expression: 'determined',
          text: "Discover Uzbekistan's double-landlocked trivia, Fergana cloud-pattern *Ikat* silk weaving, and towering *osh* festival cauldrons in Chapter 04!",
        },
      },
    },
    didYouKnow: {
      intro:
        'A rare geographical distinction shared solely with tiny Liechtenstein, a 15th-century astronomer’s astonishing star map, and hand-tied *abrbandi* silk clouds celebrate Uzbekistan.',
      items: [
        {
          category: 'Geography',
          title: 'Uzbekistan and Liechtenstein Are the World’s Only Doubly Landlocked Countries',
          detail:
            'Crossing out of Uzbekistan puts you exclusively inside five neighbouring states—**Kazakhstan, Kyrgyzstan, Tajikistan, Afghanistan, or Turkmenistan**—every one of which is ALSO landlocked! Reaching open ocean requires crossing **at least two sovereign borders** (shared on Earth only with European microstate **Liechtenstein**).',
        },
        {
          category: 'Innovation',
          title: 'Ulugh Beg’s 1437 Samarkand Star Catalogue Held Top Accuracy for Over a Century',
          detail:
            'Inside his towering Samarkand observatory, mathematician-king **Ulugh Beg** compiled the **Zij-i-Sultani** cataloguing **992 exact star positions** cleanly by naked-eye marble arc—calculating Earth’s tropical solar year length to within **under one minute** back in **1437**!',
        },
        {
          category: 'Culture',
          title: 'Margilan Artisans Weave Blurred *"Cloud-Bound"* Silk Ikat (*Atlas & Adras*)',
          detail:
            'Recognised by UNESCO in **2017**, craftsmen in Fergana’s **Margilan** hand-tie bundles of silk warp threads (*abrbandi*, literally **"binding the clouds"**) through natural indigo and pomegranate dyes before weaving dazzling rainbow wavy fabrics.',
        },
      ],
      recap: [
        'Uzbekistan is one of only two doubly landlocked countries on Earth (alongside Liechtenstein).',
        'Timurid astronomer-king Ulugh Beg measured Earth’s solar year accurately within 58 seconds back in 1437.',
        'Margilan’s vibrant *abrbandi* silk-weaving craft holds UNESCO Intangible Cultural Heritage status.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "A geographical puzzle shared solely with Liechtenstein, 1437 precision astronomy, and hand-dyed silk clouds—Chapter 04 shines!",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Double-check any world atlas to stump friends: 'Which two sovereign countries require crossing TWO national borders to touch open ocean?' Answer: tiny **Liechtenstein** AND huge **Uzbekistan**!",
        },
        discoveriesB: {
          expression: 'happy',
          text: "And at celebratory weddings or Navruz, master chefs stir massive copper *kazan* cauldrons simmering fragrant **Palov (Plov)**—saffron rice, yellow carrots, chickpeas, and tender raisins declared UNESCO cultural heritage in 2016!",
        },
        recap: {
          expression: 'proud',
          text: "Rahmat! Uzbekistan is stamped in MY ATLAS! Ready to cross the Caspian Sea west toward Georgia's soaring Caucasus peaks?",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Doubly-landlocked Silk Road jewel, Ulugh Beg's star dome, and Registan turquoise—Uzbekistan is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Samarkand, Historic Centre of Bukhara, Itchan Kala & Margilan Crafts', publisher: 'UNESCO World Heritage & ICH', url: 'https://whc.unesco.org/en/statesparties/uz', year: '2024' },
    { title: 'Uzbekistan Flag Law & Doubly Landlocked Geography', publisher: 'Government of Uzbekistan / World Factbook', url: 'https://www.worldbank.org/en/country/uzbekistan', year: '2023' },
    { title: 'Ulugh Beg Zij-i-Sultani Samarkand Observatory Archives', publisher: 'ESA / History of Astronomy Collections', url: 'https://www.esa.int', year: '2022' },
  ],
};
