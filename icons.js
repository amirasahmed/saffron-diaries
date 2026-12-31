// Hand-drawn icon set: soft line art with a pastel fill, on a 32×32 grid.
const INK = '#2b2a27';
const C = {
  peach: '#f6cdb0',
  pink: '#f4c9cc',
  butter: '#f6e3a6',
  blue: '#c9dae6',
  mint: '#cfe0c3',
  chai: '#e7b98a',
  cream: '#fffdf8',
};
const line = `fill="none" stroke="${INK}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"`;
const shape = (fill) => `fill="${fill}" stroke="${INK}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"`;
const svg = (body) => `<svg viewBox="0 0 32 32" aria-hidden="true">${body}</svg>`;
const steam = (x) => `<path d="M${x} 9c-1.2-1.4 1.2-2.4 0-4.2M${x + 4} 9c-1.2-1.4 1.2-2.4 0-4.2" ${line}/>`;
const moon = `<path d="M20 5.5a10.5 10.5 0 1 0 6.5 17.2A8.5 8.5 0 0 1 20 5.5z" ${shape(C.butter)}/>
  <path d="M8 6.5l.6 1.4 1.4.6-1.4.6L8 10.5l-.6-1.4L6 8.5l1.4-.6z" fill="${INK}"/>`;

export const ICONS = {
  // "Dear Diary" moods
  tulip: svg(`<path d="M16 28V17" ${line}/>
    <path d="M16 24.5c-3.2 0-5.4-2-5.8-4.8 3.1 0 5.3 1.7 5.8 4.8z" ${shape(C.mint)}/>
    <path d="M10 8.5c0 5.3 2.6 8.5 6 8.5s6-3.2 6-8.5l-3 2.2-3-4.2-3 4.2z" ${shape(C.pink)}/>`),
  book: svg(`<path d="M4.5 9c4-1.6 8-1.2 11.5 1.6 3.5-2.8 7.5-3.2 11.5-1.6v15c-4-1.6-8-1.2-11.5 1.6C12.5 22.8 8.5 22.4 4.5 24z" ${shape(C.butter)}/>
    <path d="M16 10.6v15" ${line}/>`),
  teapot: svg(`<circle cx="16" cy="8.4" r="1.3" ${shape(C.cream)}/>
    <path d="M12 13.5c0-2.4 1.8-3.8 4-3.8s4 1.4 4 3.8" ${line}/>
    <path d="M9 14h14v3a7 7 0 0 1-14 0z" ${shape(C.blue)}/>
    <path d="M9 16c-3 0-4.2-2-4.6-4.2M23 15c3.2 0 3.6 4.6 0 5.6" ${line}/>
    <path d="M8 27h16" ${line}/>`),
  cake: svg(`<path d="M5.5 24.5v-6.5L24.5 11v13.5z" ${shape(C.butter)}/>
    <path d="M5.5 18c3 1.2 4-1 6.2 0s4.1-1 6.3 0 4-1.2 6.5-2.4" ${line}/>
    <circle cx="22.5" cy="8" r="2.2" ${shape(C.pink)}/>`),
  moon: svg(moon),

  // Drinks
  icedLatte: svg(`<path d="M10.9 15h10.2l-1 11a2 2 0 0 1-2 1.8h-4.2a2 2 0 0 1-2-1.8z" fill="${C.chai}"/>
    <rect x="12" y="10.5" width="4" height="4" rx="1" transform="rotate(-12 14 12.5)" ${shape(C.cream)}/>
    <rect x="16.5" y="12.5" width="4" height="4" rx="1" transform="rotate(10 18.5 14.5)" ${shape(C.cream)}/>
    <path d="M10 8h12l-1.6 18a2 2 0 0 1-2 1.8h-4.8a2 2 0 0 1-2-1.8z" ${line}/>
    <path d="M18.5 8l2.8-5" ${line}/>`),
  matcha: svg(`${steam(14)}
    <path d="M5.5 14h21a10.5 9.5 0 0 1-21 0z" ${shape(C.mint)}/>
    <path d="M11 27h10" ${line}/>`),
  chai: svg(`${steam(14)}
    <path d="M11 11h10c0 4-2.6 5.4-2.6 8.6s2.6 4.4 2.6 6.9H11c0-2.5 2.6-3.7 2.6-6.9S11 15 11 11z" ${shape(C.chai)}/>
    <path d="M8 27.5h16" ${line}/>`),
  turkishCoffee: svg(`<path d="M10 12h10l1.6 13a2 2 0 0 1-2 2.2h-9.2a2 2 0 0 1-2-2.2z" ${shape(C.chai)}/>
    <path d="M10 12l-2.4-1.2M20 15.5h7" ${line}/>
    <path d="M13 8c-1-1.3 1-2.2 0-3.8M17 8c-1-1.3 1-2.2 0-3.8" ${line}/>`),
  refresher: svg(`<path d="M10.2 14h11.6l-1.3 11.9a2 2 0 0 1-2 1.8h-5a2 2 0 0 1-2-1.8z" fill="${C.pink}"/>
    <path d="M9 10h14l-2 16a2 2 0 0 1-2 1.8h-6a2 2 0 0 1-2-1.8z" ${line}/>
    <path d="M14 10l-1.5-6.5" ${line}/>
    <circle cx="22.5" cy="10" r="3.6" ${shape(C.butter)}/>
    <path d="M22.5 6.4v7.2M18.9 10h7.2" stroke="${INK}" stroke-width="1.1" stroke-linecap="round"/>`),
  hotChocolate: svg(`${steam(13)}
    <path d="M7.5 12h14v8.5a5.5 5.5 0 0 1-5.5 5.5h-3a5.5 5.5 0 0 1-5.5-5.5z" ${shape(C.pink)}/>
    <path d="M21.5 14h1.6a3 3 0 0 1 0 6h-1.6" ${line}/>
    <rect x="10" y="10" width="3.6" height="3.6" rx="1.2" ${shape(C.cream)}/>
    <rect x="14.6" y="9.4" width="3.6" height="3.6" rx="1.2" ${shape(C.cream)}/>`),

  // Vibe
  candle: svg(`<path d="M16 5.5c2 2.5 2.6 4 2.6 5.2a2.6 2.6 0 0 1-5.2 0c0-1.2.6-2.7 2.6-5.2z" ${shape(C.peach)}/>
    <path d="M16 13.3v1.2" ${line}/>
    <rect x="11.5" y="14.5" width="9" height="13" rx="2" ${shape(C.butter)}/>`),
  chat: svg(`<path d="M4.5 7h12a2 2 0 0 1 2 2v5.5a2 2 0 0 1-2 2H10l-3.5 3v-3h-2a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2z" ${shape(C.pink)}/>
    <path d="M21 12.5h6a2 2 0 0 1 2 2V20a2 2 0 0 1-2 2h-1.5v3L22 22h-6.5a2 2 0 0 1-2-2v-1" ${shape(C.blue)}/>`),
  sparkle: svg(`<path d="M15 4.5c1 6.2 3 8.3 9.2 9.3-6.2 1-8.2 3-9.2 9.2-1-6.2-3-8.2-9.2-9.2 6.2-1 8.2-3.1 9.2-9.3z" ${shape(C.butter)}/>
    <path d="M24.5 20l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z" fill="${INK}"/>`),
  leaf: svg(`<path d="M7.5 24.5C7.5 14 14 7.5 25 7c0 11-6.5 17.5-17.5 17.5z" ${shape(C.mint)}/>
    <path d="M8.5 23.5L19.5 12.5" ${line}/>`),

  // Aesthetic
  bow: svg(`<path d="M15.2 15.5c-3-5-8.6-6-9.6-3.2-1 2.9 3.4 6.8 9.6 3.2zM16.8 15.5c3-5 8.6-6 9.6-3.2 1 2.9-3.4 6.8-9.6 3.2z" ${shape(C.pink)}/>
    <path d="M14.8 17.5l-3 7.5M17.2 17.5l3 7.5" ${line}/>
    <circle cx="16" cy="15.8" r="2.2" ${shape(C.pink)}/>`),
  plant: svg(`<path d="M16 20.5c0-5.2-3-8.3-7.3-8.3 0 4.3 3 7.6 7.3 8.3zM16 20.5c0-6.2 3.2-10.3 8.2-10.3 0 5.2-3.2 9.4-8.2 10.3z" ${shape(C.mint)}/>
    <path d="M10 20.5h12l-1.6 7H11.6z" ${shape(C.peach)}/>`),
  lamp: svg(`<path d="M16 3v6" ${line}/>
    <path d="M8.5 17a7.5 7.5 0 0 1 15 0z" ${shape(C.cream)}/>
    <path d="M13.5 20.5a2.5 2.5 0 0 0 5 0" ${line}/>
    <path d="M10 27h12" ${line}/>`),
  radio: svg(`<path d="M10 11l-3.5-6" ${line}/>
    <rect x="4.5" y="11" width="23" height="15.5" rx="3.5" ${shape(C.butter)}/>
    <circle cx="12" cy="18.7" r="4" ${shape(C.cream)}/>
    <circle cx="22" cy="16" r="1.4" fill="${INK}"/><circle cx="22" cy="21.4" r="1.4" fill="${INK}"/>`),
  lantern: svg(`<circle cx="16" cy="4.3" r="1.5" ${line}/>
    <path d="M11.5 9L16 6l4.5 3z" ${shape(C.cream)}/>
    <path d="M11 9h10l2 6.5-2 7.5H11l-2-7.5z" ${shape(C.peach)}/>
    <path d="M16 9v14M9.5 15.5h13" stroke="${INK}" stroke-width="1.2" stroke-linecap="round"/>
    <path d="M12 23h8l-1 3h-6z" ${shape(C.cream)}/>`),

  // Who's coming
  person: svg(`<path d="M8 27.5c0-5 3.6-8.3 8-8.3s8 3.3 8 8.3z" ${shape(C.blue)}/>
    <circle cx="16" cy="10.5" r="4.3" ${shape(C.peach)}/>`),
  besties: svg(`<path d="M4.5 26.5c0-4.2 2.6-6.8 6.3-6.8s6.2 2.6 6.2 6.8z" ${shape(C.pink)}/>
    <path d="M15 26.5c0-4.2 2.6-6.8 6.3-6.8s6.2 2.6 6.2 6.8z" ${shape(C.butter)}/>
    <circle cx="10.8" cy="12.3" r="3.5" ${shape(C.peach)}/><circle cx="21.2" cy="12.3" r="3.5" ${shape(C.peach)}/>`),
  family: svg(`<path d="M4.5 27.5c0-5.2 3.2-8.4 7.3-8.4s7.3 3.2 7.3 8.4z" ${shape(C.blue)}/>
    <path d="M18.5 27.5c0-3.6 1.9-5.8 4.3-5.8s4.3 2.2 4.3 5.8z" ${shape(C.pink)}/>
    <circle cx="11.8" cy="10.5" r="3.8" ${shape(C.peach)}/><circle cx="22.8" cy="16.6" r="2.7" ${shape(C.peach)}/>`),
  rings: svg(`<circle cx="12.5" cy="19" r="6.5" ${line}/><circle cx="19.5" cy="19" r="6.5" ${line}/>
    <path d="M12.5 12.5l-2-2.5 2-2.5 2 2.5z" ${shape(C.butter)}/>`),
  books: svg(`<rect x="5.5" y="21.5" width="21" height="5" rx="1.2" ${shape(C.blue)}/>
    <rect x="7.5" y="16.5" width="18" height="5" rx="1.2" ${shape(C.pink)}/>
    <rect x="6.5" y="11.5" width="18" height="5" rx="1.2" transform="rotate(-5 15.5 14)" ${shape(C.butter)}/>`),

  // Budget
  coin1: svg(`<circle cx="16" cy="16" r="9" ${shape(C.butter)}/><circle cx="16" cy="16" r="5.6" ${line}/>`),
  coin2: svg(`<circle cx="12" cy="18" r="7.5" ${shape(C.butter)}/><circle cx="20" cy="14" r="7.5" ${shape(C.butter)}/>
    <circle cx="20" cy="14" r="4.5" ${line}/>`),
  coin3: svg(`<ellipse cx="16" cy="24" rx="9" ry="3" ${shape(C.butter)}/>
    <path d="M7 24v-4M25 24v-4" ${line}/><ellipse cx="16" cy="20" rx="9" ry="3" ${shape(C.butter)}/>
    <path d="M7 20v-4M25 20v-4" ${line}/><ellipse cx="16" cy="16" rx="9" ry="3" ${shape(C.butter)}/>
    <path d="M24 5.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z" fill="${INK}"/>`),

  // Must-haves
  prayerMat: svg(`<rect x="8" y="3.5" width="16" height="23" rx="2" ${shape(C.blue)}/>
    <path d="M12 22.5V12.5c0-2.6 2-4.6 4-6 2 1.4 4 3.4 4 6v10z" ${shape(C.cream)}/>
    <path d="M10 29v-2.5M13.3 29v-2.5M16.6 29v-2.5M20 29v-2.5M22 29v-2.5" ${line}/>`),
  halalPlate: svg(`<circle cx="16" cy="16" r="10.5" ${shape(C.cream)}/><circle cx="16" cy="16" r="6.8" ${shape(C.mint)}/>
    <path d="M13 16.3l2.2 2.3 4-4.6" ${line}/>`),
  noAlcohol: svg(`<path d="M14 4.5h4v5l2.2 3V26a2 2 0 0 1-2 2h-4.4a2 2 0 0 1-2-2V12.5l2.2-3z" ${shape(C.blue)}/>
    <path d="M6.5 26.5L25.5 5.5" stroke="${C.cream}" stroke-width="5" stroke-linecap="round"/>
    <path d="M6.5 26.5L25.5 5.5" ${line}/>`),
  armchair: svg(`<path d="M8.5 15v-4a3 3 0 0 1 3-3h9a3 3 0 0 1 3 3v4" ${shape(C.pink)}/>
    <path d="M5.5 16a2.2 2.2 0 0 1 4.4 0v3.5h12.2V16a2.2 2.2 0 0 1 4.4 0v6.5a2 2 0 0 1-2 2h-17a2 2 0 0 1-2-2z" ${shape(C.pink)}/>
    <path d="M9 24.5v3M23 24.5v3" ${line}/>`),
  wifi: svg(`<path d="M5.5 13a15 15 0 0 1 21 0M9.3 17a9.6 9.6 0 0 1 13.4 0M13 21a4.3 4.3 0 0 1 6 0" ${line}/>
    <circle cx="16" cy="24.7" r="1.7" fill="${INK}"/>`),
  plug: svg(`<path d="M13 13V7.5M19 13V7.5" ${line}/>
    <path d="M10.5 13h11v4.5a5.5 5.5 0 0 1-11 0z" ${shape(C.butter)}/>
    <path d="M16 23v5" ${line}/>`),
  lateNight: svg(moon),
  parking: svg(`<rect x="6" y="6" width="20" height="20" rx="5.5" ${shape(C.blue)}/>
    <path d="M13 22V10.5h3.8a3.4 3.4 0 0 1 0 6.8H13" ${line}/>`),

  heart: svg(`<path d="M16 26s-9.5-5.6-9.5-12.2A5 5 0 0 1 16 11a5 5 0 0 1 9.5 2.8C25.5 20.4 16 26 16 26z" ${shape(C.pink)}/>`),
};
