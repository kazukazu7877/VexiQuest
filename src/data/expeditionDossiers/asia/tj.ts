import type { CountryExpeditionDossier } from '../../../types/expedition';

export const TAJIKISTAN_DOSSIER: CountryExpeditionDossier = {
  code: 'tj',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Where **towering Pamir ice peaks soar past seven thousand metres** above glacial valleys and Silk Road caravans once wound past **5,500-year-old Sarazm**, Tajikistan is the mountainous heartland of Persian-speaking Central Asia.',
    locationExplanation:
      'Tucked in southeastern **Central Asia**, landlocked Tajikistan borders **Uzbekistan** to the west, **Kyrgyzstan** to the north, **China** across the Pamirs to the east, and **Afghanistan** along the Panj and Amu Darya rivers to the south.',
    nationalHighlight:
      'The **Pamir "Roof of the World"**, **Fedchenko Glacier** (Earth’s longest non-polar glacier), the **golden Samanid crown** on its flag, and Persian golden-age poets like **Rudaki** define Tajikistan.',
    krisA1: {
      expression: 'friendly',
      text: "Salom! Welcome to Tajikistan—spot that gleaming **golden crown arched by seven five-pointed stars** perched across a wide snow-white band!",
    },
    krisA2: {
      expression: 'explaining',
      text: "Zoom in on the relief map: **93% of Tajikistan** rises into rugged alpine peaks—climbers call the eastern **Pamir Mountains** the **Roof of the World**.",
    },
    krisA3: {
      expression: 'curious',
      text: "Wait until you hear how a **77-kilometre river of ice** winds through those peaks—and why the capital **Dushanbe** literally means **Monday**! Let's go.",
    },
  },
  chapters: {
    flag: {
      intro:
        'Adopted on **24 November 1992** after independence from the Soviet Union, Tajikistan’s flag arranges **red, wider white, and green** horizontal stripes (`2:3:2` height ratio) bearing a **golden Samanid crown** arched by **seven gold stars**.',
      adoptedDate: '24 November 1992',
      designerOrOrigin: 'Designed by artist Zuhur Habibullaev and team following a 1992 national competition',
      overview:
        'Drawn in **1:2** proportion, the middle **white** stripe measures **one-and-a-half times** taller (`3/7`) than the outer red and green bands (`2/7` each), echoing historic Iranian tricolour tones while setting a golden stylized crown and star arc cleanly at the centre.',
      symbolsAndColors: [
        {
          name: 'Crimson Red Top Stripe',
          hex: '#CC0000',
          proportionNote: 'Top horizontal band (2/7 height)',
          officialMeaning:
            'Symbolises **sovereignty, freedom**, and the **rising sun** over high peaks.',
        },
        {
          name: 'Wide Snow-White Middle Band',
          hex: '#FFFFFF',
          proportionNote: 'Wider central band (3/7 height — 2:3:2 proportions)',
          officialMeaning:
            'Honours **purity, snow-capped Pamir summits**, and Tajikistan’s valuable **cotton** harvests.',
        },
        {
          name: 'Emerald Green Bottom Stripe',
          hex: '#006600',
          proportionNote: 'Bottom horizontal band (2/7 height)',
          officialMeaning:
            'Celebrates **fertile river valleys**, orchards, and the natural rebirth of **Nowruz** spring.',
        },
        {
          name: 'Golden Crown & Seven Five-Pointed Stars',
          hex: '#F8C300',
          proportionNote: 'Centred stylized royal crown beneath seven arched gold stars',
          officialMeaning:
            'Recalls the **Samanid dynasty** (golden age of Tajik-Persian culture), while **seven** signifies perfection and the historic regions/heavenly spheres of Persian tradition.',
        },
      ],
      evolution: [
        {
          era: '1953–1991',
          title: 'Tajik SSR Hammer-and-Sickle Banner',
          summary:
            'During the Soviet era, Tajikistan flew a red flag striped horizontally in white and green—preserving the exact three-colour palette kept later without Soviet emblems.',
          colors: ['#CC0000', '#FFFFFF', '#006600', '#F8C300'],
          layout: 'horizontal',
        },
        {
          era: '1991–1992',
          title: 'Brief Post-Soviet Hammerless Transition Banner',
          summary:
            'For roughly fourteen months after declaring independence in September 1991, Tajikistan removed the hammer and sickle while retaining the Soviet-era stripe layout.',
          colors: ['#CC0000', '#FFFFFF', '#006600'],
          layout: 'horizontal',
        },
        {
          era: '1992–Present',
          title: 'Samanid Crown & Seven Stars National Flag',
          summary:
            'Adopted in November 1992 in crisp 2:3:2 red-white-green proportions crowned with gold emblemry celebrating ancient Samanid heritage.',
          colors: ['#CC0000', '#FFFFFF', '#006600', '#F8C300'],
          layout: 'horizontal',
        },
      ],
      recap: [
        'Proportioned 1:2 with 2:3:2 red, wider white, and green horizontal stripes adopted on 24 November 1992.',
        'The golden crown honours the medieval Samanid Empire; seven stars represent perfection in Persian-Tajik lore.',
        'White highlights Pamir mountain snow and purity, while green marks lush valley orchards.',
      ],
      krisCommentary: {
        intro: {
          expression: 'curious',
          text: "Spot the smart geometric twist separating **Tajikistan** from **Hungary** and **Iran**! Tajikistan's white stripe stretches **50% wider** than its red and green stripes (`2:3:2`).",
        },
        anatomy: {
          expression: 'explaining',
          text: "Count the seven golden stars arching smoothly like a rainbow over that stylized three-peaked **Samanid crown**—and look closely at the crown's base showing stylized lotus-petals of **Tajik** identity (since *toj* means **crown** in Persian!).",
        },
        meanings: {
          expression: 'happy',
          text: "Wait—did you catch that wordplay?! **Tajikistan** literally connects to *toj* ('crown')—so putting a bright golden **crown** at the flag's heart matches the country's very name!",
        },
        evolution: {
          expression: 'surprised',
          text: "Even before 1991, Tajikistan's Soviet-era flag featured **red, white, and green** bars—allowing artists in 1992 to keep familiar mountain-snow and valley-green colours while restoring the Samanid emblem!",
        },
        recap: {
          expression: 'determined',
          text: "Time to explore 5,500-year-old **Sarazm**, **Samanid scholars**, and modern Tajikistan in Chapter 02.",
        },
      },
    },
    history: {
      intro:
        'Rooted in Bronze Age **Sarazm**, ancient **Bactria and Sogdia**, and the luminous 9th–10th century **Samanid Empire**, Tajikistan entered the Russian sphere in the late 1800s, became a **Soviet republic (1929)**, won **1991 independence**, and rebuilt after a painful civil war.',
      ancientRoots:
        'Dating back to **3500 BCE**, **Sarazm** mined turquoise and copper along the Zeravshan Valley; centuries later, Sogdian Silk Road traders linked China and Persia before **Ismoil Somoni’s Samanid Empire (819–999)** revived **New Persian literature**, patronizing **Rudaki** and polymath physician **Ibn Sina (Avicenna)**.',
      milestones: [
        {
          period: '875–999 CE',
          title: 'The Samanid Golden Age of Literature & Science',
          summary:
            'Ruling Transoxiana and Khorasan from Bukhara and Samarkand, **Ismoil Somoni** fostered a Persian-Tajik cultural renaissance led by poet **Rudaki** and medical philosopher **Ibn Sina**.',
          keyFigure: 'Ismoil Somoni',
        },
        {
          period: '1924–1991',
          title: 'Soviet Republic & 1991 Independence',
          summary:
            'Formed as an autonomous republic in 1924 and full **Tajik SSR** in **1929**, Tajikistan gained sovereign independence upon the USSR’s breakup on **9 September 1991**.',
        },
        {
          period: '1992–Present',
          title: 'Civil War Peace Accord & Hydropower Development',
          summary:
            'After a devastating **1992–1997 civil war** ended via UN-backed peace accords, Tajikistan stabilized under President Emomali Rahmon while investing in giant mountain hydroelectric dams such as **Nurek** and **Rogun**.',
          keyFigure: 'Emomali Rahmon',
        },
      ],
      modernNation:
        'Closely tied to Central Asian trade and labour remittances alongside enormous **glacial hydropower** potential, Tajikistan cherishes its Persian-Tajik literary identity distinct from Turkic-speaking neighbours.',
      recap: [
        'UNESCO-listed Sarazm reveals 5,500-year-old metallurgy and Silk Road beginnings in the Zeravshan Valley.',
        'Ismoil Somoni’s Samanid Empire nurtured Persian poetry (Rudaki) and science (Avicenna).',
        'Independent since 9 September 1991, Tajikistan recovered from a 1992–1997 conflict to develop major mountain hydropower.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Unlike its four Turkic-speaking Central Asian neighbours, **Tajikistan** speaks **Tajik**, a close cousin of **Persian**—tracing straight back to Sogdian oases and the **Samanid golden age**.",
        },
        roots: {
          expression: 'curious',
          text: "More than a thousand years ago, blind poet **Rudaki** and physician **Ibn Sina** (*Avicenna*) wrote verses and medical textbooks still studied across universities worldwide.",
        },
        timeline: {
          expression: 'friendly',
          text: "Because **1929 Soviet border-drawing** placed historic Persian-speaking cities like **Samarkand** and **Bukhara** inside neighbouring Uzbekistan, Tajikistan honours **Ismoil Somoni**—the Samanid founder—everywhere from mountain peaks to its **Somoni currency**!",
        },
        modern: {
          expression: 'surprised',
          text: "Towering at **300 metres**, Tajikistan's earthfill **Nurek Dam** stood for decades as the **tallest dam on Earth**—harnessing roaring snowmelt rivers to light the country!",
        },
        recap: {
          expression: 'determined',
          text: "Grab warm mittens—let's climb past **7,495-metre summits** and **77-km glaciers** in Chapter 03.",
        },
      },
    },
    country: {
      intro:
        'Roughly **93% mountainous** with over half the country lying above **3,000 metres**, Tajikistan forms a dramatic alpine fortress of icy glaciers, deep river gorges, and glowing turquoise mountain lakes.',
      landscapeOverview:
        'The eastern **Pamir** plateau merges westward into the jagged **Alay**, **Turkestan**, **Zeravshan**, and **Fann** ranges—culminating at **Ismoil Somoni Peak (7,495 m)**—while fertile western lowlands around **Dushanbe** and northern **Fergana Valley** (**Khujand**) gather melting snow via the **Amu Darya** and **Syr Darya** tributaries.',
      climateAndEcosystems:
        'Steep elevation creates striking vertical zones: hot arid summer valleys (`40 °C`) sit just hours below **permanent alpine glaciers** sustaining rare **snow leopards**, curved-horn **Marco Polo argali sheep**, and high-altitude **tugai** riverbank thickets.',
      features: [
        {
          name: 'Ismoil Somoni Peak (Pamir Range)',
          category: 'Mountain',
          coords: [72.016, 38.943],
          metric: '7,495 m — highest summit in Tajikistan and the Pamirs',
          summary: 'Glaciated high-Pamir pyramid dominating Tajikistan’s alpine frontier.',
        },
        {
          name: 'Fedchenko Glacier',
          category: 'Mountain',
          coords: [72.22, 38.78],
          metric: '~77 km long — Earth’s longest glacier outside polar regions',
          summary: 'Colossal river of ancient ice carving down the Yazgulem Range inside the Pamirs.',
        },
        {
          name: 'Lake Sarez',
          category: 'Lake',
          coords: [72.75, 38.2],
          metric: '~55 km narrow sapphire alpine lake at 3,263 m elevation',
          summary: 'Deep emerald-blue Pamir lake born suddenly in 1911 when an earthquake triggered a massive rockslide dam.',
        },
        {
          name: 'Lake Iskanderkul',
          category: 'Lake',
          coords: [68.37, 39.07],
          metric: 'Glacial Fann Mountains lake at ~2,195 m elevation',
          summary: 'Vibrant turquoise mountain jewel named after Alexander the Great (*Iskander*), framed by rugged red cliffs.',
        },
        {
          name: 'Sarazm Proto-Urban Site',
          category: 'Landmark',
          coords: [67.458, 39.508],
          metric: 'UNESCO ~5,500-year-old Bronze Age mining & farming town',
          summary: 'Early Zeravshan Valley crossroads revealing bronze smelting, lapis lazuli beads, and mudbrick granaries.',
        },
      ],
      majorCities: [
        { name: 'Dushanbe', role: 'Valley Capital & Botanical Boulevard City', coords: [68.787, 38.5598] },
        { name: 'Khujand', role: 'Ancient Syr Darya & Fergana Valley Silk Road Hub', coords: [69.6222, 40.2826] },
        { name: 'Bokhtar', role: 'Southern Vakhsh Agricultural & Cotton Centre', coords: [68.781, 37.8364] },
        { name: 'Khorugh', role: 'Pamir Highway Mountain Crossroads Town', coords: [71.553, 37.4897] },
      ],
      recap: [
        'Mountains cover roughly 93% of Tajikistan, led by 7,495-metre Ismoil Somoni Peak.',
        'At ~77 km long, the Pamirs’ Fedchenko Glacier is the longest non-polar glacier on Earth.',
        'Scenic Fann alpine lakes like Iskanderkul contrast with the high eastern Pamir Plateau.',
      ],
      krisCommentary: {
        intro: {
          expression: 'surprised',
          text: "Picture an entire nation tilted upright into the clouds: **93% mountains** and more than **half the land sitting higher than 3,000 metres** above sea level!",
        },
        landscape: {
          expression: 'explaining',
          text: "High in the Pamirs winds the **77-km Fedchenko Glacier**—Earth's **longest glacier anywhere outside Greenland and Antarctica**—slowly melting to water cotton and orchards far downstream along the Amu Darya.",
        },
        climate: {
          expression: 'curious',
          text: "High above **4,000 metres** along the eastern Pamir border roam majestic **Marco Polo sheep**—famed for giant corkscrew horns curling over **1.5 metres** around.",
        },
        landmarks: {
          expression: 'happy',
          text: "Check out the famous **Pamir Highway (M41)** winding past **Khorugh** through passes topping **4,655 metres**—one of the highest paved mountain roads on Earth!",
        },
        recap: {
          expression: 'determined',
          text: "Ready to learn why Dushanbe means **Monday**, how **Lake Sarez** appeared overnight, and why **Tajik *osh* pilaf** unites neighbours in Chapter 04?",
        },
      },
    },
    didYouKnow: {
      intro:
        'A capital named after a weekday market, a giant lake created in one devastating night, and UNESCO-listed festive pilaf highlight Tajikistan.',
      items: [
        {
          category: 'Culture',
          title: 'Capital City **Dushanbe** Literally Means **"Monday"** in Tajik',
          detail:
            'Before expanding into Tajikistan’s tree-lined capital in the 1920s, **Dushanbe** (*Du-shanbe*, literally "two days after Saturday") was a small crossroads village famous for its bustling **Monday bazaar** where mountain farmers traded fruit, wool, and spices.',
        },
        {
          category: 'Nature',
          title: 'Earth’s Youngest Giant Alpine Lake (*Sarez*) Formed Overnight in 1911',
          detail:
            'On **18 February 1911**, a massive **7.4-magnitude earthquake** collapsed an entire mountainside across the **Murgab River**—forming the **567-metre-tall Usoi natural landslide dam** and birthing **55-km Lake Sarez** deep inside the Pamirs.',
        },
        {
          category: 'Food',
          title: 'Communal *Oshi Palav* Rice Pilaf Joined UNESCO’s Heritage List',
          detail:
            'Known affectionately as the **"King of Meals"** (*Oshi Palav*), Tajikistan’s rich spiced **rice, yellow-carrot, onion, and tender lamb** dish cooked in iron *qazan* cauldrons brings extended neighbourhoods together—earning **UNESCO Intangible Cultural Heritage** recognition in **2016**.',
        },
      ],
      recap: [
        'Dushanbe takes its name directly from the Tajik word for Monday—honouring its historic weekly bazaar.',
        'Lake Sarez formed in 1911 when an earthquake landslide sealed a deep Pamir canyon.',
        'UNESCO-listed *Oshi Palav* (*plov*) unites communities around steaming cast-iron cauldrons.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "A city named **Monday**, an earthquake-made lake, and golden carrot pilaf—Chapter 04!",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Wait until you taste yellow-carrot **Oshi Palav** cooked in Dushanbe's open-air teahouses (*choykhona*)—yellow carrots add sweet earthy colour completely different from orange supermarket carrots!",
        },
        discoveriesB: {
          expression: 'curious',
          text: "And imagine geologists monitoring **Lake Sarez** today: at **567 metres tall**, the natural **Usoi Dam** holding back billions of cubic metres of Pamir snowmelt is taller than every skyscraper in Europe.",
        },
        recap: {
          expression: 'proud',
          text: "Rahmat! Tajikistan's snowy Pamir peaks and golden crown are stamped in MY ATLAS!",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Pamir 'Roof of the World' peaks, 77-km Fedchenko Glacier, and Dushanbe's Monday roots—Tajikistan is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Proto-Urban Site of Sarazm & Tajik National Park (Mountains of the Pamirs)', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/tj', year: '2024' },
    { title: 'Tajikistan Geography, Flag & History', publisher: 'Encyclopaedia Britannica', url: 'https://www.britannica.com/place/Tajikistan', year: '2024' },
    { title: 'Oshi Palav Traditional Meal & Communities', publisher: 'UNESCO Intangible Cultural Heritage', url: 'https://ich.unesco.org/en/RL/oshi-palav-a-traditional-meal-and-its-social-and-cultural-contexts-in-tajikistan-01191', year: '2023' },
  ],
};
