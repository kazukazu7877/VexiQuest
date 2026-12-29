import type { CountryExpeditionDossier } from '../../../types/expedition';

export const SUDAN_DOSSIER: CountryExpeditionDossier = {
  code: 'sd',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Where the muddy Blue Nile and glassy White Nile collide dramatically in Khartoum—and steep-sided stone pyramids rise out of golden desert sands—Sudan preserves the ancient heritage of the Kingdom of Kush.',
    locationExplanation:
      'Spanning northeastern Africa between the Sahara and the Red Sea, Sudan borders Egypt to the north, the Red Sea to the northeast, Eritrea and Ethiopia to the east, South Sudan to the south, and the Central African Republic, Chad, and Libya to the west.',
    nationalHighlight:
      'The **pyramids of Meroë**, the **Nile Confluence (Al-Mogran)** at Khartoum, and **Jebel Barkal** define Sudan.',
    krisA1: {
      expression: 'friendly',
      text: "Marhaba! Welcome to Sudan! Four crisp Pan-Arab colours—red, white, and black horizontal bands joined by a rich green hoist triangle!",
    },
    krisA2: {
      expression: 'explaining',
      text: "Zoom right into **Khartoum** on the map: watch two mighty rivers—the Blue Nile from Ethiopia and the White Nile from Uganda—join forces into the single Nile River.",
    },
    krisA3: {
      expression: 'curious',
      text: "Wait until you count Sudan's surviving ancient pyramids—actually **more than Egypt**—and meet Kushite warrior queens! Shall we start?",
    },
  },
  chapters: {
    flag: {
      intro:
        'Adopted on **20 May 1970** following a nationwide design competition won by artist **Abdel Rahman Al-Jali**, Sudan’s 1:2 flag combines Pan-Arab red, white, and black stripes with a green triangle.',
      adoptedDate: '20 May 1970',
      designerOrOrigin: 'Designed by artist Abdel Rahman Al-Jali (1970 competition winner), using the Pan-Arab Liberation colours',
      overview:
        'Three equal horizontal bands in 1:2 proportions—crimson red above, white in the centre, black at the bottom—overlapped at the hoist by an emerald-green triangle extending one-third across the flag’s length.',
      symbolsAndColors: [
        {
          name: 'Top Red Band',
          hex: '#D21034',
          proportionNote: 'Top horizontal third',
          officialMeaning:
            'Symbolises Sudan’s revolutionary struggle for progress, socialism, and the sacrifices of independence martyrs.',
        },
        {
          name: 'Middle White Band',
          hex: '#FFFFFF',
          proportionNote: 'Centre horizontal third',
          officialMeaning:
            'Represents peace, purity, light, and the hopeful optimism of the Sudanese people (and echoes Sudan’s 1924 White Flag League).',
        },
        {
          name: 'Bottom Black Band',
          hex: '#000000',
          proportionNote: 'Bottom horizontal third',
          officialMeaning:
            'Honours Sudan’s African heritage and people—echoing the Arabic root *Bilad al-Sudan*—as well as the historic Mahdist Black Banner.',
        },
        {
          name: 'Green Hoist Triangle',
          hex: '#007229',
          proportionNote: 'Hoist triangle extending one-third across',
          officialMeaning:
            'Represents Islam, agricultural prosperity along the Nile, and fertile renewal.',
        },
      ],
      evolution: [
        {
          era: '1956–1970',
          title: 'Original Independence Tricolour (Nile, Desert, Crops)',
          summary:
            'Sudan’s beloved 1956 independence flag flew three horizontal bands of sky blue (Nile), yellow (desert), and green (agriculture).',
          colors: ['#0072C6', '#FCD116', '#007229'],
          layout: 'horizontal',
        },
        {
          era: '1970–Present',
          title: 'Pan-Arab Tricolour & Green Triangle',
          summary:
            'Adopted in May 1970 after the 1969 revolution to align Sudan’s banner visually with fellow Arab League states.',
          colors: ['#D21034', '#FFFFFF', '#000000', '#007229'],
          layout: 'horizontal',
        },
      ],
      recap: [
        'Adopted on 20 May 1970 in 1:2 proportions, designed by Abdel Rahman Al-Jali.',
        'Red, white, black, and green echo Pan-Arab liberation symbols alongside Sudan’s African identity and Nile farming.',
        'Replaced the original 1956 blue-yellow-green independence tricolour.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Look carefully at the hoist triangle so you never confuse Sudan with **Palestine** or **Jordan**—Sudan flies **green at the triangle** and **red at the top**.",
        },
        anatomy: {
          expression: 'curious',
          text: "Compare the order top-to-bottom: Sudan places **red–white–black** with a **green triangle**, while Palestine places black–white–green with a red triangle.",
        },
        meanings: {
          expression: 'happy',
          text: "Both **white** (recalling the 1924 anti-colonial White Flag League) and **black** (recalling the 19th-century Mahdist banner) weave deep local history into Pan-Arab colours!",
        },
        evolution: {
          expression: 'explaining',
          text: "From 1956 to 1970, Sudan flew a vivid **blue, yellow, and green** stripe flag celebrating the Nile, Nubian sands, and crops—still fondly remembered in Sudanese art.",
        },
        recap: {
          expression: 'determined',
          text: "Onward to Chapter 02—journey back 4,000 years to the Nubian Pharaohs of Kush, medieval Dongola, and Mahdist Khartoum.",
        },
      },
    },
    history: {
      intro:
        'Birthplace of the powerful ancient **Kingdom of Kush**—whose Nubian kings ruled Egypt as the **25th Dynasty**—Sudan later saw medieval Christian Nubia, the **Funj Sultanate**, and the **Mahdist State** before winning independence in **1956**.',
      ancientRoots:
        'Centred first at **Kerma** (c. 2500–1500 BCE), then **Napata** below sacred **Jebel Barkal**, and later iron-smelting **Meroë**, Nubian rulers like **Piye** and **Taharqa** united the entire Nile Valley in the 8th century BCE before Meroë developed its own undeciphered alphabet.',
      milestones: [
        {
          period: 'c. 750 BCE–350 CE',
          title: 'Kushite Pharaohs & Pyramid Kingdom of Meroë',
          summary:
            'Nubian pharaohs forged the **25th Dynasty** across Egypt and Kush before shifting their royal capital south to **Meroë**, where powerful *kandake* queens ruled from sandstone palaces surrounded by steep pyramids.',
          keyFigure: 'King Piye & Queen Amanirenas',
        },
        {
          period: '1881–1956',
          title: 'Mahdist State, Condominium & Independence',
          summary:
            'Religious leader **Muhammad Ahmad (the Mahdi)** defeated Turco-Egyptian forces in **1885** to establish an independent Sudanese state until 1898 British-Egyptian conquest; Sudan won independence on **1 January 1956**.',
          keyFigure: 'Muhammad Ahmad (The Mahdi)',
        },
        {
          period: '2011–Present',
          title: 'Separation of South Sudan & Democratic Struggle',
          summary:
            'Following South Sudan’s peaceful 2011 separation and the **2019 popular revolution** that ousted 30-year ruler Omar al-Bashir, Sudan’s democratic transition was tragically derailed by devastating armed conflict erupting in **April 2023**.',
        },
      ],
      modernNation:
        'Home to warm, resilient Nubian, Arab, Beja, Fur, and Nuba communities across vast riverine and savannah lands, Sudan faces urgent humanitarian and peace-building needs while safeguarding world-class ancient heritage.',
      recap: [
        'Kerma, Napata, and Meroë formed Africa’s great Nubian Kingdom of Kush, whose 25th Dynasty ruled Egypt.',
        'Muhammad Ahmad’s Mahdist State governed independently from 1885 to 1898 before British-Egyptian rule until 1956.',
        'Sudan became independent on 1 January 1956; South Sudan separated in 2011.',
      ],
      krisCommentary: {
        intro: {
          expression: 'surprised',
          text: "Picture fearless Kushite **Queen Amanirenas** around 25 BCE: when Roman armies pushed south of Aswan, her troops marched north, captured bronze statues of Emperor Augustus, and negotiated favourable peace terms!",
        },
        roots: {
          expression: 'curious',
          text: "At **Kerma**, archaeologists found towering **Deffufa** mudbrick temples built over **4,000 years ago**—making Nubia one of the earliest urban civilisations in all of Africa.",
        },
        timeline: {
          expression: 'explaining',
          text: "Look at the **Island of Meroë**: ancient blast furnaces left giant mounds of iron slag beside red sandstone pyramids—earning Meroë the nickname 'Birmingham of ancient Africa'.",
        },
        modern: {
          expression: 'happy',
          text: "Whenever stability returns, Sudanese hospitality (*karam*) is legendary—strangers along desert roads are warmly invited to share sweet spiced tea and fresh bread!",
        },
        recap: {
          expression: 'determined',
          text: "Time for Chapter 03—watch two Niles merge at Al-Mogran and dive onto coral reefs along the Red Sea.",
        },
      },
    },
    country: {
      intro:
        'Bisected cleanly from south to north by the life-giving **Nile River**, Sudan spans arid northern Nubian desert dunes, central Sahelian clay plains, volcanic western **Jebel Marra** craters, and Red Sea coral reefs.',
      landscapeOverview:
        'At **Al-Mogran** in Khartoum, the swift **Blue Nile** from Ethiopia’s highlands meets the steady **White Nile** to carve northward through six rocky **Nile cataracts** toward Egypt; far west in Darfur rises **Jebel Marra (3,042 m)**, while **Red Sea Hills** overlook Port Sudan.',
      climateAndEcosystems:
        'Northern Sudan sits deep inside the hyper-arid **Sahara**, yet seasonal Sahel rains water central **gum arabic** (*Acacia senegal*) savannas while offshore **Sanganeb** coral atolls teem with Red Sea sharks, manta rays, and sea turtles.',
      features: [
        {
          name: 'Pyramids of Meroë (Island of Meroë)',
          category: 'Landmark',
          coords: [33.748, 16.938],
          metric: '~200+ steep-sided royal Kushite pyramids; UNESCO site',
          summary: 'Sandstone royal necropolis of ancient Meroë rising dramatically out of wind-rippled desert dunes.',
        },
        {
          name: 'Al-Mogran (Nile Confluence)',
          category: 'River',
          coords: [32.507, 15.613],
          metric: 'Meeting point of the Blue & White Niles at Khartoum',
          summary: 'Iconic river junction where silt-brown Blue Nile waters swirl beside clearer White Nile currents.',
        },
        {
          name: 'Jebel Barkal & Napatan Sites',
          category: 'Landmark',
          coords: [31.829, 18.536],
          metric: '~98-metre sacred sandstone table mountain; UNESCO site',
          summary: 'Ancient spiritual centre of Kush flanked by temples of Amun and royal pyramids at El-Kurru and Nuri.',
        },
        {
          name: 'Sanganeb Marine National Park',
          category: 'National Park',
          coords: [37.445, 19.725],
          metric: 'Isolated Red Sea coral atoll; UNESCO site',
          summary: 'Circular reef ~25 km off Port Sudan famous for crystal visibility and 300+ coral species.',
        },
      ],
      majorCities: [
        { name: 'Khartoum / Omdurman', role: 'Tri-City Capital at the Nile Confluence', coords: [32.5599, 15.5007] },
        { name: 'Port Sudan', role: 'Red Sea Deep-Water Port & Coral Gateway', coords: [37.2164, 19.6158] },
        { name: 'Kassala', role: 'Eastern Taka Granite Dome Hub', coords: [36.4000, 15.4500] },
        { name: 'El Obeid', role: 'Central Kordofan Gum Arabic Hub', coords: [30.2167, 13.1833] },
      ],
      recap: [
        'The Blue and White Niles unite at Al-Mogran in Khartoum before curving through six Nubian cataracts.',
        'Northern Sudan spans the Nubian Desert while western Darfur rises to 3,042-metre Jebel Marra.',
        'Port Sudan opens onto UNESCO-protected Sanganeb coral reefs in the Red Sea.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Look at satellite photos of **Al-Mogran** in Khartoum during flood season: two totally different water colours—silty brown Blue Nile and pale slate-green White Nile—flow side-by-side for kilometres before mixing.",
        },
        landscape: {
          expression: 'surprised',
          text: "In eastern Kassala, sheer granite **Taka Mountains** pop straight up out of flat plains like colossal rounded domes!",
        },
        climate: {
          expression: 'curious',
          text: "Wait—Sudan grows most of the world's **gum arabic**! Harvested from central Kordofan acacia trees, it secretly stabilises fizz in sodas, chocolate glazes, and watercolour paints worldwide.",
        },
        landmarks: {
          expression: 'happy',
          text: "Standing atop **Jebel Barkal** at sunset, you look down on sandstone temples and pyramids glowing orange beside fertile green Nile date palms!",
        },
        recap: {
          expression: 'determined',
          text: "Ready for Chapter 04? Count Sudan's 200+ pyramids, check out Meroitic writing puzzles, and inspect gum arabic forests.",
        },
      },
    },
    didYouKnow: {
      intro:
        'A larger collection of surviving pyramids than Egypt, an ancient royal script scholars still work to translate, and a vital Red Sea coral atoll spotlight Sudan.',
      items: [
        {
          category: 'Architecture',
          title: 'Sudan Has More Surviving Ancient Pyramids Than Egypt',
          detail:
            'While Egypt boasts the tallest monuments at Giza, Sudan counts **over 200 to 250 surviving ancient pyramids** across **Meroë**, **Nuri**, and **El-Kurru**—narrower, steeper-angled sandstone tombs built centuries later for Kushite kings and *kandake* queens.',
        },
        {
          category: 'Culture',
          title: 'Meroitic Is One of Ancient Africa’s Great Undeciphered Scripts',
          detail:
            'Replacing Egyptian hieroglyphs around the **3rd century BCE**, the Kingdom of Kush created both a cursive and hieroglyphic **Meroitic alphabet**; scholars can pronounce its letters today, yet much of the **Meroitic language** vocabulary remains a thrilling historical mystery.',
        },
        {
          category: 'Nature',
          title: 'Sudan Supplies Most of the World’s Natural Gum Arabic',
          detail:
            'Tapped from hardy *Acacia senegal* (*hashab*) trees stretching across Sudan’s central **gum belt**, **gum arabic** provides roughly **70%–80% of global supply**—vital for food emulsions, pharmaceuticals, and fine art inks while holding back desert sands.',
        },
      ],
      recap: [
        'Sudan preserves over 200 steep-sided Kushite pyramids—outnumbering Egypt’s surviving pyramids.',
        'Ancient Meroë developed its own alphabetic script, still only partially translated.',
        'Central Sudan harvests most of Earth’s natural gum arabic from drought-hardy acacia trees.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "More pyramids than Egypt, a mysterious ancient script, and soda-pop acacia sap—welcome to Chapter 04!",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Ask ten trivia fans which country holds the **most pyramids**, and nine will say Egypt—only to be amazed when you point straight to **Meroë, Sudan**!",
        },
        discoveriesB: {
          expression: 'happy',
          text: "Even though archaeologists can sound out **Meroitic letters** aloud, cracking the full grammar without a Rosetta Stone keeps linguists fascinated!",
        },
        recap: {
          expression: 'proud',
          text: "Shukran! Sudan is stamped in MY ATLAS! Ready for our tenth and final stop southward—towering Victoria Falls and medieval stone walls in Zimbabwe?",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Meroë's 200+ desert pyramids, the Blue-White Nile confluence, and ancient Kush—Sudan is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Archaeological Sites of the Island of Meroe & Gebel Barkal', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/list/1336/', year: '2024' },
    { title: 'Sudan: History, Geography & Flag', publisher: 'Encyclopædia Britannica', url: 'https://www.britannica.com/place/Sudan', year: '2024' },
    { title: 'Sudan Country Overview', publisher: 'World Bank', url: 'https://www.worldbank.org/en/country/sudan', year: '2024' },
  ],
};
