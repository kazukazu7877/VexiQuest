import type { CountryExpeditionDossier } from '../../../types/expedition';

export const SAO_TOME_AND_PRINCIPE_DOSSIER: CountryExpeditionDossier = {
  code: 'st',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Floating like two emerald-green volcanic pearls along the Gulf of Guinea where the **Equator** intersects oceanic currents, São Tomé and Príncipe blends historic *roça* cocoa heritage with soaring volcanic rock spires.',
    locationExplanation:
      'Situated off West-Central Africa in the Gulf of Guinea roughly 250 km west of Gabon, the twin-island republic consists mainly of larger **São Tomé** to the south and smaller **Príncipe** to the northeast.',
    nationalHighlight:
      'A jaw-dropping **370-metre** needle plug called **Pico Cão Grande**, an **Equator monument on Ilhéu das Rolas**, and UNESCO Biosphere cocoa forests define Africa’s second-smallest state.',
    krisA1: {
      expression: 'friendly',
      text: "Olá and welcome to São Tomé and Príncipe! Spot those two black stars glowing side-by-side inside the yellow centre stripe—representing the country's two main volcanic islands!",
    },
    krisA2: {
      expression: 'explaining',
      text: "Zoom right down to the Gulf of Guinea coast off Gabon! Smaller Príncipe sits neatly northeast of big mountainous São Tomé, while tiny Ilhéu das Rolas touches the exact Equator line!",
    },
    krisA3: {
      expression: 'curious',
      text: "Wait until you see a steep vertical volcanic rock spire shooting straight out of emerald mist like an ancient stone tower—shall we begin?",
    },
  },
  chapters: {
    flag: {
      intro:
        'Adopted on **5 November 1975** four months after independence from Portugal—based directly on the **MLSTP** liberation movement banner designed by Manuel Pinto da Costa’s team—São Tomé and Príncipe flies green, golden yellow, red, and two black stars.',
      adoptedDate: '5 November 1975',
      designerOrOrigin: 'Adapted directly from the Movement for the Liberation of São Tomé and Príncipe (MLSTP) 1972–1975 flag',
      overview:
        'Three horizontal stripes in 1:2:1 height ratio (emerald green, wider yellow centre, emerald green) in 1:2 flag proportion, pierced at the hoist by a crimson equilateral triangle and charged cleanly with two black five-pointed stars along the yellow middle.',
      symbolsAndColors: [
        {
          name: 'Green Outer Bands',
          hex: '#12AD2B',
          proportionNote: 'Top and bottom quarter-height horizontal stripes',
          officialMeaning:
            'Symbolises the lush rainforests, rich volcanic hills, and emerald cacao groves covering the two islands.',
        },
        {
          name: 'Wider Yellow Centre Band',
          hex: '#FFCE00',
          proportionNote: 'Central double-width band bearing two black stars',
          officialMeaning:
            'Honours the prized golden **cocoa** harvest (*"chocolate islands"*) and equatorial sunshine driving national livelihoods.',
        },
        {
          name: 'Two Black Stars & Red Triangle',
          hex: '#D21034',
          proportionNote: 'Red triangle at the hoist; twin black stars side-by-side in centre',
          officialMeaning:
            'Red commemorates the arduous struggle for independence and equality; the **two black five-pointed stars** represent the two principal islands, **São Tomé and Príncipe**, within Africa.',
        },
      ],
      evolution: [
        {
          era: 'Before 1975',
          title: 'Portuguese Overseas Province of São Tomé e Príncipe',
          summary:
            'Until Independence Day on 12 July 1975, colonial offices atop São Tomé Bay flew Portugal’s national banner.',
          colors: ['#046A38', '#DA291C', '#FFD100'],
          layout: 'vertical',
        },
        {
          era: '1975–Present',
          title: 'Democratic Republic Twin-Star Banner',
          summary:
            'Confirmed officially on 5 November 1975, retaining MLSTP’s vibrant red-triangle and twin-star Pan-African design ever since.',
          colors: ['#12AD2B', '#FFCE00', '#D21034'],
          layout: 'canton',
        },
      ],
      recap: [
        'Green stands for island rainforests; wide yellow celebrates cocoa and equatorial sun; red honours independence struggle.',
        'Two black five-pointed stars represent the twin main islands of São Tomé and Príncipe.',
        'Adopted formally on 5 November 1975 in sleek 1:2 flag proportion.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Count the stars right inside the wide golden ribbon—one black star for **São Tomé**, one black star for **Príncipe**, neatly matching Guinea-Bissau's Pan-African palette!",
        },
        anatomy: {
          expression: 'curious',
          text: "Look closely at the horizontal widths too: green, **DOUBLE-HEIGHT yellow**, green! That extra golden room stops the two black stars from feeling squished!",
        },
        meanings: {
          expression: 'happy',
          text: "Golden yellow doesn't just mean sunshine—around 1908 these twin volcanic islands actually harvested the **single largest cocoa crop in the world**!",
        },
        evolution: {
          expression: 'explaining',
          text: "Notice how cleanly this flag kept unchanged across nearly half a century since independence in 1975!",
        },
        recap: {
          expression: 'determined',
          text: "Next stop Chapter 02—let's uncover uninhabited 1470s islands, world-famous 19th-century cacao *roças*, and 1919 Einstein eclipse confirmation!",
        },
      },
    },
    history: {
      intro:
        'Uninhabited when Portuguese explorers arrived around **1470**, São Tomé and Príncipe became one of the world’s earliest sugar plantation islands, evolved unique **Forro** Creole culture, anchored **Arthur Eddington’s 1919 solar eclipse proof of Einstein’s relativity**, and won **1975** independence.',
      ancientRoots:
        'Before Portuguese navigators **João de Santarém** and **Pêro Escobar** sighted São Tomé on **21 December 1470** (St Thomas’s Feast Day), steep volcanic peaks held zero permanent human communities; early 1500s colonists mixed with enslaved people brought from Benin, Kongo, and Angola, shaping lively **Forro**, **Angolar**, and **Lunguyê** Creole traditions.',
      milestones: [
        {
          period: '16th–19th Century',
          title: 'Early Sugar Boom & Global "Chocolate Islands" Cacao Era',
          summary:
            'After shifting early sugar plantations toward **Brazil**, 19th-century islanders introduced **coffee** and **cacao**, organizing grand **roça** plantation estates—though enduring grim forced-contract (*serviçais*) labour abuse exposed in **1906** before reform.',
          keyFigure: 'Amador Vieira (1595 slave-revolt leader *Rei Amador*)',
        },
        {
          period: '1919',
          title: 'Príncipe Eclipse Confirms Einstein’s Theory of Relativity',
          summary:
            'On **29 May 1919**, British astrophysicist **Arthur Eddington** set telescopes inside **Roça Sundy** on Príncipe Island during a total solar eclipse—photographing bent starlight proving **Albert Einstein’s General Relativity** worldwide.',
          keyFigure: 'Arthur Eddington & Roça Sundy Team',
        },
        {
          period: '1975–Present',
          title: 'Independence & Peaceful Island Democracy',
          summary:
            'Winning independence peacefully on **12 July 1975** under **Manuel Pinto da Costa**, the islands adopted multi-party democracy smoothly in **1991**, pioneering boutique organic artisanal chocolate exports and Príncipe eco-reserves.',
        },
      ],
      modernNation:
        'Today São Tomé and Príncipe builds clean solar-microgrid towns, crafts single-estate organic cacao celebrated by chocolatiers globally, and guards **Príncipe’s UNESCO Biosphere Reserve**.',
      recap: [
        'Uninhabited until 1470 Portuguese discovery, islanders built distinct Forro and Angolar Afro-Portuguese Creole societies.',
        'At Roça Sundy on Príncipe in 1919, Sir Arthur Eddington photographed starlight proving Einstein’s General Relativity.',
        'Independent since 12 July 1975, the republic transitions peacefully between elections and champions artisanal single-origin chocolate.',
      ],
      krisCommentary: {
        intro: {
          expression: 'surprised',
          text: "Hold everything—did you know **Príncipe Island** helped make **Albert Einstein** a global household name in 1919?! Astronomer Arthur Eddington picked clear cloudy gaps at **Roça Sundy** to photograph starlight bending around the eclipsed Sun!",
        },
        roots: {
          expression: 'curious',
          text: "And back in **1595**, brave leader **Rei Amador** rallied enslaved islanders against colonial estates—honoured on São Tomé banknotes as a national hero today!",
        },
        timeline: {
          expression: 'explaining',
          text: "Drive inland today past grand pastel stone estate mansions (**roças**) like Agostinho Neto or Monte Café—now thriving farming villages drying rich cocoa beans right on sunny courtyards!",
        },
        modern: {
          expression: 'happy',
          text: "Claudio Corallo and cooperative island chocolatiers actually turn warm island-grown beans straight into pure single-origin dark chocolate right inside São Tomé!",
        },
        recap: {
          expression: 'determined',
          text: "Now climb misty volcanic needles rising straight out of emerald trees in Chapter 03!",
        },
      },
    },
    country: {
      intro:
        'Measuring barely **964 km²** combined—Africa’s second-smallest nation after Seychelles—the twin extinct shield volcanoes of **Cameroon Volcanic Line** soar steeply above cobalt waters into cloud-forest peaks and dramatic basalt pinnacles.',
      landscapeOverview:
        'Larger **São Tomé** rises steeply from warm northern savannah coves around **Lagoa Azul** toward cloud-shrouded **Pico de São Tomé (2,024 m)** and southern rain-soaked jagged volcanic spire **Pico Cão Grande**; smaller **Príncipe** to the northeast peaks at **Pico de Príncipe (948 m)** with untouched UNESCO biosphere bays.',
      climateAndEcosystems:
        'Equatorial ocean winds keep temperatures tropical year-round while towering central volcanic mountains trap heavy mists (*gravana* dry spell June–September), cradling dozens of endemic birds—like the **São Tomé grosbeak**, **giant sunbird**, and **dwarf olive ibis**—inside protected **Ôbo Natural Parks**.',
      features: [
        {
          name: 'Pico Cão Grande (Great Dog Peak)',
          category: 'Mountain',
          coords: [6.566, 0.118],
          metric: '663 m ASL (~370 m sheer vertical volcanic needle spire)',
          summary: 'Surreal finger-like volcanic phonolite rock needle piercing straight above southern Ôbo rainforests.',
        },
        {
          name: 'Pico de São Tomé & Ôbo Natural Park',
          category: 'National Park',
          coords: [6.544, 0.269],
          metric: '2,024 m (tallest volcanic summit in São Tomé and Príncipe)',
          summary: 'Cloud-forest crater ridges harboring endemic orchids, giant begonias, and rare island birds.',
        },
        {
          name: 'Ilhéu das Rolas (Equator Landmark)',
          category: 'Island',
          coords: [6.523, 0.000],
          metric: 'Latitude 00°00′00″ tropical islet just off southern tip',
          summary: 'Tiny volcanic islet straddling the exact Earth Equator line marked by a stone globe mosaic monument.',
        },
      ],
      majorCities: [
        { name: 'São Tomé', role: 'National Capital & Ana Chaves Bay Port', coords: [6.7273, 0.3365] },
        { name: 'Santo António', role: 'Príncipe Autonomous Region Capital', coords: [7.4196, 1.6375] },
        { name: 'Neves', role: 'Northwestern Coastal Port & Brewing Town', coords: [6.5519, 0.3600] },
        { name: 'Santana', role: 'Eastern Fishing & Cacao Coast Town', coords: [6.7414, 0.2542] },
      ],
      recap: [
        'Born along the same Cameroon Volcanic Line as Mount Cameroon, both islands rise ruggedly out of deep Atlantic water.',
        'Pico de São Tomé reaches 2,024 m while volcanic plug Pico Cão Grande juts ~370 m straight out of jungle.',
        'Offshore Ilhéu das Rolas sits directly atop latitude 00°00′00″.',
      ],
      krisCommentary: {
        intro: {
          expression: 'surprised',
          text: "Look at how vertically steep these little islands grow: standing just 964 km² total—yet climbing cleanly past **2,024 metres** above the waves!",
        },
        landscape: {
          expression: 'curious',
          text: "Picture **Pico Cão Grande**: ancient thick magma hardened inside a soft volcano neck—millions of years later tropical rains washed away outer slopes leaving a sheer vertical stone finger towering 370 metres into clouds!",
        },
        climate: {
          expression: 'explaining',
          text: "Southern cliffs around Porto Alegre receive over 4,000 mm of tropical rain a year while northern beaches around Praia Tamarindos bask dry behind rain-shadow hills!",
        },
        landmarks: {
          expression: 'happy',
          text: "On **Príncipe**, sleepy harbour town **Santo António** claims to be one of the tiniest regional capitals on Earth—surrounded by virgin UNESCO bays!",
        },
        recap: {
          expression: 'determined',
          text: "Step astride both Northern and Southern Hemispheres simultaneously on Ilhéu das Rolas in Chapter 04!",
        },
      },
    },
    didYouKnow: {
      intro:
        'An island stepping-stone straddling latitude zero, Einstein’s 1919 eclipse proof, and extraordinary bird endemism make these twin islands unforgettable.',
      items: [
        {
          category: 'Geography',
          title: 'You Can Stand in Two Hemispheres Simultaneously on Ilhéu das Rolas',
          detail:
            'Reached by a short boat hop off southern São Tomé, volcanic **Ilhéu das Rolas** crosses **0°00′00″ latitude**, marked by a sweeping **stone mosaic world map** where visitors step cleanly with one foot in the Northern Hemisphere and one foot in the Southern Hemisphere.',
        },
        {
          category: 'Innovation',
          title: 'Príncipe Proved Einstein’s General Relativity During a 1919 Total Eclipse',
          detail:
            'On **29 May 1919**, astrophysicist **Sir Arthur Eddington** used Príncipe Island’s darkened sky during a six-minute total solar eclipse to prove Sun gravity bent distant starlight—catapulting **Albert Einstein** to global fame overnight.',
        },
        {
          category: 'Nature',
          title: 'Tiny São Tomé & Príncipe Holds More Endemic Birds Per km² Than Almost Anywhere',
          detail:
            'Because the islands remained isolated deep in the Gulf of Guinea since rising volcanically ~15–30 million years ago, ornithologists count **over 20 unique endemic bird species**—including the world’s largest sunbird (*Dreptes thomensis*) and smallest ibis (*Bostrychia bocagei*).',
        },
      ],
      recap: [
        'Southern islet Ilhéu das Rolas straddles 0° latitude with an outdoor Equator stone monument.',
        'Sir Arthur Eddington confirmed Einstein’s General Relativity from Príncipe’s Roça Sundy in May 1919.',
        'Millennia of oceanic isolation produced extraordinary bird and orchid endemism inside Ôbo forests.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Testing Einstein under an eclipse moon, giant forest sunbirds, and standing straddling the Equator—Chapter 04 packs big science onto little islands!",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Check a compass right atop Ilhéu das Rolas' **Marco do Equador**: walk five steps forward and you enter the Northern Hemisphere—five steps back puts you in the South!",
        },
        discoveriesB: {
          expression: 'happy',
          text: "Every single **São Tomé giant sunbird** and **dwarf olive ibis** spotted inside misty Ôbo groves exists nowhere else across all 195 nations on Earth!",
        },
        recap: {
          expression: 'proud',
          text: "Leve-leve ('take it easy')! São Tomé and Príncipe is stamped in MY ATLAS! Ready to fly east across Africa to Djibouti on the Red Sea?",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Pico Cão Grande's spire, 1919 Einstein eclipse history, and the Equator islet—São Tomé and Príncipe is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Island of Príncipe Biosphere Reserve & Endemic Bird Data', publisher: 'UNESCO MAB / BirdLife International', url: 'https://www.unesco.org', year: '2024' },
    { title: 'The 1919 Total Solar Eclipse at Roça Sundy, Príncipe', publisher: 'Royal Astronomical Society / ESA Archive', url: 'https://www.esa.int', year: '2019' },
    { title: 'São Tomé and Príncipe Overview & Economy', publisher: 'World Bank / INE STP', url: 'https://www.worldbank.org/en/country/saotome', year: '2023' },
  ],
};
