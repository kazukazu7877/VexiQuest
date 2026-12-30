import type { CountryExpeditionDossier } from '../../../types/expedition';

export const BELARUS_DOSSIER: CountryExpeditionDossier = {
  code: 'by',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Spanning emerald pine forests, misty Pripyat wetlands, and medieval brick castles across Eastern Europe, Belarus preserves Europe’s largest primeval woodland and wild European bison.',
    locationExplanation:
      'Landlocked on the East European Plain, Belarus borders Russia, Ukraine, Poland, Lithuania, and Latvia.',
    nationalHighlight:
      'Its red-and-green flag is the only national banner in Europe featuring a traditional woven *rushnyk* folk-embroidery pattern along the hoist.',
    krisA1: {
      expression: 'friendly',
      text: 'Pryvitannie! Welcome to Belarus. Notice that intricate geometric border on the left side of the flag—it comes straight from traditional Belarusian woven linen towels called *rushnyks*.',
    },
    krisA2: {
      expression: 'explaining',
      text: 'Sitting on the flat East European Plain, Belarus is dotted with thousands of glacial lakes, sprawling marshes, and medieval castles like Mir and Nesvizh.',
    },
    krisA3: {
      expression: 'curious',
      text: 'Ancient Polotsk, heavy WWII scars, and Europe’s heaviest land mammal—the European bison—let’s explore all four chapters.',
    },
  },
  chapters: {
    flag: {
      intro:
        'Adopted following a **1995** referendum (and slightly refined in **2012**), Belarus’s 1:2 flag adapts the 1951 Byelorussian SSR design without Soviet hammer-and-sickle symbols, placing a red-on-white traditional *rushnyk* ornament at the hoist.',
      adoptedDate: '7 June 1995 (ornament refined 10 February 2012)',
      designerOrOrigin: 'Based on 1951 Mikalai Husieu design incorporating Matrona Markevich’s 1917 *rushnyk* pattern',
      overview:
        'Two horizontal stripes (`1:2` ratio)—red occupying the upper two-thirds and green the lower one-third—flanked at the hoist by a vertical white band (`1/9` width) displaying a traditional red Belarusian geometric ornament.',
      symbolsAndColors: [
        {
          name: 'Crimson Red Field',
          hex: '#C8313E',
          proportionNote: 'Upper two-thirds of main field',
          officialMeaning:
            'Official state interpretation links red to past defenders of the homeland and historic Slavic banners.',
        },
        {
          name: 'Meadow Green Band',
          hex: '#4AA657',
          proportionNote: 'Lower one-third of main field',
          officialMeaning:
            'Represents Belarus’s vast forests, spring rebirth, and fertile plains.',
        },
        {
          name: 'Hoist *Rushnyk* Ornament',
          hex: '#FFFFFF',
          proportionNote: 'Vertical white hoist band (1/9 width) with red motif',
          officialMeaning:
            'Depicts a traditional Belarusian woven-linen geometric motif symbolizing life, harvest, and cultural continuity.',
        },
      ],
      emblemNote:
        'From 1991 to 1995, independent Belarus flew the historic white-red-white tricolour first used by the 1918 Belarusian People’s Republic.',
      evolution: [
        {
          era: '1918 & 1991–1995',
          title: 'White–Red–White Tricolour',
          summary:
            'Adopted in 1918 and restored upon 1991 independence, this horizontal white-red-white banner remains an important historical and civic symbol.',
          colors: ['#FFFFFF', '#C8313E'],
          layout: 'horizontal',
        },
        {
          era: '1951–1991',
          title: 'Byelorussian SSR Flag',
          summary:
            'Introduced the red-over-green horizontal layout and vertical *rushnyk* ornament, topped with a gold hammer, sickle, and star.',
          colors: ['#C8313E', '#4AA657', '#FFFFFF'],
          layout: 'horizontal',
        },
        {
          era: '1995–Present',
          title: 'Republic of Belarus Flag',
          summary:
            'Removed Soviet emblems after the 1995 referendum while retaining the red-green stripes and 1917 woven *rushnyk* pattern.',
          colors: ['#C8313E', '#4AA657', '#FFFFFF'],
          layout: 'horizontal',
        },
      ],
      recap: [
        'Uses a 2:1 red-over-green horizontal split in 1:2 proportions.',
        'Features a traditional red-on-white *rushnyk* embroidery motif along the hoist.',
        'Replaced the 1991–1995 white-red-white tricolour following a 1995 referendum.',
      ],
      krisCommentary: {
        intro: {
          expression: 'curious',
          text: 'How often do you see folk textile embroidery printed right onto a national flag? Belarus’s hoist pattern was woven by peasant artist Matrona Markevich back in 1917.',
        },
        anatomy: {
          expression: 'explaining',
          text: 'Look at the vertical split too: red takes two-thirds of the height while green takes one-third, creating an asymmetric balance.',
        },
        meanings: {
          expression: 'friendly',
          text: 'In 2012, designers updated the hoist ornament slightly by making the red pattern fill the full white band without extra white margins.',
        },
        evolution: {
          expression: 'explaining',
          text: 'Understanding Belarus’s flag story also means knowing the 1918 and 1991–1995 white-red-white flag, which remains deeply meaningful to many Belarusians.',
        },
        recap: {
          expression: 'determined',
          text: 'Now let’s travel back to medieval Polotsk, the Grand Duchy of Lithuania, and 1991 independence in Chapter 02.',
        },
      },
    },
    history: {
      intro:
        'Rooted in the 9th-century Principality of **Polotsk** and flourishing within the **Grand Duchy of Lithuania**, Belarusian lands endured devastating 20th-century wars before emerging as an independent republic in **1991**.',
      ancientRoots:
        'East Slavic **Krivich** and **Dregovich** tribes founded fortified towns like **Polotsk** (first recorded 862 CE), where **Saint Euphrosyne** championed learning and **Francysk Skaryna** later printed the first Belarusian Bible in 1517.',
      milestones: [
        {
          period: '14th–18th Centuries',
          title: 'Grand Duchy of Lithuania & Polish–Lithuanian Commonwealth',
          summary:
            'Old Belarusian served as the official chancellery language of the **Grand Duchy of Lithuania**, leaving behind UNESCO-listed Renaissance castles at **Mir** and **Nesvizh** before Russian imperial partitions in the 1790s.',
          keyFigure: 'Francysk Skaryna',
        },
        {
          period: '1941–1945',
          title: 'WWII Devastation & Reconstruction',
          summary:
            'Lying directly on the Eastern Front, Soviet Belarus suffered catastrophic losses—roughly a quarter of its population perished and Minsk was largely reduced to rubble before post-war rebuilding.',
        },
        {
          period: '1991–Present',
          title: 'Independence After the Soviet Dissolution',
          summary:
            'Following the 1986 **Chernobyl** disaster’s fallout across southern Belarus and the **1991 Belavezha Accords** signed inside Belovezhskaya Pushcha, Belarus became an independent republic under centralized presidential rule since 1994.',
        },
      ],
      modernNation:
        'Modern Belarus combines heavy machinery and potash fertilizer production with a skilled software-engineering sector and strict preservation of its vast state forests.',
      recap: [
        'Medieval Polotsk and Old Belarusian chancellery law shaped early regional culture.',
        'WWII devastated Belarusian cities and villages, reshaping Minsk’s post-war architecture.',
        'The 1991 Belavezha Accords formally dissolved the USSR on Belarusian soil.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: 'Did you know the treaty that officially dissolved the Soviet Union in December 1991 was signed right inside a Belarusian hunting lodge in Belovezhskaya Pushcha?',
        },
        roots: {
          expression: 'curious',
          text: 'Back in 1517, Polotsk-born scholar Francysk Skaryna became one of Eastern Europe’s earliest book printers, publishing Scripture in a language everyday people understood.',
        },
        timeline: {
          expression: 'surprised',
          text: 'Because WWII destroyed over 80% of Minsk, today’s wide grand avenues like Independence Avenue were rebuilt almost from scratch in monumental 1950s style.',
        },
        modern: {
          expression: 'explaining',
          text: 'Southern Belarus also absorbed roughly 70% of the radioactive fallout from the 1986 Chernobyl plant just across the Ukrainian border, creating protected exclusion reserves.',
        },
        recap: {
          expression: 'determined',
          text: 'Let’s step into Chapter 03—whispering primeval oaks, Pripyat river marshes, and 10,000 glacial lakes.',
        },
      },
    },
    country: {
      intro:
        'A gently undulating lowland across the **East European Plain**, Belarus is nicknamed the "Blue-Eyed Land" for its roughly **10,000 lakes** and vast green forests covering over 40% of the nation.',
      landscapeOverview:
        'Low moraine ridges such as the **Belarusian Ridge**—peaking at modest **Dzyarzhynskaya Hara (345 m)**—divide rivers flowing north into the Baltic (**Neman**, **Western Dvina**) from those winding south toward the Black Sea (**Dnieper**, **Pripyat**).',
      climateAndEcosystems:
        'Temperate continental winters blanket pine and birch woods in snow, while spring thaws swell the **Pripyat Marshes (Polesie)**—Europe’s largest intact wetland—and **Belovezhskaya Pushcha**, last lowland sanctuary of wild European bison.',
      features: [
        {
          name: 'Belovezhskaya Pushcha (Białowieża Forest)',
          category: 'National Park',
          coords: [23.805, 52.571],
          metric: 'UNESCO primeval forest shared with Poland',
          summary: 'Ancient oaks, towering spruces, and Europe’s largest free-roaming herds of European bison (*zubr*).',
        },
        {
          name: 'Pripyat Marshes (Polesie)',
          category: 'River',
          coords: [27.951, 52.084],
          metric: 'Europe’s largest wetland complex',
          summary: 'Seasonal floodplains, reed beds, and meandering channels sheltering rare aquatic warblers and black storks.',
        },
        {
          name: 'Braslav Lakes',
          category: 'Lake',
          coords: [27.033, 55.638],
          metric: 'Chain of ~300 glacial lakes in northern Belarus',
          summary: 'Clear blue moraine lakes linked by narrow streams and pine-covered islands near the Latvian border.',
        },
      ],
      majorCities: [
        { name: 'Minsk', role: 'Capital & Industrial–Tech Hub', coords: [27.5615, 53.9006] },
        { name: 'Brest', role: 'Western Border City & Historic Fortress', coords: [23.6877, 52.0976] },
        { name: 'Grodno (Hrodna)', role: 'Neman River Royal & Baroque City', coords: [23.8258, 53.6694] },
        { name: 'Vitebsk', role: 'Dvina River Arts City & Chagall Birthplace', coords: [30.1945, 55.1904] },
      ],
      recap: [
        'Lowland plains peak at just 345 m Dzyarzhynskaya Hara while over 40% of the land is forested.',
        'Belovezhskaya Pushcha preserves primeval woodland and wild European bison.',
        'Roughly 10,000 lakes and the vast Pripyat Marshes shape Belarus’s waterways.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: 'Unlike neighbouring mountainous regions, Belarus’s highest hill is only 345 metres tall—so rivers wind lazily across wide emerald plains.',
        },
        landscape: {
          expression: 'happy',
          text: 'Every spring, snowmelt turns the Pripyat basin into a shimmering inland sea where villages once navigated between pastures by wooden boat.',
        },
        climate: {
          expression: 'curious',
          text: 'Up north in Vitebsk, winter snow lingers for months—the same town where famed modernist painter Marc Chagall grew up.',
        },
        landmarks: {
          expression: 'proud',
          text: 'Watching a wild *zubr*—the massive European bison—step out from ancient Belovezhskaya oaks feels like stepping back ten thousand years.',
        },
        recap: {
          expression: 'determined',
          text: 'Time for Chapter 04—castles of Mir and Nesvizh, towering *zubr* bison, and hearty potato *draniki*.',
        },
      },
    },
    didYouKnow: {
      intro:
        'Rescued primeval bison, twin UNESCO castles, and a national devotion to potato pancakes bring Belarusian heritage to life.',
      items: [
        {
          category: 'Nature',
          title: 'The European Bison (*Zubr*) Was Saved from Extinction Here',
          detail:
            'By **1927**, wild **European bison**—Europe’s heaviest land animal, weighing up to 900 kg—had been hunted completely to extinction in the wild. Careful breeding from zoo survivors restored thriving free-roaming herds in **Belovezhskaya Pushcha**.',
        },
        {
          category: 'Architecture',
          title: 'Mir & Nesvizh Castles Blend Gothic Brick with Renaissance Palaces',
          detail:
            'Both **Mir Castle** (built in the early 1500s with five sturdy brick towers) and nearby **Nesvizh Castle** of the powerful Radziwiłł family are UNESCO World Heritage sites showcasing how medieval fortresses evolved into grand park palaces.',
        },
        {
          category: 'Food',
          title: 'Land of *Draniki* & More Than 300 Potato Dishes',
          detail:
            'Cool, sandy soils made potatoes a beloved staple since the 19th century—especially golden crispy grated-potato pancakes called **draniki**, served hot with sour cream or mushroom sauce.',
        },
      ],
      recap: [
        'Wild European bison (*zubr*) were successfully reintroduced into Belovezhskaya Pushcha.',
        'Mir and Nesvizh castles hold UNESCO status for their brick-Gothic and Renaissance architecture.',
        'Belarusian cuisine celebrates potatoes in hundreds of forms, led by crispy *draniki*.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: 'Think about rescuing an entire giant ice-age mammal from zero left in the wild—that’s the comeback story of the European bison.',
        },
        discoveriesA: {
          expression: 'surprised',
          text: 'Mir Castle looks straight out of a storybook with its red-brick octagonal corner towers reflected in a calm castle pond.',
        },
        discoveriesB: {
          expression: 'happy',
          text: 'And if you ever get hungry after touring castles, a plate of sizzling *draniki* with sour cream is pure Belarusian comfort food.',
        },
        recap: {
          expression: 'proud',
          text: 'Dziakuj! Belarus is stamped in MY ATLAS. Next stop: Belgium’s near-square flag, medieval canals, and comic-strip legends!',
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: 'Woven *rushnyk* flag, Belovezhskaya bison, and Mir Castle—Belarus is stamped in MY ATLAS!',
  },
  sources: [
    { title: 'Mir Castle Complex, Nesvizh & Belovezhskaya Pushcha', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org', year: '2024' },
    { title: 'Belarus Country Profile & History', publisher: 'Encyclopaedia Britannica', url: 'https://www.britannica.com/place/Belarus', year: '2024' },
    { title: 'State Symbols of the Republic of Belarus', publisher: 'Official Internet Portal of the President of Belarus', url: 'https://president.gov.by', year: '2024' },
  ],
};
