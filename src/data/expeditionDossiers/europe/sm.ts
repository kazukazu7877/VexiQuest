import type { CountryExpeditionDossier } from '../../../types/expedition';

export const SAN_MARINO_DOSSIER: CountryExpeditionDossier = {
  code: 'sm',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Perched high on the jagged limestone ridge of Mount Titano above the Adriatic coastal plain, the Most Serene Republic of San Marino is the world’s oldest surviving sovereign republic.',
    locationExplanation:
      'Completely enclaved within north-central Italy between Emilia-Romagna and Marche, San Marino sits just 10 kilometres inland from the Adriatic Sea near Rimini.',
    nationalHighlight:
      'A **3:4** white-over-sky-blue banner bearing three fortified mountain towers and the Latin motto ***LIBERTAS***, paired with a constitution dating back to **1600**.',
    krisA1: {
      expression: 'friendly',
      text: 'Ciao! Welcome to San Marino. Look at the three crowned towers rising on that white-and-sky-blue flag—they represent real medieval fortresses perched right along Mount Titano’s ridge.',
    },
    krisA2: {
      expression: 'explaining',
      text: 'Surrounded completely by Italy, this 61-square-kilometre microstate looks out from 739-metre cliffs toward the Adriatic coast.',
    },
    krisA3: {
      expression: 'curious',
      text: 'Founded traditionally in 301 CE, a 1600 written constitution, and two leaders who swap every six months—ready for Chapter 01?',
    },
  },
  chapters: {
    flag: {
      intro:
        'Standardised in its current proportions in **2011** (rooted in **1862** and **1797** civic colours), San Marino’s **3:4** horizontal bicolour places snowy white over bright sky-blue, centred on the republic’s crowned **three-tower coat of arms** and motto ***LIBERTAS***.',
      adoptedDate: '22 July 2011 (modern law; bicolour in use since 1862)',
      designerOrOrigin: 'Traditional Sammarinese civic white-and-blue with Mount Titano arms',
      overview:
        'Two equal horizontal bands—white above sky-blue—in a compact **3:4** ratio. At the centre sits a shield displaying three green peaks topped by three silver towers (Guaita, Cesta, and Montale) with ostrich plumes, framed by oak and laurel branches beneath a closed crown and a scroll reading *LIBERTAS*.',
      symbolsAndColors: [
        {
          name: 'White Top Band',
          hex: '#FFFFFF',
          proportionNote: 'Top horizontal half',
          officialMeaning:
            'Symbolises peace and the winter snows capping Mount Titano.',
        },
        {
          name: 'Sky-Blue Bottom Band',
          hex: '#5EB6E4',
          proportionNote: 'Bottom horizontal half',
          officialMeaning:
            'Represents liberty, clear Adriatic skies, and the republic’s enduring independence.',
        },
      ],
      emblemNote:
        'The three ostrich-plumed towers on the shield—**Guaita**, **Cesta**, and **Montale**—still stand along Mount Titano’s summit ridge today.',
      evolution: [
        {
          era: '1797–1862',
          title: 'Early White–Blue–Violet & Civic Cockades',
          summary:
            'During Napoleonic upheavals, Sammarinese citizens adopted white-and-blue cockades that evolved into horizontal stripes.',
          colors: ['#FFFFFF', '#5EB6E4'],
          layout: 'horizontal',
        },
        {
          era: '1862–2011',
          title: 'Classic Republican Bicolour with Arms',
          summary:
            'Formalised in 1862 upon unification-era treaties with Italy; minor shading and emblem details varied across prints.',
          colors: ['#FFFFFF', '#5EB6E4'],
          layout: 'horizontal',
        },
        {
          era: '2011–Present',
          title: 'Standardised 3:4 State Flag',
          summary:
            'The July 2011 flag law fixed exact Pantone sky-blue tones, 3:4 geometry, and crisp heraldic artwork.',
          colors: ['#FFFFFF', '#5EB6E4'],
          layout: 'horizontal',
        },
      ],
      recap: [
        'White stands for peace and Mount Titano’s snows; sky-blue represents liberty and clear skies.',
        'The centred coat of arms depicts Mount Titano’s three real towers and the motto *LIBERTAS*.',
        'San Marino uses a distinctive compact 3:4 ratio standardised by law in 2011.',
      ],
      krisCommentary: {
        intro: {
          expression: 'curious',
          text: 'Spot the 3:4 shape—San Marino’s flag is noticeably shorter than standard 2:3 flags, giving that three-tower crest plenty of breathing room.',
        },
        anatomy: {
          expression: 'explaining',
          text: 'Look closely at the three towers on the shield: each wears an ostrich feather, representing the three historic fortresses along Mount Titano.',
        },
        meanings: {
          expression: 'happy',
          text: 'The single word on the white ribbon underneath says it all: *LIBERTAS*—Latin for freedom.',
        },
        evolution: {
          expression: 'explaining',
          text: 'San Marino flies the version with the coat of arms as its official state flag, while citizens sometimes hang a plain white-over-blue civil banner.',
        },
        recap: {
          expression: 'determined',
          text: 'Let us travel back to the year 301 CE in Chapter 02 to see how a Christian stonemason founded the world’s oldest republic.',
        },
      },
    },
    history: {
      intro:
        'Founded traditionally in **301 CE** by a Dalmatian stonemason fleeing persecution, San Marino guarded its hilltop autonomy through feudal Europe, **Napoleon**, **Italian unification**, and two World Wars.',
      ancientRoots:
        'According to tradition, **Saint Marinus**—a Christian stonecutter from the Adriatic island of Rab—settled atop **Mount Titano** on **3 September 301 CE**, establishing a small monastic community that grew into a self-governing commune.',
      milestones: [
        {
          period: '1600',
          title: 'Statutes of San Marino (*Leges Statutae*)',
          summary:
            'Building on medieval statutes, San Marino enacted its **1600 written constitution**—still forming the core of the world’s oldest continuously functioning constitutional republic.',
        },
        {
          period: '1797 & 1849–1862',
          title: 'Napoleon’s Respect & Shelter for Garibaldi',
          summary:
            '**Napoleon Bonaparte** famously admired the tiny republic and offered it extra land, which San Marino politely declined to avoid future envy. In 1849 it sheltered **Giuseppe Garibaldi**, earning Italy’s lasting friendship and 1862 independence treaty.',
          keyFigure: 'Giuseppe Garibaldi',
        },
        {
          period: '1944–Present',
          title: 'WWII Neutrality & Modern International Role',
          summary:
            'Neutral during WWII, San Marino sheltered over 100,000 Italian refugees. It joined the **Council of Europe (1988)** and the **United Nations (1992)**, and uses the euro via agreement with the EU.',
        },
      ],
      modernNation:
        'Today San Marino is a peaceful constitutional republic thriving on tourism, banking, ceramics, postage stamps, and light manufacturing.',
      recap: [
        'Traditional founding in 301 CE makes San Marino the world’s oldest surviving sovereign republic.',
        'Its 1600 *Leges Statutae* rank among the world’s earliest written constitutional frameworks still in force.',
        'San Marino declined Napoleon’s offer of extra land and sheltered Garibaldi in 1849.',
      ],
      krisCommentary: {
        intro: {
          expression: 'surprised',
          text: 'Think about how many empires rose and fell around Italy since 301 CE—yet this tiny hilltop community stayed free.',
        },
        roots: {
          expression: 'curious',
          text: 'Legend says Marinus’s dying words were: "I leave you free from both men"—meaning both emperors and popes.',
        },
        timeline: {
          expression: 'happy',
          text: 'Refusing Napoleon’s offer of extra territory in 1797 was pure wisdom: staying small kept powerful neighbours from coveting its land.',
        },
        modern: {
          expression: 'explaining',
          text: 'Even Abraham Lincoln accepted honorary Sammarinese citizenship in 1861, writing back that the little republic proved government by the people could endure.',
        },
        recap: {
          expression: 'determined',
          text: 'Let us climb Mount Titano’s limestone cliffs in Chapter 03 to explore all three medieval towers.',
        },
      },
    },
    country: {
      intro:
        'Covering just **61.2 km²**, San Marino is dominated by the dramatic limestone spine of **Mount Titano (739 m)**, dropping down to terraced olive hills and the **Ausa** and **Marano** streams.',
      landscapeOverview:
        'Rising abruptly from surrounding Apennine foothills, **Mount Titano** forms an elongated crag facing east toward the Adriatic Sea. Along its narrow crest stand the **Three Towers**—**Guaita**, **Cesta**, and **Montale**—linked by a cliffside stone walkway above nine administrative municipalities (*castelli*).',
      climateAndEcosystems:
        'A humid subtropical-to-Mediterranean highland climate brings warm, breezy summers and occasional winter snowfall on Mount Titano, nurturing chestnut woods, wild herbs, and kestrels nesting in cliff crevices.',
      features: [
        {
          name: 'Mount Titano & Three Towers (Guaita, Cesta, Montale)',
          category: 'Mountain',
          coords: [12.4519, 43.9344],
          metric: '739 m (highest point) & UNESCO Historic Centre',
          summary: 'Jagged limestone ridge crowned by three medieval stone fortresses overlooking the Adriatic plain.',
        },
        {
          name: 'Piazza della Libertà & Palazzo Pubblico',
          category: 'Landmark',
          coords: [12.4464, 43.9367],
          metric: 'Cliff-edge civic square of the City of San Marino',
          summary: 'Neo-Gothic town hall and terrace looking westward across the Apennines.',
        },
        {
          name: 'Borgo Maggiore Cableway & Cliff Escarpment',
          category: 'Landmark',
          coords: [12.4494, 43.9414],
          metric: 'Vertical aerial tram linking valley & summit',
          summary: 'Panoramic cable car ascending the sheer eastern face of Mount Titano in two minutes.',
        },
      ],
      majorCities: [
        { name: 'City of San Marino', role: 'Mountaintop UNESCO Capital', coords: [12.4578, 43.9424] },
        { name: 'Serravalle', role: 'Largest Municipality & Northern Valley Hub', coords: [12.4817, 43.9689] },
        { name: 'Borgo Maggiore', role: 'Historic Market Town Below the Cliffs', coords: [12.4472, 43.9419] },
        { name: 'Domagnano', role: 'Central Hillside *Castello*', coords: [12.4675, 43.9497] },
      ],
      recap: [
        'San Marino covers 61.2 km² completely enclaved inside north-central Italy.',
        'Mount Titano (739 m) dominates the country, topped by the UNESCO-listed Three Towers.',
        'Nine historic *castelli* (municipalities) govern towns from valley floor to summit.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: 'On a clear morning from Mount Titano, you can look east straight across Rimini to the sparkling Adriatic Sea.',
        },
        landscape: {
          expression: 'curious',
          text: 'The ridge is so steep on the eastern side that the cable car from Borgo Maggiore whisks passengers almost straight up the cliff face.',
        },
        climate: {
          expression: 'friendly',
          text: 'Being 700 metres up keeps San Marino noticeably cooler and breezier in July than the coastal beaches just 10 kilometres away.',
        },
        landmarks: {
          expression: 'happy',
          text: 'Guaita Tower dates back to the 11th century—walking the stone *Passo delle Streghe* path between Guaita and Cesta feels like stepping into a medieval postcard.',
        },
        recap: {
          expression: 'proud',
          text: 'Ready for Chapter 04? Let us see how two co-leaders share power every six months.',
        },
      },
    },
    didYouKnow: {
      intro:
        'A dual-leader rotation inspired by ancient Rome, postage stamps prized by collectors worldwide, and a quirky ratio of cars to people define San Marino.',
      items: [
        {
          category: 'Tradition',
          title: 'Two Captains Regent Rotate Every Six Months',
          detail:
            'Every **1 April** and **1 October** since **1243**, San Marino’s parliament elects **two Captains Regent** (*Capitani Reggenti*) who serve jointly for just **six months**—a Roman-inspired safeguard against concentrated power.',
        },
        {
          category: 'Culture',
          title: 'World-Famous Postage Stamps & Euro Coins',
          detail:
            'Though tiny, San Marino issues its own ornate **postage stamps** and limited-mintage **euro coins**—making philately and numismatics a cherished national tradition and revenue source.',
        },
        {
          category: 'Innovation',
          title: 'More Registered Vehicles Than Citizens',
          detail:
            'With roughly **34,000 residents** and heavy cross-border commuting and business fleets, San Marino consistently records **more registered vehicles than human inhabitants**.',
        },
      ],
      recap: [
        'Two Captains Regent serve together as co-heads of state for six-month terms since 1243.',
        'San Marino’s collectible postage stamps and euro coins are sought after globally.',
        'The microstate has more registered motor vehicles than residents.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: 'Two heads of state swapping every six months for nearly 800 years—Chapter 04 shows how San Marino kept its republic balanced.',
        },
        discoveriesA: {
          expression: 'surprised',
          text: 'Six months in office means the Captains Regent have zero time to get comfortable—just like the ancient Roman consuls they were modelled after.',
        },
        discoveriesB: {
          expression: 'happy',
          text: 'And stamp collectors everywhere treasure Sammarinese issues, which have been printed since 1877.',
        },
        recap: {
          expression: 'proud',
          text: 'Grazie! San Marino is stamped in MY ATLAS. Next we travel east to the Danube’s Iron Gates and Serbia!',
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: '301 CE republic, Mount Titano’s Three Towers, and 3:4 bicolour—San Marino is stamped in MY ATLAS!',
  },
  sources: [
    { title: 'Istituzioni, Storia e Bandiera della Repubblica di San Marino', publisher: 'Segreteria di Stato / Government of San Marino', url: 'https://www.gov.sm', year: '2024' },
    { title: 'San Marino Historic Centre and Mount Titano', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org', year: '2024' },
    { title: 'San Marino Demography & Socio-Economic Data', publisher: 'Ufficio Informatica, Tecnologia, Dati e Statistica', url: 'https://www.statistica.sm', year: '2024' },
  ],
};
