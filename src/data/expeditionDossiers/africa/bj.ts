import type { CountryExpeditionDossier } from '../../../types/expedition';

export const BENIN_DOSSIER: CountryExpeditionDossier = {
  code: 'bj',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Running like a slender vertical keyhole from golden Gulf of Guinea lagoons northward to savannah national parks along the Niger River, Benin preserves powerful memories of West African kingdoms and coastal resilience.',
    locationExplanation:
      'Situated in Western Africa tucked cleanly between Togo on the west and Nigeria on the east, Benin stretches inland to meet Burkina Faso and Niger.',
    nationalHighlight:
      'Royal earth-bas-relief palaces of the **Kingdom of Dahomey** at **Abomey**, stilt houses rising above shallow **Lake Nokoué** at **Ganvié**, and renowned Vodun heritage centres define Benin.',
    krisA1: {
      expression: 'friendly',
      text: "Bienvenue! Welcome to Benin! Look closely at the colours—green, sunny yellow, and crimson red arranged with a vertical stripe on the hoist and two horizontal bands on the fly!",
    },
    krisA2: {
      expression: 'explaining',
      text: "Follow Benin up the map: bustling Cotonou sits beside Atlantic lagoons while official capital Porto-Novo faces east toward Nigeria and northern Benin reaches the Niger River!",
    },
    krisA3: {
      expression: 'curious',
      text: "Wait until you explore an entire bamboo town floating cleanly atop Lake Nokoué and learn about Abomey's royal kings and women regiments—shall we begin?",
    },
  },
  chapters: {
    flag: {
      intro:
        'Originally hoisted on **16 November 1959** ahead of 1960 independence (with a 1975–1990 Marxist red-star green banner interlude), Benin restored its classic vertical-green and horizontal-yellow-and-red Pan-African flag cleanly in **1990**.',
      adoptedDate: '16 November 1959 (restored 1 August 1990)',
      designerOrOrigin: 'Adopted under pre-independence Republic of Dahomey legislation (1959)',
      overview:
        'In 2:3 ratio, a vertical emerald-green hoist band filling two-fifths of the width meets two equal horizontal fly stripes of bright yellow on top and deep red below.',
      symbolsAndColors: [
        {
          name: 'Vertical Green Band',
          hex: '#008751',
          proportionNote: 'Hoist side (two-fifths width)',
          officialMeaning:
            'Celebrates Benin’s fertile southern oil palms, greenery, and national hope for renewal.',
        },
        {
          name: 'Upper Yellow Band',
          hex: '#FCD116',
          proportionNote: 'Top horizontal half of the fly',
          officialMeaning:
            'Symbolises the country’s golden sun, savannah riches, and enduring optimism.',
        },
        {
          name: 'Lower Red Band',
          hex: '#E8112D',
          proportionNote: 'Bottom horizontal half of the fly',
          officialMeaning:
            'Honours the courage of ancestors who built and defended the nation.',
        },
      ],
      evolution: [
        {
          era: '1959–1975',
          title: 'Republic of Dahomey Original Tri-Band',
          summary:
            'Hoisted across Porto-Novo before 1 August 1960 independence and retained throughout the nation’s first fifteen sovereign years.',
          colors: ['#008751', '#FCD116', '#E8112D'],
          layout: 'vertical',
        },
        {
          era: '1975–1990',
          title: 'People’s Republic of Benin Green & Red-Star Flag',
          summary:
            'Upon renaming Dahomey to Benin in 1975, the revolutionary government switched to an all-green field with a five-pointed red canton star.',
          colors: ['#008751', '#E8112D'],
          layout: 'solid',
        },
        {
          era: '1990–Present',
          title: 'Restored Constitutional Republic Banner',
          summary:
            'Following Benin’s landmark 1990 democratic National Conference, citizens proudly restored the original 1959 Pan-African flag.',
          colors: ['#008751', '#FCD116', '#E8112D'],
          layout: 'vertical',
        },
      ],
      recap: [
        'Green vertical hoist plus horizontal yellow-over-red fly form Benin’s distinct Pan-African layout.',
        'Originally raised in 1959, temporarily replaced 1975–1990, then restored permanently in 1990.',
        'Yellow represents sunshine and savannah wealth; green evokes greenery and hope; red honours ancestral courage.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Notice how cleanly Pan-African colours rearrange across West Africa: Madagascar, Guinea-Bissau, and Benin all share this distinct 'T-bar' layout!",
        },
        anatomy: {
          expression: 'curious',
          text: "Careful not to confuse Benin (green vertical left + yellow over red) with Madagascar (white vertical left + red over green) or Guinea-Bissau (red vertical left with a black star)!",
        },
        meanings: {
          expression: 'happy',
          text: "Green literally stretches vertically along the flagpole side linking southern oil-palm coasts with northern savannahs!",
        },
        evolution: {
          expression: 'surprised',
          text: "In 1990, Benin hosted West Africa's trendsetting peaceful democratic National Conference—and brought back the beloved 1959 tricolour at the very same moment!",
        },
        recap: {
          expression: 'determined',
          text: "Next stop Chapter 02—let's explore Abomey's royal clay bas-reliefs, Ouidah's painful coastal history, and modern Cotonou!",
        },
      },
    },
    history: {
      intro:
        'Shaped by the centralised **Kingdom of Dahomey**, coastal **Allada** and **Porto-Novo** realms, painful Atlantic slave-port memory at **Ouidah**, colonial rule, and Africa’s pioneering **1990 National Conference**, Benin holds rich historical lessons.',
      ancientRoots:
        'Fon and Aja peoples built organized fortified kingdoms including **Allada** and **Abomey** (Kingdom of Dahomey, founded c. 1600), famed across West Africa for sculpted royal *appliqué* tapestries, brasswork, and elite female military regiments known locally as the **Mino** (*Agojie*).',
      milestones: [
        {
          period: '17th–19th Century',
          title: 'Kingdom of Dahomey & Coastal Atlantic Ports',
          summary:
            'From royal **Abomey**, kings expanded south to maritime **Ouidah**, turning coastal forts into tragic hubs of the transatlantic slave trade commemorated today by Ouidah’s **Gate of No Return** memorial.',
          keyFigure: 'King Ghezo & King Béhanzin',
        },
        {
          period: '1894–1960',
          title: 'French Dahomey Conquest & Independence',
          summary:
            'Despite fierce resistance led by **King Béhanzin** until **1894**, France folded Dahomey into French West Africa before **Hubert Maga** steered the republic to full independence on **1 August 1960**.',
        },
        {
          period: '1975–Present',
          title: 'Renaming to Benin & 1990 Democratic Transition',
          summary:
            'Renamed the **People’s Republic of Benin** in 1975 (referencing the historic Bight of Benin), the country pioneered a peaceful multi-party democratic transition in **1990** celebrated across Africa.',
        },
      ],
      modernNation:
        'Modern Benin serves as a busy maritime trade gateway via **Port of Cotonou**, exports cotton and cashews, and invests in cultural heritage restoration—welcoming returned royal Abomey bronze and carved throne treasures.',
      recap: [
        'The Kingdom of Dahomey developed famed royal palace arts and disciplined Agojie women regiments at Abomey.',
        'Coastal Ouidah preserves sobering monuments to those forcibly embarked across the Atlantic.',
        'In 1990, Benin’s peaceful National Conference modelled civilian multi-party transition in West Africa.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Benin's name wasn't always 'Benin'—between 1960 and 1975 the nation carried the name Republic of Dahomey!",
        },
        roots: {
          expression: 'curious',
          text: "At Abomey's UNESCO Royal Palaces, kings left polychrome earth bas-reliefs carved directly into thick mud walls serving like visual history books!",
        },
        timeline: {
          expression: 'surprised',
          text: "Benin's historic women warriors—called *Mino* ('our mothers') in Fon or *Agojie*—inspired recent global historical films and museums!",
        },
        modern: {
          expression: 'proud',
          text: "Many centuries-old carved royal thrones and statues looted in 1892 recently returned home to Benin from European museums for public display!",
        },
        recap: {
          expression: 'determined',
          text: "Let's drift smoothly across coastal lagoons and up to Pendjari wildlife waterholes in Chapter 03!",
        },
      },
    },
    country: {
      intro:
        'Stretching **700 kilometres north-to-south** while measuring barely 125 km wide along its Atlantic coast, Benin transitions neatly from sandy coconut barrier lagoons into granite central plateaus and lush northern **Atacora** waterfalls.',
      landscapeOverview:
        'Warm Atlantic waves break along coconut barrier spits sheltering shallow coastal lagoons (**Lake Nokoué** and **Lake Ahémé**); inland, rolling clay plateaus (**Terre de Barre**) rise steadily northwest toward the **Atacora Mountains** (**Mount Sokbaro at 658 m**) and northeast into the **Niger River** plains around **Pendjari National Park**.',
      climateAndEcosystems:
        'Southern Benin catches two annual wet seasons nurturing dense oil palms and mangroves, whereas northern savannahs toggle between green monsoon months and dry dusty winter breezes—sheltering West African lions, elephants, and cheetahs inside **Pendjari Biosphere Reserve**.',
      features: [
        {
          name: 'Lake Nokoué & Ganvié Stilt Town',
          category: 'Lake',
          coords: [2.391, 6.467],
          metric: 'Coastal brackish lagoon supporting ~30,000 residents on bamboo stilts',
          summary: 'Historic wooden stilt community crossed entirely by wooden dugouts and floating markets.',
        },
        {
          name: 'Pendjari National Park',
          category: 'National Park',
          coords: [1.52, 11.2],
          metric: 'UNESCO ~4,800 km² savannah sanctuary (WAP Complex)',
          summary: 'One of West Africa’s finest remaining refuges for savanna elephants, hippos, and lions.',
        },
        {
          name: 'Royal Palaces of Abomey',
          category: 'Landmark',
          coords: [1.988, 7.185],
          metric: 'UNESCO earthen royal compound spanning 47 hectares',
          summary: 'Twelve consecutive royal mud-wall palaces preserving Dahomey dynastic reliefs and thrones.',
        },
      ],
      majorCities: [
        { name: 'Porto-Novo', role: 'Constitutional Capital & Lagoon Town', coords: [2.6289, 6.4969] },
        { name: 'Cotonou', role: 'Largest City, Seaport & Economic Capital', coords: [2.3912, 6.3703] },
        { name: 'Abomey-Calavi / Abomey', role: 'Historic Royal Heartland', coords: [1.9912, 7.1829] },
        { name: 'Parakou', role: 'Northern Savannah Crossroads City', coords: [2.6270, 9.3372] },
      ],
      recap: [
        'Benin forms a tall narrow north-south corridor bridging Gulf of Guinea lagoons with the Niger Basin.',
        'Atacora uplands crown northwest Benin while Pendjari protects rare West African savannah wildlife.',
        'Porto-Novo serves as constitutional capital while Cotonou hosts international government ministries and commerce.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Wait—did you spot both capital trivia points? Constitutional capital **Porto-Novo** preserves colonial and Yoruba heritage while larger **Cotonou** runs the ocean port and executive ministries!",
        },
        landscape: {
          expression: 'surprised',
          text: "Up along the northwest Pendjari cliffs, rushing river falls tumble right over sandstone ledges where elephants gather at dusk!",
        },
        climate: {
          expression: 'curious',
          text: "Southern Benin gets two distinct rainy seasons a year while northern towns near the Niger wait for one dramatic June–September wet season.",
        },
        landmarks: {
          expression: 'happy',
          text: "Wait until you walk across colourful *Zémidjan* motorcycle-taxi streets in Cotonou—Benin even has an astonishing stilt village right across Lake Nokoué!",
        },
        recap: {
          expression: 'determined',
          text: "Climb aboard a carved wooden canoe in Chapter 04—let's visit floating Ganvié and Benin's twin-capital puzzle!",
        },
      },
    },
    didYouKnow: {
      intro:
        'West Africa’s largest floating bamboo town, living earthen tower villages, and vibrant textile traditions highlight Benin.',
      items: [
        {
          category: 'Architecture',
          title: 'Ganvié’s 30,000 Residents Live Entirely on Bamboo Stilts Over Water',
          detail:
            'Founded in the 17th–18th centuries by **Tofinu** people seeking refuge from coastal cavalry raiders who avoided deep water, **Ganvié** rises entirely on ironwood and bamboo pilings across Lake Nokoué—complete with floating canoe markets, schools, and fish pens.',
        },
        {
          category: 'Tradition',
          title: 'Vodun Is Officially Recognised With Its Own National Holiday',
          detail:
            'Often misunderstood abroad, ancestral **Vodun** practices emphasize harmony between ancestors, nature, and community; Benin officially honours Vodun heritage every **10 January** across vibrant coastal Ouidah festivals.',
        },
        {
          category: 'Culture',
          title: 'Koutammakou Mud-Tower Homes Feature on UNESCO’s World Heritage List',
          detail:
            'In northern Atacora valleys shared with neighbouring Togo, **Batammariba** builders construct sculptural two-storey conical earthen **Takienta** mud-tower homesteads designed to keep grain dry aloft and shelter cattle calmly below.',
        },
      ],
      recap: [
        'Tofinu families founded lake-stilt town Ganvié across Lake Nokoué using canoes instead of roads.',
        'Benin celebrates traditional Vodun cultural heritage officially every January 10 in Ouidah.',
        'Two-storey earthen Takienta tower homes anchor traditional Atacora mountain villages.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "A whole wooden town floating on stilts, ancestral mud castles, and January Ouidah celebrations—Chapter 04 is unforgettable!",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Even going to buy breakfast in Ganvié means paddling a silent pirogue canoe up beside wooden shop boats!",
        },
        discoveriesB: {
          expression: 'happy',
          text: "And northern Takienta earthen towers double cleanly as cool family kitchens, granary roofs, and fortified homesteads all in sculpted clay!",
        },
        recap: {
          expression: 'proud',
          text: "Akpé! Benin is stamped in MY ATLAS! Ready to sail out across the Atlantic to volcanic Cabo Verde?",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Ganvié stilt canals, Abomey palace reliefs, and Pendjari lions—Benin is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Royal Palaces of Abomey & Koutammakou Cultural Landscape', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/bj', year: '2024' },
    { title: 'Benin — Facts, Constitution & National Symbols', publisher: 'Government of the Republic of Benin / Britannica', url: 'https://www.worldbank.org/en/country/benin', year: '2023' },
    { title: 'Pendjari Biosphere Reserve Profile', publisher: 'African Parks / UNESCO MAB', url: 'https://www.africanparks.org/the-parks/pendjari', year: '2024' },
  ],
};
