export interface PageContent {
  title: string;
  subtitle: string;
  heroImage?: string;
  intro: string;
  highlights: string[];
  tips: string[];
  facts?: { label: string; value: string }[];
}

export const infoPages: Record<string, PageContent> = {
  overview: {
    title: 'Betta Fish Overview',
    subtitle: 'A quick introduction to one of the most popular freshwater fish.',
    intro: 'Betta fish are known for their bright colors, long fins, and strong personalities. This page introduces their origin, basic needs, and why they are loved by beginners and hobbyists.',
    highlights: ['Native to shallow waters in Southeast Asia', 'Can recognize feeding routines', 'Need warm, clean, filtered water', 'Prefer space over tiny bowls'],
    tips: ['Choose a tank with at least 5 gallons of water.', 'Keep water temperature between 25 C and 28 C.', 'Provide hiding spots and resting leaves.'],
    facts: [{ label: 'Average lifespan', value: '2 to 5 years' }, { label: 'Ideal tank size', value: '5 gallons or more' }, { label: 'Water temperature', value: '25 C to 28 C' }]
  },
  history: {
    title: 'History of Betta Fish',
    subtitle: 'From rice paddies to modern aquariums.',
    intro: 'Betta fish were first observed in the rice fields, floodplains, and canals of Southeast Asia. Over time, they became popular in aquariums because of selective breeding and their dramatic appearance.',
    highlights: ['Originally found in Thailand, Cambodia, Laos, and Vietnam', 'Selective breeding produced many fin and color varieties', 'Once prized for fighting behavior, now admired for beauty'],
    tips: ['Study their natural habitat to understand their needs.', 'Breeding changed appearance, but basic care still matters.', 'Responsible fishkeeping values welfare over novelty.']
  },
  behavior: {
    title: 'Betta Behavior',
    subtitle: 'Understanding stress, flaring, and daily habits.',
    intro: 'Betta fish are curious and territorial. They may flare at mirrors or other fish, explore plants, and rest near the surface. Learning these behaviors helps owners detect stress early.',
    highlights: ['Territorial by nature', 'Often build bubble nests', 'Can become stressed by strong currents', 'Enjoy enrichment such as plants and tunnels'],
    tips: ['Do not keep two male bettas together.', 'Avoid overcrowded tanks.', 'Watch for clamped fins, hiding, or loss of appetite.']
  },
  habitat: {
    title: 'Betta Habitat Setup',
    subtitle: 'Design a safe and comfortable home.',
    intro: 'A proper habitat includes a heated aquarium, soft decorations, live or silk plants, and gentle filtration. The goal is to create a stable environment that reduces stress and supports healthy behavior.',
    highlights: ['Use a heater and thermometer', 'Avoid sharp plastic decorations', 'Add cover near the surface for resting', 'Cycle the tank before adding fish'],
    tips: ['Use dark substrate to highlight colors.', 'Keep a lid to prevent jumping.', 'Maintain gentle water flow.']
  },
  feeding: {
    title: 'Feeding Guide',
    subtitle: 'Balanced feeding keeps bettas active and healthy.',
    intro: 'Betta fish are insectivores, so they need high-protein food. Pellets made for bettas, frozen bloodworms, and brine shrimp can be used in moderation.',
    highlights: ['Feed small portions 1 to 2 times daily', 'Remove uneaten food', 'Use quality protein-rich pellets', 'Offer occasional treats'],
    tips: ['Do not overfeed.', 'Fast once a week if advised by your instructor or fish expert.', 'Observe digestion and swelling after meals.']
  },
  water: {
    title: 'Water Conditions',
    subtitle: 'Stable water prevents disease and stress.',
    intro: 'Clean, warm, and balanced water is one of the most important parts of betta care. Water quality affects appetite, fins, color, and lifespan.',
    highlights: ['Ammonia and nitrite should stay at 0', 'Use dechlorinated water', 'Check pH regularly', 'Maintain stable temperature'],
    tips: ['Test water weekly.', 'Do partial water changes instead of full resets.', 'Match new water temperature closely.']
  },
  maintenance: {
    title: 'Tank Maintenance',
    subtitle: 'Simple weekly routines make a big difference.',
    intro: 'Regular maintenance keeps the tank healthy and attractive. Cleaning should be gentle and consistent rather than aggressive or rushed.',
    highlights: ['Change 20% to 30% of water weekly', 'Rinse filter media in tank water', 'Trim dead leaves from plants', 'Vacuum waste from the substrate'],
    tips: ['Never replace all filter media at once.', 'Keep a schedule for water testing.', 'Clean algae before it spreads too much.']
  },
  types: {
    title: 'Betta Fish Types',
    subtitle: 'Explore popular fin varieties.',
    intro: 'There are many betta types based on fin shape. Common examples include veiltail, crowntail, halfmoon, plakat, and double tail.',
    highlights: ['Veiltail: flowing and common', 'Crowntail: spiky fin edges', 'Halfmoon: dramatic 180-degree tail spread', 'Plakat: shorter fins and active movement'],
    tips: ['Long-finned bettas may need gentler flow.', 'Choose a type based on care needs, not only looks.', 'Study swimming ability before buying.']
  },
  colors: {
    title: 'Betta Fish Colors',
    subtitle: 'Patterns and colors that make each fish unique.',
    intro: 'Betta fish come in solid, marble, butterfly, koi, and metallic patterns. Their colors can change slightly due to age, stress, lighting, and genetics.',
    highlights: ['Popular colors include red, blue, white, black, and yellow', 'Marble bettas can change pattern over time', 'Lighting affects visual appearance'],
    tips: ['Healthy fish usually show richer colors.', 'Avoid buying a fish only because of temporary stress colors.', 'Photograph your betta monthly to notice changes.']
  },
  breeding: {
    title: 'Breeding Basics',
    subtitle: 'A simple introduction to responsible breeding.',
    intro: 'Breeding bettas requires planning, conditioning, and separate care for the male, female, and fry. It is best treated as an advanced topic rather than a beginner activity.',
    highlights: ['Use a separate breeding tank', 'Condition parents with quality food', 'Watch the bubble nest process', 'Prepare grow-out space for fry'],
    tips: ['Do not breed unhealthy fish.', 'Research genetics and aggression.', 'Separate fish when signs of danger appear.']
  },
  diseases: {
    title: 'Common Diseases',
    subtitle: 'Recognize early warning signs.',
    intro: 'Betta fish may experience fin rot, ich, swim bladder issues, velvet, fungal infections, and stress-related illness. Early detection leads to better recovery.',
    highlights: ['Loss of appetite can signal illness', 'Damaged fins need immediate observation', 'White spots can indicate ich', 'Lethargy often points to poor water or stress'],
    tips: ['Quarantine new fish if possible.', 'Keep water clean before reaching for medication.', 'Photograph symptoms to monitor changes.']
  },
  treatment: {
    title: 'Treatment and Prevention',
    subtitle: 'Prevention is always easier than cure.',
    intro: 'Most health problems can be prevented by proper water quality, good nutrition, and stress reduction. Treatment depends on the symptom and should be approached carefully.',
    highlights: ['Clean water supports healing', 'Hospital tanks can help isolate treatment', 'Salt and medication must be used correctly', 'Observation is key'],
    tips: ['Avoid mixing many medicines at once.', 'Read dosage instructions carefully.', 'Research the condition before medicating.']
  },
  faq: {
    title: 'Frequently Asked Questions',
    subtitle: 'Quick answers for common beginner concerns.',
    intro: 'This section answers the most common questions beginners ask about tank size, food, tank mates, filters, and water changes.',
    highlights: ['Can bettas live in bowls? Not recommended.', 'How often should I feed? Usually 1 to 2 times a day.', 'Can they live with other fish? Sometimes, depending on temperament and setup.'],
    tips: ['Use this page for fast review before caring tasks.', 'Compare advice from multiple trusted sources.', 'When unsure, prioritize water quality and low stress.']
  },
  equipment: {
    title: 'Equipment Guide',
    subtitle: 'The basic tools every betta owner should know.',
    intro: 'This guide covers tanks, heaters, filters, thermometers, water conditioners, test kits, plants, and maintenance tools.',
    highlights: ['Heater', 'Filter with gentle flow', 'Water test kit', 'Gravel vacuum', 'Water conditioner'],
    tips: ['Buy equipment based on tank size.', 'Avoid decorations with sharp edges.', 'Keep backup conditioner and food at home.']
  }
};

export const galleryImages = [
  'Royal blue halfmoon betta with flowing fins',
  'Red crowntail betta in a planted aquarium',
  'Koi betta resting on a leaf hammock',
  'White dumbo betta near driftwood',
  'Yellow plakat betta in a nano tank',
  'Black orchid betta with dramatic contrast'
];

export const featuredCards = [
  { title: 'Care Guides', description: 'Learn habitat setup, feeding, water quality, and maintenance routines.', route: '/habitat' },
  { title: 'Fish Types', description: 'Explore fin varieties and identify which type fits your tank goals.', route: '/types' },
  { title: 'Health Help', description: 'Spot stress signs, common diseases, and ways to prevent problems.', route: '/diseases' },
  { title: 'Store Locator', description: 'View aquarium shop examples and a map-based resource page.', route: '/store' }
];

export const storeLocations = [
  {
    name: 'AquaZone Manila',
    city: 'Quezon City',
    description: 'Sample store for aquarium tools, food, and beginner equipment.',
    lat: 14.676,
    lng: 121.0437
  },
  {
    name: 'Fin & Leaf Aquatics',
    city: 'Makati',
    description: 'Sample shop featuring planted tank supplies and betta accessories.',
    lat: 14.5547,
    lng: 121.0244
  },
  {
    name: 'Betta Corner',
    city: 'Pasig',
    description: 'Sample educational listing for fish food, heaters, and decor.',
    lat: 14.5764,
    lng: 121.0851
  }
];
