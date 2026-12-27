import type { CountryExpeditionDossier } from '../../../types/expedition';

export const KIRIBATI_DOSSIER: CountryExpeditionDossier = {
  code: 'ki',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Scattering thirty-two low coral atolls and one raised limestone island across roughly 3.5 million square kilometres of central Pacific water, Kiribati is the only sovereign country reaching into all four hemispheres.',
    locationExplanation:
      'Straddling both the Equator and the 180° meridian across central Micronesia and Polynesia, the Republic of Kiribati links the Gilbert, Phoenix, and Line island archipelagos over nearly 4,000 kilometres west to east.',
    nationalHighlight:
      'Pronounced "Ki-ri-bas" (adapted from historic Gilbert Islands naming in local orthography), this vast marine republic pioneered one of Earth’s largest oceanic conservation parks around the Phoenix Islands.',
    krisA1: {
      expression: 'excited',
      text: "Mauri! Welcome to Kiribati! Look at that magnificent golden frigatebird soaring above a 17-ray sunrise over crisp blue-and-white ocean waves—every wave band and ray actually counts something specific!",
    },
    krisA2: {
      expression: 'explaining',
      text: "Spread your fingers across the map from Tarawa past tiny Kanton all the way east to Kiritimati—Kiribati crosses BOTH the Equator and the 180° antimeridian simultaneously!",
    },
    krisA3: {
      expression: 'curious',
      text: "Did you know Kiritimati atoll holds more land than half of all coral atolls combined—and Millennium Island greets each New Year's dawn first? Let's unlock all four chapters!",
    },
  },
  chapters: {
    flag: {
      intro:
        'Adopted upon independence on 12 July 1979, Kiribati’s national banner is a full-field heraldic enlargement of its colonial coat-of-arms badge originally designed in the 1930s by writer and administrator Sir Arthur Grimble.',
      adoptedDate: '12 July 1979 (armorial origin 1 May 1937)',
      designerOrOrigin: 'Derived from colonial badge designed by Sir Arthur Grimble (1932/1937)',
      overview:
        'An upper crimson-red sky field framing a golden *te eitei* frigatebird flying above a rising seventeen-rayed golden sun, above six alternating wavy white and blue ocean stripes occupying the lower half.',
      symbolsAndColors: [
        {
          name: 'Golden Frigatebird (Te Eitei)',
          hex: '#FACF00',
          proportionNote: 'Centered silhouette soaring over sun',
          officialMeaning:
            'Embodies command of the sea, freedom, and the ancestral cultural dances of Kiribati mariners.',
        },
        {
          name: 'Seventeen-Ray Golden Sun',
          hex: '#FACF00',
          proportionNote: 'Half-risen sun emitting 16 alternate-flamed/straight rays plus sun base',
          officialMeaning:
            'The 17 sun rays mark the 16 inhabited islands of the Gilbert chain together with Banaba; equatorial sunshine sustains coastal life.',
        },
        {
          name: 'Red Upper Sky Field',
          hex: '#CE1126',
          proportionNote: 'Top half above waves',
          officialMeaning: 'Signifies the glowing tropical sky rising toward dawn over the Pacific.',
        },
        {
          name: 'Six Wavy White & Blue Bands',
          hex: '#003F87',
          proportionNote: 'Three white and three blue undulating lower bands',
          officialMeaning:
            'Represent the surrounding Pacific Ocean, while the three blue-and-white pairs honour the three sovereign archipelagos: Gilbert, Phoenix, and Line Islands.',
        },
      ],
      evolution: [
        {
          era: '1937–1979',
          title: 'Gilbert & Ellice Islands Colony Blue Ensign',
          summary:
            'Britain’s Pacific colony flew a dark navy Blue Ensign displaying Grimble’s frigatebird-and-sunrise shield cleanly in a small fly roundel.',
          colors: ['#012169', '#CE1126', '#FACF00'],
          layout: 'canton',
        },
        {
          era: '1979–Present',
          title: 'Banner of Arms of Sovereign Kiribati',
          summary:
            'At independence in 1979, Kiribati dropped the Union Flag canton completely and expanded its sunrise-and-frigatebird emblem to fill the full 1:2 flag; Banaba and Gilbert Islands symbols kept the 17 rays cleanly aligned.',
          colors: ['#CE1126', '#FACF00', '#003F87'],
          layout: 'horizontal',
        },
      ],
      recap: [
        'Elevated directly from Kiribati’s 1937 armorial crest into a full banner in July 1979.',
        'Its 17 sun rays count the 16 Gilbert Islands plus raised limestone island Banaba.',
        'Three wavy white-and-blue sea stripes denote the Gilbert, Phoenix, and Line island chains.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Count carefully next time you pause on Kiribati's flag! Every single ray and wave has an exact geographical match across the Pacific!",
        },
        anatomy: {
          expression: 'curious',
          text: "That gliding bird overhead is 'te eitei'—the great frigatebird—admired by I-Kiribati navigators who watched seabirds at dusk to spot unseen coral islands beyond the horizon.",
        },
        meanings: {
          expression: 'happy',
          text: "Notice 3 wavy white bands + 3 wavy blue bands matching the Gilbert, Phoenix, and Line chains, while 17 sun rays map every home island across the west!",
        },
        evolution: {
          expression: 'excited',
          text: "Converting a small roundel emblem into the ENTIRE 1:2 banner created one of the boldest, sunniest national flags on Earth in 1979.",
        },
        recap: {
          expression: 'determined',
          text: "Let's dive into Gilbertese canoe voyaging, Banaba phosphate, and Tarawa's WWII reefs in Chapter 02!",
        },
      },
    },
    history: {
      intro:
        'Settled more than two millennia ago by Micronesian seafarers, Kiribati sustained self-governing *maneaba* village elders before British colonial amalgamation, heavy World War II fighting on Tarawa, and sovereign independence in 1979.',
      ancientRoots:
        'Austronesian speakers reached the Gilbert atolls around 3000–2000 years ago, followed by cultural waves from Samoa around the 14th century CE—building thatched coral-slab **maneaba** communal halls where egalitarian elder councils settled island law.',
      milestones: [
        {
          period: '1892–1916',
          title: 'British Protectorate & Banaba Phosphate Mining',
          summary:
            'Britain proclaimed a protectorate over the Gilbert and Ellice Islands in 1892 and later Annexed mineral-rich **Banaba (Ocean Island)**—whose extensive open-pit phosphate extraction stripped most surface farmland and forced Banabans to resettle on Rabi Island in Fiji after 1945.',
        },
        {
          period: 'November 1943',
          title: 'WWII Battle of Tarawa',
          summary:
            'Occupying Japanese fortifications along narrow Betio islet in Tarawa Atoll clashed in three days of fierce amphibious combat with US Marines in November 1943, leaving sunken coastal relics still visible at low tide.',
        },
        {
          period: '12 July 1979 & 1995',
          title: 'Independence & the Line Islands Date-Line Shift',
          summary:
            'After Ellice Islands separated cleanly as Tuvalu (1975–78), **Ieremia Tabai** became independent Kiribati’s founding President in July 1979; on 1 January 1995 Kiribati moved the International Date Line eastward around its Phoenix and Line territories so all 33 islands share the same business calendar day.',
          keyFigure: 'Ieremia Tabai',
        },
      ],
      modernNation:
        'Today Kiribati sustains tuna licensing revenues, coconut/copra exports, diaspora seafarer remittances, and climate-resilience planning against coastal inundation and king tides.',
      recap: [
        'I-Kiribati elders traditionally governed atolls peacefully inside thatched maneaba halls.',
        'Tarawa witnessed one of the Pacific War’s fiercest landings in November 1943.',
        'After 1979 independence, Kiribati shifted eastern island clocks in 1995 so the whole country keeps one single date.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Think how extraordinary traditional I-Kiribati governance was: no island-wide emperor—instead village elders debated consensus underneath giant soaring thatched maneaba rafters!",
        },
        roots: {
          expression: 'curious',
          text: "Look out for Banaba's bittersweet history too: once mined heavily for fertiliser phosphate rock, its depleted interior left almost moon-like limestone pinnacles!",
        },
        timeline: {
          expression: 'explaining',
          text: "Before 1995, Tarawa offices were ALREADY on Tuesday while Kiritimati colleagues east of the Date Line were still stuck on Monday—limiting shared workweeks to barely four days!",
        },
        modern: {
          expression: 'determined',
          text: "Standing just metres above ocean tides, protecting freshwater aquifers and coral coastlines remains Kiribati's biggest national test today.",
        },
        recap: {
          expression: 'happy',
          text: "Now let's chart Earth's largest coral atoll and the Phoenix marine sanctuary in Chapter 03!",
        },
      },
    },
    country: {
      intro:
        'Spanning the distance of a continent solely via sandbanks and ring reefs atop submerged sea mounts, Kiribati holds minimal dry land (~811 km²) inside one of the world’s largest maritime zones.',
      landscapeOverview:
        'Divided into the western **Gilbert Islands** (16 atolls centred at **Tarawa**), isolated 81-metre raised limestone peak **Banaba**, central uninhabited reef sanctuaries in the **Phoenix Group**, and eastern **Line Islands** including massive **Kiritimati (Christmas Island)** (~388 km², nearly half the country’s land area!).',
      climateAndEcosystems:
        'Equatorial ocean trade breezes hold temperatures steady near 28–31 °C all year; thin fresh rainfall lenses float delicately atop salty coral limestone rock beneath coastal *pandanus*, breadfruit, and coconut groves.',
      features: [
        {
          name: 'Kiritimati (Christmas Island)',
          category: 'Island',
          coords: [-157.40, 1.87],
          metric: '~388 km² (world’s largest coral atoll by land area)',
          summary: 'Immense eastern Line Island atoll packed with brine lagoons and seabird rookeries.',
        },
        {
          name: 'Phoenix Islands Protected Area (PIPA)',
          category: 'National Park',
          coords: [-172.50, -3.60],
          metric: '408,250 km² UNESCO marine & pelagic reserve',
          summary: 'Deep ocean seamounts and eight uninhabited equatorial atolls nurturing vast coral reefs and migratory tuna.',
        },
        {
          name: 'Tarawa Atoll Lagoon',
          category: 'Coast',
          coords: [172.98, 1.45],
          metric: 'Home to ~half the national population',
          summary: 'Triangular coral chain enclosing a sweeping azure lagoon linked along narrow islets by coastal causeways.',
        },
      ],
      majorCities: [
        { name: 'South Tarawa (Tarawa)', role: 'National Capital Ribbon & Port (Bairiki/Betio)', coords: [172.9766, 1.4518] },
        { name: 'Betio', role: 'Deepwater Lagoon Port & Historic Islet', coords: [172.9317, 1.3578] },
        { name: 'London (Kiritimati)', role: 'Eastern Line Islands Settlement Hub', coords: [-157.4750, 1.9840] },
      ],
      recap: [
        'Kiribati’s 33 islands stretch across ~3.5 million km² of equatorial Pacific water.',
        'Banaba (81 m) is the lone raised limestone peak; the remaining 32 are low ring atolls.',
        'Kiritimati atoll accounts for nearly half of all dry land across the entire republic.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "South Tarawa isn't built over wide plains—it's a narrow 30-kilometre ribbon of coral sand islets connected by engineered sea causeways barely a few hundred metres wide!",
        },
        landscape: {
          expression: 'surprised',
          text: "Imagine Kiritimati out east in the Line chain: settlements on this one enormous coral atoll even carry quirky borrowed towns named 'London', 'Paris', 'Poland', and 'Banana'!",
        },
        climate: {
          expression: 'curious',
          text: "Because coral sand carries zero rivers anywhere in Kiribati, islanders guard fragile underground freshwater lenses floating lightly over seawater underneath every atoll.",
        },
        landmarks: {
          expression: 'excited',
          text: "Out in the middle of the ocean, the Phoenix Islands Protected Area forms one of Earth's grandest untouched underwater volcano and coral parks!",
        },
        recap: {
          expression: 'proud',
          text: "Now step into Chapter 04—check how Kiribati sits in ALL FOUR Earth hemispheres at once!",
        },
      },
    },
    didYouKnow: {
      intro:
        'Four-hemisphere cartography, pioneering UTC+14 clocks, and master star-compass voyaging round out Kiribati.',
      items: [
        {
          category: 'Geography',
          title: 'Sole Country Spanning All Four Geographic Hemispheres',
          detail:
            'Because the **Equator (0° latitude)** slices between North and South atolls while the **180° meridian** separates eastern Line Islands (in West longitude) from western Gilbert Islands (in East longitude), Kiribati spans North, South, East, and West hemispheres simultaneously.',
        },
        {
          category: 'Innovation',
          title: 'UTC+14 — First New Year Sunrise at Millennium Island',
          detail:
            'After shifting eastern Kiritimati and Caroline Atoll across the International Date Line into `UTC+14` in 1995, uninhabited **Caroline Atoll (renamed Millennium Island)** became the first point on Earth to welcome 1 January 2000.',
        },
        {
          category: 'Tradition',
          title: 'Navigators Trained Inside Stone Star-Box Chambers (*Bora ni Bora*)',
          detail:
            'Master Gilbertese navigators (*tiaborau*) memorized night-sky star paths using architectural wooden rafters inside village *maneaba* roofs like planetarium grids—steering double-hulled outriggers solely by wave swells and star risings.',
        },
      ],
      recap: [
        'Kiribati is the only sovereign state spanning North, South, East, and West hemispheres.',
        'Eastern Line Islands observe UTC+14—earth’s earliest standard time zone.',
        'Traditional navigators mapped horizon star sectors directly against thatched maneaba rafters.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "North, South, East, AND West hemispheres simultaneously—ready for Kiribati's coolest cartography secrets in Chapter 04?",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Think about UTC+14 on your world clock: Kiritimati enters tomorrow a full TWO hours earlier than Sydney and shares the exact clock hour with Honolulu—just shifted ONE WHOLE CALENDAR DAY ahead!",
        },
        discoveriesB: {
          expression: 'happy',
          text: "And traditional star-masters treated every thatched maneaba roofbeam like a wooden planetarium map teaching apprentices ocean horizon stars by heart!",
        },
        recap: {
          expression: 'proud',
          text: "Kiribati complete! Stamp your MY ATLAS journal and sail northwest to the Marshall Islands' wave stick-charts next.",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Frigatebird sunrise, four hemispheres, and Kiritimati atoll—Kiribati is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Kiribati National Flag & Date Line History', publisher: 'Office of Te Beretitenti / Government of Kiribati', url: 'https://www.president.gov.ki', year: '2024' },
    { title: 'Phoenix Islands Protected Area (PIPA)', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/list/1325/', year: '2024' },
    { title: 'Kiribati Country Profile & Population', publisher: 'Kiribati NSO / World Bank', url: 'https://www.worldbank.org/en/country/kiribati', year: '2023' },
  ],
};
