import type { CountryExpeditionDossier } from '../../../types/expedition';

export const DJIBOUTI_DOSSIER: CountryExpeditionDossier = {
  code: 'dj',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Guarding the strategic **Bab el-Mandeb Strait** linking the Red Sea to the Gulf of Aden while cradling **Lake Assal**—Africa’s deepest salt-crusted land depression—Djibouti stands where three colossal tectonic plates slowly pull apart.',
    locationExplanation:
      'Perched right along northeastern Africa’s Horn coast facing Yemen across narrow Red Sea shipping lanes, Djibouti borders Eritrea on the north, Ethiopia across its broad west and south, and Somalia on the southeast.',
    nationalHighlight:
      'Africa’s lowest natural land point at **Lake Assal (−155 m)**, surreal steaming limestone chimneys of **Lake Abbé**, and seasonal gatherings of gentle **whale sharks** in the Gulf of Tadjoura highlight Djibouti.',
    krisA1: {
      expression: 'friendly',
      text: "Salam and bonjour! Welcome to Djibouti! Notice how bright sky blue and lush green converge into a crisp white triangle hosting a red star!",
    },
    krisA2: {
      expression: 'explaining',
      text: "Look closely at the narrow bottleneck of ocean right east of Djibouti on the map—nearly a third of all Europe-to-Asia container vessels pass right past Bab el-Mandeb Strait!",
    },
    krisA3: {
      expression: 'curious',
      text: "Ready to sink 155 metres below ocean level onto dazzling white salt crust and spot Earth's biggest fish swimming near Tadjoura beaches? Let's start!",
    },
  },
  chapters: {
    flag: {
      intro:
        'Adopted on Independence Day, **27 June 1977**—based cleanly on the **Ligue Populaire Africaine pour l’Indépendance (LPAI)** liberation banner uniting Afar and Issa communities—Djibouti pairs bright sky blue, green, white, and a crimson unity star.',
      adoptedDate: '27 June 1977',
      designerOrOrigin: 'LPAI national independence design (1972–1977), raised across Djibouti upon independence',
      overview:
        'Two equal horizontal bands in 2:3 ratio (sky blue above, emerald green below), joined at the hoist by a white isosceles triangle centred with a crimson five-pointed star.',
      symbolsAndColors: [
        {
          name: 'Sky Blue Top Stripe',
          hex: '#6AB2E7',
          proportionNote: 'Top horizontal half',
          officialMeaning:
            'Symbolises the cloudless sky and sea above Djibouti alongside the Issa Somali coastal heritage.',
        },
        {
          name: 'Green Bottom Stripe',
          hex: '#12AD2B',
          proportionNote: 'Bottom horizontal half',
          officialMeaning:
            'Represents the evergreen earth and highlands alongside Afar inland heritage.',
        },
        {
          name: 'White Triangle & Red Star',
          hex: '#D7141A',
          proportionNote: 'Hoist white triangle bearing a centred red five-pointed star',
          officialMeaning:
            'White embodies peace; the crimson five-pointed star symbolises national unity, sacrifice, and solidarity across Djibouti’s five traditional regional communities.',
        },
      ],
      evolution: [
        {
          era: 'Before 1977',
          title: 'French Somaliland / Territory of the Afars & Issas',
          summary:
            'During French colonial rule (1894–1977)—first as French Somaliland and after 1967 as the French Territory of the Afars and the Issas—local administration flew the French tricolour.',
          colors: ['#002395', '#FFFFFF', '#ED2939'],
          layout: 'vertical',
        },
        {
          era: '1977–Present',
          title: 'Republic of Djibouti Independence Flag',
          summary:
            'Hoisted cleanly at midnight on 27 June 1977 upon independence and preserved unchanged in constitutional law.',
          colors: ['#6AB2E7', '#12AD2B', '#D7141A'],
          layout: 'canton',
        },
      ],
      recap: [
        'Sky blue stands for sea and sky; green evokes land; white triangle frames peace.',
        'The red five-pointed star symbolises national unity and independence.',
        'Unfurled on 27 June 1977 and unchanged since Independence Day.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Look how closely Djibouti's colours bridge Afar and Issa communities inside **peaceful white**—two horizontal bars linked right inside a crisp unity triangle!",
        },
        anatomy: {
          expression: 'curious',
          text: "Careful not to confuse Djibouti's triangle with **Jordan**, **Sudan**, or **Palestine**: Djibouti skips a third horizontal stripe cleanly and places a **red star inside white** rather than white inside red!",
        },
        meanings: {
          expression: 'happy',
          text: "Bright **sky blue** echoes sunlit Gulf of Tadjoura waters right off capital Djibouti City's coral docks!",
        },
        evolution: {
          expression: 'explaining',
          text: "Raised at midnight on 27 June 1977, the LPAI freedom flag smoothly united coastal and inland residents as one republic.",
        },
        recap: {
          expression: 'determined',
          text: "Next stop Chapter 02—Red Sea incense trade routes, 19th-century railways up to Addis Ababa, and 1977 independence!",
        },
      },
    },
    history: {
      intro:
        'Stepping-stone along Red Sea **frankincense and myrrh** spice corridors linking ancient Egypt’s **Land of Punt** voyages to the Indian Ocean, Djibouti grew around **Obock** and **Djibouti Port** under French rule before gaining sovereign independence in **1977**.',
      ancientRoots:
        'Millennia before modern ports rose along the **Gulf of Tadjoura**, nomadic **Afar** herders and **Somali (Issa)** mariners guided livestock and aromatic incense caravans between Abyssinian highlands and **Adal Sultanate** Red Sea docks.',
      milestones: [
        {
          period: '1862–1917',
          title: 'French Port of Obock & Ethio-Djibouti Railway',
          summary:
            'Securing coastal anchorage at **Obock** (1862) before relocating capital headquarters across Tadjoura Bay to coral-built **Djibouti City** (1892), engineers completed the **784-km narrow-gauge railway** to Addis Ababa in **1917**.',
          keyFigure: 'Emperor Menelik II (Ethio-Djibouti rail partner)',
        },
        {
          period: '1967–1977',
          title: 'Referendums & Sovereign Independence Day',
          summary:
            'Renamed the **French Territory of the Afars and the Issas** in 1967 after turbulent debates, citizens voted overwhelmingly for sovereignty in May 1977—proclaiming the **Republic of Djibouti** on **27 June 1977** under **Hassan Gouled Aptidon**.',
          keyFigure: 'Hassan Gouled Aptidon',
        },
        {
          period: '1999–Present',
          title: 'Horn Maritime Gateway & Geothermal Modernization',
          summary:
            'Under multi-port modernization and the **2018 electrified Addis Ababa–Djibouti standard-gauge railway**, Djibouti handles nearly all maritime trade for landlocked Ethiopia alongside international Red Sea anti-piracy bases.',
        },
      ],
      modernNation:
        'Operating deep-water **Doraleh Container Terminal** and subsea fibre-optic cables linking Africa, Europe, and Asia, Djibouti leverages strategic geography while expanding geothermal rift exploration.',
      recap: [
        'Ancient Afar and Somali communities anchored coastal Horn of Africa trade for millennia.',
        'French Somaliland centred on Djibouti City in the 1890s, linked inland to Ethiopia by rail starting in 1917.',
        'Independence arrived on 27 June 1977 under founding president Hassan Gouled Aptidon.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Think about what happened when the **Suez Canal** opened in 1869: suddenly the tiny volcanic coast right opposite Yemen became prime global shipping crossroads!",
        },
        roots: {
          expression: 'curious',
          text: "Traditional stone houses in historic Djibouti City were actually built using **fossilised Red Sea coral blocks** packed snugly with lime mortar to keep cool!",
        },
        timeline: {
          expression: 'surprised',
          text: "Even though landlocked Ethiopia spans over 125 million people next door, roughly **90%–95%** of its seaborne cargo passes right across Djibouti's harbour cranes and new electric train line!",
        },
        modern: {
          expression: 'happy',
          text: "Subsea internet cables land right at Djibouti City—connecting East Africa directly under the Red Sea toward Mumbai and Marseille!",
        },
        recap: {
          expression: 'determined',
          text: "Watch Earth's crust literally split apart at Lake Assal (−155 m) and steaming Lake Abbé chimneys in Chapter 03!",
        },
      },
    },
    country: {
      intro:
        'Compact at **23,200 km²** yet geologically extraordinary, Djibouti sits squarely above the **Afar Triple Junction**—where the **African, Somali, and Arabian tectonic plates** tug apart along raw basalt rifts, sunk below sea level.',
      landscapeOverview:
        'Sunken deeply west of Tadjoura’s turquoise marine bay sits dazzling **Lake Assal (−155 m)**—Africa’s lowest natural land point framed by black volcanic lava flows of **Ardoukoba**; northward rise terraced juniper highlands around **Goda Mountains** and **Moussa Ali (2,028 m)**, while arid southwestern borders hold otherworldly **Lake Abbé** travertine chimneys.',
      climateAndEcosystems:
        'Sun-baked desert gravel flats top +42 °C in summer yet harbour resilient **Day Forest National Park** juniper clouds up at 1,500 m, alongside turquoise Tadjoura coral gardens hosting migrating **whale sharks** every November–February.',
      features: [
        {
          name: 'Lake Assal (Afar Rift Salt Crater)',
          category: 'Lake',
          coords: [42.42, 11.65],
          metric: '−155 m below sea level (lowest point in Africa) · ~35% salinity',
          summary: 'Turquoise crater lake fringed by thick dazzling white gypsum salt beaches ten times saltier than seawater.',
        },
        {
          name: 'Lake Abbé Limestone Chimneys',
          category: 'Desert',
          coords: [41.78, 11.17],
          metric: '50-metre geothermal travertine spires on Ethiopia border',
          summary: 'Steaming mineral chimneys sculpted by hot underground rift springs where pink flamingos gather.',
        },
        {
          name: 'Moussa Ali & Goda Highlands (Day Forest)',
          category: 'Mountain',
          coords: [42.405, 12.468],
          metric: '2,028 m (highest summit, Djibouti–Ethiopia–Eritrea tri-point)',
          summary: 'Volcanic northern highlands harbouring remnant East African juniper cloud-forest reserves.',
        },
      ],
      majorCities: [
        { name: 'Djibouti City', role: 'Maritime Capital & International Seaport', coords: [43.1456, 11.5721] },
        { name: 'Ali Sabieh', role: 'Southern Highland Railway Town', coords: [42.7125, 11.1558] },
        { name: 'Tadjoura', role: 'Ancient Whitewashed North-Shore Coastal Town', coords: [42.8844, 11.7853] },
        { name: 'Obock', role: 'Northern Bab el-Mandeb Fishing Port', coords: [43.2906, 11.9631] },
      ],
      recap: [
        'Djibouti rests on the active Afar Triple Junction where three Earth tectonic plates slowly pull apart.',
        'Lake Assal (−155 m) is the lowest point in Africa and among Earth’s saltiest bodies of water.',
        'Highland Moussa Ali reaches 2,028 m, balancing arid rift lowlands with rare cloud juniper woods.',
      ],
      krisCommentary: {
        intro: {
          expression: 'surprised',
          text: "Geologists literally come from every university on Earth to watch Africa slowly rifting open right in **Djibouti**—one day millions of years ahead, the Red Sea may flood inward forming a brand-new ocean!",
        },
        landscape: {
          expression: 'curious',
          text: "Look at **Lake Assal** (−155 m): hotter and saltier than the open Gulf of Tadjoura right nearby, sea water seeps slowly through cracked volcanic basalt faults and evaporates into crunchy sparkling salt rings!",
        },
        climate: {
          expression: 'explaining',
          text: "Escape coastal desert heat just an hour uphill into **Day Forest**—cool 1,500-m misty slopes where wild **Djibouti spurfowl** live strictly nowhere else on Earth!",
        },
        landmarks: {
          expression: 'happy',
          text: "At dawn over **Lake Abbé**, dozens of 50-metre stone mineral chimneys puff gentle wisps of white geothermal steam past rosy flamingo flocks!",
        },
        recap: {
          expression: 'determined',
          text: "Float effortlessly in −155 m brine and swim beside giant peaceful plankton-eating sharks in Chapter 04!",
        },
      },
    },
    didYouKnow: {
      intro:
        'Floating effortlessly atop Africa’s lowest salt crater, snorkelling beside gentle whale sharks, and witnessing three tectonic plates rift apart make Djibouti unique.',
      items: [
        {
          category: 'Geography',
          title: 'Lake Assal Is the Lowest Land Point in Africa (−155 m) & Ten Times Saltier Than the Sea',
          detail:
            'Because hot Afar desert sun evaporates surface brine faster than subterranean Red Sea cracks refill it, **Lake Assal** reaches roughly **34.8% salinity**—even saltier than the Dead Sea near its shore, allowing swimmers to bob right on top effortlessly like corks.',
        },
        {
          category: 'Nature',
          title: 'Juvenile Whale Sharks Gather Every Winter Inside the Gulf of Tadjoura',
          detail:
            'Between **November and February**, rich plankton blooms funnel through **Bab el-Mandeb** into warm sheltered **Bay of Ghoubbet** and **Tadjoura** waters—drawing dozens of spotty **whale sharks** (*Rhincodon typus*, Earth’s largest fish) right near shore.',
        },
        {
          category: 'Geography',
          title: 'In 1978, Djibouti’s Ardoukoba Volcano Cracked Continent Crust Open by 1.2 Metres in One Week',
          detail:
            'Sitting right atop the **Afar Triple Junction**, a brief dramatic **1978 fissure eruption** at **Ardoukoba** split basalt bedrock clean apart across Djibouti’s Ghoubbet rift—giving scientists real-time proof of how oceans are born.',
        },
      ],
      recap: [
        'At −155 m, hyper-saline Lake Assal lets swimmers float higher than in ordinary oceans.',
        'Gentle plankton-feeding whale sharks migrate every winter into calm Gulf of Tadjoura bays.',
        'Active geological spreading along Djibouti’s rift slowly widens a future ocean basin.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Africa's lowest land elevation, gentle 8-metre whale sharks, and watching a continent literally split open—Chapter 04!",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Just remember **never** to dip your eyes underwater at **Lake Assal**—tiny crystal salt coats eyelashes within seconds!",
        },
        discoveriesB: {
          expression: 'happy',
          text: "Snorkelling silently alongside young four-to-six-metre spotted whale sharks inside calm Tadjoura coves makes Djibouti one of marine science's happiest surprises!",
        },
        recap: {
          expression: 'proud',
          text: "Mahadsanid and merci! Djibouti is stamped in MY ATLAS! Ready to journey inland to Rwanda's misty emerald thousand hills?",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Lake Assal salt flats (−155 m), steaming Lake Abbé chimneys, and Tadjoura whale sharks—Djibouti is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Lake Assal & Ardoukoba Rift Geological Observations', publisher: 'NASA Earth Observatory / USGS', url: 'https://earthobservatory.nasa.gov', year: '2023' },
    { title: 'Tadjoura Whale Shark Conservation & Djibouti Marine Ecology', publisher: 'Marine Megafauna / IUCN', url: 'https://www.iucn.org', year: '2024' },
    { title: 'Djibouti Country Profile & Economic Gateway', publisher: 'World Bank', url: 'https://www.worldbank.org/en/country/djibouti', year: '2023' },
  ],
};
