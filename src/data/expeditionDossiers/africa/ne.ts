import type { CountryExpeditionDossier } from '../../../types/expedition';

export const NIGER_DOSSIER: CountryExpeditionDossier = {
  code: 'ne',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Crossing vast Saharan sand seas and weathered Aïr granite peaks down to the lush Niger River bend in the southwest, Niger is a crossroads of caravan empires, mudbrick towers, and fossilised dinosaurs.',
    locationExplanation:
      'A sprawling landlocked nation spanning West Africa’s Sahel and Sahara, Niger borders Algeria and Libya to the north, Chad to the east, Nigeria and Benin to the south, and Burkina Faso and Mali to the west.',
    nationalHighlight:
      'UNESCO-listed **Agadez Great Mosque**, the towering **Aïr & Ténéré** desert sanctuary, and rare **West African giraffes** define Niger.',
    krisA1: {
      expression: 'friendly',
      text: "Bienvenue! Welcome to Niger! Notice that unique **6:7 near-square** tricolour—warm Saharan orange, pure white centred with a bright orange sun, and Sahelian green!",
    },
    krisA2: {
      expression: 'explaining',
      text: "Look at the map carefully: more than three-quarters of Niger stretches deep across the Sahara, while capital **Niamey** hugs the greener Niger River bend down in the southwest.",
    },
    krisA3: {
      expression: 'curious',
      text: "Wait until you hear about the loneliest tree on Earth, giant Cretaceous crocodiles buried in desert sand, and mudbrick mosques 27 metres tall—let's explore.",
    },
  },
  chapters: {
    flag: {
      intro:
        'Adopted on **23 November 1959** prior to independence from France, Niger’s distinctive **6:7** flag pairs orange, white, and green horizontal stripes with a bright orange solar disc.',
      adoptedDate: '23 November 1959',
      designerOrOrigin: 'Adopted by the Territorial Assembly of Niger ahead of full independence in August 1960',
      overview:
        'Near-square proportions (**6:7**, approximately `1.1667:1`) divided into three equal horizontal bands of deep orange, pure white, and vivid green, centred with an orange circle inside the white stripe.',
      symbolsAndColors: [
        {
          name: 'Top Orange Band',
          hex: '#E05206',
          proportionNote: 'Top horizontal third',
          officialMeaning:
            'Represents the northern Sahara and Sahel desert regions stretching across most of Niger.',
        },
        {
          name: 'Middle White Band & Orange Sun',
          hex: '#FFFFFF',
          proportionNote: 'Centre third charged with orange solar disc',
          officialMeaning:
            'White stands for purity and innocence (or, in common interpretation, the Niger River); the centred orange circle represents the sun and the sacrifices of the people.',
        },
        {
          name: 'Bottom Green Band',
          hex: '#0DB02B',
          proportionNote: 'Bottom horizontal third',
          officialMeaning:
            'Symbolises the fertile grasslands and farming valleys of southern Niger as well as hope.',
        },
      ],
      evolution: [
        {
          era: '1922–1959',
          title: 'French Colony of Niger Era',
          summary:
            'As part of French West Africa before autonomy, official posts across Zinder and Niamey flew the vertical blue, white, and red tricolour of France.',
          colors: ['#002395', '#FFFFFF', '#ED2939'],
          layout: 'vertical',
        },
        {
          era: '1959–Present',
          title: 'Republic of Niger Near-Square Flag',
          summary:
            'Adopted in November 1959 in unusual 6:7 proportions—distinctive from horizontal Indian and vertical Ivorian tricolours by its warm orange sun disc and near-square frame.',
          colors: ['#E05206', '#FFFFFF', '#0DB02B'],
          layout: 'horizontal',
        },
      ],
      recap: [
        'Adopted on 23 November 1959 in rare 6:7 near-square proportions.',
        'Orange symbolises the northern Sahara, green honours southern fertile plains, and white stands for purity.',
        'The centred orange circle represents the sun and national sacrifice.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Spot two cool vexillology clues at once: Niger's **6:7 near-square** shape is one of the boxiest national flags anywhere, and its orange centre disc stands cleanly for the Saharan sun.",
        },
        anatomy: {
          expression: 'curious',
          text: "How do you tell **Niger** apart from **India** at a glance? Look at the middle symbol—Niger shines with a solid **orange sun circle**, never a navy 24-spoke wheel.",
        },
        meanings: {
          expression: 'happy',
          text: "Read Niger's flag like a north-to-south map: golden-orange **Sahara** at the top, bright **sun** in the middle, and green **Sahel** riverlands along the bottom!",
        },
        evolution: {
          expression: 'explaining',
          text: "Though 6:7 is written in official texts, diplomats abroad sometimes fly Niger's banner in standard 2:3 or 3:5—making the true boxy 6:7 cut a neat collector's detail.",
        },
        recap: {
          expression: 'determined',
          text: "Next up is Chapter 02—follow medieval caravan sultans of Agadez, Bornu, and Songhai into modern Niger.",
        },
      },
    },
    history: {
      intro:
        'Crossroads of trans-Saharan salt and gold routes linking **Songhai**, **Kanem-Bornu**, **Hausa city-states**, and the **Tuareg Sultanate of Agadez**, Niger became independent from France on **3 August 1960**.',
      ancientRoots:
        'Archaeologists trace copper metallurgy around **Agadez** back more than three millennia; by the 15th century, the **Sultanate of Aïr (Agadez)** regulated Tuareg salt caravans crossing the Ténéré while **Songhai** ruled the Niger River valley and **Damagaram (Zinder)** flourished further east.',
      milestones: [
        {
          period: '1405–1900',
          title: 'Sultanate of Agadez & Hausa-Bornu Crossroads',
          summary:
            'Centred in mudbrick **Agadez**, Tuareg sultans mediated caravan trade across the Ténéré toward Kano and North Africa until French military columns subdued resistance by 1900–1917.',
        },
        {
          period: '3 August 1960',
          title: 'Independence of the Republic of Niger',
          summary:
            'Led by **Hamani Diori**, Niger achieved full independence from France on **3 August 1960**, joining the United Nations soon after while relocating its colonial capital permanently from Zinder to **Niamey**.',
          keyFigure: 'Hamani Diori',
        },
        {
          period: '1974–Present',
          title: 'Uranium Era, Multi-Party Charters & Transitions',
          summary:
            'Large **Arlit** uranium mines reshaped revenues from the 1970s onward; following alternating multi-party elections and periods of military rule—including the July 2023 coup—Niger continues balancing security, Sahelian climate pressures, and sovereignty.',
        },
      ],
      modernNation:
        'Named for the life-giving **Niger River**, modern Niger weaves **Hausa**, **Zarma-Songhai**, **Tuareg**, **Fulani**, and **Kanuri** cultures across an economy centred on livestock, millet, uranium, and newly developed oil fields.',
      recap: [
        'Agadez, Songhai, Kanem-Bornu, and Hausa kingdoms shaped centuries of caravan trade.',
        'Hamani Diori led Niger to independence from France on 3 August 1960.',
        'Modern Niger blends Sahelian farming, Sahara pastoralism, and uranium and oil exports.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Picture **Agadez** around 1515: camel caravans loaded with pink **Bilma salt slabs** resting beneath mudbrick walls en route between North Africa and Nigeria.",
        },
        roots: {
          expression: 'curious',
          text: "Before Niamey grew into today's capital in 1926, eastern walled city **Zinder** actually served as the first colonial headquarters of French Niger.",
        },
        timeline: {
          expression: 'surprised',
          text: "Wait—where did the name **Niger** come from? Probably not Latin *niger* ('black'), but the Tuareg phrase *gheer n-igheren*—meaning simply **'River of Rivers'**!",
        },
        modern: {
          expression: 'happy',
          text: "Every year after the rains near **In-Gall**, nomadic **Wodaabe** and Tuareg herders gather for the vibrant **Cure Salée** ('Salt Cure') festival of indigo robes and songs!",
        },
        recap: {
          expression: 'determined',
          text: "Now let's head into Chapter 03—explore red granite peaks rising out of golden Ténéré sands and the lush Niger River valley.",
        },
      },
    },
    country: {
      intro:
        'Divided sharply between a dry Sahelian grassland strip in the south and the vast **Sahara Desert** across the north, Niger holds sculpted desert massifs, endless ergs, and the fertile **Niger River** corridor.',
      landscapeOverview:
        'Southern plains—fed by the **Niger River** and seasonal lakes bordering **Lake Chad**—give way northward to the towering granite and volcanic domes of the **Aïr Mountains** (peaking at **Mount Idoukal-n-Taghès, 2,022 m**), bordered eastward by the hyper-arid **Ténéré Sand Sea**.',
      climateAndEcosystems:
        'Brief summer rains green southern **millet** and **sorghum** savannahs and sustain **W National Park**, while northern **Ténéré** skies stay bone-dry for years at a time, sheltering endangered **addax** antelopes and desert Barbary sheep.',
      features: [
        {
          name: 'Aïr and Ténéré Natural Reserves',
          category: 'Desert',
          coords: [9.50, 18.50],
          metric: '~77,360 km² UNESCO site; peaks to 2,022 m',
          summary: 'Volcanic granite peaks rising dramatically from the golden dunes of the Ténéré Desert.',
        },
        {
          name: 'Historic Centre of Agadez',
          category: 'Landmark',
          coords: [7.991, 16.973],
          metric: '~27-metre adobe Great Mosque minaret (1515)',
          summary: 'UNESCO-protected earthen desert crossroads topped by the world’s tallest mudbrick minaret.',
        },
        {
          name: 'W National Park & Kouré Giraffe Zone',
          category: 'National Park',
          coords: [2.40, 12.25],
          metric: 'UNESCO transboundary Niger River bend park',
          summary: 'W-shaped river meander sheltering elephants, lions, and nearby West African giraffes.',
        },
        {
          name: 'Gadoufaoua Dinosaur Graveyard',
          category: 'Landmark',
          coords: [9.05, 16.45],
          metric: 'Rich Early Cretaceous fossil beds in Ténéré',
          summary: 'Sandstone desert site yielding *Ouranosaurus* dinosaurs and giant *Sarcosuchus* crocodiles.',
        },
      ],
      majorCities: [
        { name: 'Niamey', role: 'Niger River Capital & National Museum Hub', coords: [2.1254, 13.5116] },
        { name: 'Zinder', role: 'Historic Sultanate & Eastern Trade Hub', coords: [8.9881, 13.8053] },
        { name: 'Maradi', role: 'Southern Agricultural & Peanut-Trade Hub', coords: [7.1017, 13.4916] },
        { name: 'Agadez', role: 'Saharan Gateway & UNESCO Adobe City', coords: [7.9911, 16.9733] },
      ],
      recap: [
        'Over 80% of Niger lies inside the Sahara, rising to 2,022 m in the Aïr Mountains.',
        'The Niger River creates a vital agricultural corridor and W National Park in the southwest.',
        'Agadez preserves Africa’s tallest adobe mudbrick minaret in the desert.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Look at the southwest corner of the map—the mighty **Niger River** bends into the shape of a clear letter **'W'**, giving **W National Park** its memorable name.",
        },
        landscape: {
          expression: 'surprised',
          text: "Out in the hyper-arid **Ténéré**, fossil hunters uncovered **SuperCroc** (*Sarcosuchus imperator*)—a 12-metre Cretaceous crocodile proving lush rivers once crossed what is now pure desert!",
        },
        climate: {
          expression: 'curious',
          text: "Notice how every town above **Agadez** is an oasis hugging underground mountain water seeping down from the rocky **Aïr** massif.",
        },
        landmarks: {
          expression: 'happy',
          text: "Look at the **Agadez Great Mosque**: wooden *toron* beams poke out like ladders along its tapered mud pyramid—used every few years to replaster the walls by hand!",
        },
        recap: {
          expression: 'determined',
          text: "Ready for Chapter 04? Meet the 'Tree of Ténéré' legend, the last wild West African giraffes, and Tuareg silver crosses.",
        },
      },
    },
    didYouKnow: {
      intro:
        'A solitary acacia celebrated as Earth’s loneliest tree, a community-saved giraffe herd, and a skyscraper built purely from desert mud highlight Niger.',
      items: [
        {
          category: 'Nature',
          title: 'The Tree of Ténéré Was Once the Most Isolated Tree on Earth',
          detail:
            'Growing alone in Niger’s **Ténéré Desert** with **no other tree within roughly 400 kilometres**, a lone acacia (*Vachellia tortilis*) guided Saharan camel caravans for generations using roots tapping water **35 metres underground**—until a truck driver accidentally struck it in **1973** (its trunk now stands inside Niamey’s National Museum, replaced by a metal sculpture in the sand).',
        },
        {
          category: 'Nature',
          title: 'Niger Protects the Last Wild Herd of West African Giraffes',
          detail:
            'Reduced to barely **49 individuals** in the mid-1990s, community-led protection in the **Kouré** tiger-bush zone southeast of Niamey helped the endangered **West African giraffe** (*Giraffa camelopardalis peralta*) rebound past **600+ animals** living peacefully beside farmers.',
        },
        {
          category: 'Architecture',
          title: 'Agadez Boasts the World’s Tallest Mudbrick Minaret',
          detail:
            'Originally constructed in **1515** and rebuilt in **1844** out of sun-dried mudbrick reinforced with acacia wood ribs, the **27-metre minaret** of Agadez’s Great Mosque still towers above the Sahara as a desert watchtower and UNESCO landmark.',
        },
      ],
      recap: [
        'The solitary Tree of Ténéré stood roughly 400 km from any other tree until 1973.',
        'Community conservation near Kouré rescued the rare West African giraffe from fewer than 50 animals.',
        'Agadez’s 27-metre mudbrick minaret is the tallest earthen structure of its kind.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "A 400-km lonely desert acacia, rescued giraffes, and a 27-metre mudbrick skyscraper—Chapter 04!",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "How did a truck manage to hit the **only tree across hundreds of kilometres of open Sahara**?! That 1973 accident turned the Tree of Ténéré into a bittersweet legend!",
        },
        discoveriesB: {
          expression: 'happy',
          text: "On a brighter note, villagers in **Kouré** share seasonal bushland with tall cinnamon-spotted **West African giraffes**—proving local conservation works wonders!",
        },
        recap: {
          expression: 'proud',
          text: "Merci! Niger is stamped in MY ATLAS! Ready to cross all the way to the Horn of Africa—historic Somalia and Africa's longest mainland coast?",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Mudbrick Agadez towers, Ténéré fossils, and Kouré's rescued giraffes—Niger is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Historic Centre of Agadez & Air and Ténéré Natural Reserves', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/list/1268/', year: '2024' },
    { title: 'Niger Country Overview & Development Data', publisher: 'World Bank', url: 'https://www.worldbank.org/en/country/niger', year: '2024' },
    { title: 'Niger: History, Geography & Culture', publisher: 'Encyclopædia Britannica', url: 'https://www.britannica.com/place/Niger', year: '2024' },
  ],
};
