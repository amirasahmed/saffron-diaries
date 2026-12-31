// All the cafés on the site. Add a new one by copying an entry below.
// Leave a field empty ('' or []) and it's hidden on the site.
//
//   area         groups cafés into the Cafés page's filter buttons
//   pick         true = shown in "Saffron Picks" on the homepage
//   tags         quiz answers that are true of the café, using the exact answer
//                text from QUIZ below, e.g. 'Matcha', 'Cozy and quiet', 'Besties'.
//                Budget comes from `price`, so don't add '$' as a tag.
//   moods        which "Dear Diary, today I feel..." buttons it shows up under:
//                'romanticize', 'exam', 'tea', 'sweet', 'late'
//   halal        'confirmed', 'ask' (ask the café) or 'not-fully'
//   halalChecked when you checked, e.g. 'Dec 2026'
//   rating       1–5, e.g. 4.5 (hidden until set)
//   price        '$', '$$' or '$$$'
//   note         a heads-up shown on the card
//   photos       up to 3 files in public/photos/, e.g. ['khyber-1.jpg', 'khyber-2.jpg']
//   ordered, skip, bestSeat, bringYour, hours   diary page sections
export const PLACES = [
  // ----- New Brunswick -----
  {
    id: 'khyber',
    name: 'Khyber Coffee & Tea House',
    town: 'New Brunswick',
    area: 'New Brunswick',
    type: 'Coffee & Tea House',
    description: 'Rooh afza matcha, dirty chai, and late weekend nights.',
    pick: true,
    tags: ['Matcha', 'Cozy and quiet'],
    moods: ['tea', 'late'], // "late weekend nights"
    halal: 'ask',
  },
  {
    id: 'haraz',
    name: 'Haraz Coffee House',
    town: 'New Brunswick',
    area: 'New Brunswick',
    type: 'Coffee House',
    description: 'Adeni chai, comfy chairs, and a very serious pistachio milk cake.',
    tags: ['Turkish or Yemeni coffee', 'Chai or Adeni tea'],
    moods: ['romanticize', 'sweet'], // "beautiful decor", pistachio milk cake
    halal: 'ask',
  },
  {
    id: 'chai-chenak',
    name: 'Chai Chenak Cafe',
    town: 'New Brunswick',
    area: 'New Brunswick',
    type: 'Café',
    description: 'Chai, hot parathas, and bun kababs like Karachi street food.',
    tags: ['Chai or Adeni tea'],
    moods: [],
    halal: 'ask',
  },
  {
    id: 'hidden-grounds',
    name: 'Hidden Grounds',
    town: 'New Brunswick',
    area: 'New Brunswick',
    type: 'Café',
    description: 'Calm and cozy, with a honey rosebud latte.',
    tags: ['Chai or Adeni tea', 'Cozy and quiet'],
    moods: ['exam'], // "calm and cozy"
    halal: 'ask',
  },

  // ----- North Brunswick -----
  {
    id: 'shir-chai',
    name: 'Shir Chai Co',
    town: 'North Brunswick',
    area: 'North Brunswick',
    type: 'Brunch Café',
    description: 'Stuffed French toast and Afghan omelets. Bring the girls.',
    pick: true,
    tags: ['Chai or Adeni tea', 'Besties', 'Prayer space nearby', 'Fully halal menu'],
    moods: ['tea'], // "bring the girls"
    halal: 'confirmed',
  },

  // ----- South Brunswick & Franklin -----
  {
    id: 'manzil',
    name: 'Manzil Cafe',
    town: 'Kendall Park',
    area: 'South Brunswick & Franklin',
    type: 'Café',
    description: 'Pink Kashmiri chai with rose petals. Study here once, stay all day.',
    pick: true,
    tags: ['Chai or Adeni tea', 'Study group'],
    moods: ['exam'], // "study here once, stay all day"
    halal: 'ask',
  },
  {
    id: 'hejaz',
    name: 'Hejaz Tea and Coffee Lounge',
    town: 'Franklin Park',
    area: 'South Brunswick & Franklin',
    type: 'Tea & Coffee Lounge',
    description: "Pure elegance: the scent of oud, stunning latte art, and a room so beautiful you won't want to leave.",
    pick: true,
    tags: ['Fancy'],
    moods: ['romanticize'], // "looks like a movie set"
    halal: 'ask',
  },
  {
    id: 'safwa',
    name: 'Safwa Coffee & Teahouse',
    town: 'Somerset',
    area: 'South Brunswick & Franklin',
    type: 'Coffee & Teahouse',
    description: 'Mango matcha and cardamom buns. Come early, the buns sell out.',
    pick: true,
    tags: ['Matcha'],
    moods: ['sweet'], // cardamom buns
    halal: 'ask',
  },

  // ----- East Brunswick -----
  {
    id: 'habibi-motor',
    name: 'Habibi Motor Cafe',
    town: 'East Brunswick',
    area: 'East Brunswick',
    type: 'Themed Café',
    description: 'Race car decor, house-made knafeh, piña colada matcha.',
    pick: true,
    tags: ['Matcha', 'Fruity refresher'],
    moods: ['sweet'], // house-made knafeh
    halal: 'ask',
  },

  // ----- Kingston -----
  {
    id: 'seekers-house',
    name: 'Seekers House',
    town: 'Kingston',
    area: 'Kingston',
    type: 'Café & Bookstore',
    description: 'Halva lattes downstairs, with a little bookstore and a prayer area upstairs.',
    tags: ['Prayer space nearby'],
    moods: [],
    halal: 'ask',
  },

  // ----- Edison -----
  {
    id: 'frappe-joe',
    name: 'Frappe Joe Coffee',
    town: 'Edison',
    area: 'Edison',
    type: 'Coffee & Desserts',
    description: 'Butterscotch lattes and donuts worth the drive.',
    tags: [],
    moods: ['sweet'], // donuts
    halal: 'ask',
  },
  {
    id: 'prince-tea-house',
    name: 'Prince Tea House',
    town: 'Edison',
    area: 'Edison',
    type: 'Tea House',
    description: 'Pots of tea and green tea crepe cake.',
    tags: [],
    moods: ['sweet'], // green tea crepe cake
    halal: 'not-fully',
    note: 'Not everything on the menu is halal, so ask before you order.',
  },
];

// "Dear Diary, today I feel..." buttons on the homepage
export const MOODS = [
  { id: 'romanticize', label: 'like romanticizing my life', icon: '🌷' },
  { id: 'exam', label: 'stressed, I have an exam', icon: '📚' },
  { id: 'tea', label: 'like I have tea to spill', icon: '🫖' },
  { id: 'sweet', label: 'like a sweet treat', icon: '🍰' },
  { id: 'late', label: 'wide awake at 10pm', icon: '🌙' },
];

// Where "Know a spot? Tell me" suggestions go. Set to your email address, or
// leave empty to show a "coming soon" message.
export const SUGGEST_EMAIL = '';

// The Find My Spot quiz. `multi: true` lets people pick more than one answer;
// `green: true` gives an answer the green (mint) color.
export const QUIZ = [
  {
    question: 'What are you sipping?',
    options: [
      { label: 'Iced latte', icon: '🧊' },
      { label: 'Matcha', icon: '🍵', green: true },
      { label: 'Chai or Adeni tea', icon: '🫖' },
      { label: 'Turkish or Yemeni coffee', icon: '☕' },
      { label: 'Fruity refresher', icon: '🍓' },
      { label: 'Hot chocolate', icon: '🍫' },
    ],
  },
  {
    question: "What's the mood?",
    options: [
      { label: 'Cozy and quiet', icon: '🕯️' },
      { label: 'Lively and social', icon: '🎉' },
      { label: 'Fancy', icon: '✨' },
      { label: 'Calm and minimal', icon: '🤍' },
    ],
  },
  {
    question: 'Pick your aesthetic',
    options: [
      { label: 'Pink and girly', icon: '🎀' },
      { label: 'Plants everywhere', icon: '🪴' },
      { label: 'Modern and neutral', icon: '🪞' },
      { label: 'Vintage', icon: '📻' },
      { label: 'Middle Eastern-inspired', icon: '🕌' },
    ],
  },
  {
    question: "Who's coming?",
    options: [
      { label: 'Just me', icon: '🙋‍♀️' },
      { label: 'Besties', icon: '👯‍♀️' },
      { label: 'Family with kids', icon: '👨‍👩‍👧' },
      { label: 'My spouse', icon: '💞' },
      { label: 'Study group', icon: '📚' },
    ],
  },
  {
    question: "What's your budget?",
    budget: true,
    options: [
      { label: '$', icon: '🪙' },
      { label: '$$', icon: '💵' },
      { label: '$$$', icon: '💎' },
    ],
  },
  {
    question: 'What do you need?',
    multi: true,
    options: [
      { label: 'Prayer space nearby', icon: '🤲' },
      { label: 'Fully halal menu', icon: '✅' },
      { label: 'No alcohol served', icon: '🚫' },
      { label: 'Private seating', icon: '🛋️' },
      { label: 'Wi-Fi and outlets', icon: '🔌' },
      { label: 'Open late', icon: '🌙' },
      { label: 'Parking', icon: '🅿️' },
    ],
  },
];
