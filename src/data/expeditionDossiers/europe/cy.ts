import type { CountryExpeditionDossier } from '../../../types/expedition';

export const CYPRUS_DOSSIER: CountryExpeditionDossier = {
  code: 'cy',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Basking in the eastern Mediterranean where ancient Greek myths meet Venetian sea walls and pine-scented Troodos ridges, Cyprus is an island of copper, olive groves, and sunlit antiquity.',
    locationExplanation:
      'Located in the eastern Mediterranean south of Turkey and west of Syria and Lebanon, Cyprus is geopolitically part of Europe and an EU member state.',
    nationalHighlight:
      'One of only two national flags in the world to display a **map of its own country** (alongside Kosovo), Cyprus’s **1960** white banner places a copper-orange island silhouette above crossed olive branches of peace.',
    krisA1: {
      expression: 'friendly',
      text: 'Geia sas and Merhaba! Welcome to Cyprus. Spot that copper-orange island map right in the middle of the white flag—it was chosen in 1960 to unite everyone without using Greek blue or Turkish red.',
    },
    krisA2: {
      expression: 'explaining',
      text: 'Cyprus rises from sandy Akamas coves up to 1,952-metre Mount Olympus in the Troodos Mountains, while Nicosia remains Europe’s last divided capital.',
    },
    krisA3: {
      expression: 'curious',
      text: 'Ancient *cuprum* copper mines, Paphos’s Roman floor mosaics, and squeaky grilled *halloumi* cheese—ready to explore all four chapters?',
    },
  },
  chapters: {
    flag: {
      intro:
        'Adopted on **16 August 1960** upon independence from Britain and designed by Turkish Cypriot art teacher **İsmet Güney**, Cyprus’s 2:3 white flag purposefully avoids blue and red so neither Greek nor Turkish heritage is favoured.',
      adoptedDate: '16 August 1960 (specifications updated 2006)',
      designerOrOrigin: 'İsmet Güney (1960 independence competition)',
      overview:
        'A plain white field (`2:3` ratio) centred with a copper-orange silhouette of the island of Cyprus above two crossed dark-green olive branches.',
      symbolsAndColors: [
        {
          name: 'White Field',
          hex: '#FFFFFF',
          proportionNote: 'Full 2:3 background',
          officialMeaning:
            'Symbolises peace and harmony between all communities on the island.',
        },
        {
          name: 'Copper-Orange Island Silhouette',
          hex: '#D57800',
          proportionNote: 'Centred map outline of Cyprus',
          officialMeaning:
            'Honours the copper ore (*cuprum*) mined on Cyprus since the Bronze Age, which likely gave the island its name.',
        },
        {
          name: 'Green Olive Branches',
          hex: '#4E5B31',
          proportionNote: 'Two crossed branches beneath the island',
          officialMeaning:
            'Traditional Mediterranean emblem of peace and goodwill between Greek and Turkish Cypriots.',
        },
      ],
      evolution: [
        {
          era: '1881–1922',
          title: 'British Colonial Blue Ensign',
          summary:
            'Early British administration flew a Blue Ensign defaced with the letters "C.H.C." and later two red lions.',
          colors: ['#012169', '#C8102E', '#FFFFFF'],
          layout: 'canton',
        },
        {
          era: '1922–1960',
          title: 'Crown Colony of Cyprus Flag',
          summary:
            'A British Blue Ensign bearing two red lions passant on a white disc in the fly.',
          colors: ['#012169', '#FFFFFF', '#C8102E'],
          layout: 'canton',
        },
        {
          era: '1960–Present',
          title: 'Republic of Cyprus Peace Banner',
          summary:
            'İsmet Güney’s white flag with copper island silhouette and olive branches became the official banner at 1960 independence.',
          colors: ['#FFFFFF', '#D57800', '#4E5B31'],
          layout: 'emblem',
        },
      ],
      recap: [
        'Designed in 1960 by İsmet Güney in 2:3 proportions.',
        'Deliberately omits blue and red, pairing white peace with copper-orange and olive green.',
        'Features the island’s own map silhouette—a rarity shared globally only with Kosovo.',
      ],
      krisCommentary: {
        intro: {
          expression: 'curious',
          text: 'How do you design a flag for a newly independent island where people feel deep ties to both Greece and Turkey? You leave out blue and red completely!',
        },
        anatomy: {
          expression: 'explaining',
          text: 'Look closely at the island silhouette: it’s drawn in warm copper-orange because ancient Cyprus was the Mediterranean’s most famous copper source.',
        },
        meanings: {
          expression: 'friendly',
          text: 'Those two crossed green olive branches beneath the map carry a timeless Mediterranean message of peace.',
        },
        evolution: {
          expression: 'happy',
          text: 'In 2006, the government slightly refined the olive leaf drawing and standardized the exact copper-orange and olive-green shades.',
        },
        recap: {
          expression: 'determined',
          text: 'Let’s step back 9,000 years into Chapter 02—Neolithic Choirokoitia, Richard the Lionheart, and modern Cyprus.',
        },
      },
    },
    history: {
      intro:
        'At the maritime crossroads of Europe, Anatolia, and the Levant, Cyprus has hosted **Neolithic** stone villages, **Mycenaean Greek** settlers, **Phoenicians**, **Romans**, **Byzantines**, **Venetians**, **Ottomans**, and **British** rule before **1960** independence and **1974** division.',
      ancientRoots:
        'UNESCO-listed **Choirokoitia** dates back to ~7000 BCE as one of the eastern Mediterranean’s best-preserved Neolithic settlements; later Bronze Age copper (*aes Cyprium*) enriched ancient kingdoms like Salamis and Kourion.',
      milestones: [
        {
          period: '1191–1571',
          title: 'Crusader Lusignan Kingdom & Venetian Rule',
          summary:
            'Captured by **Richard the Lionheart** in 1191 during the Third Crusade, Cyprus passed to the French **Lusignan** dynasty and later **Venice** (1489–1571), which built Nicosia’s iconic star-shaped fortress walls.',
          keyFigure: 'Richard I (the Lionheart)',
        },
        {
          period: '1571–1960',
          title: 'Ottoman Era & British Crown Colony',
          summary:
            'Three centuries of Ottoman rule established a Turkish Cypriot community alongside the Greek Cypriot majority before Britain took administration in **1878** and granted independence in **1960**.',
          keyFigure: 'Archbishop Makarios III (first President)',
        },
        {
          period: '1974–Present',
          title: 'Island Division & EU Membership',
          summary:
            'Following a 1974 Greek-backed coup and Turkish military intervention, the island has been divided along a **UN Buffer Zone ("Green Line")**; the Republic of Cyprus joined the **European Union** in **2004**.',
        },
      ],
      modernNation:
        'The Republic of Cyprus operates a vibrant service, shipping, and tourism economy, driving on the left from its British era and using the euro since 2008.',
      recap: [
        'Neolithic Choirokoitia and Bronze Age copper mines place Cyprus among Europe’s oldest civilizations.',
        'Venetian star walls, Ottoman mosques, and British left-hand driving reflect layered rule.',
        'Independent in 1960 and an EU member since 2004, Cyprus remains divided across the UN Green Line.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: 'Every empire that sailed the eastern Mediterranean wanted Cyprus—because whoever controlled its harbours controlled trade between Europe, Egypt, and the Levant.',
        },
        roots: {
          expression: 'curious',
          text: 'At 9,000-year-old Choirokoitia, early Cypriots built round mudbrick-and-stone houses behind a thick protective village wall.',
        },
        timeline: {
          expression: 'surprised',
          text: 'Look at a map of Old Nicosia: Venetian engineers shaped its 16th-century city walls into an eleven-pointed star with eleven triangular bastions!',
        },
        modern: {
          expression: 'explaining',
          text: 'Since 1974, UN peacekeepers patrol the Green Line buffer zone running straight through Nicosia, though crossing checkpoints opened to pedestrians in 2003.',
        },
        recap: {
          expression: 'determined',
          text: 'Let’s explore Chapter 03—Troodos pine peaks, Akamas sea-turtle coves, and Nicosia’s sunlit plain.',
        },
      },
    },
    country: {
      intro:
        'The third-largest island in the Mediterranean, Cyprus pairs two parallel mountain chains—the rugged **Kyrenia (Pentadaktylos)** range in the north and the forested **Troodos** massif in the southwest—separated by the fertile **Mesaoria** plain.',
      landscapeOverview:
        'Granite and volcanic gabbro peaks of the **Troodos Mountains** climb to **Mount Olympus (Chionistra, 1,952 m)**, hiding cool cedar valleys and painted Byzantine chapels. Farther west, the wild **Akamas Peninsula** drops into turquoise **Blue Lagoon** coves and nesting beaches.',
      climateAndEcosystems:
        'One of Europe’s sunniest climates brings long, hot dry summers and mild rainy winters—supporting **Cyprus mouflon** wild sheep in Troodos forests and endangered loggerhead and green sea turtles along sandy western shores.',
      features: [
        {
          name: 'Troodos Mountains & Mount Olympus',
          category: 'Mountain',
          coords: [32.864, 34.937],
          metric: '1,952 m (highest peak in Cyprus)',
          summary: 'Pine-clad volcanic massif sheltering cool summer villages, waterfalls, and 10 UNESCO painted churches.',
        },
        {
          name: 'Akamas Peninsula & Lara Bay',
          category: 'Coast',
          coords: [32.307, 35.035],
          metric: 'Protected wild headland & sea-turtle sanctuary',
          summary: 'Limestone gorges, endemic wild orchids, and sheltered sandy bays where Mediterranean sea turtles nest.',
        },
        {
          name: 'Larnaca Salt Lake',
          category: 'Lake',
          coords: [33.619, 34.896],
          metric: 'Seasonal winter wetland beside Hala Sultan Tekke',
          summary: 'Shallow coastal salt lake turning pink with thousands of migratory greater flamingos each winter.',
        },
      ],
      majorCities: [
        { name: 'Nicosia (Lefkosia)', role: 'Divided Capital on the Mesaoria Plain', coords: [33.3823, 35.1856] },
        { name: 'Limassol (Lemesos)', role: 'Southern Maritime Port & Business Hub', coords: [33.0413, 34.6786] },
        { name: 'Larnaca', role: 'International Airport & Salt-Lake Coastal City', coords: [33.6233, 34.9167] },
        { name: 'Paphos', role: 'Ancient Archaeological & Mosaic Coast City', coords: [32.4218, 34.7720] },
      ],
      recap: [
        'Troodos Mountains rise to 1,952 m Mount Olympus, contrasting with the central Mesaoria plain.',
        'Akamas Peninsula and Lara Bay shelter rare Mediterranean sea turtles.',
        'Nicosia sits inland as Europe’s last divided capital city.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: 'Believe it or not, in January you can actually ski down snow-dusted slopes on Mount Olympus in the morning and sunbathe by the sea in Limassol that afternoon!',
        },
        landscape: {
          expression: 'happy',
          text: 'While Cyprus is famous for golden beaches, the Troodos range is a surprisingly green world of cedar forests, waterfalls, and cool stone villages.',
        },
        climate: {
          expression: 'curious',
          text: 'Every winter, Larnaca Salt Lake fills with rainwater and welcomes thousands of pink flamingos before drying into a glittering white salt crust by summer.',
        },
        landmarks: {
          expression: 'friendly',
          text: 'Out on the west coast, Paphos Archaeological Park preserves stunning 2nd–5th century Roman villa floors made of millions of tiny coloured stone tiles.',
        },
        recap: {
          expression: 'proud',
          text: 'Time for Chapter 04—how Cyprus gave copper its name, painted mountain churches, and world-famous *halloumi* cheese!',
        },
      },
    },
    didYouKnow: {
      intro:
        'A metal that shaped human civilization, tiny stone churches bursting with Byzantine frescoes, and a cheese that refuses to melt on the grill celebrate Cyprus.',
      items: [
        {
          category: 'Geography',
          title: 'Cyprus Gave the Metal Copper (*Cuprum*) Its Name',
          detail:
            'Ancient Romans called the prized red metal mined on Cyprus *aes Cyprium* ("metal of Cyprus"), which shortened to **cuprum**—giving us the English word **copper** and its chemical symbol **Cu**.',
        },
        {
          category: 'Food',
          title: '*Halloumi* (*Hellim*) Has EU Protected Status as Cyprus’s Signature Cheese',
          detail:
            'Crafted traditionally from sheep and goat milk (often folded with dried mint), **halloumi** has such a high melting point that slices can be grilled golden-brown over charcoal without turning runny.',
        },
        {
          category: 'Architecture',
          title: 'Ten Tiny Painted Churches of the Troodos Region',
          detail:
            'Tucked under steep wooden pitched roofs to shed winter mountain snow, **ten Byzantine churches** in the Troodos Mountains hold joint UNESCO World Heritage status for their brilliantly preserved 11th–16th-century wall frescoes.',
        },
      ],
      recap: [
        'Roman *aes Cyprium* ("metal of Cyprus") became *cuprum*, giving copper its name and Cu symbol.',
        'Cyprus’s traditional *halloumi* cheese grills golden without melting.',
        'Ten UNESCO-listed Troodos churches preserve vivid Byzantine frescoes under snow-proof timber roofs.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: 'Next time you see **Cu** on a chemistry periodic table, remember you’re looking at a 2,000-year-old shout-out to the island of Cyprus!',
        },
        discoveriesA: {
          expression: 'happy',
          text: 'And *halloumi*! That squeaky, salty, grilled Cypriot cheese is so treasured at home that it earned official EU Protected Designation of Origin status in 2021.',
        },
        discoveriesB: {
          expression: 'curious',
          text: 'Up in the Troodos hills, some UNESCO painted chapels look like humble stone barns from outside—until you step inside and see glowing gold-and-blue frescoes.',
        },
        recap: {
          expression: 'proud',
          text: 'Efcharistó and Teşekkürler! Cyprus is stamped in MY ATLAS. Next stop: Denmark’s legendary 1219 Dannebrog flag and LEGO homeland!',
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: 'Copper-island flag, Troodos peaks, and grilled *halloumi*—Cyprus is stamped in MY ATLAS!',
  },
  sources: [
    { title: 'Painted Churches in the Troodos Region, Choirokoitia & Paphos', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org', year: '2024' },
    { title: 'Cyprus History, Geography & Divided Capital', publisher: 'Encyclopaedia Britannica', url: 'https://www.britannica.com/place/Cyprus', year: '2024' },
    { title: 'Republic of Cyprus — Official EU Member Profile', publisher: 'European Union', url: 'https://european-union.europa.eu', year: '2024' },
  ],
};
