import type { CountryExpeditionDossier } from '../../../types/expedition';

export const MALAYSIA_DOSSIER: CountryExpeditionDossier = {
  code: 'my',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Split across the **South China Sea** between bustling **Malay Peninsula** spice straits and towering **Borneo** rainforest canopies hosting orangutans and Earth’s largest cave chamber, Malaysia unites Malay, Chinese, Indian, and indigenous traditions.',
    locationExplanation:
      'Straddling vital **Strait of Malacca** shipping lanes in South-Eastern Asia, **Peninsular Malaysia** borders Thailand and bridges down to Singapore while **East Malaysia (Sabah & Sarawak)** shares giant **Borneo** with Brunei and Indonesia.',
    nationalHighlight:
      'Known affectionately as **Jalur Gemilang** ("Stripes of Glory"), Malaysia pairs sleek skyscrapers like Kuala Lumpur’s **Petronas Twin Towers** with **130-million-year-old Borneo jungles** and towering **Mount Kinabalu (4,095 m)**.',
    krisA1: {
      expression: 'friendly',
      text: "Selamat datang! Welcome to Malaysia! Count carefully—**fourteen red-and-white stripes** and a **14-pointed golden star** beside a bright royal crescent!",
    },
    krisA2: {
      expression: 'explaining',
      text: "Notice something super cool on the map: Malaysia sits neatly in **TWO separated halves**—Peninsular West Malaysia beside the Strait of Malacca, plus rugged Borneo East Malaysia across the South China Sea!",
    },
    krisA3: {
      expression: 'curious',
      text: "Ready to step inside an underground Sarawak cave cavern so colossal forty jetliners could park inside—plus explore Malacca's historic spice trade? Let's start!",
    },
  },
  chapters: {
    flag: {
      intro:
        'Unfurled on **16 September 1963** when Malaya united with **Sabah, Sarawak, and Singapore** (originally 14 stars/stripes, preserved after 1965 as **13 states + Federal Territories**), Malaysia’s **Jalur Gemilang** descends directly from architect **Mohamed Hamzah’s** winning 1949 Federation design.',
      adoptedDate: '16 September 1963 (original 11-stripe Malaya version adopted 26 May 1950; named *Jalur Gemilang* in 1997)',
      designerOrOrigin: 'Designed by Public Works architect Mohamed Hamzah (1949 competition); expanded to 14 points in 1963',
      overview:
        'Fourteen alternating horizontal stripes of red and white in 1:2 ratio paired with a dark royal-blue upper-hoist canton holding a golden crescent and 14-pointed star (*Bintang Persekutuan*).',
      symbolsAndColors: [
        {
          name: '14 Red & White Horizontal Stripes',
          hex: '#CC0001',
          proportionNote: 'Alternating 7 crimson (#CC0001) and 7 white (#FFFFFF) bars',
          officialMeaning:
            'Represent equal federated status of Malaysia’s **13 member states** plus the **Federal Territories** (*Kuala Lumpur, Putrajaya, Labuan*); red expresses courage, white purity.',
        },
        {
          name: 'Dark Blue Canton',
          hex: '#010066',
          proportionNote: 'Upper-hoist box spanning top 8 stripes',
          officialMeaning:
            'Symbolises the enduring **unity and harmony** binding Malaysia’s diverse communities together.',
        },
        {
          name: 'Golden Crescent & 14-Point Star',
          hex: '#FFCC00',
          proportionNote: 'Centred in royal-blue canton',
          officialMeaning:
            'Golden yellow marks royal Malay sovereignty; the **crescent** honours **Islam** as the federation’s official religion alongside constitutional religious freedom; the **14-pointed star** symbolises unity across all 13 states and the Federal Territories.',
        },
      ],
      evolution: [
        {
          era: '1950–1963',
          title: 'Federation of Malaya 11-Stripe & 11-Point Star Flag',
          summary:
            'Won by 29-year-old Johor architect **Mohamed Hamzah** ahead of 31 August 1957 *Merdeka*, carrying 11 stripes and an 11-point star for the 11 Malayan states.',
          colors: ['#CC0001', '#FFFFFF', '#010066'],
          layout: 'canton',
        },
        {
          era: '1963–Present',
          title: '14-Stripe *Jalur Gemilang* ("Stripes of Glory")',
          summary:
            'Expanded to 14 points/stripes upon forming Malaysia in 1963—and reinterpreted cleanly after Singapore’s 1965 separation so the 14th bar honours the Federal Territories.',
          colors: ['#CC0001', '#FFFFFF', '#FFCC00'],
          layout: 'canton',
        },
      ],
      recap: [
        'Affectionately named Jalur Gemilang ("Stripes of Glory") in 1997.',
        'Fourteen stripes and fourteen star points represent Malaysia’s 13 states plus Federal Territories.',
        'Note the clear difference from US/Liberia flags: Malaysia sets a golden crescent + 14-point star inside deep blue rather than white five-pointed stars.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Don't let horizontal red-and-white stripes trip you up! Spot the **bright golden moon crescent and crisp 14-point sunburst** cleanly inside dark royal blue—that's unmistakably Malaysia's *Jalur Gemilang*!",
        },
        anatomy: {
          expression: 'curious',
          text: "Wait—what happened in 1965 when Singapore became independent after uniting in 1963? Rather than cutting a stripe back off, Malaysia smartly dedicated the 14th stripe and star ray to its **Federal Territories** (*Kuala Lumpur, Putrajaya, Labuan*)!",
        },
        meanings: {
          expression: 'happy',
          text: "Back in 1950, young Johor engineer **Mohamed Hamzah** originally sketched only 11 stripes on blue-red—creating a classic still waved every 31 August!",
        },
        evolution: {
          expression: 'explaining',
          text: "In 1997, citizens gave their beloved banner the official poetic name **Jalur Gemilang**—literally 'Stripes of Glory'!",
        },
        recap: {
          expression: 'determined',
          text: "Next stop Chapter 02—let's step along Malacca's bustling spice port, tin-mining Kuala Lumpur, 1957 *Merdeka*, and 1963 unification!",
        },
      },
    },
    history: {
      intro:
        'Crossroads of ancient Hindu-Buddhist **Kedah Bujang Valley** smelters and the wealthy **15th-century Malacca Sultanate**, Malaysia navigated Portuguese, Dutch, and British rule before **Tunku Abdul Rahman** proclaimed **Merdeka** in **1957** and federated with **Sabah & Sarawak** in **1963**.',
      ancientRoots:
        'For over 1,500 years along the **Strait of Malacca**, early Kedah iron smelters (**Sungai Batu**) and coastal entrepôts welcomed ships from China, India, and Arabia—blossoming around **1400** when **Parameswara** founded **Malacca**, making Malay the trade *lingua franca* of maritime Southeast Asia.',
      milestones: [
        {
          period: '1511–1946',
          title: 'Portuguese, Dutch & British Straits Crossroads',
          summary:
            'Captured sequentially by Portugal (1511), the Netherlands (1641), and Britain (**Penang 1786**, **Treaty of 1824**), **British Malaya** boomed with tin mines and rubber estates—bringing thriving Chinese and Tamil Indian labour communities alongside indigenous Malays and Borneo peoples.',
          keyFigure: 'Parameswara & Yap Ah Loy',
        },
        {
          period: '1957 & 1963',
          title: '*Merdeka* Independence & Birth of Federation of Malaysia',
          summary:
            'Raising his hand seven times shouting **"Merdeka!"** in Kuala Lumpur on **31 August 1957**, founding Father **Tunku Abdul Rahman** later united Malaya with **Sabah, Sarawak, and Singapore** into **Malaysia** on **16 September 1963** (with Singapore parting peacefully in 1965).',
          keyFigure: 'Tunku Abdul Rahman',
        },
        {
          period: '1970s–Present',
          title: 'Industrial Asian Tiger & High-Tech Transformation',
          summary:
            'Rising from rubber and tin into global semiconductor assembly, **Petronas** energy, palm agriculture, and Kuala Lumpur–**Putrajaya** digital corridors, modern Malaysia balances federal parliamentary constitutional monarchy rotating kings every five years among nine state sultans!',
        },
      ],
      modernNation:
        'Uniquely rotating its head of state (**Yang di-Pertuan Agong**) every five years among nine hereditary Malay state rulers, Malaysia thrives on electronics manufacturing, Penang/KL cuisine, offshore energy, and multicultural tourism.',
      recap: [
        '15th-century Malacca turned the Malay language into Southeast Asia’s maritime trade bridge.',
        'Tunku Abdul Rahman declared Malaya’s independence (*Merdeka*) on 31 August 1957 before joining Sabah and Sarawak in 1963.',
        'Malaysia rotates its constitutional king every five years among nine state rulers.',
      ],
      krisCommentary: {
        intro: {
          expression: 'surprised',
          text: "Think about Malaysia's **rotational monarchy**: instead of one permanent family holding the crown forever, Malaysia's nine hereditary state **Sultans** elect one **Yang di-Pertuan Agong (King)** neatly every five years!",
        },
        roots: {
          expression: 'curious',
          text: "Check out **George Town (Penang)** and **Malacca (Melaka)**: historic UNESCO streets pack Peranakan shophouses, Hindu temples, Chinese clan *kongsi* halls, Dutch red squares, and white mosques side by side cleanly on one block!",
        },
        timeline: {
          expression: 'explaining',
          text: "Kuala Lumpur literally translates to **'Muddy Confluence'**—starting in 1857 as a humble jungle tin-prospecting camp where the Gombak and Klang rivers meet!",
        },
        modern: {
          expression: 'happy',
          text: "Because Malaysia celebrates **1957 *Merdeka* (Aug 31)** AND **1963 Malaysia Day (Sept 16)**, citizens enjoy two joyful national unity holidays every late summer!",
        },
        recap: {
          expression: 'determined',
          text: "Fly across the South China Sea onto Borneo's giant limestone caves and towering Mount Kinabalu in Chapter 03!",
        },
      },
    },
    country: {
      intro:
        'Divided into **Peninsular West Malaysia** (threaded down its centre by granite **Titiwangsa** highlands) and rugged **East Malaysia on Borneo** (soaring to **Mount Kinabalu** amidst limestone karst spires), Malaysia encompasses extraordinary biodiversity.',
      landscapeOverview:
        'Along the Malay Peninsula, emerald tea plantations in **Cameron Highlands** and ancient **Taman Negara** forests slope down toward busy west coast flats; **600 km eastward across the South China Sea**, Sarawak’s cavernous limestone **Mulu pinnacles** and Sabah’s lush jungle valleys soar abruptly to **Mount Kinabalu (4,095 m)**.',
      climateAndEcosystems:
        'Warm humid tropical monsoons nourish **130-million-year-old rainforests** predating even parts of the Amazon—sheltering wild **Bornean orangutans**, Malayan tigers, tiny **pygmy elephants**, **proboscis monkeys**, and giant foul-smelling **Rafflesia** blooms up to 1 metre wide.',
      features: [
        {
          name: 'Mount Kinabalu (Kinabalu Park, Sabah)',
          category: 'Mountain',
          coords: [116.558, 6.075],
          metric: '4,095 m (highest mountain between Himalayas & New Guinea)',
          summary: 'UNESCO granite pluton dome towering above pitcher-plant cloud forests across northern Borneo.',
        },
        {
          name: 'Gunung Mulu National Park & Sarawak Chamber',
          category: 'National Park',
          coords: [114.92, 4.04],
          metric: 'UNESCO razor karst pinnacles + world’s largest cave chamber by area',
          summary: 'Monumental limestone underground river systems hosting millions of wrinkly-lipped bats.',
        },
        {
          name: 'Historic Strait Towns — Melaka & George Town',
          category: 'Landmark',
          coords: [100.34, 5.41],
          metric: 'UNESCO twin multicultural maritime strait settlements',
          summary: 'Living Straits-Chinese, Malay, Indian, and colonial shophouse quarters facing the Strait of Malacca.',
        },
      ],
      majorCities: [
        { name: 'Kuala Lumpur', role: 'Twin-Towers National Capital & Hub', coords: [101.6869, 3.1390] },
        { name: 'Putrajaya', role: 'Planned Garden Administrative Capital', coords: [101.6964, 2.9264] },
        { name: 'George Town (Penang)', role: 'Northern Strait Island Cultural City', coords: [100.3327, 5.4141] },
        { name: 'Kota Kinabalu', role: 'Sabah Borneo Gateway Facing Mount Kinabalu', coords: [116.0753, 5.9804] },
      ],
      recap: [
        'Peninsular Malaysia and Borneo’s Sabah & Sarawak sit separated cleanly by roughly 600 km of the South China Sea.',
        'Mount Kinabalu in Sabah climbs to 4,095 m inside UNESCO-listed Kinabalu Park.',
        'Gunung Mulu National Park preserves extraordinary razor karst spires and vast subterranean river caverns.',
      ],
      krisCommentary: {
        intro: {
          expression: 'surprised',
          text: "Stand outside **Deer Cave** inside Sarawak's Gunung Mulu National Park every dusk—literally **two to three MILLION bats** spiral out skyward like spinning dragon ribbons heading to feast on jungle insects!",
        },
        landscape: {
          expression: 'curious',
          text: "Just steps deeper underground inside Mulu sits **Sarawak Chamber**: measuring **600 × 415 metres wide** without a single supporting column—big enough to hide over forty Boeing 747 jumbo jets inside dark mountain limestone!",
        },
        climate: {
          expression: 'explaining',
          text: "Out in Sabah, carnivorous **giant pitcher plants** (*Nepenthes rajah*) grow along cool Kinabalu mist slopes holding litres of rainwater!",
        },
        landmarks: {
          expression: 'happy',
          text: "And just 25 km south of Kuala Lumpur rises **Putrajaya**, Malaysia's serene lakeside planned administrative capital bridged cleanly to KLIA airport!",
        },
        recap: {
          expression: 'determined',
          text: "Check Earth's largest natural cave chamber, twin skyscrapers, and Penang street hawkers in Chapter 04!",
        },
      },
    },
    didYouKnow: {
      intro:
        'The planet’s biggest natural cave chamber by floor area, iconic 451.9-metre sky-bridged twin towers, and Earth’s heaviest single blossom make Malaysia unforgettable.',
      items: [
        {
          category: 'Geography',
          title: 'Sarawak Chamber Inside Gunung Mulu Is the World’s Largest Cave Room by Area',
          detail:
            'Hidden deep inside Borneo’s **Gunung Mulu National Park**, subterranean **Sarawak Chamber** stretches roughly **600 metres long, 415 metres wide, and 80+ metres tall**—the largest single cave chamber by surface area mapped anywhere on Earth.',
        },
        {
          category: 'Architecture',
          title: 'Kuala Lumpur’s *Petronas Twin Towers* Remain the Tallest Twin Buildings on Earth',
          detail:
            'Completed in **1998** climbing **451.9 metres** (88 storeys patterned geometrically on Islamic eight-point stars), the gleaming **Petronas Twin Towers** held the title of World’s Tallest Building until 2004 and remain Earth’s tallest twin skyscrapers linked by an iconic 41st/42nd-floor **Skybridge**.',
        },
        {
          category: 'Nature',
          title: 'Sabah & Peninsular Jungles Bloom With One-Metre-Wide *Rafflesia* Flowers',
          detail:
            'Growing parasitically inside wild forest vines without leaves, stems, or roots of their own, rare crimson mottled **Rafflesia** blossoms swell slowly over months before unfurling up to **100 cm across**—emitting a strong scent attracting carrion pollination flies.',
        },
      ],
      recap: [
        'Gunung Mulu’s Sarawak Chamber spans the largest cave chamber floor area measured anywhere on Earth.',
        'At 451.9 m, Kuala Lumpur’s Petronas Twin Towers stand as the tallest twin skyscrapers globally.',
        'Ancient Malaysian rainforests nurture giant *Rafflesia* blooms spanning up to a metre wide.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Colossal jumbo-jet caves, glittering 88-storey twin bridges, and metre-wide rainforest blooms—Chapter 04 shines!",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Notice a clever engineering detail inside KL's **Petronas Skybridge**: that glass bridge between Tower 1 and Tower 2 isn't bolted rigid—it sits on giant spherical sliding bearings so both towering skyscrapers sway gently in high wind without snapping!",
        },
        discoveriesB: {
          expression: 'happy',
          text: "Whether sipping smoky pulled milk-tea **teh tarik** ('pulled tea') poured dramatically shoulder-high or savouring aromatic *nasi lemak*, Penang and KL hawker streets are pure joy!",
        },
        recap: {
          expression: 'proud',
          text: "Terima kasih! Malaysia is stamped in MY ATLAS! Ready to sail northeast across the Sulu Sea to 7,641 Philippine islands?",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Fourteen-stripe *Jalur Gemilang*, Mount Kinabalu mists, and giant Sarawak caves—Malaysia is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Gunung Mulu National Park, Kinabalu Park & Melaka/George Town', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/my', year: '2024' },
    { title: 'Jalur Gemilang Design & Federation States', publisher: 'Government of Malaysia (malaysia.gov.my)', url: 'https://www.malaysia.gov.my', year: '2024' },
    { title: 'Malaysia Economic & Biodiversity Profile', publisher: 'World Bank / DOSM Malaysia', url: 'https://www.worldbank.org/en/country/malaysia', year: '2023' },
  ],
};
