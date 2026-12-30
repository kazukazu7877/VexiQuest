import type { CountryExpeditionDossier } from '../../types/expedition';
import { PORTUGAL_DOSSIER } from './europe/pt';
import { SPAIN_DOSSIER } from './europe/es';
import { IRELAND_DOSSIER } from './europe/ie';
import { NETHERLANDS_DOSSIER } from './europe/nl';
import { GERMANY_DOSSIER } from './europe/de';
import { AUSTRIA_DOSSIER } from './europe/at';
import { NORWAY_DOSSIER } from './europe/no';
import { SWEDEN_DOSSIER } from './europe/se';
import { FINLAND_DOSSIER } from './europe/fi';
import { POLAND_DOSSIER } from './europe/pl';
import { CZECH_REPUBLIC_DOSSIER } from './europe/cz';
import { CROATIA_DOSSIER } from './europe/hr';
import { ROMANIA_DOSSIER } from './europe/ro';
import { UKRAINE_DOSSIER } from './europe/ua';

import { ALBANIA_DOSSIER } from './europe/al';
import { ANDORRA_DOSSIER } from './europe/ad';
import { BELARUS_DOSSIER } from './europe/by';
import { BELGIUM_DOSSIER } from './europe/be';
import { BOSNIA_AND_HERZEGOVINA_DOSSIER } from './europe/ba';
import { BULGARIA_DOSSIER } from './europe/bg';
import { CYPRUS_DOSSIER } from './europe/cy';
import { DENMARK_DOSSIER } from './europe/dk';
import { ESTONIA_DOSSIER } from './europe/ee';
import { HUNGARY_DOSSIER } from './europe/hu';
import { LATVIA_DOSSIER } from './europe/lv';
import { LIECHTENSTEIN_DOSSIER } from './europe/li';
import { LITHUANIA_DOSSIER } from './europe/lt';
import { LUXEMBOURG_DOSSIER } from './europe/lu';
import { MALTA_DOSSIER } from './europe/mt';
import { MOLDOVA_DOSSIER } from './europe/md';
import { MONACO_DOSSIER } from './europe/mc';
import { MONTENEGRO_DOSSIER } from './europe/me';
import { NORTH_MACEDONIA_DOSSIER } from './europe/mk';
import { RUSSIA_DOSSIER } from './europe/ru';
import { SAN_MARINO_DOSSIER } from './europe/sm';
import { SERBIA_DOSSIER } from './europe/rs';
import { SLOVAKIA_DOSSIER } from './europe/sk';
import { SLOVENIA_DOSSIER } from './europe/si';
import { VATICAN_CITY_DOSSIER } from './europe/va';
export const EUROPE_DOSSIERS: Record<string, CountryExpeditionDossier> = {
  gb: {
    code: 'gb',
    coverageStatus: 'complete',
    chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
    partA: {
      introHook:
        'An island union off northwestern Europe comprising England, Scotland, Wales, and Northern Ireland, the United Kingdom helped shape modern parliamentary government and maritime navigation.',
      locationExplanation:
        'Surrounded by the North Atlantic Ocean, the North Sea, the English Channel, and the Irish Sea, the United Kingdom sits across the Great Britain landmass plus the northeastern corner of the island of Ireland.',
      nationalHighlight:
        'Every time you look at the Union Flag, you are actually looking at three historical crosses stacked geometrically onto a single cloth.',
      krisA1: {
        expression: 'curious',
        text: "Look closely at the diagonal white-and-red stripes on the UK's Union Jack—notice how the red diagonal lines aren't centred inside the white ones? There's a smart heraldic reason for that!",
      },
      krisA2: {
        expression: 'explaining',
        text: "On the map, Great Britain's indented Atlantic coast leaves nowhere in the country farther than about 115 kilometres from saltwater.",
      },
      krisA3: {
        expression: 'happy',
        text: "London anchors the Thames estuary in southeastern England. Ready to take the Union Flag apart layer by layer?",
      },
    },
    chapters: {
      flag: {
        intro:
          'Officially the Union Flag (familiarly the Union Jack), Britain’s banner layers three constituent patron-saint crosses into one unified emblem.',
        adoptedDate: '1 January 1801 (Act of Union 1800)',
        designerOrOrigin: 'Evolved from King James VI & I’s 1606 Union design, expanded in 1801 to include Ireland',
        overview:
          'A deep royal blue field displaying St George’s red cross (England) fimbriated in white, overlaid across the white saltire of St Andrew (Scotland) and counterchanged red saltire of St Patrick (Ireland).',
        symbolsAndColors: [
          {
            name: 'Cross of St George (Red Upright Cross)',
            hex: '#C8102E',
            proportionNote: 'Centred upright cross edged in white',
            officialMeaning:
              'Represents England (and historically also represented Wales under the Tudor Laws in Wales Acts).',
          },
          {
            name: 'Saltire of St Andrew (White Diagonal on Navy)',
            hex: '#012169',
            proportionNote: 'Royal blue field layered with white diagonal bands',
            officialMeaning:
              'Represents Scotland, whose white diagonal cross on blue forms the dark blue canvas of the Union Flag.',
          },
          {
            name: 'Saltire of St Patrick (Counterchanged Red Diagonal)',
            hex: '#C8102E',
            proportionNote: 'Asymmetric red diagonal stripes with narrow white borders',
            officialMeaning:
              'Added in 1801 upon union with Ireland, offset ("counterchanged") so Scotland’s white diagonal holds senior top position at the hoist rather than turning red-on-white into a mere outline.',
          },
        ],
        emblemNote:
          'Because the red diagonal stripes are pinwheeled asymmetrically, the flag actually has an official right-side-up: the broader white stripe must sit ABOVE the red diagonal on the flagpole side!',
        evolution: [
          {
            era: '1606–1800',
            title: 'King’s Colours (England + Scotland)',
            summary: 'Combined St George’s red cross directly atop St Andrew’s white saltire on blue.',
            colors: ['#012169', '#FFFFFF', '#C8102E'],
            layout: 'canton',
          },
          {
            era: '1801–Present',
            title: 'Modern Union Flag',
            summary: 'Integrated the counterchanged red saltire of St Patrick upon union with Great Britain and Ireland.',
            colors: ['#012169', '#C8102E', '#FFFFFF'],
            layout: 'emblem',
          },
        ],
        recap: [
          'Combines St George’s cross, St Andrew’s saltire, and St Patrick’s saltire.',
          'The flag has a strict upright orientation determined by the wider white stripe on the hoist upper half.',
          'Wales is not pictured separately because it was legally annexed into the Kingdom of England prior to 1606.',
        ],
        krisCommentary: {
          intro: {
            expression: 'excited',
            text: "Most people draw the UK flag completely symmetric—but heraldry rules say it isn't symmetric at all!",
          },
          anatomy: {
            expression: 'explaining',
            text: "Look at the top-left corner near the flagpole: white sits thick above red. Flip it upside down and it becomes subtle upside-down signalling.",
          },
          meanings: {
            expression: 'curious',
            text: "Wait—what about Wales? Because Wales was joined with the English Crown in the 1530s before Scotland unified in 1606, the Welsh Red Dragon wasn't added to the 1606 or 1801 layers.",
          },
          evolution: {
            expression: 'happy',
            text: "Offsetting Ireland's red saltire in 1801 prevented St Andrew's white cross from turning into plain fimbriation.",
          },
          recap: {
            expression: 'determined',
            text: "Now you'll spot an upside-down Union Flag immediately! Ready for Chapter 02?",
          },
        },
      },
      history: {
        intro:
          'From Roman Britannia and parliamentary charters to the steam-powered Industrial Revolution and modern devolution, British history reshaped global trade and politics.',
        ancientRoots:
          'Prehistoric builders raised timber circles and stone monuments including Stonehenge (c. 3000–2000 BCE) before Celtic-speaking Britons, Roman provinces (43–410 CE), Anglo-Saxon kingdoms, and Viking settlers layered languages and towns across the island.',
        milestones: [
          {
            period: '1066 & 1215',
            title: 'Norman Conquest & Magna Carta',
            summary:
              'William of Normandy’s 1066 victory linked England to continental Europe; in 1215, rebellious barons compelled King John to seal Magna Carta, anchoring the principle that even a monarch stood beneath the law.',
          },
          {
            period: '1707 & 1801',
            title: 'Acts of Union',
            summary:
              'England (including Wales) and Scotland united in 1707 as the Kingdom of Great Britain; the 1801 union formed the United Kingdom of Great Britain and Ireland (adjusted in 1922 after the Irish Free State separated).',
          },
          {
            period: 'c. 1760–1840',
            title: 'Cradle of the Industrial Revolution',
            summary:
              'Water frames, coal mining, James Watt’s improved steam engine, and the Stockton–Darlington railway transformed textiles, transport, and global manufacturing.',
          },
          {
            period: '20th Century–Present',
            title: 'Decolonisation, Welfare State & Devolution',
            summary:
              'Following two World Wars, the UK created the National Health Service (1948), oversaw empire independence across Asia and Africa, and devolved parliaments to Scotland, Wales, and Northern Ireland in 1998–1999.',
          },
        ],
        modernNation:
          'A constitutional monarchy with four constituent nations, the UK blends historic universities, biomedical research, financial services, and creative arts.',
        recap: [
          'Magna Carta (1215) established early legal limits on royal power.',
          'The Industrial Revolution began in Britain’s coalfields and textile valleys during the 18th century.',
          'Devolved legislatures opened in Scotland, Wales, and Northern Ireland in 1998–1999.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "Tracing how power moved from absolute kings to Parliament—and from waterwheels to steam locomotives—explains so much about modern Britain.",
          },
          roots: {
            expression: 'curious',
            text: "Think about how many layers sit in everyday English words too—Celtic rivers, Latin roads, Old English farm words, and Norman French legal terms.",
          },
          timeline: {
            expression: 'explaining',
            text: "Magna Carta didn't create democracy overnight—it mainly protected wealthy barons—but the precedent that rulers obey written law echoed worldwide.",
          },
          modern: {
            expression: 'happy',
            text: "And the 18th-century shift to coal and steam completely altered cities like Manchester, Birmingham, and Glasgow within two generations.",
          },
          recap: {
            expression: 'proud',
            text: "History chapter complete! Let's check Britain's rainy highlands, chalk cliffs, and tidal estuaries next.",
          },
        },
      },
      country: {
        intro:
          'Geographers split Great Britain loosely along the "Tees–Exe line": rugged ancient hills in the north and west, rolling sedimentary lowlands and chalk downs in the south and east.',
        landscapeOverview:
          'Northern Scotland rises into the glaciated Grampian Highlands and deep fault-line lochs, while England’s Pennines form a hilly spine flanked by lowland river plains watered by the Thames and Severn.',
        climateAndEcosystems:
          'Warm Atlantic Ocean currents (the North Atlantic Drift) keep Britain far milder than Labrador at identical latitudes, producing cool damp winters, temperate peatlands, broadleaf woodlands, and dramatic sea-bird cliffs.',
        features: [
          {
            name: 'Ben Nevis (Scottish Highlands)',
            category: 'Mountain',
            coords: [-5.0036, 56.7969],
            metric: '1,345 m',
            summary: 'Highest peak in the British Isles, carved by Ice Age glaciers in western Scotland.',
          },
          {
            name: 'River Thames',
            category: 'River',
            coords: [-0.1276, 51.5072],
            metric: '346 km',
            summary: 'Flows eastward from the Cotswolds through Oxford and London into the North Sea.',
          },
          {
            name: 'Lake District National Park',
            category: 'National Park',
            coords: [-3.0886, 54.4609],
            metric: 'UNESCO Cultural Landscape',
            summary: 'Glacial ribbon lakes and slate fells in northwestern England.',
          },
        ],
        majorCities: [
          { name: 'London', role: 'UK & England Capital', coords: [-0.1276, 51.5072] },
          { name: 'Edinburgh', role: 'Capital of Scotland', coords: [-3.1883, 55.9533] },
          { name: 'Cardiff', role: 'Capital of Wales', coords: [-3.1791, 51.4816] },
          { name: 'Belfast', role: 'Capital of Northern Ireland', coords: [-5.9301, 54.5973] },
        ],
        recap: [
          'Northwestern highlands hold Britain’s oldest hard rock; the southeast holds softer chalk and clay lowlands.',
          'Atlantic Ocean warmth gives the UK milder winters than comparable latitudes in Canada.',
          'London, Edinburgh, Cardiff, and Belfast serve as capitals of the UK and its devolved nations.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "Draw an imaginary line northeast from Exeter to Middlesbrough and you split the island in two geologies: rugged uplands above, gentle farmland below.",
          },
          landscape: {
            expression: 'curious',
            text: "Notice Edinburgh sits roughly as far north as Moscow—yet snow rarely shuts Scotland down all winter thanks to warm Gulf Stream ocean currents!",
          },
          climate: {
            expression: 'happy',
            text: "Chalk hills along the south coast create those bright white sea cliffs at Dover facing France across the narrow Channel.",
          },
          landmarks: {
            expression: 'explaining',
            text: "The Great Glen slices cleanly straight across Scotland along a prehistoric geological fault, linking Loch Ness and coastal sea lochs.",
          },
          recap: {
            expression: 'determined',
            text: "One more chapter left—Wait until you see the prime meridian and London Underground trivia!",
          },
        },
      },
      didYouKnow: {
        intro:
          'Science, transport, and global timekeeping all left concrete marks across British towns.',
        items: [
          {
            category: 'Geography',
            title: 'Zero Degrees Longitude at Greenwich',
            detail:
              'Selected at the 1884 International Meridian Conference, the Royal Observatory in Greenwich sets 0° longitude and remains the historical root of Coordinated Universal Time (UTC).',
          },
          {
            category: 'Innovation',
            title: 'World’s First Underground Railway (1863)',
            detail:
              'Opened in January 1863 between Paddington and Farringdon, London’s Metropolitan Railway launched the first urban passenger subway system—originally pulled by steam locomotives!',
          },
          {
            category: 'Architecture',
            title: 'Llanfairpwllgwyngyll Station Sign',
            detail:
              'A Welsh village on Anglesey bears an 58-letter railway station name coined in the 1860s as a publicity stunt to boast Britain’s longest station sign.',
          },
          {
            category: 'Nature',
            title: 'Ancient Rights of Way',
            detail:
              'Over 225,000 kilometres of legally mapped public footpaths weave across English and Welsh farms, meadows, and coastlines.',
          },
        ],
        recap: [
          'Greenwich Observatory defines the 0° Prime Meridian adopted internationally in 1884.',
          'London’s Metropolitan Railway opened the world’s first underground transit line in 1863.',
          'Public footpath networks preserve centuries-old rural walking routes.',
        ],
        krisCommentary: {
          intro: {
            expression: 'happy',
            text: "Ready for the last UK chapter? Wait until you picture steam trains underground!",
          },
          discoveriesA: {
            expression: 'surprised',
            text: "Coal-burning steam engines running inside tunnels in 1863—can you imagine the soot before electric Tube trains took over?!",
          },
          discoveriesB: {
            expression: 'excited',
            text: "And standing with one foot in the Western Hemisphere and one in the Eastern at Greenwich is a bucket-list geography moment.",
          },
          recap: {
            expression: 'proud',
            text: "Awesome work! Confirm below to stamp the United Kingdom in MY ATLAS.",
          },
        },
      },
    },
    krisCompletion: {
      expression: 'proud',
      text: "Three heraldic crosses, the Tees–Exe line, and Greenwich 0°—the United Kingdom is in your MY ATLAS!",
    },
    sources: [
      { title: 'Union Flag History & Protocol', publisher: 'Flag Institute / UK Parliament', url: 'https://www.parliament.uk', year: '2023' },
      { title: 'Royal Observatory Greenwich Prime Meridian', publisher: 'Royal Museums Greenwich', url: 'https://www.rmg.co.uk', year: '2024' },
      { title: 'United Kingdom Population & Area', publisher: 'Office for National Statistics / World Bank', url: 'https://www.ons.gov.uk', year: '2023' },
    ],
  },

  fr: {
    code: 'fr',
    coverageStatus: 'complete',
    chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
    partA: {
      introHook:
        'Shaped famously like a six-sided hexagon facing both the Atlantic Ocean and the Mediterranean Sea, France links northern European plains with Alpine peaks.',
      locationExplanation:
        'Located in Western Europe, metropolitan France borders Belgium, Luxembourg, Germany, Switzerland, Italy, Monaco, Spain, and Andorra, with overseas regions spanning South America and the Indian and Pacific Oceans.',
      nationalHighlight:
        'France’s 1794 Tricolore inspired more modern vertical and horizontal tricolour national flags worldwide than almost any other 18th-century banner.',
      krisA1: {
        expression: 'friendly',
        text: "France! Its blue, white, and red Tricolore looks classic today, yet back in 1794 it was revolutionary graphic design—no crowns, no eagles, just three bold colours.",
      },
      krisA2: {
        expression: 'explaining',
        text: "French schoolkids nickname mainland France 'L'Hexagone'—and on the map you can immediately see those three ocean/mountain coasts and three land sides!",
      },
      krisA3: {
        expression: 'happy',
        text: "Paris sits inside the winding Seine valley. Let's inspect how the Tricolore's subtle blue even shifted recently before we get into history.",
      },
    },
    chapters: {
      flag: {
        intro:
          'Officially the Drapeau tricolore, France’s three-band flag emerged from the 1789 French Revolution by combining Paris’s civic blue and red with traditional French white.',
        adoptedDate: '15 February 1794 (originally three stripes arranged 1790–1794)',
        designerOrOrigin: 'Painter Jacques-Louis David finalised the equal vertical stripe order in 1794',
        overview:
          'Three equal vertical stripes of dark blue (at the hoist), white, and red in 2:3 proportions.',
        symbolsAndColors: [
          {
            name: 'Blue (Bleu)',
            hex: '#002654',
            proportionNote: 'Left hoist vertical third',
            officialMeaning:
              'Paired with red, represents the traditional heraldic colours of Paris—worn as a cockade by the National Guard during the 1789 Revolution.',
            commonInterpretation:
              'Often associated alongside white and red with the national motto Liberté, Égalité, Fraternité, though historically the colours represent Paris and French unity.',
          },
          {
            name: 'White (Blanc)',
            hex: '#FFFFFF',
            proportionNote: 'Centre vertical third',
            officialMeaning:
              'Historically the colour of the French nation and Bourbon royal standard added between Parisian blue and red by Lafayette in 1789 to signify national reconciliation.',
          },
          {
            name: 'Red (Rouge)',
            hex: '#CE1126',
            proportionNote: 'Right fly vertical third',
            officialMeaning:
              'The second traditional colour of the city of Paris, paired historically with the Oriflamme banner of Saint Denis.',
          },
        ],
        emblemNote:
          'In 2020–2021, the French presidency quietly switched official Élysée flags back from bright European-blue (introduced in 1976 under Giscard d’Estaing) to the darker historic navy blue of 1794.',
        evolution: [
          {
            era: '1790–1794',
            title: 'Reversed Naval Tricolour',
            summary: 'During early revolutionary years, red stood beside the flagpole and blue at the outer edge.',
            colors: ['#CE1126', '#FFFFFF', '#002654'],
            layout: 'vertical',
          },
          {
            era: '1794–Present',
            title: 'Jacques-Louis David Tricolore',
            summary: 'Fixed blue at the hoist, white at centre, red at fly in clean vertical equality.',
            colors: ['#002654', '#FFFFFF', '#CE1126'],
            layout: 'vertical',
          },
        ],
        recap: [
          'Red and blue come from the historic civic colours of Paris; white represents France.',
          'Painter Jacques-Louis David arranged the current blue-white-red order in February 1794.',
          'In 2020 France quietly reverted official state flags to darker navy blue.',
        ],
        krisCommentary: {
          intro: {
            expression: 'curious',
            text: "Did you know France's iconic blue-white-red order was originally reversed—red-white-blue—until 1794?",
          },
          anatomy: {
            expression: 'explaining',
            text: "And watch closely if you compare French flags online: lighter cobalt blue came in during the 1970s to match EU blue, while darker navy blue returned at the Élysée Palace in 2020.",
          },
          meanings: {
            expression: 'happy',
            text: "Most people assume blue-white-red directly spells out 'Liberty, Equality, Fraternity'—but the actual origin story is Paris's city colours hugging traditional white!",
          },
          evolution: {
            expression: 'explaining',
            text: "Putting light white in the middle kept darker navy blue near the mast where it resists fading cleanly.",
          },
          recap: {
            expression: 'determined',
            text: "Ready for Chapter 02? From Lascaux caves to Enlightenment salons and modern France.",
          },
        },
      },
      history: {
        intro:
          'France’s past winds from Paleolithic painted caves and Roman Gaul through medieval cathedrals, absolute monarchy, the 1789 Revolution, and five republics.',
        ancientRoots:
          'Over 17,000 years ago, Upper Paleolithic artists painted vivid herds inside Lascaux Cave. Later Celtic Gaul flourished before Julius Caesar’s conquest integrated the region into Rome for five centuries, leaving behind aqueducts like the Pont du Gard and Romance-rooted French.',
        milestones: [
          {
            period: '800–1300s',
            title: 'Charlemagne & Capetian Kingdom',
            summary:
              'Frankish unification under Charlemagne gave way to the Kingdom of France, which built Gothic cathedrals (Chartres, Notre-Dame) and the University of Paris.',
          },
          {
            period: '1643–1789',
            title: 'Age of Louis XIV & Enlightenment',
            summary:
              'Louis XIV centralised court culture at Versailles while 18th-century thinkers—Voltaire, Montesquieu, Rousseau—debated separation of powers and citizens’ rights.',
            keyFigure: 'Montesquieu & Rousseau',
          },
          {
            period: '1789–1815',
            title: 'French Revolution & Napoleonic Code',
            summary:
              'The 1789 Declaration of the Rights of Man and of the Citizen abolished feudal privileges; Napoleon later codified the civil law framework still influential across Europe and Latin America.',
          },
          {
            period: '1945–Present',
            title: 'European Integration & Fifth Republic',
            summary:
              'After World War II, France co-founded the European Coal and Steel Community (precursor to the EU) and established the Fifth Republic in 1958 under Charles de Gaulle.',
            keyFigure: 'Charles de Gaulle',
          },
        ],
        modernNation:
          'Today a founding pillar of the European Union and UN Security Council permanent member, France leads Europe in nuclear clean electricity, aerospace, agriculture, and scientific research.',
        recap: [
          'Roman Gaul left lasting Latin language roots and infrastructure across France.',
          'The 1789 Revolution reshaped European law, citizenship, and the metric system.',
          'Since 1958 France has operated under the Fifth Republic constitution.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "One surprise in French history: the metric system—metres, grams, litres—was born right alongside the 1789 Revolution to end hundreds of mismatched feudal town weights!",
          },
          roots: {
            expression: 'curious',
            text: "You can still visit Roman theatres and bridges like Pont du Gard standing tall in southern Provence.",
          },
          timeline: {
            expression: 'explaining',
            text: "Notice how Napoleon's civil code outlived his empire—countries from Belgium to Brazil still study legal traditions shaped by 1804 French codification.",
          },
          modern: {
            expression: 'happy',
            text: "After centuries of European wars, France and Germany co-building the early European Union transformed Western Europe.",
          },
          recap: {
            expression: 'proud',
            text: "History logged! Let's check France's glaciers, rivers, and four maritime/mountain borders.",
          },
        },
      },
      country: {
        intro:
          'Mainland France spans wide western agricultural plains framed along the east and south by the Alps, Jura, Vosges, Massif Central, and Pyrenees.',
        landscapeOverview:
          'The fertile Paris Basin and Loire valley roll gently west toward Brittany and the Atlantic, while the volcanic Massif Central plateau and jagged Alpine ridges rise sharply toward Switzerland and Italy.',
        climateAndEcosystems:
          'Three distinct climates meet in one country: mild oceanic breezes in Brittany/Normandy, semi-continental winters inland toward Alsace, and sunny dry-summer Mediterranean scrub along Provence and Corsica.',
        features: [
          {
            name: 'Mont Blanc',
            category: 'Mountain',
            coords: [6.8652, 45.8326],
            metric: '4,807 m',
            summary: 'Highest mountain in Western Europe, rising on the French-Italian Alpine border.',
          },
          {
            name: 'Loire River Valley',
            category: 'River',
            coords: [0.6848, 47.3941],
            metric: '1,006 km',
            summary: 'France’s longest river, flowing from the Massif Central past Renaissance châteaux to the Atlantic.',
          },
          {
            name: 'Pyrenees Range',
            category: 'Mountain',
            coords: [-0.01, 42.7],
            metric: '430 km chain',
            summary: 'Natural mountain frontier separating the Iberian Peninsula from France between Bay of Biscay and Mediterranean.',
          },
        ],
        majorCities: [
          { name: 'Paris', role: 'National Capital', coords: [2.3522, 48.8566] },
          { name: 'Marseille', role: 'Mediterranean Port', coords: [5.3698, 43.2965] },
          { name: 'Lyon', role: 'Rhône–Saône Confluence', coords: [4.8357, 45.7640] },
        ],
        recap: [
          'Mont Blanc (4,807 m) in the French-Italian Alps is Western Europe’s tallest peak.',
          'The 1,006 km Loire is France’s longest river inside its borders.',
          'France transitions between Atlantic, continental, and Mediterranean climates.',
        ],
        krisCommentary: {
          intro: {
            expression: 'happy',
            text: "Because France touches both the cool Atlantic and warm Mediterranean, French farmers grow everything from Normandy apples and butter to Provençal olives.",
          },
          landscape: {
            expression: 'explaining',
            text: "Look at the southeast corner on the map: the Rhône Valley acts like a natural wind-and-rail corridor connecting northern Europe straight down to Marseille.",
          },
          climate: {
            expression: 'curious',
            text: "And the Massif Central right in southern-central France is packed with dormant volcanic cones—Puy de Dôme looks like green velvet mounds!",
          },
          landmarks: {
            expression: 'explaining',
            text: "Mont Blanc caps the Alps right where France meets Italy.",
          },
          recap: {
            expression: 'determined',
            text: "Last chapter on France coming up—shortest border trivia and 12 time zones!",
          },
        },
      },
      didYouKnow: {
        intro:
          'Overseas geography and quiet inventions give France unexpected global records.',
        items: [
          {
            category: 'Geography',
            title: 'Most Time Zones of Any Country',
            detail:
              'Counting its overseas departments and territories from French Polynesia to Réunion and French Guiana, the French Republic spans 12 time zones—more than Russia or the United States.',
          },
          {
            category: 'Geography',
            title: 'Longest Land Border Is in South America',
            detail:
              'Metropolitan France borders Belgium, Spain, and Italy, yet France’s single longest land border—730 kilometres—is actually shared between French Guiana and Brazil.',
          },
          {
            category: 'Innovation',
            title: 'Origin of the Metric System',
            detail:
              'Adopted by French scientists in the 1790s, the metre was originally defined as one ten-millionth of the distance from the North Pole to the Equator along the Paris meridian.',
          },
          {
            category: 'Culture',
            title: 'Most Visited Country Worldwide',
            detail:
              'According to UN Tourism (UNWTO) data, France regularly welcomes roughly 89–100 million international overnight visitors per year—ranking first globally.',
          },
        ],
        recap: [
          'Overseas territories give France 12 distinct time zones.',
          'France’s longest land border (730 km) is with Brazil via French Guiana.',
          'Revolutionary-era surveyors laid the foundation of the international metric system.',
        ],
        krisCommentary: {
          intro: {
            expression: 'excited',
            text: "Quiz question before you read this screen: what country shares France's longest land border? Spoiler—it's nowhere near Europe!",
          },
          discoveriesA: {
            expression: 'surprised',
            text: "Brazil! Because French Guiana on South America's northeast coast is legally part of France, Paris shares 730 km of Amazonian border with Brazil!",
          },
          discoveriesB: {
            expression: 'happy',
            text: "And surveying the Paris meridian arc to invent the metre took two astronomers seven years during the middle of a revolution.",
          },
          recap: {
            expression: 'proud',
            text: "Magnifique! Confirm below to lock in your France passport stamp.",
          },
        },
      },
    },
    krisCompletion: {
      expression: 'proud',
      text: "From the Tricolore's navy hue to French Guiana's border, France is officially in MY ATLAS!",
    },
    sources: [
      { title: 'The French Flag — Official Symbols', publisher: 'Élysée / Gouvernement.fr', url: 'https://www.elysee.fr', year: '2024' },
      { title: 'World Tourism Barometer', publisher: 'UN Tourism (UNWTO)', url: 'https://www.unwto.org', year: '2024' },
      { title: 'France Profile', publisher: 'INSEE / World Bank', url: 'https://www.insee.fr', year: '2023' },
    ],
  },

  it: {
    code: 'it',
    coverageStatus: 'complete',
    chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
    partA: {
      introHook:
        'A sunlit peninsula extending deep into the central Mediterranean, Italy bridges Alpine Europe and Mediterranean maritime trade.',
      locationExplanation:
        'Bordered by France, Switzerland, Austria, and Slovenia across the Alpine crest, Italy stretches down as a distinct boot-shaped peninsula alongside Sicily, Sardinia, and dozens of smaller islands—and completely encloses San Marino and Vatican City.',
      nationalHighlight:
        'Home to more UNESCO World Heritage Sites (60 as of 2024) than any other country on Earth.',
      krisA1: {
        expression: 'happy',
        text: "Italy! Look at those crisp emerald-green, white, and red stripes—adopted back in 1797 as one of Europe's earliest civic tricolours.",
      },
      krisA2: {
        expression: 'explaining',
        text: "On the map, notice how the Apennine mountains run straight down the spine of the 'boot' while two giant islands—Sicily and Sardinia—anchor the central Mediterranean.",
      },
      krisA3: {
        expression: 'curious',
        text: "Think about enclave geography too: Rome actually wraps completely around Vatican City, and Emilia-Romagna surrounds San Marino!",
      },
    },
    chapters: {
      flag: {
        intro:
          'Called Il Tricolore in Italian, the green, white, and red vertical banner first flew in northern Italy in January 1797 and returned as the Italian Republic’s banner in 1946.',
        adoptedDate: '1 January 1948 (Republic Constitution; first adopted 7 January 1797 in Reggio Emilia)',
        designerOrOrigin: 'Cispadane Republic civic flag inspired by Milanese militia green uniforms and French tricolour format',
        overview:
          'Three equal vertical stripes—green (hoist), white (centre), red (fly)—in 2:3 proportion.',
        symbolsAndColors: [
          {
            name: 'Green (Verde)',
            hex: '#009246',
            proportionNote: 'Left hoist third',
            officialMeaning:
              'Legally protected by the Italian Constitution (Article 12) without binding statutory allegory; historically traces to green uniforms of Milan’s Civic Guard in 1796.',
            commonInterpretation:
              'Widely interpreted by citizens as Italy’s plains and hills, or hope.',
          },
          {
            name: 'White (Bianco)',
            hex: '#FFFFFF',
            proportionNote: 'Centre third',
            officialMeaning:
              'Originates from civic banners and Milan’s historic white-and-red coat of arms paired with green.',
            commonInterpretation:
              'Frequently linked poetically to Alpine snows or faith.',
          },
          {
            name: 'Red (Rosso)',
            hex: '#CE2B37',
            proportionNote: 'Right fly third',
            officialMeaning:
              'Derived from Milan’s civic coat of arms and revolutionary republican banners.',
            commonInterpretation:
              'Commonly interpreted as sacrifice during Italy’s 19th-century unification (Risorgimento).',
          },
        ],
        evolution: [
          {
            era: '1861–1946',
            title: 'Kingdom of Italy (Savoy Shield)',
            summary: 'Displayed the royal blue-bordered House of Savoy cross shield at the centre of the white stripe.',
            colors: ['#009246', '#FFFFFF', '#CE2B37'],
            layout: 'emblem',
          },
          {
            era: '1946–Present',
            title: 'Italian Republic Tricolore',
            summary: 'Removed the royal Savoy crest following the June 1946 republican referendum.',
            colors: ['#009246', '#FFFFFF', '#CE2B37'],
            layout: 'vertical',
          },
        ],
        recap: [
          'Italy’s tricolour dates back to January 1797 in Reggio Emilia and celebrates Flag Day each 7 January.',
          'The Italian Constitution does not assign official symbolic meanings to the three colours; green-white-red stemmed from Milanese civic uniforms and heraldry.',
          'The royal Savoy shield was removed after the 1946 vote establishing the Republic.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "People often recite the poetic story about Alpine snow and tomato/basil colours—but the real historical trail leads right back to Milan's 1796 uniforms!",
          },
          anatomy: {
            expression: 'curious',
            text: "Compare 1861 to today: for eighty-five years, a crowned blue cross shield sat right inside the white band before Italy became a republic in 1946.",
          },
          meanings: {
            expression: 'happy',
            text: "Italy even holds an official Festa del Tricolore every 7 January in Reggio Emilia where it first flew in 1797.",
          },
          evolution: {
            expression: 'explaining',
            text: "Keeping official and popular interpretations separate helps us see how civic colours evolve new meanings over centuries.",
          },
          recap: {
            expression: 'determined',
            text: "Flag inspected cleanly! Let's step through Roman roads, Renaissance workshops, and the 1861 Risorgimento.",
          },
        },
      },
      history: {
        intro:
          'Italy stood at the centre of Mediterranean antiquity, medieval maritime banking, the European Renaissance, and nineteenth-century national unification.',
        ancientRoots:
          'Before Rome’s expansion, Etruscan cities in Tuscany and Greek colonies across southern Italy (Magna Graecia) built ports, aqueducts, and alphabet traditions across the peninsula.',
        milestones: [
          {
            period: '509 BCE–476 CE',
            title: 'Roman Republic & Roman Empire',
            summary:
              'From a Tiber river town, Rome united the Mediterranean basin, codifying civil law, paved road networks, arched concrete domes like the Pantheon, and Latin script.',
          },
          {
            period: '14th–16th Century',
            title: 'Maritime Republics & The Renaissance',
            summary:
              'Independent city-states—Florence, Venice, Genoa—pioneered double-entry bookkeeping and spurred artistic/scientific breakthroughs under figures from Leonardo da Vinci to Galileo Galilei.',
            keyFigure: 'Leonardo da Vinci & Galileo Galilei',
          },
          {
            period: '1861–1871',
            title: 'Il Risorgimento (Unification)',
            summary:
              'Disparate kingdoms and duchies unified under King Victor Emmanuel II, Camillo Cavour, and Giuseppe Garibaldi into the Kingdom of Italy in 1861 (with Rome becoming capital in 1871).',
            keyFigure: 'Giuseppe Garibaldi',
          },
          {
            period: '1946–Present',
            title: 'Italian Republic & European Founding',
            summary:
              'Rebuilt after World War II as a parliamentary republic, Italy signed the 1957 Treaties of Rome founding the European Economic Community.',
          },
        ],
        modernNation:
          'Modern Italy is a G7 parliamentary republic celebrated globally for industrial design, precision machinery, pharmaceuticals, agriculture, and cultural preservation.',
        recap: [
          'Roman engineering and civil law laid enduring foundations across Europe.',
          'City-states like Florence and Venice drove the Renaissance and early banking.',
          'Italy did not unify into one modern nation-state until 1861.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "It's easy to assume Italy was always one country because of Rome—yet after Rome fell, the peninsula spent over 1,300 years divided into rival city-states and kingdoms!",
          },
          roots: {
            expression: 'curious',
            text: "Even Italian cuisine varies hugely north-to-south partly because Piedmont, Venice, Florence, Naples, and Sicily traded with totally different neighbours for centuries.",
          },
          timeline: {
            expression: 'surprised',
            text: "Modern Italy unified in 1861—that's nearly a century AFTER the United States declared independence!",
          },
          modern: {
            expression: 'happy',
            text: "And signing the 1957 Treaties of Rome in the Capitoline Hill halls helped launch the modern European Union.",
          },
          recap: {
            expression: 'proud',
            text: "History chapter complete! Let's look at volcanoes, Alpine valleys, and the Po basin.",
          },
        },
      },
      country: {
        intro:
          'Tectonic collision between the African and Eurasian plates pushes Italy’s northern Alps skyward while keeping volcanic activity alive down south.',
        landscapeOverview:
          'Only about one-fifth of Italy is flat plain—chiefly the fertile Po River Valley in the north flanked by the Alps—while the Apennine limestone range forms the rocky spine down to Calabria and Sicily.',
        climateAndEcosystems:
          'Northern Alpine valleys see snowy winters and continental summers along the Po plain, shifting south to warm Mediterranean olive groves, cypress hills, and dry volcanic slopes in Sicily and Sardinia.',
        features: [
          {
            name: 'Mount Etna',
            category: 'Mountain',
            coords: [14.9934, 37.7510],
            metric: '~3,357 m (active stratovolcano)',
            summary: 'Europe’s tallest and most active volcano overlooking eastern Sicily and the Ionian Sea.',
          },
          {
            name: 'Po River Basin',
            category: 'River',
            coords: [11.6, 44.9],
            metric: '652 km',
            summary: 'Italy’s longest river, crossing Turin and Lombardy into an Adriatic delta.',
          },
          {
            name: 'The Dolomites',
            category: 'Mountain',
            coords: [11.85, 46.55],
            metric: 'UNESCO World Heritage',
            summary: 'Pale carbonate limestone peaks in northeastern Italy famous for pink alpine dusk light.',
          },
        ],
        majorCities: [
          { name: 'Rome', role: 'National Capital', coords: [12.4964, 41.9028] },
          { name: 'Milan', role: 'Lombardy Economic Hub', coords: [9.1900, 45.4642] },
          { name: 'Naples', role: 'Bay of Naples Port', coords: [14.2681, 40.8518] },
          { name: 'Venice', role: 'Adriatic Lagoon City', coords: [12.3155, 45.4408] },
        ],
        recap: [
          'Only ~23% of Italy is flat plains; the Po Valley anchors northern agriculture and industry.',
          'Active Mediterranean volcanism powers Mount Etna, Stromboli, and Vesuvius.',
          'The Apennines form a continuous mountainous backbone down the peninsula.',
        ],
        krisCommentary: {
          intro: {
            expression: 'excited',
            text: "Look at Italy as a tectonic sandbox: the Alps crushed upward in the north, the Apennines bent down the middle, and volcanoes glow down south!",
          },
          landscape: {
            expression: 'explaining',
            text: "That flat northern bowl—the Po Valley—is why Milan and Turin grew into dense industrial hubs compared with mountainous central valleys.",
          },
          climate: {
            expression: 'happy',
            text: "In the Dolomites, ancient coral-reef rock reacts to low sunset light by glowing warm pink—locals call it 'enrosadira.'",
          },
          landmarks: {
            expression: 'surprised',
            text: "Mount Etna still puffs steam visibly from Catania streets on clear days!",
          },
          recap: {
            expression: 'determined',
            text: "One final Italy stop—two microstates inside one peninsula, plus the world's oldest university!",
          },
        },
      },
      didYouKnow: {
        intro:
          'Italy preserves remarkable superlatives in higher education, micro-geography, and heritage conservation.',
        items: [
          {
            category: 'Culture',
            title: 'World’s Oldest Continuously Operating University',
            detail:
              'Founded in 1088 in northern Italy, the University of Bologna gave the world the very word "universitas" and remains active more than nine centuries later.',
          },
          {
            category: 'Geography',
            title: 'Only Nation Surrounding Two Sovereign Countries',
            detail:
              'Italy is the only country in the world to completely enclose two independent sovereign states inside its borders: Vatican City in Rome and San Marino in the northern Apennines.',
          },
          {
            category: 'Architecture',
            title: 'Highest Number of UNESCO Sites',
            detail:
              'With 60 inscribed properties (as of 2024)—from Pompeii and the Venetian Lagoon to Pompeii’s archaeological streets and Via Appia—Italy leads every nation in UNESCO listings.',
          },
          {
            category: 'Food',
            title: 'Musical Tempo Terms Come from Italian',
            detail:
              'Because Renaissance and Baroque composers printed scores across Italy, Italian words like piano ("soft"), allegro ("cheerful"), and tempo became universal musical notation.',
          },
        ],
        recap: [
          'Founded in 1088, the University of Bologna is Europe’s oldest continuously running university.',
          'Vatican City and San Marino are both enclaved entirely within Italy.',
          'Italian leads the world with 60 UNESCO World Heritage properties (2024).',
        ],
        krisCommentary: {
          intro: {
            expression: 'curious',
            text: "Every time a musician reads 'crescendo' or 'allegro', they're speaking 17th-century Italian without even realising it!",
          },
          discoveriesA: {
            expression: 'surprised',
            text: "Students were attending classes in Bologna way back in 1088—almost a thousand years of lecture halls!",
          },
          discoveriesB: {
            expression: 'happy',
            text: "And enclosing two sovereign countries inside one peninsula makes central Italy a mapmaker's dream.",
          },
          recap: {
            expression: 'proud',
            text: "Italy dossier complete! Confirm below to claim your MY ATLAS stamp.",
          },
        },
      },
    },
    krisCompletion: {
      expression: 'proud',
      text: "Il Tricolore, Mount Etna, and Bologna 1088—Italy has officially earned its spot in MY ATLAS!",
    },
    sources: [
      { title: 'Constitution of the Italian Republic (Art. 12)', publisher: 'Presidenza della Repubblica', url: 'https://www.quirinale.it', year: '2024' },
      { title: 'UNESCO World Heritage List — Italy', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org', year: '2024' },
      { title: 'Italy Profile', publisher: 'ISTAT / World Bank', url: 'https://data.worldbank.org', year: '2023' },
    ],
  },

  gr: {
    code: 'gr',
    coverageStatus: 'complete',
    chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
    partA: {
      introHook:
        'A mountainous Balkan peninsula fanning out across thousands of Aegean and Ionian islands, Greece sits at the crossroads of Europe, Western Asia, and North Africa.',
      locationExplanation:
        'Occupying the southern tip of the Balkan Peninsula in Southern Europe, Greece shares northern land borders with Albania, North Macedonia, Bulgaria, and Turkey, surrounded by three arms of the Mediterranean: the Aegean, Ionian, and Cretan Seas.',
      nationalHighlight:
        'Roughly four-fifths mountainous mainland plus around 6,000 islands and islets shape one of Europe’s longest coastlines (~13,676 km).',
      krisA1: {
        expression: 'happy',
        text: "Greece! Count those blue and white stripes—five blue, four white, nine total. Every detail ties neatly back to the Greek War of Independence.",
      },
      krisA2: {
        expression: 'explaining',
        text: "Look at the archipelago across the Aegean Sea—islands sit so close together that ancient sailors could practically island-hop from Athens to Asia Minor in clear sight of land.",
      },
      krisA3: {
        expression: 'curious',
        text: "Athens rests in the Attica basin sheltered between hills and Piraeus harbour. Ready to inspect the nine-stripe banner?",
      },
    },
    chapters: {
      flag: {
        intro:
          'Known in Greece as the Galanolefki ("sky-blue and white"), the nine-striped maritime banner became Greece’s sole official national flag in 1978.',
        adoptedDate: '22 December 1978 (originally flown 1822 as naval/maritime ensign)',
        designerOrOrigin: 'Adopted at the First National Assembly at Epidaurus in 1822 during the Greek War of Independence',
        overview:
          'Nine alternating horizontal stripes of blue and white in 2:3 ratio, with a white Greek cross inside a blue upper-hoist canton.',
        symbolsAndColors: [
          {
            name: 'Nine Blue & White Stripes',
            hex: '#0D5EAF',
            proportionNote: 'Five blue and four white alternating horizontal stripes',
            officialMeaning:
              'Commonly linked officially and in Greek civic tradition to the nine syllables of the 1821 revolutionary motto "Eleftheria i Thanatos" ("Freedom or Death"—five syllables in blue, four in white), or the nine Muses.',
            commonInterpretation:
              'Also visually associated by many Greeks with waves of the Aegean Sea under bright coastal skies.',
          },
          {
            name: 'White Cross Canton',
            hex: '#FFFFFF',
            proportionNote: 'Equal-armed Greek cross in upper hoist quarter',
            officialMeaning:
              'Signifies Eastern Orthodox Christianity and the devotion of the Greek people during the 1821 independence struggle.',
          },
        ],
        evolution: [
          {
            era: '1822–1978',
            title: 'Original Land Flag (Plain White Cross on Blue)',
            summary: 'For over a century Greece used a plain white cross on blue for domestic land buildings and the striped banner at sea.',
            colors: ['#0D5EAF', '#FFFFFF'],
            layout: 'emblem',
          },
          {
            era: '1978–Present',
            title: 'Unified Nine-Stripe National Flag',
            summary: 'Made the maritime nine-stripe design the single official banner on both land and sea.',
            colors: ['#0D5EAF', '#FFFFFF', '#0D5EAF'],
            layout: 'horizontal',
          },
        ],
        recap: [
          'Nine alternating stripes match the nine syllables of "Freedom or Death" (Eleftheria i Thanatos).',
          'For over a century Greece distinguished land flags (simple cross) from maritime flags (nine stripes).',
          'The unified striped design became sole national flag in 1978.',
        ],
        krisCommentary: {
          intro: {
            expression: 'curious',
            text: "Count out the syllables in 'E-lef-the-ri-a i Tha-na-tos'—five plus four equals nine! That's why there are five blue stripes and four white ones.",
          },
          anatomy: {
            expression: 'explaining',
            text: "Notice how the white cross fills the height of the top five stripes cleanly so the proportions stay locked in at 2:3.",
          },
          meanings: {
            expression: 'happy',
            text: "Sea and sky interpretations are super popular too—and honestly, step onto an Aegean ferry once and you'll see why those exact blues fit.",
          },
          evolution: {
            expression: 'explaining',
            text: "Until 1978, you'd have seen the simple white cross on blue flying over schools and town halls while ships flew the nine stripes.",
          },
          recap: {
            expression: 'determined',
            text: "Confirm below when ready to explore Athens, maritime trade, and modern Greece!",
          },
        },
      },
      history: {
        intro:
          'Ancient Aegean city-states, Hellenistic scholarship, the Eastern Roman (Byzantine) Empire, Ottoman centuries, and the 1821 revolution weave a multi-layered story.',
        ancientRoots:
          'Bronze Age Minoans on Crete (c. 2700–1450 BCE) and Mycenaeans on the mainland built palace archives in early Greek Linear B script before Classical poleis (Athens, Sparta, Corinth) pioneered drama, geometry, philosophy, and direct citizen assemblies in the 5th–4th centuries BCE.',
        milestones: [
          {
            period: '508 BCE & 330s BCE',
            title: 'Athenian Democracy & Hellenistic World',
            summary:
              'Cleisthenes’ reforms seeded citizen democracy in Athens; later Alexander the Great carried Greek scholarship and koine Greek language across the Eastern Mediterranean.',
          },
          {
            period: '330–1453 CE',
            title: 'Byzantine (Eastern Roman) Millennium',
            summary:
              'With its heart in Greek-speaking Constantinople and Thessaloniki, Byzantium preserved classical manuscripts and shaped Orthodox architecture and mosaics for over a thousand years.',
          },
          {
            period: '1821–1830',
            title: 'Greek War of Independence',
            summary:
              'After nearly four centuries under Ottoman rule, the 1821 uprising secured internationally recognised independence as the modern Kingdom of Greece in 1830.',
          },
          {
            period: '1974–Present',
            title: 'Third Hellenic Republic & EU Membership',
            summary:
              'Restoring democracy after a 1967–1974 military junta, Greece joined the European Communities in 1981 and adopted the euro in 2001.',
          },
        ],
        modernNation:
          'Modern Greece thrives as a parliamentary republic centred on global merchant shipping—still one of the largest fleets worldwide—alongside Mediterranean agriculture and heritage tourism.',
        recap: [
          'Linear B tablets prove Greek has a documented written history spanning over 3,400 years.',
          'Classical Athens and Hellenistic cities laid lasting foundations in geometry, theatre, and philosophy.',
          'Modern Greece won independence in 1821–1830 and restored democratic republican rule in 1974.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "Modern words like 'geometry', 'democracy', 'history', and 'theatre' all travelled straight out of ancient Greek city-states.",
          },
          roots: {
            expression: 'curious',
            text: "Deciphering Mycenaean Linear B clay tablets in the 1950s proved people were writing an early form of Greek well back in 1400 BCE!",
          },
          timeline: {
            expression: 'explaining',
            text: "It's easy to jump straight from ancient Athens to modern Greece and skip a whole thousand years of Byzantine art and scholarship in between—yet both shaped modern Greek identity.",
          },
          modern: {
            expression: 'happy',
            text: "And Greek merchant ships today still carry a massive share of global ocean cargo, continuing a seafaring habit over three millennia old.",
          },
          recap: {
            expression: 'proud',
            text: "History reviewed! Next let's inspect Olympus, Meteora, and those 13,000+ kilometres of coast.",
          },
        },
      },
      country: {
        intro:
          'Limestone mountains plunge straight into crystal basins, isolating fertile valleys and thousands of sunny islands.',
        landscapeOverview:
          'About 80% of Greece is hilly or mountainous, dominated by the Pindus range descending from northern Macedonia toward the Peloponnese. Over 6,000 islands dot surrounding seas, though only ~227 are inhabited.',
        climateAndEcosystems:
          'Mediterranean summers bring dry sunshine moderated by cooling Meltemi sea breezes, paired with mild wet winters inland and crisp alpine snows atop Mount Olympus and Parnassus.',
        features: [
          {
            name: 'Mount Olympus (Mytikas)',
            category: 'Mountain',
            coords: [22.3586, 40.0856],
            metric: '2,917 m',
            summary: 'Greece’s highest peak, towering almost straight above the Aegean coastline near Thessaloniki.',
          },
          {
            name: 'Crete',
            category: 'Island',
            coords: [24.8, 35.24],
            metric: '8,336 km²',
            summary: 'Greece’s largest and most populous island, closing the southern edge of the Aegean Sea.',
          },
          {
            name: 'Meteora Rock Monasteries',
            category: 'Landmark',
            coords: [21.6306, 39.7217],
            metric: 'UNESCO World Heritage',
            summary: 'Sandstone pillars rising abruptly above the Thessalian plain crowned by 14th-century monasteries.',
          },
        ],
        majorCities: [
          { name: 'Athens', role: 'National Capital', coords: [23.7275, 37.9838] },
          { name: 'Thessaloniki', role: 'Northern Aegean Port', coords: [22.9444, 40.6401] },
          { name: 'Heraklion', role: 'Crete Regional Capital', coords: [25.1442, 35.3387] },
        ],
        recap: [
          'Greece is ~80% mountainous, including the central Pindus range.',
          'Out of roughly 6,000 islands and islets, only around 227 are permanently inhabited.',
          'Coastlines total nearly 13,676 kilometres—among the longest in Europe.',
        ],
        krisCommentary: {
          intro: {
            expression: 'excited',
            text: "Look closely at the Peloponnese in southern Greece—a narrow 6-kilometre strip called the Isthmus of Corinth is all that kept it from being an island!",
          },
          landscape: {
            expression: 'explaining',
            text: "Because steep mountains cut mainland valleys apart in ancient times, travel by boat across the Aegean was often way faster than hauling carts overland.",
          },
          climate: {
            expression: 'happy',
            text: "Even Mount Olympus gets genuine winter blizzards at nearly 3,000 metres, even though olive trees grow right at its coastal foothills!",
          },
          landmarks: {
            expression: 'surprised',
            text: "And the Corinthians dug a steep vertical-walled canal right through that 6 km neck in 1893 so ships could shortcut between seas.",
          },
          recap: {
            expression: 'determined',
            text: "Last chapter on Greece ahead: ancient computers, marathon distance, and olive trees!",
          },
        },
      },
      didYouKnow: {
        intro:
          'Archaeology, sports origins, and island biodiversity offer crisp verifiable surprises in Greece.',
        items: [
          {
            category: 'Innovation',
            title: 'The Antikythera Mechanism (~100 BCE)',
            detail:
              'Recovered from a Greek shipwreck in 1901, this bronze geared box predicted solar eclipses, moon phases, and four-year Olympic cycles—earning recognition as the earliest known analogue mechanical calculator.',
          },
          {
            category: 'Tradition',
            title: 'Where the Word "Marathon" Comes From',
            detail:
              'Modern 42.195 km marathons trace back to the ancient legend of courier Pheidippides running from the Plain of Marathon to Athens in 490 BCE.',
          },
          {
            category: 'Geography',
            title: 'No Point Further Than 137 km from the Sea',
            detail:
              'Deeply indented gulfs and peninsulas mean every inland town in Greece lies within roughly 137 kilometres of saltwater.',
          },
          {
            category: 'Nature',
            title: 'Ancient Living Olive Trees',
            detail:
              'In villages such as Ano Vouves on Crete, gnarled olive trees still producing olives today are estimated by forestry researchers to be more than 2,000–3,000 years old.',
          },
        ],
        recap: [
          'The ~100 BCE Antikythera Mechanism calculated celestial cycles using precision bronze gears.',
          'The Olympic Games and marathon heritage trace directly to ancient Greek festivals and history.',
          'Some Cretan olive trees still yield fruit after more than two millennia.',
        ],
        krisCommentary: {
          intro: {
            expression: 'excited',
            text: "Wait until you read about the Antikythera Mechanism—it blows people's minds!",
          },
          discoveriesA: {
            expression: 'surprised',
            text: "Over 30 interlocking bronze gears dating to around 100 BCE calculating eclipses and Olympic calendars—precision gearwork like that didn't reappear in Europe for over a thousand years!",
          },
          discoveriesB: {
            expression: 'happy',
            text: "And ancient olive trees on Crete still dropping fresh olives every autumn? Living continuity right there.",
          },
          recap: {
            expression: 'proud',
            text: "Awesome work through Greece! Confirm to earn your MY ATLAS stamp.",
          },
        },
      },
    },
    krisCompletion: {
      expression: 'proud',
      text: "Nine-stripe Galanolefki, Mount Olympus, and the Antikythera gears—Greece is stamped in MY ATLAS!",
    },
    sources: [
      { title: 'Acropolis & Meteora World Heritage Profiles', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org', year: '2024' },
      { title: 'Antikythera Mechanism Research', publisher: 'National Archaeological Museum of Athens', url: 'https://www.namuseum.gr', year: '2023' },
      { title: 'Greece Statistical Facts', publisher: 'Hellenic Statistical Authority / World Bank', url: 'https://www.statistics.gr', year: '2023' },
    ],
  },

  is: {
    code: 'is',
    coverageStatus: 'complete',
    chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
    partA: {
      introHook:
        'A young volcanic island straddling two separating Earth crust plates near the Arctic Circle, Iceland runs almost entirely on geothermal heat and glacial waterfalls.',
      locationExplanation:
        'Situated in the North Atlantic between Greenland and Norway, Iceland sits directly astride the Mid-Atlantic Ridge—making it one of the few places where a diverging mid-ocean tectonic plate boundary rises cleanly above sea level.',
      nationalHighlight:
        'With fewer than 400,000 residents on a landmass the size of Kentucky, Iceland boasts the world’s northernmost national capital city (Reykjavik).',
      krisA1: {
        expression: 'excited',
        text: "Iceland! Look at that classic Nordic cross—the bright blue, white, and red fire-and-ice palette represents volcanic glow set inside glacial ice and Atlantic ocean!",
      },
      krisA2: {
        expression: 'explaining',
        text: "Look up in the North Atlantic: Reykjavik sits at 64° North latitude, practically kissing the Arctic Circle.",
      },
      krisA3: {
        expression: 'curious',
        text: "Yet less than four hundred thousand people call this huge volcanic island home—mostly clustered along coastal fjords in the southwest.",
      },
    },
    chapters: {
      flag: {
        intro:
          'Iceland’s flag uses the classic Scandinavian cross format while inverting Norway’s colours to mirror the island’s icy blues and volcanic red.',
        adoptedDate: '19 June 1915 (declared official state flag on independence, 17 June 1944)',
        designerOrOrigin: 'Adapted from a 1913 proposal by Einar Benediktsson and Matthías Þórðarson',
        overview:
          'A deep sky-blue field charged with a fimbriated red Nordic cross outlined in white, ratios 18:25.',
        symbolsAndColors: [
          {
            name: 'Blue Field',
            hex: '#02529C',
            proportionNote: 'Main background',
            officialMeaning:
              'Follows traditional Nordic heraldry while widely linked in Icelandic civic symbolism to the Atlantic Ocean and mountain horizon.',
          },
          {
            name: 'White Nordic Cross',
            hex: '#FFFFFF',
            proportionNote: 'Off-centre horizontal cross outline',
            officialMeaning:
              'Connects Iceland visually to sibling Nordic nations (Denmark, Sweden, Norway, Finland); commonly represents glaciers and winter snowfields.',
          },
          {
            name: 'Red Inner Cross',
            hex: '#DC1E35',
            proportionNote: 'Centred crimson bar inside white',
            officialMeaning:
              'Matches Danish/Norwegian heritage roots while widely understood as representing Iceland’s geothermal heat and volcanic fire.',
          },
        ],
        evolution: [
          {
            era: 'Pre-1915',
            title: 'Hvítbláinn (White-and-Blue Unofficial Banner)',
            summary: 'An early 1897 independence design featured only a white cross on blue—rejected for looking too close to Greece’s land flag.',
            colors: ['#02529C', '#FFFFFF'],
            layout: 'emblem',
          },
          {
            era: '1915–Present',
            title: 'Modern Blue-White-Red Cross',
            summary: 'Added the central red cross inside white to distinguish Iceland cleanly at sea.',
            colors: ['#02529C', '#FFFFFF', '#DC1E35'],
            layout: 'emblem',
          },
        ],
        recap: [
          'Uses the off-centre Nordic cross shared across Scandinavia.',
          'Early white-on-blue drafts looked too similar to Greece’s flag, prompting addition of the red inner cross in 1915.',
          'Popular symbolism connects the colours directly to ocean blue, glacial white, and volcanic fire.',
        ],
        krisCommentary: {
          intro: {
            expression: 'curious',
            text: "Notice how all five Nordic countries share that same off-centre cross? Placing the intersection closer to the flagpole makes it flutter symmetrically in Atlantic winds.",
          },
          anatomy: {
            expression: 'explaining',
            text: "An early white-cross-on-blue version had to be scrapped because ships confused it at a distance with the pre-1978 Greek flag!",
          },
          meanings: {
            expression: 'happy',
            text: "Ocean blue, glacier white, volcanic red—hard to invent a truer colour summary for Iceland.",
          },
          evolution: {
            expression: 'explaining',
            text: "Since 1915 the design has stayed rock-steady through republic founding in 1944.",
          },
          recap: {
            expression: 'determined',
            text: "Ready for Norse sagas, the 930 CE parliament at Þingvellir, and full independence in 1944?",
          },
        },
      },
      history: {
        intro:
          'First permanently settled around 874 CE by Norse seafarers and Celtic companions, Iceland forged medieval parliamentary assemblies before emerging in 1944 as a modern Nordic republic.',
        ancientRoots:
          'Wait for the date: Iceland has no indigenous pre-Norse population; Norse navigator Ingólfr Arnarson settled Reykjavik around 874 CE, followed by settlers arriving in open wooden longships bringing Old Norse poetry and Irish/Scottish farm families.',
        milestones: [
          {
            period: '930 CE',
            title: 'Founding of the Alþingi at Þingvellir',
            summary:
              'Chieftains and farmers established the annual outdoor national assembly (Althing) beside the rift canyon at Þingvellir—one of the world’s earliest surviving parliamentary institutions.',
          },
          {
            period: '12th–13th Century',
            title: 'Age of the Icelandic Sagas',
            summary:
              'Medieval scribes recorded prose histories (Íslendingasögur) and Eddic myths on calfskin vellum—preserving Nordic heritage in remarkably conservative Icelandic language.',
          },
          {
            period: '1262–1918',
            title: 'Norwegian & Danish Crown Era',
            summary:
              'After internal clan strife, Iceland pledged allegiance to Norway (1262) and later passed with Norway under Danish rule—enduring severe volcanic ash famines such as Laki’s 1783 eruption.',
          },
          {
            period: '1944–Present',
            title: 'Independent Republic of Iceland',
            summary:
              'Voters overwhelmingly approved establishing the Republic of Iceland on 17 June 1944, building a prosperous welfare democracy powered by marine fisheries and renewable hydro/geothermal energy.',
          },
        ],
        modernNation:
          'Today Iceland boasts high literacy, gender equality indices, clean geothermal infrastructure, and vibrant coastal communities.',
        recap: [
          'Permanent Norse/Celtic settlement began around 874 CE.',
          'The Alþingi national assembly convened outdoors at Þingvellir starting in 930 CE.',
          'Iceland became an independent republic on 17 June 1944.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "Unlike almost anywhere else in Europe, we know roughly the exact generation humans first built permanent homesteads in Iceland—around 874 CE!",
          },
          roots: {
            expression: 'surprised',
            text: "And because the island stayed linguistically isolated, modern Icelandic schoolchildren can still read 13th-century Viking sagas without needing a total translation!",
          },
          timeline: {
            expression: 'curious',
            text: "Picture meeting outdoors every June in 930 CE inside a volcanic rift canyon at Þingvellir to debate laws and settle disputes—what an extraordinary assembly site.",
          },
          modern: {
            expression: 'happy',
            text: "From tough fishing villages to almost 100% renewable power today, Iceland used geology to its advantage.",
          },
          recap: {
            expression: 'proud',
            text: "History checked off! Next: let's watch tectonic plates pull Iceland apart in real time.",
          },
        },
      },
      country: {
        intro:
          'Active rift volcanoes, Europe’s largest ice cap, steaming black-basalt sands, and rugged coastal fjords make Iceland feel like an open-air geology lab.',
        landscapeOverview:
          'The North American and Eurasian tectonic plates diverge directly northeast across Iceland by ~2 cm per year. Vatnajökull glacier blankets nearly 8% of the island in ice hundreds of metres thick resting atop active volcanoes.',
        climateAndEcosystems:
          'Despite its icy name, the warm Irminger ocean current prevents most ports from freezing solid; chilly summers support moss-covered lava fields, wild Arctic foxes (Iceland’s sole native land mammal), and massive Atlantic puffin colonies.',
        features: [
          {
            name: 'Vatnajökull Ice Cap',
            category: 'Mountain',
            coords: [-16.8, 64.4],
            metric: '~7,900 km²',
            summary: 'Europe’s largest glacier by volume, covering towering sub-glacial volcanoes and Iceland’s tallest summit Hvannadalshnúkur (2,110 m).',
          },
          {
            name: 'Þingvellir Rift Valley',
            category: 'National Park',
            coords: [-21.1304, 64.2559],
            metric: 'UNESCO World Heritage',
            summary: 'Visible canyon walls marking the boundary zone between the North American and Eurasian tectonic plates.',
          },
          {
            name: 'Geysir & Strokkur Geothermal Belt',
            category: 'Landmark',
            coords: [-20.2995, 64.3104],
            metric: 'Erupts every ~6–10 min',
            summary: 'The historic Great Geysir here gave the English language the word "geyser."',
          },
        ],
        majorCities: [
          { name: 'Reykjavik', role: 'World’s Northernmost Sovereign Capital', coords: [-21.9426, 64.1466] },
          { name: 'Akureyri', role: 'Northern Fjord Capital', coords: [-18.0878, 65.6835] },
          { name: 'Kópavogur', role: 'Greater Capital Area', coords: [-21.9129, 64.1123] },
        ],
        recap: [
          'Iceland sits directly on the diverging Mid-Atlantic Ridge tectonic boundary.',
          'Vatnajökull is Europe’s largest glacier by ice volume.',
          'The English word "geyser" originates from Iceland’s Great Geysir.',
        ],
        krisCommentary: {
          intro: {
            expression: 'excited',
            text: "Only a couple spots on Earth let you walk cleanly in a canyon between two separating continents—Þingvellir in Iceland is the textbook showcase!",
          },
          landscape: {
            expression: 'explaining',
            text: "Notice how black the beaches are? Basalt volcanic lava pulverised by North Atlantic surf creates jet-black sands instead of yellow quartz!",
          },
          climate: {
            expression: 'curious',
            text: "Here's a tidy zoology clue: Arctic foxes walked across packed sea ice at the end of the last Ice Age—making them Iceland's ONLY native land mammal before ships arrived.",
          },
          landmarks: {
            expression: 'happy',
            text: "And next time someone says 'geyser', remember it's literally named after Geysir ('the gusher') east of Reykjavik.",
          },
          recap: {
            expression: 'determined',
            text: "Almost ready to stamp Iceland—let's read about mosquito-free air and heated sidewalks!",
          },
        },
      },
      didYouKnow: {
        intro:
          'Clean energy and crisp North Atlantic isolation give Iceland quirky everyday facts.',
        items: [
          {
            category: 'Innovation',
            title: 'Geothermal Heated Sidewalks & Clean Grid',
            detail:
              'Roughly 99–100% of Iceland’s grid electricity comes from hydro and geothermal turbines, while ~90% of homes—and even downtown Reykjavik winter pavements—use warm geothermal water pipes for heating.',
          },
          {
            category: 'Nature',
            title: 'Zero Native Mosquitoes',
            detail:
              'Alongside Antarctica, Iceland is virtually mosquito-free: rapid freeze-thaw ocean winter swings interrupt mosquito pupation cycles before adults can establish.',
          },
          {
            category: 'Culture',
            title: 'Jólabókaflóð (Christmas Book Flood)',
            detail:
              'Every December Icelanders publish hundreds of new books listed in a free national catalogue—exchanging books on Christmas Eve and reading into the night.',
          },
          {
            category: 'Tradition',
            title: 'Patronymic Naming Customs',
            detail:
              'Most Icelanders use patronymic or matronymic last names built from a parent’s first name plus "-son" or "-dóttir"—so phone books list citizens alphabetically by FIRST name!',
          },
        ],
        recap: [
          'Nearly 100% of grid electricity and ~90% of home heating come from renewables.',
          'Freeze-thaw North Atlantic cycles keep Iceland essentially free of mosquitoes.',
          'Patronymic naming means directories alphabetise people by given names.',
        ],
        krisCommentary: {
          intro: {
            expression: 'happy',
            text: "Four genuinely neat notes to close out Iceland—especially if you hate mosquito bites!",
          },
          discoveriesA: {
            expression: 'surprised',
            text: "Piping leftover hot geothermal bathwater straight under city sidewalks so snow melts automatically in winter? Pure Nordic brilliance.",
          },
          discoveriesB: {
            expression: 'curious',
            text: "Imagine opening a Christmas gift knowing everyone else in town is curled up reading books the exact same night during Jólabókaflóð.",
          },
          recap: {
            expression: 'proud',
            text: "All four chapters complete! Claim your Iceland passport stamp below.",
          },
        },
      },
    },
    krisCompletion: {
      expression: 'proud',
      text: "Fire, ice, tectonic rifts, and heated pavements—Iceland is officially stamped in MY ATLAS!",
    },
    sources: [
      { title: 'National Flag of Iceland', publisher: 'Government of Iceland (Prime Minister’s Office)', url: 'https://www.government.is', year: '2024' },
      { title: 'Orkustofnun National Energy Authority — Renewables Data', publisher: 'Government of Iceland', url: 'https://orkustofnun.is', year: '2023' },
      { title: 'Þingvellir & Vatnajökull National Parks', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org', year: '2024' },
    ],
  },

  ch: {
    code: 'ch',
    coverageStatus: 'complete',
    chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
    partA: {
      introHook:
        'A landlocked Alpine confederation of 26 cantons and four national languages, Switzerland turns mountain passes into Europe’s railway crossroads.',
      locationExplanation:
        'Nested in Western and Central Europe, Switzerland borders Germany, Austria, Liechtenstein, Italy, and France—occupying key watersheds where both the Rhine and Rhône rivers begin.',
      nationalHighlight:
        'Alongside Vatican City, Switzerland flies one of only two strictly square sovereign flags in the world.',
      krisA1: {
        expression: 'excited',
        text: "Aha! Check out the shape of Switzerland's flag—it isn't a wide rectangle! Alongside Vatican City, it's one of only two square national flags on Earth.",
      },
      krisA2: {
        expression: 'explaining',
        text: "On the map, notice how the Swiss Plateau sits cushioned between the Jura ridge northwest and the snowy Alps southeast—with Bern right on a bend of the Aare river.",
      },
      krisA3: {
        expression: 'curious',
        text: "Four official national languages—German, French, Italian, and Romansh—inside a country smaller than Bhutan or Costa Rica!",
      },
    },
    chapters: {
      flag: {
        intro:
          'Recognised instantly by its floating bold white cross centred on red, Switzerland’s square banner traces back over seven hundred years to cantonal troops in Schwyz.',
        adoptedDate: '12 December 1889 (square shape and 5:6 cross arm ratios; federal flag since 1848)',
        designerOrOrigin: 'General Guillaume Henri Dufour pushed adoption of a single white-cross federal flag in 1840',
        overview:
          'A strict 1:1 square vivid red field bearing an equilateral, couped white cross at centre whose arm length exceeds its arm width by one-sixth.',
        symbolsAndColors: [
          {
            name: 'Red Square Field',
            hex: '#DA291C',
            proportionNote: 'Strict 1:1 square ratio',
            officialMeaning:
              'Historically linked to medieval banners of the Canton of Schwyz and Imperial Holy Roman battle flags; preserves the square shape of Swiss military standards.',
          },
          {
            name: 'Bold White Cross',
            hex: '#FFFFFF',
            proportionNote: 'Arm length is 7/6 of width, floating clear of edges',
            officialMeaning:
              'Worn stitched onto medieval Swiss confederates’ tunics as a common recognition sign at the 1339 Battle of Laupen.',
            commonInterpretation:
              'Often seen more broadly as unity, neutrality, and humanitarian aid—especially after the 1864 Red Cross reversed its colours in honour of Switzerland.',
          },
        ],
        emblemNote:
          'By inverting the Swiss flag (a red cross on white), the 1864 Geneva Convention created the international Red Cross humanitarian emblem in tribute to Swiss founder Henry Dunant.',
        evolution: [
          {
            era: '1339–1798',
            title: 'Canton of Schwyz & Confederate Cross',
            summary: 'Individual Swiss cantons marched under separate banners marked with a stitched white cross badge.',
            colors: ['#DA291C', '#FFFFFF'],
            layout: 'solid',
          },
          {
            era: '1848–Present',
            title: 'Federal Square Flag',
            summary: 'United cantons adopted the uniform square red banner with exact white cross proportions.',
            colors: ['#DA291C', '#FFFFFF'],
            layout: 'emblem',
          },
        ],
        recap: [
          'Strictly 1:1 square—one of only two square national flags worldwide.',
          'The 1864 Red Cross emblem inverted Switzerland’s colours to honour its Swiss founders.',
          'White-cross recognition badges date back to Swiss soldiers in the 14th century.',
        ],
        krisCommentary: {
          intro: {
            expression: 'happy',
            text: "Notice that big floating white cross doesn't touch the edges like Denmark's or Finland's cross does—and the square proportions come straight from Swiss regimental flags.",
          },
          anatomy: {
            expression: 'explaining',
            text: "Look carefully at the Red Cross symbol on first-aid kits next time: red cross on white is literally the Swiss flag inverted to honour Henry Dunant's homeland!",
          },
          meanings: {
            expression: 'curious',
            text: "Wait—quick flag quirk: Swiss merchant ships at sea actually use a rectangular 2:3 version of this flag, while on land it stays strictly 1:1 square.",
          },
          evolution: {
            expression: 'explaining',
            text: "General Dufour argued in 1840 that cantons fighting side by side needed one common flag instead of twenty conflicting banners.",
          },
          recap: {
            expression: 'determined',
            text: "Flag square and verified! Let's look at how mountain cantons built a neutral federal state.",
          },
        },
      },
      history: {
        intro:
          'Forged as a defensive pact among fiercely independent mountain valleys, Switzerland preserved neutrality through Europe’s deadliest wars.',
        ancientRoots:
          'Celtic Helvetii tribes lived between Lake Geneva and Lake Constance before Roman incorporation; later Alpine pass routes such as the St Gotthard opened north-south European trade during the 13th century.',
        milestones: [
          {
            period: '1291',
            title: 'Federal Charter of Uri, Schwyz & Unterwalden',
            summary:
              'Three forest cantons pledged mutual defence along the Gotthard pass route—traditionally commemorated on 1 August as Switzerland’s National Day.',
          },
          {
            period: '1815',
            title: 'Congress of Vienna Recognition of Neutrality',
            summary:
              'European powers formally recognised Switzerland’s permanent armed neutrality after the Napoleonic Wars.',
          },
          {
            period: '1848 & 1863',
            title: 'Federal Constitution & Founding of Red Cross',
            summary:
              'Transformed a loose pact into a modern bicameral federation in 1848; fifteen years later Geneva citizen Henry Dunant co-founded the International Committee of the Red Cross (ICRC).',
            keyFigure: 'Henry Dunant',
          },
          {
            period: '1971–Present',
            title: 'Universal Federal Suffrage & Direct Democracy',
            summary:
              'Switzerland expanded federal voting rights to women in 1971 (and remaining cantonal holdout in 1990) while deepening direct citizen referendums and UN membership (2002).',
          },
        ],
        modernNation:
          'Governed by a seven-member collective Federal Council with frequent citizen referendums, Switzerland hosts Geneva’s international institutions, precision engineering, and biomedical labs.',
        recap: [
          'The 1291 pact between three Alpine cantons planted the seed of Swiss federalism.',
          'Permanent armed neutrality received formal international recognition in 1815.',
          'Geneva saw the founding of the International Committee of the Red Cross in 1863.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "Switzerland wasn't built by kings—it grew from rural valleys deciding they could defend shared mountain passes better together than alone.",
          },
          roots: {
            expression: 'curious',
            text: "Controlling the Gotthard pass crossing the Alps was serious strategic power in 1291—anyone moving wool or silver between Italy and Germany had to climb through those gorges!",
          },
          timeline: {
            expression: 'surprised',
            text: "Wait—did you catch that date for federal women's voting rights? 1971! Because Swiss referendums required a male electorate majority to change constitutional rules, federal reform took much longer than in neighbours.",
          },
          modern: {
            expression: 'happy',
            text: "And Switzerland has no single solo president running everything—a seven-person executive council shares collective responsibility!",
          },
          recap: {
            expression: 'proud',
            text: "History complete! Next up: glacier ridges, the Rhine source, and the world's longest rail tunnel.",
          },
        },
      },
      country: {
        intro:
          'Though famed worldwide for snowy Alps, most Swiss residents live and work along the lower rolling Swiss Plateau stretched between Lake Geneva and Lake Constance.',
        landscapeOverview:
          'Three neat geographical bands cross southwest-to-northeast: the limestone Jura Mountains bordering France, the populous Swiss Plateau dotted with glacial lakes, and the high Pennine and Bernese Alps spanning ~60% of total area.',
        climateAndEcosystems:
          'Elevation controls almost everything: mild lakefront microclimates in Ticino grow figs and palm trees, while cold high peaks above 3,000 metres hold Europe’s largest alpine glacier (Aletsch).',
        features: [
          {
            name: 'Matterhorn (Monte Cervino)',
            category: 'Mountain',
            coords: [7.6586, 45.9763],
            metric: '4,478 m',
            summary: 'Iconic four-faced pyramidal horn rising above Zermatt on the Swiss-Italian crest.',
          },
          {
            name: 'Gotthard Base Tunnel',
            category: 'Landmark',
            coords: [8.64, 46.60],
            metric: '57.1 km (world’s longest rail tunnel)',
            summary: 'Deep high-speed rail bore running cleanly beneath the Alps to link Zurich and Milan.',
          },
          {
            name: 'Lake Geneva (Lac Léman)',
            category: 'Lake',
            coords: [6.55, 46.45],
            metric: '580 km²',
            summary: 'Crescent-shaped alpine lake shared with France along western Switzerland.',
          },
        ],
        majorCities: [
          { name: 'Bern', role: 'Federal City (De Facto Capital)', coords: [7.4474, 46.9480] },
          { name: 'Zurich', role: 'Largest City & Financial Hub', coords: [8.5417, 47.3769] },
          { name: 'Geneva', role: 'International Diplomacy Hub', coords: [6.1432, 46.2044] },
        ],
        recap: [
          'The Alps cover ~60% of Switzerland, yet most people live on the middle Swiss Plateau.',
          'Both Europe’s Rhine and Rhône rivers rise in high Swiss Alpine glaciers.',
          'The 57.1 km Gotthard Base Tunnel runs nearly flat straight underneath the Alps.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "Geographers call the Gotthard massif Europe's 'water tower'—meltwater flowing off peaks just miles apart ends up in both the North Sea via the Rhine and the Mediterranean via the Rhône!",
          },
          landscape: {
            expression: 'excited',
            text: "Imagine engineering a 57-kilometre flat rail tunnel straight underneath two kilometres of solid Alpine granite—trains zoom through in under twenty minutes!",
          },
          climate: {
            expression: 'happy',
            text: "Cross south through the Alps into Italian-speaking Ticino and snow suddenly gives way to sunny lakeside palms around Lugano.",
          },
          landmarks: {
            expression: 'curious',
            text: "Notice Bern doesn't technically call itself 'capital' in the constitution—it's officially titled the 'Federal City' (Bundesstadt)!",
          },
          recap: {
            expression: 'determined',
            text: "One more chapter on Switzerland—wait until you see what was invented at CERN in Geneva!",
          },
        },
      },
      didYouKnow: {
        intro:
          'Science, public infrastructure, and physics history meet inside small Swiss valleys.',
        items: [
          {
            category: 'Innovation',
            title: 'Birthplace of the World Wide Web (1989)',
            detail:
              'While working at CERN outside Geneva in 1989, British computer scientist Tim Berners-Lee drafted the proposal for HTML, URLs, and HTTP—launching the World Wide Web.',
          },
          {
            category: 'Geography',
            title: 'Four Distinct National Languages',
            detail:
              'Swiss federal laws are published across German (~62%), French (~23%), Italian (~8%), and Romansh (~0.5%)—preserving Romansh, a Romance tongue spoken inside Graubünden’s valleys.',
          },
          {
            category: 'Architecture',
            title: 'Civil-Defence Shelter Mandate',
            detail:
              'Cold War building laws ensured reinforced underground shelter spaces exist across Swiss towns and apartments with capacity exceeding the entire resident population.',
          },
          {
            category: 'Food',
            title: 'Milk Chocolate & Conching',
            detail:
              'In the 1870s, Swiss chocolatiers Daniel Peter and Rodolphe Lindt pioneered milk chocolate (with condensed milk) and the "conching" stirring machine creating smooth modern chocolate texture.',
          },
        ],
        recap: [
          'Tim Berners-Lee invented the World Wide Web at CERN near Geneva in 1989.',
          'Four official national languages coexist within a compact Alpine federation.',
          'Swiss chocolatiers developed smooth milk chocolate conching in the 1870s.',
        ],
        krisCommentary: {
          intro: {
            expression: 'excited',
            text: "Hard to beat a country that gave us both the World Wide Web AND silky milk chocolate!",
          },
          discoveriesA: {
            expression: 'surprised',
            text: "You're literally reading this expedition inside a browser powered by Tim Berners-Lee's 1989 CERN proposal!",
          },
          discoveriesB: {
            expression: 'happy',
            text: "And keeping Romansh thriving up in high eastern valleys shows how seriously Switzerland takes local roots.",
          },
          recap: {
            expression: 'proud',
            text: "All four chapters complete! Claim Switzerland's square stamp for MY ATLAS.",
          },
        },
      },
    },
    krisCompletion: {
      expression: 'proud',
      text: "Square banner, Gotthard tunnel, and CERN 1989—Switzerland is officially stamped in MY ATLAS!",
    },
    sources: [
      { title: 'Swiss Confederation — Federal Flag & Four Languages', publisher: 'Federal Chancellery of Switzerland', url: 'https://www.admin.ch', year: '2024' },
      { title: 'History of the Web at CERN', publisher: 'CERN', url: 'https://home.cern', year: '2024' },
      { title: 'Switzerland Data Profile', publisher: 'Swiss Federal Statistical Office', url: 'https://www.bfs.admin.ch', year: '2023' },
    ],
  },
  pt: PORTUGAL_DOSSIER,
  es: SPAIN_DOSSIER,
  ie: IRELAND_DOSSIER,
  nl: NETHERLANDS_DOSSIER,
  de: GERMANY_DOSSIER,
  at: AUSTRIA_DOSSIER,
  no: NORWAY_DOSSIER,
  se: SWEDEN_DOSSIER,
  fi: FINLAND_DOSSIER,
  pl: POLAND_DOSSIER,
  cz: CZECH_REPUBLIC_DOSSIER,
  hr: CROATIA_DOSSIER,
  ro: ROMANIA_DOSSIER,
  ua: UKRAINE_DOSSIER,

  al: ALBANIA_DOSSIER,

  ad: ANDORRA_DOSSIER,

  by: BELARUS_DOSSIER,

  be: BELGIUM_DOSSIER,

  ba: BOSNIA_AND_HERZEGOVINA_DOSSIER,

  bg: BULGARIA_DOSSIER,

  cy: CYPRUS_DOSSIER,

  dk: DENMARK_DOSSIER,

  ee: ESTONIA_DOSSIER,

  hu: HUNGARY_DOSSIER,

  lv: LATVIA_DOSSIER,

  li: LIECHTENSTEIN_DOSSIER,

  lt: LITHUANIA_DOSSIER,

  lu: LUXEMBOURG_DOSSIER,

  mt: MALTA_DOSSIER,

  md: MOLDOVA_DOSSIER,

  mc: MONACO_DOSSIER,

  me: MONTENEGRO_DOSSIER,

  mk: NORTH_MACEDONIA_DOSSIER,

  ru: RUSSIA_DOSSIER,

  sm: SAN_MARINO_DOSSIER,

  rs: SERBIA_DOSSIER,

  sk: SLOVAKIA_DOSSIER,

  si: SLOVENIA_DOSSIER,

  va: VATICAN_CITY_DOSSIER,
};
