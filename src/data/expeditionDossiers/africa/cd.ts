import type { CountryExpeditionDossier } from '../../../types/expedition';

export const DRC_DOSSIER: CountryExpeditionDossier = {
  code: 'cd',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Spanning the vast emerald **Congo River Basin** from a narrow Atlantic delta corridor east to Africa’s glacier-topped **Rwenzori** crest and roaring **Nyiragongo** lava craters, the Democratic Republic of the Congo is Earth’s biodiversity powerhouse.',
    locationExplanation:
      'Anchored at the heart of Central Africa and bordered by nine countries—Republic of the Congo, Central African Republic, South Sudan, Uganda, Rwanda, Burundi, Tanzania, Zambia, and Angola—the DRC is Africa’s second-largest nation.',
    nationalHighlight:
      'Africa’s second-largest **2,344,858 km²** expanse holds Earth’s deepest river, UNESCO **Virunga mountain gorillas**, endemic **okapi** forest giraffes, and vibrant **Kinshasa** *rumba* culture.',
    krisA1: {
      expression: 'friendly',
      text: "Mbote! Welcome to the Democratic Republic of the Congo! Notice that bold diagonal crimson-and-gold slash soaring upward across bright sky blue!",
    },
    krisA2: {
      expression: 'explaining',
      text: "Look at how closely Kinshasa sits beside Republic of the Congo's Brazzaville—just four kilometres across the mighty Congo River—while eastern borders climb steep Great Rift lakes!",
    },
    krisA3: {
      expression: 'curious',
      text: "Wait until you explore a glowing active volcano crater, Earth's second-largest rainforest, and why Congo's wild *bonobo* lives nowhere else on Earth!",
    },
  },
  chapters: {
    flag: {
      intro:
        'Adopted under the **18 February 2006 Constitution**, the DRC’s current sky-blue flag crossed diagonally by a yellow-bordered crimson stripe and bright upper-hoist gold star revives the clean brightness of its 1963–1971 republican banner.',
      adoptedDate: '20 February 2006 (descending from 1960–1963 and 1963–1971 designs)',
      designerOrOrigin: 'Constitutional Flag Commission (2006), reviving the post-independence diagonal sky-blue emblem',
      overview:
        'In 3:4 proportion, a bright sky-blue field traversed diagonally from bottom-hoist to top-fly by a crimson red stripe fimbriated in golden yellow, paired with a five-pointed yellow star in the upper-hoist corner.',
      symbolsAndColors: [
        {
          name: 'Sky Blue Field',
          hex: '#007FFF',
          proportionNote: 'Full diagonal-divided field',
          officialMeaning:
            'Symbolises peace, aspiration for national harmony, and the vast waterways of the Congo Basin.',
        },
        {
          name: 'Diagonal Red Band',
          hex: '#CE1021',
          proportionNote: 'Slanted centre stripe bordered in yellow',
          officialMeaning:
            'Commemorates the blood of citizens and martyrs who sacrificed for independence and dignity.',
        },
        {
          name: 'Golden Yellow Trim & Corner Star',
          hex: '#F7D618',
          proportionNote: 'Fimbriation edges plus five-pointed star in upper hoist',
          officialMeaning:
            'Yellow represents the nation’s immense mineral and natural wealth; the bright corner star heralds a radiant unified future.',
        },
      ],
      evolution: [
        {
          era: '1960–1963',
          title: 'Independence Six-Star Blue Banner',
          summary:
            'Raised on 30 June 1960 independence: a deep royal-blue field centred with one large gold star flanked along the hoist by six small gold stars (standing for the six initial provinces).',
          colors: ['#003580', '#F7D618'],
          layout: 'emblem',
        },
        {
          era: '1971–1997',
          title: 'Republic of Zaire Torch Banner',
          summary:
            'Under Mobutu Sese Seko’s renaming to Zaire, a green banner displayed a central yellow circle framing a raised forearm clutching a flaming torch.',
          colors: ['#009739', '#F7D618', '#CE1021'],
          layout: 'emblem',
        },
        {
          era: '2006–Present',
          title: 'Sky-Blue Diagonal Republic Flag',
          summary:
            'Replaced a transitional 1997–2006 royal-blue six-star revival with bright sky blue and the ascending red-and-gold diagonal stripe in February 2006.',
          colors: ['#007FFF', '#F7D618', '#CE1021'],
          layout: 'canton',
        },
      ],
      recap: [
        'Sky-blue ground honours peace; crimson red remembers sacrifices; gold symbolises mineral wealth.',
        'Watch the difference from Republic of the Congo (diagonal green-yellow-red): DRC uses sky blue + diagonal red-gold stripe + upper-left gold star.',
        'Current sky-blue proportions took effect with the 2006 Constitution.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Be sharp telling **DRC** apart from **Republic of the Congo**! Both fly a diagonal stripe, yet DRC flashes a bright **sky-blue** field and a gold corner star, while Republic of the Congo uses green-yellow-red!",
        },
        anatomy: {
          expression: 'curious',
          text: "Notice how thin yellow golden borders edge both sides of that bold red slash—without those clean yellow lines, red and blue would blur at long distance!",
        },
        meanings: {
          expression: 'happy',
          text: "Look how closely the upward diagonal motion from lower left toward top right echoes progressive optimism written straight into the 2006 Constitution!",
        },
        evolution: {
          expression: 'explaining',
          text: "In its eventful modern history, Congo evolved through six-star independence blue (1960), diagonal royal blue (1963), green-torch Zaire (1971), back to sky-blue in 2006!",
        },
        recap: {
          expression: 'determined',
          text: "Next stop Chapter 02—woven raffia art of the Kuba Kingdom, painful colonial extraction, 1960 independence, and Congolese resilience!",
        },
      },
    },
    history: {
      intro:
        'Shaped by central **Luba**, **Lunda**, **Kongo**, and **Kuba** royal kingdoms, brutal colonial exploitation under Belgium’s King Leopold II, cold-war turmoil around **Patrice Lumumba’s 1960** independence triumph, and resilient civic renewal, the DRC carries deep historical weight.',
      ancientRoots:
        'For millennia along the Congo Basin, **Bantu** farming kingdoms including the **Luba** (famed for carved *lukasa* memory boards), **Lunda**, and **Kuba Kingdom** developed refined raffia-palm velvet embroidery, ceremonial copper crosses, and sophisticated governance.',
      milestones: [
        {
          period: '1885–1960',
          title: 'Congo Free State, Belgian Congo & Copperbelt Rise',
          summary:
            'Claimed brutally in 1885 as the private **"Congo Free State"** by Belgium’s King Leopold II—causing immense loss of life in forced rubber harvesting before becoming Belgian Congo in 1908—Congolese labour built Katanga copper towns and Kinshasa before winning independence on **30 June 1960**.',
          keyFigure: 'King Kot aMbweeky & Patrice Lumumba',
        },
        {
          period: '1960–1997',
          title: 'Congo Crisis, Independence Struggles & Zaire Era',
          summary:
            'Following the 1961 assassination of elected Prime Minister **Patrice Lumumba** amid Cold War rivalries, **Mobutu Sese Seko** ruled for 32 years (1965–1997), renaming the nation **Zaire** before 1997–2003 regional wars reshaped central Africa.',
        },
        {
          period: '2006–Present',
          title: 'Democratic Constitution, Mineral Power & Cultural Voice',
          summary:
            'Adopting a new constitution in **2006**, the DRC remains Earth’s vital supplier of **cobalt and copper** for global clean-tech batteries while working toward eastern regional stability and forest protection.',
        },
      ],
      modernNation:
        'Holding over **60% of the Congo rainforest**, rich hydroelectric potential around **Inga Falls**, and global **UNESCO Congolese Rumba** music radiating from Kinshasa and Lubumbashi, the DRC plays an outsized environmental and economic role.',
      recap: [
        'Pre-colonial Kuba, Luba, and Kongo kingdoms created renowned geometric textiles and memory arts.',
        'Global outrage over King Leopold II’s rubber regime preceded Belgian colonial rule and independence on 30 June 1960.',
        'Patrice Lumumba remains an enduring symbol of Congolese sovereignty before 2006 constitutional renewal.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Look carefully at those carved wooden *lukasa* boards from the pre-colonial Luba Kingdom: colourful beads pinned into carved wood literally encoded royal lineages and geography like memory tablets!",
        },
        roots: {
          expression: 'curious',
          text: "Kuba artisans wove soft geometric velvet cloth strictly from fine shredded **raffia palm** leaves—an art still collected by museums worldwide!",
        },
        timeline: {
          expression: 'surprised',
          text: "After brutal rubber exploitation forced international reform in 1908, Congolese workers powered massive Katanga mines before soaring speeches marked Independence Day on **30 June 1960**!",
        },
        modern: {
          expression: 'happy',
          text: "And in 2021, UNESCO officially inscribed lively electric-guitar **Congolese Rumba** (jointly nominated by both Kinshasa and Brazzaville!) onto Humanity's Intangible Heritage list!",
        },
        recap: {
          expression: 'determined',
          text: "Head deep inside Earth's second-biggest rainforest—and up snowy equatorial Rwenzori peaks—in Chapter 03!",
        },
      },
    },
    country: {
      intro:
        'Cradled within a colossal bowl centered on the **Congo River**—straddling the **Equator** while soaring eastward into snowy **Rwenzori** alpine glaciers and steaming **Albertine Rift** volcanoes—the DRC holds immense ecological sweep.',
      landscapeOverview:
        'Broad flat emerald **Cuvette Centrale** peatlands and swamps anchor central provinces before southern highlands climb to mineral-rich **Katanga plateaus** and eastern borders lift dramatically along Rift Valley giants **Lake Kivu**, **Lake Tanganyika**, **Mount Nyiragongo** volcano, and **Mount Stanley / Margherita Peak (5,109 m)**.',
      climateAndEcosystems:
        'Equatorial rains nourish Earth’s second-largest rainforest—home to shy striped **okapi**, endemic **bonobos**, **Congo peafowl**, and the world’s largest tropical **peatland carbon store**—guarded across flagship parks like **Virunga**, **Salonga**, and **Garamba**.',
      features: [
        {
          name: 'Congo River & Inga Falls Rapids',
          category: 'River',
          coords: [13.62, -5.52],
          metric: '~4,700 km length · >220 m measured depth (Earth’s deepest river)',
          summary: 'Second-largest river by water flow on Earth, plunging down massive white-water cataracts below Kinshasa.',
        },
        {
          name: 'Virunga National Park & Mount Nyiragongo',
          category: 'National Park',
          coords: [29.25, -1.52],
          metric: 'UNESCO Africa’s oldest national park (1925) + active lava crater',
          summary: 'Mountain gorillas on emerald volcano slopes bordering a simmering basalt lava crater lake near Goma.',
        },
        {
          name: 'Mount Stanley / Margherita Peak (Rwenzori)',
          category: 'Mountain',
          coords: [29.872, 0.386],
          metric: '5,109 m (third-highest mountain in Africa, shared with Uganda)',
          summary: 'Mist-hung equatorial glaciers crowning the legendary "Mountains of the Moon" along the eastern border.',
        },
      ],
      majorCities: [
        { name: 'Kinshasa', role: 'Congo-Bank National Capital & Megacity', coords: [15.2663, -4.4419] },
        { name: 'Lubumbashi', role: 'Southeastern Katanga Copperbelt Capital', coords: [27.4794, -11.6876] },
        { name: 'Kisangani', role: 'Upper Congo River Rainforest Port (Boyoma Falls)', coords: [25.1908, 0.5153] },
        { name: 'Goma', role: 'Lake Kivu & Virunga Gateway City', coords: [29.2285, -1.6771] },
      ],
      recap: [
        'The DRC spans Earth’s second-largest tropical rainforest basin around the deep Congo River.',
        'Eastern borders feature Virunga mountain gorillas, active Mount Nyiragongo volcano, and icy 5,109-m Mount Stanley.',
        'Africa’s oldest national park—Virunga—was established in 1925 in eastern Congo.',
      ],
      krisCommentary: {
        intro: {
          expression: 'surprised',
          text: "Picture glaciers and snowfields sitting practically **ON THE EQUATOR** at 5,109 m Mount Stanley, while lush swampy **Salonga** lowlands bask in steamy jungle humidity only a flight away!",
        },
        landscape: {
          expression: 'curious',
          text: "Just downstream from Kinshasa, the smooth wide Congo River squeezes through **Livingstone / Inga Falls**—carrying over 40,000 cubic metres of water every second down raging bedrock steps!",
        },
        climate: {
          expression: 'explaining',
          text: "Because the Congo Basin straddles the Equator north and south cleanly, one tributary floods in June while southern rivers flood in December—keeping river volume steady year-round!",
        },
        landmarks: {
          expression: 'happy',
          text: "At **Kinshasa**, you can stand right along the Ngaliema river promenade and wave directly across the water to **Brazzaville**—Republic of the Congo's capital!",
        },
        recap: {
          expression: 'determined',
          text: "Step up closer in Chapter 04—check the deepest river on Earth, wild river-only bonobos, and two capitals staring across one water channel!",
        },
      },
    },
    didYouKnow: {
      intro:
        'The deepest river on Earth, the world’s closest neighbouring capital cities, and shy rainforest cousins found strictly south of Congo waters mark the DRC.',
      items: [
        {
          category: 'Geography',
          title: 'The Lower Congo Is the Deepest Measured River on Earth (>220 m)',
          detail:
            'Carving furious vortex canyons near Inga and Luozi before emptying past Matadi, hydrologists measured the lower **Congo River** plunging beyond **220 metres deep**—deep enough for darkened bottom channels where pale **blind river cichlid fish** (*Lamprologus lethops*) evolved without sunlight.',
        },
        {
          category: 'Nature',
          title: 'Wild Bonobos Live Nowhere on Earth Except Inside the DRC',
          detail:
            'Found strictly south of the wide **Congo River bend** (where peaceful primates couldn’t swim across to overlap chimpanzees north of the water), endangered **bonobos** (*Pan paniscus*) live exclusively in DRC forests and share **~98.7%** of human DNA.',
        },
        {
          category: 'Geography',
          title: 'Kinshasa and Brazzaville Are the World’s Closest Mainland Capital Pair',
          detail:
            'Facing directly opposite one another across the calm 4-kilometre-wide **Pool Malebo**, **Kinshasa** (DRC) and **Brazzaville** (Republic of the Congo) stand closer than any other pair of national capitals separated only by a river (outside Vatican/Rome enclave).',
        },
      ],
      recap: [
        'Measured beyond 220 m deep, the Congo River is the deepest river on Earth.',
        'Wild bonobos inhabit only the DRC’s central forests south of the Congo River.',
        'Kinshasa and neighbouring Brazzaville sit directly across the four-kilometre Pool Malebo channel.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Lightless 220-metre river canyons, peace-loving bonobos separated by one wide bend, and twin capitals waving across Pool Malebo—Chapter 04!",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Even though two capitals face each other barely four km across calm Pool Malebo between Kinshasa and Brazzaville, not a single road bridge crosses there yet—everyone rides ferries or tiny speedboats!",
        },
        discoveriesB: {
          expression: 'happy',
          text: "Inside **Cuvette Centrale**, newly mapped deep peat moss wetlands actually lock away roughly three years' worth of entire global fossil emissions safely underground!",
        },
        recap: {
          expression: 'proud',
          text: "Matondo mingi! The DRC is stamped in MY ATLAS! Ready to step northwest into forested equatorial Gabon?",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Virunga mountain gorillas, Earth's deepest river, and Kinshasa-Brazzaville ferries—DRC is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Virunga, Salonga, Garamba, Kahuzi-Biega & Okapi Wildlife Reserves', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/cd', year: '2024' },
    { title: 'Congo River Depth Hydrological Survey', publisher: 'American Museum of Natural History / USGS', url: 'https://www.amnh.org', year: '2023' },
    { title: 'Democratic Republic of the Congo Overview', publisher: 'World Bank / INS RDC', url: 'https://www.worldbank.org/en/country/drc', year: '2023' },
  ],
};
