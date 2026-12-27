import type { CountryExpeditionDossier } from '../../../types/expedition';

export const CZECH_REPUBLIC_DOSSIER: CountryExpeditionDossier = {
  code: 'cz',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Set inside a diamond-shaped mountain rim at the geographic heart of Central Europe, the Czech Republic guards the 1410 Prague Astronomical Clock, fairytale Gothic spires, and a peaceful 1989 Velvet Revolution.',
    locationExplanation:
      'Landlocked between Germany, Poland, Slovakia, and Austria across historic **Bohemia**, **Moravia**, and **Czech Silesia**, its waters astonishingly divide toward three separate European seas: North, Baltic, and Black.',
    nationalHighlight:
      'In **1920** Czech writers even coined the global word **"robot,"** while chemists in Prague spun Earth’s first hydrogel **soft contact lenses** in 1961 right before civic unity won the peaceful 1989 Velvet Revolution.',
    krisA1: {
      expression: 'friendly',
      text: "Ahoj! Welcome to the Czech Republic! Look closely at the left side of this 2:3 white-and-red banner: a deep royal-blue triangle wedges cleanly between white and crimson so it never confuses with Poland's flag!",
    },
    krisA2: {
      expression: 'explaining',
      text: "Spot the natural rim framing Bohemia on the map: four border mountain ridges cradle the Vltava and Elbe valley right around spire-lined Prague like a protective stone amphitheatre!",
    },
    krisA3: {
      expression: 'curious',
      text: "Earth's oldest continually ticking 1410 Astronomical Clock, the origin of the word 'robot', and soft contact lenses—ready to open all four Czech chapters?",
    },
  },
  chapters: {
    flag: {
      intro:
        'Adopted on **30 March 1920** from drafts by archivist **Jaroslav Kursa** to distinguish newly founded Czechoslovakia from neighbouring Poland’s white-over-red flag, the royal-blue wedge banner was retained smoothly by the Czech Republic in 1993.',
      adoptedDate: '30 March 1920 (retained by Czech Republic 1 January 1993)',
      designerOrOrigin: 'Archivist Jaroslav Kursa (Czechoslovak Flag Commission, 1919–1920)',
      overview:
        'Two equal horizontal bands of white over red (`2:3` ratio) wedged at the hoist by an isosceles royal-blue triangle reaching strictly halfway along the banner length.',
      symbolsAndColors: [
        {
          name: 'White & Crimson Horizontal Halves',
          hex: '#D7141A',
          proportionNote: 'Upper white & lower red horizontal halves',
          officialMeaning:
            'Inherited cleanly from historic Kingdom of Bohemia white-and-red heraldry (silver double-tailed Bohemian lion atop a red shield, flown since medieval Premyslid centuries).',
        },
        {
          name: 'Royal-Blue Hoist Triangle',
          hex: '#11457E',
          proportionNote: 'Hoist-side wedge reaching exactly midpoint (`50%` width)',
          officialMeaning:
            'Added by Jaroslav Kursa in 1920 specifically to echo traditional Slovak/Moravian blue heraldry and prevent sea/diplomatic confusion with two-stripe Poland.',
        },
      ],
      evolution: [
        {
          era: '1918–1920',
          title: 'Historic Bohemia White–Over–Red Bicolour',
          summary:
            'In 1918 newly independent Czechoslovakia briefly raised plain white-over-red stripes—matching neighbouring Poland identically and prompting urgent redesign.',
          colors: ['#FFFFFF', '#D7141A'],
          layout: 'horizontal',
        },
        {
          era: '1920–Present',
          title: 'White–Red with Royal-Blue Hoist Wedge',
          summary:
            'Approved in March 1920 across Czechoslovakia; upon the peaceful 1993 division into Czech Republic and Slovakia, Czechia retained Kursa’s triangle design while Slovakia raised its double-cross tricolour.',
          colors: ['#FFFFFF', '#D7141A', '#11457E'],
          layout: 'emblem',
        },
      ],
      recap: [
        'Traditional Bohemian white-over-red colours received Jaroslav Kursa’s royal-blue triangle in 1920.',
        'Triangle stops cleanly at the exact horizontal midpoint in a 2:3 banner.',
        'Kept intact by the Czech Republic after Czechoslovakia’s peaceful 1993 split.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Look how practical flag history gets in 1918: both newly independent Poland AND newly independent Czechoslovakia raised plain white-over-red banners at the exact same moment—so Jaroslav Kursa slipped in that sharp royal-blue triangle in 1920!",
        },
        anatomy: {
          expression: 'curious',
          text: "Check the exact midpoint tip of the blue triangle carefully: it reaches cleanly 50% across the cloth, never stretching clumsily far toward the right edge.",
        },
        meanings: {
          expression: 'happy',
          text: "Together white, red, and blue blended historic medieval Bohemian stripes smoothly with regional Slavic solidarity colours.",
        },
        evolution: {
          expression: 'explaining',
          text: "Notice how peacefully Czechoslovakia parted ways into the Czech Republic and Slovakia on New Year's Day 1993—dubbed the 'Velvet Divorce' because zero violence occurred.",
        },
        recap: {
          expression: 'determined',
          text: "Next stop Chapter 02—Emperor Charles IV's 1348 university, Masaryk's First Republic, and the joyful 1989 Velvet Revolution!",
        },
      },
    },
    history: {
      intro:
        'Anchored by ninth-century Great Moravia and golden **Kingdom of Bohemia** centuries under Charles IV, Czech lands later moved through Habsburg rule, **Czechoslovakia’s** interwar democratic oasis, Nazi occupation and Cold War suppression, and Václav Havel’s peaceful 1989 **Velvet Revolution**.',
      ancientRoots:
        'Slavic **Great Moravia** welcomed saints Cyril and Methodius (~863 CE) introducing early Slavic literacy before **Přemyslid dukes** built Prague Castle; under King and Holy Roman Emperor **Charles IV**, Prague saw **Charles University (1348)**—Central Europe’s earliest university—and stone **Charles Bridge**, later followed by religious reformer **Jan Hus**.',
      milestones: [
        {
          period: '1918–1938',
          title: 'First Czechoslovak Republic Under Tomáš G. Masaryk',
          summary:
            'Built atop Bohemia’s industrial workshops following Austria-Hungary’s 1918 breakup, philosopher-statesman **Tomáš Garrigue Masaryk** nurtured one of interwar Central Europe’s rare thriving multi-party democracies until the 1938 Munich Pact betrayed its borders to Nazi Germany.',
          keyFigure: 'Emperor Charles IV & Tomáš Garrigue Masaryk',
        },
        {
          period: '1948 & 1968',
          title: 'Communist Era & Prague Spring',
          summary:
            'Falling under Soviet-backed Communist rule in 1948, hopeful 1968 reforms led by Alexander Dubček (“socialism with a human face”) drew devastating **Warsaw Pact tank invasion in August 1968** crushing civic freedoms for two more decades.',
        },
        {
          period: '1989–1993 & Present',
          title: 'The Velvet Revolution & Peaceful EU Democracy',
          summary:
            'Sparked by November 1989 student rallies where citizens jingled house keys in Wenceslas Square, playwright dissident **Václav Havel** led the bloodless **Velvet Revolution**—followed smoothly by 1993’s **Velvet Divorce**, NATO entry (1999), and EU integration (2004).',
          keyFigure: 'Václav Havel',
        },
      ],
      modernNation:
        'Today the Czech Republic maintains Europe’s lowest-unemployment manufacturing hubs (vehicles, optics, cybersecurity, electron microscopes), lush glassmaking craft, and vibrant tourism.',
      recap: [
        'Emperor Charles IV founded Central Europe’s earliest university in Prague in 1348.',
        'Under President Masaryk, interwar Czechoslovakia upheld strong European democracy.',
        'Václav Havel led the 1989 Velvet Revolution before Czechoslovakia split peacefully in 1993.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Walk across **Charles Bridge** in Prague over the winding Vltava River and realize Emperor Charles IV ordered its foundation stones laid at 5:31 AM on July 9, 1357—choosing the palindrome date-time `1-3-5-7-9-7-5-3-1`!",
        },
        roots: {
          expression: 'curious',
          text: "Centuries later, 1968 Prague Spring students and brave civic writers like Václav Havel refused silently to accept censorship inside secret underground samizdat presses!",
        },
        timeline: {
          expression: 'happy',
          text: "Imagine half a million Prague citizens standing in freezing November 1989 snow shaking tiny house-key rings in unison—jingling softly 'your time is up!' until single-party rule stepped aside cleanly!",
        },
        modern: {
          expression: 'explaining',
          text: "Within four calm years, leaders negotiated the 1993 split smoothly in Parliament rather than fighting—earning eternal admiration as the 'Velvet Divorce'.",
        },
        recap: {
          expression: 'determined',
          text: "Ready to scale snowy Krkonoše ridge at Sněžka and descend deep Moravian Karst chasms in Chapter 03?",
        },
      },
    },
    country: {
      intro:
        'Shaped geographically across two historic core basins—highland-rimmed **Bohemia** west and rolling karst-pitted **Moravia** east—the Czech Republic functions as Europe’s natural “roof” watershed dividing three distinct oceanic seas.',
      landscapeOverview:
        'Forested border massifs—**Bohemian Forest (Šumava)**, **Ore Mountains**, and granite **Krkonoše (Giant Mountains)** crowning **Sněžka (1,603 m)**—enclose gentle rolling **Bohemia** drained by the winding **Vltava** and **Elbe (Labe)** north toward Germany; across eastern **Moravia**, limestone **Moravian Karst** caves flank rivers descending toward the **Danube**.',
      climateAndEcosystems:
        'Temperate four-season weather brings crisp snowy Giant Mountain winters, wildflower meadows, sandstone rock pillars in **Bohemian Switzerland**, and rich fishpond networks built ingeniously across South Bohemia since medieval times.',
      features: [
        {
          name: 'Krkonoše Massif & Sněžka Peak',
          category: 'Mountain',
          coords: [15.739, 50.736],
          metric: '1,603 m (highest summit in Czech Republic)',
          summary: 'Glacial cirques and rocky Arctic-alpine summit overlooking Elbe river springs near Poland.',
        },
        {
          name: 'Bohemian Switzerland & Elbe Sandstones',
          category: 'National Park',
          coords: [14.289, 50.884],
          metric: 'Pravčická Brána — Europe’s largest natural sandstone arch',
          summary: 'Soaring vertically jointed Cretaceous sandstone spires and mossy gorges north along the Elbe.',
        },
        {
          name: 'Moravian Karst & Macocha Abyss',
          category: 'Landmark',
          coords: [16.729, 49.373],
          metric: '~138.5 m deep collapsed underground limestone gorge',
          summary: 'More than 1,100 limestone caverns drained by subterranean Punkva River boat tours north of Brno.',
        },
      ],
      majorCities: [
        { name: 'Prague (Praha)', role: 'Vltava Capital & “City of a Hundred Spires”', coords: [14.4378, 50.0755] },
        { name: 'Brno', role: 'Moravian Judicial & Science Hub', coords: [16.6068, 49.1951] },
        { name: 'Ostrava', role: 'Northeastern Industrial & Moravian Gate Hub', coords: [18.2625, 49.8209] },
        { name: 'Plzeň (Pilsen)', role: 'Western Bohemian Engineering & Brewing Hub', coords: [13.3776, 49.7475] },
      ],
      recap: [
        'Wooded mountain rims ring Bohemia cleanly up to 1,603-metre Sněžka on the Polish border.',
        'Waters split toward three seas: Elbe to North Sea, Oder to Baltic, and Morava toward Black Sea.',
        'Moravian Karst caves and sandstone arches of Bohemian Switzerland showcase dramatic erosion.',
      ],
      krisCommentary: {
        intro: {
          expression: 'surprised',
          text: "Stand right on the **Králický Sněžník** tripoint ridge in eastern Czechia—raindrops falling a stone's throw apart drain into THREE separate ocean basins: North Sea via Elbe, Baltic via Oder, or Black Sea via Morava–Danube!",
        },
        landscape: {
          expression: 'explaining',
          text: "Look north at Bohemian Switzerland: ancient ocean-floor sand solidified, cracked vertically, and weathered slowly into **Pravčická Brána**—a giant natural stone bridge spanning 26 metres across sheer cliffs!",
        },
        climate: {
          expression: 'curious',
          text: "Down in South Bohemia around Třeboň, Renaissance engineers dug hundreds of interlocking clay carp fishponds linked cleanly by historic canal ditches like Rožmberk—a UNESCO-candidate landscape!",
        },
        landmarks: {
          expression: 'excited',
          text: "Inside eastern Moravia's dark Punkva Caves, tiny wooden electric boats glide gently straight out beneath towering 138-metre sunlit walls inside **Macocha Gorge**!",
        },
        recap: {
          expression: 'proud',
          text: "Now wait until Chapter 04—check 1410 Prague's moving Astronomical Clock, the birthplace of 'robot', and kitchen-table hydrogel lenses!",
        },
      },
    },
    didYouKnow: {
      intro:
        'A six-century ticking astronomical clock, coined science-fiction vocabulary, and backyard polymer-chemistry brilliance wrap up the Czech Republic.',
      items: [
        {
          category: 'Architecture',
          title: 'Prague’s 1410 *Orloj* Is Earth’s Oldest Still-Operating Astronomical Clock',
          detail:
            'Installed cleanly in **1410** by clockmaker **Mikuláš of Kadaň** and astronomer **Jan Šindel**, Old Town Square’s mechanical marvel simultaneously displays medieval Czech hours, Babylonian unequal hours, zodiac positions, and lunar phases—accompanied every hour by moving carved Apostles.',
        },
        {
          category: 'Culture',
          title: 'Czech Playwright Karel Čapek Introduced the Word “Robot” (1920)',
          detail:
            'Writing his visionary 1920 play ***R.U.R.*** (*Rossum’s Universal Robots*) about synthetic biological factory workers, author **Karel Čapek** adopted his painter brother **Josef Čapek’s** suggestion modifying old Czech *robota* (forced drudgery/corvée work)—giving world languages **robot**!',
        },
        {
          category: 'Innovation',
          title: 'Chemist Otto Wichterle Spun the First Soft Contact Lenses With a Toy Set (1961)',
          detail:
            'After officials halted state funding inside his Prague institute, brilliant macromolecular chemist **Otto Wichterle** rigged up a child’s **Merkur** metal construction kit and a bicycle dynamo on his kitchen table on Christmas 1961—spin-casting the world’s first comfortable hydrogel **soft contact lenses**!',
        },
      ],
      recap: [
        'Installed in 1410, Prague’s Astronomical Clock (*Orloj*) still measures Sun, Moon, and zodiac hourly.',
        'Karel and Josef Čapek introduced the global word “robot” in 1920 from Czech *robota*.',
        'Chemist Otto Wichterle cast the first soft contact lenses in 1961 using his sons’ Merkur toy.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Wait until you see how a kid's toy erector set AND a 1920 theatre script reshaped everyday modern life! Chapter 04 awaits!",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Picture Otto Wichterle at home on Christmas Day 1961 spinning liquid hydrogel drops cleanly inside glass molds powered by a childhood bicycle dynamo + toy Merkur gears—producing smooth soft lenses overnight!",
        },
        discoveriesB: {
          expression: 'happy',
          text: "And whenever engineers say 'robot'—remember Karel and Josef Čapek writing *R.U.R.* back in Prague in 1920—plus **Prague Castle** ranking in Guinness records as the world's largest continuous historic castle precinct!",
        },
        recap: {
          expression: 'proud',
          text: "Děkuji! Czech Republic is stamped in MY ATLAS! Ready to journey down to Adriatic islands and turquoise waterfalls in Croatia next?",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Blue-wedge flag, 1410 Prague Orloj, and 1920 'Robot' birthplace—Czech Republic is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Office of the Government of the Czech Republic — State Symbols (Flag Act 1920/1993)', publisher: 'Úřad vlády České republiky (vlada.gov.cz)', url: 'https://vlada.gov.cz', year: '2024' },
    { title: 'Historic Centre of Prague, Český Krumlov & Kutná Hora', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org', year: '2024' },
    { title: 'Czech Republic Country Overview, Geography & Demography', publisher: 'Czech Statistical Office (CZSO) / World Bank', url: 'https://www.worldbank.org/en/country/czechia', year: '2023' },
  ],
};
