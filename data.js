// All the places on the site. Add a new spot by copying an entry below.
//
// `tags` is how the quiz matches people to places: put in the exact answer
// text from QUIZ below for everything that's true of the place, e.g.
//   tags: ['Turkish or Yemeni coffee', 'Kunafa', 'Cozy and quiet', 'Warm and dim', 'Open late']
// Budget comes from `price` automatically, so don't add '$' / '$$' as a tag.
//
// Other fields:
//   area      groups places into the Gallery's filter buttons
//   featured  true = shown first in the Gallery
//   halal     true = you've confirmed it's halal (shows a green badge)
//   rating    1–5, e.g. 4.5. Leave null until you've rated it.
//   price     '$', '$$' or '$$$'. Leave null if you're not sure yet.
//   note      a heads-up shown on the card, e.g. "call ahead"
//   photo     a file in public/photos/, e.g. 'khyber.jpg' (shown at the top of the card)
//   photoCredit  who took the photo, e.g. 'Khyber Coffee & Tea House' (optional)
export const PLACES = [
  // ----- New Brunswick -----
  {
    id: 'khyber',
    name: 'Khyber Coffee & Tea House',
    town: 'New Brunswick',
    area: 'New Brunswick',
    type: 'Coffee & Tea House',
    description: "Rooh afza matcha, dirty chai, and late weekend nights.",
    tags: ['Matcha', 'Cozy and quiet'],
    featured: true,
    rating: null,
    price: null,
  },
  {
    id: 'haraz',
    name: 'Haraz Coffee House',
    town: 'New Brunswick',
    area: 'New Brunswick',
    type: 'Coffee House',
    description: "Adeni chai, comfy chairs, and a very serious pistachio milk cake.",
    tags: ['Turkish or Yemeni coffee'],
    rating: null,
    price: null,
  },
  {
    id: 'chai-chenak',
    name: 'Chai Chenak Cafe',
    town: 'New Brunswick',
    area: 'New Brunswick',
    type: 'Café',
    description: "Chai, hot parathas, and bun kababs like Karachi street food.",
    tags: ['Chai or Adeni tea'],
    rating: null,
    price: null,
  },
  {
    id: 'hidden-grounds',
    name: 'Hidden Grounds',
    town: 'New Brunswick',
    area: 'New Brunswick',
    type: 'Café',
    description: "Calm and cozy, with a honey rosebud latte.",
    tags: ['Chai or Adeni tea'],
    rating: null,
    price: null,
  },

  // ----- North Brunswick -----
  {
    id: 'shir-chai',
    name: 'Shir Chai Co',
    town: 'North Brunswick',
    area: 'North Brunswick',
    type: 'Brunch Café',
    description: "Stuffed French toast and Afghan omelets. Bring the girls.",
    tags: ['Brunch', 'Chai or Adeni tea', 'Prayer space nearby'],
    featured: true,
    rating: null,
    price: null,
  },

  // ----- South Brunswick & Franklin -----
  {
    id: 'manzil',
    name: 'Manzil Cafe',
    town: 'Kendall Park',
    area: 'South Brunswick & Franklin',
    type: 'Café',
    description: "Pink Kashmiri chai with rose petals. Study here once, stay all day.",
    tags: ['Chai or Adeni tea', 'Studying', 'Study group'],
    featured: true,
    rating: null,
    price: null,
  },
  {
    id: 'hejaz',
    name: 'Hejaz Tea and Coffee Lounge',
    town: 'Franklin Park',
    area: 'South Brunswick & Franklin',
    type: 'Tea & Coffee Lounge',
    description: "Pure elegance: the scent of oud, stunning latte art, and a room so beautiful you won't want to leave.",
    tags: ['Fancy', 'Latte art'],
    featured: true,
    rating: null,
    price: null,
  },
  {
    id: 'safwa',
    name: 'Safwa Coffee & Teahouse',
    town: 'Somerset',
    area: 'South Brunswick & Franklin',
    type: 'Coffee & Teahouse',
    description: "Mango matcha and cardamom buns. Come early, the buns sell out.",
    tags: ['Matcha', 'Something sweet'],
    featured: true,
    rating: null,
    price: null,
  },

  // ----- East Brunswick -----
  {
    id: 'habibi-motor',
    name: 'Habibi Motor Cafe',
    town: 'East Brunswick',
    area: 'East Brunswick',
    type: 'Themed Café',
    description: "Race car decor, house-made knafeh, piña colada matcha.",
    tags: ['Kunafa', 'Matcha', 'Something sweet'],
    featured: true,
    rating: null,
    price: null,
  },

  // ----- Kingston -----
  {
    id: 'seekers-house',
    name: 'Seekers House',
    town: 'Kingston',
    area: 'Kingston',
    type: 'Café',
    description: "Halva lattes downstairs, with a little bookstore and a prayer area upstairs.",
    tags: ['Prayer space nearby'],
    rating: null,
    price: null,
  },

  // ----- Edison -----
  {
    id: 'frappe-joe',
    name: 'Frappe Joe Coffee',
    town: 'Edison',
    area: 'Edison',
    type: 'Coffee & Desserts',
    description: "Butterscotch lattes and donuts worth the drive.",
    tags: ['Something sweet'],
    rating: null,
    price: null,
  },
  {
    id: 'prince-tea-house',
    name: 'Prince Tea House',
    town: 'Edison',
    area: 'Edison',
    type: 'Tea House',
    description: "Pots of tea and green tea crepe cake.",
    tags: [],
    rating: null,
    price: null,
    note: 'Not everything on the menu is halal, so ask before you order.',
  },
];

// The quiz, grouped into sections. A question with `multi: true` lets people
// pick more than one answer; those picks count double when matching.
export const QUIZ = [
  {
    section: 'Food and drinks',
    questions: [
      {
        question: 'What are you sipping?',
        options: ['Iced latte', 'Matcha', 'Chai or Adeni tea', 'Turkish or Yemeni coffee', 'Fruity refresher', 'Hot chocolate'],
      },
      {
        question: 'What are you craving?',
        options: ['Something sweet', 'Brunch', 'A full meal', 'Just a drink'],
      },
      {
        question: 'Pick a dessert',
        options: ['Kunafa', 'Cheesecake', 'Croissant', 'Tiramisu', 'Ice cream'],
      },
    ],
  },
  {
    section: 'Vibe and ambiance',
    questions: [
      {
        question: "What's the mood?",
        options: ['Cozy and quiet', 'Lively and social', 'Fancy', 'Calm and minimal'],
      },
      {
        question: 'What should it sound like?',
        options: ['Soft music', 'No music', 'Busy chatter'],
      },
      {
        question: 'Pick your lighting',
        options: ['Big sunny windows', 'Warm and dim', 'Fairy lights', 'Candlelit'],
      },
    ],
  },
  {
    section: 'Prettiness',
    questions: [
      {
        question: 'Pick your aesthetic',
        options: ['Pink and girly', 'Plants everywhere', 'Modern and neutral', 'Vintage', 'Middle Eastern-inspired'],
      },
      {
        question: 'How photo-worthy should it be?',
        options: ['Main character photoshoot', 'One cute pic', "I'm just here for the food"],
      },
      {
        question: 'What catches your eye first?',
        options: ['Latte art', 'Flower walls', 'Cute cups', 'Comfy seating'],
      },
    ],
  },
  {
    section: 'The plan',
    questions: [
      {
        question: "Who's coming?",
        options: ['Just me', 'Besties', 'Family with kids', 'My spouse', 'Study group'],
      },
      {
        question: 'What are you there for?',
        options: ['Catching up', 'Studying', 'A celebration', 'A late-night hangout'],
      },
      {
        question: "What's your budget?",
        options: ['$', '$$', '$$$'],
        budget: true,
      },
    ],
  },
  {
    section: 'Must-haves',
    questions: [
      {
        question: 'What do you need?',
        multi: true,
        options: ['Prayer space nearby', 'Fully halal menu', 'No alcohol served', 'Private seating', 'Wi-Fi and outlets', 'Open late', 'Parking'],
      },
    ],
  },
];
