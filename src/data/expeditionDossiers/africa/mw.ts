import type { CountryExpeditionDossier } from '../../../types/expedition';

export const MALAWI_DOSSIER: CountryExpeditionDossier = {
  code: 'mw',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Affectionately called the "Warm Heart of Africa," Malawi stretches along a colossal Rift Valley freshwater sea teeming with more endemic fish species than any other lake on Earth.',
    locationExplanation:
      'A slender landlocked nation along southern Africa’s East African Rift, Malawi borders Tanzania to the north and northeast, Zambia to the west, and Mozambique wrapped around its southern and eastern flanks.',
    nationalHighlight:
      'UNESCO-listed **Lake Malawi**, soaring **Mulanje Massif** peaks, and the iconic **rising crimson sun** flag define Malawi.',
    krisA1: {
      expression: 'friendly',
      text: "Moni! Welcome to Malawi! Spot that glowing 31-ray crimson sun rising cleanly from the horizon across black, red, and emerald green stripes!",
    },
    krisA2: {
      expression: 'explaining',
      text: "Trace Malawi's eastern border down the map—nearly one-fifth of the entire country's surface is sparkling crystal-clear Lake Malawi.",
    },
    krisA3: {
      expression: 'curious',
      text: "Wait until you discover a flag controversy that lasted just two years and a lake holding over 700 rainbow-hued cichlid species—ready?",
    },
  },
  chapters: {
    flag: {
      intro:
        'Adopted upon independence on **6 July 1964**—and restored on **28 May 2012** after a brief two-year change—Malawi’s 2:3 tricolour displays a 31-ray rising red sun against its black upper stripe.',
      adoptedDate: '6 July 1964 (restored 28 May 2012)',
      designerOrOrigin: 'Adopted at independence (1964) from the Malawi Congress Party (MCP) flag with the added rising sun',
      overview:
        'Three equal horizontal stripes in 2:3 ratio—black above, red in the middle, and green at the bottom—with a crimson **31-ray rising sun** resting directly upon the dividing line inside the black band.',
      symbolsAndColors: [
        {
          name: 'Rising Red Sun (31 Rays)',
          hex: '#CE1126',
          proportionNote: 'Centred in top black stripe along red seam',
          officialMeaning:
            'Symbolises the dawn of hope and freedom for the African continent—echoing the literal meaning of *Malawi* ("flames" or "rising sun rays on water").',
        },
        {
          name: 'Top Black Band',
          hex: '#000000',
          proportionNote: 'Top horizontal third',
          officialMeaning:
            'Represents the indigenous peoples of the African continent.',
        },
        {
          name: 'Middle Red Band',
          hex: '#CE1126',
          proportionNote: 'Centre horizontal third',
          officialMeaning:
            'Honours the blood shed by martyrs during the struggle for African freedom.',
        },
        {
          name: 'Bottom Green Band',
          hex: '#339E35',
          proportionNote: 'Bottom horizontal third',
          officialMeaning:
            'Celebrates Malawi’s ever-green hills, tea estates, and fertile agricultural valleys.',
        },
      ],
      evolution: [
        {
          era: '1964–2010',
          title: 'Original Independence Rising Sun Flag',
          summary:
            'Unfurled on 6 July 1964 when Nyasaland became independent Malawi, setting a 31-ray rising red sun onto black, red, and green bands.',
          colors: ['#000000', '#CE1126', '#339E35'],
          layout: 'horizontal',
        },
        {
          era: '2010–2012',
          title: 'Full White Sun Flag ("Bingu Flag")',
          summary:
            'Briefly adopted in July 2010 with stripes reordered red-black-green and a full central white sun; widely unpopular and repealed in May 2012.',
          colors: ['#CE1126', '#000000', '#339E35', '#FFFFFF'],
          layout: 'horizontal',
        },
        {
          era: '2012–Present',
          title: 'Restored 1964 Rising Sun Flag',
          summary:
            'Parliament voted overwhelmingly in May 2012 to restore the beloved 1964 independence flag and its rising crimson sun.',
          colors: ['#000000', '#CE1126', '#339E35'],
          layout: 'horizontal',
        },
      ],
      recap: [
        'Adopted on 6 July 1964 and restored in May 2012 after a short 2010–2012 full-white-sun version.',
        'The 31-ray rising crimson sun symbolises Africa’s dawn of freedom and the name "Malawi" (flames/sunlight).',
        'Black, red, and green honour Africa’s people, freedom sacrifices, and verdant nature.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Count every single ray bursting from that crimson half-disc: **31 sharp rays** rising cleanly out of the red band across midnight black.",
        },
        anatomy: {
          expression: 'curious',
          text: "Notice how the sun's rays stop neatly right above the seam—echoing the **flaming shimmer** of sunrise over Lake Malawi.",
        },
        meanings: {
          expression: 'happy',
          text: "Even the name **Malawi** traces back to the ancient **Maravi** word for blazing firelight or glittering sunbeams dancing on lake water!",
        },
        evolution: {
          expression: 'surprised',
          text: "In 2010, officials swapped the stripes and put a full white sun in the middle—yet public affection for the **1964 rising sun** stayed so strong that parliament brought the original back in 2012!",
        },
        recap: {
          expression: 'determined',
          text: "Next stop Chapter 02—step into the ancient Maravi Confederacy, John Chilembwe's 1915 stand, and modern democracy.",
        },
      },
    },
    history: {
      intro:
        'Home to Iron Age **Maravi** clans whose name graces the nation today, Malawi saw **John Chilembwe’s** landmark 1915 anti-colonial uprising before winning independence in **1964** and embracing multi-party democracy in **1994**.',
      ancientRoots:
        'From the 15th to 18th centuries, the **Maravi Confederacy** linked Chewa and Nyanja kingdoms across Lake Malawi’s southwestern plains, smelting iron and trading ivory toward the Indian Ocean coast long before Scottish missionary **David Livingstone** reached the lake in 1859.',
      milestones: [
        {
          period: '1915',
          title: 'John Chilembwe’s Anti-Colonial Uprising',
          summary:
            'Educated minister **John Chilembwe** led an armed protest against forced colonial labour and World War I conscription in Chiradzulu—honoured every 15 January on **Chilembwe Day**.',
          keyFigure: 'John Chilembwe',
        },
        {
          period: '6 July 1964',
          title: 'Independence from Nyasaland Protectorate',
          summary:
            'Following decades of British Nyasaland rule and resistance to the Central African Federation, **Hastings Kamuzu Banda** led Malawi to independence in **1964** and a republic in 1966.',
          keyFigure: 'Hastings Kamuzu Banda',
        },
        {
          period: '1993–Present',
          title: 'Referendum & Multi-Party Constitutional Era',
          summary:
            'After 30 years of one-party rule, Malawians voted decisively for multi-party democracy in **1993**, electing **Bakili Muluzi** in 1994 and later seeing Africa’s second female president, **Joyce Banda** (2012–2014), plus judicial independence upheld in 2020.',
        },
      ],
      modernNation:
        'Anchored by smallholder tea, tobacco, macadamia, and maize farming plus eco-tourism on Lake Malawi, modern Malawi stands out across southern Africa for peaceful power handovers and strong civic institutions.',
      recap: [
        'The Maravi Confederacy Flourished across central and southern Malawi from the 1400s.',
        'John Chilembwe sparked an enduring symbol of freedom with his 1915 uprising.',
        'Independent since 6 July 1964, Malawi transitioned peacefully to multi-party democracy in 1994.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Even before independence, Malawi's **1915 Chilembwe Uprising** stood out—a small church community challenging unfair estate taxes and wartime conscription.",
        },
        roots: {
          expression: 'curious',
          text: "When **David Livingstone** saw Lake Malawi sparkling in 1859, local guides called it *Nyasa*—meaning simply 'lake'—giving colonial **Nyasaland** its map name.",
        },
        timeline: {
          expression: 'surprised',
          text: "In **February 2020**, Malawi's Constitutional Court made global headlines by peacefully annulling a flawed presidential vote and ordering a fresh election—winning widespread praise for democratic integrity!",
        },
        modern: {
          expression: 'happy',
          text: "Visit **Thyolo** or **Mulanje** foothills and you'll pass Africa's very first large commercial **tea plantations**, planted back in the 1880s!",
        },
        recap: {
          expression: 'determined',
          text: "Time for Chapter 03—dive into crystal-clear Lake Malawi waters and hike high onto granite Mulanje peaks.",
        },
      },
    },
    country: {
      intro:
        'Cradled inside a deep branch of the **East African Rift**, Malawi pairs a giant inland freshwater sea with high misty grasslands, granite inselbergs, and the winding Shire River valley.',
      landscapeOverview:
        'Running nearly two-thirds of the country’s length, **Lake Malawi** sits inside a steep fault trough flanked by cool plateaus—**Nyika Plateau** in the north, **Zomba** and **Dedza** hills centrally, and **Mulanje Massif** soaring to **Sapitwa Peak (3,002 m)** in the south.',
      climateAndEcosystems:
        'Warm lakeshore breezes contrast with crisp mountain highlands where endemic **Mulanje cedar** trees cling to misty cliffs, while **Liwonde** and **Majete** parks safeguard black rhinos, elephants, and hippos along the Shire River.',
      features: [
        {
          name: 'Lake Malawi',
          category: 'Lake',
          coords: [34.55, -12.15],
          metric: '~29,600 km²; 9th largest lake on Earth (~706 m deep)',
          summary: 'Crystal-clear Rift Valley lake famed for sandy coves and UNESCO-listed cichlid biodiversity.',
        },
        {
          name: 'Mulanje Massif & Sapitwa Peak',
          category: 'Mountain',
          coords: [35.605, -15.948],
          metric: '3,002 m (highest peak in Malawi)',
          summary: 'Dramatic granite "Island in the Sky" crowned by sheer cliffs and endemic Mulanje cedar.',
        },
        {
          name: 'Chongoni Rock Art Area',
          category: 'Landmark',
          coords: [34.28, -14.28],
          metric: '127 granite rock shelters; UNESCO site',
          summary: 'Forest-ringed granite hills preserving ancient hunter-gatherer and Chewa agricultural paintings.',
        },
        {
          name: 'Shire River & Liwonde National Park',
          category: 'River',
          coords: [35.32, -14.85],
          metric: '~402 km sole outlet of Lake Malawi',
          summary: 'Palm-lined waterway flowing southward toward the Zambezi, rich in elephants and hippos.',
        },
      ],
      majorCities: [
        { name: 'Lilongwe', role: 'Central Plateau Garden Capital', coords: [33.7741, -13.9626] },
        { name: 'Blantyre', role: 'Southern Commercial & Historic Hub', coords: [35.0168, -15.7861] },
        { name: 'Mzuzu', role: 'Northern Highland & Coffee City', coords: [34.0207, -11.4581] },
        { name: 'Zomba', role: 'Former Colonial Capital Under Zomba Plateau', coords: [35.3188, -15.3860] },
      ],
      recap: [
        'Lake Malawi is Earth’s ninth-largest lake by area and runs along most of the eastern border.',
        'Mulanje Massif rises sharply from tea plains to 3,002-metre Sapitwa Peak.',
        'Cool high plateaus like Nyika and Zomba contrast with the warm Rift Valley and Shire wetlands.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "On the map, **Lake Malawi** behaves like an inland ocean—580 kilometres long, crystal clear, and bordered by golden beaches.",
        },
        landscape: {
          expression: 'surprised',
          text: "Climb above misty tea gardens in the south and **Mulanje Massif** erupts straight out of flat plains—its tallest point is nicknamed **Sapitwa**, meaning 'Do Not Go There' in Chichewa!",
        },
        climate: {
          expression: 'curious',
          text: "Because **Lilongwe** sits roughly 1,050 metres above sea level, nights feel crisp and breezy even in southern Africa's warm season.",
        },
        landmarks: {
          expression: 'happy',
          text: "In **Chongoni**, forested granite hills conceal both red hunter-gatherer drawings and bright white Chewa initiation paintings under overhanging cliffs!",
        },
        recap: {
          expression: 'determined',
          text: "Wait until Chapter 04—count over 700 neon lake fish species, a teenager's wind turbine invention, and painted cave sanctuaries.",
        },
      },
    },
    didYouKnow: {
      intro:
        'A freshwater aquarium of unmatched evolution, an inspiring teenage windmill builder, and ancient rock-art hills spotlight Malawi’s ingenuity and natural wonders.',
      items: [
        {
          category: 'Nature',
          title: 'Lake Malawi Hosts More Fish Species Than Any Other Lake on Earth',
          detail:
            'Protecting **Cape Maclear** as the world’s first freshwater national park, **Lake Malawi** shelters roughly **700 to 1,000+ species of colourful cichlids** (*mbuna*)—more fish species than all of Europe’s and North America’s freshwater lakes combined.',
        },
        {
          category: 'Innovation',
          title: 'William Kamkwamba Built a Working Windmill From Bicycle Scraps at Age 14',
          detail:
            'During the severe 2001–2002 drought in rural Kasungu, **14-year-old William Kamkwamba** studied library science books and built a working **wind turbine** using old bicycle frames, tractor fans, and blue-gum poles—bringing electric light and water pumping to his family’s homestead (*The Boy Who Harnessed the Wind*).',
        },
        {
          category: 'Culture',
          title: 'Chewa Gule Wamkulu Dances Hold UNESCO Intangible Heritage Recognition',
          detail:
            'Practised across central Malawi and linked to the **Chongoni** rock art hills, the vibrant **Gule Wamkulu** masked dance (*"The Great Dance"*) blends woven costumes, towering *kasiya maliro* antelope structures, and drum rhythms during major harvests and ceremonies.',
        },
      ],
      recap: [
        'Lake Malawi holds between 700 and 1,000+ fish species, mostly endemic colourful cichlids.',
        'William Kamkwamba famously built a scrap-metal wind turbine in Kasungu at age 14.',
        'Both Chongoni Rock Art and Gule Wamkulu dance traditions hold UNESCO recognition.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Rainbow freshwater cichlids, a teenage inventor's scrap-metal windmill, and UNESCO masked dances—Chapter 04!",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Snorkelling off **Lake Malawi National Park** feels like swimming inside a tropical coral reef—yet the water is 100% fresh and crystal clear!",
        },
        discoveriesB: {
          expression: 'happy',
          text: "And **William Kamkwamba's** story shows what one curious kid with a library book, old bicycle gears, and sheer determination can build!",
        },
        recap: {
          expression: 'proud',
          text: "Zikomo! Malawi is stamped in MY ATLAS! Ready to fly northwest to vast desert dunes and mudbrick minarets in Niger?",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Lake Malawi's rainbow cichlids, Mulanje's granite cliffs, and William Kamkwamba's windmill—Malawi is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Lake Malawi National Park & Chongoni Rock-Art Area', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/list/289/', year: '2024' },
    { title: 'Malawi Country Overview', publisher: 'World Bank', url: 'https://www.worldbank.org/en/country/malawi', year: '2024' },
    { title: 'Malawi: History, Geography & Flag', publisher: 'Encyclopædia Britannica', url: 'https://www.britannica.com/place/Malawi', year: '2024' },
  ],
};
