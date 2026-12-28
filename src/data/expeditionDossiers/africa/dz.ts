import type { CountryExpeditionDossier } from '../../../types/expedition';

export const ALGERIA_DOSSIER: CountryExpeditionDossier = {
  code: 'dz',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Spanning Mediterranean cliffside cities down across towering Saharan sand seas and volcanic Hoggar massifs, Algeria is the largest country in Africa and the entire Arab world by land area.',
    locationExplanation:
      'Bordered north by the Mediterranean Sea between Morocco and Tunisia, Algeria stretches southward over 1,900 kilometres across the Sahara to meet Mauritania, Mali, Niger, and Libya.',
    nationalHighlight:
      'Roughly four-fifths of Algeria’s 2,381,741 km² lies within the Sahara Desert, sheltering ancient rock art at Tassili n’Ajjer alongside dense northern coastal valleys where over 90% of citizens live.',
    krisA1: {
      expression: 'friendly',
      text: "Salam! Welcome to Algeria! Notice how crisp that central red star and crescent look right along the dividing line between green and white!",
    },
    krisA2: {
      expression: 'explaining',
      text: "Trace north to south on the map: Algiers sits high on Mediterranean hillsides, then the Tell and Saharan Atlas ranges drop straight into the colossal Algerian Sahara.",
    },
    krisA3: {
      expression: 'curious',
      text: "Algeria holds the entire continent's largest land area—nearly ten times the size of Britain! Wait until you see Tassili n'Ajjer's 9,000-year-old desert cave paintings!",
    },
  },
  chapters: {
    flag: {
      intro:
        'Hoisted officially upon independence on **3 July 1962**, Algeria’s green-and-white vertical bicolour bearing a red crescent and five-pointed star grew out of anti-colonial nationalist banners designed in the late 1920s and 1930s.',
      adoptedDate: '3 July 1962 (historical nationalist design traced to 1928–1934)',
      designerOrOrigin: 'Attributed to Messali Hadj’s Étoile Nord-Africaine movement & stitched early by Émilie Busquant (1934)',
      overview:
        'Two equal vertical halves—emerald green on the hoist and pure white on the fly—charged at the centre in 2:3 proportion with a red crescent embracing a red five-pointed star.',
      symbolsAndColors: [
        {
          name: 'Hoist Green Half',
          hex: '#006633',
          proportionNote: 'Left vertical half',
          officialMeaning:
            'Symbolises Islam, the country’s fertile northern agricultural plains, and hope for prosperity.',
        },
        {
          name: 'Fly White Half',
          hex: '#FFFFFF',
          proportionNote: 'Right vertical half',
          officialMeaning:
            'Represents peace, purity, and integrity.',
        },
        {
          name: 'Red Crescent & Five-Pointed Star',
          hex: '#D21034',
          proportionNote: 'Centred across the vertical dividing seam',
          officialMeaning:
            'Crimson red honours the sacrifices of Algerians during the independence struggle, while the crescent and five-pointed star evoke the nation’s Islamic heritage and five Pillars of Islam.',
        },
      ],
      evolution: [
        {
          era: '1832–1847',
          title: 'Emir Abdelkader Resistance Banners',
          summary:
            'Emir Abdelkader’s western Algerian state carried green-and-white silk standards embossed with sovereignty inscriptions while resisting French conquest.',
          colors: ['#006633', '#FFFFFF'],
          layout: 'horizontal',
        },
        {
          era: '1934–1962',
          title: 'Nationalist & FLN Liberation Standard',
          summary:
            'Standardised in 1934 by Algerian nationalist circles and adopted by the National Liberation Front (FLN) throughout the 1954–1962 War of Independence.',
          colors: ['#006633', '#FFFFFF', '#D21034'],
          layout: 'vertical',
        },
        {
          era: '1962–Present',
          title: 'People’s Democratic Republic of Algeria Flag',
          summary:
            'Raised across Algiers on 3 July 1962 and formalised in constitutional law after independence.',
          colors: ['#006633', '#FFFFFF', '#D21034'],
          layout: 'vertical',
        },
      ],
      recap: [
        'Equal vertical green and white bands divide cleanly under a central red crescent and star.',
        'Formally raised upon independence on 3 July 1962 from earlier 1930s nationalist origins.',
        'Red commemorates independence sacrifices alongside green and white symbols of faith and peace.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Look closely at Algeria's centre seam: the star sits centered right over the vertical boundary line, while one tip crosses into green and four points gleam against white!",
        },
        anatomy: {
          expression: 'curious',
          text: "Historians note that green and white appeared together early in Emir Abdelkader's 1830s banners long before the 1930s nationalist stitching!",
        },
        meanings: {
          expression: 'happy',
          text: "Notice how red touches only the crescent and star rather than filling an entire stripe—keeping clean contrast across the centre!",
        },
        evolution: {
          expression: 'explaining',
          text: "Émilie Busquant sewed an early iconic silk prototype in 1934 that later inspired the wartime FLN freedom banner!",
        },
        recap: {
          expression: 'determined',
          text: "Next stop Chapter 02—Numidian cavalry, Roman Timgad marble arches, the Casbah of Algiers, and 1962 independence!",
        },
      },
    },
    history: {
      intro:
        'Amazigh (**Berber**) kingdoms of ancient **Numidia**, Roman Mediterranean cities, trans-Saharan Islamic dynasties, the steep **Casbah of Algiers**, and a fierce eight-year independence struggle define Algeria’s past.',
      ancientRoots:
        'Indigenous **Amazigh** (*Imazighen*) communities flourished for millennia, leaving over 15,000 Saharan rock engravings at Tassili n’Ajjer before **King Massinissa** unified the Kingdom of **Numidia** around 202 BCE; subsequent Roman rule raised grand planned stone cities at **Timgad** and **Djémila**.',
      milestones: [
        {
          period: '8th–16th Century',
          title: 'Rustamid, Zirid & Ottoman Mediterranean Regency',
          summary:
            'After Arab armies arrived in the late 7th century, homegrown Islamic dynasties including the **Rustamids** of Tiaret and **Zirids** nurtured Saharan scholarship before Ottoman corsair brothers joined **Algiers** as a maritime Mediterranean regency.',
          keyFigure: 'Ibn Khaldun (wrote parts of his Muqaddimah near Tiaret)',
        },
        {
          period: '1830–1954',
          title: 'French Colonisation & Emir Abdelkader’s Resistance',
          summary:
            'French troops landed near Algiers in **1830**, facing fifteen years of mobile guerrilla resistance led by scholar-statesman **Emir Abdelkader** across western Algeria; France annexed coastal territories into formal départements and confiscated fertile farmland.',
          keyFigure: 'Emir Abdelkader',
        },
        {
          period: '1954–Present',
          title: 'War of Independence & Modern Sovereign Republic',
          summary:
            'Launching armed struggle on **1 November 1954**, Algerians achieved full independence under the **Évian Accords** in **July 1962**, later recognising **Tamazight** alongside Arabic as an official national language.',
        },
      ],
      modernNation:
        'Today Algeria supplies major Mediterranean natural gas pipelines, harvests coastal olives, citrus, and Saharan Deglet Nour dates, and invests in desert solar corridors.',
      recap: [
        'King Massinissa’s Numidia and UNESCO Roman ruins like Timgad anchor ancient Algerian statecraft.',
        'Emir Abdelkader led a famed 1832–1847 resistance state before full independence arrived in 1962.',
        'Both Arabic and Tamazight are constitutionally recognised national and official languages.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Few Mediterranean coasts pack ancient Amazigh stone tombs, crisp Roman amphitheatres, and Ottoman cliff alleys so closely together!",
        },
        roots: {
          expression: 'curious',
          text: "Tassili n'Ajjer rock art actually paints hippos, giraffes, and cattle herds swimming through what was a lush Green Sahara 8,000 years ago!",
        },
        timeline: {
          expression: 'surprised',
          text: "Imagine writing world-famous sociology in a quiet hilltop castle in Algeria—scholar **Ibn Khaldun** drafted his monumental *Muqaddimah* near Frenda in the 1370s!",
        },
        modern: {
          expression: 'happy',
          text: "Since 2016 constitutional updates, Tamazight (*Tifinagh* script) sits alongside Arabic on public buildings and welcome signs nationwide.",
        },
        recap: {
          expression: 'determined',
          text: "Now let's roam from snow-dusted Kabyle cedar peaks down to volcanic Hoggar spires in Chapter 03!",
        },
      },
    },
    country: {
      intro:
        'Divided into three clear east–west belts—the fertile **Tell Atlas** Mediterranean fringe, the semi-arid **High Plateaus** (*Hauts Plateaux*) salted with seasonal *chott* lakes, and the immense **Sahara Desert**—Algeria is an ecological giant.',
      landscapeOverview:
        'Northern coastal **Tell Atlas** ridges trap winter sea rains, nourishing cork oak and Atlas cedar forests before the **Saharan Atlas** drops down toward sweeping sand dune fields (**Grand Erg Oriental** and **Grand Erg Occidental**) and the dark volcanic **Ahaggar (Hoggar) Mountains**, culminating at **Mount Tahat (2,908 m)**.',
      climateAndEcosystems:
        'Coastal towns enjoy mild Mediterranean winters and dry summers while interior Sahara basins swing from baking +45 °C dunes to near-freezing desert starlight nights, sheltering resilient **fennec foxes** (*Vulpes zerda*) and critically endangered Saharan cheetahs.',
      features: [
        {
          name: 'Tassili n’Ajjer Sandstone Plateau',
          category: 'Desert',
          coords: [9.5, 25.5],
          metric: 'UNESCO ~72,000 km² rock-forest & 15,000+ prehistoric paintings',
          summary: 'Eroded sandstone pillars and natural arches preserving millennia-old Green Sahara rock art.',
        },
        {
          name: 'Mount Tahat (Hoggar / Ahaggar Massif)',
          category: 'Mountain',
          coords: [5.533, 23.289],
          metric: '2,908 m (highest peak in Algeria)',
          summary: 'Ancient dark basalt volcanic peak rising cleanly above deep southern Saharan gravel plains.',
        },
        {
          name: 'M’Zab Valley (Ghardaïa)',
          category: 'Landmark',
          coords: [3.673, 32.49],
          metric: 'UNESCO five walled desert oasis ksour (founded 11th century)',
          summary: 'Pastel geometric mud-stone towns ingeniously trapping rare desert flash-flood waters.',
        },
      ],
      majorCities: [
        { name: 'Algiers (El Djazaïr)', role: 'Mediterranean Capital & UNESCO Casbah', coords: [3.0588, 36.7538] },
        { name: 'Oran', role: 'Western Maritime Port & Cultural Centre', coords: [-0.6337, 35.6971] },
        { name: 'Constantine', role: 'Eastern Gorge "City of Bridges"', coords: [6.6147, 36.3650] },
        { name: 'Tamanrasset', role: 'Deep Hoggar Saharan Oasis Hub', coords: [5.5228, 22.7850] },
      ],
      recap: [
        'Northern Tell Atlas valleys contrast sharply with the vast interior Sahara making up roughly 80% of land area.',
        'Mount Tahat in the volcanic Hoggar range reaches 2,908 m, Algeria’s highest summit.',
        'Tassili n’Ajjer and M’Zab oases rank among Earth’s premier Saharan natural and architectural heritage sites.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Picture driving due south from sunny Algiers beaches: within hours you pass cedar ski slopes in Tikjda before endless golden sand ergs open south of Biskra!",
        },
        landscape: {
          expression: 'surprised',
          text: "Over in eastern Constantine, rushing Rhumel river carved sheer 200-metre limestone cliffs dividing the whole city across dizzying suspension bridges!",
        },
        climate: {
          expression: 'curious',
          text: "Look at **fennec foxes** across the Algerian Erg dunes: giant radar-shaped ears radiate excess body heat while fur-lined paws walk easily over hot sand!",
        },
        landmarks: {
          expression: 'happy',
          text: "Architect Le Corbusier himself admired M'Zab Valley's sunlit desert *ksour* towers built 900 years ago to share cool shade and winter flash-floods fairly.",
        },
        recap: {
          expression: 'determined',
          text: "Let's check out Green Sahara paintings, desert *foggara* water tunnels, and the tiny fennec fox in Chapter 04!",
        },
      },
    },
    didYouKnow: {
      intro:
        'Prehistoric wet-Sahara murals, gravity-fed oasis engineering, and Algeria’s national animal celebrate desert ingenuity.',
      items: [
        {
          category: 'Nature',
          title: 'The Fennec Fox (*Vulpes zerda*) Is Algeria’s National Animal',
          detail:
            'Weighing barely 1–1.5 kg yet sporting **15-centimetre ears** that shed heat and detect insects burrowing beneath Saharan dunes, the nocturnal **fennec fox** also gave Algeria’s national football team its famous nickname: *Les Fennecs*.',
        },
        {
          category: 'Architecture',
          title: 'UNESCO Tassili n’Ajjer Preserves Proof of a Green Sahara',
          detail:
            'Over **15,000 cave paintings and engravings** etched into Tassili n’Ajjer canyon walls trace climate shifts from **~10,000 years ago**—showing giraffes, hippopotamuses, reeds, and pastoral herds long before desertification.',
        },
        {
          category: 'Innovation',
          title: 'Subterranean *Foggara* Channels Harvest Water Without Pumps',
          detail:
            'Across southwestern **Tidikelt** and **Touat** oases, centuries-old gently sloped underground **foggara** galleries carry cool fossil groundwater kilometres beneath sunbaked stone without losing water to surface evaporation.',
        },
      ],
      recap: [
        'Algeria’s diminutive national animal, the fennec fox, uses oversized ears to stay cool in Saharan dunes.',
        'Tassili n’Ajjer murals document ancient hippos and rivers across once-green Saharan canyons.',
        'Traditional underground foggara channels irrigate desert palm groves using pure gravity.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Small desert foxes with giant ears, 10,000-year-old Saharan hippo paintings, and hidden water tunnels—Chapter 04 is packed!",
        },
        discoveriesA: {
          expression: 'happy',
          text: "Imagine spotting a tiny cream-coloured fennec fox peering from a Saharan dune—its oversized ears double as desert air conditioning!",
        },
        discoveriesB: {
          expression: 'surprised',
          text: "Underground *foggara* channels protect every drop from brutal 45 °C desert air before surfacing inside fragrant Deglet Nour date palm gardens!",
        },
        recap: {
          expression: 'proud',
          text: "Sahha! Algeria is officially stamped in MY ATLAS! Ready to cross east to Mediterranean Tunisia next?",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Casbah alleys, Hoggar volcanoes, and 15,000 Green Sahara murals—Algeria is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Constitution, National Symbols & History of Algeria', publisher: 'People’s Democratic Republic of Algeria / APS', url: 'https://www.aps.dz', year: '2024' },
    { title: 'Tassili n’Ajjer, M’Zab Valley, Timgad & Casbah of Algiers', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/dz', year: '2024' },
    { title: 'Algeria Country Profile & Area Data', publisher: 'World Bank / UN Statistics', url: 'https://www.worldbank.org/en/country/algeria', year: '2023' },
  ],
};
