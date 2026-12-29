import type { CountryExpeditionDossier } from '../../../types/expedition';

export const KUWAIT_DOSSIER: CountryExpeditionDossier = {
  code: 'kw',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Anchored along the **Persian Gulf’s** sheltered northwestern bay, Kuwait grew from an **eighteenth-century dhow-building and pearl-diving port** into a modern city-state crowned by gleaming sky-blue water-tower spheres.',
    locationExplanation:
      'Set at the northwestern corner of the **Persian Gulf** in **Western Asia**, Kuwait borders Iraq to the north and west, Saudi Arabia to the south, and faces the sea across Kuwait Bay to the east.',
    nationalHighlight:
      'Monsoon **dhow seafaring**, the **1938 Burgan oil field**, futuristic **1979 Kuwait Towers**, and Bronze Age **Failaka Island** archaeological ruins highlight Kuwait.',
    krisA1: {
      expression: 'friendly',
      text: "Marhaba! Welcome to Kuwait. Spot how a crisp **black trapezoid** slices in from the left flagpole across **green, white, and red** horizontal bands—like an open desert horizon framed by dark shadow.",
    },
    krisA2: {
      expression: 'explaining',
      text: "Look at the curved harbour tucked neatly into the upper Persian Gulf on the map—that natural sheltered inlet (**Kuwait Bay**) made Kuwait City an ideal port long before oil arrived.",
    },
    krisA3: {
      expression: 'curious',
      text: "How did a fourteenth-century Arab poem inspire all four flag colours—and why are Kuwait's giant sequined globes actually water towers? Let's find out.",
    },
  },
  chapters: {
    flag: {
      intro:
        'Adopted officially on **7 September 1961** following full independence and first hoisted on **24 November 1961**, Kuwait’s **1:2** flag combines horizontal **green, white, and red** stripes with a **black hoist trapezoid**.',
      adoptedDate: '7 September 1961 (hoisted 24 November 1961)',
      designerOrOrigin: 'Selected by Kuwait’s Council of Ministers in 1961, drawing Pan-Arab colours from Safi al-Din al-Hilli’s fourteenth-century verse',
      overview:
        'Three equal horizontal stripes—green (top), white (middle), and red (bottom)—in 1:2 proportion, joined at the hoist by a black trapezium tapering inward to one-quarter of flag length.',
      symbolsAndColors: [
        {
          name: 'Green Top Stripe',
          hex: '#007A3D',
          proportionNote: 'Top one-third horizontal stripe',
          officialMeaning:
            'Symbolises the **fertility of Kuwait’s land** and hopeful renewal—echoing al-Hilli’s line *"Green are our pastures"* (or fields).',
        },
        {
          name: 'White Centre Stripe',
          hex: '#FFFFFF',
          proportionNote: 'Middle one-third horizontal stripe',
          officialMeaning:
            'Represents **pure deeds, peaceful intentions, and integrity**—*"White are our deeds"*.',
        },
        {
          name: 'Red Bottom Stripe',
          hex: '#CE1126',
          proportionNote: 'Bottom one-third horizontal stripe',
          officialMeaning:
            'Honours **courage and blood shed** defending the homeland—*"Red are our swords"*.',
        },
        {
          name: 'Black Hoist Trapezoid',
          hex: '#000000',
          proportionNote: 'Isosceles trapezoid extending one-quarter way across the hoist',
          officialMeaning:
            'Signifies **triumph over enemies** and strength in battle—*"Black are our battles"*—while linking cleanly to Pan-Arab heritage.',
        },
      ],
      evolution: [
        {
          era: '1914–1961',
          title: 'Crimson Banner with Arabic "Kuwait"',
          summary:
            'Before 1961 independence, Kuwait flew a traditional red Gulf flag bordered along the hoist by a white wavy band and white Arabic calligraphy spelling *Kuwait* (plus the *Shahada* on state variants).',
          colors: ['#CE1126', '#FFFFFF'],
          layout: 'emblem',
        },
        {
          era: '1961–Present',
          title: 'Pan-Arab Trapezoid National Flag',
          summary:
            'Adopted on 7 September 1961 soon after independence from British treaty protection, replacing plain red-and-white maritime banners with the sleek Pan-Arab trapezoid design.',
          colors: ['#007A3D', '#FFFFFF', '#CE1126', '#000000'],
          layout: 'canton',
        },
      ],
      recap: [
        'Kuwait’s 1:2 flag pairs green, white, and red stripes with a **black trapezoid** (not a triangle!) at the hoist.',
        'All four hues trace directly to poet **Safi al-Din al-Hilli’s** fourteenth-century Arabic verse.',
        'Adopted in September 1961, replacing Kuwait’s earlier red banner inscribed with Arabic script.',
      ],
      krisCommentary: {
        intro: {
          expression: 'curious',
          text: "Look closely at the left edge—**Jordan**, **Palestine**, and **Sudan** use sharp *triangles*, whereas **Kuwait** slices the corner flat into a clean **trapezoid**!",
        },
        anatomy: {
          expression: 'explaining',
          text: "Compare **Kuwait** and **UAE** too: **UAE** uses a vertical red rectangle; **Kuwait** uses a **black trapezoid** plus top **green**, middle **white**, bottom **red**.",
        },
        meanings: {
          expression: 'happy',
          text: "I love the poetic origin behind those four shades: fourteenth-century Iraqi-born poet **Safi al-Din al-Hilli** wrote, *'White are our deeds, black our battles, green our pastures, red our swords.'*",
        },
        evolution: {
          expression: 'surprised',
          text: "Before 1961, Kuwait flew a vivid red flag reading simply **'Kuwait'** in flowing white Arabic script right across the cloth.",
        },
        recap: {
          expression: 'determined',
          text: "Trapezoid spotted! Next stop Chapter 02—wooden pearl dhows, the massive 1938 Burgan oil strike, and modern resilience.",
        },
      },
    },
    history: {
      intro:
        'Founded in the early **1700s** by seafaring **Bani Utub** families including the **Al-Sabah** dynasty, Kuwait prospered on deep-sea **dhow trade** and **pearl diving** before the **1938 Burgan oil discovery** and **1961 independence** transformed it into a wealthy Gulf constitutional emirate.',
      ancientRoots:
        'Offshore **Failaka Island** hosted Bronze Age **Dilmun** settlements around 2000 BCE and later a Hellenistic garrison (**Ikaros**) founded under Alexander the Great’s successors—testifying to Kuwait Bay’s ancient role linking Mesopotamia with Indian Ocean trade.',
      milestones: [
        {
          period: '1752–1938',
          title: 'Al-Sabah Seafaring & Pearl-Diving Emirate',
          summary:
            'Choosing **Sabah I bin Jaber** as leader around **1752**, Kuwaiti shipwrights built towering wooden **boom dhows** that sailed monsoon winds to **India** and **East Africa**, hauling Basra dates, timber, spices, and Gulf pearls.',
          keyFigure: 'Sabah I bin Jaber Al-Sabah',
        },
        {
          period: '1938 & 1961',
          title: 'Burgan Oil Discovery & Constitutional Independence',
          summary:
            'Oil gushed at **Burgan** in **1938**—one of the world’s largest sandstone oilfields—enabling Kuwait to gain full independence on **19 June 1961**, adopt a pioneering **1962 Constitution** and elected **National Assembly**, and launch universal welfare and sovereign wealth funds.',
        },
        {
          period: '1990–Present',
          title: '1990 Invasion, Liberation & Modern Reconstruction',
          summary:
            'Invaded by Iraq in **August 1990**—leaving burning oil wells and deep scars—Kuwait was liberated by an international coalition in **February 1991** and swiftly rebuilt its skyline, clean desalination plants, and cultural museums.',
        },
      ],
      modernNation:
        'A high-income constitutional emirate investing oil revenues via the world’s oldest **sovereign wealth fund** (1953) while nurturing vibrant civic architecture, arts festivals, and humanitarian diplomacy.',
      recap: [
        'Kuwait’s **Al-Sabah** leadership dates back to **1752**, thriving first on Indian Ocean **dhow** trade and pearling.',
        'The **1938 Burgan oil strike** funded modern schools, desalination, and Kuwait’s **1961 independence**.',
        'Liberated in **1991** after Iraq’s 1990 invasion, Kuwait rebuilt swiftly into a modern Gulf city-state.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Before a single drop of petroleum was pumped, Kuwaiti sailors commanded one of the Persian Gulf's finest wooden fleets—sailing all the way to **Mumbai** and **Zanzibar** every monsoon season.",
        },
        roots: {
          expression: 'curious',
          text: "Even the name **Kuwait** comes from *Kut*—an old Arabic word meaning a small coastal fort built by water.",
        },
        timeline: {
          expression: 'surprised',
          text: "Long before other oil states thought of saving for future generations, Kuwait founded the **Kuwait Investment Authority in 1953**—making it the world's very first sovereign wealth fund.",
        },
        modern: {
          expression: 'happy',
          text: "In **1962**, Kuwait also became the first Gulf Arab monarchy to adopt a **written constitution** and an elected **parliament**.",
        },
        recap: {
          expression: 'determined',
          text: "History stamped. Next stop Chapter 03—flat gravel desert, tidal mudflats on Boubyan Island, and Failaka's ruins.",
        },
      },
    },
    country: {
      intro:
        'Composed mainly of flat, gently undulating **Arabian Desert** plains sloping toward **Kuwait Bay** and nine low-lying offshore islands, Kuwait lacks permanent rivers and relies heavily on coastal **seawater desalination**.',
      landscapeOverview:
        'Gravelly desert steppes rise gradually westward to **Mutla Ridge** and Kuwait’s highest elevation near **Al-Shagaya (around 306 m)** along the western border. Northeast of Kuwait City, flat **Boubyan** and **Warbah** islands form vast salt-marsh mudflats near the Tigris–Euphrates delta.',
      climateAndEcosystems:
        'Extreme desert heat pushes summer highs routinely past 46 °C, giving way to breezy 15–20 °C winters when brief rains turn desert wadis briefly green with spring flowers. Coastal mudflats at **Mubarak Al-Kabeer Reserve** shelter **crab plovers**, **greater flamingos**, and migratory shorebirds.',
      features: [
        {
          name: 'Kuwait Towers & Kuwait Bay',
          category: 'Landmark',
          coords: [48.0033, 29.3894],
          metric: '187 m main spire holding 4,500 m³ water sphere',
          summary: 'Iconic 1979 Scandinavian-Kuwaiti water towers clad in 41,000 sky-blue enamelled steel discs.',
        },
        {
          name: 'Failaka Island Archaeological Site',
          category: 'Island',
          coords: [48.3333, 29.4333],
          metric: 'Bronze Age Dilmun & Hellenistic Greek (*Ikaros*) ruins',
          summary: 'Historic Gulf island preserving 4,000-year-old temples and coastal heritage.',
        },
        {
          name: 'Boubyan Island Mudflats (Mubarak Al-Kabeer)',
          category: 'National Park',
          coords: [48.1667, 29.7833],
          metric: 'Kuwait’s largest island (~863 km²) & Ramsar bird sanctuary',
          summary: 'Tidal salt marshes hosting world-important crab-plover and flamingo breeding grounds.',
        },
      ],
      majorCities: [
        { name: 'Kuwait City', role: 'Kuwait Bay National Capital & Financial Hub', coords: [47.9774, 29.3759] },
        { name: 'Al Ahmadi', role: 'Southern Oil-Industry Garden City', coords: [48.0839, 29.0769] },
        { name: 'Al Jahra', role: 'Western Oasis Town & Agricultural Gateway', coords: [47.6581, 29.3375] },
      ],
      recap: [
        'Kuwait consists of flat desert plains sloping east toward **Kuwait Bay** and nine offshore islands.',
        'With **zero permanent rivers**, Kuwait generates fresh water via huge coastal **desalination** plants.',
        '**Boubyan Island** is Kuwait’s largest island and a critical wetland stopover for migrating waterbirds.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Spot the absence of blue lines across Kuwait's interior on the map—there isn't a single permanent river or freshwater lake anywhere inside the country.",
        },
        landscape: {
          expression: 'curious',
          text: "Back before modern **desalination plants** opened in the 1950s, Kuwaiti wooden sailboats actually hauled fresh drinking water down in tanks from Iraq's **Shatt al-Arab** river.",
        },
        climate: {
          expression: 'surprised',
          text: "In **July 2016**, Kuwait's Mitribah weather station recorded **53.9 °C**—one of the hottest reliably measured air temperatures in modern planetary history.",
        },
        landmarks: {
          expression: 'happy',
          text: "Out on **Boubyan Island's** quiet tidal mudflats, thousands of black-and-white **crab plovers** dig neat sandy tunnels to raise their chicks.",
        },
        recap: {
          expression: 'determined',
          text: "Desert and bay explored. Let's inspect giant mosaic water towers, traditional *diwaniya* salons, and wooden dhow heritage in Chapter 04.",
        },
      },
    },
    didYouKnow: {
      intro:
        'Space-age **water-tower spheres**, centuries-old **diwaniya** community salons, and giant **hand-carved wooden dhows** showcase Kuwait’s maritime and civic soul.',
      items: [
        {
          category: 'Architecture',
          title: 'The Iconic Kuwait Towers Are Actually Giant Water Reservoirs',
          detail:
            'Inaugurated in **1979** by Danish architects **Malene Bjørn** and **Sune Lindström**, the three slender **Kuwait Towers** store **9,000 cubic metres** of desalinated drinking water inside shimmering spheres wrapped in **41,000 blue and turquoise glazed steel discs** alongside a rotating observation deck.',
        },
        {
          category: 'Tradition',
          title: '*Diwaniya* Gatherings Anchor Kuwaiti Hospitality & Civic Debate',
          detail:
            'Originating as welcoming courtyard reception tents for desert travellers and pearl merchants, **diwaniyas** remain vibrant evening salons where neighbours, scholars, and politicians gather over cardamom Arabic coffee (*qahwa*) to debate current affairs freely.',
        },
        {
          category: 'Culture',
          title: 'Kuwaitis Built the World’s Largest Traditional Wooden Dhow',
          detail:
            'Honouring Kuwait’s pre-oil seafaring fame, shipbuilders constructed **Al-Hashemi II**—an enormous **80-metre** traditional wooden **baghlah dhow** museum ship crafted completely from teak without steel hull plates.',
        },
      ],
      recap: [
        'Kuwait’s signature **1979 Kuwait Towers** store 9,000 m³ of fresh water inside tiled spheres.',
        'Traditional **diwaniya** evening salons foster lively civic discussion and hospitality.',
        'Master shipbuilders honoured seafaring history with the 80-metre wooden **Al-Hashemi II** dhow.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Water towers disguised as futuristic sapphire sculptures, lively evening coffee salons, and an 80-metre teak ship—welcome to Chapter 04.",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Next time you spot those three iconic needle towers on postcards of Kuwait City, remember their primary job wasn't tourism—they keep clean desalinated **water pressure** flowing across downtown homes.",
        },
        discoveriesB: {
          expression: 'happy',
          text: "Check out **Al-Hashemi II** on Kuwait's coast too: carpenters spent years bending massive timber ribs using old-world maritime joinery.",
        },
        recap: {
          expression: 'proud',
          text: "Shukran! Kuwait is stamped in MY ATLAS. Ready to soar northeast to Central Asia's sky-high 'Celestial Mountains' next?",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Glittering Kuwait Towers, monsoon dhows, and poetic flag colours—Kuwait is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Kuwait Country Profile & History of Al-Sabah Emirate', publisher: 'Encyclopaedia Britannica', url: 'https://www.britannica.com/place/Kuwait', year: '2024' },
    { title: 'Mubarak Al-Kabeer Reserve (Boubyan Island) Wetlands', publisher: 'Ramsar Sites Information Service', url: 'https://rsis.ramsar.org/', year: '2023' },
    { title: 'Kuwait Towers & Failaka Island Heritage', publisher: 'Kuwait National Council for Culture, Arts and Letters', url: 'https://www.nccal.gov.kw/', year: '2023' },
  ],
};
