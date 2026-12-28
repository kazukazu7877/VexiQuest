import type { CountryExpeditionDossier } from '../../../types/expedition';

export const SEYCHELLES_DOSSIER: CountryExpeditionDossier = {
  code: 'sc',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Scattering **115 sculpted granitic boulders and low coral atolls** across crystal western Indian Ocean waters north of Madagascar, Seychelles stands as Africa’s smallest yet deeply enchanting ocean republic.',
    locationExplanation:
      'Located ~1,500 km east of mainland Kenya across the Somali Basin of Eastern Africa, the archipelago spans central granite peaks (**Mahé, Praslin, La Digue**) plus outer coral atolls stretching southwest toward **Aldabra**.',
    nationalHighlight:
      'The world’s only **mid-oceanic granite islands**, giant ancient palm nuts (*coco de mer*) inside **Vallée de Mai**, and over **100,000 wild Aldabra giant tortoises** define Seychelles.',
    krisA1: {
      expression: 'friendly',
      text: "Bonzour! Welcome to Seychelles! Notice how five vivid colourful sunrays sweep boldly outward from the bottom flagpole corner—blue, yellow, red, white, and emerald green!",
    },
    krisA2: {
      expression: 'explaining',
      text: "Check those tiny blue pins north of Madagascar! Inner steep green granite islands like **Mahé** and **Praslin** cluster cleanly together while remote coral **Aldabra Atoll** lies 1,100 km southwest!",
    },
    krisA3: {
      expression: 'curious',
      text: "How did ancient continental granite rocks end up floating mid-ocean, and why does Praslin grow 20-kilogram palm seeds?! Let's find out!",
    },
  },
  chapters: {
    flag: {
      intro:
        'Adopted on **18 June 1996** as Seychelles celebrated constitutional multi-party renewal, its unmistakable five radiating triangular beams shoot energetically upward from the lower-hoist corner.',
      adoptedDate: '18 June 1996',
      designerOrOrigin: 'Adopted under National Constitution Day celebrations (18 June 1996)',
      overview:
        'Five oblique rays in 1:2 ratio fanning cleanly from the bottom-hoist point toward top and fly borders: sapphire blue, bright yellow, crimson red, pure white, and emerald green.',
      symbolsAndColors: [
        {
          name: 'Blue & Yellow Oblique Rays',
          hex: '#003D88',
          proportionNote: 'Leftmost hoist blue beam + second yellow beam (#FCD955)',
          officialMeaning:
            'Blue depicts the Indian Ocean and bright island sky; golden yellow honours the warm tropical sun giving light and life.',
        },
        {
          name: 'Central Red Ray',
          hex: '#D92223',
          proportionNote: 'Broad diagonal red beam reaching top-right fly corner',
          officialMeaning:
            'Symbolises the people and their determination to work together in unity and warmth for the future.',
        },
        {
          name: 'White & Green Lower Rays',
          hex: '#007A3D',
          proportionNote: 'Narrower lower-right white (#FFFFFF) and green (#007A3D) triangles',
          officialMeaning:
            'White represents social justice and harmony; green symbolises the lush forested island mountains and thriving coral-atoll nature.',
        },
      ],
      evolution: [
        {
          era: '1976–1977',
          title: 'Independence Diagonal Blue–Red Saltire Flag',
          summary:
            'Upon 29 June 1976 independence from Britain, Seychelles first flew a clean white St Andrew-like diagonal saltire dividing red and deep royal blue triangles.',
          colors: ['#003D88', '#D92223', '#FFFFFF'],
          layout: 'canton',
        },
        {
          era: '1977–1996',
          title: 'Red-Over-Green Wavy White Stripe Banner',
          summary:
            'From 1977 to 1996 under single-party rule, Seychelles hoisted a red upper and green lower band split horizontally by one rolling white ocean wave.',
          colors: ['#D92223', '#FFFFFF', '#007A3D'],
          layout: 'horizontal',
        },
        {
          era: '1996–Present',
          title: 'Five-Ray Radiant Dynamic Republic Flag',
          summary:
            'Unfurled on 18 June 1996 combining blue, yellow, red, white, and green into rising forward beams capturing multi-party dynamism.',
          colors: ['#003D88', '#FCD955', '#D92223'],
          layout: 'canton',
        },
      ],
      recap: [
        'Five coloured beams radiate upward from the bottom-hoist corner like dawn rays over ocean and hills.',
        'Adopted on 18 June 1996—Seychelles’ third distinctive national banner since 1976 independence.',
        'Blue honours sky and ocean; yellow represents sunshine; red evokes unity; white means harmony; green celebrates island nature.',
      ],
      krisCommentary: {
        intro: {
          expression: 'surprised',
          text: "No country draws rays from quite this angle—those five fanning triangles literally zoom cleanly across **1:2 proportions** like vibrant sunlit ocean waves!",
        },
        anatomy: {
          expression: 'curious',
          text: "Trace carefully across from left to bottom right: **Blue → Yellow → Red → White → Green**! Every corner edge meets neatly right at the flagpole's bottom grommet!",
        },
        meanings: {
          expression: 'happy',
          text: "Notice too how the 1996 flag cleverly unified both old designs—mixing 1976 blue-red-white triangles together with 1977 red-white-green colours into one joyful burst!",
        },
        evolution: {
          expression: 'explaining',
          text: "Three completely distinct yet gorgeous national flags inside twenty years from 1976 to 1996—and Seychelles kept this radiant five-ray banner proudly ever since!",
        },
        recap: {
          expression: 'determined',
          text: "Next stop Chapter 02—uninhabited pirate coves, 1770 Creole settlement, 1976 independence, and pioneering ocean conservation!",
        },
      },
    },
    history: {
      intro:
        'Uninhabited except by giant tortoises and seabirds until French colonists and enslaved East/West Africans landed in **1770**, Seychelles passed under British rule in 1814, shaped soulful **Seselwa** Creole society, and won independence in **1976**.',
      ancientRoots:
        'Arab spice mariners and Austronesian sailors logged the steep green peaks early on charts, while 17th-century **Indian Ocean pirates** occasionally buried loot or careened ships silently behind Mahé coves before permanent settlement began.',
      milestones: [
        {
          period: '1770–1835',
          title: 'French Spice Plantations, Mahé de Labourdonnais & Emancipation',
          summary:
            'Settled by French planters from Mauritius with enslaved Africans starting **1770**, Britain seized the islands during Napoleonic wars (1814) before **1835 abolition** gradually blended Liberated Africans, South Asian merchants, and Chinese families into **Seselwa Creole**.',
          keyFigure: 'Pierre Poivre (cinnamon & clove gardens) & Jean-Baptiste Quéau de Quincy',
        },
        {
          period: '1976–1993',
          title: 'Independence & Multi-Party Constitutional Renewal',
          summary:
            'Granted independence smoothly on **29 June 1976** under **James Mancham**, Seychelles shifted through **France-Albert René’s** 1977–1993 single-party socialism before adopting open multi-party democracy cleanly in **1993**.',
          keyFigure: 'Sir James Mancham & France-Albert René',
        },
        {
          period: '2015–Present',
          title: '"Blue Economy" & Pioneering Ocean Debt-for-Nature Swaps',
          summary:
            'With **30%+ of its massive marine territory** placed under legal protection in innovative **debt-for-conservation** marine agreements, modern Seychelles champions island climate resilience globally.',
        },
      ],
      modernNation:
        'Africa’s highest per-capita GDP island republic anchors tuna canning/fisheries at Port Victoria alongside high-value boutique eco-tourism—limiting mass beach resorts carefully to protect granite landscapes.',
      recap: [
        'Permanent settlement began only in 1770 under French spice cultivators and enslaved Africans.',
        'Independent since 29 June 1976, Seychelles restored multi-party democracy smoothly in 1993.',
        'Seychelles pioneered debt-for-nature ocean swaps protecting over 30% of its vast marine waters.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Why is tiny capital **Victoria** named after a British queen while surrounding valleys keep French names like *Beau Vallon* and *Anse Source d'Argent*? France settled the islands in 1770—then Britain governed them for 160 years after 1814!",
        },
        roots: {
          expression: 'curious',
          text: "In **Anse Royale**, French botanist Pierre Poivre secretly planted prized cinnamon, nutmeg, and clove gardens back in the 1770s to break European spice monopolies!",
        },
        timeline: {
          expression: 'surprised',
          text: "Check Seychelles' land-to-ocean map ratio: tiny **459 km²** of land sits right at the heart of an astonishing **1.35 million km² Exclusive Economic Zone** of sparkling Indian Ocean!",
        },
        modern: {
          expression: 'happy',
          text: "Wait until you check conservation laws—Seychelles even wrote environmental protection straight into its **Constitution**!",
        },
        recap: {
          expression: 'determined',
          text: "Touch pink granite boulder shores carved 750 million years ago and explore prehistoric palm groves in Chapter 03!",
        },
      },
    },
    country: {
      intro:
        'Unlike practically every other mid-oceanic tropical island built from cooling seafloor volcano basalt or limestone coral reefs, Seychelles’ inner peaks are forged out of **750-million-year-old continental Precambrian pink granite**!',
      landscapeOverview:
        'Roughly **42 rugged Inner Granitic Islands**—led by mountainous **Mahé** (peaking at misty **Morne Seychellois, 905 m**), **Praslin**, and boulder-fringed **La Digue**—lift dramatic striated granite cliffs out of clear lagoons, while **73 Outer Coralline Islands** stretch nearly flat across open ocean all the way to UNESCO **Aldabra Atoll**.',
      climateAndEcosystems:
        'Warm humid tropical monsoons foster rare ancient **jellyfish trees** (*Medusagyne*), **black parrots**, **coco de mer** palms inside UNESCO **Vallée de Mai**, and Earth’s largest wild population of **giant tortoises** on remote Aldabra.',
      features: [
        {
          name: 'Vallée de Mai Nature Reserve (Praslin)',
          category: 'National Park',
          coords: [55.738, -4.329],
          metric: 'UNESCO primeval palm forest · Home of *coco de mer*',
          summary: 'Dim primeval woodland where prehistoric double-lobed palm fronds whisper high above red earth trails.',
        },
        {
          name: 'Aldabra Atoll (Outer Coralline Islands)',
          category: 'Island',
          coords: [46.35, -9.42],
          metric: 'UNESCO raised coral atoll · >100,000 Aldabra giant tortoises',
          summary: 'Virtually untouched coral ring enclosing one of Earth’s largest lagoons and massive tortoise herds.',
        },
        {
          name: 'Morne Seychellois & Anse Source d’Argent',
          category: 'Mountain',
          coords: [55.439, -4.644],
          metric: '905 m granite peak + pink sculpted boulder beaches',
          summary: 'Cloud-draped mist summits overlooking dramatic weather-fluted granite coastal domes.',
        },
      ],
      majorCities: [
        { name: 'Victoria', role: 'Mahé Capital & One of World’s Smallest Capitals', coords: [55.4513, -4.6191] },
        { name: 'Anse Boileau', role: 'Western Mahé Lagoon Village', coords: [55.4833, -4.7167] },
        { name: 'Baie Sainte Anne', role: 'Praslin Island Ferry Harbour', coords: [55.7500, -4.3333] },
        { name: 'La Passe', role: 'Bicycle-Friendly La Digue Pier Town', coords: [55.8286, -4.3489] },
      ],
      recap: [
        'Inner Seychelles islands are uniquely composed of 750-million-year-old continental granite left behind when Gondwana split.',
        'Morne Seychellois reaches 905 m on main island Mahé.',
        'Remote Aldabra Atoll shelters over 100,000 giant tortoises—surpassing the Galápagos in wild numbers.',
      ],
      krisCommentary: {
        intro: {
          expression: 'surprised',
          text: "Wait until geologists check the rocks on **La Digue**! Normally mid-ocean islands are black volcano lava—yet **Mahé, Praslin, and La Digue** are giant pink chunks of ancient supercontinent **Gondwana** stranded cleanly mid-ocean when Africa and India drifted apart!",
        },
        landscape: {
          expression: 'curious',
          text: "Look at smooth silver-pink granite domes along **Anse Source d'Argent**: rain and sea breeze etched deep vertical rainwater flutes directly down boulder flanks!",
        },
        climate: {
          expression: 'happy',
          text: "And because Seychelles sits cleanly **outside the main Indian Ocean cyclone belt**, towering emerald palm leaves rarely suffer hurricane damage!",
        },
        landmarks: {
          expression: 'explaining',
          text: "On sleepy **La Digue Island**, bicycles and quiet electric carts outnumber petrol cars cleanly under shady takamaka trees!",
        },
        recap: {
          expression: 'determined',
          text: "Inspect the giant 20-kilogram *coco de mer* seed, tiny Victoria clocktower, and 100,000 tortoises in Chapter 04!",
        },
      },
    },
    didYouKnow: {
      intro:
        'The heaviest seed in the entire plant kingdom, ancient continental giant tortoises outnumbering citizens, and Africa’s smallest capital highlight Seychelles.',
      items: [
        {
          category: 'Nature',
          title: 'Praslin’s *Coco de Mer* Palm Produces the World’s Largest Seed',
          detail:
            'Growing naturally only on **Praslin** and **Curieuse** inside UNESCO **Vallée de Mai**, the rare **coco de mer** palm (*Lodoicea maldivica*) drops massive double-lobed nuts weighing up to **20–25 kilograms**—taking **6–7 years** merely to mature on the tree!',
        },
        {
          category: 'Nature',
          title: 'More Wild Giant Tortoises Live on Aldabra Atoll Than on the Galápagos',
          detail:
            'Isolated roughly **1,100 km southwest** of Mahé, rugged **Aldabra Atoll** shelters over **100,000–150,000 wild Aldabra giant tortoises** (*Aldabrachelys gigantea*)—actually **outnumbering** Seychelles’ entire human population (~120,000) when counted islandwide!',
        },
        {
          category: 'Geography',
          title: 'At 459 km², Seychelles Is Africa’s Smallest Country by Land Area',
          detail:
            'Smaller than metropolitan Singapore or single large national parks elsewhere, Seychelles holds roughly **459 km² of dry land**—ruled from cosy **Victoria**, where a silver-painted **1903 Little Ben clocktower** marks one of Earth’s tiniest national capitals.',
        },
      ],
      recap: [
        'Praslin’s coco de mer palm bears Earth’s single largest plant seed, reaching over 20 kg.',
        'Aldabra Atoll holds over 100,000 wild giant tortoises—more tortoises than live in the Galápagos.',
        'At 459 km², Seychelles is the smallest sovereign state on the African continent by area.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Twenty-kilo palm seeds, giant tortoises outnumbering human residents, and Africa's tiniest republic—Chapter 04 delivers!",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Centuries ago when dead hollowed *coco de mer* nuts drifted ashore across the ocean to Maldives beaches, sailors thought they grew on invisible underwater sea trees—calling them *coco de mer* ('sea coconut')!",
        },
        discoveriesB: {
          expression: 'happy',
          text: "Walk right downtown to **Victoria**'s crossroads and you can spot nearly all of central capital in ten relaxed minutes past fragrant spice market stalls!",
        },
        recap: {
          expression: 'proud',
          text: "Mersi! Seychelles is stamped in MY ATLAS! Ready to sail straight back southwest onto mainland Botswana's watery desert delta?",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Ancient granite boulders, Aldabra giant tortoises, and Vallée de Mai *coco de mer*—Seychelles is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Vallée de Mai Nature Reserve & Aldabra Atoll', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/sc', year: '2024' },
    { title: 'Granitic Seychelles Geology & Blue Economy Debt Swap', publisher: 'Seychelles Islands Foundation / World Bank', url: 'https://www.worldbank.org/en/country/seychelles', year: '2023' },
    { title: 'National Flag & Constitutional Symbols of Seychelles', publisher: 'Government of the Republic of Seychelles', url: 'https://www.gov.sc', year: '2024' },
  ],
};
