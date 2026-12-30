import type { CountryExpeditionDossier } from '../../../types/expedition';

export const TRINIDAD_AND_TOBAGO_DOSSIER: CountryExpeditionDossier = {
  code: 'tt',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Sitting just off South America’s northeastern coast, the twin-island republic of Trinidad and Tobago blends lively Carnival rhythms, ancient rainforest ridges, and rich natural energy reserves.',
    locationExplanation:
      'Anchored at the southern end of the Lesser Antilles only 11 kilometres from Venezuela across the Gulf of Paria, larger industrial **Trinidad** pairs with smaller reef-ringed **Tobago**.',
    nationalHighlight:
      'Birthplace of the **steelpan**—the only acoustic musical instrument invented in the 20th century—and home to La Brea’s **Pitch Lake**, Earth’s largest natural deposit of liquid asphalt.',
    krisA1: {
      expression: 'friendly',
      text: "Welcome to Trinidad and Tobago! You can call me Mr. Kris. Look at that bold crimson flag—a sharp black-and-white diagonal stripe cuts right across it.",
    },
    krisA2: {
      expression: 'explaining',
      text: "Spot the islands right at the bottom of the Caribbean chain: Trinidad sits just 11 kilometres off Venezuela, with smaller Tobago just to the northeast.",
    },
    krisA3: {
      expression: 'curious',
      text: "The world's biggest natural asphalt lake, the birthplace of the steelpan, and the oldest protected forest reserve in the Western Hemisphere—shall we dive in?",
    },
  },
  chapters: {
    flag: {
      intro:
        'Adopted at independence on **31 August 1962**, the national flag of Trinidad and Tobago was designed by renowned local artist **Carlisle Chang**.',
      adoptedDate: '31 August 1962',
      designerOrOrigin: 'Carlisle Chang (Trinidadian artist, 1962)',
      overview:
        'A **3:5** crimson red field crossed diagonally from upper hoist to lower fly by a black band edged in white, uniting three symbolic elements: earth, water, and fire.',
      symbolsAndColors: [
        {
          name: 'Crimson Red Field',
          hex: '#CE1126',
          proportionNote: 'Upper-fly and lower-hoist triangular fields',
          officialMeaning:
            'Represents the **vitality of the land and people**, the warmth and energy of the **sun**, and the courage and friendliness of Trinbagonians.',
        },
        {
          name: 'Black Diagonal Band',
          hex: '#000000',
          proportionNote: 'Central descending diagonal band',
          officialMeaning:
            'Symbolises the **dedication**, **unity**, and **strength** of the nation, as well as the rich **earth** (including oil and Pitch Lake asphalt).',
        },
        {
          name: 'White Edge Borders',
          hex: '#FFFFFF',
          proportionNote: 'Crisp fimbriation flanking the black band',
          officialMeaning:
            'Represents the **sea** that binds Trinidad and Tobago together, the **purity** of national aspirations, and the equality of all citizens.',
        },
      ],
      evolution: [
        {
          era: '1889–1962',
          title: 'British Colonial Blue & Red Ensigns',
          summary:
            'Trinidad and Tobago united as a single colony in 1889 under a British Blue Ensign bearing a circular harbour badge.',
          colors: ['#00247D', '#CE1126', '#FFFFFF'],
          layout: 'canton',
        },
        {
          era: '1962–Present',
          title: 'Carlisle Chang Diagonal National Flag',
          summary:
            'Raised on Independence Day, 31 August 1962, featuring the distinctive red, white, and black diagonal slash.',
          colors: ['#CE1126', '#FFFFFF', '#000000'],
          layout: 'emblem',
        },
      ],
      recap: [
        'Designed by Carlisle Chang and adopted at independence on 31 August 1962.',
        'Red stands for vitality and sunlight, black for earth and strength, and white for the sea and purity.',
        'Its upper-left to lower-right diagonal is the mirror-direction of Saint Kitts and Nevis.',
      ],
      krisCommentary: {
        intro: {
          expression: 'happy',
          text: "Artist Carlisle Chang wanted a flag that felt alive and energetic—and that bold diagonal slash delivers instant motion.",
        },
        anatomy: {
          expression: 'curious',
          text: "Handy memory trick: Trinidad and Tobago's diagonal drops from top-left to bottom-right, whereas Saint Kitts and Nevis rises from bottom-left to top-right.",
        },
        meanings: {
          expression: 'explaining',
          text: "Together the colours capture fire, earth, and water—red for sun and fire, black for rich earth, and white for the sea uniting both islands.",
        },
        evolution: {
          expression: 'proud',
          text: "Raised at midnight on 31 August 1962, Carlisle Chang's design has flown unchanged for over six decades.",
        },
        recap: {
          expression: 'determined',
          text: "Ready for Chapter 02? Let's trace Indigenous Carib roots, cosmopolitan heritage, and 1962 independence.",
        },
      },
    },
    history: {
      intro:
        'Settled by Indigenous **Arawak** and **Carib** peoples over 7,000 years ago, Trinidad and Tobago absorbed Spanish, French, British, African, Indian, Chinese, and Middle Eastern influences before winning independence in **1962**.',
      ancientRoots:
        'Trinidad (*Iëre*, "Land of the Hummingbird") and Tobago (*Tobago*, linked to tobacco) hold some of the earliest human sites in the Caribbean—including **Banwari Trace** (~5000 BCE)—before Christopher Columbus sighted both islands in **1498**.',
      milestones: [
        {
          period: '1783–1889',
          title: 'Plantations, Emancipation & Indenture',
          summary:
            'Spanish Trinidad welcomed French planters and enslaved Africans under the 1783 *Cédula de Población* before Britain seized Trinidad in **1797**. After **1834** emancipation, over 140,000 **Indian indentured workers** arrived—shaping a deeply multicultural society—before Trinidad and Tobago united administratively in **1889**.',
        },
        {
          period: '1907–1956',
          title: 'Oil Discovery & Eric Williams’ Independence Movement',
          summary:
            'Commercial **oil drilling** began in southern Trinidad in the early 1900s, while historian **Dr. Eric Williams** founded the People’s National Movement in **1956** to champion self-rule.',
          keyFigure: 'Dr. Eric Williams',
        },
        {
          period: '1962 & 1976–Present',
          title: 'Independence & Republic Status',
          summary:
            'Trinidad and Tobago became independent on **31 August 1962** and transitioned into a parliamentary republic on **1 August 1976**.',
          keyFigure: 'Sir Ellis Clarke (First President)',
        },
      ],
      modernNation:
        'Unique in the Caribbean for its energy-driven economy—natural gas, petrochemicals, and asphalt—alongside vibrant Carnival arts, cocoa, and Tobago eco-tourism.',
      recap: [
        'Trinidad’s Banwari Trace archaeological site dates back roughly 7,000 years.',
        'African, Indian, European, Chinese, and Indigenous roots shaped a uniquely diverse island culture.',
        'Led by Eric Williams, Trinidad and Tobago became independent in 1962 and a republic in 1976.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Few countries pack so many global cultures into two islands—African, South Asian, Indigenous, European, and Chinese traditions all meet here.",
        },
        roots: {
          expression: 'curious',
          text: "Trinidad was called 'Iëre'—Land of the Hummingbird—by its early inhabitants, and hummingbirds still shimmer on the national coat of arms.",
        },
        timeline: {
          expression: 'explaining',
          text: "In 1962, Oxford-trained historian Dr. Eric Williams guided Trinidad and Tobago into independence, famously telling the nation its future lay in its schools.",
        },
        modern: {
          expression: 'happy',
          text: "Unlike most Caribbean neighbours, Trinidad's oil and natural gas fields made it an industrial and financial hub of the southern Caribbean.",
        },
        recap: {
          expression: 'determined',
          text: "Let's explore Chapter 03—scarlet ibis wetlands, the Northern Range, and Tobago's ancient forest reserve.",
        },
      },
    },
    country: {
      intro:
        'Geologically an extension of South America’s coastal Andes rather than a volcanic arc, **Trinidad** (4,768 km²) and **Tobago** (300 km²) feature lush mountain ranges, mangrove swamps, and coral reefs.',
      landscapeOverview:
        'In northern Trinidad, the misty **Northern Range** rises to **El Cerro del Aripo (940 m)** above fertile central plains, the **Caroni Swamp** mangroves, and southern oil-and-asphalt hills. Thirty-two kilometres northeast, **Tobago** is bisected by the **Main Ridge** forest spine overlooking coral bays like **Buccoo Reef**.',
      climateAndEcosystems:
        'Warm tropical trade winds fuel lush rainforests, leatherback turtle nesting beaches at **Matura**, and flocks of bright **scarlet ibis**—Trinidad’s national bird—roosting at dusk in Caroni Swamp.',
      features: [
        {
          name: 'Pitch Lake (La Brea)',
          category: 'Lake',
          coords: [-61.6283, 10.2333],
          metric: '~40 hectares, 76 m deep natural asphalt',
          summary: 'The world’s largest natural deposit of liquid asphalt, continuously replenished from deep underground.',
        },
        {
          name: 'Caroni Swamp',
          category: 'National Park',
          coords: [-61.45, 10.5833],
          metric: '5,600-hectare estuarine mangrove sanctuary',
          summary: 'Protected wetland famous for thousands of crimson scarlet ibis returning each sunset.',
        },
        {
          name: 'Tobago Main Ridge Forest Reserve',
          category: 'National Park',
          coords: [-60.62, 11.29],
          metric: 'Protected continuously since 1776',
          summary: 'The oldest legally protected forest reserve in the Western Hemisphere, sheltering white-tailed sabrewing hummingbirds.',
        },
      ],
      majorCities: [
        { name: 'Port of Spain', role: 'National Capital & Carnival Hub', coords: [-61.5086, 10.6549] },
        { name: 'San Fernando', role: 'Southern Energy & Industrial City', coords: [-61.4589, 10.2797] },
        { name: 'Scarborough', role: 'Capital & Port of Tobago', coords: [-60.735, 11.1822] },
      ],
      recap: [
        'Trinidad’s Northern Range peaks at 940-metre El Cerro del Aripo.',
        'La Brea’s Pitch Lake is Earth’s largest natural asphalt deposit.',
        'Tobago’s Main Ridge (1776) is the oldest protected forest reserve in the Western Hemisphere.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Unlike Saint Lucia or Saint Vincent, Trinidad isn't an active volcano—millions of years ago it broke right off South America's Orinoco delta edge.",
        },
        landscape: {
          expression: 'surprised',
          text: "At dusk in Caroni Swamp, hundreds of bright red scarlet ibis fly in together and turn whole green mangrove trees glowing crimson.",
        },
        climate: {
          expression: 'proud',
          text: "Tobago protected its Main Ridge rainforest back in 1776 to safeguard rainfall—making it the oldest forest reserve in the Americas.",
        },
        landmarks: {
          expression: 'curious',
          text: "And down in La Brea, you can actually walk across the rubbery crust of Pitch Lake—natural asphalt that paved streets from London to New York.",
        },
        recap: {
          expression: 'happy',
          text: "Now let's strike up the band in Chapter 04 with the invention of the steelpan and Trinidad Carnival.",
        },
      },
    },
    didYouKnow: {
      intro:
        'A 20th-century musical invention hammered from oil drums, a bubbling lake of natural tar, and world-famous Carnival creativity define Trinidad and Tobago.',
      items: [
        {
          category: 'Innovation',
          title: 'Birthplace of the Steelpan (Only 20th-Century Acoustic Instrument)',
          detail:
            'In the 1930s–1940s, innovative musicians in Port of Spain—including **Winston "Spree" Simon** and **Ellie Mannette**—transformed discarded 55-gallon steel oil drums into tuned melodic **steelpans**, creating the only new acoustic instrument invented in the 20th century.',
        },
        {
          category: 'Geography',
          title: 'Earth’s Largest Natural Asphalt Deposit at Pitch Lake',
          detail:
            'Containing an estimated 10 million tonnes of natural bitumen, **Pitch Lake** at La Brea has supplied durable road-paving asphalt around the globe since the 19th century—and even Sir Walter Raleigh caulked his ships there in **1595**.',
        },
        {
          category: 'Culture',
          title: 'Home of Calypso, Soca & World-Renowned Carnival',
          detail:
            'Trinidad’s annual **Carnival**—filled with towering feathered masquerade bands, witty **Calypso** storytelling, and high-energy **Soca**—is celebrated worldwide as a masterwork of Caribbean music and street theatre.',
        },
      ],
      recap: [
        'Trinidadian musicians invented the steelpan from oil drums—the only 20th-century acoustic instrument.',
        'La Brea’s Pitch Lake is Earth’s largest natural asphalt lake.',
        'Trinidad and Tobago is the cradle of Calypso, Soca, and Limbo dance.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Imagine turning an empty industrial oil drum into a shimmering orchestra instrument—only Trinidad could pull that off.",
        },
        discoveriesA: {
          expression: 'proud',
          text: "When colonial authorities banned traditional skin drums in the early 1900s, Port of Spain youth hammered biscuit tins and oil drums until they sang every musical note.",
        },
        discoveriesB: {
          expression: 'happy',
          text: "And next time you drive down a smooth asphalt road, remember Sir Walter Raleigh used Trinidad's Pitch Lake tar to waterproof his wooden ships way back in 1595.",
        },
        recap: {
          expression: 'proud',
          text: "Trinidad and Tobago is stamped in MY ATLAS. Next, we cross onto the South American mainland—starting with lush Guyana.",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Steelpan melodies, Pitch Lake asphalt, and scarlet ibis—Trinidad and Tobago is stamped in MY ATLAS.",
  },
  sources: [
    { title: 'Trinidad and Tobago Country Profile & History', publisher: 'Encyclopædia Britannica', url: 'https://www.britannica.com/place/Trinidad-and-Tobago', year: '2024' },
    { title: 'Tobago Main Ridge Forest Reserve & National Heritage', publisher: 'UNESCO World Heritage Tentative List', url: 'https://whc.unesco.org/en/tentativelists/5646/', year: '2024' },
    { title: 'Trinidad and Tobago Economic & Country Overview', publisher: 'World Bank', url: 'https://www.worldbank.org/en/country/caribbean', year: '2024' },
  ],
};
