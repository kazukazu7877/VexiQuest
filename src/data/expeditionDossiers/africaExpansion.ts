import type { CountryExpeditionDossier } from '../../types/expedition';

export const AFRICA_EXPANSION: Record<string, CountryExpeditionDossier> = {
  ng: {
    code: 'ng',
    coverageStatus: 'complete',
    chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
    partA: {
      introHook:
        'Stretching from mangrove-lined Atlantic creeks in the Niger Delta northward across rolling Yoruba and Igbo woodlands to dry Sahel horizons near Lake Chad, Nigeria is Africa’s most populous nation.',
      locationExplanation:
        'Bordered by Benin, Niger, Chad, and Cameroon along West Africa’s Gulf of Guinea curve, Nigeria occupies over 923,000 square kilometres drained by two mighty converging waterways.',
      nationalHighlight:
        'Over 500 living languages, towering ancient bronze and terracotta traditions, Nollywood cinema, and busy ports like Lagos showcase immense diversity.',
      krisA1: {
        expression: 'friendly',
        text: "Welcome to Nigeria! Notice those three balanced upright bars—deep emerald green beside crisp white representing rich farmland and national peace.",
      },
      krisA2: {
        expression: 'explaining',
        text: "Follow the Niger and Benue rivers meeting neatly like a giant 'Y' right near Lokoja in the country's heart before fanning out into the fertile delta south!",
      },
      krisA3: {
        expression: 'curious',
        text: "From ~2,500-year-old Nok terracotta heads to Africa's largest city hub in Lagos—shall we explore all four Nigerian chapters?",
      },
    },
    chapters: {
      flag: {
        intro:
          'Chosen from nearly three thousand competition designs in 1959, Nigeria’s flag was created by young engineering student Michael Taiwo Akinkunmi and hoisted on Independence Day, 1 October 1960.',
        adoptedDate: '1 October 1960 (winning design selected 1959)',
        designerOrOrigin: 'Designed by Michael Taiwo Akinkunmi (parliament refined final stripe without sun motif)',
        overview:
          'A 1:2 vertical triband featuring two deep green outer stripes flanking an equal central white band.',
        symbolsAndColors: [
          {
            name: 'Green Stripes',
            hex: '#008751',
            proportionNote: 'Left and right vertical thirds',
            officialMeaning:
              'Symbolise Nigeria’s lush tropical forests, fertile river valleys, and abundant agricultural and natural wealth.',
          },
          {
            name: 'White Central Stripe',
            hex: '#FFFFFF',
            proportionNote: 'Middle vertical third',
            officialMeaning: 'Represents national peace, purity of civic aspiration, and unity among diverse regions.',
          },
        ],
        evolution: [
          {
            era: '1914–1960',
            title: 'Colonial Nigeria Blue Ensign',
            summary:
              'British colonial ensign placing a red disc carrying a green intertwined six-pointed Seal of Solomon badge inside the fly.',
            colors: ['#012169', '#CF142B', '#008751'],
            layout: 'canton',
          },
          {
            era: '1960–Present',
            title: 'Green–White–Green Independence Triband',
            summary:
              'Adopted at midnight on 1 October 1960 as one of the cleanest, most instantly recognizable banners in Africa.',
            colors: ['#008751', '#FFFFFF'],
            layout: 'vertical',
          },
        ],
        recap: [
          'Designed in 1959 by student Michael Taiwo Akinkunmi and hoisted on 1 October 1960.',
          'Deep green bars celebrate agriculture and fertile land; central white reflects peace and unity.',
          'Clean vertical symmetry ensures immediate recognition at sea and across stadiums.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "Fun design origin story: Taiwo Akinkunmi sketched this in London as a 23-year-old student in 1959 after spotting a newspaper contest notice!",
          },
          anatomy: {
            expression: 'curious',
            text: "Akinkunmi originally drew a glowing red sun centred on the white stripe—the selection committee loved his green-and-white stripes so much they simply streamlined it cleaner!",
          },
          meanings: {
            expression: 'happy',
            text: "Green–white–green has become an unmistakable Nigerian signature—seen from Abuja federal buildings right down to football jerseys worldwide!",
          },
          evolution: {
            expression: 'explaining',
            text: "Raising it cleanly at midnight on October 1, 1960 replaced decades of British Blue Ensign badges with two crisp native agricultural and peace bands.",
          },
          recap: {
            expression: 'determined',
            text: "Flag checked! Next stop Chapter 02—Nok iron age masterworks, Benin bronzes, and modern Nigerian independence!",
          },
        },
      },
      history: {
        intro:
          'Long before twentieth-century borders were drawn, Nigerian river basins incubated some of Africa’s finest metallurgy, urban kingdoms, trans-Saharan scholarship, and resilient civic movements.',
        ancientRoots:
          'From roughly 1500 BCE to 200 CE around the Jos Plateau, the **Nok culture** sculpted lifelike hollow clay heads alongside early sub-Saharan iron smelting; centuries later **Ife**, the **Kingdom of Benin**, **Oyo**, **Hausa city-states**, and **Kanem–Bornu** forged storied kingdoms and fine brass artworks.',
        milestones: [
          {
            period: '1804–1914',
            title: 'Sokoto Caliphate, Benin Resistance & 1914 Amalgamation',
            summary:
              'Early-19th-century northern reform founded the Sokoto Caliphate while coastal trade hubs shifted from palm-oil commerce toward British colonial conquest (including the 1897 Benin Expedition), ending with Britain uniting Northern and Southern Protectorates in 1914.',
          },
          {
            period: '1960–1970',
            title: 'Independence & Nigerian Civil War',
            summary:
              'Gaining independence on 1 October 1960 under figures like Nnamdi Azikiwe and Abubakar Tafawa Balewa, Nigeria suffered political crises and military coups culminating in the painful 1967–1970 Civil War (Biafra) before post-war national reconciliation.',
            keyFigure: 'Nnamdi Azikiwe, Funmilayo Ransome-Kuti & Abubakar Tafawa Balewa',
          },
          {
            period: '1999–Present',
            title: 'Fourth Republic & Africa’s Largest Economy Hub',
            summary:
              'Returning to uninterrupted civilian democracy in May 1999, Nigeria diversified coastal Lagos commerce, finance, Afrobeats music, Nollywood cinema, and tech startups alongside petroleum and agriculture.',
          },
        ],
        modernNation:
          'Today Nigeria stands as a youthful powerhouse of music, tech entrepreneurship, literature, and energy transitioning alongside active governance and infrastructure growth.',
        recap: [
          'Nok artisans crafted monumental clay sculptures and smelted iron more than two millennia ago.',
          'Kingdoms of Ife, Benin, Oyo, Hausa states, and Kanem–Bornu anchored rich West African heritage.',
          'Amalgamated in 1914, Nigeria achieved independence in 1960 and returned to civil rule in 1999.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "Walk through museums displaying exquisite Benin palace brass plaques or ancient Ife bronze heads—their lost-wax casting rivalled the very finest metalwork anywhere in the medieval world!",
          },
          roots: {
            expression: 'curious',
            text: "Centuries before modern cities grew, Songhai and Bornu scholars exchanged manuscripts across northern cities like Kano and Katsina.",
          },
          timeline: {
            expression: 'explaining',
            text: "Campaigners like Funmilayo Ransome-Kuti helped champion women's voices and colonial independence right alongside nationalist leaders in the 1940s and 1950s.",
          },
          modern: {
            expression: 'happy',
            text: "Since 1999, Lagos's 'Yabacon Valley' startups, Nigerian authors, and Afrobeats festivals have lit up creative scenes across every continent!",
          },
          recap: {
            expression: 'determined',
            text: "Let's explore the mighty Y-shaped Niger–Benue confluence and towering Zuma Rock in Chapter 03!",
          },
        },
      },
      country: {
        intro:
          'Moving south to north across Nigeria traverses mangrove creeks, misty rainforest hills, central granitic savannas, and dry northern grasslands bordering the Sahel.',
        landscapeOverview:
          'Two broad rivers—the **Niger** sweeping from Guinea and the **Benue** flowing west from Cameroon—join at **Lokoja**, emptying south through the sprawling **Niger Delta**; inland rise undulating hills around the tin-rich **Jos Plateau** (and Mambilla Plateau peaks along Cameroon) sloping north toward the Lake Chad basin.',
        climateAndEcosystems:
          'Wet monsoon rains drench coastal estuaries and southeastern forests supporting chimpanzees and Cross River gorillas, while seasonal northern savanna winds (*Harmattan*) bring dry Saharan dust across millet fields each winter.',
        features: [
          {
            name: 'Niger River & Delta Confluence',
            category: 'River',
            coords: [6.74, 7.80],
            metric: 'Y-confluence at Lokoja & ~20,000 km² delta',
            summary: 'West Africa’s longest waterway meeting its Benue tributary before braiding into coastal mangroves.',
          },
          {
            name: 'Zuma Rock Monolith',
            category: 'Landmark',
            coords: [7.229, 9.131],
            metric: '~300 m vertical relief rising near Abuja',
            summary: 'Towering weathered gabbro dome beside the highway northwest of Abuja (pictured on the ₦100 note).',
          },
          {
            name: 'Yankari National Park',
            category: 'National Park',
            coords: [10.50, 9.75],
            metric: '2,244 km² Bauchi savanna sanctuary',
            summary: 'Savanna reserve famous for Wikki Warm Springs and one of West Africa’s larger remaining savanna elephant herds.',
          },
        ],
        majorCities: [
          { name: 'Abuja', role: 'Planned Central Federal Capital', coords: [7.4951, 9.0579] },
          { name: 'Lagos', role: 'Coastal Megacity & Commercial Engine', coords: [3.3792, 6.5244] },
          { name: 'Kano', role: 'Historic Northern Sahel Trade Hub', coords: [8.5920, 12.0022] },
          { name: 'Ibadan', role: 'Southwestern Academic & Forest City', coords: [3.8964, 7.3775] },
        ],
        recap: [
          'The Niger and Benue rivers meet cleanly at Lokoja before spreading through the Niger Delta.',
          'Nigeria’s geography shifts from wet rainforest belts up into semi-arid Sahelian north.',
          'Federal capital Abuja moved inland centrally in 1991 while Lagos remains the coastal giant.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "Notice how Nigeria shifted its capital cleanly inland from coastal Lagos to planned central Abuja in 1991 so every zone stays equally close!",
          },
          landscape: {
            expression: 'surprised',
            text: "Look out the highway north of Abuja and giant 300-metre bare-stone Zuma Rock looms suddenly out of green bushland—locally called 'Gateway to Abuja'!",
          },
          climate: {
            expression: 'curious',
            text: "From December through February, crisp Harmattan trade winds sweep cool haze straight south off the Sahara all the way toward coastal cities!",
          },
          landmarks: {
            expression: 'excited',
            text: "Nigeria even preserves tiny mountain gorilla groups in misty Cross River forests right near its eastern highland border!",
          },
          recap: {
            expression: 'proud',
            text: "Ready for 500 languages, Nollywood film sets, and ancient terracotta art in Chapter 04?",
          },
        },
      },
      didYouKnow: {
        intro:
          'Astounding linguistic variety, booming storytelling studios, and ~2,500-year-old sculptures spotlight Nigeria.',
        items: [
          {
            category: 'Culture',
            title: 'Over 500 Living Languages Across One Country',
            detail:
              'Alongside English and Nigerian Pidgin, citizens speak over 520 distinct languages spanning three major African language families—anchored by widely spoken Hausa, Yoruba, and Igbo.',
          },
          {
            category: 'Innovation',
            title: 'Nollywood Produces Over a Thousand Films Yearly',
            detail:
              'Launching out of Lagos markets on home video in the early 1990s and expanding into streaming cinema today, Nigeria’s Nollywood regularly ranks among the top two or three global movie industries by annual output.',
          },
          {
            category: 'Architecture',
            title: 'Ancient Nok Sculptures & UNESCO Osun-Osogbo Sacred Grove',
            detail:
              'Archaeologists dated finely sculpted Nok terracotta figures back more than two millennia, while the lush Osun-Osogbo Sacred Grove preserves living Yoruba sanctuary sculpture.',
          },
        ],
        recap: [
          'Nigeria preserves more than 520 living indigenous languages alongside English and Pidgin.',
          'Nollywood stands among the highest-output film industries worldwide.',
          'Nok terracotta figures mark some of sub-Saharan Africa’s earliest surviving figurative sculpture.',
        ],
        krisCommentary: {
          intro: {
            expression: 'excited',
            text: "Over 500 living tongues and one of Earth's biggest movie studios? Let's unpack Chapter 04!",
          },
          discoveriesA: {
            expression: 'surprised',
            text: "When Nigerian filmmakers began filming stories fast on VHS camcorders in the 1990s, nobody imagined Nollywood would explode across Africa and global streaming platforms within two decades!",
          },
          discoveriesB: {
            expression: 'happy',
            text: "And imagine artisans 2,500 years ago shaping expressive human Nok clay sculptures around early iron-smelting furnaces near Jos Plateau!",
          },
          recap: {
            expression: 'proud',
            text: "Nigeria stamped in MY ATLAS! Head west along the Gulf of Guinea to Ghana's Black Star next.",
          },
        },
      },
    },
    krisCompletion: {
      expression: 'proud',
      text: "Green-white-green bars, Niger–Benue confluence, and 500+ languages—Nigeria is stamped in MY ATLAS!",
    },
    sources: [
      { title: 'Nigeria Country Data, Geography & Culture', publisher: 'Federal Ministry of Information / World Bank', url: 'https://www.worldbank.org/en/country/nigeria', year: '2023' },
      { title: 'Osun-Osogbo Sacred Grove & Sukur Cultural Landscape', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org', year: '2024' },
      { title: 'Michael Taiwo Akinkunmi Flag History', publisher: 'National Orientation Agency Nigeria', url: 'https://noa.gov.ng', year: '2024' },
    ],
  },

  gh: {
    code: 'gh',
    coverageStatus: 'complete',
    chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
    partA: {
      introHook:
        'Stepping cleanly onto the Atlantic shore of West Africa, Ghana pioneered modern sub-Saharan independence in 1957—pairing proud Ashanti golden artistry and Lake Volta with vibrant kente looms.',
      locationExplanation:
        'Set just north of the Equator and nearly straddling the Greenwich Prime Meridian, Ghana borders Côte d’Ivoire, Burkina Faso, Togo, and the Gulf of Guinea.',
      nationalHighlight:
        'The world’s largest human-made reservoir by surface area—Lake Volta—winds inland between misty eastern highlands, national elephant parks, and historic goldfields.',
      krisA1: {
        expression: 'friendly',
        text: "Akwaaba! Welcome to Ghana! Look closely at the Black Star sitting proudly inside that bright red-gold-green tricolour—it helped inspire flags right across the African continent!",
      },
      krisA2: {
        expression: 'explaining',
        text: "Trace Lake Volta stretching like an inland sea down Ghana's eastern half, feeding hydroelectric power past cocoa groves toward historic coastal ports!",
      },
      krisA3: {
        expression: 'curious',
        text: "Ever stood virtually at zero degrees longitude right beside an ocean beach? Let's unlock all four Ghanaian chapters!",
      },
    },
    chapters: {
      flag: {
        intro:
          'Designed by artist and educator Theodosia Okoh and hoisted on Independence Day, 6 March 1957, Ghana became the first African nation after Ethiopia to adopt red, gold, and green—turning that trio into the continent-wide Pan-African colour signature.',
        adoptedDate: '6 March 1957 (re-confirmed 28 February 1966)',
        designerOrOrigin: 'Designed by Theodosia Okoh (1957)',
        overview:
          'Three equal horizontal bands—crimson red, bright gold, and deep green—in 2:3 ratio with a sharp five-pointed black star centred cleanly on the gold stripe.',
        symbolsAndColors: [
          {
            name: 'Red Band',
            hex: '#CF0921',
            proportionNote: 'Top horizontal third',
            officialMeaning: 'Commemorates the blood and sacrifice of forebears who led the struggle for independence.',
          },
          {
            name: 'Gold Band',
            hex: '#FCD20F',
            proportionNote: 'Middle horizontal third',
            officialMeaning: 'Symbolises Ghana’s abundant mineral and natural wealth, evoking its historic Gold Coast name.',
          },
          {
            name: 'Green Band',
            hex: '#006B3D',
            proportionNote: 'Bottom horizontal third',
            officialMeaning: 'Honours rich equatorial forests, cocoa farms, and lush countryside.',
          },
          {
            name: 'Black Star of Africa',
            hex: '#000000',
            proportionNote: 'Centred five-pointed star on gold band',
            officialMeaning:
              'Represents the Lodestar of African Freedom, unity, and emancipation inspired by Pan-African maritime pioneer Marcus Garvey’s Black Star Line.',
          },
        ],
        evolution: [
          {
            era: '1877–1957',
            title: 'Colonial Gold Coast Blue Ensign',
            summary: 'British colonial ensign bearing an elephant, palm tree, and “G.C.” emblem on a white disc.',
            colors: ['#012169', '#FFFFFF', '#CF0921'],
            layout: 'canton',
          },
          {
            era: '1957–Present',
            title: 'Theodosia Okoh’s Black Star Flag (Briefly White Stripe 1964–66)',
            summary:
              'Hoisted in March 1957; briefly used a white central stripe (1964–66) before cleanly restoring gold in 1966.',
            colors: ['#CF0921', '#FCD20F', '#006B3D', '#000000'],
            layout: 'horizontal',
          },
        ],
        recap: [
          'Created by Ghanaian artist Theodosia Okoh for historic March 1957 independence.',
          'Sparked the modern wave of Pan-African red-gold-green national banners.',
          'Its central five-pointed Black Star stands as the Lodestar of African Freedom.',
        ],
        krisCommentary: {
          intro: {
            expression: 'excited',
            text: "Look how monumental this flag design really is: right after Ghana flew red, gold, and green in 1957, more than a dozen newly independent African countries followed suit!",
          },
          anatomy: {
            expression: 'explaining',
            text: "Notice Ghana's football nickname right away? The 'Black Stars' carry this exact centred five-pointed emblem straight from Theodosia Okoh's 1957 design!",
          },
          meanings: {
            expression: 'happy',
            text: "Gold fits especially naturally here—for centuries West African goldsmiths worked forest nuggets into intricate Ashanti weights and royal regalia.",
          },
          evolution: {
            expression: 'curious',
            text: "Notice a quick 1960s footnote: between 1964 and 1966 the central band turned white temporarily before gold returned proudly in February 1966.",
          },
          recap: {
            expression: 'determined',
            text: "Now let's step inside golden Ashanti courts and trace Kwame Nkrumah's march to freedom in Chapter 02!",
          },
        },
      },
      history: {
        intro:
          'Ghanaian history spans wealthy Akan forest states led by the **Ashanti Empire**, somber centuries of coastal transatlantic fortresses, and historic 1957 anti-colonial triumph inspiring an entire continent.',
        ancientRoots:
          'Akan gold-mining towns traded gold dust northward along trans-Saharan caravan routes for centuries, rising around 1700 under **Osei Tutu** and advisor Okomfo Anokye into the powerful **Ashanti (Asante) Empire** around Kumasi centered on the sacred Golden Stool (*Sika Dwa Kofi*).',
        milestones: [
          {
            period: '1482–1874',
            title: 'Coastal Forts, Slave Trade & Ashanti Wars',
            summary:
              'Portuguese traders built Elmina Castle in 1482—first European structure south of the Sahara—as coastal forts shifted tragically from gold trade to enslaved Africans before fierce Ashanti–British Wars gradually brought the region under Gold Coast colonial rule (and Yaa Asantewaa’s famous 1900 resistance).',
            keyFigure: 'Yaa Asantewaa & Osei Tutu',
          },
          {
            period: '6 March 1957',
            title: 'First Sub-Saharan Independence Under Kwame Nkrumah',
            summary:
              'Led by Kwame Nkrumah and early nationalist pioneers, peaceful mass mobilisation won self-rule in 1957—renaming the country **Ghana** after the ancient West African trading empire to honour pre-colonial greatness.',
            keyFigure: 'Kwame Nkrumah',
          },
          {
            period: '1992–Present',
            title: 'Fourth Republic Constitutional Democracy',
            summary:
              'After late-20th-century coups and structural adjustments, Ghana’s 1992 Constitution ushered in consecutive peaceful multi-party handovers anchored on cocoa, gold, and Atlantic offshore oil.',
          },
        ],
        modernNation:
          'Today Ghana serves as a regional West African stability anchor leading gold and fine cocoa output alongside growing digital-payments and educational hubs.',
        recap: [
          'The Ashanti Empire united central forests around Kumasi under the Golden Stool and Queen Mother Yaa Asantewaa.',
          'Under Kwame Nkrumah in 1957, Ghana became the first sub-Saharan African colony to achieve independence.',
          'Named for the medieval West African Empire of Ghana, the Fourth Republic upholds peaceful elections.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "Notice an awesome history twist: ancient medieval Ghana lay hundreds of kilometres northwest in Mali and Mauritania—so Nkrumah adopted that storied name in 1957 to celebrate African heritage!",
          },
          roots: {
            expression: 'curious',
            text: "In 1900, brave Ashanti Queen Mother Yaa Asantewaa rallied armies to protect the sacred Golden Stool—remembered today across West African songs and schools!",
          },
          timeline: {
            expression: 'happy',
            text: "On March 6, 1957, Kwame Nkrumah declared before cheering thousands in Accra: 'Our independence is meaningless unless it is linked up with the total liberation of the African continent!'",
          },
          modern: {
            expression: 'proud',
            text: "Since 1992, Ghana's multi-party Fourth Republic has completed peaceful ballot-box handovers repeatedly—earning deep democratic respect worldwide.",
          },
          recap: {
            expression: 'determined',
            text: "Next stop Chapter 03—walking canopy treetops above Kakum forests and crossing vast Lake Volta!",
          },
        },
      },
      country: {
        intro:
          'Flat to gently rolling overall, Ghana grades cleanly from windy Atlantic lagoons and cocoa-shaded forest hills upward into broad open grasslands across its northern savanna belt.',
        landscapeOverview:
          'Tropical rainforest in the southwest (including Ashanti uplands and **Akwapim–Togo Ranges** peaking at Mount Afadja, 885 m) gives way down east to the gigantic flooded **Volta Basin**, while flat dry northern savannas sweep toward the Burkina Faso frontier.',
        climateAndEcosystems:
          'Coastal plains experience sunny warm seasons broken by twin rainy peaks up south, whereas northern Mole savanna warms sharply before northern monsoon storms.',
        features: [
          {
            name: 'Lake Volta (Akosombo Dam Basin)',
            category: 'Lake',
            coords: [-0.08, 7.45],
            metric: '~8,502 km² (Earth’s largest artificial reservoir surface)',
            summary: 'Huge dendritic inland lake created in 1965 powering regional industry and lakeside ferry transport.',
          },
          {
            name: 'Mole National Park',
            category: 'National Park',
            coords: [-1.85, 9.28],
            metric: '4,577 km² Guinea savanna sanctuary',
            summary: 'Ghana’s premier northern wildlife park sheltering elephants, roan antelopes, and warthogs.',
          },
          {
            name: 'Elmina & Cape Coast Historic Forts',
            category: 'Coast',
            coords: [-1.348, 5.083],
            metric: 'UNESCO Atlantic fortresses (from 1482)',
            summary: 'Whitewashed stone coastal strongholds standing as solemn global memory sites.',
          },
        ],
        majorCities: [
          { name: 'Accra', role: 'Atlantic National Capital', coords: [-0.1870, 5.6037] },
          { name: 'Kumasi', role: 'Historic Ashanti Forest City', coords: [-1.6163, 6.6666] },
          { name: 'Tamale', role: 'Northern Savanna Hub', coords: [-0.8424, 9.4034] },
          { name: 'Cape Coast', role: 'Historic Central Port & University Hub', coords: [-1.2466, 5.1053] },
        ],
        recap: [
          'Lake Volta (~8,502 km²) is the largest human-made lake by surface area on Earth.',
          'Lush southern cocoa rainforest transitions naturally into open northern Mole savanna.',
          'Elmina (1482) and Cape Coast forts stand along an historic UNESCO-listed shoreline.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "Look how Lake Volta fills roughly 3.6% of Ghana's ENTIRE landmass—stretching hundreds of kilometres northward along flooded river branches!",
          },
          landscape: {
            expression: 'curious',
            text: "Just southeast of Accra lies port town Tema—right where the Greenwich Prime Meridian (0° longitude) crosses straight out into the ocean!",
          },
          climate: {
            expression: 'surprised',
            text: "Inside Kakum National Park down near Cape Coast, visitors walk swinging rope bridges 30 metres up through giant emergent rainforest canopies!",
          },
          landmarks: {
            expression: 'determined',
            text: "Standing quietly inside Cape Coast and Elmina castles brings centuries of transatlantic history vividly to life.",
          },
          recap: {
            expression: 'proud',
            text: "Let's unpack golden woven kente cloth and painted wooden coffins in Chapter 04!",
          },
        },
      },
      didYouKnow: {
        intro:
          'Coded geometric textiles, historic Prime Meridian coordinates, and world-leading fine cocoa highlight Ghana.',
        items: [
          {
            category: 'Tradition',
            title: 'Kente Cloth Encodes Proverbs in Colour and Pattern',
            detail:
              'Hand-woven in narrow cotton-and-silk strips by Ashanti (Bonwire) and Ewe master weavers, every kente pattern and colour carries specific philosophical names, proverbs, and historic stories.',
          },
          {
            category: 'Geography',
            title: 'Sits Directly on the Zero-Degree Prime Meridian',
            detail:
              'The Greenwich Meridian (0° longitude) runs down across eastern Ghana—through industrial port town Tema just outside Accra—making Ghana literally closest among landmass nations to “Null Island” (0°, 0°) in the Atlantic.',
          },
          {
            category: 'Culture',
            title: 'World’s Second-Largest Cocoa Producer & Fantasy Coffins',
            detail:
              'Family smallholders grow world-renowned high-grade cocoa across shaded southern forests alongside coastal Ga artisans crafting custom sculptural coffins shaped like aeroplanes, pineapples, or fish honoring loved ones’ trades.',
          },
        ],
        recap: [
          'Kente strip-weaving communicates historic proverbs and virtues visually through colour.',
          'The 0° Greenwich Prime Meridian cuts directly across eastern Ghana through Tema.',
          'Ghana ranks second globally in cocoa output while Ga woodcarvers fashion artistic trade-shaped coffins.',
        ],
        krisCommentary: {
          intro: {
            expression: 'excited',
            text: "Textiles you can literally READ like proverbs and a meridian line at 0°00'? Chapter 04 is fascinating!",
          },
          discoveriesA: {
            expression: 'happy',
            text: "Look closely at hand-loomed kente strips next time you see them—narrow woven ribbons sewn neatly side by side where gold whispers royalty and green wishes spiritual growth!",
          },
          discoveriesB: {
            expression: 'surprised',
            text: "And in coastal Teshie near Accra, joyful Ga workshops carve monumental caskets shaped like eagle wings, chili peppers, or fishing canoes!",
          },
          recap: {
            expression: 'proud',
            text: "Ghana stamped! Let's cross East Africa toward snow-capped Kilimanjaro in Tanzania next.",
          },
        },
      },
    },
    krisCompletion: {
      expression: 'proud',
      text: "Black Star freedom beacon, Lake Volta, and kente looms—Ghana is stamped in MY ATLAS!",
    },
    sources: [
      { title: 'Ghana National Symbols & History of Independence', publisher: 'Ministry of Information Ghana / Praad', url: 'https://www.ghana.gov.gh', year: '2024' },
      { title: 'Forts and Castles of Volta, Greater Accra & Asante Buildings', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org', year: '2024' },
      { title: 'Ghana Country Overview & Population', publisher: 'GSS Ghana / World Bank', url: 'https://www.worldbank.org/en/country/ghana', year: '2023' },
    ],
  },

  tz: {
    code: 'tz',
    coverageStatus: 'complete',
    chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
    partA: {
      introHook:
        'Stretching from turquoise Indian Ocean coral islands up onto East Africa’s Great Rift Valley plateau, Tanzania showcases Africa’s highest mountain, deepest lakes, and thundering Serengeti herds.',
      locationExplanation:
        'Bordered north by Kenya and Uganda, west across Lake Tanganyika, and east along the warm Indian Ocean, Tanzania unites the vast mainland (Tanganyika) with spice-scented Zanzibar islands.',
      nationalHighlight:
        'Crowned at 5,895 metres by solitary snow-topped Mount Kilimanjaro while Olduvai Gorge preserves human origin stories stretching back millions of years.',
      krisA1: {
        expression: 'friendly',
        text: "Jambo! Welcome to Tanzania! Notice how that crisp gold-edged black band cuts DIAGONALLY right across bright green and ocean blue—a clever fusion celebrating two sister lands uniting!",
      },
      krisA2: {
        expression: 'explaining',
        text: "Look north where solitary Kilimanjaro pierces East African clouds just beside sweeping Serengeti grasslands and immense Great Rift lakes!",
      },
      krisA3: {
        expression: 'curious',
        text: "A portmanteau name joining Tanganyika and Zanzibar, 1.5 million migrating wildebeest, and Africa's tallest peak—let's explore all four chapters!",
      },
    },
    chapters: {
      flag: {
        intro:
          'Adopted on 30 June 1964—two months after mainland Tanganyika and offshore Zanzibar united peacefully—Tanzania’s diagonal design blended both previous nations’ palettes so neither region’s banner sat above the other.',
        adoptedDate: '30 June 1964 (following the 26 April 1964 Union)',
        designerOrOrigin: 'Union Flag Committee synthesis of Tanganyika and Zanzibar banners (1964)',
        overview:
          'A 2:3 banner bisected diagonally from lower hoist to upper fly by a black band outlined cleanly in thin yellow-gold fimbriations, separating an upper-left green triangle from a lower-right bright blue triangle.',
        symbolsAndColors: [
          {
            name: 'Green Triangle',
            hex: '#1EB53A',
            proportionNote: 'Upper-hoist triangle',
            officialMeaning: 'Symbolises Tanzania’s fertile land, highland forests, and lush natural agriculture.',
          },
          {
            name: 'Light Blue Triangle',
            hex: '#00A3DD',
            proportionNote: 'Lower-fly triangle',
            officialMeaning: 'Honours the Indian Ocean, Zanzibar Archipelago, and the great freshwater Rift lakes.',
          },
          {
            name: 'Black Diagonal Band',
            hex: '#000000',
            proportionNote: 'Central diagonal stripe',
            officialMeaning: 'Represents the united people of Tanzania.',
          },
          {
            name: 'Golden-Yellow Fimbriation',
            hex: '#FCD116',
            proportionNote: 'Twin borders flanking black',
            officialMeaning: 'Stands for rich mineral wealth—including gold, diamonds, and tanzanite—beneath the soil.',
          },
        ],
        evolution: [
          {
            era: '1961–1964',
            title: 'Tanganyika Green–Gold–Black & Zanzibar Blue–Black–Green',
            summary:
              'Mainland Tanganyika flew horizontal green-black-green bands outlined in gold (1961), while newly revolutionary Zanzibar introduced blue, black, and green stripes in early 1964.',
            colors: ['#1EB53A', '#FCD116', '#000000', '#00A3DD'],
            layout: 'horizontal',
          },
          {
            era: '1964–Present',
            title: 'United Republic of Tanzania Diagonal Banner',
            summary:
              'Tilted Tanganyika’s black-and-gold band onto a balanced diagonal slope to unite Mainland Green and Island Blue cleanly on 30 June 1964.',
            colors: ['#1EB53A', '#FCD116', '#000000', '#00A3DD'],
            layout: 'emblem',
          },
        ],
        recap: [
          'Synthesised on 30 June 1964 after Tanganyika and Zanzibar joined in April 1964.',
          'Tilted the stripes diagonally so neither former state appeared dominant above the other.',
          'Green, blue, black, and gold symbolize land, waters, citizens, and mineral treasures.',
        ],
        krisCommentary: {
          intro: {
            expression: 'excited',
            text: "Notice how smart vexillology solves diplomacy! Putting Zanzibar's stripe on top or Tanganyika's on top risked picking favourites—so designers tilted the central band DIAGONALLY!",
          },
          anatomy: {
            expression: 'curious',
            text: "Look closely at the exact name too: TAN (Tanganyika) + ZAN (Zanzibar) + IA = TANZANIA! Even the country's name joins them together!",
          },
          meanings: {
            expression: 'happy',
            text: "Those twin thin gold ribbons framing the black stripe shimmer right over rich tanzanite and Rift Valley minerals found nowhere else on Earth!",
          },
          evolution: {
            expression: 'explaining',
            text: "Rare blue gemstone tanzanite, discovered in 1967 in the Merelani hills near Kilimanjaro, even mirrors that bright Indian-Ocean blue corner!",
          },
          recap: {
            expression: 'determined',
            text: "Next stop Chapter 02—human origin valleys, coastal stone trade towns, and Julius Nyerere's unity!",
          },
        },
      },
      history: {
        intro:
          'Tanzanian ground holds some of humanity’s oldest ancestral tracks alongside bustling monsoon-driven **Swahili Coast** cities, anti-colonial resistance, and peaceful national unification built around a shared tongue.',
        ancientRoots:
          'In northern Tanzania’s **Olduvai Gorge** and Laetoli volcanic ash beds, early hominins walked millions of years ago; millennia later agricultural Bantu communities met Indian Ocean dhow sailors, raising medieval **Kilwa Kisiwani** coral-stone mosques and flourishing **Swahili** coastal culture.',
        milestones: [
          {
            period: '1885–1918',
            title: 'German East Africa & Maji Maji Uprising',
            summary:
              'Claimed by Germany in the 1880s alongside Zanzibar’s Omani-ruled spice Sultanate under British protection, forced cotton labour triggered the brave multi-ethnic Maji Maji uprising (1905–1907) before Britain administered Tanganyika after World War I.',
            keyFigure: 'Kinjeketile Ngwale',
          },
          {
            period: '1961–1964',
            title: 'Independence & Union of Tanganyika and Zanzibar',
            summary:
              'Led peacefully by schoolteacher Julius Nyerere (“Mwalimu”), Tanganyika won independence in December 1961; after Zanzibar’s January 1964 revolution, Nyerere and Abeid Karume forged the United Republic of Tanzania on 26 April 1964.',
            keyFigure: 'Julius Nyerere & Abeid Amani Karume',
          },
          {
            period: '1967–Present',
            title: 'Swahili Unity & Transition From Dodoma',
            summary:
              'Nyerere championed Kiswahili across primary schools and civic life to unite over 120 ethnic groups without internal strife; later reforms transitioned from state Ujamaa collectives to multi-party elections in 1995 while shifting administrative ministries inland to Dodoma.',
          },
        ],
        modernNation:
          'Today Tanzania stands among East Africa’s steadier republics powered by gold/gems, wild-conservation tourism, cashews/tea, and expanding port infrastructure in Dar es Salaam.',
        recap: [
          'Olduvai Gorge preserves crucial hominin origin evidence; Kilwa traded gold and ivory by dhow.',
          'Julius Nyerere and Abeid Karume united Tanganyika and Zanzibar into Tanzania in April 1964.',
          'Promoting national Kiswahili helped weave 120+ communities into cohesive peaceful nationhood.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "Not many countries hold fossils tracking two-million-year-old ancestors AND bustling medieval sea ports built entirely out of fossilized Indian Ocean coral rock!",
          },
          roots: {
            expression: 'curious',
            text: "At Kilwa Kisiwani in the 1300s, scholar-traveller Ibn Battuta called its coral-stone architecture one of the finest cities in the entire world!",
          },
          timeline: {
            expression: 'happy',
            text: "People affectionately remember founding president Julius Nyerere simply as 'Mwalimu'—meaning 'Teacher'—for unifying 120+ communities around Kiswahili rather than division.",
          },
          modern: {
            expression: 'explaining',
            text: "Just like Abuja in Nigeria or Brasília in Brazil, Tanzania moved official government seats inward toward sunny central Dodoma while port giant Dar es Salaam remained its commercial engine.",
          },
          recap: {
            expression: 'determined',
            text: "Let's hike snowfields right on the Equator and watch Serengeti herds in Chapter 03!",
          },
        },
      },
      country: {
        intro:
          'Lying right along the dramatic split between the Eastern and Western arms of Africa’s Great Rift Valley, Tanzania pairs solitary volcanic giants with deep sunken lake troughs.',
        landscapeOverview:
          'Central dry highlands drop sharply east toward coconut beaches and **Zanzibar (Unguja and Pemba)**, plunge steeply into **Lake Tanganyika** (west) and **Lake Victoria** (north), and erupt northeastward into snow-crowned **Mount Kilimanjaro (5,895 m)** and flooded caldera **Ngorongoro Crater** beside golden **Serengeti** plains.',
        climateAndEcosystems:
          'Hot coastal humidity cools smoothly up highland plateaus into misty coffee slopes, alpine moorlands, and icy volcanic summits.',
        features: [
          {
            name: 'Mount Kilimanjaro',
            category: 'Mountain',
            coords: [37.355, -3.067],
            metric: '5,895 m (Africa’s highest summit)',
            summary: 'Earth’s tallest free-standing volcanic massif rising directly above plains just 3° south of the Equator.',
          },
          {
            name: 'Serengeti & Ngorongoro Conservation Area',
            category: 'National Park',
            coords: [34.83, -2.33],
            metric: 'UNESCO wildlife plains & 20-km volcanic caldera',
            summary: 'Staging ground of Africa’s great seasonal wildebeest, zebra, and gazelle migration.',
          },
          {
            name: 'Lake Tanganyika',
            category: 'Lake',
            coords: [29.65, -5.05],
            metric: '673 km long, 1,470 m deep rift lake',
            summary: 'World’s longest freshwater lake holding hundreds of colourful endemic cichlid fish species.',
          },
        ],
        majorCities: [
          { name: 'Dodoma', role: 'Central Legislative & Administrative Capital', coords: [35.7516, -6.1630] },
          { name: 'Dar es Salaam', role: 'Largest Indian Ocean Port & Commercial Hub', coords: [39.2083, -6.7924] },
          { name: 'Arusha', role: 'Northern Safari & Kilimanjaro Gateway', coords: [36.6830, -3.3869] },
          { name: 'Zanzibar City', role: 'Historic UNESCO Stone Town Port', coords: [39.1887, -6.1659] },
        ],
        recap: [
          'Mount Kilimanjaro (5,895 m) rises unattached above open plains as Africa’s roof.',
          'Tanzania borders Lake Victoria, Lake Tanganyika, and Lake Nyasa (Malawi) along the Rift.',
          'Serengeti and Ngorongoro safeguard monumental savanna biodiversity alongside Zanzibar spices.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "Walk from Kilimanjaro's base up to Uhuru Peak in a single week and you literally pass through FIVE climate bands: savanna, rainforest, moorland, alpine desert, and arctic ice cap!",
          },
          landscape: {
            expression: 'surprised',
            text: "Lake Tanganyika sits in a sunken tectonic rift so deep—1,470 metres—it holds roughly 17% of Earth's liquid surface freshwater!",
          },
          climate: {
            expression: 'curious',
            text: "Ngorongoro's ancient collapsed volcano walls trap rain mist and springs year-round, creating an enclosed natural amphitheatre packed with lions, rhinos, and flamingos!",
          },
          landmarks: {
            expression: 'excited',
            text: "Meanwhile fragrant spice farms on Unguja and Pemba fill Zanzibar Stone Town breezes with cloves, cardamom, cinnamon, and nutmeg!",
          },
          recap: {
            expression: 'proud',
            text: "Wait until Chapter 04—million-year-old human footprints and a rare gem found in only one tiny valley on Earth!",
          },
        },
      },
      didYouKnow: {
        intro:
          'Solitary equatorial icefields, thunderous wildlife spectacles, and a one-place mineral rarity complete Tanzania.',
        items: [
          {
            category: 'Nature',
            title: 'The Great Serengeti Migration Moves Over 1.5 Million Herbivores',
            detail:
              'Guided continually by seasonal rain across northern Tanzania into Kenya’s Maasai Mara, more than 1.5 million blue wildebeest alongside hundreds of thousands of zebras and gazelles complete a 1,000-km circular grazing march.',
          },
          {
            category: 'Geography',
            title: 'World’s Sole Commercial Source of Tanzanite Gemstones',
            detail:
              'Discovered in 1967 exclusively within a tiny metamorphic graphite belt along the Merelani Hills near Mount Kilimanjaro, vivid blue-violet tanzanite crystals occur nowhere else yet discovered for commercial mining.',
          },
          {
            category: 'Culture',
            title: 'Olduvai Gorge & Swahili Lingua Franca',
            detail:
              'Dubbed the “Cradle of Mankind” following landmark 1950s–70s Leakey family excavations uncovering early stone tools and hominin fossils, Tanzania also unified citizens nationwide through shared Kiswahili literature and radio.',
          },
        ],
        recap: [
          'Over 1.5 million wildebeest cross northern Serengeti grasslands every year.',
          'Gem-quality tanzanite crystals occur geologically in just one small hill belt near Arusha.',
          'Olduvai Gorge holds priceless fossil chapters tracing humanity’s deep East African beginnings.',
        ],
        krisCommentary: {
          intro: {
            expression: 'excited',
            text: "Rare earth chemistry AND ancient footprints preserved in volcanic ash? Let's open Chapter 04!",
          },
          discoveriesA: {
            expression: 'surprised',
            text: "Geologists estimate the exact heat-and-mineral folding that crystallized purple-blue tanzanite near Merelani had roughly a one-in-a-million chance of aligning!",
          },
          discoveriesB: {
            expression: 'happy',
            text: "And watching hundreds of thousands of dusty wildebeest cross riverbanks across the endless Serengeti horizon feels like stepping inside living ancient Earth!",
          },
          recap: {
            expression: 'proud',
            text: "Tanzania stamped in MY ATLAS! Ready to cross all the way west to Atlantic Dakar in Senegal?",
          },
        },
      },
    },
    krisCompletion: {
      expression: 'proud',
      text: "Kilimanjaro snows, Serengeti herds, and diagonal union colours—Tanzania is stamped in MY ATLAS!",
    },
    sources: [
      { title: 'Serengeti, Ngorongoro, Kilimanjaro, Kilwa Kisiwani & Stone Town', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org', year: '2024' },
      { title: 'Tanzania History, Symbols & Kiswahili Profile', publisher: 'Government Portal of Tanzania (tanzania.go.tz)', url: 'https://www.tanzania.go.tz', year: '2024' },
      { title: 'Tanzania Country Overview & Population', publisher: 'NBS Tanzania / World Bank', url: 'https://www.worldbank.org/en/country/tanzania', year: '2023' },
    ],
  },

  sn: {
    code: 'sn',
    coverageStatus: 'complete',
    chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
    partA: {
      introHook:
        'Thrusting West Africa’s westernmost cape out into rolling Atlantic surf, Senegal unites vibrant coastal rhythms, pink salt lagoons, and unbroken multi-party democracy built on a culture of warm hospitality (*Teranga*).',
      locationExplanation:
        'Wrapped completely around tiny riverine neighbour The Gambia on three sides, Senegal borders Mauritania, Mali, Guinea, and Guinea-Bissau facing North Atlantic shipping crossroads.',
      nationalHighlight:
        'UNESCO-listed Saint-Louis iron bridges, Île de Gorée’s solemn stone houses, and algae-tinted pink Lac Rose surround cosmopolitan Dakar.',
      krisA1: {
        expression: 'friendly',
        text: "Nanga def! Welcome to Senegal! Notice those bold vertical Pan-African bars—green, yellow, and red marked cleanly by a crisp five-pointed green star in the centre.",
      },
      krisA2: {
        expression: 'explaining',
        text: "See Dakar extending right out onto the rocky volcanic Cap-Vert Peninsula? That narrow point reaches farther west than anywhere else on the African mainland!",
      },
      krisA3: {
        expression: 'curious',
        text: "A salt lagoon dyed pink by microbes and an independence president celebrated as a poet-philosopher—ready for all four chapters?",
      },
    },
    chapters: {
      flag: {
        intro:
          'Adopted on 20 August 1960 when Senegal withdrew cleanly from the short-lived Mali Federation, Senegal’s green-starred tricolour replaced the federation’s black *kanaga* stick-figure emblem with a bold green unity star.',
        adoptedDate: '20 August 1960',
        designerOrOrigin: 'Senegalese National Assembly design modifying the 1959 Mali Federation banner',
        overview:
          'A 2:3 vertical tricolour of green, yellow, and crimson red with a five-pointed green star centred squarely inside the golden-yellow stripe.',
        symbolsAndColors: [
          {
            name: 'Green Stripe & Central Star',
            hex: '#00853F',
            proportionNote: 'Hoist third + centred five-pointed star',
            officialMeaning:
              'Green reflects the Prophet Muhammad’s colour in Senegal’s predominantly Muslim culture, Christian hope, animist reverence for nature, and agricultural vitality; the green star represents hope and openness to all five continents.',
          },
          {
            name: 'Yellow Stripe',
            hex: '#FDEF42',
            proportionNote: 'Middle vertical third',
            officialMeaning:
              'Symbolises natural wealth, sunlight, intellectual clarity, literature, and the arts championed across Senegalese society.',
          },
          {
            name: 'Red Stripe',
            hex: '#E31B23',
            proportionNote: 'Fly vertical third',
            officialMeaning:
              'Recalls life force, sacrifices won along the independence journey, and fierce civic determination.',
          },
        ],
        evolution: [
          {
            era: '1959–1960',
            title: 'Mali Federation Banner with Black Kanaga Emblem',
            summary:
              'Shared briefly by Senegal and French Sudan (Mali) in 1959–60 featuring a stylised black Dogon human motif.',
            colors: ['#00853F', '#FDEF42', '#E31B23', '#000000'],
            layout: 'vertical',
          },
          {
            era: '1960–Present',
            title: 'Green–Yellow–Red with Five-Pointed Green Star',
            summary:
              'Adopted in August 1960 as Senegal entered full sovereign independence—retaining identical Pan-African proportions ever since.',
            colors: ['#00853F', '#FDEF42', '#E31B23'],
            layout: 'vertical',
          },
        ],
        recap: [
          'Adopted on 20 August 1960 immediately following the breakup of the Mali Federation.',
          'Shares vertical Pan-African hues with Guinea and Mali, uniquely centred on a green star.',
          'Yellow notably celebrates Senegalese literature and artistic life alongside national resources.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "How do you spot Senegal instantly beside Mali or Guinea? Senegal puts a crisp five-pointed GREEN star straight in the middle of yellow—while Guinea lacks any star and Cameroon moves yellow to the right!",
          },
          anatomy: {
            expression: 'curious',
            text: "Look how closely Senegal's official symbol meanings weave intellectual culture into colour—yellow specifically honours arts and poetry alongside national wealth!",
          },
          meanings: {
            expression: 'happy',
            text: "Given founding president Léopold Sédar Senghor was one of Africa's finest French-language poets, honouring arts right in the national flag feels wonderfully authentic!",
          },
          evolution: {
            expression: 'explaining',
            text: "Before 1960 ended, Senegal swapped the brief 1959–60 Mali Federation's geometric black kanaga figure for this cleaner green hope star.",
          },
          recap: {
            expression: 'determined',
            text: "Let's walk Dakar's historic Île de Gorée stones and meet Senegambian griot historians in Chapter 02!",
          },
        },
      },
      history: {
        intro:
          'Senegalese history weaves royal Wolof and Serer coastal states, trans-Saharan gold and Islamic scholarship, stark Atlantic slave-trade forts, and an enviable post-1960 record of uninterrupted peaceful civilian rule.',
        ancientRoots:
          'Ancient **Senegambian Stone Circles** mark burial monuments erected between roughly 3rd century BCE and 16th century CE; medieval **Tekrur**, **Jolof**, **Cayor**, **Sine**, and **Saloum** kingdoms preserved dynastic chronicles via skilled oral storytellers (*griots*) playing kora harps.',
        milestones: [
          {
            period: '1444–1902',
            title: 'Île de Gorée, Four Communes & French West Africa',
            summary:
              'Portuguese, Dutch, British, and French traders fortified tiny offshore **Île de Gorée** (a lasting UNESCO memorial of transatlantic slave departures), before France established its vast colonial administrative capital first at island port Saint-Louis and then Dakar.',
          },
          {
            period: '1914 & 1960',
            title: 'Blaise Diagne & Léopold Sédar Senghor Independence',
            summary:
              'After Blaise Diagne broke barriers in 1914 as the first Black African elected directly to France’s National Assembly, philosopher-poet Léopold Sédar Senghor guided Senegal peacefully to independence in 1960 before voluntarily stepping down in 1980.',
            keyFigure: 'Léopold Sédar Senghor & Blaise Diagne',
          },
          {
            period: '1980–Present',
            title: 'Peaceful Ballot Transitions & Civic Resilience',
            summary:
              'Distinctive across West Africa for never experiencing a military coup since 1960, Senegal has managed multiple peaceful democratic handovers—including opposition victories in 2000, 2012, and 2024.',
          },
        ],
        modernNation:
          'Today Senegal balances coastal fishing, groundnuts, phosphate, tourism, emerging offshore gas, and renowned vibrant musical traditions led by Sabar drums and mbalax.',
        recap: [
          'Ancient Senegambian stone circles and Jolof kingdoms preceded European coastal trading posts.',
          'Île de Gorée stands preserved as an international UNESCO memorial to the Atlantic slave trade.',
          'Guided by poet-president Senghor in 1960, Senegal sustained peaceful democratic transitions without coups.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "Notice an extraordinary twentieth-century achievement right here: out of dozens of states across mainland West Africa, Senegal has NEVER suffered a military coup!",
          },
          roots: {
            expression: 'curious',
            text: "Oral historian families—known as griots or géwël—still pluck 21-string kora lutes to recite genealogies going back centuries!",
          },
          timeline: {
            expression: 'happy',
            text: "When Léopold Sédar Senghor voluntarily retired cleanly in 1980 to hand leadership to his prime minister, he set an inspiring democratic benchmark across Africa.",
          },
          modern: {
            expression: 'determined',
            text: "Off Dakar's shores, quiet stone alleys on Île de Gorée draw visitors from around the world remembering resilience and human dignity.",
          },
          recap: {
            expression: 'excited',
            text: "Next stop Chapter 03—let's visit Atlantic cliffs at Cap-Vert and bright pink salt lagoons!",
          },
        },
      },
      country: {
        intro:
          'Mostly broad undulating Sahel savanna plains sloping softly toward coastal Atlantic dunes, Senegal hides dramatic wetlands, rosy salt lakes, and tropical palm rivers down in southern Casamance.',
        landscapeOverview:
          'Bordered along the north by the winding **Senegal River**, northern grassy savannas dip westward into rocky volcanic cliffs around **Dakar’s Cap-Vert Peninsula**; inland, The Gambia divides northern peanut plains from lush tropical **Casamance** forests and mangrove creeks southward.',
        climateAndEcosystems:
          'Dry desert winds cool along coastal Atlantic ocean breezes near Dakar while seasonal June–October monsoon rains swell migratory bird estuaries in **Djoudj** and lush southeastern **Niokolo-Koba** lions/chimpanzee parks.',
        features: [
          {
            name: 'Cap-Vert Peninsula & Pointe des Almadies',
            category: 'Coast',
            coords: [-17.528, 14.745],
            metric: 'Continental Africa’s westernmost point',
            summary: 'Volcanic Atlantic headland cradling Dakar and historic offshore Île de Gorée.',
          },
          {
            name: 'Lake Retba (Lac Rose)',
            category: 'Lake',
            coords: [-17.234, 14.838],
            metric: 'Hypersaline strawberry-pink lagoon',
            summary: 'Warm mineral lagoon separated from surf by golden dunes where Dunaliella algae dye waters bright rose.',
          },
          {
            name: 'Djoudj National Bird Sanctuary',
            category: 'National Park',
            coords: [-16.25, 16.38],
            metric: 'UNESCO Senegal Delta wetland (160 km²)',
            summary: 'First freshwater stop south of the Sahara welcoming millions of migratory pelicans and flamingos.',
          },
        ],
        majorCities: [
          { name: 'Dakar', role: 'Peninsular Capital & Atlantic Port', coords: [-17.4441, 14.6928] },
          { name: 'Saint-Louis', role: 'UNESCO Island Heritage Port', coords: [-16.4896, 16.0179] },
          { name: 'Touba', role: 'Inland Religious Center & Great Mosque', coords: [-15.8833, 14.8500] },
          { name: 'Ziguinchor', role: 'Southern Casamance River City', coords: [-16.2719, 12.5681] },
        ],
        recap: [
          'Pointe des Almadies near Dakar marks mainland Africa’s westernmost Atlantic tip.',
          'Microalgae inside Lac Rose colour high-salt waters bright pink during sunlit months.',
          'Djoudj wetlands sustain huge flocks crossing the Sahara along the Atlantic flyway.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "Stand out on rocky basalt ledges at Pointe des Almadies near sunset—there isn't another square inch of mainland Africa farther west than under your sneakers!",
          },
          landscape: {
            expression: 'surprised',
            text: "Drive just 35 kilometres northeast out of Dakar and sand dunes open suddenly onto a lagoon looking like strawberry milkshake—Lac Rose!",
          },
          climate: {
            expression: 'curious',
            text: "North by the Senegal River estuary, Djoudj turns into a bustling rest stop every winter for three million birds that just flew straight across the dry Sahara Desert!",
          },
          landmarks: {
            expression: 'excited',
            text: "Up in Saint-Louis, historic Faidherbe iron bridge architecture blends pastel colonial balconies with wooden painted pirogue fishing fleets!",
          },
          recap: {
            expression: 'proud',
            text: "Wait until Chapter 04—check the science turning Lac Rose pink and learn Senegal's national watchword, Teranga!",
          },
        },
      },
      didYouKnow: {
        intro:
          'Salt-loving rose microbes, traditional hospitality philosophy, and ancient megalithic circles give Senegal lasting charm.',
        items: [
          {
            category: 'Nature',
            title: 'Microorganisms Tint Lac Rose Bright Strawberry Pink',
            detail:
              'Salt levels matching the Dead Sea allow harmless sunlight-absorbing microalgae (*Dunaliella salina*) to thrive in Lake Retba—secreting red pigments protecting themselves against intense sunshine while local workers harvest coarse sea salt.',
          },
          {
            category: 'Tradition',
            title: 'The National Ethos of “Teranga”',
            detail:
              'Derived from Wolof and felt across daily streets and national football jerseys (*Lions of Teranga*), *Teranga* expresses generous, unhesitating hospitality extended even toward strangers sharing plates of fragrant coastal *thiéboudienne* (UNESCO heritage rice-and-fish).',
          },
          {
            category: 'Architecture',
            title: 'Over a Thousand Prehistoric Stone Circles',
            detail:
              'Recognized jointly by UNESCO with The Gambia, vast bands of carefully dressed laterite pillars formed ancient ceremonial burial circles across central plains between roughly the 3rd century BCE and 16th century CE.',
          },
        ],
        recap: [
          'Sun-loving Dunaliella microalgae dye Lake Retba’s dense brine vividly pink.',
          'Teranga hospitality welcomes guests around shared platters like UNESCO-listed thiéboudienne.',
          'Thousands of dressed laterite monoliths stand across Senegal’s prehistoric stone circle belt.',
        ],
        krisCommentary: {
          intro: {
            expression: 'excited',
            text: "Microscopic rose pigment factories AND stone circles older than European knights? Chapter 04 has them!",
          },
          discoveriesA: {
            expression: 'surprised',
            text: "Salt harvesters wade neck-deep into Lac Rose rubbing pale shea butter onto skin to protect against 40% salt brine before filling wooden pirogues with sparkling crystals!",
          },
          discoveriesB: {
            expression: 'happy',
            text: "And if you ever sample Senegal's national dish, thiéboudienne, round-tray dining captures Teranga perfectly—everyone dips gently from the same warm pot together!",
          },
          recap: {
            expression: 'proud',
            text: "Senegal stamped in MY ATLAS! Ready to cross the Indian Ocean onto Madagascar's island continent next?",
          },
        },
      },
    },
    krisCompletion: {
      expression: 'proud',
      text: "Green star, pink salt waters, and coastal Teranga—Senegal is stamped in MY ATLAS!",
    },
    sources: [
      { title: 'Island of Gorée, Saint-Louis, Djoudj & Stone Circles of Senegambia', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org', year: '2024' },
      { title: 'Symboles de la République du Sénégal & Histoire', publisher: 'Gouvernement du Sénégal', url: 'https://www.sec.gouv.sn', year: '2024' },
      { title: 'Senegal Country Overview & Population', publisher: 'ANSD / World Bank', url: 'https://www.worldbank.org/en/country/senegal', year: '2023' },
    ],
  },

  mg: {
    code: 'mg',
    coverageStatus: 'complete',
    chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
    partA: {
      introHook:
        'Separated from mainland Africa across the Mozambique Channel for tens of millions of years, Madagascar evolved into an extraordinary natural world apart—filled with lemurs, giant baobabs, and razor-sharp stone forests.',
      locationExplanation:
        'Measuring more than 1,500 kilometres north to south off southeastern Africa, this Indian Ocean giant is the fourth-largest island on Earth.',
      nationalHighlight:
        'Remarkably, early sailors crossed open ocean all the way from Borneo around 1,500–2,000 years ago to blend Austronesian and East African heritage into today’s Malagasy culture.',
      krisA1: {
        expression: 'friendly',
        text: "Salama! Welcome to Madagascar! Notice that distinct T-shaped layout: a clean upright white column anchoring fiery crimson and rainforest green blocks side by side.",
      },
      krisA2: {
        expression: 'explaining',
        text: "Look how huge this island looks sitting beside Mozambique—nearly 1,600 kilometres long with steep red highland terraces down the centre!",
      },
      krisA3: {
        expression: 'curious',
        text: "Imagine an African island where native language shares deep roots with Borneo and over 80% of forest wildlife exists nowhere else—let's open all four chapters!",
      },
    },
    chapters: {
      flag: {
        intro:
          'Chosen by national competition and officially adopted on 14 October 1958 ahead of 1960 independence, Madagascar’s white, red, and green layout drew upon the historic crimson-and-white colours of the highland **Merina Kingdom** paired with coastal green.',
        adoptedDate: '14 October 1958 (retained unchanged at independence on 26 June 1960)',
        designerOrOrigin: 'Selected via 1958 public competition (winning concept by Andrianome Ranaivosoa)',
        overview:
          'A 2:3 flag partitioned by a white vertical hoist band occupying one-third of the width alongside two equal horizontal bands on the fly—crimson red above green.',
        symbolsAndColors: [
          {
            name: 'White Vertical Band',
            hex: '#FFFFFF',
            proportionNote: 'Hoist vertical third',
            officialMeaning: 'Symbolises purity of ideals, civic honour, and historical continuity.',
          },
          {
            name: 'Red Upper Band',
            hex: '#FC3D32',
            proportionNote: 'Upper-fly horizontal half',
            officialMeaning:
              'Represents sovereignty, ancestral courage, and the royal Merina heritage uniting central highlands.',
          },
          {
            name: 'Green Lower Band',
            hex: '#007E3A',
            proportionNote: 'Lower-fly horizontal half',
            officialMeaning:
              'Reflects coastal communities, countryside rice terraces, lush biodiversity, and hope.',
          },
        ],
        evolution: [
          {
            era: '1787–1896',
            title: 'Kingdom of Imerina & Madagascar Red–White Banners',
            summary:
              'Pre-colonial highland sovereigns including Queen Ranavalona III flew crisp red-and-white divided banners stamped with royal crowns before French annexation.',
            colors: ['#FC3D32', '#FFFFFF'],
            layout: 'horizontal',
          },
          {
            era: '1958–Present',
            title: 'White Hoist with Red and Green Bands',
            summary:
              'Added coastal green to ancestral Merina white and red in October 1958, preserving timeless geometric clarity since independence.',
            colors: ['#FFFFFF', '#FC3D32', '#007E3A'],
            layout: 'emblem',
          },
        ],
        recap: [
          'Adopted in October 1958 combining ancestral Merina red-and-white with coastal green.',
          'Shares the exact T-block composition pattern seen cleanly with white along the hoist.',
          'Stands for purity, sovereignty, and island biodiversity/hope.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "Notice that distinctive geometric T-split—almost identical in structure to Benin's layout except Madagascar anchors white cleanly along the flagpole edge!",
          },
          anatomy: {
            expression: 'curious',
            text: "Red and white trace right back to royal red-silk umbrellas and Merina palace standards before independence in the 1800s—while green welcomed every coastal community together!",
          },
          meanings: {
            expression: 'happy',
            text: "Red terracotta highlands, verdant rice terraces, white mountain mist—the palette even paints the island's real landscape from an aeroplane window!",
          },
          evolution: {
            expression: 'explaining',
            text: "Designer Andrianome Ranaivosoa's 1958 concept came out on top among hundreds of local competition sketches just before self-rule arrived.",
          },
          recap: {
            expression: 'determined',
            text: "Next stop Chapter 02—outrigger canoes crossing the entire Indian Ocean from Indonesia and proud Merina queens!",
          },
        },
      },
      history: {
        intro:
          'Among the very last large habitable landmasses settled by humans, Madagascar’s history starts with breathtaking ocean voyages from Southeast Asia mingling with East African coastal navigation before giving rise to kingdoms and 1960 independence.',
        ancientRoots:
          'Between roughly 300 and 1000 CE, **Austronesian navigators sailing outrigger canoes from Borneo** crossed the open Indian Ocean to settle beside **Bantu seafarers arriving from East Africa**—creating a remarkably unified **Malagasy** culture blending stepped hillside rice paddies with zebu cattle pastoralism.',
        milestones: [
          {
            period: '1787–1896',
            title: 'Merina Unification & Kingdom of Madagascar',
            summary:
              'King Andrianampoinimerina and successor Radama I united most of the island from Rova hilltop palaces in Antananarivo, building schools and Malagasy literacy alongside diplomatic treaties until France invaded and abolished the monarchy in 1896.',
            keyFigure: 'Andrianampoinimerina & Queen Ranavalona III',
          },
          {
            period: '1947 & 26 June 1960',
            title: 'Nationalist Uprising & Independence',
            summary:
              'After a violently suppressed 1947 anti-colonial insurrection deepened desires for freedom, Madagascar regained peaceful sovereign independence on 26 June 1960 under first president Philibert Tsiranana.',
          },
          {
            period: '1975–Present',
            title: 'Republic Transitions & Conservation Stewardship',
            summary:
              'Weathering Cold War socialism, post-1991 multi-party politics, and occasional political crises, contemporary communities collaborate closely with ecologists protecting unique endangered forest sanctuaries.',
          },
        ],
        modernNation:
          'Modern Madagascar anchors global vanilla and clove spice harvests alongside nickel/cobalt mining, ecotourism, and vibrant highland handicrafts while confronting rural poverty and deforestation challenges.',
        recap: [
          'Malagasy ancestors bridged over 6,000 km across the Indian Ocean from Borneo alongside East African Bantu migrants.',
          'The central Merina dynasty united the island kingdom from Antananarivo before 1896 French rule.',
          'Independence arrived cleanly on 26 June 1960 following earlier 1947 nationalist struggles.',
        ],
        krisCommentary: {
          intro: {
            expression: 'surprised',
            text: "Wait until you pause and appreciate this migration wonder: outrigger sails caught trade winds straight across thousands of kilometres of empty Indian Ocean from Borneo right here to Madagascar!",
          },
          roots: {
            expression: 'curious',
            text: "Even today, fishermen along Malagasy shores paddle single-outrigger pirogues closely resembling canoes back across Indonesia!",
          },
          timeline: {
            expression: 'explaining',
            text: "In the early 1800s, King Radama I actively commissioned printing presses and standardized Malagasy Roman script right in Antananarivo!",
          },
          modern: {
            expression: 'determined',
            text: "Protecting remaining highland and coastal forest corridors while supporting rural rice and vanilla farmers remains one of Madagascar's greatest present priorities.",
          },
          recap: {
            expression: 'excited',
            text: "Now let's walk razor-sharp limestone towers at Tsingy de Bemaraha and towering baobabs in Chapter 03!",
          },
        },
      },
      country: {
        intro:
          'Nicknamed the “Great Red Island” for iron-rich laterite hills carved into stepped rice paddies, Madagascar divides sharply down its high central spine into lush wet east coasts and arid western plains.',
        landscapeOverview:
          'Moist Indian Ocean trade winds slam straight into a towering eastern escarpment up toward **Maromokotro (2,876 m)** in the Tsaratanana northern massif, pouring down lush rainforest slopes while leaving broad rain-shadow grasslands west and thorny drought-adapted spiny thickets down south beside sculptural **Tsingy** limestone karst needles.',
        climateAndEcosystems:
          'Eight strikingly varied ecoregions pack tropical rain canopy, cool terraced misty highlands around Antananarivo, baobab savannas, coral reefs, and endemic spiny desert inside one giant island.',
        features: [
          {
            name: 'Tsingy de Bemaraha Strict Nature Reserve',
            category: 'National Park',
            coords: [44.78, -18.67],
            metric: 'UNESCO razor-spired limestone labyrinth',
            summary: 'Vertical needles eroded up to 50 metres high sheltering leaping sifaka lemurs and cave rivers.',
          },
          {
            name: 'Maromokotro (Tsaratanana Massif)',
            category: 'Mountain',
            coords: [48.96, -14.02],
            metric: '2,876 m (island’s highest summit)',
            summary: 'Northern volcanic-and-granitic mountain reserve crowning dense rainforest corridors.',
          },
          {
            name: 'Avenue of the Baobabs (Menabe)',
            category: 'Landmark',
            coords: [44.418, -20.251],
            metric: 'Centuries-old 30 m Grandidier’s baobabs',
            summary: 'Iconic dirt avenue lined by bulbous-trunked ~800-year-old endemic baobab trees in western Menabe.',
          },
        ],
        majorCities: [
          { name: 'Antananarivo', role: 'Hilltop Central Capital (1,280 m)', coords: [47.5079, -18.8792] },
          { name: 'Toamasina', role: 'Principal Eastern Spice & Cargo Port', coords: [49.4023, -18.1492] },
          { name: 'Antsirabe', role: 'Cool Thermal Highland Town', coords: [47.0333, -19.8659] },
          { name: 'Mahajanga', role: 'Northwestern Port & Betsiboka Estuary', coords: [46.3167, -15.7167] },
        ],
        recap: [
          'Madagascar is the fourth-largest island on Earth, split by high central laterite plateaus.',
          'Tsingy de Bemaraha creates dramatic needle-sharp limestone canyons ("where one cannot walk barefoot").',
          'Eastern trade winds soak humid vanilla coasts while western Menabe preserves soaring baobabs.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "Notice what 'Tsingy' literally means in Malagasy: 'where one cannot walk barefoot'! Looking down over razor-sharp grey stone spikes 50 metres tall, it makes instant sense!",
          },
          landscape: {
            expression: 'surprised',
            text: "Rainwater slowly dissolved vertical cracks across ancient seabed limestone over millennia, turning western cliffs into a stone hedgehog forest!",
          },
          climate: {
            expression: 'curious',
            text: "Up in Antananarivo—built tumbling dramatically up twelve sacred hills—green rice paddies glimmer cleanly inside valleys right below rosy-red brick houses!",
          },
          landmarks: {
            expression: 'excited',
            text: "At sunset along Menabe's Avenue of the Baobabs, thirty-metre wooden-bottle trunks turn silhouettes against fiery orange sky!",
          },
          recap: {
            expression: 'proud',
            text: "Wait until Chapter 04—over 100 wild lemurs, vanilla orchards, and six endemic baobab trees!",
          },
        },
      },
      didYouKnow: {
        intro:
          'Extreme island isolation created an evolutionary showcase rich in endemic mammals, strange trees, and fragrant orchids.',
        items: [
          {
            category: 'Nature',
            title: 'Over 80–90% of Island Wildlife Lives Nowhere Else on Earth',
            detail:
              'Floating free of Africa (~160 million years ago) and India (~88 million years ago) let Madagascar’s plants and animals evolve undisturbed—producing more than 100 endemic lemur species, roughly half Earth’s chameleon varieties, and six of the world’s eight baobab tree species.',
          },
          {
            category: 'Culture',
            title: 'Malagasy Shares Roots With Languages Spoken in Borneo',
            detail:
              'Classified in the Austronesian language family—most closely matching Ma’anyan of southern Kalimantan (Borneo) over 6,000 km away—Malagasy harmoniously blended Bantu East African, Swahili, and Arabic loanwords.',
          },
          {
            category: 'Food',
            title: 'World’s Leading Producer of Natural Bourbon Vanilla',
            detail:
              'Northeastern Sava region’s humid hills produce roughly 75–80% of real global vanilla pods—each climbing orchid flower painstakingly hand-pollinated one by one by farmers each morning!',
          },
        ],
        recap: [
          'Over 80–90% of Madagascar’s native fauna and flora—including all wild lemurs—is strictly endemic.',
          'Malagasy bridges Borneo Austronesian origins cleanly across the Indian Ocean to East Africa.',
          'Hand-pollinated vanilla orchards along northeastern Sava produce most of the world’s natural vanilla.',
        ],
        krisCommentary: {
          intro: {
            expression: 'excited',
            text: "Every single pod of real ice-cream vanilla bean likely started in a Malagasy farmer's dawn orchard! Ready for Chapter 04?",
          },
          discoveriesA: {
            expression: 'surprised',
            text: "Out of all wild Madagascar species, tiny nocturnal mouse lemurs barely fit a teaspoon while towering indri lemurs sing whale-like dawn songs across mist treetops!",
          },
          discoveriesB: {
            expression: 'happy',
            text: "And because native Mexican stingless bees don't live here, Sava farmers gently hand-pollinate every delicate vanilla flower bloom with a tiny wooden sliver before noon!",
          },
          recap: {
            expression: 'proud',
            text: "Madagascar stamped! Ready for our final expedition stop across southern desert dunes to Namibia?",
          },
        },
      },
    },
    krisCompletion: {
      expression: 'proud',
      text: "Tsingy limestone needles, singing indri lemurs, and baobab sunsets—Madagascar is stamped in MY ATLAS!",
    },
    sources: [
      { title: 'Tsingy de Bemaraha, Royal Hill of Ambohimanga & Rainforests of the Atsinanana', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org', year: '2024' },
      { title: 'Madagascar Biodiversity & Endemism Overview', publisher: 'Madagascar National Parks / IUCN', url: 'https://www.parcs-madagascar.com', year: '2024' },
      { title: 'Madagascar Country Profile & Population', publisher: 'INSTAT Madagascar / World Bank', url: 'https://www.worldbank.org/en/country/madagascar', year: '2023' },
    ],
  },

  na: {
    code: 'na',
    coverageStatus: 'complete',
    chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
    partA: {
      introHook:
        'Where towering crimson desert sand dunes meet freezing Atlantic waves beneath cloudless skies, Namibia guards Earth’s oldest desert alongside huge salt-pan wildlife habitats.',
      locationExplanation:
        'Stretching along southwestern Africa’s arid Atlantic coast between Angola, Zambia, Botswana, and South Africa, Namibia’s narrow northeastern Zambezi Strip even reaches inland river floodplains.',
      nationalHighlight:
        'With only around three people per square kilometre on average, Namibia became the very first African nation to embed environmental protection directly in its founding Constitution.',
      krisA1: {
        expression: 'friendly',
        text: "Welcome to Namibia! Look at that bold white-edged crimson diagonal slashing upward across clear blue sky and bright savanna green, crowned by a twelve-rayed golden sun!",
      },
      krisA2: {
        expression: 'explaining',
        text: "Trace along that fog-swept western shore where giant terracotta sand rivers of the Namib Desert march literally right into crashing icy Atlantic surf!",
      },
      krisA3: {
        expression: 'curious',
        text: "Fog-drinking desert beetles, vast ancient canyon gorges, and free-roaming desert rhinos—ready for our 50th expedition dossier?",
      },
    },
    chapters: {
      flag: {
        intro:
          'Chosen by Namibia’s Constituent Assembly in February 1990 ahead of formal independence from South African administration on 21 March 1990, Namibia’s banner reflects sun-drenched desert expanses, Atlantic horizons, unity, and national hope.',
        adoptedDate: '21 March 1990 (approved by Constituent Assembly 2 February 1990)',
        designerOrOrigin: 'Namibian Constituent Assembly Flag Committee drawing from public entries (1990)',
        overview:
          'A 2:3 flag diagonally divided from bottom-left to top-right by a broad crimson-red stripe bordered narrowly in white; the upper-hoist triangle is deep blue bearing a 12-ray golden sun, while the lower-fly triangle is rich emerald green.',
        symbolsAndColors: [
          {
            name: 'Twelve-Ray Golden Sun',
            hex: '#FFCE00',
            proportionNote: 'Upper-hoist sun emblem (12 triangular rays)',
            officialMeaning:
              'Symbolises life, vitality, warmth, and unity across Namibia’s varied communities and regions.',
          },
          {
            name: 'Blue Triangle',
            hex: '#003580',
            proportionNote: 'Upper-hoist field',
            officialMeaning:
              'Represents clear Namibian skies, the vital Atlantic Ocean, and precious rainwater resources.',
          },
          {
            name: 'White-Edged Red Diagonal Band',
            hex: '#D21034',
            proportionNote: 'Diagonal stripe from lower hoist to upper fly',
            officialMeaning:
              'Red honours the courage and heroism of citizens forging an equal future; clean white fimbriations signify peace and national reconciliation.',
          },
          {
            name: 'Green Triangle',
            hex: '#009543',
            proportionNote: 'Lower-fly triangle',
            officialMeaning: 'Symbolises natural vegetation, grazing lands, and agricultural promise.',
          },
        ],
        evolution: [
          {
            era: '1915–1990',
            title: 'South West Africa Administration Era',
            summary:
              'Throughout League Mandate and post-1948 South African apartheid rule, official administration flew South Africa’s pre-1994 Orange-White-Blue banner until UN-supervised independence.',
            colors: ['#FF8200', '#FFFFFF', '#00247D'],
            layout: 'horizontal',
          },
          {
            era: '1990–Present',
            title: 'Republic of Namibia National Sun & Diagonal Flag',
            summary:
              'Raised joyfully at midnight on 21 March 1990 in Windhoek Stadium—combining natural landscape hues with an unforgettable rising sun.',
            colors: ['#003580', '#FFCE00', '#D21034', '#009543'],
            layout: 'emblem',
          },
        ],
        recap: [
          'Approved in February 1990 and raised on Independence Day, 21 March 1990.',
          'Twelve rays of the golden sun symbolize energy, life, and national unity.',
          'Diagonal red and white bands bridge clear sky/ocean blue with green savannas.',
        ],
        krisCommentary: {
          intro: {
            expression: 'excited',
            text: "Notice how this colour scheme works brilliantly together: deep ocean blue and vibrant savanna green split cleanly by bold white-fimbriated red—just like Tanzania's diagonal diplomacy!",
          },
          anatomy: {
            expression: 'curious',
            text: "Count the crisp triangular triangles pointing outward from that golden upper sun: exactly twelve evenly spaced golden rays circling a central ring!",
          },
          meanings: {
            expression: 'happy',
            text: "In one of Earth's driest nations, giving sky and precious rainwater top place inside the blue triangle carries real daily gratitude!",
          },
          evolution: {
            expression: 'explaining',
            text: "Raising this banner cleanly at midnight in Windhoek on March 21, 1990 closed decades of liberation struggle peacefully inside a multi-party republic.",
          },
          recap: {
            expression: 'determined',
            text: "Next stop Chapter 02—ancient Twyfelfontein rock carvings, colonial scars, and Africa's pioneer conservation constitution!",
          },
        },
      },
      history: {
        intro:
          'Deep prehistoric rock-art sanctuaries carved across sandstone valleys meet pastoral migrations, tragic early-20th-century colonial violence, a prolonged anti-apartheid struggle, and Namibia’s inspiring 1990 democratic birth.',
        ancientRoots:
          'San hunter-gatherers and pastoral Nama groups lived across dry desert plateaus for millennia—chisseling over 2,500 dramatic animal and footprint engravings at **Twyfelfontein** (~UNESCO)—later joined north and centrally by Ovambo and Herero communities.',
        milestones: [
          {
            period: '1884–1915',
            title: 'German South West Africa & Herero–Nama Genocide',
            summary:
              'Claimed as a German protectorate in 1884 around port Walvis Bay and diamond fields, armed resistance under Samuel Maharero and Hendrik Witbooi met devastating brutal suppression from 1904–1908 recognized as the 20th century’s first genocide, killing the majority of Herero and Nama peoples.',
            keyFigure: 'Samuel Maharero & Hendrik Witbooi',
          },
          {
            period: '1915–1990',
            title: 'South African Mandate & Liberation Struggle',
            summary:
              'South African occupation after World War I extended discriminatory apartheid policies across the territory until decades of resistance led by SWAPO (South West Africa People’s Organisation) and UN Resolution 435 secured free democratic elections in 1989.',
            keyFigure: 'Sam Nujoma',
          },
          {
            period: '21 March 1990–Present',
            title: 'Independence & Constitutional Environmental Leadership',
            summary:
              'Adopting a remarkably balanced multi-party Constitution in 1990 under founding President Sam Nujoma, Namibia pioneered Africa’s community-run conservancy movement protecting desert black rhinos and lions while stabilizing peaceful civil governance.',
          },
        ],
        modernNation:
          'Today Namibia leads global uranium, marine diamond, beef, and sustainable desert-tourism industries while piloting green-hydrogen sunlight harvests along windy Atlantic deserts.',
        recap: [
          'Ancient hunter-gatherers carved thousands of stone engravings across desert cliffs at Twyfelfontein.',
          'Early 1900s colonial violence devastated Herero and Nama societies prior to South African rule.',
          'Since winning 1990 independence, Namibia pioneered rural community wildlife conservancies.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "Stand before red sandstone boulders at Twyfelfontein—thousands of clear etched giraffe and lion outlines acted like desert maps pointing travelers toward rare desert waterholes!",
          },
          roots: {
            expression: 'determined',
            text: "Studying early 1900s colonial repression against Herero and Nama leaders like Hendrik Witbooi and Samuel Maharero reminds us how hard freedom was fought for here.",
          },
          timeline: {
            expression: 'explaining',
            text: "Even after World War I ended German administration, Namibians waited until March 1990—becoming one of Africa's youngest independent mainland states!",
          },
          modern: {
            expression: 'happy',
            text: "Since 1990, Namibia wrote environmental protection straight into Article 95 of its Constitution and empowered village conservancies to guard desert wildlife.",
          },
          recap: {
            expression: 'excited',
            text: "Let's explore 300-metre crimson sand mountains at Sossusvlei and salt pans in Etosha in Chapter 03!",
          },
        },
      },
      country: {
        intro:
          'Framed along one edge by towering orange dunes meeting Atlantic sea spray and inland by Kalahari semi-desert sands and a massive northern mineral pan, Namibia feels vast, quiet, and luminous.',
        landscapeOverview:
          'Running from the **Orange River** border south up past deep **Fish River Canyon** to the **Namib Desert** coast, central grassy thornveld plateaus climb toward Windhoek before leveling north into the stark white **Etosha Pan** salt depression and eastward down river-rich wetlands along the Zambezi Strip.',
        climateAndEcosystems:
          'Among sub-Saharan Africa’s driest nations, cold Atlantic Benguela ocean breezes generate dense coastal fog feeding desert plants like two-thousand-year-old *Welwitschia mirabilis*, while occasional northern summer rains turn Etosha’s rim lush.',
        features: [
          {
            name: 'Namib Sand Sea & Sossusvlei Dunes',
            category: 'Desert',
            coords: [15.29, -24.73],
            metric: 'UNESCO ~55-million-year-old desert dunes',
            summary: 'Towering rust-red star dunes rising over 300 metres above stark white clay pans like Deadvlei.',
          },
          {
            name: 'Etosha Salt Pan',
            category: 'National Park',
            coords: [16.33, -18.78],
            metric: '~4,800 km² silvery mineral salt pan',
            summary: 'Prehistoric dried lakebed bordered by freshwater waterholes gathering elephants, lions, and black rhinos.',
          },
          {
            name: 'Fish River Canyon',
            category: 'Landmark',
            coords: [17.55, -27.58],
            metric: '~160 km long, up to 550 m deep gorge',
            summary: 'Monumental dry southern river gorge second in Africa’s scale and drama only to dramatic rift rifts.',
          },
        ],
        majorCities: [
          { name: 'Windhoek', role: 'Central Highland Capital (1,655 m)', coords: [17.0658, -22.5609] },
          { name: 'Walvis Bay', role: 'Deepwater Atlantic Lagoon Port', coords: [14.5053, -22.9575] },
          { name: 'Swakopmund', role: 'Fog-Cooled Coastal Resort Town', coords: [14.5266, -22.6792] },
          { name: 'Oshakati', role: 'Northern Ovamboland Commercial Hub', coords: [15.7044, -17.7883] },
        ],
        recap: [
          'The Namib ranks among Earth’s oldest deserts (~55–80 million years old).',
          'At Sossusvlei and Deadvlei, black petrified camelthorn trees stand frozen beside towering red dunes.',
          'Etosha’s blinding white mineral pan attracts vast wildlife concentrations to edge waterholes.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "Notice how icy Antarctic-sourced Benguela ocean currents chilling the Atlantic coastline literally prevent rainclouds from dropping storms on coastal sands—turning desert coasts foggy instead!",
          },
          landscape: {
            expression: 'surprised',
            text: "Ever photographed white-salt Deadvlei clay floor beneath 300-metre orange 'Big Daddy' sand slopes? 900-year-old blackened acacia trunks stand unrotted in bone-dry desert air!",
          },
          climate: {
            expression: 'curious',
            text: "Up in northern Etosha, dry winter afternoons draw herds of springbok, zebra, and black rhino side by side to clear limestone springs!",
          },
          landmarks: {
            expression: 'excited',
            text: "Out east, that skinny geographical 'Zambezi Strip' reaches right toward mighty Victoria Falls waters!",
          },
          recap: {
            expression: 'proud',
            text: "Ready for our final stop in Chapter 04—fog-drinking desert beetles and constitutional ecology!",
          },
        },
      },
      didYouKnow: {
        intro:
          'Ancient sea-fog adapters, constitutional ecosystem pledges, and ~1,000-year-old living desert plants conclude our 50th dossier.',
        items: [
          {
            category: 'Nature',
            title: 'Earth’s Oldest Desert Nourishes Fog-Harvesting Beetles & Millenary Plants',
            detail:
              'Across ~55-million-year-old Namib dunes, darkling beetles stand head-down facing chilly Atlantic mist so water droplets condense along ridged wings straight down to their mouths—inspiring biomimetic water-harvesting meshes—alongside gnarly *Welwitschia mirabilis* plants living over 1,000 years on fog alone.',
          },
          {
            category: 'Innovation',
            title: 'First Nation in Africa to Write Nature Protection Into Its Constitution',
            detail:
              'Adopted at independence in 1990, Article 95(l) commits Namibia to preserving ecosystems and biodiversity; following laws creating local community conservancies helped rebuild rare free-ranging black rhino and cheetah numbers.',
          },
          {
            category: 'Geography',
            title: 'One of the Least Densely Populated Sovereign Countries Worldwide',
            detail:
              'With roughly 2.6 million citizens spread across 825,615 square kilometres (~3 people per km²), sweeping desert plains create Earth’s first designated International Dark Sky Reserve in Africa (NamibRand).',
          },
        ],
        recap: [
          'Cold ocean mist feeds biomimetic fog-drinking beetles and millennial Welwitschia desert plants.',
          'Namibia pioneered constitutional environmental law across Africa in 1990.',
          'Low population density and dry skies guard stargazing sanctuaries like NamibRand.',
        ],
        krisCommentary: {
          intro: {
            expression: 'excited',
            text: "Ready for beetles turning desert fog into drinking water and stars blazing unpolluted over ancient sands? Chapter 04!",
          },
          discoveriesA: {
            expression: 'surprised',
            text: "Materials engineers literally study bumpy microscopic wax ridges on Namib darkling beetle backs to build passive desert water-harvesting nets for villages!",
          },
          discoveriesB: {
            expression: 'happy',
            text: "And looking up under NamibRand's pitch-black night skies reveals the Milky Way arcing crisp and bright from horizon to horizon!",
          },
          recap: {
            expression: 'proud',
            text: "Namibia complete—that marks ALL 50 Learning Expedition dossiers ready across the globe! Check MY ATLAS anytime!",
          },
        },
      },
    },
    krisCompletion: {
      expression: 'proud',
      text: "Golden 12-ray sun, Sossusvlei red dunes, and Etosha wildlife—Namibia is stamped in MY ATLAS!",
    },
    sources: [
      { title: 'Namib Sand Sea & Twyfelfontein Rock Engravings', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org', year: '2024' },
      { title: 'Constitution of the Republic of Namibia (Art. 95) & National Symbols', publisher: 'Government of Namibia (gov.na)', url: 'https://gov.na', year: '2024' },
      { title: 'Namibia Country Profile, Density & Geography', publisher: 'NSA Namibia / World Bank', url: 'https://www.worldbank.org/en/country/namibia', year: '2023' },
    ],
  },
};
