/* Ushuaia & Tierra del Fuego Wildlife Field Guide — Complete Offline Species Dataset */

window.USHUAIA_CATEGORIES = {
  'ushuaia-birds': {
    id: 'ushuaia-birds',
    label: 'Birds',
    icon: '🦅',
    filters: [
      { id: 'all', label: 'All (8)' },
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
      { id: 'all', label: 'All (4)' },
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
    similar: ['ushuaia-black-browed-albatross']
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
    similar: ['imperial-cormorant']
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
    bestSpotted: 'Isla Martillo — the only Gentoo Penguin breeding colony in South America!',
    bestMonths: 'Year-round (nesting peak Nov–Feb)',
    idCues: [
      'Distinctive bright white bonnet-like stripe running across the top of the head from eye to eye',
      'Vivid orange-red bill with a black top ridge and bright orange webbed feet',
      'Noticeably taller and plumper than the neighboring Magellanic Penguins',
      'Long, stiff brush-like tail that sweeps side-to-side as it waddles'
    ],
    description: 'Isla Martillo hosts a small, famous breeding colony of Gentoo Penguins — the only one on the South American continent. They nest right alongside Magellanic Penguins in open pebble nests.',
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
    scientific: 'Lagenorhynchus australis',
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
    tripFrequency: 'common',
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
