import type { CountryExpeditionDossier } from '../../../types/expedition';

export const POLAND_DOSSIER: CountryExpeditionDossier = {
  code: 'pl',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Sweeping from sandy Baltic beaches and primeval European bison forests southward up to alpine High Tatras ridges, Poland’s story bridges Copernicus, Europe’s first modern 1791 constitution, and resilient postwar rebirth.',
    locationExplanation:
      'Sitting centrally across the North European Plain between Germany, the Czech Republic, Slovakia, Ukraine, Belarus, Lithuania, Russia (Kaliningrad), and the Baltic Sea, Poland centres along the sweeping **Vistula** and **Oder** river valleys.',
    nationalHighlight:
      'From a literal salt cathedral carved 100 metres underground inside medieval **Wieliczka** to Warsaw’s lovingly hand-rebuilt brick Old Town and Europe’s last wild **Białowieża** bison woods, Polish heritage rewards careful exploration.',
    krisA1: {
      expression: 'friendly',
      text: "Cześć! Welcome to Poland! Look cleanly at that 5:8 snowy-white-over-crimson bicolour—WHITE sits always on TOP because it mirrors Poland's medieval silver-white crowned eagle above a crimson field!",
    },
    krisA2: {
      expression: 'explaining',
      text: "Trace the winding Vistula River curving northward right through historic Kraków and capital Warsaw before fanning out into amber-rich Baltic dunes around Gdańsk!",
    },
    krisA3: {
      expression: 'curious',
      text: "Europe's first codified constitution in 1791, Marie Skłodowska-Curie's pioneering Nobel physics and chemistry prizes, and subterranean salt-carved chandeliers—shall we unlock all four chapters?",
    },
  },
  chapters: {
    flag: {
      intro:
        'Rooted in Poland’s centuries-old royal coat of arms—a silver-white eagle upon a crimson shield—Parliament officially enacted white-over-crimson national colours during the **1831 November Uprising** and codified the clean **5:8** bicolour on **1 August 1919** following restored independence.',
      adoptedDate: '1 August 1919 (Sejm colour resolution 7 February 1831)',
      designerOrOrigin: 'Derived from medieval Piast silver White Eagle upon crimson shield',
      overview:
        'Two equal horizontal bands in 5:8 ratio—pure white above dark crimson red (*karmazyn* / *amarant*); state naval/diplomatic ensigns display the White Eagle shield centred inside the white stripe.',
      symbolsAndColors: [
        {
          name: 'White Upper Band',
          hex: '#FFFFFF',
          proportionNote: 'Upper horizontal half',
          officialMeaning:
            'Ranks top position under Polish heraldic precedence because the **White Eagle** (*Orzeł Biały*) is the senior emblem above the red field—symbolising silver heraldry, water/light, peace, and civic purity.',
        },
        {
          name: 'Crimson Red Lower Band',
          hex: '#DC143C',
          proportionNote: 'Lower horizontal half',
          officialMeaning:
            'Mirrors the historic crimson shield ground beneath the eagle, celebrating patriotic courage and enduring sacrifice across partitions.',
        },
      ],
      evolution: [
        {
          era: '1831',
          title: 'Sejm November Uprising Cockade Decree',
          summary:
            'During Poland’s 1831 revolt against Tsarist partition, the Sejm formally declared white and crimson the sole national colours echoing royal heraldry.',
          colors: ['#FFFFFF', '#DC143C'],
          layout: 'horizontal',
        },
        {
          era: '1919–Present',
          title: 'Republic of Poland 5:8 Bicolour (Flag Day 2 May)',
          summary:
            'Enacted cleanly after 1918 independence (and refined in hue in 1980 under Flag Act statutes), flying proudly annually alongside Constitution Day (3 May) and Flag Day (2 May).',
          colors: ['#FFFFFF', '#DC143C'],
          layout: 'horizontal',
        },
      ],
      recap: [
        'White sits above crimson specifically reflecting heraldic ranking: the silver White Eagle tops its crimson shield.',
        'Official proportions stand at 5:8—distinct from reversed red-over-white Indonesia or square-ish Monaco.',
        'First enshrined by Sejm decree in 1831 and adopted cleanly upon 1918–1919 independence.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Remember our simple heraldic rule cleanly so Poland and Indonesia never flip in your memory: Poland's heraldic White Eagle roosts proudly at the TOP in white!",
        },
        anatomy: {
          expression: 'curious',
          text: "Notice too that Poland uses slightly elongated `5:8` proportions and rich raspberry-crimson rather than pure scarlet!",
        },
        meanings: {
          expression: 'happy',
          text: "Whenever Poles celebrate Flag Day every May 2nd—bridging Workers' Day on May 1st and historic Constitution Day on May 3rd—white-and-crimson banners blossom across balconies nationwide.",
        },
        evolution: {
          expression: 'explaining',
          text: "For over a century after 1795 when neighbouring empires erased Poland completely off Europe's map, wearing humble white-and-red ribbons kept national identity alive.",
        },
        recap: {
          expression: 'determined',
          text: "Flag verified! Next stop Chapter 02—Copernicus's astronomy, the pioneering 1791 Constitution, tragic wartime survival, and Solidarity's peaceful 1989 breakthrough!",
        },
      },
    },
    history: {
      intro:
        'From medieval Piast dukes unifying Vistula plains in 966 CE through the vast tolerant **Polish–Lithuanian Commonwealth**, tragic 18th-century partitions, devastating WWII destruction, and the shipyard-born **Solidarity** movement toppling authoritarian rule peacefully in 1989, Polish history exemplifies resilience.',
      ancientRoots:
        'Western Slavic Polanie tribes gathered around fortified oak ramparts at **Gniezno** and Poznań before **Duke Mieszko I** accepted Christian baptism in **966 CE**, uniting Poland into medieval Europe alongside the 1364-founded **Jagiellonian University** in Kraków where **Nicolaus Copernicus** later formulated heliocentric astronomy.',
      milestones: [
        {
          period: '1569 & 3 May 1791',
          title: 'Polish–Lithuanian Commonwealth & Europe’s First Written Constitution',
          summary:
            'Joined cleanly by the 1569 Union of Lublin into one of Europe’s largest, most religiously tolerant multi-ethnic parliamentary republics—which in **May 1791** enacted **Europe’s first modern codified national Constitution** before Russia, Prussia, and Austria partitioned Poland completely off maps by 1795 until **1918**.',
          keyFigure: 'Nicolaus Copernicus & Tadeusz Kościuszko',
        },
        {
          period: '1939–1945 & Post-War',
          title: 'World War II Catastrophe, Holocaust & Rebuilt Warsaw',
          summary:
            'Invasion by Nazi Germany and the Soviet Union in September 1939 triggered horrific occupation, the Nazi **Holocaust** murdering ~3 million Polish Jews alongside millions of non-Jewish Poles, and Warsaw’s near-total razing after the 1944 Uprising—before citizens astonishingly rebuilt **Warsaw’s Historic Centre** brick by brick beneath postwar Communist rule.',
          keyFigure: 'Marie Skłodowska-Curie & Irena Sendler',
        },
        {
          period: '1980–1989 & Present',
          title: 'Solidarity (*Solidarność*) & 1989 Democratic Breakthrough',
          summary:
            'Led by shipyard electrician **Lech Wałęsa** in Gdańsk (1980), Europe’s pioneering independent trade union **Solidarity** forced historic **1989 semi-free Round Table elections**, cascading democracy cleanly across Central Europe prior to Poland joining NATO (1999) and the EU (2004).',
          keyFigure: 'Lech Wałęsa',
        },
      ],
      modernNation:
        'Modern Poland stands as Central Europe’s largest economy and manufacturing-tech hub alongside booming IT exports, clean Baltic energy infrastructure, and thriving historic university cities.',
      recap: [
        'Poland adopted Europe’s first modern codified constitution on 3 May 1791 before foreign partition.',
        'Warsaw’s ruined medieval Old Town was reconstructed stone by stone following WWII destruction.',
        'Gdańsk’s Solidarity union triggered peaceful 1989 democratic transformation across Central Europe.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "No European capital embodies human determination quite like Warsaw: after 85% of historic buildings lay deliberately dynamited in 1944–45, architects traced 18th-century Canaletto paintings and rebuilt the Old Town brick by painstaking brick!",
        },
        roots: {
          expression: 'curious',
          text: "Remember **Nicolaus Copernicus** in 1543 and Warsaw-born **Marie Skłodowska-Curie**—the very first person on Earth awarded TWO Nobel Prizes across TWO different sciences (Physics 1903 & Chemistry 1911)!",
        },
        timeline: {
          expression: 'determined',
          text: "Notice too the brave 1791 Constitution passed on May 3rd—second globally only after the United States Constitution (1787) and months ahead of France's!",
        },
        modern: {
          expression: 'happy',
          text: "And inside Gdańsk Shipyard in 1980, brave workers led by Lech Wałęsa forged **Solidarność**, starting peaceful ballot liberation across an entire divided half of Europe in June 1989!",
        },
        recap: {
          expression: 'excited',
          text: "Now let's hike ancient Białowieża bison glades and admire snowy High Tatras in Chapter 03!",
        },
      },
    },
    country: {
      intro:
        'Open across lush Baltic moraine lake districts in the north and fertile Vistula agricultural plains centrally before climbing sharply onto snowy granite High Tatras spires along the Slovakian edge, Poland spans broad temperate terrain.',
      landscapeOverview:
        'Low coastal **Pomerania** beaches (with mobile wind-blown sand dunes along **Słowiński**) and the **2,000-lake Masurian District** feed gentle central plains drained northward by the **1,047-km Vistula (Wisła)**; southward rise ancient wooded **Sudetes** and chalk plateaus toward **Rysy (2,499 m)** atop the alpine **High Tatras**.',
      climateAndEcosystems:
        'Maritime Atlantic moisture transitions smoothly east into crisp continental winters cradling ancient lowlands of **Białowieża Forest**, where Europe’s heaviest land mammals—wild **European bison (*żubr*)**—still roam among towering oaks.',
      features: [
        {
          name: 'Białowieża Primeval Forest',
          category: 'National Park',
          coords: [23.85, 52.70],
          metric: 'UNESCO remnant European lowland primeval forest',
          summary: 'Ancient oak-and-hornbeam woodland straddling Belarus where the wild European bison was saved from extinction.',
        },
        {
          name: 'Wieliczka & Bochnia Royal Salt Mines',
          category: 'Landmark',
          coords: [20.056, 49.983],
          metric: 'UNESCO ~327 m deep subterranean salt-carved chambers',
          summary: 'Seven-century-old underground labyrinth of crystalline brine lakes, statues, and St Kinga’s salt chapel.',
        },
        {
          name: 'High Tatras & Mount Rysy',
          category: 'Mountain',
          coords: [20.088, 49.179],
          metric: '2,499 m (Polish summit crest above Morskie Oko lake)',
          summary: 'Steep glacially scoured granite horns crowned by emerald glacial tarns along Poland’s southern skyline.',
        },
      ],
      majorCities: [
        { name: 'Warsaw (Warszawa)', role: 'Vistula National Capital & UNESCO Rebuilt Old Town', coords: [21.0122, 52.2297] },
        { name: 'Kraków', role: 'Medieval Royal Capital, Wawel Hill & University Hub', coords: [19.9449, 50.0647] },
        { name: 'Gdańsk', role: 'Baltic Shipyard Port & Amber Capital', coords: [18.6466, 54.3520] },
        { name: 'Wrocław', role: 'Twelve-Island Oder River Hub of Hundred Bridges', coords: [17.0385, 51.1079] },
      ],
      recap: [
        'Broad glaciated northern lakes (Masuria) and Vistula plains span central Poland.',
        'UNESCO Białowieża safeguards primeval European lowland oak forests and wild European bison.',
        'Carpathian High Tatras climb steeply to 2,499-m Rysy overlooking emerald glacial Morskie Oko.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Look how flat and easy-travelling northern and central Poland sit along the Vistula—actually inspiring the country's very name from Slavic *Pole* meaning 'open field'!",
        },
        landscape: {
          expression: 'curious',
          text: "Down near medieval Kraków sits **Wieliczka**—over 240 kilometres of eerie salt-mine corridors where medieval and modern miners literally carved giant sparkling rock-salt chandeliers and whole chapels far underground!",
        },
        climate: {
          expression: 'happy',
          text: "Over northeast in Białowieża, towering fallen spruce trunks decompose completely undisturbed by saws—showing scientists what Europe's primeval wild forests looked like centuries ago!",
        },
        landmarks: {
          expression: 'excited',
          text: "Up along sunny Baltic coasts near Gdańsk, centuries of pine resin fossilised into golden **Baltic amber** wash ashore after winter gales!",
        },
        recap: {
          expression: 'proud',
          text: "Wait until Chapter 04—how Warsaw's Old Town rose directly from 18th-century oil paintings AND rescued wild bison from zero!",
        },
      },
    },
    didYouKnow: {
      intro:
        'An underground cathedral sculpted entirely from crystalline salt, a miraculous species rescue, and Canaletto-guided architectural resurrection spotlight Poland.',
      items: [
        {
          category: 'Architecture',
          title: 'Wieliczka Miners Sculpted an Entire Underground Cathedral Out of Salt',
          detail:
            'Operating continuously from the **13th century until 1996** down past **327 metres**, Wieliczka’s miners carved vast crystal caverns, underground brine lakes, statues, and the soaring **Chapel of St Kinga**—floor, altar, bas-reliefs, and glowing crystal chandeliers crafted strictly from translucent rock salt!',
        },
        {
          category: 'Nature',
          title: 'Saved the European Bison (*Żubr*) From Complete Wild Extinction',
          detail:
            'After World War I poaching killed the **very last wild Białowieża European bison** in 1919, naturalists carefully bred just ~12 surviving zoo individuals inside Poland—restoring wild breeding herds back past thousands across Białowieża and Carpathian valleys today!',
        },
        {
          category: 'Culture',
          title: 'Warsaw’s Old Town Was Rebuilt Using 1770s Paintings & Architect Sketches',
          detail:
            'Because occupying forces deliberately demolished ~85% of Warsaw in 1944, Polish planners copied ultra-detailed 18th-century cityscapes by Bernardo Bellotto alongside surviving student architecture drawings—earning unprecedented UNESCO inscription specifically celebrating truthful post-war civic reconstruction.',
        },
      ],
      recap: [
        'Wieliczka’s 13th-century salt mine hides entire chapels, altars, and crystal chandeliers carved out of salt.',
        'Polish conservationists rescued Europe’s largest wild mammal—the European bison—from total wild extinction.',
        'Warsaw’s UNESCO Old Town reconstructed ruined historic facades cleanly from pre-war sketches and paintings.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Imagine chandeliers glistening from translucent salt crystals 100 metres underground OR rescuing Europe's largest wild land mammal from barely twelve individuals! Chapter 04 is unforgettable!",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Even veteran architects are amazed descending wooden stairs into St Kinga's Chapel in Wieliczka: you can literally touch grey crystal rock-salt walls carved smoothly into reliefs and echoing chambers!",
        },
        discoveriesB: {
          expression: 'happy',
          text: "And whenever wild heavy *żubr* bison stride calmly across snowy Białowieża morning mist, remember how close Europe came to losing them permanently back in 1919!",
        },
        recap: {
          expression: 'proud',
          text: "Dziękuję! Poland is stamped in MY ATLAS! Ready to cross southwest into fairytale castle-and-astronomical-clock Czech Republic next?",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "White-on-crimson heraldry, Wieliczka salt chapel, and rescued Białowieża bison—Poland is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Constitution & Law on Coat of Arms, Colours and Anthem (Flag Day 2 May)', publisher: 'Sejm & Chancellery of the Prime Minister of Poland', url: 'https://www.gov.pl', year: '2024' },
    { title: 'Historic Centre of Warsaw, Wieliczka Salt Mines & Białowieża Forest', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org', year: '2024' },
    { title: 'Poland Country Overview, Geography & Demography', publisher: 'Statistics Poland (GUS) / World Bank', url: 'https://www.worldbank.org/en/country/poland', year: '2023' },
  ],
};
