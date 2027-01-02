(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var s=[{id:`khyber`,logo:`khyber-logo.jpg`,instagram:`https://www.instagram.com/drink.khyber/`,name:`Khyber Coffee & Tea House`,town:`New Brunswick`,area:`New Brunswick`,type:`Coffee & Tea House`,description:`Rooh afza matcha, dirty chai, and late weekend nights.`,pick:!0,tags:[`Iced latte`,`Matcha`,`Chai or Adeni tea`,`Real food`,`Cozy and quiet`,`Warm and homey`,`Open late (some nights)`],moods:[`tea`,`late`],price:`$$`,halal:`confirmed`},{id:`haraz`,instagram:`https://www.instagram.com/harazcoffeehouse/`,logo:`haraz-logo.png`,logoFit:`contain`,logoBg:`#020202`,name:`Haraz Coffee House`,town:`New Brunswick`,area:`New Brunswick`,type:`Coffee House`,description:`Adeni chai, comfy chairs, and a very serious pistachio milk cake.`,tags:[`Iced latte`,`Chai or Adeni tea`,`Turkish or Yemeni coffee`,`A drink that's not too sweet`,`A dessert`,`Cozy and quiet`,`Middle Eastern-inspired`,`Open late (some nights)`],moods:[`sweet`],price:`$$`,halal:`confirmed`},{id:`chai-chenak`,instagram:`https://www.instagram.com/chaichenakcafe/`,logo:`chai-chenak-logo.png`,logoFit:`contain`,logoBg:`#c69c6d`,name:`Chai Chenak Cafe`,town:`New Brunswick`,area:`New Brunswick`,type:`Café`,description:`Chai, hot parathas, and bun kababs like Karachi street food.`,tags:[`Iced latte`,`Matcha`,`Chai or Adeni tea`,`Real food`,`Fun with friends`,`Warm and homey`],moods:[],price:`$`,vegetarian:!0,halal:`confirmed`},{id:`hidden-grounds`,instagram:`https://www.instagram.com/hiddengroundscoffee/`,logo:`hidden-grounds-logo.png`,logoFit:`contain`,name:`Hidden Grounds`,town:`New Brunswick`,area:`New Brunswick`,type:`Café`,description:`Calm and cozy, with a honey rosebud latte.`,tags:[`Iced latte`,`Chai or Adeni tea`,`A drink that's not too sweet`,`Just a drink`,`Cozy and quiet`,`Calm and minimal`,`Warm and homey`],moods:[`exam`],price:`$`,boost:-.5,halal:`not-fully`,note:`Not everything on the menu is halal, so ask before you order.`},{id:`shir-chai`,logo:`shir-chai-logo.png`,logoFit:`contain`,instagram:`https://www.instagram.com/shirchaico/`,name:`Shir Chai Co`,town:`North Brunswick`,area:`North Brunswick`,type:`Brunch Café`,description:`Stuffed French toast and Afghan omelets. Bring the girls.`,pick:!0,tags:[`Iced latte`,`Chai or Adeni tea`,`A drink that's not too sweet`,`Real food`,`Fun with friends`,`Warm and homey`,`Prayer space nearby`,`Open late (some nights)`],moods:[`tea`,`late`],price:`$$`,halal:`confirmed`},{id:`manzil`,logo:`manzil-logo.png`,instagram:`https://www.instagram.com/manzil.cafe/`,name:`Manzil Cafe`,town:`Kendall Park`,area:`South Brunswick & Franklin`,type:`Café`,description:`Pink Kashmiri chai with rose petals. Study here once, stay all day.`,tags:[`Iced latte`,`Matcha`,`Chai or Adeni tea`,`Fruity drink`,`A drink that's not too sweet`,`Real food`,`Cozy and quiet`,`Modern and neutral`],moods:[`exam`],price:`$`,halal:`confirmed`},{id:`hejaz`,logo:`hejaz-logo.png`,logoFit:`contain`,instagram:`https://www.instagram.com/hejaz.cafe/`,name:`Hejaz Tea and Coffee Lounge`,town:`Franklin Park`,area:`South Brunswick & Franklin`,type:`Tea & Coffee Lounge`,description:`Pure elegance: the scent of oud, stunning latte art, and a room so beautiful you won't want to leave.`,pick:!0,tags:[`Iced latte`,`Matcha`,`Chai or Adeni tea`,`Pot of tea`,`A drink that's not too sweet`,`A dessert`,`Real food`,`Just a drink`,`Fancy`,`Middle Eastern-inspired`,`Open late (some nights)`],moods:[`tea`],price:`$`,boost:-1,halal:`confirmed`},{id:`safwa`,logo:`safwa-logo.jpg`,instagram:`https://www.instagram.com/safwa_cafe/`,name:`Safwa Coffee & Teahouse`,town:`Somerset`,area:`South Brunswick & Franklin`,type:`Coffee & Teahouse`,description:`Mango matcha and cardamom buns. Come early, the buns sell out.`,tags:[`Iced latte`,`Matcha`,`Chai or Adeni tea`,`Real food`,`Just a drink`,`Cozy and quiet`,`Warm and homey`,`Open late (some nights)`],moods:[`sweet`,`late`],price:`$`,halal:`confirmed`},{id:`pink-pistachio`,logo:`pink-pistachio-logo.png`,logoFit:`contain`,instagram:`https://www.instagram.com/pinkpistachio_/`,name:`Pink Pistachio Cafe`,town:`Somerset`,area:`South Brunswick & Franklin`,type:`Café`,description:`Pink everything, flowers everywhere, and photo walls. Main character energy.`,pick:!0,price:`$$`,tags:[`Iced latte`,`Matcha`,`Fruity drink`,`Real food`,`A dessert`,`Fancy`,`Pink and girly`,`Parking`],moods:[],halal:`confirmed`},{id:`habibi-motor`,logo:`habibi-motor-logo.png`,logoFit:`contain`,instagram:`https://www.instagram.com/habibimotorcafe/`,name:`Habibi Motor Cafe`,town:`East Brunswick`,area:`East Brunswick`,type:`Themed Café`,description:`Race car decor, house-made knafeh, piña colada matcha.`,tags:[`Iced latte`,`Matcha`,`Fruity drink`,`A dessert`,`Fun with friends`,`Fun and different`],moods:[`sweet`],price:`$`,halal:`confirmed`},{id:`seekers-house`,logo:`seekers-house-logo.jpg`,instagram:`https://www.instagram.com/seekers.coffee/`,name:`Seekers House`,town:`Kingston`,area:`Kingston`,type:`Café & Bookstore`,description:`Halva lattes downstairs, with a little bookstore and a prayer area upstairs.`,pick:!0,tags:[`Iced latte`,`Just a drink`,`Calm and minimal`,`Modern and neutral`,`Prayer space nearby`,`Parking`],moods:[`exam`],price:`$`,vegetarian:!0,halal:`no-meat`},{id:`frappe-joe`,instagram:`https://www.instagram.com/frappe_joe/`,logo:`frappe-joe-logo.png`,logoFit:`contain`,name:`Frappe Joe Coffee`,town:`Edison`,area:`Edison`,type:`Coffee & Desserts`,description:`Butterscotch lattes and donuts worth the drive.`,tags:[`Iced latte`,`Fruity drink`,`A dessert`,`Real food`,`Fun with friends`,`Fun and different`],moods:[],price:`$`,vegetarian:!0,halal:`confirmed`},{id:`prince-tea-house`,instagram:`https://www.instagram.com/princeteahouse/`,logo:`prince-tea-house-logo.png`,logoFit:`contain`,logoBg:`#fefbf6`,name:`Prince Tea House`,town:`Edison`,area:`Edison`,type:`Tea House`,description:`Pots of tea and green tea crepe cake.`,tags:[`Pot of tea`,`A drink that's not too sweet`,`A dessert`,`Calm and minimal`,`Warm and homey`,`Open late (some nights)`,`Outlets`],moods:[],halal:`not-fully`,price:`$$`,note:`Only a few things on the menu are halal, so ask before you order.`},{id:`faraani`,instagram:`https://www.instagram.com/faraanicafe/`,logo:`faraani-logo.png`,name:`Faraani Cafe`,town:`Green Brook`,address:`269a US-22, Green Brook, NJ`,area:`Green Brook`,type:`Café`,description:`Crepes, matcha, and a gorgeous room. Everything's made from scratch.`,price:`$$`,tags:[`Iced latte`,`Matcha`,`Real food`,`Fancy`,`Modern and neutral`],moods:[],halal:`confirmed`},{id:`mango-mango`,instagram:`https://www.instagram.com/mangomangodessertusa/`,name:`Mango Mango`,town:`West Windsor`,locations:[{town:`Edison`},{town:`West Windsor`}],area:[`Edison`,`West Windsor`],type:`Dessert House`,logo:`mango-mango-logo.png`,logoFit:`contain`,description:`Mango crepe cake, sago, and fluffy mango clouds.`,pick:!0,tags:[`Fruity drink`,`A dessert`,`Fun with friends`,`Modern and neutral`],moods:[`sweet`],boost:1,halal:`not-fully`,price:`$$`,note:`Lots of halal options, but not everything is halal, so ask before you order.`},{id:`motw`,logo:`motw-logo.png`,logoFit:`contain`,logoBg:`#000000`,instagram:`https://www.instagram.com/motw.metuchen/`,name:`MOTW Coffee and Pastries`,town:`Metuchen`,address:`349 Lake Ave Unit 105, Metuchen, NJ`,area:`Metuchen`,type:`Coffee & Pastries`,description:`Fruit mousses almost too pretty to eat, plus honeycomb bread.`,price:`$`,tags:[`Iced latte`,`Chai or Adeni tea`,`Fruity drink`,`A dessert`,`Fun with friends`,`Modern and neutral`,`Open late (some nights)`],moods:[`sweet`],halal:`confirmed`},{id:`laila-sweets`,instagram:`https://www.instagram.com/lailasweetsnj/`,name:`Laila Sweets`,town:`Highland Park`,area:`Highland Park`,type:`Sweets`,logo:`laila-sweets-logo.png`,logoFit:`contain`,description:`Dubai chocolate crepes, waffles on a stick, and the cutest pink room.`,tags:[`Iced latte`,`Fruity drink`,`A dessert`,`Fun with friends`,`Pink and girly`,`Parking`],moods:[],halal:`confirmed`,price:`$$`},{id:`silks-and-sweets`,logo:`silks-and-sweets-logo.png`,logoFit:`contain`,logoBg:`#000000`,name:`Silks and Sweets`,town:`Robbinsville`,area:`Robbinsville`,address:`1240 US-130 #2, Robbinsville, NJ`,type:`Matcha & Gelato`,description:`A huge matcha menu, plus saffron and rose cardamom gelato made in-house.`,tags:[`Iced latte`,`Matcha`,`A dessert`,`Just a drink`,`Fun with friends`,`Fun and different`,`Parking`],moods:[`sweet`],price:`$`,halal:`ask`}],o=[{id:`exam`,label:`stressed, I have an exam`,icon:`book`},{id:`tea`,label:`like I have tea to spill`,icon:`teapot`},{id:`sweet`,label:`like a sweet treat`,icon:`cake`},{id:`late`,label:`wide awake at 10pm`,icon:`moon`,note:`Late nights are mostly Thursday to Saturday, so check the hours first.`}],e=[{question:`What are you sipping?`,weight:2,options:[{label:`Iced latte`,icon:`icedLatte`},{label:`Matcha`,icon:`matcha`,green:!0},{label:`Chai or Adeni tea`,icon:`chai`},{label:`Turkish or Yemeni coffee`,icon:`turkishCoffee`},{label:`Fruity drink`,icon:`refresher`},{label:`Pot of tea`,icon:`teapot`},{label:`A drink that's not too sweet`,icon:`lessSweet`},{label:`No drink, I'm here for the food`,icon:`croissant`,noDrink:!0,hides:[`Just a drink`]}]},{question:`What are you craving?`,weight:2,options:[{label:`A dessert`,icon:`cake`},{label:`Real food`,icon:`plate`},{label:`Just a drink`,icon:`cup`}]},{question:`What's the mood?`,options:[{label:`Cozy and quiet`,icon:`candle`},{label:`Fun with friends`,icon:`cheers`},{label:`Fancy`,icon:`sparkle`},{label:`Calm and minimal`,icon:`leaf`}]},{question:`Pick your aesthetic`,options:[{label:`Pink and girly`,icon:`bow`},{label:`Modern and neutral`,icon:`lamp`},{label:`Middle Eastern-inspired`,icon:`lantern`},{label:`Warm and homey`,icon:`house`},{label:`Fun and different`,icon:`confetti`}]},{question:`What's your budget?`,budget:!0,options:[{label:`$`,icon:`coin1`},{label:`$$`,icon:`coin2`}]},{question:`What do you need?`,multi:!0,mustHave:!0,options:[{label:`Prayer space nearby`,icon:`prayerMat`},{label:`Fully halal menu`,icon:`halalPlate`},{label:`Private seating`,icon:`armchair`},{label:`Wi-Fi`,icon:`wifi`},{label:`Outlets`,icon:`plug`},{label:`Open late (some nights)`,icon:`lateNight`},{label:`Parking`,icon:`parking`}]}],c=`#2b2a27`,i={peach:`#f6cdb0`,pink:`#f4c9cc`,butter:`#f6e3a6`,blue:`#c9dae6`,mint:`#cfe0c3`,chai:`#e7b98a`,cream:`#fffdf8`},a=`fill="none" stroke="${c}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"`,t=e=>`fill="${e}" stroke="${c}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"`,n=e=>`<svg viewBox="0 0 32 32" aria-hidden="true">${e}</svg>`,r=e=>`<path d="M${e} 9c-1.2-1.4 1.2-2.4 0-4.2M${e+4} 9c-1.2-1.4 1.2-2.4 0-4.2" ${a}/>`,l=`<path d="M20 5.5a10.5 10.5 0 1 0 6.5 17.2A8.5 8.5 0 0 1 20 5.5z" ${t(i.butter)}/>
  <path d="M8 6.5l.6 1.4 1.4.6-1.4.6L8 10.5l-.6-1.4L6 8.5l1.4-.6z" fill="${c}"/>`;function u({fill:e,x:t=0,y:n=0,scale:r=1,steam:i=!0}){let a=(1.8/r).toFixed(2),o=`fill="none" stroke="${c}" stroke-width="${a}" stroke-linecap="round" stroke-linejoin="round"`;return`<g transform="translate(${t} ${n}) scale(${r})">
    ${i?`<path d="M13 9.5c-1.1-1.3 1.1-2.2 0-3.9M17 9.5c-1.1-1.3 1.1-2.2 0-3.9" ${o}/>`:``}
    <path d="M21 14.5h1.6a2.9 2.9 0 0 1 0 5.8H21" ${o}/>
    <path d="M8.5 12.5h12.5v7.5a5.5 5.5 0 0 1-5.5 5.5h-1.5A5.5 5.5 0 0 1 8.5 20z" ${(e=>`fill="${e}" stroke="${c}" stroke-width="${a}" stroke-linecap="round" stroke-linejoin="round"`)(e)}/>
  </g>`}var d={tulip:n(`<path d="M16 28V17" ${a}/>
    <path d="M16 24.5c-3.2 0-5.4-2-5.8-4.8 3.1 0 5.3 1.7 5.8 4.8z" ${t(i.mint)}/>
    <path d="M10 8.5c0 5.3 2.6 8.5 6 8.5s6-3.2 6-8.5l-3 2.2-3-4.2-3 4.2z" ${t(i.pink)}/>`),book:n(`<path d="M4.5 9c4-1.6 8-1.2 11.5 1.6 3.5-2.8 7.5-3.2 11.5-1.6v15c-4-1.6-8-1.2-11.5 1.6C12.5 22.8 8.5 22.4 4.5 24z" ${t(i.butter)}/>
    <path d="M16 10.6v15" ${a}/>`),teapot:n(`<circle cx="16" cy="7.2" r="1.4" ${t(i.cream)}/>
    <path d="M11.8 11.6c.6-2 2.2-3 4.2-3s3.6 1 4.2 3" ${t(i.cream)}/>
    <path d="M9 18.6L4.7 12.6c-.4-.6.2-1.3.8-.9l4.4 3.2z" ${t(i.blue)}/>
    <path d="M23.4 13.4c3 0 3.9 1.8 3.9 3.4s-1.3 3.5-4.4 4" ${a}/>
    <path d="M8 17.5c0-3.6 3.4-6 8-6s8 2.4 8 6-3.4 7-8 7-8-3.4-8-7z" ${t(i.blue)}/>
    <path d="M16 20.4s-2.6-1.5-2.6-3.2a1.4 1.4 0 0 1 2.6-.8 1.4 1.4 0 0 1 2.6.8c0 1.7-2.6 3.2-2.6 3.2z" fill="${i.pink}" stroke="${c}" stroke-width="1.1" stroke-linejoin="round"/>
    <path d="M10.5 27h11" ${a}/>`),cake:n(`<path d="M16 5.2c.4-1.4 1.4-2 2.6-2" ${a}/>
    <path d="M9.5 18h13l-2 9h-9z" ${t(i.peach)}/>
    <path d="M13 18.5l.6 8M16 18.5v8M19 18.5l-.6 8" stroke="${c}" stroke-width="1.2" stroke-linecap="round"/>
    <path d="M8.6 18.2c-1.6 0-2.1-2.3-.5-3.1-.5-2.3 1.3-3.9 3.4-3.3.7-2.4 3-3.3 4.5-2.6 1.5-.7 3.8.2 4.5 2.6 2.1-.6 3.9 1 3.4 3.3 1.6.8 1.1 3.1-.5 3.1z" ${t(i.pink)}/>
    <circle cx="16" cy="7.4" r="2.2" ${t(`#ee9ea6`)}/>`),moon:n(l),icedLatte:n(`<path d="M10.9 15h10.2l-1 11a2 2 0 0 1-2 1.8h-4.2a2 2 0 0 1-2-1.8z" fill="${i.chai}"/>
    <rect x="12" y="10.5" width="4" height="4" rx="1" transform="rotate(-12 14 12.5)" ${t(i.cream)}/>
    <rect x="16.5" y="12.5" width="4" height="4" rx="1" transform="rotate(10 18.5 14.5)" ${t(i.cream)}/>
    <path d="M10 8h12l-1.6 18a2 2 0 0 1-2 1.8h-4.8a2 2 0 0 1-2-1.8z" ${a}/>
    <path d="M18.5 8l2.8-5" ${a}/>`),matcha:n(`${r(14)}
    <path d="M5.5 14h21a10.5 9.5 0 0 1-21 0z" ${t(i.mint)}/>
    <path d="M11 27h10" ${a}/>`),chai:n(`${r(14)}
    <path d="M11 11h10c0 4-2.6 5.4-2.6 8.6s2.6 4.4 2.6 6.9H11c0-2.5 2.6-3.7 2.6-6.9S11 15 11 11z" ${t(i.chai)}/>
    <path d="M8 27.5h16" ${a}/>`),turkishCoffee:n(`<path d="M10 12h10l1.6 13a2 2 0 0 1-2 2.2h-9.2a2 2 0 0 1-2-2.2z" ${t(i.chai)}/>
    <path d="M10 12l-2.4-1.2M20 15.5h7" ${a}/>
    <path d="M13 8c-1-1.3 1-2.2 0-3.8M17 8c-1-1.3 1-2.2 0-3.8" ${a}/>`),refresher:n(`<path d="M10.2 14h11.6l-1.3 11.9a2 2 0 0 1-2 1.8h-5a2 2 0 0 1-2-1.8z" fill="${i.pink}"/>
    <path d="M9 10h14l-2 16a2 2 0 0 1-2 1.8h-6a2 2 0 0 1-2-1.8z" ${a}/>
    <path d="M14 10l-1.5-6.5" ${a}/>
    <circle cx="22.5" cy="10" r="3.6" ${t(i.butter)}/>
    <path d="M22.5 6.4v7.2M18.9 10h7.2" stroke="${c}" stroke-width="1.1" stroke-linecap="round"/>`),hotChocolate:n(`${r(13)}
    <path d="M7.5 12h14v8.5a5.5 5.5 0 0 1-5.5 5.5h-3a5.5 5.5 0 0 1-5.5-5.5z" ${t(i.pink)}/>
    <path d="M21.5 14h1.6a3 3 0 0 1 0 6h-1.6" ${a}/>
    <rect x="10" y="10" width="3.6" height="3.6" rx="1.2" ${t(i.cream)}/>
    <rect x="14.6" y="9.4" width="3.6" height="3.6" rx="1.2" ${t(i.cream)}/>`),candle:n(`<path d="M16 5.5c2 2.5 2.6 4 2.6 5.2a2.6 2.6 0 0 1-5.2 0c0-1.2.6-2.7 2.6-5.2z" ${t(i.peach)}/>
    <path d="M16 13.3v1.2" ${a}/>
    <rect x="11.5" y="14.5" width="9" height="13" rx="2" ${t(i.butter)}/>`),chat:n(`<path d="M4.5 7h12a2 2 0 0 1 2 2v5.5a2 2 0 0 1-2 2H10l-3.5 3v-3h-2a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2z" ${t(i.pink)}/>
    <path d="M21 12.5h6a2 2 0 0 1 2 2V20a2 2 0 0 1-2 2h-1.5v3L22 22h-6.5a2 2 0 0 1-2-2v-1" ${t(i.blue)}/>`),sparkle:n(`<path d="M15 4.5c1 6.2 3 8.3 9.2 9.3-6.2 1-8.2 3-9.2 9.2-1-6.2-3-8.2-9.2-9.2 6.2-1 8.2-3.1 9.2-9.3z" ${t(i.butter)}/>
    <path d="M24.5 20l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z" fill="${c}"/>`),leaf:n(`<path d="M7.5 24.5C7.5 14 14 7.5 25 7c0 11-6.5 17.5-17.5 17.5z" ${t(i.mint)}/>
    <path d="M8.5 23.5L19.5 12.5" ${a}/>`),bow:n(`<path d="M15.2 15.5c-3-5-8.6-6-9.6-3.2-1 2.9 3.4 6.8 9.6 3.2zM16.8 15.5c3-5 8.6-6 9.6-3.2 1 2.9-3.4 6.8-9.6 3.2z" ${t(i.pink)}/>
    <path d="M14.8 17.5l-3 7.5M17.2 17.5l3 7.5" ${a}/>
    <circle cx="16" cy="15.8" r="2.2" ${t(i.pink)}/>`),plant:n(`<path d="M16 20.5c0-5.2-3-8.3-7.3-8.3 0 4.3 3 7.6 7.3 8.3zM16 20.5c0-6.2 3.2-10.3 8.2-10.3 0 5.2-3.2 9.4-8.2 10.3z" ${t(i.mint)}/>
    <path d="M10 20.5h12l-1.6 7H11.6z" ${t(i.peach)}/>`),lamp:n(`<path d="M16 3v6" ${a}/>
    <path d="M8.5 17a7.5 7.5 0 0 1 15 0z" ${t(i.cream)}/>
    <path d="M13.5 20.5a2.5 2.5 0 0 0 5 0" ${a}/>
    <path d="M10 27h12" ${a}/>`),radio:n(`<path d="M10 11l-3.5-6" ${a}/>
    <rect x="4.5" y="11" width="23" height="15.5" rx="3.5" ${t(i.butter)}/>
    <circle cx="12" cy="18.7" r="4" ${t(i.cream)}/>
    <circle cx="22" cy="16" r="1.4" fill="${c}"/><circle cx="22" cy="21.4" r="1.4" fill="${c}"/>`),lantern:n(`<circle cx="16" cy="4.3" r="1.5" ${a}/>
    <path d="M11.5 9L16 6l4.5 3z" ${t(i.cream)}/>
    <path d="M11 9h10l2 6.5-2 7.5H11l-2-7.5z" ${t(i.peach)}/>
    <path d="M16 9v14M9.5 15.5h13" stroke="${c}" stroke-width="1.2" stroke-linecap="round"/>
    <path d="M12 23h8l-1 3h-6z" ${t(i.cream)}/>`),house:n(`<path d="M5.5 15L16 6l10.5 9" ${a}/>
    <path d="M8 13.5V26a1.5 1.5 0 0 0 1.5 1.5h13A1.5 1.5 0 0 0 24 26V13.5L16 7z" ${t(i.peach)}/>
    <path d="M16 23s-3.2-1.9-3.2-4a1.7 1.7 0 0 1 3.2-1 1.7 1.7 0 0 1 3.2 1c0 2.1-3.2 4-3.2 4z" fill="${i.pink}" stroke="${c}" stroke-width="1.1" stroke-linejoin="round"/>`),confetti:n(`<path d="M6 27l5-14 8.5 8.5z" ${t(i.butter)}/>
    <path d="M9.2 18.2l4.6 4.6" stroke="${c}" stroke-width="1.2" stroke-linecap="round"/>
    <path d="M17 11c1-2.5 3.5-2.5 3.5-5M21 14.5c2-1.6 4.2-.6 6-2.5" ${a}/>
    <circle cx="24.5" cy="6.5" r="1.6" fill="${i.pink}" stroke="${c}" stroke-width="1.1"/>
    <circle cx="14" cy="6" r="1.3" fill="${i.blue}" stroke="${c}" stroke-width="1.1"/>
    <circle cx="26" cy="19" r="1.3" fill="${i.mint}" stroke="${c}" stroke-width="1.1"/>`),lessSweet:n(`${u({fill:i.blue,x:-6,y:2.5,scale:.92})}
    <rect x="21.5" y="15.5" width="8" height="8" rx="2" ${t(i.cream)}/>
    <path d="M23.8 19.5h3.4" ${a}/>`),croissant:n(`<path d="M4.5 21c.5-6 5.5-11 11.5-11s11 5 11.5 11c-2.2 1.6-4.2 1.5-5.5.2-1.2 1.6-3.3 2.5-6 2.5s-4.8-.9-6-2.5c-1.3 1.3-3.3 1.4-5.5-.2z" ${t(i.butter)}/>
    <path d="M11 12.5l2 9M16 10.5v12.5M21 12.5l-2 9" stroke="${c}" stroke-width="1.2" stroke-linecap="round"/>`),camera:n(`<path d="M11.5 9.5l1.6-2.5h5.8l1.6 2.5" ${t(i.cream)}/>
    <rect x="4.5" y="9.5" width="23" height="16" rx="3.5" ${t(i.peach)}/>
    <circle cx="16" cy="17.5" r="4.6" ${t(i.cream)}/>
    <circle cx="23.5" cy="13" r="1.1" fill="${c}"/>`),plate:n(`<circle cx="16" cy="17" r="8.5" ${t(i.cream)}/><circle cx="16" cy="17" r="5" ${t(i.peach)}/>
    <path d="M4.5 8v5.5a1.5 1.5 0 0 0 3 0V8M6 14.5V27" ${a}/>
    <path d="M27 27V8c-2 1-2.6 3.5-2.6 6.5 0 1.2.6 2 1.6 2H27" ${a}/>`),cup:n(`${u({fill:i.peach,x:.5,y:2})}
    <path d="M8 28h16" ${a}/>`),cheers:n(`<g transform="rotate(-14 9 20)">${u({fill:i.pink,x:-3,y:6,scale:.72,steam:!1})}</g>
    <g transform="rotate(14 23 20)">${u({fill:i.butter,x:11,y:6,scale:.72,steam:!1})}</g>
    <path d="M16 4l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9z" fill="${c}"/>`),bigLittleCups:n(`${u({fill:i.blue,x:-3,y:3,scale:.85})}
    ${u({fill:i.pink,x:14,y:12,scale:.55,steam:!1})}
    <path d="M4 28h24" ${a}/>`),cupsHeart:n(`${u({fill:i.peach,x:-3,y:8,scale:.66,steam:!1})}
    ${u({fill:i.blue,x:12,y:8,scale:.66,steam:!1})}
    ${((e,t,n)=>`<g transform="translate(${e} ${t}) scale(${n})"><path d="M16 26s-9.5-5.6-9.5-12.2A5 5 0 0 1 16 11a5 5 0 0 1 9.5 2.8C25.5 20.4 16 26 16 26z" fill="${i.pink}" stroke="${c}" stroke-width="${(1.8/n).toFixed(2)}" stroke-linejoin="round"/></g>`)(9.5,0,.42)}`),books:n(`<rect x="5.5" y="21.5" width="21" height="5" rx="1.2" ${t(i.blue)}/>
    <rect x="7.5" y="16.5" width="18" height="5" rx="1.2" ${t(i.pink)}/>
    <rect x="6.5" y="11.5" width="18" height="5" rx="1.2" transform="rotate(-5 15.5 14)" ${t(i.butter)}/>`),coin1:n(`<circle cx="16" cy="16" r="9" ${t(i.butter)}/><circle cx="16" cy="16" r="5.6" ${a}/>`),coin2:n(`<circle cx="12" cy="18" r="7.5" ${t(i.butter)}/><circle cx="20" cy="14" r="7.5" ${t(i.butter)}/>
    <circle cx="20" cy="14" r="4.5" ${a}/>`),coin3:n(`<ellipse cx="16" cy="24" rx="9" ry="3" ${t(i.butter)}/>
    <path d="M7 24v-4M25 24v-4" ${a}/><ellipse cx="16" cy="20" rx="9" ry="3" ${t(i.butter)}/>
    <path d="M7 20v-4M25 20v-4" ${a}/><ellipse cx="16" cy="16" rx="9" ry="3" ${t(i.butter)}/>
    <path d="M24 5.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z" fill="${c}"/>`),prayerMat:n(`<rect x="8" y="3.5" width="16" height="23" rx="2" ${t(i.blue)}/>
    <path d="M12 22.5V12.5c0-2.6 2-4.6 4-6 2 1.4 4 3.4 4 6v10z" ${t(i.cream)}/>
    <path d="M10 29v-2.5M13.3 29v-2.5M16.6 29v-2.5M20 29v-2.5M22 29v-2.5" ${a}/>`),halalPlate:n(`<circle cx="16" cy="16" r="10.5" ${t(i.cream)}/><circle cx="16" cy="16" r="6.8" ${t(i.mint)}/>
    <path d="M13 16.3l2.2 2.3 4-4.6" ${a}/>`),noAlcohol:n(`<path d="M14 4.5h4v5l2.2 3V26a2 2 0 0 1-2 2h-4.4a2 2 0 0 1-2-2V12.5l2.2-3z" ${t(i.blue)}/>
    <path d="M6.5 26.5L25.5 5.5" stroke="${i.cream}" stroke-width="5" stroke-linecap="round"/>
    <path d="M6.5 26.5L25.5 5.5" ${a}/>`),armchair:n(`<path d="M8.5 15v-4a3 3 0 0 1 3-3h9a3 3 0 0 1 3 3v4" ${t(i.pink)}/>
    <path d="M5.5 16a2.2 2.2 0 0 1 4.4 0v3.5h12.2V16a2.2 2.2 0 0 1 4.4 0v6.5a2 2 0 0 1-2 2h-17a2 2 0 0 1-2-2z" ${t(i.pink)}/>
    <path d="M9 24.5v3M23 24.5v3" ${a}/>`),wifi:n(`<path d="M5.5 13a15 15 0 0 1 21 0M9.3 17a9.6 9.6 0 0 1 13.4 0M13 21a4.3 4.3 0 0 1 6 0" ${a}/>
    <circle cx="16" cy="24.7" r="1.7" fill="${c}"/>`),plug:n(`<path d="M13 13V7.5M19 13V7.5" ${a}/>
    <path d="M10.5 13h11v4.5a5.5 5.5 0 0 1-11 0z" ${t(i.butter)}/>
    <path d="M16 23v5" ${a}/>`),lateNight:n(l),parking:n(`<rect x="6" y="6" width="20" height="20" rx="5.5" ${t(i.blue)}/>
    <path d="M13 22V10.5h3.8a3.4 3.4 0 0 1 0 6.8H13" ${a}/>`),heart:n(`<path d="M16 26s-9.5-5.6-9.5-12.2A5 5 0 0 1 16 11a5 5 0 0 1 9.5 2.8C25.5 20.4 16 26 16 26z" ${t(i.pink)}/>`)};function f(e){let t=[...e];for(let e=t.length-1;e>0;e--){let n=Math.floor(Math.random()*(e+1));[t[e],t[n]]=[t[n],t[e]]}return t}function p(e,t,n){return t.budget?e.price===n:n===`Fully halal menu`?e.halal===`confirmed`||e.halal===`no-meat`:e.tags?.includes(n)??!1}function ee(e,t){return t===`Fully halal menu`&&e.halal===`not-fully`?`Not fully halal`:null}var m=e.map(e=>({...e,options:e.options.filter(t=>t.noDrink||s.some(n=>p(n,e,t.label)))})).filter(e=>e.options.length>=2),h={},g=`/saffron-diaries/`,_=Object.fromEntries(s.map(e=>[e.id,e])),v=e=>`var(--pastel-${s.indexOf(e)%5+1})`,y=`saffron-diaries-ratings`;function te(){try{return JSON.parse(localStorage.getItem(y))??{}}catch{return{}}}var b=e=>te()[e.id],x=e=>e.replace(/[&<>"']/g,e=>`&#${e.charCodeAt(0)};`);function S(){let e=location.hash.slice(1)||`home`;if(e===`gallery`)return location.replace(`#cafes`);if(e===`history`)return location.replace(`#my-spots`);let[t,n]=e.split(`/`);t===`cafe`&&function(e){let t=document.getElementById(`cafe-page`);if(!e){t.innerHTML=`<p>That café isn't here. <a href="#cafes">See all cafés</a></p>`;return}let n=(e,t)=>t?`<div class="entry"><h3>${e}</h3><p>${t}</p></div>`:``,r=(e.photos??[]).slice(0,3),i=ne(e);t.innerHTML=`
    <a class="back-link" href="#cafes">← All cafés</a>
    <article class="diary" style="--pastel: ${v(e)}">
      <p class="diary-date">Dear Diary · ${M(e)}</p>
      <h1>${e.name}</h1>
      ${e.description?`<p class="diary-lede">${e.description}</p>`:``}
      ${r.length?`<div class="diary-photos">${r.map(t=>w(e,t)).join(``)}</div>`:`<div class="diary-photos single">${w(e)}</div>`}
      ${n(`What I ordered`,e.ordered)}
      ${n(`What I'd skip`,e.skip)}
      ${n(`Best seat`,e.bestSeat)}
      ${n(`Bring your…`,e.bringYour)}
      ${e.note?`<p class="note">${e.note}</p>`:``}
      <dl class="facts">
        <div><dt>Halal</dt><dd><div class="card-top">${k(e)}${O(e,{only:!0})}</div>${e.halalChecked?` <span class="checked">checked ${e.halalChecked}</span>`:``}</dd></div>
        ${O(e,{only:!1})?`<div><dt>Good to know</dt><dd><div class="card-top">${O(e,{only:!1})}</div></dd></div>`:``}
        <div><dt>${i.length>1?`Towns`:`Town`}</dt><dd>${M(e)}</dd></div>
        ${e.hours?`<div><dt>Hours</dt><dd>${e.hours}</dd></div>`:``}
        ${e.rating==null?``:`<div><dt>Rating</dt><dd>${A(e.rating)}</dd></div>`}
      </dl>
      ${h[e.id]?.length?function(e){return`<section class="peek">
    <h3>A peek inside</h3>
    <div class="gallery-grid">${h[e.id].map((t,n)=>`<button type="button" data-peek="${n}" aria-label="Open photo ${n+1}"><img src="${g}photos/${t.thumb}" alt="Inside ${e.name}" loading="lazy" /></button>`).join(``)}</div>
  </section>`}(e):e.peek?.length?function(e){let t=e.instagram?.match(/instagram\.com\/([^/?#]+)/)?.[1];return`<section class="peek">
    <h3>A peek inside</h3>
    <div class="peek-card">
      <div class="peek-head">
        <span class="peek-avatar">${e.logo?`<img src="${g}photos/${e.logo}" alt="" />`:C(e)}</span>
        <span class="peek-names"><b>${t??e.name}</b>${t?`<span>${e.name}</span>`:``}</span>
      </div>
      <div class="peek-grid">${H(e).map((t,n)=>`<button type="button" data-peek="${n}" aria-label="Open photo ${n+1}"><img src="${g}photos/${t.src}" alt="Inside ${e.name}" loading="lazy" /></button>`).join(``)}</div>
    </div>
  </section>`}(e):``}
      ${b(e)?`<div class="entry my-rating"><h3>Your rating</h3><p>${A(b(e).stars)}</p>${b(e).text?`<p>${x(b(e).text)}</p>`:``}<a href="#rate/${e.id}">Edit</a></div>`:``}
      <div class="diary-links">
        ${i.map(t=>`<a class="btn btn-primary" href="${re(e,t)}" target="_blank" rel="noopener">${i.length>1?`Maps: ${t.town}`:`Open in Google Maps`}</a>`).join(``)}
        ${e.instagram?`<a class="btn btn-ghost btn-small" href="${e.instagram}" target="_blank" rel="noopener">Instagram</a>`:``}
      </div>
    </article>`,t.querySelectorAll(`[data-peek]`).forEach(t=>t.addEventListener(`click`,()=>{G=h[e.id]?.length?h[e.id]:H(e),q(Number(t.dataset.peek))}))}(_[n]),t===`my-spots`&&et(),t===`rate`&&function(e){let t=document.getElementById(`rate-root`);if(!e){t.innerHTML=`
      <p class="eyebrow">Rate a café</p>
      <h2 class="rate-title">Pick the café to rate</h2>
      <p class="lede">Tap one, give it stars, and write it up.</p>
      <div class="rate-grid">${s.map(e=>`<a class="rate-tile" href="#rate/${e.id}" style="--pastel: ${v(e)}">
          <span class="rate-name">${e.name}</span>
          <span class="rate-town">${M(e)}</span>
          ${b(e)?`<span class="rate-done">${A(b(e).stars)}</span>`:``}
        </a>`).join(``)}</div>`;return}let n=b(e)??{stars:0,text:``},r=n.stars;t.innerHTML=`
    <a class="back-link" href="#rate">← All cafés</a>
    <div class="quiz-card rate-card" style="--pastel: ${v(e)}">
      <p class="eyebrow">Rate a café</p>
      <h2>${e.name}</h2>
      <p class="muted">${M(e)}</p>
      <div class="star-picker" role="radiogroup" aria-label="Stars">
        ${[1,2,3,4,5].map(e=>`<button type="button" class="star" role="radio" data-n="${e}" aria-label="${e} star${e>1?`s`:``}">★</button>`).join(``)}
      </div>
      <label class="rate-label" for="rate-text">Write it up</label>
      <textarea id="rate-text" rows="6" placeholder="What did you order? How was the vibe? Would you go back?">${x(n.text)}</textarea>
      <p class="fine-print">Saved on this device only. Want it on Saffron Diaries? Copy it and send it to me.</p>
      <p class="rate-status" role="status"></p>
      <div class="quiz-nav">
        <button class="btn btn-ghost" id="rate-copy">Copy it</button>
        <button class="btn btn-primary" id="rate-save">Save my rating</button>
      </div>
    </div>`;let i=t.querySelector(`.rate-status`),a=()=>t.querySelectorAll(`.star`).forEach(e=>{let t=Number(e.dataset.n)<=r;e.classList.toggle(`on`,t),e.setAttribute(`aria-checked`,String(Number(e.dataset.n)===r))});a(),t.querySelectorAll(`.star`).forEach(e=>e.addEventListener(`click`,()=>{r=Number(e.dataset.n),i.textContent=``,a()}));let o=()=>t.querySelector(`#rate-text`).value.trim();t.querySelector(`#rate-save`).addEventListener(`click`,()=>{if(!r)return i.textContent=`Pick how many stars first.`;i.textContent=function(e,t){try{return localStorage.setItem(y,JSON.stringify({...te(),[e]:t})),!0}catch{return!1}}(e.id,{stars:r,text:o(),date:new Date().toISOString()})?`Saved! You'll see it on ${e.name}'s page.`:`Couldn't save on this browser, but you can still copy it.`}),t.querySelector(`#rate-copy`).addEventListener(`click`,async()=>{let t=`${e.name}: ${r?`${r}/5 stars`:`no stars yet`}${o()?`
${o()}`:``}`;try{await navigator.clipboard.writeText(t),i.textContent=`Copied! Paste it to me and I can put it on the site.`}catch{i.textContent=`Couldn't copy. Select the text and copy it yourself.`}})}(_[n]),t===`cafes`&&V(...B),document.querySelectorAll(`.tab`).forEach(e=>e.classList.toggle(`active`,e.id===`tab-${t}`));let r=t===`cafe`?`cafes`:t;document.querySelectorAll(`nav a`).forEach(e=>e.classList.toggle(`active`,e.dataset.tab===r)),window.scrollTo(0,0)}window.addEventListener(`hashchange`,S);function C(e){let t=e.tags??[];return`<svg viewBox="0 0 100 80" class="drink" aria-hidden="true">
    <ellipse cx="50" cy="66" rx="27" ry="4" fill="#2b2a27" opacity=".12"/>
    <path d="M44 30 C40 25 48 22 44 16 M56 30 C52 25 60 22 56 16" fill="none" stroke="#2b2a27" stroke-width="1.8" stroke-linecap="round" opacity=".45"/>
    <path d="M68 42 C77 42 77 55 67 55" fill="none" stroke="#2b2a27" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M32 38 H68 V46 C68 58 60 64 50 64 C40 64 32 58 32 46 Z" fill="#fff" stroke="#2b2a27" stroke-width="2.2" stroke-linejoin="round"/>
    <ellipse cx="50" cy="38" rx="18" ry="3.6" fill="${t.includes(`Matcha`)?`#a9c08e`:t.includes(`Chai or Adeni tea`)?`#d8a56f`:`#b07a52`}" stroke="#2b2a27" stroke-width="2.2"/>
  </svg>`}function w(e,t=e.photos?.[0]??e.logo){let n=t===e.logo&&e.logoFit===`contain`,r=n&&e.logoBg?` style="background: ${e.logoBg}"`:``;return`<div class="arch${n?` fit-contain`:``}"${r}>${t?`<img src="${g}photos/${t}" alt="${e.name}" loading="lazy" />`:C(e)}</div>`}var T={confirmed:{label:`Halal`,cls:`halal-yes`},"no-meat":{label:`Halal`,cls:`halal-yes`},ask:{label:`Ask if halal`,cls:`halal-ask`},"not-fully":{label:`Not fully halal`,cls:`halal-no`}},E=[{label:`Prayer space`,icon:`prayerMat`,has:e=>e.tags?.includes(`Prayer space nearby`)},{label:`Vegetarian-friendly`,icon:`leaf`,has:e=>e.vegetarian},{label:`Open late`,icon:`moon`,has:e=>e.tags?.includes(`Open late (some nights)`)}],D=`Vegetarian-friendly`,O=(e,{max:t=E.length,only:n}={})=>E.filter(t=>t.has(e)&&(n===void 0||t.label===D===n)).slice(0,t).sort((e,t)=>(t.label===D)-(e.label===D)).map(e=>`<span class="badge extra-badge"><span class="extra-icon">${d[e.icon]}</span>${e.label}</span>`).join(``),k=e=>{let t=T[e.halal]??T.ask;return`<span class="badge ${t.cls}">${t.label}</span>`};function A(e){let t=Math.round(e);return`<span class="stars" aria-label="${e} out of 5">${`★`.repeat(t)}${`☆`.repeat(5-t)}</span> ${e}`}function j(e,t=[],n=[]){return`
    <a class="card" href="#cafe/${e.id}" style="--pastel: ${v(e)}">
      ${w(e)}
      <div class="card-top">
        <span class="badge">${e.type}</span>
        ${k(e)}
        ${O(e,{max:2})}
        ${e.peek?.length?`<span class="badge photos-badge">See photos</span>`:``}
      </div>
      <h3>${e.name}</h3>
      <p class="muted">${[M(e),e.price].filter(Boolean).join(` · `)}</p>
      ${e.description?`<p>${e.description}</p>`:``}
      ${e.note?`<p class="note">${e.note}</p>`:``}
      ${t.length?`<div class="chips">${t.map(e=>`<span class="chip">✓ ${e}</span>`).join(``)}</div>`:``}
      ${n.length?`<div class="chips missing">${n.map(e=>`<span class="chip">${e}</span>`).join(``)}</div>`:``}
      ${e.rating==null?``:`<div class="rating">${A(e.rating)}</div>`}
      ${b(e)?`<div class="rating my-rating-line">Your rating ${A(b(e).stars)}</div>`:``}
    </a>`}var ne=e=>e.locations??[{town:e.town,address:e.address}],M=e=>ne(e).map(e=>e.town).join(` & `),N=e=>[e.area].flat(),re=(e,t)=>`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(t.address?`${e.name}, ${t.address}`:`${e.name}, ${t.town}, NJ`)}`,P=document.getElementById(`moods`),ie=document.getElementById(`mood-results`),ae=document.getElementById(`mood-note`);P.innerHTML=o.map(e=>`<button class="mood" data-mood="${e.id}"><span class="icon">${d[e.icon]}</span>${e.label}</button>`).join(``),P.querySelectorAll(`.mood`).forEach(e=>e.addEventListener(`click`,()=>{P.querySelectorAll(`.mood`).forEach(t=>t.classList.toggle(`active`,t===e));let t=o.find(t=>t.id===e.dataset.mood),n=f(s.filter(e=>e.moods?.includes(t.id))).slice(0,3);ae.textContent=t.note??``,ae.hidden=!t.note,ie.innerHTML=n.length?n.map(e=>j(e)).join(``):`<p class="muted">No spots for this mood yet. Know one? Tell me below!</p>`})),document.getElementById(`picks`).innerHTML=s.filter(e=>e.pick).map(e=>j(e)).join(``);var F=document.getElementById(`suggest-dialog`),I=document.getElementById(`suggest-form`),L=document.getElementById(`suggest-msg`);document.querySelectorAll(`[data-open-suggest]`).forEach(e=>e.addEventListener(`click`,()=>{I.reset(),L.hidden=!0,F.showModal()})),document.getElementById(`close-suggest`).addEventListener(`click`,()=>F.close()),I.addEventListener(`submit`,e=>{e.preventDefault(),L.textContent=`Suggestions aren't open yet. Check back soon!`,L.hidden=!1});var oe=document.getElementById(`cafe-root`),R=document.getElementById(`cafe-filters`),se=[`All`,...new Set(s.flatMap(N))],z=document.getElementById(`feature-filters`),B=[`All`,null];function V(e=`All`,t=null){B=[e,t],R.innerHTML=se.map(t=>`<button class="filter ${t===e?`active`:``}" data-area="${t}">${t}</button>`).join(``),R.querySelectorAll(`.filter`).forEach(e=>e.addEventListener(`click`,()=>V(e.dataset.area,t))),z.innerHTML=E.map(e=>`<button class="filter ${e.label===t?`active`:``}" data-feature="${e.label}" aria-pressed="${e.label===t}"><span class="extra-icon">${d[e.icon]}</span>${e.label}</button>`).join(``),z.querySelectorAll(`.filter`).forEach(n=>n.addEventListener(`click`,()=>V(e,n.dataset.feature===t?null:n.dataset.feature)));let n=E.find(e=>e.label===t);oe.innerHTML=s.filter(t=>(e===`All`||N(t).includes(e))&&(!n||n.has(t))).sort((e,t)=>(t.pick??!1)-(e.pick??!1)).map(e=>j(e)).join(``)}V();var H=e=>(e.peek??[]).map(e=>typeof e==`string`?{src:e}:e),U=document.getElementById(`lightbox`),W=U.querySelector(`img`),ce=U.querySelector(`.lightbox-credit`),G=[],K=0;function q(e){K=(e+G.length)%G.length;let t=G[K];W.src=`${g}photos/${t.src}`,t.w?[W.width,W.height]=[t.w,t.h]:[`width`,`height`].forEach(e=>W.removeAttribute(e)),ce.textContent=t.credit?`Photo: ${t.credit}`:``,U.querySelectorAll(`.lightbox-nav`).forEach(e=>e.hidden=G.length<2),U.open||U.showModal()}U.querySelector(`.lightbox-prev`).addEventListener(`click`,()=>q(K-1)),U.querySelector(`.lightbox-next`).addEventListener(`click`,()=>q(K+1)),U.querySelector(`.lightbox-close`).addEventListener(`click`,()=>U.close()),U.addEventListener(`click`,e=>e.target===U&&U.close()),U.addEventListener(`keydown`,e=>{e.key===`ArrowLeft`&&q(K-1),e.key===`ArrowRight`&&q(K+1),e.key===`Escape`&&U.close()});var J=null;U.addEventListener(`touchstart`,e=>J=e.touches[0].clientX,{passive:!0}),U.addEventListener(`touchend`,e=>{let t=e.changedTouches[0].clientX-(J??0);J!=null&&Math.abs(t)>40&&G.length>1&&q(K+(t<0?1:-1)),J=null});var Y=document.getElementById(`quiz-root`),X=0,Z=[];function le(){++X<m.length?Q():function(){let[{p:e,matched:t,missing:n},...r]=function(e){let t=s.map(t=>function(e,t){let n=0,r=[],i=[];return m.forEach((a,o)=>{for(let s of[t[o]??[]].flat())p(e,a,s)?(a.mustHave||(n+=a.weight??1),r.push(s)):a.mustHave&&i.push(ee(e,s)??`Not sure about ${s.toLowerCase()}, ask the café`)}),n>0&&(n+=e.boost??0),{p:e,score:n,matched:r,missing:i}}(t,e)),n=t.filter(e=>!e.missing.length);return n.length&&(t=n),f(t).sort((e,t)=>e.missing.length-t.missing.length||t.score-e.score)}(Z),i=r.slice(0,2);(function(e){try{localStorage.setItem($,JSON.stringify([e,...ue()].slice(0,20)))}catch{}})({date:new Date().toISOString(),spot:e.id,others:i.map(e=>e.p.id),answers:m.map((e,t)=>({question:e.question,answer:[Z[t]??[]].flat()}))}),Y.innerHTML=`
    <div class="progress"><div style="width:100%"></div></div>
    <p class="eyebrow">All done!</p>
    <h2>Your spot is…</h2>
    ${n.length?`<p class="note">I'm not sure any café has every must-have you picked, so here's the closest one.</p>`:``}
    <div class="spot-card" style="--pastel: ${v(e)}">
      ${w(e)}
      <h3>${e.name}</h3>
      <p class="spot-town">${[M(e),e.price].filter(Boolean).join(` · `)}</p>
      <div class="spot-halal">${k(e)}</div>
      ${e.description?`<p>${e.description}</p>`:``}
      ${e.note?`<p class="note">${e.note}</p>`:``}
      ${t.length?`<div class="chips">${t.map(e=>`<span class="chip">✓ ${e}</span>`).join(``)}</div>`:``}
      ${n.length?`<div class="chips missing">${n.map(e=>`<span class="chip">${e}</span>`).join(``)}</div>`:``}
      <div class="spot-brand"><img src="${g}logo.svg" alt="" />Saffron Diaries</div>
    </div>
    <div class="quiz-nav">
      <button class="btn btn-ghost" id="restart">Start over</button>
      <a class="btn btn-primary" href="#cafe/${e.id}">See the café</a>
    </div>
    ${i.length?`<h3 class="also-title">You might also like…</h3>
    <div class="results">${i.map(e=>j(e.p,e.matched,e.missing)).join(``)}</div>`:``}`,document.getElementById(`restart`).addEventListener(`click`,tt)}(),window.scrollTo(0,0)}function Q(){let e=m[X],t=Z[X]??(e.multi?[]:null),n=m.slice(0,X).flatMap((e,t)=>e.options.filter(e=>[Z[t]??[]].flat().includes(e.label)).flatMap(e=>e.hides??[])),r=e.options.filter(e=>!n.includes(e.label)),i=0;Y.innerHTML=`
    <div class="progress"><div style="width:${(X+1)/(m.length+1)*100}%"></div></div>
    <p class="eyebrow">Question ${X+1} of ${m.length}</p>
    <h2>${e.question}</h2>
    ${e.multi?`<p class="muted">Pick as many as you like.</p>`:``}
    <div class="options ${e.multi?`options-multi`:``}">
      ${r.map((n,r)=>{let a=n.green?`var(--pastel-5)`:`var(--pastel-${i++%4+1})`;return`<button class="option ${(n=>e.multi?t.includes(n):t===n)(n.label)?`selected`:``}" data-i="${r}" style="--pastel: ${a}">
            <span class="icon opt-icon">${d[n.icon]}</span>${n.label}</button>`}).join(``)}
    </div>
    <div class="quiz-nav">
      <button class="btn btn-ghost" id="back">← Back</button>
      ${e.multi?`<button class="btn btn-primary" id="done">Find my spot</button>`:``}
    </div>`,Y.querySelectorAll(`.option`).forEach(n=>n.addEventListener(`click`,()=>{let i=r[n.dataset.i].label;e.multi?(Z[X]=t.includes(i)?t.filter(e=>e!==i):[...t,i],Q()):(Z[X]=i,le())})),Y.querySelector(`#back`).addEventListener(`click`,()=>{if(X===0)return nt();X--,Q()}),Y.querySelector(`#done`)?.addEventListener(`click`,()=>{Z[X]=t,le()})}var $=`saffron-diaries-history`;function ue(){try{return JSON.parse(localStorage.getItem($))??[]}catch{return[]}}var de={"Something not too sweet":`A drink that's not too sweet`,"Something sweet":`A dessert`};function et(){let e=document.getElementById(`history-root`),t=ue().filter(e=>_[e.spot]);t.length?(e.innerHTML=`
    ${t.map((e,t)=>{let n=_[e.spot],r=e.others.map(e=>_[e]).filter(Boolean);return`<article class="history-entry" style="--pastel: ${v(n)}">
          <p class="history-date">${t===0?`Last time · `:``}${(e=>new Date(e).toLocaleString(`en-US`,{month:`short`,day:`numeric`,hour:`numeric`,minute:`2-digit`}))(e.date)}</p>
          <h3>Your spot: <a href="#cafe/${n.id}">${n.name}</a></h3>
          ${r.length?`<p class="history-also">Also: ${r.map(e=>`<a href="#cafe/${e.id}">${e.name}</a>`).join(`, `)}</p>`:``}
          <div class="history-answers">
            ${e.answers.filter(e=>e.answer.length).map(e=>`<div><span class="history-q">${e.question}</span> ${e.answer.map(e=>de[e]??e).join(`, `)}</div>`).join(``)}
          </div>
        </article>`}).join(``)}
    <button class="btn btn-ghost" id="clear-history">Clear history</button>`,document.getElementById(`clear-history`).addEventListener(`click`,()=>{try{localStorage.removeItem($)}catch{}et()})):e.innerHTML=`<div class="history-empty">
      <p>No spots yet. Take the quiz and your answers and spots will show up here.</p>
      <a class="btn btn-primary" href="#quiz">Find my spot</a></div>`}function tt(){X=0,Z=[],Q()}function nt(){X=0,Z=[],Y.innerHTML=`
    <div class="quiz-intro">
      <img class="intro-logo" src="${g}logo.svg" alt="" />
      <h2>Let's find your spot</h2>
      <p class="lede">Tell me what you're craving and the vibe you want, and I'll match you with a café in Central Jersey.</p>
      <ol class="intro-steps">
        <li style="--pastel: var(--pastel-1)"><span class="icon">${d.chat}</span>Answer ${m.length} quick questions</li>
        <li style="--pastel: var(--pastel-2)"><span class="icon">${d.cup}</span>Get your perfect café</li>
        <li style="--pastel: var(--pastel-3)"><span class="icon">${d.camera}</span>Screenshot it for the group chat</li>
      </ol>
      <p class="fine-print">Takes about a minute. Your results get saved in My Spots.</p>
      <button class="btn btn-primary" id="start-quiz">Start the quiz</button>
    </div>`,document.getElementById(`start-quiz`).addEventListener(`click`,tt)}nt(),S();