import type { CountryExpeditionDossier } from '../../../types/expedition';

export const ANTIGUA_AND_BARBUDA_DOSSIER: CountryExpeditionDossier = {
  code: 'ag',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Set at the curving arc of the Lesser Antilles where the turquoise Caribbean Sea meets the Atlantic Ocean, Antigua and Barbuda pairs sun-washed coral coves with storied naval harbours and rare coastal wetlands.',
    locationExplanation:
      'Positioned in the Leeward Islands of the eastern Caribbean between Montserrat, Saint Kitts and Nevis, and Guadeloupe, the twin-island nation comprises populous volcanic-and-limestone **Antigua**, low-lying **Barbuda** 40 km north, and uninhabited **Redonda**.',
    nationalHighlight:
      'Famed for Antigua’s **365 beaches**, the 18th-century **Nelson’s Dockyard** UNESCO harbour, and Barbuda’s **Codrington Lagoon**—home to one of the Western Hemisphere’s largest magnificent frigatebird colonies.',
    krisA1: {
      expression: 'friendly',
      text: "Welcome to Antigua and Barbuda! Notice that bold red framing an inverted V of black, blue, and white with a rising golden sun—designed by local art teacher Sir Reginald Samuel in 1967.",
    },
    krisA2: {
      expression: 'explaining',
      text: "Trace the Leeward Islands arc on the map: Antigua sits in the south with sheltered deep bays, while flat coral-limestone Barbuda lies just north across a breezy channel.",
    },
    krisA3: {
      expression: 'curious',
      text: "A restored Georgian naval dockyard, 365 beaches, and thousands of crimson-throated frigatebirds—ready to open Chapter 01?",
    },
  },
  chapters: {
    flag: {
      intro:
        'Adopted on **27 February 1967** ahead of associated statehood—and retained unchanged at full independence in **1981**—Antigua and Barbuda’s 2:3 banner was selected from over 600 entries in a national competition won by **Sir Reginald Samuel**.',
      adoptedDate: '27 February 1967 (retained at independence 1 November 1981)',
      designerOrOrigin: 'Sir Reginald Samuel (Antiguan artist and educator)',
      overview:
        'Two right-angled red triangles frame an inverted triangle divided horizontally into black (top), cerulean blue (middle), and white (bottom), with a seven-point golden rising sun centred inside the black band.',
      symbolsAndColors: [
        {
          name: 'Red Framing Triangles',
          hex: '#CE1126',
          proportionNote: 'Left and right outer triangles forming a V',
          officialMeaning:
            'Represents the energy, dynamism, and vitality of the Antiguan and Barbudan people.',
        },
        {
          name: 'Black Upper Band',
          hex: '#000000',
          proportionNote: 'Top horizontal section of the inverted triangle',
          officialMeaning:
            'Honours the predominantly African ancestry and heritage of the nation.',
        },
        {
          name: 'Rising Golden Sun',
          hex: '#FCD116',
          proportionNote: 'Seven-point sun rising from the blue horizon',
          officialMeaning:
            'Symbolises the dawning of a new era of self-determination and national hope.',
        },
        {
          name: 'Cerulean Blue & White Base',
          hex: '#0072C6',
          proportionNote: 'Middle blue band and lower white tip',
          officialMeaning:
            'Blue stands for hope and the surrounding Caribbean Sea, while white (#FFFFFF) represents coastal sands and purity.',
        },
      ],
      emblemNote:
        'The V-shape formed by the two red triangles is widely interpreted as standing for **Victory**—a clever geometric touch complementing the sun rising over sea and sand.',
      evolution: [
        {
          era: '1871–1956',
          title: 'British Leeward Islands Colonial Blue Ensign',
          summary:
            'Under British administration as part of the Leeward Islands colony, government vessels flew the British Blue Ensign defaced with a colonial badge.',
          colors: ['#012169', '#C8102E', '#FFFFFF'],
          layout: 'canton',
        },
        {
          era: '1956–1967',
          title: 'Colony of Antigua Badge on British Blue Ensign',
          summary:
            'Following dissolution of the Leeward Islands federation, Antigua used its own sugar-mill and coastal-landscape badge on the Blue Ensign.',
          colors: ['#012169', '#FFFFFF', '#0072C6'],
          layout: 'canton',
        },
        {
          era: '1967–Present',
          title: 'National Flag of Antigua and Barbuda',
          summary:
            'Sir Reginald Samuel’s rising-sun V-design debuted at Associated Statehood in 1967 and became the sovereign flag on 1 November 1981.',
          colors: ['#CE1126', '#000000', '#0072C6', '#FFFFFF', '#FCD116'],
          layout: 'emblem',
        },
      ],
      recap: [
        'Designed by Sir Reginald Samuel and adopted on 27 February 1967.',
        'Seven-point golden sun rises out of black (African heritage) above blue sea and white sand.',
        'Two red outer triangles create a bold V-frame representing energy and victory.',
      ],
      krisCommentary: {
        intro: {
          expression: 'happy',
          text: "Few flags tell a story as visually as this one—you can practically see the golden sun lifting off blue ocean waves right between two red cliffs.",
        },
        anatomy: {
          expression: 'explaining',
          text: "Count the points on that rising sun: seven golden rays peeking up from the blue horizon inside a 2:3 rectangle.",
        },
        meanings: {
          expression: 'curious',
          text: "Notice how every layer stacks naturally—white sand at the tip, blue sea above it, black sky behind the dawn, and bright red framing the V.",
        },
        evolution: {
          expression: 'explaining',
          text: "Before 1967, colonial Blue Ensigns dominated the harbour; Samuel's competition-winning design gave the islands an unmistakable modern identity.",
        },
        recap: {
          expression: 'determined',
          text: "Flag mastered. Let's step back in time to Arawak seafarers, sugar estates, and 1981 independence in Chapter 02.",
        },
      },
    },
    history: {
      intro:
        'From early **Siboney** and **Arawak (Taíno)** canoe voyagers to British sugar-plantation rule, historic **English Harbour**, and sovereign independence in **1981**, Antigua and Barbuda’s past reflects the wider sweep of the eastern Caribbean.',
      ancientRoots:
        'Archaeological sites such as Jolly Beach show hunter-gatherer **Siboney** settlements dating back roughly 3,000–4,000 years, followed by **Arawak** agriculturalists who named Antigua **Wadadli** and Barbuda **Wa’omoni**.',
      milestones: [
        {
          period: '1632–1834',
          title: 'British Colonisation, Sugar Estates & Nelson’s Dockyard',
          summary:
            'English settlers arrived from Saint Kitts in 1632, transforming Antigua into a sugar-cane colony worked by enslaved Africans—while **English Harbour** became Britain’s premier hurricane-safe Royal Navy dockyard in the Leeward Islands.',
          keyFigure: 'Admiral Horatio Nelson (stationed 1784–1787)',
        },
        {
          period: '1834–1967',
          title: 'Emancipation, Labour Organising & Associated Statehood',
          summary:
            'Full emancipation in **1834** was followed by decades of struggle for land and voting rights led by figures like **Vere Cornwall Bird**, culminating in internal self-government as an Associated State in 1967.',
          keyFigure: 'Sir Vere Cornwall Bird',
        },
        {
          period: '1981–Present',
          title: 'Independent Twin-Island Commonwealth Realm',
          summary:
            'Antigua and Barbuda achieved full independence on **1 November 1981**, pivoting from sugar monoculture toward tourism, financial services, and marine conservation.',
        },
      ],
      modernNation:
        'Today the twin-island parliamentary democracy balances heritage tourism, yachting regattas, and climate-resilience rebuilding—especially on Barbuda after Hurricane Irma in 2017.',
      recap: [
        'Indigenous Arawak people called Antigua Wadadli and Barbuda Wa’omoni.',
        'English Harbour served as a strategic 18th-century Royal Navy base, now a UNESCO site.',
        'Independence arrived on 1 November 1981 under first Prime Minister Vere Cornwall Bird.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Wadadli—the indigenous Arawak name for Antigua—still appears on local signs and cultural festivals today.",
        },
        roots: {
          expression: 'curious',
          text: "Long before European ships arrived, Arawak mariners paddled carved dugout canoes between Leeward Islands trading pottery, cassava, and shell tools.",
        },
        timeline: {
          expression: 'explaining',
          text: "Because English Harbour sits tucked behind narrow hills, Royal Navy ships could shelter safely there during violent late-summer Caribbean hurricanes.",
        },
        modern: {
          expression: 'happy',
          text: "After Hurricane Irma battered Barbuda in 2017, communities and conservationists worked side by side to rebuild resilient homes and protect coastal reefs.",
        },
        recap: {
          expression: 'determined',
          text: "Next up is Chapter 03: coral lagoons, volcanic ridges, and Mount Obama.",
        },
      },
    },
    country: {
      intro:
        'Though close neighbours, **Antigua** and **Barbuda** look remarkably different: Antigua blends eroded volcanic hills in the southwest with rolling limestone plains, whereas Barbuda is a flat coral-limestone platform ringed by barrier reefs.',
      landscapeOverview:
        'Southwestern Antigua rises into lush volcanic ridges topped by **Mount Obama** (formerly Boggy Peak, **402 m**), while northern and eastern coasts fracture into countless horseshoe bays and offshore cays. Forty kilometres north, **Barbuda** barely tops 44 m and wraps around vast **Codrington Lagoon**.',
      climateAndEcosystems:
        'A warm tropical maritime climate brings steady northeast trade winds, a drier winter season (December–April), and coral reefs sheltering sea turtles, mangroves, and nesting seabirds.',
      features: [
        {
          name: 'Mount Obama (Boggy Peak)',
          category: 'Mountain',
          coords: [-61.8639, 17.0439],
          metric: '402 m (highest point in Antigua and Barbuda)',
          summary: 'Forested volcanic summit in Antigua’s Shekerley Mountains overlooking the southern coast.',
        },
        {
          name: 'Nelson’s Dockyard & English Harbour',
          category: 'Landmark',
          coords: [-61.7647, 17.0075],
          metric: 'UNESCO Georgian naval dockyard (18th century)',
          summary: 'Walled deep-water harbour ringed by historic stone sail lofts, fortresses, and Shirley Heights.',
        },
        {
          name: 'Codrington Lagoon (Barbuda)',
          category: 'Coast',
          coords: [-61.8350, 17.6450],
          metric: 'Protected mangrove lagoon & frigatebird sanctuary',
          summary: 'Shallow turquoise lagoon shielded by a long sand spit, sheltering thousands of magnificent frigatebirds.',
        },
      ],
      majorCities: [
        { name: "St. John's", role: 'National Capital & Deep-Water Cruise Port', coords: [-61.8456, 17.1274] },
        { name: 'All Saints', role: 'Central Antiguan Inland Town', coords: [-61.7928, 17.0667] },
        { name: 'Codrington', role: 'Main Settlement on Barbuda', coords: [-61.8333, 17.6333] },
      ],
      recap: [
        'Antigua combines volcanic southwest hills (Mount Obama, 402 m) with limestone lowlands and 365 beaches.',
        'Barbuda is a low coral-limestone island anchored by mangrove-lined Codrington Lagoon.',
        'St. John’s on Antigua’s northwest coast serves as the capital and commercial hub.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Look at the contrast between the two main islands: hilly volcanic ridges on Antigua versus flat coral sand and mangroves on Barbuda.",
        },
        landscape: {
          expression: 'curious',
          text: "Antigua's coastline is so deeply indented with bays and coves that locals famously say you could visit a different beach every single day of the year.",
        },
        climate: {
          expression: 'explaining',
          text: "Steady northeast trade winds keep the islands breezy and pleasant, though late summer brings the Atlantic hurricane season.",
        },
        landmarks: {
          expression: 'happy',
          text: "Climb up to Shirley Heights above English Harbour at sunset for one of the finest panoramic views in the entire Lesser Antilles.",
        },
        recap: {
          expression: 'proud',
          text: "Now let's uncover frigatebird balloons, Georgian naval stonework, and 365 beaches in Chapter 04.",
        },
      },
    },
    didYouKnow: {
      intro:
        'Soaring crimson-throated seabirds, living Georgian naval heritage, and a famous calendar-matching coastline give Antigua and Barbuda memorable claims to fame.',
      items: [
        {
          category: 'Nature',
          title: 'Barbuda’s Codrington Lagoon Hosts Thousands of Frigatebirds',
          detail:
            'Accessible only by boat through mangrove channels, Barbuda’s **Frigate Bird Sanctuary** is one of the largest nesting colonies of magnificent frigatebirds (*Fregata magnificens*) in the Western Hemisphere—famous for males inflating bright red throat pouches during courtship.',
        },
        {
          category: 'Architecture',
          title: 'Nelson’s Dockyard Is the World’s Only Continuously Working Georgian Naval Dockyard',
          detail:
            'Inscribed as a **UNESCO World Heritage Site** in 2016, **Nelson’s Dockyard** at English Harbour still services yachts and tall ships inside 18th-century stone capstan houses, officers’ quarters, and sail lofts.',
        },
        {
          category: 'Geography',
          title: 'A Beach for Every Day of the Year—365 Beaches',
          detail:
            'Antigua’s deeply scalloped coral coastline actually counts **365 beaches**—ranging from powdery white arcs at Dickenson Bay to secluded coves tucked beneath rocky headlands.',
        },
      ],
      recap: [
        'Codrington Lagoon on Barbuda shelters one of the Americas’ largest frigatebird sanctuaries.',
        'UNESCO-listed Nelson’s Dockyard remains a functioning Georgian-era wooden-boat harbour.',
        'Antigua famously boasts 365 distinct sandy beaches around its indented coast.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Bright red bird pouches, 1700s naval workshops, and 365 beaches—Chapter 04 packs plenty of surprises.",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "When a male frigatebird puffs out that scarlet throat sac, it looks almost like a floating red balloon perched right in the mangroves.",
        },
        discoveriesB: {
          expression: 'happy',
          text: "And inside Nelson's Dockyard, modern sailboat crews still tie up alongside stone seawalls built more than two centuries ago.",
        },
        recap: {
          expression: 'proud',
          text: "Antigua and Barbuda is stamped in MY ATLAS. Ready to sail northwest to the coral cays of The Bahamas?",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Rising golden sun, Nelson's Dockyard, and Barbuda's frigatebirds—Antigua and Barbuda is stamped in MY ATLAS!",
  },
  sources: [
    {
      title: 'Antigua Naval Dockyard and Related Archaeological Sites',
      publisher: 'UNESCO World Heritage Centre',
      url: 'https://whc.unesco.org/en/list/1499',
      year: '2024',
    },
    {
      title: 'Antigua and Barbuda — National Symbols, History & Geography',
      publisher: 'Government of Antigua and Barbuda / Commonwealth Secretariat',
      url: 'https://thecommonwealth.org/our-member-countries/antigua-and-barbuda',
      year: '2024',
    },
    {
      title: 'Antigua and Barbuda Country Profile & Statistics',
      publisher: 'World Bank',
      url: 'https://www.worldbank.org/en/country/antiguaandbarbuda',
      year: '2023',
    },
  ],
};
