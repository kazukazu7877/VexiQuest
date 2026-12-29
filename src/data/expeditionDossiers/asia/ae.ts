import type { CountryExpeditionDossier } from '../../../types/expedition';

export const UAE_DOSSIER: CountryExpeditionDossier = {
  code: 'ae',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Uniting seven desert-and-maritime emirates from turquoise Gulf pearl lagoons and the vast **Rub’ al Khali** dunes to rugged **Hajar Mountain** wadis, the United Arab Emirates transformed ancient seafaring towns into a futuristic global hub.',
    locationExplanation:
      'Positioned on the southeastern tip of the **Arabian Peninsula**, the UAE borders Saudi Arabia to the south and west and Oman to the east, facing both the Persian Gulf and the Gulf of Oman.',
    nationalHighlight:
      'Founded by **Sheikh Zayed bin Sultan Al Nahyan** on **2 December 1971**, the federation stretches from UNESCO **Al Ain** desert oases and coral islands to **Burj Khalifa** and the Arab world’s first interplanetary **Hope Probe**.',
    krisA1: {
      expression: 'friendly',
      text: "Marhaba! Welcome to the United Arab Emirates. Look closely at those four bold Pan-Arab colours—inspired directly by lines from an Arab poem.",
    },
    krisA2: {
      expression: 'explaining',
      text: "Check the coastline along the Persian Gulf: seven emirates—**Abu Dhabi, Dubai, Sharjah, Ajman, Umm Al Quwain, Ras Al Khaimah, and Fujairah**—share both Gulf sands and rugged rocky eastern mountains.",
    },
    krisA3: {
      expression: 'curious',
      text: "How did traditional wooden dhow pearl-diving ports launch **Burj Khalifa** and a spacecraft to **Mars** inside just fifty years? Let's explore.",
    },
  },
  chapters: {
    flag: {
      intro:
        'Adopted upon federation on **2 December 1971**, the UAE national flag was created by **19-year-old Emirati designer Abdullah Mohammed Al Maainah**, winning a nationwide competition ahead of independence.',
      adoptedDate: '2 December 1971',
      designerOrOrigin: 'Designed in 1971 by Abdullah Mohammed Al Maainah, winning among over 1,030 contest entries',
      overview:
        'A 1:2 flag featuring a vertical crimson-red band (`1/4` width) at the hoist alongside three equal horizontal stripes of green (top), white (middle), and black (bottom).',
      symbolsAndColors: [
        {
          name: 'Red Vertical Hoist Band',
          hex: '#FF0000',
          proportionNote: 'Left vertical quarter across full height',
          officialMeaning:
            'Honours courage, strength, and the bravery of past generations, while uniting the historic red flags previously flown individually by the Trucial Emirates.',
        },
        {
          name: 'Green Stripe',
          hex: '#00732F',
          proportionNote: 'Top horizontal band',
          officialMeaning:
            'Symbolises hope, joy, optimism, and flourishing growth across the desert nation.',
        },
        {
          name: 'White & Black Stripes',
          hex: '#FFFFFF',
          proportionNote: 'Middle white and bottom black horizontal bands',
          officialMeaning:
            'Following classic verses by 14th-century Arab poet **Safi al-Din al-Hilli**, white signifies peace, cleanliness, and charitable deeds, while black represents strength of mind and courage.',
        },
      ],
      evolution: [
        {
          era: '1820–1971',
          title: 'Trucial States White-Edged Red Maritime Banners',
          summary:
            'Under maritime treaties, the coastal Trucial Sheikhdoms each flew red fields edged or centred in white before uniting.',
          colors: ['#CE1126', '#FFFFFF'],
          layout: 'vertical',
        },
        {
          era: '1971–Present',
          title: 'Unified UAE Four-Colour Pan-Arab Flag',
          summary:
            'Unfurled personally by Sheikh Zayed on 2 December 1971 at Union House in Dubai when the federation was born.',
          colors: ['#FF0000', '#00732F', '#FFFFFF', '#000000'],
          layout: 'canton',
        },
      ],
      recap: [
        'Designed in 1971 by young Emirati Abdullah Mohammed Al Maainah for the federation’s launch.',
        'Vertical red joins horizontal green, white, and black matching classical Pan-Arab colours.',
        'Red links back directly to the historic maritime banners of the seven individual emirates.',
      ],
      krisCommentary: {
        intro: {
          expression: 'surprised',
          text: "Imagine winning a national flag design contest when you're only **19 years old**—Abdullah Mohammed Al Maainah picked the right moment.",
        },
        anatomy: {
          expression: 'explaining',
          text: "Compare the UAE and **Kuwait** side by side: Kuwait slants its black trapezoid inward on the hoist, whereas the UAE plants a crisp vertical crimson rectangle across the entire left edge.",
        },
        meanings: {
          expression: 'curious',
          text: "Before 1971, each emirate flew white-and-red flags individually, so placing red vertically along the flagpole cleanly **binds every emirate together**.",
        },
        evolution: {
          expression: 'happy',
          text: "Every **3 November**, Emiratis celebrate **UAE Flag Day**, raising flags simultaneously at schools, offices, and desert camps nationwide.",
        },
        recap: {
          expression: 'determined',
          text: "Next stop Chapter 02—4,500-year-old Umm an-Nar Bronze Age tombs, dhow pearl fleets, and Sheikh Zayed's 1971 union.",
        },
      },
    },
    history: {
      intro:
        'Long before glass towers rose beside Dubai Creek, Bronze Age **Magan** copper traders, medieval **Julfar** maritime navigators, and resilient **pearl-diving fleets** sustained coastal towns that united cleanly as one federation in **December 1971**.',
      ancientRoots:
        'Archaeological mounds at UNESCO-listed **Al Ain (Hili & Hafit)** reveal thriving **Bronze Age** oasis farming powered over 3,000 years ago by underground *aflaj* gravity irrigation canals alongside copper exports across Mesopotamia.',
      milestones: [
        {
          period: '18th–Early 20th Century',
          title: 'Maritime Trucial Sheikhdoms & Natural Pearl Economy',
          summary:
            'Seasonal **pearl diving** (*ghaus*) supported coastal families across **Abu Dhabi**, **Dubai**, and **Sharjah** for centuries before cultured Japanese pearls and global depression reshaped Gulf trade in the 1930s.',
        },
        {
          period: '1958–1971',
          title: 'Oil Discovery & Historic Union of Seven Emirates',
          summary:
            'Following offshore oil discovery in **1958** and Britain’s planned Gulf withdrawal, **Sheikh Zayed bin Sultan Al Nahyan** (Abu Dhabi) and **Sheikh Rashid bin Saeed Al Maktoum** (Dubai) forged the **United Arab Emirates** on **2 December 1971** (with Ras Al Khaimah joining **10 February 1972**).',
          keyFigure: 'Sheikh Zayed bin Sultan Al Nahyan & Sheikh Rashid bin Saeed Al Maktoum',
        },
        {
          period: '1971–Present',
          title: 'Global Logistics, Renewables & Interplanetary Research',
          summary:
            'Investing hydrocarbon wealth into ports (**Jebel Ali**), clean solar parks (**Noor Abu Dhabi** / **Mohammed bin Rashid Solar Park**), cultural museums (**Louvre Abu Dhabi**), and the **2021 Mars Hope Probe**, the UAE diversified rapidly.',
        },
      ],
      modernNation:
        'A federation of **seven hereditary emirates** balancing hydrocarbon energy with global aviation, shipping, renewable energy research, and cosmopolitan multicultural cities where expatriates form over 85% of residents.',
      recap: [
        'Al Ain’s 3,000-year-old aflaj water channels prove deep prehistoric desert engineering.',
        'Natural Gulf pearl diving shaped coastal Emirati society right up until oil transformed the economy.',
        'Sheikh Zayed united six emirates on 2 December 1971, with Ras Al Khaimah completing seven in February 1972.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Folks often imagine Gulf history started when skyscrapers appeared—actually ancient **Al Ain** date farms thrived here when pyramids rose in Egypt.",
        },
        roots: {
          expression: 'curious',
          text: "Inside **Al Ain Oasis**, farmers still use gravity-fed underground stone **aflaj** water channels so mountain water travels underground without evaporating under fierce desert heat.",
        },
        timeline: {
          expression: 'happy',
          text: "Note one neat calendar detail: **six emirates** signed on 2 December 1971, and **Ras Al Khaimah** joined two months later in February 1972 to make all **seven**.",
        },
        modern: {
          expression: 'surprised',
          text: "When the UAE's **Hope Probe** entered Mars orbit in February 2021, it marked the **first interplanetary space mission by any Arab country**.",
        },
        recap: {
          expression: 'determined',
          text: "Explore towering crimson Liwa sand dunes, rocky Jebel Jais peaks, and pink mangrove lagoons in Chapter 03.",
        },
      },
    },
    country: {
      intro:
        'Sweeping from deep orange crescent dunes of the **Empty Quarter** (*Rub’ al Khali*) northward along coral-fringed Gulf lagoons to sharp dark **Hajar Mountain** cliffs dipping cleanly into the Gulf of Oman, the UAE packs striking contrasts.',
      landscapeOverview:
        'Western and southern **Abu Dhabi** unfold into vast rolling sand seas—crowned near **Liwa Oasis** by towering **Moreeb Dune**—while northeastern emirates cross alluvial gravel plains toward jagged ophiolite ridges of the **Hajar Mountains**, peaking in **Ras Al Khaimah** at **Jebel Jais (1,934 m, highest point inside the UAE)**.',
      climateAndEcosystems:
        'Hyper-arid desert summers can top +45 °C beside warm shallow Persian Gulf bays, yet mild winters host coastal **grey mangrove** reserves (*Avicennia marina*), **Sir Bani Yas** wildlife sanctuaries, **Arabian oryx** reintroductions, and nesting hawksbill sea turtles.',
      features: [
        {
          name: 'Liwa Oasis & Rub’ al Khali Dunes',
          category: 'Desert',
          coords: [53.78, 23.13],
          metric: 'Dunes towering ~200–300 m high (Moreeb Dune)',
          summary: 'A crescent arc of emerald date palms fed by shallow groundwater beneath gigantic iron-red sand dunes.',
        },
        {
          name: 'Hajar Mountains & Jebel Jais',
          category: 'Mountain',
          coords: [56.178, 25.955],
          metric: '1,934 m summit elevation on UAE territory',
          summary: 'Ancient dark oceanic-crust mountain range carved by seasonal rainwater canyons (*wadis*) along Fujairah and Ras Al Khaimah.',
        },
        {
          name: 'Al Ain Oases & Jebel Hafeet',
          category: 'Landmark',
          coords: [55.77, 24.06],
          metric: 'UNESCO World Heritage oasis & aflaj irrigation system (~1,249 m peak nearby)',
          summary: 'Historic inland garden city sheltering hundreds of thousands of date palms beneath limestone crags.',
        },
      ],
      majorCities: [
        { name: 'Abu Dhabi', role: 'Island National Capital & Largest Emirate', coords: [54.3773, 24.4539] },
        { name: 'Dubai', role: 'Global Aviation, Trade & Finance Hub', coords: [55.2708, 25.2048] },
        { name: 'Sharjah', role: 'Cultural Capital Spanning Both Gulf Coasts', coords: [55.4033, 25.3463] },
        { name: 'Fujairah & Ras Al Khaimah', role: 'Eastern Gulf of Oman & Northern Hajar Hubs', coords: [56.3265, 25.1288] },
      ],
      recap: [
        'Southern UAE borders Earth’s largest continuous sand sea, the Rub’ al Khali (Empty Quarter).',
        'Jebel Jais in the Hajar Mountains reaches 1,934 m along the northern border.',
        'Fujairah faces the Gulf of Oman directly outside the Strait of Hormuz while Sharjah spans both coasts.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Look carefully at **Fujairah** on the eastern map edge—it sits outside the Strait of Hormuz directly along the Indian Ocean's Gulf of Oman.",
        },
        landscape: {
          expression: 'surprised',
          text: "Notice **Sharjah** too: it's the only emirate touching **both** the Persian Gulf on the west and the Gulf of Oman through coastal enclaves like Khor Fakkan.",
        },
        climate: {
          expression: 'curious',
          text: "Natural coastal **mangrove forests** around Abu Dhabi actually trap desert carbon and shelter juvenile fish and pink flamingos right near downtown skyscrapers.",
        },
        landmarks: {
          expression: 'happy',
          text: "Out in desert conservation parks, once-extinct-in-the-wild **Arabian oryx** now roam freely under Sheikh Zayed's early wildlife rescue initiatives.",
        },
        recap: {
          expression: 'determined',
          text: "Discover Earth's tallest tower, Mars orbit milestones, and Emirati *Al-Ayyala* folk poetry in Chapter 04.",
        },
      },
    },
    didYouKnow: {
      intro:
        'Record-breaking vertical engineering, Arabian wildlife recovery, and Emirati oral traditions show how heritage meets rapid innovation.',
      items: [
        {
          category: 'Architecture',
          title: 'Burj Khalifa Reaches 828 Metres Above Downtown Dubai',
          detail:
            'Inaugurated in **January 2010** and inspired structurally by the spiral geometry of a regional desert spider lily (*Hymenocallis*), **Burj Khalifa** remains Earth’s tallest structure at **828 metres (163 habitable floors)**—nearly twice as tall as New York’s Empire State Building.',
        },
        {
          category: 'Innovation',
          title: 'The Mars Hope Probe Marked the Arab World’s First Interplanetary Mission',
          detail:
            'Developed by Emirati engineers at the **Mohammed Bin Rashid Space Centre** and launched in **2020**, the **Hope (*Al-Amal*)** orbiter reached **Mars** on **9 February 2021**—making the UAE the fifth space entity worldwide to achieve Mars orbit and first in the Arab world.',
        },
        {
          category: 'Nature',
          title: 'Abu Dhabi Helped Save the Arabian Oryx from Total Extinction',
          detail:
            'When poaching drove wild **Arabian oryx**—the desert antelope behind unicorn legends—to extinction in the wild in **1972**, conservation breeding begun in Abu Dhabi and regional reserves successfully restored thousands across protected Arabian habitats.',
        },
      ],
      recap: [
        'Dubai’s 828-m Burj Khalifa stands as the tallest freestanding human-made structure on Earth.',
        'The 2021 Mars Hope orbiter gathers daily global atmospheric weather data around Mars.',
        'Captive breeding saved the white Arabian oryx after wild extinction in the early 1970s.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "From 828-metre steel-and-glass spires down to Mars orbits and desert wildlife rescues—here is Chapter 04.",
        },
        discoveriesA: {
          expression: 'curious',
          text: "Look closely at **Burj Khalifa** from above: three stepped wing lobes wind upward gently to confuse swirling desert wind gusts cleanly.",
        },
        discoveriesB: {
          expression: 'happy',
          text: "Saving the **Arabian oryx** remains one of modern conservation's proudest comebacks—going from *Extinct in the Wild* cleanly back to healthy wild herds.",
        },
        recap: {
          expression: 'proud',
          text: "Shukran! The United Arab Emirates is stamped cleanly in MY ATLAS. Next stop across the southwest Arabian corner—ancient Yemen.",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Al Ain’s aflaj oasis canals, seven unified emirates, and the Mars Hope Probe—the UAE is stamped in MY ATLAS.",
  },
  sources: [
    { title: 'Cultural Sites of Al Ain (Hafit, Hili, Bidaa Bint Saud & Oases Areas)', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/list/1343/', year: '2024' },
    { title: 'Emirates Mars Mission — Hope Probe Science Overview', publisher: 'UAE Space Agency / MBRSC', url: 'https://www.emiratesmarsmission.ae', year: '2023' },
    { title: 'History of the UAE National Flag & Federation', publisher: 'Official UAE Government Portal (u.ae)', url: 'https://u.ae/en/about-the-uae/the-uae-flag', year: '2023' },
  ],
};
