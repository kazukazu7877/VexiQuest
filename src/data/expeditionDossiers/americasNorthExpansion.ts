import type { CountryExpeditionDossier } from '../../types/expedition';

export const AMERICAS_NORTH_EXPANSION: Record<string, CountryExpeditionDossier> = {
  cu: {
    code: 'cu',
    coverageStatus: 'complete',
    chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
    partA: {
      introHook:
        'Stretching more than 1,200 kilometres across the entrance to the Gulf of Mexico, Cuba is the largest island in the Caribbean—combining limestone mogote valleys, mountain ridges, and historic port cities.',
      locationExplanation:
        'Located south of Florida and north of Jamaica, the Cuban archipelago includes the main island of Cuba, the Isla de la Juventud, and roughly 4,000 coastal cays and islets.',
      nationalHighlight:
        'Colonial stone fortresses along Havana’s natural harbour meet rural tobacco valleys in Viñales and the rugged Sierra Maestra peaks along the southeastern coast.',
      krisA1: {
        expression: 'friendly',
        text: "Welcome to Cuba! Look closely at the left side of this flag: a red equilateral triangle framing one crisp white star over five blue-and-white stripes.",
      },
      krisA2: {
        expression: 'explaining',
        text: "See how Cuba sits right where the Atlantic, Gulf of Mexico, and Caribbean Sea converge? Spanish treasure fleets gathered in Havana before sailing back across the ocean.",
      },
      krisA3: {
        expression: 'curious',
        text: "From Earth's tiniest hummingbird to limestone towers carved by underground rivers—ready to explore all four Cuban chapters?",
      },
    },
    chapters: {
      flag: {
        intro:
          'Known as La Bandera de la Estrella Solitaria ("Flag of the Lone Star"), Cuba’s banner was designed in 1849 by exiled general Narciso López and poet Miguel Teurbe Tolón, first flown in Cárdenas in May 1850, and officially adopted by the Republic on 20 May 1902.',
        adoptedDate: '20 May 1902 (original design June 1849; first hoisted 19 May 1850)',
        designerOrOrigin: 'Designed by Narciso López & Miguel Teurbe Tolón; sewn by Emilia Teurbe Tolón',
        overview:
          'A 1:2 flag with three turquoise-blue and two white alternating horizontal stripes, overlapped at the hoist by a red equilateral triangle carrying a centred white five-pointed star.',
        symbolsAndColors: [
          {
            name: 'Three Blue Stripes',
            hex: '#002A8F',
            proportionNote: 'Three alternating stripes (top, middle, bottom)',
            officialMeaning:
              'Represent the three historic military departments of colonial Cuba (Western, Central, and Eastern) uniting for independence.',
          },
          {
            name: 'Two White Stripes',
            hex: '#FFFFFF',
            proportionNote: 'Two separating horizontal bands',
            officialMeaning: 'Symbolise the purity of patriot ideals and the justice of national liberty.',
          },
          {
            name: 'Red Equilateral Triangle',
            hex: '#CF142B',
            proportionNote: 'Hoist-side equilateral triangle',
            officialMeaning:
              'Stands for equality, fraternity, and freedom, along with the blood shed in the long struggle for Cuban independence.',
          },
          {
            name: 'White Lone Star (La Estrella Solitaria)',
            hex: '#FFFFFF',
            proportionNote: 'Five-pointed star centred within the triangle',
            officialMeaning:
              'Represents absolute independence and sovereignty among the community of free nations.',
          },
        ],
        evolution: [
          {
            era: '1850 & 1868–1898',
            title: 'Lone Star Banner & La Demajagua (Céspedes) Flag',
            summary:
              'While López and Tolón’s 1850 Lone Star flag inspired northern uprisings, Carlos Manuel de Céspedes raised a red-blue-white starred banner at La Demajagua in 1868; the 1869 Guáimaro Assembly chose the Lone Star while preserving Céspedes’s banner in parliament as a national honour.',
            colors: ['#002A8F', '#FFFFFF', '#CF142B'],
            layout: 'horizontal',
          },
          {
            era: '1902–Present',
            title: 'Republic of Cuba National Flag',
            summary:
              'Hoisted over Morro Castle on Independence Day, 20 May 1902, keeping its 1:2 stripes, triangle, and star proportions unchanged ever since.',
            colors: ['#002A8F', '#FFFFFF', '#CF142B'],
            layout: 'horizontal',
          },
        ],
        recap: [
          'Designed in 1849 by Narciso López and Miguel Teurbe Tolón and adopted formally in 1902.',
          'Three blue stripes mark Cuba’s historic regions; two white stripes express civic purity.',
          'The red triangle embodies liberty, equality, and fraternity around the single Lone Star.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "Notice how this 1:2 flag uses both stripes and a triangle? Poet Miguel Teurbe Tolón sketched it in 1849 while working with Narciso López.",
          },
          anatomy: {
            expression: 'curious',
            text: "Look at Puerto Rico's flag sometime too—designed in 1895 as an intentional colour-swapped twin celebrating solidarity between both islands!",
          },
          meanings: {
            expression: 'happy',
            text: "Every geometric piece pulls its weight: three stripes for three historic regions, two white bands for purity, and that lone white star for sovereignty.",
          },
          evolution: {
            expression: 'explaining',
            text: "Cuban lawmakers even keep Carlos Manuel de Céspedes's 1868 Demajagua banner hung right in parliament to honour both independence movements together.",
          },
          recap: {
            expression: 'determined',
            text: "Flag inspected! Now let's sail into Havana's old harbour and trace centuries of Cuban history.",
          },
        },
      },
      history: {
        intro:
          'Cuba’s history connects Indigenous Taíno and Ciboney islanders with Spanish colonial maritime trade, Afro-Cuban cultural resilience, hard-won independence struggles, and dramatic twentieth-century transformation.',
        ancientRoots:
          'Before European contact, Indigenous Ciboney and agricultural Taíno societies cultivated cassava, maize, and tobacco in timber villages along coastal plains and river valleys.',
        milestones: [
          {
            period: '1519–1800s',
            title: 'Havana Harbour & Sugar Economy',
            summary:
              'Founded in 1519, Havana grew into Spain’s key transatlantic assembly port; by the 19th century expanding sugar plantations relied heavily on enslaved African labour, leaving deep Yoruba and Congo musical, culinary, and religious roots in Afro-Cuban identity.',
          },
          {
            period: '1868–1902',
            title: 'Wars of Independence & José Martí',
            summary:
              'From Carlos Manuel de Céspedes’s 1868 Cry of Yara through poet-organiser José Martí’s 1895 campaign alongside generals Antonio Maceo and Máximo Gómez, three decades of fighting weakened Spanish rule prior to US intervention in 1898 and formal independence in 1902.',
            keyFigure: 'José Martí & Antonio Maceo',
          },
          {
            period: '1959–Present',
            title: 'Cuban Revolution & Modern Era',
            summary:
              'In January 1959 guerrilla forces led by Fidel Castro overthrew Fulgencio Batista’s dictatorship, creating a socialist state that expanded literacy and public medicine amid a prolonged US trade embargo, the 1962 Missile Crisis, and post-Soviet economic adjustments.',
            keyFigure: 'Fidel Castro',
          },
        ],
        modernNation:
          'Modern Cuba relies on biomedical research, tourism, remittances, and traditional agriculture while confronting economic shortages and gradual private-enterprise reforms.',
        recap: [
          'Taíno and Ciboney peoples inhabited the island long before Havana’s 1519 colonial founding.',
          'Enslaved Africans shaped Cuban culture while heroes like Céspedes and José Martí led independence fights.',
          'After independence in 1902 and the 1959 Revolution, Cuba built distinctive education, music, and medical systems.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "Three main historical currents braid together here: Taíno roots, centuries as Spain's Atlantic crossroads, and vibrant Afro-Cuban heritage.",
          },
          roots: {
            expression: 'curious',
            text: "Did you know words we use every day in English—like canoe, hammock, hurricane, and barbecue—travelled into global languages via Caribbean Taíno words?",
          },
          timeline: {
            expression: 'explaining',
            text: "José Martí is remembered everywhere in Cuba not just as an independence leader, but as a poet whose verses even inspired the famous song 'Guantanamera'.",
          },
          modern: {
            expression: 'determined',
            text: "Cuba's 1961 literacy campaign and domestic medical training also became central parts of twentieth-century national life.",
          },
          recap: {
            expression: 'happy',
            text: "History chapter complete! Let's tour Viñales mogotes and the Sierra Maestra in Chapter 03.",
          },
        },
      },
      country: {
        intro:
          'Long, narrow, and surrounded by reefs and warm currents, Cuba pairs wide plains ideal for sugarcane and citrus with striking karst domes and misty coastal ranges.',
        landscapeOverview:
          'Most of Cuba consists of undulating plains and fertile red soils, interrupted by three major mountain systems: the Sierra de los Órganos and Rosario in Pinar del Río (west), the Escambray Mountains (centre), and the high Sierra Maestra along the southeastern Caribbean trench.',
        climateAndEcosystems:
          'Moderated by northeast trade winds, Cuba enjoys warm tropical sunshine year-round with a wetter May–October hurricane season nurturing mangroves, coral reefs, dry forests, and rare cave systems.',
        features: [
          {
            name: 'Viñales Valley Mogotes',
            category: 'National Park',
            coords: [-83.708, 22.616],
            metric: 'UNESCO limestone karst towers',
            summary: 'Steep rounded haystack hills enclosing red-soil tobacco farms in western Pinar del Río.',
          },
          {
            name: 'Pico Turquino (Sierra Maestra)',
            category: 'Mountain',
            coords: [-76.835, 19.989],
            metric: '1,974 m (highest Cuban summit)',
            summary: 'Lush montane cloud-forest peak overlooking Cuba’s deep southeastern Caribbean coast.',
          },
          {
            name: 'Ciénaga de Zapata Wetlands',
            category: 'Coast',
            coords: [-81.18, 22.33],
            metric: 'Largest wetland in the insular Caribbean',
            summary: 'Biosphere reserve protecting Cuban crocodiles, migratory birds, and coastal mangroves.',
          },
        ],
        majorCities: [
          { name: 'Havana', role: 'National Capital & Historic Atlantic Port', coords: [-82.3666, 23.1136] },
          { name: 'Santiago de Cuba', role: 'Eastern Cultural & Mountain Port', coords: [-75.8219, 20.0247] },
          { name: 'Camagüey', role: 'Central Agricultural Labyrinth City', coords: [-77.9169, 21.3808] },
          { name: 'Trinidad', role: 'Colonial Sugar-Valley Town (UNESCO)', coords: [-79.9842, 21.8019] },
        ],
        recap: [
          'Steep-sided Viñales mogotes were sculpted when ancient limestone caves collapsed around harder cores.',
          'Pico Turquino climbs to 1,974 metres in the southeastern Sierra Maestra.',
          'Zapata Swamp shelters endemic Cuban crocodiles and vital Caribbean bird habitats.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "Look west to Viñales and southeast to Santiago: gentle farmland in the centre contrasts sharply with towering green peaks at both ends!",
          },
          landscape: {
            expression: 'surprised',
            text: "Those dramatic dome-shaped cliffs in Viñales—called mogotes—are basically the rock pillars left standing after surrounding limestone dissolved underground.",
          },
          climate: {
            expression: 'curious',
            text: "Warm trade winds soften island heat, though late-summer Atlantic hurricanes frequently brush past Cuba's low keys and coastlines.",
          },
          landmarks: {
            expression: 'excited',
            text: "Old Havana, Trinidad's cobbles, and the Bay of Pigs reef terraces pack centuries of architecture beside turquoise waters.",
          },
          recap: {
            expression: 'proud',
            text: "Wait until Chapter 04—Cuba hides Earth's smallest bird inside those coastal forests!",
          },
        },
      },
      didYouKnow: {
        intro:
          'Tiny endemic wildlife, vintage vehicle mechanics, and globally influential music spotlight Cuban ingenuity.',
        items: [
          {
            category: 'Nature',
            title: 'Home to Earth’s Smallest Bird: The Bee Hummingbird',
            detail:
              'Endemic to Cuba and locally nicknamed zunzuncito, the male bee hummingbird (Mellisuga helenae) measures barely 5 to 6 centimetres long and weighs around 2 grams—smaller than many bumblebees and hawkmoths.',
          },
          {
            category: 'Culture',
            title: 'Son Cubano Helped Shape Modern Salsa and Latin Jazz',
            detail:
              'Blending Spanish guitar harmonies with African polyrhythms on claves, bongos, and tres guitars in eastern Cuba during the early 1900s, Son cubano laid core rhythmic foundations for salsa and Afro-Cuban jazz worldwide.',
          },
          {
            category: 'Innovation',
            title: 'Classic 1950s Cars Kept Running for Over Sixty Years',
            detail:
              'Following post-1960 import restrictions, Cuban mechanics engineered custom spare parts and swapped modern diesel engines into thousands of 1940s–1950s sedans (almendrones) still serving streets today.',
          },
        ],
        recap: [
          'The endemic bee hummingbird (zunzuncito) is the tiniest bird species alive at ~5–6 cm.',
          'Son cubano fused African percussion and Spanish string melodies into global Latin music.',
          'Skilled local workshops kept tens of thousands of mid-20th-century automobiles rolling for decades.',
        ],
        krisCommentary: {
          intro: {
            expression: 'excited',
            text: "Ready for tiny birds and living automotive museums? Let's wrap up Cuba in Chapter 04!",
          },
          discoveriesA: {
            expression: 'surprised',
            text: "A fully grown bee hummingbird weighs roughly as much as a US dime—and lays eggs barely bigger than coffee beans!",
          },
          discoveriesB: {
            expression: 'happy',
            text: "Meanwhile along Havana streets, mechanics keep bright pastel 1950s Chevrolet and Ford bodies running with custom-machined engines!",
          },
          recap: {
            expression: 'proud',
            text: "Cuba is officially complete! Stamp your MY ATLAS entry and fly southwest to Jamaica next.",
          },
        },
      },
    },
    krisCompletion: {
      expression: 'proud',
      text: "Lone Star triangle, Viñales mogotes, and the tiny zunzuncito—Cuba is stamped in MY ATLAS!",
    },
    sources: [
      { title: 'National Symbols of Cuba & Law on National Symbols', publisher: 'National Assembly / Portal Cuba', url: 'https://www.parlamentocubano.gob.cu', year: '2024' },
      { title: 'Old Havana, Viñales Valley & Trinidad Heritage Properties', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org', year: '2024' },
      { title: 'Cuba Country Geography & Population Profile', publisher: 'ONEI Cuba / World Bank', url: 'https://www.worldbank.org/en/country/cuba', year: '2023' },
    ],
  },

  jm: {
    code: 'jm',
    coverageStatus: 'complete',
    chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
    partA: {
      introHook:
        'Rising from deep turquoise Caribbean waters south of Cuba, Jamaica blends misty coffee-clad Blue Mountains, subterranean limestone caves, and cultural influence spanning every continent.',
      locationExplanation:
        'Situated about 145 kilometres south of eastern Cuba in the Greater Antilles, this mountainous island nation stretches 235 kilometres east to west.',
      nationalHighlight:
        'Known originally by Indigenous Taíno speakers as Xaymaca ("land of wood and water"), Jamaica feeds scores of clear rivers and cascades from its central uplands to sandy coastal bays.',
      krisA1: {
        expression: 'friendly',
        text: "Welcome to Jamaica! Notice anything unusual about the colours on this gold-green-and-black saltire?",
      },
      krisA2: {
        expression: 'explaining',
        text: "Jamaica is the only sovereign national flag in the world today with zero red, white, or blue—yet its bold diagonal cross stands out in an instant!",
      },
      krisA3: {
        expression: 'curious',
        text: "From the mist-shrouded Blue Mountains to sunkissed Ocho Rios cascades and reggae sound systems—let's explore all four chapters!",
      },
    },
    chapters: {
      flag: {
        intro:
          'Adopted on Independence Day, 6 August 1962, Jamaica’s Black, Green, and Gold diagonal cross (saltire) emerged from a bipartisan parliamentary design refinement inspired by over 360 public competition entries.',
        adoptedDate: '6 August 1962',
        designerOrOrigin: 'Parliamentary Committee chaired by Edward Seaga (from public competition entries, 1962)',
        overview:
          'A 1:2 rectangular banner divided by a gold diagonal cross into equal top and bottom green triangles and left and right black triangles.',
        symbolsAndColors: [
          {
            name: 'Gold Diagonal Cross (Saltire)',
            hex: '#FED100',
            proportionNote: 'Symmetric X-shaped diagonal cross (1/6 of hoist width)',
            officialMeaning: 'Symbolises the natural wealth of Jamaica and the bright beauty of sunlight.',
          },
          {
            name: 'Green Triangles',
            hex: '#009B3A',
            proportionNote: 'Top and bottom triangles',
            officialMeaning: 'Represents hope for the future and lush agricultural resources across the island.',
          },
          {
            name: 'Black Triangles',
            hex: '#000000',
            proportionNote: 'Hoist and fly triangles',
            officialMeaning:
              'Official modern government usage explains black as the strength and creativity of the Jamaican people (originally articulated in 1962 as overcoming hardships).',
          },
        ],
        evolution: [
          {
            era: '1957–1962',
            title: 'Colonial Blue Ensign with Pineapple-Shield Badge',
            summary: 'British colonial Blue Ensign carrying a white disk with Jamaica’s arms depicting a red cross, five pineapples, and crocodile.',
            colors: ['#012169', '#FFFFFF', '#CF142B'],
            layout: 'canton',
          },
          {
            era: '1962–Present',
            title: 'Black, Green, and Gold National Saltire',
            summary: 'Hoisted at midnight on 6 August 1962; remains unchanged in geometry and iconic colour trio.',
            colors: ['#009B3A', '#FED100', '#000000'],
            layout: 'emblem',
          },
        ],
        recap: [
          'Unveiled at midnight on 6 August 1962 when Jamaica gained independence.',
          'Summarised by the national motto imagery: “The sun shineth, the land is green and the people are strong and creative.”',
          'Since 2017, Jamaica is the sole sovereign national flag lacking red, white, and blue.',
        ],
        krisCommentary: {
          intro: {
            expression: 'excited',
            text: "Look at how crisp those three colours look side by side—black, green, and bright sunlight gold—zero overlap with colonial ensigns!",
          },
          anatomy: {
            expression: 'explaining',
            text: "Notice the gold cross runs corner-to-corner as a geometric saltire, framing four crisp alternating triangles in a 1:2 flag.",
          },
          meanings: {
            expression: 'happy',
            text: "I love the official line taught to schoolchildren across Jamaica: 'The sun shineth, the land is green and the people are strong and creative!'",
          },
          evolution: {
            expression: 'curious',
            text: "Ever since Mauritania added two red stripes in 2017, Jamaica stood alone as the only national flag on Earth completely free of red, white, and blue.",
          },
          recap: {
            expression: 'determined',
            text: "Now let's head into Chapter 02—Taíno villages, Maroon freedom fighters, and modern independence!",
          },
        },
      },
      history: {
        intro:
          'Jamaican history traces Taíno settlements, Spanish and British colonial shifts, fierce Maroon resistance in upland mountains, emancipation struggles, and democratic independence in 1962.',
        ancientRoots:
          'Taíno communities migrated from South America by around 600–800 CE, building coastal fishing villages, farming cassava, and naming the island Xaymaca before Christopher Columbus landed in 1494.',
        milestones: [
          {
            period: '1655–1739',
            title: 'English Capture & Windward Maroon Treaties',
            summary:
              'After England seized Jamaica from Spain in 1655, freed and escaped Africans joined mountain Maroon settlements led by figures such as Queen Nanny and Captain Cudjoe, compelling Britain to sign 1739 peace treaties recognizing Maroon autonomy.',
            keyFigure: 'Queen Nanny of the Maroons',
          },
          {
            period: '1831–1838',
            title: 'Baptist War & Abolition of Slavery',
            summary:
              'Following Samuel Sharpe’s huge Christmas 1831 strike and uprising in western Jamaica, British abolitionists passed the 1833 Emancipation Act, bringing full freedom in August 1838.',
            keyFigure: 'Sam Sharpe',
          },
          {
            period: '1944 & 1962',
            title: 'Universal Suffrage & Independence',
            summary:
              'Labour movements led by Alexander Bustamante and Norman Manley won universal adult suffrage in 1944 and negotiated peaceful constitutional independence on 6 August 1962.',
            keyFigure: 'Norman Manley & Alexander Bustamante',
          },
        ],
        modernNation:
          'Since independence, Jamaica has forged an outsized global reputation in music, literature, and athletics while building tourism, bauxite mining, agriculture, and regional Caribbean trade.',
        recap: [
          'Taíno islanders originally named their homeland Xaymaca (“land of wood and water”).',
          'Queen Nanny and Windward/Leeward Maroons defended mountain autonomy in 1739 treaties.',
          'Sam Sharpe’s 1831–32 resistance helped end slavery, paving the way to 1962 independence.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "Even before independence, Jamaica's rugged interior gave freedom fighters natural mountain fortresses nobody could easily conquer!",
          },
          roots: {
            expression: 'curious',
            text: "Queen Nanny of the Blue Mountain Maroons is honoured today both as a National Hero and right on Jamaica's 500-dollar banknote.",
          },
          timeline: {
            expression: 'explaining',
            text: "It was political rivals—cousins Norman Manley and Alexander Bustamante—who came together around democracy, paving the peaceful path to 1962 independence.",
          },
          modern: {
            expression: 'happy',
            text: "From those small towns came global sports icons, scholars, and rhythms heard in almost every corner of the planet.",
          },
          recap: {
            expression: 'determined',
            text: "Ready to explore Cockpit Country limestone cones and Blue Mountain ridges in Chapter 03?",
          },
        },
      },
      country: {
        intro:
          'Though compact at under 11,000 square kilometres, Jamaica climbs steeply from coral lagoons to cool cloud-forest peaks over 2,200 metres above sea level.',
        landscapeOverview:
          'An east–west mountain backbone culminates in the Blue Mountains and John Crow Mountains in the east; across western-central Jamaica, heavy rainfall eroded thick limestone into hundreds of dome-shaped hills and steep sinkholes known as Cockpit Country.',
        climateAndEcosystems:
          'Warm tropical maritime weather prevails along beaches year-round, while high Blue Mountain slopes catch abundant morning mist nourishing cool tree ferns, orchids, and prized Arabica coffee.',
        features: [
          {
            name: 'Blue and John Crow Mountains',
            category: 'Mountain',
            coords: [-76.578, 18.046],
            metric: 'Blue Mountain Peak 2,256 m (UNESCO)',
            summary: 'Misty eastern range guarding cloud forests, Maroon trails, and world-renowned coffee slopes.',
          },
          {
            name: 'Cockpit Country Karst',
            category: 'National Park',
            coords: [-77.65, 18.28],
            metric: 'Dense cone-karst & sinkholes',
            summary: 'Dramatic labyrinth of steep limestone hills, underground rivers, and rare endemic frogs and birds.',
          },
          {
            name: 'Kingston Harbour & Port Royal',
            category: 'Coast',
            coords: [-76.84, 17.94],
            metric: 'One of Earth’s largest natural harbours',
            summary: 'Sheltered by the Palisadoes sand spit, guarding the historic sunken 17th-century port.',
          },
        ],
        majorCities: [
          { name: 'Kingston', role: 'National Capital & Cultural Hub', coords: [-76.7936, 17.9712] },
          { name: 'Montego Bay', role: 'Northwestern Resort & Port City', coords: [-77.9188, 18.4762] },
          { name: 'Spanish Town', role: 'Former Colonial Capital', coords: [-76.9551, 17.9911] },
          { name: 'Ocho Rios', role: 'Northern Waterfall Coast Town', coords: [-77.1048, 18.4074] },
        ],
        recap: [
          'Blue Mountain Peak climbs to 2,256 metres overlooking Kingston and northern coffee estates.',
          'Cockpit Country is a classic textbook example of tropical cone-karst geology.',
          'A long natural sand spit called the Palisadoes shields Kingston’s expansive harbour.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "Stand in Kingston wearing a T-shirt and you can look straight up toward chilly mist hanging on 2,256-metre Blue Mountain ridges!",
          },
          landscape: {
            expression: 'surprised',
            text: "From a plane, Cockpit Country looks like an upturned egg carton packed with green limestone cones and deep sinkholes!",
          },
          climate: {
            expression: 'curious',
            text: "Those cool highland mists slow coffee-cherry ripening down significantly—one reason Blue Mountain beans grow so slowly and smoothly.",
          },
          landmarks: {
            expression: 'excited',
            text: "Dunn's River Falls near Ocho Rios even tumbles over natural travertine steps straight onto a sandy Caribbean cove!",
          },
          recap: {
            expression: 'proud',
            text: "Now let's tune into reggae heritage, sprinting records, and endemic hummingbirds in Chapter 04!",
          },
        },
      },
      didYouKnow: {
        intro:
          'UNESCO-listed music heritage, endemic hummingbirds, and a remarkable world-record sprint tradition give Jamaica unmistakable flair.',
        items: [
          {
            category: 'Culture',
            title: 'Birthplace of Reggae Music (UNESCO Heritage)',
            detail:
              'Evolving in late-1960s Kingston studios out of mento, ska, and rocksteady—driven by mobile sound systems and artists like Bob Marley, Toots Hibbert, and Jimmy Cliff—reggae earned UNESCO Intangible Cultural Heritage recognition in 2018.',
          },
          {
            category: 'Nature',
            title: 'The Doctor Bird Lives Nowhere Else on Earth',
            detail:
              'Jamaica’s national bird, the red-billed streamertail hummingbird (Trochilus polytmus), sports iridescent emerald feathers and long ribbon-like tail plumes endemic exclusively to the island.',
          },
          {
            category: 'Innovation',
            title: 'Grassroots Track Tradition From School Boys’ & Girls’ Champs',
            detail:
              'Founded in 1910, Jamaica’s annual Inter-Secondary Schools Boys’ and Girls’ Athletics Championships fills Kingston’s National Stadium and launched generations of Olympic sprint champions.',
          },
        ],
        recap: [
          'Reggae music emerged from 1960s Kingston studios onto UNESCO’s global heritage register.',
          'The long-tailed Doctor Bird is endemic strictly to Jamaica.',
          'Jamaica’s 1910-founded school “Champs” meet underpins decades of international sprinting success.',
        ],
        krisCommentary: {
          intro: {
            expression: 'excited',
            text: "Think one small island couldn't reshape global music AND sprinting at once? Wait until Chapter 04!",
          },
          discoveriesA: {
            expression: 'happy',
            text: "Every spring, packed high-school athletics stands in Kingston roar like an Olympic final—that grassroots passion explains so much!",
          },
          discoveriesB: {
            expression: 'surprised',
            text: "And keep an eye out near hibiscus blooms for the iridescent Doctor Bird flashing two streaming black tail feathers nearly twice its body length!",
          },
          recap: {
            expression: 'proud',
            text: "Jamaica complete! Claim your MY ATLAS badge and cross onto the Central American isthmus next.",
          },
        },
      },
    },
    krisCompletion: {
      expression: 'proud',
      text: "Black-green-gold saltire, Blue Mountain peaks, and Kingston reggae rhythms—Jamaica is stamped in MY ATLAS!",
    },
    sources: [
      { title: 'Jamaican National Flag & Symbols', publisher: 'Jamaica Information Service (JIS)', url: 'https://jis.gov.jm/information/symbols/jamaican-national-flag/', year: '2024' },
      { title: 'Blue and John Crow Mountains & Reggae Music Heritage', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org', year: '2024' },
      { title: 'Jamaica Country Profile & Population', publisher: 'STATIN Jamaica / World Bank', url: 'https://www.worldbank.org/en/country/jamaica', year: '2023' },
    ],
  },

  cr: {
    code: 'cr',
    coverageStatus: 'complete',
    chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
    partA: {
      introHook:
        'Bridging North and South America between two oceans, Costa Rica packs cloud-shrouded volcanoes, roaring rivers, and coastal rainforests into a nation famous for abolishing its army in 1948.',
      locationExplanation:
        'Bordered by Nicaragua to the north, Panama to the southeast, the Caribbean Sea to the east, and the Pacific Ocean to the west, Costa Rica sits at the heart of the Mesoamerican land bridge.',
      nationalHighlight:
        'Over a quarter of the country’s land lies under national parks, biological reserves, or protected conservation areas sustaining extraordinary wildlife.',
      krisA1: {
        expression: 'friendly',
        text: "¡Pura vida! Welcome to Costa Rica! Notice that bold five-stripe rhythm—narrow blue and white outer bands framing a wide crimson centre stripe.",
      },
      krisA2: {
        expression: 'explaining',
        text: "Even without leaving this narrow isthmus, cloud-topped volcanoes divide misty Pacific coves from humid Caribbean turtle-nesting beaches just hours apart!",
      },
      krisA3: {
        expression: 'curious',
        text: "A country that traded soldiers for schoolteachers and forest rangers—ready to discover Costa Rica across all four chapters?",
      },
    },
    chapters: {
      flag: {
        intro:
          'Adopted on 29 September 1848 when Costa Rica proclaimed a sovereign republic, the five-stripe tricolour was designed by Pacífica Fernández Oreamuno (wife of first president José María Castro Madriz), inspired by the French ideals of Liberty, Equality, and Fraternity.',
        adoptedDate: '29 September 1848 (coat of arms adjusted 1906 & 1964)',
        designerOrOrigin: 'Designed by Pacífica Fernández Oreamuno (1848)',
        overview:
          'A 3:5 flag composed of five horizontal stripes in a 1:1:2:1:1 height ratio—blue, white, double-width red, white, and blue (civil flag displays plain stripes; state ensign includes the oval coat of arms on the hoist third of the red band).',
        symbolsAndColors: [
          {
            name: 'Blue Stripes',
            hex: '#002B7F',
            proportionNote: 'Top and bottom 1/6 stripes',
            officialMeaning:
              'Symbolise the clear sky above Costa Rica, intellectual thought, perseverance, and openness to infinite ideals.',
          },
          {
            name: 'White Stripes',
            hex: '#FFFFFF',
            proportionNote: 'Inner 1/6 bands flanking red',
            officialMeaning: 'Represent peace, wisdom, happiness, clarity of thought, and a peaceful civic spirit.',
          },
          {
            name: 'Central Red Band',
            hex: '#CE1126',
            proportionNote: 'Double-width 2/6 central stripe',
            officialMeaning:
              'Evokes the warmth of Costa Rican citizens, love for life, generosity, and the blood shed defending national liberty.',
          },
        ],
        evolution: [
          {
            era: '1824–1848',
            title: 'Federal Central America Blue–White–Blue Stripes',
            summary: 'Early post-independence years flew three equal horizontal blue-white-blue bars tied to Central American federation.',
            colors: ['#002B7F', '#FFFFFF'],
            layout: 'horizontal',
          },
          {
            era: '1848–Present',
            title: 'Pacífica Fernández Five-Stripe Tricolour',
            summary:
              'Added the central double-wide red stripe inspired by France’s 1848 Republic, creating an unmistakable symmetric national banner.',
            colors: ['#002B7F', '#FFFFFF', '#CE1126'],
            layout: 'horizontal',
          },
        ],
        recap: [
          'Designed in 1848 by Pacífica Fernández Oreamuno using symmetric 1:1:2:1:1 horizontal stripes.',
          'Blue represents sky and ideals; white stands for peace and clarity; red honours civic warmth and courage.',
          'Costa Rica’s civil banner flies cleanly without the coat of arms shown on state buildings.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "Watch out not to confuse Costa Rica with Thailand's flag! Notice the colour flip: Costa Rica keeps RED wide in the centre and BLUE on the outside edges!",
          },
          anatomy: {
            expression: 'curious',
            text: "Those five bands stack cleanly in exact 1-1-2-1-1 ratios—and the civil flag keeps that central stripe completely open.",
          },
          meanings: {
            expression: 'happy',
            text: "Pacífica Fernández Oreamuno chose French revolutionary tricolour hues in 1848 to celebrate democratic freedom and peace.",
          },
          evolution: {
            expression: 'explaining',
            text: "Over a century and three quarters later, that same five-stripe balance still greets visitors at schools, beaches, and mountain parks.",
          },
          recap: {
            expression: 'determined',
            text: "On to Chapter 02—stone spheres carved centuries ago and the bold 1948 decision to disband an entire army!",
          },
        },
      },
      history: {
        intro:
          'Costa Rican history stands out across Central America for early small-farm democracy, coffee-funded schooling, and a transformative 1948 pledge that eliminated the standing military.',
        ancientRoots:
          'Pre-Columbian Indigenous peoples—including the Diquís, Chorotega, and Bribri—farmed lush valleys, sculpted detailed jade and gold ornaments, and polished mysteriously accurate stone spheres in southern river deltas.',
        milestones: [
          {
            period: '1563–1821',
            title: 'Agrarian Colony & Peaceful Independence',
            summary:
              'Lacking large silver mines, colonial settlements around Cartago developed smaller family farms; independence arrived peacefully from Spain in 1821, soon boosted by 19th-century Arabica coffee exports funding public schools.',
          },
          {
            period: '1 December 1948',
            title: 'Abolition of the Standing Army',
            summary:
              'Following a brief 44-day civil war over disputed election results, provisional leader José Figueres Ferrer dramatically took a sledgehammer to Bellavista Fortress and constitutionalised the abolition of the standing armed forces, redirecting budgets to education, health, and infrastructure.',
            keyFigure: 'José Figueres Ferrer',
          },
          {
            period: '1970s–Present',
            title: 'Conservation Leadership & Renewable Grid',
            summary:
              'Establishing national parks like Corcovado and Tortuguero alongside forest-payment incentives reversed mid-century deforestation, growing Costa Rica into an ecotourism and near-100%-renewable-electricity pioneer.',
          },
        ],
        modernNation:
          'Today Costa Rica pairs stable democratic institutions, medical-device and microchip exports, and coffee heritage with ambitious tropical reforestation.',
        recap: [
          'Pre-Columbian Diquís artisans crafted hundreds of giant granite stone spheres (UNESCO).',
          'In December 1948 President José Figueres Ferrer abolished Costa Rica’s permanent military.',
          'Sustained public investment built strong literacy, healthcare, and over 50% forest cover.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "How many countries celebrate 'Army Abolition Day' as a proud national holiday? Costa Rica actually has one on December 1st!",
          },
          roots: {
            expression: 'curious',
            text: "Archaeologists still marvel at the UNESCO-listed Diquís stone spheres carved before 1500 CE—some over two metres wide and weighing 15 tonnes!",
          },
          timeline: {
            expression: 'excited',
            text: "In 1948, José Figueres literally handed the military fortress keys to the Ministry of Education—turning a barracks into the National Museum!",
          },
          modern: {
            expression: 'happy',
            text: "Today nearly all electricity comes from hydropower, geothermal steam beneath volcanoes, wind, and sunshine!",
          },
          recap: {
            expression: 'determined',
            text: "Next stop Chapter 03—let's hike Cerro Chirripó, Arenal Volcano, and misty Monteverde cloud forests!",
          },
        },
      },
      country: {
        intro:
          'Three central volcanic and highland cordilleras form an elevated backbone where cool misty valleys shelter Central Valley cities between swampy Caribbean lagoons and Pacific peninsulas.',
        landscapeOverview:
          'Running northwest to southeast, the Guanacaste, Central, and Talamanca ranges hold active stratovolcanoes like Arenal and Poás plus non-volcanic **Cerro Chirripó (3,820 m)**, flanked by humid Caribbean lowlands and rugged Pacific gulfs like Golfo Dulce.',
        climateAndEcosystems:
          'Elevation shapes distinct microclimates—from breezy Pacific dry forests in Guanacaste and cloud forests around Monteverde to drenched lowland rainforests on the Osa Peninsula.',
        features: [
          {
            name: 'Cerro Chirripó (Talamanca Range)',
            category: 'Mountain',
            coords: [-83.489, 9.484],
            metric: '3,820 m (highest peak in Costa Rica)',
            summary: 'High-altitude páramo grasslands and glacial lakes atop southern Central America’s tallest non-volcanic massif.',
          },
          {
            name: 'Arenal Volcano & Lake',
            category: 'Mountain',
            coords: [-84.703, 10.463],
            metric: '1,670 m conical stratovolcano',
            summary: 'Symmetrical volcanic cone beside a hydroelectric reservoir surrounded by rainforest hot springs.',
          },
          {
            name: 'Corcovado National Park (Osa Peninsula)',
            category: 'National Park',
            coords: [-83.57, 8.54],
            metric: '~424 km² Pacific coastal rainforest',
            summary: 'One of Earth’s most biologically intense lowland rainforests hosting scarlet macaws, tapirs, and jaguars.',
          },
        ],
        majorCities: [
          { name: 'San José', role: 'Central Valley Capital', coords: [-84.0907, 9.9281] },
          { name: 'Alajuela', role: 'Poás Foothill Trade Hub', coords: [-84.2116, 10.0162] },
          { name: 'Cartago', role: 'Historic Colonial Capital', coords: [-83.9194, 9.8644] },
          { name: 'Puntarenas', role: 'Pacific Gulf Port City', coords: [-84.8384, 9.9762] },
        ],
        recap: [
          'Central mountains hold both active stratovolcanoes and 3,820-metre Cerro Chirripó.',
          'Osa Peninsula’s Corcovado shelters rare scarlet macaws, Baird’s tapirs, and coastal palms.',
          'Short east-west distances allow crossing between Pacific and Caribbean coasts in a single day.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "Even sitting near tropical latitudes, high mountain ridges cool San José and Cartago down into spring-like temperatures almost year-round!",
          },
          landscape: {
            expression: 'curious',
            text: "Climb Cerro Chirripó on a clear dawn and hikers can spot BOTH the Pacific Ocean and the Caribbean Sea twinkling from one frosty ridge!",
          },
          climate: {
            expression: 'surprised',
            text: "Northwest Guanacaste goes golden and sun-baked in dry season while Tortuguero across on the Caribbean stays lush and rainy!",
          },
          landmarks: {
            expression: 'excited',
            text: "Monteverde's suspension bridges actually carry scientists high up into epiphytic canopy gardens full of orchids and sloths!",
          },
          recap: {
            expression: 'proud',
            text: "Let's dive into astonishing biodiversity numbers and reforestation breakthroughs in Chapter 04!",
          },
        },
      },
      didYouKnow: {
        intro:
          'Extraordinary species density on a tiny fraction of land, reverse deforestation, and clean-grid engineering set global benchmarks.',
        items: [
          {
            category: 'Nature',
            title: 'Roughly 5–6% of Earth’s Biodiversity on 0.03% of Its Land',
            detail:
              'Bridge geography connecting North and South American wildlife—plus coral seas on two oceans and misty cloud peaks—concentrates hundreds of thousands of insect, orchid, bird, amphibian, and mammal species inside compact Costa Rica.',
          },
          {
            category: 'Geography',
            title: 'Reversed Deforestation Beyond 50% Forest Cover',
            detail:
              'After logging shrank forest cover toward a quarter in the 1980s, Costa Rica pioneered Payments for Environmental Services compensating landowners to protect woodland, lifting forest cover back above 57%.',
          },
          {
            category: 'Tradition',
            title: 'Meaning Behind the National Expression “¡Pura Vida!”',
            detail:
              'Literally meaning “pure life,” locals use ¡Pura Vida! as a greeting, thank-you, farewell, and reminder to appreciate simple harmony with people and nature.',
          },
        ],
        recap: [
          'Costa Rica’s north–south ecological bridge houses roughly 5–6% of known global biodiversity.',
          'Targeted conservation payments helped forests expand back above half the nation’s land area.',
          '“¡Pura Vida!” captures both polite everyday greeting and joyful national philosophy.',
        ],
        krisCommentary: {
          intro: {
            expression: 'excited',
            text: "Think doubling a country's forests sounds impossible? Costa Rica proved otherwise—let's read Chapter 04!",
          },
          discoveriesA: {
            expression: 'surprised',
            text: "Seeing forest cover climb from under 30% back above half the country shows how fast nature recovers when laws and farmers work together!",
          },
          discoveriesB: {
            expression: 'happy',
            text: "And whenever someone greets you with '¡Pura vida!', you instantly feel the easygoing spirit behind that central red stripe.",
          },
          recap: {
            expression: 'proud',
            text: "Costa Rica completed! Stamp MY ATLAS and cross the southern border toward the Panama Canal next.",
          },
        },
      },
    },
    krisCompletion: {
      expression: 'proud',
      text: "¡Pura vida! Five stripes, abolished armies, and Corcovado rainforests—Costa Rica is stamped in MY ATLAS!",
    },
    sources: [
      { title: 'National Symbols & Biodiversity Overview (SINAC)', publisher: 'Government of Costa Rica / SINAC', url: 'https://www.sinac.go.cr', year: '2024' },
      { title: 'Area de Conservación Guanacaste, Cocos Island & Diquís Stone Spheres', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org', year: '2024' },
      { title: 'Costa Rica Overview & Renewable Energy Profile', publisher: 'World Bank / ICE', url: 'https://www.worldbank.org/en/country/costarica', year: '2023' },
    ],
  },

  pa: {
    code: 'pa',
    coverageStatus: 'complete',
    chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
    partA: {
      introHook:
        'Twisting east to west like a slender bridge uniting two continents and parting two oceans, Panama pairs global canal engineering with untamed rainforests and coral-ringed archipelagos.',
      locationExplanation:
        'Linking Costa Rica in Central America to Colombia in South America, this narrow S-shaped isthmus separates the Caribbean Sea from the Pacific Ocean—at its narrowest point barely 80 kilometres wide.',
      nationalHighlight:
        'Huge cargo ships climb inland across freshwater Lake Gatún through lock chambers every hour while wild harpy eagles soar over nearby unbroken canopy.',
      krisA1: {
        expression: 'friendly',
        text: "Welcome to Panama! Look at those crisp four quadrants: two snowy white panels carrying opposing blue and red stars alongside solid blue and red rectangles.",
      },
      krisA2: {
        expression: 'explaining',
        text: "Trace your finger along the narrow Panama Canal connecting Atlantic and Pacific shipping lanes—two hemispheres meet right across this tiny bridge of land!",
      },
      krisA3: {
        expression: 'curious',
        text: "Wait until you hear which direction the sun rises over the Pacific Ocean from Panama City—ready to unlock all four chapters?",
      },
    },
    chapters: {
      flag: {
        intro:
          'Secretly stitched over one November night in 1903 by María Ossa de Amador from a quartered sketch by her stepson Manuel E. Amador, Panama’s banner was paraded through Panama City on 4 November 1903 and formally confirmed by law in 1925.',
        adoptedDate: '4 November 1903 (provisional; codified 25 March 1925)',
        designerOrOrigin: 'Designed by Manuel E. Amador; hand-sewn by María Ossa de Amador (1903)',
        overview:
          'A 2:3 quartered flag: top-left white with a blue five-pointed star, bottom-right white with a red five-pointed star, top-right solid red, and bottom-left solid blue.',
        symbolsAndColors: [
          {
            name: 'White Quadrants',
            hex: '#FFFFFF',
            proportionNote: 'Top-left and bottom-right quarters',
            officialMeaning: 'Signifies peace under which citizens and nations unite harmoniously.',
          },
          {
            name: 'Blue Quarter & Blue Star',
            hex: '#072357',
            proportionNote: 'Bottom-left rectangle + top-left star',
            officialMeaning:
              'Blue honours the historic Conservative Party; the blue star represents civic purity and honesty in national life.',
          },
          {
            name: 'Red Quarter & Red Star',
            hex: '#DA121A',
            proportionNote: 'Top-right rectangle + bottom-right star',
            officialMeaning:
              'Red honours the historic Liberal Party; the red star symbolises law, authority, and constitutional order.',
          },
        ],
        evolution: [
          {
            era: '1821–1903',
            title: 'Gran Colombia & Colombian Tricolour Era',
            summary:
              'Throughout the 19th century as a department of Gran Colombia and later Colombia, Panama flew the horizontal yellow-blue-red tricolour.',
            colors: ['#FCD116', '#003893', '#CE1126'],
            layout: 'horizontal',
          },
          {
            era: '1903–Present',
            title: 'Quartered Two-Star National Flag',
            summary:
              'Designed in November 1903 to unite rival political colours harmoniously inside peaceful white fields; honoured every 4 November on Flag Day.',
            colors: ['#FFFFFF', '#072357', '#DA121A'],
            layout: 'emblem',
          },
        ],
        recap: [
          'Designed by Manuel E. Amador and hand-sewn on 1–2 November 1903 by María Ossa de Amador.',
          'Solid blue and red quadrants symbolically balance Conservative and Liberal traditions over white peace.',
          'Two five-pointed stars stand for civic honesty and legal order.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "Notice the clever symmetry here: blue and red take equal billing diagonally, anchored by two balanced white quarters so neither faction dominates!",
          },
          anatomy: {
            expression: 'curious',
            text: "María Ossa de Amador actually purchased fabrics from three separate shops late at night in 1903 so nobody would guess independence was about to be declared!",
          },
          meanings: {
            expression: 'happy',
            text: "White stands for peace between the rival camps—and those two crisp five-pointed stars signify honesty and law.",
          },
          evolution: {
            expression: 'explaining',
            text: "Panama celebrates Flag Day on November 4th right after Independence-from-Colombia Day on November 3rd!",
          },
          recap: {
            expression: 'determined',
            text: "Flag settled! Next stop Chapter 02: treasure-laden mule trails and engineering one of the world's greatest canals.",
          },
        },
      },
      history: {
        intro:
          'Long before locks lifted ships, Panama served as an ancient ecological crossroads, Spain’s Pacific-to-Atlantic gold trail, an intercontinental railway corridor, and a century-spanning canal struggle.',
        ancientRoots:
          'Indigenous Ngäbe, Buglé, Guna, Emberá, Wounaan, and pre-Columbian Gran Coclé goldsmiths inhabited the forested bridge connecting Mesoamerican and Andean trade.',
        milestones: [
          {
            period: '1513–1855',
            title: 'Balboa’s Crossing, Camino Real & First Railway',
            summary:
              'Guided by Indigenous scouts in 1513, Vasco Núñez de Balboa became the first European to sight the Pacific from Panama’s peaks; later the cobble-paved Camino Real hauled Andean silver to Caribbean ports, and the 1855 Panama Railway connected both coasts by rail.',
          },
          {
            period: '1903–1914',
            title: 'Independence & Opening of the Panama Canal',
            summary:
              'After an earlier French attempt stalled amid yellow fever and landslides, Panama separated from Colombia in November 1903; following mosquito eradication and vast lock excavation, the US-built Panama Canal opened in August 1914 inside a US-administered Canal Zone.',
          },
          {
            period: '1977 & 1999',
            title: 'Torrijos–Carter Treaties & Sovereign Canal Expansion',
            summary:
              'Signed in 1977 by Omar Torrijos and US President Jimmy Carter, treaties restored full Panama Canal sovereignty and control on 31 December 1999; Panama later built wider Neopanamax locks opened in 2016.',
            keyFigure: 'Omar Torrijos & María Ossa de Amador',
          },
        ],
        modernNation:
          'Today Panama anchors regional maritime trade, international banking, vibrant biodiversity tourism, and multi-ethnic Caribbean-Indigenous-Latino heritage.',
        recap: [
          'For centuries trails and the 1855 railroad carried travellers across the narrow 80-km isthmus.',
          'Sanitation advances and monumental locks opened the Panama Canal in 1914.',
          'Under the 1977 Torrijos–Carter Treaties, Panama assumed full sovereign canal operation in 1999.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "For five hundred years people dreamed of cutting through or walking across this skinny neck of land between two oceans!",
          },
          roots: {
            expression: 'curious',
            text: "Spanish mule trains used to haul chests of Peruvian silver along muddy jungle trails from Panama City clear to Portobelo on the Caribbean!",
          },
          timeline: {
            expression: 'explaining',
            text: "Engineers realised digging a sea-level trench failed due to landslides—so instead they dammed the Chagres River into huge Lake Gatún and lifted ships up with water locks!",
          },
          modern: {
            expression: 'proud',
            text: "On December 31, 1999, Panamanian crews took over every lock gate seamlessly—and later widened them with even larger Neopanamax chambers in 2016.",
          },
          recap: {
            expression: 'determined',
            text: "Ready for Volcán Barú, Lake Gatún, and the roadless Darién jungle in Chapter 03?",
          },
        },
      },
      country: {
        intro:
          'Panama twists almost west-to-east rather than straight north-to-south, wrapping rugged cloud-forest ridges inside coral archipelagos and vast wetland basins.',
        landscapeOverview:
          'Rising west near Costa Rica, volcanic ridges culminate at Volcán Barú (3,475 m), dipping steeply toward the central Panama Canal lowland gap (Chagres watershed) before rising again into roadless dense tropical rainforest along the Darién border with Colombia.',
        climateAndEcosystems:
          'Hot humid coastal plains meet cool highland coffee farms in Boquete, fringed offshore by hundreds of Guna Yala coral cays on the Caribbean and Coiba marine national park in the Pacific.',
        features: [
          {
            name: 'Panama Canal & Lake Gatún',
            category: 'Landmark',
            coords: [-79.92, 9.15],
            metric: '82 km interoceanic lock system',
            summary: 'Artificial freshwater reservoir lifting ships 26 metres above sea level via Miraflores, Pedro Miguel, and Gatún locks.',
          },
          {
            name: 'Volcán Barú',
            category: 'Mountain',
            coords: [-82.543, 8.809],
            metric: '3,475 m (highest peak in Panama)',
            summary: 'Dormant stratovolcano in Chiriquí where clear dawn skies reveal both oceans at once.',
          },
          {
            name: 'Darién National Park',
            category: 'National Park',
            coords: [-77.65, 7.75],
            metric: '~5,790 km² UNESCO wilderness',
            summary: 'Natural roadless break in the Pan-American Highway sheltering harpy eagles, jaguars, and Emberá villages.',
          },
        ],
        majorCities: [
          { name: 'Panama City', role: 'National Capital & Pacific Canal Terminal', coords: [-79.5199, 8.9824] },
          { name: 'Colón', role: 'Caribbean Port & Free Trade Zone', coords: [-79.9001, 9.3545] },
          { name: 'David', role: 'Western Chiriquí Agricultural Hub', coords: [-82.4308, 8.4273] },
          { name: 'Santiago', role: 'Central Veraguas Provincial Town', coords: [-80.9833, 8.1000] },
        ],
        recap: [
          'The Panama Canal’s central freshwater Lake Gatún supplies gravity water for every ship transit.',
          'Volcán Barú stands 3,475 metres high above Chiriquí highlands.',
          'The Darién forest interrupts the Pan-American Highway between North and South America.',
        ],
        krisCommentary: {
          intro: {
            expression: 'surprised',
            text: "Look closely at the compass rose on Panama's map—because the country curves sideways like an 'S', the Atlantic entrance is actually WEST of the Pacific entrance!",
          },
          landscape: {
            expression: 'explaining',
            text: "Out west in Chiriquí, cool misty Volcán Barú overlooks lush valleys growing some of the world's most prized Geisha coffees.",
          },
          climate: {
            expression: 'curious',
            text: "Down in the Darién wilderness, dense rainforest and swamps remain untouched—creating the famous gap where the Pan-American Highway pauses!",
          },
          landmarks: {
            expression: 'excited',
            text: "Meanwhile Guna Yala preserves 365+ white-sand Caribbean islands managed with fierce community stewardship.",
          },
          recap: {
            expression: 'proud',
            text: "Wait until Chapter 04—sunrises over the Pacific and the real origin of 'Panama hats'!",
          },
        },
      },
      didYouKnow: {
        intro:
          'Backwards-seeming sunrises, freshwater ship-lifting physics, and rich Indigenous textile traditions highlight Panamanian curiosities.',
        items: [
          {
            category: 'Geography',
            title: 'In Panama City, the Sun Rises Over the Pacific Ocean',
            detail:
              'Because the Panamanian S-curve bends so sharply east–west, Panama City faces eastward across a Pacific bay—making sunrise appear over the Pacific and setting toward the northwest.',
          },
          {
            category: 'Innovation',
            title: 'Gravity-Fed Rainforest Water Runs the Canal Locks',
            detail:
              'No gigantic sea pumps lift cargo ships up through Panama’s original locks; instead, millions of litres of rainwater trapped in inland Lake Gatún flow downward purely by gravity to float vessels up and down 26 metres.',
          },
          {
            category: 'Tradition',
            title: 'Guna Molas & the Misnamed “Panama Hat”',
            detail:
              'Guna women in Guna Yala hand-stitch intricate layered reverse-appliqué cloth panels called molas; ironically, famous toquilla-straw “Panama hats” were actually woven in Ecuador and got their nickname when shipped through Panama’s ports.',
          },
        ],
        recap: [
          'Eastward-facing bays mean the sun rises over the Pacific Ocean from Panama City.',
          'Freshwater gravity flow from Lake Gatún lifts massive ocean freighters without salt-water pumping.',
          'Guna molas celebrate colourful island craft, while “Panama hats” earned their name on Canal docks after weaving in Ecuador.',
        ],
        krisCommentary: {
          intro: {
            expression: 'excited',
            text: "Ready to test your mental compass in Chapter 04?",
          },
          discoveriesA: {
            expression: 'surprised',
            text: "Standing in Panama City watching dawn light shimmer off the PACIFIC Ocean breaks almost every visitor's geographic intuition!",
          },
          discoveriesB: {
            expression: 'happy',
            text: "And gravity alone moves billions of litres of rainforest lake water to hoist ocean liners 26 metres up and back down again!",
          },
          recap: {
            expression: 'proud',
            text: "Panama stamped in MY ATLAS! Time to climb northwest to Guatemala's Maya temples and volcanoes.",
          },
        },
      },
    },
    krisCompletion: {
      expression: 'proud',
      text: "Two stars, Lake Gatún locks, and Pacific sunrises—Panama is stamped in MY ATLAS!",
    },
    sources: [
      { title: 'Símbolos Patrios de Panamá & Canal History', publisher: 'Autoridad del Canal de Panamá (ACP) / Gobierno de Panamá', url: 'https://pancanal.com', year: '2024' },
      { title: 'Darién National Park & Archaeological Site of Panamá Viejo', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org', year: '2024' },
      { title: 'Panama Country Overview', publisher: 'INEC Panama / World Bank', url: 'https://www.worldbank.org/en/country/panama', year: '2023' },
    ],
  },

  gt: {
    code: 'gt',
    coverageStatus: 'complete',
    chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
    partA: {
      introHook:
        'Towering volcanoes, deep azure crater lakes, living Maya markets, and rainforested ancient pyramids come together across Guatemala—heartland of Central America’s Maya heritage.',
      locationExplanation:
        'Bordered by Mexico to the north and west, Belize to the northeast, and Honduras and El Salvador to the southeast, Guatemala opens briefly to the Caribbean while stretching wider along the Pacific.',
      nationalHighlight:
        'Over twenty living Mayan languages flourish alongside Spanish amidst terraced highland towns, Antigua’s cobbled arches, and towering Tikal temple spires.',
      krisA1: {
        expression: 'friendly',
        text: "Welcome to Guatemala! Notice those clear sky-blue vertical stripes framing a snowy white centre crest topped by an iridescent green Resplendent Quetzal.",
      },
      krisA2: {
        expression: 'explaining',
        text: "Follow the highland spine across southern Guatemala—nearly forty volcanoes arc behind serene Lake Atitlán while deep Petén rainforest stretches north!",
      },
      krisA3: {
        expression: 'curious',
        text: "A national currency named for a sacred forest bird and pyramids taller than jungle trees—shall we dive into all four chapters?",
      },
    },
    chapters: {
      flag: {
        intro:
          'Adopted by decree on 17 August 1871 under General Miguel García Granados, Guatemala’s national flag restored Central America’s blue-and-white palette in vertical stripes to set it cleanly apart while adding a crest celebrating freedom.',
        adoptedDate: '17 August 1871 (crest standardised 18 November 1871)',
        designerOrOrigin: 'Decreed by Miguel García Granados; crest engraved by Swiss artist Jean-Baptiste Frener',
        overview:
          'A 5:8 vertical triband of two sky-blue bands flanking a central white band bearing the national coat of arms (civil flag omits the crest).',
        symbolsAndColors: [
          {
            name: 'Two Sky-Blue Bands',
            hex: '#4997D0',
            proportionNote: 'Hoist and fly vertical thirds',
            officialMeaning:
              'Signify Guatemala lying between two vast waters (the Pacific Ocean and Caribbean Sea) as well as sky, justice, loyalty, and truth.',
          },
          {
            name: 'Central White Band',
            hex: '#FFFFFF',
            proportionNote: 'Middle vertical third',
            officialMeaning: 'Symbolises peace, integrity, and purity.',
          },
          {
            name: 'Resplendent Quetzal & Scroll Coat of Arms',
            hex: '#2E8B57',
            proportionNote: 'Centred emblem on state flag',
            officialMeaning:
              'The Resplendent Quetzal embodies liberty (historically prized as unable to endure captivity); the scroll reads “LIBERTAD 15 DE SEPTIEMBRE DE 1821,” framed by laurel victory wreaths, crossed swords (honour), and crossed rifles (defence of sovereignty).',
          },
        ],
        evolution: [
          {
            era: '1824–1839 & 1851–1871',
            title: 'Horizontal Federation Stripes & Carrera Seven-Stripe Era',
            summary:
              'After leaving the Federal Republic of Central America’s horizontal blue-white-blue flag, mid-19th-century governments briefly adopted yellow-red-blue-white stripes before liberals sought a fresh unified symbol.',
            colors: ['#4997D0', '#FFFFFF', '#FCD116'],
            layout: 'horizontal',
          },
          {
            era: '1871–Present',
            title: 'Vertical Sky-Blue Triband with Quetzal Emblem',
            summary:
              'Turned the historic blue-white-blue colours vertically in 1871 and added the Quetzal perched upon Independence Day’s scroll.',
            colors: ['#4997D0', '#FFFFFF', '#2E8B57'],
            layout: 'vertical',
          },
        ],
        recap: [
          'Rotated into vertical sky-blue and white thirds on 17 August 1871.',
          'Sky blue stands for twin oceans, sky, and justice; white signifies peace and integrity.',
          'Its national emblem highlights the Resplendent Quetzal perched above the 15 September 1821 scroll.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "Notice what sets Guatemala apart across Central America: while neighbours kept blue-and-white stripes horizontal, Guatemala stood them cleanly upright in 1871!",
          },
          anatomy: {
            expression: 'curious',
            text: "Zoom right onto the coat of arms—every detail tells a piece of history, from that long-tailed green quetzal right down to crossed laurel wreaths!",
          },
          meanings: {
            expression: 'happy',
            text: "Traditional Guatemalan lore cherishes the Resplendent Quetzal as liberty incarnate because it famously fades if caged.",
          },
          evolution: {
            expression: 'explaining',
            text: "Earlier 1850s governments tried complex red-yellow-blue multi-stripe designs before García Granados restored sky blue and white cleanly in 1871.",
          },
          recap: {
            expression: 'determined',
            text: "Next stop Chapter 02—let's step inside soaring Maya city-states and Antigua's volcanic colonial streets!",
          },
        },
      },
      history: {
        intro:
          'Guatemala’s story stretches across brilliant Preclassic and Classic Maya astronomical kingdoms, highland K’iche’ and Kaqchikel states, Spanish colonial capitals repeatedly rebuilt after quakes, and a hard journey toward modern democratic peace.',
        ancientRoots:
          'Centered in northern Petén and coastal plains, Maya kingdoms including El Mirador and Tikal raised monumental limestone step-pyramids, developed positional zero mathematics, mapped Venus cycles, and carved complex hieroglyphic dynastic stelae.',
        milestones: [
          {
            period: '1524–1821',
            title: 'Spanish Conquest & Antigua Colonial Capital',
            summary:
              'Allied expeditions led by Pedro de Alvarado clashing against K’iche’ commander Tecún Umán conquered highland kingdoms in 1524; Santiago (Antigua) served as Central America’s colonial seat until devastating 1773 earthquakes forced relocation to Guatemala City before 1821 independence.',
          },
          {
            period: '1944–1954',
            title: '“Ten Years of Spring” & 1954 Intervention',
            summary:
              'Pro-democracy reforms under Presidents Juan José Arévalo and Jacobo Árbenz expanded labour rights, schooling, and agrarian reform before a 1954 US-backed coup installed military regimes.',
          },
          {
            period: '1960–1996',
            title: 'Civil Conflict & 1996 Peace Accords',
            summary:
              'A 36-year internal armed conflict inflicting severe violence especially upon rural Maya communities finally concluded with the 1996 Peace Accords recognizing Guatemala’s multi-ethnic Maya, Garífuna, Xinka, and Ladino peoples.',
          },
        ],
        modernNation:
          'Modern Guatemala balances vibrant agricultural coffee, cardamom, and textile craft with Maya cultural revival and ongoing civic efforts to strengthen justice and rural education.',
        recap: [
          'Classic Maya metropolises like Tikal pioneered astronomical calendars, limestone corbel arches, and hieroglyphic books.',
          'Earthquakes in 1773 shifted the Spanish regional capital from Antigua to modern Guatemala City.',
          'The 1996 Peace Accords ended 36 years of war and affirmed Guatemala’s pluricultural identity.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "Stand beneath Tikal's steep limestone Temple IV and remember Classic Maya astronomers calculated solar years before European telescopes existed!",
          },
          roots: {
            expression: 'curious',
            text: "Notice how Maya culture isn't purely ancient history—millions of Guatemalans speak K'iche', Q'eqchi', Kaqchikel, or Mam daily and weave ancient symbols right into modern huipil textiles!",
          },
          timeline: {
            expression: 'explaining',
            text: "Colonial Guatemala even moved its entire capital city repeatedly—finally leaving earthquake-shattered Antigua in the 1770s to preserve its baroque arches almost frozen in time.",
          },
          modern: {
            expression: 'determined',
            text: "Since the 1996 Peace Accords, communities across the highlands work hard preserving languages, justice, and highland ecosystems.",
          },
          recap: {
            expression: 'happy',
            text: "Now let's climb smoking volcanoes and gaze across volcanic Lake Atitlán in Chapter 03!",
          },
        },
      },
      country: {
        intro:
          'Divided sharply between a towering volcanic highland ridge down the south and sweeping limestone rainforest lowlands filling half the nation up north, Guatemala packs striking contrasts into compact terrain.',
        landscapeOverview:
          'The volcanic Sierra Madre de Chiapas lifts dozens of peaks above fertile plateaus—culminating in **Volcán Tajumulco (4,220 m)**, the highest mountain in all Central America—dropping swiftly to black-sand Pacific beaches and sloping gently north into forested limestone flats across Petén.',
        climateAndEcosystems:
          'Highland basins (around 1,500–2,500 m) enjoy crisp “eternal spring” weather, whereas steamy northern Petén jungles shelter howler monkeys, scarlet macaws, and rare jaguars.',
        features: [
          {
            name: 'Tikal National Park (Maya Biosphere)',
            category: 'Landmark',
            coords: [-89.623, 17.222],
            metric: 'UNESCO ~70-metre Classic Maya temples',
            summary: 'Great limestone temples rising above unbroken lowland canopy in northern Petén.',
          },
          {
            name: 'Lake Atitlán Caldera',
            category: 'Lake',
            coords: [-91.186, 14.690],
            metric: '~340 m deep volcanic crater lake',
            summary: 'Ringed by Volcanoes Atitlán, Tolimán, and San Pedro alongside twelve lakeside Maya towns.',
          },
          {
            name: 'Volcán Tajumulco',
            category: 'Mountain',
            coords: [-91.903, 15.043],
            metric: '4,220 m (highest in Central America)',
            summary: 'Lofty twin-cratered stratovolcano rising near the northwestern Mexican border.',
          },
        ],
        majorCities: [
          { name: 'Guatemala City', role: 'Largest Central American City & Capital', coords: [-90.5069, 14.6349] },
          { name: 'Antigua Guatemala', role: 'UNESCO Baroque Valley City', coords: [-90.7343, 14.5586] },
          { name: 'Quetzaltenango (Xela)', role: 'Western Highland Commercial Hub', coords: [-91.5180, 14.8347] },
          { name: 'Flores', role: 'Island Gateway Town to Tikal', coords: [-89.8920, 16.9296] },
        ],
        recap: [
          'Volcán Tajumulco rises 4,220 metres as Central America’s highest point.',
          'Volcanic Lake Atitlán is Central America’s deepest lake at roughly 340 metres.',
          'Petén’s sprawling lowland rainforest wraps around monumental Classic Maya ruins at Tikal.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "Look how Guatemala splits neatly into two halves: misty volcanic highlands and hot green lowland forests!",
          },
          landscape: {
            expression: 'surprised',
            text: "Along Antigua's skyline, active Volcán de Fuego periodically puffs ash right beside peaceful Volcán de Agua!",
          },
          climate: {
            expression: 'curious',
            text: "Even sitting near the equator, people bundle into wool jackets at night in highland Quetzaltenango above 2,300 metres!",
          },
          landmarks: {
            expression: 'excited',
            text: "Looking across Lake Atitlán toward three misty volcano cones at sunrise is genuinely unforgettable!",
          },
          recap: {
            expression: 'proud',
            text: "Wait until Chapter 04—sawdust flower carpets, living language diversity, and quetzal feathers!",
          },
        },
      },
      didYouKnow: {
        intro:
          'Living linguistic heritage, intricate sawdust street tapestries, and a bird-named currency celebrate Guatemalan culture.',
        items: [
          {
            category: 'Culture',
            title: 'Over Twenty Recognized Mayan Languages Spoken Daily',
            detail:
              'Alongside Spanish, official legislation recognizes 22 distinct Mayan languages (such as K’iche’, Q’eqchi’, Mam, and Kaqchikel) plus coastal Garífuna and Xinka—carrying unique community textiles (huipiles) encoding town identity.',
          },
          {
            category: 'Tradition',
            title: 'Dyed-Sawdust “Alfombras” Carpet Antigua’s Cobblestones',
            detail:
              'During Holy Week (Semana Santa), families work overnight stencilling vibrant coloured sawdust, pine needles, flowers, and fruit into intricate street carpets stretching entire blocks.',
          },
          {
            category: 'Innovation',
            title: 'Currency Named After the National Flag’s Bird',
            detail:
              'Guatemala’s currency, the Quetzal (GTQ, introduced in 1925), takes its name from the same Resplendent Quetzal soaring atop the national crest—whose green tail plumes were once treasured across Mesoamerica.',
          },
        ],
        recap: [
          'More than 20 Mayan languages remain living mother tongues alongside Garífuna, Xinka, and Spanish.',
          'Vibrant dyed-sawdust alfombras decorate Antigua’s cobblestones during Semana Santa.',
          'Guatemala’s currency is named directly for the long-tailed Resplendent Quetzal.',
        ],
        krisCommentary: {
          intro: {
            expression: 'excited',
            text: "Ready for vivid colour—both in handwoven blouses and whole city streets painted in sawdust? Chapter 04 is here!",
          },
          discoveriesA: {
            expression: 'surprised',
            text: "Imagine spending all night placing stencil after stencil of brightly dyed sawdust onto cobbles—making a street tapestry so delicate it gets swept away hours later after the procession passes!",
          },
          discoveriesB: {
            expression: 'happy',
            text: "And remember whenever you pay in Quetzales around town, you're carrying the exact same cloud-forest bird perched on Guatemala's flag!",
          },
          recap: {
            expression: 'proud',
            text: "Guatemala complete—that finishes all five new North American stops! Let's soar south into South America next.",
          },
        },
      },
    },
    krisCompletion: {
      expression: 'proud',
      text: "Vertical sky-blue bands, Tikal temple peaks, and Lake Atitlán volcanoes—Guatemala is stamped in MY ATLAS!",
    },
    sources: [
      { title: 'Tikal National Park, Antigua Guatemala & Semana Santa Heritage', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org', year: '2024' },
      { title: 'Guatemala Country Data & Linguistic Profile', publisher: 'INE Guatemala / World Bank', url: 'https://www.worldbank.org/en/country/guatemala', year: '2023' },
    ],
  },
};
