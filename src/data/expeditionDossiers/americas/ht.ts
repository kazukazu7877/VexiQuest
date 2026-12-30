import type { CountryExpeditionDossier } from '../../../types/expedition';

export const HAITI_DOSSIER: CountryExpeditionDossier = {
  code: 'ht',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Rising across the rugged western third of **Hispaniola**—whose Taíno name **Ayiti** means "Land of High Mountains"—Haiti changed world history in **1804** as the first independent Black-led republic on Earth.',
    locationExplanation:
      'Bordered by the Dominican Republic to the east and framed by the Windward Passage toward Cuba and Jamaica, Haiti spans two dramatic mountainous peninsulas wrapping around the Gulf of Gonâve.',
    nationalHighlight:
      'Celebrated for the **1804 Haitian Revolution** led by **Toussaint Louverture** and **Jean-Jacques Dessalines**, the mountaintop UNESCO **Citadelle Laferrière**, **Pic la Selle (2,680 m)**, and vibrant **Haitian Creole** (*Kreyòl*) culture.',
    krisA1: {
      expression: 'friendly',
      text: "Bonjou! Welcome to Haiti! Look at that bold blue-over-red bicolour—forged during the 1803–1804 independence struggle with a central coat of arms declaring *L'Union Fait La Force*!",
    },
    krisA2: {
      expression: 'explaining',
      text: "Trace Haiti's twin western peninsulas on the map: steep mountain ranges cover most of the country, peaking at 2,680-metre Pic la Selle above Port-au-Prince.",
    },
    krisA3: {
      expression: 'curious',
      text: "The Americas' second independent nation, a colossal mountaintop fortress, and expressive *Kreyòl* art—ready for Chapter 01?",
    },
  },
  chapters: {
    flag: {
      intro:
        'Born at the **18 May 1803** Congress of Arcahaie—where revolutionary leader **Jean-Jacques Dessalines** tore the white stripe from the French tricolour—Haiti’s 3:5 blue-and-red bicolour was restored in **1986** with its historic **1807** coat of arms.',
      adoptedDate: '18 May 1803 / 1 January 1804 (restored 25 February 1986)',
      designerOrOrigin: 'Jean-Jacques Dessalines (sewn by Catherine Flon, 1803)',
      overview:
        'Two equal horizontal bands of royal blue over crimson red, with a centred white rectangle bearing Haiti’s coat of arms: a royal palm topped by a Phrygian cap, six blue-and-red flags, cannons, drums, anchors, and a ribbon reading *L’Union Fait La Force* ("Unity Makes Strength").',
      symbolsAndColors: [
        {
          name: 'Royal Blue Upper Band',
          hex: '#00209F',
          proportionNote: 'Top horizontal half',
          officialMeaning:
            'Traditionally represents Haiti’s Black citizens and unity forged during the revolution.',
        },
        {
          name: 'Crimson Red Lower Band',
          hex: '#D21034',
          proportionNote: 'Bottom horizontal half',
          officialMeaning:
            'Traditionally represents mixed-heritage (*affranchis*) citizens uniting with formerly enslaved people—and the blood shed for freedom.',
        },
        {
          name: 'White Centre & Coat of Arms',
          hex: '#FFFFFF',
          proportionNote: 'Centred rectangular panel',
          officialMeaning:
            'Displays a royal palm crowned with a red-and-blue **Phrygian cap of liberty**, surrounded by cannons, bayonets, anchors, and the motto *L’Union Fait La Force* ("Unity Makes Strength").',
        },
      ],
      emblemNote:
        'Civilian vessels often fly the plain blue-over-red bicolour without the white rectangle, while the state and national flag displays the full coat of arms.',
      evolution: [
        {
          era: '1803–1804',
          title: 'Vertical Blue–Red Arcahaie Revolutionary Banner',
          summary:
            'Sewn by Catherine Flon at Arcahaie in May 1803 after Dessalines removed the white stripe of colonial France.',
          colors: ['#00209F', '#D21034'],
          layout: 'vertical',
        },
        {
          era: '1964–1986',
          title: 'Duvalier-Era Black & Red Vertical Flag',
          summary:
            'During the François and Jean-Claude Duvalier dictatorship, Haiti flew a vertical black-and-red flag recalling Dessalines’s 1805 imperial colours.',
          colors: ['#000000', '#D21034'],
          layout: 'vertical',
        },
        {
          era: '1986–Present',
          title: 'Restored Blue–Red National Flag of Haiti',
          summary:
            'Following the end of Duvalier rule in February 1986, Haiti restored the classic horizontal blue-over-red flag with the white coat-of-arms panel.',
          colors: ['#00209F', '#D21034', '#FFFFFF'],
          layout: 'horizontal',
        },
      ],
      recap: [
        'Created in May 1803 at Arcahaie by removing the white band from France’s tricolour.',
        'Blue and red horizontal bands honour the union that won Haitian independence in 1804.',
        'Restored in 1986 with the palm-and-Phrygian-cap coat of arms and motto L’Union Fait La Force.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Every May 18, Haitians celebrate Flag Day—remembering Catherine Flon stitching the blue and red bands together at Arcahaie in 1803!",
        },
        anatomy: {
          expression: 'curious',
          text: "Zoom into the white panel: that tall royal palm wears a red-and-blue liberty cap right on top, surrounded by cannons and anchors.",
        },
        meanings: {
          expression: 'explaining',
          text: "Notice the motto *L'Union Fait La Force* ('Unity Makes Strength')—celebrating how enslaved workers and free Black soldiers joined forces to win freedom.",
        },
        evolution: {
          expression: 'surprised',
          text: "Fun historical fact: at the 1936 Berlin Olympics, Haiti and Liechtenstein discovered they both used plain blue-over-red flags—leading Liechtenstein to add a crown!",
        },
        recap: {
          expression: 'determined',
          text: "Now let's step into Chapter 02—one of the most transformative revolutions in modern world history.",
        },
      },
    },
    history: {
      intro:
        'From **Taíno Ayiti** to France’s wealthiest sugar colony **Saint-Domingue**, Haiti forged a watershed moment in human freedom with the **1791–1804 Haitian Revolution**—becoming the **second independent nation in the Americas**.',
      ancientRoots:
        'Indigenous **Taíno** people named the mountainous island **Ayiti** ("Land of High Mountains"), cultivating maize and cassava until Spanish conquest and later French colonisation of western **Saint-Domingue** in 1697.',
      milestones: [
        {
          period: '1791–1804',
          title: 'The Haitian Revolution & 1804 Independence',
          summary:
            'Beginning with a massive **1791** uprising of enslaved Africans led by **Toussaint Louverture**, Haitian forces defeated European armies; on **1 January 1804**, **Jean-Jacques Dessalines** proclaimed independent **Haiti**—abolishing slavery permanently and creating the world’s first Black-led republic.',
          keyFigure: 'Toussaint Louverture & Jean-Jacques Dessalines',
        },
        {
          period: '1825–1934',
          title: 'Independence Indemnity Debt & US Occupation',
          summary:
            'Forced in **1825** to pay France a crippling financial indemnity for lost colonial property—draining the treasury for over a century—Haiti later endured a **1915–1934** US military occupation.',
        },
        {
          period: '1957–1986 & Present',
          title: 'Duvalier Era, 2010 Earthquake & Resilience',
          summary:
            'After escaping the Duvalier dictatorship in **1986**, Haiti struggled through political instability and the devastating **2010 earthquake**, yet Haitian civil society, diaspora, and arts remain deeply resilient.',
        },
      ],
      modernNation:
        'Modern Haiti navigates severe security and economic challenges alongside proud grassroots community solidarity, vibrant visual arts, music, and a global diaspora.',
      recap: [
        'Haiti’s 1791–1804 Revolution was the only enslaved uprising in history to establish a lasting free nation.',
        'Independent since 1 January 1804, Haiti is the second oldest republic in the Americas.',
        'Toussaint Louverture and Jean-Jacques Dessalines stand as towering icons of global abolition.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Think about 1804: only the United States had won independence in the Americas before Haiti—and Haiti abolished slavery on day one!",
        },
        roots: {
          expression: 'curious',
          text: "When Dessalines chose the new country's name in 1804, he deliberately revived the indigenous Taíno word *Ayiti*—'Land of High Mountains.'",
        },
        timeline: {
          expression: 'explaining',
          text: "Toussaint Louverture was a brilliant strategist and diplomat whose leadership inspired abolitionists across Europe and the Americas.",
        },
        modern: {
          expression: 'happy',
          text: "Even through immense hardship, Haitian painters, *rara* bands, and *compas* musicians radiate unforgettable creativity.",
        },
        recap: {
          expression: 'determined',
          text: "Let's climb 2,680-metre Pic la Selle and visit the mighty Citadelle Laferrière in Chapter 03.",
        },
      },
    },
    country: {
      intro:
        'True to its Taíno name, **mountains cover roughly 80% of Haiti**—creating dramatic ridges, limestone karst plateaus, and sheltered coastal bays.',
      landscapeOverview:
        'Northern ranges overlook the historic **Plaine-du-Nord** and **Cap-Haïtien**, central valleys follow the **Artibonite River** (Hispaniola’s longest river), and southern ranges soar along the **Massif de la Selle** to **Pic la Selle (2,680 m)** and the jagged **Pic Macaya** cloud forests.',
      climateAndEcosystems:
        'Tropical warmth varies sharply with altitude—from dry cactus coasts in the northwest to cool mountain pine forests in **La Visite** and **Macaya** national parks that shelter endemic solenodons and Hispaniolan trogons.',
      features: [
        {
          name: 'Citadelle Laferrière & Sans-Souci Palace',
          category: 'Landmark',
          coords: [-72.2439, 19.5736],
          metric: 'UNESCO 900-m-high mountaintop fortress (1805–1820)',
          summary: 'Colossal stone citadel built by King Henri Christophe to guard Haiti’s hard-won independence.',
        },
        {
          name: 'Pic la Selle (Massif de la Selle)',
          category: 'Mountain',
          coords: [-71.9769, 18.3603],
          metric: '2,680 m (highest peak in Haiti)',
          summary: 'Pine-forested limestone summit southeast of Port-au-Prince overlooking the Caribbean Sea.',
        },
        {
          name: 'Artibonite River Valley',
          category: 'River',
          coords: [-72.7000, 19.2500],
          metric: '320 km (longest river in Hispaniola)',
          summary: 'Vital agricultural river flowing westward into the Gulf of Gonâve, irrigating Haiti’s rice basket.',
        },
      ],
      majorCities: [
        { name: 'Port-au-Prince', role: 'National Capital on the Gulf of Gonâve', coords: [-72.3074, 18.5944] },
        { name: 'Cap-Haïtien', role: 'Historic Northern Port & Citadel Gateway', coords: [-72.2042, 19.7592] },
        { name: 'Jacmel', role: 'Southern Coastal Arts & Carnival City', coords: [-72.5353, 18.2342] },
      ],
      recap: [
        'Roughly 80% of Haiti is mountainous, crowned by Pic la Selle at 2,680 m.',
        'The Artibonite River irrigates central farmland before emptying into the Gulf of Gonâve.',
        'UNESCO-listed Citadelle Laferrière stands near Cap-Haïtien in the north.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Look at Haiti's shape—two rugged arms reaching west around the Gulf of Gonâve, with La Gonâve Island sitting right in the middle!",
        },
        landscape: {
          expression: 'surprised',
          text: "King Henri Christophe built Citadelle Laferrière on a 900-metre mountain peak with walls 40 metres tall—a true engineering marvel!",
        },
        climate: {
          expression: 'curious',
          text: "High up in Pic Macaya and La Visite National Parks, misty cloud forests shelter rare frogs and birds found only on Hispaniola.",
        },
        landmarks: {
          expression: 'happy',
          text: "Southern coastal town Jacmel is famous for ornate gingerbread houses and colourful papier-mâché Carnival masks.",
        },
        recap: {
          expression: 'proud',
          text: "Now let's uncover Haitian Creole, Citadelle history, and *soup joumou* in Chapter 04.",
        },
      },
    },
    didYouKnow: {
      intro:
        'A UNESCO mountaintop fortress, a celebrated Independence Day soup, and a living Creole language spotlight Haitian pride.',
      items: [
        {
          category: 'Architecture',
          title: 'Citadelle Laferrière Is the Largest Fortress in the Americas',
          detail:
            'Constructed between **1805 and 1820** atop **Bonnet à l’Évêque** mountain by **Henri Christophe**, the **UNESCO Citadelle Laferrière** could shelter 5,000 soldiers and still holds hundreds of 19th-century cannons and cannonballs.',
        },
        {
          category: 'Food',
          title: 'UNESCO-Listed Soup Joumou Celebrates 1804 Freedom Every New Year’s Day',
          detail:
            'Once forbidden to enslaved people under French colonial rule, golden squash-and-beef **soup joumou** became a sacred symbol of liberty on **1 January 1804**—eaten every New Year’s Day and inscribed by **UNESCO** in 2021.',
        },
        {
          category: 'Culture',
          title: 'Haitian Creole (Kreyòl) Is Spoken Nationwide Alongside French',
          detail:
            'Born from 17th–18th century contact between French and West/Central African languages, **Haitian Creole (*Kreyòl ayisyen*)** is an official national language spoken by virtually every Haitian—famed for vivid proverbs and literature.',
        },
      ],
      recap: [
        'Citadelle Laferrière (UNESCO) is the largest fortress in the Western Hemisphere.',
        'Soup joumou is eaten every 1 January to celebrate Haiti’s 1804 independence.',
        'Haitian Creole (Kreyòl) is an official language spoken across the entire nation.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Giant stone citadels, New Year's freedom soup, and expressive Kreyòl proverbs—Chapter 04 is inspiring.",
        },
        discoveriesA: {
          expression: 'happy',
          text: "Every January 1, Haitian families share steaming bowls of golden soup joumou with neighbours—tasting freedom in every spoonful!",
        },
        discoveriesB: {
          expression: 'curious',
          text: "Listen to a favourite Haitian Creole proverb: *Men anpil, chay pa lou*—'Many hands make the load light!'",
        },
        recap: {
          expression: 'proud',
          text: "Haiti is stamped in MY ATLAS! Ready for our final stop in Central America's Honduras?",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "1804 Revolution, Citadelle Laferrière, and soup joumou—Haiti is stamped in MY ATLAS!",
  },
  sources: [
    {
      title: 'National History Park – Citadel, Sans Souci, Ramiers',
      publisher: 'UNESCO World Heritage Centre',
      url: 'https://whc.unesco.org/en/list/180',
      year: '2024',
    },
    {
      title: 'Traditional Knowledge and Practices of Soup Joumou',
      publisher: 'UNESCO Intangible Cultural Heritage',
      url: 'https://ich.unesco.org/en/RL/joumou-soup-01853',
      year: '2021',
    },
    {
      title: 'Haiti Country Overview & Data',
      publisher: 'World Bank',
      url: 'https://www.worldbank.org/en/country/haiti',
      year: '2023',
    },
  ],
};
