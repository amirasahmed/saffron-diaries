// All the cafés on the site. Add a new one by copying an entry below.
// Leave a field empty ('' or []) and it's hidden on the site.
//
//   area         groups cafés into the Cafés page's filter buttons (a list for several)
//   address      street address for the Google Maps button (optional)
//   locations    for cafés with several spots: [{ town, address? }, ...]
//   pick         true = shown in "Saffron Picks" on the homepage
//   tags         quiz answers that are true of the café, using the exact answer
//                text from QUIZ below, e.g. 'Matcha', 'Real food', 'Cozy and quiet'.
//                Budget comes from `price`, and 'Fully halal menu' from halal:
//                'confirmed', so don't add those as tags.
//   moods        which "Dear Diary, today I feel..." buttons it shows up under
//                'exam', 'tea', 'sweet', 'late'
//   halal        'confirmed', 'no-meat' (shows as Halal: no meat on the menu), 'ask' (ask if halal)
//                or 'not-fully'
//   halalChecked when you checked, e.g. 'Dec 2026'
//   rating       1–5, e.g. 4.5 (hidden until set)
//   price        '$', '$$' or '$$$'
//   vegetarian   true = shows a "Vegetarian-friendly" label
//   boost        extra points in Find My Spot, to nudge a favorite up (or down, if negative)
//   note         a heads-up shown on the card
//   logo         the café's logo in public/photos/, shown in the arch until there are photos
//   logoFit      'contain' to show the whole logo with padding (for logos with no empty space)
//   logoBg       background color behind a 'contain' logo, to match the logo's own (default white)
//   peek         photos for the "A peek inside" section on the café's page, files in
//                public/photos/, e.g. ['khyber-inside.jpg'], or { src, credit } to credit
//                whoever took it. Hidden when empty.
//   photos       up to 3 files in public/photos/, e.g. ['khyber-1.jpg', 'khyber-2.jpg']
//   instagram    the café's Instagram profile (a button on its page)
//   ordered, skip, bestSeat, bringYour, hours   diary page sections
export const PLACES = [
  // ----- New Brunswick -----
  {
    id: 'khyber',
    logo: 'khyber-logo.jpg',
    instagram: 'https://www.instagram.com/drink.khyber/',
    name: 'Khyber Coffee & Tea House',
    town: 'New Brunswick',
    area: 'New Brunswick',
    type: 'Coffee & Tea House',
    description: 'Rooh afza matcha, dirty chai, and late weekend nights.',
    pick: true,
    tags: ['Iced latte', 'Matcha', 'Chai or Adeni tea', 'Real food', 'Cozy and quiet', 'Warm and homey', 'Open late (some nights)'],
    moods: ['tea', 'late'],
    price: '$$',
    vegetarian: true,
    halal: 'confirmed',
  },
  {
    id: 'haraz',
    instagram: 'https://www.instagram.com/harazcoffeehouse/',
    logo: 'haraz-logo.png',
    logoFit: 'contain',
    logoBg: '#020202',
    name: 'Haraz Coffee House',
    town: 'New Brunswick',
    area: 'New Brunswick',
    type: 'Coffee House',
    description: 'Adeni chai, comfy chairs, and a very serious pistachio milk cake.',
    tags: ['Iced latte', 'Chai or Adeni tea', 'Turkish or Yemeni coffee', 'A drink that\'s not too sweet', 'A dessert', 'Cozy and quiet', 'Middle Eastern-inspired', 'Open late (some nights)'],
    moods: ['sweet'],
    price: '$$',
    halal: 'confirmed',
  },
  {
    id: 'chai-chenak',
    instagram: 'https://www.instagram.com/chaichenakcafe/',
    logo: 'chai-chenak-logo.png',
    logoFit: 'contain',
    logoBg: '#c69c6d',
    name: 'Chai Chenak Cafe',
    town: 'New Brunswick',
    area: 'New Brunswick',
    type: 'Café',
    description: 'Chai, hot parathas, and bun kababs like Karachi street food.',
    tags: ['Iced latte', 'Matcha', 'Chai or Adeni tea', 'Real food', 'Fun with friends', 'Warm and homey'],
    moods: [],
    price: '$',
    vegetarian: true,
    halal: 'confirmed',
  },
  {
    id: 'hidden-grounds',
    instagram: 'https://www.instagram.com/hiddengroundscoffee/',
    logo: 'hidden-grounds-logo.png',
    logoFit: 'contain',
    name: 'Hidden Grounds',
    town: 'New Brunswick',
    area: 'New Brunswick',
    type: 'Café',
    description: 'Calm and cozy, with a honey rosebud latte.',
    tags: ['Iced latte', 'Chai or Adeni tea', 'A drink that\'s not too sweet', 'Just a drink', 'Cozy and quiet', 'Calm and minimal', 'Warm and homey'],
    moods: ['exam'],
    price: '$',
    boost: -0.5,
    halal: 'not-fully',
    note: 'Not everything on the menu is halal, so ask before you order.',
  },

  // ----- North Brunswick -----
  {
    id: 'shir-chai',
    logo: 'shir-chai-logo.png',
    logoFit: 'contain',
    instagram: 'https://www.instagram.com/shirchaico/',
    name: 'Shir Chai Co',
    town: 'North Brunswick',
    area: 'North Brunswick',
    type: 'Brunch Café',
    description: 'Stuffed French toast and Afghan omelets. Bring the girls.',
    pick: true,
    tags: ['Iced latte', 'Chai or Adeni tea', 'A drink that\'s not too sweet', 'Real food', 'Fun with friends', 'Warm and homey', 'Prayer space nearby', 'Open late (some nights)'],
    moods: ['tea', 'late'],
    price: '$$',
    halal: 'confirmed',
  },

  // ----- South Brunswick & Franklin -----
  {
    id: 'manzil',
    logo: 'manzil-logo.png',
    instagram: 'https://www.instagram.com/manzil.cafe/',
    name: 'Manzil Cafe',
    town: 'Kendall Park',
    area: 'South Brunswick & Franklin',
    type: 'Café',
    description: 'Pink Kashmiri chai with rose petals. Study here once, stay all day.',
    tags: ['Iced latte', 'Matcha', 'Chai or Adeni tea', 'Fruity drink', 'A drink that\'s not too sweet', 'Real food', 'Cozy and quiet', 'Modern and neutral'],
    moods: ['exam'],
    price: '$',
    halal: 'confirmed',
  },
  {
    id: 'hejaz',
    logo: 'hejaz-logo.png',
    logoFit: 'contain',
    instagram: 'https://www.instagram.com/hejaz.cafe/',
    name: 'Hejaz Tea and Coffee Lounge',
    town: 'Franklin Park',
    area: 'South Brunswick & Franklin',
    type: 'Tea & Coffee Lounge',
    description: "Pure elegance: the scent of oud, stunning latte art, and a room so beautiful you won't want to leave.",
    pick: true,
    tags: ['Iced latte', 'Matcha', 'Chai or Adeni tea', 'Pot of tea', 'A drink that\'s not too sweet', 'A dessert', 'Real food', 'Just a drink', 'Fancy', 'Middle Eastern-inspired', 'Open late (some nights)'],
    moods: ['tea'],
    price: '$',
    boost: -1,
    halal: 'confirmed',
  },
  {
    id: 'safwa',
    logo: 'safwa-logo.jpg',
    instagram: 'https://www.instagram.com/safwa_cafe/',
    name: 'Safwa Coffee & Teahouse',
    town: 'Somerset',
    area: 'South Brunswick & Franklin',
    type: 'Coffee & Teahouse',
    description: 'Mango matcha and cardamom buns. Come early, the buns sell out.',
    tags: ['Iced latte', 'Matcha', 'Chai or Adeni tea', 'Real food', 'Just a drink', 'Cozy and quiet', 'Warm and homey', 'Open late (some nights)'],
    moods: ['sweet', 'late'],
    price: '$',
    halal: 'confirmed',
  },
  {
    id: 'pink-pistachio',
    logo: 'pink-pistachio-logo.png',
    logoFit: 'contain',
    instagram: 'https://www.instagram.com/pinkpistachio_/',
    name: 'Pink Pistachio Cafe',
    town: 'Somerset',
    area: 'South Brunswick & Franklin',
    type: 'Café',
    description: 'Pink everything, flowers everywhere, and photo walls. Main character energy.',
    pick: true,
    price: '$$',
    tags: ['Iced latte', 'Matcha', 'Fruity drink', 'Real food', 'A dessert', 'Fancy', 'Pink and girly', 'Parking'],
    moods: [],
    halal: 'confirmed',
  },

  // ----- East Brunswick -----
  {
    id: 'habibi-motor',
    logo: 'habibi-motor-logo.png',
    logoFit: 'contain',
    instagram: 'https://www.instagram.com/habibimotorcafe/',
    name: 'Habibi Motor Cafe',
    town: 'East Brunswick',
    area: 'East Brunswick',
    type: 'Themed Café',
    description: 'Race car decor, house-made knafeh, piña colada matcha.',
    tags: ['Iced latte', 'Matcha', 'Fruity drink', 'A dessert', 'Fun with friends', 'Fun and different'],
    moods: ['sweet'],
    price: '$',
    halal: 'confirmed',
  },

  // ----- Kingston -----
  {
    id: 'seekers-house',
    logo: 'seekers-house-logo.jpg', // a still from their brand artwork
    instagram: 'https://www.instagram.com/seekers.coffee/',
    name: 'Seekers House',
    town: 'Kingston',
    area: 'Kingston',
    type: 'Café & Bookstore',
    description: 'Halva lattes downstairs, with a little bookstore and a prayer area upstairs.',
    pick: true,
    tags: ['Iced latte', 'Just a drink', 'Calm and minimal', 'Modern and neutral', 'Prayer space nearby', 'Parking'],
    moods: ['exam'],
    price: '$',
    vegetarian: true,
    halal: 'no-meat',
  },

  // ----- Edison -----
  {
    id: 'frappe-joe',
    instagram: 'https://www.instagram.com/frappe_joe/',
    logo: 'frappe-joe-logo.png',
    logoFit: 'contain',
    name: 'Frappe Joe Coffee',
    town: 'Edison',
    area: 'Edison',
    type: 'Coffee & Desserts',
    description: 'Butterscotch lattes and donuts worth the drive.',
    tags: ['Iced latte', 'Fruity drink', 'A dessert', 'Real food', 'Fun with friends', 'Fun and different'],
    moods: [],
    price: '$',
    vegetarian: true,
    halal: 'confirmed',
  },
  {
    id: 'prince-tea-house',
    instagram: 'https://www.instagram.com/princeteahouse/',
    logo: 'prince-tea-house-logo.png',
    logoFit: 'contain',
    logoBg: '#fefbf6',
    name: 'Prince Tea House',
    town: 'Edison',
    area: 'Edison',
    type: 'Tea House',
    description: 'Pots of tea and green tea crepe cake.',
    tags: ['Pot of tea', 'A drink that\'s not too sweet', 'A dessert', 'Calm and minimal', 'Warm and homey', 'Open late (some nights)', 'Outlets'],
    moods: [],
    halal: 'not-fully',
    price: '$$',
    note: 'Only a few things on the menu are halal, so ask before you order.',
  },

  // ----- Green Brook -----
  {
    id: 'faraani',
    instagram: 'https://www.instagram.com/faraanicafe/',
    logo: 'faraani-logo.png',
    name: 'Faraani Cafe',
    town: 'Green Brook',
    address: '269a US-22, Green Brook, NJ',
    area: 'Green Brook',
    type: 'Café',
    description: "Crepes, matcha, and a gorgeous room. Everything's made from scratch.",
    price: '$$',
    tags: ['Iced latte', 'Matcha', 'Real food', 'Fancy', 'Modern and neutral'],
    moods: [],
    halal: 'confirmed',
  },

  // ----- Edison & West Windsor -----
  {
    id: 'mango-mango',
    instagram: 'https://www.instagram.com/mangomangodessertusa/',
    name: 'Mango Mango',
    town: 'West Windsor',
    locations: [{ town: 'Edison' }, { town: 'West Windsor' }],
    area: ['Edison', 'West Windsor'],
    type: 'Dessert House',
    logo: 'mango-mango-logo.png',
    logoFit: 'contain',
    description: 'Mango crepe cake, sago, and fluffy mango clouds.',
    pick: true,
    tags: ['Fruity drink', 'A dessert', 'Fun with friends', 'Modern and neutral'],
    moods: ['sweet'],
    boost: 1,
    halal: 'not-fully',
    price: '$$',
    note: 'Lots of halal options, but not everything is halal, so ask before you order.',
  },

  // ----- Metuchen -----
  {
    id: 'motw',
    logo: 'motw-logo.png',
    logoFit: 'contain',
    logoBg: '#000000',
    instagram: 'https://www.instagram.com/motw.metuchen/',
    name: 'MOTW Coffee and Pastries',
    town: 'Metuchen',
    address: '349 Lake Ave Unit 105, Metuchen, NJ',
    area: 'Metuchen',
    type: 'Coffee & Pastries',
    description: 'Fruit mousses almost too pretty to eat, plus honeycomb bread.',
    price: '$',
    tags: ['Iced latte', 'Chai or Adeni tea', 'Fruity drink', 'A dessert', 'Fun with friends', 'Modern and neutral', 'Open late (some nights)'],
    moods: ['sweet'],
    halal: 'confirmed',
  },

  // ----- Highland Park -----
  {
    id: 'laila-sweets',
    instagram: 'https://www.instagram.com/lailasweetsnj/',
    name: 'Laila Sweets',
    town: 'Highland Park',
    area: 'Highland Park',
    type: 'Sweets',
    logo: 'laila-sweets-logo.png',
    logoFit: 'contain',
    description: 'Dubai chocolate crepes, waffles on a stick, and the cutest pink room.',
    tags: ['Iced latte', 'Fruity drink', 'A dessert', 'Fun with friends', 'Pink and girly', 'Parking'],
    moods: [],
    halal: 'confirmed',
    price: '$$',
  },

  // ----- Robbinsville -----
  {
    id: 'silks-and-sweets',
    logo: 'silks-and-sweets-logo.png',
    logoFit: 'contain',
    logoBg: '#000000',
    name: 'Silks and Sweets',
    town: 'Robbinsville',
    area: 'Robbinsville',
    address: '1240 US-130 #2, Robbinsville, NJ',
    type: 'Matcha & Gelato',
    description: 'A huge matcha menu, plus saffron and rose cardamom gelato made in-house.',
    tags: ['Iced latte', 'Matcha', 'A dessert', 'Just a drink', 'Fun with friends', 'Fun and different', 'Parking'],
    moods: ['sweet'],
    price: '$',
    halal: 'ask',
  },
];

// "Dear Diary, today I feel..." buttons on the homepage. `note` shows above the matches.
export const MOODS = [
  { id: 'exam', label: 'stressed, I have an exam', icon: 'book' },
  { id: 'tea', label: 'like I have tea to spill', icon: 'teapot' },
  { id: 'sweet', label: 'like a sweet treat', icon: 'cake' },
  {
    id: 'late',
    label: 'wide awake at 10pm',
    icon: 'moon',
    note: 'Late nights are mostly Thursday to Saturday, so check the hours first.',
  },
];

// Where "Know a spot? Tell me" suggestions go. Set to your email address, or
// leave empty to show a "coming soon" message.
export const SUGGEST_EMAIL = '';

// Icons are names from icons.js.
// The Find My Spot quiz. `multi: true` lets people pick more than one answer;
// `mustHave: true` answers are requirements, not just preferences;
// `only: true` on an answer means picking it shows only the cafés that match it;
// `green: true` gives an answer the green (mint) color.
export const QUIZ = [
  // weight: how much a match counts (drink and craving count double)
  {
    question: 'What are you sipping?',
    weight: 2,
    options: [
      { label: 'Iced latte', icon: 'icedLatte' },
      { label: 'Matcha', icon: 'matcha', green: true },
      { label: 'Chai or Adeni tea', icon: 'chai' },
      { label: 'Turkish or Yemeni coffee', icon: 'turkishCoffee' },
      { label: 'Fruity drink', icon: 'refresher' },
      { label: 'Pot of tea', icon: 'teapot' },
      { label: 'A drink that\'s not too sweet', icon: 'lessSweet' },
      // noDrink: drinks don't count at all; hides: answers to hide on later questions
      { label: "No drink, I'm here for the food", icon: 'croissant', noDrink: true, hides: ['Just a drink'] },
    ],
  },
  {
    question: 'What are you craving?',
    weight: 2,
    options: [
      { label: 'A dessert', icon: 'cake' },
      { label: 'Real food', icon: 'plate' },
      { label: 'Just a drink', icon: 'cup' },
    ],
  },
  {
    question: "What's the mood?",
    options: [
      { label: 'Cozy and quiet', icon: 'candle' },
      { label: 'Fun with friends', icon: 'cheers' },
      { label: 'Fancy', icon: 'sparkle' },
      { label: 'Calm and minimal', icon: 'leaf' },
    ],
  },
  {
    question: 'Pick your aesthetic',
    options: [
      { label: 'Pink and girly', icon: 'bow' },
      { label: 'Modern and neutral', icon: 'lamp' },
      { label: 'Middle Eastern-inspired', icon: 'lantern' },
      { label: 'Warm and homey', icon: 'house' },
      { label: 'Fun and different', icon: 'confetti' },
    ],
  },
  {
    question: "What's your budget?",
    budget: true,
    options: [
      { label: '$', icon: 'coin1' },
      { label: '$$', icon: 'coin2' },
    ],
  },
  {
    question: 'What do you need?',
    multi: true,
    mustHave: true,
    options: [
      { label: 'Prayer space nearby', icon: 'prayerMat' },
      { label: 'Fully halal menu', icon: 'halalPlate' },
      { label: 'Private seating', icon: 'armchair' },
      { label: 'Wi-Fi', icon: 'wifi' },
      { label: 'Outlets', icon: 'plug' },
      { label: 'Open late (some nights)', icon: 'lateNight' },
      { label: 'Parking', icon: 'parking' },
    ],
  },
];
