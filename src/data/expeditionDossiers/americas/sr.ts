import type { CountryExpeditionDossier } from '../../../types/expedition';

export const SURINAME_DOSSIER: CountryExpeditionDossier = {
  code: 'sr',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Blanketed by more than 90% untouched Amazonian rainforest, Suriname blends Dutch-colonial wooden architecture in Paramaribo with Maroon, Indigenous, Javanese, Hindustani, and Creole cultures.',
    locationExplanation:
      'Sitting on South America’s northeastern Atlantic coast between Guyana, Brazil, and French Guiana, Suriname is the smallest independent state on the South American continent.',
    nationalHighlight:
      'The **only sovereign Dutch-speaking nation in South America**, holding **the highest percentage of forest cover of any country on Earth (~93%)** alongside UNESCO-listed **Paramaribo** and the **Central Suriname Nature Reserve**.',
    krisA1: {
      expression: 'friendly',
      text: "Goedendag and welcome to Suriname! You can call me Mr. Kris. Look at that bold golden star shining at the heart of green, white, and red stripes.",
    },
    krisA2: {
      expression: 'explaining',
      text: "Spot Suriname on South America's northern shoulder: tucked between Guyana and French Guiana, almost the entire country is lush green rainforest.",
    },
    krisA3: {
      expression: 'curious',
      text: "Earth's highest forest-cover percentage, South America's only Dutch-speaking country, and a mosque standing right next to a synagogue—let's explore!",
    },
  },
  chapters: {
    flag: {
      intro:
        'Adopted at independence on **25 November 1975**, Suriname’s national flag was selected from a nationwide design competition—winning design by **Jack Pinas**—to unite a richly multicultural young republic.',
      adoptedDate: '25 November 1975',
      designerOrOrigin: 'Jack Pinas (winner of 1975 national competition)',
      overview:
        'A **2:3** horizontal arrangement of green, thin white, double-wide crimson red, thin white, and green bands (1:0.5:2:0.5:1 ratio), centring a large five-pointed golden-yellow star.',
      symbolsAndColors: [
        {
          name: 'Green Outer Bands',
          hex: '#377E3F',
          proportionNote: 'Top and bottom bands',
          officialMeaning: 'Symbolises **fertility of the land**, lush rainforests, and **hope**.',
        },
        {
          name: 'Crimson Red Central Band',
          hex: '#B40A2D',
          proportionNote: 'Double-wide central band',
          officialMeaning: 'Stands for **progress**, **love**, and the energy driving national development.',
        },
        {
          name: 'White Inner Stripes',
          hex: '#FFFFFF',
          proportionNote: 'Thin fimbriations flanking the red band',
          officialMeaning: 'Represents **justice** and **freedom**.',
        },
        {
          name: 'Golden Five-Pointed Star',
          hex: '#ECC81D',
          proportionNote: 'Centred on the red band',
          officialMeaning:
            'Symbolises **golden unity** and the bright future shared by all ethnic groups—and its **five points** also evoke the five continents from which Surinamese people trace their roots.',
        },
      ],
      evolution: [
        {
          era: '1959–1975',
          title: 'Five-Star Autonomous Suriname Flag',
          summary:
            'Featured five coloured stars (black, brown, yellow, red, white) linked by an oval ring on a white field to represent the country’s diverse peoples.',
          colors: ['#FFFFFF', '#000000', '#B40A2D', '#ECC81D'],
          layout: 'emblem',
        },
        {
          era: '1975–Present',
          title: 'Golden Star Independence Flag',
          summary:
            'Adopted on 25 November 1975, uniting the five-star diversity ideal into one bright golden star on red, white, and green stripes.',
          colors: ['#377E3F', '#FFFFFF', '#B40A2D', '#ECC81D'],
          layout: 'horizontal',
        },
      ],
      recap: [
        'Adopted at independence on 25 November 1975 in a 2:3 ratio.',
        'Green stands for fertility and hope, red for progress and love, and white for justice and freedom.',
        'The golden five-pointed star symbolises national unity across diverse cultural roots.',
      ],
      krisCommentary: {
        intro: {
          expression: 'happy',
          text: "Look how cleanly Suriname's 1975 flag balances bold colour—a double-wide red stripe framed by crisp white lines and deep rainforest green.",
        },
        anatomy: {
          expression: 'explaining',
          text: "That large golden star sits squarely in the centre, reminding citizens that unity is stronger than division.",
        },
        meanings: {
          expression: 'curious',
          text: "Before 1975, Suriname flew a white flag with five different-coloured stars joined by a black oval—one for each major heritage group.",
        },
        evolution: {
          expression: 'proud',
          text: "Designer Jack Pinas merged those five colours into one radiant five-pointed star when Suriname became independent in 1975.",
        },
        recap: {
          expression: 'determined',
          text: "On to Chapter 02—discover how Maroon freedom fighters, Dutch traders, and Asian migrants shaped Suriname.",
        },
      },
    },
    history: {
      intro:
        'Shaped by Indigenous **Arawak**, **Carib**, and **Trio** nations, fierce **Maroon** self-liberation, Dutch plantation polders, and Asian contract labourers, Suriname achieved peaceful independence from the Netherlands in **1975**.',
      ancientRoots:
        'Indigenous **Lokono (Arawak)**, **Kali’na (Carib)**, **Trio**, and **Wayana** peoples fished coastal estuaries and farmed cassava in the interior rainforest millennia before European ships arrived.',
      milestones: [
        {
          period: '1651–1667',
          title: 'English Settlement to Dutch Colony (Treaty of Breda)',
          summary:
            'English settlers built sugar plantations along the Suriname River in **1651**, before Dutch forces captured the colony in **1667**—trading it formally in the **Treaty of Breda** in exchange for **New Amsterdam (New York)**!',
          keyFigure: 'Abraham Crijnssen',
        },
        {
          period: '1700s–1954',
          title: 'Maroon Freedom Treaties, Emancipation & Diverse Arrivals',
          summary:
            'Enslaved Africans who escaped into the deep rainforest formed independent **Maroon** nations (such as **Ndyuka** and **Saramaka**) that won peace treaties in the **1760s**. After **1863** abolition, **Hindustani (Indian)**, **Javanese (Indonesian)**, and Chinese workers arrived.',
          keyFigure: 'Boni & Alabi (Maroon Leaders)',
        },
        {
          period: '1975–Present',
          title: 'Independence & Constitutional Republic',
          summary:
            'Led by **Henck Arron** and **Johan Ferrier**, Suriname became an independent republic on **25 November 1975**.',
          keyFigure: 'Henck Arron & Johan Ferrier',
        },
      ],
      modernNation:
        'Modern Suriname relies on gold, bauxite legacy, offshore oil exploration, timber, and ecotourism—while protecting nearly all of its Amazonian canopy.',
      recap: [
        'In 1667, the Netherlands traded New Amsterdam (New York) for Suriname in the Treaty of Breda.',
        'Escaped African Maroon communities won autonomy treaties in the 1760s and preserve vibrant forest cultures.',
        'Suriname gained independence from the Netherlands on 25 November 1975.',
      ],
      krisCommentary: {
        intro: {
          expression: 'surprised',
          text: "Wait until you hear this 1667 real-estate swap: in the Treaty of Breda, the Dutch kept sugar-rich Suriname and let Britain keep New Amsterdam—now New York City.",
        },
        roots: {
          expression: 'proud',
          text: "Over 100 years before slavery ended on the coast, brave Maroon communities built free villages deep up the Suriname and Marowijne rivers.",
        },
        timeline: {
          expression: 'explaining',
          text: "Because the Netherlands also ruled Indonesia, thousands of Javanese families moved to Suriname—giving Paramaribo amazing Indonesian satay and bakmi alongside Indian roti.",
        },
        modern: {
          expression: 'happy',
          text: "Alongside Dutch in schools and government, nearly everyone speaks 'Sranan Tongo', a lively local creole language that bridges every community.",
        },
        recap: {
          expression: 'determined',
          text: "Let's explore Chapter 03—Paramaribo's white wooden houses and the vast Central Suriname Nature Reserve.",
        },
      },
    },
    country: {
      intro:
        'Smallest sovereign state in South America (**163,820 km²**), Suriname is almost entirely covered by **unbroken tropical rainforest** stretching south from a narrow coastal plain to the Brazilian border.',
      landscapeOverview:
        'Most Surinamese live along the flat northern **coastal plain** beside the **Suriname**, **Coppename**, and **Marowijne** rivers. Southward rises the vast **Guiana Shield** interior—crowned by **Julianatop (1,286 m)**, dramatic granite **inselberg** domes like **Voltzberg**, and the giant **Brokopondo Reservoir**.',
      climateAndEcosystems:
        'Equatorial warmth and abundant rain nourish **~93% forest cover**, sheltering jaguars, giant river otters, three-toed sloths, scarlet macaws, and nesting **leatherback sea turtles** at **Galibi**.',
      features: [
        {
          name: 'Central Suriname Nature Reserve',
          category: 'National Park',
          coords: [-56.25, 4.0],
          metric: '16,000 km² UNESCO primary rainforest',
          summary: 'Vast untouched Guiana Shield wilderness protecting Voltzberg granite dome, Raleighvallen rapids, and 400+ bird species.',
        },
        {
          name: 'Historic Inner City of Paramaribo',
          category: 'Landmark',
          coords: [-55.15, 5.825],
          metric: 'UNESCO 17th–19th-century wooden city',
          summary: 'Grand whitewashed Dutch-Surinamese timber buildings, Fort Zeelandia, and brick-and-shell avenues along the Suriname River.',
        },
        {
          name: 'Julianatop',
          category: 'Mountain',
          coords: [-56.5333, 3.6833],
          metric: '1,286 m (highest peak in Suriname)',
          summary: 'Remote forested summit rising in the Wilhelmina Mountains of central Suriname.',
        },
      ],
      majorCities: [
        { name: 'Paramaribo', role: 'UNESCO Wooden Capital & Port', coords: [-55.2038, 5.852] },
        { name: 'Lelydorp', role: 'Wanica Agricultural & Suburban Hub', coords: [-55.2167, 5.7] },
        { name: 'Nieuw Nickerie', role: 'Western Rice-Growing Border Port', coords: [-56.9833, 5.9333] },
      ],
      recap: [
        'Suriname has the highest forest-cover percentage on Earth (~93%).',
        'UNESCO-listed Central Suriname Nature Reserve spans 16,000 km² of untouched rainforest.',
        'Julianatop (1,286 m) is the highest peak in the interior Wilhelmina Mountains.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Picture a country almost the size of Florida where more than nine-tenths of the land is still deep, unbroken Amazonian forest.",
        },
        landscape: {
          expression: 'curious',
          text: "Above the rainforest canopy in Central Suriname Nature Reserve pokes Voltzberg—a smooth bare granite dome where bright orange cock-of-the-rock birds dance.",
        },
        climate: {
          expression: 'happy',
          text: "Along the northeastern beaches at Galibi, giant leatherback sea turtles haul ashore under the stars to lay eggs.",
        },
        landmarks: {
          expression: 'proud',
          text: "Walk through historic Paramaribo and you'll admire Europe-meets-Caribbean wooden mansions painted crisp white with wide shaded verandas.",
        },
        recap: {
          expression: 'happy',
          text: "Ready for Chapter 04? Let's discover Earth's greenest forest record and Paramaribo's famous street of peaceful neighbours.",
        },
      },
    },
    didYouKnow: {
      intro:
        'A world-leading forest crown, a mosque and synagogue standing side by side, and a historic riverside settlement await in Chapter 04.',
      items: [
        {
          category: 'Nature',
          title: 'Highest Forest Cover of Any Country on Earth (~93%)',
          detail:
            'According to UN FAO forest data, **over 93% of Suriname’s land area is covered by forest**—the highest proportion of any sovereign nation on the planet, making Suriname a vital global carbon sink.',
        },
        {
          category: 'Culture',
          title: 'A Mosque and Synagogue Standing Side by Side in Paramaribo',
          detail:
            'On **Keizerstraat** in downtown Paramaribo, the **Neveh Shalom Synagogue** (built 1723/1842) and the towering **Mosque Keizerstraat** stand literally next door to each other—sharing parking and celebrating religious harmony.',
        },
        {
          category: 'Architecture',
          title: 'Paramaribo’s White Wooden Cathedral & *Jodensavanne*',
          detail:
            'Paramaribo’s **Saint Peter and Paul Cathedral** (1885) is built entirely of local **cedar and greenheart wood** inside and out, while upriver **Jodensavanne** (1650s) preserves a UNESCO-listed historic Jewish plantation settlement.',
        },
      ],
      recap: [
        'Suriname holds Earth’s highest national forest cover at ~93%.',
        'On Paramaribo’s Keizerstraat, a historic synagogue and mosque stand side by side.',
        'Saint Peter and Paul Cathedral is a massive timber landmark in UNESCO-listed Paramaribo.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Over 93% rainforest and a famous street of religious harmony—Suriname is full of inspiring surprises.",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Out of nearly 200 countries on Earth, Suriname ranks number one for percentage of land covered by trees—absorbing more carbon than its economy emits.",
        },
        discoveriesB: {
          expression: 'happy',
          text: "And on Keizerstraat in Paramaribo, worshippers leaving Friday prayers and Shabbat services greet each other like old neighbours.",
        },
        recap: {
          expression: 'proud',
          text: "Suriname is stamped in MY ATLAS. Next, we head south to the rolling grasslands and Sun of May in Uruguay.",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Earth's greenest forest canopy, wooden Paramaribo, and golden unity star—Suriname is stamped in MY ATLAS.",
  },
  sources: [
    { title: 'Suriname Country Profile, History & Geography', publisher: 'Encyclopædia Britannica', url: 'https://www.britannica.com/place/Suriname', year: '2024' },
    { title: 'Historic Inner City of Paramaribo & Central Suriname Nature Reserve', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org', year: '2024' },
    { title: 'Suriname Forest Cover & Country Overview', publisher: 'World Bank / FAO', url: 'https://www.worldbank.org/en/country/suriname', year: '2024' },
  ],
};
