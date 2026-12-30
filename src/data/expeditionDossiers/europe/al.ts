import type { CountryExpeditionDossier } from '../../../types/expedition';

export const ALBANIA_DOSSIER: CountryExpeditionDossier = {
  code: 'al',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Where rugged limestone peaks of the Accursed Mountains tumble toward turquoise Adriatic and Ionian coves, Albania weaves Illyrian antiquity, Ottoman stone towns, and fiercely guarded independence.',
    locationExplanation:
      'Situated on the western Balkan Peninsula along the Strait of Otranto, Albania borders Montenegro, Kosovo, North Macedonia, and Greece while facing southern Italy across the sea.',
    nationalHighlight:
      'Known locally as *Shqipëria*—"Land of the Eagles"—Albania flies a striking crimson banner bearing a black double-headed eagle traced to national hero **Skanderbeg** in **1443**.',
    krisA1: {
      expression: 'friendly',
      text: 'Mirëdita! Welcome to Albania. That bold black double-headed eagle on crimson red goes all the way back to Skanderbeg raising his banner in Krujë in 1443.',
    },
    krisA2: {
      expression: 'explaining',
      text: 'Across the Strait of Otranto from Italy, Albania rises sharply from sunny Ionian beaches into the jagged Accursed Mountains and shares ancient Lake Ohrid.',
    },
    krisA3: {
      expression: 'curious',
      text: 'Ottoman stone-roofed towns, the traditional *besa* code of honour, and tens of thousands of Cold War concrete bunkers—ready to explore all four chapters?',
    },
  },
  chapters: {
    flag: {
      intro:
        'Adopted officially on **7 April 1992** (building on the **28 November 1912** independence banner), Albania’s 5:7 flag revives the medieval Kastrioti family emblem raised by **Gjergj Kastrioti (Skanderbeg)** at Krujë Castle in **1443**.',
      adoptedDate: '7 April 1992 (first national independence raising 28 November 1912)',
      designerOrOrigin: 'Medieval Kastrioti princely banner (1443); modern proportions codified 1992/2002',
      overview:
        'A solid crimson-red field (`5:7` ratio) centred with a sharp black silhouette of a two-headed eagle with spread wings, ruffled feathers, and splayed claws.',
      symbolsAndColors: [
        {
          name: 'Crimson Red Field',
          hex: '#E41E20',
          proportionNote: 'Full 5:7 background field',
          officialMeaning:
            'Symbolises bravery, strength, and the blood shed in centuries of struggle for Albanian sovereignty.',
        },
        {
          name: 'Black Double-Headed Eagle',
          hex: '#000000',
          proportionNote: 'Centred heraldic charge',
          officialMeaning:
            'Adopted from Skanderbeg’s 15th-century Kastrioti coat of arms; represents vigilance looking both east and west, freedom, and the Albanian people’s identity as "children of the eagle" (*shqiptarë*).',
        },
      ],
      emblemNote:
        'Following the fall of communism in 1992, the yellow-bordered red star placed above the eagle in 1946 was removed, restoring the clean 1912/1914 eagle silhouette.',
      evolution: [
        {
          era: '1443–1468',
          title: 'Skanderbeg’s Krujë Standard',
          summary:
            'Raised on 28 November 1443 when Skanderbeg liberated Krujë, establishing the black two-headed eagle on red as the enduring Albanian symbol.',
          colors: ['#E41E20', '#000000'],
          layout: 'emblem',
        },
        {
          era: '1912–1944',
          title: 'Independent & Kingdom Eagle Banners',
          summary:
            'Ismail Qemali hoisted the eagle flag in Vlorë in 1912; later royal variants added Skanderbeg’s horned helmet above the eagle.',
          colors: ['#E41E20', '#000000'],
          layout: 'emblem',
        },
        {
          era: '1946–1992',
          title: 'People’s Socialist Republic Flag',
          summary:
            'Retained the red field and black eagle while adding a gold-rimmed five-pointed red star above the eagle’s heads.',
          colors: ['#E41E20', '#000000', '#FFD100'],
          layout: 'emblem',
        },
        {
          era: '1992–Present',
          title: 'Republic of Albania Flag',
          summary:
            'Removed the communist star on 7 April 1992, leaving the stark crimson field and black double-headed eagle in 5:7 proportions.',
          colors: ['#E41E20', '#000000'],
          layout: 'emblem',
        },
      ],
      recap: [
        'Uses a distinctive 5:7 crimson field centred with a black double-headed eagle.',
        'Traces its heraldry directly to Skanderbeg’s 1443 Krujë banner.',
        'Removed the post-WWII star in 1992 to restore the clean 1912 independence design.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: 'Few national flags carry such unmistakable visual punch—just two colours, crimson and black, yet centuries of mountain history packed into one eagle.',
        },
        anatomy: {
          expression: 'curious',
          text: 'Notice the exact 5:7 proportions and how the eagle’s two heads face opposite directions, echoing ancient Mediterranean and Byzantine imperial heraldry.',
        },
        meanings: {
          expression: 'friendly',
          text: 'In Albanian, the country’s own name is Shqipëria—literally "Land of the Eagles"—so the bird on the flag matches the name people call home.',
        },
        evolution: {
          expression: 'happy',
          text: 'On 28 November 1912 in Vlorë, Ismail Qemali raised this very eagle design to proclaim independence, a date still celebrated every year as Flag Day.',
        },
        recap: {
          expression: 'determined',
          text: 'Let’s step into Chapter 02 to meet ancient Illyrians, Skanderbeg’s mountain defence, and Berat’s stone windows.',
        },
      },
    },
    history: {
      intro:
        'From ancient **Illyrian** tribes and Greco-Roman ports like Apollonia and Butrint to **Skanderbeg’s** 25-year stand against the Ottoman Empire and a dramatic 20th-century journey out of isolation, Albania has guarded a distinct Indo-European language and culture.',
      ancientRoots:
        'Classical **Illyrians** inhabited the western Balkans from the Bronze Age onward, trading along the Adriatic before **Roman** conquest built the *Via Egnatia* highway linking Durrës eastward toward Constantinople.',
      milestones: [
        {
          period: '1443–1468',
          title: 'Skanderbeg & the League of Lezhë',
          summary:
            'Uniting rival Albanian nobles at Lezhë in 1444, **Gjergj Kastrioti (Skanderbeg)** held off vastly larger Ottoman armies from mountain fortresses like Krujë for a quarter-century.',
          keyFigure: 'Gjergj Kastrioti (Skanderbeg)',
        },
        {
          period: '28 November 1912',
          title: 'Vlorë Proclamation of Independence',
          summary:
            'After nearly 450 years of Ottoman rule, **Ismail Qemali** and delegates at Vlorë declared an independent Albanian state amid the First Balkan War.',
          keyFigure: 'Ismail Qemali',
        },
        {
          period: '1944–1991 & Present',
          title: 'Communist Isolation to Democratic Euro-Atlantic Integration',
          summary:
            'Under **Enver Hoxha**, Albania became one of Europe’s most isolated states before democratic protests toppled one-party rule in 1991–1992; Albania joined NATO in 2009 and opened EU accession talks.',
        },
      ],
      modernNation:
        'Today Albania invests heavily in Adriatic tourism, hydropower, and preserving UNESCO heritage towns such as Berat, Gjirokastër, and ancient Butrint.',
      recap: [
        'Ancient Illyrian roots and Roman Via Egnatia trade shaped early coastal cities.',
        'Skanderbeg’s 1443–1468 resistance made him Albania’s enduring national hero.',
        'Independent since 1912 and democratic since 1991–1992, Albania is now a NATO member and EU candidate.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: 'Albanian forms its own unique branch of the Indo-European language family—neither Slavic nor Greek nor Romance, though it borrowed words from neighbours over millennia.',
        },
        roots: {
          expression: 'curious',
          text: 'At Butrint in southern Albania, archaeologists can walk straight from Greek theatre seats to Roman baths and early Christian baptisteries in one coastal lagoon.',
        },
        timeline: {
          expression: 'surprised',
          text: 'During the Cold War, Enver Hoxha’s regime broke ties even with the Soviet Union and China, leaving Albania almost completely cut off until 1991.',
        },
        modern: {
          expression: 'happy',
          text: 'Since opening up in the 1990s, Tirana’s pastel-painted buildings and bustling cafés have become a lively symbol of modern renewal.',
        },
        recap: {
          expression: 'determined',
          text: 'Now let’s explore Chapter 03—jagged Valbona peaks, the Llogara Pass coastal plunge, and ancient Lake Ohrid.',
        },
      },
    },
    country: {
      intro:
        'Roughly 70% mountainous, Albania packs dramatic limestone canyons, crystal glacial valleys, and two contrasting seas—the sandy **Adriatic** and cliff-lined **Ionian**—into a compact Balkan corridor.',
      landscapeOverview:
        'In the far north, the **Accursed Mountains (Prokletije)** rise to alpine ridges around **Valbona** and **Theth**, while **Mount Korab (2,764 m)** crowns the eastern border. Southward, the **Ceraunian Mountains** drop sheerly at **Llogara Pass** onto the sun-drenched **Albanian Riviera**.',
      climateAndEcosystems:
        'Coastal plains enjoy hot, dry Mediterranean summers and mild winters, whereas inland highlands experience heavy winter snows nourishing beech forests, lynx habitats, and rushing rivers like the **Vjosa**—Europe’s first Wild River National Park.',
      features: [
        {
          name: 'Valbona Valley & Accursed Mountains',
          category: 'Mountain',
          coords: [19.895, 42.452],
          metric: 'Peaks above 2,600 m (Jezercë 2,694 m)',
          summary: 'Glacial limestone amphitheatres, emerald meltwater streams, and traditional stone *kulla* tower-houses.',
        },
        {
          name: 'Lake Ohrid (Albanian Shore)',
          category: 'Lake',
          coords: [20.695, 40.916],
          metric: 'UNESCO; over 1–3 million years old',
          summary: 'One of Europe’s oldest and deepest tectonic lakes, shared with North Macedonia and rich in endemic trout.',
        },
        {
          name: 'Llogara Pass & Albanian Riviera',
          category: 'Coast',
          coords: [19.588, 40.201],
          metric: '1,027 m mountain pass overlooking the Ionian Sea',
          summary: 'Pine-clad coastal cliffs plunging steeply to turquoise coves near Dhërmi and Himarë.',
        },
      ],
      majorCities: [
        { name: 'Tirana', role: 'Capital & Cultural Hub', coords: [19.8187, 41.3275] },
        { name: 'Durrës', role: 'Principal Adriatic Port & Roman Amphitheatre City', coords: [19.4565, 41.3246] },
        { name: 'Shkodër', role: 'Northern Gateway beside Lake Skadar', coords: [19.5126, 42.0683] },
        { name: 'Vlorë', role: '1912 Independence City at Adriatic–Ionian Junction', coords: [19.4897, 40.4667] },
      ],
      recap: [
        'Mountains cover roughly 70% of Albania, led by Mount Korab (2,764 m) and the Accursed Mountains.',
        'The Vjosa River and Lake Ohrid shelter rare European freshwater ecosystems.',
        'Llogara Pass connects forested peaks straight down to the Ionian Albanian Riviera.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: 'Driving south along the coast, you actually cross from the shallow sandy Adriatic right into the deep sapphire Ionian Sea right around Vlorë.',
        },
        landscape: {
          expression: 'surprised',
          text: 'At Llogara Pass, you stand among cool mountain pines 1,000 metres up while looking straight down at sunbathers on Ionian beaches below.',
        },
        climate: {
          expression: 'curious',
          text: 'In 2023, Albania designated the free-flowing Vjosa as Europe’s first Wild River National Park—protecting 270 kilometres without a single dam.',
        },
        landmarks: {
          expression: 'happy',
          text: 'And inland at Berat, white Ottoman-era houses climb the hillside with so many tall windows it earned the nickname "Town of a Thousand Windows."',
        },
        recap: {
          expression: 'proud',
          text: 'Time for Chapter 04—let’s unpack Albania’s *besa* code of honour, UNESCO stone towns, and those famous concrete bunkers.',
        },
      },
    },
    didYouKnow: {
      intro:
        'An ancient code of sacred hospitality, stone-roofed UNESCO towns, and a landscape dotted with Cold War bunkers make Albania endlessly surprising.',
      items: [
        {
          category: 'Tradition',
          title: 'The *Besa* Code of Sacred Honour & Hospitality',
          detail:
            'In traditional Albanian culture, *besa* means a sacred "word of honour" to protect a guest at all costs. During World War II, Albanian families sheltered nearly every Jewish resident and refugee in the country—making Albania one of the very few European nations to end the war with a larger Jewish population than before.',
        },
        {
          category: 'Architecture',
          title: 'Over 173,000 Concrete Bunkers Across the Countryside',
          detail:
            'Fearing foreign invasion between the 1960s and 1980s, communist leader Enver Hoxha ordered roughly **173,371** mushroom-shaped concrete bunkers built along beaches, pastures, and mountain passes. Many have since been creatively painted or converted into cafés, art galleries, and Tirana’s **Bunk’Art** museums.',
        },
        {
          category: 'Culture',
          title: 'Berat & Gjirokastër: Living Ottoman Stone-Town Museums',
          detail:
            'Both **Berat** ("Town of a Thousand Windows") and **Gjirokastër** ("City of Stone") hold joint UNESCO World Heritage status for their remarkably preserved 18th–19th-century fortified houses, steep cobbled alleys, and hilltop citadels. Mother Teresa’s parents also hailed from Albanian communities in the region.',
        },
      ],
      recap: [
        'The traditional *besa* code of hospitality inspired Albanians to shelter refugees during WWII.',
        'More than 173,000 Cold War concrete bunkers still dot fields and coastlines, some now museums.',
        'Berat and Gjirokastër preserve rare Balkan-Ottoman stone architecture under UNESCO protection.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: 'Chapter 04 brings together one of history’s most inspiring stories of hospitality alongside one of the Cold War’s strangest building projects.',
        },
        discoveriesA: {
          expression: 'proud',
          text: 'Remember *besa*: in Albanian tradition, a guest’s safety is sacred—a moral code that saved thousands of lives during the darkest years of the 1940s.',
        },
        discoveriesB: {
          expression: 'curious',
          text: 'Meanwhile, those dome-shaped concrete bunkers became so tough to demolish that artists and café owners simply turned them into bright roadside landmarks.',
        },
        recap: {
          expression: 'happy',
          text: 'Faleminderit! Albania is stamped in MY ATLAS. Ready to climb into the tiny Pyrenees co-principality of Andorra next?',
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: 'Skanderbeg’s eagle, Valbona peaks, and the *besa* tradition—Albania is stamped in MY ATLAS!',
  },
  sources: [
    { title: 'Historic Centres of Berat and Gjirokastra & Ancient Butrint', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org', year: '2024' },
    { title: 'Albania Country Profile & History', publisher: 'Encyclopaedia Britannica', url: 'https://www.britannica.com/place/Albania', year: '2024' },
    { title: 'Albania Economic & Geographic Overview', publisher: 'World Bank', url: 'https://www.worldbank.org/en/country/albania', year: '2024' },
  ],
};
