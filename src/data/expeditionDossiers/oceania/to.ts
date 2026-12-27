import type { CountryExpeditionDossier } from '../../../types/expedition';

export const TONGA_DOSSIER: CountryExpeditionDossier = {
  code: 'to',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Extending along the rim of a ten-kilometre deep oceanic trench across Polynesia, the Kingdom of Tonga stands uniquely as the only island nation in the Pacific never formally colonised and the region’s last remaining sovereign monarchy.',
    locationExplanation:
      'Scattered across roughly 171 volcanic and raised-limestone islands south of Samoa and southeast of Fiji, Tonga arcs cleanly north to south across three main groups: **Tongatapu**, **Haʻapai**, and **Vavaʻu**.',
    nationalHighlight:
      'From thousand-year-old limestone royal trilithon *Haʻamonga ʻa Maui* to humpback whales calving in sheltered Vavaʻu bays, Tonga preserves unbroken constitutional monarchy since 1875.',
    krisA1: {
      expression: 'friendly',
      text: "Mālō e lelei! Welcome to the Kingdom of Tonga! Notice that crisp crimson cross inside the white corner canton—and believe it or not, Tonga's 1875 Constitution forbids changing this flag ever!",
    },
    krisA2: {
      expression: 'explaining',
      text: "Trace down the north–south double volcanic-and-coral ridge east of Fiji—just offshore lies the colossal 10.8-kilometre-deep Tonga Trench plunging toward Earth's deepest seabed!",
    },
    krisA3: {
      expression: 'curious',
      text: "Never formally colonised, home to the ancient coral trilithon of Haʻamonga ʻa Maui, and humpback whales sheltering in calm coastal bays—shall we explore all four chapters?",
    },
  },
  chapters: {
    flag: {
      intro:
        'Enshrined in Article 47 of King George Tupou I’s landmark Constitution on **4 November 1875**—and protected explicitly by constitutional clause against future alteration—Tonga’s crimson-and-white banner is one of the oldest continuously preserved national flags still flown today.',
      adoptedDate: '4 November 1875 (constitutionally unalterable)',
      designerOrOrigin: 'King George Tupou I & advisor Shirley Waldemar Baker (finalised 1866–1875)',
      overview:
        'A crimson-red 1:2 flag bearing a snowy white rectangular upper-hoist canton centred cleanly on a bold red couped Greek cross.',
      symbolsAndColors: [
        {
          name: 'Crimson Red Field & Central Cross',
          hex: '#C10000',
          proportionNote: 'Full crimson canvas + upright cross inside canton',
          officialMeaning:
            'Reflects Christian devotion across Tonga (crimson commemorating the blood of Christ) alongside heroic strength and the sacred lineage uniting King Tupou I’s constitutional kingdom.',
        },
        {
          name: 'White Corner Canton',
          hex: '#FFFFFF',
          proportionNote: 'Upper-hoist white rectangle',
          officialMeaning: 'Symbolises moral purity, peace, and civic integrity.',
        },
      ],
      evolution: [
        {
          era: '1862–1866',
          title: 'Early White Cross-on-White & Red Cross Flag',
          summary:
            'King Tupou I’s 1862–1866 royal standards originally flew a red cross directly across a pure white field—until Tonga’s advisors noticed identical visual confusion with the newly founded International Red Cross (1863)!',
          colors: ['#FFFFFF', '#C10000'],
          layout: 'emblem',
        },
        {
          era: '1875–Present',
          title: 'Crimson Banner with White & Red Cross Canton',
          summary:
            'By 1866 Tonga shifted the red cross smartly into a small white upper-hoist corner atop deep red, locking it permanently inside Clause 47 of the 1875 Constitution.',
          colors: ['#C10000', '#FFFFFF'],
          layout: 'canton',
        },
      ],
      recap: [
        'Adopted constitutionally on 4 November 1875—and constitutionally unalterable.',
        'Moved its red cross into the corner white canton after 1863 to avoid matching the International Red Cross.',
        'Shares one of the world’s longest continuous active flag designs alongside European pioneers.',
      ],
      krisCommentary: {
        intro: {
          expression: 'surprised',
          text: "Wait until you notice why Tonga flipped its original flag inside out! Back in the early 1860s it flew a huge Red Cross centered on white—just two years before the International Red Cross picked that exact same look!",
        },
        anatomy: {
          expression: 'explaining',
          text: "So in 1866 King George Tupou I cleanly tucked the Red Cross inside the upper-left white corner over deep crimson—creating a completely unmistakable Pacific royal banner.",
        },
        meanings: {
          expression: 'curious',
          text: "Tonga's 1875 Constitution actually states flat out in Article 47 that this flag 'shall never be altered'—how rare is that?",
        },
        evolution: {
          expression: 'happy',
          text: "Continuous since 1875 without a single stroke changed—outlasting empires around the globe!",
        },
        recap: {
          expression: 'determined',
          text: "Now let's voyage across the medieval Tuʻi Tonga Maritime Realm and King George Tupou I's 1875 state in Chapter 02!",
        },
      },
    },
    history: {
      intro:
        'Anchored by early Lapita sailors ~2,900 years ago, Tonga rose into the pre-colonial **Tuʻi Tonga maritime empire**, preserved unbroken self-governance through clever 19th-century constitutional diplomacy, and evolved toward democratic reform in 2010.',
      ancientRoots:
        'Ceramic remnants near Pea on Tongatapu prove **Lapita colonists arrived ~900 BCE**; centuries later around **950 CE**, sacred dynasties of the **Tuʻi Tonga** forged a sprawling Pacific maritime influence extracting ceremonial tribute and alliances across Niue, Samoa, Futuna, and eastern Fiji, carving towering stone tombs (*langi*) and **Haʻamonga ʻa Maui**.',
      milestones: [
        {
          period: '1845–1875',
          title: 'Unification Under King George Tupou I & Written Constitution',
          summary:
            'After rival regional wars, visionary chief **Tāufaʻāhau (King George Tupou I)** unified Tonga in 1845, emancipated serfs in 1862, outlawed land sales to foreigners, and enacted Tonga’s progressive written **Constitution of 4 November 1875** guaranteeing sovereignty.',
          keyFigure: 'King George Tupou I & Queen Sālote Tupou III',
        },
        {
          period: '1900–1970',
          title: 'Protected Friendship Treaty Without Formal Colonisation',
          summary:
            'Entering a careful 1900 Treaty of Friendship with Britain protecting foreign relations while keeping monarchy, courts, and traditional *fahu* / land rules fiercely Tongan—beloved **Queen Sālote Tupou III** championed stability before full external-affairs independence returned on **4 June 1970**.',
        },
        {
          period: '2010–Present',
          title: 'Democratic Constitutional Reforms',
          summary:
            'Responding to civil pro-democracy advocacy, King George Tupou V voluntarily ceded day-to-day executive dominance in 2008–2010—allowing popularly elected representatives to form the majority of Tonga’s Legislative Assembly.',
        },
      ],
      modernNation:
        'Today Tonga relies on diaspora remittances, squash/vanilla/root-crop agriculture, marine conservation tourism, and deep cultural reverence for *angafaka-Tonga* (“The Tongan Way”).',
      recap: [
        'Medieval Tuʻi Tonga maritime fleets projected wide cultural ties across central Polynesia.',
        'King George Tupou I abolished serfdom (1862), banned foreign land sales, and passed the 1875 Constitution.',
        'Never colonised formally, Tonga ended British treaty oversight cleanly in 1970 and expanded democracy in 2010.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Why was Tonga the ONLY Pacific island state never formally annexed into a colonial territory? Smart statecraft by King George Tupou I in 1875!",
        },
        roots: {
          expression: 'curious',
          text: "Banning non-Tongans from buying native farmland in 1875 preserved customary noble and commoner allotments cleanly for Tongan families—preventing massive foreign plantation takeovers!",
        },
        timeline: {
          expression: 'happy',
          text: "Around the world people still remember Queen Sālote Tupou III beaming cheerfully in an open carriage through soaking rain in London in 1953—refusing to raise the hood out of respect!",
        },
        modern: {
          expression: 'determined',
          text: "And in 2010, peaceful constitutional modernisation let elected citizens choose Parliament's majority while retaining dignified royal ceremony.",
        },
        recap: {
          expression: 'excited',
          text: "Let's walk Haʻamonga ʻa Maui's coral stones and fly over the Vavaʻu emerald islands in Chapter 03!",
        },
      },
    },
    country: {
      intro:
        'Aligned along an active volcanic subduction boundary right beside Earth’s second-deepest oceanic chasm, Tonga blends flat raised coral limestone islands up front with smoking cone peaks behind.',
      landscapeOverview:
        'Two parallel lines run north to south: an eastern chain of low fertile limestone platforms topped by flat **Tongatapu**, central scattered sandbanks across **Haʻapai**, and dramatic drowned valley fjords in northern **Vavaʻu**—shadowed west by steep young basalt volcanoes rising to **1,033-metre Kao** and smoking **Tofua**.',
      climateAndEcosystems:
        'Mild sunny trade breezes temper tropical summers; calm reef-protected bays in Vavaʻu and Haʻapai transform every July–October into tranquil warm nurseries where migrating Antarctic **humpback whales** nurse newborn calves.',
      features: [
        {
          name: 'Haʻamonga ʻa Maui Trilithon (Tongatapu)',
          category: 'Landmark',
          coords: [-175.049, -21.136],
          metric: '~1200 CE 5-metre coral limestone archway',
          summary: 'Monumental three-stone coral gateway erected by 11th Tuʻi Tonga king marking solstice alignments.',
        },
        {
          name: 'Vavaʻu Harbor & Limestone Archipelagos',
          category: 'Island',
          coords: [-173.98, -18.65],
          metric: '50+ forested emerald islands & humpback whale sanctuary',
          summary: 'Yachting labyrinth of sheer limestone cliffs plunging straight into sapphire northern channels.',
        },
        {
          name: 'Kao Volcanic Cone & Tonga Trench',
          category: 'Mountain',
          coords: [-175.02, -19.67],
          metric: '1,033 m peak flanking ~10,800 m deep ocean trench',
          summary: 'Steep symmetrical island cone rising directly above Pacific subduction zones.',
        },
      ],
      majorCities: [
        { name: 'Nukuʻalofa (Tongatapu)', role: 'Royal Palace Capital & Main Harbour', coords: [-175.1982, -21.1393] },
        { name: 'Neiafu (Vavaʻu)', role: 'Northern Fiord-Harbour Town', coords: [-173.9840, -18.6506] },
        { name: 'Pangai (Haʻapai)', role: 'Central Archipelago Administrative Town', coords: [-174.3490, -19.8050] },
      ],
      recap: [
        'Tonga spans ~171 islands aligned east–west alongside the nearly 11-km-deep Tonga Trench.',
        'Fertile flat coral limestone covers Tongatapu while volcanic cone Kao climbs 1,033 m high.',
        'Sheltered northern bays around Vavaʻu serve as prime winter humpback whale breeding lagoons.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Stand right in front of Tongatapu's Haʻamonga ʻa Maui trilithon at Niutoua—each carved coral-rock pillar weighs thirty to forty tonnes and aligns notches right toward seasonal solstices!",
        },
        landscape: {
          expression: 'surprised',
          text: "Look how dramatically Earth's crust bends just east of Tonga: Pacific seafloor dives nearly ELEVEN kilometres straight downward inside the Tonga Trench!",
        },
        climate: {
          expression: 'happy',
          text: "Between July and October, calm sheltered Vavaʻu passages shelter mother humpback whales gently nudging newborn calves upward for first ocean breaths.",
        },
        landmarks: {
          expression: 'curious',
          text: "Down near southern Tongatapu at Mapuʻa ʻa Vaea, ocean surf blasts dramatic towering geysers up through dozens of coastal coral-rock blowholes!",
        },
        recap: {
          expression: 'proud',
          text: "Wait until Chapter 04—check the record 2022 Hunga Tonga volcano shockwave and sacred Polynesian heritage!",
        },
      },
    },
    didYouKnow: {
      intro:
        'A planetary-scale undersea eruption, unbroken non-colonised history, and iconic *taʻovala* woven mats highlight Tonga.',
      items: [
        {
          category: 'Nature',
          title: '2022 Hunga Tonga Eruption Sent Shockwaves Around Earth Multiple Times',
          detail:
            'On 15 January 2022, submarine caldera **Hunga Tonga–Hunga Haʻapai** unleashed Earth’s strongest atmospheric pressure wave since 1883 Krakatau—circling the globe several times, lifting ash past 55 km into the mesosphere, and cutting deep submarine fiber cables before Tonga swiftly rebuilt.',
        },
        {
          category: 'Tradition',
          title: 'Hand-Woven Pandanus *Taʻovala* Mats Denote Respect on Every Suit',
          detail:
            'Throughout Nukuʻalofa offices, schools, churches, and Parliament, Tongans proudly wrap intricately plaited pandanus waist mats (*taʻovala*) secured by braided coconut-husk cordage (*kaha*)—showing respect like an elevated civic necktie.',
        },
        {
          category: 'Architecture',
          title: 'Haʻamonga ʻa Maui — The “Stonehenge of the Pacific”',
          detail:
            'Erected around 1200 CE under King Tuʻitātui out of three quarried coral limestone monoliths with mortise-and-tenon notches atop a ~12-tonne lintel, oral tradition records it both marked royal lineage unity and seasonal sunrise orientations.',
        },
      ],
      recap: [
        'Hunga Tonga’s January 2022 blast registered the largest instrumented atmospheric shockwave of the 21st century.',
        'Wrapped woven pandanus *taʻovala* mats signify deep cultural respect across everyday public dress.',
        'Coral trilithon Haʻamonga ʻa Maui (~1200 CE) demonstrates sophisticated Polynesian stoneworking.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Shockwaves felt by barometers clear over in London AND finely woven royal heirloom waist-mats centuries old? Chapter 04 has both!",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Wait until you study satellite images from January 15, 2022: Hunga Tonga sent a water-vapour plume all the way past the stratosphere into the mesosphere—triggering shockwaves heard thousands of kilometres away in Alaska!",
        },
        discoveriesB: {
          expression: 'happy',
          text: "Yet out in Nukuʻalofa villages, quiet community solidarity shines cleanly through *taʻovala* waist mats handed fondly down between generations like living family heirlooms.",
        },
        recap: {
          expression: 'proud',
          text: "Mālō ʻaupito! Tonga is stamped in MY ATLAS! Ready to sail slightly north to low coral Tuvalu next?",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "1875 unalterable flag, Haʻamonga coral arch, and whale lagoons—Tonga is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Constitution of Tonga & History of Monarchy', publisher: 'Prime Minister’s Office / Kingdom of Tonga', url: 'https://pmo.gov.to', year: '2024' },
    { title: 'Hunga Tonga–Hunga Haʻapai 2022 Eruption Atmospheric Data', publisher: 'NASA Earth Observatory', url: 'https://earthobservatory.nasa.gov', year: '2024' },
    { title: 'Tonga Country Overview & Population', publisher: 'Tonga Statistics Department / World Bank', url: 'https://www.worldbank.org/en/country/tonga', year: '2023' },
  ],
};
