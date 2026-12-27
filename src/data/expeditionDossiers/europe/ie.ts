import type { CountryExpeditionDossier } from '../../../types/expedition';

export const IRELAND_DOSSIER: CountryExpeditionDossier = {
  code: 'ie',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Set at Europe’s western Atlantic edge where Atlantic spray meets velvet limestone valleys, Ireland guards Neolithic stone tombs older than Egypt’s pyramids alongside rich literary heritage and vibrant coastal cliffs.',
    locationExplanation:
      'Occupying five-sixths of the island of Ireland across the Irish Sea from Great Britain and bordering Northern Ireland (UK) to the northeast, the Republic of Ireland faces unbroken Atlantic currents west.',
    nationalHighlight:
      'Warm Gulf Stream ocean air keeps pastures intensely green year-round—inspiring "the Emerald Isle"—while its iconic green-white-orange tricolour encodes a purposeful symbol of peaceful civic reconciliation.',
    krisA1: {
      expression: 'explaining',
      text: "Dia duit! Welcome to Ireland! Look carefully at the exact stripe order here: GREEN sits next to the flagpole, WHITE divides the middle, and ORANGE ends the fly—don't mix it up with Côte d'Ivoire!",
    },
    krisA2: {
      expression: 'curious',
      text: "Check how smoothly ocean cliffs ring the island along the Atlantic coast, sloping inward toward broad peat bogs and winding River Shannon lakes across the flat central plain!",
    },
    krisA3: {
      expression: 'excited',
      text: "A 5,200-year-old winter-solstice chamber aligned with sunbeams, the Celtic origins of Halloween, and Trinity's ancient Gaelic harp—ready for all four chapters?",
    },
  },
  chapters: {
    flag: {
      intro:
        'Presented in **1848** by French sympathisers in Paris to nationalist leader **Thomas Francis Meagher**—and first hoisted publicly in Waterford City in March 1848—the green, white, and orange banner was adopted during the 1916 Rising and enshrined in Article 7 of the 1937 Constitution.',
      adoptedDate: '29 December 1937 (constitutionally codified; flown 1848 & 1922)',
      designerOrOrigin: 'Introduced by Thomas Francis Meagher & French republican allies (1848)',
      overview:
        'A 1:2 vertical tricolour divided into equal hoist green, central white, and fly orange stripes.',
      symbolsAndColors: [
        {
          name: 'Green Stripe (Hoist)',
          hex: '#169B62',
          proportionNote: 'Flagpole vertical third',
          officialMeaning:
            'Represents Ireland’s older Gaelic heritage and the predominantly nationalist/Catholic cultural tradition.',
        },
        {
          name: 'White Central Stripe',
          hex: '#FFFFFF',
          proportionNote: 'Central uniting vertical third',
          officialMeaning:
            'Symbolises a lasting truce, mutual respect, and hoped-for brotherhood bridging both historic island traditions together.',
        },
        {
          name: 'Orange Stripe (Fly)',
          hex: '#FF883E',
          proportionNote: 'Outer fly vertical third',
          officialMeaning:
            'Honours Irish followers of King William of Orange (Protestant Unionist heritage), intentionally placed right beside green across peaceful white ground.',
        },
      ],
      evolution: [
        {
          era: '18th–19th Century',
          title: 'Green Harp Flag (Erin go Bragh)',
          summary:
            'Early nationalist movements flew a rich emerald flag featuring a golden winged Gaelic harp before 1848 introduced the tricolour’s reconciliation theme.',
          colors: ['#169B62', '#FCD116'],
          layout: 'emblem',
        },
        {
          era: '1922–Present',
          title: 'Irish Free State & Republic Vertical Tricolour',
          summary:
            'Adopted continuously after 1922 self-rule and Article 7 of the 1937 Constitution; note official usage always favours rich orange, never gold or yellow.',
          colors: ['#169B62', '#FFFFFF', '#FF883E'],
          layout: 'vertical',
        },
      ],
      recap: [
        'Introduced by Thomas Francis Meagher in March 1848 with an intentional peacemaking message.',
        'White centrally symbolizes peaceful reconciliation uniting Ireland’s Green (Gaelic) and Orange traditions.',
        'Proportion is 1:2 with green strictly at the hoist—unlike 2:3 orange-first Côte d’Ivoire.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "No flag states its peaceful purpose clearer than Thomas Francis Meagher's 1848 speech: 'The white in the centre signifies a lasting truce between Orange and Green!'",
        },
        anatomy: {
          expression: 'curious',
          text: "Remember our VexiQuest pro tip cleanly so you never swap Ireland and Côte d'Ivoire: Ireland stretches twice as wide as tall (1:2) with GREEN holding the flagpole!",
        },
        meanings: {
          expression: 'happy',
          text: "Also watch the colour shade carefully—Ireland flies true warm ORANGE, never pale golden-yellow!",
        },
        evolution: {
          expression: 'explaining',
          text: "Earlier generations sailed beneath the classic green banner carrying a golden harp—and that ancient Gaelic harp still marks passports and state seals cleanly today!",
        },
        recap: {
          expression: 'determined',
          text: "Next stop Chapter 02—Brú na Bóinne megalith builders, medieval scribes, famine emigration, and peaceful 20th-century independence!",
        },
      },
    },
    history: {
      intro:
        'Stepped limestone passage tombs predating Stonehenge open Irish history—continuing through golden medieval monastic scriptoria, centuries of British rule, famine heartbreak, hard-won 1922 independence, and transformative modern EU prosperity.',
      ancientRoots:
        'Around **3200 BCE**, skilled Neolithic farmers built colossal quartz-walled passage tombs across the Boyne Valley (**Brú na Bóinne / Newgrange**, UNESCO); millennia later Celtic kingdoms flourished before 5th-century missionaries sparked golden-age monasteries copying masterworks like the **Book of Kells** across Europe.',
      milestones: [
        {
          period: '1845–1852',
          title: 'The Great Famine (*An Gorta Mór*) & Global Diaspora',
          summary:
            'When water-mould blight wiped out repeated potato crops across tenant farms lacking grain relief, roughly one million people perished and another million-plus emigrated—creating immense Irish communities from Boston and New York to Melbourne while forever reshaping politics.',
        },
        {
          period: '1916–1922 & 1949',
          title: 'Easter Rising, Partition & Republic',
          summary:
            'Following the 1916 Easter Rising in Dublin and guerrilla War of Independence led by figures like **Michael Collins**, the 1921 Anglo–Irish Treaty established the Irish Free State across 26 counties while partitioning 6 northeastern counties; Ireland formally declared its Republic in 1949.',
          keyFigure: 'Constance Markievicz, Michael Collins & Éamon de Valera',
        },
        {
          period: '1973 & 1998–Present',
          title: 'EU Membership & 1998 Good Friday Peace Accord',
          summary:
            'Joining European Communities in 1973 transformed an agricultural economy into a high-tech and pharmaceutical hub (“Celtic Tiger”), while the landmark 1998 **Good Friday Agreement** cemented enduring cross-border peace.',
        },
      ],
      modernNation:
        'Today Ireland stands as an outward-looking tech, life-sciences, dairy, and cultural powerhouse globally renowned for authors from W.B. Yeats and James Joyce to Sally Rooney.',
      recap: [
        'Newgrange (~3200 BCE) predates the Egyptian pyramids by several centuries.',
        'The 1845–1852 Great Famine cut Ireland’s population sharply through hunger and global emigration.',
        'Twenty-six counties became sovereign in 1922 alongside the landmark 1998 Good Friday peace accord.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Picture Irish monks in tiny windswept island beehive huts during Europe's early Middle Ages—patiently illustrating gold-leaf manuscripts while continental libraries burned!",
        },
        roots: {
          expression: 'curious',
          text: "Even today, Trinity College Dublin preserves the brilliantly inked **Book of Kells** dating cleanly from around 800 CE.",
        },
        timeline: {
          expression: 'determined',
          text: "Countess **Constance Markievicz** fought in 1916 and then made history in 1918 as the very first woman elected cleanly to the British Parliament (though abstaining to join Dublin's revolutionary Dáil Éireann!).",
        },
        modern: {
          expression: 'happy',
          text: "And the 1998 Good Friday Agreement brought cross-community peace and open everyday travel across the northern border.",
        },
        recap: {
          expression: 'excited',
          text: "Let's stand atop towering Cliffs of Moher and walk moonlike limestone Burren pavements in Chapter 03!",
        },
      },
    },
    country: {
      intro:
        'Formed broadly like a shallow grassy limestone saucer tilted gently between fractured coastal mountain rims, Ireland owes its endless greenery to warm Atlantic air meeting damp peat bogs and winding inland lakes.',
      landscapeOverview:
        'Glaciers scoured a broad low **Central Limestone Plain** rich in peatlands and broad meandering rivers led by the **River Shannon (360 km)**—surrounded along edges by ancient quartzite cones, sheer western sandstone ledges at the **Cliffs of Moher**, terraced karst pavements across **The Burren**, and southwestern sandstone peaks reaching **Carrauntoohil (1,038 m)**.',
      climateAndEcosystems:
        'Tamed by warm **North Atlantic Drift** sea currents sitting near latitude 53° North (matching freezing Labrador in Canada!), coastal Ireland rarely freezes hard—allowing subtropical fuchsias to bloom beside Atlantic gales.',
      features: [
        {
          name: 'Cliffs of Moher (Wild Atlantic Way)',
          category: 'Coast',
          coords: [-9.431, 52.971],
          metric: 'Up to 214 m sheer sandstone ledges over Atlantic surf',
          summary: 'Towering stratified sea cliffs home to puffins, guillemots, and crashing western swells in County Clare.',
        },
        {
          name: 'The Burren Karst Plateau',
          category: 'National Park',
          coords: [-9.04, 53.02],
          metric: '~250 km² exposed glaciokarst limestone clints & grikes',
          summary: 'Remarkable cracked stony tableland where rare Arctic mountain avens flower directly beside Mediterranean orchids.',
        },
        {
          name: 'MacGillycuddy’s Reeks & Carrauntoohil',
          category: 'Mountain',
          coords: [-9.742, 51.999],
          metric: '1,038 m (highest peak in Ireland)',
          summary: 'Glacier-sculpted sandstone ridge towering above Killarney’s oak woods and glacial ribbon lakes.',
        },
      ],
      majorCities: [
        { name: 'Dublin', role: 'Liffey Estuary National Capital & Literature Hub', coords: [-6.2603, 53.3498] },
        { name: 'Cork', role: 'Southern Harbour Maritime & Pharma Hub', coords: [-8.4756, 51.8985] },
        { name: 'Limerick', role: 'Lower Shannon Estuary City', coords: [-8.6267, 52.6638] },
        { name: 'Galway', role: 'Western Gaelic Culture & Bay Port', coords: [-9.0568, 53.2707] },
      ],
      recap: [
        'Warm North Atlantic Gulf Stream waters keep Ireland’s coasts green despite northerly latitudes.',
        'The 360-km River Shannon flows through limestone lakes across the low central plain.',
        'Coastal Wonders like Cliffs of Moher and The Burren contrast sharply with southwestern Carrauntoohil.',
      ],
      krisCommentary: {
        intro: {
          expression: 'curious',
          text: "Check the latitude on the globe! Dublin sits cleanly as far north as icy Labrador in Canada—yet palms grow happily in sunny western Kerry bays thanks to warm Gulf Stream ocean currents!",
        },
        landscape: {
          expression: 'explaining',
          text: "Look closely down at limestone cracks ('grikes') across County Clare's rocky Burren—Mediterranean orchids somehow shelter snugly inside warm crevices beside frost-loving Arctic mountain flowers!",
        },
        climate: {
          expression: 'happy',
          text: "Wait until you notice why Ireland sports over forty shades of emerald green—soft Atlantic drizzle falls cleanly across more than two hundred days each year!",
        },
        landmarks: {
          expression: 'excited',
          text: "Along the Cliffs of Moher, dark sandstone layers exposed 300 million years ago drop over 200 metres straight into churning Atlantic whitecaps!",
        },
        recap: {
          expression: 'proud',
          text: "Now wait until Chapter 04—winter solstice stone alignment at Newgrange and the ancient Celtic roots of Halloween!",
        },
      },
    },
    didYouKnow: {
      intro:
        'Ancient autumn harvest roots of Halloween, precise 5,200-year-old solar tomb architecture, and a stringed heraldic symbol conclude Ireland.',
      items: [
        {
          category: 'Tradition',
          title: 'Modern Halloween Evolved Directly From Ancient Irish *Samhain*',
          detail:
            'Over 2,000 years ago Celtic communities gathered around sacred **Meath hills** around 31 October–1 November for **Samhain** (marking winter’s boundary when boundaries between living and spirit worlds thinned)—carving turnip lanterns (*Jack-o’-lanterns*) and wearing disguises carried later to North America by famine-era Irish migrants.',
        },
        {
          category: 'Architecture',
          title: 'Newgrange’s Stone Roof Box Traps the Exact 21 December Dawn',
          detail:
            'Built across the Boyne Valley around **3200 BCE** (predating Stonehenge and Giza pyramids!), Neolithic engineers cut a small slit above Newgrange’s entrance doorway specifically so dawn light on **Winter Solstice** travels 19 metres down into the pitch-black inner chamber for ~17 golden minutes.',
        },
        {
          category: 'Culture',
          title: 'Sole Nation Using a Musical Instrument as Its Official Coat of Arms',
          detail:
            'Even though shamrock leaves appear playfully everywhere, Ireland’s statutory state emblem—carved on presidential seals, Euro coins, and official passports—is the golden **Gaelic Harp** (*Cláirseach*, modelled after Trinity College’s 14th-century Brian Boru harp).',
        },
      ],
      recap: [
        'Celtic autumn festival Samhain originated core traditions of modern Halloween.',
        'Neolithic tomb Newgrange (~3200 BCE) channels Winter Solstice dawn cleanly down a 19-m corridor.',
        'Ireland uniquely honors the medieval Gaelic Harp as its official national state emblem.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Pumpkins, ancient solar beams aligned 5,200 years ago, AND a harp acting as official seal of state? Open Chapter 04!",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Think about spooky Halloween lanterns originally carved cleanly out of spiky turnips and mangel-wurzels back in rural Ireland—before emigrants discovered huge easy-carving pumpkins in North America!",
        },
        discoveriesB: {
          expression: 'happy',
          text: "And every Euro coin minted in Ireland stamps the golden medieval Gaelic Harp cleanly on the reverse face—making Ireland the only nation with a musical instrument as its official emblem!",
        },
        recap: {
          expression: 'proud',
          text: "Go raibh maith agat! Ireland is stamped in MY ATLAS! Ready to cross the North Sea to Dutch windmills and reclaimed polders next?",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Peaceful Green-White-Orange truce, Newgrange solstice beams, and Cliffs of Moher—Ireland is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Constitution of Ireland (Bunreacht na hÉireann Art. 7) & National Symbols', publisher: 'Department of the Taoiseach / gov.ie', url: 'https://www.gov.ie', year: '2024' },
    { title: 'Brú na Bóinne — Archaeological Ensemble of the Bend of the Boyne', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/list/659/', year: '2024' },
    { title: 'Ireland Country Overview & Demography', publisher: 'CSO Ireland / World Bank', url: 'https://www.worldbank.org/en/country/ireland', year: '2023' },
  ],
};
