import type { CountryExpeditionDossier } from '../../../types/expedition';

export const COTE_DIVOIRE_DOSSIER: CountryExpeditionDossier = {
  code: 'ci',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Rising from glittering lagoons around Abidjan and cocoa-rich rainforests in the west to ancient mud-mosque towns in the northern Sahel fringe, Côte d’Ivoire anchors coastal West African trade and culture.',
    locationExplanation:
      'Facing the Gulf of Guinea in Western Africa, Côte d’Ivoire shares land borders with Liberia and Guinea on the west, Mali and Burkina Faso across the north, and Ghana on the east.',
    nationalHighlight:
      'Supplying roughly two-fifths of Earth’s **cocoa beans**, preserving towering **Taï rainforest** pygmy hippos, and linking historic **Grand-Bassam** with modern **Yamoussoukro** define this republic.',
    krisA1: {
      expression: 'friendly',
      text: "Akwaba—welcome to Côte d'Ivoire! Care not to confuse orange-white-green at the flagpole with Ireland's green-white-orange!",
    },
    krisA2: {
      expression: 'explaining',
      text: "Notice two major centres on the map: political capital Yamoussoukro sits inland in central forest belt, while bustling lakeside Abidjan drives the nation's deep Atlantic port!",
    },
    krisA3: {
      expression: 'curious',
      text: "From UNESCO Grand-Bassam beaches to massive rainforests and world-leading cocoa orchards, let's dive into all four chapters!",
    },
  },
  chapters: {
    flag: {
      intro:
        'Adopted on **3 December 1959** eight months ahead of independence from France, Côte d’Ivoire’s vertical orange, white, and green tricolour honours both northern sunlit savannahs and lush southern coastal forests.',
      adoptedDate: '3 December 1959',
      designerOrOrigin: 'Adopted by the Legislative Assembly ahead of 7 August 1960 independence',
      overview:
        'Three equal vertical stripes in 2:3 ratio—burnt orange at the hoist, white at the centre, and emerald green at the fly.',
      symbolsAndColors: [
        {
          name: 'Orange Hoist Stripe',
          hex: '#F77F00',
          proportionNote: 'Hoist third',
          officialMeaning:
            'Symbolises the warm earth and northern savannah plains alongside vitality and national progress.',
        },
        {
          name: 'White Centre Stripe',
          hex: '#FFFFFF',
          proportionNote: 'Middle third',
          officialMeaning:
            'Represents peace, civic harmony, and pure national aspiration.',
        },
        {
          name: 'Green Fly Stripe',
          hex: '#009E60',
          proportionNote: 'Fly third',
          officialMeaning:
            'Represents dense southern coastal rainforests, agriculture, and enduring hope.',
        },
      ],
      evolution: [
        {
          era: 'Before 1959',
          title: 'French West Africa Tricolour Administration',
          summary:
            'During French colonial rule (1893–1958), official buildings in Grand-Bassam and Abidjan flew the French blue-white-red tricolour.',
          colors: ['#002395', '#FFFFFF', '#ED2939'],
          layout: 'vertical',
        },
        {
          era: '1959–Present',
          title: 'Republic of Côte d’Ivoire Orange–White–Green Tricolour',
          summary:
            'Chosen by Ivorian legislators in December 1959 and hoisted jubilantly across Abidjan on Independence Day, 7 August 1960.',
          colors: ['#F77F00', '#FFFFFF', '#009E60'],
          layout: 'vertical',
        },
      ],
      recap: [
        'Equal vertical orange (hoist), white (centre), and green (fly) stripes in 2:3 ratio.',
        'Orange celebrates northern savannah earth; green honours lush southern forests; white bridges both in peace.',
        'Never reverse it with Ireland: Côte d’Ivoire places orange right beside the flagpole.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Here's an easy Vexillology memory trick: Côte d'Ivoire puts warm **orange** right against the flagpole hoist (2:3), whereas Ireland puts green first in a wider 1:2 rectangle!",
        },
        anatomy: {
          expression: 'curious',
          text: "Think of the colours as a north-south compass turned sideways: sunny ochre-orange up in northern Korhogo savannahs meeting rich green coastal forests through peaceful white!",
        },
        meanings: {
          expression: 'happy',
          text: "Simple three-band design, clean high-contrast hues—yet instantly unmistakable whenever the wind lifts the orange hoist!",
        },
        evolution: {
          expression: 'explaining',
          text: "Legislators formally approved this design back on 3 December 1959 so citizens could rally under it well ahead of Independence Day in August 1960.",
        },
        recap: {
          expression: 'determined',
          text: "Next stop Chapter 02—let's meet the Kong Empire, Queen Abla Pokou's Baoulé legend, and coastal Grand-Bassam!",
        },
      },
    },
    history: {
      intro:
        'Crossed by northern trans-Saharan **Kong** and **Bouna** trading towns, western Akan **Baoulé** kingdoms, coastal French rule anchored at **Grand-Bassam**, and fast post-1960 cash-crop modernisation, Côte d’Ivoire blends over sixty ethnic heritages.',
      ancientRoots:
        'Long before European caravels dubbed the coast "Ivory Coast" for coastal ivory trade, **Mandé** and **Senufo** towns forged northern caravan cities like **Kong**, while Akan migrants led famously in oral epic by **Queen Abla Pokou** settled central **Baoulé** forests.',
      milestones: [
        {
          period: '17th–19th Century',
          title: 'Kong Kingdom & Atlantic Coastal Contacts',
          summary:
            'Under **Sekou Ouattara**, **Kong** blossomed as an Islamic scholarly savannah state (famed for earthen Sudano-Sahelian mosques), while southern lagoon kingdoms traded gold, kola nuts, and coastal ivory.',
          keyFigure: 'Queen Abla Pokou & Sekou Ouattara',
        },
        {
          period: '1893–1960',
          title: 'French Colony & Houphouët-Boigny’s Independence Drive',
          summary:
            'Declared a French colony in **1893** around **Grand-Bassam**, Ivorian planters rallied behind physician-statesman **Félix Houphouët-Boigny**, winning sovereign independence on **7 August 1960**.',
          keyFigure: 'Félix Houphouët-Boigny',
        },
        {
          period: '1983–Present',
          title: 'Yamoussoukro Capital & Economic Resurgence',
          summary:
            'In **1983**, birthplace **Yamoussoukro** became official political capital; recovering steadily from early-2000s political crises, modern Côte d’Ivoire stands among West Africa’s fastest-growing infrastructure hubs.',
        },
      ],
      modernNation:
        'Today Côte d’Ivoire leads global cocoa and cashew-processing supply chains, produces offshore energy, hosts regional financial institutions in Abidjan, and promotes solar electrification across rural regions.',
      recap: [
        'Northern Kong Islamic centres and central Baoulé Akan heritage flourished centuries ahead of 1893 French rule.',
        'Félix Houphouët-Boigny led the country to independence on 7 August 1960.',
        'Yamoussoukro became political capital in 1983 while seaside Abidjan remained commercial hub.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Why is Côte d'Ivoire formally known worldwide by its French name rather than an English translation? In 1985 the government requested every language keep 'Côte d'Ivoire' untranslated!",
        },
        roots: {
          expression: 'curious',
          text: "Up in northern Kong and Kaouara, flat clay-and-timber Sudano-Sahelian mosques preserved Islamic libraries centuries old along dusty caravan trails.",
        },
        timeline: {
          expression: 'happy',
          text: "Walk down leafy colonial avenues in **Grand-Bassam** today and you'll spot broad verandas preserved as a UNESCO World Heritage town where early governance began before yellow fever pushed headquarters to Bingerville and Abidjan!",
        },
        modern: {
          expression: 'explaining',
          text: "Over in Abidjan, sleek steel bridges span **Ébrié Lagoon** connecting sky-scraping Plateau towers with lively Treichville and Cocody neighborhoods.",
        },
        recap: {
          expression: 'determined',
          text: "Let's hike misty Mount Nimba and ancient Taï rainforest trees in Chapter 03!",
        },
      },
    },
    country: {
      intro:
        'Rising gently upward from sandy surf-pounded **Ébrié Lagoon** coasts across lush equatorial rainforests toward granite **Man highlands** and northern **Comoé** grasslands, Côte d’Ivoire forms a crisp geographical gradient.',
      landscapeOverview:
        'Four main rivers—**Cavally**, **Sassandra**, **Bandama**, and **Comoé**—drain southward into Atlantic lagoons; western highlands lift sharply along the Liberian–Guinean border to **Mount Richard-Molard (Mount Nimba, 1,752 m)** while northern open plains sweep peacefully across savanna parklands.',
      climateAndEcosystems:
        'Warm humid tropical rains nurture massive emergent mahogany and cocoa-belt trees inside **Taï National Park**—home to elusive **pygmy hippopotamuses** (*Choeropsis liberiensis*) and tool-using chimpanzees—while dry Harmattan dust turns northern skies hazy every winter.',
      features: [
        {
          name: 'Taï National Park',
          category: 'National Park',
          coords: [-7.12, 5.85],
          metric: 'UNESCO ~5,360 km² primary West African rainforest',
          summary: 'Last vast surviving primary rainforest refuge sheltering pygmy hippos and nut-cracking chimpanzees.',
        },
        {
          name: 'Mount Nimba (Mount Richard-Molard)',
          category: 'Mountain',
          coords: [-8.393, 7.624],
          metric: '1,752 m (highest point in Côte d’Ivoire, shared with Guinea)',
          summary: 'Mist-wrapped ironstone massif hosting unique mountain frogs and highland grasslands.',
        },
        {
          name: 'Historic Town of Grand-Bassam',
          category: 'Landmark',
          coords: [-3.738, 5.197],
          metric: 'UNESCO coastal barrier lagoon town',
          summary: 'Late-19th-century coastal administrative quarter set cleanly between ocean surf and quiet lagoon water.',
        },
      ],
      majorCities: [
        { name: 'Yamoussoukro', role: 'Official Political Capital', coords: [-5.2767, 6.8276] },
        { name: 'Abidjan', role: 'Lagoon Commercial Port & Largest City', coords: [-4.0083, 5.3599] },
        { name: 'Bouaké', role: 'Central Crossroads Trade City', coords: [-5.0303, 7.6939] },
        { name: 'San-Pédro', role: 'Western Deepwater Cocoa Port', coords: [-6.6363, 4.7485] },
      ],
      recap: [
        'Coastal barrier lagoons give way inland to equatorial forest and finally dry northern Comoé savannahs.',
        'Taï National Park preserves West Africa’s largest intact primary rainforest ecosystem.',
        'Mount Nimba rises to 1,752 m on the far western border near Man.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Four parallel rivers—Cavally, Sassandra, Bandama, and Comoé—cut cleanly north-to-south like straight green ribbons straight down to the Atlantic!",
        },
        landscape: {
          expression: 'surprised',
          text: "Inside **Taï National Park**, researchers watched wild West African chimpanzees use carefully picked stone hammers and wooden anvils to crack tough Panda nuts—passing techniques down across generations!",
        },
        climate: {
          expression: 'curious',
          text: "Warm forest humidity around Daloa and San-Pédro creates ideal shade canopies for delicate cocoa pods growing right along cacao tree trunks!",
        },
        landmarks: {
          expression: 'happy',
          text: "Near western Man, mist-soaked limestone waterfalls cascade beside suspended **liana vine bridges** woven completely out of strong jungle creepers!",
        },
        recap: {
          expression: 'determined',
          text: "Now explore world-leading cocoa orchards, UNESCO mud mosques, and towering Yamoussoukro stained glass in Chapter 04!",
        },
      },
    },
    didYouKnow: {
      intro:
        'Nearly half the world’s chocolate supply, towering stained-glass basilica domes, and centuries-old mud mosques set Côte d’Ivoire apart.',
      items: [
        {
          category: 'Innovation',
          title: 'Côte d’Ivoire Is the World’s Single Largest Cocoa Producer',
          detail:
            'Harvesting roughly **40%–45% of global cocoa beans** annually across small family orchards in central and western regions, Ivorian pods turn into chocolate enjoyed on every continent—increasingly processed domestically in San-Pédro and Abidjan.',
        },
        {
          category: 'Architecture',
          title: 'Yamoussoukro Houses One of the Largest Church Buildings on Earth',
          detail:
            'Completed in **1989** inspired by St Peter’s in Rome yet surrounded by savannah lawns, the **Basilica of Our Lady of Peace** lifts a sweeping cross-topped dome **158 metres high** with hand-painted French stained-glass windows.',
        },
        {
          category: 'Culture',
          title: 'Sudanese-Style Mud Mosques in Northern Villages Hold UNESCO Status',
          detail:
            'In northern towns like **Kong**, **Tengréla**, and **Kouto**, small cone-pinnacled mosques built with timber *toron* scaffolding stakes projecting out of earthen adobe walls received UNESCO inscription in **2021**.',
        },
      ],
      recap: [
        'Family farms in Côte d’Ivoire supply roughly two-fifths of global cocoa harvests each year.',
        'The Basilica of Our Lady of Peace in Yamoussoukro reaches 158 m with vast stained-glass walls.',
        'Eight northern clay-and-timber Sudano-Sahelian mosques earned UNESCO recognition in 2021.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Every square of dark chocolate likely started on an Ivorian tree trunk—plus northern mud mosques and a colossal savanna dome! Chapter 04 is live!",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Unlike apples or oranges growing out on branch tips, cacao pods burst straight out of thick shaded tree trunks—called *cauliflory* by botanists!",
        },
        discoveriesB: {
          expression: 'happy',
          text: "Check those timber wooden poles poking cleanly out of northern Kong's mosque walls: builders actually stand right atop them like permanent ladders when smoothing fresh rainproof mud after wet seasons!",
        },
        recap: {
          expression: 'proud',
          text: "Merci beaucoup! Côte d'Ivoire is stamped in MY ATLAS! Ready to travel inland to ancient Timbuktu libraries in Mali?",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Taï pygmy hippos, global cocoa groves, and northern earthen mosques—Côte d'Ivoire is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Taï National Park, Comoé, Grand-Bassam & Sudano-Sahelian Mosques', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/ci', year: '2024' },
    { title: 'Global Cocoa Production & Ivory Coast Economy', publisher: 'FAO / World Bank', url: 'https://www.worldbank.org/en/country/cotedivoire', year: '2023' },
    { title: 'National Symbols of Côte d’Ivoire', publisher: 'Présidence de la République de Côte d’Ivoire', url: 'https://www.presidence.ci', year: '2024' },
  ],
};
