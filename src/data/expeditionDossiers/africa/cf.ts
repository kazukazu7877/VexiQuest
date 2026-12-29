import type { CountryExpeditionDossier } from '../../../types/expedition';

export const CAR_DOSSIER: CountryExpeditionDossier = {
  code: 'cf',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Anchored near the geometric heart of the continent, the Central African Republic shelters emerald rainforest clearings filled with forest elephants, lowland gorillas, and UNESCO polyphonic song.',
    locationExplanation:
      'A landlocked nation spanning central savannahs and northern Congo-basin rainforests, it borders Chad to the north, Sudan and South Sudan to the east, the DRC and Republic of the Congo to the south, and Cameroon to the west.',
    nationalHighlight:
      'Barthélemy Boganda’s **five-colour flag**, **Dzanga-Sangha** forest elephants, **Bouar’s** ancient megaliths, and **Aka** polyphonic singing define the Central African Republic.',
    krisA1: {
      expression: 'friendly',
      text: "Bara ala! Welcome to the Central African Republic! Look at that unmistakable colour grid—four horizontal stripes crossed vertically by bright red, plus one golden star!",
    },
    krisA2: {
      expression: 'explaining',
      text: "Follow the broad **Ubangi River** along the southern border: that winding waterway cradles capital **Bangui** before joining the mighty Congo River downstream.",
    },
    krisA3: {
      expression: 'curious',
      text: "Ready to discover why one statesman blended European tricolour hues with Pan-African colours in 1958 and meet forest elephants at Dzanga Bai? Let's begin.",
    },
  },
  chapters: {
    flag: {
      intro:
        'Designed in **1958** by independence visionary **Barthélemy Boganda** and adopted on **1 December 1958**, the Central African Republic’s flag uniquely weaves together blue, white, green, yellow, and a vertical red band.',
      adoptedDate: '1 December 1958',
      designerOrOrigin: 'Designed by Barthélemy Boganda, founding father of the Central African Republic',
      overview:
        'Four equal horizontal bars—navy blue, white, green, and yellow from top to bottom—bisected centrally by a vertical red stripe of equal width, with a five-pointed yellow star in the upper-hoist blue canton.',
      symbolsAndColors: [
        {
          name: 'Navy Blue & White Stripes',
          hex: '#003082',
          proportionNote: 'Top two horizontal quarters (with white #FFFFFF below blue)',
          officialMeaning:
            'Blue represents the sky and freedom; white (#FFFFFF) symbolises peace and dignity—while also echoing France’s historic connection alongside red.',
        },
        {
          name: 'Green & Yellow Stripes',
          hex: '#289728',
          proportionNote: 'Lower two horizontal quarters (green over yellow #FFCE00)',
          officialMeaning:
            'Green represents southern equatorial forests and hope; yellow (#FFCE00) symbolises northern savannahs, mineral wealth, and hospitality.',
        },
        {
          name: 'Central Vertical Red Band',
          hex: '#D21034',
          proportionNote: 'Vertical stripe bisecting all four horizontal bars',
          officialMeaning:
            'Honours the shared humanity of all people and the blood shed in defending freedom and brotherhood.',
        },
        {
          name: 'Canton Golden Star',
          hex: '#FFCE00',
          proportionNote: 'Five-pointed star in the upper-hoist navy corner',
          officialMeaning:
            'Shines as a beacon of African unity, independence, and progress guiding the nation.',
        },
      ],
      evolution: [
        {
          era: '1903–1958',
          title: 'French Ubangi-Shari Banner',
          summary:
            'Before autonomy, the French territory of Ubangi-Shari flew the French blue-white-red tricolour.',
          colors: ['#002395', '#FFFFFF', '#ED2939'],
          layout: 'vertical',
        },
        {
          era: '1958–Present',
          title: 'Barthélemy Boganda Five-Colour Flag',
          summary:
            'Unchanged since 1 December 1958, preserving Boganda’s bridge between Pan-African and French colours.',
          colors: ['#003082', '#FFFFFF', '#289728', '#FFCE00', '#D21034'],
          layout: 'horizontal',
        },
      ],
      recap: [
        'Designed in 1958 by Barthélemy Boganda and flown continuously since 1 December 1958.',
        'Combines four horizontal stripes (blue, white, green, yellow) crossed by a central vertical red bar.',
        'The red vertical stripe honours shared human blood and brotherhood across Europe and Africa.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Spot the clever symmetry in **Barthélemy Boganda's** 1958 layout—read down the middle and you get **blue-white-red**, yet read the whole field and you get **Pan-African red, green, and gold**.",
        },
        anatomy: {
          expression: 'curious',
          text: "Not many national flags use **five full colours** without turning cluttered—having equal quarter-height horizontal bands keeps the whole grid crisp.",
        },
        meanings: {
          expression: 'happy',
          text: "Notice how Boganda framed the red stripe straight across the middle: he wanted it to declare that human blood is the same colour everywhere.",
        },
        evolution: {
          expression: 'surprised',
          text: "Even through political upheavals—including a brief empire era in the late 1970s—not a single stripe on the national flag was ever replaced!",
        },
        recap: {
          expression: 'determined',
          text: "Ready for Chapter 02? Let's trace **Ubangi-Shari** history, Boganda's independence vision, and modern peacebuilding.",
        },
      },
    },
    history: {
      intro:
        'Long a crossroads of **Ubangi**, **Gbaya**, **Banda**, and **Aka** communities between Sahelian trade routes and Congo-basin rivers, the territory became French **Ubangi-Shari** before gaining independence in **1960**.',
      ancientRoots:
        'Archaeological stone monuments near **Bouar** (*Tazunu* megaliths) reveal settled agricultural societies stretching back over 2,000 years. Later centuries brought riverine **Sango**-speaking trade networks along the **Ubangi** and trans-Saharan caravan pressures from northern states.',
      milestones: [
        {
          period: '1903–1959',
          title: 'Ubangi-Shari & Barthélemy Boganda’s Leadership',
          summary:
            'Colonised as **Ubangi-Shari** (*Oubangui-Chari*) inside French Equatorial Africa, the territory rallied behind **Barthélemy Boganda**, who founded the MESAN movement and became autonomous prime minister before dying tragically in a 1959 plane crash.',
          keyFigure: 'Barthélemy Boganda',
        },
        {
          period: '13 August 1960',
          title: 'Independence & the Sango National Language',
          summary:
            '**David Dacko** proclaimed independence on **13 August 1960**, while **Sango**—a lively river-trade lingua franca—cemented nationwide communication alongside French.',
          keyFigure: 'David Dacko',
        },
        {
          period: '2013–Present',
          title: 'Conflict Recovery & Reconciliation Efforts',
          summary:
            'After decades of instability—including Jean-Bédel Bokassa’s rule (1966–1979) and severe conflict since **2013**—communities, UN peacekeepers, and local accords continue working toward lasting peace and state recovery.',
        },
      ],
      modernNation:
        'Rich in timber, diamonds, gold, fertile river plains, and extraordinary rainforest biodiversity, the Central African Republic relies on **Sango** and **French** as co-official languages uniting diverse regions.',
      recap: [
        'Megalith builders around Bouar and Ubangi river traders shaped deep pre-colonial heritage.',
        'Barthélemy Boganda championed autonomy before independence arrived on 13 August 1960.',
        'Sango serves alongside French as an everyday national unifying language.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Every **29 March**, Central Africans still honour **Barthélemy Boganda**—remembered as the founding father who named the country and designed its flag.",
        },
        roots: {
          expression: 'curious',
          text: "Wait until you hear about **Sango**: originally spoken by Ngbandi river-boat traders along the Ubangi, it grew so useful that nearly the whole nation now speaks it.",
        },
        timeline: {
          expression: 'surprised',
          text: "In colonial times, French officials named the land **Ubangi-Shari** after two major rivers flowing in opposite directions—one south toward the Congo, one north toward Lake Chad!",
        },
        modern: {
          expression: 'happy',
          text: "Across town squares in Bangui, radio broadcasts, markets, and street songs flow effortlessly in melodic **Sango**!",
        },
        recap: {
          expression: 'determined',
          text: "Next up Chapter 03—let's step beneath giant rainforest canopies at **Dzanga-Sangha** and visit the **Ubangi** rapids.",
        },
      },
    },
    country: {
      intro:
        'Sitting on a gently rolling watershed plateau dividing Africa’s **Congo** and **Chad** river basins, the Central African Republic transitions smoothly from northern wooded grasslands into lush equatorial rainforest.',
      landscapeOverview:
        'Broad savannah hills averaging 600 metres separate north-flowing **Chari** tributaries from south-flowing **Ubangi** and **Sangha** rivers, rising modestly at the **Yadé Massif** along the Cameroon border to **Mount Ngaoui (1,410 m)**.',
      climateAndEcosystems:
        'Tropical monsoon rains nourish dense **Congo-basin** rainforests across the far southwest (**Dzanga-Sangha**), gallery forests along central rivers, and dry northern wooded savannahs bordering **Manovo-Gounda St. Floris National Park**.',
      features: [
        {
          name: 'Dzanga-Sangha Special Reserve',
          category: 'National Park',
          coords: [16.25, 2.9],
          metric: 'Part of the Sangha Trinational UNESCO World Heritage forest',
          summary: 'Mineral-rich forest clearings (*bais*) famous for gathering forest elephants, bongos, and western lowland gorillas.',
        },
        {
          name: 'Ubangi River at Bangui',
          category: 'River',
          coords: [18.583, 4.36],
          metric: '1,120 km major Congo tributary forming the southern DRC border',
          summary: 'Wide navigable river sweeping past Bangui’s rocky rapids and red-earth riverside hills.',
        },
        {
          name: 'Mount Ngaoui',
          category: 'Mountain',
          coords: [14.96, 6.76],
          metric: '1,410 m (country’s highest peak)',
          summary: 'Granite highland summit perched in the Yadé Massif straddling the Cameroon frontier.',
        },
        {
          name: 'Bouar Megaliths (Tazunu)',
          category: 'Landmark',
          coords: [15.596, 5.934],
          metric: 'Dozens of prehistoric granite standing-stone clusters',
          summary: 'Ancient upright stone pillars up to 3 metres tall erected along highland watershed ridges.',
        },
      ],
      majorCities: [
        { name: 'Bangui', role: 'Ubangi River Capital & Port', coords: [18.5582, 4.3947] },
        { name: 'Bimbo', role: 'Rapidly Growing Capital Suburb', coords: [18.4158, 4.2567] },
        { name: 'Berbérati', role: 'Western Forestry & Diamond Town', coords: [15.7922, 4.2611] },
        { name: 'Bambari', role: 'Central Ouaka River Crossroads', coords: [20.6757, 5.7679] },
      ],
      recap: [
        'A central plateau splits rivers north toward Lake Chad and south toward the Congo River.',
        'Southwestern Dzanga-Sangha forms part of a UNESCO trinational rainforest sanctuary.',
        'Mount Ngaoui (1,410 m) crowns the western Yadé Massif near Bouar’s ancient standing stones.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Picture a gentle saucer ridge right across the middle of the country—water on one side runs north to **Lake Chad**, while water on the other side joins the **Congo**.",
        },
        landscape: {
          expression: 'curious',
          text: "Near western **Bouar**, granite megaliths called **Tazunu** stand silently across grassy hills—some towering taller than an adult.",
        },
        climate: {
          expression: 'surprised',
          text: "Head into **Dzanga-Sangha** in the far southwest and the forest turns into a living cathedral of 50-metre mahogany trees and hidden jungle clearings!",
        },
        landmarks: {
          expression: 'happy',
          text: "At **Dzanga Bai**—nicknamed the 'Village of Elephants'—researchers can count **over 100 forest elephants** wading into salty mud pools all at once!",
        },
        recap: {
          expression: 'determined',
          text: "Chapter 04 next—let's listen to UNESCO-protected **Aka polyphonic singing** and check out the country's shimmering butterfly crafts.",
        },
      },
    },
    didYouKnow: {
      intro:
        'Complex vocal harmonies echoing through rainforest clearings, mineral mud baths for forest elephants, and butterfly-wing artwork make the Central African Republic unforgettable.',
      items: [
        {
          category: 'Culture',
          title: 'Aka Forest Peoples’ Polyphonic Singing Is UNESCO Masterpiece Heritage',
          detail:
            'Inscribed by UNESCO in **2008**, **Aka** communities perform intricate multi-voice *contrapuntal* songs in which singers spontaneously weave overlapping melodies and yodels without a single lead conductor.',
        },
        {
          category: 'Nature',
          title: 'Dzanga Bai Acts Like a Natural Rainforest Mineral Spa for Elephants',
          detail:
            'Beneath the sandy floor of **Dzanga Bai** lie mineral-rich waters that draw dozens of **African forest elephants** (*Loxodonta cyclotis*) daily to drink salt-rich mud and socialize.',
        },
        {
          category: 'Tradition',
          title: 'Bangui Artists Craft Intricate Portraits Using Real Fallen Butterfly Wings',
          detail:
            'Taking advantage of equatorial rainforest diversity, Bangui craftspeople arrange naturally shed iridescent wings of tropical **butterflies** (*papillons*) onto board to build shimmering mosaic landscapes and portraits.',
        },
      ],
      recap: [
        'Aka polyphonic vocal music is recognised by UNESCO as Masterpiece Intangible Heritage.',
        'Dzanga Bai’s mineral clearing gathers huge groups of elusive forest elephants.',
        'Local artisans in Bangui create shimmering mosaic art using natural fallen butterfly wings.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Forest choirs singing in four-part counterpoint, elephant mineral spas, and shimmering butterfly mosaics—Chapter 04!",
        },
        discoveriesA: {
          expression: 'curious',
          text: "Musicologists travel thousands of kilometres just to study **Aka polyphony**—every singer listens closely and invents an interlocking harmony line in real time.",
        },
        discoveriesB: {
          expression: 'happy',
          text: "And unlike towering savannah elephants, **forest elephants** at Dzanga Bai have smaller rounded ears and straight tusks built for slipping cleanly between rainforest trunks!",
        },
        recap: {
          expression: 'proud',
          text: "Singila mingi! Central African Republic is stamped in MY ATLAS! Ready to journey north into the Saharan arches of **Chad**?",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Boganda's five-colour flag, Dzanga Bai forest elephants, and Aka harmonies—Central African Republic is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Sangha Trinational & Polyphonic Singing of the Aka Pygmies', publisher: 'UNESCO World Heritage & ICH', url: 'https://whc.unesco.org/en/list/1380/', year: '2024' },
    { title: 'Central African Republic Country Profile', publisher: 'World Bank', url: 'https://www.worldbank.org/en/country/centralafricanrepublic', year: '2023' },
    { title: 'Dzanga-Sangha Protected Areas Overview', publisher: 'WWF / Dzanga-Sangha', url: 'https://dzanga-sangha.org', year: '2024' },
  ],
};
