import type { CountryExpeditionDossier } from '../../types/expedition';

export const AMERICAS_SOUTH_EXPANSION: Record<string, CountryExpeditionDossier> = {
  ar: {
    code: 'ar',
    coverageStatus: 'complete',
    chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
    partA: {
      introHook:
        'Stretching nearly 3,800 kilometres from thundering subtropical waterfalls down toward subantarctic glaciers, Argentina spans soaring Andean peaks, fertile Pampas cattle plains, and wind-scoured Patagonia.',
      locationExplanation:
        'Occupying most of southern South America’s eastern Atlantic edge and bordered on the west by the high Andes along Chile, Argentina is the eighth-largest nation on Earth.',
      nationalHighlight:
        'Here stand both Aconcagua—Earth’s tallest mountain outside Asia—and vast Patagonian icefields calving towering blue walls into glacial lakes.',
      krisA1: {
        expression: 'friendly',
        text: "¡Hola! Welcome to Argentina! Look at those soothing sky-blue and white horizontal stripes anchored by the radiant golden Sun of May right in the centre.",
      },
      krisA2: {
        expression: 'explaining',
        text: "Trace down the map from Iguazú Falls in the tropical northeast across vast green Pampas plains right down past jagged Patagonian peaks to Tierra del Fuego!",
      },
      krisA3: {
        expression: 'curious',
        text: "Did you know this single country holds both the highest peak in the Western Hemisphere and giant Patagonian dinosaur bones? Let's unlock all four chapters!",
      },
    },
    chapters: {
      flag: {
        intro:
          'Created by independence commander Manuel Belgrano and raised beside the Paraná River at Rosario on 27 February 1812, Argentina’s sky-blue and white banner was adopted by the Congress of Tucumán in July 1816 and emblazoned with the golden Sun of May (Sol de Mayo) in 1818.',
        adoptedDate: '27 February 1812 (first raised) / 20 July 1816 (official) / Sun added 1818',
        designerOrOrigin: 'Manuel Belgrano (stripes, 1812); Juan de Dios Rivera (Sun of May engraving, 1813/1818)',
        overview:
          'Three equal horizontal bands—light sky-blue (celeste), white, light sky-blue—centred in 5:8 proportion on a golden-yellow human-faced sun alternating 16 straight and 16 wavy rays.',
        symbolsAndColors: [
          {
            name: 'Sky-Blue Stripes (Celeste)',
            hex: '#74ACDF',
            proportionNote: 'Top and bottom thirds',
            officialMeaning:
              'Drawn directly from the blue-and-white Patriot cockade worn in Buenos Aires during the May 1810 Revolution, symbolizing sky, liberty, and national unity.',
          },
          {
            name: 'Central White Band',
            hex: '#FFFFFF',
            proportionNote: 'Middle third',
            officialMeaning: 'Evokes peace, clouds, purity of independence ideals, and the snowy Andes.',
          },
          {
            name: 'Sun of May (Sol de Mayo)',
            hex: '#F6B40E',
            proportionNote: 'Centred 32-ray golden sun',
            officialMeaning:
              'Depicts Inti, the traditional Inca sun deity, commemorating the historic moment on 25 May 1810 when the sun broke through grey skies as self-government began.',
          },
        ],
        evolution: [
          {
            era: '1812–1818',
            title: 'Belgrano Rosario Civil & Military Banner',
            summary: 'Early three-band sky-blue and white banner hoisted on Paraná riverbanks to distinguish patriot troops from Spanish royalist standards.',
            colors: ['#74ACDF', '#FFFFFF'],
            layout: 'horizontal',
          },
          {
            era: '1818–Present',
            title: 'Flag with the Golden Sol de Mayo (Universal Civil Use 1985)',
            summary:
              'Added the golden Sun of May first for state/war flags in 1818 before 1985 legislation permitted every citizen to fly the sunlit flag.',
            colors: ['#74ACDF', '#FFFFFF', '#F6B40E'],
            layout: 'horizontal',
          },
        ],
        recap: [
          'First raised in 1812 by Manuel Belgrano along the Paraná River in Rosario.',
          'Sky-blue and white stripes come directly from Buenos Aires’s May 1810 independence cockade.',
          'The 32-ray Sun of May honours Inti and the 1810 sunny breakthrough on Independence Plaza.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "Notice that distinctive pale shade called celeste—neither dark navy nor turquoise, it echoes crisp winter skies over the Río de la Plata!",
          },
          anatomy: {
            expression: 'curious',
            text: "Count the golden sunbeams on the Sol de Mayo carefully: exactly 16 straight rays alternating neatly with 16 wavy flames!",
          },
          meanings: {
            expression: 'happy',
            text: "Engraver Juan de Dios Rivera originally designed that sun coin symbol honoring Inti in 1813 before it took pride of place on the national flag in 1818.",
          },
          evolution: {
            expression: 'explaining',
            text: "Wait until you notice how Argentina and Uruguay mirror similar Sol de Mayo traditions—both honouring the same May 1810 independence spark along the Río de la Plata.",
          },
          recap: {
            expression: 'determined',
            text: "Now let's ride across the Pampas and cross the icy Andes in Chapter 02!",
          },
        },
      },
      history: {
        intro:
          'Argentina’s history reaches from Indigenous Guaraní, Diaguita, and Mapuche nations through colonial gaucho frontiers, massive transatlantic immigration, and turbulent 20th-century cycles toward constitutional democracy.',
        ancientRoots:
          'Long before Spanish arrival, northwest Diaguita farmers irrigated terraced Andean valleys, Guaraní communities lived beside northeastern rivers, and Tehuelche and Mapuche horsemen ranged across southern plains.',
        milestones: [
          {
            period: '1776 & 1810–1816',
            title: 'May Revolution, Tucumán & San Martín’s Andes Crossing',
            summary:
              'After Buenos Aires became seat of the 1776 Río de la Plata Viceroyalty, citizens launched the 1810 May Revolution and declared formal independence in Tucumán on 9 July 1816, while General José de San Martín marched his Army of the Andes over freezing passes to help liberate Chile and Peru.',
            keyFigure: 'José de San Martín & Manuel Belgrano',
          },
          {
            period: '1880–1930',
            title: 'European Immigration & Agricultural Boom',
            summary:
              'Railways spanning fertile Pampas prairies and millions of Italian, Spanish, and other immigrants transformed Buenos Aires into a cosmopolitan metropolis built on grain and beef exports.',
          },
          {
            period: '1946–1983 & Present',
            title: 'Peronist Era, Dictatorship & Democratic Restoration',
            summary:
              'Twentieth-century politics alternated between Juan and Eva Perón’s labour movements and military juntas—culminating in the brutal 1976–1983 dictatorship and 1982 Falklands/Malvinas conflict—before sustained democratic elections returned permanently in December 1983.',
          },
        ],
        modernNation:
          'Today Argentina combines rich agricultural exports, hydroelectric and lithium resources, celebrated literature and science, and passionate football and tango traditions.',
        recap: [
          'Citizens proclaimed independence in Tucumán in 1816 as San Martín’s army prepared to cross the high Andes.',
          'Heavy Italian and Spanish immigration deeply shaped modern Argentine dialects, bakeries, and cities.',
          'Constitutional democracy has endured uninterrupted since 1983 following dark dictatorship years.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "How did Argentina become so distinctive culturally? Picture gaucho horsemen meeting huge waves of Italian and Spanish newcomers around Buenos Aires ports!",
          },
          roots: {
            expression: 'curious',
            text: "José de San Martín crossed passes nearly 4,000 metres up in 1817 hauling cannons across snowdrifts to surprise royalist forces in Chile!",
          },
          timeline: {
            expression: 'explaining',
            text: "Notice how deep Italian roots run: nearly half of modern Argentines trace partial Italian ancestry—showing up right in pasta Sundays, architecture, and Rioplatense rhythm!",
          },
          modern: {
            expression: 'determined',
            text: "Since 1983, Argentina's civic courage—such as the Mothers of Plaza de Mayo—set historic global precedents for human rights accountability.",
          },
          recap: {
            expression: 'happy',
            text: "Ready to scale 6,961-metre Aconcagua and visit thunderous Iguazú Falls in Chapter 03?",
          },
        },
      },
      country: {
        intro:
          'Spanning 33 degrees of southern latitude, Argentina transitions seamlessly from subtropical river jungles and desert salt pans to fertile grain plains and wind-carved glaciers.',
        landscapeOverview:
          'Along the western border rises Earth’s longest continental mountain belt—culminating at **Mount Aconcagua (6,961 m)**; eastward sprawl the flat temperate grasslands of the **Pampas**, humid Mesopotamia rivers in the northeast, and dry terraced plateaus across **Patagonia** dropping into icy Andean fjords.',
        climateAndEcosystems:
          'Climates cover muggy subtropical rainforest around Misiones, brisk temperate plains near Buenos Aires, sunny high-altitude Mendoza wine valleys, and fierce subantarctic gales in Ushuaia.',
        features: [
          {
            name: 'Mount Aconcagua',
            category: 'Mountain',
            coords: [-70.011, -32.653],
            metric: '6,961 m (highest peak outside Asia)',
            summary: 'Towering ice-rimmed Andean colossus in Mendoza Province crowning the Western and Southern Hemispheres.',
          },
          {
            name: 'Iguazú Falls',
            category: 'River',
            coords: [-54.436, -25.695],
            metric: '275 cascades spanning 2.7 km',
            summary: 'Roaring horseshoe gorge along the Argentine–Brazilian subtropical rainforest frontier.',
          },
          {
            name: 'Perito Moreno Glacier (Los Glaciares)',
            category: 'National Park',
            coords: [-73.049, -50.470],
            metric: '60 m ice wall advancing in Patagonia',
            summary: 'Accessible blue glacier calving thunderous blocks directly into Lake Argentino.',
          },
        ],
        majorCities: [
          { name: 'Buenos Aires', role: 'Capital on the Río de la Plata', coords: [-58.3816, -34.6037] },
          { name: 'Córdoba', role: 'Historic Central University City', coords: [-64.1888, -31.4201] },
          { name: 'Rosario', role: 'Paraná Grain Port & Flag Birthplace', coords: [-60.6393, -32.9442] },
          { name: 'Mendoza', role: 'Andean Oasis & Wine Capital', coords: [-68.8458, -32.8895] },
        ],
        recap: [
          'Aconcagua (6,961 m) is Earth’s highest summit outside Asia.',
          'Iguazú’s 275 subtropical cascades spill across sheer basalt cliffs on the northeastern border.',
          'Perito Moreno’s 60-metre turquoise ice wall flows down from the Southern Patagonian Ice Field.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "Measure Argentina from top to bottom and it matches travelling from northern Africa right up past northern Europe!",
          },
          landscape: {
            expression: 'surprised',
            text: "No wonder you find hummingbirds hovering near orchids in misty Iguazú while Magellanic penguins waddle along icy Patagonian beaches!",
          },
          climate: {
            expression: 'curious',
            text: "Mendoza lies dry in the Andes' rain shadow—so farmers irrigate green vineyards purely with snowmelt channelled down from towering peaks!",
          },
          landmarks: {
            expression: 'excited',
            text: "Hearing a five-storey ice chunk crack free off Perito Moreno sounds like thunder echoing right across Lake Argentino!",
          },
          recap: {
            expression: 'proud',
            text: "Next up Chapter 04—record-breaking dinosaur giants and the southernmost city on Earth!",
          },
        },
      },
      didYouKnow: {
        intro:
          'Record extremes in topography, giant fossil discoveries, and social traditions give Argentina unforgettable highlights.',
        items: [
          {
            category: 'Geography',
            title: 'Both Highest Peak and Lowest Land Point in the Western Hemisphere',
            detail:
              'Beyond crowning the Americas at Aconcagua (6,961 m), southern Santa Cruz Province contains Laguna del Carbón at −105 metres below sea level—the lowest dry-land basin in both the Western and Southern Hemispheres.',
          },
          {
            category: 'Nature',
            title: 'Patagonia Preserves Some of the Largest Land Animals Ever Walked Earth',
            detail:
              'Cretaceous sandstone beds in Neuquén and Chubut yielded giant sauropod skeletons including Argentinosaurus and Patagotitan mayorum—stretching over 35 metres long.',
          },
          {
            category: 'Tradition',
            title: 'Mate Gourd Sharing & Rioplatense Tango',
            detail:
              'Circulating a carved gourd of steeped yerba mate through a metal straw (bombilla) anchors social hospitality nationwide, alongside Buenos Aires’s UNESCO-listed tango music and dance.',
          },
        ],
        recap: [
          'Laguna del Carbón (−105 m) pairs with Aconcagua (+6,961 m) for astonishing elevation range.',
          'Patagonia yields Earth’s largest known sauropod dinosaurs like Patagotitan and Argentinosaurus.',
          'Passing shared yerba mate gourds and dancing tango anchor everyday cultural life.',
        ],
        krisCommentary: {
          intro: {
            expression: 'excited',
            text: "Ready for giant dinosaurs AND negative-hundred-metre desert basins? Chapter 04 awaits!",
          },
          discoveriesA: {
            expression: 'surprised',
            text: "One single Patagotitan thigh bone found in Chubut weighed so much and stood so tall palaeontologists had to reinforce museum floors just to mount its cast!",
          },
          discoveriesB: {
            expression: 'happy',
            text: "And if anyone hands you a warm mate gourd, remember the unspoken rule: sip gently until finished before passing it back—never stir the bombilla straw!",
          },
          recap: {
            expression: 'proud',
            text: "Argentina stamped in MY ATLAS! Cross the snowy Andes right beside San Martín into Chile next.",
          },
        },
      },
    },
    krisCompletion: {
      expression: 'proud',
      text: "Sun of May, Aconcagua peaks, and Patagonian giants—Argentina is stamped in MY ATLAS!",
    },
    sources: [
      { title: 'Bandera Nacional Argentina — Ley 23.208 & Historia', publisher: 'Casa Rosada / Gobierno de Argentina', url: 'https://www.argentina.gob.ar', year: '2024' },
      { title: 'Iguazú National Park, Los Glaciares & Tango Cultural Heritage', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org', year: '2024' },
      { title: 'Argentina Population & Geography Indicators', publisher: 'INDEC / World Bank', url: 'https://www.worldbank.org/en/country/argentina', year: '2023' },
    ],
  },

  cl: {
    code: 'cl',
    coverageStatus: 'complete',
    chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
    partA: {
      introHook:
        'Pinned cleanly between towering snowy Andes ridges and crashing Pacific waves for 4,300 kilometres, Chile stretches from Earth’s driest desert down through fertile wine valleys to sculpted Patagonian fjords.',
      locationExplanation:
        'Flanking western South America from Peru and Bolivia down to Cape Horn, Chile averages barely 177 kilometres wide yet spans nearly half a continent in length—plus remote Rapa Nui far out in Polynesia.',
      nationalHighlight:
        'Clear bone-dry Atacama skies guard giant astronomical observatories up north while turquoise lakes, volcanoes, and granite towers anchor the rugged south.',
      krisA1: {
        expression: 'friendly',
        text: "Welcome to Chile! Look at that sharp white star shining out of a crisp navy square over snowy-white and red bands—La Estrella Solitaria!",
      },
      krisA2: {
        expression: 'explaining',
        text: "Measure Chile vertically along the map: thin like a ribbon yet running over 4,300 kilometres from dusty desert mesas right down to subantarctic islands!",
      },
      krisA3: {
        expression: 'curious',
        text: "From giant astronomical dishes in the Atacama Desert to towering stone moai on Easter Island—let's explore all four Chilean chapters!",
      },
    },
    chapters: {
      flag: {
        intro:
          'Officially adopted on 18 October 1817 under supreme director Bernardo O’Higgins before the 1818 Oath of Independence, Chile’s “Lone Star” (La Estrella Solitaria) replaced earlier multi-colour patriot flags with an enduring red, white, and blue composition.',
        adoptedDate: '18 October 1817 (proportioned cleanly in 1912)',
        designerOrOrigin: 'Attributed to Antonio Arcos & Minister José Ignacio Zenteno (1817)',
        overview:
          'A 2:3 banner divided into an upper white half carrying a square blue canton centred on a white five-pointed star, above an uninterrupted lower crimson-red half.',
        symbolsAndColors: [
          {
            name: 'Blue Canton',
            hex: '#0039A6',
            proportionNote: 'Square upper-hoist canton (half hoist height)',
            officialMeaning: 'Symbolises the endless Pacific Ocean and clear Chilean skies.',
          },
          {
            name: 'Upper White Band',
            hex: '#FFFFFF',
            proportionNote: 'Upper-fly horizontal section',
            officialMeaning: 'Represents the snow blanketing the high Andean Cordillera.',
          },
          {
            name: 'Lower Red Band',
            hex: '#D52B1E',
            proportionNote: 'Full lower half',
            officialMeaning: 'Honours the blood poured by patriots striving for national freedom.',
          },
          {
            name: 'White Five-Pointed Star (La Estrella Solitaria)',
            hex: '#FFFFFF',
            proportionNote: 'Five-pointed star inside blue square',
            officialMeaning:
              'Acts as a guide star of honour and progress; cultural accounts also note resemblance to traditional Mapuche celestial star iconography (Guñelve).',
          },
        ],
        evolution: [
          {
            era: '1812–1814',
            title: 'Patria Vieja Tricolour (Blue–White–Yellow)',
            summary: 'First revolutionary flag raised under José Miguel Carrera pairing indigo blue, white, and gold stripes.',
            colors: ['#0039A6', '#FFFFFF', '#FCD116'],
            layout: 'horizontal',
          },
          {
            era: '1817–Present',
            title: 'La Estrella Solitaria National Flag',
            summary: 'Adopted in October 1817; proportions of the square blue canton and centred five-pointed star were finalised in 1912.',
            colors: ['#0039A6', '#FFFFFF', '#D52B1E'],
            layout: 'canton',
          },
        ],
        recap: [
          'Adopted on 18 October 1817 ahead of Chile’s formal 1818 Independence Oath.',
          'Blue stands for sky and Pacific Ocean, white for Andean snows, and red for patriot sacrifice.',
          'The single five-pointed star acts as a beacon of honour and unity.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "Don't mix up Texas and Chile! Notice Chile's blue box is an exact SQUARE only covering the top white band—not running top to bottom down the hoist!",
          },
          anatomy: {
            expression: 'curious',
            text: "Remember the geography mnemonic: snowy white peaks on top, coastal blue sky in the corner, and crimson soil/blood spanning the full lower half.",
          },
          meanings: {
            expression: 'happy',
            text: "Bernard O'Higgins proudly carried this banner into the 1818 independence ceremony—just over a century before a law fixed that star's exact diameter in 1912.",
          },
          evolution: {
            expression: 'explaining',
            text: "Even earlier in 1812, Chileans actually rallied under a cool blue-white-yellow 'Old Fatherland' flag during their first push for autonomy.",
          },
          recap: {
            expression: 'determined',
            text: "Now let's discover fierce Mapuche resilience, independence heroes, and copper plains in Chapter 02!",
          },
        },
      },
      history: {
        intro:
          'Chile’s story intertwines stubborn southern Mapuche autonomy, 1818 independence victories, northern nitrate and copper expansion, dramatic 20th-century political upheaval, and modern democratic rebuilding.',
        ancientRoots:
          'Atacameño (Lickanantay) farmers terraced desert oases in the north while **Mapuche** communities across fertile central-southern forests famously halted Inca expansion and later defended sovereign territory south of the Biobío River against Spanish armies for over three centuries.',
        milestones: [
          {
            period: '1810–1818',
            title: 'Patria Vieja & Bernardo O’Higgins’s Victory',
            summary:
              'After early autonomy under José Miguel Carrera suffered setback at Rancagua (1814), Bernardo O’Higgins joined José de San Martín’s Andes-crossing Army, sealing independence at Chacabuco (1817) and Maipú (1818).',
            keyFigure: 'Bernardo O’Higgins & Lautaro (earlier Mapuche strategist)',
          },
          {
            period: '1879–1930',
            title: 'War of the Pacific & Mineral Wealth',
            summary:
              'Victory over Peru and Bolivia in the 1879–1884 War of the Pacific brought Chile rich Atacama nitrate and copper deposits—turning northern deserts into vital fiscal revenue engines.',
          },
          {
            period: '1970–1990 & Present',
            title: '1973 Coup, Dictatorship & Democratic Return',
            summary:
              'Following Salvador Allende’s 1970 democratic socialist election and deep polarisation, General Augusto Pinochet’s September 1973 military coup imposed 17 years of dictatorship until the 1988 plebiscite restored civilian democracy in 1990.',
          },
        ],
        modernNation:
          'Modern Chile leads global copper mining and major solar/lithium production alongside strong fruit, wine, and salmon exports and active constitutional debate.',
        recap: [
          'Mapuche defenders south of the Biobío River resisted conquest for more than 300 years.',
          'O’Higgins and San Martín secured independence between 1817 and 1818.',
          'Following military rule (1973–1990), Chile re-established enduring multi-party democracy.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "History along this narrow strip was shaped early on by mountains keeping invasions out and fierce local resilience within!",
          },
          roots: {
            expression: 'curious',
            text: "Even Spanish chroniclers wrote admiringly about Mapuche military tacticians like Lautaro in the 1550s—fighting colonial expansion to a standstill along the Biobío frontier!",
          },
          timeline: {
            expression: 'explaining',
            text: "Once copper and desert minerals boomed in the 19th and 20th centuries, ports like Valparaíso hummed with global merchant ships before the Panama Canal even opened!",
          },
          modern: {
            expression: 'determined',
            text: "Notice how Chileans calmly voted 'No' in the peaceful 1988 plebiscite to steer their nation back to constitutional elections in 1990.",
          },
          recap: {
            expression: 'happy',
            text: "Let's walk from bone-dry Atacama salt flats right down to granite spires at Torres del Paine in Chapter 03!",
          },
        },
      },
      country: {
        intro:
          'Few countries stretch so remarkably far across climates: arid tropical deserts up top, sun-drenched Mediterranean valleys centrally, mossy rainforests southward, and icy Patagonian fjords down to Cape Horn.',
        landscapeOverview:
          'Pinched between coastal hills and towering volcanic Andes (led by active **Ojos del Salado at 6,893 m**), Chile sweeps south past the fertile Central Valley into glacier-carved fjords, dense southern archipelagos, and distant volcanic Rapa Nui in the South Pacific.',
        climateAndEcosystems:
          'Cold Humboldt Ocean currents stifle rainfall in the hyper-arid Atacama Desert while southern Westerlies soak temperate Valdivian laurel rainforests and sculptural ice caps in Patagonia.',
        features: [
          {
            name: 'Atacama Desert (Valle de la Luna)',
            category: 'Desert',
            coords: [-68.29, -22.92],
            metric: 'Driest non-polar desert on Earth',
            summary: 'Salt-crusted basins, Mars-like canyons, and high plateaus washed in crystal-clear starlight.',
          },
          {
            name: 'Ojos del Salado',
            category: 'Mountain',
            coords: [-68.54, -27.11],
            metric: '6,893 m (highest active volcano on Earth)',
            summary: 'Snow-capped desert volcano straddling the Chile–Argentina border above high salt lagoons.',
          },
          {
            name: 'Torres del Paine National Park',
            category: 'National Park',
            coords: [-72.99, -50.94],
            metric: 'Signature Patagonian granite horns & glaciers',
            summary: 'Iconic three-towered massif overlooking turquoise glacial lakes and wild guanaco herds.',
          },
        ],
        majorCities: [
          { name: 'Santiago', role: 'Andean-Framed Capital', coords: [-70.6693, -33.4489] },
          { name: 'Valparaíso', role: 'Hillside Funicular Port & Congress Seat', coords: [-71.6127, -33.0472] },
          { name: 'Concepción', role: 'Southern Biobío Industrial City', coords: [-73.0444, -36.8201] },
          { name: 'Punta Arenas', role: 'Strait of Magellan Port', coords: [-70.9171, -53.1638] },
        ],
        recap: [
          'Some Atacama weather stations went decades without measurable rainfall.',
          'Ojos del Salado rises 6,893 metres as the highest volcano on Earth.',
          'Wind-carved Torres del Paine towers crown southern Patagonian steppe and icefields.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "Stand on a clear morning in Santiago—modern skyscrapers sit cleanly beneath a jagged wall of 5,000-metre snow-capped mountains!",
          },
          landscape: {
            expression: 'surprised',
            text: "Did you know NASA tests Mars rover instruments right out on Atacama's bone-dry salt soil because practically no rain falls there?",
          },
          climate: {
            expression: 'curious',
            text: "Every few years rare spring rainfall turns sleeping Atacama sands into a sudden rolling carpet of wildflowers ('Desierto Florido')!",
          },
          landmarks: {
            expression: 'excited',
            text: "Out past South America altogether, Chilean territory also reaches Polynesian Rapa Nui—famous for nearly a thousand volcanic moai stone statues!",
          },
          recap: {
            expression: 'proud',
            text: "Wait until Chapter 04—giant radio telescopes peering to the edge of the cosmos!",
          },
        },
      },
      didYouKnow: {
        intro:
          'Deep-space stargazing arrays, UNESCO-listed Polynesian monoliths, and world-leading Nobel poetry showcase Chile’s global reach.',
        items: [
          {
            category: 'Innovation',
            title: 'World Capital of Ground-Based Astronomy',
            detail:
              'High elevation, bone-dry air, and zero light pollution across the Atacama Plateau host huge international observatories—including the 66-antenna ALMA array and ESO’s giant telescopes—capturing Earth’s clearest views of distant galaxies and planet formation.',
          },
          {
            category: 'Geography',
            title: 'Rapa Nui (Easter Island) Sits 3,700 km Out in Polynesia',
            detail:
              'Part of Chile since 1888, remote Rapa Nui preserves Rapa Nui artisans’ monumental volcanic-tuff moai statues facing inland across ancestral ceremonial platforms (ahu).',
          },
          {
            category: 'Culture',
            title: 'Two Nobel Laureates in Literature: Gabriela Mistral & Pablo Neruda',
            detail:
              'Educator-poet Gabriela Mistral became the first Latin American winner of the Nobel Prize in Literature (1945), followed by Chilean poet Pablo Neruda in 1971.',
          },
        ],
        recap: [
          'Atacama’s cloudless thin dry air hosts mega-observatories like ALMA scanning deep space.',
          'Remote Polynesian Rapa Nui (Easter Island) lies 3,700 kilometres west of continental Chile.',
          'Gabriela Mistral (1945) and Pablo Neruda (1971) both earned Nobel Prizes in Literature.',
        ],
        krisCommentary: {
          intro: {
            expression: 'excited',
            text: "Ready to gaze upward from bone-dry salt deserts straight into distant galaxies in Chapter 04?",
          },
          discoveriesA: {
            expression: 'surprised',
            text: "Five kilometres up on Chajnantor Plateau, 66 movable ALMA radio dishes work together like one colossal space eye—without water vapour blurring faint starlight!",
          },
          discoveriesB: {
            expression: 'happy',
            text: "Plus colourful hilltop tramcars in Valparaíso—one of Pablo Neruda's favourite seaside towns—still rattle visitors straight up steep cliff neighborhoods!",
          },
          recap: {
            expression: 'proud',
            text: "Chile stamped! Let's climb north along the Andes into Colombia's twin-ocean highlands next.",
          },
        },
      },
    },
    krisCompletion: {
      expression: 'proud',
      text: "Lone Star ribbon, Atacama telescopes, and Patagonian spires—Chile is stamped in MY ATLAS!",
    },
    sources: [
      { title: 'Símbolos Patrios de Chile & Ley sobre la Bandera', publisher: 'Gobierno de Chile (gob.cl)', url: 'https://www.gob.cl', year: '2024' },
      { title: 'Rapa Nui National Park & Historic Quarter of Valparaíso', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org', year: '2024' },
      { title: 'Chile Economic & Population Data', publisher: 'INE Chile / World Bank', url: 'https://www.worldbank.org/en/country/chile', year: '2023' },
    ],
  },

  co: {
    code: 'co',
    coverageStatus: 'complete',
    chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
    partA: {
      introHook:
        'Splitting the Andes into three distinct cordilleras as the mountain chain reaches the Caribbean, Colombia is the sole South American country touching both the Pacific Ocean and Caribbean Sea.',
      locationExplanation:
        'Standing at the northwestern gateway of South America beside Panama, Colombia bridges Andean peaks, broad Orinoco savannas, and rich upper Amazon jungles.',
      nationalHighlight:
        'Coffee-covered mountain slopes, dazzling rainbow rivers, and Caribbean walled fortresses make Colombia one of the most biodiverse nations on Earth.',
      krisA1: {
        expression: 'friendly',
        text: "¡Bienvenidos! Welcome to Colombia! Notice how the golden top stripe isn't equal to the others—it takes up half the entire flag height!",
      },
      krisA2: {
        expression: 'explaining',
        text: "Trace where the mighty Andes breaks into THREE separate mountain fingers here—splitting verdant valleys before sloping smoothly toward the Caribbean and Amazon!",
      },
      krisA3: {
        expression: 'curious',
        text: "Number one in bird and orchid variety worldwide—ready to unlock all four Colombian chapters?",
      },
    },
    chapters: {
      flag: {
        intro:
          'Descending directly from revolutionary general Francisco de Miranda’s Gran Colombia tricolour, Colombia formally adopted its asymmetric 2:1:1 horizontal yellow-blue-red banner under the United States of Colombia in November 1861.',
        adoptedDate: '26 November 1861 (Gran Colombia heritage 1819)',
        designerOrOrigin: 'Inherited from Francisco de Miranda (1806–1811); codified in 1861',
        overview:
          'A 2:3 flag split horizontally in a 2:1:1 ratio—wide golden yellow covering the upper half, sky/ocean blue occupying the lower-middle quarter, and crimson red closing the bottom quarter.',
        symbolsAndColors: [
          {
            name: 'Double-Width Yellow Band',
            hex: '#FCD116',
            proportionNote: 'Top half (2/4 of hoist height)',
            officialMeaning:
              'Symbolises gold, mineral and soil wealth, sovereignty, harmony, and justice.',
          },
          {
            name: 'Blue Band',
            hex: '#003893',
            proportionNote: 'Third quarter (1/4 of hoist)',
            officialMeaning:
              'Represents Colombia’s surrounding two oceans (Pacific and Caribbean/Atlantic) plus skies and rivers uniting communities.',
          },
          {
            name: 'Red Band',
            hex: '#CE1126',
            proportionNote: 'Bottom quarter (1/4 of hoist)',
            officialMeaning: 'Honours patriot blood shed winning freedom along with love, power, and civic determination.',
          },
        ],
        evolution: [
          {
            era: '1819–1831 & 1834–1861',
            title: 'Gran Colombia & Vertical New Granada Tricolour',
            summary:
              'Early Gran Colombia used golden-blue-red stripes before New Granada briefly switched to vertical equal bands (1834–1861).',
            colors: ['#FCD116', '#003893', '#CE1126'],
            layout: 'vertical',
          },
          {
            era: '1861–Present',
            title: 'Horizontal 2:1:1 Colombian Tricolour',
            summary:
              'Restored horizontal yellow-blue-red bands in November 1861 with the upper yellow band spanning double the height of blue and red.',
            colors: ['#FCD116', '#003893', '#CE1126'],
            layout: 'horizontal',
          },
        ],
        recap: [
          'Shares the historic Gran Colombia palette of yellow, blue, and red with Ecuador and Venezuela.',
          'Its distinctive 2:1:1 horizontal stripe ratio devotes half the height to golden yellow.',
          'Blue represents Colombia’s dual Pacific and Caribbean coastlines while red commemorates courage.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "How do you distinguish Colombia, Ecuador, and Venezuela at a quick glance? Colombia flies clean 2:1:1 stripes with ZERO stars or crest on its civil/national flag!",
          },
          anatomy: {
            expression: 'curious',
            text: "Measuring 2-1-1 vertically isn't an accident: double-wide yellow literally reflects abundance covering half the canvas!",
          },
          meanings: {
            expression: 'happy',
            text: "Blue celebrates both oceans kissing Colombia's coasts—plus major arteries like the Magdalena River linking mountain towns down to the sea.",
          },
          evolution: {
            expression: 'explaining',
            text: "Interestingly, between 1834 and 1861 New Granada tried turning these exact three bands vertically before flipping back horizontally!",
          },
          recap: {
            expression: 'determined',
            text: "Onward to Muisca goldwork, Cartagena forts, and Bolívar's campaigns in Chapter 02!",
          },
        },
      },
      history: {
        intro:
          'Colombian history stretches from refined Indigenous Muisca and Tairona goldsmith societies through colonial Caribbean port defenses, Bolívar’s republic of Gran Colombia, modern coffee growth, and recent peace efforts.',
        ancientRoots:
          'Tairona builders engineered terraced stone mountain cities like Ciudad Perdida in the Sierra Nevada while highland Muisca communities fashioned golden *tunjos* and staged sacred Lake Guatavita investiture rituals inspiring colonial tales of *El Dorado*.',
        milestones: [
          {
            period: '1533–1819',
            title: 'Walled Cartagena & Battle of Boyacá',
            summary:
              'Carib port Cartagena de Indias rose as Spain’s heavily fortified South American trade stronghold until Simón Bolívar and Francisco de Paula Santander crossed icy Páramo de Pisba trails to defeat royalist forces at Boyacá on 7 August 1819.',
            keyFigure: 'Simón Bolívar & Policarpa Salavarrieta',
          },
          {
            period: '1821–1830 & 1903',
            title: 'Gran Colombia & Coffee Republic Transformation',
            summary:
              'United briefly with Venezuela, Ecuador, and Panama until 1830, Colombia endured harsh mid-century and 1900 civil conflicts (Thousand Days’ War) before small Andean coffee estates helped anchor mid-20th-century urbanization.',
          },
          {
            period: '1960s–2016',
            title: 'Armed Conflict, Urban Renewal & 2016 Peace Accord',
            summary:
              'Overcoming decades of internal insurgency and cartel violence that rocked cities in the 1980s–90s, civic transformation in Bogotá and Medellín and the 2016 Peace Agreement opened rural landscapes and conservation corridors.',
          },
        ],
        modernNation:
          'Modern Colombia integrates vibrant music, flowers, coffee, digital innovation, and emerald/oil trade while striving to extend peace and services across remote regions.',
        recap: [
          'Muisca lake offerings helped spark the El Dorado legend while Tairona engineered lost stone terraces.',
          'Boyacá (1819) secured independence; Gran Colombia fractured into sister republics in 1830.',
          'Urban innovation and the 2016 Peace Agreement reshaped 21st-century Colombia.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "Look at Bogotá's Gold Museum and you'll immediately see why ancient Muisca and Quimbaya metalwork captivated every historian!",
          },
          roots: {
            expression: 'curious',
            text: "Actually 'El Dorado' wasn't originally a city at all—it meant 'The Gilded One', a Muisca ruler dusted in gold paddling onto sacred Lake Guatavita!",
          },
          timeline: {
            expression: 'explaining',
            text: "Heroine Policarpa Salavarrieta ('La Pola') bravely passed patriot intelligence before losing her life in 1817—still honoured today on Colombian stamps and currency!",
          },
          modern: {
            expression: 'happy',
            text: "Medellín even pioneered hillside cable cars (Metrocable) tying steep mountain neighborhoods straight into city metro lines!",
          },
          recap: {
            expression: 'determined',
            text: "Ready for twin-ocean coastlines, coastal snowy peaks, and five-coloured rivers in Chapter 03?",
          },
        },
      },
      country: {
        intro:
          'No other South American geography splits the Andes into three lofty mountain chains beside an isolated snow-capped coastal massif rising straight above Caribbean palm beaches.',
        landscapeOverview:
          'Entering south from Ecuador, the Andes splits into the **Western, Central, and Eastern Cordilleras** enclosing warm fertile **Cauca and Magdalena river valleys**; far north beside Santa Marta rises Earth’s tallest coastal massif (**Pico Cristóbal Colón ~5,700 m**), while eastward stretch flat Orinoco *Llanos* and dense Amazon canopies.',
        climateAndEcosystems:
          'Temperature depends primarily on altitude (“thermal floors”): steaming sea-level coastlines (*tierra caliente*), temperate coffee hills around Medellín (*tierra templada*), brisk misty plateaus in Bogotá (*tierra fría*), and frosty high moorland *páramos*.',
        features: [
          {
            name: 'Sierra Nevada de Santa Marta',
            category: 'Mountain',
            coords: [-73.68, 10.86],
            metric: '~5,700 m (world’s highest coastal range)',
            summary: 'Glacier-topped pyramid rising steeply barely 42 km inland from Caribbean beaches.',
          },
          {
            name: 'Magdalena River Corridor',
            category: 'River',
            coords: [-74.75, 7.50],
            metric: '1,528 km principal river',
            summary: 'Broad navigable artery flowing northward between Central and Eastern Andes straight into the Caribbean.',
          },
          {
            name: 'Caño Cristales (Serranía de la Macarena)',
            category: 'National Park',
            coords: [-73.79, 2.26],
            metric: 'Seasonal “River of Five Colours”',
            summary: 'Crystal stream tinted magenta, gold, and green every summer-to-wet transition by endemic riverweed.',
          },
        ],
        majorCities: [
          { name: 'Bogotá', role: 'High-Plateau Capital (2,640 m)', coords: [-74.0721, 4.7110] },
          { name: 'Medellín', role: 'Aburrá Valley Innovation & Flower Hub', coords: [-75.5636, 6.2518] },
          { name: 'Cali', role: 'Cauca Valley & Salsa Hub', coords: [-76.5320, 3.4516] },
          { name: 'Cartagena', role: 'Historic Walled Caribbean Port', coords: [-75.4794, 10.3910] },
        ],
        recap: [
          'The Andes splits inside Colombia into three parallel ranges separated by river valleys.',
          'Sierra Nevada de Santa Marta towers ~5,700 metres right above tropical Caribbean shores.',
          'Altitude bands give neighbouring cities radically different climates at identical latitudes.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "Notice how Colombia flips normal temperature rules—not north vs south, it's UP vs DOWN! Altitude practically sets the weather thermostat!",
          },
          landscape: {
            expression: 'surprised',
            text: "Imagine swimming in warm Caribbean waves at Santa Marta and looking inland up at snowfields nearly 5,700 metres high just forty kilometres away!",
          },
          climate: {
            expression: 'curious',
            text: "High mountain páramo sponges soaked in cloud fog feed crystal streams flowing down toward farms and millions of taps in Bogotá.",
          },
          landmarks: {
            expression: 'excited',
            text: "Between June and November, Caño Cristales glows with pink-magenta aquatic moss blooms over carved sandstone pools!",
          },
          recap: {
            expression: 'proud',
            text: "Wait until Chapter 04—nearly 2,000 bird species and literary Nobel heritage!",
          },
        },
      },
      didYouKnow: {
        intro:
          'Astounding species counts, aquatic botanical wonders, and world-renowned coffee valleys highlight Colombian marvels.',
        items: [
          {
            category: 'Nature',
            title: 'World’s Highest Bird and Orchid Species Diversity',
            detail:
              'Meeting Caribbean, Pacific, Andean, Orinoco, and Amazon habitats makes Colombia #1 worldwide in documented bird species (more than 1,900 recorded) and orchids, plus second overall in total plant and vertebrate biodiversity.',
          },
          {
            category: 'Geography',
            title: 'Unique Twin-Ocean Coastline in South America',
            detail:
              'Colombia is the only sovereign South American country boasting direct coastlines on both the Pacific Ocean and the Caribbean Sea/Atlantic basin.',
          },
          {
            category: 'Culture',
            title: 'Coffee Cultural Landscape & Gabriel García Márquez',
            detail:
              'Steep hand-picked coffee farms in Caldas, Quindío, and Risaralda earned UNESCO landscape listing, while Caribbean-born novelist Gabriel García Márquez carried Colombian magical realism to the 1982 Nobel Prize.',
          },
        ],
        recap: [
          'Colombia leads the globe in documented bird species (1,900+) and native orchids.',
          'It stands uniquely in South America bordering both Caribbean and Pacific shores.',
          'Steep Coffee Cultural Landscapes and Nobel laureate Gabriel García Márquez celebrate heritage.',
        ],
        krisCommentary: {
          intro: {
            expression: 'excited',
            text: "Nearly one in every five bird species flying anywhere on Earth has been spotted inside Colombia—ready for Chapter 04?",
          },
          discoveriesA: {
            expression: 'surprised',
            text: "Over 1,900 bird species! Cloud-forest hummingbirds, emerald toucanets, and Andean condors thrive side by side because three Andean valleys isolate wildlife habitats!",
          },
          discoveriesB: {
            expression: 'happy',
            text: "Plus steep coffee terraces on 45-degree slopes mean farmers still hand-pick bright red ripe cherries basket by basket!",
          },
          recap: {
            expression: 'proud',
            text: "Colombia complete! Let's hop straight onto the Equator—into Ecuador's volcano-lined avenues next.",
          },
        },
      },
    },
    krisCompletion: {
      expression: 'proud',
      text: "Two oceans, three Andean chains, and 1,900+ bird species—Colombia is stamped in MY ATLAS!",
    },
    sources: [
      { title: 'Símbolos Patrios de Colombia & Cancillería', publisher: 'Cancillería de Colombia', url: 'https://www.cancilleria.gov.co', year: '2024' },
      { title: 'Port, Fortresses of Cartagena & Coffee Cultural Landscape', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org', year: '2024' },
      { title: 'Colombia Biodiversity & Population Overview', publisher: 'DANE / World Bank', url: 'https://www.worldbank.org/en/country/colombia', year: '2023' },
    ],
  },

  ec: {
    code: 'ec',
    coverageStatus: 'complete',
    chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
    partA: {
      introHook:
        'Named quite literally after the imaginary line crossing just north of its mountain capital, Ecuador packs Pacific palms, snowy equatorial volcanoes, Amazon headwaters, and the volcanic Galápagos Islands into a remarkably compact footprint.',
      locationExplanation:
        'Tucked between Colombia and Peru on South America’s northwestern Pacific bulge, Ecuador spans four strikingly distinct worlds across land and ocean.',
      nationalHighlight:
        'Because Earth swells gently along its equatorial waistline, snowy Mount Chimborazo puts climbers farther from Earth’s centre than Mount Everest.',
      krisA1: {
        expression: 'friendly',
        text: "¡Bienvenidos to Ecuador! Look at the yellow-blue-red Gran Colombia stripes carrying an extraordinary coat of arms—featuring an Andean Condor and snow-capped Chimborazo right in the oval!",
      },
      krisA2: {
        expression: 'explaining',
        text: "Trace across four tiny zones: coastal Guayaquil, Quito high in the volcano-lined Andes, wild Napo rivers pouring toward the Amazon, plus the Galápagos 1,000 km offshore!",
      },
      krisA3: {
        expression: 'curious',
        text: "Giant Galápagos tortoises, Mount Chimborazo touching outer space, and true equatorial shadows—shall we begin all four chapters?",
      },
    },
    chapters: {
      flag: {
        intro:
          'Following independence within Gran Colombia and a brief 1845–1860 pale blue-and-white revolution banner, President Gabriel García Moreno restored the historic yellow-blue-red tricolour on 26 September 1860, finalised with its detailed national coat of arms in 1900.',
        adoptedDate: '26 September 1860 (coat of arms codified 31 October 1900)',
        designerOrOrigin: 'Gran Colombia tricolour heritage; 1860 decree by Gabriel García Moreno',
        overview:
          'A 2:3 banner in the asymmetric 2:1:1 horizontal yellow-blue-red format charged at the centre with Ecuador’s oval coat of arms crowned by an Andean condor.',
        symbolsAndColors: [
          {
            name: 'Yellow Band (Double Width)',
            hex: '#FFD100',
            proportionNote: 'Upper half (2/4 of hoist)',
            officialMeaning: 'Symbolises gold, lush equatorial agricultural harvests, and sunlight.',
          },
          {
            name: 'Blue Band',
            hex: '#003893',
            proportionNote: 'Third quarter (1/4 of hoist)',
            officialMeaning: 'Evokes clear Andean skies and the Pacific Ocean washing Ecuador’s shores and islands.',
          },
          {
            name: 'Red Band',
            hex: '#CE1126',
            proportionNote: 'Bottom quarter (1/4 of hoist)',
            officialMeaning: 'Honours courage and the blood shed by independence heroes.',
          },
          {
            name: 'Andean Condor & Chimborazo Coat of Arms',
            hex: '#6B4E23',
            proportionNote: 'Centred oval crest topped by spread-winged condor',
            officialMeaning:
              'Displays snowy Mount Chimborazo feeding the Guayas River carrying the 1841 steamship Guayas, framed by a golden zodiac sun marking historic 1845–1860 constitutional milestones and guarded above by an Andean condor.',
          },
        ],
        evolution: [
          {
            era: '1845–1860',
            title: 'Marcist Revolution White & Sky-Blue Banner',
            summary:
              'Following the March 1845 uprising, Ecuador temporarily flew three vertical white-and-light-blue stripes speckled with stars signifying provinces.',
            colors: ['#FFFFFF', '#5BC2E7'],
            layout: 'vertical',
          },
          {
            era: '1860–Present',
            title: 'Restored Gran Colombia Tricolour with Oval Arms',
            summary:
              'Re-adopted yellow-blue-red on 26 September 1860 (celebrated annually as Flag Day) and anchored the official Chimborazo-and-Condor shield cleanly in 1900.',
            colors: ['#FFD100', '#003893', '#CE1126'],
            layout: 'horizontal',
          },
        ],
        recap: [
          'Restored on 26 September 1860 in yellow (50%), blue (25%), and red (25%).',
          'Ecuador’s coat of arms keeps the flag unmistakably distinct from Colombia’s plain civil tricolour.',
          'The central shield uniquely pictures snowy Mount Chimborazo and South America’s Pacific steamship Guayas.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "Remember our earlier Colombia check? Both keep wide 2:1:1 yellow-blue-red stripes—and Ecuador places an oval mountain-and-condor shield boldly across the middle!",
          },
          anatomy: {
            expression: 'curious',
            text: "Peek right inside that little central oval: there's even a tiny paddle steamboat! It commemorates the Guayas, the first steamship built along South America's Pacific coast back in 1841!",
          },
          meanings: {
            expression: 'happy',
            text: "Up top spreads a mighty Andean Condor—symbolising strength and readiness to soar high above Chimborazo's glaciers.",
          },
          evolution: {
            expression: 'explaining',
            text: "Every September 26th, Ecuadorian students honour Flag Day in celebration of that 1860 restoration.",
          },
          recap: {
            expression: 'determined',
            text: "Flag inspected! Onward into Valdivia ceramics, Inca mountain fortresses, and Quito's May 1822 liberation in Chapter 02!",
          },
        },
      },
      history: {
        intro:
          'Ecuadorian history bridges early Valdivia potters and northern Inca stonework with Quito’s pioneering 1809 independence cry, twentieth-century resource transitions, and legal protections for Indigenous heritage and nature.',
        ancientRoots:
          'Coastal **Valdivia** settlements fired pottery among the earliest known in the Americas around 3500 BCE; millennia later Inca rulers integrated northern highlands into *Tawantinsuyu*, developing Cuenca (Tomebamba) and serving as Emperor Atahualpa’s northern stronghold.',
        milestones: [
          {
            period: '1809 & 24 May 1822',
            title: 'Quito’s First Cry & Battle of Pichincha',
            summary:
              'Known as “Luz de América” after Quito’s August 1809 self-government revolt, Ecuador gained decisive liberty when Antonio José de Sucre defeated royalist troops high on Pichincha’s volcanic slopes above Quito in 1822.',
            keyFigure: 'Antonio José de Sucre & Eugenio Espejo',
          },
          {
            period: '1830 & 1895–1912',
            title: 'Separate Republic & Trans-Andean Liberal Era',
            summary:
              'Splitting from Gran Colombia in 1830 as the Republic of Ecuador, coastal Guayaquil cocoa trade later fuelled Eloy Alfaro’s 1895 Liberal Revolution—building the steep Quito-to-Guayaquil railway through the Andes and separating church and state.',
            keyFigure: 'Eloy Alfaro',
          },
          {
            period: '1970s–Present',
            title: 'Oil Boom, Dollarisation (2000) & Constitutional Nature Rights',
            summary:
              'Amazon oil discoveries transformed public budgets from the 1970s; following a severe financial crisis Ecuador adopted the US Dollar in 2000, and its 2008 Constitution famously enshrined legal rights for *Pachamama* (Nature).',
          },
        ],
        modernNation:
          'Modern Ecuador exports petroleum, bananas, farmed shrimp, roses, and fine Arriba cacao while protecting Galápagos marine sanctuaries and rich Andean-Amazonian cultures.',
        recap: [
          'Ancient Valdivia villages pioneered early American pottery before Inca integration of Quito and Cuenca.',
          'Antonio José de Sucre’s 1822 victory on Mount Pichincha won independence before Ecuador split in 1830.',
          'Ecuador adopted the US dollar in 2000 and enshrined constitutional Rights of Nature in 2008.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "Notice how people in Quito still celebrate its nickname 'Light of America'—honouring bold 1809 self-government patriots years before many neighbours moved!",
          },
          roots: {
            expression: 'curious',
            text: "Coastal Valdivia archaeological shells and clay figurines date over five millennia back—among the oldest ceramic traditions in the entire Americas!",
          },
          timeline: {
            expression: 'explaining',
            text: "Think about building a steam railroad right up nearly vertical zigzags like 'Devil's Nose' under Eloy Alfaro in the 1900s—connecting tropical coastal ports to high Quito!",
          },
          modern: {
            expression: 'happy',
            text: "In 2008, Ecuador also broke new global legal ground by recognizing rivers and forests as holders of constitutional Rights of Nature!",
          },
          recap: {
            expression: 'determined',
            text: "Time to explore the 'Avenue of Volcanoes' and the famous Galápagos archipelago in Chapter 03!",
          },
        },
      },
      country: {
        intro:
          'Crossing Ecuador west to east moves from warm Pacific beaches and tropical mangroves straight up towering snow-capped volcanoes and back down into wet upper Amazon headwaters—while the volcanic Galápagos lie far offshore.',
        landscapeOverview:
          'Two steep parallel Andean cordilleras frame a high inter-Andean valley corridor nicknamed the **Avenue of the Volcanoes** by Alexander von Humboldt, lined by towering symmetrical cones **Cotopaxi (5,897 m)** and **Chimborazo (6,263 m)**; eastward waters join the Napo toward the Amazon while coastal Guayas lowlands fan toward the Pacific.',
        climateAndEcosystems:
          'Cool perpetual-spring highland towns contrast with humid coastal savannas, lush rainforest across Yasuní in the Oriente, and cool Humboldt/Cromwell ocean currents swirling unique wildlife around the Galápagos.',
        features: [
          {
            name: 'Mount Chimborazo',
            category: 'Mountain',
            coords: [-78.817, -1.469],
            metric: '6,263 m (farthest point from Earth’s centre)',
            summary: 'Ice-capped dormant stratovolcano standing just south of the Equator along Earth’s widest bulge.',
          },
          {
            name: 'Galápagos Islands',
            category: 'Island',
            coords: [-90.55, -0.60],
            metric: 'UNESCO volcanic archipelago ~1,000 km offshore',
            summary: 'Living natural laboratory of giant tortoises, marine iguanas, and blue-footed boobies.',
          },
          {
            name: 'Cotopaxi Stratovolcano',
            category: 'Mountain',
            coords: [-78.436, -0.680],
            metric: '5,897 m snow-crowned active volcano',
            summary: 'Near-perfect symmetrical white cone towering plainly south of Quito.',
          },
        ],
        majorCities: [
          { name: 'Quito', role: 'High-Altitude UNESCO Capital (2,850 m)', coords: [-78.4678, -0.1807] },
          { name: 'Guayaquil', role: 'Largest Port City on the Guayas River', coords: [-79.8891, -2.1894] },
          { name: 'Cuenca', role: 'Southern Colonial Arts & Hat-Weaving City', coords: [-79.0045, -2.9001] },
          { name: 'Puerto Ayora', role: 'Galápagos Research Hub (Santa Cruz)', coords: [-90.3130, -0.7430] },
        ],
        recap: [
          'Ecuador encompasses four geographic worlds: Costa, Sierra, Oriente (Amazon), and Galápagos.',
          'Cotopaxi (5,897 m) and Chimborazo (6,263 m) crown the high Avenue of the Volcanoes.',
          'Ancient volcanic uplifts far out in the Pacific created the extraordinary Galápagos ecosystem.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "Stand outdoors at Quito's Mitad del Mundo monument 25 km north of the city—and remember it actually snows year-round right nearby on equatorial volcano caps!",
          },
          landscape: {
            expression: 'surprised',
            text: "Quito sits tucked inside an elongated mountain valley 2,850 metres above sea level—overlooked right down the road by glittering snow-crowned Cotopaxi!",
          },
          climate: {
            expression: 'curious',
            text: "Why can tropical marine iguanas bask beside cold-water penguins right along the Galápagos Equator? Deep chilly Pacific currents well right up onto volcanic lava shores!",
          },
          landmarks: {
            expression: 'excited',
            text: "Quito's cobblestone Old Town and Cuenca's turquoise domes were actually among the earliest UNESCO cultural sites inscribed back in 1978!",
          },
          recap: {
            expression: 'proud',
            text: "Wait until Chapter 04—watch Chimborazo beat Everest cleanly on distance from Earth's core!",
          },
        },
      },
      didYouKnow: {
        intro:
          'Planetary geometry, Darwinian volcanic islands, and famous straw hats with a geographic twist conclude Ecuador.',
        items: [
          {
            category: 'Geography',
            title: 'Chimborazo’s Summit Is Farther From Earth’s Core Than Everest',
            detail:
              'Because Earth spins and bulges outward ~21 km wider around the Equator than at the poles, standing atop 6,263-metre Chimborazo puts hikers ~6,384.4 km from Earth’s centre—roughly 2.1 km closer to outer space than Everest’s peak!',
          },
          {
            category: 'Nature',
            title: 'Galápagos Marine Wildlife Inspired Evolutionary Science',
            detail:
              'Observing distinct beak adaptations in finches and giant tortoises varying island by island during his 1835 HMS Beagle visit helped Charles Darwin develop the theory of natural selection.',
          },
          {
            category: 'Tradition',
            title: '“Panama Hats” Originate From Ecuadorian Toquilla Weaving',
            detail:
              'Hand-woven over weeks from soft Carludovica palm fibres in coastal Montecristi and highland Cuenca (UNESCO Intangible Heritage), these breathable hats gained their English nickname simply because miners and travellers bought them passing through Panama’s transit ports.',
          },
        ],
        recap: [
          'Earth’s equatorial bulge places Chimborazo’s snow peak farther from Earth’s centre than Mount Everest.',
          'Island-by-island wildlife variations across the Galápagos helped inspire Darwin’s evolutionary theory.',
          'Fine hand-woven toquilla hats—often mislabelled “Panama hats”—are traditional Ecuadorian craftsmanship.',
        ],
        krisCommentary: {
          intro: {
            expression: 'excited',
            text: "Ready to see how physics lets a 6,263-metre peak outdistance 8,849-metre Everest? Jump into Chapter 04!",
          },
          discoveriesA: {
            expression: 'surprised',
            text: "Gravity and spin bulge Earth smoothly at the belly—giving equatorial Chimborazo a massive ~21-kilometre head start over Himalayan peaks!",
          },
          discoveriesB: {
            expression: 'happy',
            text: "And next time someone spots a classic woven straw 'Panama hat', tell them the artisans in Montecristi and Cuenca wove every fine palm strand right in Ecuador!",
          },
          recap: {
            expression: 'proud',
            text: "Ecuador complete! Let's soar high up onto the Altiplano salt plains for Bolivia next.",
          },
        },
      },
    },
    krisCompletion: {
      expression: 'proud',
      text: "Chimborazo reaching toward the stars, Galápagos tortoises, and Quito's peaks—Ecuador is stamped in MY ATLAS!",
    },
    sources: [
      { title: 'City of Quito, Galápagos Islands & Toquilla Straw Hat Craft', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org', year: '2024' },
      { title: 'Chimborazo Planetary Bulge Geodesy & Volcano Facts', publisher: 'IGM Ecuador / NOAA', url: 'https://oceanservice.noaa.gov/facts/highestpoint.html', year: '2024' },
      { title: 'Ecuador Country Profile & Population', publisher: 'INEC Ecuador / World Bank', url: 'https://www.worldbank.org/en/country/ecuador', year: '2023' },
    ],
  },

  bo: {
    code: 'bo',
    coverageStatus: 'complete',
    chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
    partA: {
      introHook:
        'Rising from endless mirror-like Andean salt plains onto towering snow peaks before plunging steeply down into warm Amazon jungles, Bolivia preserves deep Indigenous roots across South America’s rugged heartland.',
      locationExplanation:
        'Landlocked in central-western South America bordered by Brazil, Paraguay, Argentina, Chile, and Peru, Bolivia shares highest-navigable Lake Titicaca along its northwestern frontier.',
      nationalHighlight:
        'Dual capitals—constitutional Sucre in mild southern valleys and high-altitude administrative La Paz tucked inside a dramatic Andean canyon—anchor a plurinational republic recognizing 36 Indigenous languages.',
      krisA1: {
        expression: 'friendly',
        text: "¡Bienvenidos to Bolivia! Look at those bright horizontal bands of red, yellow, and green—representing fearless patriots, mountain mineral treasures, and lush nature.",
      },
      krisA2: {
        expression: 'explaining',
        text: "Trace up high along the western Altiplano plateau 3,800 metres in the sky—home to vast snowy Salar de Uyuni salt pans before the eastern slopes plunge right down to humid Amazon rainforest!",
      },
      krisA3: {
        expression: 'curious',
        text: "Did you know Bolivia's 2009 Constitution also grants official co-national status to the seven-coloured checkered Wiphala? Let's explore all four chapters!",
      },
    },
    chapters: {
      flag: {
        intro:
          'Adopted in its clean red, yellow, and green horizontal sequence on 31 October 1851 under President Manuel Isidoro Belzu, Bolivia’s tricolour was complemented in the 2009 Constitution by recognizing the rainbow checkered **Wiphala** alongside it as an official national symbol.',
        adoptedDate: '31 October 1851 (Wiphala constitutionally co-recognised 2009)',
        designerOrOrigin: 'Presidential standardization by Manuel Isidoro Belzu (1851); Andean Wiphala heritage',
        overview:
          'Three equal horizontal stripes—red on top, yellow across the centre, and green below (proportions typically 15:22; state ensign adds the oval coat of arms featuring Cerro Rico of Potosí and an Andean condor).',
        symbolsAndColors: [
          {
            name: 'Red Top Band',
            hex: '#D52B1E',
            proportionNote: 'Upper horizontal third',
            officialMeaning: 'Symbolises the courage and blood shed by heroes defending and founding the homeland.',
          },
          {
            name: 'Yellow Central Band',
            hex: '#F9E300',
            proportionNote: 'Middle horizontal third',
            officialMeaning: 'Represents Bolivia’s rich subterranean mineral deposits and natural wealth.',
          },
          {
            name: 'Green Bottom Band',
            hex: '#007934',
            proportionNote: 'Lower horizontal third',
            officialMeaning: 'Stands for lush lowlands, natural fertility, and hope for progress.',
          },
        ],
        evolution: [
          {
            era: '1825–1851',
            title: 'Early Starred Green–Red–Green & Inverted Variations',
            summary:
              'Between independence in 1825 and 1851, Bolivia flew green-red-green stars before rearranging the stripes as yellow-red-green prior to Belzu’s reform.',
            colors: ['#007934', '#D52B1E', '#F9E300'],
            layout: 'horizontal',
          },
          {
            era: '1851–Present',
            title: 'Red–Yellow–Green National Tricolour (Paired with Wiphala 2009)',
            summary:
              'Locked in modern red-yellow-green top-to-bottom sequence in 1851; Article 6 of the 2009 Constitution places the seven-coloured Indigenous Wiphala alongside it on public institutions.',
            colors: ['#D52B1E', '#F9E300', '#007934'],
            layout: 'horizontal',
          },
        ],
        recap: [
          'Standardised top-to-bottom as red, yellow, and green in October 1851.',
          'Red honours heroic sacrifice; yellow highlights mineral riches; green stands for forests and hope.',
          'Bolivia’s 2009 Constitution also recognizes the seven-colour checkered Wiphala as a national symbol.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "Wait—don't confuse these red-yellow-green bands with African flags like Ghana! Notice Bolivia has ZERO black star in the yellow band—instead its state flag carries Potosí's silver mountain coat of arms!",
          },
          anatomy: {
            expression: 'curious',
            text: "And whenever you look at Bolivian public squares today, you'll often see the tricolour waving right alongside the dazzling seven-colour checkered Wiphala!",
          },
          meanings: {
            expression: 'happy',
            text: "Each stripe matches Bolivia's landscape story: courageous history in red, silver-and-lithium highlands in yellow, and eastern Amazon jungles in green!",
          },
          evolution: {
            expression: 'explaining',
            text: "Notice how three distinct flag arrangements passed through Congress between 1825 and 1851 before red-yellow-green stuck permanently!",
          },
          recap: {
            expression: 'determined',
            text: "Next stop Chapter 02—Tiwanaku stone temples, silver mountains at Potosí, and Bolivia's fight for independence!",
          },
        },
      },
      history: {
        intro:
          'Bolivian history spans monumental pre-Inca Tiwanaku civilisation around Lake Titicaca, Potosí’s world-changing silver mountain, 1809–1825 liberation wars, loss of sea access in 1884, and Indigenous constitutional empowerment.',
        ancientRoots:
          'Long before the Inca arrived, **Tiwanaku** flourished between ~400 and 1000 CE beside Lake Titicaca using raised-field agriculture (*sukakollos*) and finely carved volcanic stone arches like the famous Gateway of the Sun.',
        milestones: [
          {
            period: '1545–1700s',
            title: 'Cerro Rico Silver Boom at Potosí',
            summary:
              'Discovery of vast silver veins inside Potosí’s Cerro Rico in 1545 turned a 4,000-metre Andean camp into one of Earth’s richest and largest cities, minting silver coins circulating across Europe and Asia alongside gruelling Indigenous mita labour.',
          },
          {
            period: '1809–1825 & 1879–1884',
            title: 'Chuquisaca Cry, Founding Independence & War of the Pacific',
            summary:
              'Following Chuquisaca’s early May 1809 uprising, Antonio José de Sucre secured independence on 6 August 1825 (named after Simón Bolívar); however, the 1879–1884 War of the Pacific against Chile cost Bolivia its Atacama coastal strip.',
            keyFigure: 'Simón Bolívar, Sucre & Bartolina Sisa (earlier 1781 uprising)',
          },
          {
            period: '1952 & 2009',
            title: 'National Revolution & Plurinational Constitution',
            summary:
              'The 1952 Revolution introduced universal suffrage, nationalised major tin mines, and broke up feudal estates; in 2006–2009 Bolivia deepened Indigenous self-recognition under its Plurinational State constitution.',
          },
        ],
        modernNation:
          'Today Bolivia combines natural gas, zinc/silver mining, quinoa and soybean exports, and growing lithium exploration while balancing regional autonomy between Andean highlands and lowland Santa Cruz.',
        recap: [
          'Pre-Inca Tiwanaku builders raised monumental stone shrines beside high Lake Titicaca.',
          'Silver from Potosí’s Cerro Rico fuelled early global trade starting in 1545.',
          'Following 1825 independence and losing Pacific territory in 1884, the 1952 Revolution and 2009 Constitution widened civic inclusion.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "History sits visibly right in the earth here—from carved Tiwanaku blocks older than medieval cathedrals to honeycombed silver mines high in Potosí!",
          },
          roots: {
            expression: 'curious',
            text: "During the 1600s, freezing silver-boom Potosí actually matched London and Paris in population—built nearly four kilometres above sea level!",
          },
          timeline: {
            expression: 'explaining',
            text: "Even without Pacific beaches since 1884, Bolivia still maintains a real Navy patrolling Lake Titicaca and deep Amazon river tributaries!",
          },
          modern: {
            expression: 'determined',
            text: "That 1952 National Revolution opened voting booths to millions of rural Quechua and Aymara citizens for the very first time.",
          },
          recap: {
            expression: 'happy',
            text: "Let's climb high onto mirror-like Salar de Uyuni and peek down into La Paz's canyon city in Chapter 03!",
          },
        },
      },
      country: {
        intro:
          'Stepping across Bolivia crosses a breath-taking drop: icy ~4,000-metre Andean salt basins and volcano peaks tumble steeply east through lush *Yungas* cloud valleys into sprawling Amazon and Chaco plains.',
        landscapeOverview:
          'Western Bolivia spans the broad high **Altiplano** enclosed by two towering Andean ranges—Crowned by **Nevado Sajama (6,542 m)**—holding **Lake Titicaca** up north and **Salar de Uyuni** south; eastward two-thirds of the territory drops dramatically into lowland rainforests and savannas around Santa Cruz.',
        climateAndEcosystems:
          'Thin, crisp mountain air chills nights across high dry Altiplano steppes, whereas lush eastern river basins along the Beni and Mamoré rivers stay steamy, humid, and full of pink river dolphins and macaws.',
        features: [
          {
            name: 'Salar de Uyuni',
            category: 'Plain',
            coords: [-67.489, -20.133],
            metric: '10,582 km² (Earth’s largest salt flat)',
            summary: 'Dazzling hexagonal crust left by prehistoric Lake Minchin turning into an immense mirror every wet season.',
          },
          {
            name: 'Lake Titicaca (Isla del Sol)',
            category: 'Lake',
            coords: [-69.17, -16.02],
            metric: '3,812 m elevation (highest navigable lake)',
            summary: 'Vast cobalt highland sea straddling the Bolivia–Peru frontier anchored by Inca terrace shrines.',
          },
          {
            name: 'Nevado Sajama',
            category: 'Mountain',
            coords: [-68.88, -18.10],
            metric: '6,542 m (highest peak in Bolivia)',
            summary: 'Snow-capped dormant stratovolcano surrounded by some of Earth’s highest queñua woodland.',
          },
        ],
        majorCities: [
          { name: 'Sucre', role: 'Constitutional & Judicial Capital', coords: [-65.2592, -19.0196] },
          { name: 'La Paz', role: 'Seat of Government (3,640 m Canyon)', coords: [-68.1193, -16.4897] },
          { name: 'Santa Cruz de la Sierra', role: 'Eastern Lowland Economic Hub', coords: [-63.1812, -17.7833] },
          { name: 'Potosí', role: 'Historic Silver City (4,090 m)', coords: [-65.7531, -19.5836] },
        ],
        recap: [
          'Salar de Uyuni forms a 10,582-km² crust left behind by giant vanished highland lakes.',
          'Bolivia shares high Lake Titicaca at 3,812 m while Sucre and La Paz divide capital duties.',
          'Eastern Bolivia slopes steeply into low tropical forests covering well over half the country.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "Notice most visitors think Bolivia is purely high frosty peaks—yet sprawling tropical jungles east of Santa Cruz actually cover over half the country!",
          },
          landscape: {
            expression: 'surprised',
            text: "In La Paz, commuters soar silently over steep red-brick canyon cliffs aboard bright coloured cable-car gondolas ('Mi Teleférico')—a skyway metro built around geography!",
          },
          climate: {
            expression: 'curious',
            text: "On Salar de Uyuni, shallow summer rainwater turns ten thousand square kilometres of salt crystal into Earth's giant natural mirror!",
          },
          landmarks: {
            expression: 'excited',
            text: "Right off Isla del Sol on glassy Lake Titicaca, terraced hillside farms still yield ancient strains of frost-tolerant Andean potatoes and quinoa!",
          },
          recap: {
            expression: 'proud',
            text: "Let's check satellite-calibrating salt mirrors and 37 official languages in Chapter 04!",
          },
        },
      },
      didYouKnow: {
        intro:
          'Space-age salt-flat geometry, constitutional linguistic diversity, and sky-high urban cableways highlight Bolivia.',
        items: [
          {
            category: 'Geography',
            title: 'Salar de Uyuni Helps Calibrate Orbiting Earth Satellites',
            detail:
              'Covering over 10,500 km² with elevation changes barely exceeding one metre across vast distances—plus high-reflectivity flat salt crust—Salar de Uyuni offers orbital laser altimeters a uniquely level reference target.',
          },
          {
            category: 'Culture',
            title: 'Constitutionally Recognises Spanish Plus 36 Indigenous Languages',
            detail:
              'Adopted in 2009, Bolivia’s Constitution grants official status not only to Spanish, Quechua, Aymara, and Guaraní, but 36 Indigenous languages spanning mountain and Amazonian communities, alongside dual capitals in Sucre and La Paz.',
          },
          {
            category: 'Innovation',
            title: 'Mi Teleférico Turned Steep Canyon Slopes Into Public Transit',
            detail:
              'Launched in 2014 connecting La Paz (~3,640 m) straight up to sister city El Alto (~4,095 m), Bolivia built the world’s longest urban aerial cable-car network.',
          },
        ],
        recap: [
          'Ultra-flat Salar de Uyuni doubles as an atmospheric and satellite altimetry calibration target.',
          'Bolivia constitutionally grants official status to Spanish and 36 Indigenous languages, plus dual capitals.',
          'La Paz–El Alto’s Mi Teleférico operates the largest urban passenger cable-car network on Earth.',
        ],
        krisCommentary: {
          intro: {
            expression: 'excited',
            text: "Salt polygons measuring up space satellites AND cable cars acting like daily subway trains? Chapter 04 has both!",
          },
          discoveriesA: {
            expression: 'surprised',
            text: "Think about an ancient dried lake bed so ridiculously smooth and bright across 10,000 square kilometres that space agencies bounce satellite beams off it to calibrate altitude sensors!",
          },
          discoveriesB: {
            expression: 'happy',
            text: "Meanwhile commuters gliding smoothly over La Paz traffic inside colourful Mi Teleférico gondolas enjoy snow-mountain views every single morning!",
          },
          recap: {
            expression: 'proud',
            text: "Bolivia stamped! That wraps up all 10 new Americas countries—ready to cross the Atlantic into Africa next!",
          },
        },
      },
    },
    krisCompletion: {
      expression: 'proud',
      text: "Salt-flat mirrors, dual capitals, and canyon cable cars—Bolivia is stamped in MY ATLAS!",
    },
    sources: [
      { title: 'Constitución Política del Estado (Art. 5 & Art. 6)', publisher: 'Gaceta Oficial de Bolivia', url: 'https://www.gacetaoficialdebolivia.gob.bo', year: '2024' },
      { title: 'City of Potosí, Tiwanaku & Sucre Heritage Properties', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org', year: '2024' },
      { title: 'Bolivia Country Profile & Population', publisher: 'INE Bolivia / World Bank', url: 'https://www.worldbank.org/en/country/bolivia', year: '2023' },
    ],
  },
};
