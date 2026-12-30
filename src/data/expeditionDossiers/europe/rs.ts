import type { CountryExpeditionDossier } from '../../../types/expedition';

export const SERBIA_DOSSIER: CountryExpeditionDossier = {
  code: 'rs',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Set where the mighty **Danube and Sava rivers** converge beneath white-walled **Kalemegdan Fortress**, Serbia bridges fertile **Pannonian plains**, forested **Balkan mountains**, and medieval frescoed monasteries.',
    locationExplanation:
      'Landlocked at the crossroads of **Central and Southeastern Europe (the Balkans)**, Serbia borders Hungary to the north, Romania and Bulgaria to the east, North Macedonia to the south, and Croatia, Bosnia and Herzegovina, and Montenegro to the west.',
    nationalHighlight:
      'Birthplace of **18 Roman emperors** (including Constantine the Great at Naissus), medieval **Studenica** frescoes, Europe’s dramatic **Danube Iron Gates gorge**, and global **raspberry** harvests distinguish Serbia.',
    krisA1: {
      expression: 'friendly',
      text: "Zdravo! Welcome to Serbia. Notice those **inverted Pan-Slavic stripes**—red, blue, white—with the crowned royal double-headed eagle offset cleanly toward the flagpole.",
    },
    krisA2: {
      expression: 'explaining',
      text: "Look at **Belgrade** on the map: the wide **Sava** pours straight into the **Danube** right beneath historic Kalemegdan Citadel, dividing flat northern Vojvodina from hilly central Šumadija.",
    },
    krisA3: {
      expression: 'curious',
      text: "Did you know nearly **one-fifth of all Roman emperors** were born inside modern Serbia's borders, or that Serbia ranks among the world's top raspberry growers? Let's explore.",
    },
  },
  chapters: {
    flag: {
      intro:
        'Adopted in its modern state-and-civil forms in **2004** (updated slightly in **2010**), Serbia’s **2:3** horizontal red-blue-white tricolour pairs 19th-century Serbian Kingdom colours with the white double-headed Nemanjić eagle coat of arms.',
      adoptedDate: '11 November 2010 (restored 17 August 2004; red-blue-white tricolour dates to 1835/1882)',
      designerOrOrigin: 'Restored from the 1882 Kingdom of Serbia flag, redesigned visually by Ljubodrag Grujić in 2010',
      overview:
        'Three equal horizontal stripes in **2:3** proportion—crimson red on top, royal blue in the middle, and white below—bearing the **lesser coat of arms** (crowned red shield with white double-headed eagle and four *ocila* firesteels) centred vertically and offset left of centre (`5/14` from hoist).',
      symbolsAndColors: [
        {
          name: 'Crimson Red Top Stripe',
          hex: '#C6363C',
          proportionNote: 'Top horizontal third',
          officialMeaning:
            'Symbolises the **courage and blood shed** defending Serbian independence and sovereignty.',
        },
        {
          name: 'Royal Blue Middle Stripe',
          hex: '#0C4076',
          proportionNote: 'Middle horizontal third',
          officialMeaning:
            'Represents **clear skies, freedom**, and Serbia’s historical Slavic heritage.',
        },
        {
          name: 'White Bottom Stripe & Coat of Arms',
          hex: '#FFFFFF',
          proportionNote: 'Bottom third; crowned eagle shield offset toward hoist',
          officialMeaning:
            'White denotes **purity and peaceful light**; the **white double-headed eagle** recalls the medieval **Nemanjić dynasty** while the cross and four firesteels (*ocila*) reflect traditional Serbian unity.',
        },
      ],
      evolution: [
        {
          era: '1835–1918',
          title: 'Principality & Kingdom of Serbia Tricolour',
          summary:
            'Established the red-blue-white horizontal sequence in 1835–1838 and added the crowned Nemanjić double-headed eagle upon becoming a kingdom in 1882.',
          colors: ['#C6363C', '#0C4076', '#FFFFFF'],
          layout: 'horizontal',
        },
        {
          era: '1945–1992',
          title: 'Socialist Republic Red-Star Banner',
          summary:
            'Within Yugoslavia, Serbia flew red-blue-white stripes centred with a large gold-rimmed red star.',
          colors: ['#C6363C', '#0C4076', '#FFFFFF', '#EDB92E'],
          layout: 'horizontal',
        },
        {
          era: '2004 / 2010–Present',
          title: 'Republic of Serbia National Flag',
          summary:
            'Restored the royal coat of arms off-centre toward the hoist in 2004 (with crisp 2010 artwork refinement), while a plain civil tricolour is also flown.',
          colors: ['#C6363C', '#0C4076', '#FFFFFF', '#EDB92E'],
          layout: 'horizontal',
        },
      ],
      recap: [
        'Red, blue, and white horizontal stripes (inverted from Russia’s order) date back to 1835–1882.',
        'The off-centre coat of arms pairs the medieval Nemanjić white double-headed eagle with a crown and four firesteels.',
        'Restored in 2004 and refined in 2010 after the breakup of Yugoslavia.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Spot the quick rule separating **Serbia** from **Slovakia** and **Slovenia**: **Serbia** puts **red on top** and white on bottom, whereas Slovakia and Slovenia start with white on top.",
        },
        anatomy: {
          expression: 'curious',
          text: "Notice how Serbia nudges its crowned eagle crest slightly **toward the flagpole**—that keeps the emblem readable even when wind curls the outer edge.",
        },
        meanings: {
          expression: 'friendly',
          text: "Look inside the red shield on the eagle's chest: four curved C-shaped **firesteels (*ocila*)** framing a white cross.",
        },
        evolution: {
          expression: 'explaining',
          text: "Though Serbia is a parliamentary republic today, the golden royal crown on the coat of arms honours centuries of medieval and 19th-century Serbian statehood.",
        },
        recap: {
          expression: 'determined',
          text: "Next stop Chapter 02—Danube Neolithic Lepenski Vir, Roman Sirmium, medieval Studenica, and modern Belgrade.",
        },
      },
    },
    history: {
      intro:
        'From **7000 BCE Vinča** Neolithic settlements and **Roman provincial capitals** to the medieval **Nemanjić Kingdom**, Ottoman rule, **19th-century liberation**, **Yugoslavia**, and **2006** sovereignty, Serbia sits at a pivotal Balkan crossroads.',
      ancientRoots:
        'Mesolithic stone sculptures at **Lepenski Vir** (c. 7000 BCE) and early copper metallurgy at **Vinča** thrived beside the Danube long before Rome ruled **Singidunum (Belgrade)** and **Sirmium**; in the 12th century, **Stefan Nemanja** founded the medieval **Nemanjić** dynasty.',
      milestones: [
        {
          period: '12th–14th Century',
          title: 'Medieval Nemanjić Kingdom & Emperor Dušan',
          summary:
            'Under **Saint Sava** (who secured an autocephalous Serbian Church in **1219**) and **Emperor Stefan Dušan**, medieval Serbia flourished with UNESCO **Studenica** and **Sopoćani** frescoes and the **1349 Dušan’s Code** before Ottoman expansion after **1389 Kosovo**.',
          keyFigure: 'Stefan Nemanja, Saint Sava & Emperor Stefan Dušan',
        },
        {
          period: '1804–1918',
          title: 'Serbian Uprisings, Independence & Creation of Yugoslavia',
          summary:
            'Led by **Karađorđe** (1804) and **Miloš Obrenović** (1815), Serbia won formal independence at the **1878 Congress of Berlin** before anchoring the **Kingdom of Serbs, Croats and Slovenes (Yugoslavia)** after WWI in **1918**.',
          keyFigure: 'Karađorđe Petrović & Vuk Karadžić',
        },
        {
          period: '1991–Present',
          title: 'Breakup of Yugoslavia & Independent Republic (2006)',
          summary:
            'Following the turbulent 1990s breakup of socialist Yugoslavia and Kosovo’s 2008 unilateral declaration (status disputed internationally), Serbia became a standalone sovereign republic in **June 2006** after Montenegro’s independence referendum.',
        },
      ],
      modernNation:
        'A Balkan parliamentary republic and EU candidate nation blending Belgrade’s growing IT/software sector with Danube river trade, fruit farming, and automotive/machinery exports.',
      recap: [
        'Neolithic Lepenski Vir and Roman cities like Sirmium and Naissus reflect deep Danube antiquity.',
        'The medieval Nemanjić dynasty built UNESCO monasteries and Serbia’s first 1349 legal code.',
        'Independent since 1878 and 2006, Serbia uses both Cyrillic and Latin scripts in daily life.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Few European capitals share **Belgrade's** turbulent resume—historic **Kalemegdan Fortress** was fought over and rebuilt dozens of times across Roman, Byzantine, Hungarian, Ottoman, and Serbian eras.",
        },
        roots: {
          expression: 'surprised',
          text: "Wait until you check Roman history: **Constantine the Great**—who legalised Christianity and founded Constantinople—was born right in **Naissus (modern Niš)** around 272 CE.",
        },
        timeline: {
          expression: 'curious',
          text: "Linguist **Vuk Karadžić** reformed modern Serbian spelling in the 1810s around one crisp golden rule: *'Write as you speak, read as it is written'*—one letter per single sound.",
        },
        modern: {
          expression: 'happy',
          text: "Walking through Belgrade today, street signs and cafés effortlessly mix **Cyrillic** and **Latin** alphabets side by side.",
        },
        recap: {
          expression: 'determined',
          text: "Let's cruise through Europe's dramatic Danube Iron Gates gorge and northern Vojvodina grain plains in Chapter 03.",
        },
      },
    },
    country: {
      intro:
        'Divided cleanly between the flat, fertile **Vojvodina** plains of the northern **Pannonian Basin** and rugged wooded **Šumadija**, **Dinaric**, and **Balkan** mountain valleys in central and southern Serbia, the **Danube** ties the landscape together.',
      landscapeOverview:
        'Northern **Vojvodina** forms rich black-earth farmland crossed by the **Danube, Tisza, and Sava**, while south of Belgrade terrain rises into forested hills (**Zlatibor, Kopaonik, Tara**) reaching **Midžor (2,169 m)** in the Balkan Mountains along Bulgaria, and slices through the dramatic **Iron Gates (*Đerdap*)** canyon.',
      climateAndEcosystems:
        'Warm summers and crisp snowy winters nourish oak-beech forests and river wetlands; **Uvac Canyon** meanders in dramatic limestone hairpins sheltering endangered **griffon vultures**, while **Đavolja Varoš** rises in eerie eroded earth pyramids.',
      features: [
        {
          name: 'Iron Gates Gorge (Đerdap National Park)',
          category: 'River',
          coords: [22.25, 44.65],
          metric: '~134 km Danube gorge — Europe’s longest & deepest river canyon',
          summary: 'Towering limestone cliffs where the mighty Danube narrows cleanly past ancient Roman Trajan’s Plaque.',
        },
        {
          name: 'Uvac Special Nature Reserve Canyon',
          category: 'National Park',
          coords: [19.95, 43.36],
          metric: 'Tight 180-degree river meanders & griffon vulture cliffs',
          summary: 'Emerald winding canyon famous for dramatic hairpin river loops and soaring vulture colonies.',
        },
        {
          name: 'Kopaonik & Midžor Mountains',
          category: 'Mountain',
          coords: [22.68, 43.39],
          metric: 'Midžor 2,169 m (Balkan range); Kopaonik 2,017 m ski massif',
          summary: 'Spruce-forested alpine plateaus in southern and eastern Serbia.',
        },
      ],
      majorCities: [
        { name: 'Belgrade', role: 'Danube–Sava Confluence National Capital', coords: [20.4489, 44.7866] },
        { name: 'Novi Sad', role: 'Vojvodina Danube Hub & Petrovaradin Fortress', coords: [19.8335, 45.2671] },
        { name: 'Niš', role: 'Southern Morava Crossroads & Birthplace of Constantine', coords: [21.8958, 43.3209] },
        { name: 'Kragujevac', role: 'Central Šumadija Historic Capital & Industry Hub', coords: [20.9114, 44.0128] },
      ],
      recap: [
        'Flat northern Vojvodina plains contrast with wooded central Šumadija and southern mountains.',
        'The Danube cuts Europe’s longest river canyon through Đerdap (the Iron Gates).',
        'Uvac Canyon’s hairpin meanders protect one of Europe’s key griffon vulture colonies.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Trace the **Danube** across northern Serbia—it enters from Hungary, sweeps past Novi Sad and Belgrade, then squeezes dramatically between sheer cliffs at **Đerdap**.",
        },
        landscape: {
          expression: 'surprised',
          text: "At the narrowest bend of the **Iron Gates (*Kazan*)**, the Danube plunges up to **90 metres deep** between towering white limestone walls.",
        },
        climate: {
          expression: 'curious',
          text: "Above turquoise **Uvac Canyon**, birdwatchers count more than a hundred nesting pairs of huge **griffon vultures** riding warm canyon updrafts.",
        },
        landmarks: {
          expression: 'happy',
          text: "Look at **Belgrade's Kalemegdan** park at sunset—standing right where the muddy brown Sava meets the wide blue Danube.",
        },
        recap: {
          expression: 'determined',
          text: "Ready for 18 Roman emperors, Nikola Tesla's Belgrade museum, and world-leading raspberry harvests in Chapter 04?",
        },
      },
    },
    didYouKnow: {
      intro:
        'A remarkable tally of Roman emperors, Belgrade’s Nikola Tesla archive, and vibrant summer fruit harvests reveal surprising sides of Serbia.',
      items: [
        {
          category: 'Geography',
          title: 'Eighteen Roman Emperors Were Born Within Modern Serbia’s Borders',
          detail:
            'Because the Danube frontier (*Limes*) hosted major legions, **around 18 Roman emperors**—roughly one-fifth of all rulers—were born in today’s Serbia, including **Constantine the Great** (Niš), **Galerius** (Gamzigrad), and **Aurelian**.',
        },
        {
          category: 'Food',
          title: 'Serbia Consistently Ranks Among the World’s Top Raspberry Exporters',
          detail:
            'Misty hillsides around **Arilje** and **Ivanjica** in western Serbia produce prized **Willamette and Meeker raspberries** (*malina*)—making Serbia consistently one of Earth’s top three raspberry producers and exporters.',
        },
        {
          category: 'Innovation',
          title: 'Belgrade Preserves the Official UNESCO Archive of Inventor Nikola Tesla',
          detail:
            'Inscribed in **UNESCO’s Memory of the World Register**, Belgrade’s **Nikola Tesla Museum** guards over **160,000 original documents**, blueprints, and personal notebooks belonging to the pioneering Serbian-American alternating-current inventor.',
        },
      ],
      recap: [
        'Roughly 18 Roman emperors were born inside the territory of modern Serbia.',
        'Western Serbian hillside towns like Arilje are global leaders in raspberry cultivation.',
        'Belgrade’s Nikola Tesla Museum safeguards Tesla’s UNESCO Memory of the World archive.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Roman emperors, summer raspberry hills, and Nikola Tesla's original notebooks—welcome to Chapter 04.",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Even Belgrade's international airport bears **Nikola Tesla's** name—honouring the inventor whose AC coils still power grids worldwide.",
        },
        discoveriesB: {
          expression: 'happy',
          text: "Also note the **word 'vampire'** (*vampir*)—linguists trace it straight from **18th-century Serbian folklore** entering English and German dictionaries in the 1720s.",
        },
        recap: {
          expression: 'proud',
          text: "Hvala! Serbia is stamped cleanly in MY ATLAS.",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Danube Iron Gates, 18 Roman emperors, and Belgrade’s Tesla archive—Serbia is stamped in MY ATLAS.",
  },
  sources: [
    { title: 'Studenica Monastery, Gamzigrad-Romuliana & Nikola Tesla Archive', publisher: 'UNESCO World Heritage & Memory of the World', url: 'https://whc.unesco.org/en/statesparties/rs', year: '2024' },
    { title: 'Law on the Appearance and Use of the Coat of Arms, Flag and Anthem', publisher: 'National Assembly of the Republic of Serbia', url: 'https://www.srbija.gov.rs', year: '2023' },
    { title: 'Serbia Country Profile & Agricultural Statistics', publisher: 'Statistical Office of Serbia / FAO / World Bank', url: 'https://data.worldbank.org/country/serbia', year: '2023' },
  ],
};
