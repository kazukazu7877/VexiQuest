import type { CountryExpeditionDossier } from '../../../types/expedition';

export const UKRAINE_DOSSIER: CountryExpeditionDossier = {
  code: 'ua',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Spanning fertile black-earth steppe plains bisected cleanly by the broad Dnipro River from Carpathian beech valleys down to sunlit Black Sea shores, Ukraine is the largest nation situated wholly within Europe.',
    locationExplanation:
      'Bordering Poland, Slovakia, Hungary, Romania, Moldova, Belarus, and Russia—with southern coastline overlooking the Black Sea and Sea of Azov—Ukraine sits at Europe’s historic eastern crossroads.',
    nationalHighlight:
      'From golden-domed eleventh-century **Kyivan Rus’** sanctuaries and Cossack river heritage to extraordinarily fertile **chernozem** soils nourishing global grain supplies, Ukraine pairs deep history with fierce modern resilience.',
    krisA1: {
      expression: 'friendly',
      text: "Pryvit! Welcome to Ukraine! Look at that unmistakable sky-over-harvest colour harmony: clear horizon blue crowning golden-yellow wheat plains stretching cleanly to the sea!",
    },
    krisA2: {
      expression: 'explaining',
      text: "Trace the sweeping **Dnipro River** flowing southward straight through Kyiv's green riverside hills across immense steppe plains—reaching sixty-plus kilometres past Carpathian peaks at Mount Hoverla!",
    },
    krisA3: {
      expression: 'curious',
      text: "Earth's deepest metro station carved over 105 metres beneath Kyiv hills, prized *chernozem* 'black earth', and thousand-year Kyivan mosaics—shall we unlock all four chapters?",
    },
  },
  chapters: {
    flag: {
      intro:
        'Raised during the **1848 Spring of Nations** in Lviv echoing centuries-old Galician blue-and-gold banners, flown by independent Ukraine in **1918**, banned under Soviet rule, and readopted officially by Parliament on **28 January 1992** under Constitution Article 20.',
      adoptedDate: '28 January 1992 (preceded 22 March 1918; 1848 Lviv civil origin)',
      designerOrOrigin: 'Supreme Ruthenian Council (1848); codified by Verkhovna Rada in 1992',
      overview:
        'Two equal horizontal bands in `2:3` proportion—clear azure blue across the upper half above ripe wheat yellow across the lower half.',
      symbolsAndColors: [
        {
          name: 'Azure Blue Upper Band',
          hex: '#0057B7',
          proportionNote: 'Upper horizontal half',
          officialMeaning:
            'Derived historically from medieval Galician–Volhynian golden-lion-on-blue heraldry; celebrated ubiquitously across Ukrainian life as clear peaceful skies, streams, and loyalty.',
        },
        {
          name: 'Golden Wheat Yellow Lower Band',
          hex: '#FFD700',
          proportionNote: 'Lower horizontal half',
          officialMeaning:
            'Reflects golden steppe wheatfields, abundant harvest prosperity, and centuries-old medieval gold insignia alongside sky blue.',
        },
      ],
      evolution: [
        {
          era: '1918–1920',
          title: 'Ukrainian People’s Republic Blue–Gold Standard',
          summary:
            'Standardised in 1918 pairing azure sky over golden wheat alongside the ancient Kyivan Rus’ **Tryzub** (golden trident seal of Grand Prince Volodymyr).',
          colors: ['#0057B7', '#FFD700'],
          layout: 'horizontal',
        },
        {
          era: '1949–1991',
          title: 'Ukrainian SSR Red & Narrow Blue Stripe',
          summary:
            'Soviet authorities replaced independent blue-and-gold banners with crimson red underlined by a narrow azure strip until peaceful 1991 sovereignty restoration.',
          colors: ['#CD0000', '#0057B7', '#FFD700'],
          layout: 'horizontal',
        },
        {
          era: '1992–Present',
          title: 'Sovereign Constitutional Sky-and-Wheat Flag',
          summary:
            'Raised triumphantly across public squares in 1991 and enacted into statutory force on 28 January 1992 (honoured nationwide every 23 August on National Flag Day).',
          colors: ['#0057B7', '#FFD700'],
          layout: 'horizontal',
        },
      ],
      recap: [
        'Traces back cleanly to 1848 civic flags and the 1918 independent republic.',
        'Azure blue over bright yellow paints clear skies hovering over endless ripe grainfields.',
        'Paired constitutionally with the golden **Tryzub** trident descended from medieval Kyivan Rus’ coins.',
      ],
      krisCommentary: {
        intro: {
          expression: 'happy',
          text: "No complicated stripes needed to recognize this landscape banner anywhere on Earth: peaceful blue sky calmly stretching cleanly above ripe golden grain!",
        },
        anatomy: {
          expression: 'curious',
          text: "Check Ukraine's companion golden emblem (**Tryzub** trident) on passports and coins too: coins struck by Kyiv ruler Volodymyr the Great back around the year 1000 CE carried that exact geometric trident seal!",
        },
        meanings: {
          expression: 'explaining',
          text: "Both heritage heraldry (golden lions on azure shields in western Lviv) and sunlit grain steppes reinforced blue-on-top, yellow-below cleanly.",
        },
        evolution: {
          expression: 'determined',
          text: "Banned rigidly throughout seven Soviet decades, simply hoisting blue-over-gold on Kyiv's Parliament dome in autumn 1991 marked freedom reborn.",
        },
        recap: {
          expression: 'determined',
          text: "Next stop Chapter 02—eleventh-century golden Kyivan domes, Zaporozhian Cossack fleets, and modern democratic courage!",
        },
      },
    },
    history: {
      intro:
        'Spanning prehistoric **Trypillian** painted pottery towns and golden medieval **Kyivan Rus’** monasteries through **Zaporozhian Cossack** river freedom, devastating 20th-century famines, **1991** sovereignty, and courageous resistance upholding modern independence.',
      ancientRoots:
        'Between ~5500 and 2750 BCE, **Cucuteni–Trypillia** villages along the Dnipro built vast planned concentric timber settlements; millennia later **Kyivan Rus’** flourished from 9th-to-13th-century **Kyiv**, leaving jewel-like mosaics inside **St Sophia’s Cathedral** under **Volodymyr the Great** and **Yaroslav the Wise** before Mongol invasion.',
      milestones: [
        {
          period: '1500s–1775',
          title: 'Zaporozhian Cossacks & Early Constitutional Heritage',
          summary:
            'Freedom-seeking **Cossacks** fortified islands below Dnipro rapids (*Zaporozhian Sich*) under **Bohdan Khmelnytsky**; in **1710** exiled Hetman **Pylyp Orlyk** drafted a pioneering separation-of-powers pact balancing Hetman and elected Cossack council authority before Russian imperial absorption.',
          keyFigure: 'Yaroslav the Wise, Taras Shevchenko & Lesya Ukrainka',
        },
        {
          period: '1932–1933 & 1986',
          title: 'Holodomor Famine Tragedy & 1986 Chornobyl',
          summary:
            'Forced Soviet collectivization inflicted the catastrophic **1932–1933 Holodomor** famine starving millions of Ukrainian villagers—followed in WWII by terrible devastation and in April **1986** by the **Chornobyl** nuclear disaster north of Kyiv.',
        },
        {
          period: '1991, 2014 & Present',
          title: '92.3% Independence Vote, Revolutions & Defending Sovereignty',
          summary:
            'On **1 December 1991**, **92.3%** of voters backed independence across every region; civic **Orange (2004)** and **Dignity (2014)** revolutions championed democratic rule against authoritarian sway prior to Ukraine’s determined defence against Russia’s 2014 annexation of Crimea and ongoing **2022** full-scale invasion.',
        },
      ],
      modernNation:
        'Today Ukraine upholds European integration candidacy, resilient solar/grid and digital *Diia* e-governance pioneers, grain maritime corridors, and cultural preservation amid ongoing war.',
      recap: [
        'Medieval Kyivan Rus’ centered in Kyiv forged foundational Eastern Slavic literacy, law, and stone architecture.',
        'The tragic 1932–33 Holodomor famine and 1986 Chornobyl disaster scarred twentieth-century Ukraine.',
        'Over 92% of voters affirmed sovereignty in December 1991, fiercely defended through 2014 and 2022 onward.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Stand before **St Sophia's Cathedral** in Kyiv—completed in the 1030s under Yaroslav the Wise—realizing Kyiv was already paving streets and building monumental brick cathedrals a thousand years back!",
        },
        roots: {
          expression: 'curious',
          text: "Notice how deep cultural pride runs through poets **Taras Shevchenko** and **Lesya Ukrainka**—preserving distinctive Ukrainian songs and literature safely across imperial bans.",
        },
        timeline: {
          expression: 'determined',
          text: "Remember December 1, 1991 cleanly: every single Ukrainian region—west, central, south, east, and Crimea—voted decisively for an independent sovereign Ukraine.",
        },
        modern: {
          expression: 'happy',
          text: "Even amid conflict, Ukraine's **Diia** digital-government smartphone app became an admired benchmark across Europe for fast paperless public services!",
        },
        recap: {
          expression: 'excited',
          text: "Let's hike forested Mount Hoverla in the Carpathians and trace the winding Dnipro in Chapter 03!",
        },
      },
    },
    country: {
      intro:
        'Stretching cleanly from forested western **Carpathian ridges** across sprawling, astonishingly fertile **Dnipro steppe plains** toward warm Black Sea ports, Ukraine commands Europe’s broadest purely European territory.',
      landscapeOverview:
        'Over ninety percent consists of rolling lowlands and rich **East European Plain** steppes bisected cleanly north-to-south by the **Dnipro River (2,201 km total)** and southern **Dniester** and **Southern Bug** basins; far west rises the rugged **Carpathian arc** cresting at **Mount Hoverla (2,061 m)** beside ancient **Primeval Beech Forests**, mirrored far south by jagged **Crimean Mountains** meeting warm coastal cliffs.',
      climateAndEcosystems:
        'Warm sunny summers and snowy crisp continental winters nourish sweeping wheat and sunflower fields alongside UNESCO wetlands, wild Carpathian salamanders, and steppe birds across **Askania-Nova**.',
      features: [
        {
          name: 'Mount Hoverla (Chornohora Carpathians)',
          category: 'Mountain',
          coords: [24.500, 48.160],
          metric: '2,061 m (highest peak in Ukraine)',
          summary: 'Meadow-crowned Carpathian summit bordering dense primeval beech forests near Romania.',
        },
        {
          name: 'Dnipro River Basin & Khortytsia Island',
          category: 'River',
          coords: [35.08, 47.82],
          metric: 'Europe’s fourth-longest river (~2,201 km)',
          summary: 'Monumental navigable spine flowing past Kyiv’s golden hills and historic Zaporizhzhia Cossack island.',
        },
        {
          name: 'Kyiv-Pechersk Lavra & St Sophia Precinct',
          category: 'Landmark',
          coords: [30.557, 50.434],
          metric: 'UNESCO 11th-century cave monastery & mosaics',
          summary: 'Soaring bell towers and subterranean limestone monk galleries perched atop the Dnipro’s right bank.',
        },
      ],
      majorCities: [
        { name: 'Kyiv', role: 'Dnipro Hillside National Capital', coords: [30.5234, 50.4501] },
        { name: 'Lviv', role: 'Western UNESCO Cultural & Rail Hub', coords: [24.0297, 49.8397] },
        { name: 'Odesa', role: 'Historic Black Sea Maritime & Potemkin Port', coords: [30.7233, 46.4825] },
        { name: 'Kharkiv', role: 'Northeastern Engineering & University City', coords: [36.2304, 49.9935] },
      ],
      recap: [
        'At 603,500 km², Ukraine is the largest nation situated entirely within Europe.',
        'The sweeping Dnipro divides Ukraine neatly down toward the Black Sea while Carpathian Hoverla climbs 2,061 m.',
        'Deep black *chernozem* loam underpins world-scale wheat, corn, and sunflower oil harvests.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Stand outdoors on Kyiv's steep right-bank hillside parks—emerald forest gardens climb high above the broad Dnipro while flat sunny left-bank neighbourhoods fan out east toward distant horizon plains!",
        },
        landscape: {
          expression: 'surprised',
          text: "Check soil maps across Europe: **Ukraine holds nearly one-third of Earth's prized fertile *chernozem* ('black soil') belt**—rich, deep, dark topsoil sometimes exceeding a full metre deep!",
        },
        climate: {
          expression: 'curious',
          text: "That black earth turns endless summer stretches across central Ukraine into glowing yellow sunflower and golden wheat waves—bringing Ukraine's flag right to life!",
        },
        landmarks: {
          expression: 'happy',
          text: "Over west near Ivano-Frankivsk, Carpathian beech valleys protect unbroken old-growth mountain canopy listed jointly under UNESCO.",
        },
        recap: {
          expression: 'proud',
          text: "Now wait until Chapter 04—ride four-minute escalators down to Arsenalna Metro AND remember aviation giant Mriya!",
        },
      },
    },
    didYouKnow: {
      intro:
        'Record-deep hillside transit tunnels, giant aviation engineering, and Europe’s prized dark soil crown our 20th European dossier.',
      items: [
        {
          category: 'Architecture',
          title: 'Kyiv’s *Arsenalna* Station Is One of Earth’s Deepest Metro Stops (~105.5 m)',
          detail:
            'Built directly under steep limestone Dnipro cliffs in **1960**, passengers ride two consecutive steep wooden-trimmed escalators descending **~105.5 metres** underground (nearly four minutes!)—and during wartime air raids, deep Kyiv stations shelter thousands of families calmly.',
        },
        {
          category: 'Innovation',
          title: 'Antonov *An-225 Mriya* (“Dream”) — Heaviest Aircraft Ever Built',
          detail:
            'Engineered at Kyiv’s Antonov Design Bureau in **1988** originally to ferry space shuttles piggyback across continents, the six-engine **An-225 *Mriya*** carried up to 250-tonne payloads globally—inspiring national resilience vows to rebuild it after tragic 2022 destruction at Hostomel.',
        },
        {
          category: 'Geography',
          title: 'Global Grain & Sunflower Powerhouse Powered by *Chernozem* Soil',
          detail:
            'Deep humus-rich **chernozem** black steppe earth historically fed millions worldwide, consistently ranking Ukraine among Earth’s very largest producers of sunflower seed oil alongside vital wheat and barley shipments.',
        },
      ],
      recap: [
        'Opened in 1960, Kyiv’s Arsenalna Metro station sits ~105.5 metres beneath the Dnipro bluffs.',
        'Kyiv engineers created the record-heavy six-engine An-225 *Mriya* cargo aircraft in 1988.',
        'Deep black *chernozem* loam sustains global wheat and sunflower oil harvests.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Two stacked ultra-long escalators plummeting 105 metres under river bluffs AND a 640-tonne aviation dream? Open Chapter 04!",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Why did Arsenalna sit over 105 metres deep? Right outside its upper street lobby the Dnipro gorge plunges dramatically downward—meaning subways passing cleanly UNDER the river bed needed extra deep excavation beneath cliff hills!",
        },
        discoveriesB: {
          expression: 'happy',
          text: "And whenever bright yellow sunflowers turn toward summer sunlight across Dnipro valleys, that glowing horizon pairs cleanly beneath blue skies just like Ukraine's flag!",
        },
        recap: {
          expression: 'proud',
          text: "Dyakuyu! Ukraine completes ALL TWENTY European dossiers alongside ALL FOURTEEN Oceania countries! Let's check the validation suite!",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Sky-and-wheat banner, Kyivan St Sophia domes, and *chernozem* plains—Ukraine is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Constitution of Ukraine (Art. 20 State Flag & Trident), 1991 Independence & Diia', publisher: 'Verkhovna Rada & Cabinet of Ministers of Ukraine', url: 'https://www.kmu.gov.ua', year: '2024' },
    { title: 'Saint-Sophia Cathedral, Kyiv-Pechersk Lavra & Ancient Beech Forests', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org', year: '2024' },
    { title: 'Ukraine Country Profile, Agriculture & Demography', publisher: 'Ukrstat / World Bank', url: 'https://www.worldbank.org/en/country/ukraine', year: '2023' },
  ],
};
