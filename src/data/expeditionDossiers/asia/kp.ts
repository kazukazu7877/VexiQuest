import type { CountryExpeditionDossier } from '../../../types/expedition';

export const NORTH_KOREA_DOSSIER: CountryExpeditionDossier = {
  code: 'kp',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Defined by rugged **pine-clad mountain ranges covering nearly four-fifths of its land**, sacred volcanic **Mount Paektu**, and ancient **Goguryeo tomb murals**, North Korea occupies the northern half of the Korean Peninsula.',
    locationExplanation:
      'Situated in **Eastern Asia**, North Korea spans the northern Korean Peninsula, bordering **China** along the Yalu and Tumen rivers, **Russia** briefly in the far northeast, **South Korea** across the Demilitarized Zone, and the Yellow Sea and Sea of Japan (East Sea).',
    nationalHighlight:
      'The **crater lake *Chonji* atop Mount Paektu**, UNESCO-listed **Goguryeo tomb paintings** and historic **Kaesong**, and steep mountain ridges along the northern frontier define North Korea’s geography and heritage.',
    krisA1: {
      expression: 'friendly',
      text: "Annyeonghaseyo! Welcome to North Korea—look closely at that bright crimson star inside a white disc set near the flagpole over blue and red bands!",
    },
    krisA2: {
      expression: 'explaining',
      text: "Zoom in on the Korean Peninsula map: North Korea fills the wider mountainous northern half right up to the **Yalu** and **Tumen** rivers along China's border.",
    },
    krisA3: {
      expression: 'curious',
      text: "Let's explore the story behind its 1948 flag, 1,500-year-old painted royal tombs, and a volcanic crater lake perched 2,744 metres high! Ready?",
    },
  },
  chapters: {
    flag: {
      intro:
        'Officially adopted on **8 September 1948** upon the proclamation of the Democratic People’s Republic of Korea, the national flag pairs a broad **red central panel** edged in narrow **white fimbriations** and **blue outer stripes** with a hoist-offset **white disc** holding a five-pointed **red star**.',
      adoptedDate: '8 September 1948',
      designerOrOrigin: 'Adopted by the Supreme People’s Assembly in 1948 (replacing earlier post-1945 Taegeukgi usage in the north)',
      overview:
        'Drawn in a **1:2** horizontal ratio, the flag divides vertically across height into blue (6/36), white (1/36), red (22/36), white (1/36), and blue (6/36) bands, placing a white circle centred one-third along the flag’s length.',
      symbolsAndColors: [
        {
          name: 'Crimson Red Central Band & Star',
          hex: '#ED1C27',
          proportionNote: 'Wide middle panel (22/36 height) and central 5-pointed star',
          officialMeaning:
            'Symbolises **revolutionary struggle**, patriotism, and socialist ideals of the state.',
        },
        {
          name: 'Cobalt Blue Outer Stripes',
          hex: '#024FA2',
          proportionNote: 'Top and bottom borders (each 1/6 of total height)',
          officialMeaning:
            'Stands for **sovereignty, peace**, and solidarity with nations around the world (while echoing the seas flanking the peninsula).',
        },
        {
          name: 'White Disc & Narrow Stripes',
          hex: '#FFFFFF',
          proportionNote: 'Hoist-offset circle and twin 1/36 dividing lines',
          officialMeaning:
            'Represents **purity**, national dignity, and the single cultural root of the Korean people.',
        },
      ],
      evolution: [
        {
          era: '1945–1948',
          title: 'Early Post-Liberation *Taegeukgi* Usage',
          summary:
            'Immediately after Japanese colonial rule ended in August 1945, northern provisional administrations briefly used the traditional white Korean *Taegeukgi* banner before drafting a distinct state emblem.',
          colors: ['#FFFFFF', '#ED1C27', '#024FA2', '#000000'],
          layout: 'emblem',
        },
        {
          era: '1948–Present',
          title: 'Red-Star Blue–White–Red National Flag',
          summary:
            'Adopted in September 1948 in 1:2 proportion, the flag shifted the disc cleanly toward the hoist—visually echoing historic Korean *taeguk* circular balance in a socialist-era layout.',
          colors: ['#024FA2', '#FFFFFF', '#ED1C27'],
          layout: 'horizontal',
        },
      ],
      recap: [
        'Proportioned 1:2 and adopted on 8 September 1948 with blue, white, and red horizontal bands.',
        'The red central stripe and star denote revolutionary patriotism; blue represents peace and sovereignty.',
        'The white disc sits offset at one-third of the flag’s length near the hoist.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Notice how clean that **1:2** horizontal symmetry looks: thick **cobalt blue** outer bars, razor-thin **white** borders, and a wide **crimson** heart anchoring the star.",
        },
        anatomy: {
          expression: 'curious',
          text: "Measure where the white disc sits: **one-third across from the hoist**, matching the optical-balance principle of keeping the main emblem steady toward the flagpole when wind ripples the fly edge.",
        },
        meanings: {
          expression: 'friendly',
          text: "Just like South Korea's flag, **white** still carries deep Korean cultural meaning—representing purity and historic shared heritage across the peninsula.",
        },
        evolution: {
          expression: 'surprised',
          text: "Between 1945 and 1948, **both** northern and southern zones flew the traditional **Taegeukgi** before separate governments adopted distinct flags in 1948!",
        },
        recap: {
          expression: 'determined',
          text: "Let's step back two thousand years into ancient **Goguryeo**, medieval **Kaesong**, and the events of the 20th century in Chapter 02.",
        },
      },
    },
    history: {
      intro:
        'Sharing millennia of Korean civilization from **Gojoseon** and the northern **Goguryeo Kingdom** through **Goryeo** and **Joseon** dynasties, the northern peninsula underwent **1910–1945 Japanese colonial rule**, **1945 division**, the **1950–1953 Korean War**, and decades as a tightly centralized state.',
      ancientRoots:
        'Centered around **Pyongyang** from 427 CE, the powerful **Goguryeo Kingdom** (37 BCE–668 CE) left vivid frescoed stone tombs across the Taedong valley; centuries later, the **Goryeo dynasty** (918–1392) established its royal capital at **Kaesong**, advancing movable metal-type printing and jade-green celadon ceramics.',
      milestones: [
        {
          period: '1910–1945',
          title: 'Japanese Colonial Rule & 1945 Partition',
          summary:
            'After 35 years of Japanese annexation, the peninsula’s liberation in **August 1945** was accompanied by temporary **Allied occupation zones** split along the **38th parallel**—Soviet forces in the north and US forces in the south.',
        },
        {
          period: '1948–1953',
          title: 'Founding of the DPRK & the Korean War',
          summary:
            'Led by **Kim Il Sung**, the Democratic People’s Republic of Korea was proclaimed in **September 1948**; the devastating **1950–1953 Korean War** left millions dead or displaced before ending in a ceasefire armistice—without a formal peace treaty—at the **Demilitarized Zone (DMZ)**.',
          keyFigure: 'Kim Il Sung',
        },
        {
          period: '1953–Present',
          title: 'Post-War Reconstruction & Isolated Command Economy',
          summary:
            'Following rapid post-war heavy industrial rebuilding, North Korea developed a self-reliance doctrine (*Juche*), endured severe economic hardship and famine in the 1990s after the Soviet collapse, and remains subject to strict international sanctions over its nuclear weapons programme.',
        },
      ],
      modernNation:
        'Governed as a centralized one-party state under the Kim family lineage, North Korea maintains intense state control over media and borders while preserving historic archaeological sites in **Pyongyang** and **Kaesong**.',
      recap: [
        'Ancient Goguryeo tombs around Pyongyang and Goryeo-era Kaesong hold UNESCO World Heritage status.',
        'Allied occupation after World War II divided the Korean Peninsula along the 38th parallel in 1945.',
        'The 1950–1953 Korean War ended in an armistice along the DMZ rather than a permanent peace treaty.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Understanding North Korea starts long before 1948—for centuries **Pyongyang** and **Kaesong** stood at the heart of unified Korean kingdoms.",
        },
        roots: {
          expression: 'curious',
          text: "Inside **Goguryeo stone chamber tombs** near Pyongyang, 1,500-year-old mineral murals still glow with galloping hunters, wrestling scenes, and starry constellations.",
        },
        timeline: {
          expression: 'friendly',
          text: "Remember that **1953** brought an **armistice ceasefire**, not a final peace treaty—which is why the **4-km-wide DMZ** across the peninsula remains one of Earth's most guarded borders.",
        },
        modern: {
          expression: 'explaining',
          text: "Fun historical-geography detail: the word **Korea** itself comes from the medieval **Goryeo dynasty**, whose capital **Kaesong** sits just north of the DMZ.",
        },
        recap: {
          expression: 'determined',
          text: "Now let's climb steep forested **Hamgyong ranges** up to volcanic **Mount Paektu** in Chapter 03.",
        },
      },
    },
    country: {
      intro:
        'Approximately **80% mountains and steep uplands**, North Korea is carved by cold crystal rivers descending from the northern **Kaema Plateau** toward narrow western coastal rice plains.',
      landscapeOverview:
        'Northern and eastern provinces rise into the rugged **Hamgyong**, **Rangrim**, and northern **Taebaek** ranges—crowned at the Chinese border by sacred volcanic **Mount Paektu (2,744 m)**—while flatter agricultural lowlands border the Yellow Sea around the **Taedong River** basin.',
      climateAndEcosystems:
        'A crisp **continental monsoon climate** brings bitterly cold, dry Siberian-wind winters and warm, rainy summers; high uplands harbour **Siberian pine**, birch, larch forests, and wildlife such as the **Amur goral** and red-crowned cranes stopping along coastal wetlands.',
      features: [
        {
          name: 'Mount Paektu (Baekdu) & Heaven Lake (*Chonji*)',
          category: 'Mountain',
          coords: [128.08, 41.99],
          metric: '2,744 m — highest peak on the entire Korean Peninsula',
          summary: 'Dormant stratovolcano straddling the Chinese border whose giant caldera holds deep azure Heaven Lake.',
        },
        {
          name: 'Yalu (Amnok) & Tumen River Frontier',
          category: 'River',
          coords: [125.5, 40.3],
          metric: '~790 km (Yalu) & ~521 km (Tumen) radiating from Mount Paektu',
          summary: 'Twin mountain-fed border rivers flowing opposite directions west to the Yellow Sea and east to the Sea of Japan.',
        },
        {
          name: 'Hamgyong & Kaema Mountain Highlands',
          category: 'Mountain',
          coords: [128.8, 41.2],
          metric: 'High plateau ~1,000–2,500 m ("Roof of Korea")',
          summary: 'Sparsely populated subalpine granite ridges and deep forested gorges across northeastern provinces.',
        },
        {
          name: 'Mount Kumgang (Diamond Mountains)',
          category: 'Mountain',
          coords: [128.1, 38.65],
          metric: '1,638 m Pirobong peak above eastern granite spires',
          summary: 'Dramatic weathered granite needles, waterfalls, and mist-wrapped valleys long celebrated in Korean landscape painting.',
        },
      ],
      majorCities: [
        { name: 'Pyongyang', role: 'Taedong River National Capital & Cultural Centre', coords: [125.7625, 39.0392] },
        { name: 'Hamhung', role: 'Eastern Coastal Industrial & Chemical Hub', coords: [127.5358, 39.9183] },
        { name: 'Chongjin', role: 'Northeastern Sea of Japan (East Sea) Port', coords: [129.7758, 41.7956] },
        { name: 'Kaesong', role: 'Ancient Goryeo Dynasty Capital & UNESCO Historic Site', coords: [126.5544, 37.9708] },
      ],
      recap: [
        'Roughly 80% of North Korea consists of steep mountains and high plateaus such as the Kaema Highlands.',
        'Volcanic Mount Paektu (2,744 m) is the peninsula’s tallest peak and feeds both the Yalu and Tumen rivers.',
        'Western lowlands along the Taedong River hold Pyongyang and most prime farmland.',
      ],
      krisCommentary: {
        intro: {
          expression: 'surprised',
          text: "Think of North Korea's terrain like a tilted roof! The **east and north** soar into jagged granite peaks, while valleys slope gently **west** toward Pyongyang and the Yellow Sea.",
        },
        landscape: {
          expression: 'explaining',
          text: "Both of North Korea's great northern border rivers—the **Yalu** flowing west and the **Tumen** flowing east—begin right on the snowy flanks of **Mount Paektu**.",
        },
        climate: {
          expression: 'curious',
          text: "Because icy winter winds sweep down straight from Manchuria and Siberia, **Heaven Lake** atop Mount Paektu freezes solid for roughly **seven months** every year.",
        },
        landmarks: {
          expression: 'happy',
          text: "Notice **Kaesong** just north of the DMZ: its preserved stone walls, **Manwoldae palace ruins**, and traditional *hanok* courtyard streets earned UNESCO World Heritage status in 2013!",
        },
        recap: {
          expression: 'determined',
          text: "Let's uncover deep underground metro halls, ancient astronomical tomb skies, and Mount Paektu's volcanic past in Chapter 04.",
        },
      },
    },
    didYouKnow: {
      intro:
        'A colossal volcanic caldera, painted 1,500-year-old star maps, and one of the deepest subway systems on Earth illuminate North Korea.',
      items: [
        {
          category: 'Geography',
          title: 'Mount Paektu’s *Chonji* Caldera Formed in a Massive 946 CE Eruption',
          detail:
            'Around **946 CE**, **Mount Paektu** unleashed one of the largest volcanic eruptions of the past two millennia—carving a **5-km-wide crater** now filled by **Heaven Lake (*Chonji*)**, reaching up to **384 m deep** at over **2,189 m** above sea level.',
        },
        {
          category: 'Culture',
          title: 'Goguryeo Tombs Hold Detailed 5th–7th Century Painted Star Charts',
          detail:
            'Near Pyongyang and Nampo, the **UNESCO Complex of Koguryo Tombs** preserves stone ceilings painted with the **Four Directional Guardians** (Azure Dragon, White Tiger, Vermilion Bird, Black Tortoise) and accurate **constellation maps** guiding ancient Korean astronomy.',
        },
        {
          category: 'Architecture',
          title: 'Pyongyang’s Metro Stations Sit Over 100 Metres Underground',
          detail:
            'Opened in **1973**, the **Pyongyang Metro** burrows up to **110 metres beneath the streets**—making it one of the world’s deepest subway networks, cooled naturally by bedrock and designed to double as civil-defence shelters beneath vaulted chandelier halls.',
        },
      ],
      recap: [
        'Mount Paektu’s 946 CE mega-eruption created deep alpine Heaven Lake (*Chonji*) straddling the Chinese border.',
        'UNESCO-listed Goguryeo tombs preserve vivid 5th–7th century astronomical and mythological frescoes.',
        'Pyongyang’s subway reaches roughly 110 metres underground beneath the Taedong basin.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Volcanic geology, ancient night-sky murals, and hundred-metre-deep subway escalators—welcome to Chapter 04!",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Volcanic ash from Mount Paektu's **946 CE Millennium Eruption** drifted all the way across the Sea of Japan onto northern **Hokkaido**—helping scientists date historic tree rings accurately!",
        },
        discoveriesB: {
          expression: 'curious',
          text: "Riding a Pyongyang Metro escalator straight down **110 metres** takes nearly **three whole minutes**—longer than an average pop song.",
        },
        recap: {
          expression: 'proud',
          text: "Gamsahamnida! North Korea's mountain peaks and ancient murals are stamped cleanly in MY ATLAS!",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Heaven Lake on Mount Paektu, Goguryeo murals, and Kaesong history—North Korea is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Complex of Koguryo Tombs & Historic Monuments in Kaesong', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/kp', year: '2024' },
    { title: 'North Korea Geography, History & Flag', publisher: 'Encyclopaedia Britannica', url: 'https://www.britannica.com/place/North-Korea', year: '2024' },
    { title: 'Mount Paektu / Millennium Eruption Geological Summary', publisher: 'Smithsonian Global Volcanism Program', url: 'https://volcano.si.edu/volcano.cfm?vn=305060', year: '2023' },
  ],
};
