const $ = selector => document.querySelector(selector)
const modal = $('dialog')
const inside = $('#inside')
const menu = $('.menu')
const storage = {
  get(key) { try { return localStorage.getItem('forest:'+key) } catch {} },
  set(key,value) { try { localStorage.setItem('forest:'+key,value) } catch {} }
}

menu.onclick = () => menu.setAttribute('aria-expanded', menu.getAttribute('aria-expanded') !== 'true')
document.addEventListener('click', e => {
  if (!menu.contains(e.target)) menu.setAttribute('aria-expanded',false)
})
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') menu.setAttribute('aria-expanded',false)
})
const grove = $('.grove')
const hello = $('#hello')
const mushroom = $('.caps')
const friendshipKey = $('.friend-key')
friendshipKey.hidden = storage.get('friendship') !== 'found'
friendshipKey.onclick = () => {
  show('The Friendship Key','<p>“Can we eat it?” asked Dino.</p><p>“It’s a KEY.”</p><p>“That’s what you said about the cookie cutter.”</p><p>Little Fox tucked the key into his scarf. Somewhere in the forest, a tiny door began to glow.</p>')
}
const quiet = matchMedia('(prefers-reduced-motion: reduce)')
function scatter(symbol, x, y, count=6){
  if(quiet.matches) return
  for(let i=0;i<count;i++){
    const mote=document.createElement('span')
    mote.textContent=symbol
    mote.setAttribute('aria-hidden','true')
    mote.style.cssText='position:absolute;pointer-events:none;left:'+x+'%;top:'+y+'%;color:#ffe487;font-size:clamp(16px,3vw,30px)'
    grove.append(mote)
    const dx=(Math.random()-.5)*grove.clientWidth*.52
    const dy=grove.clientHeight*(.18+Math.random()*.32)
    mote.animate([{opacity:0},{opacity:1,offset:.23},{transform:'translate('+dx+'px,-'+dy+'px) rotate(30deg)',opacity:0}],
      {duration:1400,delay:i*85}).onfinish=()=>mote.remove()
  }
}
$('.butterfly').onclick=()=>{
  hello.textContent='A trail of golden dust leads to the old tree on the right…'
  scatter('✦',62,38)
  if(!quiet.matches) grove.querySelectorAll('i').forEach((light,i)=>{
    light.animate([{translate:'0 0'},{translate:(i%2?55:-55)+'px -30px'},{translate:'0 0'}],1500)
  })
}
$('.hollow').onclick=()=>{
  hello.textContent='Owl: Whooo found me? Try tapping both friends, one after the other!'
  scatter('🦉',89,60,1)
}
let lastFriend, heartTimer
function greet(selector, lines) {
  let turn = 0
  $(selector).onclick = () => {
    const together = lastFriend && lastFriend !== selector
    lastFriend = selector
    hello.textContent = together
      ? 'Two best friends, one secret handshake. Nose boop!'
      : lines[turn++ % lines.length]
    if (together) {
      if(friendshipKey.hidden){
        friendshipKey.hidden=false
        storage.set('friendship','found')
        hello.textContent='Nose boop! You found the golden Friendship Key!'
      }
      scatter('✦',62,44)
      lastFriend = null
      clearTimeout(heartTimer)
      grove.classList.add('boop')
      heartTimer = setTimeout(()=>grove.classList.remove('boop'), 2300)
    } else if(selector==='.pet'){
      scatter('🐾',44,82,3)
    } else {
      scatter('🍂',71,62)
    }
  }
}
greet('.pet', ['Fox: Meet my best friend! Try tapping those horns.',
  'Fox: I brought a picnic. Guess who ate the basket?',
  'Fox: That blue swirl leads to our games!'])
greet('.dino', ['Dino: My best friend has the fluffiest tail. Say hi!',
  'Dino: I thought the basket was a giant waffle.',
  'Dino: Those mushrooms make excellent night lights.'])
mushroom.onclick = () => {
  const lit = mushroom.getAttribute('aria-pressed') !== 'true'
  mushroom.setAttribute('aria-pressed',lit)
  hello.textContent = lit ? 'Dino: Now we can read under the stars!' : 'Fox: Goodnight, little mushrooms.'
  if(lit) scatter('✧',10,82)
}
for(let i=0;i<14;i++){
  const light = document.createElement('i')
  light.setAttribute('aria-hidden','true')
  light.style.cssText = 'left:'+(3+i*7)+'%;top:'+(12+(i*31)%74)+'%;animation-delay:-'+i*1.3+'s'
  grove.append(light)
}
const season = $('#season')
season.selectedIndex = Number(storage.get('season')) || 0
season.onchange = () => {
  storage.set('season',season.selectedIndex)
  const shapes = ['❄✦•','🌸✿','✦✨','🍁🍂','❄•'][season.selectedIndex]
  $('#weather').replaceChildren()
  for(let i=0;i<22;i++){
    const flake = document.createElement('i')
    flake.textContent = [...shapes][i % [...shapes].length]
    flake.style.cssText = 'left:'+Math.random()*96+'%;animation-delay:-'+Math.random()*14+'s;font-size:'+(9+i%8)+'px'
    $('#weather').append(flake)
  }
}
season.onchange()

$('.close').onclick = () => modal.close()
function show(title,html){
  $('#heading').textContent = title
  inside.innerHTML = html
  if(!modal.open) modal.showModal()
  modal.scrollTop = 0
}
function action(label,run,parent=inside){
  const button = document.createElement('button')
  button.className = 'btn fox'
  button.textContent = label
  button.onclick = run
  parent.append(button)
  return button
}

// A double-clicked local preview cannot fetch adjacent files in most browsers.
const postcard = location.protocol === 'file:' ?
  Promise.resolve('Happy birthday, Charlotte! Follow the tiny dinosaur tracks to the birthday clearing. I saved you a cupcake!\n\nLittle Fox 🐾') :
  fetch('postcard.txt',{cache:'no-cache'})
  .then(r => r.ok ? r.text() : '').catch(()=>'')
const mailbox = $('.hero .fox')
postcard.then(note=>{
  if(note && storage.get('seen') !== note && !location.protocol.startsWith('file')){
    mailbox.textContent = '🚩 Little Fox Mailbox · New'
  }
})
async function mail(){
  show('Little Fox Mailbox','<p>Opening the envelope…</p>')
  const note = await postcard
  if(!modal.open || $('#heading').textContent !== 'Little Fox Mailbox') return
  inside.innerHTML = '<div class="letter"></div><p>Public forest postcard</p>'
  $('.letter').textContent = note || 'Little Fox is out on delivery. Try again later!'
  if(note) storage.set('seen',note)
  mailbox.textContent = '💌 Little Fox Mailbox'
  action('Visit the birthday clearing',()=>{modal.close(); location.hash='corner'})
}

function wish(){
  show('Make a birthday wish','<img src="images/wish.png" alt="A tiny candle glows in the snowy forest"><p>Think of a wish. Keep it secret!</p>')
  action('Blow out the candle',()=>{
    show('Happy birthday, Charlotte!','<p style="font-size:3rem">✨ 🦊 🧁 🦖 ✨</p><p>The little dinosaur sneezed so hard that every snowflake turned into a star. Just for a moment, the whole forest sparkled for you.</p>')
    action('Decorate the tree',tree)
  })
}

function game(hunt, cubs=false){
  const faces = cubs ? ['⭐','🍓','🌻','🍄','💎','❤️'] : ['🦕','🦖','🦎','🌋','🐾','🦴']
  const deck = hunt ? ['🦊','🦊','🦊','🍄','🌻','🐿️','🍓','🌰','🐌','🦋','🐸','🐇'] :
    [...faces,...faces]
  for(let i=deck.length-1;i>0;i--){
    const j = Math.floor(Math.random()*(i+1))
    ;[deck[i],deck[j]] = [deck[j],deck[i]]
  }
  show(cubs?'Find the Fox Cubs! · Match Pairs':hunt?'Woodland Hide & Seek':'Dino Pairs','<p role="status"></p><div class="board"></div>')
  if(cubs) $('.board').classList.add('cubs')
  const status = inside.querySelector('p')
  status.textContent = cubs?'Tap two pawprints. Match the cubs with the same badge!':hunt?'Look behind the trees for three cubs.':'Tap two eggs to find a matching pair.'
  let first, busy=false, found=0
  deck.forEach((symbol,i)=>{
    const tile = document.createElement('button')
    $('.board').append(tile)
    function hide(b){
      b.textContent = cubs?'🐾':hunt?'🌲':'🥚'
      b.ariaLabel = (cubs?'Pawprint ':hunt?'Tree ':'Egg ')+b.dataset.n
      b.disabled = false
    }
    tile.dataset.n = i+1
    hide(tile)
    tile.onclick = ()=>{
      if(busy || tile.disabled) return
      tile.textContent = symbol
      tile.removeAttribute('aria-label')
      tile.disabled = true
      if(hunt){
        if(symbol!=='🦊') return
      }else if(!first){
        first=tile
        return
      }else if(first.textContent!==symbol){
        busy=true
        setTimeout(()=>{hide(first);hide(tile);first=null;busy=false},900)
        return
      }
      first=null
      found++
      const done = found===(hunt?3:6)
      status.textContent = done ? (hunt?'All three cubs are home! 🦊':'The whole herd is together! 🦕') :
        found+(hunt?' of 3 cubs':' of 6 pairs')
      if(done && cubs) status.textContent='Six happy pairs! Every cub found a friend. 🦊'
      if(done) action('Play again',()=>game(hunt,cubs))
    }
  })
}

function tree(){
  show('My Christmas Tree','<p>Tap a branch to change its decoration.</p><div class="pine"></div><div class="trunk" aria-hidden="true"></div>')
  const decorations = ['🌲','🔴','🔔','🦕','🎁','❄️','🦊','🟣','⭐']
  const values = Array.from({length:15},(_,i)=>Number(storage.get('tree')?.[i] ?? (i?0:8)))
  let i=0
  for(let n=1;n<=5;n++){
    const row = document.createElement('div')
    $('.pine').append(row)
    for(let j=0;j<n;j++){
      const k=i++
      const b=action(decorations[values[k]],()=>{
        values[k]=(values[k]+1)%decorations.length
        b.textContent=decorations[values[k]]
        storage.set('tree',values.join(''))
      },row)
      b.className=''
    }
  }
  action('Start fresh',()=>{storage.set('tree','800000000000000');tree()})
}

let context
function music(){
  show('Woodland Music Box','<p>Tap the coloured bells to play your own tune.</p><div class="keys"></div>')
  ;['C','D','E','G','A','C↑'].forEach((name,i)=>{
    const key=action(name,()=>{
      context ??= new AudioContext()
      context.resume()
      const bell=context.createOscillator(), volume=context.createGain()
      bell.frequency.value=[523,587,659,784,880,1047][i]
      const now=context.currentTime
      volume.gain.setValueAtTime(0,now)
      volume.gain.linearRampToValueAtTime(.13,now+.012)
      volume.gain.exponentialRampToValueAtTime(.0001,now+1.4)
      bell.connect(volume).connect(context.destination)
      bell.start();bell.stop(now+1.5)
    },$('.keys'))
    key.className=''
    key.style.background='hsl('+i*55+' 85% 78%)'
  })
}

function story(){
  show('The Smallest Footprint','<p>Little Fox found one tiny footprint in the snow. Then another. Then a third, halfway up a tree! Where should he look?</p><div class="games"></div>')
  for(const [choice,ending] of [
    ['Look up','A little dinosaur was stamping stars into the snowy branches with a giant potato. Fox carved a moon. Together they made a whole sky.'],
    ['Peek below','Under the roots, a dinosaur was painting a secret door. Fox added a handle. It turned. On the other side was summer.']
  ]) action(choice,()=>{show('The Smallest Footprint','<p>'+ending+'</p>');action('Take another path',story)},$('.games'))
}

const activities = {mail,wish,tree,music,story,cubs:()=>game(false,true),match:()=>game(false),hunt:()=>game(true)}
document.querySelectorAll('[data-play]').forEach(b=>b.onclick=activities[b.dataset.play])
const cards = [...document.querySelectorAll('.card')]
function art(i){
  const card = cards[(i+cards.length)%cards.length]
  const image = card.querySelector('img').cloneNode()
  image.alt = card.querySelector('img').alt
  show(card.querySelector('figcaption').textContent,'<div class="games"></div>')
  inside.prepend(image)
  action('← Previous',()=>art(i-1),$('.games'))
  action('Next →',()=>art(i+1),$('.games'))
  let start
  image.ontouchstart=e=>start=e.touches[0].clientX
  image.ontouchend=e=>{
    const dx=e.changedTouches[0].clientX-start
    if(Math.abs(dx)>50) art(i-Math.sign(dx))
  }
}
cards.forEach((card,i)=>{
  const image=card.querySelector('img')
  const b=action('',()=>art(i),card)
  b.className=''
  image.before(b)
  b.append(image)
})
