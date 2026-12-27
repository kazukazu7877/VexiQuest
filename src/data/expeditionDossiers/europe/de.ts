import type { CountryExpeditionDossier } from '../../../types/expedition';

export const GERMANY_DOSSIER: CountryExpeditionDossier = {
  code: 'de',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Anchored at the crossroads of Central Europe between misty Baltic shores, navigable Rhine and Danube trade rivers, and snow-rimmed Bavarian Alps, Germany blends medieval timber towns with modern scientific engineering.',
    locationExplanation:
      'Sharing borders with nine neighbours—Denmark, Poland, the Czech Republic, Austria, Switzerland, France, Luxembourg, Belgium, and the Netherlands—no European Union state borders more countries.',
    nationalHighlight:
      'From **Johannes Gutenberg’s** 1450s movable metal printing press in Mainz to over 2,100 surviving historic castles and the peaceful 1989 fall of the **Berlin Wall**, Germany shaped modern European culture and science.',
    krisA1: {
      expression: 'friendly',
      text: "Hallo! Welcome to Germany! Notice those crisp horizontal bands—black, red, and bright gold—which evolved cleanly from early nineteenth-century democratic student uniforms!",
    },
    krisA2: {
      expression: 'explaining',
      text: "Look how central Germany sits on Europe's chart: nine neighbouring countries wrap right around its plains and uplands, linked smoothly by the Rhine, Elbe, and Danube river arteries!",
    },
    krisA3: {
      expression: 'curious',
      text: "Nine neighbouring countries, over 25,000 castles and palaces built through history, and Gutenberg's world-changing printing press—ready for all four German chapters?",
    },
  },
  chapters: {
    flag: {
      intro:
        'Born among nineteenth-century reformers seeking a unified constitutional Germany, the **Black–Red–Gold** (*Schwarz-Rot-Gold*) banner was championed at the 1832 **Hambach Festival**, adopted by the 1848 Frankfurt Parliament and 1919 Weimar Republic, and restored under Article 22 of West Germany’s **1949 Basic Law** (and unified Germany in 1990).',
      adoptedDate: '23 May 1949 (Weimar precedent 1919; Frankfurt 1848)',
      designerOrOrigin: 'Derived from 1813 Lützow Free Corps & 1832 Hambach democratic movement',
      overview:
        'Three equal horizontal stripes—black at top, crimson red across the centre, and gold (not yellow) along the bottom—in 3:5 proportion.',
      symbolsAndColors: [
        {
          name: 'Black Top Band',
          hex: '#000000',
          proportionNote: 'Upper horizontal third',
          officialMeaning:
            'Roots trace visually to black wool coats worn by 1813 volunteer riflemen (echoing Holy Roman imperial black eagle heraldry) paired into civic democratic unity.',
        },
        {
          name: 'Red Middle Band',
          hex: '#DD0000',
          proportionNote: 'Middle horizontal third',
          officialMeaning:
            'Matched red uniform lapels and civic passion for constitutional freedom, echoed in poetic mottos (“out of blackness through blood into golden light”).',
        },
        {
          name: 'Golden Bottom Band',
          hex: '#FFCC00',
          proportionNote: 'Lower horizontal third',
          officialMeaning:
            'Honoured gilt brass uniform buttons and the golden shield of medieval unity—expressly named **Gold** in Germany’s constitution rather than plain yellow.',
        },
      ],
      evolution: [
        {
          era: '1867–1918 & 1933–1945',
          title: 'Imperial Black–White–Red & Nazi Eras',
          summary:
            'Bismarck’s German Empire paired Prussian black-white with Hanseatic white-red (1867–1918); after democratic Weimar restored black-red-gold (1919–1933), the Nazi regime tragically banned it until post-WWII reconstruction.',
          colors: ['#000000', '#FFFFFF', '#DD0000'],
          layout: 'horizontal',
        },
        {
          era: '1949–Present',
          title: 'Federal Democratic Black–Red–Gold (Unified 1990)',
          summary:
            'Re-established cleanly in 1949 as the democratic West German banner (while East Germany added a hammer-compass crest between 1959 and 1990) before becoming the unified Federal flag in October 1990.',
          colors: ['#000000', '#DD0000', '#FFCC00'],
          layout: 'horizontal',
        },
      ],
      recap: [
        'Traceable directly to 1813–1832 constitutional unity movements and 1848 Frankfurt Parliament.',
        'Restored by the Weimar Republic (1919) and West Germany’s 1949 Basic Law as a democratic symbol.',
        'Uniform black-red-gold has flown across reunified Germany since 3 October 1990.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Don't confuse Belgium and Germany! Belgium runs black-yellow-red VERTICALLY with a nearly square shape, while Germany keeps horizontal BLACK–RED–GOLD stripes cleanly from top to bottom!",
        },
        anatomy: {
          expression: 'curious',
          text: "Look how poetic those three colours came to be: uniform coats (black), crimson facings (red), and brass buttons (gold) turned into a symbol of democratic rights back in the 1830s!",
        },
        meanings: {
          expression: 'happy',
          text: "Germany's Constitution carefully calls the lower colour GOLD rather than yellow—celebrating golden freedom rising clear after dark eras.",
        },
        evolution: {
          expression: 'determined',
          text: "During divided Cold War years (1959–1990), both West and East actually kept black-red-gold—East Germany placed compass and wheat dividers over its centre until reunification restored clean stripes.",
        },
        recap: {
          expression: 'explaining',
          text: "Next stop Chapter 02—from Mainz printing presses to 1871 unification, tragic twentieth-century wars, and the joyful 1989 fall of the Berlin Wall!",
        },
      },
    },
    history: {
      intro:
        'Uniting scattered medieval duchies centuries after Gutenberg’s printing revolution, Germany’s modern history carries stark lessons—from nineteenth-century industrial unification and devastating twentieth-century world wars/the Holocaust to democratic rebirth and 1990 peaceful reunification.',
      ancientRoots:
        'Germanic tribes checked Roman legions along the Rhine frontier before Charlemagne’s Frankish realm grew into the decentralized **Holy Roman Empire** of dozens of duchies and Free Imperial Cities—incubating **Gutenberg’s movable printing press** (~1450) and the 1517 **Reformation**.',
      milestones: [
        {
          period: '1871 & 1919',
          title: 'German Empire Unification & Weimar Republic',
          summary:
            'Prussian chancellor **Otto von Bismarck** forged a unified German Empire in **1871**, sparking swift science and engineering growth prior to World War I defeat (1918) and Europe’s fragile democratic **Weimar Republic** (1919–1933).',
          keyFigure: 'Johannes Gutenberg, Otto von Bismarck & Willy Brandt',
        },
        {
          period: '1933–1945 & 1949',
          title: 'Nazi Dictatorship, Holocaust & Post-War Division',
          summary:
            'Adolf Hitler’s totalitarian Nazi regime unleashed **World War II** and murdered six million Jews alongside millions of others in the **Holocaust**—leaving Germany defeated in 1945 and divided into democratic **West Germany** and Soviet-backed **East Germany** (walled off in Berlin in 1961).',
        },
        {
          period: '1989–1990 & Present',
          title: 'Fall of the Berlin Wall & Democratic Reunification',
          summary:
            'After West German *Ostpolitik* under Chancellor **Willy Brandt** eased tensions and courageous East German Monday protesters marched peacefully in **1989**, citizens tore open the **Berlin Wall on 9 November 1989**—leading to joyful peaceful reunification on **3 October 1990** inside a united Europe.',
        },
      ],
      modernNation:
        'Today Germany stands as Europe’s largest economy and manufacturing-science leader—anchor of European integration, precision machinery, renewable energy expansion, and solemn historical remembrance (*Erinnerungskultur*).',
      recap: [
        'Gutenberg’s 1450s Mainz press ignited mass literacy and scientific publishing across Europe.',
        'Following the horrors of WWII and the Holocaust, Allied zones split Germany across Cold War lines in 1949.',
        'Peaceful 1989 civic protests brought down the Berlin Wall, uniting Germany democratically on 3 October 1990.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "No country confronts its twentieth-century history more openly than modern Germany—preserving solemn memorials right at the heart of Berlin alongside bright modern democracy.",
        },
        roots: {
          expression: 'curious',
          text: "Imagine Germany around 1750: instead of ONE kingdom like France, the map looked like a colourful patchwork quilt of over 300 mini-duchies, bishoprics, and free city-states!",
        },
        timeline: {
          expression: 'determined',
          text: "Think about East Germans gathering weekly with candles by the tens of thousands in Leipzig in autumn 1989 chanting 'We are the people'—overthrowing a heavily armed border peacefully without firing a single shot!",
        },
        modern: {
          expression: 'happy',
          text: "Walking along Berlin's East Side Gallery today lets travellers inspect actual colourful painted slabs of that once-impenetrable 1961–1989 Berlin Wall!",
        },
        recap: {
          expression: 'excited',
          text: "Let's ride the romantic Rhine Gorge past clifftop castles and climb 2,962-metre Zugspitze in Chapter 03!",
        },
      },
    },
    country: {
      intro:
        'Stepping south from flat sandy North and Baltic Sea marshes across forested low sandstone ranges down into jagged limestone Bavarian Alps, Germany spans surprisingly diverse terrain.',
      landscapeOverview:
        'Broad glacial **North German Plains** drained by the **Elbe**, **Weser**, and **Oder** meet undulating central **Mittelgebirge** uplands (**Harz**, lush **Black Forest / Schwarzwald**)—sliced neatly by the storied **Rhine Gorge**—before rising southward across Bavaria’s plateau onto snow-topped **Zugspitze (2,962 m)** while feeding the **Danube** eastward toward the Black Sea.',
      climateAndEcosystems:
        'Temperate Atlantic breezes soften western Rhine grape hills while crisp continental winters chill Bavarian alpine lakes and beech/spruce reserves.',
      features: [
        {
          name: 'Upper Middle Rhine Valley Gorge',
          category: 'River',
          coords: [7.72, 50.14],
          metric: 'UNESCO ~65 km slate canyon studded with 40+ castles',
          summary: 'Dramatic winding river stretch lined with steep Riesling vineyard terraces and Loreley cliffs.',
        },
        {
          name: 'Zugspitze (Bavarian Alps)',
          category: 'Mountain',
          coords: [10.985, 47.421],
          metric: '2,962 m (highest mountain in Germany)',
          summary: 'Glacier-crowned limestone summit straddling the Austrian border above Lake Eibsee.',
        },
        {
          name: 'Black Forest (Schwarzwald)',
          category: 'National Park',
          coords: [8.20, 48.30],
          metric: '~6,000 km² evergreen mountain massif',
          summary: 'Dense southwestern fir-and-spruce range feeding Danube headwaters and cuckoo-clock timber valleys.',
        },
      ],
      majorCities: [
        { name: 'Berlin', role: 'Spree River Reunification Capital', coords: [13.4050, 52.5200] },
        { name: 'Hamburg', role: 'Major Elbe Estuary North Sea Port', coords: [9.9937, 53.5511] },
        { name: 'Munich (München)', role: 'Alpine Foothill Science & Culture Hub', coords: [11.5820, 48.1351] },
        { name: 'Cologne (Köln)', role: 'Historic Gothic Cathedral City on the Rhine', coords: [6.9603, 50.9375] },
      ],
      recap: [
        'Germany steps cleanly downward northward from 2,962-m Bavarian Alps across central uplands to North Sea flats.',
        'Nine EU/European neighbours link across navigable Rhine, Elbe, and Danube corridors.',
        'The Black Forest houses the springs feeding Europe’s second-longest river, the Danube.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Trace Germany top to bottom cleanly: tidal flats up by Hamburg and Bremen climb through wooded central hills all the way onto icy Alpine peaks along Austria's border!",
        },
        landscape: {
          expression: 'curious',
          text: "Right between Mainz and Koblenz, the rushing **Rhine River** carves straight through rugged dark slate mountains—leaving forty medieval clifftop castles watching river barges slide beneath!",
        },
        climate: {
          expression: 'happy',
          text: "Check the Black Forest hills near Donaueschingen: tiny mountain streams sparkling beneath pine trees here join together to begin the 2,850-kilometre Danube!",
        },
        landmarks: {
          expression: 'excited',
          text: "In Bavaria's foothills near Füssen, fairy-tale limestone **Neuschwanstein Castle** perches like a theatrical stage backdrop facing emerald Alpine lakes.",
        },
        recap: {
          expression: 'proud',
          text: "Now step into Chapter 04—check Gutenberg's world-changing 1450s workshop and Germany's 1,500+ traditional bakeries!",
        },
      },
    },
    didYouKnow: {
      intro:
        'Movable-type communication, historic UNESCO bread diversity, and an unmatched density of castles conclude Germany.',
      items: [
        {
          category: 'Innovation',
          title: 'Gutenberg’s Movable Metal Printing Press Sparked the Information Age',
          detail:
            'Around **1450** in Mainz, goldsmith **Johannes Gutenberg** fused oil-based ink, durable lead-tin-antimony alloys, and hand-cast modular letter punches onto winepress screws—dropping book production costs steeply and accelerating the European Renaissance and Scientific Revolution.',
        },
        {
          category: 'Food',
          title: 'Over 3,200 Registered Bread Varieties Recognized by UNESCO Craft',
          detail:
            'German artisan baking tradition (*Deutsche Brotkultur*, UNESCO Intangible Heritage) sustains a dedicated German Bread Register listing over **3,200 distinct regional loaves** blending rye, spelt, sourdough, pumpkin seeds, and crusty dark grains.',
        },
        {
          category: 'Architecture',
          title: 'More Than 25,000 Castles & Palaces Built Across History',
          detail:
            'Because medieval Germany fragmented into hundreds of rival principalities, counts, and bishops fortified nearly every rocky bend and hilltop—leaving tens of thousands of preserved castles (*Burgen*), stately palaces (*Schlösser*), and fortified remnants nationwide.',
        },
      ],
      recap: [
        'Johannes Gutenberg pioneered reusable metal movable-type printing in Mainz around 1450.',
        'UNESCO-listed German Bread Culture catalogues more than 3,200 regional bread varieties.',
        'Medieval political fragmentation left over 20,000–25,000 historical castles and palaces nationwide.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Over three THOUSAND types of regional bread AND reusable metal letter punches that transformed human knowledge? Chapter 04 is rich!",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Before Gutenberg engineered standardized reusable metal type molds around 1450 in Mainz, copying a single scholarly volume took scribes months by hand—within decades Europe boasted millions of printed books!",
        },
        discoveriesB: {
          expression: 'happy',
          text: "And next time you visit any corner neighbourhood *Bäckerei* from Hamburg to Munich, watch how seriously bakers treat crusty seeded *Vollkornbrot* loaves!",
        },
        recap: {
          expression: 'proud',
          text: "Danke schön! Germany is stamped in MY ATLAS! Ready to cross straight south over Alpine valleys into musical Austria next?",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Black-red-gold stripes, Gutenberg's press, and 2,962-m Zugspitze—Germany is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Bundesministerium des Innern — Schwarz-Rot-Gold & Grundgesetz Art. 22', publisher: 'Federal Government of Germany', url: 'https://www.bund.de', year: '2024' },
    { title: 'Upper Middle Rhine Valley, Cologne Cathedral & German Bread Culture', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org', year: '2024' },
    { title: 'Germany Country Data, Geography & Population', publisher: 'Destatis / World Bank', url: 'https://www.worldbank.org/en/country/germany', year: '2023' },
  ],
};
