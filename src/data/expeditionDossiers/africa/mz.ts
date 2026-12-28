import type { CountryExpeditionDossier } from '../../../types/expedition';

export const MOZAMBIQUE_DOSSIER: CountryExpeditionDossier = {
  code: 'mz',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Sweeping across **2,470 kilometres** of turquoise Indian Ocean shoreline lined with Swahili coral forts, baobabs, and Zambezi floodplains, Mozambique links East African maritime trade with southern African resilience.',
    locationExplanation:
      'Cradling Africa’s southeastern Indian Ocean shore facing Madagascar across the Mozambique Channel, Mozambique borders Tanzania to the north, Malawi, Zambia, Zimbabwe, South Africa, and Eswatini to the west and south.',
    nationalHighlight:
      'The world’s only UN flag depicting a modern rifle beside an open book and hoe, UNESCO’s coral **Island of Mozambique**, and **Gorongosa National Park’s** ecological miracle define Mozambique.',
    krisA1: {
      expression: 'friendly',
      text: "Olá and karibu! Welcome to Mozambique! Look right inside the red triangle—you're looking at the only national flag on Earth showing an open book, farming hoe, and rifle crossed over a golden star!",
    },
    krisA2: {
      expression: 'explaining',
      text: "Trace Mozambique down the Indian Ocean coast: coral reefs and dhows glide off northern Pemba, the mighty Zambezi empties across central delta flats, and sunny Maputo Bay anchors the deep south!",
    },
    krisA3: {
      expression: 'curious',
      text: "Notice tiny historic **Ilha de Moçambique** offshore—an entire island town built from Indian Ocean coral stone that actually gave the whole nation its name! Let's begin!",
    },
  },
  chapters: {
    flag: {
      intro:
        'Adopted in its final emblem layout on **1 May 1983** (evolving straight from FRELIMO’s **25 June 1975** independence flag), Mozambique pairs horizontal green, white-edged black, and golden-yellow bars with a red triangle hosting a book, hoe, and bayonet-mounted AK-47 across a yellow star.',
      adoptedDate: '1 May 1983 (independence FRELIMO base 25 June 1975)',
      designerOrOrigin: 'FRELIMO national emblem committee (1975 / 1983 update)',
      overview:
        'Three equal horizontal stripes in 2:3 proportion (emerald green, black fimbriated in narrow white, golden yellow), joined at the hoist by a crimson triangle centred with a large yellow five-pointed star holding a crossed hoe and rifle atop an open book.',
      symbolsAndColors: [
        {
          name: 'Green, Black & Yellow Horizontal Stripes (With White Dividers)',
          hex: '#007168',
          proportionNote: 'Green (top), white-bordered black (middle), golden yellow (bottom)',
          officialMeaning:
            'Green represents the rich land and agricultural bounty; black symbolises the African continent; golden yellow celebrates underground mineral wealth; white fimbriation signifies peace.',
        },
        {
          name: 'Red Hoist Triangle',
          hex: '#D21034',
          proportionNote: 'Hoist triangle carrying the yellow star emblem',
          officialMeaning:
            'Honours centuries of resistance to colonial domination and sacrifices made achieving independence.',
        },
        {
          name: 'Book, Hoe, Rifle & Yellow Star',
          hex: '#FCE100',
          proportionNote: 'Centred inside the red triangle',
          officialMeaning:
            'The **open book** represents the importance of education; the **hoe** honours peasant agriculture; the **AK-47 with bayonet** symbolises vigilance and defence of sovereignty; and the gold star stands for international solidarity.',
        },
      ],
      evolution: [
        {
          era: 'Before 1975',
          title: 'Portuguese Province Banner',
          summary:
            'Prior to Independence Day in June 1975, Portuguese administration in Lourenço Marques (Maputo) flew Portugal’s green-and-red standard.',
          colors: ['#046A38', '#DA291C', '#FFD100'],
          layout: 'vertical',
        },
        {
          era: '1975–1983',
          title: 'Diagonal Radiating Independence Flag',
          summary:
            'Upon 1975 liberation, FRELIMO hoisted diagonally radiating green-black-yellow wedges anchored by a cogwheel-ringed book, hoe, and rifle.',
          colors: ['#007168', '#000000', '#FCE100'],
          layout: 'canton',
        },
        {
          era: '1983–Present',
          title: 'Horizontal Red-Triangle Republic Flag',
          summary:
            'Simplified cleanly into crisp horizontal bars plus the star-emblem red triangle in May 1983; a 2005 competition kept this historic flag intact.',
          colors: ['#007168', '#000000', '#D21034'],
          layout: 'horizontal',
        },
      ],
      recap: [
        'Green stands for fertile land; black honours Africa; yellow recalls minerals; narrow white edges signify peace.',
        'Mozambique’s red hoist triangle features the unique triad of open book (education), hoe (farming), and rifle (defence).',
        'Current layout took effect on 1 May 1983, descending directly from 1975 liberation motifs.',
      ],
      krisCommentary: {
        intro: {
          expression: 'surprised',
          text: "Spot the rarest flag emblem in international vexillology! Out of 195 countries, **Mozambique** is the only UN flag displaying a modern **AK-47 rifle** crossed neatly beside a farmer's **hoe** and **open study book**!",
        },
        anatomy: {
          expression: 'curious',
          text: "Zoom in gently: notice those thin snowy **white dividers** bordering the dark black centre band—without white trims, green-black-yellow would lose crisp separation!",
        },
        meanings: {
          expression: 'explaining',
          text: "Wait—why keep the rifle after colonial war ended? Mozambican veterans explained those three objects honour three everyday pillars: **study (book), harvest (hoe), and defend freedom (rifle)**.",
        },
        evolution: {
          expression: 'happy',
          text: "Back in 1975, all those green-black-yellow-red bands actually shot out diagonally like giant sunrays from the top-left corner before simplifying neatly horizontal in 1983!",
        },
        recap: {
          expression: 'determined',
          text: "Next stop Chapter 02—coral-built Ilha de Moçambique, Swahili dhows, Samora Machel's 1975 liberation, and 1992 peacebuilding!",
        },
      },
    },
    history: {
      intro:
        'Crossroads where Bantu iron-farmers met Indian Ocean Swahili-Arab **dhow** fleets, five centuries of Portuguese coastal presence from **Vasco da Gama’s 1498** call, fierce liberation under **Eduardo Mondlane** and **Samora Machel (1975)**, and post-1992 peace recovery.',
      ancientRoots:
        'By the 9th–15th centuries, thriving coastal ports like **Sofala** and **Ilha de Moçambique** (named after ruler *Mussa Bin Bique*) exported Zimbabwe plateau gold and ivory aboard monsoon sailing dhows across East Africa, Arabia, and India.',
      milestones: [
        {
          period: '1498–1962',
          title: 'Portuguese Coastal Forts & Colonial Rule',
          summary:
            'After **Vasco da Gama** docked off Ilha de Moçambique in **1498**, Portugal built stone Fort São Sebastião and shifted colonial capital south to Lourenço Marques (**Maputo**) in 1898 while extracting forced labour and plantation cash crops.',
          keyFigure: 'Vasco da Gama & Warrior Ngungunhane (Gaza resistance)',
        },
        {
          period: '1962–1975',
          title: 'FRELIMO Struggle & Independence Day',
          summary:
            'Uniting anti-colonial groups into **FRELIMO** in 1962 under **Eduardo Mondlane**, freedom fighters secured sovereignty following Portugal’s 1974 Carnation Revolution—proclaiming independence on **25 June 1975** under **Samora Machel**.',
          keyFigure: 'Eduardo Mondlane & Samora Machel',
        },
        {
          period: '1992–Present',
          title: 'Rome Peace Accords, Cashew Farms & Coastal Revival',
          summary:
            'Ending a devastating post-independence civil war via the **1992 Rome Peace Accords**, Mozambique reconstructed Maputo and Beira ocean trade corridors, cleared landmines, and discovered giant offshore Rovuma natural-gas fields.',
        },
      ],
      modernNation:
        'Strategic maritime port gateway for landlocked Zimbabwe, Zambia, and Malawi, Mozambique exports aluminium, cashews, prawns, graphite, and clean **Cahora Bassa** Zambezi hydroelectricity while rebuilding wildlife tourism.',
      recap: [
        'Arab-Swahili trader Mussa Bin Bique’s coral town on the Island of Mozambique gave the nation its name.',
        'FRELIMO leader Samora Machel proclaimed independence from Portugal on 25 June 1975.',
        'Since the 1992 peace settlement, coastal ports and national parks like Gorongosa have seen remarkable renewal.',
      ],
      krisCommentary: {
        intro: {
          expression: 'surprised',
          text: "Wonder where the name **Mozambique** came from? Centuries ago, Portuguese sailors pronounced coastal Arab ruler **Mussa Bin Bique**'s name as *Moçambique*—and stamped it across a whole country!",
        },
        roots: {
          expression: 'curious',
          text: "On tiny **Ilha de Moçambique**, builders crafted walls and graceful arches straight out of sun-baked coral blocks before Portugal built southern Africa's oldest European fort (**São Sebastião, 1558**) right atop the sea rocks!",
        },
        timeline: {
          expression: 'explaining',
          text: "Wait until you look at Mozambique's sweeping coastline map—**Maputo, Beira, and Nacala** each send rail lines inland feeding landlocked southern Africa straight toward deep ports!",
        },
        modern: {
          expression: 'happy',
          text: "Traditional wooden two-metre xylophones—**Chopi *timbila*** orchestras—ring out brisk lively rhythms UNESCO inscribed back in 2008!",
        },
        recap: {
          expression: 'determined',
          text: "Let's dive through turquoise Bazaruto reefs and hike lush Gorongosa mist forests in Chapter 03!",
        },
      },
    },
    country: {
      intro:
        'Wrapping **2,470 kilometres** along warm **Mozambique Channel** currents, Mozambique blends wide sandy delta beaches and coral islands (**Bazaruto** and **Quirimbas**) with inland **Zambezi** and **Limpopo** plains rising west to forested Zimbabwe border peaks.',
      landscapeOverview:
        'Broad flat eastern coastal plains—widened sharply by giant fertile deltas along the **Zambezi**, **Save**, and **Limpopo** rivers—ascend gradually inland onto rocky **Niassa** and **Tete plateaus** bordering **Lake Niassa (Lake Malawi)** and rise sharply up the Chimanimani border wall culminating at **Mount Binga (2,436 m)**.',
      climateAndEcosystems:
        'Warm **Agulhas Current** sea breezes protect nesting **dugongs** (*Dugong dugon*), whale sharks, and glowing coral reefs across **Bazaruto Archipelago**, while inland floodplains nourish reborn **Gorongosa** elephant, painted-dog, and hippo ecosystems.',
      features: [
        {
          name: 'Island of Mozambique (Ilha de Moçambique)',
          category: 'Island',
          coords: [40.735, -15.034],
          metric: 'UNESCO 3-km coral-stone historic Swahili-Portuguese town',
          summary: 'Bridge-linked Indian Ocean island preserving ancient coral mosques, 1558 stone fort, and makuti thatched quarter.',
        },
        {
          name: 'Gorongosa National Park',
          category: 'National Park',
          coords: [34.35, -18.96],
          metric: '~4,000 km² Great Rift terminus & Mount Gorongosa cloud forest',
          summary: 'Global ecological restoration triumph rebuilding lion, elephant, and endemic pygmy chameleon numbers.',
        },
        {
          name: 'Mount Binga & Chimanimani Range',
          category: 'Mountain',
          coords: [33.061, -19.776],
          metric: '2,436 m (highest peak in Mozambique)',
          summary: 'Rugged quartzite border massif overlooking mist waterfalls between central Manica and Zimbabwe.',
        },
      ],
      majorCities: [
        { name: 'Maputo', role: 'Southern Indian Ocean Capital & Port', coords: [32.5732, -25.9692] },
        { name: 'Beira', role: 'Central Zambezi–Corridor Cyclone-Resilient Port', coords: [34.8389, -19.8436] },
        { name: 'Nampula', role: 'Northern Plateau Agricultural & University City', coords: [39.2666, -15.1165] },
        { name: 'Matola', role: 'Maputo Bay Industrial Twin City', coords: [32.4589, -25.9622] },
      ],
      recap: [
        'Nearly 2,500 km of Indian Ocean shoreline stretches along warm coral channels facing Madagascar.',
        'The Zambezi and Limpopo rivers cross broad coastal lowlands before entering the Indian Ocean.',
        'Mount Binga (2,436 m) tops western Manica while Gorongosa restores rich Rift Valley wildlife.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Picture coastal geography from north to south—spanning **2,470 kilometres**, Mozambique's coastline runs longer than Spain and Portugal's Atlantic-Mediterranean coasts combined!",
        },
        landscape: {
          expression: 'surprised',
          text: "Off **Bazaruto** and **Vilanculos**, shifting turquoise sandbars curve gracefully beside palm islands shielding rare wild **dugongs**—related to manatees—grazing peacefully underwater!",
        },
        climate: {
          expression: 'curious',
          text: "Notice how warm **Mozambique Channel** waters also feed strong seasonal summer cyclones—making mangrove conservation vital along Beira and central shores!",
        },
        landmarks: {
          expression: 'happy',
          text: "Cross the sweeping 3-kilometre **Maputo–Katembe Suspension Bridge** (Africa's longest suspension bridge when opened in 2018!) linking capital Maputo smoothly toward southern beaches!",
        },
        recap: {
          expression: 'determined',
          text: "Witness Gorongosa's legendary comeback and UNESCO Chopi xylophone ensembles in Chapter 04!",
        },
      },
    },
    didYouKnow: {
      intro:
        'A wilderness ecosystem resurrected from war’s ashes, wooden *timbila* orchestras, and Africa’s longest suspension crossing highlight Mozambique.',
      items: [
        {
          category: 'Nature',
          title: 'Gorongosa National Park Rebounded From ~90% Wildlife Loss Into a Model Sanctuary',
          detail:
            'After the 1977–1992 civil war reduced large mammals in **Gorongosa** by nearly **90%**, a visionary 20-year restoration alliance led by local rangers and **Greg Carr** rebuilt floodplain grazing, reforested **Mount Gorongosa** with shade coffee, and rebounded biomass past **100,000+ animals**.',
        },
        {
          category: 'Culture',
          title: 'Chopi *Timbila* Xylophone Orchestras Hold UNESCO Heritage Status',
          detail:
            'Carved carefully out of dense resonant *mwenje* (*sneezewood*) slats cured over slow fires above **calabash gourd resonators**, southern Mozambique’s **Chopi *timbila*** wooden xylophone ensembles perform brisk multipart symphonies celebrating harvest and history.',
        },
        {
          category: 'Geography',
          title: 'Island of Mozambique Preserves One of East Africa’s Oldest European Forts & Swahili Mosques',
          detail:
            'Joined to Nampula province via a narrow single-lane sea bridge, historic **Ilha de Moçambique** pairs **16th-century Chapel of Nossa Senhora de Baluarte** (oldest European stone chapel in the Southern Hemisphere, 1522) right beside bustling coastal Swahili quarters.',
        },
      ],
      recap: [
        'Gorongosa National Park is celebrated worldwide as one of Africa’s finest post-war wildlife restorations.',
        'Fire-tuned wooden Chopi timbila xylophone orchestras represent UNESCO intangible heritage.',
        'Ilha de Moçambique bridges Swahili coral ports with the Southern Hemisphere’s oldest surviving stone chapel (1522).',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "A resurrected park, fire-tuned wooden xylophones, and a 1522 coral chapel island—Mozambique's Chapter 04 is extraordinary!",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Back in **1994**, visiting Gorongosa meant spotting barely any elephants or antelopes—today herds of waterbuck, wild dogs, hippos, and lions roam thriving floodplains once again!",
        },
        discoveriesB: {
          expression: 'happy',
          text: "Tap one wooden *timbila* key over its hollowed calabash gourd and feel rich acoustic resonance vibrating cleanly across a whole village courtyard!",
        },
        recap: {
          expression: 'proud',
          text: "Kanimambo and obrigado! Mozambique is stamped in MY ATLAS! Ready to sail straight out into the Indian Ocean to rainbow-striped Mauritius?",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Ilha coral streets, reborn Gorongosa lions, and 2,470 km of turquoise reefs—Mozambique is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Island of Mozambique & Chopi Timbila Heritage', publisher: 'UNESCO World Heritage Centre & ICH', url: 'https://whc.unesco.org/en/list/599/', year: '2024' },
    { title: 'Gorongosa Restoration Project Wildlife Monitoring', publisher: 'Gorongosa National Park', url: 'https://gorongosa.org', year: '2024' },
    { title: 'Mozambique Country Profile & Geography', publisher: 'World Bank / INE Moçambique', url: 'https://www.worldbank.org/en/country/mozambique', year: '2023' },
  ],
};
