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

// A mug for the "Who's coming?" icons; x, y, scale place it.
function mug({ fill, x = 0, y = 0, scale = 1, steam = true }) {
  const w = (1.8 / scale).toFixed(2);
  const st = (f) => `fill="${f}" stroke="${INK}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;
  const ln = `fill="none" stroke="${INK}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;
  return `<g transform="translate(${x} ${y}) scale(${scale})">
    ${steam ? `<path d="M13 9.5c-1.1-1.3 1.1-2.2 0-3.9M17 9.5c-1.1-1.3 1.1-2.2 0-3.9" ${ln}/>` : ''}
    <path d="M21 14.5h1.6a2.9 2.9 0 0 1 0 5.8H21" ${ln}/>
    <path d="M8.5 12.5h12.5v7.5a5.5 5.5 0 0 1-5.5 5.5h-1.5A5.5 5.5 0 0 1 8.5 20z" ${st(fill)}/>
  </g>`;
}
const smallHeart = (x, y, scale) =>
  `<g transform="translate(${x} ${y}) scale(${scale})"><path d="M16 26s-9.5-5.6-9.5-12.2A5 5 0 0 1 16 11a5 5 0 0 1 9.5 2.8C25.5 20.4 16 26 16 26z" fill="${C.pink}" stroke="${INK}" stroke-width="${(1.8 / scale).toFixed(2)}" stroke-linejoin="round"/></g>`;

export const ICONS = {
  // "Dear Diary" moods
  tulip: svg(`<path d="M16 28V17" ${line}/>
    <path d="M16 24.5c-3.2 0-5.4-2-5.8-4.8 3.1 0 5.3 1.7 5.8 4.8z" ${shape(C.mint)}/>
    <path d="M10 8.5c0 5.3 2.6 8.5 6 8.5s6-3.2 6-8.5l-3 2.2-3-4.2-3 4.2z" ${shape(C.pink)}/>`),
  book: svg(`<path d="M4.5 9c4-1.6 8-1.2 11.5 1.6 3.5-2.8 7.5-3.2 11.5-1.6v15c-4-1.6-8-1.2-11.5 1.6C12.5 22.8 8.5 22.4 4.5 24z" ${shape(C.butter)}/>
    <path d="M16 10.6v15" ${line}/>`),
  teapot: svg(`<circle cx="16" cy="7.2" r="1.4" ${shape(C.cream)}/>
    <path d="M11.8 11.6c.6-2 2.2-3 4.2-3s3.6 1 4.2 3" ${shape(C.cream)}/>
    <path d="M9 18.6L4.7 12.6c-.4-.6.2-1.3.8-.9l4.4 3.2z" ${shape(C.blue)}/>
    <path d="M23.4 13.4c3 0 3.9 1.8 3.9 3.4s-1.3 3.5-4.4 4" ${line}/>
    <path d="M8 17.5c0-3.6 3.4-6 8-6s8 2.4 8 6-3.4 7-8 7-8-3.4-8-7z" ${shape(C.blue)}/>
    <path d="M16 20.4s-2.6-1.5-2.6-3.2a1.4 1.4 0 0 1 2.6-.8 1.4 1.4 0 0 1 2.6.8c0 1.7-2.6 3.2-2.6 3.2z" fill="${C.pink}" stroke="${INK}" stroke-width="1.1" stroke-linejoin="round"/>
    <path d="M10.5 27h11" ${line}/>`),
  cake: svg(`<path d="M16 5.2c.4-1.4 1.4-2 2.6-2" ${line}/>
    <path d="M9.5 18h13l-2 9h-9z" ${shape(C.peach)}/>
    <path d="M13 18.5l.6 8M16 18.5v8M19 18.5l-.6 8" stroke="${INK}" stroke-width="1.2" stroke-linecap="round"/>
    <path d="M8.6 18.2c-1.6 0-2.1-2.3-.5-3.1-.5-2.3 1.3-3.9 3.4-3.3.7-2.4 3-3.3 4.5-2.6 1.5-.7 3.8.2 4.5 2.6 2.1-.6 3.9 1 3.4 3.3 1.6.8 1.1 3.1-.5 3.1z" ${shape(C.pink)}/>
    <circle cx="16" cy="7.4" r="2.2" ${shape('#ee9ea6')}/>`),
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
  house: svg(`<path d="M5.5 15L16 6l10.5 9" ${line}/>
    <path d="M8 13.5V26a1.5 1.5 0 0 0 1.5 1.5h13A1.5 1.5 0 0 0 24 26V13.5L16 7z" ${shape(C.peach)}/>
    <path d="M16 23s-3.2-1.9-3.2-4a1.7 1.7 0 0 1 3.2-1 1.7 1.7 0 0 1 3.2 1c0 2.1-3.2 4-3.2 4z" fill="${C.pink}" stroke="${INK}" stroke-width="1.1" stroke-linejoin="round"/>`),
  confetti: svg(`<path d="M6 27l5-14 8.5 8.5z" ${shape(C.butter)}/>
    <path d="M9.2 18.2l4.6 4.6" stroke="${INK}" stroke-width="1.2" stroke-linecap="round"/>
    <path d="M17 11c1-2.5 3.5-2.5 3.5-5M21 14.5c2-1.6 4.2-.6 6-2.5" ${line}/>
    <circle cx="24.5" cy="6.5" r="1.6" fill="${C.pink}" stroke="${INK}" stroke-width="1.1"/>
    <circle cx="14" cy="6" r="1.3" fill="${C.blue}" stroke="${INK}" stroke-width="1.1"/>
    <circle cx="26" cy="19" r="1.3" fill="${C.mint}" stroke="${INK}" stroke-width="1.1"/>`),

  lessSweet: svg(`${mug({ fill: C.blue, x: -6, y: 2.5, scale: 0.92 })}
    <rect x="21.5" y="15.5" width="8" height="8" rx="2" ${shape(C.cream)}/>
    <path d="M23.8 19.5h3.4" ${line}/>`),
  croissant: svg(`<path d="M4.5 21c.5-6 5.5-11 11.5-11s11 5 11.5 11c-2.2 1.6-4.2 1.5-5.5.2-1.2 1.6-3.3 2.5-6 2.5s-4.8-.9-6-2.5c-1.3 1.3-3.3 1.4-5.5-.2z" ${shape(C.butter)}/>
    <path d="M11 12.5l2 9M16 10.5v12.5M21 12.5l-2 9" stroke="${INK}" stroke-width="1.2" stroke-linecap="round"/>`),

  camera: svg(`<path d="M11.5 9.5l1.6-2.5h5.8l1.6 2.5" ${shape(C.cream)}/>
    <rect x="4.5" y="9.5" width="23" height="16" rx="3.5" ${shape(C.peach)}/>
    <circle cx="16" cy="17.5" r="4.6" ${shape(C.cream)}/>
    <circle cx="23.5" cy="13" r="1.1" fill="${INK}"/>`),

  // Cravings
  plate: svg(`<circle cx="16" cy="17" r="8.5" ${shape(C.cream)}/><circle cx="16" cy="17" r="5" ${shape(C.peach)}/>
    <path d="M4.5 8v5.5a1.5 1.5 0 0 0 3 0V8M6 14.5V27" ${line}/>
    <path d="M27 27V8c-2 1-2.6 3.5-2.6 6.5 0 1.2.6 2 1.6 2H27" ${line}/>`),

  // Who's coming (cups instead of people)
  cup: svg(`${mug({ fill: C.peach, x: 0.5, y: 2 })}
    <path d="M8 28h16" ${line}/>`),
  cheers: svg(`<g transform="rotate(-14 9 20)">${mug({ fill: C.pink, x: -3, y: 6, scale: 0.72, steam: false })}</g>
    <g transform="rotate(14 23 20)">${mug({ fill: C.butter, x: 11, y: 6, scale: 0.72, steam: false })}</g>
    <path d="M16 4l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9z" fill="${INK}"/>`),
  bigLittleCups: svg(`${mug({ fill: C.blue, x: -3, y: 3, scale: 0.85 })}
    ${mug({ fill: C.pink, x: 14, y: 12, scale: 0.55, steam: false })}
    <path d="M4 28h24" ${line}/>`),
  cupsHeart: svg(`${mug({ fill: C.peach, x: -3, y: 8, scale: 0.66, steam: false })}
    ${mug({ fill: C.blue, x: 12, y: 8, scale: 0.66, steam: false })}
    ${smallHeart(9.5, 0, 0.42)}`),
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
