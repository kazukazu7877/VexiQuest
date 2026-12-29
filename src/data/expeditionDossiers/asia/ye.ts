import type { CountryExpeditionDossier } from '../../../types/expedition';

export const YEMEN_DOSSIER: CountryExpeditionDossier = {
  code: 'ye',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Known to ancient geographers as *Arabia Felix* ("Fortunate Arabia") for misty terraced coffee peaks catching Indian Ocean rain, frankincense caravans, mudbrick desert towers, and surreal Socotra dragon-blood trees, Yemen holds deep Arabian heritage.',
    locationExplanation:
      'Occupying the rugged southwestern corner of the **Arabian Peninsula**, Yemen borders Saudi Arabia to the north and Oman to the east, overlooking both the **Red Sea** (Bab el-Mandeb Strait) and the **Gulf of Aden / Arabian Sea**.',
    nationalHighlight:
      'UNESCO-listed **Old City of Sana’a** geometric window facades, 16th-century mudbrick skyscrapers of **Shibam**, ancient **Mocha** coffee heritage, and endemic umbrellas of **Socotra Island** distinguish Yemen.',
    krisA1: {
      expression: 'friendly',
      text: "Marhaba! Welcome to Yemen. Notice the clean emblem-free simplicity of these red, white, and black stripes—chosen directly to unite North and South Yemen into one republic.",
    },
    krisA2: {
      expression: 'explaining',
      text: "Look at where Yemen sits along global maritime geography: narrow **Bab el-Mandeb** guards the southern entrance between the Indian Ocean and the Red Sea right beside Socotra far out offshore.",
    },
    krisA3: {
      expression: 'curious',
      text: "Did you know the café word **mocha** comes straight from a Yemeni Red Sea harbour—or that mudbrick skyscrapers stood tall in desert Wadi Hadhramaut 400 years ago?",
    },
  },
  chapters: {
    flag: {
      intro:
        'Adopted on **22 May 1990**—the historic day the Yemen Arab Republic (North) and People’s Democratic Republic of Yemen (South) united—Yemen’s unadorned horizontal Arab Liberation tricolour intentionally omits central emblems.',
      adoptedDate: '22 May 1990 (Day of Yemeni Unification)',
      designerOrOrigin: 'Adopted by the unifying Republic of Yemen in 1990 combining North and South Arab Liberation stripes',
      overview:
        'Three equal horizontal stripes in 2:3 proportion—red on top, pure white in the middle, and jet black on the bottom—matching the Pan-Arab Liberation colours cleanly without stars, triangles, or crests.',
      symbolsAndColors: [
        {
          name: 'Top Red Band',
          hex: '#CE1126',
          proportionNote: 'Top horizontal third',
          officialMeaning:
            'Honours the bloodshed and sacrifice of generations striving for unity and freedom.',
        },
        {
          name: 'Middle White Band',
          hex: '#FFFFFF',
          proportionNote: 'Centre horizontal third',
          officialMeaning:
            'Represents peace, hope, and a bright future for the unified Yemeni people.',
        },
        {
          name: 'Bottom Black Band',
          hex: '#000000',
          proportionNote: 'Bottom horizontal third',
          officialMeaning:
            'Recalls dark past eras of division and oppression now left behind.',
        },
      ],
      evolution: [
        {
          era: '1962–1990',
          title: 'Separate North & South Republic Banners',
          summary:
            'North Yemen flew red-white-black with a single green star, while South Yemen flew the same three stripes alongside a sky-blue hoist triangle bearing a red star.',
          colors: ['#CE1126', '#FFFFFF', '#000000'],
          layout: 'horizontal',
        },
        {
          era: '1990–Present',
          title: 'Unified Republic of Yemen Flag',
          summary:
            'Both northern green star and southern blue triangle were removed cleanly on 22 May 1990 so neither side’s regional symbol took precedence.',
          colors: ['#CE1126', '#FFFFFF', '#000000'],
          layout: 'horizontal',
        },
      ],
      recap: [
        'Adopted cleanly on 22 May 1990 to mark the union of North and South Yemen.',
        'Shared red-white-black horizontal Arab Liberation colours appear without any central emblem or star.',
        'Removing previous stars symbolised equal national unity across both regions.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Yemen proves simplicity works brilliantly in vexillology—when North and South united in 1990, both removed their own stars so the clean tricolour spoke for everyone equally.",
        },
        anatomy: {
          expression: 'curious',
          text: "Careful on quizzes with **Egypt, Iraq, Syria, and Yemen**: same three red-white-black bands, yet **Yemen** alone keeps that crisp white middle stripe completely blank.",
        },
        meanings: {
          expression: 'happy',
          text: "White stretches uninterrupted right across the centre as a wish for unity and peace.",
        },
        evolution: {
          expression: 'explaining',
          text: "Before 1962, Mutawakkilite royal Yemen actually flew a completely red banner etched with a white scimitar and five stars.",
        },
        recap: {
          expression: 'determined',
          text: "Next stop Chapter 02—Queen of Sheba's Sabaean Marib Dam, frankincense trails, Mocha coffee ports, and Sana'a towers.",
        },
      },
    },
    history: {
      intro:
        'Anchored in legendary **Sabaean** (**Marib**) and **Himyarite** ancient spice kingdoms that controlled prized **frankincense** and **myrrh** trade, Yemen pioneered global **Arabica coffee cultivation** before modern division, 1990 unification, and recent conflict.',
      ancientRoots:
        'Nearly three millennia ago, the **Kingdom of Saba** built the stone-sluice **Great Dam of Marib** harnessing seasonal flash floods across irrigated desert fields—cementing Yemen’s classical fame as fertile spice-rich **Arabia Felix**.',
      milestones: [
        {
          period: '15th–18th Century',
          title: 'Global Monopoly on *Coffea arabica* & Port of Mocha',
          summary:
            'Highland Sufi monks and terraced mountain farmers cultivated domesticated coffee (*qahwa*) exported exclusively through Red Sea port **al-Makha (Mocha)**, giving the world both brewed coffee culture and the chocolate-coffee term "mocha."',
        },
        {
          period: '1839–1967',
          title: 'Ottoman Highlands, British Aden & Twin Republics',
          summary:
            'Britain seized southern strategic coaling port **Aden (1839)** while northern Imams and Ottoman forces contested mountains—creating separate **North Yemen (1962)** and **South Yemen (1967)** states for decades.',
        },
        {
          period: '1990–Present',
          title: '1990 Unification & Ongoing Conflict Challenges',
          summary:
            'North and South merged peacefully on **22 May 1990**, though prolonged civil conflict since **2014** has caused severe humanitarian hardship across ancient highland towns and coastal ports.',
          keyFigure: 'Ali Abdullah Saleh (first president of unified Yemen)',
        },
      ],
      modernNation:
        'Despite profound humanitarian pressures and fragmented governance in recent years, Yemeni communities continue preserving terraced agriculture, coastal fisheries, and irreplaceable UNESCO architectural heritage.',
      recap: [
        'Ancient Sabaean engineers built Marib’s monumental flood-irrigation dam nearly 2,800 years ago.',
        'Highland Yemeni farmers and the port of Mocha launched global Arabica coffee commerce.',
        'North and South Yemen united into one republic on 22 May 1990.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Think about what ancient caravans carried northward out of Yemen—fragrant **frankincense resin** worth its weight in gold to temples across Rome and Greece.",
        },
        roots: {
          expression: 'curious',
          text: "Great stone sluice piers of the **Great Dam of Marib** still rise out of eastern sands—an engineering marvel capturing sudden monsoon mountain torrents.",
        },
        timeline: {
          expression: 'surprised',
          text: "For over two centuries, **Yemen guarded whole viable coffee beans strictly**, steaming exports briefly so nobody else could sprout the prized tree elsewhere.",
        },
        modern: {
          expression: 'explaining',
          text: "Humanitarian agencies and local historians alike work tirelessly today trying to safeguard ancient adobe towns like Shibam and Sana'a amid hardship.",
        },
        recap: {
          expression: 'determined',
          text: "Let's climb cool misty terraced Sarat peaks down to Socotra Island's alien forests in Chapter 03.",
        },
      },
    },
    country: {
      intro:
        'Rising abruptly inland from scorching Red Sea **Tihamah** coastal flats into lush **Sarawat highland terraces** over 3,600 metres high—then dropping east into **Wadi Hadhramaut** desert canyons and Indian Ocean **Socotra**—Yemen exhibits striking vertical relief.',
      landscapeOverview:
        'West-facing monsoon winds lift moist Red Sea air over steep **Haraz** stone-terraced slopes reaching **Jabal an-Nabi Shu’ayb (3,666 m)**—the highest summit on the entire **Arabian Peninsula**—while eastern **Hadhramaut** limestone canyons carve past desert plateaus into the Arabian Sea.',
      climateAndEcosystems:
        'Cool rain-fed highland terraces grow famed shade coffee and *qat* amid juniper and acacia groves; far offshore in the Indian Ocean, isolated **Socotra Archipelago** evolved **over 300 endemic plant species** found nowhere else on Earth.',
      features: [
        {
          name: 'Jabal an-Nabi Shu’ayb & Haraz Terraced Highlands',
          category: 'Mountain',
          coords: [43.975, 15.279],
          metric: '3,666 m — highest mountain on the Arabian Peninsula',
          summary: 'Steep terraced agricultural peaks catching seasonal moisture just west of Sana’a.',
        },
        {
          name: 'Socotra Island Dragon-Blood Groves',
          category: 'Island',
          coords: [53.9, 12.5],
          metric: 'UNESCO ~3,796 km² island; ~37% plant species strictly endemic',
          summary: 'Isolated limestone island famed for mushroom-canopy *Dracaena cinnabari* trees and bottle-trunked desert roses.',
        },
        {
          name: 'Wadi Hadhramaut & Desert Canyon',
          category: 'Desert',
          coords: [48.626, 15.927],
          metric: '~160 km dry limestone gorge cutting across southern plateau',
          summary: 'Palms and fortified clay oasis cities lining steep canyon walls carved by ancient rivers.',
        },
      ],
      majorCities: [
        { name: 'Sana’a', role: 'Highland Constitutional Capital (~2,250 m altitude)', coords: [44.191, 15.3694] },
        { name: 'Aden', role: 'Historic Southern Volcanic-Crater Seaport', coords: [45.0187, 12.7855] },
        { name: 'Taiz', role: 'Highland Cultural & Coffee Region Hub', coords: [44.0178, 13.5789] },
        { name: 'Al Mukalla & Shibam', role: 'Arabian Sea Port & Hadhramaut Oasis Hub', coords: [49.1242, 14.5425] },
      ],
      recap: [
        'Jabal an-Nabi Shu’ayb (3,666 m) is the highest summit on the entire Arabian Peninsula.',
        'Steep Haraz stone terraces catch Indian Ocean rains that turn Yemen green amidst dry Arabia.',
        'Remote Socotra Island is a UNESCO biodiversity hotspot isolated from mainland Africa and Arabia.',
      ],
      krisCommentary: {
        intro: {
          expression: 'surprised',
          text: "Surprise—Sana'a sits way up around **2,250 metres altitude**, higher than Denver and Mexico City right inside Arabia.",
        },
        landscape: {
          expression: 'explaining',
          text: "On terraced Haraz hillsides, farmers carved thousands of stone retaining steps straight up cliffs to catch every drop of monsoon mist.",
        },
        climate: {
          expression: 'curious',
          text: "Scientists call distant **Socotra** the 'Galápagos of the Indian Ocean'—over a third of its weird umbrella trees exist nowhere else.",
        },
        landmarks: {
          expression: 'happy',
          text: "Meanwhile down on southern Aden's coast, historic neighbourhoods actually sit neatly inside the **blown-out volcanic crater** of an ancient sea mount.",
        },
        recap: {
          expression: 'determined',
          text: "Ready for 16th-century mudbrick skyscrapers, Mocha coffee history, and crimson tree resin in Chapter 04?",
        },
      },
    },
    didYouKnow: {
      intro:
        'Centuries-old sun-dried mud skyscrapers, crimson medicinal tree resin, and the birthplace of café Mocha reveal Yemen’s enduring ingenuity.',
      items: [
        {
          category: 'Architecture',
          title: 'Shibam’s Mudbrick Skyscrapers Rise 7–8 Storeys Out of the Desert',
          detail:
            'Nicknamed the **"Manhattan of the Desert"** and inscribed by **UNESCO in 1982**, the walled 16th-century oasis town of **Shibam** packs roughly **500 sun-dried mudbrick tower houses** rising up to **30 metres high** within a tight fortified grid.',
        },
        {
          category: 'Nature',
          title: 'Socotra’s Iconic Dragon-Blood Tree Bleeds Deep Crimson Sap',
          detail:
            'Shaped like giant upturned umbrellas to trap misty sea fog cleanly above dry limestone plateaus, Socotra’s endemic **dragon-blood trees** (*Dracaena cinnabari*) exude deep crimson resin historically prized for varnish, medicine, and violin lacquer.',
        },
        {
          category: 'Food',
          title: 'The Red Sea Port of *al-Makha* Inspired the Word "Mocha"',
          detail:
            'From the **15th to 18th centuries**, Yemen’s Red Sea port of **al-Makha (Mocha)** served as humanity’s leading hub shipping fragrant Yemeni highlands *Coffea arabica* beans—renowned for natural cocoa-like undertones that inspired modern **"mocha"** drinks.',
        },
      ],
      recap: [
        'UNESCO Shibam’s 16th-century mudbrick tower houses rise up to 30 metres over Hadhramaut sands.',
        'Socotra’s rare umbrella-canopy dragon-blood trees ooze bright red resin prized since antiquity.',
        'Global "Mocha" coffee takes its name straight from Yemen’s historic Red Sea port al-Makha.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Vertical mud skyscrapers older than European colonies and crimson-sap umbrella trees—welcome to Chapter 04.",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Each autumn in **Shibam**, families refresh outer white-lime rain coats on their towering mud walls just like crisp plaster skin keeping sun-baked clay dry for five hundred years.",
        },
        discoveriesB: {
          expression: 'curious',
          text: "Every time someone orders a café mocha, they're unknowingly naming **al-Makha** on Yemen's Red Sea shore.",
        },
        recap: {
          expression: 'proud',
          text: "Shukran! Yemen is stamped in MY ATLAS—completing all 47 sovereign countries across Asia and all 54 across Africa.",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Mudbrick skyscrapers of Shibam, Socotra’s dragon-blood umbrellas, and ancient Mocha—Yemen is stamped in MY ATLAS.",
  },
  sources: [
    { title: 'Old City of Sana’a, Old Walled City of Shibam & Socotra Archipelago', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/ye', year: '2024' },
    { title: 'Yemen Geography, Highlands & Arabian Peninsula Highest Point', publisher: 'World Bank / CIA World Factbook Archive / UN', url: 'https://data.worldbank.org/country/yemen-rep', year: '2023' },
    { title: 'History of Mocha Coffee & Sabaean Irrigation Heritage', publisher: 'Encyclopaedia Britannica', url: 'https://www.britannica.com/place/Yemen', year: '2024' },
  ],
};
