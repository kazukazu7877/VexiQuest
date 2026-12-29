import type { CountryExpeditionDossier } from '../../../types/expedition';

export const PALESTINE_DOSSIER: CountryExpeditionDossier = {
  code: 'ps',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Home to **Jericho**—one of humanity’s oldest walled agricultural towns—alongside ancient **olive-terraced hills**, **Bethlehem’s stone lanes**, and Mediterranean shores, Palestine holds deep historical, spiritual, and cultural resonance.',
    locationExplanation:
      'Located in the **Levant** subregion of **Western Asia**, the **State of Palestine** comprises two non-contiguous areas—the **West Bank** (bordering Jordan and the Dead Sea eastward, and Israel elsewhere) and the **Gaza Strip** along the Mediterranean coast bordering Egypt to the southwest.',
    nationalHighlight:
      'Neolithic **Jericho (Tell es-Sultan)**, **Bethlehem’s Church of the Nativity**, **Battir’s ancient irrigated stone terraces**, and centuries-old **Nablus olive-oil soap** showcase Palestine’s enduring heritage.',
    krisA1: {
      expression: 'friendly',
      text: "Marhaba! Welcome to Palestine—notice the bold crimson triangle pointing inward across horizontal black, white, and green stripes!",
    },
    krisA2: {
      expression: 'explaining',
      text: "Look carefully at the map: Palestine spans the terraced **West Bank** hills beside the Dead Sea and the coastal **Gaza Strip** along the eastern Mediterranean, with **Ramallah** serving as the administrative hub.",
    },
    krisA3: {
      expression: 'curious',
      text: "Did you know ancient **Jericho** stands **250 metres below sea level** and dates back **11,000 years**?! Let's begin our journey.",
    },
  },
  chapters: {
    flag: {
      intro:
        'Adopted by the Palestine Liberation Organization in **1964** and affirmed in the **15 November 1988** Palestinian Declaration of Independence, the flag joins **black, white, and green** horizontal stripes with a **crimson red hoist triangle** rooted in the **1916 Arab Revolt** banner.',
      adoptedDate: '28 May 1964 (PLO) / 15 November 1988 (State of Palestine)',
      designerOrOrigin: 'Adapted from the 1916 Pan-Arab Revolt design attributed to Sharif Hussein bin Ali and Mark Sykes',
      overview:
        'Drawn in a **1:2** horizontal ratio, three equal stripes—black on top, white in the centre, and green below—meet an equilateral-style red triangle extending one-third of the flag’s length from the hoist.',
      symbolsAndColors: [
        {
          name: 'Black Top Stripe',
          hex: '#000000',
          proportionNote: 'Top horizontal third',
          officialMeaning:
            'Historically linked to the **Abbasid Caliphate** banner and later interpreted as remembrance of hardship and perseverance.',
        },
        {
          name: 'Pure White Middle Stripe',
          hex: '#FFFFFF',
          proportionNote: 'Middle horizontal third',
          officialMeaning:
            'Recalls the **Umayyad Caliphate** banner and represents **peace, clarity**, and hope.',
        },
        {
          name: 'Emerald Green Bottom Stripe',
          hex: '#007A3D',
          proportionNote: 'Bottom horizontal third',
          officialMeaning:
            'Honours the **Fatimid era** and **fertile olive-and-citrus landscapes** of the land.',
        },
        {
          name: 'Crimson Red Hoist Triangle',
          hex: '#CE1126',
          proportionNote: 'Hoist chevron triangle extending 1/3 along flag length',
          officialMeaning:
            'Recalls the **Hashemite dynasty** and honours **courage and sacrifice** linking the Pan-Arab colours together.',
        },
      ],
      evolution: [
        {
          era: '1916–1920s',
          title: '1916 Arab Revolt Flag',
          summary:
            'First flown during the 1916 Arab Revolt with black, green, and white horizontal bars and a red triangle, its four Pan-Arab hues inspired later Levantine and Palestinian flags.',
          colors: ['#000000', '#007A3D', '#FFFFFF', '#CE1126'],
          layout: 'canton',
        },
        {
          era: '1964 / 1988–Present',
          title: 'Black–White–Green Palestinian National Flag',
          summary:
            'Swapping white into the middle band for crisp visual contrast (matching the 1920s Arab Kingdom/Ba’ath-era order without stars), Palestine adopted the four-colour flag officially in 1964 and 1988.',
          colors: ['#000000', '#FFFFFF', '#007A3D', '#CE1126'],
          layout: 'canton',
        },
      ],
      recap: [
        'Proportioned 1:2 with black, white, and green horizontal stripes and a red hoist triangle.',
        'Its four colours derive directly from the 1916 Arab Revolt banner.',
        'Unlike Jordan’s nearly identical flag, Palestine’s red triangle contains no seven-pointed star.',
      ],
      krisCommentary: {
        intro: {
          expression: 'curious',
          text: "Spot the quick visual clue separating **Palestine** and **Jordan**! Both share black-white-green bars and a red hoist triangle—**Jordan adds a small seven-pointed white star** inside the red triangle, while **Palestine keeps the red triangle clean**.",
        },
        anatomy: {
          expression: 'explaining',
          text: "Notice how black, white, and green stack neatly while the red chevron slices across one-third of the hoist—a classic **1:2** Pan-Arab proportion.",
        },
        meanings: {
          expression: 'friendly',
          text: "Every colour carries a double story: historical Arab eras from medieval Damascus, Baghdad, and Cairo alongside hopes for peace, green olive groves, and resilience.",
        },
        evolution: {
          expression: 'surprised',
          text: "Did you catch the subtle stripe swap since **1916**? In the original Arab Revolt banner, **green sat in the middle**; Palestine moved **white to the centre** so light contrast makes black and green pop!",
        },
        recap: {
          expression: 'determined',
          text: "Now let's step back 11,000 years to Neolithic stone towers in **Jericho** and explore modern Palestinian history in Chapter 02.",
        },
      },
    },
    history: {
      intro:
        'Crossroads of ancient **Canaanite**, **Israelite**, **Roman**, **Byzantine**, and **Islamic** civilizations, the land later passed from **Ottoman rule** into the **British Mandate**, experienced deep upheaval in **1948** and **1967**, and gained **UN observer-state** recognition in **2012**.',
      ancientRoots:
        'Neolithic farmers built stone walls and a circular stone tower at **Jericho (Tell es-Sultan)** around **9000–8000 BCE**; later Bronze Age towns, **Bethlehem’s 4th-century Church of the Nativity**, and medieval **Hebron** and **Jerusalem** monuments reflected centuries of sacred coexistence and trade.',
      milestones: [
        {
          period: '1917–1948',
          title: 'End of Ottoman Rule, British Mandate & 1948 *Nakba*',
          summary:
            'Following World War I, Britain governed Mandatory Palestine amid growing competing national movements; the **1947 UN Partition Plan** and **1948 war** resulted in the establishment of Israel and the displacement of over 700,000 Palestinians (*al-Nakba*).',
        },
        {
          period: '1967–1995',
          title: '1967 Occupation, 1988 Declaration & Oslo Accords',
          summary:
            'Israel occupied the **West Bank, East Jerusalem, and Gaza Strip** in June **1967**; in **1988**, the PLO proclaimed the **State of Palestine**, and the **1993–1995 Oslo Accords** created the **Palestinian Authority** governing parts of the West Bank and Gaza.',
          keyFigure: 'Yasser Arafat',
        },
        {
          period: '2012–Present',
          title: 'UN Non-Member Observer State & Ongoing Conflict',
          summary:
            'Recognized as a **UN non-member observer state** in **2012** and acknowledged by over 140 countries, Palestinians face profound humanitarian hardship amid prolonged occupation, political division, and devastating war in Gaza since **October 2023**.',
        },
      ],
      modernNation:
        'With **Ramallah** functioning as the West Bank administrative centre while Palestinians seek **East Jerusalem** as their future capital, vibrant universities, agricultural cooperatives, and artisan guilds sustain cultural identity.',
      recap: [
        'Jericho (Tell es-Sultan) preserves Neolithic farming walls and towers dating back roughly 11,000 years.',
        'The 1948 displacement (*Nakba*) and 1967 occupation reshaped Palestinian geography across the West Bank, East Jerusalem, and Gaza.',
        'Administered domestically since the 1990s Oslo Accords, Palestine became a UN non-member observer state in 2012.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Few places hold such layered human memory—where 11,000-year-old mudbrick walls sit in the same valley as ancient churches, mosques, and living markets.",
        },
        roots: {
          expression: 'curious',
          text: "At **Bethlehem**, built over a limestone cave revered since early Christianity, Emperor Constantine commissioned the **Church of the Nativity** back in **326 CE**—making it one of the world's oldest continuously operating churches.",
        },
        timeline: {
          expression: 'friendly',
          text: "Notice how geography defines daily life: **Ramallah** hosts Palestinian administrative ministries today, while **East Jerusalem** holds immense historical and religious significance for Palestinians alongside Jews and Christians worldwide.",
        },
        modern: {
          expression: 'explaining',
          text: "Even through deep loss and ongoing crisis in Gaza and the West Bank, Palestinian teachers, olive growers, poets like **Mahmoud Darwish**, and medical workers keep community life anchored.",
        },
        recap: {
          expression: 'determined',
          text: "Let's explore the dramatic **Jordan Valley**, terraced **Judean hills**, and **Mediterranean Gaza coast** in Chapter 03.",
        },
      },
    },
    country: {
      intro:
        'Ranging from **Mediterranean sea level** in Gaza up **1,000-metre limestone ridges** in the West Bank before plunging into Earth’s **lowest continental depression** along the Jordan Valley and Dead Sea, Palestine packs remarkable relief into ~6,020 km².',
      landscapeOverview:
        'The **West Bank** forms a rocky limestone spine—the **Samarian and Judean hills** rising to **Mount Nabi Yunis (1,030 m)** near Hebron—dropping steeply eastward to oasis **Jericho** and the hypersaline **Dead Sea (~-430 m)**, whereas the **Gaza Strip** forms a narrow, fertile coastal plain beside sandy Mediterranean dunes.',
      climateAndEcosystems:
        'Warm **Mediterranean winters** nourish rain-fed **olive, fig, and almond** groves across stone hill terraces, contrasting sharply with **arid desert oases** fed by freshwater springs (**Ein es-Sultan**) in the deep Jordan Rift Valley.',
      features: [
        {
          name: 'Tell es-Sultan (Ancient Jericho)',
          category: 'Landmark',
          coords: [35.444, 31.871],
          metric: '~250 m below sea level; UNESCO Neolithic walled oasis (~9000 BCE)',
          summary: 'Fed by the perennial Ein es-Sultan spring, preserving Earth’s oldest stone defensive tower and early farming strata.',
        },
        {
          name: 'Battir Ancient Irrigated Terraces',
          category: 'Landmark',
          coords: [35.136, 31.728],
          metric: 'UNESCO cultural landscape of stone dry-walls & Roman-era water channels',
          summary: 'Steep terraced valleys southwest of Jerusalem irrigated cooperatively for millennia by gravity-fed spring pools.',
        },
        {
          name: 'Judean Hills & Mount Gerizim Ridge',
          category: 'Mountain',
          coords: [35.273, 32.199],
          metric: '881 m (Mount Gerizim) to 1,030 m (Nabi Yunis)',
          summary: 'Terraced limestone uplands clad in ancient gnarled olive trees overlooking central valleys and Nablus.',
        },
        {
          name: 'Gaza Mediterranean Coast',
          category: 'Coast',
          coords: [34.43, 31.52],
          metric: '~40 km sandy Mediterranean shoreline',
          summary: 'Low coastal plain historically famed for citrus groves, fishing harbours, and Wadi Gaza coastal wetlands.',
        },
      ],
      majorCities: [
        { name: 'Ramallah', role: 'West Bank Administrative & Cultural Centre', coords: [35.2034, 31.9038] },
        { name: 'Gaza City', role: 'Historic Mediterranean Coastal Metropolis', coords: [34.4668, 31.5017] },
        { name: 'Hebron (Al-Khalil)', role: 'Ancient Glassmaking, Grape & Stonework City', coords: [35.0998, 31.5326] },
        { name: 'Nablus', role: 'Northern Valley Hub Famed for Olive-Oil Soap & *Knafeh*', coords: [35.2544, 32.2211] },
        { name: 'Bethlehem', role: 'UNESCO Nativity Heritage & Stone-Carving Town', coords: [35.2024, 31.7054] },
      ],
      recap: [
        'Palestine encompasses the hilly West Bank beside the Jordan Rift and the flat Mediterranean Gaza Strip.',
        'Jericho sits roughly 250 m below sea level inside the Jordan Valley oasis near the Dead Sea.',
        'Limestone hill terraces across Battir, Nablus, and Hebron sustain centuries-old olive and vine cultivation.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Look at the elevation swing across a tiny **60-kilometre** drive east from Jerusalem to **Jericho**: you drop from **+800 metres** down to **-250 metres below sea level** in less than an hour.",
        },
        landscape: {
          expression: 'curious',
          text: "Just outside Bethlehem, the village of **Battir** preserves **UNESCO-listed stone terraces** built by hand thousands of years ago to catch scarce hillside rainwater without washing soil away.",
        },
        climate: {
          expression: 'happy',
          text: "Springtime across West Bank hillsides bursts into **wild red poppies, cyclamen, and almond blossoms** right around ancient olive trunks!",
        },
        landmarks: {
          expression: 'explaining',
          text: "Remember that **East Jerusalem**—home to the historic Old City's sacred sites—sits right along the central ridge connecting Ramallah and Bethlehem.",
        },
        recap: {
          expression: 'determined',
          text: "Let's uncover 11,000-year-old Neolithic towers, fragrant cube-stacked **Nabulsi soap**, and intricate **tatreez** embroidery in Chapter 04.",
        },
      },
    },
    didYouKnow: {
      intro:
        'An 11,000-year-old oasis tower, pure olive-oil soap castles, and UNESCO-listed geometric needlework bring Palestinian craftsmanship to life.',
      items: [
        {
          category: 'Geography',
          title: 'Jericho Is One of Earth’s Oldest Continuously Inhabited Walled Towns',
          detail:
            'Archaeologists at **Tell es-Sultan** in **Jericho** uncovered a **8.5-metre stone tower** and mudbrick houses built around **8000 BCE**—making it among the very earliest urban settlements anywhere on our planet, perched ~250 m below sea level.',
        },
        {
          category: 'Tradition',
          title: 'Nablus’s *Nabulsi* Olive-Oil Soap Has Been Hand-Cut for Over a Millennium',
          detail:
            'Inside vaulted stone *masbana* workshops in **Nablus**, artisans boil local **virgin olive oil** with alkali salts and lime in giant vats, pour the hot liquid onto chalk-dusted stone floors, slice neat **cubes by hand**, and stack them into airy drying towers (*tannour*).',
        },
        {
          category: 'Culture',
          title: 'Palestinian *Tatreez* Embroidery Encodes Village Stories in Thread',
          detail:
            'Inscribed by **UNESCO in 2021**, traditional **tatreez** cross-stitch embroidery uses silk and cotton patterns—cypress trees, wheat stalks, birds, and stars—whose colours and geometric motifs historically revealed a wearer’s **home village and region**.',
        },
      ],
      recap: [
        'Neolithic Tell es-Sultan in Jericho holds stone defensive architecture dating back over 10,000 years.',
        'Traditional *Nabulsi* soap is still poured onto stone floors and stacked into hollow drying towers in Nablus.',
        'UNESCO-listed *tatreez* needlework weaves regional botanical motifs and family heritage into every dress.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "From Neolithic masonry to hand-stamped olive-oil soap towers—Chapter 04 showcases craftsmanship built to last centuries!",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Think about **Tell es-Sultan in Jericho**: people were tending irrigated barley fields there roughly **5,000 years before** the Great Pyramids of Egypt were even built!",
        },
        discoveriesB: {
          expression: 'happy',
          text: "And next time you spot **Nabulsi soap**—just three simple ingredients (olive oil, water, natural soda ash) and each cube is stamped with its maker's family seal!",
        },
        recap: {
          expression: 'proud',
          text: "Shukran! Palestine's deep olive terraces and ancient Jericho stones are stamped in MY ATLAS!",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "11,000-year-old Jericho, Battir's terraced hills, and UNESCO tatreez craft—Palestine is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Ancient Jericho/Tell es-Sultan, Battir & Nativity Heritage', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/ps', year: '2024' },
    { title: 'Palestine Geography & History', publisher: 'Encyclopaedia Britannica', url: 'https://www.britannica.com/place/Palestine', year: '2024' },
    { title: 'Art of Embroidery in Palestine (*Tatreez*)', publisher: 'UNESCO Intangible Cultural Heritage', url: 'https://ich.unesco.org/en/RL/the-art-of-embroidery-in-palestine-practices-skills-knowledge-and-rituals-01722', year: '2021' },
  ],
};
