import type { CountryExpeditionDossier } from '../../../types/expedition';

export const GUINEA_DOSSIER: CountryExpeditionDossier = {
  code: 'gn',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Known across West Africa as the region’s lush "Water Tower," Guinea rises from mangrove-lined Atlantic shores up into misty highland plateaus that feed the Niger, Senegal, and Gambia rivers.',
    locationExplanation:
      'Set along West Africa’s Atlantic curve, Guinea borders Guinea-Bissau and Senegal to the north, Mali to the northeast, Côte d’Ivoire to the east, and Liberia and Sierra Leone to the south.',
    nationalHighlight:
      'Guinea’s bold **1958 "Non!" vote** for immediate sovereignty, the highland springs of the **Fouta Djallon**, and UNESCO-listed **Mount Nimba** define the nation.',
    krisA1: {
      expression: 'friendly',
      text: "Bonjour! Welcome to Guinea! Three bold vertical stripes of crimson red, sunny yellow, and vibrant green announce one of West Africa's earliest independent republics!",
    },
    krisA2: {
      expression: 'explaining',
      text: "Follow the Atlantic coastline to Conakry on the Kaloum Peninsula—then trace your finger inland toward the cool Fouta Djallon highlands where mighty West African rivers begin.",
    },
    krisA3: {
      expression: 'curious',
      text: "Wait until you hear how Guinea stood up to a 1958 referendum with a single famous word and protects chimp-inhabited rainforest peaks—ready to explore?",
    },
  },
  chapters: {
    flag: {
      intro:
        'Adopted on **10 November 1958**, weeks after Guinea chose full independence, the national flag pairs Pan-African red, yellow, and green in three equal vertical stripes.',
      adoptedDate: '10 November 1958',
      designerOrOrigin: 'Inspired by the Pan-African colours and the Rassemblement Démocratique Africain (RDA) movement',
      overview:
        'A vertical tricolour in 2:3 proportions divided into equal bands of red at the hoist, gold-yellow in the centre, and emerald green on the fly—echoing both Ghanaian Pan-African inspiration and Guinea’s three-word national motto: *Travail, Justice, Solidarité* ("Work, Justice, Solidarity").',
      symbolsAndColors: [
        {
          name: 'Vertical Red Band',
          hex: '#CE1126',
          proportionNote: 'Left one-third at hoist',
          officialMeaning:
            'Honours the blood and sacrifices of those who struggled against colonialism, and symbolises *Travail* ("Work")—the labour needed to build a free republic.',
        },
        {
          name: 'Vertical Yellow Band',
          hex: '#FCD116',
          proportionNote: 'Centre one-third',
          officialMeaning:
            'Represents the bright African sun, Guinea’s rich gold and mineral wealth, and *Justice*—equal standing under the law.',
        },
        {
          name: 'Vertical Green Band',
          hex: '#009460',
          proportionNote: 'Right one-third at fly',
          officialMeaning:
            'Symbolises Guinea’s lush forests, agricultural abundance, and *Solidarité* ("Solidarity") among citizens.',
        },
      ],
      evolution: [
        {
          era: '1891–1958',
          title: 'French Guinea Tricolour Era',
          summary:
            'During French West African colonial administration, official buildings in Conakry flew the vertical blue, white, and red tricolour of France.',
          colors: ['#002395', '#FFFFFF', '#ED2939'],
          layout: 'vertical',
        },
        {
          era: '1958–Present',
          title: 'Republic of Guinea Flag',
          summary:
            'Adopted in November 1958 shortly after independence, keeping the vertical tricolour structure while switching cleanly to Pan-African red, yellow, and green.',
          colors: ['#CE1126', '#FCD116', '#009460'],
          layout: 'vertical',
        },
      ],
      recap: [
        'Adopted on 10 November 1958 in 2:3 vertical tricolour proportions.',
        'Red, yellow, and green align with Guinea’s motto: Work, Justice, Solidarity.',
        'Closely shares Pan-African hues with Mali (whose vertical bands run green, yellow, red).',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Spot the colour order right away: Guinea places **red at the hoist** and **green on the fly**, making it the exact mirror image of neighbouring Mali's flag.",
        },
        anatomy: {
          expression: 'curious',
          text: "Notice how clean 2:3 vertical stripes behave in ocean winds off Conakry—even when the breeze drops, you still catch red against the flagpole.",
        },
        meanings: {
          expression: 'happy',
          text: "Matching three stripes directly to three civic ideals—**Work, Justice, Solidarity**—gives every colour a memorable everyday job!",
        },
        evolution: {
          expression: 'explaining',
          text: "Adopted barely six weeks after independence in 1958, Guinea's tricolour has flown unchanged ever since—and helped cement red-gold-green across West Africa.",
        },
        recap: {
          expression: 'determined',
          text: "Next up is Chapter 02—step back into medieval Mali and Sosso heritage, then witness the historic 1958 referendum that electrified the continent.",
        },
      },
    },
    history: {
      intro:
        'From medieval **Sosso** and **Mali** heartlands and the 18th-century **Fouta Djallon** Imamate to becoming the first French African colony to vote **"Non!"** to remaining under Paris in **1958**, Guinea blazed an outspoken path to nationhood.',
      ancientRoots:
        'Upper Guinea’s savannah towns such as **Niani** lay near the core of the medieval **Mali Empire**, while **Samori Touré’s** late-19th-century Wassoulou state mounted formidable organised resistance against French expansion before his capture in 1898.',
      milestones: [
        {
          period: '1725–1896',
          title: 'Theocratic Confederation of Fouta Djallon',
          summary:
            'Fulani scholars and chiefs established a powerful federated state centred at **Timbo** in the highlands, known for Arabic scholarship, cattle trade, and written local poetry in *Ajami* script.',
        },
        {
          period: '28 September 1958',
          title: 'The Historic "Non!" Referendum',
          summary:
            'Led by **Ahmed Sékou Touré**, Guineans overwhelmingly rejected Charles de Gaulle’s proposed French Community—choosing immediate sovereignty on **2 October 1958** despite sudden withdrawal of French personnel and aid.',
          keyFigure: 'Ahmed Sékou Touré',
        },
        {
          period: '1984–Present',
          title: 'Economic Opening & Democratic Transitions',
          summary:
            'Following Sékou Touré’s death in 1984, Guinea gradually liberalised trade, expanded global bauxite and iron mining, and navigated multi-party constitutional reforms alongside periodic political transitions.',
        },
      ],
      modernNation:
        'Home to the world’s largest high-grade bauxite reserves, rich gold and Simandou iron deposits, and vibrant music traditions, Guinea works to turn mineral exports and hydropower into broad rural infrastructure.',
      recap: [
        'Upper Guinea formed part of the medieval Mali Empire and later Samori Touré’s Wassoulou resistance.',
        'On 28 September 1958, Guinea became the only French African territory to vote "Non!" for immediate independence on 2 October 1958.',
        'Mining—especially bauxite—and river hydropower drive the modern economy.',
      ],
      krisCommentary: {
        intro: {
          expression: 'surprised',
          text: "Picture September 1958: twelve French African colonies voted on a new union—and **95% of Guinean voters** chose outright freedom on the spot!",
        },
        roots: {
          expression: 'curious',
          text: "Look up **Samori Touré**, great-grandfather of Sékou Touré: for nearly two decades in the 1880s–1890s, his disciplined workshops even repaired modern rifles to defend Wassoulou.",
        },
        timeline: {
          expression: 'explaining',
          text: "When France abruptly pulled out administrators in October 1958, **Ghana’s Kwame Nkrumah** quickly stepped in with an emergency loan to keep Guinea's new treasury afloat.",
        },
        modern: {
          expression: 'happy',
          text: "Independence also launched **Les Ballets Africains**, Guinea's celebrated national dance and percussion troupe that carried djembe rhythms around the globe!",
        },
        recap: {
          expression: 'determined',
          text: "Time for Chapter 03—climb into misty Fouta Djallon gorges and UNESCO's cloud-forest Mount Nimba ridge.",
        },
      },
    },
    country: {
      intro:
        'Spanning Atlantic mangrove estuaries, terraced sandstone highlands, broad savannah plains, and dense southeastern rainforests, Guinea packs four distinct ecological regions into one compact country.',
      landscapeOverview:
        'Coastal **Lower Guinea** wraps around Conakry’s narrow Kaloum Peninsula before climbing onto the stepped sandstone plateau of **Fouta Djallon** (peaking at **Mount Loura, 1,538 m**), sloping eastward into **Upper Guinea’s** Niger River plains and south to **Forest Guinea**, crowned by **Mount Nimba (1,752 m)**.',
      climateAndEcosystems:
        'Heavy Atlantic monsoon rains drench Conakry and coastal hillsides between May and October, feeding mountain cloud forests and dry woodland savannahs where endangered **western chimpanzees** and **pygmy hippos** shelter.',
      features: [
        {
          name: 'Fouta Djallon Highlands',
          category: 'Mountain',
          coords: [-12.25, 11.30],
          metric: 'Up to 1,538 m at Mount Loura',
          summary: 'Sandstone plateau nickamed West Africa’s "Water Tower" for feeding major continental rivers.',
        },
        {
          name: 'Mount Nimba Strict Nature Reserve',
          category: 'National Park',
          coords: [-8.383, 7.622],
          metric: '1,752 m summit; UNESCO site shared with Côte d’Ivoire',
          summary: 'Mist-shrouded iron-rich ridge sheltering tool-using chimpanzees and the unique viviparous Nimba toad.',
        },
        {
          name: 'Upper Niger River Basin',
          category: 'River',
          coords: [-10.85, 10.10],
          metric: 'Source of the ~4,180-km Niger River',
          summary: 'Highland streams unite near Kouroussa and Siguiri before sweeping northeast toward Mali.',
        },
        {
          name: 'Îles de Los',
          category: 'Island',
          coords: [-13.80, 9.48],
          metric: 'Volcanic archipelago ~5 km off Conakry',
          summary: 'Palm-fringed granite and nepheline-syenite islands shielding Conakry’s deep-water port.',
        },
      ],
      majorCities: [
        { name: 'Conakry', role: 'Atlantic Peninsula Capital & Port', coords: [-13.5784, 9.6412] },
        { name: 'Kankan', role: 'Upper Guinea Cultural & University Hub', coords: [-9.3057, 10.3854] },
        { name: 'Labé', role: 'Heart of the Fouta Djallon Highlands', coords: [-12.2833, 11.3167] },
        { name: 'Nzérékoré', role: 'Southeastern Forest Region Capital', coords: [-8.8179, 7.7562] },
      ],
      recap: [
        'Guinea divides naturally into Lower coastal Guinea, Fouta Djallon highlands, Upper savannah, and Forest Guinea.',
        'The Fouta Djallon generates headwaters for the Niger, Senegal (Bafing), and Gambia rivers.',
        'Mount Nimba rises to 1,752 m along the southeastern border as a UNESCO World Heritage sanctuary.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Think of Guinea's **Fouta Djallon** as a giant rain-catching sponge: monsoon clouds hit cool cliffs, soak the sandstone, and pour outward across half of West Africa.",
        },
        landscape: {
          expression: 'surprised',
          text: "Right on the border with Côte d'Ivoire and Liberia, **Mount Nimba** rises like a sharp green ship hull out of grassy savannah—its clouds support species found nowhere else on Earth!",
        },
        climate: {
          expression: 'curious',
          text: "Conakry ranks among the rainiest capitals on the continent during August—yet just inland toward Kankan, golden dry-season harmattan winds take over by December.",
        },
        landmarks: {
          expression: 'happy',
          text: "Take a short boat hop off Conakry to the **Îles de Los**—their rounded volcanic coves reportedly inspired Robert Louis Stevenson's *Treasure Island* lore!",
        },
        recap: {
          expression: 'determined',
          text: "Onward to Chapter 04—discover rock-cracking chimpanzees, bauxite giants, and a world-changing West African percussion legacy.",
        },
      },
    },
    didYouKnow: {
      intro:
        'From riverhead geography and record-setting bauxite wealth to tool-using primates and UNESCO musical heritage, Guinea holds remarkable surprises.',
      items: [
        {
          category: 'Geography',
          title: 'Three Great West African Rivers Rise in Guinea’s Highlands',
          detail:
            'Rainfall across the **Fouta Djallon** and southern Guinea hills feeds the headwaters of the **Niger**, **Gambia**, and **Bafing** (main tributary of the **Senegal River**)—sustaining tens of millions of people far beyond Guinea’s borders.',
        },
        {
          category: 'Nature',
          title: 'Nimba and Bossou Chimpanzees Use Stone Tools—And Nimba Toads Give Live Birth',
          detail:
            'Inside southeastern Guinea’s **Mount Nimba** and nearby **Bossou** hills, wild chimpanzees famously crack oil-palm nuts using paired hammer and anvil stones, while the tiny **Mount Nimba viviparous toad** (*Nimbaphrynoides occidentalis*) skips the tadpole stage completely to birth live froglets.',
        },
        {
          category: 'Culture',
          title: 'Guinea Helped Turn the Djembe and Kora Into Global Concert Symbols',
          detail:
            'Founded in **1952** by choreographer **Fodéba Keïta** and elevated as Guinea’s national ensemble after independence, *Les Ballets Africains* toured dozens of countries—introducing audiences worldwide to Mandé **djembe** drumming and 21-string **kora** storytelling.',
        },
      ],
      recap: [
        'Fouta Djallon hills feed the Niger, Senegal, and Gambia river systems.',
        'Bossou and Mount Nimba shelter nut-cracking chimpanzees and live-bearing mountain toads.',
        'Guinea’s Les Ballets Africains popularised West African djembe music worldwide.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Live-bearing mountain toads, stone-tool chimpanzees, and globe-trotting djembe virtuosos—welcome to Chapter 04!",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "A toad that skips laying eggs in ponds? Because **Mount Nimba's** steep grassy ridges hold few steady pools, the Nimba toad evolved to carry babies inside until tiny froglets hop straight out!",
        },
        discoveriesB: {
          expression: 'happy',
          text: "And whenever you hear the crisp slap and warm bass of a **djembe** drum on stage anywhere on Earth, you're hearing music pioneered across Guinea and Mali!",
        },
        recap: {
          expression: 'proud',
          text: "Bravo! Guinea is stamped in MY ATLAS! Just northwest along the mangrove coast awaits Guinea-Bissau and its saltwater hippos!",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Bold 1958 independence, Fouta Djallon riverheads, and Mount Nimba rainforests—Guinea is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Mount Nimba Strict Nature Reserve', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/list/155/', year: '2024' },
    { title: 'Guinea Country Overview & Economic Data', publisher: 'World Bank', url: 'https://www.worldbank.org/en/country/guinea', year: '2024' },
    { title: 'Guinea: History, Geography & Flag', publisher: 'Encyclopædia Britannica', url: 'https://www.britannica.com/place/Guinea', year: '2024' },
  ],
};
