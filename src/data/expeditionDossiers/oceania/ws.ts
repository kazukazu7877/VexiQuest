import type { CountryExpeditionDossier } from '../../../types/expedition';

export const SAMOA_DOSSIER: CountryExpeditionDossier = {
  code: 'ws',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Anchored by emerald volcanic craters, forested lava cones, and open thatched *fale* villages across Polynesia, Samoa became the first Pacific Island state to regain independence in the twentieth century.',
    locationExplanation:
      'Located centrally in Polynesia northeast of Fiji and east of the International Date Line (roughly halfway between Hawaii and New Zealand), the Independent State of Samoa centres on two lush volcanic islands—**Upolu** and larger **Savai’i**.',
    nationalHighlight:
      'In December 2011 Samoa dramatically skipped an entire Friday across its calendar to realign clocks west of the International Date Line—and preserved *Fa’a Samoa* communal stewardship alongside ancestral *tatau* artistry.',
    krisA1: {
      expression: 'friendly',
      text: "Talofa! Welcome to Samoa! Notice that bright red canvas anchored cleanly in the upper corner by five unequal Southern Cross stars sparkling inside a deep royal blue rectangle!",
    },
    krisA2: {
      expression: 'explaining',
      text: "Look at Samoa sitting right on the edge of the International Date Line across central Polynesia—composed chiefly of lush volcanic Savai'i up northwest and lively Upolu cradling Apia harbour!",
    },
    krisA3: {
      expression: 'curious',
      text: "A nation that literally erased December 30, 2011 overnight and lent the word 'tattoo' to world dictionaries—ready to unlock all four Samoan chapters?",
    },
  },
  chapters: {
    flag: {
      intro:
        'Designed jointly by royal chiefs **Tupua Tamasese Meaʻole** and **Malietoa Tanumafili II** during Samoa’s Trusteeship steps toward liberty, the five-star Southern Cross edition debuted on 24 February 1949 and flew unchanged on Independence Day, 1 January 1962.',
      adoptedDate: '24 February 1949 (4-star base 26 May 1948; kept at independence 1 January 1962)',
      designerOrOrigin: 'Jointly crafted by Tupua Tamasese Meaʻole and Malietoa Tanumafili II',
      overview:
        'A crimson-red 1:2 flag bearing a royal-blue upper-hoist canton charged with the five white five-pointed stars of the Southern Cross constellation (Crux).',
      symbolsAndColors: [
        {
          name: 'Crimson Red Field',
          hex: '#CE1126',
          proportionNote: 'Principal 1:2 banner background',
          officialMeaning: 'Symbolises courage and the enduring patriotic spirit of the Samoan people.',
        },
        {
          name: 'Royal Blue Canton',
          hex: '#002B7F',
          proportionNote: 'Upper-hoist quarter',
          officialMeaning: 'Represents political freedom, clear Pacific skies, and integrity.',
        },
        {
          name: 'White Southern Cross Stars',
          hex: '#FFFFFF',
          proportionNote: 'Five unequal five-pointed white stars (four large + smaller fifth star)',
          officialMeaning:
            'Stands for purity of purpose while placing Samoa squarely inside the Southern Hemisphere’s Polynesian firmament alongside Australia and New Zealand.',
        },
      ],
      evolution: [
        {
          era: '1948–1949',
          title: 'Initial Four-Star Red and Blue Flag',
          summary:
            'Hoisted in May 1948 displaying four equal stars of Crux before lawmakers added the authentic dimmer fifth star (Epsilon Crucis) in February 1949.',
          colors: ['#CE1126', '#002B7F', '#FFFFFF'],
          layout: 'canton',
        },
        {
          era: '1962–Present',
          title: 'Independent State of Samoa Banner',
          summary:
            'Kept cleanly without colonial Union badges upon regaining independence on 1 January 1962 and dropping “Western” from the country’s name in 1997.',
          colors: ['#CE1126', '#002B7F', '#FFFFFF'],
          layout: 'canton',
        },
      ],
      recap: [
        'Co-designed in 1948–49 by Samoan leaders Tupua Tamasese Meaʻole and Malietoa Tanumafili II.',
        'Crimson symbolizes courage; blue stands for freedom; white Southern Cross denotes purity and south skies.',
        'First hoisted over an independent sovereign Pacific island republic on 1 January 1962.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Look how closely Samoa mirrors southern constellations right in its upper-left corner—yet leaves off any colonial British Union Jack completely!",
        },
        anatomy: {
          expression: 'curious',
          text: "Notice that tiny fifth white star tucked neatly right below the Cross's eastern star? Samoan legislators specifically added it in February 1949 so the real sky Crux pattern matched accurately!",
        },
        meanings: {
          expression: 'happy',
          text: "Courage in red, freedom in blue, and pure Polynesian stars overhead in white—three crisp meanings crafted right on home soil.",
        },
        evolution: {
          expression: 'explaining',
          text: "Between 1914 and 1962, administration fell under New Zealand League/UN mandate—which explains why Samoa's five-star layout pays respectful homage while asserting complete independence.",
        },
        recap: {
          expression: 'determined',
          text: "Flag inspected! Next stop Chapter 02—ancient Polynesian voyagers, nonviolent Mau marches, and Samoa's 1962 independence triumph.",
        },
      },
    },
    history: {
      intro:
        'Recognized by archaeologists and oral traditions as a vital cradle of central Polynesian seafaring, Samoa endured nineteenth-century imperial rivalries and colonial partition before achieving peaceful Pacific-leading independence in 1962.',
      ancientRoots:
        'By ~1000 BCE **Lapita potters** landed across Upolu’s submerged coastal bays (such as Mulifanua), seeding classic Ancestral **Polynesian** language, double-canoe engineering, and village chiefly council customs (*Fa’amatai*) before descendants radiated east across the Tahiti, Marquesas, Hawaii, and Aotearoa horizons.',
      milestones: [
        {
          period: '1899–1914',
          title: 'Tripartite Partition & German / New Zealand Rule',
          summary:
            'After decades of US–British–German naval meddling around Apia harbour, the 1899 Tripartite Convention partitioned the archipelago—awarding western islands to Germany (taken over by New Zealand troops in August 1914) and eastern Tutuila to the United States.',
        },
        {
          period: '1926–1936',
          title: 'The Peaceful *Mau* Independence Movement',
          summary:
            'Under the slogan *Samoa mo Samoa* (“Samoa for Samoans”), the grassroots **Mau** campaign organized strikes, boycotts, and dignified marches led by **Tupua Tamasese Lealofi III**—enduring tragedy when colonial police fired on peaceful marchers in Apia on 28 December 1929 (“Black Saturday”).',
          keyFigure: 'Tupua Tamasese Lealofi III',
        },
        {
          period: '1 January 1962–Present',
          title: 'First Independent Pacific Island Nation',
          summary:
            'Following sustained UN Trusteeship diplomacy, founding Prime Minister **Fiame Mataʻafa Faumuina Mulinuʻu II** guided Western Samoa to independence on **1 January 1962** (later led in 2021 by his daughter, Samoa’s first female Prime Minister Fiame Naomi Mataʻafa).',
          keyFigure: 'Fiame Mataʻafa Faumuina Mulinuʻu II',
        },
      ],
      modernNation:
        'Today Samoa balances clean agricultural exports (coconut oil, taro, cacao), remittances, green ecotourism, and peaceful constitutional transitions grounded in *Fa’a Samoa*.',
      recap: [
        'Ancient Upolu settlements formed a foundational heartland of Polynesian voyaging culture.',
        'The nonviolent Mau campaign anchored Samoan resistance against early-20th-century colonial governance.',
        'On 1 January 1962, Samoa became the first modern Pacific Island state to regain independence.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "No Pacific independence story stands taller than Samoa's dignified nonviolent Mau movement of the 1920s!",
        },
        roots: {
          expression: 'curious',
          text: "Back in 1889 right inside Apia harbour, British, German, and US warships glared at each other nearly firing—until a colossal tropical cyclone smashed all six ships onto the reefs, saving villagers from bombardment while Samoan swimmers rescued sailors!",
        },
        timeline: {
          expression: 'determined',
          text: "Even after peaceful high chief Tupua Tamasese Lealofi III was fatally shot during Black Saturday in 1929, his dying whisper pleaded with Samoans to keep peace without revenge.",
        },
        modern: {
          expression: 'happy',
          text: "That nonviolent discipline won freedom early in 1962—setting the independence blueprint followed across Oceania during the 1960s and 1970s!",
        },
        recap: {
          expression: 'excited',
          text: "Now let's climb volcanic Savai'i lava fields and peer inside lush emerald To-Sua Ocean Trench in Chapter 03!",
        },
      },
    },
    country: {
      intro:
        'Rising along an active volcanic chain across blue Polynesian seas, Samoa combines broad basalt shield cones, cascading jungle waterfalls, coastal coral lagoons, and dramatic blowholes.',
      landscapeOverview:
        'Two principal volcanic islands dominate: sparsely populated, rugged **Savai’i** climbs symmetrically to cloud-draped **Mount Silisili (1,858 m)** bordered by blackened 1905–1911 Matavanu basalt flows, while denser **Upolu** rises across jagged central ridges overlooking Apia’s natural bay, terraced valleys, and volcanic sinkholes.',
      climateAndEcosystems:
        'Southeast trade winds nourish humid tropical rainforests housing endemic tooth-billed pigeons (*manumea*) and flying foxes, ringed by vivid lagoon coral reefs and thundering southern **Alofaaga Blowholes**.',
      features: [
        {
          name: 'Mount Silisili (Savai’i Highland Massif)',
          category: 'Mountain',
          coords: [-172.48, -13.61],
          metric: '1,858 m (highest peak in Samoa)',
          summary: 'Volcanic cloud-forest massif capping broad Savai’i shield volcano amid dozens of mossy craters.',
        },
        {
          name: 'To-Sua Ocean Trench (Upolu)',
          category: 'Landmark',
          coords: [-171.462, -14.009],
          metric: '30-metre sunken turquoise lava-tube pool',
          summary: 'Dramatic collapsed volcanic sinkhole fed underground by coastal tidal seawater on southeastern Upolu.',
        },
        {
          name: 'Alofaaga Blowholes & Matavanu Lava Field',
          category: 'Coast',
          coords: [-172.52, -13.78],
          metric: 'Volcanic basalt ocean tubes & 1905–1911 crust',
          summary: 'Powerful Pacific swells shooting sea fountains skyward through coastal Savai’i lava fractures.',
        },
      ],
      majorCities: [
        { name: 'Apia (Upolu)', role: 'Harbour National Capital & Commerce Center', coords: [-171.7514, -13.8507] },
        { name: 'Salelologa (Savai’i)', role: 'Main Ferry Port & Commercial Gateway', coords: [-172.2167, -13.7333] },
        { name: 'Vaitele', role: 'Urban Suburb & Industrial Estate (Upolu)', coords: [-171.7970, -13.8330] },
      ],
      recap: [
        'Mount Silisili climbs to 1,858 metres atop rugged Savai’i’s broad volcanic shield.',
        'More populated Upolu holds harbour capital Apia, dense rainforests, and volcanic To-Sua Ocean Trench.',
        'Fresh early-1900s Matavanu basalt fields on Savai’i showcase living volcanic landscape formation.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Stand on the eastern end of Upolu looking northwest across Apolima Strait—Mount Silisili's broad shield dome rises like an ocean mountain giant out of Savai'i!",
        },
        landscape: {
          expression: 'surprised',
          text: "Wait until you look straight down a thirty-metre timber ladder into To-Sua Ocean Trench—collapsed volcanic roof rock filled smoothly with crystal turquoise Pacific surf from an underwater sea tunnel!",
        },
        climate: {
          expression: 'curious',
          text: "Between 1905 and 1911, Savai'i's Mount Matavanu oozed glowing lava rivers cleanly over coastal villages toward Saleaula—leaving stone church walls poking eerily out of hardened rock!",
        },
        landmarks: {
          expression: 'happy',
          text: "Notice everyday Samoan open-sided thatched *fale* houses set cleanly along coastal lawns: zero solid walls lets cool ocean breezes circulate calmly day and night!",
        },
        recap: {
          expression: 'proud',
          text: "Wait until Chapter 04—check the missing Friday of December 2011 and the true root of the word 'tattoo'!",
        },
      },
    },
    didYouKnow: {
      intro:
        'A skipped calendar day across time zones, global linguistic heritage, and treasured *Tusitala* literary hills wrap up Samoa.',
      items: [
        {
          category: 'Geography',
          title: 'Samoa Deleted Friday, 30 December 2011 Overnight',
          detail:
            'Because neighbouring Australia and New Zealand lay nearly a full day ahead west of the International Date Line while Samoa stood at `UTC-11` (losing shared business days each week!), Parliament shifted time zones instantly to `UTC+13`—jumping directly from midnight 29 December 2011 to 31 December!',
        },
        {
          category: 'Tradition',
          title: 'Ancestral *Tatau* Art Gave English the Word “Tattoo”',
          detail:
            'Crafted over unbroken two-to-three millennia using hand-tapped serrated boar-tooth and turtle-shell combs dipped in candlenut soot—the sweeping geometric male *pe’a* and female *malu*—Samoan *tatau* entered English dictionaries after 18th-century Pacific voyages.',
        },
        {
          category: 'Culture',
          title: 'Robert Louis Stevenson (“Tusitala”) & *Fa’a Samoa*',
          detail:
            'Author of *Treasure Island* and *Strange Case of Dr Jekyll and Mr Hyde*, Scottish writer Robert Louis Stevenson lived his final years outside Apia—honoured lovingly by Samoans as **Tusitala** (“Teller of Tales”) atop green Mount Vaea.',
        },
      ],
      recap: [
        'In December 2011, Samoa jumped directly from 29 to 31 December to align clocks with Pacific neighbours.',
        'Traditional *tatau* (*pe’a* and *malu*) percussion tattooing coined the English word “tattoo.”',
        'Samoans honoured novelist Robert Louis Stevenson as Tusitala (“Teller of Tales”) beside Mount Vaea.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "What happens if someone had a birthday on December 30, 2011 in Samoa? Let's find out in Chapter 04!",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "True story! When Samoan clocks chimed midnight Thursday, December 29, 2011, they rolled straight onto Saturday morning December 31—so employers legally guaranteed wages even for that skipped Friday!",
        },
        discoveriesB: {
          expression: 'happy',
          text: "And whenever craftsmen apply traditional tatau with rhythmic bone-comb tapping—'tap-tap-tap'—no electrical machine comes near that timeless Polynesian ceremonial art!",
        },
        recap: {
          expression: 'proud',
          text: "Fa'afetai! Samoa is stamped in MY ATLAS! Ready to cross west to volcanic Guadalcanal and the 900 Solomon Islands next?",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Red-and-blue Southern Cross, 1962 independence trailblazer, and skipped December 30th—Samoa is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Government of Samoa — Flag, Constitution & Time Zone Change', publisher: 'Ministry of the Prime Minister and Cabinet (samoagovt.ws)', url: 'https://www.samoagovt.ws', year: '2024' },
    { title: 'Samoa: Fa’amatai, Mau Heritage & Polynesian Roots', publisher: 'Manatū Taonga / Te Ara Encyclopedia & UNESCO Pacific', url: 'https://whc.unesco.org', year: '2024' },
    { title: 'Samoa Country Overview & Population', publisher: 'Samoa Bureau of Statistics / World Bank', url: 'https://www.worldbank.org/en/country/samoa', year: '2023' },
  ],
};
