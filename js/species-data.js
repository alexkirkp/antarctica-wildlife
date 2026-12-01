/* Antarctica Wildlife Field Guide — Complete Offline Species Dataset */

window.ANTARCTICA_CATEGORIES = {
  penguins: {
    id: 'penguins',
    label: 'Penguins',
    filters: [
      { id: 'all', label: 'All (7)' },
      { id: 'spotted', label: '✓ Spotted' },
      { id: 'orange-yellow', label: 'Yellow / Orange' },
      { id: 'black-white', label: 'Black & White' },
      { id: 'peninsula', label: 'Peninsula' }
    ]
  },
  birds: {
    id: 'birds',
    label: 'Seabirds',
    filters: [
      { id: 'all', label: 'All (12)' },
      { id: 'spotted', label: '✓ Spotted' },
      { id: 'albatross', label: 'Albatross' },
      { id: 'petrel', label: 'Petrels' },
      { id: 'white-pattern', label: 'White / Pied' },
      { id: 'shore', label: 'Shore & Colonies' }
    ]
  },
  seals: {
    id: 'seals',
    label: 'Seals',
    filters: [
      { id: 'all', label: 'All (7)' },
      { id: 'spotted', label: '✓ Spotted' },
      { id: 'pack-ice', label: 'On Sea Ice' },
      { id: 'beaches', label: 'On Beaches' },
      { id: 'spotted-coat', label: 'Spotted / Streaked' }
    ]
  },
  whales: {
    id: 'whales',
    label: 'Whales',
    filters: [
      { id: 'all', label: 'All (7)' },
      { id: 'fluke-chart', label: '🐋 Fluke ID Chart' },
      { id: 'spotted', label: '✓ Spotted' },
      { id: 'flukes', label: 'Shows Tail Fluke' },
      { id: 'tall-blow', label: 'Tall Blow' },
      { id: 'black-white', label: 'Black & White' }
    ]
  }
};

window.ANTARCTICA_SPECIES = [
  /* ===================== PENGUINS ===================== */
  {
    id: 'emperor-penguin',
    name: 'Emperor Penguin',
    scientific: 'Aptenodytes forsteri',
    category: 'penguins',
    image: './images/emperor-penguin.jpg',
    tagline: 'Tallest penguin on Earth with golden-yellow ear fade',
    tags: ['orange-yellow'],
    status: 'Endangered',
    tripFrequency: 'rare',
    size: '110–130 cm (3.6–4.3 ft)',
    weight: '22–45 kg (49–99 lb)',
    habitat: 'Fast sea ice & pack ice around Antarctica',
    bestSpotted: 'Weddell Sea, Ross Sea, or lone juveniles drifting on sea ice floes',
    bestMonths: 'Oct–Dec (chick crèches & fledging on fast ice; lone juveniles Jan–Mar)',
    idCues: [
      'Enormous stature — noticeably taller and heavier than any other penguin',
      'Pale yellow-to-orange ear patches that fade softly into the white chest (not enclosed in black)',
      'Silvery blue-grey back with black head and chin',
      'Long curved black bill with a pinkish-purple stripe along the lower jaw'
    ],
    description: 'The largest and heaviest of all living penguins, the Emperor Penguin is an icon of polar endurance. Unlike King Penguins, its golden auricular patches open broadly into its creamy upper chest without a sharp black border.',
    facts: [
      'The only penguin species that breeds during the pitch-black Antarctic winter, with males incubating a single egg on top of their feet for ~65 days without eating.',
      'Can dive deeper than any other bird — recorded down to 564 meters (1,850 ft) and holding its breath for over 20 minutes.',
      'Huddles of thousands of Emperors rotate continuously so every bird gets a turn in the warm center, where temperatures can reach 37°C (98°F).'
    ],
    similar: ['king-penguin']
  },
  {
    id: 'king-penguin',
    name: 'King Penguin',
    scientific: 'Aptenodytes patagonicus',
    category: 'penguins',
    image: './images/king-penguin.jpg',
    tagline: 'Vivid spoon-shaped orange ear patches & sleek build',
    tags: ['orange-yellow'],
    status: 'Least Concern',
    tripFrequency: 'rare',
    size: '85–95 cm (2.8–3.1 ft)',
    weight: '11–16 kg (24–35 lb)',
    habitat: 'Sub-Antarctic islands (South Georgia, Falklands)',
    bestSpotted: 'Massive colonies on flat beaches like St. Andrews Bay & Salisbury Plain',
    bestMonths: 'Year-round (Nov–Mar best for expedition visits; adults & chicks always present)',
    idCues: [
      'Bright, vivid orange spoon-shaped ear patches sharply outlined in black',
      'Rich burnt-orange upper breast that contrasts starkly with the white belly',
      'Longer, straighter, more slender bill than Emperor, with a bright orange lower mandible plate',
      'Fluffy brown "oakum boy" chicks often stand together in huge crèches'
    ],
    description: 'Second only to the Emperor in size, the King Penguin is arguably the most colorful penguin in the Southern Ocean. It gathers in breathtaking colonies numbering hundreds of thousands on ice-free Sub-Antarctic beaches.',
    facts: [
      'King Penguins have an unusual 14–16 month breeding cycle, meaning they raise at most two chicks every three years.',
      'Early sailors thought the shaggy brown chicks were a completely different species and nicknamed them "Woolly Penguins".',
      'Their orange bill plates reflect ultraviolet light, which helps them signal health and attract mates.'
    ],
    similar: ['emperor-penguin']
  },
  {
    id: 'adelie-penguin',
    name: 'Adélie Penguin',
    scientific: 'Pygoscelis adeliae',
    category: 'penguins',
    image: './images/adelie-penguin.jpg',
    tagline: 'Classic tuxedo penguin with bright white eye-ring',
    tags: ['black-white', 'peninsula'],
    status: 'Least Concern',
    tripFrequency: 'very-common',
    size: '70 cm (2.3 ft)',
    weight: '4–6 kg (9–13 lb)',
    habitat: 'Antarctic Peninsula, pack ice & rocky coasts',
    bestSpotted: 'Paulet Island, Brown Bluff, Devil Island, and drifting icebergs',
    bestMonths: 'Nov–Feb (nesting Nov; chicks Dec–Jan; fledging Feb)',
    idCues: [
      'Unmistakable crisp white ring circling each dark eye',
      'Solid jet-black head, chin, and throat with no white patches',
      'Short, stubby bill mostly covered in black feathers with a reddish base',
      'Long stiff tail feathers that drag behind when waddling'
    ],
    description: 'Feisty, curious, and full of character, the Adélie is the quintessential Antarctic penguin. Named in 1840 by French explorer Jules Dumont d’Urville after his wife, Adèle, it is a true ice-loving species closely tied to pack ice.',
    facts: [
      'Adélies build nests out of small pebbles to keep their eggs out of meltwater — and frequently steal prime stones from distracted neighbors.',
      'Despite their small size, they are famously fearless and will slap intruding skuas or even curious seals with their flippers.',
      'They migrate up to 13,000 km (8,000 miles) round-trip each year following the edge of the pack ice.'
    ],
    similar: ['chinstrap-penguin', 'gentoo-penguin']
  },
  {
    id: 'gentoo-penguin',
    name: 'Gentoo Penguin',
    scientific: 'Pygoscelis papua',
    category: 'penguins',
    image: './images/gentoo-penguin.jpg',
    tagline: 'Bright orange-red bill & white bonnet across crown',
    tags: ['orange-yellow', 'peninsula'],
    status: 'Least Concern',
    tripFrequency: 'very-common',
    size: '75–80 cm (2.5–2.6 ft)',
    weight: '5–8.5 kg (11–19 lb)',
    habitat: 'Antarctic Peninsula & Sub-Antarctic islands',
    bestSpotted: 'Neko Harbour, Cuverville Island, Port Lockroy, and Damoy Point',
    bestMonths: 'Nov–Mar (nesting Nov–Dec; chicks Jan–Feb; molting Mar)',
    idCues: [
      'Bold white triangular patch stretching across the top of the head from eye to eye like a bonnet',
      'Bright orange-red bill with a black ridge along the top',
      'Bright peach-orange webbed feet',
      'Longest tail of all penguins, sticking out prominently behind'
    ],
    description: 'The most commonly encountered penguin on Antarctic Peninsula landings, the Gentoo is immediately recognizable by its white head-band and bright carrot-orange bill. Look for their well-worn "penguin highways" carved deep into snowy hillsides.',
    facts: [
      'The fastest underwater swimmer of any bird, reaching burst speeds of up to 36 km/h (22 mph).',
      'Gentoos are expanding their range southward along the Antarctic Peninsula as sea ice declines.',
      'They make a loud, comical trumpet-like braying call with their heads tilted straight up to the sky.'
    ],
    similar: ['adelie-penguin', 'chinstrap-penguin']
  },
  {
    id: 'chinstrap-penguin',
    name: 'Chinstrap Penguin',
    scientific: 'Pygoscelis antarcticus',
    category: 'penguins',
    image: './images/chinstrap-penguin.jpg',
    tagline: 'White face with thin black helmet-strap under chin',
    tags: ['black-white', 'peninsula'],
    status: 'Least Concern',
    tripFrequency: 'very-common',
    size: '70–75 cm (2.3–2.5 ft)',
    weight: '3.5–5.5 kg (8–12 lb)',
    habitat: 'Antarctic Peninsula, South Shetland & South Sandwich Islands',
    bestSpotted: 'Half Moon Island, Deception Island (Baily Head), and Aitcho Islands',
    bestMonths: 'Nov–Feb (nesting Nov–Dec; chicks Jan; fledging Feb)',
    idCues: [
      'Thin, sharp black line running from ear to ear beneath its white chin',
      'Bright white cheeks and throat extending above the eyes',
      'Solid black bill and pale pinkish feet',
      'Often seen climbing steep, rocky slopes high above the water'
    ],
    description: 'Named for the crisp black band beneath its chin that looks like a fastened helmet strap, the Chinstrap is one of the boldest and most vocal penguins in Antarctica. They often nest on steep, windswept volcanic slopes.',
    facts: [
      'Breeding Chinstraps take over 10,000 "microsleeps" per day — each lasting just 4 seconds — adding up to about 11 hours of sleep while staying alert for skuas.',
      'Often called "Stonecracker Penguins" because their harsh, screeching calls are said to be loud enough to shatter rocks.',
      'They are agile rock climbers, using both their clawed feet and flippers to scramble up steep ice and cliffs.'
    ],
    similar: ['adelie-penguin', 'gentoo-penguin']
  },
  {
    id: 'macaroni-penguin',
    name: 'Macaroni Penguin',
    scientific: 'Eudyptes chrysolophus',
    category: 'penguins',
    image: './images/macaroni-penguin.jpg',
    tagline: 'Wild golden-orange feather crests joined at forehead',
    tags: ['orange-yellow'],
    status: 'Vulnerable',
    tripFrequency: 'uncommon',
    size: '70 cm (2.3 ft)',
    weight: '4–5.5 kg (9–12 lb)',
    habitat: 'Sub-Antarctic islands & northern Antarctic Peninsula',
    bestSpotted: 'South Georgia, Deception Island, and Elephant Island',
    bestMonths: 'Nov–Mar (nesting Nov–Dec; chicks Jan–Feb; molting Mar)',
    idCues: [
      'Flamboyant golden-yellow and orange crest plumes that join together at the center of the forehead',
      'Heavy, bulbous reddish-brown bill with a small pink fleshy triangle at the gape',
      'Intense ruby-red eyes and dark charcoal-black face',
      'Hops with both feet together over boulders rather than waddling'
    ],
    description: 'The largest of the crested penguins, the Macaroni Penguin was named by 18th-century British explorers after "Macaronis" — fashionable young men in London who wore extravagant feathered hats.',
    facts: [
      'Females lay two eggs: the first is much smaller and almost always lost or discarded, while the second larger egg is incubated.',
      'Globally, Macaronis are the most numerous penguin species, though their populations have declined in recent decades.',
      'They consume more marine krill each year than any other seabird species on the planet.'
    ],
    similar: ['gentoo-penguin']
  },
  {
    id: 'magellanic-penguin',
    name: 'Magellanic Penguin',
    scientific: 'Spheniscus magellanicus',
    category: 'penguins',
    image: './images/magellanic-penguin.jpg',
    tagline: 'Double black chest bands — spotted departing Ushuaia',
    tags: ['black-white'],
    status: 'Least Concern',
    tripFrequency: 'common',
    size: '61–76 cm (2.0–2.5 ft)',
    weight: '2.7–6.5 kg (6–14 lb)',
    habitat: 'Beagle Channel, Tierra del Fuego & southern South America',
    bestSpotted: 'Sailing out of Ushuaia through the Beagle Channel (Martillo Island)',
    bestMonths: 'Oct–Mar (breeding in Beagle Channel; chicks Dec–Jan; depart Apr)',
    idCues: [
      'Unmistakable TWO bold black bands across the white chest (a horseshoe-shaped lower band)',
      'Broad white stripe sweeping from behind the eye down the neck',
      'Small patch of bare pinkish skin around the base of the stout black bill',
      'Often seen porpoising in the Beagle Channel on Day 1 of your voyage'
    ],
    description: 'Your likely first penguin sighting of the trip! Named after explorer Ferdinand Magellan, this temperate-water penguin nests in burrows along the Beagle Channel right near Ushuaia.',
    facts: [
      'Their braying mating call sounds uncannily like a donkey, earning them the local nickname "Jackass Penguin".',
      'Pairs often return to the exact same underground burrow and the same mate for over a decade.',
      'They can swim up to 5,000 km (3,100 miles) north along the South American coast during the winter.'
    ],
    similar: ['chinstrap-penguin', 'adelie-penguin']
  },

  /* ===================== SEABIRDS ===================== */
  {
    id: 'wandering-albatross',
    name: 'Wandering Albatross',
    scientific: 'Diomedea exulans',
    category: 'birds',
    image: './images/wandering-albatross.jpg',
    tagline: 'Largest wingspan on Earth — vast white wings & pink bill',
    tags: ['albatross', 'white-pattern'],
    status: 'Vulnerable',
    tripFrequency: 'common',
    size: 'Wingspan 2.8–3.5 m (9.2–11.5 ft)',
    weight: '6–12 kg (13–26 lb)',
    habitat: 'Open Southern Ocean & Drake Passage',
    bestSpotted: 'Gliding effortlessly behind the ship in high winds across the Drake Passage',
    bestMonths: 'Nov–Mar (foraging across Drake Passage all season; courtship Nov–Dec)',
    idCues: [
      'Staggeringly huge wingspan — dwarfs every other seabird in view',
      'Mostly snow-white body and wings (adults) with black wingtips and dark trailing edges',
      'Massive pale bubblegum-pink hooked bill',
      'Glides for minutes without a single wingbeat, banking steeply over wave troughs'
    ],
    description: 'Master of the Roaring Forties and Furious Fifties, the Wandering Albatross possesses the largest wingspan of any living bird. Using dynamic soaring, it harvests wind energy off wave crests to cover hundreds of kilometers a day with almost zero effort.',
    facts: [
      'Can fly over 10,000 km (6,200 miles) in a single foraging trip and may circle Antarctica three times in a single year.',
      'Their shoulder tendons lock into place in flight, allowing them to hold their 3-meter wings straight out without muscle fatigue.',
      'They mate for life, perform elaborate bill-clacking dances on land, and can live well over 50 years.'
    ],
    similar: ['black-browed-albatross', 'southern-giant-petrel']
  },
  {
    id: 'black-browed-albatross',
    name: 'Black-browed Albatross',
    scientific: 'Thalassarche melanophris',
    category: 'birds',
    image: './images/black-browed-albatross.jpg',
    tagline: 'Stern dark "eyebrow", bright yellow bill & dark upperwings',
    tags: ['albatross', 'white-pattern'],
    status: 'Least Concern',
    tripFrequency: 'very-common',
    size: 'Wingspan 2.1–2.4 m (6.9–7.9 ft)',
    weight: '3–4.5 kg (6.6–10 lb)',
    habitat: 'Southern Ocean, Drake Passage, Falklands & South Georgia',
    bestSpotted: 'Frequently follows expedition ships across the Drake Passage',
    bestMonths: 'Oct–Mar (abundant in Drake Passage & breeding colonies all season)',
    idCues: [
      'Distinctive dark charcoal smudge through the eye giving a stern "eyebrow" look',
      'Bright yellow-orange hooked bill with a deeper rosy-orange tip (juveniles have dusky bills)',
      'Solid dark slate-black upperwings connected across the back',
      'Crisp white underwings framed by a thick, bold black border'
    ],
    description: 'The most abundant and frequently sighted albatross on Antarctic voyages, the Black-browed Albatross is a graceful ship-follower. Its bold dark-and-white wing contrast and bright yellow bill make it easy to pick out even in rough weather.',
    facts: [
      'They build tall, chimney-like mud nests lined with tussock grass and return to the exact same nest site year after year.',
      'One famous individual lived on a Scottish gannet colony in the Northern Hemisphere for over 30 years after drifting off course.',
      'They can drink pure seawater thanks to specialized salt-excreting glands above their eyes that drip brine out their nostrils.'
    ],
    similar: ['wandering-albatross', 'southern-giant-petrel']
  },
  {
    id: 'snow-petrel',
    name: 'Snow Petrel',
    scientific: 'Pagodroma nivea',
    category: 'birds',
    image: './images/snow-petrel.jpg',
    tagline: 'Pure snow-white plumage, coal-black eyes & fluttering flight',
    tags: ['petrel', 'white-pattern'],
    status: 'Least Concern',
    tripFrequency: 'common',
    size: 'Wingspan 76–79 cm (30–31 in)',
    weight: '240–460 g (8.5–16 oz)',
    habitat: 'Pack ice, icebergs & icy Antarctic coastlines',
    bestSpotted: 'Fluttering gracefully around tabular icebergs and sea ice floes',
    bestMonths: 'Nov–Mar (around pack ice & icebergs all season; nesting Nov–Feb)',
    idCues: [
      'Unmistakably pure, dazzling snow-white feathers from head to tail',
      'Jet-black eyes and tiny black bill stand out like three black dots on white',
      'Light, buoyant, bat-like fluttering flight — very different from stiff-winged gulls or terns',
      'Almost never seen far away from sea ice or icebergs'
    ],
    description: 'One of the most ethereal sights in the polar world, the Snow Petrel is pure white except for its coal-black eyes, bill, and dark grey feet. Spotting one is a classic mariner’s sign that pack ice is nearby.',
    facts: [
      'One of the southernmost breeding birds on Earth — nesting in rocky crevices up to 440 km (270 miles) inland on Antarctic mountain peaks.',
      'To defend their nest from skuas, chicks and adults can accurately spit foul-smelling orange stomach oil up to 1.5 meters.',
      'They bathe in fresh powdery snow to keep their brilliant white plumage clean.'
    ],
    similar: ['cape-petrel']
  },
  {
    id: 'cape-petrel',
    name: 'Cape Petrel (Pintado)',
    scientific: 'Daption capense',
    category: 'birds',
    image: './images/cape-petrel.jpg',
    tagline: 'Bold black-and-white checkerboard wings & solid black head',
    tags: ['petrel', 'white-pattern'],
    status: 'Least Concern',
    tripFrequency: 'very-common',
    size: 'Wingspan 81–91 cm (32–36 in)',
    weight: '380–500 g (13–18 oz)',
    habitat: 'Southern Ocean, pack ice & Antarctic Peninsula',
    bestSpotted: 'Flocking energetically in the ship’s wake — one of the easiest birds to ID!',
    bestMonths: 'Nov–Mar (abundant following ships throughout the entire season)',
    idCues: [
      'Striking black-and-white checkerboard ("pintado" / painted) pattern on upperwings and back',
      'Solid black hood covering the head and neck',
      'Crisp white belly and underwings with narrow black borders',
      'Flies with quick stiff wingbeats alternating with short glides low over the waves'
    ],
    description: 'Also known as the Pintado Petrel ("painted" in Spanish), the Cape Petrel is one of the most cheerful and unmistakable seabirds of the Southern Ocean. Large flocks often trail expedition vessels, pattering across the surface to snatch krill.',
    facts: [
      'Their dazzling checkerboard upperwings make them instantly identifiable even from the ship’s bridge in fog.',
      'During the breeding season, they feed mostly on Antarctic krill, but in winter they follow whales and ships for scraps.',
      'They form noisy, social rafts on the water and chatter loudly while competing for food.'
    ],
    similar: ['snow-petrel']
  },
  {
    id: 'southern-giant-petrel',
    name: 'Southern Giant Petrel',
    scientific: 'Macronectes giganteus',
    category: 'birds',
    image: './images/southern-giant-petrel.jpg',
    tagline: 'Hunchbacked "vulture of the south" with huge greenish-tip bill',
    tags: ['petrel'],
    status: 'Least Concern',
    tripFrequency: 'very-common',
    size: 'Wingspan 1.85–2.05 m (6.1–6.7 ft)',
    weight: '3–5 kg (6.6–11 lb)',
    habitat: 'Southern Ocean, Antarctic Peninsula & Sub-Antarctic islands',
    bestSpotted: 'Soaring near ship’s stern or scavenging near penguin & seal colonies',
    bestMonths: 'Oct–Mar (present at sea and near colonies all season)',
    idCues: [
      'Massive, heavy pale-yellow bill with a prominent tube on top and a greenish tip',
      'Thick-necked, "hunchbacked" silhouette in flight — looks heavier and stiffer than an albatross',
      'Usually mottled grey-brown with a paler head (rare pure-white morph has dark flecks)',
      'Runs awkwardly across the water with flapping wings to take off'
    ],
    description: 'Nicknamed the "Stinker" by early whalers and the "Vulture of the Southern Ocean" by naturalists, the Southern Giant Petrel is an albatross-sized apex scavenger and predator. It is equally at home patrolling penguin rookeries or gliding over storm waves.',
    facts: [
      'Unlike albatrosses, Giant Petrels have strong legs that let them walk easily on land to scavenge seal carcasses and hunt penguin chicks.',
      'About 10–15% of Antarctic populations are a striking pure-white color morph speckled with a few dark feathers.',
      'Its prominent tubular nostril gives it one of the sharpest senses of smell in the bird world.'
    ],
    similar: ['black-browed-albatross', 'south-polar-skua']
  },
  {
    id: 'south-polar-skua',
    name: 'South Polar Skua',
    scientific: 'Stercorarius maccormicki',
    category: 'birds',
    image: './images/south-polar-skua.jpg',
    tagline: 'Bold hawk-like brown gull with bright white wing flashes',
    tags: ['shore'],
    status: 'Least Concern',
    tripFrequency: 'very-common',
    size: 'Wingspan 1.3–1.4 m (4.3–4.6 ft)',
    weight: '1.1–1.5 kg (2.4–3.3 lb)',
    habitat: 'Antarctic coastline, penguin colonies & inland ice',
    bestSpotted: 'Patrolling overhead at every penguin colony on the Peninsula',
    bestMonths: 'Nov–Mar (peak Dec–Feb while patrolling active penguin rookeries)',
    idCues: [
      'Heavy, barrel-chested dark brown gull-like bird with a hooked black bill',
      'Distinctive bright white crescent flashes near the outer wingtips visible in flight',
      'Often shows a paler golden-buff head and neck contrasting with dark brown wings',
      'Powerful, agile, falcon-like flight — frequently dive-bombs intruders near its nest'
    ],
    description: 'Intelligent, fearless, and opportunistic, the South Polar Skua is the pirate of Antarctic skies. You will almost certainly see them circling above Adélie and Gentoo colonies looking for unguarded eggs or chicks.',
    facts: [
      'One of the world’s greatest migrants: after breeding in Antarctica, they fly all the way to the North Pacific and North Atlantic — a round trip of up to 64,000 km (40,000 miles)!',
      'Individuals have been spotted flying right over the geographic South Pole itself.',
      'They are master kleptoparasites, chasing other seabirds in mid-air until they drop their freshly caught fish.'
    ],
    similar: ['southern-giant-petrel']
  },
  {
    id: 'light-mantled-albatross',
    name: 'Light-mantled Sooty Albatross',
    scientific: 'Phoebetria palpebrata',
    category: 'birds',
    image: './images/light-mantled-albatross.jpg',
    tagline: 'Smoky-grey back, chocolate hood & crisp white eye-ring',
    tags: ['albatross'],
    status: 'Near Threatened',
    tripFrequency: 'uncommon',
    size: 'Wingspan 1.8–2.2 m (6.0–7.2 ft)',
    weight: '2.5–3.7 kg (5.5–8.2 lb)',
    habitat: 'Open Southern Ocean, Drake Passage & ice edge',
    bestSpotted: 'Gliding gracefully in synchronized pairs across the Drake Passage',
    bestMonths: 'Nov–Mar (courtship flights Oct–Dec; foraging at sea Jan–Mar)',
    idCues: [
      'Sooty chocolate-brown head and wings contrasting with a pale silvery-ash back ("mantle")',
      'Delicate, crisp white crescent ring circling the eye',
      'Long, slender wedge-shaped tail and ultra-narrow boomerang wings',
      'Black bill with a thin pale-blue stripe along the lower jaw'
    ],
    description: 'Widely considered the most elegant flyer in the Southern Ocean, the Light-mantled Sooty Albatross ventures further south toward the Antarctic ice edge than any other albatross.',
    facts: [
      'Pairs perform breathtaking synchronized aerial courtship flights, mirroring each other’s banked turns wingtip-to-wingtip.',
      'Unlike most albatrosses, they are surprisingly deep divers, plunging down to 12 meters (40 ft) to grab squid and krill.',
      'Their eerie, high-pitched trumpet call echoes across cliffside nesting ledges.'
    ],
    similar: ['black-browed-albatross', 'wandering-albatross']
  },
  {
    id: 'wilsons-storm-petrel',
    name: "Wilson's Storm Petrel",
    scientific: 'Oceanites oceanicus',
    category: 'birds',
    image: './images/wilsons-storm-petrel.jpg',
    tagline: 'Tiny dark sea-dancer with white rump that "walks on water"',
    tags: ['petrel', 'white-pattern'],
    status: 'Least Concern',
    tripFrequency: 'very-common',
    size: 'Wingspan 38–42 cm (15–16.5 in)',
    weight: '32–45 g (1.1–1.6 oz)',
    habitat: 'Drake Passage, Antarctic Peninsula bays & open ocean',
    bestSpotted: 'Fluttering just inches above the waves in the ship’s wake',
    bestMonths: 'Nov–Mar (breeding Nov–Feb; abundant in ship wakes all season)',
    idCues: [
      'Tiny, swallow-sized dark sooty-brown bird with a bright white U-shaped rump patch',
      'Patter-dances across the water surface with dangling legs, appearing to "walk on water"',
      'Long legs with tiny bright yellow webs between the toes (visible at close range)',
      'Bat-like fluttering flight low over wave troughs'
    ],
    description: 'Weighing barely more than a golf ball, Wilson’s Storm Petrel is one of the most abundant — and toughest — birds on Earth, thriving in the fiercest gales of the Drake Passage.',
    facts: [
      'Old-time sailors called storm petrels "Mother Carey’s Chickens" and believed they warned of approaching gales.',
      'Their habit of pattering their feet on the ocean surface inspired the name "Petrel" — after Saint Peter walking on water.',
      'Despite their tiny size, they migrate all the way from Antarctica to the North Atlantic every austral winter.'
    ],
    similar: ['cape-petrel']
  },
  {
    id: 'antarctic-shag',
    name: 'Antarctic Shag (Blue-eyed)',
    scientific: 'Leucocarbo bransfieldensis',
    category: 'birds',
    image: './images/antarctic-shag.jpg',
    tagline: 'Tuxedo cormorant with bright blue eye-rings & yellow nose knobs',
    tags: ['white-pattern', 'shore'],
    status: 'Least Concern',
    tripFrequency: 'very-common',
    size: '75–77 cm (2.5 ft)',
    weight: '2.5–3.0 kg (5.5–6.6 lb)',
    habitat: 'Antarctic Peninsula rocky coasts, islands & inshore waters',
    bestSpotted: 'Perched upright on guano-stained rocks at almost every Peninsula landing',
    bestMonths: 'Nov–Mar (present on Peninsula rocks all season; chicks Dec–Feb)',
    idCues: [
      'Glossy black back and crown with a crisp snow-white throat, chest, and belly',
      'Unmistakable bright cobalt-blue skin ring around each eye',
      'Bright golden-yellow fleshy knobs (caruncles) at the base of the bill during breeding season',
      'Flies low and straight over the water with rapid, steady wingbeats and outstretched neck'
    ],
    description: 'Also known as the Imperial or Blue-eyed Shag, this striking cormorant is a fixture of the Antarctic Peninsula. You’ll often see them standing proudly on rocky headlands or diving right beside Zodiacs.',
    facts: [
      'Unlike penguins, shags have partially wettable feathers — which reduces buoyancy so they can dive down to 116 meters (380 ft) for bottom-dwelling fish.',
      'They build neat, volcano-shaped nests out of seaweed, moss, and feathers cemented together with guano.',
      'They are the only cormorant species that lives exclusively in the Antarctic.'
    ],
    similar: ['kelp-gull']
  },
  {
    id: 'snowy-sheathbill',
    name: 'Snowy Sheathbill',
    scientific: 'Chionis albus',
    category: 'birds',
    image: './images/snowy-sheathbill.jpg',
    tagline: 'Plump all-white "Antarctic chicken" scavenging penguin colonies',
    tags: ['white-pattern', 'shore'],
    status: 'Least Concern',
    tripFrequency: 'very-common',
    size: '34–41 cm (13–16 in)',
    weight: '460–780 g (1–1.7 lb)',
    habitat: 'Penguin colonies & rocky shores of the Antarctic Peninsula',
    bestSpotted: 'Strutting boldly on foot right through Gentoo, Chinstrap & Adélie rookeries',
    bestMonths: 'Nov–Mar (most active in penguin colonies Nov–Feb during chick season)',
    idCues: [
      'Pure white, plump pigeon- or chicken-like body with a stout greenish-horn bill',
      'Warty pinkish-white fleshy skin around the face and base of the bill',
      'Strong dark-grey legs with NO webbed feet — walks and runs on land',
      'Bold, curious scavenger hanging around penguin nests and elephant seal wallows'
    ],
    description: 'Antarctica’s only true land bird! Lacking webbed feet, the Snowy Sheathbill survives by acting as the cleanup crew of penguin colonies — eating spilled krill, abandoned eggs, and anything else it can scavenge.',
    facts: [
      'They are master pickpockets: Sheathbills will literally ambush adult penguins regurgitating krill to their chicks, startling the parent so the krill drops to the ground!',
      'Early Antarctic explorers called them "Paddy Birds" or "Sore-eyed Pigeons".',
      'Despite hating to land on water, they fly across the entire stormy Drake Passage to South America for the winter.'
    ],
    similar: ['snow-petrel', 'kelp-gull']
  },
  {
    id: 'antarctic-tern',
    name: 'Antarctic Tern',
    scientific: 'Sterna vittata',
    category: 'birds',
    image: './images/antarctic-tern.jpg',
    tagline: 'Graceful pale-grey tern with black cap & bright crimson bill',
    tags: ['white-pattern', 'shore'],
    status: 'Least Concern',
    tripFrequency: 'very-common',
    size: 'Wingspan 74–79 cm (29–31 in)',
    weight: '115–170 g (4–6 oz)',
    habitat: 'Antarctic Peninsula coastlines, icebergs & rocky islets',
    bestSpotted: 'Hovering and plunge-diving beside icebergs and Zodiacs',
    bestMonths: 'Nov–Mar (breeding Dec–Feb on rocky coasts; foraging near ice all season)',
    idCues: [
      'Sleek pale pearl-grey body with a crisp jet-black cap and white cheek stripe',
      'Bright blood-red pointed bill and tiny bright-red feet',
      'Deeply forked, swallow-like white tail',
      'Buoyant, acrobatic flight — hovers briefly before plunge-diving headfirst for krill and fish'
    ],
    description: 'A dainty, fearless jewel of the icy bays, the Antarctic Tern is easy to recognize by its bright red bill, neat black cap, and deeply forked tail. Often perches in small flocks on floating brash ice.',
    facts: [
      'During nesting season, they fiercely defend their gravel scrapes by dive-bombing skuas — and occasionally hikers who wander too close!',
      'They are close cousins of the famous Arctic Tern, which actually visits Antarctica during the southern summer.',
      'Unlike Arctic Terns, Antarctic Terns stay in the Southern Hemisphere year-round.'
    ],
    similar: ['kelp-gull', 'snow-petrel']
  },
  {
    id: 'kelp-gull',
    name: 'Kelp Gull',
    scientific: 'Larus dominicanus',
    category: 'birds',
    image: './images/kelp-gull.jpg',
    tagline: 'Classic black-backed white gull with bright yellow bill & red spot',
    tags: ['white-pattern', 'shore'],
    status: 'Least Concern',
    tripFrequency: 'very-common',
    size: 'Wingspan 1.28–1.42 m (4.2–4.7 ft)',
    weight: '800–1,300 g (1.8–2.9 lb)',
    habitat: 'Beagle Channel, Antarctic Peninsula shores & rocky coasts',
    bestSpotted: 'Following the ship out of Ushuaia and patrolling Peninsula beaches',
    bestMonths: 'Year-round (common in Ushuaia & along the Peninsula Nov–Mar)',
    idCues: [
      'The ONLY true gull species breeding in Antarctica',
      'Jet-black upperwings and back ("saddle") contrasting with snow-white head, neck, and tail',
      'Stout bright-yellow bill with a distinct red spot near the tip of the lower jaw',
      'Greenish-yellow legs and webbed feet'
    ],
    description: 'Familiar yet striking against Antarctic ice, the Kelp Gull (also called the Dominican Gull after the black-and-white robes of Dominican friars) is an adaptable hunter of Antarctic limpets, mussels, and penguin eggs.',
    facts: [
      'To crack open tough Antarctic limpets and clams, Kelp Gulls carry them high into the air and drop them repeatedly onto flat coastal rocks.',
      'Look along Peninsula shorelines for piles of empty limpet shells — a sure sign of a Kelp Gull’s favorite dining rock.',
      'They are found across the entire Southern Hemisphere, from Ushuaia to New Zealand and South Africa.'
    ],
    similar: ['south-polar-skua', 'antarctic-tern']
  },

  /* ===================== SEALS ===================== */
  {
    id: 'leopard-seal',
    name: 'Leopard Seal',
    scientific: 'Hydrurga leptonyx',
    category: 'seals',
    image: './images/leopard-seal.jpg',
    tagline: 'Sinuous apex predator with huge reptilian head & spotted throat',
    tags: ['pack-ice', 'spotted-coat'],
    status: 'Least Concern',
    tripFrequency: 'common',
    size: '2.8–3.5 m (9.2–11.5 ft)',
    weight: '300–500 kg (660–1,100 lb)',
    habitat: 'Pack ice, drifting ice floes & near penguin colonies',
    bestSpotted: 'Lounging solo on ice floes during Zodiac cruises or patrolling landing beaches',
    bestMonths: 'Nov–Mar (peak Jan–Mar patrolling penguin beaches as chicks fledge)',
    idCues: [
      'Unmistakably large, flat, reptilian-looking head with a massive gaping jaw',
      'Long, sleek, serpentine body with huge front flippers',
      'Dark silver-grey back with a pale throat and belly heavily flecked with dark spots',
      'Almost always solitary — rarely seen in groups'
    ],
    description: 'Second only to the Orca as Antarctica’s top marine predator, the Leopard Seal combines chilling elegance with raw power. Females actually grow noticeably larger than males.',
    facts: [
      'Despite their fearsome reputation as penguin hunters, krill actually makes up nearly half of a Leopard Seal’s diet — filtered through specialized multi-lobed back teeth.',
      'During the breeding season, males hang upside down underwater and sing eerie, haunting trills and pulses for hours.',
      'They can burst from the water onto ice edges at speeds up to 40 km/h (25 mph).'
    ],
    similar: ['crabeater-seal', 'weddell-seal']
  },
  {
    id: 'weddell-seal',
    name: 'Weddell Seal',
    scientific: 'Leptonychotes weddellii',
    category: 'seals',
    image: './images/weddell-seal.jpg',
    tagline: 'Plump mottled seal with tiny cat-like head & gentle "smile"',
    tags: ['pack-ice', 'beaches', 'spotted-coat'],
    status: 'Least Concern',
    tripFrequency: 'very-common',
    size: '2.5–3.3 m (8.2–10.8 ft)',
    weight: '400–600 kg (880–1,320 lb)',
    habitat: 'Fast sea ice, sheltered bays & snowy beaches',
    bestSpotted: 'Dozing peacefully on snowy shores and fast ice along the Antarctic Peninsula',
    bestMonths: 'Oct–Mar (pupping Oct–Nov on fast ice; hauling out on shores Dec–Mar)',
    idCues: [
      'Plump, barrel-shaped body mottled with dark charcoal and silvery-white blotches',
      'Proportionally small, round, cat-like head with big soulful dark eyes',
      'Upturned corners of the mouth create a permanent gentle "smiling" expression',
      'Calm, docile demeanor — often sleeps unbothered on ice or snow'
    ],
    description: 'The southernmost breeding mammal on Earth, the Weddell Seal is a gentle giant of the fast ice. Its round face, mottled coat, and perpetual smile make it an instant favorite on Antarctic landings.',
    facts: [
      'Uses its forward-angled upper teeth like an ice saw to ream out breathing holes in thick sea ice — though this wears their teeth down over time.',
      'Capable of extraordinary dives to 600 meters (2,000 ft) lasting over an hour by slowing its heart rate to just 4 beats per minute.',
      'Underwater, Weddell Seals produce bizarre sci-fi laser-like chirps, whistles, and trills that can be heard right through the hull of a ship.'
    ],
    similar: ['leopard-seal', 'crabeater-seal', 'ross-seal']
  },
  {
    id: 'crabeater-seal',
    name: 'Crabeater Seal',
    scientific: 'Lobodon carcinophaga',
    category: 'seals',
    image: './images/crabeater-seal.jpg',
    tagline: 'Sleek pale silvery-tan coat, pointed snout & often in groups',
    tags: ['pack-ice'],
    status: 'Least Concern',
    tripFrequency: 'very-common',
    size: '2.3–2.6 m (7.5–8.5 ft)',
    weight: '200–300 kg (440–660 lb)',
    habitat: 'Drifting Antarctic pack ice',
    bestSpotted: 'Resting on ice floes, often in small groups of 2–10+ seals',
    bestMonths: 'Nov–Mar (most abundant on drifting pack ice Nov–Feb)',
    idCues: [
      'Uniform pale silvery-grey to creamy-blonde coat (bleached paler in summer)',
      'Slender, pointed dog-like snout — much narrower than a Weddell’s',
      'Frequently bears long parallel scars on its flanks from surviving Leopard Seal attacks',
      'Often hauled out in social groups on drifting ice floes (unlike solitary Leopard Seals)'
    ],
    description: 'Despite its misleading name, the Crabeater Seal doesn’t eat crabs at all! It is the most abundant seal on Earth and a specialist of the drifting pack ice.',
    facts: [
      'Over 90% of its diet is Antarctic krill — its intricate, multi-cusped teeth interlock like a built-in sieve to strain krill straight from mouthfuls of seawater.',
      'With an estimated population of 7 to 15 million, it is the most numerous large wild mammal on Earth after humans.',
      'On flat ice, an alarmed Crabeater can slither faster than a human can run — up to 25 km/h (15 mph)!'
    ],
    similar: ['leopard-seal', 'weddell-seal']
  },
  {
    id: 'southern-elephant-seal',
    name: 'Southern Elephant Seal',
    scientific: 'Mirounga leonina',
    category: 'seals',
    image: './images/southern-elephant-seal.jpg',
    tagline: 'Colossal beach-lounging giant — bulls have inflatable trunk',
    tags: ['beaches'],
    status: 'Vulnerable',
    tripFrequency: 'common',
    size: 'Males 4.5–5.8 m; Females 2.6–3 m',
    weight: 'Males up to 3,700 kg (8,150 lb)',
    habitat: 'Sub-Antarctic beaches & Antarctic Peninsula wallows',
    bestSpotted: 'Piled together in smelly, noisy "wallows" on gravel beaches and tussock grass',
    bestMonths: 'Oct–Mar (breeding & harems Oct–Nov; molting wallows Jan–Mar)',
    idCues: [
      'Enormous bulk — largest pinniped (seal) species on Earth',
      'Adult males ("beachmasters") sport a large inflatable trunk-like proboscis and heavily scarred neck',
      'Females and juveniles lack the trunk but have huge dark eyes and blunt snouts',
      'Often seen flicking wet sand or pebbles onto their backs while molting in dense piles'
    ],
    description: 'True titans of the Southern Ocean, Southern Elephant Seals show the greatest size difference between males and females of any mammal — huge bulls can weigh up to eight times more than females.',
    facts: [
      'World-record marine mammal divers among seals: recorded diving down to 2,388 meters (7,835 ft) and staying submerged for up to 2 hours!',
      'They spend 80–90% of their lives at sea, coming ashore only to breed and to undergo a "catastrophic molt" where they shed skin and fur in huge patches.',
      'Bull Elephant Seals roar through their inflatable noses like a diesel engine to defend harems of up to 100 females.'
    ],
    similar: ['weddell-seal']
  },
  {
    id: 'antarctic-fur-seal',
    name: 'Antarctic Fur Seal',
    scientific: 'Arctocephalus gazella',
    category: 'seals',
    image: './images/antarctic-fur-seal.jpg',
    tagline: 'Visible pointed ears, walks on all fours & thick furry mane',
    tags: ['beaches'],
    status: 'Endangered',
    tripFrequency: 'common',
    size: 'Males 1.8–2 m; Females 1.2–1.4 m',
    weight: 'Males 130–200 kg; Females 30–50 kg',
    habitat: 'Sub-Antarctic islands (South Georgia) & northern Peninsula',
    bestSpotted: 'Rocky beaches, tussock grass, and porpoising rapidly near Zodiacs',
    bestMonths: 'Nov–Mar (breeding Nov–Dec on South Georgia; bulls reach Peninsula Jan–Mar)',
    idCues: [
      'Small, visible pointed external ear flaps (all other Antarctic seals are "earless")',
      'Can rotate its hind flippers forward to prop itself upright and walk/run on all fours',
      'Pointed fox-like snout with very long pale whiskers',
      'Thick dark greyish-brown fur coat (males have a shaggy lighter mane); rare blonde morph exists'
    ],
    description: 'Actually closer cousins to sea lions than true seals, Antarctic Fur Seals are agile, vocal, and fiercely territorial during breeding season. Give bulls plenty of space on beaches — they can sprint surprisingly fast!',
    facts: [
      'Hunted to the brink of extinction in the 19th century, they staged a massive 20th-century comeback — though warming seas and krill declines have since cut their mature population by over half, to under 1 million.',
      'Roughly 1 in 1,000 Antarctic Fur Seals is born with a striking golden-blonde leucistic coat.',
      'In the water, they "porpoise" gracefully out of the waves like dolphins and sometimes "jughandle" (float with flippers looped in the air) to regulate body temperature.'
    ],
    similar: ['crabeater-seal']
  },
  {
    id: 'ross-seal',
    name: 'Ross Seal',
    scientific: 'Ommatophoca rossii',
    category: 'seals',
    image: './images/ross-seal.jpg',
    tagline: 'Rare pack-ice phantom with chunky striped neck & huge eyes',
    tags: ['pack-ice', 'spotted-coat'],
    status: 'Least Concern',
    tripFrequency: 'rare',
    size: '2.0–2.4 m (6.5–7.9 ft)',
    weight: '130–215 kg (290–475 lb)',
    habitat: 'Deep, consolidated Antarctic pack ice',
    bestSpotted: 'A rare, prized sighting deep in heavy pack ice — usually solitary',
    bestMonths: 'Jan–Feb (molting on heavy pack ice when ships can reach deep ice)',
    idCues: [
      'Thick, chunky neck marked with distinctive dark chocolate-brown vertical streaks down the throat and chest',
      'Very short, blunt snout and extraordinarily large round dark eyes (up to 7 cm across)',
      'Dark grey-brown back sharply separated from a silvery-white underside',
      'When approached, raises its head high, puffs its chest, and opens its mouth in a "singing" threat display'
    ],
    description: 'The rarest and least-known of all Antarctic seals, the Ross Seal spends almost its entire life hidden deep inside dense, impenetrable pack ice. Spotting one is a bucket-list highlight for any polar expedition!',
    facts: [
      'Known as the "Singing Seal" because it produces extraordinary siren-like trills and chugging sounds with its mouth closed, resonating through its inflated throat.',
      'Its giant eyes are adapted for hunting squid and lanternfish in the pitch-dark depths beneath thick ice.',
      'Named after Sir James Clark Ross, whose 1840s Antarctic expedition collected the very first specimen.'
    ],
    similar: ['weddell-seal']
  },
  {
    id: 'south-american-sea-lion',
    name: 'South American Sea Lion',
    scientific: 'Otaria flavescens',
    category: 'seals',
    image: './images/south-american-sea-lion.jpg',
    tagline: 'Golden-brown Beagle Channel giant with lion-like mane (bulls)',
    tags: ['beaches'],
    status: 'Least Concern',
    tripFrequency: 'very-common',
    size: 'Males 2.5–2.8 m; Females 1.8–2.0 m',
    weight: 'Males up to 350 kg; Females 150 kg',
    habitat: 'Beagle Channel rocky islets & Ushuaia coast',
    bestSpotted: 'Lounging in noisy groups on Isla de los Lobos departing Ushuaia',
    bestMonths: 'Year-round (common in Beagle Channel all season; pupping Dec–Feb)',
    idCues: [
      'Massive, broad lion-like head and thick shaggy golden-brown mane on adult males',
      'Visible small external ear flaps and ability to walk upright on all four flippers',
      'Short, blunt upturned snout — much broader and heavier than an Antarctic Fur Seal’s',
      'Warm golden-tan to dark chestnut-brown coat'
    ],
    description: 'Often the very first marine mammal you’ll see as your ship sails out of Ushuaia! Large colonies haul out on rocky islets in the Beagle Channel, barking and roaring as expedition vessels pass.',
    facts: [
      'Adult males are twice as heavy as females and sport a dramatic mane that looks unmistakably like an African lion’s.',
      'They are fast, agile swimmers that can dive over 175 meters (575 ft) to hunt squid, octopus, and fish.',
      'In Spanish they are called "Lobo Marino" — literally "Sea Wolf".'
    ],
    similar: ['antarctic-fur-seal']
  },

  /* ===================== WHALES ===================== */
  {
    id: 'humpback-whale',
    name: 'Humpback Whale',
    scientific: 'Megaptera novaeangliae',
    category: 'whales',
    image: './images/humpback-whale.jpg',
    tagline: 'Bushy blow, humped back & lifts huge black-and-white tail fluke',
    tags: ['flukes', 'black-white'],
    status: 'Least Concern',
    tripFrequency: 'very-common',
    size: '13–16 m (43–52 ft)',
    weight: '25–40 tonnes (55,000–88,000 lb)',
    habitat: 'Antarctic Peninsula bays, channels & straits',
    bestSpotted: 'Gerlache Strait, Wilhelmina Bay ("Whale-mina Bay"), and Lemaire Channel',
    bestMonths: 'Jan–Mar (peak feeding Feb–Mar in Gerlache Strait & Wilhelmina Bay)',
    idCues: [
      'Almost always lifts its massive, scalloped tail fluke high out of the water before a deep dive',
      'Short, bushy, heart-shaped blow rising 3–4 meters (10–13 ft)',
      'Small, stubby dorsal fin sitting atop a distinct hump when arching its back',
      'Enormous wing-like white-and-black pectoral fins up to a third of its body length'
    ],
    flukeId: {
      frequency: 'Almost Always',
      frequencyLevel: 'high',
      edge: 'Deeply scalloped / serrated',
      underside: 'Black to pure white (unique pattern)',
      summary: 'Jagged scalloped edge, deep V-notch, unique black-and-white underside',
      tips: [
        'Unmistakable jagged, scalloped trailing edge with a deep central notch',
        'Underside coloration ranges from all-black to dazzling white — unique to each individual like a fingerprint',
        'Usually arches its back high and lifts the tail nearly vertically before a deep dive'
      ]
    },
    description: 'The star of Antarctic whale watching! Humpbacks arrive in the Peninsula’s sheltered fjords every austral summer to feast on dense swarms of krill, frequently surfacing curiously right beside Zodiacs and ships.',
    facts: [
      'The black-and-white pattern on the underside of every Humpback’s tail fluke is as unique as a human fingerprint — scientists use citizen-science photos to track them across oceans.',
      'They cooperate in "bubble-net feeding", blowing rings of bubbles to corral krill into tight balls before lunging upward with mouths wide open.',
      'Antarctic Humpbacks migrate up to 8,000 km (5,000 miles) each way to warm tropical waters off Colombia, Ecuador, or Australia to calve.'
    ],
    similar: ['southern-right-whale', 'antarctic-minke-whale']
  },
  {
    id: 'orca',
    name: 'Orca (Killer Whale)',
    scientific: 'Orcinus orca',
    category: 'whales',
    image: './images/orca.jpg',
    tagline: 'Glossy black-and-white apex predator with towering dorsal fin',
    tags: ['black-white'],
    status: 'Data Deficient',
    tripFrequency: 'uncommon',
    size: '6–9 m (20–30 ft)',
    weight: '3.5–6 tonnes (7,700–13,200 lb)',
    habitat: 'Antarctic Peninsula, pack ice edges & open Southern Ocean',
    bestSpotted: 'Traveling in coordinated pods along ice edges and narrow channels',
    bestMonths: 'Jan–Mar (peak Feb–Mar hunting along ice edges & penguin fledging sites)',
    idCues: [
      'Unmistakable glossy jet-black back with bright white oval eye patch and white underside',
      'Tall, dramatic dorsal fin — straight and up to 1.8 m (6 ft) high in adult males; curved in females',
      'Pale grey "saddle patch" sweeping behind the dorsal fin',
      'Usually travels in tight, cohesive family pods surfacing in synchronized rhythm'
    ],
    flukeId: {
      frequency: 'Rarely (tail-slaps)',
      frequencyLevel: 'low',
      edge: 'Smooth, broad & slightly concave',
      underside: 'Bright white with thick black border',
      summary: 'Smooth edge, bright white underside framed by a bold black rim',
      tips: [
        'Rarely lifts its fluke on routine dives, though it may tail-slap loudly while hunting or socializing',
        'Crisp snow-white underside sharply outlined by a dark black trailing border and central notch',
        'Far easier to ID by its towering dorsal fin and white eye patch'
      ]
    },
    description: 'Actually the largest member of the dolphin family, the Orca is the ultimate apex predator of the Southern Ocean. Antarctica is home to at least four distinct "ecotypes" (Types A, B1, B2, and C) with different diets, eye-patch sizes, and hunting tactics.',
    facts: [
      'Pack-ice Orcas (Type B1) perform "wave-washing": swimming side-by-side toward an ice floe to create a coordinated wave that washes a resting seal straight into the water!',
      'Antarctic Orcas often develop a yellowish tint to their white patches from microscopic algae (diatoms) growing on their skin in frigid water.',
      'Pods are matriarchal, led by older females who pass down hunting strategies and unique vocal dialects across generations.'
    ],
    similar: ['antarctic-minke-whale']
  },
  {
    id: 'antarctic-minke-whale',
    name: 'Antarctic Minke Whale',
    scientific: 'Balaenoptera bonaerensis',
    category: 'whales',
    image: './images/antarctic-minke-whale.jpg',
    tagline: 'Small, sleek ice-lover with sharp pointed snout & sickle fin',
    tags: [],
    status: 'Near Threatened',
    tripFrequency: 'common',
    size: '8–10 m (26–33 ft)',
    weight: '6–10 tonnes (13,000–22,000 lb)',
    habitat: 'Pack ice, brash ice & Antarctic Peninsula bays',
    bestSpotted: 'Zipping swiftly through brash ice or "spy-hopping" curiously near ships',
    bestMonths: 'Dec–Mar (peak Jan–Mar weaving through brash ice & channels)',
    idCues: [
      'Much smaller and sleeker than Humpbacks or Fin Whales',
      'Sharply pointed, V-shaped snout breaks the surface first when surfacing',
      'Prominent curved, sickle-shaped dorsal fin appears almost simultaneously with the subtle low blow',
      'Rarely lifts its tail fluke when diving — rolls cleanly beneath the surface'
    ],
    flukeId: {
      frequency: 'Rarely',
      frequencyLevel: 'low',
      edge: 'Smooth, slender & pointed',
      underside: 'Pale grey-white with dark margins',
      summary: 'Almost never flukes; sleek pointed tips with pale grey-white underside',
      tips: [
        'Almost never raises its tail fluke before diving — rolls swiftly and cleanly underwater',
        'When briefly glimpsed during a sharp turn, look for small, slender flukes with pointed tips',
        'ID instead by its sharp V-shaped snout and prominent sickle dorsal fin'
      ]
    },
    description: 'Fast, agile, and surprisingly curious, the Antarctic Minke is the most abundant baleen whale in the Southern Ocean. Unlike larger whales, Minkes thrive deep inside sea ice, navigating narrow leads between floes.',
    facts: [
      'Often "spy-hops" vertically out of the icy water — poking its pointed head straight up to look at expedition ships and Zodiacs.',
      'Antarctic Minkes are a separate species from Common/Dwarf Minkes and lack the bright white flipper bands ("Minke mittens") seen on northern Minkes.',
      'They produce an iconic underwater vocalization nicknamed the "bio-duck" sound that puzzled sonar operators for over 50 years.'
    ],
    similar: ['humpback-whale', 'fin-whale']
  },
  {
    id: 'fin-whale',
    name: 'Fin Whale',
    scientific: 'Balaenoptera physalus',
    category: 'whales',
    image: './images/fin-whale.jpg',
    tagline: '2nd largest animal on Earth — razor-fast with tall slender blow',
    tags: ['tall-blow'],
    status: 'Vulnerable',
    tripFrequency: 'common',
    size: '20–24 m (66–79 ft)',
    weight: '50–70 tonnes (110,000–155,000 lb)',
    habitat: 'Deep open waters of Drake Passage & shelf edges',
    bestSpotted: 'Open ocean near Elephant Island, South Shetlands & the Antarctic Convergence',
    bestMonths: 'Jan–Mar (peak Feb–Mar feeding in open waters & near Elephant Island)',
    idCues: [
      'Towering, narrow inverted-cone blow rising 6–8 meters (20–26 ft) straight up',
      'Extraordinarily long, sleek dark brownish-grey back that seems to roll past forever',
      'Tall, strongly curved dorsal fin set about two-thirds down the back (appears well after the blow)',
      'Unique asymmetrical jaw coloring: right lower jaw is bright white, left lower jaw is dark grey'
    ],
    flukeId: {
      frequency: 'Rarely',
      frequencyLevel: 'low',
      edge: 'Smooth, broad & triangular',
      underside: 'White with dark grey border',
      summary: 'Almost never lifts fluke; broad smooth triangle with white underside',
      tips: [
        'Almost never shows its tail fluke on a dive — if you see a big fluke raised high, look to Humpback, Right, or Blue',
        'When rarely glimpsed, it is broad and smooth-edged with a pale white underside and dark rim',
        'ID instead by its towering 6–8 m narrow blow and long rolling back'
      ]
    },
    description: 'Nicknamed the "Greyhound of the Sea", the Fin Whale is the second-largest animal ever to live on Earth — and one of the fastest. In recent years, massive super-pods of over 100 Fin Whales have returned to feed around Elephant Island.',
    facts: [
      'Can cruise at sustained speeds of 37 km/h (23 mph) and burst even faster, easily outpacing most ships.',
      'Scientists believe its bright white right lower jaw helps startle and herd krill or schooling fish into tighter clouds when it rolls onto its right side to feed.',
      'Their deep, low-frequency calls (20 Hz) are among the loudest biological sounds in the ocean and can travel hundreds of kilometers.'
    ],
    similar: ['blue-whale', 'antarctic-minke-whale']
  },
  {
    id: 'blue-whale',
    name: 'Blue Whale',
    scientific: 'Balaenoptera musculus',
    category: 'whales',
    image: './images/blue-whale.jpg',
    tagline: 'Largest animal to ever live — towering spout & mottled blue back',
    tags: ['tall-blow', 'flukes'],
    status: 'Endangered',
    tripFrequency: 'rare',
    size: '24–30 m (79–98 ft)',
    weight: '100–170+ tonnes (220,000–375,000 lb)',
    habitat: 'Deep open Southern Ocean, South Georgia & pack ice edge',
    bestSpotted: 'Open waters around South Georgia and deep pelagic passages — a rare marvel!',
    bestMonths: 'Jan–Mar (peak Feb–Mar in deep pelagic waters & around South Georgia)',
    idCues: [
      'Colossal, straight vertical column of blow shooting 9–12 meters (30–40 ft) into the air',
      'Vast, broad mottled slate-blue and silvery-grey back',
      'Tiny, stubby, almost comically small dorsal fin set very far back near the tail',
      'Occasionally lifts its huge, broad, smooth-edged triangular fluke on deep dives'
    ],
    flukeId: {
      frequency: 'Occasionally',
      frequencyLevel: 'medium',
      edge: 'Smooth, straight triangular',
      underside: 'Mottled slate-blue & pale grey',
      summary: 'Colossal wide triangle (up to 7.6 m!), shallow notch, mottled blue-grey',
      tips: [
        'Enormous, broad triangular fluke spanning up to 7.6 meters (25 ft) tip-to-tip with a small shallow notch',
        'Lifted only moderately above the surface — rarely raised straight up like a Humpback',
        'Mottled slate-blue and silvery-grey color matches its massive rolling back'
      ]
    },
    description: 'The Antarctic Blue Whale is the largest animal ever known to have existed on Earth — heavier than any dinosaur. Seeing its massive mottled back roll through the Southern Ocean and hearing its thunderous exhale is truly unforgettable.',
    facts: [
      'A Blue Whale’s heart is roughly the size of a small golf cart and beats as slowly as 2 times per minute during a deep dive.',
      'During peak Antarctic summer feeding, a single Blue Whale can engulf up to 16 tonnes of krill in a single day.',
      'After being hunted nearly to extinction in the 20th century, Antarctic Blue Whales are slowly recovering around South Georgia and the Peninsula.'
    ],
    similar: ['fin-whale']
  },
  {
    id: 'southern-right-whale',
    name: 'Southern Right Whale',
    scientific: 'Eubalaena australis',
    category: 'whales',
    image: './images/southern-right-whale.jpg',
    tagline: 'No dorsal fin, rough white head callosities & V-shaped blow',
    tags: ['flukes'],
    status: 'Least Concern',
    tripFrequency: 'rare',
    size: '14–16 m (46–52 ft)',
    weight: '45–60 tonnes (100,000–132,000 lb)',
    habitat: 'Sub-Antarctic waters, South Georgia, Falklands & open ocean',
    bestSpotted: 'Sheltered bays of South Georgia and sub-Antarctic crossings',
    bestMonths: 'Dec–Mar (occasional in sub-Antarctic waters & South Georgia bays)',
    idCues: [
      'Completely smooth, broad black back with NO dorsal fin at all',
      'Unmistakable V-shaped double blow when viewed from front or behind',
      'Heavily arched jawline covered with rough, pale whitish-cream bumps called callosities',
      'Very broad, smooth-edged black tail flukes often raised high or held up ("sailing") in the wind'
    ],
    flukeId: {
      frequency: 'Frequently',
      frequencyLevel: 'high',
      edge: 'Very smooth, pointed tips',
      underside: 'Solid jet-black (both sides)',
      summary: 'Broad, smooth jet-black flukes with deep V-notch — never scalloped',
      tips: [
        'Very broad, smooth-edged black flukes with sharply pointed tips and a deep central notch',
        'Uniformly jet-black on both sides — lacks the scalloped edge and white mottling of a Humpback',
        'Often held upright above the waves for minutes at a time ("tail sailing" in the wind)'
      ]
    },
    description: 'Tragically named the "right" whale to hunt by early whalers because it swam slowly and floated when killed, the Southern Right Whale is now a protected, gentle giant making a strong comeback across the Southern Hemisphere.',
    facts: [
      'The pale "bonnet" and bumps (callosities) on its head are actually thickened skin patches colonized by harmless tiny whale lice that give each whale a unique pattern.',
      'Southern Right Whales sometimes engage in "tail sailing" — lifting their huge flukes upright above the water to catch the wind and glide along.',
      'Unlike Humpbacks and Fin Whales that gulp krill, Right Whales are "skim feeders", swimming slowly with mouths open through surface plankton clouds.'
    ],
    similar: ['humpback-whale']
  },
  {
    id: 'hourglass-dolphin',
    name: 'Hourglass Dolphin',
    scientific: 'Lagenorhynchus cruciger',
    category: 'whales',
    image: './images/hourglass-dolphin.jpg',
    tagline: 'Bold black-and-white hourglass flanks — Drake Passage bow-rider!',
    tags: ['black-white'],
    status: 'Least Concern',
    tripFrequency: 'uncommon',
    size: '1.6–1.9 m (5.2–6.2 ft)',
    weight: '90–120 kg (200–265 lb)',
    habitat: 'Open Southern Ocean, Drake Passage & Antarctic Convergence',
    bestSpotted: 'Sprinting alongside and bow-riding your ship in the Drake Passage!',
    bestMonths: 'Nov–Mar (spotted bow-riding in the Drake Passage all season)',
    idCues: [
      'Unmistakable bold white hourglass (or figure-eight) pattern along each glossy black flank',
      'Tall, strongly hooked ("falcate") black dorsal fin',
      'Small, stocky, energetic dolphin — often travels in lively pods of 2 to 10+',
      'Loves to race toward ships and leap cleanly through the bow wake'
    ],
    flukeId: {
      frequency: 'Never on dives',
      frequencyLevel: 'low',
      edge: 'Small, smooth & strongly curved',
      underside: 'Dark charcoal-black',
      summary: 'Never flukes on dives; tiny dark curved flukes only seen when leaping',
      tips: [
        'Never lifts its fluke before diving — only glimpsed when leaping cleanly through ship bow waves',
        'Tiny, sleek charcoal-black flukes with a shallow central notch',
        'ID by the bold white hourglass marking along its black flanks'
      ]
    },
    description: 'One of the greatest thrills of crossing the Drake Passage! The Hourglass Dolphin is the only dolphin species commonly encountered in icy Antarctic waters, and its striking black-and-white side pattern is unmistakable.',
    facts: [
      'Its scientific name "cruciger" means "cross-bearer", referring to the Maltese-cross shape formed by its black-and-white markings when viewed from directly above.',
      'They are fearless bow-riders, happily surfing the pressure waves of expedition ships even in 5-meter (16-ft) swells.',
      'They are frequently spotted swimming alongside Fin Whales and Humpback Whales to share krill and small fish.'
    ],
    similar: ['orca']
  }
];
