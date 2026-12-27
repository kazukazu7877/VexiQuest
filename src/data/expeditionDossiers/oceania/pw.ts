import type { CountryExpeditionDossier } from '../../../types/expedition';

export const PALAU_DOSSIER: CountryExpeditionDossier = {
  code: 'pw',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Rising at the far western edge of Micronesia through lush terraced volcanic slopes and hundreds of mushroom-shaped limestone Rock Islands, Palau pioneered both the world’s first shark sanctuary and the visitor Passport Pledge.',
    locationExplanation:
      'Situated southeast of the Philippines and north of West Papua across western Micronesia, this ~340-island archipelago centres around large hilly Babeldaob Island, bustling Koror, and the emerald **Rock Islands Southern Lagoon**.',
    nationalHighlight:
      'Relocated in 2006 from bustling Koror to hilltop **Ngerulmud** (tiny population—the world’s least populated capital hub), Palau blends UNESCO marine lakes with deep Austronesian heritage.',
    krisA1: {
      expression: 'curious',
      text: "Alii! Welcome to Palau! Wait before guessing what that bright golden circle represents—unlike Japan's rising sun, Palau's off-centre gold disc is a shining FULL MOON!",
    },
    krisA2: {
      expression: 'explaining',
      text: "Check westernmost Micronesia on the chart—Palau's coral reefs shelter mushroom-capped emerald islets, landlocked saltwater jellyfish lakes, and steep volcanic ridges on Babeldaob!",
    },
    krisA3: {
      expression: 'excited',
      text: "Did you know every arriving passport gets stamped with an environmental promise to Palau's children? Ready to unlock all four Palauan chapters?",
    },
  },
  chapters: {
    flag: {
      intro:
        'Selected by national competition from over a thousand designs by Palauan artist **Blau Skebong** and raised on 1 January 1981 when constitutional self-rule took effect, Palau’s clean sky-blue and golden-disc banner carries distinctly lunar symbolism.',
      adoptedDate: '1 January 1981',
      designerOrOrigin: 'Designed by Blau Skebong (1979–1981 competition winner)',
      overview:
        'A bright sky-blue 5:8 field displaying a large golden-yellow disc centred slightly toward the flagpole side (7/16 along horizontal width).',
      symbolsAndColors: [
        {
          name: 'Golden Full Moon Disc',
          hex: '#FFDE00',
          proportionNote: 'Off-centre toward hoist (diameter ~3/5 flag height)',
          officialMeaning:
            'Represents the full moon (*buil*), traditionally revered across Palau as the auspicious seasonal time for harvests, fishing, net-casting, boat-building, feasts, and human harmony with nature.',
        },
        {
          name: 'Light Sky-Blue Field',
          hex: '#0099FF',
          proportionNote: 'Full surrounding field',
          officialMeaning:
            'Symbolises the surrounding Pacific Ocean and Palau’s peaceful transition from foreign administration toward sovereign independence.',
        },
      ],
      evolution: [
        {
          era: '1965–1980',
          title: 'UN Trust Territory of the Pacific Islands Banner',
          summary:
            'Before ratifying Palau’s separate constitution in 1979–80, regional government flew the light-blue six-star Trust Territory flag.',
          colors: ['#5B92E5', '#FFFFFF'],
          layout: 'emblem',
        },
        {
          era: '1981–Present',
          title: 'Sky-Blue and Full Moon National Flag',
          summary:
            'Hoisted on New Year’s Day 1981 under founding President Haruo Remeliik, preserving Blau Skebong’s luminous golden-moon minimalism right through full 1994 independence.',
          colors: ['#0099FF', '#FFDE00'],
          layout: 'emblem',
        },
      ],
      recap: [
        'Created by Palauan artist Blau Skebong and adopted on 1 January 1981.',
        'The golden disc depicts the traditional full moon (*buil*), NOT a sun—marking cycles of harvest and peace.',
        'Slight hoist offset prevents distortion and mirrors visual balance when flying in ocean winds.',
      ],
      krisCommentary: {
        intro: {
          expression: 'surprised',
          text: "Surprise of the Pacific: almost everybody guesses Palau's golden disc is a blazing tropical sun—until reading Palau's own Flag Act! It is officially the FULL MOON!",
        },
        anatomy: {
          expression: 'curious',
          text: "Notice how Blau Skebong shifted the circle gently left toward the flagpole—just like Bangladesh—so when ocean breezes ripple the fly tip, the moon sits neatly balanced!",
        },
        meanings: {
          expression: 'happy',
          text: "In Palauan custom, full-moon tides govern when community fishermen launch nets, carve bai beams, and celebrate village harvests.",
        },
        evolution: {
          expression: 'explaining',
          text: "Since January 1, 1981, this tranquil moon-on-ocean flag never needed a single stripe or crest update.",
        },
        recap: {
          expression: 'determined',
          text: "Now let's paddle into ancient terraced hills, WWII battles on Peleliu, and Palau's pioneer nuclear-free constitution in Chapter 02!",
        },
      },
    },
    history: {
      intro:
        'Archaeological earth terraces sculpted into Babeldaob’s hillsides more than two thousand years ago open Palau’s story—continuing throughYapese *Rai* quarrying expeditions, Japanese Mandate rule in Koror, fierce Peleliu combat, and independent conservation leadership.',
      ancientRoots:
        'Early Austronesian voyagers arrived by around **1000 BCE**, raising extraordinary stepped hill-crown **earthwork terraces** across volcanic **Babeldaob** alongside elaborately painted timber **bai** clan meeting houses celebrating matrilineal ancestral deeds.',
      milestones: [
        {
          period: '1885–1944',
          title: 'Spanish, German & Japanese Nan’yō Capital in Koror',
          summary:
            'After short Spanish and German phases (selling the Carolines in 1899), Japan selected bustling Koror as headquarters for its entire League of Nations **South Seas Mandate** (1919–44), before the brutal September–November 1944 **Battle of Peleliu** scarred southern limestone ridges.',
        },
        {
          period: '1979–1994',
          title: 'Nuclear-Free Constitution & Sovereignty (1 October 1994)',
          summary:
            'Refusing to join the eastern Micronesia federation in 1978, Palauan voters ratified the world’s first explicitly **nuclear-free constitution** in 1979—holding repeated referendums protecting that clause before entering sovereign independence with UN admission under the 1994 Compact.',
          keyFigure: 'Haruo Remeliik & Lazarus Salii',
        },
        {
          period: '2006–Present',
          title: 'Ngerulmud Relocation & Global Ocean Stewardship',
          summary:
            'Moving national executive and congressional offices from crowded Koror to quiet Ngerulmud (Melekeok State, Babeldaob) in October 2006, Palau established pioneering shark sanctuaries and the 2015–2017 marine sanctuary conservation agenda.',
        },
      ],
      modernNation:
        'Modern Palau anchors world-class diving tourism, tuna conservation enforcement across its 600,000+ km² ocean zone, and sustainable village hospitality.',
      recap: [
        'Ancient Palauans carved monumental hillside step terraces across Babeldaob and carved Yap’s Rai stone coins.',
        'Koror served as Japan’s interwar Micronesia capital prior to fierce 1944 fighting on Peleliu.',
        'Palau gained full UN-member independence in 1994 and shifted its capital to Ngerulmud in 2006.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Remember those huge doughnut-shaped Rai money wheels we saw over in Yap? Ancient Yapese canoe crews actually sailed RIGHT HERE to Palau's sheltered Rock Island quarries to carve them out of limestone cliffs!",
        },
        roots: {
          expression: 'curious',
          text: "High across green hills on Babeldaob stand mysterious pyramid-like stepped earth terraces—built by early communities centuries before any European ship sighted Micronesia.",
        },
        timeline: {
          expression: 'determined',
          text: "Between 1979 and 1994, Palauan voters turned out repeatedly to uphold their proud nuclear-free constitutional principles—negotiating patiently until independence came safely on October 1, 1994.",
        },
        modern: {
          expression: 'happy',
          text: "And shifting government halls inland to quiet Ngerulmud in 2006 relieved crowded Koror while sparking development across main island Babeldaob.",
        },
        recap: {
          expression: 'excited',
          text: "Ready to drift between 400 forested mushroom Rock Islands in Chapter 03?",
        },
      },
    },
    country: {
      intro:
        'Blending hilly clay mountains on volcanic **Babeldaob** with sculpted emerald karst mushroom domes poking out of jewel-toned **Southern Lagoon** waters, Palau is visually unlike almost anywhere else on Earth.',
      landscapeOverview:
        'Volcanic **Babeldaob** (over 70% of national land area, crowning **Mount Ngerchelchuus at 242 m**) slopes down coastal bays toward urbanised **Koror Island**, linked southward by bridge arches toward **445 uninhabited undercut limestone Rock Islands (*Chelbacheb*)** sheltering saltwater **marine lakes** inside raised ancient coral reefs.',
      climateAndEcosystems:
        'Warm maritime sunshine pairs with rich outer-reef drop-offs nourishing saltwater crocodiles, dugongs, sea turtles, giant clams, and vibrant coral walls.',
      features: [
        {
          name: 'Rock Islands Southern Lagoon (Chelbacheb)',
          category: 'National Park',
          coords: [134.36, 7.21],
          metric: 'UNESCO 445 undercut limestone islands & 52 marine lakes',
          summary: 'Tidal-eroded mushroom domes rising above turquoise corridors enclosing endemic marine-lake wildlife.',
        },
        {
          name: 'Babeldaob Island & Mount Ngerchelchuus',
          category: 'Island',
          coords: [134.55, 7.58],
          metric: '242 m peak; ~72% of Palau’s landmass',
          summary: 'Volcanic rolling-hill mainland housing Ngerulmud capital complex, Ngardmau waterfalls, and ancient Badrulchau monoliths.',
        },
        {
          name: 'Peleliu Limestone Ridges',
          category: 'Coast',
          coords: [134.24, 7.01],
          metric: 'Southern coral-ridge barrier island',
          summary: 'Lush coral-fringed southern island preserving dense forest caves and WWII coastal relics.',
        },
      ],
      majorCities: [
        { name: 'Ngerulmud (Melekeok)', role: 'Hilltop Federal Capital Compound (Babeldaob)', coords: [134.6242, 7.5004] },
        { name: 'Koror', role: 'Commercial Harbor & Largest Town (~60%+ pop.)', coords: [134.4789, 7.3419] },
        { name: 'Airai', role: 'Southern Babeldaob Airport & Bridge Gate', coords: [134.5500, 7.3600] },
      ],
      recap: [
        'UNESCO-listed Rock Islands Southern Lagoon encompasses 445 undercut limestone domes and 52 marine lakes.',
        'Large Babeldaob Island holds hilltop capital Ngerulmud while nearby Koror stays the commercial hub.',
        'Tidal saltwater dissolution undercuts Rock Island shorelines into dramatic green umbrellas.',
      ],
      krisCommentary: {
        intro: {
          expression: 'surprised',
          text: "Wait until you fly low over the Rock Islands: acid ocean water and tiny boring sponges eat notches cleanly at waterline—turning whole coral mountains into floating emerald mushrooms!",
        },
        landscape: {
          expression: 'explaining',
          text: "Notice tiny hilltop Ngerulmud sits proudly out in eastern Babeldaob overlooking the sea—almost nobody lives inside the capital precinct itself, while lively shops buzz down in Koror!",
        },
        climate: {
          expression: 'curious',
          text: "Locked securely inside hollow limestone cups across the Rock Islands sit 52 isolated marine lakes—each one evolving like a miniature Darwinian island underwater!",
        },
        landmarks: {
          expression: 'happy',
          text: "On north Babeldaob near Ngarchelong, enigmatic volcanic stone faces at **Badrulchau** gaze silently out toward Pacific dawns!",
        },
        recap: {
          expression: 'proud',
          text: "Wait until Chapter 04—check the Passport Eco-Pledge, Shark Sanctuary, and millions of golden sun-following jellyfish!",
        },
      },
    },
    didYouKnow: {
      intro:
        'Pioneering conservation lawmaking and unusual marine lake biology showcase Palau’s extraordinary relationship with ocean life.',
      items: [
        {
          category: 'Culture',
          title: 'World’s First Mandatory Passport Eco-Pledge (2017)',
          detail:
            'Launched by Palau’s youth and enacted in December 2017, every arriving international traveller receives a full-page passport visa stamp—the **Palau Pledge**—which must be signed at immigration vowing to tread lightly and leave nothing harmed for Palau’s children.',
        },
        {
          category: 'Nature',
          title: 'Ongeim’l Tketau (“Jellyfish Lake”) & Solar Migration',
          detail:
            'Isolated inland since ancient sea-level rise cut off coral canyons, millions of golden jellyfish (*Mastigias papua etpisoni*) pack Ongeim’l Tketau swimming horizontally east-to-west every day so symbiotic algae inside their bells harvest sunlight—losing painful sting potency across millennia free of predators.',
        },
        {
          category: 'Innovation',
          title: 'Created the World’s First National Shark Sanctuary (2009)',
          detail:
            'Proclaiming its entire ~600,000-km² exclusive economic zone off-limits to commercial shark fishing in 2009—and expanding a sweeping **Palau National Marine Sanctuary** protecting 80% of national waters from commercial fishing in 2015—Palau proved healthy living reefs earn far more through conservation than slaughter.',
        },
      ],
      recap: [
        'Since 2017, immigrants stamp and sign the conservation Palau Pledge directly in every passport.',
        'Landlocked Ongeim’l Tketau holds millions of golden jellyfish powered by sunlight-farming algae.',
        'Palau created Earth’s first nationwide shark sanctuary back in 2009.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "A passport stamp authored by schoolkids AND golden jellyfish following the sun across a hidden marine lake? Chapter 04 has both!",
        },
        discoveriesA: {
          expression: 'happy',
          text: "When border officers open visitors' passports in Koror and stamp the poetic 'Children of Palau, I take this pledge to preserve and protect your beautiful and unique island home'—every single tourist notices conservation immediately!",
        },
        discoveriesB: {
          expression: 'surprised',
          text: "And inside Ongeim'l Tketau, golden jellyfish literally turn themselves into living floating solar panels—swimming backward and rotating softly beneath noon sunshine so their internal micro-algae thrive!",
        },
        recap: {
          expression: 'proud',
          text: "Palau complete! Claim your stamp in MY ATLAS and let's fly south to massive mountainous Papua New Guinea next.",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Full-moon banner, Rock Island lagoons, and the Palau Pledge—Palau is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Palau National Government, Flag Symbolism & Palau Pledge', publisher: 'Office of the President / Government of Palau', url: 'https://www.palaugov.pw', year: '2024' },
    { title: 'Rock Islands Southern Lagoon', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/list/1386/', year: '2024' },
    { title: 'Palau Country Profile & Population', publisher: 'Palau Office of Planning & Statistics / World Bank', url: 'https://www.worldbank.org/en/country/palau', year: '2023' },
  ],
};
