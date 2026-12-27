import type { CountryExpeditionDossier } from '../../types/expedition';
import { FIJI_DOSSIER } from './oceania/fj';
import { KIRIBATI_DOSSIER } from './oceania/ki';
import { MARSHALL_ISLANDS_DOSSIER } from './oceania/mh';
import { MICRONESIA_DOSSIER } from './oceania/fm';
import { NAURU_DOSSIER } from './oceania/nr';
import { PALAU_DOSSIER } from './oceania/pw';
import { PAPUA_NEW_GUINEA_DOSSIER } from './oceania/pg';
import { SAMOA_DOSSIER } from './oceania/ws';
import { SOLOMON_ISLANDS_DOSSIER } from './oceania/sb';
import { TONGA_DOSSIER } from './oceania/to';
import { TUVALU_DOSSIER } from './oceania/tv';
import { VANUATU_DOSSIER } from './oceania/vu';

export const OCEANIA_DOSSIERS: Record<string, CountryExpeditionDossier> = {
  au: {
    code: 'au',
    coverageStatus: 'complete',
    chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
    partA: {
      introHook:
        'Uniquely both a sovereign country and an entire continent, Australia blends ancient geological shields, arid red outback basins, and coral-rimmed coastlines home to marsupial wildlife.',
      locationExplanation:
        'Surrounded by the Indian and Pacific Oceans in the Southern Hemisphere, Australia sits south of Indonesia and Papua New Guinea and northwest of New Zealand across the Tasman Sea.',
      nationalHighlight:
        'Why Canberra instead of Sydney or Melbourne? Chosen in 1908 as a fresh inland compromise capital sitting squarely between Australia’s two largest rival cities.',
      krisA1: {
        expression: 'excited',
        text: "Australia! Notice those six white stars beside the Union Jack—five form the Southern Cross constellation overhead down south, while the big seven-pointed Commonwealth Star celebrates the federation!",
      },
      krisA2: {
        expression: 'explaining',
        text: "Look how concentrated Australia's cities are along the green eastern and southern coastlines—while the vast interior Outback sits lightly populated.",
      },
      krisA3: {
        expression: 'happy',
        text: "Sixth-largest country by land area with ~26.6 million residents—and Aboriginal and Torres Strait Islander cultures stretching back more than 65,000 years.",
      },
    },
    chapters: {
      flag: {
        intro:
          'Selected out of more than 32,000 entries in a 1901 public design competition following Australian Federation, the Blue Ensign blends British heritage with Southern Hemisphere astronomy.',
        adoptedDate: '3 September 1901 (current 7-pointed star update 1908; Flag Act 1953)',
        designerOrOrigin: 'Five contest co-winners including 14-year-old Melbourne teenager Ivor Evans and New Zealander William Stevens',
        overview:
          'A royal blue field (1:2 ratio) displaying the Union Flag in the upper-hoist canton, a large seven-pointed white Commonwealth Star beneath it, and five white stars of the Southern Cross constellation (Crux) across the fly.',
        symbolsAndColors: [
          {
            name: 'Seven-Pointed Commonwealth Star',
            hex: '#FFFFFF',
            proportionNote: 'Beneath canton, updated from 6 to 7 points in 1908',
            officialMeaning:
              'Six points signify Australia’s six federated states (New South Wales, Victoria, Queensland, South Australia, Western Australia, Tasmania), while the seventh point represents all federal territories.',
          },
          {
            name: 'Southern Cross Constellation (Crux)',
            hex: '#FFFFFF',
            proportionNote: 'Four 7-pointed stars + one smaller 5-pointed star (Epsilon Crucis)',
            officialMeaning:
              'Depicts the brightest Southern Hemisphere star cross visible nationwide—historic navigation anchor for southern mariners.',
          },
          {
            name: 'Union Jack Canton on Deep Blue',
            hex: '#00008B',
            proportionNote: 'Upper-hoist British Blue Ensign base',
            officialMeaning:
              'Reflects Australia’s constitutional and historical settlement links to the British Crown and Commonwealth.',
          },
        ],
        evolution: [
          {
            era: '1901–1908',
            title: 'Federation Six-Point Star Banner',
            summary: 'Early Commonwealth Star had six points before gaining a seventh point in 1908 for federal territories like Papua and Northern Territory.',
            colors: ['#00008B', '#FFFFFF', '#FF0000'],
            layout: 'canton',
          },
          {
            era: '1908–Present',
            title: 'Modern Seven-Pointed Commonwealth Star Flag',
            summary: 'Confirmed statutorily under the Flags Act 1953 alongside official recognition of the Aboriginal and Torres Strait Islander flags in 1995.',
            colors: ['#00008B', '#FFFFFF', '#FF0000'],
            layout: 'canton',
          },
        ],
        recap: [
          'Chosen from 32,823 public competition submissions in 1901.',
          'The Commonwealth Star gained its seventh point in 1908 to represent federal territories.',
          'The Southern Cross features four seven-pointed stars plus one smaller five-pointed Epsilon Crucis star.',
        ],
        krisCommentary: {
          intro: {
            expression: 'surprised',
            text: "Over thirty-two THOUSAND people mailed designs into Australia's 1901 flag competition—and five entrants submitted almost the exact same Southern Cross concept and split the prize!",
          },
          anatomy: {
            expression: 'curious',
            text: "Count the star points carefully: Epsilon Crucis inside the Southern Cross actually has FIVE points while its four companions have SEVEN—matching real brightness differences in the night sky!",
          },
          meanings: {
            expression: 'explaining',
            text: "Notice too that Australia officially honours the red-black-yellow Aboriginal Flag and Torres Strait Islander Flag alongside the national Blue Ensign.",
          },
          evolution: {
            expression: 'happy',
            text: "Adding that 7th star point in 1908 accounted neatly for federal territories outside the six founding states.",
          },
          recap: {
            expression: 'determined',
            text: "Flag verified! Let's step through Australia's 65,000-year First Nations history and modern Federation.",
          },
        },
      },
      history: {
        intro:
          'Aboriginal and Torres Strait Islander peoples cared for Country across sixty-five millennia before British penal colonies grew into six self-governing colonies that united peacefully in 1901.',
        ancientRoots:
          'Ancestors of Aboriginal Australians crossed Wallacean seas into Sahul at least 65,000 years ago—maintaining the world’s longest continuous living cultures through seasonal fire-stick farming, rock art at Kakadu and Ubirr, and stone eel aquaculture at Budj Bim.',
        milestones: [
          {
            period: '1788–1850s',
            title: 'First Fleet Settlement & Colonial Dispossession',
            summary:
              'Britain established a penal settlement at Sydney Cove in 1788; violent frontier expansion and introduced disease devastated First Nations communities alongside mid-century gold rushes that fuelled Melbourne and Sydney.',
          },
          {
            period: '1901',
            title: 'Federation of the Commonwealth of Australia',
            summary:
              'Six British colonies voted to unite peacefully as a democratic federation on 1 January 1901, followed swiftly by national women’s voting rights and candidacy in 1902.',
          },
          {
            period: '1967 & 1992',
            title: 'Referendum & Native Title Recognition',
            summary:
              'A 90.77% "Yes" referendum in 1967 counted Aboriginal people cleanly in federal censuses, and the High Court’s 1992 Mabo decision overturned legal fiction of terra nullius by recognising Indigenous native title.',
            keyFigure: 'Eddie Koiki Mabo',
          },
          {
            period: '1990s–Present',
            title: 'Asia-Pacific Ties & Modern Society',
            summary:
              'Today a diverse multicultural democracy integrated closely with Asia-Pacific trade, Australia pairs high urban living standards with science, resources, and renewable transitions.',
          },
        ],
        modernNation:
          'A federal parliamentary constitutional monarchy of six states and two major mainland territories, Australia anchors Pacific science, medicine, and biodiversity research.',
        recap: [
          'First Nations stewardship stretches back over 65,000 years across the continent.',
          'Six colonies peacefully federated on 1 January 1901; federal women’s voting followed in 1902.',
          'The 1992 Mabo High Court ruling overturned terra nullius and recognised native title.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "Before any ship arrived from Europe, First Nations communities adapted skillfully to Ice Age coastlines shifting by kilometres over 65,000 years—preserving oral memories of drowned land bridges!",
          },
          roots: {
            expression: 'curious',
            text: "UNESCO-listed Budj Bim in Victoria features 6,600-year-old engineered basalt stone aquaculture channels built by Gunditjmara communities to harvest migratory eels!",
          },
          timeline: {
            expression: 'explaining',
            text: "Notice Eddie Mabo's ten-year legal battle winning native land recognition in 1992—it reshaped modern Australian law forever.",
          },
          modern: {
            expression: 'happy',
            text: "And granting federal voting and candidacy rights to most women in 1902 put Australia among democratic early pioneers globally.",
          },
          recap: {
            expression: 'proud',
            text: "History wrapped! Next let's inspect the Great Barrier Reef, Outback monoliths, and Murray–Darling rivers.",
          },
        },
      },
      country: {
        intro:
          'Geologically ancient and remarkably flat, Australia is the driest inhabited continent—ringed along the east by green Dividing Ranges and the coral labyrinth of the Pacific.',
        landscapeOverview:
          'Broad western plateaus (Western Shield) give way centrally to arid Simpson and Gibson deserts and Lake Eyre’s salty basin, walled cleanly on the east by the Great Dividing Range—where Mount Kosciuszko tops snowfields above Sydney and Melbourne.',
        climateAndEcosystems:
          'Isolated for tens of millions of years since breaking from Gondwana, Australia became Earth’s flagship sanctuary for marsupials (kangaroos, wombats, koalas) and egg-laying monotremes (platypus and echidnas).',
        features: [
          {
            name: 'Great Barrier Reef',
            category: 'Coast',
            coords: [147.7, -18.28],
            metric: '~2,300 km (world’s largest reef)',
            summary: 'Earth’s largest living coral reef structure comprising over 2,900 reefs off Queensland.',
          },
          {
            name: 'Uluru (Ayers Rock)',
            category: 'Landmark',
            coords: [131.0369, -25.3444],
            metric: '348 m rise / ~550 million yrs old',
            summary: 'Sacred arkose sandstone monolith glowing crimson at sunrise/sunset in the Red Centre.',
          },
          {
            name: 'Great Dividing Range & Snowy Mountains',
            category: 'Mountain',
            coords: [148.2633, -36.4559],
            metric: 'Mt Kosciuszko 2,228 m',
            summary: 'Eastern watershed feeding Australia’s vital Murray–Darling agricultural river system.',
          },
        ],
        majorCities: [
          { name: 'Canberra', role: 'Planned Inland Federal Capital', coords: [149.1300, -35.2809] },
          { name: 'Sydney', role: 'Harbour Financial & Cultural City', coords: [151.2093, -33.8688] },
          { name: 'Melbourne', role: 'Port Phillip Arts & Science Hub', coords: [144.9631, -37.8136] },
          { name: 'Perth', role: 'Indian Ocean Western Hub', coords: [115.8605, -31.9505] },
        ],
        recap: [
          'Australia is the flattest and driest inhabited continent on Earth.',
          'The 2,300 km Great Barrier Reef is the largest living coral system on the planet.',
          'Long geographic isolation preserved unique monotremes (platypus, echidna) and diverse marsupials.',
        ],
        krisCommentary: {
          intro: {
            expression: 'explaining',
            text: "Because Australia broke away from Antarctica and Africa millions of years ago without big tectonic collisions afterward, its mountains eroded softly flat while unique pouched animals thrived!",
          },
          landscape: {
            expression: 'surprised',
            text: "Fact check on the Snowy Mountains: in winter the Australian Alps actually receive more total snow surface coverage than Switzerland!",
          },
          climate: {
            expression: 'curious',
            text: "And look at Uluru out in central desert—most of that giant sandstone formation actually dips kilometres deep underground like an iceberg of rock.",
          },
          landmarks: {
            expression: 'happy',
            text: "Perth sits so far across Western Australia that Adelaide—the nearest major Australian city—is still over 2,100 kilometres east!",
          },
          recap: {
            expression: 'determined',
            text: "One more chapter on Australia—egg-laying mammals, Wi-Fi chips, and fence lengths!",
          },
        },
      },
      didYouKnow: {
        intro:
          'Bizarre evolutionary survivors, wireless engineering breakthroughs, and sheer continental scale set Australia apart.',
        items: [
          {
            category: 'Nature',
            title: 'Only Continent with Egg-Laying Mammals',
            detail:
              'Australia and neighbouring New Guinea host the world’s only surviving monotremes—the duck-billed platypus and spiny echidnas—mammals that lay leathery eggs yet nurse hatchlings with milk.',
          },
          {
            category: 'Innovation',
            title: 'CSIRO Scientists & Modern Wi-Fi',
            detail:
              'During the 1990s, Australian radio-astronomy engineer John O’Sullivan and colleagues at CSIRO solved indoor wireless signal multipath distortion—forming core patents embedded inside modern Wi-Fi standards.',
          },
          {
            category: 'Geography',
            title: 'The 5,614 km Dingo Fence',
            detail:
              'Constructed originally in the late 1880s to protect southern sheep flocks, Australia’s Dingo Fence stretches 5,614 kilometres across Queensland and South Australia—ranking among the longest human-built structures.',
          },
          {
            category: 'Nature',
            title: 'Three Times More Kangaroos Than People? Actually ~40–50M',
            detail:
              'Official Australian environmental surveys place wild kangaroo populations around 35–50 million across grassy savannas—roughly double the human population depending on rainfall cycles!',
          },
        ],
        recap: [
          'Platypuses and echidnas are the sole surviving egg-laying mammals (monotremes).',
          'Australian CSIRO radio-astronomy research pioneered key Wi-Fi signal algorithms.',
          'Australia’s wildlife and outback infrastructure span extraordinary distances.',
        ],
        krisCommentary: {
          intro: {
            expression: 'excited',
            text: "Wait until you hear how black-hole radio astronomy accidentally helped invent Wi-Fi inside Sydney!",
          },
          discoveriesA: {
            expression: 'surprised',
            text: "When 19th-century European zoologists first received a preserved platypus specimen in London, they checked for stitches thinking sailors had glued a duck beak onto an otter!",
          },
          discoveriesB: {
            expression: 'happy',
            text: "And solving wireless echoes using radio-telescope math at CSIRO powers laptops and phones worldwide right now.",
          },
          recap: {
            expression: 'proud',
            text: "Ripper job exploring Australia! Confirm below to earn your MY ATLAS stamp.",
          },
        },
      },
    },
    krisCompletion: {
      expression: 'proud',
      text: "Southern Cross stars, Uluru sandstone, and CSIRO Wi-Fi—Australia is stamped in MY ATLAS!",
    },
    sources: [
      { title: 'Australian National Flag Protocols', publisher: 'Department of the Prime Minister and Cabinet', url: 'https://www.pmc.gov.au', year: '2024' },
      { title: 'Great Barrier Reef, Uluru-Kata Tjuta & Budj Bim', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org', year: '2024' },
      { title: 'CSIRO Wi-Fi Invention History & ABS Stats', publisher: 'CSIRO / Australian Bureau of Statistics', url: 'https://www.csiro.au', year: '2023' },
    ],
  },

  nz: {
    code: 'nz',
    coverageStatus: 'complete',
    chapterCoverage: { flag: true, history: true, country: true, didYouKnow: true },
    partA: {
      introHook:
        'Called Aotearoa ("land of the long white cloud") in Te Reo Māori, New Zealand spans two temperate volcanic and glaciated islands surging out of the southwestern Pacific.',
      locationExplanation:
        'Lying roughly 2,000 kilometres southeast of Australia across the Tasman Sea, New Zealand stretches southwest-to-northeast across Te Ika-a-Māui (North Island), Te Waipounamu (South Island), Stewart Island/Rakiura, and outlying oceanic archipelagos.',
      nationalHighlight:
        'In September 1893 New Zealand became the first self-governing country in the world to grant women full national voting rights.',
      krisA1: {
        expression: 'happy',
        text: "New Zealand! Look closely at those four stars on the dark blue fly—they're RED stars edged cleanly in white, unlike Australia's plain white stars!",
      },
      krisA2: {
        expression: 'explaining',
        text: "Trace the Cook Strait separating North Island from South Island—Wellington sits right on that breezy southern harbour facing the strait.",
      },
      krisA3: {
        expression: 'curious',
        text: "Three official languages—English (de facto), Te Reo Māori, and New Zealand Sign Language—reflect deep Pacific and democratic milestones.",
      },
    },
    chapters: {
      flag: {
        intro:
          'Adopted permanently in 1902 from nineteenth-century maritime ensigns, New Zealand’s Blue Ensign spotlights the four bright crimson stars of the Southern Cross.',
        adoptedDate: '24 March 1902 (New Zealand Ensign Act 1901)',
        designerOrOrigin: 'Derived from the 1869 New Zealand Blue Ensign maritime signal designed by Captain Albert Hastings Markham',
        overview:
          'A deep royal blue 1:2 Blue Ensign bearing the British Union Flag in the upper hoist and four five-pointed crimson red stars fimbriated in white representing the Southern Cross.',
        symbolsAndColors: [
          {
            name: 'Four Red Southern Cross Stars (White Edged)',
            hex: '#CC142B',
            proportionNote: 'Alpha, Beta, Gamma, Delta Crucis (omitting fifth small star Epsilon)',
            officialMeaning:
              'Official Ministry for Culture and Heritage guidance identifies the four white-bordered red stars as Crux (the Southern Cross), denoting New Zealand’s geographical location in the South Pacific.',
          },
          {
            name: 'Blue Field & Union Jack Canton',
            hex: '#012169',
            proportionNote: 'Traditional British Blue Ensign base',
            officialMeaning:
              'Signifies New Zealand’s Pacific sea and clear sky environment alongside historical constitutional ties as a Commonwealth realm.',
          },
        ],
        evolution: [
          {
            era: '1834–1840',
            title: 'United Tribes of New Zealand Flag',
            summary: 'Selected by Māori rangatira (chiefs) at Waitangi in 1834 as New Zealand’s first local ship-registration ensign (red St George cross + four stars on blue).',
            colors: ['#012169', '#CC142B', '#FFFFFF'],
            layout: 'canton',
          },
          {
            era: '1902–Present',
            title: 'New Zealand National Blue Ensign',
            summary: 'Made official national flag on land and sea in March 1902 (retained narrowly by voters in a 2016 referendum over the silver fern alternative).',
            colors: ['#012169', '#CC142B', '#FFFFFF'],
            layout: 'canton',
          },
        ],
        recap: [
          'Uses four red five-pointed stars outlined in white rather than Australia’s six/seven-pointed white stars.',
          'Māori rangatira adopted New Zealand’s earliest official vessel flag—the United Tribes Flag—back in 1834.',
          'Citizens voted 56.6% in 2016 to retain the current 1902 flag.',
        ],
        krisCommentary: {
          intro: {
            expression: 'curious',
            text: "Quick trick so you NEVER mix up Australia and New Zealand's flags again: count four RED-centred stars on NZ versus six WHITE stars on Australia!",
          },
          anatomy: {
            expression: 'explaining',
            text: "And remember New Zealand is home to the iconic silver fern sports emblem too—which actually made the final 2016 national flag referendum ballot before voters decided to stick with 1902!",
          },
          meanings: {
            expression: 'happy',
            text: "Adding white borders around bright red stars keeps red clear against deep navy blue.",
          },
          evolution: {
            expression: 'explaining',
            text: "Look back at 1834: Māori chiefs chose the United Tribes banner years before the Treaty of Waitangi so Pacific trading schooners built in Northland wouldn't be impounded at Sydney ports.",
          },
          recap: {
            expression: 'determined',
            text: "Flag clear! Next: Polynesian celestial voyagers, Waitangi 1840, and 1893 voting history.",
          },
        },
      },
      history: {
        intro:
          'Settled relatively recently in human history by fearless Polynesian open-ocean navigators around 1250–1300 CE, Aotearoa pioneered early social legislation and Treaty partnership.',
        ancientRoots:
          'Reading swells, trade winds, and star paths without magnetic compasses, Polynesian explorers in double-hulled waka canoes settled Aotearoa around 1250–1300 CE—establishing thriving Māori iwi communities, terraced pā hill-forts, and intricate wood/jade pounamu carving.',
        milestones: [
          {
            period: '1840',
            title: 'Treaty of Waitangi (Te Tiriti o Waitangi)',
            summary:
              'Signed on 6 February 1840 between British Crown representatives and over 500 Māori chiefs, establishing foundational legal partnership (whose English and Māori texts held lingering translation tensions).',
          },
          {
            period: '1893',
            title: 'First Country Granting Women the Vote',
            summary:
              'Led by Kate Sheppard’s mammoth 32,000-signature petition, New Zealand passed the Electoral Act on 19 September 1893—enabling all adult women (including Māori women) to vote in national elections.',
            keyFigure: 'Kate Sheppard',
          },
          {
            period: '1930s–1975',
            title: 'Welfare Pioneer & Waitangi Tribunal',
            summary:
              'New Zealand created comprehensive social security in 1938 and founded the Waitangi Tribunal in 1975 alongside declaring Te Reo Māori an official language in 1987.',
          },
          {
            period: '1987–Present',
            title: 'Nuclear-Free Legislation & Modern Pacific Democracy',
            summary:
              'Adopted strict nuclear-free policy in 1987, introduced proportional MMP parliament representation, and partnered closely across Polynesia and global science.',
          },
        ],
        modernNation:
          'Today Aotearoa New Zealand pairs sustainable dairy/horticulture exports, clean renewable geothermal and hydro grids (~85%+), and film production with bicultural Treaty stewardship.',
        recap: [
          'Polynesian waka navigators settled New Zealand around 1250–1300 CE—the last large habitable landmass reached by humans.',
          'The 1840 Treaty of Waitangi remains New Zealand’s founding bicultural document.',
          'In 1893 New Zealand became the first self-governing nation granting universal women’s suffrage.',
        ],
        krisCommentary: {
          intro: {
            expression: 'surprised',
            text: "Pause and think about timing: while medieval Gothic cathedrals were rising across France around 1280 CE, Aotearoa was still untouched forest until Polynesian waka sailors sighted its long cloud horizon!",
          },
          roots: {
            expression: 'explaining',
            text: "Navigating thousands of kilometres across the open Pacific reading wave bounce patterns and star horizons is one of humanity's greatest exploration feats.",
          },
          timeline: {
            expression: 'excited',
            text: "And imagine rolling out a 270-metre glued paper petition signed by nearly a quarter of all adult women onto Parliament's floor in 1893—Kate Sheppard made suffragette history!",
          },
          modern: {
            expression: 'happy',
            text: "Making New Zealand Sign Language an official statutory language in 2006 alongside Te Reo Māori shows real civic inclusivity.",
          },
          recap: {
            expression: 'proud',
            text: "History complete! Let's check geothermal springs, fjord glaciers, and kiwi habitats next.",
          },
        },
      },
      country: {
        intro:
          'Perched squarely atop the colliding Australian and Pacific tectonic plates, New Zealand pairs steaming volcanic North Island craters with towering glaciated Southern Alps.',
        landscapeOverview:
          'North Island (Te Ika-a-Māui) centres on volcanic Lake Taupō caldera, active symmetrical Taranaki and Ruapehu cones, and rolling green pastures; South Island (Te Waipounamu) thrusts skyward along the 500 km Southern Alps, carved westward into steep sea fjords like Milford Sound.',
        climateAndEcosystems:
          'Without native terrestrial mammal predators for 80 million years, evolution filled niches with flightless birds—kiwi, kākāpō parrots, takahē—alongside ancient tuatara reptiles and giant kauri trees.',
        features: [
          {
            name: 'Aoraki / Mount Cook & Southern Alps',
            category: 'Mountain',
            coords: [170.1419, -43.5950],
            metric: '3,724 m (NZ’s highest)',
            summary: 'Glacier-draped alpine crown rising swiftly just kilometres from the Tasman coast.',
          },
          {
            name: 'Piopiotahi / Milford Sound (Fiordland)',
            category: 'Coast',
            coords: [167.8974, -44.6414],
            metric: 'UNESCO Te Wahipounamu',
            summary: 'Sheer 1,200 m glacial granite walls plunging directly into deep dark Tasman fjord waters.',
          },
          {
            name: 'Lake Taupō & Tongariro Volcanoes',
            category: 'Lake',
            coords: [175.9, -38.8],
            metric: '616 km² caldera lake',
            summary: 'New Zealand’s largest freshwater lake resting inside the giant volcanic crater of the Taupō supervolcano.',
          },
        ],
        majorCities: [
          { name: 'Wellington', role: 'World’s Southernmost Sovereign Capital', coords: [174.7787, -41.2924] },
          { name: 'Auckland', role: 'Isthmus Harbour Metro (Largest City)', coords: [174.7633, -36.8485] },
          { name: 'Christchurch', role: 'Canterbury Plains Gateway', coords: [172.6362, -43.5321] },
        ],
        recap: [
          'North Island hosts active volcanic calderas and geysers; South Island holds the glaciated Southern Alps.',
          'Wellington (-41.29°S) is the southernmost national capital city in the world.',
          'Tens of millions of years of island isolation nurtured unique flightless birds like the kiwi.',
        ],
        krisCommentary: {
          intro: {
            expression: 'excited',
            text: "Notice a neat symmetric record between two expeditions: Reykjavik holds the world's NORTHERNMOST capital, and Wellington right down here holds the SOUTHERNMOST capital!",
          },
          landscape: {
            expression: 'explaining',
            text: "Look at Auckland too: the entire city sits draped across more than 50 small dormant volcanic cones squeezing a narrow volcanic isthmus between two harbours!",
          },
          climate: {
            expression: 'curious',
            text: "Because wild mammals like foxes or cats never reached New Zealand naturally—aside from two tiny bats—birds literally took over the forest floor and evolved heavy flightless bodies.",
          },
          landmarks: {
            expression: 'happy',
            text: "Milford Sound receives over six metres of rainfall annually, turning every sheer rock wall into cascading temporary waterfalls after rain.",
          },
          recap: {
            expression: 'determined',
            text: "Final stop in New Zealand coming up—oldest living reptile, longest Māori place name, and bird conservation!",
          },
        },
      },
      didYouKnow: {
        intro:
          'Ancient reptiles, astonishing place names, and world-first social legislation finish Aotearoa’s dossier.',
        items: [
          {
            category: 'Culture',
            title: 'World’s Longest One-Word Place Name (85 Letters)',
            detail:
              'A grassy hillside in Hawke’s Bay bears the official Māori name Taumatawhakatangihangakoauauotamateaturipukakapikimaungahoronukupokaiwhenuakitanatahu—recounting a legendary explorer playing flute atop the ridge.',
          },
          {
            category: 'Nature',
            title: 'No Native Snakes Anywhere on Land',
            detail:
              'Like Ireland and Iceland, New Zealand has zero native land snakes; meanwhile, the lizard-like tuatara represents the sole living survivor of an entire ancient reptile order (Rhynchocephalia) from the dinosaur era!',
          },
          {
            category: 'Geography',
            title: 'One-Third Protected Conservation Estate',
            detail:
              'Managed by the Department of Conservation, roughly 30–33% of New Zealand’s entire land area is protected inside national parks and public reserves.',
          },
          {
            category: 'Culture',
            title: 'Clean Dark Sky & Kākāpō Recovery',
            detail:
              'Aoraki Mackenzie forms one of the world’s largest gold-tier International Dark Sky Reserves, while predator-free offshore island sanctuaries carefully rescued the nocturnal flightless kākāpō parrot from under 55 survivors.',
          },
        ],
        recap: [
          'Hawke’s Bay’s 85-letter Māori hill name ranks among Earth’s longest official toponyms.',
          'New Zealand has zero native land snakes and protects the ancient tuatara.',
          'Approximately one-third of all land sits within public conservation areas.',
        ],
        krisCommentary: {
          intro: {
            expression: 'curious',
            text: "Try fitting an 85-letter Māori hill name onto one green road sign—residents in Hawke's Bay actually did!",
          },
          discoveriesA: {
            expression: 'surprised',
            text: "And the tuatara isn't technically a lizard at all—it's the last lonely surviving branch of an entire prehistoric reptile family dating back 220 million years!",
          },
          discoveriesB: {
            expression: 'happy',
            text: "Zero native land snakes plus one-third of the country protected in parks makes hiking in New Zealand unforgettable.",
          },
          recap: {
            expression: 'proud',
            text: "Kia ora! Confirm below to claim your New Zealand passport stamp in MY ATLAS.",
          },
        },
      },
    },
    krisCompletion: {
      expression: 'proud',
      text: "Southernmost capital Wellington, tuatara fossils, and 1893 suffrage—New Zealand is stamped in MY ATLAS!",
    },
    sources: [
      { title: 'Flags & Women’s Suffrage 1893', publisher: 'Ministry for Culture and Heritage (Manatū Taonga)', url: 'https://nzhistory.govt.nz', year: '2024' },
      { title: 'Te Wahipounamu & Tongariro National Park', publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org', year: '2024' },
      { title: 'Stats NZ Tatauranga Aotearoa', publisher: 'New Zealand Government', url: 'https://www.stats.govt.nz', year: '2023' },
    ],
  },
  fj: FIJI_DOSSIER,
  ki: KIRIBATI_DOSSIER,
  mh: MARSHALL_ISLANDS_DOSSIER,
  fm: MICRONESIA_DOSSIER,
  nr: NAURU_DOSSIER,
  pw: PALAU_DOSSIER,
  pg: PAPUA_NEW_GUINEA_DOSSIER,
  ws: SAMOA_DOSSIER,
  sb: SOLOMON_ISLANDS_DOSSIER,
  to: TONGA_DOSSIER,
  tv: TUVALU_DOSSIER,
  vu: VANUATU_DOSSIER,
};
