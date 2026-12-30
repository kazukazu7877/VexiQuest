import type { CountryExpeditionDossier } from '../../../types/expedition';

export const EL_SALVADOR_DOSSIER: CountryExpeditionDossier = {
  code: 'sv',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Though the smallest country on the American mainland, El Salvador packs more than twenty volcanoes, crater lakes, Pacific surf breaks, and a buried Maya village into a dramatic tropical corridor.',
    locationExplanation:
      'Tucked along the Pacific coast of Central America between Guatemala and Honduras—and sharing the Gulf of Fonseca with Nicaragua—El Salvador is the only Central American country without a Caribbean coastline.',
    nationalHighlight:
      'Known as the **Land of Volcanoes**, famed for **Joya de Cerén** ("Pompeii of the Americas" UNESCO site), **Santa Ana Volcano** and **Lake Coatepeque**, and golden **pupusas**.',
    krisA1: {
      expression: 'friendly',
      text: "Welcome to El Salvador! Look at those cobalt blue and white stripes echoing the 1823 Central American Federation—with five volcanoes and a rainbow inside the golden Phrygian-cap emblem.",
    },
    krisA2: {
      expression: 'explaining',
      text: "Notice El Salvador's compact Pacific perch: bordered by Guatemala and Honduras, it faces the open Pacific Ocean along a volcanic coastal chain.",
    },
    krisA3: {
      expression: 'curious',
      text: "A 6th-century Maya village frozen in volcanic ash, sizzling corn pupusas, and world-class Pacific waves—ready for Chapter 01?",
    },
  },
  chapters: {
    flag: {
      intro:
        'Adopted on **17 May 1912** (restoring the **1823** United Provinces of Central America triband), El Salvador’s wide ~9:16 (`189:335`) flag features blue and white stripes framing a rich **coat of arms** filled with volcanic and independence symbolism.',
      adoptedDate: '17 May 1912 (originally inspired by 1823 Central American Federation)',
      designerOrOrigin: 'Rafael Barraza Rodríguez (1912 coat of arms; 1823 triband)',
      overview:
        'Three equal horizontal stripes of cobalt blue, white, and cobalt blue, with the golden-rayed coat of arms centred on the white stripe (five volcanoes between two oceans, a Phrygian cap, rainbow, and *15 de septiembre de 1821*).',
      symbolsAndColors: [
        {
          name: 'Cobalt Blue Outer Stripes',
          hex: '#0047AB',
          proportionNote: 'Top and bottom horizontal thirds',
          officialMeaning:
            'Represents the two oceans bordering Central America (Pacific and Atlantic/Caribbean) as well as El Salvador’s clear tropical sky.',
        },
        {
          name: 'Central White Stripe',
          hex: '#FFFFFF',
          proportionNote: 'Middle horizontal third',
          officialMeaning:
            'Symbolises peace, concord, and the land bridge of Central America between the two oceans.',
        },
        {
          name: 'Coat of Arms (Five Volcanoes & Phrygian Cap)',
          hex: '#FCD116',
          proportionNote: 'Centred triangle emblem with laurel wreath and flags',
          officialMeaning:
            'Five green volcanoes rising from blue seas represent the five original Central American Federation states; a red **Phrygian cap** on a golden staff marks liberty; golden rays and *"15 de septiembre de 1821"* commemorate independence; a rainbow symbolises peace.',
        },
      ],
      emblemNote:
        'El Salvador’s official flag ratio (**189:335**, roughly **9:16**) is unusually elongated—one of the widest national flag proportions in the world.',
      evolution: [
        {
          era: '1823–1839',
          title: 'United Provinces of Central America Blue–White–Blue',
          summary:
            'Adopted after independence from Spain and Mexico, establishing the blue-white-blue horizontal pattern shared across Central America.',
          colors: ['#0047AB', '#FFFFFF'],
          layout: 'horizontal',
        },
        {
          era: '1865–1912',
          title: 'Stars-and-Stripes Era Flag',
          summary:
            'For nearly five decades, El Salvador flew a blue-and-white striped banner with white stars in a red canton.',
          colors: ['#0047AB', '#FFFFFF', '#CE1126'],
          layout: 'canton',
        },
        {
          era: '1912–Present',
          title: 'Restored National Flag of El Salvador',
          summary:
            'Returned in 1912 to the classic Central American blue-white-blue triband with Rafael Barraza Rodríguez’s triangle coat of arms.',
          colors: ['#0047AB', '#FFFFFF', '#FCD116'],
          layout: 'horizontal',
        },
      ],
      recap: [
        'Adopted on 17 May 1912, reviving the 1823 Central American blue-white-blue triband.',
        'Five volcanoes inside the emblem represent the five founding Central American republics.',
        'The Phrygian cap, rainbow, and 15 September 1821 date celebrate liberty and independence.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Notice why El Salvador, Honduras, Guatemala, and Nicaragua all share blue-and-white stripes: they once united as the Federal Republic of Central America!",
        },
        anatomy: {
          expression: 'curious',
          text: "Look inside that golden triangle: five volcanoes, two oceans, a bright rainbow, a red liberty cap, and even five tiny draped flags behind the shield.",
        },
        meanings: {
          expression: 'explaining',
          text: "That little red cap—called a Phrygian cap—has served as an international symbol of freedom from tyranny since Roman and French Revolutionary times.",
        },
        evolution: {
          expression: 'surprised',
          text: "Fun twist: between 1865 and 1912, El Salvador actually used a red-canton stars-and-stripes design before returning proudly to this 1823 heritage!",
        },
        recap: {
          expression: 'determined',
          text: "Now let's uncover Pipil Cuzcatlán, 1821 independence, and modern El Salvador in Chapter 02.",
        },
      },
    },
    history: {
      intro:
        'From **Maya** and **Pipil (Nahua)** farming towns in **Cuzcatlán** to Spanish colonial indigo estates, **1821** independence, and **1992** peace accords, El Salvador’s story is one of resilience and cultural pride.',
      ancientRoots:
        'Before Spanish arrival in 1524, Maya communities built ceremonial centres at **Tazumal** and **San Andrés**, while the Nahuat-speaking **Pipil** people established the kingdom of **Cuzcatlán** ("Land of Precious Jewels").',
      milestones: [
        {
          period: '1821–1838',
          title: 'Independence & Central American Federation',
          summary:
            'After priest **José Matías Delgado** sparked early 1811 independence calls, Central America declared independence from Spain on **15 September 1821**; El Salvador later became a standalone republic when the federation dissolved.',
          keyFigure: 'José Matías Delgado',
        },
        {
          period: '1880s–1970s',
          title: 'Coffee Republic & Social Tensions',
          summary:
            'Replacing indigo, **coffee** exports transformed the highland economy, though deep land inequality fuelled political unrest and repression across the 20th century.',
        },
        {
          period: '1980–1992 & Present',
          title: 'Civil War, 1992 Chapultepec Peace Accords & Modern Era',
          summary:
            'A devastating 12-year civil war ended with the **1992 Chapultepec Peace Accords**; in recent decades, remittances, digital services, surfing tourism, and dramatic security shifts have reshaped daily life.',
        },
      ],
      modernNation:
        'Today El Salvador—the most densely populated mainland country in the Americas—focuses on coastal tourism ("Surf City"), renewable geothermal power, coffee, and diaspora-linked commerce.',
      recap: [
        'Indigenous Pipil people named the region Cuzcatlán ("Land of Precious Jewels").',
        'Central America declared independence from Spain on 15 September 1821.',
        'The 1992 Chapultepec Peace Accords ended El Salvador’s civil war and restored democratic elections.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Even today, Salvadorans affectionately call their homeland *Cuzcatlán*—honouring the Pipil name meaning 'Land of Precious Jewels.'",
        },
        roots: {
          expression: 'curious',
          text: "Before coffee took over the hills, El Salvador was famous across Europe for *añil*—deep blue natural indigo dye harvested from tropical plants!",
        },
        timeline: {
          expression: 'explaining',
          text: "Father José Matías Delgado rang the church bells of La Merced in San Salvador in 1811, earning his title as Father of the Salvadoran Homeland.",
        },
        modern: {
          expression: 'happy',
          text: "Salvadoran geothermal plants tap underground volcanic steam to generate roughly a quarter of the nation's electricity cleanly!",
        },
        recap: {
          expression: 'determined',
          text: "Let's explore smoking craters, emerald caldera lakes, and Pacific surf in Chapter 03.",
        },
      },
    },
    country: {
      intro:
        'Though compact at **21,041 km²**, El Salvador’s landscape is dramatically sculpted by the **Central American Volcanic Arc**, packing over **20 volcanoes** and vivid crater lakes into narrow highland valleys.',
      landscapeOverview:
        'Two parallel mountain chains—the northern **Sierra Madre** and the southern active **Volcanic Axis**—frame a fertile central plateau drained by the **Lempa River**. Iconic cones include **Santa Ana (Ilamatepec, 2,381 m)**, **Izalco** ("Lighthouse of the Pacific"), and **San Salvador**, alongside caldera lakes **Coatepeque** and **Ilopango**.',
      climateAndEcosystems:
        'Warm tropical lowlands along the **Pacific Ocean** (famed for black volcanic sand and steady point-break waves) rise into cool pine-and-oak cloud forests like **Montecristo** where quetzals and orchids thrive.',
      features: [
        {
          name: 'Santa Ana Volcano (Ilamatepec) & Lake Coatepeque',
          category: 'Mountain',
          coords: [-89.6300, 13.8533],
          metric: '2,381 m active volcano & turquoise caldera lake',
          summary: 'El Salvador’s highest active volcano, holding a steaming emerald crater lake above dramatic Lake Coatepeque.',
        },
        {
          name: 'Joya de Cerén Archaeological Site',
          category: 'Landmark',
          coords: [-89.3561, 13.8278],
          metric: 'UNESCO ~600 CE ash-preserved Maya village',
          summary: 'Everyday Maya farmhouses, kitchens, and gardens preserved intact beneath Loma Caldera volcanic ash.',
        },
        {
          name: 'Lake Ilopango',
          category: 'Lake',
          coords: [-89.0500, 13.6667],
          metric: '72 km² volcanic caldera lake east of San Salvador',
          summary: 'Vast collapsed super-volcano crater lake ringed by steep forested rims.',
        },
      ],
      majorCities: [
        { name: 'San Salvador', role: 'National Capital beneath San Salvador Volcano', coords: [-89.2182, 13.6929] },
        { name: 'Santa Ana', role: 'Western Coffee & Cultural Centre', coords: [-89.5597, 13.9942] },
        { name: 'San Miguel', role: 'Eastern Commercial Hub near Chaparrastique Volcano', coords: [-88.1775, 13.4833] },
      ],
      recap: [
        'Smallest country on the American mainland, yet home to over 20 volcanoes.',
        'Santa Ana (2,381 m) overlooks emerald crater lakes and caldera Lake Coatepeque.',
        'San Salvador sits in a highland valley beside the Lempa River basin and Pacific surf coast.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "From Pacific black-sand beaches to cool 2,300-metre volcano rims takes barely an hour's drive across compact El Salvador!",
        },
        landscape: {
          expression: 'surprised',
          text: "For nearly 200 years after 1770, Izalco Volcano erupted so steadily at night that sailors called it the 'Lighthouse of the Pacific'!",
        },
        climate: {
          expression: 'curious',
          text: "Warm Pacific swells hitting El Salvador's rocky points near El Tunco and Punta Roca create year-round surfing waves.",
        },
        landmarks: {
          expression: 'happy',
          text: "Lake Coatepeque even shifts colour occasionally from deep blue to bright turquoise due to natural volcanic minerals and algae!",
        },
        recap: {
          expression: 'proud',
          text: "Now let's wrap up in Chapter 04 with Joya de Cerén, pupusas, and Pacific surf heritage.",
        },
      },
    },
    didYouKnow: {
      intro:
        'An ash-buried Maya farming village, beloved stuffed corn tortillas, and world-class Pacific waves celebrate El Salvador.',
      items: [
        {
          category: 'Architecture',
          title: 'Joya de Cerén Is the "Pompeii of the Americas"',
          detail:
            'Around **600 CE**, a sudden eruption of Loma Caldera buried **Joya de Cerén** under protective volcanic ash—preserving ordinary Maya adobe homes, sweatbaths (*temazcal*), stored beans, and maize furrows with zero royal palaces, earning **UNESCO World Heritage** status.',
        },
        {
          category: 'Food',
          title: 'Pupusas Are the National Dish—Even With Their Own Holiday',
          detail:
            'Thick handmade corn-masa (or rice-flour) griddled cakes stuffed with *quesillo* cheese, refried beans, *chicharrón*, or *loroco* flower buds, **pupusas** are served with tangy *curtido* cabbage slaw and celebrated every second Sunday of November on **National Pupusa Day**.',
        },
        {
          category: 'Geography',
          title: 'The Smallest Mainland American Country—Yet a Geothermal & Surf Standout',
          detail:
            'At **21,041 km²**, El Salvador is the smallest nation on the American mainland, yet its volcanic heat generates substantial clean geothermal electricity while its 300-km Pacific coast hosts international surfing championships.',
        },
      ],
      recap: [
        'Joya de Cerén (UNESCO) preserves everyday 6th-century Maya life under volcanic ash.',
        'Stuffed corn pupusas with curtido slaw are El Salvador’s iconic national dish.',
        'El Salvador is the smallest mainland American country yet harnesses major volcanic geothermal power.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Ash-preserved Maya kitchens, cheesy griddled pupusas, and volcanic power—Chapter 04 is packed.",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Unlike Pompeii, archaeologists found NO human remains at Joya de Cerén—villagers heard the rumbling volcano and escaped in time, leaving dinner pots still sitting on hearths!",
        },
        discoveriesB: {
          expression: 'happy',
          text: "And if you ever try pupusas, remember the classic Salvadoran rule: eat them piping hot with your hands, piled high with crunchy curtido!",
        },
        recap: {
          expression: 'proud',
          text: "El Salvador is stamped in MY ATLAS! Ready to fly back east to the Spice Island of Grenada?",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Five-volcano emblem, Joya de Cerén, and sizzling pupusas—El Salvador is stamped in MY ATLAS!",
  },
  sources: [
    {
      title: 'Joya de Cerén Archaeological Site',
      publisher: 'UNESCO World Heritage Centre',
      url: 'https://whc.unesco.org/en/list/675',
      year: '2024',
    },
    {
      title: 'El Salvador — National Symbols & History',
      publisher: 'Ministerio de Cultura de El Salvador',
      url: 'https://www.cultura.gob.sv',
      year: '2024',
    },
    {
      title: 'El Salvador Country Profile & Development Data',
      publisher: 'World Bank',
      url: 'https://www.worldbank.org/en/country/elsalvador',
      year: '2023',
    },
  ],
};
