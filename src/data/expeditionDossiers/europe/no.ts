import type { CountryExpeditionDossier } from '../../../types/expedition';

export const NORWAY_DOSSIER: CountryExpeditionDossier = {
  code: 'no',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Carved along its western ocean spine by Ice Age glaciers into hundreds of deep sheer-walled sea fjords and rugged island skerries reaching past the Arctic Circle, Norway stretches northward to midnight suns and northern lights.',
    locationExplanation:
      'Occupying the rugged western rim of the Scandinavian Peninsula facing the Norwegian Sea, Norway borders Sweden, Finland, and far northern Russia—while extending high into Arctic latitudes toward the **Svalbard** archipelago.',
    nationalHighlight:
      'Nearly all mainland electricity flows cleanly from tumbling mountain hydropower, while offshore oil revenues were channelled into the world’s largest public Sovereign Wealth Fund for future generations.',
    krisA1: {
      expression: 'curious',
      text: "Hei! Welcome to Norway! Look closely at the layered colours inside this classic Nordic cross: red field, crisp white outline, and an indigo-blue inner cross!",
    },
    krisA2: {
      expression: 'explaining',
      text: "Notice how astonishingly jagged Norway's Atlantic shoreline is on the map—include tens of thousands of coastal islands and winding glacier fjords and the shoreline stretches tens of thousands of kilometres!",
    },
    krisA3: {
      expression: 'excited',
      text: "Did you know Norway invented cheese slicers AND built the world's longest 24.5-kilometre road tunnel straight through rock? Let's unlock all four chapters!",
    },
  },
  chapters: {
    flag: {
      intro:
        'Designed in **1821** by Bergen merchant and Member of Parliament **Fredrik Meltzer**, Norway’s red-white-blue Nordic Cross unified crimson-and-white ties from centuries of Danish union with deep blue inspired by revolutionary France, the US, and Sweden.',
      adoptedDate: '17 July 1821 (merchant civil ensign; full un-badged state flag 1899/1905)',
      designerOrOrigin: 'Designed by MP Fredrik Meltzer (adopted by the Storting in May 1821)',
      overview:
        'A bright crimson field (`16:22` proportion) crossed horizontally and vertically—offset toward the hoist in traditional Nordic Cross layout—by an indigo-blue cross bordered evenly in white.',
      symbolsAndColors: [
        {
          name: 'Indigo-Blue Inner Cross',
          hex: '#00205B',
          proportionNote: 'Off-centre horizontal & vertical cross bars',
          officialMeaning:
            'Positioned over a crisp Nordic Christian cross, Fredrik Meltzer specifically chose royal/indigo blue paired with red and white as colours shared by constitutional liberty nations (France, USA, Great Britain) alongside historic Scandinavian neighbours.',
        },
        {
          name: 'White Fimbriation & Crimson Canvas',
          hex: '#BA0C2F',
          proportionNote: 'White cross borders separating blue from crimson field',
          officialMeaning:
            'Honoured centuries of shared heritage with the red-and-white *Dannebrog* while distinguishing Norway crisply at sea without repeating Denmark’s or Sweden’s exact two-tone patterns.',
        },
      ],
      evolution: [
        {
          era: '1844–1899',
          title: 'Union-Badged *Sildesalaten* (“Herring Salad”) Era',
          summary:
            'During personal union with Sweden (1814–1905), royal ordinances temporarily inserted a tiny geometric Norwegian–Swedish blended square (“Herring Salad”) into the upper-left corner—unpopular among Norwegian citizens seeking distinct identity.',
          colors: ['#BA0C2F', '#00205B', '#FECC00'],
          layout: 'canton',
        },
        {
          era: '1899 / 1905–Present',
          title: 'Pure Meltzer Tricolour Nordic Cross',
          summary:
            'Parliament voted three times to remove the union mark from merchant banners in 1899 before full peaceful independence in 1905 restored Meltzer’s clean three-colour cross across land and sea.',
          colors: ['#BA0C2F', '#FFFFFF', '#00205B'],
          layout: 'emblem',
        },
      ],
      recap: [
        'Designed in 1821 by Bergen MP Fredrik Meltzer in traditional 16:22 Nordic Cross proportions.',
        'Blended red-white-blue liberty symbolism cleanly atop Scandinavian heritage.',
        'Removed union canton markings permanently after 1899–1905 peaceful dissolution with Sweden.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Look how visually satisfying Norway's flag trick is: tucking smaller cross flags inside corners never looked quite free—Fredrik Meltzer's 1821 design is literally the 'Mother of Flags' that hides France, Netherlands, Finland, Poland, and Thailand inside its stripes!",
        },
        anatomy: {
          expression: 'curious',
          text: "Count the proportions left to right: 6 units red, 1 white, 2 blue, 1 white, and 12 longer units red out toward the fly—offsetting the cross toward the pole so wind doesn't crowd it!",
        },
        meanings: {
          expression: 'happy',
          text: "Red, white, and blue deliberately nodded toward democratic constitutions like France and the United States back when absolute monarchies still ruled much of Europe.",
        },
        evolution: {
          expression: 'surprised',
          text: "Norwegian sailors cheerfully nicknamed the 1844–1899 blended union corner-badge *Sildesalaten*—literally 'the Herring Salad'—before cheering its removal!",
        },
        recap: {
          expression: 'determined',
          text: "Next stop Chapter 02—Viking longships, the 1814 Eidsvoll Constitution, 1905 independence, and the world's largest sovereign wealth fund!",
        },
      },
    },
    history: {
      intro:
        'Steered by swift Viking dragonships reaching Iceland, Greenland, and North America around 1000 CE, Norway later passed centuries in unions with Denmark and Sweden before drafting Europe’s early democratic constitution in 1814 and gaining peaceful freedom in 1905.',
      ancientRoots:
        'Bronze-age rock carvings along Bohuslän and Alta give way to **Harald Fairhair** unifying early coastal petty kingdoms around **872 CE**, launching the **Viking Age**—master clinker shipbuilders (**Oseberg & Gokstad** oak hulls), **Sámi** northern reindeer-herding communities, and **Nidaros** stone cathedral.',
      milestones: [
        {
          period: '1397–1814',
          title: 'Kalmar / Danish Union & 17 May 1814 Eidsvoll Constitution',
          summary:
            'Following centuries ruled jointly from Copenhagen, 112 elected delegates gathered hastily at **Eidsvoll Manor** on **17 May 1814** to adopt a remarkably liberal separation-of-powers **Constitution**—kept intact even after brief pressure forced personal crown union under Sweden until 1905.',
        },
        {
          period: '1905 & 1911–1945',
          title: 'Peaceful 1905 Independence & Polar Exploration Era',
          summary:
            'A peaceful national plebiscite dissolved the Swedish union smoothly in **1905**; explorer **Roald Amundsen** reached the **South Pole (1911)** ahead of fierce storms, while merchant mariners and domestic resistance endured Nazi German occupation from 1940 to May 1945.',
          keyFigure: 'Roald Amundsen & Fridtjof Nansen',
        },
        {
          period: '1969–Present',
          title: 'North Sea Oil Discovery & Future Generations Fund',
          summary:
            'Striking the vast offshore **Ekofisk** oilfield in December 1969 transformed modest maritime Norway: rather than spending revenues fast, Norway created the **Government Pension Fund Global (1990)** investing wisely across worldwide equities for future generations.',
        },
      ],
      modernNation:
        'Modern Norway pairs high-welfare civic trust, electrified transport (leading global EV share!), offshore green wind/hydro tech, Atlantic salmon aquaculture, and Nobel Peace Prize hosting in Oslo.',
      recap: [
        'Norwegian–Icelandic Viking navigators reached Greenland and Newfoundland centuries before Columbus.',
        'Celebrated every 17 May (*Syttende Mai*), the 1814 Eidsvoll Constitution underpins continuous democracy.',
        'Peaceful 1905 separation and the 1990 Sovereign Wealth Fund anchored lasting civic prosperity.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Think about how unusual Norway's National Day is on May 17th: instead of military parades with tanks rolling down Oslo streets, cheering schoolchildren march in folk *bunad* embroidery carrying brass bands and flags!",
        },
        roots: {
          expression: 'curious',
          text: "Inside Oslo's Viking collections rest whole nine-century-old ocean-going oak longships excavated remarkably preserved out of blue clay mounds—so flexible their overlapping planks rode Atlantic storm waves smoothly!",
        },
        timeline: {
          expression: 'happy',
          text: "In 1905, Norway and Sweden resolved constitutional independence entirely via ballots and diplomacy—preventing war cleanly between two proud neighbours.",
        },
        modern: {
          expression: 'excited',
          text: "And saving offshore Ekofisk oil taxes inside a transparent ethical Wealth Fund—instead of inflating sudden spending—set a textbook global model!",
        },
        recap: {
          expression: 'determined',
          text: "Let's sail deep emerald Sognefjord and Geirangerfjord beneath snowy peaks in Chapter 03!",
        },
      },
    },
    country: {
      intro:
        'Shaped like an elongated granite spine sliced transversely along its Atlantic side by colossal U-shaped drowned glacier valleys (*fjords*), Norway climbs sharply from sea surf straight to snowy alpine glaciers.',
      landscapeOverview:
        'The ancient **Scandinavian Mountains** rise starkly from coastal western shores—peaking at **Galdhøpiggen (2,469 m)** in **Jotunheimen**—dropping dramatically along colossal **Sognefjord (205 km long, 1,308 m deep)** and **Geirangerfjord** while sloping gently east toward evergreen **Glomma** timber valleys around Oslo, soaring north past the **Lofoten** granite needles to **North Cape (Nordkapp)**.',
      climateAndEcosystems:
        'Warm North Atlantic currents keep even sub-Arctic ports like **Tromsø** and Hammerfest mostly ice-free year-round, nurturing coastal puffin cliffs, mountain **Sámi** reindeer tundra on **Finnmark**, and high Arctic polar bears on distant **Svalbard**.',
      features: [
        {
          name: 'Geirangerfjord & Nærøyfjord',
          category: 'Coast',
          coords: [7.09, 62.10],
          metric: 'UNESCO vertical 1,400-m glacier sea canyons',
          summary: 'Deep cobalt-blue drowned glacier troughs framed by cascading Seven Sisters waterfalls and cliffside farms.',
        },
        {
          name: 'Sognefjord (King of the Fjords)',
          category: 'Coast',
          coords: [6.00, 61.12],
          metric: '205 km inland reach & 1,308 m sea depth',
          summary: 'Norway’s longest and deepest fjord winding beneath Jostedalsbreen—continental Europe’s largest glacier.',
        },
        {
          name: 'Galdhøpiggen (Jotunheimen Massif)',
          category: 'Mountain',
          coords: [8.312, 61.636],
          metric: '2,469 m (highest mountain in Northern Europe)',
          summary: 'Jagged glaciated gneiss peak overlooking Jotunheimen’s sweeping high mountain plateaus.',
        },
      ],
      majorCities: [
        { name: 'Oslo', role: 'Fjordside Capital & Nobel Peace Hub', coords: [10.7522, 59.9139] },
        { name: 'Bergen', role: 'UNESCO Bryggen Hanseatic Fjord Port', coords: [5.3221, 60.3913] },
        { name: 'Trondheim', role: 'Historic Medieval Capital & Nidaros Hub', coords: [10.3951, 63.4305] },
        { name: 'Tromsø', role: 'Arctic Circle Gateway & Aurora Hub (69.6°N)', coords: [18.9553, 69.6492] },
      ],
      recap: [
        'Over 1,000 glacier-carved fjords dent Norway’s long Atlantic shore, led by 205-km Sognefjord.',
        'Jotunheimen peaks culminate at 2,469-m Galdhøpiggen—highest in Scandinavia.',
        'Warm Atlantic Gulf Stream currents allow thriving Arctic towns far north of the Arctic Circle.',
      ],
      krisCommentary: {
        intro: {
          expression: 'surprised',
          text: "Stand outdoors at Geirangerfjord gazing straight upward 1,400 metres past sheer cliffs AND realize water beneath your ferry plunges hundreds of metres deeper still!",
        },
        landscape: {
          expression: 'explaining',
          text: "Massive Ice Age ice tongues bulldozed deep ocean canyons far below sea level—when the glaciers melted, bright Atlantic seawater poured cleanly miles inland forming Norway's fjords!",
        },
        climate: {
          expression: 'curious',
          text: "Compare sunny seaside Bergen in the rainy west (one of Europe's rainiest cities!) with dry crisp snow inland across Jotunheimen mountains only hours east!",
        },
        landmarks: {
          expression: 'excited',
          text: "Up in northern **Lofoten**, pointed jagged dark granite mountains erupt straight out of icy turquoise water beside bright red fishermen's stilt huts (*rorbuer*)!",
        },
        recap: {
          expression: 'proud',
          text: "Now step into Chapter 04—check the 24.5-kilometre Lærdal Tunnel, Svalbard Global Seed Vault, and Norway's everyday EV revolution!",
        },
      },
    },
    didYouKnow: {
      intro:
        'Record mountain tunnel engineering, permafrost global seed vaults, and clean hydro-electrified roads shine in Norway.',
      items: [
        {
          category: 'Architecture',
          title: 'Lærdal Tunnel Is the World’s Longest Road Tunnel (24.51 km)',
          detail:
            'Bored directly beneath solid gneiss mountains in western Vestland (opened **2000**) to replace hazardous snowy ferries and mountain passes linking Oslo–Bergen, the 24.5-km **Lærdal Tunnel** even includes three immense illuminated cavern halls bathed in blue-gold aurora lighting to keep drivers alert!',
        },
        {
          category: 'Innovation',
          title: 'Svalbard Global Seed Vault Safeguards Earth’s Crop Diversity',
          detail:
            'Excavated 130 metres deep inside naturally frozen Arctic sandstone mountain permafrost on **Spitsbergen (Svalbard)**, this backup vault preserves over 1.2 million duplicate food-crop seed samples from nearly every nation safely against war or disaster.',
        },
        {
          category: 'Nature',
          title: '~98–99% Clean Renewable Electricity Powers World-Leading EV Adoption',
          detail:
            'Abundant cascading mountain waterfalls generate virtually all domestic electricity cleanly via hydro turbines—helping incentives lift battery-electric cars past **80–90% of annual new passenger car sales** across Norway!',
        },
      ],
      recap: [
        'Opened in 2000, the 24.51-km Lærdal Tunnel stays the longest road tunnel on Earth.',
        'Arctic Svalbard’s frozen mountain Seed Vault guards backup crop diversity for humanity.',
        'Mountain hydro turbines generate nearly 100% renewable grid electricity supporting world-leading EV roads.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Imagine driving twenty-four straight kilometres underground OR storing backup seeds from every farm on Earth inside an Arctic glacier tunnel! Open Chapter 04!",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Psychologists actually helped light the massive underground caves spaced every six kilometres inside the Lærdal Tunnel—bathing vaulted rock walls in cool sunrise blues so twenty-minute drives never feel monotonous!",
        },
        discoveriesB: {
          expression: 'happy',
          text: "And out across icy Svalbard near Longyearbyen, agricultural seed banks from India to Peru keep secure 'black box' backup packets safely frozen at −18°C inside the Seed Vault!",
        },
        recap: {
          expression: 'proud',
          text: "Tusen takk! Norway is stamped in MY ATLAS! Ready to cross east over Kjølen mountains into Nobel-honouring Sweden next?",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Blue-white-red cross, Sognefjord canyons, and Svalbard Seed Vault—Norway is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Stortinget & Ministry of Foreign Affairs — Flag Law (1821/1899), 1814 Constitution & Sovereign Fund', publisher: 'Government of Norway (regjeringen.no)', url: 'https://www.regjeringen.no', year: '2024' },
    { title: 'West Norwegian Fjords (Geirangerfjord & Nærøyfjord) & Bryggen', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org', year: '2024' },
    { title: 'Norway Country Data, Clean Energy & Demography', publisher: 'Statistics Norway (SSB) / World Bank', url: 'https://www.worldbank.org/en/country/norway', year: '2023' },
  ],
};
