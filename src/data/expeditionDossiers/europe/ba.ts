import type { CountryExpeditionDossier } from '../../../types/expedition';

export const BOSNIA_AND_HERZEGOVINA_DOSSIER: CountryExpeditionDossier = {
  code: 'ba',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Where emerald karst rivers carve through the Dinaric Alps and Ottoman stone bridges stand beside Austro-Hungarian avenues, Bosnia and Herzegovina is a crossroads of Balkan cultures.',
    locationExplanation:
      'Located in the western Balkans of Southeastern Europe, Bosnia and Herzegovina borders Croatia, Serbia, and Montenegro, with a narrow 20-kilometre Adriatic window at Neum.',
    nationalHighlight:
      'Its **1998** royal-blue and gold flag—with white stars cut off at the top and bottom edges to signify infinity—symbolizes unity among its three constituent peoples.',
    krisA1: {
      expression: 'friendly',
      text: 'Dobar dan! Welcome to Bosnia and Herzegovina. Notice how the top and bottom white stars on that diagonal line are sliced right at the flag’s edge—designers did that to represent an endless chain of stars.',
    },
    krisA2: {
      expression: 'explaining',
      text: 'Steep forested Dinaric mountains shelter historic Sarajevo and Mostar while feeding crystal-clear rivers like the Neretva and Una.',
    },
    krisA3: {
      expression: 'curious',
      text: 'Mostar’s arched Stari Most bridge, Europe’s last primeval Perućica forest, and a city where mosques, churches, and synagogues share one skyline—ready for all four chapters?',
    },
  },
  chapters: {
    flag: {
      intro:
        'Introduced on **4 February 1998** under UN High Representative Carlos Westendorp after parliamentary deadlock, Bosnia and Herzegovina’s 1:2 flag uses neutral European blue and gold alongside a triangle echoing the country’s geographic shape.',
      adoptedDate: '4 February 1998 (confirmed by law in 2001)',
      designerOrOrigin: 'Selected in 1998 from proposals overseen by the Office of the High Representative',
      overview:
        'A royal-blue field (`1:2` ratio) bearing a golden-yellow right triangle whose three points represent the country’s three main peoples, flanked along its hypotenuse by seven full and two half five-pointed white stars.',
      symbolsAndColors: [
        {
          name: 'Royal Blue Field',
          hex: '#002395',
          proportionNote: 'Main background field',
          officialMeaning:
            'Reflects European identity and neutrality, echoing the blue of the Council of Europe and European Union.',
        },
        {
          name: 'Golden-Yellow Triangle',
          hex: '#FECB00',
          proportionNote: 'Right-angled triangle in upper centre',
          officialMeaning:
            'Approximates the triangular map outline of Bosnia and Herzegovina while its three corners symbolize Bosniaks, Croats, and Serbs.',
        },
        {
          name: 'Diagonal White Stars',
          hex: '#FFFFFF',
          proportionNote: 'Row of 7 full + 2 half stars along hypotenuse',
          officialMeaning:
            'Represent Europe and peace; cutting the top and bottom stars at the edges signifies an infinite, unbroken series.',
        },
      ],
      evolution: [
        {
          era: '1946–1992',
          title: 'SR Bosnia and Herzegovina Flag',
          summary:
            'A red banner bearing the small Yugoslav federal flag in the upper hoist canton.',
          colors: ['#D62612', '#002395', '#FFFFFF'],
          layout: 'canton',
        },
        {
          era: '1992–1998',
          title: 'Republic Lily (*Ljiljan*) Flag',
          summary:
            'Upon 1992 independence, a white banner displayed the medieval Bosnian *fleur-de-lis* shield of King Tvrtko I.',
          colors: ['#FFFFFF', '#002395', '#FECB00'],
          layout: 'emblem',
        },
        {
          era: '1998–Present',
          title: 'Modern Blue–Gold Triangle Flag',
          summary:
            'Adopted in February 1998 just before the Nagano Winter Olympics to represent all citizens equally without favouring any single group.',
          colors: ['#002395', '#FECB00', '#FFFFFF'],
          layout: 'emblem',
        },
      ],
      recap: [
        'Adopted in February 1998 in 1:2 proportions with European blue and gold.',
        'The golden triangle mirrors the country’s shape and three constituent peoples.',
        'Top and bottom white stars are cut at the edges to symbolize infinity.',
      ],
      krisCommentary: {
        intro: {
          expression: 'curious',
          text: 'Have you ever seen a flag where stars are deliberately sliced in half at the top and bottom borders? Bosnia and Herzegovina’s 1998 design did that on purpose.',
        },
        anatomy: {
          expression: 'explaining',
          text: 'Look at the golden triangle in the middle: its three points represent Bosniaks, Croats, and Serbs, and its shape roughly matches the country on a map.',
        },
        meanings: {
          expression: 'friendly',
          text: 'By choosing neutral blue, gold, and white instead of older ethnic emblems, the 1998 committee aimed for a banner every citizen could rally behind.',
        },
        evolution: {
          expression: 'explaining',
          text: 'Earlier, from 1992 to 1998, the newly independent republic flew a white flag with six golden Bosnian lilies (*lilium bosniacum*) from medieval King Tvrtko’s shield.',
        },
        recap: {
          expression: 'determined',
          text: 'Next up is Chapter 02—medieval Bosnian kings, Ottoman stone bridges, Sarajevo 1914, and the road to peace in 1995.',
        },
      },
    },
    history: {
      intro:
        'From a medieval **Kingdom of Bosnia** and four centuries of **Ottoman** rule to **Austro-Hungarian** governance, the **1914** Sarajevo spark of World War I, and the devastating **1992–1995** war ended by the **Dayton Accords**, few European nations hold such layered history.',
      ancientRoots:
        'Illyrian tribes and Roman provinces (*Dalmatia* and *Pannonia*) preceded Slavic settlement in the 6th–7th centuries; by the 14th century, **King Tvrtko I** forged an independent **Kingdom of Bosnia** marked by distinctive carved *stećci* tombstones.',
      milestones: [
        {
          period: '1463–1878',
          title: 'Ottoman Era & Architectural Flourishing',
          summary:
            'Following Ottoman conquest in 1463, cities like **Sarajevo** and **Mostar** flourished with bazaars, mosques, synagogues, and masterpieces like the **1566 Stari Most** bridge.',
          keyFigure: 'Mimar Hayruddin (architect of Stari Most)',
        },
        {
          period: '1878–1918',
          title: 'Austro-Hungarian Rule & 1914 Sarajevo Spark',
          summary:
            'Administered by Austria-Hungary from 1878, Sarajevo’s **Latin Bridge** became the site of Archduke Franz Ferdinand’s assassination on **28 June 1914**, triggering World War I.',
        },
        {
          period: '1992–1995 & Present',
          title: 'Independence, War & the Dayton Peace Accords',
          summary:
            'Declaring independence from Yugoslavia in March **1992**, the country endured a tragic multi-sided war until the **1995 Dayton Agreement** established its two-entity federal structure (Federation of BiH and Republika Srpska) plus Brčko District.',
        },
      ],
      modernNation:
        'Today Bosnia and Herzegovina focuses on hydropower, forestry, metalwork, EU candidacy, and rebuilding tourism around Sarajevo’s 1984 Olympic heritage and historic towns.',
      recap: [
        'Medieval King Tvrtko I’s Bosnia left thousands of UNESCO-listed *stećci* stone tombs.',
        'Ottoman and Austro-Hungarian eras gave Sarajevo and Mostar distinct architectural layers.',
        'The 1995 Dayton Accords ended the 1992–1995 war and shaped today’s decentralized state.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: 'Walking a single block in central Sarajevo feels like stepping across centuries: Ottoman copper workshops sit minutes away from grand Viennese-style Austro-Hungarian buildings.',
        },
        roots: {
          expression: 'curious',
          text: 'Scattered across highland meadows are over 60,000 mysterious medieval *stećci*—giant carved limestone tombstones decorated with spirals, deer, and raised hands.',
        },
        timeline: {
          expression: 'surprised',
          text: 'Just ten years before war struck in the 1990s, Sarajevo joyfully hosted the **1984 Winter Olympics**, welcoming skaters and skiers from around the world.',
        },
        modern: {
          expression: 'friendly',
          text: 'Under the 1995 Dayton framework, Bosnia and Herzegovina even shares a rotating three-member Presidency representing its three main communities.',
        },
        recap: {
          expression: 'determined',
          text: 'Let’s head outdoors in Chapter 03—turquoise Una waterfalls, the Neretva canyon, and ancient Perućica forest.',
        },
      },
    },
    country: {
      intro:
        'Dominated by the forested ridges and karst limestone canyons of the **Dinaric Alps**, Bosnia and Herzegovina drains northward toward the Sava–Danube basin and southward to the Adriatic Sea.',
      landscapeOverview:
        'Over half the country is forested highland rising to **Maglić (2,386 m)** on the Montenegrin border. Northward, fertile **Posavina** plains flank the Sava River, while southern **Herzegovina** turns sunnier, rockier, and Mediterranean around the **Neretva** valley and the 20-kilometre Adriatic coast at **Neum**.',
      climateAndEcosystems:
        'Cold snowy winters in central mountain valleys contrast with hot, dry summers in southern Herzegovina; limestone karst feeds emerald rivers, subterranean caves, and **Perućica**—one of Europe’s last primeval beech-fir forests.',
      features: [
        {
          name: 'Sutjeska & Perućica Primeval Forest',
          category: 'National Park',
          coords: [18.702, 43.318],
          metric: 'Maglić peak 2,386 m; untouched old-growth forest',
          summary: 'Towering 50-metre spruces, 75-metre Skakavac waterfall, and Bosnia’s highest summit.',
        },
        {
          name: 'Neretva River Canyon',
          category: 'River',
          coords: [17.815, 43.337],
          metric: '225 km emerald karst river',
          summary: 'Carves dramatic limestone gorges from alpine springs past Konjic and Mostar toward the Adriatic.',
        },
        {
          name: 'Una National Park & Štrbački Buk',
          category: 'River',
          coords: [16.008, 44.656],
          metric: '24-metre travertine waterfall cascade',
          summary: 'Emerald-green travertine rapids and moss-draped falls along the western border.',
        },
      ],
      majorCities: [
        { name: 'Sarajevo', role: 'Capital & Olympic Cultural Crossroads', coords: [18.4131, 43.8563] },
        { name: 'Banja Luka', role: 'Vrbas River Hub & Republika Srpska Administrative Centre', coords: [17.1910, 44.7722] },
        { name: 'Mostar', role: 'Herzegovina Centre & Stari Most UNESCO City', coords: [17.8078, 43.3438] },
        { name: 'Tuzla', role: 'Northeastern Salt-Lake & Industrial City', coords: [18.6708, 44.5384] },
      ],
      recap: [
        'Dinaric Alps cover most of the country, peaking at 2,386 m Maglić.',
        'Perućica inside Sutjeska National Park is one of Europe’s last primeval forests.',
        'A 20-km coastline at Neum gives Bosnia and Herzegovina direct Adriatic Sea access.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: 'Spot Neum on the map—it’s a tiny 20-kilometre Adriatic shoreline that splits Croatia’s coast in two and gives Bosnia and Herzegovina its only window to the sea.',
        },
        landscape: {
          expression: 'happy',
          text: 'Southern Herzegovina looks almost Mediterranean with figs, pomegranates, and pale limestone, whereas central Bosnia feels like an alpine forest.',
        },
        climate: {
          expression: 'curious',
          text: 'Because Dinaric limestone dissolves easily in rain, rivers here vanish underground into vast caves and burst back out as huge cold springs.',
        },
        landmarks: {
          expression: 'proud',
          text: 'In Sutjeska National Park, trees in Perućica have grown untouched by logging for centuries—some spruces soar over 50 metres high.',
        },
        recap: {
          expression: 'determined',
          text: 'Now for Chapter 04—daring bridge divers in Mostar, Sarajevo’s multi-faith street, and copper-pot Bosnian coffee!',
        },
      },
    },
    didYouKnow: {
      intro:
        'A rebuilt 16th-century stone arch where divers plunge into icy water, a single street linking four great faiths, and slow-brewed copper-pot coffee capture Bosnia’s spirit.',
      items: [
        {
          category: 'Architecture',
          title: 'Mostar’s *Stari Most* & Its 450-Year-Old Diving Tradition',
          detail:
            'Completed in **1566** by Ottoman architect Mimar Hayruddin, the single-arch limestone **Stari Most** ("Old Bridge") spans 29 metres above the Neretva River. Destroyed in 1993 and painstakingly rebuilt with original stone in **2004** as a UNESCO site, it hosts daring annual diving competitions from **24 metres** up.',
        },
        {
          category: 'Culture',
          title: 'Sarajevo’s "Jerusalem of Europe" Historic Quarter',
          detail:
            'Within a few hundred metres in central Sarajevo stand the **1530 Gazi Husrev-beg Mosque**, the **16th-century Old Orthodox Church**, the **Sephardic Synagogue**, and the **Sacred Heart Cathedral**—reflecting centuries of shared urban life.',
        },
        {
          category: 'Food',
          title: 'Slow-Brewed *Bosanska Kahva* in Copper *Džezva* Pots',
          detail:
            'Unfiltered **Bosnian coffee** is brewed carefully in a long-handled copper *džezva*, poured into handleless *fildžan* cups, and savoured slowly with a sugar cube dipped directly into the foam alongside grilled *ćevapi* flatbread.',
        },
      ],
      recap: [
        'Mostar’s 1566 Stari Most was faithfully reconstructed in 2004 and holds UNESCO status.',
        'Central Sarajevo’s historic quarter places mosque, synagogue, and cathedrals steps apart.',
        'Traditional Bosnian coffee is served in copper *džezva* pots as a ritual of unhurried hospitality.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: 'Would you dare jump 24 metres off a 16th-century stone arch into an icy mountain river? Mostar’s bridge divers have practised that leap for generations!',
        },
        discoveriesA: {
          expression: 'proud',
          text: 'When Stari Most was rebuilt in 2004, divers even fished original 1566 stone blocks up from the Neretva riverbed so the new arch honoured the old.',
        },
        discoveriesB: {
          expression: 'friendly',
          text: 'And remember: in Bosnia, coffee isn’t a rushed takeaway drink—it’s an invitation to sit down, talk, and share a sugar cube with neighbours.',
        },
        recap: {
          expression: 'proud',
          text: 'Hvala! Bosnia and Herzegovina is stamped in MY ATLAS. Next stop: Bulgaria, birthplace of the Cyrillic alphabet and the Valley of Roses!',
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: 'Star-lined triangle flag, Perućica forest, and Mostar’s Stari Most—Bosnia and Herzegovina is stamped in MY ATLAS!',
  },
  sources: [
    { title: 'Old Bridge Area of the Old City of Mostar & Stećci', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org', year: '2024' },
    { title: 'Bosnia and Herzegovina Country Profile & History', publisher: 'Encyclopaedia Britannica', url: 'https://www.britannica.com/place/Bosnia-and-Herzegovina', year: '2024' },
    { title: 'Bosnia and Herzegovina Overview', publisher: 'World Bank', url: 'https://www.worldbank.org/en/country/bosniaandherzegovina', year: '2024' },
  ],
};
