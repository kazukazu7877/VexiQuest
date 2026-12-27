import type { CountryExpeditionDossier } from '../../../types/expedition';

export const FINLAND_DOSSIER: CountryExpeditionDossier = {
  code: 'fi',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Dotted across thick evergreen taiga by nearly 188,000 glacier-gouged lakes and 179,000 coastal islands, Finland pairs Europe’s oldest Uralic-speaking heritage with pioneering democracy and steam-filled timber saunas.',
    locationExplanation:
      'Framed between the Gulf of Finland and Gulf of Bothnia across northeastern Europe, Finland borders Sweden along the Torne River, Norway across Arctic Lapland, and Russia along its 1,340-km eastern frontier.',
    nationalHighlight:
      'First country in Europe (1906) to grant all women simultaneous voting and parliamentary candidacy rights, Finland consistently leads global education, clean forest lakes, and UNESCO-listed sauna heritage.',
    krisA1: {
      expression: 'friendly',
      text: "Moi! Welcome to Finland! Notice how crisp that deep lake-blue cross shines across pure winter snow—celebrated fondly in Finnish poetry as the Blue-Crossed Flag (*Siniristilippu*)!",
    },
    krisA2: {
      expression: 'explaining',
      text: "Zoom over southern and central Finland on the map—the land actually turns into an emerald labyrinth braided by nearly 188,000 lakes connected by wooden ridges (*eskers*)!",
    },
    krisA3: {
      expression: 'curious',
      text: "Did you know Finland has over three million saunas for ~5.6 million residents AND a rare ringed seal trapped inside freshwater Lake Saimaa since the Ice Age? Let's unlock all four chapters!",
    },
  },
  chapters: {
    flag: {
      intro:
        'Adopted by the Parliament of independent Finland on **29 May 1918** from an artist design by **Eero Snellman** and **Bruno Tuukkanen** (inspired by 1860s writings of **Zachris Topelius** and coastal Nyländska Yacht Club flags), the *Siniristilippu* paints Finland’s lakes and snowfields directly onto Nordic Cross geometry.',
      adoptedDate: '29 May 1918 (proportion adjusted slightly 1920/1978)',
      designerOrOrigin: 'Artists Eero Snellman & Bruno Tuukkanen (1918; inspired by Topelius 1862)',
      overview:
        'A pure snowy white rectangular flag (`11:18` proportion) divided across an off-centre sea-blue Nordic Cross (*Sininen ja valkoinen*).',
      symbolsAndColors: [
        {
          name: 'Sea-Blue Nordic Cross',
          hex: '#002F6C',
          proportionNote: 'Off-centre horizontal & vertical cross (`3` units thick out of `11`)',
          officialMeaning:
            'Directly symbolises Finland’s **thousands of sparkling blue lakes and northern skies**, arranged cleanly along traditional Nordic cross fellowship.',
        },
        {
          name: 'Snowy White Field',
          hex: '#FFFFFF',
          proportionNote: 'Clean white quarters flanking cross',
          officialMeaning:
            'Represents clean **winter snow blankets** covering Finnish forests alongside civic peace and clarity.',
        },
      ],
      evolution: [
        {
          era: '1917–1918',
          title: 'Early Gold-Lion-on-Red Independence Banner',
          summary:
            'Immediately after declaring independence in December 1917, Finland flew its 16th-century crowned golden-lion-on-red coat of arms before choosing blue and white cleanly following 1918 debates.',
          colors: ['#D21034', '#FCD116'],
          layout: 'emblem',
        },
        {
          era: '1918–Present',
          title: 'Blue Cross on White (*Siniristilippu*)',
          summary:
            'Officially enacted in May 1918—retaining identical snowy white and lake-blue cross proportions for civilian flags, while state flags square-mount the golden lion coat of arms at the cross junction.',
          colors: ['#FFFFFF', '#002F6C'],
          layout: 'emblem',
        },
      ],
      recap: [
        'Adopted in May 1918 by Snellman and Tuukkanen reflecting Topelius’s poetry.',
        'Sea-blue honours Finland’s thousands of lakes and sky; white honours winter snow.',
        'Unlike many banners with red or gold, clean two-tone blue-on-white avoids warlike symbolism.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "No complicated heraldic riddle needed here! Author Zachris Topelius wrote clear back in 1862 that Finland's colours simply belong to blue waters and winter snows!",
        },
        anatomy: {
          expression: 'curious',
          text: "Notice the clean `11:18` shape and `3`-unit-wide cross bars—making Finland's cross subtly broader and bolder than Sweden's or Norway's inner stripes!",
        },
        meanings: {
          expression: 'happy',
          text: "Even before formal independence in 1917, nineteenth-century Helsinki student clubs and sailing yacht fleets quietly championed blue-and-white Nordic solidarity!",
        },
        evolution: {
          expression: 'explaining',
          text: "Wait until you notice Finland's Flag Day law: calendar days like Kalevala Day, Jean Sibelius Day, and Independence Day prompt apartment buildings everywhere to raise *Siniristilippu*!",
        },
        recap: {
          expression: 'determined',
          text: "Flag clear! Now let's trace Finno-Ugric origins, Europe's 1906 equal-vote milestone, and modern resilience (*sisu*) in Chapter 02!",
        },
      },
    },
    history: {
      intro:
        'Distinct linguistically from neighbouring Germanic and Slavic tongues via ancient **Finno-Ugric (Uralic)** roots, Finland evolved cleanly under centuries of Swedish constitutional law, autonomous Russian Grand Duchy governance (1809–1917), tough wartime defence, and late-20th-century innovation.',
      ancientRoots:
        'Speakers of early **Uralic Finnic** dialects settled around eastern Baltic pine forests millennia ago alongside northern **Sámi** reindeer herders—preserving rich oral trochaic rune poetry later woven by **Elias Lönnrot** into Finland’s iconic 1835 national epic ***Kalevala***.',
      milestones: [
        {
          period: '1150s–1809 & 1906',
          title: 'Swedish Realm, Russian Grand Duchy & 1906 Equal Suffrage',
          summary:
            'Integral part of Sweden until ceded to Russia as the autonomous **Grand Duchy of Finland (1809)** preserving local Lutheran laws and currency, Finland broke European barriers in **1906** as the **first nation in Europe granting full equal voting AND election rights** to all women and men—electing 19 pioneering female MPs in 1907!',
          keyFigure: 'Elias Lönnrot & Miina Sillanpää',
        },
        {
          period: '1917 & 1939–1944',
          title: 'Independence (6 Dec 1917) & Winter War Survival',
          summary:
            'Declaring independence cleanly on **6 December 1917** following Russia’s revolutions (enduring a tragic brief 1918 Civil War), small ski-mobile Finnish forces led by **C.G.E. Mannerheim** stunned the world resisting huge Soviet forces across snowy Karelian forests in the **1939–40 Winter War**, preserving independence though ceding eastern Karelia in 1944.',
          keyFigure: 'C.G.E. Mannerheim & Jean Sibelius',
        },
        {
          period: '1950s–Present',
          title: 'Forestry Recovery, School Equity & Tech Era',
          summary:
            'Rebuilding rapidly through engineering reparations into Nordic social democracy, Finland launched top-ranking comprehensive public schools (1970s), EU/Euro integration (1995/1999), Nokia wireless pioneers, and joined NATO in 2023.',
        },
      ],
      modernNation:
        'Today Finland stands globally respected for comprehensive schooling equity, open science, clean forest-bio circular design, icebreakers, and world-leading happiest-nation wellness surveys.',
      recap: [
        'Finnish belongs to the Finno-Ugric family rather than Indo-European neighbours.',
        'Finland became the first European nation granting women full voting and parliamentary seat eligibility (1906).',
        'Fierce *sisu* during the 1939–40 Winter War safeguarded sovereignty into modern European democracy.',
      ],
      krisCommentary: {
        intro: {
          expression: 'surprised',
          text: "Think about Europe in **1906**: before even Britain, France, or the United States let women vote everywhere, Finland made EVERY adult citizen eligible both to vote AND win Parliament seats—putting 19 women directly in Parliament in 1907!",
        },
        roots: {
          expression: 'curious',
          text: "Listen to Finnish words beside Swedish or Russian: unrelated completely! Finnish pairs closely across language family trees with Estonian and distantly with Hungarian.",
        },
        timeline: {
          expression: 'determined',
          text: "During freezing −40°C nights of the 1939 Winter War, white-camouflaged ski patrols and home resilience embodied **sisu**—calm determined grit when odds feel impossible.",
        },
        modern: {
          expression: 'happy',
          text: "After rebuilding war debts fast via metal workshops in the 1950s, Finland redesigned primary schooling in the 1970s so virtually EVERY local neighbourhood school shares world-class teacher trust.",
        },
        recap: {
          expression: 'excited',
          text: "Let's canoe labyrinthine Lake Saimaa and trek crimson Arctic Lapland hills in Chapter 03!",
        },
      },
    },
    country: {
      intro:
        'Flattened smoothly by immense Ice Age continental ice sheets into gently undulating granite bedrock carpeted with pine, spruce, and silver birch forests, Finland holds more forest cover proportionally than any other European country.',
      landscapeOverview:
        'Nearly **75% of mainland Finland stays forested**, split centrally across the dazzling **Finnish Lakeland** plateau dotted by interconnected waterways led by **Lake Saimaa (4,400 km²)**; gently rolling coastal **Ostrobothnia** plains rise northward onto treeless sub-Arctic fell tundra (*tunturi*) in **Lapland** peaking at **Halti (1,324 m)** near Norway.',
      climateAndEcosystems:
        'Biting crisp white winters transform lakes into frozen ski highways beneath shimmering Aurora skies, turning rapidly into luminous **Midnight Sun** summers north of the Arctic Circle where ospreys, brown bears, wolverines, and endangered **Saimaa ringed seals** thrive.',
      features: [
        {
          name: 'Lake Saimaa Labyrinth & Punkaharju Esker',
          category: 'Lake',
          coords: [28.30, 61.55],
          metric: '4,400 km² labyrinth of 13,000+ pine islets',
          summary: 'Finland’s largest lake complex sheltering the critically rare freshwater Saimaa ringed seal.',
        },
        {
          name: 'Suomenlinna Sea Fortress (Helsinki)',
          category: 'Island',
          coords: [24.985, 60.145],
          metric: 'UNESCO 18th-century star-walled six-island fortress',
          summary: 'Monumental granite bastion network guarding the sea approach to Helsinki harbour.',
        },
        {
          name: 'Lapland Fells & Halti Ridge',
          category: 'Mountain',
          coords: [21.264, 69.308],
          metric: '1,324 m (highest point in Finland)',
          summary: 'Remote wind-scoured Arctic tundra ridges crossing into traditional Sámi winter grazing valleys.',
        },
      ],
      majorCities: [
        { name: 'Helsinki', role: 'Baltic Peninsula Capital & Design Hub', coords: [24.9384, 60.1699] },
        { name: 'Espoo', role: 'Western Metro Tech & Aalto Innovation Hub', coords: [24.6559, 60.2055] },
        { name: 'Tampere', role: 'Inland Isthmus “Sauna Capital” Between Two Lakes', coords: [23.7610, 61.4978] },
        { name: 'Rovaniemi', role: 'Arctic Circle Lapland River City (66.5°N)', coords: [25.7294, 66.5039] },
      ],
      recap: [
        'Around 75% forest cover makes Finland Europe’s most densely forested nation.',
        'Roughly 187,888 lakes—crowned by island-studded Saimaa—justify “Land of a Thousand Lakes.”',
        'Helsinki’s UNESCO granite fortress Suomenlinna anchors Baltic sea approaches.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Look at Tampere or Savonlinna on aerial maps—blue lakes outnumber green fields so starkly that long forested sandbanks (*eskers*) act like natural roads straight between clear lakes!",
        },
        landscape: {
          expression: 'surprised',
          text: "Ever heard of an animal stranded cleanly by melting glaciers ten thousand years ago? As Finland's bedrock bounced slowly upward after Ice Age snow melted, sea inlets closed shut—turning salt-sea **Saimaa ringed seals** into peaceful freshwater lake residents!",
        },
        climate: {
          expression: 'curious',
          text: "Way up in Rovaniemi right along the Arctic Circle, June sunshine never dips below the horizon—turning midnight daylight golden across quiet pine rivers.",
        },
        landmarks: {
          expression: 'happy',
          text: "Just fifteen minutes by ferry off central Helsinki sits star-shaped granite **Suomenlinna**, once dubbed the 'Gibraltar of the North'!",
        },
        recap: {
          expression: 'proud',
          text: "Wait until Chapter 04—check 3.3 million Finnish saunas, Linux software origins in Helsinki, and Santa's official Rovaniemi workshop!",
        },
      },
    },
    didYouKnow: {
      intro:
        'A nation housing more wooden steam rooms than registered private cars, foundational open-source computing roots, and freshwater Ice Age seals cap Finland.',
      items: [
        {
          category: 'Tradition',
          title: 'Over 3 Million Saunas — Roughly One for Every 1.7 Residents',
          detail:
            'Inscribed onto UNESCO’s Intangible Heritage List in 2020, Finnish **sauna culture** counts over **3.3 million saunas**—from lakeside smoke-saunas (*savusauna*) to apartment buildings, parliament halls, and embassies—serving calmly as equals-only family spaces for quiet relaxation.',
        },
        {
          category: 'Innovation',
          title: 'Linux Kernel & Text Messaging (SMS) Key Innovations',
          detail:
            'Working inside a Helsinki University bedroom in **1991**, student **Linus Torvalds** created the **Linux** operating-system kernel—now powering cloud servers, Android phones, and supercomputers globally—alongside Finnish telecom engineer Matti Makkonen championing early SMS text messaging!',
        },
        {
          category: 'Nature',
          title: 'Endemic Saimaa Ringed Seal Lives Nowhere Else on Earth',
          detail:
            'Landlocked ~9,500 years ago as post-glacial bedrock lifted Lake Saimaa above Baltic sea levels, fewer than ~500 rare freshwater **Saimaa ringed seals** (*Pusa hispida saimensis*) survive today—guarded carefully by winter snow-bank nest volunteers.',
        },
      ],
      recap: [
        'Finland holds ~3.3 million wood- and electric-heated saunas recognized by UNESCO heritage.',
        'Linus Torvalds authored the Linux kernel in Helsinki in 1991.',
        'Fewer than ~500 rare Ice-Age-landlocked Saimaa ringed seals survive exclusively inside Lake Saimaa.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "More saunas than cars AND the Helsinki bedroom where open-source Linux began in 1991? Chapter 04 delivers!",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Did you know UNESCO added traditional Finnish Sauna Culture right alongside opera and craft weaving in 2020? Even diplomats hold candid talks steaming gently with birch-leaf *vihta* whisks!",
        },
        discoveriesB: {
          expression: 'happy',
          text: "Meanwhile in winter conservation on Lake Saimaa, local volunteers actually shovel fresh protective snowdrifts around shoreline ice so newborn Saimaa seal pups stay cozy away from spring sunshine!",
        },
        recap: {
          expression: 'proud',
          text: "Kiitos! Finland is stamped in MY ATLAS! Ready to sail south across the Baltic Sea to historic Warsaw and Gdańsk in Poland next?",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Blue-on-white snow cross, 1906 pioneer vote, and Saimaa seals—Finland is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Ministry of the Interior & Parliament of Finland — Flag Act (Siniristilippu) & 1906 Suffrage', publisher: 'Government of Finland (valtioneuvosto.fi)', url: 'https://valtioneuvosto.fi', year: '2024' },
    { title: 'Fortress of Suomenlinna & Sauna Culture in Finland', publisher: 'UNESCO World Heritage & Intangible Heritage', url: 'https://whc.unesco.org', year: '2024' },
    { title: 'Finland Country Profile, Lakes & Demography', publisher: 'Statistics Finland / World Bank', url: 'https://www.worldbank.org/en/country/finland', year: '2023' },
  ],
};
