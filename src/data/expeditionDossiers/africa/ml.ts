import type { CountryExpeditionDossier } from '../../../types/expedition';

export const MALI_DOSSIER: CountryExpeditionDossier = {
  code: 'ml',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Crossing Africa’s Saharan caravan belt where the green **Niger River** sweeps a broad bend beneath golden dunes, Mali nurtured West Africa’s medieval empires of gold, clay architecture, and Timbuktu scholarship.',
    locationExplanation:
      'Landlocked at the heart of Western Africa, Mali borders Algeria to the north, Niger to the east, Burkina Faso and Côte d’Ivoire to the south, and Guinea, Senegal, and Mauritania to the west.',
    nationalHighlight:
      'The world’s largest adobe earthen building—the **Great Mosque of Djenné**—plus thousands of preserved **Timbuktu** scientific and literary manuscripts define Mali’s heritage.',
    krisA1: {
      expression: 'friendly',
      text: "Aw ni ce! Welcome to Mali! Look at those bright Pan-African vertical stripes—green, gold, and crimson red!",
    },
    krisA2: {
      expression: 'explaining',
      text: "Follow the broad curving blue arc of the Niger River right across Mali—nourishing vast inner wetlands near Djenné and Timbuktu right beside desert sands!",
    },
    krisA3: {
      expression: 'curious',
      text: "Medieval scholars here debated astronomy and law by candlelight while Dogon villages perched on towering sandstone cliffs—ready for all four chapters?",
    },
  },
  chapters: {
    flag: {
      intro:
        'Confirmed in its current pure three-stripe form on **1 March 1961**, Mali’s green-gold-red vertical banner descends from the short-lived **1959–1961 Mali Federation** flag, which had carried a black stylized human figure (*kanaga*) at the centre.',
      adoptedDate: '1 March 1961 (original Federation design 4 April 1959)',
      designerOrOrigin: 'Adopted by the Republic of Mali following separation from the Mali Federation with Senegal',
      overview:
        'Three equal vertical stripes in 2:3 ratio—bright green at the hoist, rich gold in the middle, and vivid crimson red at the fly.',
      symbolsAndColors: [
        {
          name: 'Green Hoist Stripe',
          hex: '#14B53A',
          proportionNote: 'Hoist vertical third',
          officialMeaning:
            'Symbolises fertility, nature, hope, and the Niger River’s agricultural plains.',
        },
        {
          name: 'Gold Middle Stripe',
          hex: '#FCD116',
          proportionNote: 'Central vertical third',
          officialMeaning:
            'Honours Mali’s historic gold fields, sunlight, and purity of intent.',
        },
        {
          name: 'Crimson Red Fly Stripe',
          hex: '#CE1126',
          proportionNote: 'Fly vertical third',
          officialMeaning:
            'Commemorates courage and blood shed defending independence from colonial rule.',
        },
      ],
      evolution: [
        {
          era: '1959–1961',
          title: 'Mali Federation Black-*Kanaga* Tricolour',
          summary:
            'French Sudan and Senegal initially united as the Mali Federation (1959–1960), flying green-gold-red stripes centred with a black Dogon *kanaga* figure.',
          colors: ['#14B53A', '#FCD116', '#CE1126'],
          layout: 'vertical',
        },
        {
          era: '1961–Present',
          title: 'Republic of Mali Uncharged Vertical Tricolour',
          summary:
            'After Senegal withdrew from the federation, independent Mali removed the black human-figure emblem in March 1961, keeping the crisp vertical tricolour.',
          colors: ['#14B53A', '#FCD116', '#CE1126'],
          layout: 'vertical',
        },
      ],
      recap: [
        'Green, gold, and red vertical stripes follow Ethiopia’s classic Pan-African colour triad.',
        'An earlier 1959–1961 version carried a stylized black kanaga emblem before Mali simplified the centre gold stripe.',
        'Watch the order closely: Mali reads green-gold-red left to right (opposite Guinea’s red-yellow-green).',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Quick flag-quiz check! Mali starts with **green** next to the pole (green-yellow-red), while neighbouring **Guinea** starts with **red** (red-yellow-green)!",
        },
        anatomy: {
          expression: 'curious',
          text: "Look how closely Mali's yellow recalls medieval Emperor Mansa Musa—whose realm around Bambuk and Bure supplied much of medieval Afro-Eurasia's gold!",
        },
        meanings: {
          expression: 'happy',
          text: "Did you know Senegal once shared the exact same 1959 flag before changing that black Dogon symbol into Senegal's clean green star?",
        },
        evolution: {
          expression: 'surprised',
          text: "Both flags still look like close West African cousins—green, gold, and crimson side by side along the Niger-Senegal watershed!",
        },
        recap: {
          expression: 'determined',
          text: "Next stop Chapter 02—let's step inside legendary Timbuktu and medieval empires of Mali and Songhai!",
        },
      },
    },
    history: {
      intro:
        'Heartland of three consecutive West African empires—**Ghana (Wagadu)**, **Mali**, and **Songhai**—before colonial **French Sudan**, modern Mali weaves medieval oral **griot** chronicles with monumental desert manuscript scholarship.',
      ancientRoots:
        'By the 1st millennium CE, early urban craft centres like **Djenné-Djenno** prospered along the Niger Inland Delta; following Ghana’s decline, warrior-king **Sundiata Keita** forged the **Mali Empire** around **1235**, celebrated across living *Mandinka* griot epics and the **Kouroukan Fouga** charter.',
      milestones: [
        {
          period: '14th–16th Century',
          title: 'Mansa Musa, Timbuktu Scholarship & Songhai Empire',
          summary:
            'Under **Mansa Musa** (r. c. 1312–1337) and later **Songhai** ruler **Askia Muhammad**, **Timbuktu’s Sankoré** circle copied hundreds of thousands of Arabic and Ajami manuscripts spanning astronomy, law, poetry, and medicine.',
          keyFigure: 'Sundiata Keita & Mansa Musa',
        },
        {
          period: '1890s–1960',
          title: 'French Sudan & Modibo Keïta’s Independence',
          summary:
            'Colonised into French West Africa despite resistance led by **Samori Touré** and **Babemba Traoré**, the **Republic of Mali** won independence under **Modibo Keïta** on **22 September 1960**.',
          keyFigure: 'Modibo Keïta',
        },
        {
          period: '1991–Present',
          title: 'Multi-Party Shifts, Heritage Rescue & Contemporary Mali',
          summary:
            'Transitioning to multi-party politics in 1991, Mali weathered northern conflict starting in **2012** when brave librarians smuggled **hundreds of thousands of Timbuktu manuscripts** safely south to Bamako by boat and mule cart.',
        },
      ],
      modernNation:
        'Contemporary Mali rests on Niger-basin agriculture, gold exports, livestock herding, and internationally acclaimed West African blues, *kora*, and desert-guitar traditions.',
      recap: [
        'Sundiata Keita (c. 1235) and Mansa Musa built the Mali Empire into a global centre of gold trade and scholarship.',
        'The Songhai Empire anchored Djenné and Timbuktu before French colonisation and September 1960 independence.',
        'Timbuktu families heroically evacuated precious centuries-old manuscripts to safety in 2012–2013.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Think about Europe in the 1300s vs Mali: while medieval cities elsewhere traded iron, **Mansa Musa**'s court turned Timbuktu's mud mosques into thriving university libraries!",
        },
        roots: {
          expression: 'curious',
          text: "Oral poets (*griots*) still recite **Sundiata Keita**'s 13th-century deeds with a 21-stringed *kora* harp nearly note for note centuries later!",
        },
        timeline: {
          expression: 'surprised',
          text: "In 2012, Timbuktu scholar **Abdel Kader Haidara** and local families quietly packed over **300,000 priceless fragile manuscripts** into metal footlockers and hid them on river barges heading safely to Bamako!",
        },
        modern: {
          expression: 'happy',
          text: "Today, Malian musicians like Ali Farka Touré and Rokia Traoré carry northern desert harmonies directly onto world stages!",
        },
        recap: {
          expression: 'determined',
          text: "Let's journey up the bending Niger River toward sandstone cliffs in Chapter 03!",
        },
      },
    },
    country: {
      intro:
        'Stretching **1,240,192 km²** across three dramatic climate bands—southern leafy **Sudanian savanna**, central sandy **Sahel**, and stark northern **Sahara** rock-and-erg expanses—Mali revolves around the lifegiving loop of the **Niger River**.',
      landscapeOverview:
        'Flowing northeastward from Guinea past Bamako, the **Niger** fans out into the vast seasonal wetlands of the **Inner Niger Delta** before arcing cleanly around Timbuktu and dropping southeast toward Niger; dramatic sheer sandstone towers rise across **Bandiagara Cliff** and **Hombori Tondo (1,155 m)**.',
      climateAndEcosystems:
        'Northern Mali sees minimal desert rainfall across **Adrar des Ifoghas** plateaus, while southern savanna rains feed gallery woods, baobabs, shea trees, and over 350 migratory bird species flocking to the Inner Niger Delta wetlands.',
      features: [
        {
          name: 'Inner Niger Delta Wetlands',
          category: 'River',
          coords: [-4.5, 14.5],
          metric: '~30,000+ km² seasonal floodplain inside semi-arid Sahel',
          summary: 'Labyrinth of braided channels, rice floodplains, and seasonal fishing lakes linking Djenné to Timbuktu.',
        },
        {
          name: 'Bandiagara Escarpment (Land of the Dogon)',
          category: 'Landmark',
          coords: [-3.53, 14.43],
          metric: 'UNESCO ~150-km sheer sandstone cliffline',
          summary: 'Dramatic cliffside villages, granaries, and ancestral sanctuaries perched up vertical 500-metre rock walls.',
        },
        {
          name: 'Hombori Tondo (Hand of Fatima Massif)',
          category: 'Mountain',
          coords: [-1.72, 15.26],
          metric: '1,155 m flat-topped sandstone mesa (Mali’s highest point)',
          summary: 'Towering Sahelian sandstone butte framing the desert skyline between Douentza and Gao.',
        },
      ],
      majorCities: [
        { name: 'Bamako', role: 'Niger-Bank National Capital', coords: [-8.0029, 12.6392] },
        { name: 'Timbuktu (Tombouctou)', role: 'Historic Saharan Crossroads & Manuscripts Hub', coords: [-3.0074, 16.7666] },
        { name: 'Djenné', role: 'Ancient Inner Delta Mud-Mosque City', coords: [-4.5533, 13.9056] },
        { name: 'Mopti', role: 'Confluence River Port at Bani & Niger', coords: [-4.1970, 14.4958] },
      ],
      recap: [
        'The Niger River creates a vast fertile Inner Delta wetland right in the middle of Mali’s dry Sahel belt.',
        'Northern Mali spans stone-and-dune Sahara across Adrar des Ifoghas and Timbuktu.',
        'Bandiagara Escarpment and mesa peak Hombori Tondo (1,155 m) sculpt central eastern skylines.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Look how astonishing Mali's Niger River path is—rising near humid Atlantic shores in Guinea, yet sweeping straight northward toward Saharan sands before turning south to Nigeria!",
        },
        landscape: {
          expression: 'surprised',
          text: "Wait until you gaze up at the **Bandiagara Escarpment**: tiny mud-and-thatch Dogon houses cling cleanly to shelves high along a sheer 150-kilometre cliff face!",
        },
        climate: {
          expression: 'curious',
          text: "When seasonal floodwaters retreat across the Inner Delta near Mopti, vibrant river pinasses carry dried Nile perch, cotton, and red shallots everywhere!",
        },
        landmarks: {
          expression: 'happy',
          text: "Out toward **Hombori**, vertical sandstone spires called the *Hand of Fatima* tower abruptly above flat acacia plains!",
        },
        recap: {
          expression: 'determined',
          text: "Grab a wooden trowel for Chapter 04—let's join Djenné's festive annual mosque replastering!",
        },
      },
    },
    didYouKnow: {
      intro:
        'An annual town-wide festival to replaster the world’s largest adobe building, ancient manuscripts, and iconic 21-string harps celebrate Mali.',
      items: [
        {
          category: 'Architecture',
          title: 'Djenné’s Great Mosque Is Replastered Every Year by the Whole Town',
          detail:
            'Rebuilt in its current sculpted form in **1907** using sun-baked earth (*banco*) and palm-wood beams (**toron**), the **Great Mosque of Djenné** is Earth’s largest mud-brick structure—maintained every dry spring during the lively **Crépissage** festival when masons and youth race joyfully up walls with fresh river clay.',
        },
        {
          category: 'Culture',
          title: 'Hundreds of Thousands of Timbuktu Manuscripts Cover Science & Poetry',
          detail:
            'Written on crisp paper imported across Sahara camel routes from the **13th to 18th centuries**, surviving Timbuktu family libraries document **planetary eclipses, optics, medical recipes, diplomacy, and peace treaties**—disproving old myths that sub-Saharan Africa lacked deep written archives.',
        },
        {
          category: 'Tradition',
          title: 'The 21-Stringed Calabash *Kora* Bridges Harp and Lute Traditions',
          detail:
            'Crafted from a large split dried gourd (*calabash*) covered in cowhide and crossed by a notched rosewood bridge holding **21 nylon or fishing-line strings**, Mali’s **kora** accompanies griot oral historians and soloists like Toumani Diabaté worldwide.',
        },
      ],
      recap: [
        'Every spring, Djenné citizens gather for the Crépissage festival to coat the Great Mosque in fresh banco mud.',
        'Timbuktu manuscript vaults safeguard treatises on astronomy, medicine, law, and poetry dating back centuries.',
        'Malian griots accompany living oral history on the 21-stringed calabash kora.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "A whole town throwing clay onto a mud cathedral to music, ancient astronomy books in the desert, and 21-stringed harps—Chapter 04 shines!",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Imagine climbing Djenné's Great Mosque during **Crépissage**: music plays nonstop while buckets of cool grey river mud fly hand-to-hand to waterproof walls ahead of summer rain!",
        },
        discoveriesB: {
          expression: 'happy',
          text: "One 16th-century Timbuktu manuscript even sketched detailed circular planetary tables calculating lunar phases!",
        },
        recap: {
          expression: 'proud',
          text: "I ni ce! Mali is stamped in MY ATLAS! Ready to cross western desert caravan sands into Mauritania?",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Djenné's mud walls, Timbuktu manuscripts, and 21-stringed kora songs—Mali is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Old Towns of Djenné, Timbuktu & Cliff of Bandiagara', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/ml', year: '2024' },
    { title: 'Timbuktu Manuscripts Preservation Project', publisher: 'UNESCO / SAVAMA-DCI Archive Notes', url: 'https://www.unesco.org', year: '2023' },
    { title: 'Mali Country Profile & Population', publisher: 'World Bank', url: 'https://www.worldbank.org/en/country/mali', year: '2023' },
  ],
};
