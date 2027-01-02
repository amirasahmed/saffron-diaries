# Saffron Diaries

Cozy cafés, found for you. Saffron Diaries helps Muslims in Central New Jersey
find warm, welcoming cafés to grab a coffee, share a meal, or just hang out.

**Live site:** https://amirasahmed.github.io/saffron-diaries/

## What's on the site

- **Home:** "Dear Diary, today I feel…" mood buttons that suggest cafés,
  Saffron Picks, an "Is it halal?" guide, and a form to suggest a spot
- **Find My Spot:** a 6-question quiz (drink, craving, mood, aesthetic,
  budget, must-haves) that ends with "Your spot is…" plus two more ideas
- **Cafés:** every café with its town, price and halal status. Each one opens
  its own diary-style page with a Google Maps button
- **Rate a Café:** pick a café, give it stars and write it up. Ratings are saved
  in your own browser and show on that café's card and page
- **My Spots:** your past quiz answers and results, saved in your own browser

## Halal statuses

| Badge | Meaning |
| --- | --- |
| Halal | I checked, and it's halal |
| Ask if halal | I haven't confirmed it yet, so ask before you order |
| Not fully halal | Some things on the menu aren't halal |

Menus change, so it's always okay to double-check with the café.

## Editing the site

Almost everything lives in **`data.js`**:

- **Cafés** (`PLACES`): name, town, description, price, halal status, quiz
  tags, moods, and diary sections like "What I ordered" and "Best seat".
  Leave a field empty and it's hidden on the site.
- **Moods** (`MOODS`): the "Dear Diary" buttons
- **Quiz** (`QUIZ`): the questions and answers

Other files:

| File | What it is |
| --- | --- |
| `index.html` | Page layout and the homepage text |
| `main.js` | How the pages, quiz and history work |
| `quiz.js` | How Find My Spot picks a café |
| `style.css` | Colors and layout (the palette is at the top) |
| `icons.js` | The hand-drawn icons |
| `public/logo.svg` | The arch window logo |
| `public/photos/` | Café photos (see the README in that folder) |
| `Logo/`, `Color Options/` | Logo files and design options |

## Running it on your computer

You need [Node.js](https://nodejs.org).

```sh
npm install
npm run dev
```

Then open http://localhost:5173.

## Publishing

```sh
npm run deploy
```

This builds the site and publishes it to GitHub Pages.

## Photos

To add a photo gallery to a café's page, put its photos in a folder named
after the café (like `~/Desktop/cafe-photos/khyber` or `~/Desktop/Khyber`), then run:

```sh
npm run photos
npm run deploy
```

This shrinks the photos so they load fast and removes hidden data like
location. Any café with photos in its folder gets the gallery.

Only use photos you took yourself or have permission to use. Restaurant
photos from Google, Yelp or Instagram belong to whoever took them.
