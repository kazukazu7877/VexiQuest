import type { CountryExpeditionDossier } from '../../../types/expedition';

export const KYRGYZSTAN_DOSSIER: CountryExpeditionDossier = {
  code: 'kg',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Crowned by **Tian Shan** ("Celestial Mountains") snow peaks towering over **7,400 metres** and home to nomadic **felt yurts**, **eagle hunters**, and an alpine sea that never freezes in winter, Kyrgyzstan is Central Asia’s high-mountain heartland.',
    locationExplanation:
      'A landlocked alpine republic in **Central Asia**, Kyrgyzstan borders Kazakhstan to the north, Uzbekistan to the west, Tajikistan to the southwest, and China across the high Tian Shan divide to the east.',
    nationalHighlight:
      'The **500,000-line Epic of Manas**, vast ice-free **Lake Issyk-Kul**, Silk Road **Burana Tower**, soaring **Jengish Chokusu** (7,439 m), and **Arslanbob’s** ancient wild walnut forests define Kyrgyzstan.',
    krisA1: {
      expression: 'friendly',
      text: "Salamatsyzby! Welcome to Kyrgyzstan. Look right into the glowing yellow sun at the centre of that **crimson flag**—those criss-crossing bars are actually the wooden roof crown of a nomadic **yurt**, seen looking straight up toward the sky.",
    },
    krisA2: {
      expression: 'explaining',
      text: "Look at the big oval blue lake nestled high in eastern Kyrgyzstan on the map—that's **Issyk-Kul**, encircled completely by snowy **Tian Shan** summits.",
    },
    krisA3: {
      expression: 'curious',
      text: "Why doesn't high-altitude Issyk-Kul freeze in sub-zero winters, and how do bards memorise half a million lines of poetry without notes? Let's begin.",
    },
  },
  chapters: {
    flag: {
      intro:
        'Adopted officially on **3 March 1992** after independence (and refined slightly in **December 2023** when parliament straightened the sun’s wavy rays), Kyrgyzstan’s **3:5** crimson flag centres a **40-ray golden sun** framing a traditional **tunduk** yurt crown.',
      adoptedDate: '3 March 1992 (sun-ray straightening law enacted 22 December 2023)',
      designerOrOrigin: 'Designed in 1992 by Edil Aidarbekov, Bekbosun Zhaichybekov, Sabyr Iptarov, Jusup Mataev, and Mamatbek Sydykov',
      overview:
        'A solid crimson red field in 3:5 proportion charged centrally with a bright yellow 40-ray sun enclosing two crossing sets of three curved lattice bars inside a ring—representing the *tunduk* smoke-hole crown of a Kyrgyz yurt.',
      symbolsAndColors: [
        {
          name: 'Crimson Red Field',
          hex: '#E8112D',
          proportionNote: 'Full rectangular background',
          officialMeaning:
            'Symbolises **valour and bravery**, recalling the legendary red banner carried by folk hero **Manas the Noble**.',
        },
        {
          name: 'Forty-Ray Golden Sun',
          hex: '#FFEF00',
          proportionNote: 'Centred solar disc with 40 radiating golden beams',
          officialMeaning:
            'The **forty sunbeams** represent the **forty ancient Kyrgyz clans** united by Manas into one nation, glowing with peace and abundance.',
        },
        {
          name: 'Yurt Roof Crown (*Tunduk*)',
          hex: '#E8112D',
          proportionNote: 'Negative-space crimson lattice inside the golden sun disc',
          officialMeaning:
            'Depicts the circular wooden **tunduk** opening at the top of a traditional felt **boz uy** (*yurt*)—an eternal symbol of home, family hearth, hospitality, and the cosmos.',
        },
      ],
      emblemNote:
        'Note: In **December 2023**, Kyrgyzstan’s parliament approved straightening the 40 flame-like wavy sun rays (shown in this classic 1992 SVG design) into straight geometric rays so they clearly read as sunbeams.',
      evolution: [
        {
          era: '1952–1992 (Soviet Era)',
          title: 'Kirghiz SSR Striped Red Banner',
          summary:
            'During Soviet times, Kyrgyzstan flew a red flag crossed centrally by dark-blue and narrow white horizontal stripes with a golden hammer, sickle, and star.',
          colors: ['#E8112D', '#0033A0', '#FFFFFF', '#FFEF00'],
          layout: 'canton',
        },
        {
          era: '1992–2023',
          title: 'Classic Wavy-Ray Tunduk Flag',
          summary:
            'Unveiled on 3 March 1992, the post-Soviet flag featured forty flame-shaped wavy sunbeams surrounding the three-by-three wooden *tunduk* lattice.',
          colors: ['#E8112D', '#FFEF00'],
          layout: 'emblem',
        },
        {
          era: 'December 2023–Present',
          title: 'Straight-Ray Standardised Flag',
          summary:
            'Lawmakers enacted a minor visual refinement in December 2023, making the forty golden sunbeams cleanly straight while retaining the crimson field and *tunduk* intact.',
          colors: ['#E8112D', '#FFEF00'],
          layout: 'emblem',
        },
      ],
      recap: [
        'Crimson red recalls hero **Manas’s** historic banner and courage.',
        'The **40 golden rays** symbolise forty united Kyrgyz clans; the central **tunduk** depicts a yurt’s wooden sky-window.',
        'Adopted in March 1992, with parliament straightening the sun’s rays in December 2023.',
      ],
      krisCommentary: {
        intro: {
          expression: 'curious',
          text: "People often mistake Kyrgyzstan's central emblem for a tennis ball at first glance—until they tilt their head back inside a real felt **yurt** and spot that exact bent-willow **tunduk** sky ring overhead.",
        },
        anatomy: {
          expression: 'explaining',
          text: "Count carefully around the sun: **40 beams**—never 32, never 48—honouring the traditional **forty tribes** (*kyrk kyz* / *kyrk*) unified in the Epic of Manas.",
        },
        meanings: {
          expression: 'friendly',
          text: "In nomadic Kyrgyz tradition, passing a family's **tunduk** down from parents to the youngest son represents keeping the ancestral hearth alive.",
        },
        evolution: {
          expression: 'surprised',
          text: "Look at the **December 2023 update** too: officials straightened those curved flame rays into straight beams because some felt the wavy beams resembled a sunflower rather than a blazing sun.",
        },
        recap: {
          expression: 'determined',
          text: "Tunduk decoded! Next stop Chapter 02—Silk Road towers, mounted nomad confederacies, and half a million lines of heroic verse.",
        },
      },
    },
    history: {
      intro:
        'Crossing from ancient **Yenisei Kyrgyz** horsemen and Silk Road caravan oases (marked by **Burana Tower** and **Osh’s Sulaiman-Too**) through nineteenth-century Russian rule and Soviet republic status, Kyrgyzstan won independence in **1991**.',
      ancientRoots:
        'Caravans along northern Silk Road branches rested beneath eleventh-century **Karakhanid** brick minarets like **Burana** in the Chuy Valley and climbed sacred **Sulaiman-Too** rock overlooking **Osh**, while nomadic Kyrgyz clans forged resilient seasonal pastoral lifeways across Tian Shan high pastures (*jailoo*).',
      milestones: [
        {
          period: '1876–1936',
          title: 'Russian Imperial Conquest & Kirghiz SSR Formation',
          summary:
            'After absorbing the Khanate of Kokand by **1876**, Tsarist Russia settled the mountain valleys; following the 1916 uprising and Bolshevik Revolution, Kyrgyzstan became a full Soviet Socialist Republic (**Kirghiz SSR**) in **1936**.',
        },
        {
          period: '31 August 1991',
          title: 'Post-Soviet Independence',
          summary:
            'Declaring sovereignty on **31 August 1991** as the USSR dissolved, Kyrgyzstan preserved vibrant nomadic festivals, multilingual Kyrgyz-Russian civic life, and open mountain passes.',
        },
        {
          period: '2005–Present',
          title: 'Civic Revolutions & Nomadic Heritage Revival',
          summary:
            'Marked by grassroots civic movements (**2005 Tulip Revolution** and **2010** reforms), Kyrgyzstan launched the global **World Nomad Games** at Issyk-Kul celebrating horseback archery, eagle hunting, and yurt architecture.',
        },
      ],
      modernNation:
        'A rugged mountain republic balancing hydropower, gold mining, and eco-trekking with the **World Nomad Games** and vivid oral-poetry preservation.',
      recap: [
        'Eleventh-century **Burana Tower** and **Osh’s** 3,000-year-old crossroads mark Kyrgyzstan’s Silk Road past.',
        'Incorporated into Tsarist Russia in 1876 and the USSR until **31 August 1991**.',
        'Independent Kyrgyzstan champions nomadic culture worldwide through the **World Nomad Games**.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Stand beside **Burana Tower** in the Chuy Valley and look east—you're staring along the exact snowy caravan trail **Marco Polo** and ancient silk traders once followed.",
        },
        roots: {
          expression: 'curious',
          text: "Down south, **Osh** sits beside five-peaked **Sulaiman-Too** mountain—revered as a Silk Road beacon and pilgrimage landmark for over **3,000 years**.",
        },
        timeline: {
          expression: 'surprised',
          text: "Because nomadic Kyrgyz clans moved seasonally with sheep, horses, and felt **boz uy** yurts, their greatest library wasn't built of stone—it lived in the astonishing memories of **Manaschi** oral bards.",
        },
        modern: {
          expression: 'happy',
          text: "Starting in **2014**, Kyrgyzstan invited dozens of nations to **Issyk-Kul** for the **World Nomad Games**—like the Olympics for mounted wrestling, bone-throwing games, and golden eagle hunting.",
        },
        recap: {
          expression: 'determined',
          text: "History stamped. Ready for glaciers above 7,400 m and a warm mountain lake that refuses to freeze in Chapter 03?",
        },
      },
    },
    country: {
      intro:
        'Blanketed by over **90% rugged mountains** across the **Tian Shan** and **Pamir-Alay** ranges, Kyrgyzstan averages nearly **2,750 metres** in elevation—a paradise of alpine glaciers, turquoise rivers, and wild walnut valleys.',
      landscapeOverview:
        'Snow-armoured **Jengish Chokusu (Victory Peak, 7,439 m)** anchors the eastern Chinese frontier alongside marble pyramid **Khan Tengri**. Central **Naryn** canyons and high-altitude **Son-Kul** yak pastures drop westward toward fertile **Fergana Valley** edges around Osh.',
      climateAndEcosystems:
        'Crisp continental sunshine brings snowy alpine winters and mild summer meadow blooms (*jailoo*). Remote granite crags shelter **snow leopards**, **Marco Polo argali sheep**, and rare **relict wild fruit-and-walnut forests**.',
      features: [
        {
          name: 'Lake Issyk-Kul',
          category: 'Lake',
          coords: [77.2500, 42.4167],
          metric: '1,607 m elevation; 6,236 km² — world’s 2nd-largest alpine lake',
          summary: 'Slightly saline deep tectonic basin surrounded by snow peaks that stays unfrozen all winter.',
        },
        {
          name: 'Jengish Chokusu (Victory Peak)',
          category: 'Mountain',
          coords: [80.1292, 42.0339],
          metric: '7,439 m — Kyrgyzstan’s & Tian Shan’s highest peak',
          summary: 'Formidable glaciated mountain giant rising along the remote eastern border.',
        },
        {
          name: 'Arslanbob Wild Walnut Forests',
          category: 'National Park',
          coords: [72.9333, 41.3333],
          metric: 'World’s largest natural wild walnut grove (~600,000+ ha region)',
          summary: 'Ancient genetic reservoir of wild walnuts, apples, and pistachios nestled in Jalal-Abad.',
        },
      ],
      majorCities: [
        { name: 'Bishkek', role: 'Chuy Valley National Capital Framed by Ala-Too Peaks', coords: [74.5698, 42.8746] },
        { name: 'Osh', role: 'Ancient Southern Fergana Silk Road City', coords: [72.7985, 40.5140] },
        { name: 'Karakol', role: 'Eastern Issyk-Kul Trekking & Dungan Mosque Hub', coords: [78.3936, 42.4907] },
        { name: 'Jalal-Abad', role: 'Western Walnut-Forest & Mineral-Spring City', coords: [73.0000, 40.9333] },
      ],
      recap: [
        'Over **90% of Kyrgyzstan** consists of rugged **Tian Shan** and **Pamir-Alay** mountains peaking at **7,439 m**.',
        '**Lake Issyk-Kul** is Earth’s second-largest alpine lake and never freezes despite high elevation.',
        '**Arslanbob** preserves the planet’s largest natural wild walnut forest.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "No wonder travellers call Kyrgyzstan the **'Switzerland of Central Asia'**—look out any window in **Bishkek** and snowy 4,800-metre **Ala-Too** walls fill the southern horizon.",
        },
        landscape: {
          expression: 'surprised',
          text: "Wait until you walk beneath **Arslanbob's** massive gnarly walnut trees—botanists trace modern cultivated **apples and walnuts** straight back to Central Asia's wild Tian Shan groves.",
        },
        climate: {
          expression: 'curious',
          text: "So why does **Issyk-Kul** stay completely ice-free at **1,607 metres** altitude? Its **668-metre depth**, mild salinity, and gentle geothermal warmth keep water circulating smoothly all winter—literally earning the name *Issyk-Kul*, meaning **'Warm Lake'**.",
        },
        landmarks: {
          expression: 'happy',
          text: "Every July at **Son-Kul** (3,016 m), families pitch white felt yurts right beside wild horses grazing across emerald green mountain meadows.",
        },
        recap: {
          expression: 'determined',
          text: "Peaks climbed! Now let's listen to 500,000 lines of spoken epic poetry and ride beside golden eagles in Chapter 04.",
        },
      },
    },
    didYouKnow: {
      intro:
        'A **half-million-line oral epic** memorised by singing bards, **Issyk-Kul’s ice-free waters**, and centuries-old **felt-rug *shyrdak* craft** spotlight Kyrgyzstan.',
      items: [
        {
          category: 'Culture',
          title: 'The Epic of Manas Runs Over Half a Million Lines of Spoken Verse',
          detail:
            'Recognised by **UNESCO**, Kyrgyzstan’s national **Epic of Manas**—nearly **twenty times longer than Homer’s Odyssey**—is chanted rhythmically from memory for hours without instruments by master **Manaschi** storytellers.',
        },
        {
          category: 'Geography',
          title: 'Issyk-Kul Is Earth’s Second-Largest Alpine Lake—and Never Freezes',
          detail:
            'Second only to South America’s Lake Titicaca among high-mountain lakes, **Issyk-Kul** holds **6,236 km²** of crystal-clear, slightly mineralised water that stays liquid even when surrounding peaks plunge well below **-20 °C**.',
        },
        {
          category: 'Tradition',
          title: '*Shyrdak* Stitched Felt Carpets & Eagle Hunting Carry UNESCO Heritage',
          detail:
            'Kyrgyz women craft bold geometric **shyrdak** felt rugs dyed brightly from mountain wool to insulate yurts against alpine frost, while *berkutchi* riders along Issyk-Kul train majestic **golden eagles** to perch cleanly on padded leather gauntlets.',
        },
      ],
      recap: [
        'UNESCO-listed **Epic of Manas** runs over **500,000 lines**, performed from memory by *Manaschi* bards.',
        '**Issyk-Kul** stays unfrozen year-round despite sitting 1,607 m high in the Tian Shan.',
        'Hand-stitched **shyrdak** felt carpets and **golden eagle hunting** honour Kyrgyz nomadic craft.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Twenty times longer than the *Odyssey*, an ice-free mountain sea, and stitched wool-felt mosaics—Chapter 04!",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Watch a real **Manaschi** bard perform: they sway rhythmically in trance-like focus, singing generations of genealogy and mountain battles purely from oral memory.",
        },
        discoveriesB: {
          expression: 'happy',
          text: "And if you ever stay overnight inside a high-pasture yurt, you'll step onto colourful **shyrdak** wool rugs sipping warm fermented mare's milk (**kymyz**) beside friendly hosts.",
        },
        recap: {
          expression: 'proud',
          text: "Rakhmat! Kyrgyzstan is stamped in MY ATLAS. Ready to fly southwest to the cedar-crowned Mediterranean coast of Lebanon next?",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Tian Shan peaks, ice-free Issyk-Kul, and half a million lines of Manas—Kyrgyzstan is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Kyrgyz Epic Trilogy (Manas), Shyrdak & Western Tien-Shan', publisher: 'UNESCO World Heritage & ICH', url: 'https://whc.unesco.org/en/statesparties/kg', year: '2024' },
    { title: 'Kyrgyzstan Country Profile & 2023 Flag Sun-Ray Law', publisher: 'Encyclopaedia Britannica', url: 'https://www.britannica.com/place/Kyrgyzstan', year: '2024' },
    { title: 'Lake Issyk-Kul & Arslanbob Walnut Forests', publisher: 'NASA Earth Observatory / FAO', url: 'https://earthobservatory.nasa.gov/', year: '2023' },
  ],
};
