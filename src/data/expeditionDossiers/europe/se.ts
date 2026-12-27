import type { CountryExpeditionDossier } from '../../../types/expedition';

export const SWEDEN_DOSSIER: CountryExpeditionDossier = {
  code: 'se',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Spanning 1,500 kilometres from lush beech groves across Skåne past 100,000 mirror-bright lakes up onto Arctic Lapland tundra, Sweden blends centuries-old Viking Baltic trade with modern scientific invention and the annual Nobel Prizes.',
    locationExplanation:
      'Anchored along the eastern half of the Scandinavian Peninsula facing the Baltic Sea and Gulf of Bothnia, Sweden borders Norway to its west and Finland to its northeast—connected southward by the **Øresund Bridge** to Denmark.',
    nationalHighlight:
      'Built across fourteen archipelago islands where Lake Mälaren meets the Baltic, **Stockholm** hosts world Nobel ceremonies alongside Sweden’s constitutional **1766 Freedom of the Press Act** and *Allemansrätten* right to roam nature.',
    krisA1: {
      expression: 'friendly',
      text: "Hej! Welcome to Sweden! Look closely at those bright blue-and-yellow Nordic Cross hues—derived cleanly from medieval golden Three Crowns coat-of-arms heraldry back in the 1500s!",
    },
    krisA2: {
      expression: 'explaining',
      text: "Look how dramatically the land stretches up the Baltic Sea—nearly seventy percent draped in spruce, pine, and birch forest dotted by around 100,000 lakes and ~267,000 coastal islands!",
    },
    krisA3: {
      expression: 'curious',
      text: "Think about legal freedom to pitch a tent cleanly on almost any forest edge (*Allemansrätten*), 1628's raised flagship *Vasa*, and Earth's earliest press-freedom law—shall we explore all four chapters?",
    },
  },
  chapters: {
    flag: {
      intro:
        'Modeled upon medieval golden royal seals (*Tre Kronor*, “Three Crowns”) against royal blue and patterned alongside the Nordic Cross tradition in the mid-1500s under **King Gustav Vasa** (and fixed clearly by the **1906 Flag Act** after union dissolution), Sweden’s golden-on-blue cross ranks among Europe’s classic maritime banners.',
      adoptedDate: '22 June 1906 (medieval–1569 documented; current blue lightened 1906)',
      designerOrOrigin: 'Derived from 14th-century Tre Kronor & King Gustav Vasa 16th-century heraldry',
      overview:
        'A light azure-blue 5:8 field divided orthogonally across a hoist-shifted golden-yellow Nordic cross.',
      symbolsAndColors: [
        {
          name: 'Golden-Yellow Nordic Cross',
          hex: '#FECC02',
          proportionNote: 'Horizontal & off-centre vertical gold cross',
          officialMeaning:
            'Reflects golden royal heraldry (Three Crowns and the Folkung lion on blue seals since the 1300s) alongside traditional Christian Nordic cross fellowship, sun, and generosity.',
        },
        {
          name: 'Light Sky-Blue Field',
          hex: '#006AA7',
          proportionNote: 'Surrounding Nordic sky/sea ground (brightened in 1906)',
          officialMeaning:
            'Evokes deep Scandinavian lakes, coastal Baltic skies, loyalty, and justice.',
        },
      ],
      evolution: [
        {
          era: '1569–1844',
          title: 'Early Royal Vasa Dark-Blue Cross Banner',
          summary:
            'Royal ordinances from **1569** directed golden crosses across royal navy standards, darkening toward navy tones alongside two- and three-tongued swallowtail royal ensigns.',
          colors: ['#003F87', '#FECC02'],
          layout: 'emblem',
        },
        {
          era: '1844–1905',
          title: 'Swedish–Norwegian Union *Sildesalaten* Canton Flag',
          summary:
            'Joint Swedish–Norwegian flags placed a dual-cross diagonal “Herring Salad” square inside the upper corner before 1905 peaceful separation.',
          colors: ['#003F87', '#FECC02', '#BA0C2F'],
          layout: 'canton',
        },
        {
          era: '1906–Present',
          title: 'Clean Bright-Azure Flag Act Standard',
          summary:
            'The Flag Act of 1906 removed the union corner cleanly and officially lightened navy blue into luminous cornflower sky blue.',
          colors: ['#006AA7', '#FECC02'],
          layout: 'emblem',
        },
      ],
      recap: [
        'Traceable to royal decrees of 1569 uniting 14th-century Three Crowns gold-on-blue heraldry with the Nordic Cross.',
        'The 1906 Flag Act lightened background navy clearly into bright azure sky blue.',
        'Triple-tailed swallowtail banners remain reserved uniquely for the monarch and armed forces.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Why did King Gustav Vasa and John III pick golden crosses atop blue? Medieval Swedish monarchs had already worn Three Golden Crowns atop royal blue shields since the 1360s!",
        },
        anatomy: {
          expression: 'curious',
          text: "Look carefully at Stockholm palace flagpoles versus residential poles: regular citizens fly neat 5:8 rectangles, whereas Royal Family banners end cleanly in a sharp THREE-tongued swallowtail!",
        },
        meanings: {
          expression: 'happy',
          text: "In 1906 lawmakers intentionally brightened dark navy into fresh cornflower-azure blue—helping the bright gold Nordic cross gleam clearly over Baltic winter waters.",
        },
        evolution: {
          expression: 'explaining',
          text: "Until 1905 peaceful separation, Sweden shared that upper-corner union square with Norway before restoring clean uncluttered yellow-on-blue.",
        },
        recap: {
          expression: 'determined',
          text: "Flag inspected! Next stop Chapter 02—eastern Baltic Viking trails, peaceful neutrality since 1814, and Nobel's scientific legacy.",
        },
      },
    },
    history: {
      intro:
        'From eastern **Varangian (Swedish Viking)** river merchants sailing all the way down Slavic rivers toward Constantinople, Sweden consolidated a 16th-century sovereign kingdom, grew briefly into a 17th-century Baltic Great Power, and then cultivated over two centuries free of war.',
      ancientRoots:
        'Sailing southeast across Baltic rivers rather than west across the Atlantic, Swedish **Varangian** traders centered on **Birka** and Gotland exchanged furs and silver clear down Volga waterways to Baghdad and Constantinople before Christianization and **King Gustav Vasa’s 1523** break from the Danish Kalmar Union.',
      milestones: [
        {
          period: '1611–1721',
          title: 'Gustavus Adolphus & Baltic Great Power Era (*Stormaktstiden*)',
          summary:
            'Disciplined iron metallurgy and modernized administration under **Gustavus Adolphus** extended Swedish territories around nearly the entire Baltic Sea until devastating wars against Russia’s Peter the Great ended Sweden’s Great Power bid in 1721.',
          keyFigure: 'King Gustav Vasa & Gustavus Adolphus',
        },
        {
          period: '1766 & 1814',
          title: 'World’s Earliest Press-Freedom Law & Unbroken Peace',
          summary:
            'Enacting the **1766 Freedom of the Press Act** abolished royal censorship and created public document transparency; following Finland’s 1809 loss and the **1814 Norwegian settlement**, Sweden stayed outside armed conflicts for more than two centuries prior to joining NATO in 2024.',
        },
        {
          period: '1901–Present',
          title: 'Nobel Prizes, Social-Democratic Welfare & Modern Tech',
          summary:
            'Funded by dynamite inventor **Alfred Nobel’s 1895 will**, Stockholm began awarding global **Nobel Prizes** in 1901 alongside domestic *Folkhemmet* social reforms turning agrarian Sweden into an industrial, telecommunications, and clean-tech pioneer.',
          keyFigure: 'Alfred Nobel & Selma Lagerlöf',
        },
      ],
      modernNation:
        'Today Sweden thrives as a progressive EU industrial hub blending electric mining, forest bio-materials, telecom infrastructure (Ericsson), music production, and digital engineering.',
      recap: [
        'Swedish Vikings (*Rus’ / Varangians*) traded eastward along Baltic and river routes toward Constantinople.',
        'Sweden passed the world’s first constitutional Freedom of the Press Act in 1766.',
        'Following 1814 peace and Alfred Nobel’s 1901 bequest, Sweden built a stable high-tech welfare democracy.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Wait until you trace where eastern Vikings from Sweden sailed around 850 CE: straight across Russian and Ukrainian rivers clear down to medieval Constantinople—some even carved Scandinavian runes inside Hagia Sophia!",
        },
        roots: {
          expression: 'curious',
          text: "In **1766**—ten years BEFORE the American Declaration of Independence!—Sweden's Parliament abolished prior book censorship and opened official government papers to ordinary readers!",
        },
        timeline: {
          expression: 'happy',
          text: "And look at writer **Selma Lagerlöf**: in 1909 this beloved Swedish storyteller became the very first woman in the world ever awarded the Nobel Prize in Literature!",
        },
        modern: {
          expression: 'determined',
          text: "Starting from modest rural timber farms in 1900, twentieth-century innovation launched precision ball bearings, clean hydro steel, Spotify, and three-point car safety belts (1959)!",
        },
        recap: {
          expression: 'excited',
          text: "Ready to island-hop 24,000+ Baltic skerries and visit snowy Arctic Lapland in Chapter 03?",
        },
      },
    },
    country: {
      intro:
        'Spanning gently sculpted Baltic bedrock plains studded with glacial lakes southward to rugged Arctic highlands bordering Norway, Sweden pairs endless pine-and-spruce taiga with remarkable coastal island archipelagos.',
      landscapeOverview:
        'Southern agricultural plains in **Skåne** slope up into central lowland basins filled with **Lake Vänern** (Europe’s third-largest lake) and **Vättern**, framed eastward by fractured rocky **Stockholm** and **Gotland** islands; northward sprawling coniferous taiga (**Norrland**) climbs past roaring iron-rich valleys up onto glaciated Arctic peaks reaching **Kebnekaise (2,096 m)** inside **Lapland (Sápmi)**.',
      climateAndEcosystems:
        'Warm Baltic bays moderate sunny July summers across Stockholm’s archipelago while northern winters drop far below freezing under bright **Aurora Borealis** skies across UNESCO **Laponia** permafrost wetlands.',
      features: [
        {
          name: 'Stockholm Archipelago (Skärgården)',
          category: 'Coast',
          coords: [18.70, 59.35],
          metric: '~24,000–30,000 granite islands & skerries',
          summary: 'Glacier-smoothed pine islands stretching cleanly outward from Lake Mälaren’s sea locks into the Baltic.',
        },
        {
          name: 'Kebnekaise & Laponian Area (Sápmi)',
          category: 'Mountain',
          coords: [18.517, 67.901],
          metric: '2,096 m (Sweden’s highest summit inside UNESCO Sápmi)',
          summary: 'Arctic granite massif anchoring traditional Sámi reindeer pastureland above Padjelanta plateaus.',
        },
        {
          name: 'Lake Vänern Basin',
          category: 'Lake',
          coords: [13.50, 58.92],
          metric: '5,650 km² (EU’s largest freshwater lake)',
          summary: 'Broad inland sea carved by receding continental ice sheets feeding the Göta älv out to Gothenburg.',
        },
      ],
      majorCities: [
        { name: 'Stockholm', role: '14-Island National Capital & Nobel City', coords: [18.0686, 59.3293] },
        { name: 'Gothenburg (Göteborg)', role: 'Western Kattegat Seaport & Vehicle Hub', coords: [11.9746, 57.7089] },
        { name: 'Malmö', role: 'Southern Øresund Bridge Crossing Hub', coords: [13.0038, 55.6050] },
        { name: 'Uppsala', role: 'Nordic Region’s Oldest University City (1477)', coords: [17.6389, 59.8586] },
      ],
      recap: [
        'Roughly 70% of Sweden is forested, dotted by ~100,000 lakes led by massive Lake Vänern.',
        'Around 267,000 coastal and inland islands—more than almost any country worldwide—line its coasts.',
        'Kebnekaise (2,096 m) rises inside Arctic Laponia along ancestral Sámi reindeer paths.',
      ],
      krisCommentary: {
        intro: {
          expression: 'surprised',
          text: "Count ALL Baltic, coastal, and freshwater islands across Sweden using strict satellite cartography—**over 267,000 islands**, the highest raw count of any country in the world!",
        },
        landscape: {
          expression: 'explaining',
          text: "Even capital Stockholm sits effortlessly across FOURTEEN distinct bedrock islands tied together by 57 bridges where clean Baltic water meets Lake Mälaren.",
        },
        climate: {
          expression: 'curious',
          text: "Because Ice Age glaciers pressed Sweden's crust deeply downward for millennia, northern coastal **High Coast (Höga Kusten)** rock actually rises smoothly roughly 8 millimetres out of sea water every single year!",
        },
        landmarks: {
          expression: 'excited',
          text: "Down in Malmö, the sweeping **Øresund Bridge–Tunnel** vaults right across eight kilometres of windy strait before ducking underground smoothly into Copenhagen airport!",
        },
        recap: {
          expression: 'proud',
          text: "Now wait until Chapter 04—check the 1628 flagship Vasa lifted intact out of cold Baltic mud AND public freedom to roam every forest (*Allemansrätten*)!",
        },
      },
    },
    didYouKnow: {
      intro:
        'Constitutional outdoor roaming freedoms, a miraculously intact 1628 timber warship, and world-changing engineering mark Sweden.',
      items: [
        {
          category: 'Tradition',
          title: '*Allemansrätten* Grants Everyone Constitutional Freedom to Roam Nature',
          detail:
            'Built around the gentle motto **“Do not disturb, do not destroy,”** Sweden’s constitutional **Right of Public Access** (*Allemansrätten*) lets hikers, berries-foragers, paddlers, and quiet one-night tent campers traverse nearly any unfenced woodland or shoreline respectfully—even on private land!',
        },
        {
          category: 'Architecture',
          title: 'The 1628 Royal Warship *Vasa* Sailed 1,300 Metres—Then Survived 333 Years Intact',
          detail:
            'Overburdened by heavy double bronze cannon decks, **Vasa** heeled abruptly and sank right inside Stockholm Harbour on her maiden 1628 voyage. Because frigid brackish Baltic waters stay free of wood-boring shipworms, salvors hoisted **98% of original oak carvings cleanly in 1961** for display!',
        },
        {
          category: 'Innovation',
          title: 'Volvo Gifted the Open 1959 Three-Point Seatbelt Patent to All Automakers',
          detail:
            'Engineered in 1959 by Swedish aviation safety designer **Nils Bohlin** at Volvo, the V-shaped three-point lap-and-diagonal seatbelt proved so vital that the company released the life-saving design open-patent worldwide free of royalties—saving an estimated million+ lives.',
        },
      ],
      recap: [
        'Constitutional *Allemansrätten* gives everyone peaceful access to roam, pick berries, and camp responsibly.',
        'Raised cleanly in 1961, the 1628 warship *Vasa* preserves 98% original gilded oak shipwork.',
        'Nils Bohlin’s open-patent 1959 three-point seatbelt transformed passenger safety globally.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "An almost untouched 400-year-old oak warship, open forest camping rights, AND free open-source lifesaving seatbelts? Chapter 04 is loaded!",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Walk inside Stockholm's Vasa Museum: no modern replica at all—every grimacing sculpted lion head and hand-planed spruce plank survived three centuries perfectly preserved in cold shipworm-free mud!",
        },
        discoveriesB: {
          expression: 'happy',
          text: "And whenever summer wild blueberries ripen, *Allemansrätten* means families grab clean baskets and forage respectfully beneath tall birch trees without needing special park tickets!",
        },
        recap: {
          expression: 'proud',
          text: "Tack så mycket! Sweden is stamped in MY ATLAS! Ready to cross the Gulf of Bothnia into sauna-and-lake-filled Finland next?",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Blue-gold cross, 1766 press freedom, and intact 1628 *Vasa*—Sweden is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Riksdag & Sveriges Flagga (Flag Act 1906, 1766 Freedom of Press, Allemansrätten)', publisher: 'Government Offices of Sweden / Riksdagen', url: 'https://www.government.se', year: '2024' },
    { title: 'Laponian Area, Birka/Hovgården & High Coast', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org', year: '2024' },
    { title: 'Sweden Country Profile, Islands & Demography', publisher: 'Statistics Sweden (SCB) / World Bank', url: 'https://www.worldbank.org/en/country/sweden', year: '2023' },
  ],
};
