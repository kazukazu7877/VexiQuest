import type { CountryExpeditionDossier } from '../../../types/expedition';

export const ARMENIA_DOSSIER: CountryExpeditionDossier = {
  code: 'am',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Carved out of dramatic volcanic basalt gorges and pink tuff stone in the **South Caucasus**, Armenia guards the world’s first Christian state churches, its own **38-letter alphabet** created in 405 CE, and high-altitude **Lake Sevan**.',
    locationExplanation:
      'A landlocked mountainous republic in the **South Caucasus** (Western Asia), Armenia borders Georgia to the north, Azerbaijan to the east, Iran to the south, and Türkiye to the west.',
    nationalHighlight:
      'Founded in **782 BCE** as Urartian **Erebuni**, **Yerevan’s** rose-tinted tuff avenues, fourth-century **Echmiadzin Cathedral**, cliff-carved **Geghard Monastery**, and the **5,500-year-old Areni-1** leather shoe showcase Armenia.',
    krisA1: {
      expression: 'friendly',
      text: "Barev! Welcome to Armenia. Notice that distinctive warm golden-apricot band along the bottom of its 1:2 horizontal tricolour—Armenians lovingly call that hue *tsiranaguyn*, meaning apricot-coloured.",
    },
    krisA2: {
      expression: 'explaining',
      text: "Look at Armenia nestled across the rugged **Lesser Caucasus** mountains—right at the crossroads between the Black Sea and Caspian basins.",
    },
    krisA3: {
      expression: 'curious',
      text: "From a unique alphabet invented in 405 CE to the oldest leather shoe ever found in a limestone cave, let's dive into Armenia.",
    },
  },
  chapters: {
    flag: {
      intro:
        'Adopted originally on **19 April 1918** by the First Republic of Armenia and restored on **24 August 1990**, Armenia’s **1:2** horizontal tricolour stacks deep **red, blue, and apricot-orange** stripes.',
      adoptedDate: '24 August 1990 (originally adopted 19 April 1918)',
      designerOrOrigin: 'Adopted by the 1918 Armenian parliament with colour roots inspired by medieval Rubenid and Lusignan banners',
      overview:
        'Three equal horizontal stripes in 1:2 proportion: crimson red at the top, bright royal blue across the middle, and warm apricot-orange along the bottom.',
      symbolsAndColors: [
        {
          name: 'Crimson Red Top Stripe',
          hex: '#D90012',
          proportionNote: 'Top one-third horizontal band',
          officialMeaning:
            'Symbolises the **Armenian Highland**, the people’s enduring struggle for survival, Christian faith, and national independence.',
        },
        {
          name: 'Royal Blue Middle Stripe',
          hex: '#0033A0',
          proportionNote: 'Middle one-third horizontal band',
          officialMeaning:
            'Expresses the will of the Armenian people to live in peace beneath clear skies.',
        },
        {
          name: 'Apricot-Orange Bottom Stripe',
          hex: '#F2A800',
          proportionNote: 'Bottom one-third horizontal band',
          officialMeaning:
            'Celebrates the creative talent, industrious spirit, and warm golden **apricots** (*Prunus armeniaca*) of Armenia’s valleys.',
        },
      ],
      evolution: [
        {
          era: '1918–1920',
          title: 'First Republic Tricolour',
          summary:
            'As the First Republic of Armenia emerged in 1918, lawmakers selected red, blue, and apricot-orange to unite historical highland heritage with modern sovereignty.',
          colors: ['#D90012', '#0033A0', '#F2A800'],
          layout: 'horizontal',
        },
        {
          era: '1952–1990 (Soviet Era)',
          title: 'Armenian SSR Hammer-and-Sickle Banner',
          summary:
            'Under Soviet rule, the tricolour was replaced by a red flag crossed with a central blue horizontal band and gold hammer, sickle, and star at the canton.',
          colors: ['#D90012', '#0033A0', '#F2A800'],
          layout: 'canton',
        },
        {
          era: '1990–Present',
          title: 'Restored National Tricolour',
          summary:
            'On 24 August 1990, Armenia’s Supreme Council restored the 1918 tricolour verbatim ahead of full post-Soviet independence in 1991.',
          colors: ['#D90012', '#0033A0', '#F2A800'],
          layout: 'horizontal',
        },
      ],
      recap: [
        'Armenia’s 1:2 horizontal tricolour features red, blue, and distinctive apricot-orange (*tsiranaguyn*).',
        'Red recalls the Armenian Highland and resilience; blue signifies peaceful skies; orange honours creativity and harvest.',
        'First adopted in 1918, the flag was restored intact in August 1990.',
      ],
      krisCommentary: {
        intro: {
          expression: 'curious',
          text: "No other national flag shares Armenia's exact **crimson, royal blue, and golden-apricot** trio—so once you learn that warm bottom stripe, you can spot it across any stadium.",
        },
        anatomy: {
          expression: 'explaining',
          text: "Watch the width: Armenia uses a sleek **1:2** ratio—noticeably longer horizontally than standard 2:3 tricolours.",
        },
        meanings: {
          expression: 'happy',
          text: "Even the botanical Latin name for the apricot—*Prunus armeniaca*—honours Armenia, where fragrant orange orchards have thrived since antiquity.",
        },
        evolution: {
          expression: 'surprised',
          text: "The 1918 lawmakers originally debated rainbow-like medieval colours before historian Stepan Malkhasyants championed this bold three-band composition that returned unchanged in 1990.",
        },
        recap: {
          expression: 'determined',
          text: "Tricolour mastered. Next stop Chapter 02—2,800-year-old Erebuni, a pioneering 301 CE milestone, and an alphabet carved straight into stone.",
        },
      },
    },
    history: {
      intro:
        'From the Bronze Age **Kingdom of Urartu**—which built **Erebuni** (modern Yerevan) in **782 BCE**—to adopting Christianity as a state religion in **301 CE** and inventing a 38-letter alphabet in **405 CE**, Armenia preserves one of Eurasia’s oldest continuous cultures.',
      ancientRoots:
        'Ancient Urartian kings irrigated the Ararat Plain with stone canals and raised basalt fortresses nearly thirty years before Rome’s legendary founding. Later, **Tigranes the Great** expanded an empire stretching from the Caspian to the Mediterranean.',
      milestones: [
        {
          period: '301 CE & 405 CE',
          title: 'First Christian State & Mesrop Mashtots’ Alphabet',
          summary:
            'Under King Tiridates III and Saint Gregory the Illuminator in **301 CE**, Armenia became the **first nation in history to adopt Christianity** as its official religion; a century later, scholar **Mesrop Mashtots** crafted the **38-letter Armenian alphabet** (405 CE), sparking a golden age of literature.',
          keyFigure: 'Mesrop Mashtots & King Tiridates III',
        },
        {
          period: '1915–1920',
          title: 'Catastrophe, First Republic & Soviet Incorporation',
          summary:
            'Following the tragic 1915 Armenian Genocide in the Ottoman Empire, survivors rallied in the Caucasus to declare the **First Republic of Armenia** in **1918** before Soviet forces absorbed the territory in 1920.',
        },
        {
          period: '1991–Present',
          title: 'Independent Republic & Tech-Driven Renewal',
          summary:
            'Declaring independence from the USSR on **21 September 1991**, modern Armenia combines vibrant diaspora ties, chess education, and a booming Yerevan software-engineering sector while navigating regional security challenges in the South Caucasus.',
        },
      ],
      modernNation:
        'A parliamentary republic blending UNESCO-protected medieval monasteries, thriving wine and brandy craftsmanship, and forward-looking STEM academies like **TUMO** in Yerevan.',
      recap: [
        'Urartian King Argishti I founded **Erebuni** (modern Yerevan) in **782 BCE**.',
        'Armenia adopted Christianity in **301 CE** and unveiled its own **38-letter alphabet** in **405 CE**.',
        'Restored as an independent republic in **1991**, modern Armenia bridges deep highland heritage with software innovation.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Carved into a basalt stele at Erebuni Fortress in **782 BCE**, King Argishti I literally left Yerevan's cuneiform 'birth certificate'—making Armenia's capital older than Rome.",
        },
        roots: {
          expression: 'curious',
          text: "Walk into Yerevan's **Matenadaran** manuscript library and you'll see over 17,000 medieval vellum books written in **Mesrop Mashtots' 405 CE alphabet**—still used verbatim on every street sign today.",
        },
        timeline: {
          expression: 'happy',
          text: "Notice how Armenia's medieval stone churches—like **Echmiadzin** and **Geghard**—pioneered central conical domes and intricate carved *khachkar* cross-stones centuries before Gothic cathedrals.",
        },
        modern: {
          expression: 'surprised',
          text: "Did you know **chess** is a mandatory primary-school subject across Armenia? The tiny nation of three million consistently ranks among global chess superpowers.",
        },
        recap: {
          expression: 'determined',
          text: "History logged. Let's climb extinct volcanic domes and explore emerald Lake Sevan in Chapter 03.",
        },
      },
    },
    country: {
      intro:
        'Perched atop the rugged **Armenian Highland**, nearly 90% of Armenia lies above **1,000 metres**, sculptured by extinct volcanoes, basalt canyon rivers, and the high-mountain basin of **Lake Sevan**.',
      landscapeOverview:
        'Four-peaked extinct shield volcano **Mount Aragats (4,090 m)** crowns northern Armenia, looking south across the fertile **Ararat Plain** toward snow-capped **Mount Ararat** just across the Turkish border. Eastward, deep valleys shelter **Dilijan’s** beech forests and **Syunik’s** dramatic cliff gorges.',
      climateAndEcosystems:
        'Sunny continental summers contrast with crisp snowy highland winters. Rich volcanic soils nurture ancient grape varieties, pomegranates, and apricots, while alpine meadows host **bezoar goats**, golden eagles, and rare **Caucasian leopards**.',
      features: [
        {
          name: 'Lake Sevan',
          category: 'Lake',
          coords: [45.3500, 40.3500],
          metric: '~1,900 m elevation; ~1,240 km² surface area',
          summary: 'One of the world’s largest high-altitude freshwater lakes, crowned by medieval Sevanavank peninsula chapels.',
        },
        {
          name: 'Mount Aragats',
          category: 'Mountain',
          coords: [44.1944, 40.5233],
          metric: '4,090 m — Armenia’s highest peak',
          summary: 'Ancient four-summit volcanic massif cradling alpine Lake Kari and medieval Amberd Fortress.',
        },
        {
          name: 'Geghard Monastery & Upper Azat Valley',
          category: 'Landmark',
          coords: [44.8186, 40.1404],
          metric: 'UNESCO fourth–thirteenth-century rock-cut sanctuary',
          summary: 'Acoustically extraordinary medieval chambers hollowed directly into sheer basalt canyon cliffs.',
        },
      ],
      majorCities: [
        { name: 'Yerevan', role: '"Pink City" Capital Built of Volcanic Tuff', coords: [44.5152, 40.1872] },
        { name: 'Gyumri', role: 'Historic Northwestern Arts & Crafts Hub', coords: [43.8475, 40.7894] },
        { name: 'Vanadzor', role: 'Lori Mountain Gorge Industrial & Forest City', coords: [44.4883, 40.8128] },
        { name: 'Goris', role: 'Southern Syunik Valley & Tatev Gateway', coords: [46.3386, 39.5111] },
      ],
      recap: [
        'Armenia is a highland nation averaging over 1,800 metres in elevation, crowned by **Mount Aragats (4,090 m)**.',
        '**Lake Sevan** sits nearly 1,900 metres above sea level as the Caucasus’s largest alpine freshwater lake.',
        'Volcanic basalt gorges and pink tuff rock shape landmarks from Yerevan’s avenues to rock-hewn **Geghard**.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "On a clear morning in **Yerevan**, look southwest across the Ararat Plain—twin snow peaks of **Mount Ararat** rise majestically just across the river valley, framing the whole skyline.",
        },
        landscape: {
          expression: 'surprised',
          text: "Stand inside the upper rock-cut chapel at **Geghard Monastery** and whisper a single note—the solid basalt dome echoes cleanly for nearly forty seconds.",
        },
        climate: {
          expression: 'curious',
          text: "Because **Lake Sevan** sits 1,900 metres high, cool summer breezes off the cobalt water make its beaches a beloved mountain escape from Yerevan's warm July sunshine.",
        },
        landmarks: {
          expression: 'happy',
          text: "Down south near Goris, the **Wings of Tatev** aerial tramway glides **5.7 km** right across the deep Vorotan Gorge—holding the Guinness record for longest non-stop reversible cable car.",
        },
        recap: {
          expression: 'determined',
          text: "Highland tour complete. Wait until you see a 5,500-year-old laced shoe and Yerevan's pink stone buildings in Chapter 04.",
        },
      },
    },
    didYouKnow: {
      intro:
        'A **5,500-year-old leather shoe** preserved in cave sheep dung, rose-pink volcanic **Yerevan** architecture, and UNESCO-listed **lavash** flatbread highlight Armenia.',
      items: [
        {
          category: 'Culture',
          title: 'The World’s Oldest Known Leather Shoe Came from Areni-1 Cave',
          detail:
            'Excavated in **2008** inside southern Armenia’s cool, dry **Areni-1 Cave**—right alongside a **6,100-year-old** winemaking press—the laced single-piece cowhide moccasin dates to roughly **3500 BCE**, making it older than Egypt’s Great Pyramids.',
        },
        {
          category: 'Architecture',
          title: 'Yerevan Is Known as the "Pink City" Thanks to Volcanic Tuff Stone',
          detail:
            'Architect **Alexander Tamanian’s** 1920s master plan dressed Yerevan’s boulevards and **Republic Square** in locally quarried **rose, apricot, and ochre volcanic tuff**—a porous, easy-to-carve stone that glows warm coral-pink at sunset.',
        },
        {
          category: 'Food',
          title: 'Paper-Thin *Lavash* Flatbread & *Duduk* Apricot-Wood Flutes Are UNESCO Heritage',
          detail:
            'Baked by slapping stretched dough onto blazing clay *tonir* oven walls in seconds, soft **lavash** bread—alongside the hauntingly warm sound of the **duduk** woodwind carved from aged **apricot wood**—is inscribed on UNESCO’s Intangible Cultural Heritage list.',
        },
      ],
      recap: [
        'Southern Armenia’s **Areni-1 Cave** preserved a 5,500-year-old laced leather shoe and ancient winery.',
        'Yerevan glows coral-pink at dusk because its grand civic buildings use volcanic **tuff** stone.',
        'Armenian **lavash** bread and the apricot-wood **duduk** flute hold UNESCO cultural heritage honours.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Ancient Bronze Age sneakers, glowing rose-stone plazas, and musical flutes carved from apricot trees—Chapter 04 has plenty to surprise you.",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "That **3500 BCE Areni-1 shoe** even came stuffed carefully with dry grass to hold its shape—like an ancient Chalcolithic shoe-tree—and sits today right inside Yerevan's History Museum.",
        },
        discoveriesB: {
          expression: 'happy',
          text: "And next time you hear a film soundtrack featuring a soulful, smoky reed instrument, listen closely—it's often Armenia's **duduk**, crafted exclusively from seasoned apricot-tree wood.",
        },
        recap: {
          expression: 'proud',
          text: "Shnorhakalutyun! Armenia is stamped in MY ATLAS. Shall we cross east over the Caucasus valleys to Azerbaijan next?",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Pink volcanic Yerevan, 405 CE letters, and 5,500-year-old cave shoes—Armenia is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Monasteries of Haghpat and Sanahin, Geghard & Lavash Heritage', publisher: 'UNESCO World Heritage & ICH', url: 'https://whc.unesco.org/en/statesparties/am', year: '2024' },
    { title: 'First Direct Evidence of Chalcolithic Footwear (Areni-1 Shoe)', publisher: 'PLOS ONE / National Geographic', url: 'https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0010984', year: '2010' },
    { title: 'Armenia Country Profile & National Flag Symbols', publisher: 'Encyclopaedia Britannica', url: 'https://www.britannica.com/place/Armenia', year: '2024' },
  ],
};
