import type { CountryExpeditionDossier } from '../../../types/expedition';

export const QATAR_DOSSIER: CountryExpeditionDossier = {
  code: 'qa',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Jutting like a sun-warmed thumb into the turquoise Persian Gulf, Qatar blends **ancient pearling harbours**, **towering desert dunes meeting an inland sea**, and futuristic **Doha architecture** into one compact, fast-moving peninsula.',
    locationExplanation:
      'Located in **Western Asia** along the northeastern **Arabian Peninsula**, Qatar shares its sole land border southward with **Saudi Arabia**, lies close to Bahrain across shallow Gulf shoals, and faces **Iran** across the Persian Gulf.',
    nationalHighlight:
      '**Earth’s widest national flag (11:28)** flying in iconic sun-aged **Qatari maroon (*Al-Adaam*)**, UNESCO’s pearling town **Al Zubarah**, I.M. Pei’s **Museum of Islamic Art**, and tidal **Khor Al Adaid** dunes distinguish Qatar.',
    krisA1: {
      expression: 'curious',
      text: "Marhaba! Grab a ruler before blinking at Qatar's banner—it's officially **more than two-and-a-half times wider than tall**, making it the **widest national flag on Earth**.",
    },
    krisA2: {
      expression: 'explaining',
      text: "Find that small peninsula extending north off Saudi Arabia into the Persian Gulf: nearly surrounded by emerald shallows, **Doha** anchors Qatar's eastern bay.",
    },
    krisA3: {
      expression: 'excited',
      text: "Wait till you learn how ancient sea-snail purple dye turned **maroon** in the desert sun—plus sand dunes plunging straight into a tidal sea! Let's go!",
    },
  },
  chapters: {
    flag: {
      intro:
        'Formally standardized upon independence on **9 July 1971** (tracing its maroon-and-white serrated form back to the **19th century** and **1916**), Qatar’s national flag pairs a **white hoist band** with deep **Qatari maroon (*Al-Adaam*)** along **nine crisp white serrated points**.',
      adoptedDate: '9 July 1971 (serrated design originated in the 19th century; maroon adopted officially 1936/1949)',
      designerOrOrigin: 'Evolved from 19th-century Qatari maritime banners under Sheikh Jassim bin Mohammed Al Thani',
      overview:
        'Holding an unmistakable **11:28** (`2.5455`) aspect ratio—the widest of any UN sovereign nation—the flag places white along roughly one-third of the hoist separated by **nine white triangles** jutting into the rich maroon fly.',
      symbolsAndColors: [
        {
          name: 'Qatari Maroon (*Al-Adaam*) Fly Field',
          hex: '#8D1B3D',
          proportionNote: 'Right two-thirds fly field',
          officialMeaning:
            'Honours **historical sacrifices** and Qatari identity—deeply tied to ancient **Khor Island purple-red shellfish dye** (*Purpura*) that darkened naturally to **maroon** under intense Gulf sunshine.',
        },
        {
          name: 'Pure White Hoist Band',
          hex: '#FFFFFF',
          proportionNote: 'Left hoist portion bordered by nine serrated teeth',
          officialMeaning:
            'Represents **internationally recognized peace**, echoing the 1868 and 1916 Gulf maritime truces.',
        },
        {
          name: 'Nine-Pointed Serrated Edge',
          hex: '#FFFFFF',
          proportionNote: 'Nine triangular points separating white and maroon',
          officialMeaning:
            'Marks Qatar’s status as the **ninth** reconciled emirate joining the **1916 British–Qatari protection treaty** alongside the neighbouring Gulf sheikhdoms.',
        },
      ],
      evolution: [
        {
          era: 'Pre-1850s',
          title: 'Early Plain Red Coastal Banner',
          summary:
            'Like other Gulf Arab states before maritime treaties, Qatari vessels originally flew plain crimson banners before adding white hoist edges.',
          colors: ['#CE1126'],
          layout: 'solid',
        },
        {
          era: 'Late 19th Century–1936',
          title: 'Red-and-White Serrated *Al-Adaam* Prototype',
          summary:
            'Under Sheikh Jassim bin Mohammed Al Thani, Qatar adopted white hoist teeth against reddish-purple cloth—often sun-cured into distinctive maroon.',
          colors: ['#FFFFFF', '#8D1B3D'],
          layout: 'vertical',
        },
        {
          era: '1971–Present',
          title: '11:28 Qatari Maroon Nine-Pointed National Flag',
          summary:
            'Standardized upon independence in 1971 without earlier Arabic lettering, fixing exact 11:28 dimensions, nine points, and deep *Al-Adaam* maroon.',
          colors: ['#FFFFFF', '#8D1B3D'],
          layout: 'vertical',
        },
      ],
      recap: [
        'Qatar flies the world’s widest national flag at an extraordinary 11:28 ratio.',
        'Nine serrated white points mark Qatar becoming the ninth member of the 1916 Gulf treaty system.',
        'Distinctive maroon (*Al-Adaam*) evolved from local purple shellfish dye darkening in desert sun.',
      ],
      krisCommentary: {
        intro: {
          expression: 'surprised',
          text: "Compare **Qatar** and **Bahrain** side by side! Bahrain has **five white teeth** on crimson red (`3:5`), whereas **Qatar stretches out to 11:28** with **nine white teeth** on deep **maroon**!",
        },
        anatomy: {
          expression: 'explaining',
          text: "Count those crisp zigzag points carefully—**nine** points total! That exact number commemorates Qatar becoming the **ninth** signatory in the **1916 Gulf treaty**.",
        },
        meanings: {
          expression: 'curious',
          text: "Love the chemistry behind **Qatari maroon**: ancient workshops on **Al Khor's Purple Island** extracted **Tyrian purple** from marine snails—when red-purple cloth dried in fierce Gulf sunshine, it baked into that exact rich **maroon**.",
        },
        evolution: {
          expression: 'happy',
          text: "Earlier versions in the 1930s–1950s sometimes stitched diamonds inside each zigzag point and wrote *Qatar* in Arabic script along the middle—cleaned up neatly before 1971!",
        },
        recap: {
          expression: 'determined',
          text: "From purple dye vats and pearl divers to giant offshore gas fields—let's explore Qatar's history in Chapter 02.",
        },
      },
    },
    history: {
      intro:
        'Shaped by ancient **Kassite purple-dye workshops**, thriving 18th-century **pearl-diving towns like Al Zubarah**, the rise of the **Al Thani** leadership, **1971 independence**, and vast **North Field natural gas** wealth, Qatar transformed remarkably within two generations.',
      ancientRoots:
        'Neolithic pottery from Mesopotamia reached Qatari shores over 7,000 years ago; later, Bronze Age **Bin Ghannam (Purple Island)** produced prized purple shellfish dye before coastal settlements such as **Al Zubarah** prospered on Gulf pearling and Indian Ocean trade.',
      milestones: [
        {
          period: '1760s–1811',
          title: 'Rise & Prosperity of Walled Pearl Port Al Zubarah',
          summary:
            'Merchants founded **Al Zubarah** in northwestern Qatar as a tax-free pearling hub linked to Basra and India before regional wars left its wind-tower houses preserved beneath desert sands.',
        },
        {
          period: '1868–1971',
          title: 'House of Al Thani, Oil Discovery & Independence',
          summary:
            'Led by **Sheikh Jassim bin Mohammed Al Thani** in the late 1800s and entering a **1916 British treaty**, Qatar began exporting oil from Dukhan in **1949** and declared full sovereign independence on **3 September 1971**.',
          keyFigure: 'Sheikh Jassim bin Mohammed Al Thani',
        },
        {
          period: '1990s–Present',
          title: 'North Field LNG Boom & Global Cultural Hub',
          summary:
            'Developing the offshore **North Field**—part of Earth’s largest non-associated natural gas reservoir—turned Qatar into a top **LNG exporter**, funding museums, universities, global aviation, and hosting the **2022 FIFA World Cup**.',
        },
      ],
      modernNation:
        'Blending futuristic Doha skylines, **Education City** campuses, and **UNESCO-listed Al Zubarah** heritage with global diplomatic mediation, Qatar balances rapid modernization with desert maritime traditions.',
      recap: [
        'Ancient Purple Island dye workshops and 18th-century pearling port Al Zubarah anchored Qatar’s early maritime economy.',
        'Oil exports starting in 1949 and full independence on 3 September 1971 launched modern statehood.',
        'Offshore North Field liquefied natural gas transformed Qatar into one of the world’s wealthiest per-capita economies.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Before 1950, almost nobody imagined oil—for centuries Qatar's livelihood rested on courageous **free-diving pearl fishers** holding their breath down oyster beds in summer heat.",
        },
        roots: {
          expression: 'curious',
          text: "Because **Al Zubarah** was abandoned suddenly in 1811 and buried slowly by soft desert sand, archaeologists uncovered intact **courtyard homes, date-syrup presses (*madbasa*), and pearl-merchant scales**.",
        },
        timeline: {
          expression: 'happy',
          text: "Notice **18 December**—Qatar celebrates **National Day** honouring **Sheikh Jassim bin Mohammed Al Thani's** unification of Qatari tribes back in **1878**!",
        },
        modern: {
          expression: 'surprised',
          text: "In **2022**, tiny Qatar became the **very first Middle Eastern country** ever to host the **FIFA World Cup**, welcoming fans into air-conditioned stadiums across Doha!",
        },
        recap: {
          expression: 'determined',
          text: "Let's ride desert dunes down to the **Inland Sea** and wade through mangrove channels in Chapter 03.",
        },
      },
    },
    country: {
      intro:
        'A low, wind-sculpted limestone peninsula roughly **160 km long**, Qatar contrasts flat stony *hamada* plains and salt flats (*sabkha*) with sweeping southern **barchan sand dunes** plunging into **Khor Al Adaid**.',
      landscapeOverview:
        'Rising subtly to **Qurayn Abu al Bawl (103 m)** near the southwestern desert hills, Qatar lacks permanent surface rivers, relying historically on shallow wells, seasonal *wadi* depressions, and modern coastal desalination plants beside shallow Gulf bays and coral shoals.',
      climateAndEcosystems:
        'An **arid subtropical desert climate** brings mild, pleasant winters and intensely hot summers (`45 °C+`); tidal coastal **grey mangroves** around **Al Thakira** shelter flamingos and herons, while **dugongs** graze shallow seagrass beds offshore.',
      features: [
        {
          name: 'Khor Al Adaid ("Inland Sea")',
          category: 'Coast',
          coords: [51.31, 24.64],
          metric: 'Tidal marine embayment framed by ~40-m golden sand dunes',
          summary: 'Rare natural wonder where towering wind-carved desert dunes plunge directly into salty Persian Gulf waters.',
        },
        {
          name: 'Al Zubarah Archaeological Site',
          category: 'Landmark',
          coords: [51.028, 25.978],
          metric: 'UNESCO World Heritage ~60-hectare walled 18th-century pearling port',
          summary: 'Preserved desert coastal city with coral-stone fort, merchant houses, and historic harbour ruins.',
        },
        {
          name: 'Al Thakira & Purple Island Mangroves',
          category: 'Coast',
          coords: [51.547, 25.691],
          metric: 'Tidal mangrove lagoon & Bronze Age shell-dye island',
          summary: 'Lush emerald salt-tolerant mangrove channels sheltering migratory birds, crabs, and ancient archaeological mounds.',
        },
        {
          name: 'Qurayn Abu al Bawl',
          category: 'Mountain',
          coords: [50.93, 24.94],
          metric: '103 m — Qatar’s highest natural desert mesa elevation',
          summary: 'Flat-topped desert hill rising above southern rocky plains near the Saudi border.',
        },
      ],
      majorCities: [
        { name: 'Doha', role: 'Capital, Financial Harbour & Museum Hub', coords: [51.531, 25.2854] },
        { name: 'Al Wakrah', role: 'Historic Dhow Harbour & Coastal Heritage Souq', coords: [51.6034, 25.1715] },
        { name: 'Al Khor', role: 'Northern Fishing Port & Mangrove Gateway', coords: [51.4969, 25.6804] },
        { name: 'Dukhan', role: 'Western Gulf Coast Oil Heritage Town', coords: [50.7833, 25.4278] },
      ],
      recap: [
        'Qatar is a low limestone peninsula peaking at 103 m (Qurayn Abu al Bawl) with zero permanent rivers.',
        'Khor Al Adaid ("Inland Sea") features towering desert dunes meeting a narrow tidal Gulf inlet.',
        'UNESCO-listed Al Zubarah and coastal mangroves at Al Thakira preserve ancient marine heritage.',
      ],
      krisCommentary: {
        intro: {
          expression: 'curious',
          text: "Wait—Qatar's tallest 'mountain' (**Qurayn Abu al Bawl**) reaches just **103 metres** above sea level! Compare that to Doha's skyscrapers rising **three times higher**.",
        },
        landscape: {
          expression: 'surprised',
          text: "Down at **Khor Al Adaid**, golden Sahara-style dunes slide **straight into salty blue Gulf tides**—so remote you can only reach the shore across desert sand tracks!",
        },
        climate: {
          expression: 'explaining',
          text: "Because Qatar has no rivers, **desalination plants** turning salty Persian Gulf seawater into fresh drinking water supply nearly all of Doha's tap water today.",
        },
        landmarks: {
          expression: 'happy',
          text: "Just north of Al Khor, **Al Thakira's mangroves** grow directly in briny tidal water—filtering salt through special leaves while sheltering pink flamingos each winter!",
        },
        recap: {
          expression: 'determined',
          text: "Ready for I.M. Pei's geometric museum island, singing sand dunes, and ancient purple-snail workshops in Chapter 04?",
        },
      },
    },
    didYouKnow: {
      intro:
        'Geometric museum islands, ancient sea-snail purple dye, and acoustically booming "singing" desert dunes spotlight Qatar’s blend of art and nature.',
      items: [
        {
          category: 'Architecture',
          title: 'I.M. Pei Designed Doha’s Museum of Islamic Art on a Purpose-Built Island',
          detail:
            'Pritzker Prize architect **I.M. Pei** came out of retirement at age 83 to craft Doha’s **Museum of Islamic Art** (opened **2008**)—inspired by the geometric stone fountain of Cairo’s **9th-century Ibn Tulun Mosque** and set on its own man-made island so nearby towers never crowd its silhouette.',
        },
        {
          category: 'Culture',
          title: 'Bronze Age Islanders Extracted Royal Purple Dye from Marine Snails',
          detail:
            'Over **3,000 years ago**, **Kassite-era artisans** on **Bin Ghannam (Purple Island)** crushed millions of *Thais savignyi* sea snails to brew rare purple textile dye—sun-curing shades that directly inspired modern **Qatari maroon (*Al-Adaam*)**.',
        },
        {
          category: 'Nature',
          title: 'Southern Qatar’s "Singing Sand Dunes" Hum Like Low Cellos',
          detail:
            'Near **Mesaieed** and **Khor Al Adaid**, dry, uniform quartz grains tumbling down steep crescent **barchan dunes** rub together at resonant frequencies—producing deep, audible **booming vibrations** heard across calm desert evenings.',
        },
      ],
      recap: [
        'I.M. Pei set Doha’s Museum of Islamic Art on a dedicated offshore island to frame clean desert shadows.',
        'Ancient workshops on Purple Island produced shellfish purple dye tied historically to Qatari maroon.',
        'Dry quartz dunes south of Doha create natural acoustic humming ("singing sands") when sliding.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Art islands, ancient dye vats, and dunes that literally sing—welcome to Chapter 04!",
        },
        discoveriesA: {
          expression: 'curious',
          text: "When **I.M. Pei** designed Doha's **Museum of Islamic Art**, he spent **six months** travelling across mosques in Tunisia, Spain, and Egypt looking for pure stone geometry shaped purely by desert sunlight.",
        },
        discoveriesB: {
          expression: 'surprised',
          text: "Also step inside Doha's **National Museum of Qatar** by Jean Nouvel: its interlocking cream discs imitate a delicate **desert rose crystal** formed naturally by gypsum and sand beneath salt flats!",
        },
        recap: {
          expression: 'proud',
          text: "Shukran! Qatar's 11:28 maroon banner and singing dunes are stamped in MY ATLAS!",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Earth's widest 11:28 flag, Al Zubarah pearl ports, and singing dunes—Qatar is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Al Zubarah Archaeological Site', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/list/1402', year: '2024' },
    { title: 'Qatar Flag, Geography & History', publisher: 'Encyclopaedia Britannica', url: 'https://www.britannica.com/place/Qatar', year: '2024' },
    { title: 'Museum of Islamic Art & Desert Rose Heritage', publisher: 'Qatar Museums', url: 'https://mia.org.qa/en/', year: '2024' },
  ],
};
