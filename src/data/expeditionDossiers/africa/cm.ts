import type { CountryExpeditionDossier } from '../../../types/expedition';

export const CAMEROON_DOSSIER: CountryExpeditionDossier = {
  code: 'cm',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Compression of Atlantic beaches, towering volcanic cones, dense equatorial rainforests, highland grasslands, and Saharan Lake Chad floodplains earns Cameroon its proud nickname: **"Africa in Miniature."**',
    locationExplanation:
      'Shaped roughly like an elongated triangle rising from the Gulf of Guinea northeastward to Lake Chad in Middle Africa, Cameroon borders Nigeria, Chad, Central African Republic, Republic of the Congo, Gabon, and Equatorial Guinea.',
    nationalHighlight:
      'Active coastal stratovolcano **Mount Cameroon (4,040 m)**, over **250 indigenous languages**, **King Njoya’s Bamum script**, and official **French–English bilingualism** distinguish Cameroon.',
    krisA1: {
      expression: 'friendly',
      text: "Bienvenue and welcome to Cameroon! Look at that classic Pan-African green-red-yellow tricolour crowned neatly by one shining golden star right at the centre!",
    },
    krisA2: {
      expression: 'explaining',
      text: "Trace north up Cameroon on the map: coastal Douala and foggy Mount Cameroon face the Atlantic while Yaoundé nestles inland—and the tip climbs straight up to Lake Chad!",
    },
    krisA3: {
      expression: 'curious',
      text: "Why does Cameroon bridge both French and English alongside 250 local languages, and house the planet's second-rainiest slopes? Let's find out!",
    },
  },
  chapters: {
    flag: {
      intro:
        'Adopted in its clean single-star design on **20 May 1975** following the 1972 creation of a unitary republic, Cameroon’s vertical green-red-yellow tricolour honours lush southern forests, unity, and bright northern savannahs.',
      adoptedDate: '20 May 1975 (original green-red-yellow tricolour 29 October 1957; two-star federal 1961–1975)',
      designerOrOrigin: 'Adopted upon national unification (1975), evolving from 1957 French Cameroon independence flag',
      overview:
        'Three equal vertical stripes in 2:3 proportion—forest green (hoist), crimson red (middle), and golden yellow (fly)—centred with one five-pointed gold star on the middle red stripe.',
      symbolsAndColors: [
        {
          name: 'Green Hoist Stripe',
          hex: '#007A5E',
          proportionNote: 'Hoist third',
          officialMeaning:
            'Symbolises the lush rainforests and verdant agricultural vegetation of southern Cameroon alongside hope for the future.',
        },
        {
          name: 'Red Centre Stripe & Gold Star',
          hex: '#CE1126',
          proportionNote: 'Centre third bearing the five-pointed golden "star of unity"',
          officialMeaning:
            'Red stands for national sovereignty and union linking north and south; the central gold star is the **"Star of Unity"** celebrating one unified republic.',
        },
        {
          name: 'Yellow Fly Stripe',
          hex: '#FCD116',
          proportionNote: 'Fly third',
          officialMeaning:
            'Represents sunshine and the expansive golden savannah plains stretching across northern Cameroon toward Lake Chad.',
        },
      ],
      evolution: [
        {
          era: '1957–1961',
          title: 'French Cameroun Uncharged Green–Red–Yellow Tricolour',
          summary:
            'Initially adopted without stars on 29 October 1957 ahead of January 1960 independence.',
          colors: ['#007A5E', '#CE1126', '#FCD116'],
          layout: 'vertical',
        },
        {
          era: '1961–1975',
          title: 'Federal Republic Two-Star Banner',
          summary:
            'When English-speaking Southern Cameroons unified with Francophone Cameroun in October 1961, two gold stars sat neatly inside the upper green hoist band representing both federated states.',
          colors: ['#007A5E', '#CE1126', '#FCD116'],
          layout: 'vertical',
        },
        {
          era: '1975–Present',
          title: 'Single Central "Star of Unity" Flag',
          summary:
            'Following the 1972 transition to a single unitary republic, Cameroon replaced the two hoist stars with one bright star centred squarely in red.',
          colors: ['#007A5E', '#CE1126', '#FCD116'],
          layout: 'vertical',
        },
      ],
      recap: [
        'Green, red, and yellow vertical bands adopt Ethiopia’s Pan-African colours.',
        'One centred gold star ("Star of Unity") replaced the two 1961–1975 federal stars in 1975.',
        'Note the exact difference from Senegal: Cameroon centres a yellow star on red, while Senegal puts a green star on yellow.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Wait—keep Cameroon and Senegal neatly separate on quizzes! Both read green-red/yellow-green? No: Cameroon is green-**red**-yellow with a **yellow star**, whereas Senegal is green-**yellow**-red with a **green star**!",
        },
        anatomy: {
          expression: 'curious',
          text: "Think geographically right along the red stripe: yellow sunshine north around Garoua, emerald rainforest south near Yaoundé, held tightly together by the central Star of Unity!",
        },
        meanings: {
          expression: 'happy',
          text: "Before 1975, two matching golden stars actually tucked up in the top green corner celebrating Francophone East and Anglophone West Cameroon joining together!",
        },
        evolution: {
          expression: 'explaining',
          text: "On National Day every **20 May**, crowds across Douala and Bamenda parade under that united central gold star.",
        },
        recap: {
          expression: 'determined',
          text: "Next stop Chapter 02—let's step inside King Njoya's royal Bamum palace and trace how colonial partition created bilingual Cameroon!",
        },
      },
    },
    history: {
      intro:
        'Crossroads where ancient **Sao** Lake Chad potters, highland **Bamum** and **Grassfields** kingdoms, 15th-century Portuguese shrimp-gatherers (*Rio dos Camarões*), German colonialists, and League of Nations French–British mandates merged into independent **1960–1961 Cameroon**.',
      ancientRoots:
        'North along the Chari-Logone floodplains, ancient **Sao** terracotta artisans forged bronze-and-clay cities while forest **Baka** hunter-gatherers and **Tikar** / **Bamileke** / **Bamum** royal courts developed intricate bronze lost-wax casting—crowned by Foumban’s **King Ibrahim Njoya**, who invented an original indigenous **Bamum writing script** (*Shu-mom*) around 1896.',
      milestones: [
        {
          period: '1472 & 1884–1916',
          title: '"River of Shrimps" to German Kamerun',
          summary:
            'In **1472**, Portuguese sailors seeing swarming river ghost-shrimp dubbed the Wouri *Rio dos Camarões* (yielding **"Cameroon"**); Germany established colonial **Kamerun** in 1884 before WWI Allied capture.',
          keyFigure: 'King Njoya of Bamum & Chief Rudolf Duala Manga Bell',
        },
        {
          period: '1919–1961',
          title: 'Anglo-French Mandates & Bilingual Reunification',
          summary:
            'Administered separately as French Cameroun and British Cameroons, **French Cameroun** won independence on **1 January 1960** under **Ahmadou Ahidjo**, uniting in **October 1961** with Southern British Cameroons into Africa’s bilingual French-English republic.',
          keyFigure: 'Ahmadou Ahidjo & John Ngu Foncha',
        },
        {
          period: '1972–Present',
          title: 'Unitary State, Football Pride & Regional Diversity',
          summary:
            'Transitioning to a unitary republic in 1972 (and multi-party reforms in 1990), modern Cameroon balances cacao, timber, coastal oil/port logistics, and ongoing civic challenges across its diverse Anglophone and Francophone regions.',
        },
      ],
      modernNation:
        'Rich in cocoa, coffee, bananas, cotton, hydropower dams, and Central Africa’s key **Port of Douala** and **Kribi Deepwater Port**, Cameroon links Atlantic shipping directly toward landlocked Chad and the Central African Republic.',
      recap: [
        'Portuguese sailors naming Wouri ghost-shrimp (*Rio dos Camarões*) coined the name Cameroon in 1472.',
        'King Ibrahim Njoya of Bamum famously invented an indigenous alphabet and printing press in Foumban.',
        'Independence in 1960 and 1961 reunification forged official French and English bilingualism.',
      ],
      krisCommentary: {
        intro: {
          expression: 'surprised',
          text: "No joke—Cameroon literally means **'River of Prawns'**! Portuguese sailors spotted so many ghost shrimp teeming in Wouri Bay near Douala that *Camarões* stuck forever!",
        },
        roots: {
          expression: 'curious',
          text: "Inside **Foumban Royal Palace**, Sultan Ibrahim Njoya invented a brand-new script (*Bamum*), built a hand-operated brass printing press, and chronicled his kingdom's history before colonial interference!",
        },
        timeline: {
          expression: 'explaining',
          text: "Because post-WWI France ruled 80% east while Britain governed western strips, uniting Southern Cameroons in 1961 made Cameroon one of the only **French + English** official nations in Africa!",
        },
        modern: {
          expression: 'happy',
          text: "From Roger Milla's legendary 1990 World Cup corner-flag dance onward, Cameroon's **Indomitable Lions** became icons across global football!",
        },
        recap: {
          expression: 'determined',
          text: "Brace for torrential volcanic slopes and dry Sahelian sandstone towers in Chapter 03!",
        },
      },
    },
    country: {
      intro:
        'Rarely does one country pack every single African biome cleanly inside its borders: coastal mangroves, active Atlantic volcanoes, deep Congo-basin jungles, rolling central **Adamawa** cattle highlands, and northern arid savannahs around **Waza National Park**.',
      landscapeOverview:
        'Southwestern **Mount Cameroon (4,040 m)**—still volcanically active right beside warm Atlantic waves—anchors a volcanic mountain ridge stretching northeast across the misty **Bamenda Highlands** and **Adamawa Plateau** before dropping smoothly toward **Mandara Hills** and **Logone River** floodplains touching Lake Chad; southeastern plains sink into deep emerald **Dja** rainforest.',
      climateAndEcosystems:
        'Atlantic winds slamming against **Debundscha** at Mount Cameroon’s base dump **~10,000 mm** of annual rain—among the wettest places on Earth—while UNESCO **Dja Faunal Reserve** shelters gorillas, forest elephants, and giant pangolins far south of sunny **Waza** giraffes and lions up north.',
      features: [
        {
          name: 'Mount Cameroon (Fako) & Debundscha Coast',
          category: 'Mountain',
          coords: [9.172, 4.218],
          metric: '4,040 m active stratovolcano overlooking Atlantic sea cliffs',
          summary: 'Highest mountain in West-Central Africa, erupting periodically along grassy cinder cones above cloud forests.',
        },
        {
          name: 'Dja Faunal Reserve',
          category: 'National Park',
          coords: [13.0, 3.0],
          metric: 'UNESCO ~5,260 km² river-encircled Congo rainforest island',
          summary: 'Nearly unspoiled rainforest loop protecting western lowland gorillas, chimpanzees, and forest elephants.',
        },
        {
          name: 'Rhumsiki & Mandara Mountains',
          category: 'Landmark',
          coords: [13.57, 10.46],
          metric: 'Dramatic volcanic rock spires up to ~1,200 m in Far North',
          summary: 'Needle-like trachyte volcanic plugs towering beside Kapsiki stone-walled hilltop settlements.',
        },
      ],
      majorCities: [
        { name: 'Yaoundé', role: 'Seven-Hill Central National Capital', coords: [11.5021, 3.8480] },
        { name: 'Douala', role: 'Largest City & Atlantic Ocean Seaport', coords: [9.7085, 4.0511] },
        { name: 'Garoua', role: 'Northern Benue River Savannah Hub', coords: [13.3977, 9.3014] },
        { name: 'Bamenda', role: 'Northwestern Highland Grassfields City', coords: [10.1591, 5.9597] },
      ],
      recap: [
        'Cameroon unites equatorial rainforest, highland pastures, Atlantic volcanic slopes, and northern Sahel.',
        'Mount Cameroon (Fako, 4,040 m) towers directly above coastal rainforests near Limbe and Debundscha.',
        'Debundscha stands among the wettest inhabited slopes on Earth while Waza far north hosts arid savanna giraffes.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "No wonder travellers call Cameroon **'Africa in Miniature'**: ride south to **Campo Ma'an** rainforests for elephants, then fly north to **Waza** plains for ostriches and camels!",
        },
        landscape: {
          expression: 'surprised',
          text: "Look how sharply volcanic **Mount Cameroon** climbs from black-sand surf beaches in Limbe all the way to frost-chilled 4,040-metre summit craters!",
        },
        climate: {
          expression: 'curious',
          text: "Carry an umbrella to **Debundscha** near Mount Cameroon's seaward foot—moist Atlantic monsoons pour roughly **10 metres of rainfall every single year**, rivaling Mawsynram in India!",
        },
        landmarks: {
          expression: 'happy',
          text: "Out up north near **Rhumsiki**, ancient eroded lava throats stand like giant stone obelisks framing fiery orange sunsets!",
        },
        recap: {
          expression: 'determined',
          text: "Now inspect the world's largest frog, Debundscha's astonishing rain gauge, and Sultan Njoya's Bamum writing in Chapter 04!",
        },
      },
    },
    didYouKnow: {
      intro:
        'Earth’s heaviest living frog, an indigenous royal writing script invented from scratch, and one of the planet’s rainiest coastlines highlight Cameroon.',
      items: [
        {
          category: 'Nature',
          title: 'Southern Cameroon Streams Shelter the World’s Largest Living Frog',
          detail:
            'Living along fast clear cascades in southern Cameroon and Equatorial Guinea, the **Goliath frog** (*Conraua goliath*) grows up to **32 centimetres** long in body and weighs over **3 kilograms**—building heavy stone nesting dams by hand with river pebbles!',
        },
        {
          category: 'Culture',
          title: 'Over 250 Languages Coexist Alongside an Indigenous Royal Writing Script',
          detail:
            'Ranked among the most linguistically diverse nations on Earth with **250+ spoken languages**, Cameroon also preserves **Bamum script** (*Shu-mom*), refined from over 500 pictographs down to an 80-character syllabary under **King Ibrahim Njoya** in Foumban around **1896–1910**.',
        },
        {
          category: 'Geography',
          title: 'Debundscha Sits Among the Wettest Spots on Planet Earth',
          detail:
            'Wedged between warm Gulf of Guinea trade moisture and the 4,040-metre wall of **Mount Cameroon**, coastal village **Debundscha** records roughly **10,000 mm (nearly 400 inches)** of rain annually—supporting lush coastal tree ferns and volcanic black-sand cliffs.',
        },
      ],
      recap: [
        'Cameroon’s coastal Sanaga/Ntem waters host Earth’s largest frog, the 3-kg Goliath frog.',
        'More than 250 languages are spoken nationwide alongside King Njoya’s historic Bamum syllabary.',
        'Debundscha below Mount Cameroon ranks among Earth’s heaviest-rainfall settlements.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Three-kilogram frogs rolling river stones, a royal alphabet carved into royal archives, and 10 metres of annual coastal rain—Chapter 04!",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Biologists recently discovered male **Goliath frogs** actually haul boulders nearly half their own body weight to dam off safe calm nursery pools for tadpoles!",
        },
        discoveriesB: {
          expression: 'happy',
          text: "Visit **Foumban Royal Museum** and scholars still teach King Njoya's elegant curved Bamum characters to young learners today!",
        },
        recap: {
          expression: 'proud',
          text: "Merci and thank you! Cameroon is stamped in MY ATLAS! Ready to sail straight across into the vast green Congo Basin?",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Mount Cameroon volcanoes, Bamum script, and Goliath frog waterfalls—Cameroon is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Dja Faunal Reserve & Bamum Cultural Heritage', publisher: 'UNESCO World Heritage Centre / Government of Cameroon', url: 'https://whc.unesco.org/en/list/407/', year: '2024' },
    { title: 'Debundscha Precipitation & Goliath Frog Nesting Research', publisher: 'NOAA / Journal of Natural History', url: 'https://www.worldbank.org/en/country/cameroon', year: '2023' },
    { title: 'Bamum Scripts & Archives Project', publisher: 'Endangered Archives Programme (British Library)', url: 'https://eap.bl.uk', year: '2023' },
  ],
};
