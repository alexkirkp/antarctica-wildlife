/* Ushuaia & Tierra del Fuego Wildlife Field Guide — Complete Offline Species Dataset */

window.USHUAIA_CATEGORIES = {
  'ushuaia-birds': {
    id: 'ushuaia-birds',
    label: 'Birds',
    icon: '🦅',
    filters: [
      { id: 'all', label: 'All (21)' },
      { id: 'spotted', label: '✓ Spotted' },
      { id: 'raptor', label: 'Raptors' },
      { id: 'forest', label: 'Lenga Forest' },
      { id: 'beagle-channel', label: 'Beagle Channel' },
      { id: 'national-park', label: 'National Park' }
    ]
  },
  'ushuaia-mammals': {
    id: 'ushuaia-mammals',
    label: 'Mammals',
    icon: '🦊',
    filters: [
      { id: 'all', label: 'All (5)' },
      { id: 'spotted', label: '✓ Spotted' },
      { id: 'national-park', label: 'National Park' },
      { id: 'waterways', label: 'Streams & Coast' }
    ]
  },
  'ushuaia-penguins': {
    id: 'ushuaia-penguins',
    label: 'Penguins',
    icon: '🐧',
    filters: [
      { id: 'all', label: 'All (3)' },
      { id: 'spotted', label: '✓ Spotted' },
      { id: 'isla-martillo', label: 'Isla Martillo' },
      { id: 'orange-yellow', label: 'Orange / Yellow' }
    ]
  },
  'ushuaia-marine': {
    id: 'ushuaia-marine',
    label: 'Marine',
    icon: '🦭',
    filters: [
      { id: 'all', label: 'All (6)' },
      { id: 'spotted', label: '✓ Spotted' },
      { id: 'beagle-channel', label: 'Beagle Channel' },
      { id: 'dolphins', label: 'Dolphins' },
      { id: 'whales', label: 'Whales' },
      { id: 'seals', label: 'Seals & Sea Lions' }
    ]
  }
};

window.USHUAIA_SPECIES = [
  /* ===================== USHUAIA BIRDS ===================== */
  {
    id: 'andean-condor',
    name: 'Andean Condor',
    scientific: 'Vultur gryphus',
    category: 'ushuaia-birds',
    image: './images/andean-condor.jpg',
    tagline: 'Giant soaring raptor with 3-meter wingspan & white collar',
    tags: ['raptor', 'national-park'],
    status: 'Vulnerable',
    tripFrequency: 'common',
    size: '100–130 cm · Wingspan 2.7–3.2 m',
    weight: '8–15 kg (18–33 lb)',
    habitat: 'Andean peaks, coastal cliffs & valleys around Ushuaia',
    bestSpotted: 'Soaring over Martial Glacier, Paso Garibaldi & Tierra del Fuego National Park',
    bestMonths: 'Year-round (Nov–Mar best visibility on clear, windy afternoons)',
    idCues: [
      'Unmistakably massive silhouette with broad, flat wings and deeply slotted "fingered" wingtips',
      'Crisp white fluffy ruff around the base of a bare, wrinkled dark neck',
      'Large silvery-white upper wing patches (especially striking on adult males)',
      'Males have a fleshy dark comb (caruncle) on top of the head; glides for miles without flapping'
    ],
    description: 'One of the largest flying birds on Earth, the Andean Condor rides rising mountain thermals above Ushuaia and the Beagle Channel. It effortlessly patrols ridges and shorelines in search of carrion.',
    facts: [
      'Can glide for over 160 km (100 miles) without a single wingbeat by riding Patagonian mountain updrafts.',
      'Among the longest-lived birds in the world, frequently reaching 50–70 years of age.',
      'Revered in Andean indigenous mythology as the messenger between the earthly world and the heavens.'
    ],
    similar: ['southern-caracara']
  },
  {
    id: 'magellanic-woodpecker',
    name: 'Magellanic Woodpecker',
    scientific: 'Campephilus magellanicus',
    category: 'ushuaia-birds',
    image: './images/magellanic-woodpecker.jpg',
    tagline: 'Giant black forest woodpecker; males have vivid crimson head',
    tags: ['forest', 'national-park'],
    status: 'Least Concern',
    tripFrequency: 'common',
    size: '36–38 cm (14–15 in)',
    weight: '275–360 g (10–13 oz)',
    habitat: 'Old-growth southern beech (lenga & coihue) forests',
    bestSpotted: 'Tierra del Fuego National Park trails (Senda Costera, Laguna Negra, Lapataia)',
    bestMonths: 'Year-round (most vocal and active Oct–Mar)',
    idCues: [
      'Crow-sized glossy black woodpecker with white wing patches visible in flight',
      'Males have a brilliant, unmistakable scarlet-red head and bushy crest',
      'Females have a black head with a curled crest and a small red patch around the bill base',
      'Listen for its loud, resonant double-knock drum ("bam-bam!") echoing through lenga trees'
    ],
    description: 'The largest woodpecker in South America, the Magellanic Woodpecker is a jewel of Tierra del Fuego’s sub-Antarctic beech forests. Family groups forage methodically on decaying trunks for beetle larvae.',
    facts: [
      'Its signature double-knock drumming can be heard more than half a kilometer away through dense forest.',
      'Often remarkably tolerant of quiet hikers, allowing close-up views as it chisels bark.',
      'Pairs mate for life and excavate deep nesting cavities in mature lenga trees.'
    ],
    similar: ['austral-parakeet']
  },
  {
    id: 'southern-caracara',
    name: 'Southern Caracara',
    scientific: 'Caracara plancus',
    category: 'ushuaia-birds',
    image: './images/southern-caracara.jpg',
    tagline: 'Bold, long-legged crested falcon with orange facial skin',
    tags: ['raptor', 'national-park', 'beagle-channel'],
    status: 'Least Concern',
    tripFrequency: 'very-common',
    size: '50–60 cm · Wingspan 1.2–1.3 m',
    weight: '1.1–1.6 kg (2.4–3.5 lb)',
    habitat: 'Beaches, trails, open meadows, forest edges & town outskirts',
    bestSpotted: 'Tierra del Fuego National Park picnic areas, Lapataia Bay & Ushuaia waterfront',
    bestMonths: 'Year-round',
    idCues: [
      'Dark shaggy crown cap contrasting with bright bare orange-red facial skin and hooked blue-grey bill',
      'Fine black-and-white barring across the chest and neck',
      'Long yellow legs — frequently seen walking briskly on the ground like a raptor-chicken',
      'In flight, shows bright pale "windows" near the wingtips and a white tail with a black band'
    ],
    description: 'Known locally as the Carancho, this intelligent and opportunistic falcon is one of the easiest raptors to spot around Ushuaia. It patrols beaches, roadsides, and trails looking for carrion, insects, and unattended snacks.',
    facts: [
      'Unlike most falcons that stoop from the sky, Caracaras spend much of their time striding on foot.',
      'Highly curious and bold — keep backpacks zipped in Tierra del Fuego National Park!',
      'Its facial skin flushes brighter orange-red when excited or defending territory.'
    ],
    similar: ['andean-condor']
  },
  {
    id: 'austral-parakeet',
    name: 'Austral Parakeet',
    scientific: 'Enicognathus ferrugineus',
    category: 'ushuaia-birds',
    image: './images/austral-parakeet.jpg',
    tagline: 'World’s southernmost parrot — emerald green in snowy forests',
    tags: ['forest', 'national-park'],
    status: 'Least Concern',
    tripFrequency: 'common',
    size: '33–36 cm (13–14 in)',
    weight: '150–200 g (5.3–7 oz)',
    habitat: 'Nothofagus (lenga & ñire) forests and wooded valleys',
    bestSpotted: 'Noisy flocks in Tierra del Fuego National Park & Martial Glacier forest trails',
    bestMonths: 'Year-round (frequently seen even in snow!)',
    idCues: [
      'Bright emerald-green plumage with subtle dark scalloped edges on the feathers',
      'Deep maroon-red patch on the forehead, lores, and center of the belly',
      'Long, pointed dark-red tail and chattering, metallic flight calls',
      'Travels in tight, fast-flying flocks of 10–40 birds weaving through treetops'
    ],
    description: 'It surprises almost every visitor to see parrots in sub-Antarctic Tierra del Fuego, yet the Austral Parakeet thrives here year-round, feeding on lenga beech seeds, buds, and berries.',
    facts: [
      'Holds the title of the southernmost parrot species on Earth, reaching down to Cape Horn.',
      'Even during winter snowstorms, flocks stay in Tierra del Fuego rather than migrating north.',
      'Usually heard long before they are seen, thanks to their lively, raucous chatter in the canopy.'
    ],
    similar: ['magellanic-woodpecker']
  },
  {
    id: 'upland-goose',
    name: 'Upland Goose (Cauquén)',
    scientific: 'Chloephaga picta',
    category: 'ushuaia-birds',
    image: './images/upland-goose.jpg',
    tagline: 'Iconic Patagonian goose — snow-white male & cinnamon female',
    tags: ['national-park', 'beagle-channel'],
    status: 'Least Concern',
    tripFrequency: 'very-common',
    size: '60–72 cm (24–28 in)',
    weight: '2.7–3.6 kg (6–8 lb)',
    habitat: 'Coastal meadows, lake shores, estuaries & open grasslands',
    bestSpotted: 'Lapataia Bay, Ensenada Zaratiegui, Ushuaia coast & Bahía Encerrada',
    bestMonths: 'Oct–Apr (breeding pairs and fluffy goslings Nov–Jan)',
    idCues: [
      'Dramatic color difference between sexes: males are crisp white with black-barred flanks and black legs',
      'Females are warm cinnamon-brown with barred undersides and bright yellow-orange legs',
      'Almost always seen in devoted pairs grazing calmly on short coastal grass',
      'Short, neat black bill and upright goose posture'
    ],
    description: 'The quintessential bird of Patagonian meadows, Upland Geese are nearly guaranteed on any walk along Tierra del Fuego’s coast. Pairs stay fiercely loyal to each other and their brood of goslings.',
    facts: [
      'Called "Cauquén Común" in Argentina; the stark contrast between male and female makes them look like two different species.',
      'Males whistle softly while females give a low, rattling honk to keep in contact.',
      'Entirely vegetarian, grazing on coastal grasses, clover, and tender shoots.'
    ],
    similar: ['kelp-goose', 'fuegian-steamer-duck']
  },
  {
    id: 'ushuaia-black-browed-albatross',
    name: 'Black-browed Albatross',
    scientific: 'Thalassarche melanophris',
    category: 'ushuaia-birds',
    image: './images/black-browed-albatross.jpg',
    tagline: 'Graceful Beagle Channel glider with dark smudged "eyebrow"',
    tags: ['beagle-channel'],
    status: 'Least Concern',
    tripFrequency: 'common',
    size: '80–95 cm · Wingspan 2.1–2.4 m',
    weight: '3.0–4.7 kg (6.6–10.4 lb)',
    habitat: 'Beagle Channel, Cape Horn approaches & Southern Ocean',
    bestSpotted: 'Gliding effortlessly behind boats in the eastern Beagle Channel',
    bestMonths: 'Oct–Apr (frequently seen from Ushuaia cruises)',
    idCues: [
      'Pure white head and body with a dark smudge over each eye giving a fierce "eyebrow" look',
      'Bright golden-yellow hooked bill with a rosy-orange tip',
      'Long, narrow black upperwings and white underwings framed by thick black borders',
      'Glides effortlessly on stiff wings right over wave crests without flapping'
    ],
    description: 'The most frequently encountered albatross near Ushuaia, the Black-browed Albatross sweeps into the Beagle Channel on brisk Patagonian winds, gliding effortlessly alongside excursion boats and expedition vessels.',
    facts: [
      'Breeds in massive colonies on the Falkland Islands and Chilean islands near Cape Horn.',
      'Can cover hundreds of kilometers a day using dynamic soaring with almost zero energy spent.',
      'Pairs are fiercely monogamous and greet each other with bill-clapping dances.'
    ],
    similar: ['andean-condor', 'ushuaia-kelp-gull']
  },
  {
    id: 'imperial-cormorant',
    name: 'Imperial Cormorant',
    scientific: 'Leucocarbo atriceps',
    category: 'ushuaia-birds',
    image: './images/antarctic-shag.jpg',
    tagline: 'Penguin-like black-and-white cormorant with blue eye-ring',
    tags: ['beagle-channel'],
    status: 'Least Concern',
    tripFrequency: 'very-common',
    size: '70–78 cm (28–31 in)',
    weight: '1.8–3.0 kg (4–6.6 lb)',
    habitat: 'Rocky marine islets & coastal waters of the Beagle Channel',
    bestSpotted: 'Isla de los Pájaros, Les Éclaireurs Lighthouse islets & Beagle Channel',
    bestMonths: 'Year-round (dense nesting colonies Nov–Feb)',
    idCues: [
      'Glossy black back and crown with a pure snow-white breast — often mistaken for penguins from afar!',
      'Vivid cobalt-blue ring around the eye and bright yellow-orange bumps (caruncles) above the bill in breeding season',
      'Long, slender hooked bill and pink webbed feet',
      'Unlike penguins, they fly strongly in low, straight lines just above the waves'
    ],
    description: 'Covering the rocky islets around Les Éclaireurs Lighthouse by the hundreds, Imperial Cormorants are a highlight of every Beagle Channel boat excursion. Their upright black-and-white stance fools many first-time visitors into thinking they are penguins.',
    facts: [
      'Builds neat volcano-shaped nests out of seaweed, mud, and guano packed shoulder-to-shoulder on rocky islets.',
      'Expert pursuit divers that plunge 25–40 meters deep to hunt small fish and benthic crustaceans.',
      'Closely related to the Antarctic Shag found further south on the Antarctic Peninsula.'
    ],
    similar: ['ushuaia-magellanic-penguin', 'ushuaia-kelp-gull']
  },
  {
    id: 'ushuaia-kelp-gull',
    name: 'Kelp Gull',
    scientific: 'Larus dominicanus',
    category: 'ushuaia-birds',
    image: './images/kelp-gull.jpg',
    tagline: 'Jet-black back, snowy head & yellow bill with red spot',
    tags: ['beagle-channel', 'national-park'],
    status: 'Least Concern',
    tripFrequency: 'very-common',
    size: '54–65 cm · Wingspan 1.3–1.4 m',
    weight: '0.8–1.3 kg (1.8–2.9 lb)',
    habitat: 'Harbors, rocky shores, estuaries & Beagle Channel islands',
    bestSpotted: 'Ushuaia port, Bahía Encerrada, Beagle Channel & National Park beaches',
    bestMonths: 'Year-round',
    idCues: [
      'Crisp jet-black back and upper wings contrasting with a snow-white head, neck, and tail',
      'Heavy yellow bill with a bright red spot near the tip of the lower jaw',
      'Greenish-yellow legs and bright white trailing edge on the wings in flight',
      'Often seen dropping mussels onto rocks from the air to crack them open'
    ],
    description: 'The dominant gull of Tierra del Fuego, the Kelp Gull patrols Ushuaia’s harbor, follows Beagle Channel boats, and scavenges along tide lines for shellfish and fish scraps.',
    facts: [
      'Chicks instinctively peck at the red spot on their parent’s yellow bill to trigger feeding.',
      'Also thrives all the way south on the Antarctic Peninsula — the only gull breeding on the Antarctic continent.',
      'Nicknamed "Gaviota Cocinera" (Cook Gull) in Argentina.'
    ],
    similar: ['imperial-cormorant', 'dolphin-gull']
  },
  {
    id: 'fuegian-steamer-duck',
    name: 'Fuegian Steamer Duck',
    scientific: 'Tachyeres pteneres',
    category: 'ushuaia-birds',
    image: './images/fuegian-steamer-duck.jpg',
    tagline: 'Huge flightless grey duck that paddles like a steamboat',
    tags: ['beagle-channel', 'national-park'],
    status: 'Least Concern',
    tripFrequency: 'very-common',
    size: '74–84 cm (29–33 in)',
    weight: '3.6–6.2 kg (8–14 lb)',
    habitat: 'Rocky coastal shores, kelp beds & sheltered bays of the Beagle Channel',
    bestSpotted: 'Lapataia Bay, Bahía Encerrada, Ushuaia waterfront & Beagle Channel islets',
    bestMonths: 'Year-round',
    idCues: [
      'Massive, barrel-chested blue-grey duck with a stubby, bright orange-yellow bill',
      'White eye-ring and short, stubby wings — completely flightless!',
      'When alarmed or chasing rivals, churns across the surface using wings and feet like paddlewheels',
      'Frequently seen in territorial pairs loafing on rocky tide lines or diving in kelp beds'
    ],
    description: 'The heaviest duck in South America, the Fuegian Steamer Duck gets its name from its noisy, splashing "steamboat" dash across the water. Its powerful bill crushes mussels, crabs, and limpets along Tierra del Fuego’s rocky shores.',
    facts: [
      'Named by 19th-century sailors who thought its churning wing-paddling looked like an old side-wheel steamship.',
      'Surprisingly feisty — males have bony knobs on their wings used to fight off territorial rivals.',
      'Can dive for over a minute to pry shellfish off submerged rocks.'
    ],
    similar: ['crested-duck', 'kelp-goose']
  },
  {
    id: 'chimango-caracara',
    name: 'Chimango Caracara',
    scientific: 'Daptrius chimango',
    category: 'ushuaia-birds',
    image: './images/chimango-caracara.jpg',
    tagline: 'Ubiquitous brown Patagonian falcon of parks, beaches & town',
    tags: ['raptor', 'national-park', 'beagle-channel'],
    status: 'Least Concern',
    tripFrequency: 'very-common',
    size: '37–43 cm · Wingspan 80–99 cm',
    weight: '280–360 g (10–13 oz)',
    habitat: 'Town parks, beaches, roadsides, forest edges & open meadows',
    bestSpotted: 'Everywhere in Ushuaia, Tierra del Fuego National Park picnic areas & waterfront',
    bestMonths: 'Year-round',
    idCues: [
      'Noticeably smaller and more uniformly warm-brown than the larger, crested Southern Caracara',
      'In flight, flashes conspicuous pale buff patches ("windows") near the dark wingtips and a pale rump',
      'Yellowish-grey legs (pale blue-grey in juveniles) and a neat, slightly hooked pale bill',
      'Bold, social, and vocal — gives a raspy, descending "cheee-ah" scream'
    ],
    description: 'The most abundant raptor in Tierra del Fuego, the Chimango Caracara is as comfortable strolling through downtown Ushuaia as it is patrolling wild beaches. Intelligent and opportunistic, it eats insects, worms, carrion, and scraps.',
    facts: [
      'Often follows tractors, hikers, and even cattle to snatch up disturbed insects.',
      'Highly social compared to other raptors, sometimes roosting in flocks of dozens at dusk.',
      'Frequently mobs much larger raptors like Andean Condors and hawks.'
    ],
    similar: ['southern-caracara', 'andean-condor']
  },
  {
    id: 'black-faced-ibis',
    name: 'Black-faced Ibis (Bandurria)',
    scientific: 'Theristicus melanopis',
    category: 'ushuaia-birds',
    image: './images/black-faced-ibis.jpg',
    tagline: 'Loud honking ibis with curved bill & warm buff-orange neck',
    tags: ['national-park', 'beagle-channel'],
    status: 'Least Concern',
    tripFrequency: 'very-common',
    size: '71–76 cm (28–30 in)',
    weight: '1.2–1.5 kg (2.6–3.3 lb)',
    habitat: 'Wet meadows, lawns, pastures, peat bogs & coastal flats',
    bestSpotted: 'Ushuaia lawns & golf course, Bahía Encerrada & Tierra del Fuego National Park meadows',
    bestMonths: 'Oct–Apr (most migrate north in winter)',
    idCues: [
      'Long, downward-curved dark bill and bare black facial skin around red eyes',
      'Warm golden-buff head and neck contrasting with silvery-grey wings and a black belly',
      'Bright pink-red legs and a loud, unmistakable metallic "krak-krak!" honk in flight',
      'Walks steadily in loose flocks probing damp soil and grass for worms and grubs'
    ],
    description: 'Known across Patagonia as the Bandurria, the Black-faced Ibis is one of the defining sounds of an Ushuaia spring and summer. Noisy flocks wheel overhead at dawn and dusk before descending onto damp meadows and town lawns.',
    facts: [
      'Its booming, trumpet-like call can be heard long before the flock appears overhead.',
      'Probes deep into soft Patagonian soil with its curved bill to feel for earthworms and beetle larvae.',
      'Often nests in small colonies on rocky cliffs or tall lenga trees.'
    ],
    similar: ['upland-goose']
  },
  {
    id: 'kelp-goose',
    name: 'Kelp Goose',
    scientific: 'Chloephaga hybrida',
    category: 'ushuaia-birds',
    image: './images/kelp-goose.jpg',
    tagline: 'Pure snow-white male & dark barred female on rocky kelp shores',
    tags: ['beagle-channel', 'national-park'],
    status: 'Least Concern',
    tripFrequency: 'common',
    size: '55–65 cm (22–26 in)',
    weight: '2.0–2.6 kg (4.4–5.7 lb)',
    habitat: 'Rocky marine coastlines & intertidal kelp beds',
    bestSpotted: 'Rocky Beagle Channel beaches, Lapataia Bay & Senda Costera trail',
    bestMonths: 'Year-round',
    idCues: [
      'Adult males are completely snow-white with a black bill and bright yellow legs (unlike Upland Goose males, which have barred flanks and black legs)',
      'Females are dark chocolate-brown with bold white barring on the belly, a white eye-ring, and bright yellow legs',
      'Almost strictly coastal — found right on wet intertidal rocks rather than grassy meadows',
      'Typically seen in quiet pairs grazing directly on green sea lettuce and kelp'
    ],
    description: 'A specialist of Tierra del Fuego’s wave-washed rocky shores, the Kelp Goose is easy to tell from the Upland Goose once you spot the male’s pure-white plumage and bright yellow legs. Pairs stay closely bonded along the tide line.',
    facts: [
      'Feeds almost exclusively on marine algae — especially sea lettuce (Ulva) exposed at low tide.',
      'The female’s dark barred plumage camouflages her perfectly among dark volcanic shore rocks while nesting.',
      'Males act as bright white decoys, standing conspicuously nearby to draw predators away from the nest.'
    ],
    similar: ['upland-goose', 'fuegian-steamer-duck']
  },
  {
    id: 'rock-shag',
    name: 'Rock Shag (Magellanic Cormorant)',
    scientific: 'Leucocarbo magellanicus',
    category: 'ushuaia-birds',
    image: './images/rock-shag.jpg',
    tagline: 'Black-necked Beagle Channel cormorant with bright red eye-ring',
    tags: ['beagle-channel'],
    status: 'Least Concern',
    tripFrequency: 'very-common',
    size: '66–71 cm (26–28 in)',
    weight: '1.4–1.8 kg (3–4 lb)',
    habitat: 'Steep rocky cliffs, kelp forests & coastal Beagle Channel waters',
    bestSpotted: 'Isla de los Pájaros, Les Éclaireurs Lighthouse islets & Beagle Channel boat tours',
    bestMonths: 'Year-round',
    idCues: [
      'Entire head, neck, and throat are glossy black (unlike the Imperial Cormorant, which has a white throat and cheeks)',
      'Bright red bare facial skin around the eye (vs. Imperial Cormorant’s blue eye-ring)',
      'Crisp white belly and lower breast with a small white cheek spot in breeding plumage',
      'Frequently dives right inside giant kelp beds along steep rocky cliffs'
    ],
    description: 'Seen on virtually every Beagle Channel boat excursion right alongside Imperial Cormorants, the Rock Shag is easily distinguished by its all-black neck and vivid red facial skin. It nests on steeper cliff ledges than its cousin.',
    facts: [
      'Known locally as "Cormorán de Cuello Negro" (Black-necked Cormorant).',
      'Specializes in hunting small fish and crustaceans hidden inside dense Macrocystis kelp forests.',
      'Often seen drying its wings on rocky outcrops after long underwater foraging sessions.'
    ],
    similar: ['imperial-cormorant', 'ushuaia-kelp-gull']
  },
  {
    id: 'dolphin-gull',
    name: 'Dolphin Gull',
    scientific: 'Leucophaeus scoresbii',
    category: 'ushuaia-birds',
    image: './images/dolphin-gull.jpg',
    tagline: 'Striking pearl-grey gull with bright crimson bill & red legs',
    tags: ['beagle-channel', 'national-park'],
    status: 'Least Concern',
    tripFrequency: 'common',
    size: '40–46 cm (16–18 in)',
    weight: '450–550 g (16–19 oz)',
    habitat: 'Harbors, rocky shores, sea lion & cormorant colonies',
    bestSpotted: 'Ushuaia port, Bahía Encerrada, Isla de los Lobos & Beagle Channel beaches',
    bestMonths: 'Year-round',
    idCues: [
      'Compact, dove-grey gull with a darker slate-grey back and bright white eye-ring',
      'Unmistakable thick, bright crimson-red bill and matching red legs',
      'Noticeably smaller than the Kelp Gull, with a rounder head and shorter bill',
      'Often hangs around sea lion and cormorant colonies scavenging scraps and eggs'
    ],
    description: 'One of the most photogenic gulls in the Southern Hemisphere, the Dolphin Gull stands out immediately at Ushuaia’s waterfront with its soft pearl-grey plumage and vivid lipstick-red bill and legs.',
    facts: [
      'Called "Gaviota Austral" (Austral Gull) in Argentina.',
      'Opportunistic scavenger that frequently waits near South American Sea Lion colonies for leftovers.',
      'Restricted entirely to the cold southern tip of South America and the Falkland Islands.'
    ],
    similar: ['ushuaia-kelp-gull', 'south-american-tern']
  },
  {
    id: 'austral-thrush',
    name: 'Austral Thrush (Zorzal Patagónico)',
    scientific: 'Turdus falcklandii',
    category: 'ushuaia-birds',
    image: './images/austral-thrush.jpg',
    tagline: 'Classic yellow-billed Patagonian songbird of trails & town parks',
    tags: ['forest', 'national-park'],
    status: 'Least Concern',
    tripFrequency: 'very-common',
    size: '25–26 cm (10 in)',
    weight: '85–100 g (3–3.5 oz)',
    habitat: 'Lenga forests, town gardens, parks & shrubby coastal trails',
    bestSpotted: 'Every trail in Tierra del Fuego National Park, Martial Glacier & Ushuaia gardens',
    bestMonths: 'Year-round',
    idCues: [
      'Robin-sized songbird with a dark charcoal-black head and a bright golden-yellow bill',
      'Olive-brown back, pale streaked throat, and warm buff-grey belly',
      'Bright yellow-orange legs — hops briskly along trails and pauses with head cocked to listen for worms',
      'Rich, melodious whistling song heard throughout lenga forests at dawn'
    ],
    description: 'The Patagonian counterpart to the American Robin or European Blackbird, the Austral Thrush is one of the first birds visitors notice in Ushuaia. Confident and melodic, it hops across lawns and forest paths hunting earthworms and calafate berries.',
    facts: [
      'A key seed disperser for native Patagonian berries like calafate and chaura.',
      'Builds neat cup-shaped nests lined with moss and mud in bushes, trees, and even porch eaves.',
      'Remarkably hardy — stays in Tierra del Fuego year-round, foraging along snow-free streams in winter.'
    ],
    similar: ['thorn-tailed-rayadito', 'magellanic-woodpecker']
  },
  {
    id: 'magellanic-oystercatcher',
    name: 'Magellanic Oystercatcher',
    scientific: 'Haematopus leucopodus',
    category: 'ushuaia-birds',
    image: './images/magellanic-oystercatcher.jpg',
    tagline: 'Bold black-and-white shorebird with bright orange-red bill',
    tags: ['beagle-channel', 'national-park'],
    status: 'Least Concern',
    tripFrequency: 'common',
    size: '42–46 cm (16.5–18 in)',
    weight: '580–700 g (20–25 oz)',
    habitat: 'Pebble beaches, mudflats, estuaries & coastal meadows',
    bestSpotted: 'Bahía Encerrada, Lapataia Bay, Ensenada Zaratiegui & Ushuaia shoreline',
    bestMonths: 'Oct–Apr (breeding pairs along beaches Nov–Jan)',
    idCues: [
      'Crisp jet-black head, neck, and back contrasting sharply with a pure white belly',
      'Long, blade-like bright orange-red bill, vivid yellow eye, and pale pink legs',
      'In flight, reveals a broad white stripe across the black wings',
      'Announces itself with loud, ringing "pi-pi-pi!" piping calls along the shore'
    ],
    description: 'A lively, unmistakable shorebird of Tierra del Fuego’s pebble beaches and estuaries, the Magellanic Oystercatcher uses its chisel-like orange bill to pry open mussels and probe mudflats for marine worms.',
    facts: [
      'Despite its name, it eats mostly mussels, limpets, crabs, and polychaete worms rather than oysters.',
      'Parents fiercely defend their shallow pebble-scrape nests, performing broken-wing displays to lure predators away.',
      'Easily distinguished from the darker Blackish Oystercatcher by its snow-white belly.'
    ],
    similar: ['dolphin-gull', 'kelp-goose']
  },
  {
    id: 'thorn-tailed-rayadito',
    name: 'Thorn-tailed Rayadito',
    scientific: 'Aphrastura spinicauda',
    category: 'ushuaia-birds',
    image: './images/thorn-tailed-rayadito.jpg',
    tagline: 'Tiny, bold striped lenga-forest bird that approaches hikers',
    tags: ['forest', 'national-park'],
    status: 'Least Concern',
    tripFrequency: 'very-common',
    size: '13–14 cm (5–5.5 in)',
    weight: '10–13 g (0.4 oz)',
    habitat: 'Nothofagus (lenga, ñire & coihue) forests and woodland edges',
    bestSpotted: 'Tierra del Fuego National Park forest trails, Laguna Esmeralda & Martial Glacier',
    bestMonths: 'Year-round',
    idCues: [
      'Tiny, hyperactive forest bird with bold black-and-ochre stripes on its head and wings',
      'Crisp white belly and a long, spiky tail with bare needle-like feather shafts at the tips',
      'Constantly flits through mossy branches giving a dry, metallic trilling "trrrt-trrrt!"',
      'Famously curious — often hops within arm’s reach to inspect passing hikers'
    ],
    description: 'A charming sprite of the sub-Antarctic beech forest, the Thorn-tailed Rayadito is almost guaranteed on any woodland walk near Ushuaia. Acrobatic and fearless, small family bands scramble along bark and moss gleaning tiny insects.',
    facts: [
      'Its stiff, spiny tail feathers act like a tripod prop as it climbs vertical tree trunks.',
      'Often travels in mixed foraging flocks alongside Austral Parakeets and Magellanic Woodpeckers.',
      'Nests behind loose bark or inside tiny cavities in mature lenga trees.'
    ],
    similar: ['austral-thrush', 'magellanic-woodpecker']
  },
  {
    id: 'ushuaia-southern-giant-petrel',
    name: 'Southern Giant Petrel',
    scientific: 'Macronectes giganteus',
    category: 'ushuaia-birds',
    image: './images/southern-giant-petrel.jpg',
    tagline: 'Heavy-billed Beagle Channel scavenger with 2-meter wingspan',
    tags: ['beagle-channel'],
    status: 'Least Concern',
    tripFrequency: 'common',
    size: '86–99 cm · Wingspan 1.8–2.1 m',
    weight: '3.8–5.0 kg (8.4–11 lb)',
    habitat: 'Beagle Channel, harbors & open Southern Ocean waters',
    bestSpotted: 'Gliding low over the Beagle Channel, near Isla de los Lobos & behind excursion boats',
    bestMonths: 'Year-round',
    idCues: [
      'Huge, heavy-bodied seabird with a massive pale horn-colored bill topped by a prominent breathing tube',
      'Most individuals are mottled dark brown with a paler head; rare "white morph" birds are snow-white with dark speckles',
      'Hunchbacked silhouette in flight with stiffer, heavier wingbeats than an albatross',
      'Often patrols sea lion and penguin colonies searching for carrion'
    ],
    description: 'Nicknamed the "Vulture of the Southern Ocean," the Southern Giant Petrel is a regular, impressive sight gliding just above the waves of the Beagle Channel, often shadowing boats or patrolling sea lion islets.',
    facts: [
      'Its large tubular nostrils on top of the bill give it a keen sense of smell and excrete excess seawater salt.',
      'Unlike most albatrosses, Giant Petrels have strong legs that let them walk easily on land.',
      'Also a staple wildlife sighting further south across the Drake Passage and Antarctic Peninsula.'
    ],
    similar: ['ushuaia-black-browed-albatross', 'andean-condor']
  },
  {
    id: 'crested-duck',
    name: 'Crested Duck',
    scientific: 'Lophonetta specularioides',
    category: 'ushuaia-birds',
    image: './images/crested-duck.jpg',
    tagline: 'Mottled brown duck with shaggy nape crest & bright red eye',
    tags: ['beagle-channel', 'national-park'],
    status: 'Least Concern',
    tripFrequency: 'very-common',
    size: '51–61 cm (20–24 in)',
    weight: '0.9–1.2 kg (2–2.6 lb)',
    habitat: 'Coastal lagoons, estuaries, sheltered bays & freshwater lakes',
    bestSpotted: 'Bahía Encerrada, Lapataia Bay, Lago Roca (Acigami) & Ushuaia coast',
    bestMonths: 'Year-round',
    idCues: [
      'Mottled greyish-brown plumage with a dark mask around a striking bright red-orange eye',
      'Distinctive shaggy, wispy crest trailing from the back of the head and a pointed tail',
      'Flashes a glossy purple-bronze wing patch (speculum) with a white trailing edge in flight',
      'Frequently seen in pairs dabbling in shallow water right along Ushuaia’s urban waterfront'
    ],
    description: 'One of the easiest waterfowl to spot right in Ushuaia — especially at the Bahía Encerrada nature reserve — the Crested Duck is a sleek, territorial dabbling duck that thrives in both saltwater bays and glacial lakes.',
    facts: [
      'Called "Pato Crestón" in Argentina.',
      'Pairs are fiercely territorial and will aggressively chase away other ducks from their feeding patch.',
      'Unlike the flightless Fuegian Steamer Duck, Crested Ducks are strong, agile fliers.'
    ],
    similar: ['fuegian-steamer-duck', 'upland-goose']
  },
  {
    id: 'south-american-tern',
    name: 'South American Tern',
    scientific: 'Sterna hirundinacea',
    category: 'ushuaia-birds',
    image: './images/south-american-tern.jpg',
    tagline: 'Graceful diving seabird with black cap & bright red bill',
    tags: ['beagle-channel'],
    status: 'Least Concern',
    tripFrequency: 'common',
    size: '41–44 cm (16–17 in)',
    weight: '170–200 g (6–7 oz)',
    habitat: 'Beagle Channel waters, rocky islets & coastal harbors',
    bestSpotted: 'Isla de los Pájaros, Les Éclaireurs Lighthouse & Beagle Channel boat excursions',
    bestMonths: 'Oct–Mar (summer breeding colonies on Beagle Channel islets)',
    idCues: [
      'Sleek pearl-grey wings, snow-white body, deeply forked swallow-like tail, and jet-black crown cap',
      'Long, sharply pointed bright crimson-red bill and matching red legs in breeding season',
      'Hovers gracefully over the water before plunge-diving headfirst for small fish',
      'Noisy, buoyant flight with sharp, raspy "kree-arr!" calls around nesting islets'
    ],
    description: 'Returning every austral spring to nest in bustling colonies on the rocky islets of the Beagle Channel, the South American Tern brings acrobatic aerial energy to Ushuaia’s waterfront and boat tours.',
    facts: [
      'Closely related to the Antarctic Tern, which replaces it further south on the Antarctic Peninsula.',
      'During courtship, males bring small silvery fish to females as aerial gifts.',
      'Colonies fiercely dive-bomb intruding skuas and gulls to protect their chicks.'
    ],
    similar: ['dolphin-gull', 'ushuaia-kelp-gull']
  },
  {
    id: 'southern-lapwing',
    name: 'Southern Lapwing',
    scientific: 'Vanellus chilensis',
    category: 'ushuaia-birds',
    image: './images/southern-lapwing.jpg',
    tagline: 'Vocal crested plover with crimson eyes, black bib & pink legs',
    tags: ['national-park', 'beagle-channel'],
    status: 'Least Concern',
    tripFrequency: 'very-common',
    size: '32–38 cm (13–15 in)',
    weight: '280–425 g (10–15 oz)',
    habitat: 'Open grasslands, coastal mudflats, riverbanks, meadows & town parks',
    bestSpotted: 'Bahía Encerrada, Tierra del Fuego National Park meadows, Estancia Harberton & grassy shorelines',
    bestMonths: 'Year-round (most abundant & loudly territorial Oct–Mar)',
    idCues: [
      'Unmistakable long, slender black crest feathers trailing from the back of a pale grey head',
      'Bold black forehead, throat stripe, and broad black breast shield contrasting with a crisp white belly',
      'Striking ruby-red eyes, pinkish-red bill with a black tip, and long reddish-pink legs',
      'In flight, flashes dramatic broad black-and-white wing bars and gives loud, metallic "tero-tero-tero!" alarm calls'
    ],
    description: 'Known across Argentina as the "Tero" (and in Chile as "Queltehue"), the Southern Lapwing is one of Patagonia’s most charismatic and unmistakable shorebirds. Fearless sentinels of open meadows and shorelines, they announce every passing hiker or fox with raucous cries.',
    facts: [
      'Armed with sharp, bony reddish wing spurs at the bend of each wing, which they use to dive-bomb and ward off predators from their ground nests.',
      'Often performs clever "broken-wing" distraction displays — or sits on an empty patch of grass — to lure intruders away from its real eggs.',
      'The national bird of Uruguay and a beloved symbol of the South American pampas and Patagonia.'
    ],
    similar: ['magellanic-oystercatcher', 'black-faced-ibis']
  },

  /* ===================== USHUAIA LAND MAMMALS ===================== */
  {
    id: 'guanaco',
    name: 'Guanaco',
    scientific: 'Lama guanicoe',
    category: 'ushuaia-mammals',
    image: './images/guanaco.jpg',
    tagline: 'Graceful wild Patagonian camelid of steppe & open valleys',
    tags: ['national-park'],
    status: 'Least Concern',
    tripFrequency: 'common',
    size: '100–120 cm shoulder height',
    weight: '90–140 kg (200–310 lb)',
    habitat: 'Open valleys, peat bogs, forest edges & northern Tierra del Fuego steppe',
    bestSpotted: 'Valleys along Ruta 3, Estancia Harberton road & open meadows of Tierra del Fuego',
    bestMonths: 'Year-round (chulengos / babies born Nov–Jan)',
    idCues: [
      'Tall, slender llama-like build with a long curved neck and big expressive eyes',
      'Warm cinnamon-brown upper coat, crisp white belly and chest, and dark smoky-grey face',
      'Often seen in family herds (one dominant male + females) with a sentinel standing on high ground',
      'Emits a sharp, high-pitched alarm whinny when danger approaches'
    ],
    description: 'The wild ancestor of the domesticated llama, the Guanaco is the largest native land mammal of Tierra del Fuego. Thick, insulating wool protects it from freezing Patagonian winds.',
    facts: [
      'Can sprint up to 56 km/h (35 mph) across rocky terrain and even swim across channels if needed.',
      'Their thick neck skin protects rival males during fierce biting duels for herd dominance.',
      'Like llamas, annoyed Guanacos can spit accurately up to 2 meters away.'
    ],
    similar: ['fuegian-red-fox']
  },
  {
    id: 'fuegian-red-fox',
    name: 'Fuegian Red Fox (Culpeo)',
    scientific: 'Lycalopex culpaeus lycoides',
    category: 'ushuaia-mammals',
    image: './images/fuegian-red-fox.jpg',
    tagline: 'Large, rusty-red Patagonian fox of Tierra del Fuego trails',
    tags: ['national-park'],
    status: 'Least Concern',
    tripFrequency: 'common',
    size: '80–120 cm body + 40 cm tail',
    weight: '7–13 kg (15–29 lb)',
    habitat: 'Lenga forests, coastal trails & open valleys of Tierra del Fuego',
    bestSpotted: 'Tierra del Fuego National Park trails, Lapataia & Martial Glacier foothills',
    bestMonths: 'Year-round (most active at dawn, dusk, and quiet trail hours)',
    idCues: [
      'Noticeably larger and heavier than northern red foxes, with a thick, plush coat',
      'Rich rusty-reddish head, ears, and legs contrasting with a grizzled silver-grey and black back',
      'Very bushy tail with a distinct black tip and a pale chin',
      'Curious and trotting silently along forest paths — never feed them!'
    ],
    description: 'Endemic to Tierra del Fuego, this subspecies of the Andean Culpeo is the island’s largest native land predator. It hunts rodents, birds, and scavenges along coastal beaches.',
    facts: [
      'Despite its name, it is genetically closer to wolves and jackals than to true Northern Hemisphere foxes.',
      'The Tierra del Fuego subspecies (lycoides) is the largest Culpeo fox in South America.',
      'Plays a vital role dispersing native berries like calafate through the forest.'
    ],
    similar: ['guanaco']
  },
  {
    id: 'north-american-beaver',
    name: 'North American Beaver',
    scientific: 'Castor canadensis',
    category: 'ushuaia-mammals',
    image: './images/north-american-beaver.jpg',
    tagline: 'Introduced dam-builder reshaping Tierra del Fuego streams',
    tags: ['national-park', 'waterways'],
    status: 'Introduced',
    tripFrequency: 'common',
    size: '75–100 cm body + 30 cm flat tail',
    weight: '15–30 kg (33–66 lb)',
    habitat: 'Forest streams, ponds & flooded lenga valleys',
    bestSpotted: 'Tierra del Fuego National Park (Castorera trail), Valle Carbajal & evening beaver tours',
    bestMonths: 'Year-round (best seen at dusk Nov–Mar)',
    idCues: [
      'Stocky dark-brown rodent swimming with only its head and upper back above water',
      'Wide, flat, paddle-shaped scaly black tail — slaps the water loudly when startled',
      'Look for telltale chewed tree stumps, stick dams, and flooded "ghost forests" of dead lenga trees',
      'Most active at twilight and dusk; during the day, their massive dams are easy to spot'
    ],
    description: 'In 1946, 20 Canadian beavers were introduced to Tierra del Fuego to start a fur trade. With no natural predators like bears or wolves, their population exploded to over 100,000, dramatically flooding native beech forests.',
    facts: [
      'Unlike North American trees that regrow after flooding, native Patagonian lenga trees die permanently when submerged.',
      'Their orange front incisors contain iron and never stop growing throughout their lives.',
      'Can hold their breath underwater for up to 15 minutes while repairing dams.'
    ],
    similar: ['southern-river-otter']
  },
  {
    id: 'southern-river-otter',
    name: 'Southern River Otter (Huillín)',
    scientific: 'Lontra provocax',
    category: 'ushuaia-mammals',
    image: './images/southern-river-otter.jpg',
    tagline: 'Rare, elusive endangered otter of rocky Beagle Channel coves',
    tags: ['national-park', 'waterways'],
    status: 'Endangered',
    tripFrequency: 'rare',
    size: '100–120 cm (including tail)',
    weight: '5–10 kg (11–22 lb)',
    habitat: 'Sheltered rocky marine coasts, kelp beds & freshwater lakes',
    bestSpotted: 'Lapataia Bay, Lago Roca (Acigami) & quiet rocky coves of Tierra del Fuego National Park',
    bestMonths: 'Year-round (early morning offers the best chance)',
    idCues: [
      'Sleek, dark chocolate-brown fur with a velvety lighter silvery-cream throat and chest',
      'Long, muscular, tapered tail (unlike the beaver’s flat paddle tail)',
      'Prominent white whiskers, small rounded ears, and webbed feet',
      'Swims sinuously near rocky shorelines, diving for crabs, fish, and sea urchins'
    ],
    description: 'Known locally as the Huillín, this secretive otter is one of the rarest mammals in Patagonia. In Tierra del Fuego, it uniquely inhabits sheltered saltwater bays of the Beagle Channel as well as freshwater lakes.',
    facts: [
      'The Tierra del Fuego archipelago is one of the last strongholds for this globally Endangered species.',
      'Unlike beavers, Huillines are strict carnivores that love eating centolla (southern king crab) and kelp fish.',
      'Spotting one in Lapataia Bay is considered a lucky wildlife highlight!'
    ],
    similar: ['north-american-beaver']
  },
  {
    id: 'european-rabbit',
    name: 'European Rabbit',
    scientific: 'Oryctolagus cuniculus',
    category: 'ushuaia-mammals',
    image: './images/european-rabbit.jpg',
    tagline: 'Introduced wild rabbit abundant in National Park meadows',
    tags: ['national-park'],
    status: 'Introduced',
    tripFrequency: 'very-common',
    size: '35–45 cm (14–18 in)',
    weight: '1.2–2.2 kg (2.6–4.8 lb)',
    habitat: 'Coastal meadows, forest edges, roadsides & open clearings',
    bestSpotted: 'Tierra del Fuego National Park (Lapataia Bay, Laguna Negra & picnic meadows)',
    bestMonths: 'Year-round (most active early morning and late afternoon)',
    idCues: [
      'Compact greyish-brown wild rabbit with long ears (shorter than a hare’s) and a fluffy white-underside tail',
      'Often seen grazing calmly in small groups on open grassy clearings, then bolting into burrows',
      'Leaves distinctive networks of warren burrows in sandy coastal banks',
      'Much smaller and rounder than the European Hare found on mainland Patagonia'
    ],
    description: 'Introduced to Tierra del Fuego in the late 19th and mid-20th centuries, European Rabbits are now one of the most frequently spotted land mammals in Tierra del Fuego National Park, where they also serve as a major food source for Culpeo foxes and raptors.',
    facts: [
      'Their population boom in the 1950s led to the controversial introduction of South American Gray Foxes to the island.',
      'Unlike hares, European Rabbits dig extensive underground warrens and are born blind and furless.',
      'Despite being non-native, they are an everyday sight along the grassy trails of Lapataia Bay.'
    ],
    similar: ['fuegian-red-fox', 'north-american-beaver']
  },

  /* ===================== USHUAIA PENGUINS (ISLA MARTILLO) ===================== */
  {
    id: 'ushuaia-magellanic-penguin',
    name: 'Magellanic Penguin',
    scientific: 'Spheniscus magellanicus',
    category: 'ushuaia-penguins',
    image: './images/magellanic-penguin.jpg',
    tagline: 'Double black chest bands — star of Isla Martillo colony',
    tags: ['isla-martillo'],
    status: 'Least Concern',
    tripFrequency: 'very-common',
    size: '61–76 cm (24–30 in)',
    weight: '3.5–5.5 kg (7.7–12 lb)',
    habitat: 'Coastal burrows & pebble beaches of the Beagle Channel',
    bestSpotted: 'Isla Martillo ("Penguin Island") via Beagle Channel boat or Estancia Harberton walk',
    bestMonths: 'Oct–Mar (thousands nesting in burrows; depart north in April)',
    idCues: [
      'Two distinct black horseshoe bands across a white chest (the lower band curves down the flanks)',
      'Broad white eyebrow stripe looping behind the ear and down the side of the neck',
      'Small patch of bare pinkish skin around the eyes and base of the bill',
      'Often heard braying like a donkey from inside underground burrows'
    ],
    description: 'Over 3,000 breeding pairs of Magellanic Penguins return every austral spring to Isla Martillo in the Beagle Channel, making Ushuaia one of the best places in the world to observe them up close.',
    facts: [
      'Named after Ferdinand Magellan, whose crew first recorded them in 1520.',
      'Pairs return to the exact same burrow and the same mate year after year.',
      'In Ushuaia, they are absent in winter — migrating as far north as southern Brazil between April and September.'
    ],
    similar: ['ushuaia-gentoo-penguin', 'ushuaia-king-penguin']
  },
  {
    id: 'ushuaia-gentoo-penguin',
    name: 'Gentoo Penguin',
    scientific: 'Pygoscelis papua',
    category: 'ushuaia-penguins',
    image: './images/gentoo-penguin.jpg',
    tagline: 'Bright orange bill & white headband — rare South American colony',
    tags: ['isla-martillo', 'orange-yellow'],
    status: 'Least Concern',
    tripFrequency: 'common',
    size: '75–90 cm (30–35 in)',
    weight: '4.5–8.5 kg (10–19 lb)',
    habitat: 'Open pebble beaches of Isla Martillo in the Beagle Channel',
    bestSpotted: 'Isla Martillo — the only Gentoo Penguin breeding colony in continental South America (outside the Falklands & sub-Antarctic islands)',
    bestMonths: 'Year-round (nesting peak Nov–Feb)',
    idCues: [
      'Distinctive bright white bonnet-like stripe running across the top of the head from eye to eye',
      'Vivid orange-red bill with a black top ridge and bright orange webbed feet',
      'Noticeably taller and plumper than the neighboring Magellanic Penguins',
      'Long, stiff brush-like tail that sweeps side-to-side as it waddles'
    ],
    description: 'Isla Martillo hosts a small, famous breeding colony of Gentoo Penguins — the only one in continental South America outside the Falklands and sub-Antarctic islands. They nest right alongside Magellanic Penguins in open pebble nests.',
    facts: [
      'Fastest underwater swimming bird on Earth, reaching speeds up to 36 km/h (22 mph).',
      'Unlike burrow-digging Magellanics, Gentoos build neat circular nests out of smooth pebbles.',
      'Males woo mates by presenting them with the smoothest, most prized stones they can find.'
    ],
    similar: ['ushuaia-magellanic-penguin', 'ushuaia-king-penguin']
  },
  {
    id: 'ushuaia-king-penguin',
    name: 'King Penguin',
    scientific: 'Aptenodytes patagonicus',
    category: 'ushuaia-penguins',
    image: './images/king-penguin.jpg',
    tagline: 'Tall orange-cheeked celebrity visitor to Isla Martillo',
    tags: ['isla-martillo', 'orange-yellow'],
    status: 'Least Concern',
    tripFrequency: 'uncommon',
    size: '85–95 cm (2.8–3.1 ft)',
    weight: '11–16 kg (24–35 lb)',
    habitat: 'Sub-Antarctic beaches (occasional visitors to Beagle Channel)',
    bestSpotted: 'Isla Martillo (a handful of resident/visiting individuals often stand among the Gentoos)',
    bestMonths: 'Nov–Mar (irregular sightings, check with local guides)',
    idCues: [
      'Towers over Magellanic and Gentoo penguins with a regal, upright posture',
      'Vivid burnt-orange spoon-shaped ear patches sharply outlined in black',
      'Long, slender bill with a bright orange-pink stripe along the lower jaw',
      'Sleek silvery-grey back contrasting with a glowing golden-orange upper chest'
    ],
    description: 'While their main colonies are on South Georgia, the Falklands, and Bahía Inútil (Chilean Tierra del Fuego), a few King Penguins regularly visit Isla Martillo near Ushuaia, delighting visitors.',
    facts: [
      'Second-largest penguin species in the world, behind only the Emperor Penguin.',
      'Can dive over 300 meters (1,000 ft) deep in pursuit of lanternfish and squid.',
      'Their orange bill plates reflect UV light, helping them signal fitness to potential mates.'
    ],
    similar: ['ushuaia-gentoo-penguin', 'ushuaia-magellanic-penguin']
  },

  /* ===================== USHUAIA MARINE (BEAGLE CHANNEL) ===================== */
  {
    id: 'ushuaia-sea-lion',
    name: 'South American Sea Lion',
    scientific: 'Otaria flavescens',
    category: 'ushuaia-marine',
    image: './images/south-american-sea-lion.jpg',
    tagline: 'Golden-maned bulls & barking colonies on Beagle Channel islets',
    tags: ['beagle-channel', 'seals'],
    status: 'Least Concern',
    tripFrequency: 'very-common',
    size: 'Males 2.5–2.8 m · Females 1.8–2.0 m',
    weight: 'Males 300–350 kg · Females 140 kg',
    habitat: 'Rocky islets & coastal waters of the Beagle Channel',
    bestSpotted: 'Isla de los Lobos, Les Éclaireurs Lighthouse islets & Ushuaia harbor',
    bestMonths: 'Year-round (pups born Dec–Feb)',
    idCues: [
      'Massive, broad-headed bulls with a thick, shaggy lion-like mane and deep roaring barks',
      'Blunt, upturned snout (much shorter and wider than a fur seal’s pointed nose)',
      'Visible small external ear flaps and strong flippers used to walk upright on rocks',
      'Females are sleeker, lighter golden-tan, and huddle in dense piles on rocky islets'
    ],
    description: 'A signature sight of every Beagle Channel boat trip, South American Sea Lions crowd onto Isla de los Lobos by the dozen, bellowing, jostling for sunny rock ledges, and porpoising through the surf.',
    facts: [
      'Known locally as "Lobo Marino de un Pelo" (One-haired Sea Lion) in Argentina.',
      'Dominant males defend harems of up to 18 females during the summer breeding season.',
      'Their strong, musky scent often reaches boat decks before you even pull up to the island!'
    ],
    similar: ['south-american-fur-seal']
  },
  {
    id: 'south-american-fur-seal',
    name: 'South American Fur Seal',
    scientific: 'Arctocephalus australis',
    category: 'ushuaia-marine',
    image: './images/south-american-fur-seal.jpg',
    tagline: 'Pointed-snout, thick-furred seal of rocky Beagle islets',
    tags: ['beagle-channel', 'seals'],
    status: 'Least Concern',
    tripFrequency: 'common',
    size: 'Males 1.9 m · Females 1.4 m',
    weight: 'Males 150–200 kg · Females 50 kg',
    habitat: 'Exposed rocky islets & cold offshore waters of Tierra del Fuego',
    bestSpotted: 'Isla de los Lobos & outer rocky islets of the Beagle Channel',
    bestMonths: 'Year-round',
    idCues: [
      'Distinctly pointed, dog-like snout and long pale whiskers (vs. Sea Lion’s blunt nose)',
      'Darker grey-brown coat that looks almost black when wet, with a dense underfur',
      'Smaller, more agile build than South American Sea Lions, with visible external ear flaps',
      'Often seen resting on steeper, jagged rocks just beside Sea Lion colonies'
    ],
    description: 'Called "Lobo Marino de dos Pelos" (Two-haired Sea Lion) for its dense waterproof underfur and outer guard hairs, this agile eared seal shares the Beagle Channel islets with its larger Sea Lion cousins.',
    facts: [
      'Hunted heavily in the 19th century for its plush pelt, populations have rebounded strongly under protection.',
      'Can dive to 170 meters (560 ft) at night to hunt schooling fish, squid, and shrimp.',
      'Often floats at the surface with one flipper held up in the air ("jughandling") to regulate body temperature.'
    ],
    similar: ['ushuaia-sea-lion']
  },
  {
    id: 'peales-dolphin',
    name: "Peale's Dolphin",
    scientific: 'Sagmatias australis',
    category: 'ushuaia-marine',
    image: './images/peales-dolphin.jpg',
    tagline: 'Acrobatic bow-riding dolphin of the Beagle Channel',
    tags: ['beagle-channel', 'dolphins'],
    status: 'Least Concern',
    tripFrequency: 'common',
    size: '2.0–2.2 m (6.5–7.2 ft)',
    weight: '110–115 kg (240–255 lb)',
    habitat: 'Kelp forests, coastal channels & open Beagle Channel waters',
    bestSpotted: 'Bow-riding catamaran & expedition ship wakes in the Beagle Channel',
    bestMonths: 'Year-round (most frequently spotted Nov–Mar)',
    idCues: [
      'Dark charcoal-black face, chin, and back with a prominent curved dark dorsal fin',
      'Large, clean pale-grey oval patch along the flank bordered by a crisp white belly',
      'Short, stubby beak and energetic, splashy leaps',
      'Travels in tight pods of 2–12 that love surfing boat bow waves'
    ],
    description: 'The most commonly encountered dolphin in the Beagle Channel, Peale’s Dolphin is a joyful sight for boat passengers, often racing alongside vessels and leaping cleanly out of the icy green water.',
    facts: [
      'Found exclusively in the cold coastal waters of southern South America and the Falkland Islands.',
      'Frequently hunts octopus, squid, and small fish right inside giant kelp forests.',
      'Named after American naturalist Titian Ramsay Peale, who first described it during an 1838–1842 expedition.'
    ],
    similar: ['commersons-dolphin']
  },
  {
    id: 'commersons-dolphin',
    name: "Commerson's Dolphin",
    scientific: 'Cephalorhynchus commersonii',
    category: 'ushuaia-marine',
    image: './images/commersons-dolphin.jpg',
    tagline: 'Unmistakable black-and-white "panda dolphin" of Tierra del Fuego',
    tags: ['beagle-channel', 'dolphins'],
    status: 'Least Concern',
    tripFrequency: 'uncommon',
    size: '1.3–1.7 m (4.3–5.6 ft)',
    weight: '35–60 kg (77–132 lb)',
    habitat: 'Shallow coastal bays, estuaries & eastern Beagle Channel / Atlantic coast',
    bestSpotted: 'Eastern Beagle Channel, Strait of Magellan & Tierra del Fuego coastal bays',
    bestMonths: 'Year-round (best Nov–Mar)',
    idCues: [
      'Unmistakable piebald "panda" pattern: jet-black head, dorsal fin, and tail with a pure snow-white body',
      'Small, rounded, paddle-like dorsal fin (not tall or curved like Peale’s Dolphin)',
      'Tiny, stocky dolphin — one of the smallest cetaceans in the world',
      'Fast, playful swimmer that often spins upside-down in boat wakes'
    ],
    description: 'Instantly recognizable by its bold black-and-white markings, Commerson’s Dolphin is one of the most charming marine mammals of Tierra del Fuego. It is most abundant along the eastern channel and Atlantic coast.',
    facts: [
      'Nicknamed "Tonina Overa" in Argentina and "Skunk Dolphin" or "Panda Dolphin" in English.',
      'Can swim upside-down while hunting to better spot fish against the bright surface.',
      'Calves are born uniform grey-brown and develop their crisp black-and-white tuxedo as they mature.'
    ],
    similar: ['peales-dolphin']
  },
  {
    id: 'ushuaia-humpback-whale',
    name: 'Humpback Whale',
    scientific: 'Megaptera novaeangliae',
    category: 'ushuaia-marine',
    image: './images/humpback-whale.jpg',
    tagline: 'Frequent summer visitor to the Beagle Channel with huge flukes',
    tags: ['beagle-channel', 'whales'],
    status: 'Least Concern',
    tripFrequency: 'uncommon',
    size: '13–16 m (43–52 ft)',
    weight: '25–40 metric tons',
    habitat: 'Deep channels, fjords & krill/sardine-rich Beagle Channel waters',
    bestSpotted: 'Central & eastern Beagle Channel near Isla Martillo & Isla Gable',
    bestMonths: 'Dec–Apr (peak feeding season in the Beagle Channel)',
    idCues: [
      'Bushy, heart-shaped blow rising 3–4 meters high',
      'Knobby, humped back before a small stubby dorsal fin, followed by a high arch before diving',
      'Almost always lifts its wide, scalloped tail fluke with unique black-and-white undersides',
      'Occasionally breaches or slaps its massive white-edged pectoral flippers'
    ],
    description: 'In recent years, Humpback Whales have become thrillingly regular summer visitors right inside the Beagle Channel, feeding on dense schools of squat lobster (langostilla) and Fuegian sprat.',
    facts: [
      'Each whale’s tail fluke underside is as unique as a human fingerprint, allowing researchers to track individuals between Colombia/Ecuador and Tierra del Fuego.',
      'Can lunge-feed with mouths open wide enough to engulf thousands of liters of water in one gulp.',
      'Seeing a Humpback fluke with snow-capped Ushuaia peaks behind it is an unforgettable Patagonian moment.'
    ],
    similar: ['ushuaia-orca']
  },
  {
    id: 'ushuaia-orca',
    name: 'Orca (Killer Whale)',
    scientific: 'Orcinus orca',
    category: 'ushuaia-marine',
    image: './images/orca.jpg',
    tagline: 'Apex predator with towering dorsal fin patrolling Beagle Channel',
    tags: ['beagle-channel', 'whales'],
    status: 'Data Deficient',
    tripFrequency: 'uncommon',
    size: '6–9 m (20–30 ft)',
    weight: '3.5–6 metric tons',
    habitat: 'Deep channels & sea lion / penguin foraging corridors',
    bestSpotted: 'Patrolling near Isla de los Lobos, Isla Martillo & outer Beagle Channel',
    bestMonths: 'Year-round (most sightings Nov–Mar during sea lion & penguin season)',
    idCues: [
      'Unmistakable towering black dorsal fin — up to 1.8 m (6 ft) tall and straight on adult males',
      'Crisp white oval eye patch, white belly, and pale grey "saddle patch" behind the dorsal fin',
      'Travels in coordinated family pods, often surfacing in tight unison',
      'Quick, misty puff-like blow and fast, purposeful travel along coastlines'
    ],
    description: 'The apex predator of the Beagle Channel, Orca pods periodically sweep through Ushuaia’s waters hunting sea lions, penguins, and schooling fish.',
    facts: [
      'Actually the largest member of the dolphin family (Delphinidae), not a baleen whale.',
      'Matriarchal pods share learned hunting techniques and distinct vocal dialects passed down for generations.',
      'Sightings in the Beagle Channel are unpredictable, making every encounter electric.'
    ],
    similar: ['ushuaia-humpback-whale', 'commersons-dolphin']
  }
];
