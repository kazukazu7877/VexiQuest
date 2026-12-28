import type { CountryExpeditionDossier } from '../../../types/expedition';

export const UGANDA_DOSSIER: CountryExpeditionDossier = {
  code: 'ug',
  coverageStatus: 'complete',
  chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
  partA: {
    introHook:
      'Bridging lush East African Great Lakes savannas with central equatorial rainforests where the mighty **White Nile** pours northward out of **Lake Victoria**, Uganda shines as the *"Pearl of Africa."*',
    locationExplanation:
      'Straddling the **Equator** in landlocked Eastern Africa, Uganda borders South Sudan to the north, Kenya to the east, Tanzania and Rwanda to the south, and the Democratic Republic of the Congo across western Rift lakes.',
    nationalHighlight:
      'Over half of Earth’s surviving **mountain gorillas** in **Bwindi Impenetrable Forest**, glacial 5,109-metre **Rwenzori peaks**, and thundering **Murchison Falls** highlight Uganda.',
    krisA1: {
      expression: 'friendly',
      text: "Gyebale ko and karibu! Welcome to Uganda! Spot that graceful crested crane raising one foot inside the centre white circle—the Grey Crowned Crane is Uganda's proud national bird!",
    },
    krisA2: {
      expression: 'explaining',
      text: "Zoom right down to **Jinja** on Lake Victoria's northern shore—right there, emerald Victoria waters spill northward over stone drops as the **White Nile** heading clear to Egypt!",
    },
    krisA3: {
      expression: 'curious',
      text: "How did tropical Uganda grow snowy glaciers along the Equator AND become Africa's top gorilla sanctuary? Let's start all four chapters!",
    },
  },
  chapters: {
    flag: {
      intro:
        'Designed by minister and artist **Grace Ibingira** and raised on Independence Day, **9 October 1962**, Uganda’s six black, yellow, and red stripes display the majestic **Grey Crowned Crane** (*Balearica regulorum*) at centre.',
      adoptedDate: '9 October 1962',
      designerOrOrigin: 'Designed by Justice Minister Grace Ibingira & official Independence Committee (1962)',
      overview:
        'Six alternating equal horizontal stripes in 2:3 ratio (black, yellow, red; black, yellow, red), centred with a white disc bearing a full-colour Grey Crowned Crane facing the hoist.',
      symbolsAndColors: [
        {
          name: 'Black Stripes',
          hex: '#000000',
          proportionNote: '1st and 4th horizontal bands',
          officialMeaning:
            'Represents the African people of Uganda.',
        },
        {
          name: 'Yellow Stripes',
          hex: '#FCDC04',
          proportionNote: '2nd and 5th horizontal bands',
          officialMeaning:
            'Symbolises equatorial sunshine, abundant fertility, and optimism.',
        },
        {
          name: 'Red Stripes',
          hex: '#D90000',
          proportionNote: '3rd and 6th horizontal bands',
          officialMeaning:
            'Represents African brotherhood and the shared humanity linking citizens together.',
        },
        {
          name: 'Grey Crowned Crane in White Disc',
          hex: '#FFFFFF',
          proportionNote: 'Central white roundel framing the hoisted national bird',
          officialMeaning:
            'Already an admired Ugandan colonial-era symbol, the Grey Crowned Crane stands with one leg lifted in gentle motion—emblematic of peaceful forward progress and friendly grace.',
        },
      ],
      evolution: [
        {
          era: '1914–1962',
          title: 'Uganda Protectorate Blue Ensign With Crane Badge',
          summary:
            'British rule flew a dark Blue Ensign featuring the golden-crowned crane standing calmly atop lush grassland in the fly roundel.',
          colors: ['#012169', '#FCDC04', '#D90000'],
          layout: 'canton',
        },
        {
          era: '1962 (Short Interim)',
          title: 'Democratic Party Pre-Election Green–Blue–Green Triband',
          summary:
            'Briefly used during late internal self-government before the UPC government adopted Grace Ibingira’s six-stripe national design ahead of October 1962.',
          colors: ['#006600', '#0052A5', '#FFFFFF'],
          layout: 'vertical',
        },
        {
          era: '1962–Present',
          title: 'Republic of Uganda Six-Stripe Crane Flag',
          summary:
            'Raised on Independence Day, 9 October 1962, remaining Uganda’s unchanged banner across republic transitions.',
          colors: ['#000000', '#FCDC04', '#D90000'],
          layout: 'horizontal',
        },
      ],
      recap: [
        'Six repeating horizontal stripes of black, yellow, and red frame a central white disc.',
        'The Grey Crowned Crane lifts one leg smoothly toward the flagpole, signifying steady peaceful movement.',
        'Designed by Grace Ibingira and raised at independence on 9 October 1962.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Look closely at Uganda's **Grey Crowned Crane**: notice how its raised left foot steps gently forward toward the flagpole—designed intentionally to show a calm, peaceful nation moving ahead!",
        },
        anatomy: {
          expression: 'curious',
          text: "Check the colour cadence top to bottom: black, yellow, red—and then **exact repeat** black, yellow, red! Every hue holds matching balance!",
        },
        meanings: {
          expression: 'happy',
          text: "Unlike eagles or lions on many shields, choosing a graceful wetland dancing bird—famous across rural marshes for mating leaps—makes Uganda's emblem stand straight out!",
        },
        evolution: {
          expression: 'explaining',
          text: "Did you notice Uganda kept the beloved crowned crane across colonial protectorate badges right into independence in 1962—simply swapping away the colonial canton!",
        },
        recap: {
          expression: 'determined',
          text: "Next stop Chapter 02—Buganda and Bunyoro-Kitara kingdoms, Nile explorers at Jinja, and modern Kampala!",
        },
      },
    },
    history: {
      intro:
        'Rooted in wealthy Great Lakes kingdoms including **Bunyoro-Kitara**, **Buganda**, **Ankole**, and **Tooro**, Uganda drew Victorian European expeditions chasing Nile headwaters before British protectorate governance and **1962** independence.',
      ancientRoots:
        'Around Lake Victoria and Lake Albert, centralized kingdoms like **Buganda** (*Kabaka* monarchs along Kampala’s royal barkcloth **Kasubi Tombs**) and ancient **Bunyoro-Kitara** maintained extensive road networks, iron forging, banana cultivation, and fleet-footed royal drum heralds.',
      milestones: [
        {
          period: '1862–1900',
          title: 'Source of the White Nile & Protectorate Treaties',
          summary:
            'After British explorer **John Hanning Speke** verified **Lake Victoria’s Jinja outlet** as the White Nile source (**1862**) guided by local East African hosts, Britain established the **Uganda Protectorate (1894)** under the 1900 Buganda Agreement.',
          keyFigure: 'Kabaka Mwanga II & King Kabalega of Bunyoro',
        },
        {
          period: '1962–1986',
          title: 'Independence & Post-Colonial Turmoil',
          summary:
            'Uganda attained independence on **9 October 1962** with **Kabaka Edward Mutesa II** and Prime Minister **Milton Obote**; severe constitutional fractures climaxed in **Idi Amin’s** brutal 1971–1979 dictatorship before civil war ended in **1986**.',
        },
        {
          period: '1986–Present',
          title: 'Rebuilding Infrastructure, Education & Regional Hub',
          summary:
            'Restoring stability after 1986, Uganda rebuilt universal primary schooling, Kampala’s historic **Makerere University**, coffee and horticultural exports, and compassionate East African refugee hosting policies.',
        },
      ],
      modernNation:
        'Ranked consistently among Africa’s top coffee exporters and welcoming **over 1.5 million refugees** with farm plots and school access, Uganda links East Africa with DRC and South Sudan commerce.',
      recap: [
        'Pre-colonial kingdoms including Buganda and Bunyoro-Kitara created thriving lake-region road and court systems.',
        'Independent since 9 October 1962, Uganda overcame severe 1970s–1980s crises to expand schools and agriculture.',
        'Buganda’s royal Kasubi Tombs preserve sacred barkcloth-and-thatch heritage near Kampala.',
      ],
      krisCommentary: {
        intro: {
          expression: 'explaining',
          text: "Why is Buganda spelled with a **B** while the whole country starts with **U**? In Bantu Luganda grammar, **Bu-** prefixes a land (*Buganda*), **Ba-** names its people (*Baganda*), and Swahili coast guides popularized **U-ganda**!",
        },
        roots: {
          expression: 'curious',
          text: "At **Kasubi Tombs** overlooking Kampala, colossal royal dome structures built tightly from bundled reeds, palms, and fragrant beaten **barkcloth** hold UNESCO status!",
        },
        timeline: {
          expression: 'surprised',
          text: "Wait until you check Ugandan traditional **barkcloth** (*Olubugo*)—stripped carefully without killing the *Mutuba* fig tree, beaten soft with grooved wooden mallets into rich terracotta fabric!",
        },
        modern: {
          expression: 'happy',
          text: "Kampala's **Makerere University** (founded 1922) educated generations of East African writers, physicians, and statesmen!",
        },
        recap: {
          expression: 'determined',
          text: "Grab trekking boots for Chapter 03—icy 5,109-metre Rwenzori ridges, Murchison gorge spray, and mist-hung Bwindi gorillas!",
        },
      },
    },
    country: {
      intro:
        'Perched on a lush **1,100-metre plateau** sandwiched cleanly between both arms of the **East African Rift**, Uganda sparkles with **Lake Victoria**, volcanic cones on **Mount Elgon**, equatorial **Rwenzori** icefields, and emerald tea valleys.',
      landscapeOverview:
        'Southern shores embrace massive freshwater **Lake Victoria** before spilling northward past **Jinja**, winding calmly into papyrus **Lake Kyoga**, then exploding through a tiny **7-metre rock cleft** at **Murchison Falls** down toward **Lake Albert**; westward, mist-covered **Rwenzori** peaks soar up to **Margherita Peak (5,109 m)** above bamboo forests in **Bwindi**.',
      climateAndEcosystems:
        'Rich bimodal rains turn Uganda’s hills green nearly year-round—sustaining **Uganda kobs**, **tree-climbing Ishasha lions**, noisy flocks of **shoebill storks**, and over **half the world’s remaining mountain gorillas** inside **Bwindi** and **Mgahinga**.',
      features: [
        {
          name: 'Bwindi Impenetrable National Park',
          category: 'National Park',
          coords: [29.68, -1.04],
          metric: 'UNESCO ~321 km² ancient rainforest · >450 mountain gorillas',
          summary: 'Steep bamboo-and-hardwood mountain ridges sheltering roughly half of Earth’s mountain gorillas.',
        },
        {
          name: 'Murchison Falls (Nile Canyon)',
          category: 'River',
          coords: [31.685, 2.277],
          metric: '43-m cascade squeezing entire Victoria Nile through 7-m rock cleft',
          summary: 'Deafening geological bottleneck sending the whole upper White Nile roaring down into Lake Albert rift.',
        },
        {
          name: 'Mount Stanley / Margherita Peak (Rwenzori)',
          category: 'Mountain',
          coords: [29.872, 0.386],
          metric: '5,109 m (highest point in Uganda & third-highest in Africa)',
          summary: 'UNESCO "Mountains of the Moon" block-fault range bearing rare giant lobelias and equatorial glaciers.',
        },
      ],
      majorCities: [
        { name: 'Kampala', role: 'Lakefront National Capital', coords: [32.5825, 0.3476] },
        { name: 'Entebbe', role: 'Lake Victoria Peninsula Aviation & Botanical City', coords: [32.4637, 0.0512] },
        { name: 'Jinja', role: 'Eastern Source of the White Nile Hub', coords: [33.2041, 0.4244] },
        { name: 'Gulu', role: 'Northern Cultural & Agricultural Centre', coords: [32.2990, 2.7724] },
      ],
      recap: [
        'Africa’s largest lake—Lake Victoria—feeds the White Nile starting at Jinja in southern Uganda.',
        'Bwindi Impenetrable Forest shelters roughly half of Earth’s wild mountain gorillas.',
        'Rwenzori’s Margherita Peak (5,109 m) carries snow and icefields directly beside the Equator.',
      ],
      krisCommentary: {
        intro: {
          expression: 'surprised',
          text: "Look at the power squeezed into **Murchison Falls**: the entire colossal White Nile pours cleanly through a slit in dark rock narrower than a single school classroom (**7 metres wide**)! ",
        },
        landscape: {
          expression: 'curious',
          text: "Climb above 3,800 metres in **Rwenzori Mountains National Park**—you'll wander past giant 4-metre-tall flowering *lobelias* and mossy tree heathers looking straight out of a storybook!",
        },
        climate: {
          expression: 'explaining',
          text: "Even though the Equator runs straight through central Uganda near Kayabwe and Entebbe, plateau height holds sunny afternoons softly around 25–28 °C!",
        },
        landmarks: {
          expression: 'happy',
          text: "Out in **Queen Elizabeth National Park's Ishasha sector**, whole lion prides famously lounge lazily stretched across wide fig-tree limbs watching herds below!",
        },
        recap: {
          expression: 'determined',
          text: "Discover barkcloth UNESCO tailoring, giant-beaked shoebills, and tree-climbing lions in Chapter 04!",
        },
      },
    },
    didYouKnow: {
      intro:
        'Unlikely tree-climbing lions, ancient tree-bark tailoring without cutting down trees, and prehistorically giant-billed shoebill storks celebrate Uganda.',
      items: [
        {
          category: 'Nature',
          title: 'Ishasha Prides in Uganda Are Famous for Lounging High in Fig Trees',
          detail:
            'While lions rarely climb routinely elsewhere, prides inside southern **Queen Elizabeth National Park’s Ishasha** grasslands climb gracefully onto gnarled **sycamore fig branches** daily to catch cool lake breezes and spot Uganda kob herds while escaping biting ground flies.',
        },
        {
          category: 'Culture',
          title: 'Traditional *Lubugo* Barkcloth Is Harvested Sustainably Without Felling Trees',
          detail:
            'Inscribed on UNESCO’s Intangible Heritage list, **Baganda** artisans peel outer bark gently from the *Mutuba* fig tree (*Ficus natalensis*), wrapping the trunk neatly in **fresh banana leaves** so the living bark heals and grows back for next year’s harvest.',
        },
        {
          category: 'Nature',
          title: 'Uganda’s Papyrus Swamps Shelter Dinosaur-Like *Shoebill* Storks',
          detail:
            'Standing over **1.2 metres tall** with a massive clog-shaped 20-cm beak designed to ambush lungfish, rare slate-grey **shoebills** (*Balaeniceps rex*) thrive around calm papyrus lagoons like **Mabamba Bay** minutes from Entebbe.',
        },
      ],
      recap: [
        'Ishasha prides in Queen Elizabeth National Park famously nap high in sycamore fig trees.',
        'UNESCO-listed Buganda barkcloth heals cleanly back onto living Mutuba fig trunks wrapped in banana leaves.',
        'Mabamba’s papyrus swamps preserve prime habitat for rare prehistoric-looking shoebill storks.',
      ],
      krisCommentary: {
        intro: {
          expression: 'excited',
          text: "Tree-napping lion prides, self-healing bark clothes, and metre-tall storks straight out of ancient lagoons—Chapter 04 shines!",
        },
        discoveriesA: {
          expression: 'surprised',
          text: "Look up cautiously under giant Ishasha fig canopies—seeing ten heavy tawny lions draped cleanly along shaded tree limbs looks unbelievable!",
        },
        discoveriesB: {
          expression: 'happy',
          text: "In **Mabamba Swamp**, glide silently through papyrus reeds at dawn in a wooden dugout to spot a majestic **shoebill** standing frozen like a feathered statue!",
        },
        recap: {
          expression: 'proud',
          text: "Webale nnyo! Uganda is stamped in MY ATLAS! Ready to travel south to thundering Victoria Falls in Zambia?",
        },
      },
    },
  },
  krisCompletion: {
    expression: 'proud',
    text: "Crowned cranes, Bwindi mountain gorillas, and Source of the White Nile—Uganda is stamped in MY ATLAS!",
  },
  sources: [
    { title: 'Bwindi Impenetrable & Rwenzori Mountains National Parks + Barkcloth', publisher: 'UNESCO World Heritage Centre & ICH', url: 'https://whc.unesco.org/en/statesparties/ug', year: '2024' },
    { title: 'Flag & National Symbols of the Republic of Uganda', publisher: 'Government of Uganda / Uganda Wildlife Authority', url: 'https://wildlife.go.ug', year: '2024' },
    { title: 'Uganda Economic & Demographic Data', publisher: 'World Bank / UBOS', url: 'https://www.worldbank.org/en/country/uganda', year: '2023' },
  ],
};
