import type { CountryExpeditionDossier } from '../../../types/expedition';

export const COMOROS_DOSSIER: CountryExpeditionDossier = {
  code: 'km',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Known affectionately as the "Perfume Isles" for fragrant ylang-ylang blossoms and vanilla pods, Comoros rises as an emerald volcanic archipelago in the turquoise Mozambique Channel.',
    locationExplanation:
      'An island nation off southeastern Africa at the northern entrance to the Mozambique Channel, Comoros lies roughly halfway between northern Madagascar and the coast of Mozambique.',
    nationalHighlight:
      'Four-island **crescent-and-stars flag**, active **Mount Karthala** volcano, Swahili–Arab **spice sultanates**, and living-fossil **coelacanth** fish define Comoros.',
    krisA1: {
      expression: 'friendly',
      text: "Kwezi! Welcome to Comoros! Count those four bright horizontal stripes and four crisp white stars nestled beside a crescent in the green triangle!",
    },
    krisA2: {
      expression: 'explaining',
      text: "Zoom into the northern Mozambique Channel: **Grande Comore**, **Mohéli**, and **Anjouan** form the Union of the Comoros, while nearby **Mayotte** sits just southeast.",
    },
    krisA3: {
      expression: 'curious',
      text: "Wait until you smell sweet ylang-ylang distilleries along volcanic slopes and meet a 400-million-year-old fish swimming offshore—ready for Chapter 01?",
    },
  },
  chapters: {
    flag: {
      intro:
        'Adopted on **23 December 2001** (entered into full force in **January 2002**) alongside a new federal constitution, Comoros’s vibrant banner unites four horizontal island colours with an Islamic crescent and four stars.',
      adoptedDate: '23 December 2001 (official entry into force January 2002)',
      designerOrOrigin: 'Union of the Comoros constitutional design (2001)',
      overview:
        'Four equal horizontal bands in 3:5 ratio—yellow, white, red, and blue from top to bottom—overlaid at the hoist by a green isosceles triangle containing a white waxing crescent and four vertical white five-pointed stars.',
      symbolsAndColors: [
        {
          name: 'Four Horizontal Stripes (Yellow, White, Red, Blue)',
          hex: '#FFC61E',
          proportionNote: 'Yellow (#FFC61E), White (#FFFFFF), Red (#CE1126), Blue (#3A75C4)',
          officialMeaning:
            'Each stripe stands for one of the four main islands of the archipelago: yellow for Mohéli (*Mwali*), white (#FFFFFF) for Mayotte (*Maore*), red (#CE1126) for Anjouan (*Ndzuwani*), and blue (#3A75C4) for Grande Comore (*Ngazidja*).',
        },
        {
          name: 'Green Hoist Triangle & White Crescent',
          hex: '#3D8E33',
          proportionNote: 'Isosceles triangle reaching the midpoint; crescent #FFFFFF',
          officialMeaning:
            'Green represents Islam—the faith of the Comorian people—alongside lush volcanic vegetation; the white crescent also symbolises Islam and peaceful renewal.',
        },
        {
          name: 'Four Vertical White Stars',
          hex: '#FFFFFF',
          proportionNote: 'Lined upright inside the crescent’s open horn',
          officialMeaning:
            'Echo the four stripes by representing the four islands of the Comorian archipelago.',
        },
      ],
      evolution: [
        {
          era: '1978–2001',
          title: 'Green Crescent Banner',
          summary:
            'Earlier post-independence flags featured an all-green field with a diagonal white crescent and four stars.',
          colors: ['#3D8E33', '#FFFFFF'],
          layout: 'emblem',
        },
        {
          era: '2001–Present',
          title: 'Union of the Comoros Four-Island Flag',
          summary:
            'Added four distinct island colours in late 2001 to celebrate equal autonomy among the archipelago’s islands.',
          colors: ['#FFC61E', '#FFFFFF', '#CE1126', '#3A75C4', '#3D8E33'],
          layout: 'horizontal',
        },
      ],
      recap: [
        'Yellow, white, red, and blue stripes match Mohéli, Mayotte, Anjouan, and Grande Comore.',
        'The green triangle and white crescent symbolise Islam and lush island landscapes.',
        'Adopted in late 2001 when the Union of the Comoros was established.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Everything on the Comoros flag comes in **fours**—four horizontal colours, four crisp stars, all nodding to the four volcanic islands of the archipelago.",
        },
        anatomy: {
          expression: 'curious',
          text: "Look how neatly those **four white stars** stack straight down inside the crescent moon—no crowding, super easy to spot.",
        },
        meanings: {
          expression: 'happy',
          text: "Yellow for Mohéli, white for Mayotte, red for Anjouan, blue for Grande Comore—each island essentially flies its own stripe together on one national flag!",
        },
        evolution: {
          expression: 'surprised',
          text: "Between 1975 and 2001, Comoros changed its flag **six times** as different governments adjusted the crescent's angle or added Arabic calligraphy before settling on this colourful 2001 layout!",
        },
        recap: {
          expression: 'determined',
          text: "All aboard for Chapter 02—let's sail ancient Swahili–Arab dhow routes to Comorian **spice sultanates**.",
        },
      },
    },
    history: {
      intro:
        'Settled by Bantu, Austronesian, and Arab-Persian seafarers along Indian Ocean monsoon winds, Comoros blossomed into fortified **Swahili–Arab spice sultanates** before French colonisation and independence in **1975**.',
      ancientRoots:
        'By the 9th–15th centuries, coral-stone port towns like **Domoni** and **Itsandra** thrived on Indian Ocean trade linking Kilwa, Madagascar, Arabia, and India. Shirazi clans established rival island sultanates—often nicknamed the **"Battling Sultans"**—protecting citadel walls against Malagasy sea raiders.',
      milestones: [
        {
          period: '1841–1912',
          title: 'French Protectorates & Colonial Rule',
          summary:
            'France purchased **Mayotte** in **1841** and gradually brought **Grande Comore**, **Anjouan**, and **Mohéli** under colonial administration, planting export estates of vanilla, cloves, and ylang-ylang.',
        },
        {
          period: '6 July 1975',
          title: 'Independence & the Mayotte Question',
          summary:
            'Following a 1974 referendum, three islands declared independence on **6 July 1975** led by **Ahmed Abdallah**, while **Mayotte** voted to remain tied to France—leaving an enduring territorial dispute.',
          keyFigure: 'Ahmed Abdallah',
        },
        {
          period: '2001–Present',
          title: 'Union Constitution & Rotating Island Harmony',
          summary:
            'After decades of coups and mercenary interventions, the **2001 Fomboni Accord** created the **Union of the Comoros**, introducing a system rotating the national presidency across the islands to preserve unity.',
        },
      ],
      modernNation:
        'Speaking **Shikomori** (Comorian Swahili dialects), **Arabic**, and **French**, modern Comorians rely heavily on diaspora remittances, spice agriculture, and eco-marine tourism across the islands.',
      recap: [
        'Swahili–Arab stone towns and competing island sultanates flourished along medieval monsoon routes.',
        'Three islands declared independence from France on 6 July 1975 while Mayotte remained under French administration.',
        'A 2001 constitutional union balanced autonomy among Grande Comore, Anjouan, and Mohéli.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Wait till you see Comoros's historic medinas in **Moroni** and **Mutsamudu**—carved coral-stone archways and heavy studded wooden doors straight out of Indian Ocean Swahili heritage.",
        },
        roots: {
          expression: 'curious',
          text: "Outrigger sailors from **Madagascar**, Bantu mariners from **mainland East Africa**, and traders from **Oman and Persia** all met right here—giving **Shikomori** a fascinating blend of Swahili and Arabic words.",
        },
        timeline: {
          expression: 'surprised',
          text: "Even though **Mayotte** stays governed as a French overseas department today, Comoros still keeps a white stripe and a fourth star on its flag claiming all four sister islands!",
        },
        modern: {
          expression: 'happy',
          text: "Notice how Comorian weddings—elaborate multi-day celebrations called *Anda* (*Grand Mariage*)—anchor community pride across villages!",
        },
        recap: {
          expression: 'determined',
          text: "Lace up your hiking boots for Chapter 03—we're climbing active **Mount Karthala** volcano and snorkelling marine parks.",
        },
      },
    },
    country: {
      intro:
        'Born from underwater volcanic hotspots erupting along the Mozambique Channel floor, Comoros stacks steep emerald peaks, crater lakes, black lava beaches, and coral reefs.',
      landscapeOverview:
        'Youngest and largest island **Grande Comore** (*Ngazidja*) is dominated by **Mount Karthala (2,361 m)**, an active shield volcano holding one of the world’s largest summit calderas. Older, deeply eroded **Anjouan** and lush **Mohéli** feature knife-edge valleys, waterfalls, and mangrove bays.',
      climateAndEcosystems:
        'Warm tropical maritime trade winds bring lush wet summers from November to April and gentle dry breezes from May to October, supporting **Livingstone’s fruit bats**, green sea turtles nesting along Mohéli beaches, and deep-water reef drop-offs.',
      features: [
        {
          name: 'Mount Karthala',
          category: 'Mountain',
          coords: [43.355, -11.76],
          metric: '2,361 m (active shield volcano with ~3×4 km summit caldera)',
          summary: 'Towering volcano dominating Grande Comore above capital Moroni, erupting as recently as the 2000s.',
        },
        {
          name: 'Mohéli National Park (Parc National de Mohéli)',
          category: 'National Park',
          coords: [43.75, -12.36],
          metric: 'Marine & coastal sanctuary protecting sea turtles and coral islets',
          summary: 'Comoros’s first national park safeguarding green turtle nesting beaches and humpback whale calving waters.',
        },
        {
          name: 'Lac Dziani Boundouni',
          category: 'Lake',
          coords: [43.849, -12.357],
          metric: 'Sulfurous volcanic crater lake on southeastern Mohéli',
          summary: 'Emerald-green caldera lake nestled inside ancient volcanic cliffs overlooking the Indian Ocean.',
        },
      ],
      majorCities: [
        { name: 'Moroni', role: 'Capital & Historic Coral-Stone Port', coords: [43.2551, -11.7172] },
        { name: 'Mutsamudu', role: 'Anjouan Capital & Deepwater Harbour', coords: [44.3994, -12.1667] },
        { name: 'Fomboni', role: 'Mohéli Administrative Town', coords: [43.7425, -12.28] },
        { name: 'Domoni', role: 'Medieval Sultanate Town on Anjouan', coords: [44.5319, -12.2569] },
      ],
      recap: [
        'Comoros consists of volcanic islands rising steeply from the northern Mozambique Channel.',
        'Mount Karthala (2,361 m) on Grande Comore is an active volcano with a massive crater.',
        'Mohéli National Park shelters sea turtles, Livingstone’s fruit bats, and coral reefs.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Picture an underwater hotspot punching islands one by one onto the sea surface—older jagged **Anjouan** and **Mohéli** in the southeast, and fiery young **Grande Comore** in the northwest.",
        },
        landscape: {
          expression: 'surprised',
          text: "Standing on **Mount Karthala's** misty rim feels like peering into another planet—a giant black basalt bowl nearly **4 kilometres across**!",
        },
        climate: {
          expression: 'curious',
          text: "Because Grande Comore's fresh black lava rock is super porous, rain sinks straight underground—so unlike green Anjouan, Grande Comore has almost **no surface rivers**.",
        },
        landmarks: {
          expression: 'happy',
          text: "Watch **Itsamia beach** on Mohéli at night: hundreds of giant green sea turtles haul ashore under starlight to lay eggs along protected volcanic sand!",
        },
        recap: {
          expression: 'determined',
          text: "Chapter 04 awaits—let's catch the scent of luxury perfume blossoms and meet a 400-million-year-old deep-sea survivor.",
        },
      },
    },
    didYouKnow: {
      intro:
        'From deep volcanic trenches hiding prehistoric fish to fragrant yellow blossoms prized by Parisian perfumers, Comoros punches wildly above its tiny size.',
      items: [
        {
          category: 'Nature',
          title: 'The "Living Fossil" Coelacanth Survives in Comoros’s Deep Volcanic Caves',
          detail:
            'Thought extinct for 66 million years until 1938—and confirmed off Anjouan in **1952**—the lobe-finned **West Indian Ocean coelacanth** (*Latimeria chalumnae*, locally *gombessa*) hides by day in cool underwater lava caves off Grande Comore and Anjouan.',
        },
        {
          category: 'Food',
          title: 'Comoros Is a World Leader in Ylang-Ylang Essential Oil & Bourbon Vanilla',
          detail:
            'Nicknamed the **Perfume Isles**, Comoros supplies a huge share of the world’s **ylang-ylang** flower oil—used as a heart note in luxury perfumes like Chanel No. 5—alongside hand-pollinated vanilla and aromatic cloves.',
        },
        {
          category: 'Geography',
          title: 'Arabic "Juzur al-Qamar" Inspired Both the Name Comoros & "Moon Islands"',
          detail:
            'Medieval Arab navigators charted the crescent-shaped chain as **Juzur al-Qamar**—widely translated as **"Islands of the Moon"**—which passed into European maps as *Comoros*.',
        },
      ],
      recap: [
        'Deep underwater lava caves off Comoros shelter the prehistoric coelacanth fish (*gombessa*).',
        'Comoros is famous worldwide for fragrant ylang-ylang essential oil, cloves, and vanilla.',
        'The name Comoros stems from Arabic *Juzur al-Qamar* ("Islands of the Moon").',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Prehistoric lobe-finned fish, luxury perfume blossoms, and 'Islands of the Moon'—Chapter 04!",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Look at a **coelacanth's** four fleshy, limb-like fins—scientists marvel at them because they show how ancient fishes first evolved toward walking land vertebrates over 380 million years ago!",
        },
        discoveriesB: {
          expression: 'happy',
          text: "Walk past a copper **ylang-ylang** still at dawn on Anjouan and the whole hillside smells sweet, floral, and warm—every delicate yellow blossom is picked by hand before the sun gets too hot!",
        },
        recap: {
          expression: 'proud',
          text: "Marahaba! Comoros is stamped in MY ATLAS! Ready to cross back to mainland Central Africa for the **Republic of the Congo**?",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Fragrant ylang-ylang hills, Mount Karthala's volcanic rim, and coelacanth reefs—Comoros is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Comoros Country Profile & Data', publisher: 'World Bank', url: 'https://www.worldbank.org/en/country/comoros', year: '2023' },
    { title: 'Coelacanth Conservation & Comoros Marine Biodiversity', publisher: 'IUCN / UNESCO Comoros', url: 'https://www.iucn.org', year: '2024' },
    { title: 'History & Geography of the Comoros', publisher: 'Encyclopædia Britannica', url: 'https://www.britannica.com/place/Comoros', year: '2024' },
  ],
};
