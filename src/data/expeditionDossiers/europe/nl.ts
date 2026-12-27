import type { CountryExpeditionDossier } from '../../../types/expedition';

export const NETHERLANDS_DOSSIER: CountryExpeditionDossier = {
  code: 'nl',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Sculpted quite literally out of delta mudflats by centuries of windmills, dykes, and sea barriers, the Netherlands turns roughly one-quarter below-sea-level ground into Europe’s densest cycling and maritime crossroads.',
    locationExplanation:
      'Bordering Germany and Belgium along the North Sea mouth of the great **Rhine**, **Meuse (Maas)**, and **Scheldt** rivers, the European Netherlands anchors the Kingdom alongside Caribbean constituent territories.',
    nationalHighlight:
      'Earth’s oldest continually adopted tricolour evolved here during the 16th-century Dutch Revolt—giving birth alongside it to medieval water democracy and modern **Flevoland** reclaimed cleanly out of seabed.',
    krisA1: {
      expression: 'curious',
      text: "Hallo! Welcome to the Netherlands! Notice these bold horizontal red-white-blue bands—yet every Dutch football crowd glows head to toe in bright ORANGE! Wait until Chapter 01 explains why!",
    },
    krisA2: {
      expression: 'explaining',
      text: "Check how flat and river-braided the map sits along the North Sea—over a quarter of all Dutch farmland and towns actually sit BELOW ocean high tide protected behind gigantic coastal sea walls!",
    },
    krisA3: {
      expression: 'excited',
      text: "More bicycles than citizens, a giant twentieth-century province drained directly out of seawater, and microscopes invented in Delft—shall we start all four chapters?",
    },
  },
  chapters: {
    flag: {
      intro:
        'Descending directly from William of Orange’s **1570s *Prinsenvlag***—one of Europe’s very first three-stripe horizontal tricolours—red gradually replaced orange across naval flags during the mid-17th century before **Queen Wilhelmina’s 1937 Royal Decree** confirmed red, white, and blue officially.',
      adoptedDate: '19 February 1937 (royal codification; tricolour origins c. 1572–1660)',
      designerOrOrigin: 'Evolved from 16th-century Dutch Revolt Prince’s Flag (William of Orange)',
      overview:
        'Three equal horizontal bars—bright vermilion red on top, snowy white across the centre, and cobalt blue below—in 2:3 proportion.',
      symbolsAndColors: [
        {
          name: 'Bright Vermilion Red Band',
          hex: '#AE1C28',
          proportionNote: 'Top horizontal third (shifted historically from orange)',
          officialMeaning:
            'Historically evolved out of William of Orange’s original orange band because mineral orange dye faded yellowish under salt spray or vanished into dark sea mist, leading admirals cleanly to crisp bright red.',
        },
        {
          name: 'White Central Band',
          hex: '#FFFFFF',
          proportionNote: 'Middle horizontal third',
          officialMeaning: 'Denotes purity, peace, and civic fairness.',
        },
        {
          name: 'Cobalt Blue Band',
          hex: '#21468B',
          proportionNote: 'Bottom horizontal third',
          officialMeaning:
            'Represents sea horizons and civic vigilance (contrasting subtly with Luxembourg’s notably lighter pastel sky blue and wider 3:5 flag!).',
        },
      ],
      evolution: [
        {
          era: '1572–1650s',
          title: 'The *Prinsenvlag* (Orange–White–Blue)',
          summary:
            'Rebels rallying behind **Prince William I of Orange** during the Eighty Years’ War flew **orange, white, and blue** stripes inspiring both South Africa’s pre-1994 colours and New York City’s modern civic banner.',
          colors: ['#FF8200', '#FFFFFF', '#21468B'],
          layout: 'horizontal',
        },
        {
          era: '1660s–Present',
          title: 'The Red–White–Blue *Statenvlag* (Codified 1937)',
          summary:
            'Adopted permanently as bright vermilion red-white-blue by maritime fleets and the Republic; during royal birthdays an extra thin orange pennant (*oranje wimpel*) flies cleanly above it honouring the House of Orange-Nassau.',
          colors: ['#AE1C28', '#FFFFFF', '#21468B'],
          layout: 'horizontal',
        },
      ],
      recap: [
        'Traces back to Europe’s pioneering 1570s tricolour (*Prinsenvlag*) during Dutch independence wars.',
        'Red gradually superseded fading orange dye at sea during the 1600s and was fixed by 1937 decree.',
        'Luxembourg uses notably lighter sky-blue and wider 3:5 proportions compared to Dutch cobalt 2:3.',
      ],
      krisCommentary: {
        intro: {
          expression: 'surprised',
          text: "Hold on—why do Dutch celebrations erupt in roaring bright ORANGE if the national flag is red, white, and blue? Because of William of ORANGE back in the 1570s!",
        },
        anatomy: {
          expression: 'curious',
          text: "Sailors found early orange cloth pigments turned yellowish-pale under Atlantic sun and brine—while bright red popped out sharply from mastheads miles out on the North Sea!",
        },
        meanings: {
          expression: 'explaining',
          text: "Today whenever King's Day arrives, Dutch flagpoles clip a fluttering thin orange pennant right atop the red-white-blue tricolour to bring BOTH stories together!",
        },
        evolution: {
          expression: 'happy',
          text: "As Europe's earliest grand tricolour, those clean three horizontal stripes inspired countless later nations—including France's post-1789 tricolour debates and even New York's orange-white-blue heritage stripes!",
        },
        recap: {
          expression: 'determined',
          text: "Now let's step onto medieval polder dykes, explore Rembrandt's Golden Age, and admire the colossal 1953–1997 Delta Works in Chapter 02!",
        },
      },
    },
    history: {
      intro:
        'Uniting tiny coastal peat villages around cooperative flood-control “Water Boards” centuries before parliaments formed, the Netherlands sparked the 16th-century Dutch Republic, Golden Age trade and science, overseas empire, and post-1953 Delta engineering.',
      ancientRoots:
        'Prehistoric Funnelbeaker communities dragged colossal glacial granite boulders into communal tombs (*hunebedden*) across Drenthe (~3400 BCE); later Roman rivers divided the Low Countries while medieval farmers dug peat ditches creating Europe’s oldest continuous democratic councils—**Waterschappen** (Water Boards, from ~1200s)—to hold back tides cooperatively.',
      milestones: [
        {
          period: '1568–1648',
          title: 'Eighty Years’ War & Dutch Republic Independence',
          summary:
            'Led initially by **William the Silent (of Orange)** against Habsburg Spanish taxation and religious persecution, seven northern provinces allied via the 1579 Union of Utrecht—winning full international recognition in the **1648 Peace of Westphalia**.',
          keyFigure: 'William of Orange & Hugo Grotius',
        },
        {
          period: '1600s',
          title: 'Dutch Golden Age Art, Law & Global Trade',
          summary:
            'Amsterdam pioneered modern shares trading and central banking while **Rembrandt**, **Johannes Vermeer**, jurist **Hugo Grotius** (law of the sea), and lensmaker **Antonie van Leeuwenhoek** excelled—financed alongside brutal maritime spice monopoly and transatlantic colonial expansion via the VOC & WIC.',
        },
        {
          period: '1953 & 1957–Present',
          title: 'North Sea Flood, Delta Works & EU Founding',
          summary:
            'Following tragic 1953 storm surges drowning nearly 2,000 coastal residents, engineers constructed towering movable sea-storm surge barriers (**Delta Works**), while the Netherlands co-founded the **1957 European Communities** and host world courts at **The Hague**.',
        },
      ],
      modernNation:
        'Today the Netherlands serves as Europe’s premier port and logistics gate (Rotterdam), second-largest global agricultural exporter by value (via glasshouse agritech!), semiconductor lithography leader (ASML), and cycling model.',
      recap: [
        'Cooperative Water Boards (*Waterschappen*) taught self-government around flood protection from the Middle Ages.',
        'Following the Eighty Years’ War (1568–1648), the Dutch Republic excelled in art, law, and harsh maritime trade.',
        'The 1953 storm surge birthed the monumental Delta Works sea defenses alongside EU founding membership.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Look how survival against storm tides shaped Dutch democracy itself: in a country where flooding spares NOBODY if one village neglects its dyke, regional Water Boards started holding shared elections clear back in the 1200s!",
        },
        roots: {
          expression: 'curious',
          text: "During the 1600s in Delft, cloth draper Antonie van Leeuwenhoek ground tiny single glass lenses clearer than anyone on Earth—becoming the first human ever to see bacteria swimming inside rain drops!",
        },
        timeline: {
          expression: 'determined',
          text: "On one catastrophic February night in 1953, raging North Sea gales breached dozens of old southwest dykes simultaneously—spurring the gigantic Delta Works sea-surge gates.",
        },
        modern: {
          expression: 'happy',
          text: "And walking through The Hague today puts visitors right beside the **Peace Palace** hosting the UN's International Court of Justice!",
        },
        recap: {
          expression: 'excited',
          text: "Ready to explore giant flood barriers, below-sea-level Schiphol runways, and drained Zuiderzee polders in Chapter 03?",
        },
      },
    },
    country: {
      intro:
        'Nowhere else in Europe did human engineering reshape coastal geography quite so profoundly: wide braided delta rivers, reclaimed below-sea-level fields (*polders*), and movable storm gates guard a densely populated country.',
      landscapeOverview:
        'Roughly **26% of all Dutch territory sits below mean sea level** (and over half remains flood-prone without coastal dunes and reinforced earthen dykes!) behind natural North Sea sandy barriers and the 32-km **Afsluitdijk** converting former **Zuiderzee** salt sea into freshwater **Lake IJsselmeer**; southeastern **Limburg** hills climb gently toward peak **Vaalserberg (322.4 m)**.',
      climateAndEcosystems:
        'Mild damp North Sea winds turn vast pasturelands emerald while UNESCO tidal **Wadden Sea** sandbars nurture grey seals, migratory knots, and oysters along coastal northern barrier chains.',
      features: [
        {
          name: 'Delta Works (Maeslantkering & Oosterscheldekering)',
          category: 'Landmark',
          coords: [3.68, 51.60],
          metric: 'Nine-km storm-surge barrier defending southwest estuaries',
          summary: 'Colossal steel hydraulic storm gates lowering only during North Sea surges so tidal estuaries stay alive.',
        },
        {
          name: 'Wadden Sea Tidal Flats',
          category: 'Coast',
          coords: [5.40, 53.30],
          metric: 'UNESCO intertidal mudflat sanctuary',
          summary: 'World’s largest unbroken intertidal sand-and-mudflat system stretching across Friesland’s outer island chain.',
        },
        {
          name: 'Vaalserberg Tripoint Hill',
          category: 'Mountain',
          coords: [6.0209, 50.7547],
          metric: '322.4 m (highest mainland Dutch point)',
          summary: 'Wooded Limburg sandstone ridge marking the exact border corner meeting Belgium and Germany.',
        },
      ],
      majorCities: [
        { name: 'Amsterdam', role: 'Concentric Canal Capital City', coords: [4.9041, 52.3676] },
        { name: 'The Hague (Den Haag)', role: 'Government Seat & International Courts Hub', coords: [4.3007, 52.0705] },
        { name: 'Rotterdam', role: 'Europe’s Largest Rhine-Estuary Port', coords: [4.4777, 51.9244] },
        { name: 'Utrecht', role: 'Central Rail & Medieval Canal Crossroads', coords: [5.1214, 52.0907] },
      ],
      recap: [
        'Over a quarter of Dutch terrain lies below sea level behind coastal dunes and engineered dykes.',
        'Land climbs gently only in southern Limburg up to 322.4 m at Vaalserberg tripoint.',
        'The Delta Works and UNESCO Wadden Sea balance flood safety cleanly beside living estuaries.',
      ],
      krisCommentary: {
        intro: {
          expression: 'surprised',
          text: "Next time planes descend into **Amsterdam Airport Schiphol**, look down cleanly outside your window—that busy international runway actually sits **four metres BELOW sea level** inside a centuries-old drained Haarlemmermeer lake bed!",
        },
        landscape: {
          expression: 'explaining',
          text: "And drive north across the 32-kilometre **Afsluitdijk** concrete wall completed in 1932: salt sea waves splash furiously on one side while calm freshwater birds glide cleanly inside Lake IJsselmeer on the other!",
        },
        climate: {
          expression: 'curious',
          text: "Down near Rotterdam, twin Eiffel-Tower-long floating storm gates (**Maeslantkering**) can swing shut automatically across the ship canal inside two hours whenever dangerous North Sea storms loom.",
        },
        landmarks: {
          expression: 'happy',
          text: "Up north on low Wadden Sea flats at low tide, hikers even wade carefully miles across bare seabed mud out toward barrier islands (*wadlopen*) before incoming tides flood!",
        },
        recap: {
          expression: 'proud',
          text: "Wait until Chapter 04—check the brand-new 20th-century province literally created from seabed AND Europe's bicycle revolution!",
        },
      },
    },
    didYouKnow: {
      intro:
        'Seabed-reclaimed provinces, staggering cycle-lane infrastructure, and ultra-productive indoor food farming complete the Netherlands.',
      items: [
        {
          category: 'Geography',
          title: 'Built an Entire New Twelfth Province (*Flevoland*) Out of Seabed',
          detail:
            'Following closure of the Afsluitdijk dam in 1932, Dutch engineers enclosed giant underwater sand regions, drained out water via colossal pump stations, and turned ~970 km² of fish seabed (**Flevopolder** — world’s largest artificial island!) into official 12th province **Flevoland** in **1986**.',
        },
        {
          category: 'Culture',
          title: 'Roughly 23 Million Bicycles Outnumber 17.9 Million Residents',
          detail:
            'Reimagined deliberately after deadly 1970s car-safety protests (*Stop de Kindermoord*), the Netherlands constructed ~35,000+ kilometres of dedicated segregated bikeways, heated bike bridges, and 12,000-spot underground station cycle parks in Utrecht!',
        },
        {
          category: 'Innovation',
          title: 'Tiny Area Yet World’s Second-Largest Agricultural Exporter by Value',
          detail:
            'Precision climate-controlled glasshouses around Westland and Wageningen agritech innovations generate immense year-round tomato, pepper, seed-potato, and flower exports using minimal water per kilogram.',
        },
      ],
      recap: [
        'Flevoland became the 12th Dutch province in 1986 atop drained Zuiderzee seabed.',
        'Around 23 million bicycles commute smoothly along dedicated segregated paths outnumbering residents.',
        'High-efficiency greenhouses make the compact Netherlands #2 globally in agricultural export value.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "A whole province born strictly in 1986 where fishing trawlers once sailed AND gigantic underwater train-station bicycle garages? Chapter 04 has both!",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Walking through Lelystad or Almere inside Flevoland today means strolling cleanly along modern avenues built literally on seabed—where farmers occasionally plow up centuries-old sunken merchant shipwrecks buried under former ocean silt!",
        },
        discoveriesB: {
          expression: 'happy',
          text: "Meanwhile right outside Utrecht Central railway station lies the world's largest multi-storey bicycle garage—packing spaces for **over 12,500 commuting bikes** underground!",
        },
        recap: {
          expression: 'proud',
          text: "Dank je wel! Netherlands is stamped in MY ATLAS! Time to cross the eastern border into central Europe's industrial powerhouse: Germany!",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Historic tricolour, below-sea-level Flevoland, and 23 million bikes—Netherlands is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Rijksoverheid — Vlag van Nederland (1937 Decree), Waterschappen & Deltawerken', publisher: 'Government of the Netherlands', url: 'https://www.government.nl', year: '2024' },
    { title: 'Wadden Sea, Seventeenth-Century Canal Ring of Amsterdam & Kinderdijk-Elshout', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org', year: '2024' },
    { title: 'Netherlands Statistics, Cycling & Demography', publisher: 'CBS Netherlands / World Bank', url: 'https://www.worldbank.org/en/country/netherlands', year: '2023' },
  ],
};
