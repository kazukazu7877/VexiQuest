import type { CountryExpeditionDossier } from '../../../types/expedition';

export const ANDORRA_DOSSIER: CountryExpeditionDossier = {
  code: 'ad',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Tucked high in the eastern Pyrenees between France and Spain, Andorra is a mountain microstate of glacial valleys, Romanesque stone chapels, and Europe’s highest capital city.',
    locationExplanation:
      'Landlocked across 468 square kilometres of steep Pyrenean valleys, Andorra borders only France to the north and Spain to the south.',
    nationalHighlight:
      'Governed since **1278** by a unique **Co-Principality** shared between the Bishop of Urgell in Catalonia and the President of France, Andorra is the only sovereign nation whose sole official language is **Catalan**.',
    krisA1: {
      expression: 'friendly',
      text: 'Bon dia! Welcome to Andorra. Look at that blue, yellow, and red tricolour—it blends colours from both neighbours, France and Spain, around a centuries-old mountain coat of arms.',
    },
    krisA2: {
      expression: 'explaining',
      text: 'Andorra la Vella sits at 1,023 metres above sea level, making it Europe’s highest capital, ringed by peaks climbing nearly 3,000 metres.',
    },
    krisA3: {
      expression: 'curious',
      text: 'A 1278 feudal treaty still in effect today, Romanesque bell towers, and duty-free ski slopes—let’s explore all four chapters.',
    },
  },
  chapters: {
    flag: {
      intro:
        'Adopted in **1866** and formally standardized in **1993** upon Andorra’s modern constitution, the 7:10 vertical tricolour pairs French blue and red with Spanish-Catalan yellow and red, centred with the national coat of arms.',
      adoptedDate: '1866 (standardized 1993 constitutional law)',
      designerOrOrigin: 'Traditional 19th-century Pyrenean tricolour; coat of arms finalized 1993',
      overview:
        'Three vertical bands (`7:10` ratio)—royal blue at the hoist, slightly wider yellow in the centre (`8:9:8` band widths), and red at the fly—bearing the quartered coat of arms with the Latin motto *Virtus Unita Fortior* ("United Virtue Is Stronger").',
      symbolsAndColors: [
        {
          name: 'Royal Blue',
          hex: '#0018A8',
          proportionNote: 'Left vertical band',
          officialMeaning:
            'Represents Andorra’s historic ties to France and the County of Foix, one of the two traditional co-princes.',
        },
        {
          name: 'Pyrenean Yellow',
          hex: '#FEDF00',
          proportionNote: 'Slightly wider centre band',
          officialMeaning:
            'Reflects shared heraldic gold of Catalonia and Spain, framing the quartered coat of arms.',
        },
        {
          name: 'Crimson Red',
          hex: '#D0103A',
          proportionNote: 'Right vertical band',
          officialMeaning:
            'Appears in both French and Spanish-Catalan traditions, uniting Andorra’s two protective neighbours.',
        },
      ],
      emblemNote:
        'The centred shield combines four quarters: the mitre and crozier of the Bishop of Urgell, three red pales of Foix, four red pales of Catalonia, and two cows of Béarn.',
      evolution: [
        {
          era: '1806–1866',
          title: 'Early Yellow–Red Pyrenean Banner',
          summary:
            'Local communities flew a simple two-colour yellow and red flag inspired by Catalan and Foix heraldry.',
          colors: ['#FEDF00', '#D0103A'],
          layout: 'vertical',
        },
        {
          era: '1866–1993',
          title: 'Three-Stripe Co-Principality Tricolour',
          summary:
            'Blue was added in 1866 to reflect French protection alongside Catalan-Spanish gold and red, sometimes flown with a crown or simple shield.',
          colors: ['#0018A8', '#FEDF00', '#D0103A'],
          layout: 'vertical',
        },
        {
          era: '1993–Present',
          title: 'Constitutional Flag of Andorra',
          summary:
            'The 1993 Constitution standardized the 7:10 proportions, 8:9:8 stripe widths, and detailed coat of arms.',
          colors: ['#0018A8', '#FEDF00', '#D0103A'],
          layout: 'vertical',
        },
      ],
      recap: [
        'Combines French blue-red and Catalan-Spanish yellow-red in a 7:10 vertical tricolour.',
        'The centred coat of arms honours both the Bishop of Urgell and historic French counts of Foix.',
        'Carries the Latin motto *Virtus Unita Fortior* ("United Virtue Is Stronger").',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: 'At first glance you might mistake Andorra’s vertical blue, yellow, and red stripes for Romania or Chad—until you spot the quartered shield right in the middle.',
        },
        anatomy: {
          expression: 'curious',
          text: 'Look closely at the stripe widths: the yellow centre stripe is actually slightly wider (9 units versus 8 each for blue and red) so the coat of arms breathes cleanly.',
        },
        meanings: {
          expression: 'happy',
          text: 'Even the tiny cows in the bottom-right quarter of the shield have a story—they come from the medieval Coat of Arms of Béarn in southern France.',
        },
        evolution: {
          expression: 'explaining',
          text: 'Before 1866, Andorra’s valleys mostly flew plain yellow and red; adding blue created a diplomatic balance between Paris and Madrid.',
        },
        recap: {
          expression: 'determined',
          text: 'Next up is Chapter 02—let’s see how a 1278 medieval agreement turned into a modern parliamentary democracy.',
        },
      },
    },
    history: {
      intro:
        'Legend credits **Charlemagne** with granting Andorra’s mountain folk a charter for resisting Moorish forces, while documented history begins with the **1278 Paréage**—a peace treaty that created Europe’s most enduring co-principality.',
      ancientRoots:
        'Pre-Roman **Andosini** mountain tribes inhabited the Valira river valleys long before Roman roads skirted the Pyrenees; by the 9th century, Frankish rulers placed the valleys under the protection of the Bishops of Urgell.',
      milestones: [
        {
          period: '1278',
          title: 'The Paréage Co-Principality Treaty',
          summary:
            'After decades of dispute, the **Bishop of Urgell** and the French **Count of Foix** signed the *Paréage*, agreeing to share sovereignty jointly—a role later inherited by the **President of France**.',
          keyFigure: 'Pere d’Urtx (Bishop of Urgell) & Roger-Bernard III of Foix',
        },
        {
          period: '1419',
          title: 'Creation of the Consell de la Terra',
          summary:
            'Andorran parishes established the *Consell de la Terra* (forerunner of today’s **Consell General**), one of Europe’s oldest continuously functioning parliamentary bodies.',
        },
        {
          period: '1993–Present',
          title: 'First Written Constitution & UN Membership',
          summary:
            'In **1993**, Andorrans approved their first democratic constitution, establishing parliamentary sovereignty while keeping the two Co-Princes as ceremonial heads of state and joining the **United Nations**.',
        },
      ],
      modernNation:
        'Today Andorra thrives on winter ski tourism, duty-free retail, banking reforms, and high-altitude outdoor sports while maintaining a customs union with the European Union.',
      recap: [
        'The 1278 Paréage created shared sovereignty between the Bishop of Urgell and French rulers.',
        'Andorra’s parliament traces its roots to the 1419 Consell de la Terra.',
        'The 1993 Constitution modernized Andorra into a sovereign parliamentary democracy.',
      ],
      krisCommentary: {
        intro: {
          expression: 'surprised',
          text: 'Imagine a country where the President of France is automatically one of two heads of state—and that arrangement has lasted since 1278!',
        },
        roots: {
          expression: 'explaining',
          text: 'High, snow-blocked Pyrenean passes kept Andorra sheltered from many European wars, helping medieval parish traditions survive intact.',
        },
        timeline: {
          expression: 'curious',
          text: 'For centuries, Andorra paid a symbolic annual tribute (*quèstia*) of hams, cheeses, and capons to its co-princes—later replaced by a tiny ceremonial sum.',
        },
        modern: {
          expression: 'happy',
          text: 'Until 1993, Andorra didn’t even have a written constitution; that year’s vote brought full UN membership and modern courts.',
        },
        recap: {
          expression: 'determined',
          text: 'Let’s lace up our hiking boots for Chapter 03—Coma Pedrosa, glacial lakes, and UNESCO’s Madriu-Perafita-Claror valley.',
        },
      },
    },
    country: {
      intro:
        'Carved by Ice Age glaciers into a steep Y-shaped network of valleys along the **Gran Valira** river, Andorra sits entirely within the high **Pyrenees** with an average elevation near **1,996 metres**.',
      landscapeOverview:
        'Granite and schist ridges tower above **2,500 metres**, culminating at **Coma Pedrosa (2,942 m)** in the northwest. In the southeast, the **Vall del Madriu-Perafita-Claror** preserves untouched glacial cirques, stone shepherd huts (*bordes*), and historic iron-forging trails.',
      climateAndEcosystems:
        'An alpine-Mediterranean mountain climate brings crisp, snowy winters ideal for skiing and sunny, cool summers supporting pine forests, Pyrenean chamois (*isards*), and golden eagles.',
      features: [
        {
          name: 'Coma Pedrosa',
          category: 'Mountain',
          coords: [1.4436, 42.5919],
          metric: '2,942 m (highest peak in Andorra)',
          summary: 'Pyramid-shaped granite summit rising above Arinsal’s glacial tarns and pine slopes.',
        },
        {
          name: 'Vall del Madriu-Perafita-Claror',
          category: 'National Park',
          coords: [1.6114, 42.4889],
          metric: 'UNESCO Cultural Landscape (nearly 10% of Andorra)',
          summary: 'Roadless glacial valley preserving 700 years of high-mountain pastoral terraces and stone huts.',
        },
        {
          name: 'Estanys de Tristaina',
          category: 'Lake',
          coords: [1.4914, 42.6431],
          metric: 'Three linked glacial cirque lakes (~2,300 m)',
          summary: 'Cobalt-blue alpine lakes nestled beneath northern border peaks near Ordino.',
        },
      ],
      majorCities: [
        { name: 'Andorra la Vella', role: 'Capital & Europe’s Highest Capital (1,023 m)', coords: [1.5218, 42.5063] },
        { name: 'Escaldes-Engordany', role: 'Thermal Spa & Commercial Centre', coords: [1.5388, 42.5088] },
        { name: 'Encamp', role: 'Grandvalira Ski & Heritage Parish', coords: [1.5801, 42.5361] },
        { name: 'Ordino', role: 'Northern Alpine Village & Biosphere Hub', coords: [1.5332, 42.5562] },
      ],
      recap: [
        'Entirely mountainous in the eastern Pyrenees, peaking at 2,942 m Coma Pedrosa.',
        'Andorra la Vella (1,023 m) is the highest capital city in Europe.',
        'UNESCO’s roadless Vall del Madriu-Perafita-Claror covers nearly 10% of the country.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: 'Every river in Andorra eventually funnels down through the Gran Valira toward Spain—there isn’t a single flat coastal plain anywhere in the country.',
        },
        landscape: {
          expression: 'happy',
          text: 'Because Vall del Madriu-Perafita-Claror has no paved roads, hikers still walk the exact cobblestone paths shepherds used centuries ago.',
        },
        climate: {
          expression: 'curious',
          text: 'Dry winter sunshine paired with heavy Pyrenees snowfall turned quiet farming parishes into one of Europe’s largest ski areas.',
        },
        landmarks: {
          expression: 'surprised',
          text: 'Even hot thermal springs bubble up right under Escaldes-Engordany, feeding giant glass-domed spas surrounded by snowy peaks.',
        },
        recap: {
          expression: 'proud',
          text: 'Ready for Chapter 04? Let’s check out Andorra’s Romanesque stone churches, Catalan heritage, and duty-free ski culture.',
        },
      },
    },
    didYouKnow: {
      intro:
        'A nation without an airport or railway, over forty Romanesque stone churches, and Catalan as the sole official language give Andorra an unmistakable identity.',
      items: [
        {
          category: 'Culture',
          title: 'The Only Sovereign Nation with Catalan as Sole Official Language',
          detail:
            'While Catalan is widely spoken across Catalonia, Valencia, and the Balearic Islands in Spain, **Andorra** is the only independent state in the world where **Catalan** serves as the sole official national language.',
        },
        {
          category: 'Architecture',
          title: 'Pre-Romanesque & Romanesque Stone Churches Everywhere',
          detail:
            'More than **40** medieval stone churches and chapels—such as **Sant Joan de Caselles** and **Santa Coloma** with its rare cylindrical bell tower—dot Andorra’s parishes, built with local slate and granite between the 9th and 12th centuries.',
        },
        {
          category: 'Geography',
          title: 'No Airport, No Railway, Yet Millions of Visitors',
          detail:
            'Andorra has **no commercial airport** and **no train stations** inside its borders; travellers arrive by mountain highway from Barcelona or Toulouse to enjoy duty-free shopping and over 300 kilometres of ski pistes.',
        },
      ],
      recap: [
        'Andorra is the only country where Catalan is the sole official language.',
        'Over 40 medieval Romanesque stone churches survive across its seven parishes.',
        'Despite having no airport or railway, Andorra welcomes millions of skiers and shoppers yearly.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: 'How does a tiny country with zero airports and zero train tracks welcome several million tourists every year? Winding Pyrenean mountain roads!',
        },
        discoveriesA: {
          expression: 'curious',
          text: 'Look at Santa Coloma’s 12th-century church tower—unlike most square Pyrenean bell towers, hers is completely round like an old stone watchtower.',
        },
        discoveriesB: {
          expression: 'friendly',
          text: 'And because Andorra sits outside the EU customs territory for VAT, shoppers from France and Spain have driven up the mountain passes for decades.',
        },
        recap: {
          expression: 'proud',
          text: 'Gràcies! Andorra is stamped in MY ATLAS. Next stop: Europe’s vast bison forests in Belarus!',
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: '1278 Co-Principality, Coma Pedrosa peaks, and Romanesque bell towers—Andorra is stamped in MY ATLAS!',
  },
  sources: [
    { title: 'Madriu-Perafita-Claror Valley', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org', year: '2024' },
    { title: 'Andorra History, Co-Principality & Geography', publisher: 'Encyclopaedia Britannica', url: 'https://www.britannica.com/place/Andorra', year: '2024' },
    { title: 'Consell General & Institutional History of Andorra', publisher: 'Consell General d’Andorra', url: 'https://www.consellgeneral.ad', year: '2024' },
  ],
};
