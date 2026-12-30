import type { CountryExpeditionDossier } from '../../../types/expedition';

export const SAINT_LUCIA_DOSSIER: CountryExpeditionDossier = {
  code: 'lc',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Famous for two dramatic volcanic spires plunging straight into turquoise Caribbean waters, Saint Lucia is an island of rainforest ridges, drive-in volcanic springs, and Nobel Prize-winning minds.',
    locationExplanation:
      'Sitting in the Windward Islands of the eastern Caribbean between Martinique to the north and Saint Vincent to the south, Saint Lucia is framed by the Caribbean Sea on the west and the Atlantic Ocean on the east.',
    nationalHighlight:
      'Home to the UNESCO-listed **Gros Piton and Petit Piton**, the world’s only **drive-in volcano** at Sulphur Springs, and **two Nobel laureates**—the highest per-capita rate of any country on Earth.',
    krisA1: {
      expression: 'friendly',
      text: "Bonjou and welcome to Saint Lucia! You can call me Mr. Kris. Look at that sky-blue flag—those crisp overlapping triangles are an artistic salute to the island's famous Pitons.",
    },
    krisA2: {
      expression: 'explaining',
      text: "Find the Windward Islands in the eastern Caribbean: Saint Lucia sits neatly between French Martinique and Saint Vincent.",
    },
    krisA3: {
      expression: 'curious',
      text: "Fourteen colonial switches between Britain and France, a volcano you can drive right into, and two Nobel Prize winners from a small island—let's explore!",
    },
  },
  chapters: {
    flag: {
      intro:
        'Designed by acclaimed Saint Lucian artist **Sir Dunstan St Omer** in **1967** and lightened slightly to cerulean blue in **2002**, Saint Lucia’s geometric flag ranks among the world’s most distinctive modern vexillological designs.',
      adoptedDate: '1 March 1967 (independence 22 February 1979; cerulean shade updated 2002)',
      designerOrOrigin: 'Sir Dunstan St Omer (Saint Lucian painter & muralist)',
      overview:
        'A **1:2** cerulean sky-blue field centred with an isosceles gold triangle topped by a white-edged black arrowhead triangle—symbolising the twin volcanic Pitons rising out of sea and sky.',
      symbolsAndColors: [
        {
          name: 'Cerulean Sky-Blue Field',
          hex: '#66CCFF',
          proportionNote: 'Full background field',
          officialMeaning:
            'Represents **fidelity**, the tropical **sky**, and the surrounding **Caribbean Sea and Atlantic Ocean**.',
        },
        {
          name: 'Gold Triangle',
          hex: '#FCD116',
          proportionNote: 'Lower overlapping central triangle',
          officialMeaning: 'Symbolises warm Caribbean **sunshine** and national prosperity.',
        },
        {
          name: 'Black Arrowhead & White Fimbriation',
          hex: '#000000',
          proportionNote: 'Tall central triangle edged in white (#FFFFFF)',
          officialMeaning:
            'Black and white (`#FFFFFF`) represent the **African and European cultural heritage** of Saint Lucians living together in harmony, while the twin triangular silhouette evokes the **Pitons**.',
        },
      ],
      evolution: [
        {
          era: '1939–1967',
          title: 'British Colonial Blue Ensign',
          summary:
            'Carried the Union Jack canton on a dark blue field with a circular colonial badge showing a view of Castries harbour.',
          colors: ['#00247D', '#CE1126', '#FFFFFF'],
          layout: 'canton',
        },
        {
          era: '1967–2002',
          title: 'Dunstan St Omer Original Blue Pitons Flag',
          summary:
            'Adopted for Associated Statehood in 1967 and kept at 1979 independence, featuring a deeper blue field and slightly narrower gold triangle.',
          colors: ['#0067C6', '#FCD116', '#000000'],
          layout: 'emblem',
        },
        {
          era: '2002–Present',
          title: 'Cerulean Blue Pitons Banner',
          summary:
            'Standardised the lighter cerulean sky-blue shade and enlarged the golden triangle base slightly.',
          colors: ['#66CCFF', '#FCD116', '#000000'],
          layout: 'emblem',
        },
      ],
      recap: [
        'Designed by Saint Lucian artist Sir Dunstan St Omer in 1967 and refined to cerulean blue in 2002.',
        'The stacked gold and white-edged black triangles depict the twin volcanic Pitons.',
        'Cerulean blue represents fidelity, the sky, and the surrounding ocean waters.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Ask any flag fan to name the cleanest modern landscape flag, and Saint Lucia's Pitons design is almost always near the top.",
        },
        anatomy: {
          expression: 'explaining',
          text: "Artist Sir Dunstan St Omer captured two giant volcanic spires using just three triangles—gold, black, and a crisp white border.",
        },
        meanings: {
          expression: 'curious',
          text: "In 2002, Saint Lucia switched the background to a brighter cerulean blue so the flag would match its sunlit Caribbean skies.",
        },
        evolution: {
          expression: 'happy',
          text: "Replacing the old British Blue Ensign in 1967 gave Saint Lucia an unmistakably homegrown symbol twelve years before full independence.",
        },
        recap: {
          expression: 'determined',
          text: "On to Chapter 02—discover why Saint Lucia was nicknamed the 'Helen of the West Indies'.",
        },
      },
    },
    history: {
      intro:
        'From early **Arawak** and **Kalinago** seafarers to a 150-year Anglo-French tug-of-war that earned it the nickname **"Helen of the West Indies"**, Saint Lucia forged a vibrant Creole-English identity before gaining independence in **1979**.',
      ancientRoots:
        '**Arawak** farmers settled Saint Lucia around 200–400 CE, calling it *Louanalao* ("island where the iguana is found"), before **Kalinago** warriors arrived around 800 CE and named it *Hewanorra*—the name still used for the island’s international airport.',
      milestones: [
        {
          period: '1660–1814',
          title: 'Fourteen Switches: "Helen of the West Indies"',
          summary:
            'Prized for deep natural harbours like Castries and fertile sugar valleys, Saint Lucia changed hands **14 times** between France and Britain—seven times each—before Britain secured permanent control in **1814**.',
          keyFigure: 'Sir John Moore & French Governor Nogues',
        },
        {
          period: '1834–1967',
          title: 'Emancipation, Banana Boom & Creole Culture',
          summary:
            'Following **1834** emancipation, French-lexicon *Kwéyòl* (Saint Lucian Creole) remained the daily heartbeat alongside English, while **banana farming** replaced sugar as the island’s main export in the 20th century.',
        },
        {
          period: '1979–Present',
          title: 'Independence & Cultural Renown',
          summary:
            'Led by Prime Minister **Sir John Compton**, Saint Lucia became an independent Commonwealth nation on **22 February 1979**.',
          keyFigure: 'Sir John Compton',
        },
      ],
      modernNation:
        'Today Saint Lucia thrives on eco-tourism, yachting, cocoa-to-chocolate estates, and a proud literary and artistic heritage.',
      recap: [
        'Indigenous Arawak and Kalinago peoples named the island Louanalao and Hewanorra.',
        'Britain and France traded control 14 times before 1814, earning the nickname "Helen of the West Indies".',
        'Saint Lucia gained independence on 22 February 1979 under Sir John Compton.',
      ],
      krisCommentary: {
        intro: {
          expression: 'surprised',
          text: "Fourteen times! Britain and France fought over Saint Lucia so fiercely that the island switched flags seven times each before 1814.",
        },
        roots: {
          expression: 'explaining',
          text: "That's also why Saint Lucians speak English officially while speaking lyrical French-based Kwéyòl—and why towns have names like Soufrière and Gros Islet.",
        },
        timeline: {
          expression: 'curious',
          text: "During the Napoleonic Wars, Pigeon Island's hilltop fort let British Admiral Rodney watch the entire French fleet anchored in nearby Martinique.",
        },
        modern: {
          expression: 'happy',
          text: "Since 1979, Saint Lucia has turned its rich volcanic soil toward fine single-estate cacao and welcoming world-class sustainable resorts.",
        },
        recap: {
          expression: 'determined',
          text: "Let's hike into Chapter 03—time to meet the towering Pitons and bubbling Sulphur Springs.",
        },
      },
    },
    country: {
      intro:
        'Shaped by ancient volcanic eruptions, Saint Lucia’s **617 km²** landscape packs jagged mountain spires, dense interior rainforest, and sheltered Caribbean coves into a compact teardrop island.',
      landscapeOverview:
        'A rugged central spine culminates in **Mount Gimie (950 m)**, flanked by lush river valleys and the **Edmund Forest Reserve**. Along the southwest coast near Soufrière, two sheer volcanic plugs—**Gros Piton (771 m)** and **Petit Piton (743 m)**—rise dramatically from the sea beside the **Qualibou Caldera**.',
      climateAndEcosystems:
        'Trade winds bring warm tropical weather year-round; rainforests protect the endangered **Saint Lucia parrot (*Jacquot*)**, while west-coast coral reefs and Anse Chastanet waters teem with parrotfish and sea turtles.',
      features: [
        {
          name: 'Pitons Management Area (Gros & Petit Piton)',
          category: 'Mountain',
          coords: [-61.0694, 13.8069],
          metric: '771 m & 743 m UNESCO volcanic spires',
          summary: 'Twin steep-sided volcanic plugs rising side by side out of the Caribbean Sea near Soufrière.',
        },
        {
          name: 'Sulphur Springs (Qualibou Caldera)',
          category: 'Landmark',
          coords: [-61.0458, 13.8383],
          metric: '320,000-year-old geothermal caldera',
          summary: 'Steaming mud pools and vents billed as the world’s only drive-in volcano.',
        },
        {
          name: 'Mount Gimie',
          category: 'Mountain',
          coords: [-61.0103, 13.8639],
          metric: '950 m (highest point on Saint Lucia)',
          summary: 'Rainforest-covered volcanic peak anchoring the island’s central mountain ridge.',
        },
      ],
      majorCities: [
        { name: 'Castries', role: 'Deep-Water Harbour Capital', coords: [-60.9789, 14.0101] },
        { name: 'Soufrière', role: 'Historic Pitons & Volcano Town', coords: [-61.0566, 13.8562] },
        { name: 'Vieux Fort', role: 'Southern Port & Hewanorra Gateway', coords: [-60.9498, 13.7167] },
      ],
      recap: [
        'Saint Lucia’s interior rises to 950-metre Mount Gimie, covered in tropical rainforest.',
        'UNESCO-listed Gros Piton (771 m) and Petit Piton (743 m) are iconic volcanic plugs.',
        'The Qualibou Caldera fuels steaming vents at Sulphur Springs near Soufrière.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Saint Lucia is only 43 kilometres long, yet its steep volcanic ridges make driving from Castries down to Soufrière feel like a rollercoaster through rainforest.",
        },
        landscape: {
          expression: 'surprised',
          text: "Gros Piton and Petit Piton aren't hollow craters—they're solid magma plugs left behind after softer rock eroded away over millions of years.",
        },
        climate: {
          expression: 'happy',
          text: "Listen closely in the central Edmund Forest Reserve and you might hear the colourful Saint Lucia parrot—the island's national bird.",
        },
        landmarks: {
          expression: 'curious',
          text: "Right beside Soufrière, roads actually wind straight into the steaming floor of the Qualibou volcanic caldera.",
        },
        recap: {
          expression: 'proud',
          text: "Ready for Chapter 04? Let's meet Saint Lucia's two Nobel laureates and its drive-in volcano.",
        },
      },
    },
    didYouKnow: {
      intro:
        'Unrivalled Nobel Prize talent for its size, a road straight into a volcanic caldera, and the endangered *Jacquot* parrot spotlight Saint Lucia.',
      items: [
        {
          category: 'Culture',
          title: 'Two Nobel Laureates from an Island of ~180,000 People',
          detail:
            'Saint Lucia boasts **two Nobel Prize winners**—economist **Sir Arthur Lewis** (1979 Economics) and poet-playwright **Derek Walcott** (1992 Literature)—giving it the highest number of Nobel laureates per capita in the world.',
        },
        {
          category: 'Geography',
          title: 'The World’s Only "Drive-In Volcano"',
          detail:
            'At **Sulphur Springs** near Soufrière, a paved road leads visitors directly into the collapsed **Qualibou volcanic caldera**, where bubbling mineral mud pools and steam vents reach over 170 °C.',
        },
        {
          category: 'Nature',
          title: 'Saving the Saint Lucia Amazon Parrot (*Jacquot*)',
          detail:
            'Reduced to fewer than 100 birds in the 1970s, the endemic **Saint Lucia amazon** (*Amazona versicolor*) rebounded to over 1,500 birds thanks to community rainforest protection and education.',
        },
      ],
      recap: [
        'Sir Arthur Lewis (1979) and Derek Walcott (1992) give Saint Lucia the highest Nobel laureates per capita.',
        'Sulphur Springs lets vehicles drive directly into a steaming volcanic caldera.',
        'Community conservation rescued the endemic Saint Lucia parrot from near-extinction.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Two Nobel Prizes on one small Caribbean island? Wait until you hear how Saint Lucia pulled that off.",
        },
        discoveriesA: {
          expression: 'proud',
          text: "Castries-born Derek Walcott captured Caribbean sea light in world-famous poetry, while Sir Arthur Lewis pioneered development economics—both honoured with Nobel Prizes.",
        },
        discoveriesB: {
          expression: 'surprised',
          text: "And at Sulphur Springs, you can literally roll down your car window, smell the sulfur steam, and see a living volcanic caldera up close.",
        },
        recap: {
          expression: 'proud',
          text: "Saint Lucia is stamped in MY ATLAS. Next stop south: Saint Vincent and the 32 coral islands of the Grenadines.",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Cerulean Pitons, drive-in volcano, and two Nobel laureates—Saint Lucia is stamped in MY ATLAS.",
  },
  sources: [
    { title: 'Saint Lucia Profile, History & Symbols', publisher: 'Encyclopædia Britannica', url: 'https://www.britannica.com/place/Saint-Lucia', year: '2024' },
    { title: 'Pitons Management Area World Heritage Listing', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/list/1161/', year: '2024' },
    { title: 'Saint Lucia Country Overview', publisher: 'World Bank', url: 'https://www.worldbank.org/en/country/caribbean', year: '2024' },
  ],
};
