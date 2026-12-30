import type { CountryExpeditionDossier } from '../../../types/expedition';

export const DOMINICA_DOSSIER: CountryExpeditionDossier = {
  code: 'dm',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Known across the Caribbean as the **Nature Island**, steep volcanic Dominica rises out of the Windward Islands in a tangle of cloud forests, roaring waterfalls, and steaming geothermal springs.',
    locationExplanation:
      'Positioned between the French islands of Guadeloupe to the north and Martinique to the south, the Commonwealth of Dominica (not to be confused with the Dominican Republic) is a rugged volcanic peak-chain.',
    nationalHighlight:
      'Famed for one of the **only national flags on Earth featuring purple** (on its **Sisserou parrot**), the **UNESCO Morne Trois Pitons National Park**, **Boiling Lake** (world’s second-largest hot spring), and the indigenous **Kalinago Territory**.',
    krisA1: {
      expression: 'friendly',
      text: "Welcome to Dominica—the Nature Island! Look right at the centre of that green cross flag: the Sisserou parrot wears genuine purple feathers, making Dominica one of the rarest flags in the world!",
    },
    krisA2: {
      expression: 'explaining',
      text: "Spot Dominica tucked neatly between Guadeloupe and Martinique—towering volcanic peaks like Morne Diablotins climb 1,447 metres straight out of the sea.",
    },
    krisA3: {
      expression: 'curious',
      text: "A bubbling crater lake, 365 rivers, and the eastern Caribbean's last sovereign indigenous territory—ready for Chapter 01?",
    },
  },
  chapters: {
    flag: {
      intro:
        'Adopted on **3 November 1978**—Independence Day—and refined slightly in 1981, 1988, and 1990, Dominica’s 1:2 flag was designed by **Alwin Bully** and stands out globally for its vivid **purple-breasted Sisserou parrot**.',
      adoptedDate: '3 November 1978 (current parrot orientation 1990)',
      designerOrOrigin: 'Alwin Bully (Dominican playwright and artist)',
      overview:
        'Dark forest-green field quartered by a triple cross of yellow, black, and white stripes, centred with a red disc carrying the endangered Sisserou parrot (*Amazona imperialis*) ringed by ten green five-pointed stars.',
      symbolsAndColors: [
        {
          name: 'Forest Green Field & 10 Stars',
          hex: '#006B3F',
          proportionNote: 'Four corner quarters and ten perimeter stars',
          officialMeaning:
            'Represents Dominica’s lush tropical rainforests, while the ten yellow-edged green stars stand for the island’s ten parishes.',
        },
        {
          name: 'Yellow, Black & White Triple Cross',
          hex: '#FCD116',
          proportionNote: 'Three-stripe cross dividing the field',
          officialMeaning:
            'The cross reflects Christian heritage; **yellow** honours sunshine and Kalinago people, **black** (#000000) honours African heritage and fertile volcanic soil, and **white** (#FFFFFF) honours clear rivers and purity.',
        },
        {
          name: 'Red Central Disc',
          hex: '#D41C30',
          proportionNote: 'Centred circle at the cross intersection',
          officialMeaning:
            'Symbolises social justice and the commitment to fairness and unity.',
        },
        {
          name: 'Sisserou Parrot (Purple Chest)',
          hex: '#9461C9',
          proportionNote: 'Endemic imperial amazon perched on a twig',
          officialMeaning:
            'Dominica’s national bird (*Amazona imperialis*), found nowhere else on Earth, symbolising flight toward high ideals—giving the flag its rare purple colour.',
        },
      ],
      emblemNote:
        'Alongside Nicaragua’s tiny rainbow, Dominica is famously one of **only two sovereign national flags** in the world containing the colour **purple**.',
      evolution: [
        {
          era: '1955–1965',
          title: 'Colonial Dominica British Blue Ensign',
          summary:
            'Prior to associated statehood, Dominica flew the British Blue Ensign with a circular badge showing a steamship approaching Roseau’s volcanic hills.',
          colors: ['#012169', '#C8102E', '#FFFFFF'],
          layout: 'canton',
        },
        {
          era: '1978–1990',
          title: 'Early Independence Green Cross & Sisserou Flag',
          summary:
            'Alwin Bully’s 1978 flag underwent minor stripe-order adjustments in 1981 and 1988 before turning the parrot to face the hoist in 1990.',
          colors: ['#006B3F', '#FCD116', '#000000', '#FFFFFF', '#D41C30'],
          layout: 'emblem',
        },
        {
          era: '1990–Present',
          title: 'National Flag of the Commonwealth of Dominica',
          summary:
            'Features the hoist-facing purple-breasted Sisserou parrot framed by ten yellow-bordered green stars on a red disc.',
          colors: ['#006B3F', '#D41C30', '#9461C9', '#FCD116'],
          layout: 'emblem',
        },
      ],
      recap: [
        'Designed by Alwin Bully for independence on 3 November 1978.',
        'One of only two national flags on Earth using purple—on the endemic Sisserou parrot.',
        'Ten green stars represent Dominica’s ten parishes; the triple cross honours Kalinago, African, and river heritage.',
      ],
      krisCommentary: {
        intro: {
          expression: 'surprised',
          text: "Purple was historically so expensive to dye that almost no country put it on a flag—until Dominica proudly painted the Sisserou parrot right in the middle!",
        },
        anatomy: {
          expression: 'explaining',
          text: "Trace the cross: three tight stripes of yellow, black, and white meeting behind a bright red disc ringed by ten green stars.",
        },
        meanings: {
          expression: 'curious',
          text: "Look at the triple cross: yellow honours both sunshine and the indigenous Kalinago people, black honours African ancestry, and white honours Dominica's 365 rivers.",
        },
        evolution: {
          expression: 'explaining',
          text: "In 1990, designers flipped the Sisserou parrot to face left toward the flagpole—considered the proudest direction in heraldry.",
        },
        recap: {
          expression: 'determined',
          text: "Next up Chapter 02: Kalinago resistance, British–French rivalry, and 1978 independence.",
        },
      },
    },
    history: {
      intro:
        'Protected for centuries by steep volcanic cliffs and fierce **Kalinago** resistance, Dominica changed hands between France and Britain before winning independence as a republic in **1978**.',
      ancientRoots:
        'Known to **Kalinago** people as **Waitukubuli** ("Tall is her body"), Dominica became a stronghold of indigenous resistance after European arrival—so rugged that Spain never settled it and France and Britain declared it neutral for decades.',
      milestones: [
        {
          period: '1763–1838',
          title: 'British Colony, Maroons & Emancipation',
          summary:
            'Ceded to Britain in **1763** (with brief French occupations), Dominica saw steep mountain communities of escaped enslaved people (**Maroons**) resist plantation rule until full emancipation in **1838**; a **Carib Reserve** (now **Kalinago Territory**) was established in **1903**.',
        },
        {
          period: '1978',
          title: 'Independence as a Commonwealth Republic',
          summary:
            'Unlike most British Caribbean islands that kept the monarch at independence, Dominica became a **parliamentary republic** directly on **3 November 1978** under Prime Minister **Patrick John**.',
        },
        {
          period: '1980–Present',
          title: 'Dame Eugenia Charles & Climate Resilience',
          summary:
            'In **1980**, **Dame Mary Eugenia Charles** became the Caribbean’s first elected female Prime Minister; after Hurricane Maria struck in **2017**, Dominica pledged to become the world’s first climate-resilient nation.',
          keyFigure: 'Dame Mary Eugenia Charles',
        },
      ],
      modernNation:
        'Modern Dominica invests in geothermal energy, ecotourism, Waitukubuli National Trail hiking, and protecting its unique Kalinago and Afro-Creole heritage.',
      recap: [
        'Indigenous Kalinago people named the island Waitukubuli ("Tall is her body").',
        'Established in 1903, the Kalinago Territory remains the eastern Caribbean’s largest indigenous reserve.',
        'Dominica became an independent republic on 3 November 1978 and elected Dame Eugenia Charles in 1980.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Waitukubuli—'Tall is her body'—describes Dominica's dramatic volcanic skyline rising sharply from the sea.",
        },
        roots: {
          expression: 'curious',
          text: "Kalinago canoe-builders still hand-carve traditional *gommier* dugout canoes in the Kalinago Territory on the rugged east coast.",
        },
        timeline: {
          expression: 'explaining',
          text: "Notice how French and English influences still mingle: official English sits beside lively Kwéyòl (Antillean Creole) spoken across the valleys.",
        },
        modern: {
          expression: 'happy',
          text: "Dame Eugenia Charles led Dominica for 15 years starting in 1980—becoming the first woman elected Prime Minister in the Caribbean!",
        },
        recap: {
          expression: 'determined',
          text: "Time for Chapter 03: steaming Boiling Lake, Morne Diablotins, and 365 rushing rivers.",
        },
      },
    },
    country: {
      intro:
        'Dominica is arguably the most mountainous, forested, and geothermally active island in the Lesser Antilles—sliced by **365 rivers** and crowned by **Morne Diablotins**.',
      landscapeOverview:
        'A spine of young volcanic peaks runs north–south, led by **Morne Diablotins (1,447 m)** and **Morne Trois Pitons (1,342 m)**. Sheer emerald ridges drop into black-sand coves, hot sulfur springs, and **Trafalgar Falls**.',
      climateAndEcosystems:
        'Heavy tropical mountain rainfall feeds dense cloud forest—habitat for the endangered **Sisserou** and **Jaco** parrots—while deep offshore trenches host resident **sperm whales** year-round.',
      features: [
        {
          name: 'Morne Trois Pitons National Park & Boiling Lake',
          category: 'National Park',
          coords: [-61.2944, 15.3186],
          metric: 'UNESCO volcanic park & 60-m-wide Boiling Lake',
          summary: 'Cloud-forest peaks, Valley of Desolation fumaroles, and the world’s second-largest thermally active lake.',
        },
        {
          name: 'Morne Diablotins',
          category: 'Mountain',
          coords: [-61.3972, 15.5036],
          metric: '1,447 m (highest peak in Dominica)',
          summary: 'Mist-wrapped northern stratovolcano sheltering prime Sisserou parrot rainforest.',
        },
        {
          name: 'Kalinago Territory (Carib Reserve)',
          category: 'Landmark',
          coords: [-61.2583, 15.4833],
          metric: '15 km² coastal indigenous homeland (est. 1903)',
          summary: 'Eight Atlantic-facing villages preserving Kalinago basketry, canoe carving, and cassava traditions.',
        },
      ],
      majorCities: [
        { name: 'Roseau', role: 'National Capital & Southwestern Harbour', coords: [-61.3870, 15.3017] },
        { name: 'Portsmouth', role: 'Northern Coastal Town & Indian River Gateway', coords: [-61.4547, 15.5853] },
        { name: 'Marigot', role: 'Northeastern Coastal Hub', coords: [-61.2833, 15.5333] },
      ],
      recap: [
        'Morne Diablotins (1,447 m) tops a rugged volcanic spine carved by 365 rivers.',
        'UNESCO-listed Morne Trois Pitons National Park contains the steaming Boiling Lake.',
        'Roseau on the southwest coast serves as the capital and main port.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Where Antigua counts 365 beaches, Dominica counts 365 rivers—every valley seems to tumble with fresh mountain waterfalls!",
        },
        landscape: {
          expression: 'surprised',
          text: "Hike through the Valley of Desolation and the rocks literally hiss with sulfur steam before opening onto bubbling Boiling Lake.",
        },
        climate: {
          expression: 'curious',
          text: "Because Dominica's underwater slopes drop straight down into deep trenches, female and calf sperm whales stay right off the west coast year-round!",
        },
        landmarks: {
          expression: 'happy',
          text: "In 2023, Dominica even created the world's first dedicated marine reserve specifically to protect sperm whales.",
        },
        recap: {
          expression: 'proud',
          text: "Let's check out Boiling Lake science, the Waitukubuli Trail, and purple-flag trivia in Chapter 04.",
        },
      },
    },
    didYouKnow: {
      intro:
        'A simmering volcanic cauldron, a coast-to-coast rainforest trail, and rare flag vexillology make Dominica unforgettable.',
      items: [
        {
          category: 'Nature',
          title: 'Boiling Lake Is the World’s Second-Largest Hot Spring Lake',
          detail:
            'Tucked inside **Morne Trois Pitons National Park**, **Boiling Lake** is a flooded fumarole roughly **60 metres wide** whose grey-blue water bubbles near **82–92 °C** along its edges—second in size only to New Zealand’s Frying Pan Lake.',
        },
        {
          category: 'Geography',
          title: 'The 185-km Waitukubuli National Trail Crosses the Entire Island',
          detail:
            'Opened as the Caribbean’s **first long-distance walking trail**, the **14-segment Waitukubuli National Trail** winds 185 kilometres from Scotts Head in the south through Kalinago villages and cloud forests to Cabrits National Park in the north.',
        },
        {
          category: 'Culture',
          title: 'One of Only Two National Flags with Purple',
          detail:
            'Thanks to the **purple-breasted Sisserou parrot** at its heart, Dominica joins **Nicaragua** as one of only two sovereign countries on Earth whose national flag features purple.',
        },
      ],
      recap: [
        'Boiling Lake is the second-largest thermally active hot spring lake on Earth.',
        'The 185-km Waitukubuli National Trail is the Caribbean’s first long-distance hiking route.',
        'Dominica’s Sisserou parrot makes its flag one of just two national flags using purple.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Hot volcanic cauldrons, a 185-kilometre island trail, and rare purple feathers—Chapter 04 delivers.",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Just remember: nobody swims in Boiling Lake! Even the steam rising off the middle can scald hikers if the wind shifts.",
        },
        discoveriesB: {
          expression: 'happy',
          text: "Walking the Waitukubuli Trail takes about two weeks end-to-end—passing rainforest ridges, cocoa farms, and Atlantic cliffs.",
        },
        recap: {
          expression: 'proud',
          text: "Dominica is stamped in MY ATLAS! Ready to cross to Hispaniola and explore the Dominican Republic?",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Purple Sisserou parrot, Boiling Lake, and 365 mountain rivers—Dominica is stamped in MY ATLAS!",
  },
  sources: [
    {
      title: 'Morne Trois Pitons National Park',
      publisher: 'UNESCO World Heritage Centre',
      url: 'https://whc.unesco.org/en/list/814',
      year: '2024',
    },
    {
      title: 'National Symbols & Flag of the Commonwealth of Dominica',
      publisher: 'Government of the Commonwealth of Dominica',
      url: 'https://dominica.gov.dm',
      year: '2024',
    },
    {
      title: 'Dominica Country Overview & Climate Resilience',
      publisher: 'World Bank',
      url: 'https://www.worldbank.org/en/country/dominica',
      year: '2023',
    },
  ],
};
