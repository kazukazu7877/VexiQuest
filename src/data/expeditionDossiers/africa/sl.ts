import type { CountryExpeditionDossier } from '../../../types/expedition';

export const SIERRA_LEONE_DOSSIER: CountryExpeditionDossier = {
  code: 'sl',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Named *"Serra Lyoa"* ("Lion Mountains") by 15th-century Portuguese mariners watching storm clouds roar over forested peninsula ridges, Sierra Leone pairs one of Earth’s finest natural harbours with abolition-era Freetown heritage.',
    locationExplanation:
      'Lying along West Africa’s humid Atlantic coast, Sierra Leone borders Guinea to the north and northeast, Liberia to the southeast, and the Atlantic Ocean to the southwest.',
    nationalHighlight:
      'Freetown’s founding in **1787–1792** as a refuge for freed peoples—reflected in its vibrant **Krio** language and coastal **Bunce Island** history—sits beside misty **Loma Mountains** rainforests.',
    krisA1: {
      expression: 'friendly',
      text: "Kusheh! Welcome to Sierra Leone! Look how calm those three horizontal colours look—bright leaf green, white, and cobalt ocean blue!",
    },
    krisA2: {
      expression: 'explaining',
      text: "Zoom into Freetown on the Atlantic coastline—those dramatic dark mountain hills plunge straight beside the Rokel estuary, creating West Africa's grandest deepwater natural harbour!",
    },
    krisA3: {
      expression: 'curious',
      text: "Wait until you discover how freed families crossing the Atlantic in 1792 helped shape Freetown's streets and language—let's explore all four chapters!",
    },
  },
  chapters: {
    flag: {
      intro:
        'Unfurled at independence on **27 April 1961**, Sierra Leone’s horizontal green, white, and cobalt-blue tricolour honours its forested mountains, national justice, and deep Atlantic harbour.',
      adoptedDate: '27 April 1961',
      designerOrOrigin: 'Approved by the Sierra Leone College of Arms & national independence committee (1961)',
      overview:
        'Three equal horizontal bands in 2:3 proportion—leaf green on top, crisp white in the middle, and cobalt blue along the bottom.',
      symbolsAndColors: [
        {
          name: 'Top Green Stripe',
          hex: '#1EB53A',
          proportionNote: 'Top horizontal third',
          officialMeaning:
            'Symbolises the country’s agriculture, rich natural resources, and emerald Lion Mountains.',
        },
        {
          name: 'Middle White Stripe',
          hex: '#FFFFFF',
          proportionNote: 'Centre horizontal third',
          officialMeaning:
            'Represents unity, civic harmony, and justice.',
        },
        {
          name: 'Bottom Cobalt Blue Stripe',
          hex: '#0072C6',
          proportionNote: 'Bottom horizontal third',
          officialMeaning:
            'Honours Freetown’s renowned deep-water natural harbour and the hope that Sierra Leone contributes peacefully to the wider world.',
        },
      ],
      evolution: [
        {
          era: '1916–1961',
          title: 'British Sierra Leone Blue Ensign',
          summary:
            'Before sovereignty, colonial vessels and buildings flew the British Blue Ensign bearing a badge featuring the Union Flag, an oil palm, and a freed figure beneath an inscription.',
          colors: ['#012169', '#FFFFFF', '#1EB53A'],
          layout: 'canton',
        },
        {
          era: '1961–Present',
          title: 'Independent Republic Green–White–Blue Banner',
          summary:
            'Adopted cleanly at independence on 27 April 1961 and retained seamlessly when Sierra Leone declared a republic in 1971.',
          colors: ['#1EB53A', '#FFFFFF', '#0072C6'],
          layout: 'horizontal',
        },
      ],
      recap: [
        'Green, white, and cobalt blue form three equal horizontal bars in 2:3 proportion.',
        'Hoisted on Independence Day, 27 April 1961.',
        'Blue celebrates Freetown’s deep-water Atlantic harbour while green stands for forested hills and farming.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Look closely at Sierra Leone's horizontal triband: bright **leaf green** sits at top, **cobalt blue** anchors the bottom—nearly a vertical reflection of coastal Uzbekistan or Lesotho's layout!",
        },
        anatomy: {
          expression: 'curious',
          text: "Notice how Sierra Leone cleanly skipped central emblems or stars on the main flag—letting crisp nature-to-sea stripes stand alone!",
        },
        meanings: {
          expression: 'happy',
          text: "Whenever ships sail around Freetown Point, sailors spot green Lion Mountain tops hanging directly over deep blue sea—just like the flag!",
        },
        evolution: {
          expression: 'explaining',
          text: "Sierra Leone stayed with one consistent design from 1961 through becoming a republic in 1971 right down to today!",
        },
        recap: {
          expression: 'determined',
          text: "Next stop Chapter 02—freedom settlers in 1792 Freetown, Bunce Island memory, and diamond-coast resilience!",
        },
      },
    },
    history: {
      intro:
        'Home to **Mende**, **Temne**, **Limba**, and **Kono** societies—whose history intersected tragically with transatlantic enslavement at **Bunce Island** before **Freetown** became a sanctuary for freed Africans—Sierra Leone holds poignant lessons.',
      ancientRoots:
        'Forested coastal ridges supported skilled **rice-farming** Temne, Bullom, and Mende settlements famed for sculpted stone *nomoli* figurines and iron-working long before Portuguese navigator **Pedro de Sintra** mapped the Lion Mountains in **1462**.',
      milestones: [
        {
          period: '1670s–1807',
          title: 'Bunce Island & Founding of Freetown',
          summary:
            'While traders shipped captives away from fortified **Bunce Island** in the Sierra Leone River, British abolitionists helped establish the **"Province of Freedom"** (**1787**) expanded by Black Loyalist settlers from Nova Scotia and Jamaican Maroons in **1792–1800**, creating **Freetown**.',
          keyFigure: 'Thomas Peters & Bai Bureh',
        },
        {
          period: '1808–1961',
          title: 'Fourah Bay College, Bai Bureh & Independence',
          summary:
            'Named a British Crown colony after 1807 abolition, Freetown opened West Africa’s first Western-style university—**Fourah Bay College (1827)**; northern warrior **Bai Bureh** resisted colonial hut taxes in 1898 before **Sir Milton Margai** won peaceful independence on **27 April 1961**.',
          keyFigure: 'Sir Milton Margai',
        },
        {
          period: '1991–Present',
          title: 'Civil Conflict, Peacebuilding & Recovery',
          summary:
            'Following a tragic 1991–2002 civil war fueled partly by illicit diamond mining, Sierra Leone rebuilt multi-party democracy, reformed diamond certification, and bravely halted the 2014–2016 West African Ebola epidemic.',
        },
      ],
      modernNation:
        'Today Sierra Leone exports titanium mineral rutile, cacao, and certified diamonds while expanding hydropower, ecotourism along Banana Islands beaches, and marine conservation.',
      recap: [
        'Nova Scotian Black Loyalists, Jamaican Maroons, and Liberated Africans shaped Freetown (1792) as a city of freedom.',
        'Opened in 1827, Freetown’s Fourah Bay College became West Africa’s earliest modern university hub.',
        'Sir Milton Margai steered Sierra Leone to independence on 27 April 1961.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Think about Freetown's extraordinary twin history: just downstream from tragic slave fort **Bunce Island**, freed Africans crossing from London, Nova Scotia, and Jamaica built **Freetown** as a safe home!",
        },
        roots: {
          expression: 'curious',
          text: "Wait until you hear **Bai Bureh**'s clever 1898 tactics—using bamboo stockades hidden inside thick bush, he held off colonial troops for months before negotiating surrender with dignity!",
        },
        timeline: {
          expression: 'surprised',
          text: "Because **Fourah Bay College** opened back in 1827 and graduated students across West Africa, 19th-century Freetown proudly earned the nickname **'Athens of West Africa'**!",
        },
        modern: {
          expression: 'happy',
          text: "Sierra Leone also helped pioneer clean traceable **Kimberley Process** diamonds after 2002 peace arrived!",
        },
        recap: {
          expression: 'determined',
          text: "Let's hike mist-drenched Loma rainforests and tropical palm coastlines in Chapter 03!",
        },
      },
    },
    country: {
      intro:
        'Rising eastward from golden mangrove estuaries, coconut barrier spits, and dramatic **Freetown Peninsula hills** toward interior forest plateaus and **Loma Mountains**, Sierra Leone receives some of West Africa’s heaviest monsoon rains.',
      landscapeOverview:
        'Broad muddy Atlantic estuaries and **Sherbro Island** lagoons step inland across lowland swamp grasslands and river basins (**Rokel**, **Sewa**, **Moa**) climbing finally into granite highlands crowned by **Mount Bintumani (Loma Mansa) at 1,945 m** and **Tingii Hills**.',
      climateAndEcosystems:
        'Dramatic May–October Atlantic monsoons pour up to **4,000+ mm** onto coastal mountains—nourishing rare remnant Upper Guinean rainforests home to **Western chimpanzees**, Diana monkeys, and shy **pygmy hippos** on protected **Tiwai Island**.',
      features: [
        {
          name: 'Mount Bintumani (Loma Mountains)',
          category: 'Mountain',
          coords: [-11.116, 9.224],
          metric: '1,945 m (highest summit in West Africa west of Cameroon)',
          summary: 'Granite dome rising above rainforests and highland grasslands in northeastern Loma National Park.',
        },
        {
          name: 'Tiwai Island Wildlife Sanctuary',
          category: 'Island',
          coords: [-11.345, 7.55],
          metric: '12 km² Moa River forest island with 11 primate species',
          summary: 'Community-run forest reserve sheltering rare pygmy hippopotamuses and colobus monkeys.',
        },
        {
          name: 'Tacugama Chimpanzee Sanctuary (Western Area Peninsula)',
          category: 'National Park',
          coords: [-13.195, 8.431],
          metric: 'Forested reserve steps above coastal Freetown',
          summary: 'Lush rainforest slopes safeguarding rescued Western chimpanzees—Sierra Leone’s national animal.',
        },
      ],
      majorCities: [
        { name: 'Freetown', role: 'Atlantic Capital & Deepwater Harbour', coords: [-13.2317, 8.4657] },
        { name: 'Bo', role: 'Southern Educational & Crossroads City', coords: [-11.7383, 7.9647] },
        { name: 'Kenema', role: 'Eastern Timber, Cacao & Gola Forest Hub', coords: [-11.1869, 7.8767] },
        { name: 'Makeni', role: 'Northern Savannah Commercial Centre', coords: [-12.0442, 8.8860] },
      ],
      recap: [
        'Green forested Freetown Peninsula ridges rise right beside the Atlantic Ocean, giving "Lion Mountains" its name.',
        'Mount Bintumani reaches 1,945 m in the northeastern Loma Mountains.',
        'Tiwai Island and Gola Rainforest conserve some of West Africa’s highest primate diversity.',
      ],
      krisCommentary: {
        intro: {
          expression: 'surprised',
          text: "Unlike almost every flat West African shoreline from Senegal to Benin, Freetown's forested mountains plunge straight down right onto white surf beaches like **River No. 2**!",
        },
        landscape: {
          expression: 'explaining',
          text: "Climb east up **Mount Bintumani** at 1,945 metres—higher than any other West African summit until Mount Cameroon!",
        },
        climate: {
          expression: 'curious',
          text: "During July–August monsoons, lush hills behind Freetown soak up over 1,000 mm in a single month—keeping waterfalls roaring into turquoise bays!",
        },
        landmarks: {
          expression: 'happy',
          text: "Boat slowly across calm Moa River channels onto **Tiwai Island** and you can spot eleven distinct monkey and chimpanzee species overhead!",
        },
        recap: {
          expression: 'determined',
          text: "Check Sierra Leone's iconic national animal, historic Cotton Tree memory, and Gullah-Krio cultural bridge in Chapter 04!",
        },
      },
    },
    didYouKnow: {
      intro:
        'West Africa’s earliest modern university, a 2019 national animal decree honouring chimpanzees, and Krio language bridges mark Sierra Leone.',
      items: [
        {
          category: 'Nature',
          title: 'Sierra Leone Designated the Western Chimpanzee as Its National Animal',
          detail:
            'In **2019**, Sierra Leone formally named the endangered **Western chimpanzee** (*Pan troglodytes verus*) its official national animal—highlighting community sanctuaries around **Tacugama** and **Gola Rainforest** that help wild populations endure.',
        },
        {
          category: 'Culture',
          title: 'Freetown’s Historic **Cotton Tree** Stood Beside Freed Settlers for Centuries',
          detail:
            'A towering kapok *Ceiba pentandra* in central Freetown shaded 1792 freed settlers offering thanks upon arrival; although a severe 2023 storm finally toppled most of its massive trunk, Sierra Leone preserved seedlings and wood from the beloved landmark.',
        },
        {
          category: 'Tradition',
          title: 'Krio Connects Communities With Linguistic Cousins Across the Sea Islands',
          detail:
            'Spoken warmly nationwide as Sierra Leone’s shared bridge language, **Krio** weaves English grammar patterns with Yoruba, Mende, and West African idioms—sharing living vocabulary ties with **Gullah Geechee** communities on South Carolina and Georgia sea islands.',
        },
      ],
      recap: [
        'In 2019, Sierra Leone named the Western chimpanzee its official national animal.',
        'Freetown’s historic Cotton Tree long stood as a living monument to the city’s 1792 freedom founders.',
        'Shared Krio and Bunce Island roots link Sierra Leone culturally with Sea Island Gullah heritage.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Wild chimpanzees honoured on official seals, century-old freedom trees, and an Atlantic language bridge—Chapter 04 has heart!",
        },
        discoveriesA: {
          expression: 'happy',
          text: "Spot **Tacugama Sanctuary** just 20 minutes uphill from central Freetown—rehabilitating orphaned chimpanzees right inside cool green peninsula rainforest!",
        },
        discoveriesB: {
          expression: 'surprised',
          text: "Hear a South Carolina **Gullah** speaker alongside a Freetown **Krio** speaker trading proverbs and traditional woven rice-winnowing *fanner* baskets—their shared ancestral ties jump straight out!",
        },
        recap: {
          expression: 'proud',
          text: "Tenki! Sierra Leone is stamped in MY ATLAS! Ready to journey east into Togo's Golden Ratio banner?",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Lion Mountain beaches, Fourah Bay heritage, and Tiwai rainforests—Sierra Leone is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Tiwai Island, Gola Rainforest & Bunce Island Cultural Heritage', publisher: 'UNESCO World Heritage Centre / Government of Sierra Leone', url: 'https://whc.unesco.org/en/statesparties/sl', year: '2024' },
    { title: 'National Chimpanzee Designation & Conservation', publisher: 'Ministry of Tourism and Cultural Affairs / Tacugama', url: 'https://www.tacugama.com', year: '2024' },
    { title: 'Sierra Leone Country Profile & Statistics', publisher: 'World Bank / Statistics Sierra Leone', url: 'https://www.worldbank.org/en/country/sierraleone', year: '2023' },
  ],
};
