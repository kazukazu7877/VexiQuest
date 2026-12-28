import type { CountryExpeditionDossier } from '../../../types/expedition';

export const MONGOLIA_DOSSIER: CountryExpeditionDossier = {
  code: 'mn',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Spanning endless windswept grassy steppes, snowy **Altai** glacier peaks, and red fossil-rich **Gobi Desert** sandstone canyons, landlocked Mongolia preserves timeless nomadic heritage alongside memories of Earth’s largest contiguous land empire.',
    locationExplanation:
      'Tucked cleanly across inner **Eastern Asia** sandwiched strictly between Russia across the north and China across the east, south, and west, Mongolia sits high upon the vast Central-East Asian Plateau.',
    nationalHighlight:
      'The intricate **Soyombo** golden emblem atop crimson and eternal sky blue, **Gobi Desert** dinosaur fossils, and portable circular felt **gers** define Mongolia.',
    krisA1: {
      expression: 'friendly',
      text: "Sain bainuu! Welcome to Mongolia! Examine that crisp golden symbol stacked neatly in the left crimson band—each geometric flame, sun, moon, triangle, and yin-yang piece of the **Soyombo** tells its own story!",
    },
    krisA2: {
      expression: 'explaining',
      text: "Zoom into Mongolia wedged snugly between giant Russia and China! Steppe capital Ulaanbaatar sits over 1,300 metres high—making it Earth's coldest national capital every winter!",
    },
    krisA3: {
      expression: 'curious',
      text: "Wait until you walk across dinosaur egg beds at the Flaming Cliffs and listen to a nomadic musician sing TWO musical notes simultaneously—let's start!",
    },
  },
  chapters: {
    flag: {
      intro:
        'Adopted in its clean democratic form under the **1992 Constitution**, Mongolia’s red–blue–red vertical banner pairs the historic **Eternal Blue Sky** (*Möngkh Khökh Tenger*) with the sacred multi-part golden **Soyombo** ideogram.',
      adoptedDate: '12 January 1992 (Soyombo triband pattern originated 1940–1945)',
      designerOrOrigin: 'Adapted from 1940 national design removing the 1945–1992 socialist star above the Soyombo',
      overview:
        'Three equal vertical stripes in 1:2 proportion—crimson red at the hoist, eternal sky blue at the centre, and crimson red at the fly—bearing a tall golden yellow Soyombo symbol in the hoist crimson band.',
      symbolsAndColors: [
        {
          name: 'Crimson Red Outer Bands',
          hex: '#DA2032',
          proportionNote: 'Hoist and fly vertical thirds',
          officialMeaning:
            'Symbolises hard work, courage, strength, and perpetual progress thriving across harsh steppe elements.',
        },
        {
          name: 'Central Eternal Sky Blue Stripe',
          hex: '#0066B3',
          proportionNote: 'Centre vertical third',
          officialMeaning:
            'Honours the sacred Mongolian **Eternal Blue Sky** (*Khökh Tenger*), symbolising loyalty, peace, and clear sky fidelity.',
        },
        {
          name: 'Golden *Soyombo* Symbol',
          hex: '#FFD900',
          proportionNote: 'Hoist stripe emblem stacking flame, sun, crescent, triangles, bars & *Arga-Bilig*',
          officialMeaning:
            'Created in 1686 by scholar **Zanabazar**: the three-tongued flame embodies past, present, and future prosperity; sun and crescent invoke eternity; two triangles warn vigilance against foes; horizontal bars represent honesty and uprightness; central paired fishes (*Arga-Bilig*) embody vigilance (eyes never shut!) and harmony; vertical walls protect the state like fortifications.',
        },
      ],
      evolution: [
        {
          era: '1911–1921',
          title: 'Bogd Khanate Yellow Imperial Soyombo Standard',
          summary:
            'Following collapse of the Qing dynasty, autonomous Bogd Khan Mongolia hoisted silk banners framed around Zanabazar’s sacred Soyombo emblem.',
          colors: ['#FFD900', '#DA2032', '#0066B3'],
          layout: 'emblem',
        },
        {
          era: '1945–1992',
          title: 'Mongolian People’s Republic Flag With Gold Star',
          summary:
            'Adopted during the socialist era featuring crimson-blue-crimson stripes with a five-pointed socialist gold star sitting directly atop the Soyombo flame.',
          colors: ['#DA2032', '#0066B3', '#FFD900'],
          layout: 'vertical',
        },
        {
          era: '1992–Present',
          title: 'Democratic Mongolia Clean Soyombo Banner',
          summary:
            'Under the peaceful 1992 democratic Constitution, Mongolia deleted the five-pointed star above the Soyombo while keeping blue, red, and golden colours brighter and crisp.',
          colors: ['#DA2032', '#0066B3', '#FFD900'],
          layout: 'vertical',
        },
      ],
      recap: [
        'Red-blue-red stripes celebrate strength and Mongolia’s iconic Eternal Blue Sky.',
        'The golden Soyombo character stacks cosmic fire, sun, moon, honest bars, fish vigilance, and fortress pillars.',
        'In 1992, democratic Mongolia kept the triband cleanly by removing only the socialist top star.',
      ],
      krisCommentary: {
        intro: {
          expression: 'surprised',
          text: "No symbol on any flag carries quite as much encoded wisdom as Mongolia's **Soyombo**! Buddhist scholar-sculptor **Zanabazar** actually invented it back in **1686** as the opening glyph of a Mongolian writing alphabet!",
        },
        anatomy: {
          expression: 'curious',
          text: "Read the Soyombo top to bottom: three-tongued eternal fire -> golden sun + crescent moon -> sharp arrow triangle -> honesty bar -> twin unblinking fish (*since fish never close eyes!*) -> fortress walls!",
        },
        meanings: {
          expression: 'happy',
          text: "Step outside onto open Mongolian pasture on a crisp October noon and you'll instantly understand why **Eternal Sky Blue** fills the centre third!",
        },
        evolution: {
          expression: 'explaining',
          text: "Spot the 1992 update easily: compare old coins or photos with a tiny five-pointed star perched right over the three-tip flame vs today's open flame soaring clean!",
        },
        recap: {
          expression: 'determined',
          text: "Next stop Chapter 02—let's ride across Xiongnu and Chinggis Khan history down through peaceful 1990 democratic reform!",
        },
      },
    },
    history: {
      intro:
        'Home to mounted **Xiongnu**, **Göktürk**, and **Chinggis Khan’s 1206 Mongol Empire** (linking East Asia cleanly across Silk Roads to Europe), Mongolia later navigated **Qing rule**, a 1921 revolution backed by Soviet allies, and a peaceful **1990 democratic transformation**.',
      ancientRoots:
        'Steppe horse-riders forged powerful mobile confederations across the Orkhon Valley centuries BCE—leaving carved runic **Orkhon inscriptions** and **Xiongnu** royal tombs before Temüjin united rival tribes as **Chinggis Khan** in **1206**.',
      milestones: [
        {
          period: '1206–1368',
          title: 'The Mongol Empire & Capital Karakorum',
          summary:
            'Establishing mounted horse-relay **Örtöö / Yam** postal stations, diplomatic passports (**Paiza**), religious tolerance, and paper money across Eurasia from steppe capital **Karakorum**, Mongol rule connected China, Persia, and Rus’ under *Pax Mongolica* trade.',
          keyFigure: 'Chinggis Khan & Khubilai Khan',
        },
        {
          period: '1691–1924',
          title: 'Qing Sovereignty, 1911 Revival & 1921 Revolution',
          summary:
            'After two centuries under Manchu Qing administration, Mongolia proclaimed restoration in **1911**, regained independence through revolutionary commander **Damdin Sükhbaatar** (**1921**), and formed the **Mongolian People’s Republic (1924)**.',
          keyFigure: 'Damdin Sükhbaatar & Queen Mandukhai',
        },
        {
          period: '1990–Present',
          title: 'Peaceful Democratic Transition & Nomadic–Urban Balance',
          summary:
            'Mass peaceful hunger strikes and rallies on Ulaanbaatar’s Sükhbaatar Square in **1990** ended single-party rule without bloodshed—ushering democratic elections, copper/gold mining (**Oyu Tolgoi**), and proud cultural revival.',
        },
      ],
      modernNation:
        'Holding Asia’s lowest population density (~2 people per km² across **1,564,116 km²**), modern Mongolia blends pastoral cashmere and livestock herding with mining, renewable wind/solar arrays, and democratic parliamentary debate.',
      recap: [
        'In 1206, Chinggis Khan united steppe tribes from Karakorum, creating history’s largest contiguous land empire.',
        'Mongolia regained independence in 1921 after Qing rule collapsed.',
        'In 1990, peaceful Ulaanbaatar civic rallies ushered multi-party democracy cleanly without bloodshed.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Think about what **Chinggis Khan**'s relay post riders achieved across Eurasia in the 1200s: wearing silver or gold **Paiza** belt tablets, couriers galloped fresh horses every 30 km, crossing a continent faster than Europe saw again until modern railways!",
        },
        roots: {
          expression: 'curious',
          text: "Out in central **Orkhon Valley**, archaeologists uncovered monumental granite steles carved cleanly in 8th-century Göktürk runic letters long before European medieval chronicles!",
        },
        timeline: {
          expression: 'happy',
          text: "During freezing January **1990** nights in Ulaanbaatar, peaceful protesters stood calmly in −30 °C cold winning multi-party elections without firing a single shot!",
        },
        modern: {
          expression: 'surprised',
          text: "Even Mongolia's postal service remains legendary—today traditional nomad families still pack **felt *gers*** onto trucks and camels following lush summer grass!",
        },
        recap: {
          expression: 'determined',
          text: "Ride across starry cold Gobi sand cliffs and snowy Altai ridges in Chapter 03!",
        },
      },
    },
    country: {
      intro:
        'High, bright, and astonishingly wide—averaging roughly **1,580 metres** elevation across **1.56 million km²**—Mongolia rises westward to snow-capped **Altai** peaks while sweeping south across the gravelly fossil-filled **Gobi Desert** and north into Siberian pine taiga.',
      landscapeOverview:
        'Jagged western **Altai Mountains** peak at **Khüiten Peak (4,374 m)** overlooking clear sapphire mountain lakes like **Khövsgöl Nuur** ("Blue Pearl of Mongolia" holding ~70% of national fresh surface water); central rolling green **Khangai** steppe slopes eastward into endless grasslands before dropping smoothly across red sandstone cliffs of **Flaming Cliffs (Bayanzag)** in the dry **Gobi**.',
      climateAndEcosystems:
        'Extreme continental climate sparks **300+ crisp sunny days** per year alongside bitter winter freezes (−30 to −40 °C), sheltering wild **Przewalski’s horses (*takhi*)** restored from captivity, elusive **snow leopards**, **Bactrian two-humped camels**, and rare **Gobi bears** (*Mazaalai*).',
      features: [
        {
          name: 'Flaming Cliffs (Bayanzag) & Gobi Desert',
          category: 'Desert',
          coords: [103.7, 44.14],
          metric: 'Red Cretaceous sandstone mesas · World’s first proven dinosaur eggs (1923)',
          summary: 'Glowing orange sandstone escarpment where *Velociraptor* and *Protoceratops* skeletons still weather out.',
        },
        {
          name: 'Lake Khövsgöl (Khövsgöl Nuur)',
          category: 'Lake',
          coords: [100.46, 51.06],
          metric: '2,760 km² tectonic crystal alpine lake (1,645 m elevation)',
          summary: 'Pristine twin-geology cousin of Russia’s Lake Baikal bordered by larch forests and Tsaatan reindeer herders.',
        },
        {
          name: 'Khüiten Peak (Tavan Bogd / Altai)',
          category: 'Mountain',
          coords: [87.819, 49.146],
          metric: '4,374 m (highest peak in Mongolia, Russia–China–Mongolia tri-border)',
          summary: 'Glacier-crowned western Altai summit feeding alpine streams and eagle-hunting valleys.',
        },
      ],
      majorCities: [
        { name: 'Ulaanbaatar', role: 'Tuul Valley National Capital (Coldest Capital)', coords: [106.9057, 47.8864] },
        { name: 'Erdenet', role: 'Northern Copper Mining & Industrial Hub', coords: [104.0444, 49.0278] },
        { name: 'Darkhan', role: 'Northern Agricultural & Steel Corridor City', coords: [105.9228, 49.4867] },
        { name: 'Dalanzadgad', role: 'Southern Gobi Desert Expedition Gateway', coords: [104.4250, 43.5708] },
      ],
      recap: [
        'Mongolia sits at high plateau altitude between Siberia’s taiga north, Altai peaks west (Khüiten 4,374 m), and Gobi Desert south.',
        'Ulaanbaatar ranks as the coldest sovereign capital city by average annual temperature.',
        'Crystal Lake Khövsgöl alone holds over two-thirds of Mongolia’s fresh surface water.',
      ],
      krisCommentary: {
        intro: {
          expression: 'surprised',
          text: "Forget movies showing all desert as endless soft sand—most of Mongolia's **Gobi** looks like sweeping crisp gravel flats studded with glowing orange sandstone cliffs and wild herds of **two-humped Bactrian camels**!",
        },
        landscape: {
          expression: 'curious',
          text: "In 1923, explorers digging at glowing red **Bayanzag (Flaming Cliffs)** cracked open prehistoric nests holding the **very first scientifically verified dinosaur eggs**!",
        },
        climate: {
          expression: 'explaining',
          text: "Wait until you check Mongolia's weather nickname: **'Land of the Eternal Blue Sky'**—because crisp high-pressure skies shine sunny blue over **260–300 days** every year, even at −25 °C!",
        },
        landmarks: {
          expression: 'happy',
          text: "Over in central Hustai National Park, wild short-legged **Takhi (Przewalski's horses)**—once totally extinct in the wild!—gallop freely across golden grass once again!",
        },
        recap: {
          expression: 'determined',
          text: "Pitch a warm round felt *ger* in minutes and hear enchanting two-note throat singing in Chapter 04!",
        },
      },
    },
    didYouKnow: {
      intro:
        'A traditional portable dwelling assembled in one hour, haunting two-note overtone throat singing, and the beloved *Naadam* sports triad celebrate Mongolia.',
      items: [
        {
          category: 'Culture',
          title: '*Khöömii* Throat Singers Produce Two Distinct Notes From One Voice',
          detail:
            'Inscribed by UNESCO alongside the two-stringed horsehead fiddle (**Morin Khuur**), nomadic **Khöömii** vocalists shape breath and tongue resonance across a deep low drone while whistling a crystal-clear high melody **overtone simultaneously**—mimicking wind across mountain valleys.',
        },
        {
          category: 'Architecture',
          title: 'The Circular Felt *Ger* Packs Onto One Truck Yet Withstands −40 °C Gales',
          detail:
            'Built with collapsing willow-wood *khana* lattice walls, bright painted roof poles radiating from a central *toono* skylight wheel, and thick sheep-wool **felt insulation**, a family **ger** packs cleanly in ~60–90 minutes and deflects fierce circular steppe gales naturally.',
        },
        {
          category: 'Tradition',
          title: 'Every July’s *Naadam* Festival Features "Three Games of Courage"',
          detail:
            'Uniting communities nationwide each July, **Naadam** (*Eriin Gurvan Naadam*) showcases **Bökh** traditional wrestling, **horse racing** (up to 15–30 km across open steppe ridden fearlessly by young child jockeys!), and composite-bow **archery**—now welcoming women archers and girls too.',
        },
      ],
      recap: [
        'UNESCO-listed Khöömii throat singing lets performers whistle high harmonic melodies over a deep vocal drone.',
        'Round collapsible willow-and-felt gers resist severe winds and pack down smoothly for seasonal herding moves.',
        'Annual Naadam festivals celebrate wrestling, steppe long-distance horse racing, and archery.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "One voice singing two melodies at once, windproof round felt houses packed in an hour, and 25-km steppe horse races—Chapter 04!",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Step inside a cosy Mongolia **ger** right during a −30 °C February blizzard: its round aerodynamic curves turn tearing gales gently aside while a central stove keeps tea piping warm!",
        },
        discoveriesB: {
          expression: 'happy',
          text: "Remember never to step across the wooden doorway threshold of a *ger*—step cleanly OVER it out of timeless nomadic hospitality respect!",
        },
        recap: {
          expression: 'proud',
          text: "Bayarlalaa! Mongolia is stamped in MY ATLAS! Ready to fly south toward the world's largest mangrove delta in Bangladesh?",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Eternal Blue Sky Soyombo, Gobi Flaming Cliffs dinosaurs, and *Khöömii* overtones—Mongolia is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Orkhon Valley, Uvs Nuur Basin & Khöömii / Morin Khuur Heritage', publisher: 'UNESCO World Heritage Centre & ICH', url: 'https://whc.unesco.org/en/statesparties/mn', year: '2024' },
    { title: 'Flag & Soyombo Constitutional Description', publisher: 'Government of Mongolia / Britannica', url: 'https://www.worldbank.org/en/country/mongolia', year: '2023' },
    { title: 'Flaming Cliffs Dinosaur Discoveries & Takhi Reintroduction', publisher: 'American Museum of Natural History / Hustai National Park', url: 'https://www.amnh.org', year: '2023' },
  ],
};
