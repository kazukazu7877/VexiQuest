import type { CountryExpeditionDossier } from '../../../types/expedition';

export const URUGUAY_DOSSIER: CountryExpeditionDossier = {
  code: 'uy',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Sweeping across gentle green grasslands (*pampas*) to meet the wide Río de la Plata and Atlantic beaches, Uruguay is a progressive coastal republic famed for football passion, mate culture, and clean wind energy.',
    locationExplanation:
      'Tucked on South America’s southeastern Atlantic coast between giant neighbours **Brazil** to the north and **Argentina** across the Uruguay River and Río de la Plata.',
    nationalHighlight:
      'Host and winner of the **very first FIFA World Cup (1930)**, pioneer of the nationwide **Plan Ceibal** laptop-per-student programme, and home to the 16-ray golden **Sun of May** (*Sol de Mayo*) flag.',
    krisA1: {
      expression: 'friendly',
      text: "Hola and welcome to Uruguay! You can call me Mr. Kris. Look at that radiant 16-ray golden Sun of May smiling from the white corner of nine crisp stripes.",
    },
    krisA2: {
      expression: 'explaining',
      text: "Find Uruguay right on the southeastern Atlantic coast—tucked neatly between Brazil and Argentina along the wide Río de la Plata estuary.",
    },
    krisA3: {
      expression: 'curious',
      text: "The first FIFA World Cup champions, over 95% renewable electricity, and a laptop for every public schoolchild—ready to explore all four chapters?",
    },
  },
  chapters: {
    flag: {
      intro:
        'Originally adopted on **16 December 1828** with 19 stripes and streamlined on **11 July 1830**, Uruguay’s *Pabellón Nacional* pairs nine alternating white-and-blue stripes with the golden **Sun of May** (*Sol de Mayo*).',
      adoptedDate: '11 July 1830 (initial 19-stripe version 16 December 1828)',
      designerOrOrigin: 'Joaquín Suárez / Constituent Assembly of Uruguay (1828–1830)',
      overview:
        'A **2:3** field of **nine** equal alternating white and blue horizontal stripes (five white, four blue), with a white square canton bearing a golden 16-ray **Sun of May** with a human face.',
      symbolsAndColors: [
        {
          name: 'Nine White & Blue Stripes',
          hex: '#0038A8',
          proportionNote: 'Four blue & five white horizontal stripes',
          officialMeaning:
            'The **nine stripes** represent the **nine original administrative departments** of Uruguay at independence (1828–1830).',
        },
        {
          name: 'White Field & Canton',
          hex: '#FFFFFF',
          proportionNote: 'Five white stripes + upper-hoist canton',
          officialMeaning: 'Symbolises **peace**, **purity**, and coastal clarity.',
        },
        {
          name: 'Sun of May (*Sol de Mayo*)',
          hex: '#FCD116',
          proportionNote: '16 alternating straight and wavy rays in the canton',
          officialMeaning:
            'Honours the **May Revolution of 1810** and the Inca sun god *Inti*—also linking Uruguay visually to neighbour Argentina.',
        },
      ],
      evolution: [
        {
          era: '1815–1820',
          title: 'Flag of Artigas (Blue–White–Blue with Red Diagonal)',
          summary:
            'Independence hero José Gervasio Artigas flew a blue-white-blue banner crossed by a bold red diagonal stripe—still flown as an official Uruguayan patriotic flag today.',
          colors: ['#0038A8', '#FFFFFF', '#D52B1E'],
          layout: 'horizontal',
        },
        {
          era: '1828–1830',
          title: '19-Stripe Provisional Independence Flag',
          summary:
            'Adopted in December 1828 with nine blue and ten white stripes before being simplified to nine total stripes in 1830.',
          colors: ['#FFFFFF', '#0038A8', '#FCD116'],
          layout: 'canton',
        },
        {
          era: '1830–Present',
          title: 'Nine-Stripe *Pabellón Nacional*',
          summary:
            'Standardised on 11 July 1830 with five white and four blue stripes plus the 16-ray Sun of May.',
          colors: ['#FFFFFF', '#0038A8', '#FCD116'],
          layout: 'canton',
        },
      ],
      recap: [
        'Adopted in 1828 and finalised with nine stripes on 11 July 1830.',
        'The nine stripes represent Uruguay’s nine original departments at independence.',
        'The 16-ray golden Sun of May honours the 1810 May Revolution.',
      ],
      krisCommentary: {
        intro: {
          expression: 'curious',
          text: "Count those stripes carefully: five white and four blue—totaling nine for the nine original provinces of 1830 Uruguay.",
        },
        anatomy: {
          expression: 'explaining',
          text: "Look at the Sun of May's 16 rays: eight straight triangles alternate with eight wavy flame-like rays, just like sunlight shimmering on water.",
        },
        meanings: {
          expression: 'happy',
          text: "Uruguay actually flies three official flags side by side at public ceremonies: the Pabellón Nacional, the Flag of Artigas, and the Flag of the Thirty-Three Orientals.",
        },
        evolution: {
          expression: 'surprised',
          text: "In 1828 the very first version squeezed 19 stripes onto the cloth—too busy from a distance, so lawmakers trimmed it cleanly to nine in 1830.",
        },
        recap: {
          expression: 'determined',
          text: "Flag checked. Let's head to Chapter 02—José Gervasio Artigas, 1825 independence, and the 'Switzerland of South America'.",
        },
      },
    },
    history: {
      intro:
        'From Indigenous **Charrúa** hunters on the *Banda Oriental* ("East Bank") to **José Gervasio Artigas’s** independence struggle and early 20th-century social reforms, Uruguay built one of Latin America’s steadiest democracies.',
      ancientRoots:
        'Nomadic **Charrúa**, **Chaná**, and **Guaraní** communities hunted rheas, fished the Uruguay River, and crafted stone *boleadoras* long before Portuguese explorers founded **Colonia del Sacramento** (1680) and Spaniards built **Montevideo** (1724).',
      milestones: [
        {
          period: '1811–1828',
          title: 'Artigas, the Thirty-Three Orientals & Independence',
          summary:
            'National hero **José Gervasio Artigas** championed federal independence from 1811. After Brazilian and Argentine rivalry, the **Thirty-Three Orientals** (*Treinta y Tres*) sparked the **1825** uprising—leading to sovereign independence in **1828** and the first Constitution in **1830**.',
          keyFigure: 'José Gervasio Artigas',
        },
        {
          period: '1903–1930',
          title: 'Batlle’s Social Reforms & "Switzerland of South America"',
          summary:
            'President **José Batlle y Ordóñez** introduced the 8-hour workday, free public university education, women’s suffrage (1927/1932), and secular social welfare—before Montevideo hosted the **1930 World Cup**.',
          keyFigure: 'José Batlle y Ordóñez',
        },
        {
          period: '1973–Present',
          title: 'Democratic Restoration & Clean-Tech Leadership',
          summary:
            'Following a 1973–1985 military dictatorship, Uruguay restored strong constitutional democracy, becoming a global pioneer in **wind-and-solar power** and digital education.',
        },
      ],
      modernNation:
        'Modern Uruguay combines high-quality cattle ranching, forestry, software exports, and coastal tourism at Punta del Este with top regional rankings in democratic stability.',
      recap: [
        'José Gervasio Artigas led the independence movement of the Banda Oriental from 1811.',
        'Uruguay gained sovereign independence in 1828 and adopted its Constitution in 1830.',
        'Early 1900s reforms under José Batlle y Ordóñez created Latin America’s first modern welfare state.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "For centuries, Spain and Portugal fought over Uruguay because it sat on the 'Banda Oriental'—the strategic eastern bank of the Río de la Plata.",
        },
        roots: {
          expression: 'proud',
          text: "Even though Uruguay's national football team is nicknamed 'La Celeste', fans also celebrate 'Garra Charrúa'—honouring the fierce spirit of the Indigenous Charrúa.",
        },
        timeline: {
          expression: 'surprised',
          text: "Way back in 1915, Uruguay became one of the very first countries in the Americas to guarantee an eight-hour workday by law.",
        },
        modern: {
          expression: 'happy',
          text: "Walk down Montevideo's Rambla today and you'll see a famously relaxed, egalitarian society where people debate politics over shared thermoses of mate.",
        },
        recap: {
          expression: 'determined',
          text: "Time for Chapter 03—let's stroll cobblestone Colonia del Sacramento and roll across the emerald pampas.",
        },
      },
    },
    country: {
      intro:
        'Unlike Andean neighbours, Uruguay has **no high mountains or deserts**—just rolling emerald grasslands (*cuchillas*), winding rivers, and **660 kilometres** of sandy Río de la Plata and Atlantic beaches.',
      landscapeOverview:
        'Gentle undulating hills cross the interior—peaking modestly at **Cerro Catedral (514 m)** in the **Sierra Carapé**—framed on the west by the **Uruguay River** and **Río Negro** (dammed into **Rincón del Bonete** reservoir). Along the coast, lagoon-lined beaches stretch from **Colonia** past **Montevideo** to **Punta del Este** and **Cabo Polonio**.',
      climateAndEcosystems:
        'A mild temperate climate with four distinct seasons supports vast natural prairies for grazing cattle and sheep, coastal sea-lion colonies at **Isla de Lobos**, and wetland bird reserves in **Rocha**.',
      features: [
        {
          name: 'Colonia del Sacramento Historic Quarter',
          category: 'Landmark',
          coords: [-57.8442, -34.4714],
          metric: 'UNESCO 1680 Portuguese–Spanish river port',
          summary: 'Cobblestone streets, stone bastions, and lighthouse overlooking the wide Río de la Plata.',
        },
        {
          name: 'Cerro Catedral (Sierra Carapé)',
          category: 'Mountain',
          coords: [-54.6742, -34.3822],
          metric: '514 m (highest point in Uruguay)',
          summary: 'Granite-topped hill rising above the rolling southeastern Maldonado grasslands.',
        },
        {
          name: 'Cabo Polonio & Rocha Coast',
          category: 'Coast',
          coords: [-53.7789, -34.4003],
          metric: 'Shifting coastal dunes & sea-lion islands',
          summary: 'Car-free Atlantic headland of towering sand dunes, lighthouse, and offshore South American sea lions.',
        },
      ],
      majorCities: [
        { name: 'Montevideo', role: 'Río de la Plata Capital & Cultural Port', coords: [-56.1645, -34.9011] },
        { name: 'Salto', role: 'Northern Uruguay River & Thermal-Springs City', coords: [-57.9667, -31.3833] },
        { name: 'Punta del Este', role: 'Atlantic Peninsula Resort & Sculpture Coast', coords: [-54.95, -34.9667] },
      ],
      recap: [
        'Uruguay is a rolling temperate grassland nation with no high mountains—peaking at 514-m Cerro Catedral.',
        'Its 660-km coastline links the Río de la Plata estuary with Atlantic beaches and lagoons.',
        'UNESCO-listed Colonia del Sacramento (1680) preserves Portuguese and Spanish colonial streets.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "If you love wide open skies, Uruguay is pure bliss—its highest 'mountain', Cerro Catedral, is only 514 metres tall.",
        },
        landscape: {
          expression: 'curious',
          text: "In Uruguay, there are roughly three to four cattle for every single person—and grass-fed ranching shapes the countryside.",
        },
        climate: {
          expression: 'happy',
          text: "Out at Cabo Polonio on the Atlantic coast, there are no paved roads in—visitors bounce across giant sand dunes in 4x4 trucks to see sea lions basking on the rocks.",
        },
        landmarks: {
          expression: 'proud',
          text: "And at Fray Bentos on the Uruguay River, a 19th-century meat-packing complex earned UNESCO World Heritage status for feeding millions worldwide.",
        },
        recap: {
          expression: 'happy',
          text: "Let's finish in Chapter 04 with the 1930 World Cup trophy, wind turbines, and Plan Ceibal laptops.",
        },
      },
    },
    didYouKnow: {
      intro:
        'Football history, a green energy revolution, and a pioneering one-laptop-per-student programme celebrate Uruguay.',
      items: [
        {
          category: 'Culture',
          title: 'Host & Champion of the First FIFA World Cup (1930)',
          detail:
            'In **July 1930**, Montevideo’s brand-new **Estadio Centenario** hosted the inaugural **FIFA World Cup**, where Uruguay defeated Argentina 4–2 in the final—earning the right to wear **four stars** above their crest (two Olympics + two World Cups).',
        },
        {
          category: 'Innovation',
          title: 'Plan Ceibal: First Nation with a Laptop for Every Public Student',
          detail:
            'Launched in **2007**, **Plan Ceibal** made Uruguay the first country in the world to provide a free laptop or tablet and internet access to every public primary and secondary student and teacher.',
        },
        {
          category: 'Innovation',
          title: 'Over 95% Renewable Electricity from Wind, Water & Biomass',
          detail:
            'Within just a decade, Uruguay transformed its power grid—combining Atlantic **wind farms**, **hydropower**, and **solar/biomass** to generate **over 95% of its electricity from renewables** in typical years.',
        },
      ],
      recap: [
        'Uruguay hosted and won the very first FIFA World Cup at Estadio Centenario in 1930.',
        'Plan Ceibal (2007) made Uruguay the first nation to give every public student a laptop.',
        'Uruguay generates over 95% of its electricity from renewable wind, hydro, and biomass.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Small population—just 3.4 million people—yet Uruguay punches way above its weight in football and green tech.",
        },
        discoveriesA: {
          expression: 'proud',
          text: "Think about Estadio Centenario in Montevideo: built in just nine months for the 1930 World Cup, FIFA declared it the world's first Historical Monument of World Football.",
        },
        discoveriesB: {
          expression: 'happy',
          text: "And Uruguay's wind turbines spin almost nonstop along the coastal ridges—helping power nearly the entire country cleanly.",
        },
        recap: {
          expression: 'proud',
          text: "Uruguay is stamped in MY ATLAS. Final South American stop: Venezuela, home of Earth's tallest waterfall and eternal lightning.",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Sun of May, 1930 World Cup glory, and Atlantic wind power—Uruguay is stamped in MY ATLAS.",
  },
  sources: [
    { title: 'Uruguay Country Profile, History & Symbols', publisher: 'Encyclopædia Britannica', url: 'https://www.britannica.com/place/Uruguay', year: '2024' },
    { title: 'Colonia del Sacramento & Fray Bentos Industrial Landscape', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org', year: '2024' },
    { title: 'Uruguay Renewable Energy & Plan Ceibal Overview', publisher: 'World Bank', url: 'https://www.worldbank.org/en/country/uruguay', year: '2024' },
  ],
};
