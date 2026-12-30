import type { CountryExpeditionDossier } from '../../../types/expedition';

export const MONACO_DOSSIER: CountryExpeditionDossier = {
  code: 'mc',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Clinging to steep Mediterranean cliffs along the French Riviera, the Principality of Monaco compresses 700 years of Grimaldi history, marine science, and famous street-circuit racing into just two square kilometres.',
    locationExplanation:
      'An independent city-state enclave on the Côte d’Azur bordered on three landward sides by France and facing the Mediterranean Sea to the south.',
    nationalHighlight:
      'A compact **4:5** red-over-white horizontal bicolour drawn from **Grimaldi** heraldic lozenges, paired with the world’s **second-smallest** sovereign territory and the **Monaco Grand Prix**.',
    krisA1: {
      expression: 'friendly',
      text: 'Bonjour! Welcome to Monaco. Look at the shape of that red-over-white flag—it is almost square at 4:5, much more compact than Indonesia’s wide 2:3 banner.',
    },
    krisA2: {
      expression: 'explaining',
      text: 'Covering only 2.02 square kilometres on the French Riviera, Monaco climbs straight up terraced limestone slopes from Port Hercule.',
    },
    krisA3: {
      expression: 'curious',
      text: 'A 1297 fortress legend, Jacques Cousteau’s cliffside museum, and Formula 1 cars roaring past yachts—let us open Chapter 01!',
    },
  },
  chapters: {
    flag: {
      intro:
        'Adopted on **4 April 1881** under Prince Charles III, Monaco’s horizontal red-over-white bicolour takes its colours from the red-and-white diamond **lozenges** of the ruling **House of Grimaldi**, who have governed Monaco since 1297.',
      adoptedDate: '4 April 1881',
      designerOrOrigin: 'Derived from House of Grimaldi heraldic lozenges (14th century)',
      overview:
        'Two equal horizontal bands—crimson red on top and pure white below—in a distinctive compact **4:5** ratio (with 2:3 also occasionally flown at sea). The Princely State flag places the Grimaldi coat of arms on a white field.',
      symbolsAndColors: [
        {
          name: 'Red Top Band',
          hex: '#CE1126',
          proportionNote: 'Top horizontal half',
          officialMeaning:
            'Derived from the red diamonds of the Grimaldi family shield, representing courage and princely heritage.',
        },
        {
          name: 'White Bottom Band',
          hex: '#FFFFFF',
          proportionNote: 'Bottom horizontal half',
          officialMeaning:
            'Derived from the silver-white diamonds of the Grimaldi arms, symbolising peace and purity.',
        },
      ],
      emblemNote:
        'Notice how **4:5** proportions (1.25 width-to-height) separate Monaco visually from **Indonesia’s** wider **2:3** (1.5) red-over-white flag.',
      evolution: [
        {
          era: '1339–1881',
          title: 'Grimaldi Lozenges & Princely Banner',
          summary:
            'For centuries, ships and forts flew the white banner bearing the red-and-white diamond Grimaldi shield.',
          colors: ['#CE1126', '#FFFFFF'],
          layout: 'emblem',
        },
        {
          era: '1881–Present',
          title: 'Principality of Monaco 4:5 Bicolour',
          summary:
            'Formalised in April 1881 as two clean horizontal bands of red over white in compact 4:5 proportions.',
          colors: ['#CE1126', '#FFFFFF'],
          layout: 'horizontal',
        },
      ],
      recap: [
        'Adopted in 1881, red and white come from the medieval House of Grimaldi’s diamond-patterned shield.',
        'Monaco’s official 4:5 ratio makes the flag noticeably shorter and boxier than Indonesia’s 2:3 flag.',
        'The Grimaldi family has ruled Monaco for more than seven centuries since 1297.',
      ],
      krisCommentary: {
        intro: {
          expression: 'curious',
          text: 'Spot the difference between Monaco and Indonesia: both are red on top and white below, so the secret is in the proportions.',
        },
        anatomy: {
          expression: 'explaining',
          text: 'Monaco’s official 4:5 shape is nearly square—only slightly wider than it is tall—whereas Indonesia stretches out to 2:3.',
        },
        meanings: {
          expression: 'happy',
          text: 'Even though the colours match Indonesia, the two flags have zero historical link: Monaco’s come from medieval Italian-Genoese Grimaldi heraldry.',
        },
        evolution: {
          expression: 'explaining',
          text: 'Whenever you visit the Prince’s Palace on the Rock, you will also see the white state banner carrying the Grimaldi shield supported by two sword-bearing friars.',
        },
        recap: {
          expression: 'determined',
          text: 'Now let us climb the Rock of Monaco in Chapter 02 to hear how the Grimaldis first captured the fortress in 1297.',
        },
      },
    },
    history: {
      intro:
        'Anchored on the limestone headland known as **Le Rocher** (The Rock), Monaco’s story is bound to one of Europe’s longest-reigning dynasties—the **House of Grimaldi**—and a clever transformation from quiet coastal port to global cultural and sporting stage.',
      ancientRoots:
        'Ancient **Ligurians**, **Phoenicians**, and **Greeks** used Monaco’s sheltered cove (calling it *Monoikos*, linked to a temple of Hercules) before Roman legions built coastal roads linking Italy and Gaul.',
      milestones: [
        {
          period: '1297',
          title: 'François Grimaldi Captures the Rock',
          summary:
            'In **January 1297**, Genoese nobleman **François Grimaldi** (*Malizia*) disguised himself as a Franciscan monk to gain entry to the clifftop fortress, seizing it for his family—a feat still commemorated on Monaco’s coat of arms.',
          keyFigure: 'François Grimaldi',
        },
        {
          period: '1861–1911',
          title: 'Franco-Monegasque Treaty, Monte Carlo & Constitution',
          summary:
            'The **1861 treaty** with France confirmed Monaco’s independence while ceding Menton and Roquebrune; **Charles III** soon opened **Monte Carlo**’s casino and rail link, and **Albert I** pioneered oceanography and granted the 1911 constitution.',
        },
        {
          period: '1949–Present',
          title: 'Modern Constitutional Principality & Marine Leadership',
          summary:
            'Under **Prince Rainier III** (who expanded land via sea reclamation and married Grace Kelly) and **Prince Albert II**, Monaco joined the **United Nations in 1993** and championed global ocean conservation.',
        },
      ],
      modernNation:
        'Today Monaco is a high-income sovereign principality powered by finance, luxury tourism, yachting, and environmental research, linked closely with France by customs and the euro.',
      recap: [
        'François Grimaldi seized the Rock of Monaco in 1297, starting over 725 years of dynastic continuity.',
        'The 1861 treaty with France secured independence, followed by Monte Carlo’s rise and oceanography under Albert I.',
        'Monaco joined the United Nations in 1993 and actively backs marine protection.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: 'Seven centuries in one place is extraordinary—very few royal families in the world have held the same rock since 1297.',
        },
        roots: {
          expression: 'curious',
          text: 'That 1297 story of François Grimaldi knocking on the fortress gate dressed as a monk is why two monks with swords stand on Monaco’s coat of arms today.',
        },
        timeline: {
          expression: 'explaining',
          text: 'Prince Albert I—great-great-grandfather of today’s Prince Albert II—led 28 scientific sea expeditions and built the cliffside Oceanographic Museum in 1910.',
        },
        modern: {
          expression: 'happy',
          text: 'Because land is so scarce, Monaco literally grew by reclaiming neighbourhoods like Fontvieille and Portier Cove right out of the Mediterranean.',
        },
        recap: {
          expression: 'determined',
          text: 'Let us explore Chapter 03 to see how two square kilometres fit steep cliffs, marinas, and marine sanctuaries.',
        },
      },
    },
    country: {
      intro:
        'At just **2.02 km²**, Monaco is the **world’s second-smallest** sovereign state (larger only than Vatican City), terraced steeply from the Mediterranean shore up toward the slopes of **Mont Agel**.',
      landscapeOverview:
        'Monaco’s narrow coastal strip rises rapidly up limestone hillsides to its highest point along the **Chemin des Révoires (161 m)** near the French border. Steep urban staircases, public lifts, and tunnels link **Monaco-Ville** (on Le Rocher), **La Condamine** around **Port Hercule**, glamorous **Monte Carlo**, and reclaimed **Fontvieille**.',
      climateAndEcosystems:
        'Mild, sunny Mediterranean weather supports palms, bougainvillea, and exotic cliffside succulents, while offshore waters lie inside the **Pelagos Sanctuary** protecting Mediterranean whales, dolphins, and Posidonia seagrass meadows.',
      features: [
        {
          name: 'Le Rocher (Rock of Monaco) & Prince’s Palace',
          category: 'Landmark',
          coords: [7.4203, 43.7311],
          metric: '62-metre limestone headland overlooking Port Hercule',
          summary: 'Historic fortified promontory housing the 13th-century Grimaldi palace and Old Town alleys.',
        },
        {
          name: 'Chemin des Révoires (Mont Agel Slope)',
          category: 'Mountain',
          coords: [7.4119, 43.7364],
          metric: '161 m (highest point in Monaco)',
          summary: 'Upper hillside footpath marking Monaco’s highest elevation near the border with La Turbie, France.',
        },
        {
          name: 'Port Hercule & Larvotto Marine Reserve',
          category: 'Coast',
          coords: [7.4267, 43.7358],
          metric: 'Deep-water natural harbour & protected seagrass coast',
          summary: 'Monaco’s main sheltered bay flanked by Grand Prix harbourside straights and protected coastal reefs.',
        },
      ],
      majorCities: [
        { name: 'Monaco-Ville (Le Rocher)', role: 'Historic Capital & Princely Seat', coords: [7.4246, 43.7311] },
        { name: 'Monte Carlo', role: 'Northern Quarter, Casino & Grand Prix Hairpin', coords: [7.4272, 43.7397] },
        { name: 'La Condamine', role: 'Port Hercule Harbour District', coords: [7.4189, 43.7347] },
        { name: 'Fontvieille', role: 'Land-Reclaimed Marina & Stadium District', coords: [7.4167, 43.7275] },
      ],
      recap: [
        'At 2.02 km², Monaco is the world’s second-smallest independent country and most densely populated.',
        'Public elevators and escalators help pedestrians climb steep slopes up to 161 m.',
        'Offshore waters form part of the tri-national Pelagos Sanctuary for Mediterranean marine mammals.',
      ],
      krisCommentary: {
        intro: {
          expression: 'surprised',
          text: 'You can walk across the entire country of Monaco in under an hour, yet you climb the equivalent of a 50-storey building.',
        },
        landscape: {
          expression: 'explaining',
          text: 'To help residents get up and down the steep limestone cliffs, Monaco built dozens of free public elevators and escalators tucked inside the rock.',
        },
        climate: {
          expression: 'curious',
          text: 'Just offshore, the seafloor drops steeply, creating deep Mediterranean canyons visited by fin whales and striped dolphins inside the Pelagos Sanctuary.',
        },
        landmarks: {
          expression: 'happy',
          text: 'Stand on the edge of Le Rocher and you can spot both Port Hercule to the east and Fontvieille’s reclaimed marina to the west.',
        },
        recap: {
          expression: 'proud',
          text: 'Ready for Chapter 04? Let us dive into Jacques Cousteau’s museum and the world’s most famous street race.',
        },
      },
    },
    didYouKnow: {
      intro:
        'Precision Formula 1 street racing, Jacques Cousteau’s ocean legacy, and a zero-income-tax microstate economy make Monaco endlessly intriguing.',
      items: [
        {
          category: 'Innovation',
          title: 'The Monaco Grand Prix Street Circuit (Since 1929)',
          detail:
            'Every May, ordinary city streets around **Port Hercule** and **Monte Carlo**—including the tight **Fairmont Hairpin** and harbour tunnel—transform into the tightest, most historic **Formula 1** circuit on the calendar.',
        },
        {
          category: 'Nature',
          title: 'Oceanographic Museum Led for Decades by Jacques Cousteau',
          detail:
            'Rising sheer from the sea cliff of Le Rocher since 1910, Monaco’s **Oceanographic Museum** was directed for over 30 years (1957–1988) by famed underwater explorer **Jacques-Yves Cousteau**.',
        },
        {
          category: 'Geography',
          title: 'World’s Highest Population Density',
          detail:
            'With roughly **38,000–39,000 residents** packed into **2.02 km²**, Monaco has the highest population density of any sovereign country on Earth—nearly 19,000 people per square kilometre.',
        },
      ],
      recap: [
        'Monaco’s public streets have hosted the iconic Monaco Grand Prix since 1929.',
        'Explorer Jacques Cousteau directed Monaco’s cliffside Oceanographic Museum for over three decades.',
        'Monaco ranks first globally in national population density at ~19,000 residents per km².',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: 'From underwater exploration to 290-km/h Formula 1 cars threading through a city tunnel, Monaco punches far above its tiny size.',
        },
        discoveriesA: {
          expression: 'curious',
          text: 'Think about the logistics of the Monaco Grand Prix: crews erect 33 kilometres of safety barriers and grandstands right over everyday roads every spring.',
        },
        discoveriesB: {
          expression: 'happy',
          text: 'And inside the Oceanographic Museum, sharks and Mediterranean reef fish swim in giant tanks perched 85 metres above the real sea.',
        },
        recap: {
          expression: 'proud',
          text: 'Merci! Monaco is stamped in MY ATLAS. Next we sail across the Adriatic to the rugged peaks and fjord-like bay of Montenegro!',
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: '4:5 Grimaldi bicolour, Le Rocher cliffs, and Cousteau’s museum—Monaco is stamped in MY ATLAS!',
  },
  sources: [
    { title: 'Principality of Monaco — Flag, Constitution & History', publisher: 'Prince’s Palace & Government of Monaco', url: 'https://www.gouv.mc', year: '2024' },
    { title: 'Oceanographic Museum of Monaco & Pelagos Sanctuary', publisher: 'Institut Océanographique', url: 'https://www.oceano.org', year: '2024' },
    { title: 'Monaco Area, Population Density & Economic Profile', publisher: 'IMSEE Monaco Statistics / World Bank', url: 'https://www.imsee.mc', year: '2024' },
  ],
};
