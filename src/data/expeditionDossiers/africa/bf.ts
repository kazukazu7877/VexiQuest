import type { CountryExpeditionDossier } from '../../../types/expedition';

export const BURKINA_FASO_DOSSIER: CountryExpeditionDossier = {
  code: 'bf',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Known proudly as the "Land of Upright People," Burkina Faso blends sandstone cliff sculptures, royal earth-painted courtyards, and West Africa’s grandest cinema festival.',
    locationExplanation:
      'A landlocked West African nation tucked across the Sahel-to-savannah transition zone, Burkina Faso borders Mali to the north and west, Niger to the east, and Benin, Togo, Ghana, and Côte d’Ivoire to the south.',
    nationalHighlight:
      'Ancient **Mossi** kingdoms, **Thomas Sankara’s** 1984 renaming, **FESPACO** pan-African cinema, and the painted earthen walls of **Tiébélé** define Burkina Faso.',
    krisA1: {
      expression: 'friendly',
      text: "Ne y waoogo! Welcome to Burkina Faso! One bold horizontal red-over-green banner, and right in the middle shines a crisp five-pointed golden star!",
    },
    krisA2: {
      expression: 'explaining',
      text: "Trace its borders on the map: Burkina Faso sits completely inland along the upper **Volta** rivers—the Black, White, and Red Voltas—linking Sahelian dunes to lush southern woodland.",
    },
    krisA3: {
      expression: 'curious',
      text: "Ready to explore towering sandstone columns at Sindou Peaks and Africa's premier film festival in Ouagadougou? Let's dive into Chapter 01.",
    },
  },
  chapters: {
    flag: {
      intro:
        'Adopted on **4 August 1984** alongside the country’s historic renaming from Upper Volta, Burkina Faso’s Pan-African flag pairs crimson red over emerald green with a radiant yellow star centred across the horizon.',
      adoptedDate: '4 August 1984',
      designerOrOrigin: 'Adopted by the National Council of the Revolution during the 1984 renaming of Burkina Faso',
      overview:
        'A 2:3 horizontal bicolour—red on the upper half, green below—charged at the exact centre with a five-pointed yellow star.',
      symbolsAndColors: [
        {
          name: 'Upper Red Band',
          hex: '#EF2B2D',
          proportionNote: 'Top horizontal half',
          officialMeaning:
            'Honours the revolutionary struggle and the blood shed by generations defending national dignity and sovereignty.',
        },
        {
          name: 'Lower Green Band',
          hex: '#009E49',
          proportionNote: 'Bottom horizontal half',
          officialMeaning:
            'Symbolises agricultural abundance, fertile river valleys, and natural renewal across savannah grasslands.',
        },
        {
          name: 'Centred Golden Star',
          hex: '#FCD116',
          proportionNote: 'Five-pointed star straddling the centre',
          officialMeaning:
            'Represents the guiding light of civic revolution, unity, and national hope—while echoing classic Pan-African colours.',
        },
      ],
      evolution: [
        {
          era: '1959–1984',
          title: 'Republic of Upper Volta Tricolour',
          summary:
            'Named for its three main rivers, Upper Volta flew three horizontal bands of black, white, and red representing the Black, White, and Red Volta.',
          colors: ['#000000', '#FFFFFF', '#EF2B2D'],
          layout: 'horizontal',
        },
        {
          era: '1984–Present',
          title: 'Flag of Burkina Faso',
          summary:
            'Unfurled on 4 August 1984—one year after Thomas Sankara took office—adopting Pan-African red, green, and gold.',
          colors: ['#EF2B2D', '#009E49', '#FCD116'],
          layout: 'horizontal',
        },
      ],
      recap: [
        'Adopted on 4 August 1984 when Upper Volta became Burkina Faso.',
        'Red honours sacrifice; green stands for agricultural abundance; the gold star guides unity.',
        'The pre-1984 flag used black, white, and red stripes named for the three Volta rivers.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Few countries changed both their name and their entire flag on the exact same anniversary—4 August 1984 marked a whole new chapter.",
        },
        anatomy: {
          expression: 'curious',
          text: "Notice how clean the geometry is: just two equal horizontal fields and a single gold star resting squarely over the meeting line.",
        },
        meanings: {
          expression: 'happy',
          text: "Because Burkina Faso's economy relies heavily on farming, cotton, and shea harvests, that lower emerald stripe feels especially close to daily life.",
        },
        evolution: {
          expression: 'surprised',
          text: "The older black-white-red tricolour was literally a geographical map of the **Black, White, and Red Volta** rivers—which also happened to look almost identical to the old German Empire flag!",
        },
        recap: {
          expression: 'determined',
          text: "Next stop Chapter 02—let's step inside centuries-old **Mossi** royal courts and learn how **Burkina Faso** earned its bilingual name.",
        },
      },
    },
    history: {
      intro:
        'Shaped by centuries-old **Mossi** kingdoms, French colonial **Upper Volta**, and the transformative **1984** renaming under **Thomas Sankara**, Burkina Faso draws strength from deep cultural continuity and civic pride.',
      ancientRoots:
        'Archaeological iron-smelting furnaces dating back over 2,000 years—preserved as a UNESCO World Heritage site—show thriving early metallurgy across the region. By the 11th to 15th centuries, the **Mossi** states (including **Ouagadougou**, **Yatenga**, and **Tenkodogo**) built resilient cavalry kingdoms ruled by the *Moogo Naaba*.',
      milestones: [
        {
          period: '1896–1960',
          title: 'French Upper Volta & Independence',
          summary:
            'Colonised by France in **1896** and organised as **Upper Volta** (*Haute-Volta*), the territory gained independence on **5 August 1960** under first president **Maurice Yaméogo**.',
          keyFigure: 'Maurice Yaméogo',
        },
        {
          period: '1983–1987',
          title: 'Thomas Sankara & the Birth of Burkina Faso',
          summary:
            'Revolutionary leader **Thomas Sankara** launched nationwide literacy, vaccination, and tree-planting drives, and on **4 August 1984** renamed the nation **Burkina Faso**—"Land of Upright People"—blending Mooré (*Burkina*) and Dyula (*Faso*).',
          keyFigure: 'Thomas Sankara',
        },
        {
          period: '2014–Present',
          title: 'Civic Transitions & Cultural Resilience',
          summary:
            'Popular civic mobilization ended 27 years of rule in **2014**, while recent years have seen military transitions focused on restoring security across Sahelian provinces alongside major gold and agricultural development.',
        },
      ],
      modernNation:
        'With **Mooré**, **Dyula**, **Fulfulde**, and **Bissa** elevated as official national languages alongside gold mining, cotton, shea butter, and vibrant arts, Burkina Faso continues forging a self-reliant cultural identity.',
      recap: [
        'Mossi kingdoms like Ouagadougou and Yatenga thrived for centuries before French rule.',
        'Upper Volta won independence on 5 August 1960.',
        'Thomas Sankara renamed the country Burkina Faso ("Land of Upright People") on 4 August 1984.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Look at the country's name itself: **Burkina** comes from Mooré meaning 'upright' or 'honourable,' while **Faso** comes from Dyula meaning 'fatherland'—two major languages united in one title.",
        },
        roots: {
          expression: 'curious',
          text: "At UNESCO-listed **Ancient Ferrous Metallurgy Sites** like Douroula and Tiwêga, giant clay blast furnaces turned iron ore into farming tools centuries before European contact.",
        },
        timeline: {
          expression: 'surprised',
          text: "During the 1980s, millions of trees were planted across Burkina Faso's Sahel border to slow desertification—an early forerunner of today's Great Green Wall!",
        },
        modern: {
          expression: 'happy',
          text: "Even today, every Friday morning in Ouagadougou, crowds still gather outside the **Moogo Naaba's** palace to watch the traditional *Faux Départ* royal ceremony!",
        },
        recap: {
          expression: 'determined',
          text: "Wait until Chapter 03—we're hiking eroded sandstone spires at **Sindou Peaks** and cooling off beneath **Karfiguéla Falls**.",
        },
      },
    },
    country: {
      intro:
        'Stretching from dry Sahelian dunes in the far north across gently rolling savannah plains down to sculpted sandstone escarpments in the southwest, Burkina Faso sits atop a broad West African plateau.',
      landscapeOverview:
        'Most of the country forms an undulating laterite plateau between 250 and 400 metres elevation, drained south by the **Mouhoun** (Black Volta), **Nakambé** (White Volta), and **Nazinon** (Red Volta). Only in the southwest near Banfora do jagged sandstone formations rise dramatically toward **Mount Tenakourou (749 m)**.',
      climateAndEcosystems:
        'Three clear rainfall belts sweep north to south: sparse Sahelian thorn scrub near Gorom-Gorom, central Sudanian savannah dotted with **shea** (*karité*) and **baobab** trees, and lush southern woodlands within the transboundary **W–Arly–Pendjari (WAP)** wildlife complex.',
      features: [
        {
          name: 'Sindou Peaks (Pics de Sindou)',
          category: 'Mountain',
          coords: [-5.1667, 10.65],
          metric: 'Eroded sandstone needles rising near Banfora',
          summary: 'Wind-and-rain-carved sandstone spires once used as natural lookout fortresses by Sénoufo communities.',
        },
        {
          name: 'Cascades de Karfiguéla',
          category: 'River',
          coords: [-4.819, 10.728],
          metric: 'Stepped sandstone waterfalls along the Comoé headwaters',
          summary: 'Series of cascading pools framed by mango orchards and sugarcane fields near Banfora.',
        },
        {
          name: 'W–Arly–Pendjari (WAP) Complex',
          category: 'National Park',
          coords: [1.46, 11.58],
          metric: 'UNESCO transboundary savannah ecosystem shared with Benin & Niger',
          summary: 'Vast protected savannah sheltering West African elephants, lions, hippos, and seasonal wetlands.',
        },
        {
          name: 'Mount Tenakourou',
          category: 'Mountain',
          coords: [-5.424, 10.752],
          metric: '749 m (highest peak in Burkina Faso)',
          summary: 'Sandstone summit near the Malian border marking the country’s highest elevation.',
        },
      ],
      majorCities: [
        { name: 'Ouagadougou', role: 'Capital & Pan-African Cultural Hub', coords: [-1.5197, 12.3714] },
        { name: 'Bobo-Dioulasso', role: 'Economic Second City & Music Capital', coords: [-4.2979, 11.1771] },
        { name: 'Koudougou', role: 'Central Plateau Textile & Rail City', coords: [-2.3627, 12.2526] },
        { name: 'Banfora', role: 'Southwestern Sugar & Waterfall Gateway', coords: [-4.7667, 10.6333] },
      ],
      recap: [
        'Burkina Faso spans dry northern Sahel scrub to lush southwestern sandstone hills around Banfora.',
        'The Black, White, and Red Volta rivers drain most of the central plateau southward into Ghana.',
        'Mount Tenakourou (749 m) is the highest point, while the WAP complex protects vital savannah wildlife.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Think of Burkina Faso as a grand climatic staircase—step south from Sahelian sand dunes near Niger toward cool mango groves and waterfalls near Côte d'Ivoire.",
        },
        landscape: {
          expression: 'surprised',
          text: "Walking through **Sindou Peaks** feels like wandering a stone labyrinth—millions of years of rain sculpted ancient seabed sandstone into towering chimneys!",
        },
        climate: {
          expression: 'curious',
          text: "See those broad-crowned trees scattered across central farms? Those are **shea trees**—women harvest and churn the nuts into golden *karité* butter shipped worldwide.",
        },
        landmarks: {
          expression: 'happy',
          text: "Bobo-Dioulasso's stunning **Old Mosque**, built in Sudano-Sahelian mud-brick style with protruding wooden beams, looks like a giant sculpted sandcastle!",
        },
        recap: {
          expression: 'determined',
          text: "Chapter 04 awaits—let's roll out the red carpet for Africa's biggest cinema festival and step inside painted earthen houses.",
        },
      },
    },
    didYouKnow: {
      intro:
        'From Africa’s Olympic-scale film festival in Ouagadougou to geometrically painted mud-brick royal palaces and ancient lost-wax bronze casting, Burkina Faso shines with artistry.',
      items: [
        {
          category: 'Culture',
          title: 'Ouagadougou Hosts FESPACO, Africa’s Largest Film Festival',
          detail:
            'Founded in **1969**, the biennial *Festival Panafricain du Cinéma et de la Télévision de Ouagadougou* (**FESPACO**) gathers filmmakers and audiences from across the continent to compete for the coveted **Étalon de Yennenga** (Golden Stallion) trophy.',
        },
        {
          category: 'Architecture',
          title: 'Tiébélé’s Royal Court Is Hand-Painted Using Earth, Chalk & Locust-Bean Polish',
          detail:
            'In southern Burkina Faso, **Kassena** women decorate windowless earthen walls of the UNESCO-listed **Royal Court of Tiébélé** (*Cour royale de Tiébélé*) with bold black, white, and red geometric murals sealed with natural locust-bean varnish.',
        },
        {
          category: 'Tradition',
          title: 'Master Artisans Keep Lost-Wax Bronze Casting Thriving in Ouagadougou',
          detail:
            'Around **Village Artisanal de Ouagadougou**, hereditary bronze smiths sculpt beeswax figurines, encase them in clay moulds, melt out the wax, and pour glowing molten bronze to craft intricate statuettes and ceremonial masks.',
        },
      ],
      recap: [
        'FESPACO in Ouagadougou has been Africa’s premier cinema showcase since 1969.',
        'Kassena women hand-paint UNESCO-listed mud-brick homes at the Royal Court of Tiébélé.',
        'Burkinabé artisans preserve centuries-old lost-wax bronze casting techniques.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Red-carpet films, murals painted with natural stone pigments, and glowing molten bronze—Chapter 04 is pure creativity!",
        },
        discoveriesA: {
          expression: 'happy',
          text: "At **FESPACO**, whole city avenues turn into open-air movie hubs—and the top prize, the **Golden Stallion**, honours legendary Mossi princess **Yennenga**!",
        },
        discoveriesB: {
          expression: 'curious',
          text: "In **Tiébélé**, every painted diamond, spiral, or zig-zag on a house wall carries a protective message or tells visitors who lives inside.",
        },
        recap: {
          expression: 'proud',
          text: "Barka! Burkina Faso is stamped in MY ATLAS! Ready to fly east to the misty highlands of **Burundi**?",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Mossi heritage, Sindou sandstone spires, and FESPACO's Golden Stallion—Burkina Faso is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Royal Court of Tiébélé & Ancient Ferrous Metallurgy Sites', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/bf', year: '2024' },
    { title: 'Burkina Faso Country Profile & Data', publisher: 'World Bank', url: 'https://www.worldbank.org/en/country/burkinafaso', year: '2023' },
    { title: 'FESPACO Official Festival History', publisher: 'FESPACO Ouagadougou', url: 'https://fespaco.bf', year: '2024' },
  ],
};
