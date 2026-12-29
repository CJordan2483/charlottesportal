(() => {
  const root=document.getElementById('adventures')
  const find=q=>root.querySelector(q)
  const pages=['island','library','paint','stickers','door','flight','creator','treasure','wishes','forest-music','paper','lagoon','snowpost','seasons','treehouse','map','author','duel','endless']
  const names=['Dino Discovery Island','Storybook Library','Creative Studio','Woodland Sticker Book','Secret Birthday Door','Above the Clouds','Animal Creator','Dad’s Treasure Hunt','Wishing Tree','Musical Forest','The World Charlotte Draws','Dino Island · Beyond the Falls','Monster Friends · Star Delivery','Four Seasons Sticker Hunt','Charlotte’s Treehouse','Woodland World Map','Make a Storybook','Dad vs. Charlotte','Endless Skies']
  const prizes=[
    ['🦕','Sprout','Hatch the spotted egg on Dino Island.'],
    ['🦴','Fossil finder','Dig up both fossil pieces on the island.'],
    ['🦖','Little Roar','Help the lost baby get home.'],
    ['🐚','Moon shell','Finish The Singing Shell.'],
    ['🌈','Rainbow tail','Finish The Colour Thief.'],
    ['🖌️','Paint pal','Make a mark in the Creative Studio.'],
    ['🧁','Cake for two','Unwrap the berry parcel behind the golden door.'],
    ['🎈','Sky rider','Open the sky parcel behind the golden door.'],
    ['🦊','Little Fox','Open the forest parcel behind the golden door.'],
    ['🌠','Cloud glider','Finish any Above the Clouds flight.'],
    ['🐾','Paw print','Keep a friend in Animal Creator.'],
    ['🐉','Treasure dragon','Open Dad’s treasure chest.'],
    ['🌙','Wish keeper','Hang a wish on the Wishing Tree.'],
    ['🎶','Forest musician','Record a tune in the Musical Forest.'],
    ['🐶','Pip','Finish One Ear Up.'],
    ['🐦','Bluebird','Finish Bluebird.'],
    ['🍕','Pizza Flip','Finish Pizza Pizza!'],
    ['🪨','Stepping stones','Cross the lagoon.'],
    ['💎','Crystal cave','Echo all three crystal patterns.'],
    ['🎄','Star delivery','Help the Monster Friends decorate the tree.'],
    ['🌷','Spring','Solve the spring riddle.'],
    ['🪸','Summer','Solve the summer riddle.'],
    ['🌰','Autumn','Solve the autumn riddle.'],
    ['❄️','Winter','Solve the winter riddle.']
  ]
  const loadList=key=>{
    try{const data=JSON.parse(storage.get(key));if(Array.isArray(data))return data}catch{}
    return []
  }
  const collection=stickerStudio({prizes,loadList,find,go,draw:icon=>{tool=icon;go('paint')}})
  const earned=collection.earned
  const tiles=pages.map((page,i)=>`<button data-go="${page}"><span class="vignette art${i}" aria-hidden="true">${i===3?'⭐':i===7?'🗝️': ''}</span><strong>${names[i]}</strong></button>`).join('')
  root.innerHTML=`<div id="pathsHome"><small>✦ FOX & DINO’S TRAIL MAP ✦</small><h2>Pick an adventure</h2>
    <div class="tools newTrails"><button data-go="collection">⭐ My collection</button><button data-go="treehouse">🏡 My treehouse</button><button data-go="map">🧭 World map</button><button data-go="author">✍️ Make a book</button><button data-go="duel">🏁 Dad vs. Charlotte</button></div><div class="destinations">${tiles}</div></div>
    <div id="playground" hidden>
      <div class="route"><button data-go="home">← Adventures</button><button data-go="treehouse">🏡 Treehouse</button><button data-go="map">Map</button><button data-go="stickers" id="tally"></button></div>
      <h2 tabindex="-1" id="place"></h2><div id="activity"></div>
    </div><output id="earned" aria-live="polite"></output>`
  const area=find('#activity')
  const tally=()=>find('#tally').textContent='⭐ Stickers · '+collection.total()
  let timer
  function award(n){
    const message=collection.add(n)
    tally()
    const toast=find('#earned')
    toast.textContent=message;toast.hidden=false
    clearTimeout(timer);timer=setTimeout(()=>toast.hidden=true,3000)
  }
  const pathButton=(label,fn,parent=area)=>{
    const b=document.createElement('button')
    b.textContent=label;b.onclick=fn;parent.append(b)
    return b
  }
  const forest=forestExtras({area,find,award,button:pathButton,loadList})
  const trip=journeys({area,find,go,button:pathButton,award,earned})
  const extras=skyAdventures({area,go,award,find,button:pathButton})
  const home=woodlandHome({area,go,find,button:pathButton,earned,prizes,dragon:extras.creature})
  find('.destinations .art5').innerHTML=extras.creature
  find('.destinations .art6').innerHTML=extras.portrait()
  function go(page,scroll=true){
    extras.leave();forest.leave();home.leave()
    if(page==='bookshelf'){home.shelf();return}
    const special=['collection','scrapbook'].includes(page)
    const i=pages.indexOf(special?'stickers':page)
    find('#pathsHome').hidden=i>=0
    find('#playground').hidden=i<0
    find('#earned').hidden=true
    area.replaceChildren()
    tally()
    if(i>=0){
      find('#place').textContent=names[i]
      if(special)collection.show(page)
      else [island,library,paint,album,door,extras.flight,extras.creator,extras.hunt,forest.wishing,forest.band,trip.drawings,trip.lagoon,trip.christmas,trip.seasons,home.room,home.map,home.author,()=>extras.flight('duel'),()=>extras.flight('endless')][i]()
      find('#place').focus({preventScroll:true})
    }
    if(scroll)root.scrollIntoView({block:'start'})
  }
  root.addEventListener('click',event=>{
    const button=event.target.closest('[data-go]')
    if(button)go(button.dataset.go)
  })
  const state={hatched:false,dug:new Set(),rescued:false}
  function island(){
    area.innerHTML=`<p>Tap the island to explore. Can you bring a baby dinosaur home?</p>
      <div class="vignette art0 island" aria-label="Dino island exploration map"></div>
      <div class="islandTrail"></div><p class="tip" role="status">Something is wiggling in the grass…</p><div class="tools"></div>`
    pathButton('Beyond the Falls →',()=>go('lagoon'))
    const map=find('.island'), tools=find('.tools')
    function refresh(message){
      find('.tip').textContent=message
      find('.islandTrail').textContent=(state.hatched?'✓ ':'')+'Egg   ·   Fossils '+state.dug.size+'/2   ·   '+(state.rescued?'Home!':'Rescue')
      if(state.hatched&&state.dug.size===2&&state.rescued){
        find('.tip').textContent='Everyone made it home! The fossils fit together into a tiny dinosaur footprint.'
        tools.replaceChildren()
        pathButton('Explore again',()=>{state.hatched=state.rescued=false;state.dug.clear();island()},tools)
        pathButton('Read an island story',()=>readBook(0),tools)
      }
    }
    function spot(x,y,icon,name,fn){
      const b=pathButton(icon,()=>fn(b),map)
      b.setAttribute('aria-label',name)
      b.style.left=x+'%';b.style.top=y+'%'
    }
    spot(34,72,state.hatched?'🦕':'🥚','Check the spotted egg',b=>{
      if(state.hatched)return
      state.hatched=true;b.textContent='🦕';award(0)
      refresh('Crack! Meet Sprout. Her little brother is stuck across the water. Find the two buried bones!')
    })
    ;[[18,42],[68,76]].forEach(([x,y],i)=>spot(x,y,state.dug.has(i)?'🦴':'⛏️','Dig at '+(i?'the beach':'the falls'),b=>{
      if(state.dug.has(i))return
      b.textContent='🦴';state.dug.add(i)
      if(state.dug.size===2)award(1)
      refresh(state.dug.size===2?'A pair of fossil arrows point to the little dinosaur!':'One fossil points to another dig site. Look for the other pickaxe.')
    }))
    spot(83,39,state.rescued?'💕':'🦖','Rescue the baby dinosaur',b=>{
      if(state.rescued)return
      if(!state.hatched)return refresh('He’s calling for his sister. Try warming the spotted egg first!')
      if(state.dug.size<2)return refresh('Dig at both pickaxes to find a safe place to cross.')
      refresh('Little Roar is afraid of the water. How will you help him across?')
      tools.replaceChildren()
      pathButton('Splash across',()=>refresh('Oops! The splash scared him. Try building something he can float on.'),tools)
      pathButton('Make a leaf raft',()=>{state.rescued=true;b.textContent='💕';award(2);refresh('')},tools)
    })
    refresh('Tap the egg, dig for fossils and help Little Roar.')
  }
  const books=[
    ['The Singing Shell',0,[
      ['A tiny shell washed ashore singing half a song. Every time Dino sang the other half, the tide tickled his toes.', 'Follow the tide',1,'Sing to the moon',2],
      ['A crab was conducting an orchestra of bubbles. “We need a drummer!” she called.', 'Drum on a coconut',3,'Tap a rhythm with your tail',4],
      ['The moon dipped so low that Fox could see a little silver door. Someone behind it was humming.', 'Knock twice',5,'Send up the shell',6],
      ['The coconut cracked on the last beat. Out popped a sleepy hermit crab. “That was my front door!” He joined in on the spoons.'],
      ['Dino’s tail made the whole beach bounce. The bubbles floated over the island, each carrying a tiny concert inside.'],
      ['The moon opened in her slippers. She had forgotten her lullaby. The three friends finished it together, and the sea fell asleep.'],
      ['The shell became a silver crescent in the sky. On quiet nights you can still hear the ocean up there.']
    ]],
    ['The Colour Thief',2,[
      ['Fox woke up with a white tail. His red scarf was white too. A trail of orange pawprints led away from the easel.', 'Follow the prints',1,'Look in the paint pot',2],
      ['The prints ended at a tiny grey cloud. “I only wanted to try being a sunset,” it sniffled.', 'Share the orange',3,'Paint a new sky',4],
      ['Inside the pot, a little rainbow was stuck upside down. All its colours had fallen out.', 'Tickle the rainbow',5,'Ask Dino for help',6],
      ['Fox kept an orange stripe. The little cloud wore the rest. From then on, every sunset had a fluffy white tip.'],
      ['They painted the sky with purple dots and green swirls. That night, the stars asked for paintbrushes too.'],
      ['One giggle shook every colour loose. Fox got his orange back, along with seven freckles he decided to keep.'],
      ['Dino lifted the rainbow on his horns. Its colours poured back into the world. A little pink landed on his nose.']
    ]]
  ]
  function library(){
    area.innerHTML='<p>Choose a cover. A different choice can lead to a different ending.</p><div class="shelf"></div>'
    pathButton('More stories from Charlotte’s drawings',()=>go('paper'))
    const shelf=find('.shelf')
    ;[...books,['The Mystery of the Missing Star',5],['The Smallest Footprint',1]].forEach(([name,art],i)=>{
      const b=pathButton('',[()=>readBook(0),()=>readBook(1),()=>$('#read-star').click(),story][i],shelf)
      b.innerHTML=`<span class="vignette art${art}"></span><strong>${name}</strong>`
    })
  }
  function readBook(i,path=[0],run={}){
    const [title,art,chapters]=books[i]
    const [text,a,b,c,d]=chapters[path.at(-1)]
    find('#place').textContent=title
    area.innerHTML=`<article class="leaf"><div class="vignette art${art}"></div><p></p><div class="tools"></div></article>`
    find('.leaf p').textContent=text
    if(a){
      pathButton(a,()=>readBook(i,[...path,b],run),find('.tools'))
      pathButton(c,()=>readBook(i,[...path,d],run),find('.tools'))
    }else{
      if(!run.done){award(i+3);run.done=true}
      pathButton('The End · Start again',()=>readBook(i),find('.tools'))
    }
    if(path.length>1)pathButton('← Back a page',()=>readBook(i,path.slice(0,-1),run))
    pathButton('Bookshelf',()=>go('library'))
    find('#place').focus({preventScroll:true})
    root.scrollIntoView({block:'start'})
  }
  const sketch=document.createElement('canvas')
  sketch.width=960;sketch.height=640
  const ink=sketch.getContext('2d')
  const undo=[]
  let painted=false,page='Blank',tool='Rainbow',size=16,hue=0,stroke=null
  const outlines={
    Fox:'M215 275L186 69 381 171Q482 137 579 171L774 69 743 275Q852 452 480 583Q108 452 215 275ZM215 275L381 171M579 171L743 275M186 380Q330 328 480 443Q630 328 774 380M450 437Q480 422 510 437L480 470ZM480 470Q454 510 417 475M480 470Q506 510 543 475M324 311Q345 270 366 311M594 311Q615 270 636 311',
    Dino:'M152 478Q255 464 309 345Q350 257 472 279L493 198Q460 82 584 71Q717 68 712 161Q852 188 743 259Q696 282 627 265L602 351Q676 420 641 544H558L538 467Q453 489 396 463L378 544H295L296 481Q203 524 152 478ZM298 368L241 313 329 323 315 235 404 286 431 210 476 269M680 213Q702 239 738 221M604 150a17 17 0 1 0 34 0a17 17 0 1 0-34 0M374 359a29 29 0 1 0 58 0a29 29 0 1 0-58 0M471 328a17 17 0 1 0 34 0a17 17 0 1 0-34 0',
    Cake:'M226 278H734V540H226ZM226 351Q267 425 310 351Q353 425 395 351Q438 425 480 351Q523 425 565 351Q608 425 650 351Q693 425 734 351M226 465H734M164 546H796M455 277V157H505V277M480 157Q419 116 480 46Q541 116 480 157ZM455 208L505 175M455 257L505 224'
  }
  function outline(){
    if(!outlines[page])return
    ink.save();ink.strokeStyle='#403049';ink.lineWidth=7;ink.lineJoin='round'
    ink.stroke(new Path2D(outlines[page]));ink.restore()
  }
  function blank(){ink.fillStyle='white';ink.fillRect(0,0,960,640);outline()}
  blank()
  function remember(){
    if(undo.length>=8)undo.shift()
    undo.push([page,ink.getImageData(0,0,960,640)])
  }
  function paint(){
    area.innerHTML=`<div class="tools brushes"></div>
      <div class="tools"><label>Page <select id="paperType"><option>Blank</option><option>Fox</option><option>Dino</option><option>Cake</option></select></label>
      <label>Size <input type="range" id="brushSize" min="4" max="60"></label></div>
      <div id="desk"></div><div class="tools" id="paperTools"></div>
      <p>Draw with your finger or mouse. Download a PNG to keep your picture before leaving this page.</p>`
    const palette=find('.brushes')
    const modes=['Rainbow','#3a2945','#ed4760','#ff9c24','#ffdb32','#129e77','#3682f1','#944ddd','Eraser','🌟','❤️',...[...earned].map(n=>prizes[n][0])]
    function choose(mode){
      tool=mode
      Array.from(palette.children).forEach((b,i)=>b.setAttribute('aria-pressed',modes[i]===mode))
    }
    modes.forEach((mode,i)=>{
      const color=mode.startsWith('#')
      const b=pathButton(color?'':mode,()=>choose(mode),palette)
      if(color){b.style.background=mode;b.setAttribute('aria-label',['','Ink','Red','Orange','Yellow','Green','Blue','Purple'][i])}
    })
    choose(tool)
    find('#desk').append(sketch)
    sketch.setAttribute('aria-label','Drawing paper')
    const select=find('#paperType')
    select.value=page
    select.onchange=()=>{remember();page=select.value;painted=false;blank()}
    const width=find('#brushSize')
    width.value=size;width.oninput=()=>size=+width.value
    const bar=find('#paperTools')
    pathButton('Undo',()=>{
      if(!undo.length)return
      const [prev,pixels]=undo.pop()
      page=select.value=prev;ink.putImageData(pixels,0,0)
    },bar)
    pathButton('Clear',()=>{remember();painted=false;blank()},bar)
    pathButton('Save PNG',()=>{
      const link=document.createElement('a')
      link.download='Woodland-drawing.png';link.href=sketch.toDataURL('image/png');link.click()
    },bar)
    function point(e){
      const r=sketch.getBoundingClientRect()
      return [(e.clientX-r.left)*960/r.width,(e.clientY-r.top)*640/r.height]
    }
    function draw(e){
      if(!stroke||stroke.id!==e.pointerId)return
      const [x,y]=point(e)
      ink.strokeStyle=tool==='Eraser'?'#fff':tool==='Rainbow'?'hsl('+(hue+=5)%360+' 90% 52%)':tool
      ink.lineCap='round';ink.lineWidth=size
      ink.beginPath();ink.moveTo(stroke.x,stroke.y);ink.lineTo(x+.01,y);ink.stroke()
      stroke.x=x;stroke.y=y
    }
    sketch.onpointerdown=e=>{
      if(!e.isPrimary||e.button!==0)return
      remember();if(!painted&&tool!=='Eraser'){painted=true;award(5)}
      const [x,y]=point(e)
      if(!tool.startsWith('#')&&!['Eraser','Rainbow'].includes(tool)){
        ink.font=(46+size)+'px system-ui';ink.textAlign='center';ink.textBaseline='middle';ink.fillStyle='#372b41'
        ink.fillText(tool,x,y);return
      }
      sketch.setPointerCapture(e.pointerId)
      stroke={id:e.pointerId,x,y};draw(e)
    }
    sketch.onpointermove=draw
    sketch.onpointerup=sketch.onpointercancel=sketch.onlostpointercapture=e=>{
      if(stroke?.id===e.pointerId){stroke=null;outline()}
    }
  }
  function album(){collection.show('stickers')}
  function door(){
    area.innerHTML='<p>Fox left a clue. “Look for the golden light above the handle.”</p><div class="vignette art4 portalDoor"><button aria-label="Knock on the golden window">✦</button></div>'
    find('.portalDoor button').onclick=()=>{
      area.innerHTML=`<div class="party"><h3>Happy birthday, Charlotte!</h3><p>Three presents from Dad. Open them in any order!</p>
      <div class="gifts" role="group" aria-label="Fox and Dino have three presents on the birthday table"></div><div class="tip" role="status">Which ribbon will you untie first?</div><div class="tools giftActions"></div></div>`
      const gifts=[
        ['Berry','Dino baked a cake with a candle for every star in the sky. Fox is still looking for a bigger cake!', 'Blow out a candle',wish],
        ['Sky','A balloon just big enough to carry a drawing up to the moon. What would you send?', 'Draw a moon postcard',()=>{tool='🎈';go('paint')}],
        ['Forest','My favourite part of any adventure is making it up with you. Happy birthday, Charlotte! Love, Dad ♥','Pick a bedtime story',()=>go('library')]
      ]
      gifts.forEach(([label,note,link,fn],i)=>{
        const b=pathButton('✦',()=>{
          b.textContent=prizes[i+6][0]
          if(!b.opened){award(i+6);b.opened=true}
          find('.tip').textContent=note
          const actions=find('.giftActions');actions.replaceChildren();pathButton(link,fn,actions)
        },find('.gifts'))
        b.setAttribute('aria-label','Open the '+label+' present')
      })
    }
  }
  function follow(){
    const target=location.hash.slice(1)
    if(target==='bookshelf')home.shelf()
    else if(pages.includes(target)||['collection','scrapbook'].includes(target))go(target)
    else if(target==='adventures')go('home',false)
  }
  go('home',false)
  follow()
  window.addEventListener('hashchange',follow)
  document.getElementById('goldKey').onclick=()=>go('door')
  document.querySelectorAll('a[href="#treehouse"]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();go('treehouse')}))
  document.querySelectorAll('a[href="#adventures"]').forEach(a=>a.addEventListener('click',()=>go('home')))
})()
