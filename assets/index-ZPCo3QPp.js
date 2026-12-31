(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var e=[{id:`khyber`,name:`Khyber Coffee & Tea House`,town:`New Brunswick`,area:`New Brunswick`,type:`Coffee & Tea House`,description:`Rooh afza matcha, dirty chai, and late weekend nights.`,pick:!0,tags:[`Matcha`,`Cozy and quiet`,`Open late (some nights)`],moods:[`tea`,`late`],price:`$$`,halal:`ask`},{id:`haraz`,name:`Haraz Coffee House`,town:`New Brunswick`,area:`New Brunswick`,type:`Coffee House`,description:`Adeni chai, comfy chairs, and a very serious pistachio milk cake.`,tags:[`Turkish or Yemeni coffee`,`Chai or Adeni tea`,`Middle Eastern-inspired`,`Open late (some nights)`],moods:[`romanticize`,`sweet`],price:`$$`,halal:`ask`},{id:`chai-chenak`,name:`Chai Chenak Cafe`,town:`New Brunswick`,area:`New Brunswick`,type:`Café`,description:`Chai, hot parathas, and bun kababs like Karachi street food.`,tags:[`Chai or Adeni tea`],moods:[],price:`$`,halal:`ask`},{id:`hidden-grounds`,name:`Hidden Grounds`,town:`New Brunswick`,area:`New Brunswick`,type:`Café`,description:`Calm and cozy, with a honey rosebud latte.`,tags:[`Cozy and quiet`],moods:[`exam`],price:`$`,halal:`ask`},{id:`shir-chai`,name:`Shir Chai Co`,town:`North Brunswick`,area:`North Brunswick`,type:`Brunch Café`,description:`Stuffed French toast and Afghan omelets. Bring the girls.`,pick:!0,tags:[`Chai or Adeni tea`,`Besties`,`Prayer space nearby`,`Open late (some nights)`],moods:[`tea`,`late`],price:`$$`,halal:`confirmed`},{id:`manzil`,name:`Manzil Cafe`,town:`Kendall Park`,area:`South Brunswick & Franklin`,type:`Café`,description:`Pink Kashmiri chai with rose petals. Study here once, stay all day.`,pick:!0,tags:[`Chai or Adeni tea`,`Cozy and quiet`],moods:[`exam`],price:`$`,halal:`ask`},{id:`hejaz`,name:`Hejaz Tea and Coffee Lounge`,town:`Franklin Park`,area:`South Brunswick & Franklin`,type:`Tea & Coffee Lounge`,description:`Pure elegance: the scent of oud, stunning latte art, and a room so beautiful you won't want to leave.`,pick:!0,tags:[`Fancy`,`Middle Eastern-inspired`,`Besties`,`Open late (some nights)`],moods:[`romanticize`,`tea`],price:`$`,halal:`ask`},{id:`safwa`,name:`Safwa Coffee & Teahouse`,town:`Somerset`,area:`South Brunswick & Franklin`,type:`Coffee & Teahouse`,description:`Mango matcha and cardamom buns. Come early, the buns sell out.`,pick:!0,tags:[`Matcha`,`Open late (some nights)`],moods:[`sweet`,`late`],price:`$`,halal:`ask`},{id:`habibi-motor`,name:`Habibi Motor Cafe`,town:`East Brunswick`,area:`East Brunswick`,type:`Themed Café`,description:`Race car decor, house-made knafeh, piña colada matcha.`,pick:!0,tags:[`Matcha`,`Fruity refresher`],moods:[`sweet`],price:`$`,halal:`ask`},{id:`seekers-house`,name:`Seekers House`,town:`Kingston`,area:`Kingston`,type:`Café & Bookstore`,description:`Halva lattes downstairs, with a little bookstore and a prayer area upstairs.`,tags:[`Calm and minimal`,`Modern and neutral`,`Prayer space nearby`,`Parking`],moods:[`romanticize`,`exam`],price:`$`,halal:`ask`},{id:`frappe-joe`,name:`Frappe Joe Coffee`,town:`Edison`,area:`Edison`,type:`Coffee & Desserts`,description:`Butterscotch lattes and donuts worth the drive.`,tags:[],moods:[],price:`$`,halal:`ask`},{id:`prince-tea-house`,name:`Prince Tea House`,town:`Edison`,area:`Edison`,type:`Tea House`,description:`Pots of tea and green tea crepe cake.`,tags:[`Open late (some nights)`,`Outlets`],moods:[],halal:`not-fully`,note:`Not everything on the menu is halal, so ask before you order.`}],t=[{id:`romanticize`,label:`like romanticizing my life`,icon:`tulip`},{id:`exam`,label:`stressed, I have an exam`,icon:`book`},{id:`tea`,label:`like I have tea to spill`,icon:`teapot`},{id:`sweet`,label:`like a sweet treat`,icon:`cake`},{id:`late`,label:`wide awake at 10pm`,icon:`moon`,note:`Late nights are mostly Thursday to Saturday, so check the hours first.`}],n=[{question:`What are you sipping?`,options:[{label:`Iced latte`,icon:`icedLatte`},{label:`Matcha`,icon:`matcha`,green:!0},{label:`Chai or Adeni tea`,icon:`chai`},{label:`Turkish or Yemeni coffee`,icon:`turkishCoffee`},{label:`Fruity refresher`,icon:`refresher`},{label:`Hot chocolate`,icon:`hotChocolate`}]},{question:`What's the mood?`,options:[{label:`Cozy and quiet`,icon:`candle`},{label:`Lively and social`,icon:`chat`},{label:`Fancy`,icon:`sparkle`},{label:`Calm and minimal`,icon:`leaf`}]},{question:`Pick your aesthetic`,options:[{label:`Pink and girly`,icon:`bow`},{label:`Plants everywhere`,icon:`plant`},{label:`Modern and neutral`,icon:`lamp`},{label:`Vintage`,icon:`radio`},{label:`Middle Eastern-inspired`,icon:`lantern`}]},{question:`Who's coming?`,options:[{label:`Just me`,icon:`person`},{label:`Besties`,icon:`besties`},{label:`Family with kids`,icon:`family`},{label:`My spouse`,icon:`rings`},{label:`Study group`,icon:`books`}]},{question:`What's your budget?`,budget:!0,options:[{label:`$`,icon:`coin1`},{label:`$$`,icon:`coin2`},{label:`$$$`,icon:`coin3`}]},{question:`What do you need?`,multi:!0,mustHave:!0,options:[{label:`Prayer space nearby`,icon:`prayerMat`},{label:`Fully halal menu`,icon:`halalPlate`},{label:`No alcohol served`,icon:`noAlcohol`},{label:`Private seating`,icon:`armchair`},{label:`Wi-Fi`,icon:`wifi`},{label:`Outlets`,icon:`plug`},{label:`Open late (some nights)`,icon:`lateNight`},{label:`Parking`,icon:`parking`}]}],r=`#2b2a27`,i={pink:`#f4c9cc`,blue:`#c9dae6`,mint:`#cfe0c3`,cream:`#fffdf8`},a=`fill="none" stroke="${r}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"`,o=e=>`fill="${e}" stroke="${r}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"`,s=e=>`<svg viewBox="0 0 32 32" aria-hidden="true">${e}</svg>`,c=e=>`<path d="M${e} 9c-1.2-1.4 1.2-2.4 0-4.2M${e+4} 9c-1.2-1.4 1.2-2.4 0-4.2" ${a}/>`,l=`<path d="M20 5.5a10.5 10.5 0 1 0 6.5 17.2A8.5 8.5 0 0 1 20 5.5z" ${o(`#f6e3a6`)}/>
  <path d="M8 6.5l.6 1.4 1.4.6-1.4.6L8 10.5l-.6-1.4L6 8.5l1.4-.6z" fill="${r}"/>`,u=`#f2a7a5`,d=`#5b4636`;function f({variant:e=`hijab`,x:t=0,y:n=0,scale:a=1,scarf:o=i.pink,top:s=i.blue}){let c=(1.5/a).toFixed(2),l=e=>`fill="${e}" stroke="${r}" stroke-width="${c}" stroke-linecap="round" stroke-linejoin="round"`,f=e===`hijab`?`<path d="M9 15c0-5 3-8.5 7-8.5s7 3.5 7 8.5c0 3-1.2 5.3-3 6.5h-8c-1.8-1.2-3-3.5-3-6.5z" ${l(o)}/>
         <ellipse cx="16" cy="14.8" rx="4.2" ry="4.6" ${l(`#f6cdb0`)}/>`:`<circle cx="16" cy="6.2" r="2.6" ${l(d)}/>
         <path d="M10 15.5c0-5.2 2.7-8.6 6-8.6s6 3.4 6 8.6v4.5H10z" ${l(d)}/>
         <ellipse cx="16" cy="14.8" rx="4.2" ry="4.6" ${l(`#f6cdb0`)}/>
         <path d="M11.9 13.2c.4-2.9 2-4.3 4.1-4.3s3.7 1.4 4.1 4.3c-2.4-1.1-5.8-1.1-8.2 0z" fill="${d}"/>`;return`<g transform="translate(${t} ${n}) scale(${a})">
    <path d="M7 28c0-5.5 4-8.5 9-8.5s9 3 9 8.5z" ${l(s)}/>
    ${f}
    <circle cx="14.4" cy="14.5" r=".85" fill="${r}"/><circle cx="17.6" cy="14.5" r=".85" fill="${r}"/>
    <path d="M14.9 16.8c.6.6 1.6.6 2.2 0" fill="none" stroke="${r}" stroke-width="${(1.2/a).toFixed(2)}" stroke-linecap="round"/>
    <circle cx="13.1" cy="16.5" r=".85" fill="${u}"/><circle cx="18.9" cy="16.5" r=".85" fill="${u}"/>
  </g>`}var p={tulip:s(`<path d="M16 28V17" ${a}/>
    <path d="M16 24.5c-3.2 0-5.4-2-5.8-4.8 3.1 0 5.3 1.7 5.8 4.8z" ${o(i.mint)}/>
    <path d="M10 8.5c0 5.3 2.6 8.5 6 8.5s6-3.2 6-8.5l-3 2.2-3-4.2-3 4.2z" ${o(i.pink)}/>`),book:s(`<path d="M4.5 9c4-1.6 8-1.2 11.5 1.6 3.5-2.8 7.5-3.2 11.5-1.6v15c-4-1.6-8-1.2-11.5 1.6C12.5 22.8 8.5 22.4 4.5 24z" ${o(`#f6e3a6`)}/>
    <path d="M16 10.6v15" ${a}/>`),teapot:s(`<circle cx="16" cy="7.2" r="1.4" ${o(i.cream)}/>
    <path d="M11.8 11.6c.6-2 2.2-3 4.2-3s3.6 1 4.2 3" ${o(i.cream)}/>
    <path d="M9 18.6L4.7 12.6c-.4-.6.2-1.3.8-.9l4.4 3.2z" ${o(i.blue)}/>
    <path d="M23.4 13.4c3 0 3.9 1.8 3.9 3.4s-1.3 3.5-4.4 4" ${a}/>
    <path d="M8 17.5c0-3.6 3.4-6 8-6s8 2.4 8 6-3.4 7-8 7-8-3.4-8-7z" ${o(i.blue)}/>
    <path d="M16 20.4s-2.6-1.5-2.6-3.2a1.4 1.4 0 0 1 2.6-.8 1.4 1.4 0 0 1 2.6.8c0 1.7-2.6 3.2-2.6 3.2z" fill="${i.pink}" stroke="${r}" stroke-width="1.1" stroke-linejoin="round"/>
    <path d="M10.5 27h11" ${a}/>`),cake:s(`<path d="M16 5.2c.4-1.4 1.4-2 2.6-2" ${a}/>
    <path d="M9.5 18h13l-2 9h-9z" ${o(`#f6cdb0`)}/>
    <path d="M13 18.5l.6 8M16 18.5v8M19 18.5l-.6 8" stroke="${r}" stroke-width="1.2" stroke-linecap="round"/>
    <path d="M8.6 18.2c-1.6 0-2.1-2.3-.5-3.1-.5-2.3 1.3-3.9 3.4-3.3.7-2.4 3-3.3 4.5-2.6 1.5-.7 3.8.2 4.5 2.6 2.1-.6 3.9 1 3.4 3.3 1.6.8 1.1 3.1-.5 3.1z" ${o(i.pink)}/>
    <circle cx="16" cy="7.4" r="2.2" ${o(`#ee9ea6`)}/>`),moon:s(l),icedLatte:s(`<path d="M10.9 15h10.2l-1 11a2 2 0 0 1-2 1.8h-4.2a2 2 0 0 1-2-1.8z" fill="#e7b98a"/>
    <rect x="12" y="10.5" width="4" height="4" rx="1" transform="rotate(-12 14 12.5)" ${o(i.cream)}/>
    <rect x="16.5" y="12.5" width="4" height="4" rx="1" transform="rotate(10 18.5 14.5)" ${o(i.cream)}/>
    <path d="M10 8h12l-1.6 18a2 2 0 0 1-2 1.8h-4.8a2 2 0 0 1-2-1.8z" ${a}/>
    <path d="M18.5 8l2.8-5" ${a}/>`),matcha:s(`${c(14)}
    <path d="M5.5 14h21a10.5 9.5 0 0 1-21 0z" ${o(i.mint)}/>
    <path d="M11 27h10" ${a}/>`),chai:s(`${c(14)}
    <path d="M11 11h10c0 4-2.6 5.4-2.6 8.6s2.6 4.4 2.6 6.9H11c0-2.5 2.6-3.7 2.6-6.9S11 15 11 11z" ${o(`#e7b98a`)}/>
    <path d="M8 27.5h16" ${a}/>`),turkishCoffee:s(`<path d="M10 12h10l1.6 13a2 2 0 0 1-2 2.2h-9.2a2 2 0 0 1-2-2.2z" ${o(`#e7b98a`)}/>
    <path d="M10 12l-2.4-1.2M20 15.5h7" ${a}/>
    <path d="M13 8c-1-1.3 1-2.2 0-3.8M17 8c-1-1.3 1-2.2 0-3.8" ${a}/>`),refresher:s(`<path d="M10.2 14h11.6l-1.3 11.9a2 2 0 0 1-2 1.8h-5a2 2 0 0 1-2-1.8z" fill="${i.pink}"/>
    <path d="M9 10h14l-2 16a2 2 0 0 1-2 1.8h-6a2 2 0 0 1-2-1.8z" ${a}/>
    <path d="M14 10l-1.5-6.5" ${a}/>
    <circle cx="22.5" cy="10" r="3.6" ${o(`#f6e3a6`)}/>
    <path d="M22.5 6.4v7.2M18.9 10h7.2" stroke="${r}" stroke-width="1.1" stroke-linecap="round"/>`),hotChocolate:s(`${c(13)}
    <path d="M7.5 12h14v8.5a5.5 5.5 0 0 1-5.5 5.5h-3a5.5 5.5 0 0 1-5.5-5.5z" ${o(i.pink)}/>
    <path d="M21.5 14h1.6a3 3 0 0 1 0 6h-1.6" ${a}/>
    <rect x="10" y="10" width="3.6" height="3.6" rx="1.2" ${o(i.cream)}/>
    <rect x="14.6" y="9.4" width="3.6" height="3.6" rx="1.2" ${o(i.cream)}/>`),candle:s(`<path d="M16 5.5c2 2.5 2.6 4 2.6 5.2a2.6 2.6 0 0 1-5.2 0c0-1.2.6-2.7 2.6-5.2z" ${o(`#f6cdb0`)}/>
    <path d="M16 13.3v1.2" ${a}/>
    <rect x="11.5" y="14.5" width="9" height="13" rx="2" ${o(`#f6e3a6`)}/>`),chat:s(`<path d="M4.5 7h12a2 2 0 0 1 2 2v5.5a2 2 0 0 1-2 2H10l-3.5 3v-3h-2a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2z" ${o(i.pink)}/>
    <path d="M21 12.5h6a2 2 0 0 1 2 2V20a2 2 0 0 1-2 2h-1.5v3L22 22h-6.5a2 2 0 0 1-2-2v-1" ${o(i.blue)}/>`),sparkle:s(`<path d="M15 4.5c1 6.2 3 8.3 9.2 9.3-6.2 1-8.2 3-9.2 9.2-1-6.2-3-8.2-9.2-9.2 6.2-1 8.2-3.1 9.2-9.3z" ${o(`#f6e3a6`)}/>
    <path d="M24.5 20l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z" fill="${r}"/>`),leaf:s(`<path d="M7.5 24.5C7.5 14 14 7.5 25 7c0 11-6.5 17.5-17.5 17.5z" ${o(i.mint)}/>
    <path d="M8.5 23.5L19.5 12.5" ${a}/>`),bow:s(`<path d="M15.2 15.5c-3-5-8.6-6-9.6-3.2-1 2.9 3.4 6.8 9.6 3.2zM16.8 15.5c3-5 8.6-6 9.6-3.2 1 2.9-3.4 6.8-9.6 3.2z" ${o(i.pink)}/>
    <path d="M14.8 17.5l-3 7.5M17.2 17.5l3 7.5" ${a}/>
    <circle cx="16" cy="15.8" r="2.2" ${o(i.pink)}/>`),plant:s(`<path d="M16 20.5c0-5.2-3-8.3-7.3-8.3 0 4.3 3 7.6 7.3 8.3zM16 20.5c0-6.2 3.2-10.3 8.2-10.3 0 5.2-3.2 9.4-8.2 10.3z" ${o(i.mint)}/>
    <path d="M10 20.5h12l-1.6 7H11.6z" ${o(`#f6cdb0`)}/>`),lamp:s(`<path d="M16 3v6" ${a}/>
    <path d="M8.5 17a7.5 7.5 0 0 1 15 0z" ${o(i.cream)}/>
    <path d="M13.5 20.5a2.5 2.5 0 0 0 5 0" ${a}/>
    <path d="M10 27h12" ${a}/>`),radio:s(`<path d="M10 11l-3.5-6" ${a}/>
    <rect x="4.5" y="11" width="23" height="15.5" rx="3.5" ${o(`#f6e3a6`)}/>
    <circle cx="12" cy="18.7" r="4" ${o(i.cream)}/>
    <circle cx="22" cy="16" r="1.4" fill="${r}"/><circle cx="22" cy="21.4" r="1.4" fill="${r}"/>`),lantern:s(`<circle cx="16" cy="4.3" r="1.5" ${a}/>
    <path d="M11.5 9L16 6l4.5 3z" ${o(i.cream)}/>
    <path d="M11 9h10l2 6.5-2 7.5H11l-2-7.5z" ${o(`#f6cdb0`)}/>
    <path d="M16 9v14M9.5 15.5h13" stroke="${r}" stroke-width="1.2" stroke-linecap="round"/>
    <path d="M12 23h8l-1 3h-6z" ${o(i.cream)}/>`),person:s(`${f({variant:`hijab`,scarf:i.pink,top:i.blue})}`),besties:s(`${f({variant:`hijab`,x:-1.4,y:7.8,scale:.72,scarf:i.pink,top:`#f6e3a6`})}
    ${f({variant:`hair`,x:10.4,y:7.8,scale:.72,top:i.blue})}`),family:s(`${f({variant:`hijab`,x:-2.4,y:5,scale:.82,scarf:i.mint,top:i.blue})}
    ${f({variant:`hair`,x:13.2,y:12.6,scale:.55,top:i.pink})}`),rings:s(`<circle cx="12.5" cy="19" r="6.5" ${a}/><circle cx="19.5" cy="19" r="6.5" ${a}/>
    <path d="M12.5 12.5l-2-2.5 2-2.5 2 2.5z" ${o(`#f6e3a6`)}/>`),books:s(`<rect x="5.5" y="21.5" width="21" height="5" rx="1.2" ${o(i.blue)}/>
    <rect x="7.5" y="16.5" width="18" height="5" rx="1.2" ${o(i.pink)}/>
    <rect x="6.5" y="11.5" width="18" height="5" rx="1.2" transform="rotate(-5 15.5 14)" ${o(`#f6e3a6`)}/>`),coin1:s(`<circle cx="16" cy="16" r="9" ${o(`#f6e3a6`)}/><circle cx="16" cy="16" r="5.6" ${a}/>`),coin2:s(`<circle cx="12" cy="18" r="7.5" ${o(`#f6e3a6`)}/><circle cx="20" cy="14" r="7.5" ${o(`#f6e3a6`)}/>
    <circle cx="20" cy="14" r="4.5" ${a}/>`),coin3:s(`<ellipse cx="16" cy="24" rx="9" ry="3" ${o(`#f6e3a6`)}/>
    <path d="M7 24v-4M25 24v-4" ${a}/><ellipse cx="16" cy="20" rx="9" ry="3" ${o(`#f6e3a6`)}/>
    <path d="M7 20v-4M25 20v-4" ${a}/><ellipse cx="16" cy="16" rx="9" ry="3" ${o(`#f6e3a6`)}/>
    <path d="M24 5.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z" fill="${r}"/>`),prayerMat:s(`<rect x="8" y="3.5" width="16" height="23" rx="2" ${o(i.blue)}/>
    <path d="M12 22.5V12.5c0-2.6 2-4.6 4-6 2 1.4 4 3.4 4 6v10z" ${o(i.cream)}/>
    <path d="M10 29v-2.5M13.3 29v-2.5M16.6 29v-2.5M20 29v-2.5M22 29v-2.5" ${a}/>`),halalPlate:s(`<circle cx="16" cy="16" r="10.5" ${o(i.cream)}/><circle cx="16" cy="16" r="6.8" ${o(i.mint)}/>
    <path d="M13 16.3l2.2 2.3 4-4.6" ${a}/>`),noAlcohol:s(`<path d="M14 4.5h4v5l2.2 3V26a2 2 0 0 1-2 2h-4.4a2 2 0 0 1-2-2V12.5l2.2-3z" ${o(i.blue)}/>
    <path d="M6.5 26.5L25.5 5.5" stroke="${i.cream}" stroke-width="5" stroke-linecap="round"/>
    <path d="M6.5 26.5L25.5 5.5" ${a}/>`),armchair:s(`<path d="M8.5 15v-4a3 3 0 0 1 3-3h9a3 3 0 0 1 3 3v4" ${o(i.pink)}/>
    <path d="M5.5 16a2.2 2.2 0 0 1 4.4 0v3.5h12.2V16a2.2 2.2 0 0 1 4.4 0v6.5a2 2 0 0 1-2 2h-17a2 2 0 0 1-2-2z" ${o(i.pink)}/>
    <path d="M9 24.5v3M23 24.5v3" ${a}/>`),wifi:s(`<path d="M5.5 13a15 15 0 0 1 21 0M9.3 17a9.6 9.6 0 0 1 13.4 0M13 21a4.3 4.3 0 0 1 6 0" ${a}/>
    <circle cx="16" cy="24.7" r="1.7" fill="${r}"/>`),plug:s(`<path d="M13 13V7.5M19 13V7.5" ${a}/>
    <path d="M10.5 13h11v4.5a5.5 5.5 0 0 1-11 0z" ${o(`#f6e3a6`)}/>
    <path d="M16 23v5" ${a}/>`),lateNight:s(l),parking:s(`<rect x="6" y="6" width="20" height="20" rx="5.5" ${o(i.blue)}/>
    <path d="M13 22V10.5h3.8a3.4 3.4 0 0 1 0 6.8H13" ${a}/>`),heart:s(`<path d="M16 26s-9.5-5.6-9.5-12.2A5 5 0 0 1 16 11a5 5 0 0 1 9.5 2.8C25.5 20.4 16 26 16 26z" ${o(i.pink)}/>`)},m=`/saffron-diaries/`,h=Object.fromEntries(e.map(e=>[e.id,e])),g=t=>`var(--pastel-${e.indexOf(t)%5+1})`;function _(){let e=location.hash.slice(1)||`home`;if(e===`gallery`)return location.replace(`#cafes`);let[t,n]=e.split(`/`);t===`cafe`&&function(e){let t=document.getElementById(`cafe-page`);if(!e){t.innerHTML=`<p>That café isn't here. <a href="#cafes">See all cafés</a></p>`;return}let n=(e,t)=>t?`<div class="entry"><h3>${e}</h3><p>${t}</p></div>`:``,r=(e.photos??[]).slice(0,3),i=`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${e.name}, ${e.town}, NJ`)}`;t.innerHTML=`
    <a class="back-link" href="#cafes">← All cafés</a>
    <article class="diary" style="--pastel: ${g(e)}">
      <p class="diary-date">Dear Diary · ${e.town}</p>
      <h1>${e.name}</h1>
      ${e.description?`<p class="diary-lede">${e.description}</p>`:``}
      ${r.length?`<div class="diary-photos">${r.map(t=>v(e,t)).join(``)}</div>`:`<div class="diary-photos single">${v(e)}</div>`}
      ${n(`What I ordered`,e.ordered)}
      ${n(`What I'd skip`,e.skip)}
      ${n(`Best seat`,e.bestSeat)}
      ${n(`Bring your…`,e.bringYour)}
      ${e.note?`<p class="note">${e.note}</p>`:``}
      <dl class="facts">
        ${e.halal===`confirmed`?``:`<div><dt>Halal</dt><dd>${b(e)}${e.halalChecked?` <span class="checked">checked ${e.halalChecked}</span>`:``}</dd></div>`}
        <div><dt>Town</dt><dd>${e.town}</dd></div>
        ${e.hours?`<div><dt>Hours</dt><dd>${e.hours}</dd></div>`:``}
        ${e.rating==null?``:`<div><dt>Rating</dt><dd>${x(e.rating)}</dd></div>`}
      </dl>
      <a class="btn btn-primary" href="${i}" target="_blank" rel="noopener">Open in Google Maps</a>
    </article>`}(h[n]),document.querySelectorAll(`.tab`).forEach(e=>e.classList.toggle(`active`,e.id===`tab-${t}`));let r=t===`cafe`?`cafes`:t;document.querySelectorAll(`nav a`).forEach(e=>e.classList.toggle(`active`,e.dataset.tab===r)),window.scrollTo(0,0)}window.addEventListener(`hashchange`,_);function v(e,t=e.photos?.[0]){return`<div class="arch">${t?`<img src="${m}photos/${t}" alt="${e.name}" loading="lazy" />`:function(e){let t=e.tags??[];return`<svg viewBox="0 0 100 80" class="drink" aria-hidden="true">
    <ellipse cx="50" cy="66" rx="27" ry="4" fill="#2b2a27" opacity=".12"/>
    <path d="M44 30 C40 25 48 22 44 16 M56 30 C52 25 60 22 56 16" fill="none" stroke="#2b2a27" stroke-width="1.8" stroke-linecap="round" opacity=".45"/>
    <path d="M68 42 C77 42 77 55 67 55" fill="none" stroke="#2b2a27" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M32 38 H68 V46 C68 58 60 64 50 64 C40 64 32 58 32 46 Z" fill="#fff" stroke="#2b2a27" stroke-width="2.2" stroke-linejoin="round"/>
    <ellipse cx="50" cy="38" rx="18" ry="3.6" fill="${t.includes(`Matcha`)?`#a9c08e`:t.includes(`Chai or Adeni tea`)?`#d8a56f`:`#b07a52`}" stroke="#2b2a27" stroke-width="2.2"/>
  </svg>`}(e)}</div>`}var y={confirmed:{label:`✓ Halal confirmed`,cls:`halal-yes`},ask:{label:`Ask if halal`,cls:`halal-ask`},"not-fully":{label:`Not fully halal`,cls:`halal-no`}},b=e=>{if(e.halal===`confirmed`)return``;let t=y[e.halal]??y.ask;return`<span class="badge ${t.cls}">${t.label}</span>`};function x(e){let t=Math.round(e);return`<span class="stars" aria-label="${e} out of 5">${`★`.repeat(t)}${`☆`.repeat(5-t)}</span> ${e}`}function S(e,t=[]){return`
    <a class="card" href="#cafe/${e.id}" style="--pastel: ${g(e)}">
      ${v(e)}
      <div class="card-top">
        <span class="badge">${e.type}</span>
        ${b(e)}
      </div>
      <h3>${e.name}</h3>
      <p class="muted">${[e.town,e.price].filter(Boolean).join(` · `)}</p>
      ${e.description?`<p>${e.description}</p>`:``}
      ${e.note?`<p class="note">${e.note}</p>`:``}
      ${t.length?`<div class="chips">${t.map(e=>`<span class="chip">✓ ${e}</span>`).join(``)}</div>`:``}
      ${e.rating==null?``:`<div class="rating">${x(e.rating)}</div>`}
    </a>`}var C=e=>[...e].sort(()=>Math.random()-.5),w=document.getElementById(`moods`),T=document.getElementById(`mood-results`),E=document.getElementById(`mood-note`);w.innerHTML=t.map(e=>`<button class="mood" data-mood="${e.id}"><span class="icon">${p[e.icon]}</span>${e.label}</button>`).join(``),w.querySelectorAll(`.mood`).forEach(n=>n.addEventListener(`click`,()=>{w.querySelectorAll(`.mood`).forEach(e=>e.classList.toggle(`active`,e===n));let r=t.find(e=>e.id===n.dataset.mood),i=C(e.filter(e=>e.moods?.includes(r.id))).slice(0,3);E.textContent=r.note??``,E.hidden=!r.note,T.innerHTML=i.length?i.map(e=>S(e)).join(``):`<p class="muted">No spots for this mood yet. Know one? Tell me below!</p>`})),document.getElementById(`picks`).innerHTML=e.filter(e=>e.pick).map(e=>S(e)).join(``);var D=document.getElementById(`suggest-dialog`),O=document.getElementById(`suggest-form`),k=document.getElementById(`suggest-msg`);document.querySelectorAll(`[data-open-suggest]`).forEach(e=>e.addEventListener(`click`,()=>{O.reset(),k.hidden=!0,D.showModal()})),document.getElementById(`close-suggest`).addEventListener(`click`,()=>D.close()),O.addEventListener(`submit`,e=>{e.preventDefault(),k.textContent=`Suggestions aren't open yet. Check back soon!`,k.hidden=!1});var A=document.getElementById(`cafe-root`),j=document.getElementById(`cafe-filters`),M=[`All`,...new Set(e.map(e=>e.area))];function N(t=`All`){j.innerHTML=M.map(e=>`<button class="filter ${e===t?`active`:``}" data-area="${e}">${e}</button>`).join(``),j.querySelectorAll(`.filter`).forEach(e=>e.addEventListener(`click`,()=>N(e.dataset.area))),A.innerHTML=e.filter(e=>t===`All`||e.area===t).sort((e,t)=>(t.pick??!1)-(e.pick??!1)).map(e=>S(e)).join(``)}N();var P=document.getElementById(`quiz-root`),F=0,I=[];function L(){++F<n.length?R():function(){let t=e.map(B),n=Math.min(...t.map(e=>e.missing.length)),r=t.filter(e=>e.missing.length===n),i=Math.max(...r.map(e=>e.score)),{p:a,matched:o,missing:s}=C(r.filter(e=>e.score===i))[0];P.innerHTML=`
    <div class="progress"><div style="width:100%"></div></div>
    <p class="eyebrow">All done!</p>
    <h2>Your spot is…</h2>
    ${s.length?`<p class="note">No café has every must-have you picked yet, so here's the closest one.</p>`:``}
    <div class="spot-card" style="--pastel: ${g(a)}">
      ${v(a)}
      <h3>${a.name}</h3>
      <p class="spot-town">${[a.town,a.price].filter(Boolean).join(` · `)}</p>
      ${a.description?`<p>${a.description}</p>`:``}
      ${o.length?`<div class="chips">${o.map(e=>`<span class="chip">✓ ${e}</span>`).join(``)}</div>`:``}
      ${s.length?`<div class="chips missing">${s.map(e=>`<span class="chip">✗ No ${e.toLowerCase()}</span>`).join(``)}</div>`:``}
      <div class="spot-brand"><img src="${m}logo.svg" alt="" />Saffron Diaries</div>
    </div>
    <div class="quiz-nav">
      <button class="btn btn-ghost" id="restart">Start over</button>
      <a class="btn btn-primary" href="#cafe/${a.id}">See the café</a>
    </div>`,document.getElementById(`restart`).addEventListener(`click`,V)}()}function R(){let e=n[F],t=I[F]??(e.multi?[]:null),r=0;P.innerHTML=`
    <div class="progress"><div style="width:${(F+1)/(n.length+1)*100}%"></div></div>
    <p class="eyebrow">Question ${F+1} of ${n.length}</p>
    <h2>${e.question}</h2>
    ${e.multi?`<p class="muted">Pick as many as you like.</p>`:``}
    <div class="options ${e.multi?`options-multi`:``}">
      ${e.options.map((n,i)=>{let a=n.green?`var(--pastel-5)`:`var(--pastel-${r++%4+1})`;return`<button class="option ${(n=>e.multi?t.includes(n):t===n)(n.label)?`selected`:``}" data-i="${i}" style="--pastel: ${a}">
            <span class="icon opt-icon">${p[n.icon]}</span>${n.label}</button>`}).join(``)}
    </div>
    <div class="quiz-nav">
      <button class="btn btn-ghost" id="back">← Back</button>
      ${e.multi?`<button class="btn btn-primary" id="done">Find my spot</button>`:``}
    </div>`,P.querySelectorAll(`.option`).forEach(n=>n.addEventListener(`click`,()=>{let r=e.options[n.dataset.i].label;e.multi?(I[F]=t.includes(r)?t.filter(e=>e!==r):[...t,r],R()):(I[F]=r,L())})),P.querySelector(`#back`).addEventListener(`click`,()=>{if(F===0)return location.hash=`home`;F--,R()}),P.querySelector(`#done`)?.addEventListener(`click`,()=>{I[F]=t,L()})}function z(e,t,n){return t.budget?e.price===n:n===`Fully halal menu`?e.halal===`confirmed`:e.tags?.includes(n)??!1}function B(e){let t=0,r=[],i=[];return n.forEach((n,a)=>{for(let o of[I[a]??[]].flat())z(e,n,o)?(t+=1,r.push(o)):n.mustHave&&i.push(o)}),{p:e,score:t,matched:r,missing:i}}function V(){F=0,I=[],R()}V(),_();