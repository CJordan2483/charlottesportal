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
  Promise.resolve("A postcard from the forest\n\nIf a dinosaur knocks on your door wearing a Christmas hat, check his pockets. I sent him with a cupcake and he’s been gone an awfully long time.\n\nHappy birthday, Charlotte! May your next drawing take us somewhere we’ve never been.\n\nWith love and a very muddy paw print,\nLittle Fox 🐾\r\n") :
  fetch('postcard.txt',{cache:'no-cache'})
  .then(r => r.ok ? r.text() : '').catch(()=>'')
const mailbox = $('.hero .fox')
async function mail(){
  show('Little Fox Mailbox','<p>Little Fox is checking the post…</p>')
  const note = await postcard
  if(!modal.open || $('#heading').textContent !== 'Little Fox Mailbox')return
  if(!note){
    inside.textContent='Little Fox is out on delivery. Try again later!'
    return
  }
  inside.innerHTML='<button class="envelope"><b aria-hidden="true">♥</b>Open the letter</button><p>Public forest postcard</p>'
  $('.envelope').onclick=()=>{
    inside.innerHTML='<div class="letter" tabindex="-1"></div><p>Public forest postcard</p><div class="mailActions"></div>'
    $('.letter').textContent=note
    $('.letter').focus()
    storage.set('seen',note)
    delivery.mark(false)
    action('Visit the birthday clearing',()=>{modal.close();location.hash='corner'},$('.mailActions'))
    action('Unwrap a surprise',()=>{
      const gifts=[
        'Draw a fox who wears a scarf twice as long as a train. Where does the other end go?',
        'Why did Dino bring a spoon to the forest? He heard there was a snow flurry with sprinkles!',
        'Draw a flower big enough for Dino to nap inside. Who is hiding under its leaves?',
        'Little Fox found a glowing pebble. Draw the secret world inside it.',
        'Dino collected every red leaf he could find. Can you turn them into a dragon?'
      ]
      const gift=document.createElement('p')
      gift.className='letter'
      gift.textContent=gifts[[0,2,3,4,1][season.selectedIndex]]
      $('.mailActions').before(gift)
      $('.mailActions').lastElementChild.remove()
      gift.scrollIntoView({block:'nearest'})
    },$('.mailActions'))
  }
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
function music(short=false){
  short=short===true
  const steps=short?[0,2,4,7,9,12]:[0,2,4,5,7,9,11,12]
  const names=['C','','D','','E','F','','G','','A','','B','C↑']
  show('Woodland Music Box','<p>Tap the coloured bells to play your own tune.</p><div class="keys"></div><output id="pitch" aria-live="polite"></output>')
  const keys=inside.querySelector('.keys')
  keys.style.setProperty('--count',steps.length)
  keys.style.setProperty('--columns',steps.length/2)
  steps.forEach(step=>{
    const frequency=440*2**((3+step)/12)
    const key=action(names[step],async()=>{
      context ??= new AudioContext()
      await context.resume()
      const bell=context.createOscillator(), volume=context.createGain()
      bell.frequency.value=frequency
      const now=context.currentTime
      volume.gain.setValueAtTime(0,now)
      volume.gain.linearRampToValueAtTime(.11,now+.008)
      volume.gain.exponentialRampToValueAtTime(.0001,now+.85)
      bell.connect(volume).connect(context.destination)
      bell.start(now);bell.stop(now+.9)
      if(keys.isConnected)$('#pitch').textContent=names[step][0]+(step===12?'6':'5')+' · '+frequency.toFixed(2)+' Hz'
    },keys)
    key.className=''
    key.style.background='hsl('+step*27+' 85% 78%)'
  })
  action(short?'Play all eight bells':'Try the original six bells',()=>music(!short))
}

function story(){
  show('The Smallest Footprint','<p>Little Fox found one tiny footprint in the snow. Then another. Then a third, halfway up a tree! Where should he look?</p><div class="games"></div>')
  for(const [choice,ending] of [
    ['Look up','A little dinosaur was stamping stars into the snowy branches with a giant potato. Fox carved a moon. Together they made a whole sky.'],
    ['Peek below','Under the roots, a dinosaur was painting a secret door. Fox added a handle. It turned. On the other side was summer.']
  ]) action(choice,()=>{show('The Smallest Footprint','<p>'+ending+'</p>');action('Take another path',story)},inside.querySelector('.games'))
}

const activities = {mail,wish,tree,music,story,cubs:()=>game(false,true),match:()=>game(false),hunt:()=>game(true)}
document.querySelectorAll('[data-play]').forEach(b=>b.onclick=activities[b.dataset.play])
