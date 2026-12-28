import type { CountryExpeditionDossier } from '../../../types/expedition';

export const OMAN_DOSSIER: CountryExpeditionDossier = {
  code: 'om',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Guarding the dramatic **Strait of Hormuz** rocky fjords while unfolding south across **Arabia’s Grand Canyon (Jebel Shams)**, turquoise *wadis*, and frankincense coastal cliffs, Oman bridges ancient seafaring heritage with tranquil modern oasis towns.',
    locationExplanation:
      'Occupying the southeastern corner of the Arabian Peninsula overlooking the **Arabian Sea**, **Gulf of Oman**, and **Strait of Hormuz**, Oman borders the United Arab Emirates, Saudi Arabia, and Yemen—plus its separated northern **Musandam** cape.',
    nationalHighlight:
      '2,000-year-old UNESCO **Aflaj** gravity water channels, the **Land of Frankincense** around green monsoon **Dhofar**, and traditional curved **khanjar** daggers define the Sultanate of Oman.',
    krisA1: {
      expression: 'friendly',
      text: "Marhaba! Welcome to Oman! Look closely at the crimson vertical hoist bar—spot that curved Omani **Khanjar dagger** resting neatly across twin crossed scimitars!",
    },
    krisA2: {
      expression: 'explaining',
      text: "Trace Oman carefully up onto the northern tip of Arabia—did you spot **Musandam Peninsula** separated cleanly by the UAE, forming dramatic steep sea cliffs right atop the Strait of Hormuz?!",
    },
    krisA3: {
      expression: 'curious',
      text: "Wait until you discover an Arabian coast that bursts emerald green every summer (*Khareef*!) AND watch ancient desert water canals run purely by gravity! Let's start!",
    },
  },
  chapters: {
    flag: {
      intro:
        'Adopted officially on **17 December 1970** under Sultan Qaboos bin Said and standardised in 1995 proportions, Oman pairs a vertical crimson band bearing the **Khanjar and crossed swords** with three horizontal bars of white, red, and green.',
      adoptedDate: '17 December 1970 (proportions refined 1995)',
      designerOrOrigin: 'Introduced by the Sultanate of Oman under Sultan Qaboos bin Said (1970)',
      overview:
        'In 1:2 ratio, a wide red vertical hoist stripe charged in the upper corner with the white national emblem (**khanjar dagger** over two crossed swords and belt), meeting three equal horizontal fly stripes of white (top), red (middle), and green (bottom).',
      symbolsAndColors: [
        {
          name: 'Red Vertical Bar & Centre Stripe',
          hex: '#DB161B',
          proportionNote: 'Left vertical third + middle fly bar',
          officialMeaning:
            'Continues Oman’s traditional crimson maritime sultanate banner and commemorates historic courage fighting foreign invaders.',
        },
        {
          name: 'White Horizontal Stripe & National Emblem',
          hex: '#FFFFFF',
          proportionNote: 'Top horizontal fly bar + white emblem at upper hoist',
          officialMeaning:
            'White represents **peace and prosperity** alongside Oman’s historic coastal imamate; the **Khanjar** curved dagger over twin crossed scimitars is Oman’s cherished traditional emblem of heritage and honour.',
        },
        {
          name: 'Green Horizontal Stripe',
          hex: '#008000',
          proportionNote: 'Bottom horizontal fly bar',
          officialMeaning:
            'Symbolises the **Green Mountain (Jebel Akhdar)** highlands, lush palm oases, and fertility.',
        },
      ],
      evolution: [
        {
          era: 'Before 1970',
          title: 'Plain Crimson Muscat Sultanate Banner',
          summary:
            'For centuries across Indian Ocean sailing ports from Muscat to Zanzibar, Omani dhows flew a solid crimson red standard.',
          colors: ['#DB161B'],
          layout: 'solid',
        },
        {
          era: '1970–Present',
          title: 'Sultanate of Oman Tricolour & Khanjar Emblem',
          summary:
            'Upon Oman’s 1970 modernization, Sultan Qaboos added peaceful white, fertile green, and the white *Khanjar*-and-swords seal to the historic crimson field.',
          colors: ['#DB161B', '#FFFFFF', '#008000'],
          layout: 'vertical',
        },
      ],
      recap: [
        'White stands for peace; green celebrates oasis fertility and Jebel Akhdar; red connects directly to Oman’s historic maritime crimson banner.',
        'The upper-hoist white badge depicts Oman’s iconic curved *Khanjar* dagger over two crossed swords.',
        'Adopted cleanly on 17 December 1970 replacing the earlier plain-red standard.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Look how smoothly Oman built modern symbolism straight onto history: before 1970, Oman's flag was simply **solid crimson red**—just adding peaceful white, Jebel Akhdar green, and the **Khanjar** turned it instantly recognisable!",
        },
        anatomy: {
          expression: 'curious',
          text: "Check the crimson 'T-shape' formed cleanly when that left vertical red stripe merges straight into the middle horizontal red bar!",
        },
        meanings: {
          expression: 'happy',
          text: "Traditional silver-sheathed **Khanjar** J-curved daggers remain an everyday symbol of formal Omani national dress—tucked proudly at belt waists during Eid and weddings!",
        },
        evolution: {
          expression: 'explaining',
          text: "Wait until you compare Madagascar, Benin, and Oman side by side—three totally different regions using clean T-bar geometry!",
        },
        recap: {
          expression: 'determined',
          text: "Next stop Chapter 02—bronze-age copper entrepôt Magan, 17th-century Omani sea captains sailing from Hormuz to Zanzibar, and 1970 modernisation!",
        },
      },
    },
    history: {
      intro:
        'Known 4,500 years ago as Mesopotamian copper-source **Magan** and southern Arabia’s **Frankincense Trail** origin, Oman built a formidable 17th–19th century **maritime Indian Ocean empire** spanning Muscat down to Zanzibar before the post-**1970 Omani Renaissance** transformed quiet desert forts.',
      ancientRoots:
        'Ancient Sumerian tablets imported smelted copper ingots and gleaming **diorite stone** from coastal Omani **Magan** (*Bat, Al-Khutm, Al-Ayn* UNESCO tombs) while **Dhofar** hills tapped aromatic white **Boswellia sacra** frankincense resin prized across Rome, Egypt, and Han China.',
      milestones: [
        {
          period: '1650–1856',
          title: 'Yaruba & Al Bu Said Maritime Empire (Muscat to Zanzibar)',
          summary:
            'Expelling Portuguese fort garrisons from Muscat in **1650**, Omani wooden **dhows** and warships patrolled East African and Persian Gulf coasts—under **Said bin Sultan** turning Muscat and spice-island **Zanzibar** into twin Indian Ocean capitals until 1856 succession split.',
          keyFigure: 'Imam Sultan bin Saif & Sayyid Said bin Sultan',
        },
        {
          period: '1890s–1970',
          title: 'Coastal Ties, Discovery of Oil & Quiet Isolation',
          summary:
            'While maintaining warm maritime treaties with Britain (never formally colonised!), inland imamate vs coastal Muscat persisted in steep isolation with barely three public schools before **July 1970**.',
        },
        {
          period: '1970–Present',
          title: 'Sultan Qaboos, Omani Renaissance & Neutral Diplomacy',
          summary:
            'Launching transformative modernization in **1970** (**Sultan Qaboos bin Said**, followed peacefully in 2020 by **Sultan Haitham bin Tariq**), Oman paved highways, built universal education/healthcare, guarded heritage mud-forts (**Nizwa, Bahla**), and earned praise as the Gulf’s neutral peace mediator.',
          keyFigure: 'Sultan Qaboos bin Said',
        },
      ],
      modernNation:
        'Combining hydrocarbons with bustling **Duqm / Sohar / Salalah ports**, limestone tourism, fisheries, and sustainable solar-hydrogen plans, Oman preserves strict traditional white-and-earth architectural harmony across Muscat.',
      recap: [
        '4,500-year-old Omani Magan copper tombs and Dhofar’s Frankincense Trail linked early world trade.',
        'Following 1650 liberation from Portugal, Oman built a powerful Indian Ocean maritime empire reaching Zanzibar.',
        'Post-1970 modernization preserved historic forts and whitewashed low-rise character alongside universal schooling.',
      ],
      krisCommentary: {
        intro: {
          expression: 'surprised',
          text: "Few travelers realize Oman once governed **Zanzibar and East Africa's Swahili coast** as a maritime sea empire! In **1840**, an Omani ship named *Sultana* even sailed directly to New York City!",
        },
        roots: {
          expression: 'curious',
          text: "Walk around restored **Bahla Fort** (UNESCO) or **Nizwa's** round cannon tower: thick sun-baked mud bricks kept desert interiors naturally calm long before electricity!",
        },
        timeline: {
          expression: 'explaining',
          text: "Think of 1970's change: Oman leapt from barely **10 kilometres of paved asphalt road** and **3 schools** in 1970 into gleaming highways, hospitals, and universities smoothly within two decades!",
        },
        modern: {
          expression: 'happy',
          text: "Walk cleanly down white **Muscat** avenues—building rules even today gently steer architecture away from glassy mega-skyscrapers toward traditional arches and cool ivory plaster!",
        },
        recap: {
          expression: 'determined',
          text: "Peer over Arabia's 1,000-metre cliff canyon on Jebel Shams and chase summer green monsoon fogs in Chapter 03!",
        },
      },
    },
    country: {
      intro:
        'Wrapping **~3,165 km** of sculpted Arabian Sea and Gulf coastline around dramatic limestone **Al Hajar** ridges, vast orange **Wahiba Sands**, misty green **Dhofar monsoon hills**, and fjord-like northern **Musandam**, Oman breaks every desert cliché.',
      landscapeOverview:
        'Rugged dark jagged **Al Hajar Mountains** slice across northern Oman—plummeting beside deep **Wadi Ghul ("Grand Canyon of Arabia")** beneath **Jebel Shams (3,009 m)** and **Jebel Akhdar** rose-terraces—before sinking south past swirling orange dunes of **Sharqiya (Wahiba) Sands** and the empty **Rub’ al Khali** into lush southern **Dhofar** sea cliffs.',
      climateAndEcosystems:
        'Sizzling desert summers bake northern gravel basins, yet between June and September the Indian Ocean **Khareef monsoon** blankets southern **Salalah / Dhofar** in cool misty green fog and seasonal waterfalls—while coastal **Ras al Jinz** beaches shelter tens of thousands of nesting **green sea turtles**.',
      features: [
        {
          name: 'Jebel Shams & Wadi Ghul Canyon (Al Hajar)',
          category: 'Mountain',
          coords: [57.263, 23.237],
          metric: '3,009 m ("Mountain of the Sun" · highest peak in Oman)',
          summary: 'Towering limestone summit overlooking sheer vertical 1,000-metre canyon cliffs ("Arabia’s Grand Canyon").',
        },
        {
          name: 'Dhofar Land of Frankincense & Khareef Valleys',
          category: 'Landmark',
          coords: [54.43, 17.04],
          metric: 'UNESCO ~2,000-yr ancient frankincense port Khor Rori + green monsoon hills',
          summary: 'Tapping *Boswellia* trees blooming green amid cool misty July–September Arabian Sea rains.',
        },
        {
          name: 'Musandam Exclave Sea Fjords (*Khors*)',
          category: 'Coast',
          coords: [56.25, 26.2],
          metric: 'Sheer barren limestone sea canyons guarding the Strait of Hormuz',
          summary: 'Separated exclave cape where turquoise ship channels wind past steep desert cliffs.',
        },
      ],
      majorCities: [
        { name: 'Muscat', role: 'Harbour-Cove National Capital & Sultan Qaboos Mosque', coords: [58.3829, 23.5880] },
        { name: 'Salalah', role: 'Southern Dhofar Monsoon & Frankincense City', coords: [54.0924, 17.0151] },
        { name: 'Sohar', role: 'Historic Batinah Copper & Industrial Port', coords: [56.7094, 24.3643] },
        { name: 'Nizwa', role: 'Inland Jebel Akhdar Oasis & Round-Tower Fortress', coords: [57.5333, 22.9333] },
      ],
      recap: [
        'Jebel Shams (3,009 m) crowns the rugged northern Al Hajar massif beside deep Wadi Ghul canyon.',
        'Southern Dhofar transforms brightly emerald every summer under misty Indian Ocean *Khareef* rains.',
        'Separated northern exclave Musandam flanks the vital Strait of Hormuz waterway.',
      ],
      krisCommentary: {
        intro: {
          expression: 'surprised',
          text: "Fly south from sun-baked +44 °C **Muscat** into **Salalah** during July or August and step straight out into **cool misty green drizzle (+25 °C)**—the Arabian Peninsula's lone **Khareef summer monsoon** miracle!",
        },
        landscape: {
          expression: 'curious',
          text: "Stand carefully at the unfenced rim of **Wadi Ghul** up on **Jebel Shams (3,009 m)**: sheer canyon walls drop straight past tiny terraced cliff villages **a full kilometre** straight down!",
        },
        climate: {
          expression: 'happy',
          text: "Down by **Wadi Shab** and **Bimmah Sinkhole**, clear turquoise mountain spring pools wind silently between sheer pale canyon rocks shaded by wild fig and date palms!",
        },
        landmarks: {
          expression: 'explaining',
          text: "Up along **Musandam Peninsula** (*exclave* separated neatly by UAE terrain!), Oman calls dramatic flooded sea cliffs **'Norway of Arabia'**—perfect for spotting wild spinner dolphins from wooden dhows!",
        },
        recap: {
          expression: 'determined',
          text: "Explore 2,000-year-old community gravity irrigation canals and golden-green frankincense tears in Chapter 04!",
        },
      },
    },
    didYouKnow: {
      intro:
        'Unbroken 2,000-year desert water-sharing engineering, aromatic frankincense bark, and crucial sea-turtle nesting sands define Oman.',
      items: [
        {
          category: 'Innovation',
          title: 'UNESCO *Aflaj* Canals Have Guided Mountain Water by Pure Gravity for 2,000+ Years',
          detail:
            'Inscribed by UNESCO in **2006**, five historic Omani **Aflaj irrigation systems** (*Dariz, Khatmeen, Malki, Muyassar, Jeela*) tap deep mountain aquifers using sloped stone channels and sundial/star-timed community sharing clocks so every desert village drinks equitably.',
        },
        {
          category: 'Culture',
          title: 'Oman’s Dhofar Groves Remain Home to Prized Royal *Hojari* Frankincense',
          detail:
            'Tapping pale peeling **Boswellia sacra** bark across misty dry limestone wadis around **Wadi Dawkah**, aromatic translucent white-green **Hojari frankincense tears** travelled for millennia by camel and dhow across ancient empires—preserving UNESCO *Land of Frankincense* status.',
        },
        {
          category: 'Nature',
          title: 'Ras al Jinz Protects Over 20,000 Nesting *Green Sea Turtles* Annually',
          detail:
            'Right at the **easternmost cape of the entire Arabian Peninsula**, dark moonlit sands at **Ras al Jinz Turtle Reserve** draw **thousands of endangered green sea turtles (*Chelonia mydas*)** each year—guided carefully by Omani rangers.',
        },
      ],
      recap: [
        'UNESCO-listed gravity *Aflaj* channels still distribute mountain water fairly across Omani oasis towns after two millennia.',
        'Dhofar’s Wadi Dawkah grows prized *Boswellia sacra* trees anchoring the ancient Land of Frankincense.',
        'Ras al Jinz on Arabia’s easternmost headland ranks among the Indian Ocean’s top green sea-turtle nesting beaches.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Ancient star-timed desert canals, translucent *Hojari* incense resin, and eastern Arabia's midnight turtle cove—Chapter 04 closes Asia on a timeless high!",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Watch an elderly village water-keeper (*Areef*) read shadow lengths off a desert **stone sundial post**—or count stars overhead at night!—deciding precisely when to slide open *falaj* palm-frond gates onto each orchard!",
        },
        discoveriesB: {
          expression: 'happy',
          text: "Smell fresh lemon-pine green **Hojari frankincense** wafting smoothly inside Muscat's historic **Mutrah Souq**—a scent linking Roman ships and modern Omani homes seamlessly!",
        },
        recap: {
          expression: 'proud',
          text: "Shukran! All 11 new Asian dossiers AND 23 new African dossiers are now complete—**110 / 195 nations** stamped ready in VexiQuest!",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Khanjar heraldry, Jebel Shams canyons, and 2,000-year *Aflaj* canals—Oman is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Aflaj Irrigation Systems, Land of Frankincense & Bahla Fort', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/om', year: '2024' },
    { title: 'Flag & National Heritage of the Sultanate of Oman', publisher: 'Ministry of Information / Oman Observer', url: 'https://www.worldbank.org/en/country/oman', year: '2023' },
    { title: 'Ras al Jinz Sea Turtle Conservation Reserve', publisher: 'Environment Authority Oman', url: 'https://www.ea.gov.om', year: '2024' },
  ],
};
