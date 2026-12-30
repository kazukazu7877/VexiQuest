import type { CountryExpeditionDossier } from '../../../types/expedition';

export const PARAGUAY_DOSSIER: CountryExpeditionDossier = {
  code: 'py',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Set squarely in the heart of South America where vast dry Chaco scrublands meet lush eastern river valleys, Paraguay is a proud bilingual nation of Guaraní heritage, harp music, and monumental river power.',
    locationExplanation:
      'Landlocked between Bolivia, Brazil, and Argentina, Paraguay is split down the middle by the **Paraguay River**, separating the sparsely populated **Gran Chaco** west from the fertile **Paraneña** east.',
    nationalHighlight:
      'Flies the **only national flag in the world with different emblems on its front and back**, celebrates **Spanish and Guaraní** as co-official languages, and co-operates the massive **Itaipú Hydroelectric Dam**.',
    krisA1: {
      expression: 'friendly',
      text: "Mba'éichapa—hello and welcome to Paraguay! You can call me Mr. Kris. Look closely at that red, white, and blue flag—flip it over and you'll spot a surprise on the back.",
    },
    krisA2: {
      expression: 'explaining',
      text: "Find the heart of South America: landlocked Paraguay sits right between Brazil, Argentina, and Bolivia, split neatly by the Paraguay River.",
    },
    krisA3: {
      expression: 'curious',
      text: "A two-sided national flag, nearly universal Guaraní bilingualism, and one of Earth's greatest hydroelectric dams—shall we explore?",
    },
  },
  chapters: {
    flag: {
      intro:
        'Adopted on **25 November 1842** (tracing its tricolour to **1811** independence and refined slightly in **2013**), Paraguay’s banner is famous among vexillologists as the **only sovereign national flag with distinct obverse and reverse emblems**.',
      adoptedDate: '25 November 1842 (emblems standardised 15 July 2013)',
      designerOrOrigin: '1811 Independence Junta tradition, formalised by Congress in 1842',
      overview:
        'Three equal horizontal stripes—red, white, blue—in an unusual **11:20** ratio, carrying the **National Coat of Arms** on the front (obverse) and the **Treasury Seal** on the back (reverse).',
      symbolsAndColors: [
        {
          name: 'Red Upper Stripe',
          hex: '#D52B1E',
          proportionNote: 'Top horizontal third',
          officialMeaning: 'Symbolises **justice**, **courage**, and **patriotism**.',
        },
        {
          name: 'White Central Stripe',
          hex: '#FFFFFF',
          proportionNote: 'Middle horizontal third',
          officialMeaning: 'Stands for **purity**, **unity**, and **peace**.',
        },
        {
          name: 'Blue Lower Stripe',
          hex: '#0038A8',
          proportionNote: 'Bottom horizontal third',
          officialMeaning: 'Represents **liberty**, **benevolence**, and **truth**.',
        },
      ],
      emblemNote:
        'The **obverse** shows a yellow star inside a palm-and-olive wreath (*República del Paraguay*); the **reverse** displays a lion guarding a red Phrygian cap above the motto ***Paz y Justicia*** ("Peace and Justice").',
      evolution: [
        {
          era: '1811–1812',
          title: 'Early Independence Star & Tricolour Variants',
          summary:
            'After May 1811 independence, early flags tested blue with a white star and red-white-yellow stripes before settling on red-white-blue.',
          colors: ['#D52B1E', '#FFFFFF', '#0038A8'],
          layout: 'horizontal',
        },
        {
          era: '1842–Present',
          title: 'Two-Sided National Flag (Updated 2013)',
          summary:
            'Formalised in 1842 with different emblems on front and back; 2013 decrees simplified the emblems back to their classic 1842 look.',
          colors: ['#D52B1E', '#FFFFFF', '#0038A8'],
          layout: 'horizontal',
        },
      ],
      recap: [
        'Adopted in 1842 in an 11:20 ratio with red, white, and blue horizontal stripes.',
        'Paraguay is the only sovereign country whose flag has different emblems on the front and back.',
        'The front shows the Coat of Arms; the back features the Treasury Seal lion and "Paz y Justicia".',
      ],
      krisCommentary: {
        intro: {
          expression: 'surprised',
          text: "Hold up a Paraguayan flag and walk around to the other side—it's the only national flag on Earth with two completely different emblems front and back.",
        },
        anatomy: {
          expression: 'explaining',
          text: "On the front sits a golden star framed by palm and olive branches; on the back, a brave lion guards a red liberty cap beneath the words 'Paz y Justicia'.",
        },
        meanings: {
          expression: 'curious',
          text: "Red for justice, white for peace, and blue for liberty—and in 2013 Paraguay simplified both emblems to match the crisp 1842 originals.",
        },
        evolution: {
          expression: 'happy',
          text: "Even though several countries have red-white-blue horizontal stripes, Paraguay's two-sided seal makes it unmistakable.",
        },
        recap: {
          expression: 'determined',
          text: "Ready for Chapter 02? Let's trace Guaraní roots, Jesuit missions, and 1811 independence.",
        },
      },
    },
    history: {
      intro:
        'Rooted in semi-nomadic **Guaraní** society, shaped by remarkable 17th-century **Jesuit missions**, and tested by devastating 19th-century wars, Paraguay forged one of Latin America’s most cohesive bilingual identities.',
      ancientRoots:
        'Before Spanish arrival, **Guaraní** farmers cultivated maize, cassava (*mandioca*), and wild **yerba mate** across eastern river forests, while **Payaguá** and **Guaycurú** peoples navigated the Paraguay River and Gran Chaco.',
      milestones: [
        {
          period: '1537–1767',
          title: 'Asunción & the UNESCO Jesuit Missions',
          summary:
            'Spanish colonists founded **Asunción** in **1537**. From 1609 to 1767, **Jesuit missionaries** partnered with Guaraní communities to build self-governing stone mission towns (*reducciones*) famed for Baroque music and woodcarving—now UNESCO World Heritage sites.',
          keyFigure: 'Juan de Salazar de Espinosa',
        },
        {
          period: '1811–1870',
          title: '1811 Independence & War of the Triple Alliance',
          summary:
            'Paraguay declared independence peacefully in **May 1811**, developing early railways and ironworks before the catastrophic **War of the Triple Alliance (1864–1870)** against Brazil, Argentina, and Uruguay decimated its population.',
          keyFigure: 'José Gaspar Rodríguez de Francia & Francisco Solano López',
        },
        {
          period: '1932–Present',
          title: 'Chaco War, Democracy & Bilingual Constitution',
          summary:
            'Paraguay defended the Gran Chaco in the **Chaco War (1932–1935)** with Bolivia. Following the 1989 end of Alfredo Stroessner’s 35-year dictatorship, the **1992 Constitution** recognised both **Spanish and Guaraní** as official languages.',
        },
      ],
      modernNation:
        'Modern Paraguay is a major exporter of **soybeans**, **beef**, **yerba mate**, and **clean hydroelectric power** generated along the Paraná River.',
      recap: [
        'Asunción (1537) became a key colonial hub alongside UNESCO-listed Jesuit–Guaraní missions.',
        'Paraguay achieved independence in May 1811 and endured the devastating 1864–1870 war.',
        'The 1992 Constitution made Spanish and Guaraní co-official nationwide.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Asunción is nicknamed the 'Mother of Cities' because Spanish expeditions set out from here in the 1500s to refound Buenos Aires and Santa Fe.",
        },
        roots: {
          expression: 'curious',
          text: "At the UNESCO Jesuit Missions of Trinidad and Jesús, Guaraní artisans carved Baroque stone angels and played violins crafted from local timber.",
        },
        timeline: {
          expression: 'surprised',
          text: "Paraguay declared independence in May 1811 without firing a single shot—its leaders simply walked into the Spanish governor's house and took over.",
        },
        modern: {
          expression: 'proud',
          text: "Almost 90% of Paraguayans speak Guaraní today, blending it effortlessly with Spanish in everyday conversation called 'Jopará'.",
        },
        recap: {
          expression: 'determined',
          text: "Onward to Chapter 03—let's cross from the dry Gran Chaco into the roaring Paraná waterfalls and Itaipú Dam.",
        },
      },
    },
    country: {
      intro:
        'Split cleanly north-to-south by the **Paraguay River**, the country contrasts two dramatic geographic worlds: the vast arid **Gran Chaco** in the west and the lush **Eastern Region (*Región Oriental*)**.',
      landscapeOverview:
        'West of the Paraguay River, the flat **Gran Chaco** covers 60% of the nation with thorny quebracho forests, palm savannas, and seasonal wetlands, yet holds under 3% of the population. Eastward, rolling green hills, yerba mate groves, and red-earth valleys slope toward the mighty **Paraná River** and **Monday Falls**.',
      climateAndEcosystems:
        'Subtropical to semi-arid climates support giant anteaters, jaguars, marsh deer, and the **Pantanal**’s northern wetlands, while eastern rivers drive massive clean hydropower turbines.',
      features: [
        {
          name: 'Itaipú Dam (Paraná River)',
          category: 'Landmark',
          coords: [-54.5889, -25.4081],
          metric: '14,000 MW binational hydroelectric giant',
          summary: 'Shared with Brazil on the Paraná River, generating roughly 85–90% of Paraguay’s electricity.',
        },
        {
          name: 'Gran Chaco (Defensores del Chaco National Park)',
          category: 'Plain',
          coords: [-60.3, -20.5],
          metric: '~240,000 km² western lowland plain',
          summary: 'Vast semi-arid thorn-forest wilderness sheltering jaguars, peccaries, and giant armadillos.',
        },
        {
          name: 'Jesuit Missions of La Santísima Trinidad & Jesús',
          category: 'Landmark',
          coords: [-55.7022, -27.1319],
          metric: 'UNESCO 17th–18th-century stone missions',
          summary: 'Red-sandstone churches and plazas built by Guaraní artisans and Jesuit missionaries.',
        },
      ],
      majorCities: [
        { name: 'Asunción', role: 'Paraguay River Capital ("Mother of Cities")', coords: [-57.5759, -25.2637] },
        { name: 'Ciudad del Este', role: 'Triple-Frontier & Itaipú Commercial Hub', coords: [-54.6111, -25.5167] },
        { name: 'Encarnación', role: 'Southern Paraná River & Carnival City', coords: [-55.8667, -27.3333] },
      ],
      recap: [
        'The Paraguay River divides the country into the dry western Gran Chaco and lush eastern hills.',
        'The Gran Chaco covers ~60% of Paraguay’s land area yet holds under 3% of its people.',
        'Itaipú Dam on the Paraná River supplies the vast majority of Paraguay’s electricity.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Look at a population map of Paraguay and you'll see almost everyone living east of the Paraguay River, while the western Gran Chaco stays wild.",
        },
        landscape: {
          expression: 'surprised',
          text: "Standing beside Itaipú Dam on the Paraná River is awe-inspiring—one of the largest hydroelectric power stations ever built on Earth.",
        },
        climate: {
          expression: 'curious',
          text: "In hot Paraguayan summers, people carry insulated thermoses of ice-cold 'tereré'—chilled yerba mate infused with refreshing herbs.",
        },
        landmarks: {
          expression: 'happy',
          text: "Near Ciudad del Este, three countries—Paraguay, Brazil, and Argentina—meet where the Iguazú and Paraná rivers join.",
        },
        recap: {
          expression: 'proud',
          text: "Let's finish in Chapter 04 with 100% renewable electricity, Paraguayan harps, and UNESCO tereré.",
        },
      },
    },
    didYouKnow: {
      intro:
        'A country powered almost entirely by river water, a 36-string folk harp, and an icy herbal drink recognised by UNESCO highlight Paraguay.',
      items: [
        {
          category: 'Innovation',
          title: 'Nearly 100% Renewable Hydroelectric Power',
          detail:
            'Thanks to its share of **Itaipú** and **Yacyretá** dams on the Paraná River, Paraguay generates virtually **100% of its electricity from renewable hydropower**—and exports its huge surplus to Brazil and Argentina.',
        },
        {
          category: 'Tradition',
          title: '*Tereré*: UNESCO-Recognised Icy Yerba Mate Ritual',
          detail:
            'Unlike hot *mate* drunk in Argentina and Uruguay, Paraguayans share **tereré**—cold water and crushed medicinal herbs (*pohã ñana*) poured over yerba mate leaves in a *guampa* horn, inscribed by UNESCO in **2020**.',
        },
        {
          category: 'Culture',
          title: 'The 36-String Paraguayan Harp (*Arpa Paraguaya*)',
          detail:
            'Adapted from European harps brought during the Jesuit mission era, the lightweight **Paraguayan harp** features 36 (or 38) nylon strings and a crisp, cascading sound heard across folk festivals.',
        },
      ],
      recap: [
        'Paraguay generates virtually all of its electricity from renewable hydropower.',
        'Tereré—icy yerba mate with herbs—is a UNESCO Intangible Cultural Heritage tradition.',
        'The 36-string Paraguayan harp is a beloved national musical symbol.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Clean river power, icy herbal drinks, and cascading harp music—Chapter 04 shows Paraguay's everyday magic.",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Because Itaipú produces so much electricity, Paraguay uses only a fraction of its share and sells the rest across the border to Brazil.",
        },
        discoveriesB: {
          expression: 'happy',
          text: "And whether you're on a bus in Asunción or under a shade tree in Encarnación, passing around a shared cup of cold tereré is the ultimate gesture of friendship.",
        },
        recap: {
          expression: 'proud',
          text: "Paraguay is stamped in MY ATLAS. Next, we head north to South America's greenest nation—Suriname.",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Two-sided flag, Guaraní voices, and Itaipú river power—Paraguay is stamped in MY ATLAS.",
  },
  sources: [
    { title: 'Paraguay Country Profile, History & Symbols', publisher: 'Encyclopædia Britannica', url: 'https://www.britannica.com/place/Paraguay', year: '2024' },
    { title: 'Jesuit Missions of La Santísima Trinidad de Paraná and Jesús de Tavarangue & Tereré', publisher: 'UNESCO World Heritage & Intangible Heritage', url: 'https://whc.unesco.org', year: '2024' },
    { title: 'Paraguay Energy & Country Overview', publisher: 'World Bank', url: 'https://www.worldbank.org/en/country/paraguay', year: '2024' },
  ],
};
