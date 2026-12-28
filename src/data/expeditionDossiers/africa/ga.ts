import type { CountryExpeditionDossier } from '../../../types/expedition';

export const GABON_DOSSIER: CountryExpeditionDossier = {
  code: 'ga',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Straddling the **Equator** along Central Africa’s Atlantic shoreline while preserving lush jungle canopy across roughly **88%** of its land, Gabon safeguards ocean-beach elephants, silverbacks, and vibrant river heritage.',
    locationExplanation:
      'Facing the Gulf of Guinea on Central Africa’s western edge, Gabon borders Equatorial Guinea and Cameroon to the north and wraps deeply around the Republic of the Congo across its east and south.',
    nationalHighlight:
      'Thirteen protective **National Parks** covering over a tenth of the nation, UNESCO **Lopé** forest-savanna archaeology, and "surfing hippos" on **Loango beaches** define Gabon.',
    krisA1: {
      expression: 'friendly',
      text: "Mbolo! Welcome to Gabon! Look at that clean emerald-yellow-blue tricolour—forest canopy, Equator sunshine, and Atlantic waves!",
    },
    krisA2: {
      expression: 'explaining',
      text: "Check the invisible Equator line slicing right south of coastal Libreville—crossing northern rainforest ridges and wide Ogooué river bends inland!",
    },
    krisA3: {
      expression: 'curious',
      text: "Few places on Earth let wild hippos and forest elephants stroll straight onto sandy ocean beaches—let's explore all four chapters!",
    },
  },
  chapters: {
    flag: {
      intro:
        'Adopted on **9 August 1960** just days ahead of formal independence from France, Gabon’s horizontal green, golden-yellow, and sapphire-blue tricolour mirrors its emerald forests, bright **Equator** sun, and Atlantic waters.',
      adoptedDate: '9 August 1960 (initial 1959 French-canton banner replaced cleanly)',
      designerOrOrigin: 'Adopted by the Gabonese National Assembly ahead of 17 August 1960 independence',
      overview:
        'Three equal horizontal stripes in 3:4 proportion—deep emerald green on top, warm golden yellow across the middle, and royal blue along the bottom.',
      symbolsAndColors: [
        {
          name: 'Top Green Stripe',
          hex: '#009E60',
          proportionNote: 'Top horizontal third',
          officialMeaning:
            'Celebrates the dense equatorial rainforests covering nearly nine-tenths of Gabon’s land area and timber wealth.',
        },
        {
          name: 'Middle Yellow Stripe',
          hex: '#FCD116',
          proportionNote: 'Centre horizontal third',
          officialMeaning:
            'Symbolises the golden **Equator** crossing cleanly across the country alongside warm sunlight and mineral richness.',
        },
        {
          name: 'Bottom Blue Stripe',
          hex: '#3A75C4',
          proportionNote: 'Bottom horizontal third',
          officialMeaning:
            'Represents the South Atlantic Ocean bathing Gabon’s coast and navigable inland **Ogooué** waterways.',
        },
      ],
      evolution: [
        {
          era: '1959–1960',
          title: 'Autonomous Republic Banner With French Canton',
          summary:
            'Adopted briefly on 29 June 1959 with uneven green-yellow-blue bars and a miniature French tricolour boxed in the upper-left corner.',
          colors: ['#009E60', '#FCD116', '#3A75C4'],
          layout: 'canton',
        },
        {
          era: '1960–Present',
          title: 'Gabonese Republic Clean Horizontal Tricolour',
          summary:
            'Equalised into crisp balanced thirds without any colonial canton on 9 August 1960—flying proudly ever since.',
          colors: ['#009E60', '#FCD116', '#3A75C4'],
          layout: 'horizontal',
        },
      ],
      recap: [
        'Equal horizontal bands of green, yellow, and royal blue appear in a compact 3:4 shape.',
        'Green honours Gabon’s vast rainforest; yellow represents the Equator sun; blue symbolises the Atlantic Ocean.',
        'Simplified into pure stripes on 9 August 1960 by dropping the temporary French canton.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Count how literally Gabon's stripes paint its geography: bright yellow **Equator** shining right in the middle between **green jungle** above and **blue Atlantic waves** below!",
        },
        anatomy: {
          expression: 'curious',
          text: "Notice too that Gabon uses a slightly shorter **3:4 boxier shape** rather than wider 1:2 flags—and watch out comparing it with **Sierra Leone**, which swaps yellow for white!",
        },
        meanings: {
          expression: 'happy',
          text: "Every single stripe connects straight to everyday Gabonese life—timber canopies, sun, and coastal lagoons!",
        },
        evolution: {
          expression: 'explaining',
          text: "Eight days before Independence Day (17 August 1960), Gabonese leaders tidied up the 1959 flag cleanly into three equal stripes!",
        },
        recap: {
          expression: 'determined',
          text: "Next stop Chapter 02—stone-age Lopé savanna camps, coastal Libreville's founding story, and Albert Schweitzer's forest hospital!",
        },
      },
    },
    history: {
      intro:
        'Crossed for 400,000+ years by Stone Age peoples along **Lopé**, settled by **Baka/Babongo** forest peoples and **Bantu** coastal **Mpongwe** and **Fang** towns before French colonial rule anchored **Libreville**, Gabon achieved sovereign independence in **1960**.',
      ancientRoots:
        'Archaeologists along the **Ogooué River** around UNESCO **Lopé** uncovered Stone Age handaxes, ancient iron furnaces, and over **1,800 Iron Age rock engravings** carved across hilltops where open grassy corridors once met dense jungle.',
      milestones: [
        {
          period: '1472 & 1849',
          title: 'Portuguese Name *Gabão* & Founding of Libreville ("Freetown")',
          summary:
            'Portuguese sailors seeing the **Komo estuary’s** hooded coat silhouette dubbed it *Gabão* (a hooded cloak); centuries later in **1849**, French sailors settled freed captives from the vessel *L’Elizia* on shore, naming the town **Libreville** ("Free Town").',
          keyFigure: 'King Denis Rapontchombo & Ntsame',
        },
        {
          period: '1910–1960',
          title: 'French Equatorial Africa & Léon M’ba’s Independence',
          summary:
            'Incorporated into French Equatorial Africa—and hosting physician **Albert Schweitzer’s** celebrated river hospital at **Lambaréné** (1913)—Gabon gained full independence under **Léon M’ba** on **17 August 1960**.',
          keyFigure: 'Léon M’ba & Albert Schweitzer',
        },
        {
          period: '2002–Present',
          title: 'Creation of 13 National Parks & Conservation Leadership',
          summary:
            'In **2002**, Gabon famously set aside **11%+ of its national territory** into thirteen protected parks overnight, pioneering verified tropical forest carbon stewardship alongside transitional political renewal in 2023.',
        },
      ],
      modernNation:
        'Boasting one of sub-Saharan Africa’s higher per-capita incomes from offshore petroleum, manganese mining, sustainably certified timber, and low population density (~2.43 million), Gabon preserves nearly intact forest belts.',
      recap: [
        'Libreville literally means "Free Town," founded for freed captives in 1849—echoing Freetown in Sierra Leone.',
        'Gabon achieved independence from France on 17 August 1960 under founding president Léon M’ba.',
        'Setting aside 13 National Parks in 2002 cemented Gabon’s leadership in Central African rainforest conservation.',
      ],
      krisCommentary: {
        intro: {
          expression: 'surprised',
          text: "Spot the linguistic twin? Just like Freetown in Sierra Leone, **Libreville** literally translates to 'Free Town'—named after freed Africans landed safely there in 1849!",
        },
        roots: {
          expression: 'curious',
          text: "Portuguese mariners named the entire country **Gabão** because the Komo River estuary curved like the hood of a sailor's heavy wool cloak!",
        },
        timeline: {
          expression: 'explaining',
          text: "Up the wide Ogooué river at **Lambaréné**, doctor-organist **Albert Schweitzer** ran a bustling rainforest hospital starting in 1913, earning the 1952 Nobel Peace Prize!",
        },
        modern: {
          expression: 'happy',
          text: "Imagine a country deciding in 2002 to turn more than **ten percent** of its entire map into national parks all at once—preserving forests that absorb way more carbon than Gabon emits!",
        },
        recap: {
          expression: 'determined',
          text: "Let's explore Ogooué waterfalls, surfing hippos on Loango beaches, and Ivindo rainforests in Chapter 03!",
        },
      },
    },
    country: {
      intro:
        'Blanketed across roughly **88%** of its territory in towering emerald rainforest sliced across the middle by the winding **Ogooué River** and rimmed west by tranquil white beaches and tidal mangrove lagoons, Gabon feels extraordinarily wild.',
      landscapeOverview:
        'Low sandy coastal lagoons around **Port-Gentil** and **Loango** ascend gently inland across rolling **Crystal Mountains** (*Monts de Cristal*), central rocky granite hills, and the northeastern **Chaillu** and **Belinda** highlands—culminating around **Mont Bengoué (1,070 m)**—while **Kongou Falls** thunders across **Ivindo National Park**.',
      climateAndEcosystems:
        'Straddling the **Equator**, warm humid rains sustain one of the densest intact **western lowland gorilla**, **mandrill**, and **African forest elephant** refuges on Earth—where **Loango National Park** savannahs meet crashing Atlantic surf.',
      features: [
        {
          name: 'Loango National Park',
          category: 'National Park',
          coords: [9.57, -2.18],
          metric: '~1,550 km² ocean-forest-lagoon paradise',
          summary: 'Famed "Last Eden" coast where forest elephants, buffaloes, and hippos cross white Atlantic sands beside whales.',
        },
        {
          name: 'Lopé National Park (Ecosystem & Relics)',
          category: 'National Park',
          coords: [11.6, -0.5],
          metric: 'UNESCO ~4,910 km² rainforest-savanna mosaic',
          summary: 'Patchwork grass hills and misty gallery canopies hosting colossal mandrill troops and prehistoric rock art.',
        },
        {
          name: 'Ivindo National Park & Kongou Falls',
          category: 'National Park',
          coords: [12.57, 0.29],
          metric: 'UNESCO ~3,000 km² black-water river cascades',
          summary: 'Dramatic wide forest waterfalls breaking across black-water rainforest channels and forest elephant clearings (*baïs*).',
        },
      ],
      majorCities: [
        { name: 'Libreville', role: 'Atlantic Coastal Capital', coords: [9.4673, 0.4162] },
        { name: 'Port-Gentil', role: 'Ogooué Delta Offshore Maritime Hub', coords: [8.7815, -0.7193] },
        { name: 'Franceville', role: 'Southeastern Highland University & Rail Hub', coords: [13.5836, -1.6333] },
        { name: 'Lambaréné', role: 'Historic Ogooué River Island Town', coords: [10.2333, -0.7000] },
      ],
      recap: [
        'Approximately 88% of Gabon remains covered by dense equatorial rainforest drained mainly by the Ogooué River.',
        'UNESCO-listed Lopé and Ivindo National Parks safeguard massive mandrill herds, forest elephants, andKongou Falls.',
        'Coastal Loango blends beach surf directly with wild lagoon and savannah wildlife.',
      ],
      krisCommentary: {
        intro: {
          expression: 'surprised',
          text: "Wait until you look at a satellite greenness map of Gabon—nearly **88% of the whole country glows deep forest green**!",
        },
        landscape: {
          expression: 'curious',
          text: "Over in **Ivindo**, broad black-water rivers fan out into wide stepped curtains at **Kongou Falls** surrounded by mist-hung orchids and silverback trails!",
        },
        climate: {
          expression: 'explaining',
          text: "Even Gabon's dry season (*June–August* along coasts) brings cool cloudy coastal fog from cold Atlantic currents rather than harsh desert heat!",
        },
        landmarks: {
          expression: 'happy',
          text: "Take the **Trans-Gabon Railway** southeast from Libreville right through the emerald heart of Lopé Reserve toward Franceville!",
        },
        recap: {
          expression: 'determined',
          text: "Watch hippos swimming through salty ocean breakers and massive mandrill troops in Chapter 04!",
        },
      },
    },
    didYouKnow: {
      intro:
        'Ocean-swimming hippos, thousand-strong colourful mandrill marches, and the world’s largest leatherback turtle beaches celebrate Gabon.',
      items: [
        {
          category: 'Nature',
          title: 'Loango’s "Surfing Hippos" Ride Real Atlantic Ocean Waves',
          detail:
            'Along Gabon’s untouched **Loango National Park** beaches, cameras famously captured **hippopotamuses** wading off sandy river spits directly out into salty **Atlantic surf breakers**—alongside coastal **forest elephants** grazing beach grass within sight of breaching **humpback whales**!',
        },
        {
          category: 'Nature',
          title: 'Lopé Hosts Mega-Troops of Over 1,000 Colourful Mandrills',
          detail:
            'Inside **Lopé National Park** (*Mandrillus sphinx*), shy colourful-faced **mandrills** gather into the largest non-human primate social supergroups documented on Earth—sometimes exceeding **1,000 animals** marching silently through savanna forest borders together.',
        },
        {
          category: 'Nature',
          title: 'Gabon Shores Shelter Huge Atlantic Leatherback Turtle Rookeries',
          detail:
            'Every southern rainy season along **Pongara**, **Mayumba**, and **Setté Cama**, giant ocean **leatherback sea turtles** (*Dermochelys coriacea*)—sometimes topping 500 kg—drag ashore onto quiet Gabonese sandbars protected by coastal rangers.',
        },
      ],
      recap: [
        'Wild hippos and forest elephants walk directly onto Atlantic surf beaches in Loango National Park.',
        'Lopé rainforests host massive mandrill troops numbering over 1,000 individuals.',
        'Mayumba and Pongara beaches rank among the Atlantic’s largest leatherback sea turtle nesting shores.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Beach-walking forest elephants, ocean-surfing hippos, and thousand-strong mandrill marches—Gabon's Chapter 04 is wild!",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Imagine strolling along empty white sand in **Loango**, spotting whale blows offshore, and noticing hippo footprints crossing straight into foamy Atlantic salt waves!",
        },
        discoveriesB: {
          expression: 'happy',
          text: "Because Gabon protects vast forests and maintains tiny coastal development, ~88% intact jungle canopy stays home to half of Central Africa's surviving forest elephants!",
        },
        recap: {
          expression: 'proud',
          text: "Akewa! Gabon is stamped in MY ATLAS! Ready to sail straight onto the Equator volcanic needles of São Tomé and Príncipe?",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "88% rainforest canopy, surfing Loango hippos, and Kongou waterfalls—Gabon is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Ecosystem and Relict Cultural Landscape of Lopé-Okanda & Ivindo National Park', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/ga', year: '2024' },
    { title: 'Loango National Park, Mandrills & Leatherback Sea Turtles', publisher: 'Agence Nationale des Parcs Nationaux (ANPN) / WCS Gabon', url: 'https://www.wcs.org', year: '2024' },
    { title: 'Gabon Country Profile & Statistics', publisher: 'World Bank', url: 'https://www.worldbank.org/en/country/gabon', year: '2023' },
  ],
};
