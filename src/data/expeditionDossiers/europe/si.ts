import type { CountryExpeditionDossier } from '../../../types/expedition';

export const SLOVENIA_DOSSIER: CountryExpeditionDossier = {
  code: 'si',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Where snowy **Julian Alps** drop past emerald **Lake Bled** into subterranean **karst** limestone caverns and a sunlit sliver of the **Adriatic Sea**, Slovenia packs extraordinary European diversity into a forest-rich alpine nation.',
    locationExplanation:
      'Situated at the meeting point of the **Alps, the Mediterranean, and the Pannonian Basin** in Southern-Central Europe, Slovenia borders Italy to the west, Austria to the north, Hungary to the northeast, Croatia to the south and east, and meets the **Adriatic Sea** along a 47-km coast.',
    nationalHighlight:
      'Home to the **Karst Plateau** (giving Earth’s geology the global term **"karst"**), **Mount Triglav (2,864 m)** depicted right on its flag, **500-year-old Idrija mercury heritage**, and **Lipica’s Lipizzaner** horses.',
    krisA1: {
      expression: 'friendly',
      text: "Živjo! Welcome to Slovenia. Look closely inside that upper-left crest—white jagged **Mount Triglav**, three golden stars, and two blue Adriatic wave lines.",
    },
    krisA2: {
      expression: 'explaining',
      text: "Check the Adriatic corner on the map: Slovenia reaches the Mediterranean through historic Venetian port towns like **Piran** and **Koper** tucked neatly between Italy and Croatia.",
    },
    krisA3: {
      expression: 'curious',
      text: "Did you know Slovenia gave the world the scientific word **karst**, or that it guards Europe's oldest known wooden wheel (~5,200 years old)? Let's explore.",
    },
  },
  chapters: {
    flag: {
      intro:
        'Adopted upon declaring independence on **25 June 1991**, Slovenia’s **1:2** horizontal white-blue-red tricolour pairs traditional Carniolan colours with a modern geometric shield designed by **Marko Pogačnik**.',
      adoptedDate: '25 June 1991 (coat of arms designed 1991 by Marko Pogačnik)',
      designerOrOrigin: 'Adapted from the 1848 Carniolan tricolour with modern 1991 Mount Triglav emblem by sculptor Marko Pogačnik',
      overview:
        'Three equal horizontal stripes in **1:2** proportion—white on top, blue in the middle, and red below—charged in the upper hoist across white and blue with a **blue shield edged in red** depicting **white three-peaked Mount Triglav**, two wavy blue lines, and **three six-pointed golden stars**.',
      symbolsAndColors: [
        {
          name: 'White, Blue & Red Horizontal Stripes',
          hex: '#005DA4',
          proportionNote: 'White (#FFFFFF), blue (#005DA4), and red (#ED1C24) equal thirds',
          officialMeaning:
            'Derived from the **1848 Duchy of Carniola** (*Kranjska*) colours echoing Slavic heritage and national unity.',
        },
        {
          name: 'Mount Triglav & Adriatic Waves',
          hex: '#FFFFFF',
          proportionNote: 'Three-peaked white silhouette above twin blue waves',
          officialMeaning:
            'Honours Slovenia’s highest summit, **Mount Triglav (2,864 m)**, and its **rivers and Adriatic coastline**.',
        },
        {
          name: 'Three Golden Six-Pointed Stars',
          hex: '#FFDD00',
          proportionNote: 'Inverted triangle of gold stars above Mount Triglav',
          officialMeaning:
            'Taken from the medieval **Counts of Celje** (*Grofje Celjski*) coat of arms, symbolising sovereign historical continuity.',
        },
      ],
      evolution: [
        {
          era: '1848–1945',
          title: 'Carniolan White–Blue–Red Tricolour',
          summary:
            'First unfurled in Ljubljana in April 1848 during the Spring of Nations using Carniola’s historic shield colours.',
          colors: ['#FFFFFF', '#005DA4', '#ED1C24'],
          layout: 'horizontal',
        },
        {
          era: '1991–Present',
          title: 'Republic of Slovenia Independence Flag',
          summary:
            'Replaced Yugoslavia’s central red star on 25 June 1991 with Marko Pogačnik’s geometric Mount Triglav and Celje star shield in the upper hoist.',
          colors: ['#FFFFFF', '#005DA4', '#ED1C24', '#FFDD00'],
          layout: 'horizontal',
        },
      ],
      recap: [
        'White-blue-red stripes trace back to Slovenia’s 1848 Carniolan national awakening.',
        'The shield depicts three-peaked Mount Triglav, rivers/sea waves, and three gold Celje stars.',
        'Adopted on 25 June 1991 upon independence from Yugoslavia.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Spot the quick way to tell **Slovenia** and **Slovakia** apart: **Slovenia's shield sits tucked right onto the white-and-blue seam** showing **three golden stars** above white **Mount Triglav** in a **1:2** wide banner.",
        },
        anatomy: {
          expression: 'curious',
          text: "Notice how sculptor **Marko Pogačnik** drew Mount Triglav and the waves cleanly like a minimalist geometric logo rather than old medieval heraldry.",
        },
        meanings: {
          expression: 'friendly',
          text: "Three gold six-pointed stars above Triglav link straight back to the powerful 14th–15th-century **Counts of Celje**.",
        },
        evolution: {
          expression: 'happy',
          text: "Local tradition says every Slovene should climb real **Mount Triglav** at least once in their lifetime—the exact mountain pictured right on the flag.",
        },
        recap: {
          expression: 'determined',
          text: "Next stop Chapter 02—early Slavic Carantania, Habsburg Carniola, 1991 independence, and European Union integration.",
        },
      },
    },
    history: {
      intro:
        'Rooted in early medieval Slavic **Carantania**—where princes took power in an ancient vernacular stone-throne ceremony—Slovenia spent centuries under **Habsburg** rule before joining **Yugoslavia (1918–1991)** and emerging peacefully as an EU and Eurozone nation.',
      ancientRoots:
        'Marsh dwellers at **Ljubljana Marshes** crafted Europe’s oldest known wooden wheel (~3200 BCE) millennia before Roman **Emona (Ljubljana)** and the 7th-century Alpine Slavic principality of **Carantania** (*Karantanija*).',
      milestones: [
        {
          period: '1550–1918',
          title: 'First Printed Slovene Books & Habsburg Enlightenment',
          summary:
            'Reformer **Primož Trubar** printed the very first books in Slovene (*Abecedarium* & *Catechismus*, **1550**), cementing national literature across centuries of Habsburg rule until **1918**.',
          keyFigure: 'Primož Trubar & poet France Prešeren',
        },
        {
          period: '1918–1991',
          title: 'Yugoslavia & Ten-Day Independence War (1991)',
          summary:
            'Joining Yugoslavia after WWI, Slovenia held a decisive independence referendum and declared sovereignty on **25 June 1991**, securing freedom after the brief **Ten-Day War** via the Brioni Agreement.',
          keyFigure: 'Milan Kučan & Jože Pučnik',
        },
        {
          period: '2004–Present',
          title: 'EU, Schengen & First Ex-Yugoslav Eurozone Nation',
          summary:
            'Joining the **European Union** and **NATO (2004)** and becoming the first former Yugoslav state to adopt the **Euro (2007)**, Slovenia built a green, high-value manufacturing and tourism economy.',
        },
      ],
      modernNation:
        'A stable parliamentary republic praised for high literacy, **60% forest cover**, **Jože Plečnik’s** Ljubljana riverfront architecture, and sustainable Alpine-Mediterranean development.',
      recap: [
        'Early medieval Carantania pioneered Slavic participatory prince-enthronement traditions.',
        'Primož Trubar printed the first Slovene books in 1550, preserving linguistic identity.',
        'Independent since 25 June 1991, Slovenia became the first former Yugoslav republic in the Eurozone (2007).',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Even Thomas Jefferson read about **Carantania's ancient Prince's Stone** ceremony, where medieval rulers swore in the local Slovene tongue to uphold justice before taking office.",
        },
        roots: {
          expression: 'surprised',
          text: "Archaeologists dredging **Ljubljana Marshes** unearthed a preserved **ash-wood wheel and axle dating back roughly 5,200 years**—Earth's oldest known wooden wheel.",
        },
        timeline: {
          expression: 'curious',
          text: "Did you notice Slovenia's national anthem (*Zdravljica*, 'A Toast') by **France Prešeren** celebrates peace and friendship among all nations rather than battle?",
        },
        modern: {
          expression: 'happy',
          text: "Architect **Jože Plečnik** reshaped central Ljubljana's Triple Bridge, riverside market colonnades, and library into a UNESCO-listed outdoor living room.",
        },
        recap: {
          expression: 'determined',
          text: "Let's explore emerald Soča rivers, Lake Bled, and underground Škocjan canyons in Chapter 03.",
        },
      },
    },
    country: {
      intro:
        'Rising from warm **Adriatic** salt pans and limestone **Karst** caves in the southwest straight up into snowy **Julian Alps** peaks—then sloping east into **Pannonian** vineyards—Slovenia compresses four major European regions into just **20,273 km²**.',
      landscapeOverview:
        'Alpine peaks crown **Triglav National Park** at **Mount Triglav (2,864 m)** beside turquoise **Lake Bled** and the glacial **Soča River**, while the porous **Kras (Karst) Plateau** hides vast underground river canyons at **Škocjan** and **Postojna** amidst **~58–60% forest cover**.',
      climateAndEcosystems:
        'Mediterranean sunshine warms coastal **Piran** while Alpine winters blanket **Kranjska Gora**; intact Dinaric beech-fir forests sustain Europe’s healthiest **brown bear**, **lynx**, and blind cave-dwelling **olm (*Proteus anguinus*)** salamanders.',
      features: [
        {
          name: 'Triglav National Park & Lake Bled',
          category: 'Mountain',
          coords: [13.836, 46.378],
          metric: 'Mount Triglav 2,864 m — Slovenia’s sole National Park',
          summary: 'Limestone Julian Alps peaks above glacier-carved Lake Bled and its iconic island church.',
        },
        {
          name: 'Škocjan & Postojna Karst Caves',
          category: 'Landmark',
          coords: [14.0, 45.664],
          metric: 'UNESCO subterranean Reka River canyon (>100 m high underground chamber)',
          summary: 'Colossal dissolved-limestone caves inside the classic Kras region that named karst geology globally.',
        },
        {
          name: 'Soča River & Piran Adriatic Coast',
          category: 'River',
          coords: [13.57, 46.23],
          metric: '138 km emerald-green Alpine river + 47 km Adriatic shoreline',
          summary: 'Limestone-filtered turquoise river rushing south from Triglav valleys toward the Adriatic.',
        },
      ],
      majorCities: [
        { name: 'Ljubljana', role: 'Ljubljanica River National Capital & Plečnik Heritage', coords: [14.5058, 46.0569] },
        { name: 'Maribor', role: 'Eastern Drava River Hub & Oldest Living Grapevine', coords: [15.6459, 46.5547] },
        { name: 'Celje', role: 'Savinja Valley Historic Princely City', coords: [15.2677, 46.2397] },
        { name: 'Koper & Piran', role: 'Adriatic Seaport & Venetian Coastal Gem', coords: [13.7301, 45.5481] },
      ],
      recap: [
        'Mount Triglav (2,864 m) rises inside the Julian Alps right beside glacial Lake Bled.',
        'Slovenia’s Kras Plateau gave Earth’s geology the global scientific term "karst" for dissolved limestone caves and sinkholes.',
        'Forests blanket nearly 60% of Slovenia, linking Alpine, Mediterranean, Dinaric, and Pannonian zones.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Imagine skiing snowy **Julian Alps** peaks in the morning and sipping seaside espresso on **Piran's Adriatic square** two hours later.",
        },
        landscape: {
          expression: 'surprised',
          text: "Walk inside UNESCO **Škocjan Caves** and you cross a narrow footbridge suspended nearly **50 metres above an underground roaring river** inside a cavern huge enough for a cathedral.",
        },
        climate: {
          expression: 'curious',
          text: "Deep inside **Postojna Cave** lives the pale blind **olm (*human fish*)**—a tiny pink cave salamander that can live nearly a century.",
        },
        landmarks: {
          expression: 'happy',
          text: "And in eastern **Maribor** grows **Stara trta**—over **400 years old**, recognised as the world's oldest still-bearing grapevine.",
        },
        recap: {
          expression: 'determined',
          text: "Explore the origin of the word 'karst', painted Carniolan beehives, and Lipizzaner horses in Chapter 04.",
        },
      },
    },
    didYouKnow: {
      intro:
        'A plateau that named a branch of geology, royal white Lipizzaner horses, and colourful folk-art beehives showcase Slovenia.',
      items: [
        {
          category: 'Geography',
          title: 'Slovenia’s *Kras* Plateau Gave Geology the Global Word "Karst"',
          detail:
            'Because 19th-century geologists first mapped disappearing rivers, sinkholes, and limestone caverns across southwestern Slovenia’s **Kras** (German *Karst*) plateau, **"karst"** became the universal scientific name for soluble-rock landscapes worldwide.',
        },
        {
          category: 'Tradition',
          title: 'Beekeeping & Painted Beehive Fronts (*Panjes*) Are Deeply Cherished Heritage',
          detail:
            'Recognised by **UNESCO (2022)**, Slovenia counts **over 11,000 beekeepers** caring for gentle native **Carniolan honeybees** (*Apis mellifera carnica*)—traditionally housed in colourful wooden beehives painted with witty folk stories (**panjske končnice**), plus **UN World Bee Day (20 May)** proposed by Slovenia.',
        },
        {
          category: 'Nature',
          title: 'The Famous Lipizzaner Stallions Originated at Lipica Stud Farm (1580)',
          detail:
            'Founded by Habsburg Archduke Charles II in **1580** inside Slovenia’s karst pastures, **Lipica Stud Farm** has bred **Lipizzaner** classical dressage horses (born dark and turning luminous white with age) for over **440 continuous years**.',
        },
      ],
      recap: [
        'Southwestern Slovenia’s Kras plateau inspired the global geological term "karst."',
        'Slovenia championed UN World Bee Day (20 May) and keeps UNESCO-listed beekeeping traditions.',
        'Lipica Stud Farm (1580) is the original birthplace of white Lipizzaner dressage horses.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Global cave geology, UNESCO beehive folk art, and 440-year-old white Lipizzaner horses—here is Chapter 04.",
        },
        discoveriesA: {
          expression: 'curious',
          text: "Every **20 May**, the UN celebrates **World Bee Day** worldwide on the birthday of **Anton Janša (1734–1773)**, Slovenia's pioneering royal beekeeping teacher.",
        },
        discoveriesB: {
          expression: 'happy',
          text: "And next time you read about 'karst towers' in Vietnam or China, remember that exact word started in **Slovenia's Kras**.",
        },
        recap: {
          expression: 'proud',
          text: "Hvala! Slovenia is stamped cleanly in MY ATLAS.",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Mount Triglav, Škocjan’s karst canyon, and Lipica’s white stallions—Slovenia is stamped in MY ATLAS.",
  },
  sources: [
    { title: 'Škocjan Caves, Idrija Mercury Heritage, Works of Jože Plečnik & Beekeeping', publisher: 'UNESCO World Heritage & ICH', url: 'https://whc.unesco.org/en/statesparties/si', year: '2024' },
    { title: 'Official Portal of Slovenia — Flag, Coat of Arms & Geography', publisher: 'Government of the Republic of Slovenia (gov.si)', url: 'https://www.gov.si/en/', year: '2023' },
    { title: 'Slovenia Country Profile & Forest Cover', publisher: 'Statistical Office of Slovenia / World Bank', url: 'https://data.worldbank.org/country/slovenia', year: '2023' },
  ],
};
