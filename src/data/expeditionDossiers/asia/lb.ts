import type { CountryExpeditionDossier } from '../../../types/expedition';

export const LEBANON_DOSSIER: CountryExpeditionDossier = {
  code: 'lb',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Crowning steep limestone valleys along the sunny **Mediterranean Sea** with ancient **Cedars of God** (*Cedrus libani*), Lebanon launched the **Phoenician alphabet** to the world and preserves **Baalbek’s** colossal Roman colonnades.',
    locationExplanation:
      'Positioned along the eastern shore of the **Mediterranean Sea** in **Western Asia** (the Levant), Lebanon borders Syria to the north and east and Israel to the south.',
    nationalHighlight:
      'Ancient **Phoenician** port cities (**Byblos, Sidon, Tyre**), **Baalbek’s** towering temples, UNESCO **Qadisha Valley** cedar groves, and subterranean **Jeita Grotto** caverns highlight Lebanon.',
    krisA1: {
      expression: 'friendly',
      text: "Marhaba! Welcome to Lebanon. Look at that bold **green cedar tree** standing proudly inside the extra-wide **white middle stripe**—notice the white band is actually **twice as tall** as each red stripe.",
    },
    krisA2: {
      expression: 'explaining',
      text: "Check Lebanon's slender coastal strip along the eastern Mediterranean—just behind **Beirut**, two parallel mountain ranges (**Mount Lebanon** and the **Anti-Lebanon**) rise steeply above the sea.",
    },
    krisA3: {
      expression: 'curious',
      text: "Where can you ski down snowy cedar slopes in the morning and dip your toes into the warm Mediterranean Sea before lunch? Let's explore Lebanon.",
    },
  },
  chapters: {
    flag: {
      intro:
        'Sketched hurriedly in Beirut during the **November 1943** independence struggle and adopted officially on **7 December 1943**, Lebanon’s **2:3** flag pairs horizontal **red, double-width white, and red** stripes with a pure green **Cedar of Lebanon**.',
      adoptedDate: '7 December 1943 (first drawn by deputies on 11 November 1943)',
      designerOrOrigin: 'Drawn by Lebanese parliamentary deputies led by Saeb Salam, Henri Pharaon, and Maroun Kanaan in 1943',
      overview:
        'Three horizontal stripes in **1:2:1** vertical ratio—red (1/4), white (1/2), and red (1/4)—in 2:3 overall proportion, centred with a green **Cedar of Lebanon** (*Cedrus libani*) touching neither red border (or nearly spanning the white band).',
      symbolsAndColors: [
        {
          name: 'Top & Bottom Red Stripes',
          hex: '#ED1C24',
          proportionNote: 'Equal top and bottom quarters (25% height each)',
          officialMeaning:
            'Honours the **pure blood shed** by martyrs defending Lebanon’s freedom and independence.',
        },
        {
          name: 'Double-Width White Centre Band',
          hex: '#FFFFFF',
          proportionNote: 'Central half of the flag height (50%, ratio 1:2:1)',
          officialMeaning:
            'Symbolises **peace** and the glistening **winter snows** blanketing Mount Lebanon’s peaks.',
        },
        {
          name: 'Green Cedar of Lebanon (*Cedrus libani*)',
          hex: '#00A651',
          proportionNote: 'Centred in pure green inside the white stripe',
          officialMeaning:
            'Represents **immortality, steadiness, and ancient national roots**—revered in biblical, Phoenician, and Levantine poetry as the sacred **Cedar of Lebanon**.',
        },
      ],
      emblemNote:
        'Under Lebanon’s 1943 constitutional amendment, the entire cedar—trunk and branches alike—is specified as **pure green** (unlike older brown-trunked versions), leaving zero ambiguity.',
      evolution: [
        {
          era: '1920–1943',
          title: 'French Mandate Tricolour with Cedar',
          summary:
            'During the French Mandate of Greater Lebanon, the flag placed a green-and-brown cedar directly onto the white middle stripe of France’s vertical blue-white-red tricolour.',
          colors: ['#0033A0', '#FFFFFF', '#ED1C24', '#00A651'],
          layout: 'vertical',
        },
        {
          era: '1943–Present',
          title: 'Sovereign Red–White–Red Cedar Flag',
          summary:
            'On 7 December 1943, parliament adopted this red-white-red horizontal design (inspired partly by Qaysi and Yamani red-and-white historical standards) with an all-green cedar at centre.',
          colors: ['#ED1C24', '#FFFFFF', '#00A651'],
          layout: 'horizontal',
        },
      ],
      recap: [
        'Lebanon’s horizontal stripes follow a **1:2:1** height ratio—making white twice as wide as each red band.',
        'Red honours patriotic sacrifice; white reflects snow and peace; the all-green **Cedar of Lebanon** signifies immortality.',
        'Adopted on **7 December 1943**, replacing the French Mandate tricolour.',
      ],
      krisCommentary: {
        intro: {
          expression: 'curious',
          text: "Don't overlook that **1:2:1** stripe math! Just like Spain and Canada, Lebanon widens its central band to **half the entire height** so its proud green cedar tree gets room to breathe.",
        },
        anatomy: {
          expression: 'explaining',
          text: "Look carefully at the trunk on our official flag—notice **zero brown bark**! Lebanon's 1943 amendment deliberately switched the entire **Cedar of Lebanon** to crisp solid **green**.",
        },
        meanings: {
          expression: 'friendly',
          text: "Fun regional detail: the very word **Lebanon** (*Lubnan*) comes from the ancient Semitic root *l-b-n*, meaning **'white'**, pointing straight to Mount Lebanon's snow-capped winter ridges.",
        },
        evolution: {
          expression: 'surprised',
          text: "Back in November 1943, independence leaders were detained inside Rashaya Castle—parliamentarians hurriedly sketched this clean red-white-red cedar flag in a Beirut living room and hoisted it nationwide.",
        },
        recap: {
          expression: 'determined',
          text: "Cedar flag mastered. Next stop Chapter 02—Phoenician alphabet voyages, Baalbek's giant Roman temples, and modern Beirut.",
        },
      },
    },
    history: {
      intro:
        'Home to the ancient **Phoenicians**—master cedar-shipbuilders and glassmakers of **Byblos, Sidon, and Tyre** who spread the **22-letter phonetic alphabet** across the Mediterranean—Lebanon later bridged Roman, Byzantine, Arab, and Ottoman eras before **1943 independence**.',
      ancientRoots:
        'From **3000 BCE**, **Byblos** (*Jubayl*) traded prized **Mount Lebanon cedar timber** to Egyptian pharaohs for ships and temples; by 1050 BCE, Phoenician merchants carried their streamlined **consonant alphabet** across the Mediterranean, becoming ancestor to Greek, Latin, Arabic, and Hebrew scripts.',
      milestones: [
        {
          period: '64 BCE–636 CE',
          title: 'Roman *Heliopolis* (Baalbek) & Legal Schools of Beirut',
          summary:
            'Under Roman rule, **Baalbek** raised the empire’s largest temple sanctuary—highlighted by massive 20-metre **Temple of Jupiter** columns—while **Beirut** hosted one of antiquity’s foremost **schools of Roman law**.',
        },
        {
          period: '1920–1943',
          title: 'Greater Lebanon & Constitutional Independence',
          summary:
            'Separated from Ottoman Syria after World War I as **Greater Lebanon** under French Mandate, Lebanese leaders forged the **1943 National Pact** power-sharing framework and secured independence on **22 November 1943**.',
        },
        {
          period: '1950s–Present',
          title: '"Paris of the Middle East", Civil War & Resilience',
          summary:
            'Thriving in the 1950s–1960s as a banking, publishing, and tourism hub before the painful **1975–1990 Civil War**, Lebanon rebuilt vibrant **Beirut** cafés and universities while enduring severe post-2019 economic and regional crises.',
        },
      ],
      modernNation:
        'A culturally pluralistic Mediterranean nation celebrated globally for **mezze cuisine**, Arabic literature, cinema, universities, and a vast worldwide diaspora.',
      recap: [
        'Ancient **Phoenician** sailors from Byblos, Sidon, and Tyre spread the **phonetic alphabet** worldwide.',
        'Roman **Baalbek** erected monumental limestone temples still standing across the **Beqaa Valley**.',
        'Independent since **22 November 1943**, Lebanon balances rich multi-confessional culture with resilience through modern crises.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Every time you write **A, B, or C**, trace a tiny invisible sailboat back to **Byblos, Lebanon**—Phoenician merchants simplified clunky picture hieroglyphs into 22 crisp sound letters.",
        },
        roots: {
          expression: 'curious',
          text: "Even the Greek word *biblion* (giving us **'book'** and **'Bible'**) comes directly from **Byblos**, because Phoenician ships imported Egyptian papyrus scrolls through that harbour.",
        },
        timeline: {
          expression: 'surprised',
          text: "Visit **Baalbek's** ancient quarry in the Beqaa Valley and you'll find the **Stone of the Pregnant Woman**—a cut Roman monolith weighing roughly **1,000 metric tons**, heavier than two fully loaded jumbo jets.",
        },
        modern: {
          expression: 'happy',
          text: "From poet **Kahlil Gibran** (*The Prophet*) to iconic singer **Fairuz**, Lebanese writers and musicians have shaped modern Arabic arts around the globe.",
        },
        recap: {
          expression: 'determined',
          text: "History logged. Let's explore snowy Mount Lebanon slopes, limestone river caves, and fertile Beqaa vineyards in Chapter 03.",
        },
      },
    },
    country: {
      intro:
        'Rising dramatically straight up from warm **Mediterranean** beaches to snowy **3,088-metre limestone peaks**, Lebanon packs coastal plains, two parallel mountain chains, and the fertile **Beqaa Valley** into just **10,452 km²**.',
      landscapeOverview:
        'Behind narrow golden coastal cities, the steep **Mount Lebanon** range climbs to **Qurnat as Sawda’ (3,088 m)**, incised by deep cliff gorges like the **Qadisha Valley**. Beyond lies the sunny high-altitude **Beqaa Valley**—breadbasket drained by the Litani and Orontes rivers—flanked eastward by the **Anti-Lebanon Mountains**.',
      climateAndEcosystems:
        'Classic **Mediterranean** seasons bring sunny beach summers and heavy mountain winter snows feeding karst aquifers and caves. High-altitude sanctuaries protect surviving groves of ancient **Cedrus libani** alongside wild **hyrax**, **golden jackals**, and migratory birds.',
      features: [
        {
          name: 'Qadisha Valley & Forest of the Cedars of God',
          category: 'National Park',
          coords: [36.0486, 34.2439],
          metric: 'UNESCO ~1,000-year-old *Cedrus libani* grove at ~2,000 m',
          summary: 'Sacred cliff-lined canyon sheltering hermit monasteries and ancient Lebanon cedars.',
        },
        {
          name: 'Qurnat as Sawda’ (Mount Lebanon)',
          category: 'Mountain',
          coords: [36.1144, 34.3008],
          metric: '3,088 m — Highest peak in Lebanon & the Levant',
          summary: 'Snow-holding karst summit towering high above Bsharri and the Qadisha gorge.',
        },
        {
          name: 'Baalbek Roman Temple Complex',
          category: 'Landmark',
          coords: [36.2039, 34.0061],
          metric: 'UNESCO colossal Temple of Jupiter & Bacchus columns',
          summary: 'Among the largest and best-preserved Roman sanctuary ruins anywhere on Earth.',
        },
      ],
      majorCities: [
        { name: 'Beirut', role: 'Mediterranean Cape National Capital & Cultural Hub', coords: [35.5018, 33.8938] },
        { name: 'Tripoli', role: 'Northern Mamluk Souqs & Crusader Citadel Port', coords: [35.8497, 34.4367] },
        { name: 'Sidon (Saida)', role: 'Ancient Southern Phoenician Sea-Castle Port', coords: [35.3711, 33.5606] },
        { name: 'Tyre (Sour)', role: 'UNESCO Phoenician Harbour & Roman Hippodrome', coords: [35.1956, 33.2705] },
      ],
      recap: [
        'Lebanon climbs sharply from coastal beaches across **Mount Lebanon (3,088 m)** into the **Beqaa Valley**.',
        '**Qadisha Valley** and the **Cedars of God** preserve ancient *Cedrus libani* groves.',
        '**Byblos, Tyre, Tripoli, and Beirut** string classic Mediterranean ports along a short coastline.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "On a topographic map, Lebanon looks almost like an open stone book—coastal strip, steep **Mount Lebanon** spine, flat **Beqaa Valley**, and the eastern **Anti-Lebanon** ridge.",
        },
        landscape: {
          expression: 'surprised',
          text: "Here's Lebanon's famous winter boast: on crisp March mornings at **Mzaar Kfardebian**, skiers really can carve fresh snow at 2,400 metres, drive an hour downhill, and **swim in the Mediterranean** the same afternoon.",
        },
        climate: {
          expression: 'curious',
          text: "Because porous limestone mountains soak up winter snowmelt like a giant sponge, Lebanon bursts with sparkling mountain springs—feeding **Jeita Grotto's** astonishing underground river.",
        },
        landmarks: {
          expression: 'happy',
          text: "Stand beneath the six remaining 20-metre **Temple of Jupiter** columns in **Baalbek**—one single stone capital is taller than a tall adult standing on someone's shoulders.",
        },
        recap: {
          expression: 'determined',
          text: "Coast-to-summit tour complete. Let's boat inside Jeita Grotto's limestone cathedrals and trace royal purple dye in Chapter 04.",
        },
      },
    },
    didYouKnow: {
      intro:
        'Cathedral-sized underground **Jeita Grotto** stalactites, ancient **Tyrian purple** sea-snail dye, and vibrant **Lebanese mezze** cuisine celebrate Lebanon’s creativity.',
      items: [
        {
          category: 'Nature',
          title: 'Jeita Grotto Holds One of the World’s Longest Hanging Stalactites',
          detail:
            'Carved over millions of years inside Nahr al-Kalb’s limestone cliffs north of Beirut, **Jeita Grotto** spans **9 km** of crystalline caves—boasting a monumental **8.2-metre stalactite** suspended inside a cathedral cavern reachable by whisper-quiet electric boat.',
        },
        {
          category: 'Culture',
          title: 'Phoenician Tyre Made Imperial "Tyrian Purple" Dye from Sea Snails',
          detail:
            'Extracting drops of secretion from thousands of tiny Mediterranean **murex sea snails**, ancient dyers in **Tyre** produced luminous **Tyrian purple**—so costly and colourfast that purple robes became the exclusive badge of Roman emperors and royalty.',
        },
        {
          category: 'Food',
          title: 'Lebanese *Mezze* & *Man’oushe* Flatbread Hold Global Culinary Fame',
          detail:
            'From warm thyme-and-sesame **man’oushe** breakfasts (inscribed by UNESCO in **2023**) to shared **mezze** platters of creamy *hummus*, smoky *baba ghanoush*, crisp *tabbouleh*, and crunchy *falafel*, Lebanese hospitality centres on generous shared tables.',
        },
      ],
      recap: [
        '**Jeita Grotto’s** upper gallery features an **8.2-metre limestone stalactite** above an underground boat river.',
        'Ancient **Tyre** pioneered costly royal **Tyrian purple** fabric dye using Mediterranean murex shells.',
        'Morning thyme-and-sesame **man’oushe** flatbread joined UNESCO’s Intangible Cultural Heritage list in **2023**.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Underground crystal caves, snail-shell royal purple robes, and fresh flatbread sizzling with wild thyme—Chapter 04!",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Why did Roman emperors ban ordinary citizens from wearing **Tyrian purple**? Producing just **one single gram** of pure purple dye took roughly ten thousand murex sea snails.",
        },
        discoveriesB: {
          expression: 'happy',
          text: "Next time you tear into warm sesame-and-olive-oil **man'oushe** topped with earthy green *za'atar*, remember UNESCO officially honoured that crispy Lebanese breakfast art in 2023.",
        },
        recap: {
          expression: 'proud',
          text: "Shukran! Lebanon is stamped in MY ATLAS—completing all ten Asian expedition stops across mountains, deserts, islands, and seas!",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Ancient Cedars of God, Phoenician letters, and ski-to-sea slopes—Lebanon is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Baalbek, Byblos, Tyre, Qadisha Valley & Al-Man’oushe Heritage', publisher: 'UNESCO World Heritage & ICH', url: 'https://whc.unesco.org/en/statesparties/lb', year: '2024' },
    { title: 'Lebanon Country Profile & Phoenician Heritage', publisher: 'Encyclopaedia Britannica', url: 'https://www.britannica.com/place/Lebanon', year: '2024' },
    { title: 'Jeita Grotto & Cedars of Lebanon Conservation', publisher: 'Lebanese Ministry of Tourism / IUCN', url: 'https://www.iucn.org/', year: '2023' },
  ],
};
