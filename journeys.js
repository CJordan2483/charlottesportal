function journeys({area,find,go,button,award,earned}){
  const panel=(scene,caption)=>{
    area.innerHTML=`<div class="journeyScene ${scene}"></div><p class="tip" role="status"></p><div class="tools trailChoices"></div>`
    find('.tip').textContent=caption
    return find('.journeyScene')
  }
  const say=text=>find('.tip').textContent=text
  const option=(label,fn)=>button(label,fn,find('.trailChoices'))
  function pin(parent,x,y,label,description,fn){
    const b=button(label,fn,parent)
    b.className='trailPin'
    b.style.left=x+'%';b.style.top=y+'%'
    b.setAttribute('aria-label',description)
    return b
  }
  function end(id,text,replay){
    award(id)
    say(text)
    find('.trailChoices').replaceChildren()
    option('Play again',replay)
    option('My stickers',()=>go('stickers'))
  }
  const artwork=[
    ['puppy','One Ear Up','A tiny squeak came from inside the page. Pip raised one ear. Something was hiding behind the corner of the paper.',
      ['Lift the corner','Three mice were trying to fold a paper plane. “We have a runway,” said Pip. He stretched out his tail.','Help them fly','The plane looped around his ear and landed gently on his nose. The mice gave the pilot a biscuit.'],
      ['Squeak back','A little blue bird stepped out. She had a song in her pocket and no one to sing it to.','Make a duet','One bark, two whistles, then a glorious howl. The whole sketchbook joined in, even the pizza.']],
    ['bluebird','Bluebird','A flower whispered, “I’ve never seen the other side of the hill.” Bluebird had an idea.',
      ['Carry a seed','She tucked a tiny seed under her wing. Beyond the hill she found a patch of sun.','Plant it','In spring, two pink flowers waved to each other over the hill. Both were standing on tiptoe.'],
      ['Draw a view','Bluebird dipped a feather in a puddle of blue paint. But she had no paper!','Paint the clouds','She painted the view on the underside of a cloud. It floated over the flower just in time for tea.']],
    ['pizza','Pizza Pizza!','The last slice of pizza jumped off the plate. “I have a party to get to,” he said. “But my shoes are stuck in the cheese!”',
      ['Make tomato wheels','Four little tomatoes rolled under his crust. Now he was going much too fast!','Build a breadstick ramp','He flew over the salad bowl and landed right on the dance floor. Everyone wanted to learn the Pizza Flip.'],
      ['Ask Dino to help','Dino pulled. The cheese stretched from one end of the kitchen to the other.','Pluck the cheese','BOING! The slice had invented the world’s first edible bass guitar. He played until the band got hungry.']]
  ]
  function drawings(){
    area.innerHTML='<p>Pick one of Charlotte’s drawings to step inside its story.</p><div class="paperShelf"></div>'
    artwork.forEach(([src,title],i)=>{
      const b=button('',()=>chapter(i),find('.paperShelf'))
      b.innerHTML=`<img src="artwork/${src}.jpg" alt=""><strong>${title}</strong>`
    })
    button('Fly with the red creature →',()=>go('flight'))
  }
  function chapter(i,branch=0,finish=false,seen=new Set()){
    const [src,title,intro,...routes]=artwork[i]
    const route=routes[branch-1]
    area.innerHTML=`<article class="leaf"><img class="paperHero" src="artwork/${src}.jpg" alt="${title}"><p></p><div class="tools trailChoices"></div></article>`
    find('.leaf p').textContent=route?route[finish?3:1]:intro
    if(!route)routes.forEach((r,j)=>option(r[0],()=>chapter(i,j+1,false,seen)))
    else if(!finish)option(route[2],()=>chapter(i,branch,true,seen))
    else{if(!seen.has(branch)){award(14+i);seen.add(branch)};option('Try the other path',()=>chapter(i,3-branch,false,seen))}
    if(branch)option('← Back',()=>chapter(i,finish?branch:0,false,seen))
    button('All drawings',drawings)
  }
  function lagoon(){
    const scene=panel('lagoon','Puddle is stranded! Light the stones from the beach to the island, starting with 1.')
    let next=1
    const stones=[[29,81],[43,72],[36,60],[51,55]]
    stones.forEach(([x,y],i)=>{
      const b=pin(scene,x,y,i+1,'Stone '+(i+1),()=>{
        if(next!==i+1){say('Look for stone '+next+' to keep the bridge steady.');return}
        b.disabled=true;b.textContent='✓';next++
        if(next===5){
          end(17,'Puddle tiptoed across the glowing bridge. A little purple footprint points into a crystal cave!',lagoon)
          option('Enter Crystal Cave',cave)
        }else say('One step closer! Find stone '+next+'.')
      })
    })
    option('Crystal Cave',cave);option('Original island',()=>go('island'))
  }
  function cave(){
    const scene=panel('cavern','Echo the crystal colours to guide Dino through the cave.')
    const names=['Rose','Gold','Blue']
    const sequence=Array.from({length:5},()=>Math.floor(Math.random()*3))
    let length=3,index=0
    const clue=()=>say('Tap in order · '+sequence.slice(0,length).map((n,i)=>i<index?'✓':names[n]).join(' → '))
    clue()
    ;[[53,58],[70,47],[83,66]].forEach(([x,y],i)=>{
      pin(scene,x,y,['🔴','🟡','🔵'][i],names[i],()=>{
        if(index===5)return
        if(i!==sequence[index]){index=0;clue();return}
        if(++index===length){
          if(length===5){end(18,'The crystals shine together. Dino finds a little diamond tucked behind his ear!',cave);return}
          length++;index=0
        }
        clue()
      })
    })
    option('Back to the lagoon',lagoon)
  }
  function christmas(){
    const scene=panel('village','')
    const star=document.createElement('span')
    star.className='paperStar';star.textContent='⭐';scene.append(star)
    const tasks=[
      [2,'The paper star slipped through the mail slot. Who can squeeze inside?'],
      [1,'The star is stuck in gingerbread! Who can take a big bite?'],
      [3,'A snowbank blocks the path. Who can bounce over it?'],
      [0,'Just a little higher! Who can reach the treetop?']
    ]
    let stage=0
    const prompt=()=>say((stage+1)+' / 4 · '+tasks[stage][1])
    prompt()
    ;['Stretch','Chomp','Squeeze','Bounce'].map((power,i)=>{
      const b=option(power,()=>{
        if(i!==tasks[stage][0]){say('Good try! '+tasks[stage][1]);return}
        b.disabled=true
        stage++
        star.style.left=[20,33,46,60,69][stage]+'%'
        star.style.top=[72,55,68,42,13][stage]+'%'
        if(stage===4)end(19,'The star lit up! The four friends folded the whole village into a Christmas card for Charlotte.',christmas)
        else prompt()
      })
      b.className='paperFriend'
      b.innerHTML=`<span style="background-position:${i*100/3}% top"></span>${power}`
      return b
    })
  }
  function seasons(){
    panel('seasonBook','Find a little keepsake for each season. Choose any season to begin.')
    const riddles=[
      ['Spring','I open my petals when the snow melts.','🌷'],
      ['Summer','I grow like a tiny tree under the warm sea.','🪸'],
      ['Autumn','I wear a little cap and can grow into an oak.','🌰'],
      ['Winter','I have six icy arms and melt on your mitten.','❄️']
    ]
    const row=find('.trailChoices')
    const tabs=document.createElement('div')
    tabs.className='tools';area.insertBefore(tabs,row)
    function ask(i){
      row.replaceChildren()
      say(riddles[i][0]+' · '+riddles[i][1])
      const icons=riddles.map(r=>r[2])
      icons.forEach((icon,j)=>option(icon,()=>{
        if(j!==i){say('Try another! '+riddles[i][1]);return}
        award(20+i);buttons[i].textContent='✓ '+riddles[i][0]
        row.replaceChildren()
        say(riddles.every((_,k)=>earned.has(20+k))?'All four seasons together! Use the stickers in your drawing.':'You found it! Pick another season or visit the sticker book.')
        option('See my stickers',()=>go('stickers'));option('Draw with stickers',()=>go('paint'))
      }))
    }
    const buttons=riddles.map(([name],i)=>button((earned.has(20+i)?'✓ ':'')+name,()=>ask(i),tabs))
  }
  return {drawings,lagoon,christmas,seasons}
}
