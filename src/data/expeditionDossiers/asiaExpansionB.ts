import type { CountryExpeditionDossier } from '../../types/expedition';

export const ASIA_EXPANSION_B: Record<string, CountryExpeditionDossier> = {
  sa: {
    code: 'sa',
    coverageStatus: 'complete',
    chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
    partA: {
      introHook:
        'Covering four-fifths of the vast Arabian Peninsula, Saudi Arabia stretches from vibrant coral coasts along the Red Sea across sandstone canyons to Earth’s largest continuous sand sea.',
      locationExplanation:
        'Bordered west by the Red Sea and Gulf of Aqaba and east by the Persian Gulf, Saudi Arabia links Jordan, Iraq, Kuwait, Qatar, Bahrain, the UAE, Oman, and Yemen across rocky desert trade routes.',
      nationalHighlight:
        'Home to Islam’s two most revered cities—Mecca and Medina—and the largest nation on Earth without a single permanent natural river.',
      krisA1: {
        expression: 'friendly',
        text: "Welcome to Saudi Arabia! Look closely at its crisp green banner: flowing white Thuluth Arabic calligraphy floats cleanly over a bright white ceremonial sword.",
      },
      krisA2: {
        expression: 'explaining',
        text: "Look at how broad that peninsula spans between two seas—from lush coffee-terraced Asir cliffs in the southwest all the way out across golden Rub' al Khali dunes!",
      },
      krisA3: {
        expression: 'curious',
        text: "Did you know this huge desert kingdom stitches every official flag back-to-back? Find out why in Chapter 01!",
      },
    },
    chapters: {
      flag: {
        intro:
          'Standardised in its current law in March 1973 upon traditions stretching back to early-20th-century banners of King Abdulaziz Ibn Saud, the Saudi banner is woven with strict rules preserving its sacred Arabic text.',
        adoptedDate: '15 March 1973 (Law of the Flag; early royal standard established 1930s)',
        designerOrOrigin: 'Evolved from Al Saud deep-green banner standardised by King Abdulaziz in 1938 and codified in 1973',
        overview:
          'A deep green banner in 2:3 proportion bearing the white Islamic *Shahada* in ornate Thuluth calligraphy centred above a horizontal white Arabian sabre whose blade points toward the flagpole hoist.',
        symbolsAndColors: [
          {
            name: 'Deep Green Field',
            hex: '#006C35',
            proportionNote: 'Full 2:3 banner background',
            officialMeaning: 'Green holds historic esteem across Islamic heritage as an emblem of paradise, growth, and renewal.',
          },
          {
            name: 'White Thuluth Shahada',
            hex: '#FFFFFF',
            proportionNote: 'Upper-centre calligraphy',
            officialMeaning:
              'Inscribed with the declaration of faith (*"There is no god but Allah; Muhammad is the Messenger of Allah"*).',
          },
          {
            name: 'White Sabre',
            hex: '#FFFFFF',
            proportionNote: 'Horizontal blade beneath script pointing left toward hoist',
            officialMeaning:
              'Symbolises justice, strength, and King Abdulaziz’s unification of the Kingdom; uniquely faces the hoist side cleanly.',
          },
        ],
        evolution: [
          {
            era: '1921–1938',
            title: 'Sultanate & Early Kingdom Standards',
            summary: 'Carried white crescent motifs or upright lettering inside bordered green cloths during the unification campaigns.',
            colors: ['#006C35', '#FFFFFF'],
            layout: 'emblem',
          },
          {
            era: '1938–1973 & Present',
            title: 'Dual-Printed Law of the Flag (1973)',
            summary: 'Refined the Thuluth proportions and straighter hilt in 1973 so both sides read right-to-left cleanly.',
            colors: ['#006C35', '#FFFFFF'],
            layout: 'emblem',
          },
        ],
        recap: [
          'Two separately stitched or double-printed faces guarantee the Arabic script never reads backwards.',
          'Under Saudi law, the flag is never flown at half-mast because it carries sacred religious scripture.',
          'The sword always points horizontally back toward the hoist pole.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "Wait until you notice why this banner cannot simply use one thin sheet of dyed cloth—if you peeked from behind, backward Arabic script would read completely inside out!",
          },
          anatomy: {
            expression: 'curious',
            text: "Because every letter matters cleanly on both faces, official Saudi flags align two stitched mirrored halves back-to-back!",
          },
          meanings: {
            expression: 'explaining',
            text: "Note also the strict etiquette rule: unlike most national banners worldwide, Saudi Arabia never lowers its flag to half-mast even in periods of mourning.",
          },
          evolution: {
            expression: 'happy',
            text: "King Abdulaziz chose classical Thuluth script back in the 1930s before royal decree refined that clean balanced sword grip in 1973.",
          },
          recap: {
            expression: 'determined',
            text: "Protocol mastered! Next: incense trade towns, Diriyah mud-brick forts, and 1932 unification.",
          },
        },
      },
      history: {
        intro:
          'Long before oil fields reshaped modern cities, Arabian oases linked frankincense trails, Nabataean stone cities, early Islamic civilisation, and three phases of Saudi statehood centered around Najd.',
        ancientRoots:
          'Ancient camel caravans carried precious frankincense and myrrh north through western oasis hubs including Tayma, Dedan, and sandstone-carved **Hegra (AlUla)**—the southern sister metropolis of Jordan’s Petra.',
        milestones: [
          {
            period: '7th Century CE',
            title: 'Birth of Islam in Mecca and Medina',
            summary:
              'Prophet Muhammad preached Islam from 610 CE onward across Mecca and Medina, transforming the Hejaz into the spiritual centre of a global Islamic civilisation.',
          },
          {
            period: '1727/1744–1891',
            title: 'First and Second Saudi States (Diriyah & Najd)',
            summary:
              'In 18th-century mud-brick Diriyah along Wadi Hanifah, Muhammad bin Saud forged an alliance launching the First Saudi State, later followed by a second Riyadh-based state in the 1820s.',
            keyFigure: 'Imam Muhammad bin Saud',
          },
          {
            period: '1902–23 September 1932',
            title: 'Unification under King Abdulaziz',
            summary:
              'Retaking Riyadh’s Masmak Fortress in 1902, Abdulaziz bin Abdulrahman Al Saud united Najd, Hejaz, Asir, and Al-Ahsa into the modern Kingdom of Saudi Arabia on 23 September 1932.',
            keyFigure: 'King Abdulaziz Ibn Saud',
          },
          {
            period: '1938–Present',
            title: 'Energy Era & Economic Diversification',
            summary:
              'Oil struck at Dammam Well No. 7 (1938) powered highways, ports, and universities before Vision 2030 reforms broadened tourism, renewable energy, and non-oil industries.',
          },
        ],
        modernNation:
          'Modern Saudi Arabia connects major Red Sea and Gulf energy hubs with preserved adobe heritage towns like At-Turaif and ancient AlUla.',
        recap: [
          'Hegra in AlUla preserves monumental Nabataean rock-cut tombs along the old incense route.',
          'Mecca and Medina in the western Hejaz became the spiritual focal point of Islam in the 7th century.',
          'King Abdulaziz unified the modern Kingdom on 23 September 1932.',
        ],
        krisCommentary: {
          intro: {
            expression: 'curious',
            text: "People often picture only modern towers here, yet carved sandstone tombs at AlUla's Hegra sit intact since the exact era of Roman Petra two thousand years ago!",
          },
          roots: {
            expression: 'explaining',
            text: "Notice how Diriyah outside Riyadh dates all the way back to mud-brick oasis architecture built out of sun-dried clay along shaded palm wadis.",
          },
          timeline: {
            expression: 'determined',
            text: "Every September 23 celebrates Saudi National Day—marking King Abdulaziz's 1932 royal proclamation unifying peninsula regions into one state.",
          },
          modern: {
            expression: 'happy',
            text: "Since 1938 oil discoveries at Dhahran, rapid infrastructure transformed desert tracks into electrified railways connecting Riyadh straight to coastal ports.",
          },
          recap: {
            expression: 'determined',
            text: "Next stop: Red Sea coral reefs, Asir mountain clouds, and Rub' al Khali dunes!",
          },
        },
      },
      country: {
        intro:
          'Far from uniformly flat sand, Saudi Arabia steps sharply inland off Red Sea mountains across rocky desert plateaus before dipping down to giant shifting southern sand seas.',
        landscapeOverview:
          'A narrow western coastal strip (*Tihamah*) meets steep Hejaz and Asir mountains rising near `3,000 m` where seasonal cloud mists green terraced slopes; east of those peaks stretches the tilted rocky **Najd Plateau** around Riyadh, the eastern date-palm oases of **Al-Ahsa**, and the sweeping **Rub’ al Khali** (*Empty Quarter*) sand desert south.',
        climateAndEcosystems:
          'Mostly hot arid desert with extreme daytime-to-winter temperature swings inland, contrasting with crisp cloud-fed summer showers high in Asir and rich Red Sea coral reefs sustaining endangered dugongs and hawksbill turtles.',
        features: [
          {
            name: 'Rub’ al Khali (Empty Quarter)',
            category: 'Desert',
            coords: [50.00, 20.00],
            metric: '~650,000 km² continuous sand',
            summary: 'Earth’s largest contiguous sand desert, stacked with terracotta star dunes rising over 250 metres.',
          },
          {
            name: 'AlUla & Hegra (Mada’in Salih)',
            category: 'Landmark',
            coords: [37.953, 26.792],
            metric: '111 carved Nabataean tombs (UNESCO)',
            summary: 'Wind-sculpted golden sandstone desert canyon holding ancient caravan tombs and mud oasis settlements.',
          },
          {
            name: 'Asir Mountains & Jabal Sawda',
            category: 'Mountain',
            coords: [42.368, 18.268],
            metric: '~3,000 m southwestern ridge',
            summary: 'Juniper-clad cool mountain escarpment catching monsoon mists above Red Sea coastal plains.',
          },
        ],
        majorCities: [
          { name: 'Riyadh', role: 'National Capital on the Najd Plateau', coords: [46.6753, 24.7136] },
          { name: 'Jeddah', role: 'Historic Red Sea Port & Coral Old Town', coords: [39.1925, 21.4858] },
          { name: 'Mecca', role: 'Holiest City in Islam (Hejaz)', coords: [39.8579, 21.3891] },
          { name: 'Medina', role: 'Historic Hejaz Oasis Sanctuary', coords: [39.6122, 24.4672] },
        ],
        recap: [
          'The Empty Quarter (Rub’ al Khali) forms Earth’s largest continuous sand sea.',
          'Southwestern Asir mountains reach around 3,000 m and receive regular cloud mists.',
          'Jeddah’s historic Al-Balad district built multi-storey cooling houses out of Red Sea coral stone.',
        ],
        krisCommentary: {
          intro: {
            expression: 'surprised',
            text: "Wait until you look up southwestern Abha and the Asir Highlands—mist rolls straight through cool juniper trees while baboons perch on rock ledges!",
          },
          landscape: {
            expression: 'explaining',
            text: "Meanwhile along the east near Hofuf, Al-Ahsa hosts over two and a half million fed date palms sustained by natural underground springs—the largest oasis in the world!",
          },
          climate: {
            expression: 'curious',
            text: "Notice how Riyadh's central Najd winters actually dip chilly enough for warm desert campfires at night despite scorching July afternoons!",
          },
          landmarks: {
            expression: 'excited',
            text: "And out in Jeddah's old quarter, builders shaped porous Red Sea coral blocks alongside slatted wooden *rawashin* window screens that kept homes naturally ventilated.",
          },
          recap: {
            expression: 'proud',
            text: "Last chapter next—water without rivers, Al-Ahsa palms, and Nabataean wells!",
          },
        },
      },
      didYouKnow: {
        intro:
          'Riverless geography, massive oases, and strict flag traditions close out Saudi Arabia.',
        items: [
          {
            category: 'Geography',
            title: 'World’s Largest Country With Zero Permanent Rivers',
            detail:
              'Covering over 2.14 million km²—more than twice the size of Egypt—Saudi Arabia has no permanent lakes or flowing rivers year-round, relying instead on dry seasonal *wadis*, deep fossil aquifers, and giant coastal desalination plants.',
          },
          {
            category: 'Nature',
            title: 'Al-Ahsa Is Earth’s Largest Self-Contained Palm Oasis',
            detail:
              'Inscribed by UNESCO in 2018, Eastern Province’s Al-Ahsa Oasis spans over 8,500 hectares supporting roughly 2.5 million date palms nourished by centuries-old artesian springs.',
          },
          {
            category: 'Tradition',
            title: 'Saudi Arabic Coffee & Majlis Hospitality (UNESCO)',
            detail:
              'Lightly roasted spiced *gahwa* (Arabic coffee brewed with green cardamom pods and saffron) served from long-spouted *dallah* pots remains a UNESCO-recognised symbol of welcoming hospitality.',
          },
        ],
        recap: [
          'Not a single permanent river flows across all 2.15 million km² of Saudi territory.',
          'UNESCO-listed Al-Ahsa grows more than 2.5 million date palms around natural desert springs.',
          'Spiced *gahwa* served in *dallah* pots anchors traditional desert hospitality.',
        ],
        krisCommentary: {
          intro: {
            expression: 'happy',
            text: "No natural rivers, massive oases, and spiced cardamom coffee—let's wrap up Chapter 04!",
          },
          discoveriesA: {
            expression: 'surprised',
            text: "Imagine sustaining nearly 37 million people with zero year-round rivers—making Saudi Arabia one of Earth's pioneers in solar and coastal water desalination!",
          },
          discoveriesB: {
            expression: 'curious',
            text: "And next time you sip pale golden *gahwa* alongside a sweet Al-Ahsa date, you're tasting a hospitality ritual kept warm across desert tents for centuries.",
          },
          recap: {
            expression: 'proud',
            text: "Saudi Arabia complete! Claim your MY ATLAS passport stamp below.",
          },
        },
      },
    },
    krisCompletion: {
      expression: 'proud',
      text: "Mirrored flag calligraphy, Rub' al Khali dunes, and AlUla canyons—Saudi Arabia is stamped in MY ATLAS!",
    },
    sources: [
      { title: 'Hegra Archaeological Site & Al-Ahsa Oasis', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org', year: '2024' },
      { title: 'Law of the Saudi Flag & Founding History', publisher: 'Saudi Press Agency / Unified National Platform (my.gov.sa)', url: 'https://www.my.gov.sa', year: '2024' },
      { title: 'Saudi Arabia Country Data', publisher: 'World Bank / GASTAT', url: 'https://data.worldbank.org/country/saudi-arabia', year: '2023' },
    ],
  },

  pk: {
    code: 'pk',
    coverageStatus: 'complete',
    chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
    partA: {
      introHook:
        'Stretching down from glaciated Himalayan and Karakoram ridges where K2 pierces 8,611 metres into warm Arabian Sea shores, Pakistan follows the ancient corridor of the Indus River.',
      locationExplanation:
        'Situated at the junction of South, Central, and Western Asia, Pakistan borders India, China, Afghanistan, and Iran, with coastal ports along the Arabian Sea.',
      nationalHighlight:
        'Few countries climb so steeply across climate zones: ancient Indus urban sites of Mohenjo-daro sit downstream from glaciers towering higher than almost any other mountain range on Earth.',
      krisA1: {
        expression: 'friendly',
        text: "Welcome to Pakistan! Notice how that crisp vertical white band sits right at the pole beside a deep emerald green field tilted with a crescent and star.",
      },
      krisA2: {
        expression: 'explaining',
        text: "Follow the Indus River southward on the map: five great Punjab tributaries gather out of icy Karakoram passes before emptying south near Karachi!",
      },
      krisA3: {
        expression: 'surprised',
        text: "Brick sewer networks from 2500 BCE, 8,611-metre K2, and the world's second-largest rock salt cavern—shall we explore all four chapters?",
      },
    },
    chapters: {
      flag: {
        intro:
          'Officially approved on 11 August 1947 just three days before independence, Pakistan’s *Parcham-e-Sitāra-o-Hilāl* ("Flag of Crescent and Star") adapted the dark-green Muslim League standard by reserving a quarter-width white stripe at the hoist.',
        adoptedDate: '11 August 1947 (Constituent Assembly adoption ahead of 14 August independence)',
        designerOrOrigin: 'Designed by Syed Amir-uddin Kidwai, adapted from All-India Muslim League banners',
        overview:
          'A deep Pakistan-green three-quarter fly field charged with a tilted white crescent and five-pointed star pointing northeast, paired with a vertical white hoist band spanning one-fourth of total 2:3 length.',
        symbolsAndColors: [
          {
            name: 'Dark Green Field',
            hex: '#01411C',
            proportionNote: 'Right three-quarters of total banner length',
            officialMeaning: 'Represents Pakistan’s Muslim majority population, prosperity, and growth.',
          },
          {
            name: 'Vertical White Hoist Band',
            hex: '#FFFFFF',
            proportionNote: 'Left one-quarter along flagpole',
            officialMeaning:
              'Added specifically in August 1947 to guarantee visible representation and peace for Pakistan’s religious minorities.',
          },
          {
            name: 'Crescent & Five-Pointed Star',
            hex: '#FFFFFF',
            proportionNote: 'Angled northeast across the green field’s centre',
            officialMeaning: 'The crescent symbolises progress while the five-pointed star represents light and knowledge.',
          },
        ],
        evolution: [
          {
            era: '1906–1947',
            title: 'All-India Muslim League Crescent Standard',
            summary: 'Solid dark-green banner bearing a centered vertical white crescent and star before nationhood.',
            colors: ['#01411C', '#FFFFFF'],
            layout: 'emblem',
          },
          {
            era: '1947–Present',
            title: 'Parcham-e-Sitāra-o-Hilāl (With White Minority Stripe)',
            summary: 'Constituent Assembly formally added the quarter-width white hoist strip on 11 August 1947.',
            colors: ['#FFFFFF', '#01411C'],
            layout: 'vertical',
          },
        ],
        recap: [
          'Syed Amir-uddin Kidwai added the 25% white hoist band specifically to represent religious minorities.',
          'The angled crescent signifies progress and the star signifies light and knowledge.',
          'Adopted by the Constituent Assembly on 11 August 1947 before Independence Day.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "Wait until you appreciate why that white strip along the flagpole was added three days before Independence in 1947!",
          },
          anatomy: {
            expression: 'curious',
            text: "Notice how drawing a straight diagonal line from the top corner of the green box down to the bottom corner passes cleanly right along the crescent and star!",
          },
          meanings: {
            expression: 'happy',
            text: "Dark green stands for the Muslim majority, while white at the hoist explicitly protects Pakistan's minorities—sitting side-by-side at the pole.",
          },
          evolution: {
            expression: 'explaining',
            text: "Before 1947, the political banner held green end-to-end; splitting that left quarter bright white turned it into a sovereign national flag.",
          },
          recap: {
            expression: 'determined',
            text: "Flag inspected! Next: Mohenjo-daro drains, Gandhara sculptures, and 1947 Lahore.",
          },
        },
      },
      history: {
        intro:
          'Spanning ancient Bronze Age city planning, Gandhara Buddhist synthesis, Mughal garden architecture, and twentieth-century state formation, Pakistan’s story closely shadows the Indus Valley.',
        ancientRoots:
          'Around 2600–1900 BCE, **Mohenjo-daro** and **Harappa** thrived along the Indus river system with grid streets, standardised weights, communal Great Baths, and covered brick street drains unmatched in contemporary Bronze Age Eurasia.',
        milestones: [
          {
            period: 'c. 300 BCE–500 CE',
            title: 'Taxila & Gandhara Crossroads',
            summary:
              'Between Macedonian, Mauryan, and Kushan rule, Taxila near Islamabad grew into an international monastic learning hub blending South Asian Buddhist devotion with Mediterranean stone sculpting.',
          },
          {
            period: '1526–1700s',
            title: 'Mughal Lahore & Badshahi Architectural Peak',
            summary:
              'Lahore served repeatedly as a Mughal imperial seat, gaining the Lahore Fort, terraced Shalimar Gardens (1641), and monumental Badshahi Mosque under emperors Akbar, Shah Jahan, and Aurangzeb.',
          },
          {
            period: '14 August 1947',
            title: 'Independence & Founding of Pakistan',
            summary:
              'Articulated by poet-philosopher Allama Muhammad Iqbal (1930) and spearheaded by Muhammad Ali Jinnah through the 1940 Lahore Resolution, Pakistan emerged as an independent nation upon Partition in August 1947.',
            keyFigure: 'Muhammad Ali Jinnah & Allama Iqbal',
          },
          {
            period: '1960s–Present',
            title: 'Islamabad Capital & Modern State',
            summary:
              'Purpose-planned capital Islamabad replaced Karachi in the 1960s beneath Margalla Hills, anchoring parliamentary, agricultural, textile, and Himalayan infrastructure growth.',
          },
        ],
        modernNation:
          'Modern Pakistan blends deep Punjab–Sindh agrarian river traditions with high-altitude Karakoram engineering and vibrant literary culture across Urdu and regional tongues.',
        recap: [
          'Mohenjo-daro and Harappa built planned brick cities along the Indus 4,500 years ago.',
          'Gandhara artists around Taxila fused Greek-style draping with Buddhist sculpture.',
          'Led by Quaid-e-Azam Muhammad Ali Jinnah, Pakistan gained independence on 14 August 1947.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "Walk around Mohenjo-daro in Sindh and remember: baked-brick houses connected straight into covered street sewers over 4,000 years ago—while most towns elsewhere were small mud hamlets!",
          },
          roots: {
            expression: 'curious',
            text: "Archaeologists still haven't cracked the short carved Indus Valley script symbols found on square stone steatite seals!",
          },
          timeline: {
            expression: 'happy',
            text: "Up in Lahore, Shah Jahan engineered hydraulic fountains cascading across three marble terraces at Shalimar Gardens without electric pumps.",
          },
          modern: {
            expression: 'explaining',
            text: "Then in the 1960s, urban planners laid out Islamabad right beside the Margalla Hills specifically so federal buildings faced cool northern mountains.",
          },
          recap: {
            expression: 'determined',
            text: "Next: Karakoram ice peaks, five Punjab rivers, and desert forts in Chapter 03!",
          },
        },
      },
      country: {
        intro:
          'Pakistan divides cleanly into three stark landscapes: monumental northern mountain walls, the broad irrigated Indus–Punjab floodplain down the centre, and arid Balochistan plateau west.',
        landscapeOverview:
          'Where the Himalaya, Hindu Kush, and Karakoram collide up north rises **K2** (`8,611 m`) alongside giant valley glaciers; southward, five rivers (*Jhelum, Chenab, Ravi, Sutlej, Beas*—giving Punjab its name "Five Waters") feed the Indus through fertile croplands bordered east by the Thar/Cholistan desert, while arid Balochistan hills run toward Makran’s coast.',
        climateAndEcosystems:
          'Sweeping from perpetual alpine snowfields and alpine Ibex meadows in Gilgit-Baltistan through scorching summer Indus plains, cool winter monsoon breaks, and subtropical coastal mangrove deltas near Karachi.',
        features: [
          {
            name: 'K2 (Mount Godwin-Austen)',
            category: 'Mountain',
            coords: [76.513, 35.881],
            metric: '8,611 m (2nd highest on Earth)',
            summary: 'Steep glaciated granite pyramid inside the Karakoram Range on Pakistan’s Gilgit-Baltistan frontier.',
          },
          {
            name: 'Indus River & Mohenjo-daro Basin',
            category: 'River',
            coords: [68.138, 27.329],
            metric: '~3,180 km total river system',
            summary: 'Snow-and-glacier-fed lifeline irrigating Punjab and Sindh plains before fanning into the Arabian Sea.',
          },
          {
            name: 'Deosai Plains National Park',
            category: 'National Park',
            coords: [75.40, 35.02],
            metric: '~4,114 m average plateau altitude',
            summary: 'High alpine wildflower plateau sheltering endangered Himalayan brown bears between Skardu and Astore.',
          },
        ],
        majorCities: [
          { name: 'Islamabad', role: 'Planned Capital beneath Margalla Hills', coords: [73.0479, 33.6844] },
          { name: 'Karachi', role: 'Arabian Sea Port & Commercial Centre', coords: [67.0011, 24.8607] },
          { name: 'Lahore', role: 'Cultural Hub along the Ravi River', coords: [74.3587, 31.5204] },
          { name: 'Peshawar', role: 'Historic Khyber Gateway City', coords: [71.5249, 34.0151] },
        ],
        recap: [
          'Northern Pakistan contains three colliding mega-ranges—Karakoram, Himalaya, and Hindu Kush—including K2.',
          'Punjab ("Five Waters") takes its name directly from five eastern Indus river tributaries.',
          'Balochistan’s dry plateaus and Makran mud-cliff coast cover over 40% of Pakistan’s land area.',
        ],
        krisCommentary: {
          intro: {
            expression: 'excited',
            text: "Three monumental ranges—Himalaya, Karakoram, and Hindu Kush—literally collide inside northern Pakistan! Five of Earth's fourteen eight-thousanders stand right there!",
          },
          landscape: {
            expression: 'explaining',
            text: "Notice how 'Punj-ab' literally translates from Persian as 'Five Waters'—five major rivers pouring south to join the mighty Indus!",
          },
          climate: {
            expression: 'curious',
            text: "Think about contrast: desert camel forts out at Cholistan roast in June while nearby Himalayan Deosai Plains bloom with wildflowers at 4,100 metres up!",
          },
          landmarks: {
            expression: 'surprised',
            text: "And crossing the high-altitude Karakoram Highway snakes right alongside vertical granite walls carved by rushing Hunza glacial meltwater.",
          },
          recap: {
            expression: 'proud',
            text: "Final Pakistan chapter next—glowing salt caves, sky-high polo, and hand-stitched footballs!",
          },
        },
      },
      didYouKnow: {
        intro:
          'Illuminated salt tunnels, high-mountain polo, and artisan sporting workshops close out Pakistan.',
        items: [
          {
            category: 'Geography',
            title: 'Khewra Salt Mine — Centuries-Old Underground Salt Chambers',
            detail:
              'Carved into Punjab’s Salt Range south of Islamabad, Khewra ranks as Earth’s second-largest rock salt mine, featuring nineteen tunnel levels, glowing translucent pink salt walls, and an underground brick mosque built from illuminated salt blocks.',
          },
          {
            category: 'Tradition',
            title: 'Highest Regular Polo Matches at Shandur Pass',
            detail:
              'Every summer between Chitral and Gilgit-Baltistan, teams play free-flowing mountain polo without timeouts on a grass field perched around 3,700 metres above sea level at Shandur Top.',
          },
          {
            category: 'Innovation',
            title: 'Sialkot Crafts Vast Numbers of Hand-Stitched Footballs Worldwide',
            detail:
              'Growing out of late-19th-century leather crafts in Punjab, workshops in Sialkot manufacture tens of millions of hand-stitched and thermally bonded match footballs exported to major international tournaments.',
          },
        ],
        recap: [
          'Khewra Salt Mine spans 19 subterranean mining levels carved into ancient Punjab evaporite beds.',
          'Traditional freestyle polo thrives annually at 3,700-metre Shandur Top.',
          'Sialkot workshops rank among the world’s top manufacturers of tournament footballs.',
        ],
        krisCommentary: {
          intro: {
            expression: 'happy',
            text: "Underground salt-brick arches and polo above the clouds—let's check Chapter 04!",
          },
          discoveriesA: {
            expression: 'surprised',
            text: "Imagine chasing polo ponies across thin oxygen at 3,700 metres altitude at Shandur Top with glacial valleys ringing both sides of the pitch!",
          },
          discoveriesB: {
            expression: 'curious',
            text: "And odds are good that an international tournament football kicked on TV began on a stitching bench inside Sialkot!",
          },
          recap: {
            expression: 'proud',
            text: "Pakistan finished! Collect your MY ATLAS stamp below.",
          },
        },
      },
    },
    krisCompletion: {
      expression: 'proud',
      text: "K2 summits, Mohenjo-daro bricks, and Khewra salt caverns—Pakistan is stamped in MY ATLAS!",
    },
    sources: [
      { title: 'Archaeological Ruins at Moenjodaro & Taxila', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org', year: '2024' },
      { title: 'National Flag Protocols & History', publisher: 'Government of Pakistan (Cabinet Division)', url: 'https://cabinet.gov.pk', year: '2024' },
      { title: 'Pakistan Overview', publisher: 'World Bank / PBS', url: 'https://data.worldbank.org/country/pakistan', year: '2023' },
    ],
  },

  kz: {
    code: 'kz',
    coverageStatus: 'complete',
    chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
    partA: {
      introHook:
        'Stretching wider than Western Europe across grasslands, desert canyons, and snowy Silk Road passes, Kazakhstan is Earth’s largest landlocked country.',
      locationExplanation:
        'Located centrally in Eurasia between the lower Volga–Caspian shore west and Altai mountains east, Kazakhstan shares vast borders with Russia, China, Kyrgyzstan, Uzbekistan, and Turkmenistan.',
      nationalHighlight:
        'From wild Tian Shan ancestral apple groves outside Almaty to launching humankind’s first orbital satellites at Baikonur, steppe heritage meets aerospace history.',
      krisA1: {
        expression: 'friendly',
        text: "Welcome to Kazakhstan! Look at that soaring golden steppe eagle flying directly beneath a bright 32-ray sun against peaceful open sky-blue!",
      },
      krisA2: {
        expression: 'explaining',
        text: "Look how gigantic Kazakhstan spans: flying across it east-to-west takes roughly four hours across endless grass steppes, Lake Balkhash, and the Caspian coast!",
      },
      krisA3: {
        expression: 'surprised',
        text: "Birthplace of horseback riding and wild apples—plus the launchpad that carried Yuri Gagarin to orbit! Let's check all four chapters.",
      },
    },
    chapters: {
      flag: {
        intro:
          'Chosen by national competition and adopted in June 1992 shortly after Kazakhstan’s independence, artist Shaken Niyazbekov’s sky-blue and gold flag evokes wide nomadic horizons and traditional felt craftsmanship.',
        adoptedDate: '4 June 1992',
        designerOrOrigin: 'Shaken Niyazbekov (national flag competition winner)',
        overview:
          'A sky-blue field in 1:2 ratio bearing a 32-ray gold sun above a soaring steppe eagle in the centre, flanked along the hoist by a vertical gold ornamental carpet strip (*koshkar-muiz*, "ram’s horn").',
        symbolsAndColors: [
          {
            name: 'Sky-Blue Background',
            hex: '#00AFCA',
            proportionNote: 'Full 1:2 field',
            officialMeaning:
              'Represents an open, cloudless sky—traditional Turkic symbol of peace, well-being, honesty, and unity across diverse citizens.',
          },
          {
            name: 'Gold Sun, Steppe Eagle & Ornament',
            hex: '#FEC50C',
            proportionNote: 'Centred sun + eagle + vertical hoist ornament strip',
            officialMeaning:
              'The 32-ray sun represents wealth and energy, the steppe eagle symbolises freedom and elevated aspirations, and the *koshkar-muiz* hoist strip honours Kazakh nomadic decorative arts.',
          },
        ],
        evolution: [
          {
            era: '1953–1992',
            title: 'Kazakh SSR Soviet Red Banner',
            summary: 'Featured a red field crossed near the bottom by a single thin sky-blue band before 1991 independence.',
            colors: ['#CD0000', '#00AFCA'],
            layout: 'horizontal',
          },
          {
            era: '1992–Present',
            title: 'Sky-Blue Eagle & Koshkar-Muiz Standard',
            summary: 'Replaced the Soviet standard on 4 June 1992 with Niyazbekov’s unified sky-blue and gold design.',
            colors: ['#00AFCA', '#FEC50C'],
            layout: 'emblem',
          },
        ],
        recap: [
          'The golden hoist strip displays Kazakhstan’s traditional *koshkar-muiz* ("ram’s horn") woven motif.',
          'Sky-blue honours calm peace and open skies over the vast steppe.',
          'Its eagle flies beneath a 32-ray sun in clean 1:2 proportion.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "Notice how rich with nomadic craftsmanship this flag is—running up the left edge isn't generic lace, it's a traditional felt-rug *koshkar-muiz* horn pattern!",
          },
          anatomy: {
            expression: 'curious',
            text: "Count every sunbeam radiating out of that golden disc—thirty-two triangular rays warming the eagle's outstretched wings!",
          },
          meanings: {
            expression: 'happy',
            text: "Nomadic ancestors rode beneath vast uninterrupted sky horizons, making clear sky-blue a natural emblem of unity across ethnic groups.",
          },
          evolution: {
            expression: 'explaining',
            text: "When Parliament approved Niyazbekov's sketch in June 1992, the sky-blue banner instantly stood apart visually around the United Nations.",
          },
          recap: {
            expression: 'determined',
            text: "Next stop: early Botai horse riders, Silk Road Otrar, and relocating the capital north to Astana!",
          },
        },
      },
      history: {
        intro:
          'Nomadic equestrian confederacies, oasis cities along northern Silk Road trails, the 15th-century Kazakh Khanate, Soviet industrialisation, and post-1991 sovereignty shape Kazakhstan’s timeline.',
        ancientRoots:
          'Northern Kazakhstan’s Botai culture (c. 3500 BCE) yields early archaeological evidence of horse harnessing and mare’s milk (*kumis*), later followed by Scythian/Saka warrior horsemen remembered for the intricate golden Issyk armour ("Golden Man").',
        milestones: [
          {
            period: '6th–14th Centuries',
            title: 'Turkic Khaganates & Silk Road Oasis Cities',
            summary:
              'Southern Kazakhstan oases including Otrar (birthplace of philosopher al-Farabi), Taraz, and Turkestan flourished along overland Eurasian caravans linking China to Persian and Mediterranean cities.',
          },
          {
            period: '1465–18th Century',
            title: 'Founding of the Kazakh Khanate',
            summary:
              'Sultans Kerey and Janibek led steppe clans out to Chu valley in 1465, uniting three regional groups (*Juzes*) into the Kazakh Khanate guarding vast pastureland.',
            keyFigure: 'Kerey Khan & Janibek Khan',
          },
          {
            period: '19th Century–1991',
            title: 'Russian Expansion, Virgin Lands & Baikonur Era',
            summary:
              'Incorporated into the Russian Empire and later Soviet Union, Kazakhstan endured tragic 1930s collectivisation famines while also hosting rail towns, mines, and the Baikonur spaceport.',
          },
          {
            period: '16 December 1991–Present',
            title: 'Independence & Capital Move to Astana',
            summary:
              'Declaring sovereignty on 16 December 1991, Kazakhstan renounced inherited nuclear arsenals, shifted its national capital from southern Almaty north to Astana (1997), and developed energy and transit corridors.',
          },
        ],
        modernNation:
          'Modern Kazakhstan links futuristic architecture in Astana across endless rural pastures where equestrian traditions and *yurt* hospitality remain prized.',
        recap: [
          'Botai archaeology (~3500 BCE) shows some of humanity’s earliest horse-herding settlements.',
          'Kerey and Janibek Khans formed the Kazakh Khanate in 1465.',
          'Independent since December 1991, Kazakhstan moved its capital north to Astana in 1997.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "Wait until you look at archaeological finds from northern Botai—evidence from ancient teeth and pottery points straight back to people domesticating horses on these exact steppes!",
          },
          roots: {
            expression: 'surprised',
            text: "Near Almaty, excavators also unearthed the Saka 'Golden Man' warrior dressed in over four thousand delicate gold plaques—now Kazakhstan's cherished national emblem!",
          },
          timeline: {
            expression: 'curious',
            text: "Notice how southern Kazakh cities like Turkestan and Otrar sat right on the Silk Road—producing medieval scholar al-Farabi before Genghis Khan's armies rode west.",
          },
          modern: {
            expression: 'happy',
            text: "And in 1997, Kazakhstan did something bold—moving the capital from cozy foothill Almaty right out onto windy northern steppes to build Astana!",
          },
          recap: {
            expression: 'determined',
            text: "Next: wild canyons, half-salt lakes, and high Tian Shan snow peaks in Chapter 03!",
          },
        },
      },
      country: {
        intro:
          'Kazakhstan spans nine times the size of Britain across low Caspian depressions, rolling grass plains, stony deserts, and glacier-crowned southeastern mountains.',
        landscapeOverview:
          'Western lowlands plunge 132 metres below sea level near the Caspian shoreline (Karagiye Depression) before broadening eastward across central **Kazakh Steppe** grasslands and the Kyzylkum desert; only along far eastern/southern borders do the **Altai** and **Tian Shan** mountains rise sharply over `7,000 m`.',
        climateAndEcosystems:
          'Classic extreme continental climate: blistering dry 35°C+ summer afternoons across arid semi-deserts plunge into bitter -20°C Siberian-style winters across northern Astana—home to roving *saiga* antelopes across boundless *steppe* grasslands.',
        features: [
          {
            name: 'Khan Tengri (Tian Shan)',
            category: 'Mountain',
            coords: [80.175, 42.211],
            metric: '7,010 m pyramidal marble peak',
            summary: 'Kazakhstan’s highest mountain peak glowing rose-orange at sunset across the southeastern border.',
          },
          {
            name: 'Lake Balkhash',
            category: 'Lake',
            coords: [74.50, 46.20],
            metric: '~16,400 km² narrow crescent lake',
            summary: 'Unusual crescent lake in southeastern Kazakhstan whose western half stays freshwater while its eastern half turns salty.',
          },
          {
            name: 'Charyn Canyon National Park',
            category: 'Landmark',
            coords: [79.08, 43.35],
            metric: '~80–90 km sandstone gorge',
            summary: 'Wind-and-river-carved red sandstone cliffs and "Valley of Castles" along the rushing Charyn River.',
          },
        ],
        majorCities: [
          { name: 'Astana', role: 'Northern Capital on the Ishim River', coords: [71.4491, 51.1605] },
          { name: 'Almaty', role: 'Historic Foothill Cultural & Financial Hub', coords: [76.9286, 43.2389] },
          { name: 'Shymkent', role: 'Major Southern Agrarian City', coords: [69.5901, 42.3417] },
          { name: 'Turkestan', role: 'Silk Road Mausoleum Heritage City', coords: [68.2518, 43.2973] },
        ],
        recap: [
          'Western Kazakhstan dips 132 m below sea level while eastern Khan Tengri climbs 7,010 m.',
          'Lake Balkhash splits cleanly into a freshwater western basin and a salty eastern half.',
          'Vast continental grasslands shift dramatically between hot summers and icy northern winters.',
        ],
        krisCommentary: {
          intro: {
            expression: 'curious',
            text: "Look at crescent-shaped Lake Balkhash on the map—a narrow strait pinches its middle so tight that western Ili River water keeps half fresh while the east turns salty!",
          },
          landscape: {
            expression: 'explaining',
            text: "And Astana sits right inside north-central steppe winds—making it the second-coldest capital city on Earth during January!",
          },
          climate: {
            expression: 'surprised',
            text: "Look west toward Karagiye Depression near Aktau: dry basins actually sit deeper below sea level than most of coastal Europe!",
          },
          landmarks: {
            expression: 'excited',
            text: "East of Almaty, Charyn Canyon glows bright ochre red along towering rock pillars right before climbing up to snowy Tian Shan foothills.",
          },
          recap: {
            expression: 'proud',
            text: "One last Kazakhstan chapter—wild apple DNA and launching rockets into space!",
          },
        },
      },
      didYouKnow: {
        intro:
          'Ancestral apple forests, orbital rocket pads, and half-salty water headline Kazakhstan’s final chapter.',
        items: [
          {
            category: 'Nature',
            title: 'Every Supermarket Apple Descends from Kazakh Mountain Forests',
            detail:
              'Genetic research confirms *Malus sieversii* wild apple groves thriving in southeastern Kazakhstan’s Tian Shan foothills are the primary wild ancestor of domesticated eating apples spread west by Silk Road traders (Almaty’s old root *Alma-Ata* translates closely to "Father of Apples").',
          },
          {
            category: 'Innovation',
            title: 'Baikonur Launched Both Sputnik 1 and Yuri Gagarin',
            detail:
              'Opened in the 1950s on southern Kazakh semi-desert steppe, the Baikonur Cosmodrome launched Earth’s first artificial satellite *Sputnik 1* (1957) and first human spacefarer Yuri Gagarin (1961), and still launches International Space Station crews today.',
          },
          {
            category: 'Geography',
            title: 'Wait — A Lake That Is Fresh on One Side and Salty on the Other!',
            detail:
              'Lake Balkhash receives almost 80% of its fresh glacial snowmelt from the Ili River into its wide western bay; a shallow, tight central neck restricts mixing, letting evaporation turn the narrower eastern end brackish and saline.',
          },
        ],
        recap: [
          'Wild *Malus sieversii* trees outside Almaty seeded modern global apple orchards.',
          'Both *Sputnik 1* (1957) and human orbital flight (1961) lifted off from Baikonur.',
          'Lake Balkhash naturally separates freshwater west from saline water east.',
        ],
        krisCommentary: {
          intro: {
            expression: 'excited',
            text: "Apples, space rockets, and a two-flavour lake—Kazakhstan saves some brilliant surprises for last!",
          },
          discoveriesA: {
            expression: 'surprised',
            text: "Next time you crunch a Fuji, Honeycrisp, or Gala apple, trace its family tree back along the Silk Road to green Tian Shan valleys right above Almaty!",
          },
          discoveriesB: {
            expression: 'happy',
            text: "And standing on flat Kazakh desert watching Soyuz rockets roar straight upward out of Baikonur shows how humanity left Earth right from this ancient horse steppe.",
          },
          recap: {
            expression: 'proud',
            text: "Kazakhstan finished! Claim your MY ATLAS passport stamp below.",
          },
        },
      },
    },
    krisCompletion: {
      expression: 'proud',
      text: "Golden steppe eagles, wild Almaty apples, and Baikonur launches—Kazakhstan is stamped in MY ATLAS!",
    },
    sources: [
      { title: 'Mausoleum of Khoja Ahmed Yasawi & Saryarka Steppes', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org', year: '2024' },
      { title: 'State Symbols of the Republic of Kazakhstan', publisher: 'Official Portal of the President of Kazakhstan (akorda.kz)', url: 'https://www.akorda.kz', year: '2024' },
      { title: 'Kazakhstan Economic & Demographic Profile', publisher: 'World Bank', url: 'https://data.worldbank.org/country/kazakhstan', year: '2023' },
    ],
  },

  bt: {
    code: 'bt',
    coverageStatus: 'complete',
    chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
    partA: {
      introHook:
        'Tucked tightly along steep Eastern Himalayan ridges between China and India, Bhutan protects dense mountain forests, cliffside monasteries, and unbroken alpine valleys.',
      locationExplanation:
        'A landlocked Himalayan kingdom roughly the size of Switzerland, Bhutan shares northern ridge borders with China (Tibet Autonomous Region) and wraps southward toward India.',
      nationalHighlight:
        'Protecting over 70% of its land under thriving forests, Bhutan measures national well-being alongside GDP through Gross National Happiness and absorbs more carbon than it emits.',
      krisA1: {
        expression: 'friendly',
        text: "Welcome to Bhutan—known locally as Druk Yul, the 'Land of the Thunder Dragon'! Look at that white dragon clutching sparkling jewels diagonally across yellow and orange.",
      },
      krisA2: {
        expression: 'explaining',
        text: "Look closely at the elevation climb on the map: travelling north for barely 150 kilometres carries you straight from warm subtropical bamboo foothills up past 7,500-metre glaciers!",
      },
      krisA3: {
        expression: 'happy',
        text: "Forbidden peaks above 6,000 metres, carbon-negative forests, and cliffside Tiger's Nest—let's unpack all four chapters!",
      },
    },
    chapters: {
      flag: {
        intro:
          'Split diagonally between saffron-gold and deep orange, Bhutan’s flag places the snow-white Thunder Dragon (*Druk*) at its center clutching precious round jewels across the two halves.',
        adoptedDate: 'c. 1969 standardised design (earlier royal banners 1949 & 1956)',
        designerOrOrigin: 'Adapted from Drukpa lineage standards by Mayeum Choying Wangmo Dorji (1949) and refined under the Third King',
        overview:
          'Divided diagonally from lower hoist to upper fly in golden yellow (upper triangle) and vivid orange-red (lower triangle) in 2:3 ratio, charged symmetrically along the diagonal seam with a roaring white four-clawed dragon holding round *norbu* jewels.',
        symbolsAndColors: [
          {
            name: 'Saffron-Yellow Upper Half',
            hex: '#FFCD00',
            proportionNote: 'Upper hoist triangle',
            officialMeaning: 'Symbolises civil authority, secular governance, and the unifying leadership of the Druk Gyalpo (King).',
          },
          {
            name: 'Orange-Red Lower Half',
            hex: '#FF4E12',
            proportionNote: 'Lower fly triangle',
            officialMeaning:
              'Represents Buddhist spiritual tradition, particularly the Drukpa Kagyu monastic heritage rooted across Bhutan.',
          },
          {
            name: 'White Druk (Thunder Dragon) & Jewels',
            hex: '#FFFFFF',
            proportionNote: 'Centered facing the fly along diagonal line',
            officialMeaning:
              'White expresses inner purity of loyal thoughts and deeds across Bhutan’s people; the four-jewel clutches (*norbu*) signify wealth, security, and protection of the nation.',
          },
        ],
        evolution: [
          {
            era: '1949–1956',
            title: 'Square Yellow-Orange Dragon Standard',
            summary: 'Early national flag painted green/turquoise dragon across square yellow and deep red halves during the 1949 Indo–Bhutan treaty.',
            colors: ['#FFCD00', '#9E1B32'],
            layout: 'emblem',
          },
          {
            era: '1956–Present',
            title: '2:3 White Druk & Saffron-Orange Banner',
            summary: 'Repainted the dragon pure white in 1956 and widened rectangular 2:3 orange proportions in the late 1960s.',
            colors: ['#FFCD00', '#FF4E12'],
            layout: 'emblem',
          },
        ],
        recap: [
          'Upper yellow honours civil governance and the King; lower orange honours Buddhist monastic heritage.',
          'The white Thunder Dragon sits squarely across the diagonal seam between civic and spiritual realms.',
          'Four clawed jewels (*norbu*) symbolise national security and prosperity.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "Notice why Bhutan's flag splits evenly on a slant rather than vertically or horizontally—the roaring Thunder Dragon literally bridges civic and spiritual triangles!",
          },
          anatomy: {
            expression: 'curious',
            text: "Count each glossy round gem inside the dragon's four white claws—every claw cradles a white *norbu* wishing jewel!",
          },
          meanings: {
            expression: 'happy',
            text: "Wait until you notice why Bhutanese call themselves 'Drukpa': thunder booming down steep valleys sounded to early monks like dragons roaring overhead!",
          },
          evolution: {
            expression: 'explaining',
            text: "Back in 1949, Mayeum Choying Wangmo Dorji actually sketched the first treaty banner with a green dragon before turning Druk pure white in 1956.",
          },
          recap: {
            expression: 'determined',
            text: "Flag settled! Next stop: fortified river-valley *dzongs* and Bhutan's peaceful democratic shift.",
          },
        },
      },
      history: {
        intro:
          'Never colonised and deeply shaped by Himalayan Buddhism, Bhutan united scattered valley fiefdoms during the 17th century before establishing hereditary monarchy in 1907 and constitutional democracy a century later.',
        ancientRoots:
          'Sacred Buddhist teacher **Guru Rinpoche (Padmasambhava)** brought Tantric Buddhism across Himalayan caves like Taktsang in the 8th century CE, planting monastic traditions among steep mountain clans.',
        milestones: [
          {
            period: '1616–1651',
            title: 'Unification by Zhabdrung Ngawang Namgyal',
            summary:
              'Fleeing Tibetan rivalry, Zhabdrung Ngawang Namgyal unified warring western and central valleys, codified law, repelled external invasions, and built iconic white-washed *dzongs* (fortress-monasteries such as Punakha Dzong) under dual religious-civic governance.',
            keyFigure: 'Zhabdrung Ngawang Namgyal',
          },
          {
            period: '17 December 1907',
            title: 'Founding of the Wangchuck Dynasty',
            summary:
              'Monks, valley leaders, and citizens unanimously elected Gongsa Ugyen Wangchuck as Bhutan’s first hereditary *Druk Gyalpo* ("Dragon King") at Punakha.',
            keyFigure: 'King Ugyen Wangchuck',
          },
          {
            period: '1970s–2008',
            title: 'Gross National Happiness & Peaceful Constitutional Monarchy',
            summary:
              'Fourth King Jigme Singye Wangchuck articulated Gross National Happiness in the 1970s and guided a deliberate, peaceful transition culminating in the 2008 Constitution and first national parliamentary elections.',
            keyFigure: 'King Jigme Singye Wangchuck',
          },
        ],
        modernNation:
          'Modern Bhutan balances careful eco-tourism, clean mountain hydropower, internet connectivity, and strict heritage architecture codes.',
        recap: [
          'Zhabdrung Ngawang Namgyal united Bhutan and founded fortress-monasteries (*dzongs*) in the 17th century.',
          'December 17, 1907 launched the Wangchuck royal dynasty at Punakha.',
          'In 2008, Bhutan smoothly adopted its written Constitution and parliamentary elections.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "Wait until you see Punakha Dzong sitting right on an island fork between 'Father' and 'Mother' rivers—*dzongs* double simultaneously as town halls AND living monasteries!",
          },
          roots: {
            expression: 'curious',
            text: "Every single Dzongkhag (district) still uses those towering white-walled *dzongs* built centuries ago without iron nails—solely fitted timber and battered stone!",
          },
          timeline: {
            expression: 'surprised',
            text: "It's rare in history: Bhutan's Fourth King actually insisted on handing power to an elected parliament and written constitution in the 2000s even while citizens adored monarchy!",
          },
          modern: {
            expression: 'happy',
            text: "Even modern government clinics and schools down in Thimphu blend carved pine cornices matching traditional mountain architecture.",
          },
          recap: {
            expression: 'determined',
            text: "Next: cloud rivers, zero traffic lights in Thimphu, and sacred unclimbed peaks in Chapter 03!",
          },
        },
      },
      country: {
        intro:
          'Packing sheer altitudinal diversity inside a country barely 300 kilometres wide, Bhutan steps from subtropical jungle foothills to glacial peaks over 7,500 metres.',
        landscapeOverview:
          'Southern **Duars foothills** climb abruptly north across parallel forested mountain spurs (*Black Mountains*) sliced vertically by deep glacial river gorges (**Wang Chhu, Pho Chhu–Mo Chhu, Mangde Chhu**) up onto **Great Himalayan** ice crests bordering Tibet.',
        climateAndEcosystems:
          'Monsoon moisture nourishes steamy southern grasslands with golden langurs, temperate oak-rhododendron cloud forests (blazing pink each spring), high blue-pine valleys (**Paro**, **Thimphu**), and snow-leopard alpine ridges above 4,500 m.',
        features: [
          {
            name: 'Gangkhar Puensum',
            category: 'Mountain',
            coords: [90.467, 28.049],
            metric: '7,570 m (highest unclimbed peak on Earth)',
            summary: 'Sacred glaciated Himalayan giant bordering Tibet—strictly closed to mountaineering out of spiritual respect.',
          },
          {
            name: 'Paro Taktsang (Tiger’s Nest)',
            category: 'Landmark',
            coords: [89.363, 27.492],
            metric: '3,120 m elevation cliff monastery',
            summary: 'Cluster of white-and-gold temples clinging to a sheer 900-metre vertical granite cliff above Paro valley.',
          },
          {
            name: 'Punakha & Pho Chhu–Mo Chhu Valley',
            category: 'River',
            coords: [89.863, 27.582],
            metric: '~1,200 m mild winter valley',
            summary: 'Fertile terraced valley watered by glacial Male and Female rivers surrounding Bhutan’s grand 1637 Dzong.',
          },
        ],
        majorCities: [
          { name: 'Thimphu', role: 'High-Valley Capital (2,334 m)', coords: [89.6393, 27.4728] },
          { name: 'Paro', role: 'Historic Dzong & International Airport Valley', coords: [89.4133, 27.4287] },
          { name: 'Punakha', role: 'Ancient Winter Capital & Dzong', coords: [89.862, 27.592] },
          { name: 'Phuentsholing', role: 'Southern Foothill Gateway', coords: [89.3884, 26.8516] },
        ],
        recap: [
          'Altitudes soar over 7,400 vertical metres inside barely 150 kilometres south-to-north.',
          'Gangkhar Puensum (7,570 m) stands as the highest unclimbed mountain in the world.',
          'Biological corridors legally link national parks so wildlife migrates freely between valleys.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "Notice Paro International Airport sitting inside a steep mountain bowl at 2,200 metres—only a small handful of certified pilots globally fly visual approaches through those ridge turns!",
          },
          landscape: {
            expression: 'surprised',
            text: "Standing on Dochula Pass between Thimphu and Punakha on clear winter mornings lets you spot an unbroken wall of seven-thousand-metre white snow peaks!",
          },
          climate: {
            expression: 'happy',
            text: "Because Bhutan sits directly facing Bengal monsoon winds, eastern slopes bloom bright red and purple every spring with wild Himalayan rhododendron trees.",
          },
          landmarks: {
            expression: 'excited',
            text: "And looking straight up at Tiger's Nest perched 900 vertical metres above Paro valley floor makes you pause in sheer awe of 17th-century builders.",
          },
          recap: {
            expression: 'proud',
            text: "Last chapter next—why Thimphu uses white-gloved officers instead of traffic lights and why mountains stay unclimbed!",
          },
        },
      },
      didYouKnow: {
        intro:
          'Constitutional forest mandates, respected sacred summits, and spicy cheese dishes anchor Chapter 04.',
        items: [
          {
            category: 'Nature',
            title: 'World’s First Carbon-Negative Country',
            detail:
              'Bhutan’s Constitution mandates that at least **60% of the nation remain permanently forested** (currently over 70%). Combined with clean run-of-river hydroelectricity, Bhutan’s forests soak up several times more carbon dioxide than the nation produces.',
          },
          {
            category: 'Geography',
            title: 'Mountaineering Over 6,000 Metres Is Prohibited Since 1994',
            detail:
              'Viewing towering snow peaks as sacred abodes of protective deities, Bhutan banned high-altitude climbing above 6,000 m in 1994 (and all peak climbing by 2003), leaving 7,570-metre **Gangkhar Puensum** Earth’s highest unclimbed summit.',
          },
          {
            category: 'Food',
            title: 'Ema Datshi — Chillies as the Main Vegetable',
            detail:
              'In Bhutanese kitchens, fiery chillies aren’t a side spice—they are the headline vegetable! The beloved national dish **Ema Datshi** simmers whole green or red chillies in creamy local farmer’s cheese over red mountain rice.',
          },
        ],
        recap: [
          'Constitutional law keeps over 60% of Bhutan forested, maintaining net carbon-negative emissions.',
          'Gangkhar Puensum remains unclimbed out of cultural respect protecting peaks above 6,000 m.',
          'Thimphu notably directs rush-hour vehicles using hand-gloved traffic officers rather than traffic lights.',
        ],
        krisCommentary: {
          intro: {
            expression: 'excited',
            text: "Chillies as main-course vegetables and mountains humans deliberately choose NOT to climb—Bhutan's final chapter is remarkable!",
          },
          discoveriesA: {
            expression: 'happy',
            text: "Think about putting Earth's 60% forest minimum directly inside a nation's founding Constitution—ensuring rivers stay pure across generations!",
          },
          discoveriesB: {
            expression: 'surprised',
            text: "And drive through downtown Thimphu: when authorities tried installing automated traffic lights years back, commuters missed polite white-gloved officers inside little timber pavilions—so they switched right back!",
          },
          recap: {
            expression: 'proud',
            text: "Bhutan finished! Claim your MY ATLAS passport stamp below.",
          },
        },
      },
    },
    krisCompletion: {
      expression: 'proud',
      text: "Thunder Dragon jewels, unclimbed summits, and carbon-negative forests—Bhutan is stamped in MY ATLAS!",
    },
    sources: [
      { title: 'Constitution of the Kingdom of Bhutan (Art. 5 Environment)', publisher: 'Royal Government of Bhutan', url: 'https://www.nab.gov.bt', year: '2008' },
      { title: 'Gross National Happiness & National Carbon Negative Status', publisher: 'National Environment Commission / UN', url: 'https://unfccc.int', year: '2024' },
      { title: 'Bhutan Country Profile', publisher: 'World Bank / National Statistics Bureau', url: 'https://www.nsb.gov.bt', year: '2023' },
    ],
  },

  jo: {
    code: 'jo',
    coverageStatus: 'complete',
    chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
    partA: {
      introHook:
        'Stretching from rose-sandstone gorges at Petra and Martian desert dunes at Wadi Rum to Earth’s lowest shoreline at the Dead Sea, Jordan sits at the heart of the ancient Levant.',
      locationExplanation:
        'Nearly landlocked save for its sparkling Red Sea port at Aqaba, Jordan borders Syria, Iraq, Saudi Arabia, and Israel/Palestine along the Great Rift Valley.',
      nationalHighlight:
        'Few countries reveal such seamless geological drama across small distances—plunge below −430 metres at the Dead Sea just an hour from breezy Mediterranean hilltops in Amman.',
      krisA1: {
        expression: 'friendly',
        text: "Welcome to Jordan! Notice that crisp seven-pointed star nestled cleanly inside the crimson hoist triangle—counting exact verses of opening scripture!",
      },
      krisA2: {
        expression: 'explaining',
        text: "Trace north to south on the map: green olive hills near Ajloun and Roman Jerash drop down into Jordan's rift valley before opening onto crimson sands in Wadi Rum!",
      },
      krisA3: {
        expression: 'curious',
        text: "Carved canyon facades at Petra, hypersaline Dead Sea waters, and desert castles await—shall we check Chapter 01?",
      },
    },
    chapters: {
      flag: {
        intro:
          'Officially adopted in April 1928 while Transjordan was an emirate, Jordan’s flag draws directly from the 1916 Great Arab Revolt banner—distinguished cleanly by its centred seven-pointed white star.',
        adoptedDate: '18 April 1928 (formally preserved at 1946 independence)',
        designerOrOrigin: 'Derived from the 1916 Flag of the Arab Revolt; seven-pointed star added for the Kingdom of Transjordan/Jordan',
        overview:
          'Three equal horizontal bands—black, white, green—in 1:2 ratio, joined at the hoist by a crimson triangle extending halfway across the length and centred with a seven-pointed white star.',
        symbolsAndColors: [
          {
            name: 'Black, White & Green Stripes',
            hex: '#007A3D',
            proportionNote: 'Three horizontal thirds (Black top, White mid, Green bottom)',
            officialMeaning:
              'Honour three major historical Arab–Islamic dynasties: the Abbasids (black), Umayyads (white), and Fatimids (green).',
          },
          {
            name: 'Crimson Triangle & Seven-Pointed Star',
            hex: '#CE1126',
            proportionNote: 'Hoist triangle + 7-pointed white star',
            officialMeaning:
              'Red represents the Hashemite dynasty and Arab Revolt; the seven-pointed star signifies both the seven opening verses (*Al-Fatihah*) of the Quran and unity across Arab peoples (as well as Jordan’s capital Amman’s traditional seven hills).',
          },
        ],
        evolution: [
          {
            era: '1917–1921',
            title: 'Great Arab Revolt Standard',
            summary: 'Stacked black, green, and white bands beside a plain red triangle without a star.',
            colors: ['#000000', '#007A3D', '#FFFFFF', '#CE1126'],
            layout: 'canton',
          },
          {
            era: '1928–Present',
            title: 'Seven-Pointed Jordanian Flag',
            summary: 'Swapped white-and-green stripe positions and centred the seven-pointed white star inside the red triangle.',
            colors: ['#000000', '#FFFFFF', '#007A3D', '#CE1126'],
            layout: 'canton',
          },
        ],
        recap: [
          'Black, white, and green recall the Abbasid, Umayyad, and Fatimid eras alongside the crimson Hashemite triangle.',
          'Unlike Palestine’s similar plain-triangle flag, Jordan adds a seven-pointed white star.',
          'The star’s seven points represent the seven verses of Surah Al-Fatihah and unity.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "Wait until you compare Jordan and Palestine side by side—same Arab Revolt stripes and crimson triangle, yet Jordan's triangle shines with a sharp seven-pointed star!",
          },
          anatomy: {
            expression: 'curious',
            text: "Carefully count those star rays: not five, not six—seven distinct triangular tips standing for the opening verses of the Quran!",
          },
          meanings: {
            expression: 'happy',
            text: "Every single colour recalls a chapter of regional history—from Damascus Umayyads and Baghdad Abbasids right up to the 1916 Revolt.",
          },
          evolution: {
            expression: 'explaining',
            text: "Look how closely Transjordan swapped middle green and white in 1928 while fixing that seven-pointed star permanently.",
          },
          recap: {
            expression: 'determined',
            text: "Flag inspected! Next: hidden Nabataean dams at Petra, Roman Jerash, and 1946 independence.",
          },
        },
      },
      history: {
        intro:
          'Long serving as a caravan crossroads linking Arabia, Egypt, and the Mediterranean, Jordan hosted Iron Age kingdoms, Nabataean engineers at Petra, Roman Decapolis towns, Islamic desert palaces, and the modern Hashemite monarchy.',
        ancientRoots:
          'Neolithic villages around **Ain Ghazal** near Amman moulded expressive lime-plaster statues around 7200 BCE, long before Ammonite, Moabite, and Edomite kingdoms built hill citadels.',
        milestones: [
          {
            period: 'c. 300 BCE–106 CE',
            title: 'Nabataean Petra',
            summary:
              'Caravan masters of the Nabataean Kingdom carved grand rose-sandstone tombs and theatres inside narrow mountain gorges at Petra, mastering flash-flood cisterns and clay pipelines before Roman annexation in 106 CE.',
          },
          {
            period: '1st–8th Centuries CE',
            title: 'Roman Decapolis & Umayyad Desert Castles',
            summary:
              'Colonaded limestone cities such as Gerasa (**Jerash**) flourished under Rome and Byzantium before Umayyad caliphs dotted eastern steppes with frescoed desert hunting lodges including Quseir Amra (UNESCO).',
          },
          {
            period: '1916–25 May 1946',
            title: 'Emirate of Transjordan to Hashemite Independence',
            summary:
              'Following WWI Arab Revolt alliances and post-Ottoman British mandate governance under Emir Abdullah I in 1921, full independence arrived on 25 May 1946 as the Hashemite Kingdom of Jordan.',
            keyFigure: 'King Abdullah I',
          },
        ],
        modernNation:
          'Guided across stability reforms, modern Jordan acts as an anchor for regional peace, tourism, phosphate exports, and historic hospitality.',
        recap: [
          'Ain Ghazal near Amman uncovered iconic 9,000-year-old Neolithic human plaster sculptures.',
          'Nabataean hydraulic engineers at Petra turned arid sandstone canyons into lush oasis cities.',
          'Jordan declared full independence under King Abdullah I on 25 May 1946.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "Walk down into Petra's narrow Siq canyon and trace tiny carved stone gutters hugging the rock wall—Nabataeans piped spring water kilometres straight through sheer rock!",
          },
          roots: {
            expression: 'surprised',
            text: "Inside Amman's archaeological museum stand haunting two-foot plaster statues sculpted at Ain Ghazal more than nine thousand years ago!",
          },
          timeline: {
            expression: 'curious',
            text: "Further north in Jerash, oval Roman chariot colonnades still echo clearly if you whisper across the stone plaza—preserved by desert sand centuries ago.",
          },
          modern: {
            expression: 'happy',
            text: "May 25 marks Jordan's Independence Day—commemorating the transition into the modern Hashemite Kingdom in 1946.",
          },
          recap: {
            expression: 'determined',
            text: "Ready to float effortlessly across the Dead Sea and inspect Martian sandstone in Wadi Rum?",
          },
        },
      },
      country: {
        intro:
          'Jordan steps steadily down from breezy limestone olive hills into Africa–Asia’s Great Rift Valley before spreading east onto sweeping desert sandstone plateaus.',
        landscapeOverview:
          'Along its western edge stretches the **Jordan Rift Valley**, dropping smoothly to the hypersaline **Dead Sea** at `-430 m` (Earth’s lowest land shoreline); east of the rift rise cool highland plateaus holding Amman and Ajloun’s pine groves before plunging through canyon wadis into the crimson desert mesas of **Wadi Rum** and Red Sea coral reefs at **Aqaba**.',
        climateAndEcosystems:
          'Northwestern highlands enjoy warm dry Mediterranean summers and snowy winter squalls around Amman and Karak, whereas over four-fifths of eastern and southern Jordan spreads as crisp semi-arid steppe and glowing sandstone desert.',
        features: [
          {
            name: 'Petra Rose-Red Canyon',
            category: 'Landmark',
            coords: [35.444, 30.328],
            metric: 'Nabataean city (UNESCO)',
            summary: 'Monolithic facades including Al-Khazneh ("The Treasury") hewn directly into swirled sandstone cliffs.',
          },
          {
            name: 'The Dead Sea Rift Basin',
            category: 'Lake',
            coords: [35.50, 31.50],
            metric: '~430 m below sea level (Earth’s lowest land)',
            summary: 'Enclosed terminal rift lake nearly ten times saltier than oceans, encrusted in crystalline salt shores.',
          },
          {
            name: 'Wadi Rum Protected Area',
            category: 'Desert',
            coords: [35.42, 29.576],
            metric: '720 km² sandstone valley (UNESCO)',
            summary: 'Granite-and-sandstone mesas, natural rock bridges, and Thamudic petroglyphs known as "Valley of the Moon."',
          },
        ],
        majorCities: [
          { name: 'Amman', role: 'Hilltop Capital of the Kingdom', coords: [35.9106, 31.9539] },
          { name: 'Aqaba', role: 'Sole Red Sea Coral Port', coords: [35.0063, 29.5321] },
          { name: 'Irbid', role: 'Northern University Hub', coords: [35.8479, 32.5568] },
          { name: 'Zarqa', role: 'Industrial Crossroads Northeast of Amman', coords: [36.088, 32.0728] },
        ],
        recap: [
          'The Dead Sea shoreline at ~430 metres below sea level is the lowest exposed dry land on Earth.',
          'Over 80% of Jordan forms eastern steppe and dramatic sandstone desert canyons like Wadi Rum.',
          'Aqaba provides Jordan’s compact 26-kilometre Red Sea coral coastline.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "Notice how tight Jordan's Red Sea shoreline sits down at Aqaba—barely 26 kilometres wide—yet protecting vibrant coral gardens inside calm gulf waters!",
          },
          landscape: {
            expression: 'surprised',
            text: "Drive less than an hour downhill west out of Amman and your car's altimeter drops below sea level long before reaching the salt-crusted Dead Sea shore!",
          },
          climate: {
            expression: 'curious',
            text: "Because Amman climbs around 800 to 1,000 metres across seven+ limestone hills, residents actually pull out winter boots for snowstorms most winters!",
          },
          landmarks: {
            expression: 'excited',
            text: "Wait until you recognise crimson cliffs across Wadi Rum—that exact desert landscape doubled as Mars on film screens worldwide!",
          },
          recap: {
            expression: 'proud',
            text: "Last chapter for Jordan—how to float without swimming and ancient mosaics!",
          },
        },
      },
      didYouKnow: {
        intro:
          'Effortless buoyancy, ancient mosaic maps, and hidden desert pipelines round out Jordan.',
        items: [
          {
            category: 'Nature',
            title: 'Nearly 34% Salinity Lets You Read a Book Floating Upright in the Dead Sea',
            detail:
              'Fed by the River Jordan with zero outlet, intense rift-valley heat concentrates minerals to roughly 30–34% salinity—boosting water density so swimmers bob effortlessly upright across the surface.',
          },
          {
            category: 'Architecture',
            title: 'The Madaba Mosaic Map (6th Century CE)',
            detail:
              'Preserved in the stone church floor of Saint George in Madaba south of Amman, over two million tiny coloured limestone tesserae form the oldest surviving original geographic floor map of the Holy Land and Nile Delta.',
          },
          {
            category: 'Innovation',
            title: 'Petra’s Hidden Network of Dams, Cisterns & Terracotta Pipes',
            detail:
              'Rather than suffering seasonal flash floods sweeping down narrow canyons, Nabataean builders sealed canyon bends with diversion tunnels and terraced dams, collecting rainfall year-round to keep monumental fountains flowing in arid stone.',
          },
        ],
        recap: [
          'The Dead Sea’s ~34% salinity raises density enough for effortless floating.',
          'Madaba’s 6th-century mosaic tile floor is the earliest surviving original map of the Levant.',
          'Nabataean Petra turned dangerous flash floods into reliable year-round oasis reservoirs.',
        ],
        krisCommentary: {
          intro: {
            expression: 'happy',
            text: "Floating effortlessly, two-million-tile maps, and ancient desert plumbing—let's finish Jordan cleanly!",
          },
          discoveriesA: {
            expression: 'surprised',
            text: "Don't splash near your eyes at the Dead Sea—water there packs almost ten times ordinary ocean salt concentration, so floating upright happens automatically!",
          },
          discoveriesB: {
            expression: 'curious',
            text: "And looking down at Madaba's sixth-century tile mosaic floor shows walled Jerusalem and Jordan river fish painted out of real colored pebbles over 1,400 years ago.",
          },
          recap: {
            expression: 'proud',
            text: "Jordan complete! Claim your MY ATLAS passport stamp below.",
          },
        },
      },
    },
    krisCompletion: {
      expression: 'proud',
      text: "Seven-pointed stars, Petra water channels, and Dead Sea salt—Jordan is stamped in MY ATLAS!",
    },
    sources: [
      { title: 'Petra, Wadi Rum & Quseir Amra', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org', year: '2024' },
      { title: 'Hashemite Kingdom of Jordan — National Flag & History', publisher: 'Royal Hashemite Court (kingabdullah.jo)', url: 'https://kingabdullah.jo', year: '2024' },
      { title: 'Jordan Country Profile', publisher: 'World Bank / Department of Statistics Jordan', url: 'https://data.worldbank.org/country/jordan', year: '2023' },
    ],
  },
};
