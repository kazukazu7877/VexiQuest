import type { CountryExpeditionDossier } from '../../../types/expedition';

export const ESWATINI_DOSSIER: CountryExpeditionDossier = {
  code: 'sz',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Tucked cleanly between emerald Highveld escarpments and sunny Lowveld savannahs, the Kingdom of Eswatini stands as one of Africa’s last sovereign monarchies—famed for ancient ochre mines and giant granite domes.',
    locationExplanation:
      'A compact landlocked kingdom in Southern Africa, Eswatini is nearly encircled by South Africa to the north, west, and south, while sharing its eastern Lubombo ridge border with Mozambique.',
    nationalHighlight:
      'The **Nguni oxhide shield flag**, **Dlamini** royal heritage, **2018 renaming** from Swaziland, **Sibebe Rock**, and **43,000-year-old Ngwenya Mine** define Eswatini.',
    krisA1: {
      expression: 'friendly',
      text: "Sawubona! Welcome to Eswatini! Look right across that bold crimson stripe—a black-and-white **Nguni oxhide shield** crossed by spears and feathered ceremonial staffs!",
    },
    krisA2: {
      expression: 'explaining',
      text: "Notice two capitals on Eswatini's map: **Mbabane** handles administrative ministries in cool hills, while **Lobamba** in the Ezulwini Valley serves as the royal and legislative seat.",
    },
    krisA3: {
      expression: 'curious',
      text: "Wait until you stand atop Earth's second-largest exposed granite monolith and tour a mine already worked **43,000 years ago**—shall we check Chapter 01?",
    },
  },
  chapters: {
    flag: {
      intro:
        'Adopted on **6 October 1968** (slightly adjusted in **2011** to standardise the crimson tone and shield tassels), Eswatini’s regal banner places a traditional Swazi war shield and spears across vibrant royal bands.',
      adoptedDate: '6 October 1968 (colour & tassel refinement 2011)',
      designerOrOrigin: 'Inspired by the 1941 Swazi Pioneer Corps banner presented by King Sobhuza II',
      overview:
        'Five horizontal stripes in 2:3 ratio—blue, thin yellow, wide crimson red, thin yellow, and blue—charged at the centre with a horizontal black-and-white Nguni oxhide shield (*ihawu*) backed by two assegai spears and a staff tipped with blue-and-yellow feather tassels (*tinjobo*).',
      symbolsAndColors: [
        {
          name: 'Blue Outer Stripes',
          hex: '#3E5EB9',
          proportionNote: 'Top and bottom horizontal stripes',
          officialMeaning:
            'Symbolises peace, stability, and clear skies overarching the kingdom.',
        },
        {
          name: 'Yellow Fimbriation Stripes',
          hex: '#FFD900',
          proportionNote: 'Narrow golden stripes framing the central red band',
          officialMeaning:
            'Represents Eswatini’s rich mineral heritage and bright natural sunshine.',
        },
        {
          name: 'Wide Crimson Red Band',
          hex: '#B10C0C',
          proportionNote: 'Central broad stripe (half the flag’s height)',
          officialMeaning:
            'Recalls past battles fought by Swazi ancestors defending the nation.',
        },
        {
          name: 'Nguni Shield, Spears & Feather Staffs',
          hex: '#000000',
          proportionNote: 'Black (#000000) and white (#FFFFFF) oxhide shield with spears and tassels',
          officialMeaning:
            'The *ihawu* shield and assegais symbolise protection from enemies, while the black-and-white hide signifies peaceful harmony between Black and white citizens; the feather *tinjobo* tassels denote royal authority.',
        },
      ],
      evolution: [
        {
          era: '1894–1967',
          title: 'Transvaal & British Protectorate Era',
          summary:
            'During South African Republic administration and British High Commission Protectorate rule, colonial banners and the Union Jack flew over Mbabane.',
          colors: ['#00247D', '#FFFFFF', '#CF142B'],
          layout: 'canton',
        },
        {
          era: '1968–Present',
          title: 'Kingdom of Eswatini Royal Shield Flag',
          summary:
            'Raised at independence in 1968 based on King Sobhuza II’s 1941 military corps standard, remaining unchanged through the 2018 renaming.',
          colors: ['#3E5EB9', '#FFD900', '#B10C0C', '#000000', '#FFFFFF'],
          layout: 'horizontal',
        },
      ],
      recap: [
        'Blue stands for peace; yellow honours mineral resources; crimson recalls past defensive battles.',
        'The black-and-white oxhide shield (*ihawu*) and spears represent protection and racial harmony.',
        'Adapted from King Sobhuza II’s 1941 Emasotsha Pioneer Corps regimental banner.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "No mistaking Eswatini's flag from across a stadium—placing the **oxhide shield** horizontally straight across crimson gives it an unmistakable royal seal.",
        },
        anatomy: {
          expression: 'curious',
          text: "Look closely at those hanging blue-grey puffs (*tinjobo*) at the shield's ends and spear tip—they represent rare **widowbird** and **lourie** feathers worn only in royal Swazi ceremonies.",
        },
        meanings: {
          expression: 'happy',
          text: "Remember that dual symbolism inside the shield: black-and-white oxhide stands for traditional protection **and** peaceful coexistence between all citizens.",
        },
        evolution: {
          expression: 'surprised',
          text: "Back in **1941**, King **Sobhuza II** designed the original shield banner for Swazi troops heading off to serve in World War II—and 27 years later it became the independent national flag!",
        },
        recap: {
          expression: 'determined',
          text: "Next stop Chapter 02—let's trace the **Dlamini** royal dynasty, **King Sobhuza II**, and why **Swaziland** officially became **Eswatini** in 2018.",
        },
      },
    },
    history: {
      intro:
        'Anchored by the centuries-old **Dlamini** dynasty forged under **King Ngwane III** and **Sobhuza I**, Eswatini resisted absorption into South Africa through British protectorate status before reclaiming independence in **1968**.',
      ancientRoots:
        'San hunter-gatherers painted red ochre rock art across granite caves millennia before **Nguni**-speaking clans led by the **Dlamini** lineage moved southward from Mozambique in the 18th century. Under **King Sobhuza I** and **King Mswati II** (after whom *Swazi* is named), the kingdom consolidated across lush middleveld valleys.',
      milestones: [
        {
          period: '1903–1968',
          title: 'British Protectorate & King Sobhuza II’s Reign',
          summary:
            'Following Anglo-Boer War administration transfers, Britain governed **Swaziland** as a High Commission Territory while **King Sobhuza II**—enthroned in 1921—patiently petitioned for land rights until full independence on **6 September 1968**.',
          keyFigure: 'King Sobhuza II',
        },
        {
          period: '1968–1986',
          title: 'Constitutional Shifts & Royal Continuity',
          summary:
            'King **Sobhuza II** ruled until 1982 (becoming one of the longest-reigning monarchs in recorded history), succeeded by **King Mswati III** in **1986** under Africa’s *Tinkhundla* non-party constituency system.',
          keyFigure: 'King Mswati III',
        },
        {
          period: '19 April 2018–Present',
          title: 'Official Renaming to the Kingdom of Eswatini',
          summary:
            'Marking 50 years of independence on **19 April 2018**, King Mswati III officially restored the indigenous Siswati name **Eswatini** ("Place of the Swazi"), dropping the colonial English-hybrid *Swaziland*.',
        },
      ],
      modernNation:
        'As Africa’s sole remaining absolute monarchy—known as a *diarchy* where the king (*Ngwenyama*, "Lion") rules alongside the queen mother (*Ndlovukati*, "She-Elephant")—modern Eswatini blends cultural pageantry with sugarcane, forestry, craft manufacturing, and wildlife tourism.',
      recap: [
        'The Dlamini royal lineage shaped the kingdom under Sobhuza I and Mswati II.',
        'Independent from Britain on 6 September 1968 under King Sobhuza II.',
        'Officially renamed from Swaziland to Eswatini on 19 April 2018.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Ever notice why Eswatini's 2018 name change cleared up global mail confusion? Officials joked that people constantly mixed up **Swaziland** and **Switzerland**.",
        },
        roots: {
          expression: 'curious',
          text: "Here's an extraordinary royal tradition: Eswatini operates as a **dual monarchy**—the King (*Ngwenyama*, 'Lion') and the Queen Mother (*Ndlovukati*, 'She-Elephant') balance spiritual and political authority.",
        },
        timeline: {
          expression: 'surprised',
          text: "Installed as an infant king in 1899 and crowned in 1921, **King Sobhuza II** reigned for over **82 years**—making him the longest-verified sovereign monarch in world history!",
        },
        modern: {
          expression: 'happy',
          text: "Every late summer and winter, vibrant ceremonies like **Umhlanga** (Reed Dance) and **Incwala** bring thousands of singing Swazis to Lobamba's royal kraal.",
        },
        recap: {
          expression: 'determined',
          text: "Ready for Chapter 03? We're stepping across **Highveld** waterfalls in **Malolotja** and scaling giant granite dome **Sibebe Rock**.",
        },
      },
    },
    country: {
      intro:
        'Though Africa’s second-smallest mainland state, Eswatini steps briskly down four distinct geographic elevation bands—from crisp misty mountain peaks on the west to warm bushveld savannahs along the Mozambique border.',
      landscapeOverview:
        'Four parallel north–south zones slice across the kingdom: the cool **Highveld** granite mountains peaking at **Emlembe (1,862 m)**, the fertile central **Middleveld** valleys (including Ezulwini, the "Valley of Heaven"), the warm **Lowveld** savannah plains, and the eastern **Lubombo** volcanic escarpment.',
      climateAndEcosystems:
        'Subtropical mountain rains keep Highveld grasslands lush and mist-kissed at **Malolotja Nature Reserve**, while Lowveld parks like **Hlane Royal National Park** and **Mkhaya** sustain white and black rhinos, lions, elephants, and hippos along seasonal rivers.',
      features: [
        {
          name: 'Malolotja Nature Reserve & Ngwenya',
          category: 'National Park',
          coords: [31.028, -26.2],
          metric: '18,000 hectares of Highveld peaks, gorges & waterfalls',
          summary: 'Dramatic northwestern mountain reserve cradling bald ibis cliffs, canopy walkways, and ancient Ngwenya ochre mines.',
        },
        {
          name: 'Emlembe',
          category: 'Mountain',
          coords: [31.126, -25.921],
          metric: '1,862 m (Eswatini’s highest summit)',
          summary: 'Forested peak along the northern Drakensberg rim straddling the South African border.',
        },
        {
          name: 'Sibebe Rock',
          category: 'Landmark',
          coords: [31.175, -26.272],
          metric: 'Giant exposed granite pluton (~3 billion years old)',
          summary: 'Towering bare granite dome rising sharply above Pine Valley near Mbabane—second in size only to Australia’s Uluru.',
        },
      ],
      majorCities: [
        { name: 'Mbabane', role: 'Highveld Administrative Capital', coords: [31.1367, -26.3054] },
        { name: 'Manzini', role: 'Central Industrial & Transport Hub', coords: [31.3713, -26.4988] },
        { name: 'Lobamba', role: 'Royal & Legislative Capital', coords: [31.2, -26.446] },
        { name: 'Siteki', role: 'Eastern Lubombo Plateau Town', coords: [31.9472, -26.4525] },
      ],
      recap: [
        'Four distinct elevation belts step down west-to-east: Highveld, Middleveld, Lowveld, and Lubombo.',
        'Emlembe (1,862 m) crowns the northern Highveld while Sibebe Rock looms outside Mbabane.',
        'Malolotja protects pristine mountain grasslands while Lowveld parks shelter rhinos and lions.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Drive across Eswatini from west to east in barely two hours—you drop from chilly misty pine ridges in **Mbabane** straight down into warm acacia rhino country in **Hlane**.",
        },
        landscape: {
          expression: 'surprised',
          text: "Gaze up at **Sibebe Rock** right outside Mbabane: that colossal curved granite slab is roughly **three billion years old** and ranks right behind Uluru among Earth's largest single granite domes!",
        },
        climate: {
          expression: 'curious',
          text: "Middleveld's **Ezulwini Valley** translates as 'Place of Heaven'—mild year-round temperatures turn hillsides green with sugarcane, citrus, and pineapple.",
        },
        landmarks: {
          expression: 'happy',
          text: "Across **Malolotja Nature Reserve**, a thrilling treetop canopy walkway swings high over misty mountain gorges and rushing falls!",
        },
        recap: {
          expression: 'determined',
          text: "Chapter 04 awaits—let's step inside a **43,000-year-old mine** and watch glowing recycled-glass blowers at **Ngwenya**.",
        },
      },
    },
    didYouKnow: {
      intro:
        'From one of humanity’s oldest verified mines dug over 40,000 years ago to glittering artisan glassworks and a giant granite dome, Eswatini holds deep surprises.',
      items: [
        {
          category: 'Geography',
          title: 'Ngwenya Mine Is Among the Oldest Known Mining Sites on Earth (~43,000 Years Old)',
          detail:
            'In northwestern Eswatini’s **Ngwenya** hills (*Lion Cavern*), radiocarbon dating proved Stone Age miners excavated sparkling red **hematite** and **specularite** ochre as early as **41,000–43,000 BCE** for body paint and sacred rituals.',
        },
        {
          category: 'Architecture',
          title: 'Sibebe Rock Near Mbabane Is Earth’s Largest Exposed Granite Pluton Dome',
          detail:
            'Rising **350 metres** sheer above the Mbuluzi River valley, **Sibebe Rock** covers vast exposed volcanic-age granite slabs second in monolith fame only to sandstone Uluru—and attracts hikers and rare cliff-nesting **blue swallows**.',
        },
        {
          category: 'Innovation',
          title: 'Ngwenya Glass Crafts Famous Wildlife Sculptures From Recycled Glass Bottles',
          detail:
            'Started in the 1980s near the border hills, **Ngwenya Glass** collects discarded soda and juice bottles from schools across Eswatini and mouth-blows them into gleaming rhinos, elephants, and tableware exported worldwide.',
        },
      ],
      recap: [
        'Lion Cavern at Ngwenya Mine holds Stone Age hematite mining dating back ~43,000 years.',
        'Sibebe Rock is one of the world’s largest exposed granite monoliths.',
        'Ngwenya Glass turns locally collected recycled bottles into hand-blown African wildlife art.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "43,000-year-old Stone Age mines, giant granite domes, and glowing recycled-glass workshops—Chapter 04!",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Imagine ancient artisans crouching inside **Ngwenya's Lion Cavern** over **40,000 years ago** with stone hammers, carefully chipping shimmering red hematite pigment!",
        },
        discoveriesB: {
          expression: 'happy',
          text: "Right nearby today, **Ngwenya Glass** turns old bottles gathered by local schoolchildren into glowing crystal elephants—closing a creative craft circle across millennia!",
        },
        recap: {
          expression: 'proud',
          text: "Siyabonga! Eswatini is stamped in MY ATLAS! Ready to fly across to West Africa's winding river nation—**The Gambia**?",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Nguni oxhide shield, towering Sibebe Rock, and 43,000-year-old Ngwenya Mine—Eswatini is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Ngwenya Ancient Mine & Sibebe Rock Tentative Heritage', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/tentativelists/5421/', year: '2024' },
    { title: 'Kingdom of Eswatini Country Overview', publisher: 'World Bank', url: 'https://www.worldbank.org/en/country/eswatini', year: '2023' },
    { title: 'Eswatini History, Monarchy & Geography', publisher: 'Encyclopædia Britannica', url: 'https://www.britannica.com/place/Eswatini', year: '2024' },
  ],
};
