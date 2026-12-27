import type { CountryExpeditionDossier } from '../../../types/expedition';

export const CROATIA_DOSSIER: CountryExpeditionDossier = {
  code: 'hr',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Sweeping in a sunlit limestone crescent down the eastern Adriatic Sea past more than 1,200 pine-clad islands before turning inland across fertile Slavonian plains, Croatia blends Roman imperial walls with cascading tufa lakes.',
    locationExplanation:
      'Linking Central Europe and the Balkans along the Adriatic coast, Croatia borders Slovenia, Hungary, Serbia, Bosnia and Herzegovina, and Montenegro—while sharing maritime Adriatic horizons with Italy.',
    nationalHighlight:
      'Sixteen travertine-dammed turquoise lakes pour continually through lush mossy cascades at **Plitvice**, while Croatian cavalry neckerchiefs inspired the everyday **cravat** (necktie) and Dubrovnik pioneered maritime quarantine.',
    krisA1: {
      expression: 'friendly',
      text: "Bok! Welcome to Croatia! Look closely atop that red-white-blue checkerboard *Šahovnica*—those five tiny pointed crests forming a crown actually tell the geography of five historic Croatian regions!",
    },
    krisA2: {
      expression: 'explaining',
      text: "Trace Croatia's dramatic horseshoe silhouette on the map: rugged limestone Dinaric ridges plunge abruptly into 1,244 sparkling Adriatic islands along Dalmatia while northern Slavonia spreads flat toward the Danube!",
    },
    krisA3: {
      expression: 'curious',
      text: "Roman emperor Diocletian's living walled palace in Split, a medieval quarantine harbor in Dubrovnik, and the true origin of neckties—shall we unlock all four chapters?",
    },
  },
  chapters: {
    flag: {
      intro:
        'Adopted officially on **21 December 1990** upon multi-party constitution ratification from graphic artist **Miroslav Šutej’s** heraldic refinement, Croatia’s tricolour builds upon Ban **Josip Jelačić’s** historic **1848** red-white-blue unity banner.',
      adoptedDate: '21 December 1990 (constitutional adoption; 1848 tricolour roots)',
      designerOrOrigin: 'Designed by artist Miroslav Šutej (adapting 1848 Croatian tricolour & medieval arms)',
      overview:
        'Three equal horizontal bars—red, white, and blue (`1:2` proportion)—centred on the 25-square red-and-white *Šahovnica* checkerboard shield crowned with five angled regional crests.',
      symbolsAndColors: [
        {
          name: 'Red, White & Blue Pan-Slavic Tricolour',
          hex: '#FF0000',
          proportionNote: 'Top red, middle white, bottom royal blue (#171796)',
          officialMeaning:
            'Merged traditional heraldic reds and silvers of Croatia and Slavonia with Dalmatian royal blue in 1848—expressing unity, civic purity, and Adriatic horizon heritage.',
        },
        {
          name: '25-Square Checkerboard (*Šahovnica*)',
          hex: '#FF0000',
          proportionNote: '5×5 red-and-white alternating shield (starting top-left red)',
          officialMeaning:
            'Dating back at least to 1495–1527 stone seals, the red-and-white chequy (*grb*) acts as the enduring heraldic heart of Croatian statehood.',
        },
        {
          name: 'Five-Crest Heraldic Crown',
          hex: '#F7DB17',
          proportionNote: 'Five small curved crests resting atop shield',
          officialMeaning:
            'Left to right, honours five historic regions: Oldest Zagreb/Croatia (crescent moon & star), Republic of Dubrovnik (navy & red bars), Dalmatia (three golden crowned leopards), Istria (golden goat), and Slavonia (running marten & star).',
        },
      ],
      evolution: [
        {
          era: '1848 & 1918–1941',
          title: 'Ban Jelačić 1848 Tricolour & Interwar Heraldry',
          summary:
            'Combined medieval kingdom red, white, and blue banners in Zagreb in June 1848 before post-WWI Kingdom of Yugoslavia eras merged southern Slavic symbols.',
          colors: ['#FF0000', '#FFFFFF', '#171796'],
          layout: 'horizontal',
        },
        {
          era: '1990–Present',
          title: 'Sovereign Five-Crown Checkerboard Tricolour',
          summary:
            'Replaced 1945–1990 socialist red-star banners permanently in 1990 with Šutej’s five-region crowned *Šahovnica* setting apart the flag cleanly from plain Netherlands or Luxembourg bars.',
          colors: ['#FF0000', '#FFFFFF', '#171796'],
          layout: 'horizontal',
        },
      ],
      recap: [
        'Traces directly to Ban Josip Jelačić’s 1848 red-white-blue unification standard.',
        'Its central 25-square red-and-white checkerboard (*Šahovnica*) dates back over five centuries.',
        'Five small crown shields showcase historic Zagreb/Croatia, Dubrovnik, Dalmatia, Istria, and Slavonia.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "No squinting needed to separate Croatia from Netherlands or Luxembourg! That bright red-and-white 5×5 checkerboard shield crowned with five colorful crests pops right out of the middle stripe!",
        },
        anatomy: {
          expression: 'curious',
          text: "Zoom closely onto those five curved mini-crests sitting like castle battlements atop the shield: you can spot Dubrovnik's maritime stripes, Dalmatia's three golden leopard heads, AND Istria's golden mountain goat!",
        },
        meanings: {
          expression: 'happy',
          text: "Even Croatian football jerseys across stadiums carry the bold *Šahovnica* squares straight from medieval 15th-century royal stone carvings!",
        },
        evolution: {
          expression: 'explaining',
          text: "Artist Miroslav Šutej carefully structured that five-shield crown back in 1990 to unite inland Danube Slavonia cleanly with Adriatic coastlands.",
        },
        recap: {
          expression: 'determined',
          text: "Next stop Chapter 02—Diocletian's Split palace, Dubrovnik's medieval Ragusa fleet, and modern EU/Schengen integration!",
        },
      },
    },
    history: {
      intro:
        'Stepped with Greek Adriatic colonies, monumental Roman imperial residences at Split and Pula, medieval kingship under Tomislav, independent merchant diplomacy across **Dubrovnik (Ragusa)**, and peaceful postwar recovery inside the European Union.',
      ancientRoots:
        'Ancient **Illyrians** inhabited rugged karst coasts before Greek sailors founded Korčula and Vis, and Roman Emperor **Diocletian** built his colossal seaside retirement fortress palace inside modern **Split (~305 CE)**; centuries later arriving Slavs forged the **Kingdom of Croatia** crowned by **King Tomislav** (~925 CE).',
      milestones: [
        {
          period: '1102 & 1358–1808',
          title: 'Personal Hungarian Union & Free Merchant Republic of Dubrovnik',
          summary:
            'While continental Croatia entered personal dynastic union with Hungary (and later Habsburg rulers defending military frontiers), stone-walled **Republic of Ragusa (Dubrovnik)** flourished as an independent maritime trading city-state outlawing slavery early (1416).',
          keyFigure: 'King Tomislav & Ruđer Bošković (Ragusan astronomer-physicist)',
        },
        {
          period: '1918–1991',
          title: 'Yugoslavia Era & Democratic Awakening',
          summary:
            'Joining South Slavic states after WWI (1918) and enduring grim wartime divisions (1941–1945) prior to Josip Broz Tito’s socialist Yugoslavia, Croatia passed multi-party reforms in 1990 and declared sovereign independence on **25 June 1991**.',
        },
        {
          period: '1991–1995 & 2013–Present',
          title: 'Homeland War Survival, NATO & Dual 2023 Euro/Schengen Milestone',
          summary:
            'Defending independence through painful 1991–1995 war destruction across Vukovar and besieged Dubrovnik, Croatia rebuilt infrastructure—joining NATO (2009), the **European Union (2013)**, and both the **Eurozone and Schengen Area simultaneously on 1 January 2023**.',
        },
      ],
      modernNation:
        'Today Croatia powers Adriatic renewable hydro/solar energy, specialized shipyards, electric hypercars and robotics (Rimac), olive oil/truffles, and world-renowned heritage tourism.',
      recap: [
        'Emperor Diocletian’s 305 CE Split palace still houses living medieval cafés, alleys, and homes.',
        'Maritime Republic of Dubrovnik abolished slave trading in 1416 and pioneered global trade diplomacy.',
        'Independent since 1991, Croatia joined the EU (2013) and both Euro and Schengen simultaneously in 2023.',
      ],
      krisCommentary: {
        intro: {
          expression: 'surprised',
          text: "Walk inside Split's historic old core and look carefully at apartment windows—ordinary Croatian shops, courtyards, and bakeries sit literally BUILT INSIDE a 1,700-year-old Roman Emperor's sea palace!",
        },
        roots: {
          expression: 'curious',
          text: "Down south in medieval stone Dubrovnik (Ragusa), shrewd city councillors navigated Ottoman sultans, Venice, and Spain peacefully by trade diplomacy—and outlawed slave trading back in 1416!",
        },
        timeline: {
          expression: 'determined',
          text: "Notice how bravely Dubrovnik and Vukovar rebuilt battered rooftops and historic harbours after early 1990s siege shelling.",
        },
        modern: {
          expression: 'happy',
          text: "On January 1, 2023, Croatia celebrated a rare double European milestone: switching its currency cleanly to the Euro while opening borderless Schengen travel simultaneously!",
        },
        recap: {
          expression: 'excited',
          text: "Now let's splash past 16 turquoise terraced lakes at Plitvice and count 1,244 Adriatic islands in Chapter 03!",
        },
      },
    },
    country: {
      intro:
        'Split cleanly between emerald flat Pannonian grainlands bordered by Danube and Sava tributaries inland and fractured pale-limestone **Dinaric karst** plunging down into more than a thousand sunny Adriatic islands, Croatia showcases dramatic karst hydrology.',
      landscapeOverview:
        'Rich agricultural plains in eastern **Slavonia** give way southward past wooded central karst plateaus—where dissolved porous **Dinaric limestone** spawns underground rivers, vanishing lakes, and terraced travertine barriers at **Plitvice Lakes**—climbing to **Dinara (1,831 m)** before stepping steeply down along the island-studded Dalmatian coast.',
      climateAndEcosystems:
        'Warm sunny Mediterranean pines, lavender slopes, and bottlenose-dolphin channels border Adriatic beaches while crisp winter frosts grip wooded interior mountains inhabited by brown bears, wolves, and lynx.',
      features: [
        {
          name: 'Plitvice Lakes National Park',
          category: 'National Park',
          coords: [15.582, 44.865],
          metric: 'UNESCO 16 turquoise travertine-dammed terraced lakes',
          summary: 'Ever-growing mossy calcium-carbonate barriers piling natural waterfalls between beech-and-fir forest basins.',
        },
        {
          name: 'Old City of Dubrovnik & Dalmatian Islands',
          category: 'Coast',
          coords: [18.109, 42.641],
          metric: '1,244 Adriatic islands, islets & karst reefs',
          summary: 'Fortified limestone peninsula facing lush island chains across clear Adriatic channels.',
        },
        {
          name: 'Dinara Massif (Dinaric Alps)',
          category: 'Mountain',
          coords: [16.383, 44.062],
          metric: '1,831 m (highest peak in Croatia)',
          summary: 'Dramatic pale limestone ridge dividing coastal Dalmatia from Bosnian highland plateaus.',
        },
      ],
      majorCities: [
        { name: 'Zagreb', role: 'Sava Valley National Capital & Medieval Upper Town', coords: [15.9819, 45.8150] },
        { name: 'Split', role: 'Dalmatian Coastal Ferry Hub & Roman Palace City', coords: [16.4402, 43.5081] },
        { name: 'Rijeka', role: 'Northern Kvarner Deepwater Port', coords: [14.4422, 45.3271] },
        { name: 'Osijek', role: 'Eastern Drava River Slavonian Hub', coords: [18.6955, 45.5550] },
      ],
      recap: [
        'Croatia’s indented Adriatic shore holds 1,244 islands, islets, and limestone sea stacks.',
        'Porous Dinaric limestone generates travertine waterfall dams across UNESCO Plitvice Lakes.',
        'Slavonian flat river plains contrast sharply with 1,831-m Dinara peaks inland from Dalmatia.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Why are Plitvice's 16 terraced lakes glowing electric turquoise? Cold mountain water dissolves surrounding white karst limestone—then deposits natural calcium crust over mosses creating living waterfall dams that actually GROW millimeter by millimeter!",
        },
        landscape: {
          expression: 'curious',
          text: "Notice how Dalmatia's sunken islands align neatly parallel to the mainland shore like green floating ribbons? Flooded parallel Dinaric ridges created classic 'Dalmatian-type coastlines' studied in every geography class!",
        },
        climate: {
          expression: 'happy',
          text: "On chilly winter mornings, cold inland **Bura** winds pour fiercely over karst gaps straight down onto warm coastal waters—stripping clouds crystal clear!",
        },
        landmarks: {
          expression: 'excited',
          text: "Over on coastal waterfront steps in Zadar, architect Nikola Bašić tuned 35 submerged pipes into a **Sea Organ**—where incoming Adriatic waves actually play shifting harmonies all day!",
        },
        recap: {
          expression: 'proud',
          text: "Now wait until Chapter 04—check the origin of everyday neckties (*cravats*) and Dubrovnik's 1377 maritime health invention!",
        },
      },
    },
    didYouKnow: {
      intro:
        'Seventeenth-century cavalry fashion inspiring global business attire, 1377 port-health history, and wave-powered coastal organs spotlight Croatia.',
      items: [
        {
          category: 'Culture',
          title: 'Croatian Cavalry Inspired the Modern Necktie (“Cravat”)',
          detail:
            'During 17th-century European campaigns in Paris, Croatian light horsemen wore distinctive knotted silk and linen scarves (*podgutnica*) around collars; fascinated Parisians called the fashion ***à la croate***—giving French **cravate** and English **cravat** (and Croatian Flag Day’s Oct 18 Cravat Day)!',
        },
        {
          category: 'Innovation',
          title: 'Dubrovnik Passed the World’s Earliest Maritime Quarantine Law (1377)',
          detail:
            'Confronting Black Death outbreaks without abandoning sea trade, Dubrovnik’s Great Council ordered arriving ships and crews to isolate thirty days (*trentino*)—later extended to **forty days** (*quarantena* from Italian *quaranta*, giving English **“quarantine”**) on offshore Lazareti stone shelters!',
        },
        {
          category: 'Architecture',
          title: 'Zadar’s Wave-Powered Sea Organ & Birthplace of Nikola Tesla',
          detail:
            'Coastal stone steps in Zadar hide resonant organ tubes tuned by ocean swells, while pioneering alternating-current electrical inventor **Nikola Tesla** was born inside mountain village Smiljan in Croatia’s Lika region in 1856.',
        },
      ],
      recap: [
        '17th-century Croatian cavalry silk neckcloths coined French *cravate* and modern neckties.',
        'Dubrovnik pioneered systematic 1377 maritime isolation, seeding the global practice of quarantine.',
        'Zadar’s architectural Sea Organ plays chords purely from lapping Adriatic swells.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Think neckties AND the global word 'quarantine' share Adriatic roots? Open Chapter 04!",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Next time anyone adjusts a neatly tied business tie or bow tie, remember fashionable 1630s Parisians admiring brave Croatian horsemen's scarves—literally shouting '*à la croate*' until 'cravat' stuck permanently!",
        },
        discoveriesB: {
          expression: 'happy',
          text: "And back in 1377, Ragusan town doctors built airy sunlit offshore stone lazareti outside Dubrovnik's walls so sailors rested 30–40 days safely without starving or halting spice ships!",
        },
        recap: {
          expression: 'proud',
          text: "Hvala! Croatia is stamped in MY ATLAS! Ready to cross east over Carpathian ridges to Romania's Danube Delta next?",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Five-crown Šahovnica, 16 Plitvice lakes, and 17th-century cravats—Croatia is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Croatian Parliament (Sabor) — Flag, Šahovnica Crown Regions & Independence (1990/1991)', publisher: 'Croatian Parliament / Government Portal', url: 'https://www.sabor.hr', year: '2024' },
    { title: 'Plitvice Lakes National Park, Old City of Dubrovnik & Historical Complex of Split', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org', year: '2024' },
    { title: 'Croatia Country Profile, Islands & Demography', publisher: 'Croatian Bureau of Statistics (DZS) / World Bank', url: 'https://www.worldbank.org/en/country/croatia', year: '2023' },
  ],
};
