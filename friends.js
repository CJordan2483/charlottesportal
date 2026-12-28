const get=id=>document.getElementById(id)
const powers=['Stretch','Chomp','Squeeze','Bounce']
const tips=['Reach high stars with a giant leap!','Munch through cookie walls!','Shrink to slip through a cookie tunnel!','Spring up again in midair!']
const colors=['#b091ef','#8bd878','#ffd353','#69c6f2']
function friend(i,open=false){
 const c=colors[i], spike=i%2===0, tiny=i>1
 const body=spike?'M14 43L4 35 27 30 21 15 46 23 60 11 64 25 93 15 79 43 96 57 78 58 86 75 59 69 48 83 40 69 12 81 23 60 3 63Z':'M14 39Q13 13 48 15Q89 16 87 45Q82 80 47 79Q9 78 14 39Z'
 return `<g stroke="#39293c" stroke-width="2.7" stroke-linejoin="round" stroke-linecap="round" fill="${c}" transform="${tiny?'translate(6 12) scale(.88)':''}">
 <path d="M35 66L31 96m33-30 5 29M23 49L5 ${open?29:66}M77 49L95 ${open?29:66}" fill="none"/>
 <ellipse cx="27" cy="96" rx="7" ry="3"/><ellipse cx="73" cy="96" rx="7" ry="3"/>
 <circle cx="5" cy="${open?29:66}" r="4"/><circle cx="95" cy="${open?29:66}" r="4"/>
 <path d="${body}"/><path d="${body}" transform="translate(2 -2)" stroke-opacity=".35" stroke-width="1" fill="none"/>
 <path d="M30 32L38 29M21 43L28 40" stroke="#fff" opacity=".56" stroke-width="4"/>
 <g class="eye" transform="translate(0 ${open?-5:0})"><ellipse cx="51" cy="40" rx="10" ry="12" fill="white"/><ellipse cx="53" cy="41" rx="5" ry="7" fill="#34283d"/><circle cx="55" cy="38" r="2.5" stroke="none" fill="white"/></g>
 <path d="M27 51l5 -1M70 50l5 1" stroke="#ec7770" stroke-width="5"/>
 ${open?'<path d="M31 49Q50 46 69 49Q67 73 50 73Q31 71 31 49" fill="#542638"/><path d="M33 49L39 57 44 49 50 56 56 49 61 57 67 49" stroke-width="1" fill="white"/><path d="M40 68Q50 59 60 68Q51 75 40 68" fill="#ff8095" stroke="none"/>':'<path d="M40 56Q50 66 61 55" fill="none"/>'}
 ${tiny?'<path d="M33 21Q49 -1 68 21Z" fill="#ff8062"/><path d="M50 12V4M50 4Q21 -5 29 6Q37 10 50 4Q78 -5 71 6Q64 10 50 4" fill="#ffbc4a"/><circle cx="50" cy="4" r="3" fill="#ff6678"/>':''}</g>`
}
let opened=false
function unfold(){
 opened=!opened
 const paper=get('paper'),pic=paper.querySelector('img')

 pic.alt=opened?'Four enormous grins':'Four little monster friends'
 paper.setAttribute('aria-expanded',opened)
 paper.querySelector('strong').textContent=opened?'Fold it back ↑':'Tap to unfold ↓'
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)pic.animate([{transform:'rotateX(75deg)'},{transform:'none'}],400)
 get('cast').hidden=!opened
 if(opened)requestAnimationFrame(()=>get('cast').scrollIntoView({block:'nearest'}))
}
get('paper').onclick=unfold
powers.forEach((power,i)=>{
 const card=document.createElement('button')
 card.style.animationDelay=i*.1+'s'
 card.innerHTML='<svg viewBox="-5 -6 210 110" aria-hidden="true">'+friend(i)+'<g transform="translate(100 0)">'+friend(i,true)+'</g></svg>'+power+'<span>'+tips[i]+'</span>'
 card.onclick=()=>start(i)
 get('cards').append(card)
})
if(location.hash==='#cast')unfold()
get('party').innerHTML=powers.map((_,i)=>'<g transform="translate('+i*100+' 0)">'+friend(i,true)+'</g>').join('')
const platforms=[[0,340,285],[325,287,175],[549,238,188],[785,320,265],[1090,252,176],[1310,190,156],[1510,289,280],[1830,226,170],[2040,306,305]]
const stars=[[184,285],[405,230],[633,110],[928,270],[1164,195],[1395,132],[1657,238],[1920,160],[2150,245]]
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const star='<path d="M0 -18L5 -6 18 -5 9 4 11 17 0 10 -12 17 -9 4 -18 -5 -5 -7Z" fill="#ffcc32" stroke="#a86022" stroke-width="2.5"/><path d="M-5 0v2m10-2v2" stroke="#462833" stroke-width="3"/>'
get('world').innerHTML=`<defs><pattern id="rules" width="30" height="30" patternUnits="userSpaceOnUse"><path d="M0 1H30" stroke="#b1d8ec" opacity=".6"/></pattern></defs>
<rect width="800" height="400" fill="url(#rules)"/>
<g id="sky">${repeat(7,i=>`<g transform="translate(${i*250} ${45+i%3*32})"><path d="M0 20Q-4 -3 24 0C32 -32 74 -24 74 0Q110 2 96 24Z" fill="white" stroke="#81b6cd" stroke-width="3"/></g>`)}
${repeat(4,i=>`<g transform="translate(${230+i*490} 260)" fill="none" stroke-width="13" opacity=".65">${['#fd8474','#ffbd58','#85cb95','#7ebcee','#b698de'].map((c,j)=>'<circle r="'+(132-j*13)+'" stroke="'+c+'"/>').join('')}</g>`)}
${repeat(12,i=>`<path d="M${i*160-170} 420q170 -${290+i%3*65} 360 0" fill="#c5e5af" stroke="#85ba89" stroke-width="4"/>`)}
</g><g id="scene">
${platforms.map(([x,y,w])=>`<g transform="translate(${x} ${y})" stroke="#654731" stroke-width="2.5" stroke-linejoin="round"><rect width="${w-25}" height="24" rx="4" fill="#ffc453"/><path d="M0 15h${w-25}" stroke="#dd9036" stroke-width="7"/><rect width="22" height="24" rx="4" fill="#fa8991"/><path d="M24 0v24" stroke="#89949e" stroke-width="10"/><path d="M${w-25} 0l25 12 -25 12Z" fill="#ffdaa2"/><path d="M${w-8} 9l8 3 -8 3Z"/></g>`).join('')}
<g id="cookies">${[891,1590].map((x,i)=>`<g transform="translate(${x} ${i?231:262})"><circle r="30" fill="#e3a056" stroke="#804325" stroke-width="4"/><path d="M-12 -9h2m15 16h2m3-21h2m-24 29h2" stroke="#76432d" stroke-linecap="round" stroke-width="8"/></g>`).join('')}</g>
<g id="stars">${stars.map(([x,y])=>'<g transform="translate('+x+' '+y+')">'+star+'</g>').join('')}</g>
<g transform="translate(2250 306)"><path d="M0 0v-130" stroke="#553f51" stroke-width="6"/><path d="M0 -130h82l-16 25 16 25H0" fill="#ee6781"/><text x="10" y="-97" fill="white" font-family="system-ui" font-weight="bold" font-size="22">BFF</text></g>
<g id="hero"></g></g>`
const held=new Set()
let player,active=false,paused=false,won=false,last,frame,model
function choose(i){
 player.i=i
 player.power=0
 get('hint').textContent=powers[i]+' • '+tips[i]+' Reach the BFF flag!'
 get('pad').lastElementChild.textContent=powers[i]
}
function start(i){
 cancelAnimationFrame(frame)
 held.clear()
 player={x:70,y:340,vy:0,ground:true,checkpoint:0,dir:1,stars:new Set(),bitten:new Set(),air:false}
 choose(i)
 active=true
 paused=won=false
 get('intro').hidden=true
 get('level').hidden=false
 get('message').hidden=true
 get('pause').textContent='Pause'
 get('level').scrollIntoView({block:'nearest'})
 last=performance.now()
 draw()
 frame=requestAnimationFrame(loop)
}
function overlay(finish){
 if(!active||won)return
 held.clear()
 won=finish
 paused=true
 get('message').hidden=false
 get('message').querySelector('h2').textContent=won?'Friends forever! ★ '+player.stars.size+'/9':'Pencil break'
 get('party').toggleAttribute('hidden',!won)
 get('again').textContent=won?'Play again':'Resume'
 get('pause').textContent='Resume'
 cancelAnimationFrame(frame)
 if(won)get('pause').textContent='Replay'
}
function toggle(){
 if(won)return start(player.i)
 if(!paused)return overlay(false)
 paused=false
 get('pause').textContent='Pause'
 get('message').hidden=true
 last=performance.now()
 frame=requestAnimationFrame(loop)
}
get('pause').onclick=get('again').onclick=toggle
get('reset').onclick=()=>start(player.i)
get('back').onclick=()=>{
 active=false
 cancelAnimationFrame(frame)
 get('intro').hidden=false
 get('level').hidden=true
 get('cast').scrollIntoView({block:'nearest'})
}
get('swap').onclick=()=>{if(!paused)choose((player.i+1)%4)}
function press(k){
 if(paused||!active)return
 const p=player
 held.add(k)
 if(k==='jump'&&p.ground){p.vy=-500;p.ground=false}
 if(k==='power'){
  if(p.i===0&&p.ground){p.vy=-675;p.ground=false;p.power=.62}
  if(p.i===1)p.power=.85
  if(p.i===2)p.power=2
  if(p.i===3&&!p.air){p.air=!p.ground;p.vy=-505;p.ground=false;p.power=.45}
 }
}
const keys={ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right',ArrowUp:'jump',Space:'jump',KeyX:'power',KeyE:'power',KeyF:'power'}
addEventListener('keydown',e=>{
 if(!active)return
 if(e.code==='Escape'&&!e.repeat)toggle()
 if(paused)return
 if(/^Digit[1-4]$/.test(e.code))choose(Number(e.code.slice(-1))-1)
 if(keys[e.code]){e.preventDefault();if(!e.repeat)press(keys[e.code])}
})
addEventListener('keyup',e=>held.delete(keys[e.code]))
addEventListener('blur',()=>{if(active&&!paused)overlay(false)})
document.querySelectorAll('[data-key]').forEach(b=>{
 b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);press(b.dataset.key)}
 b.onlostpointercapture=b.onpointercancel=b.onpointerup=()=>held.delete(b.dataset.key)
 b.oncontextmenu=e=>e.preventDefault()
 b.onclick=e=>{if(!e.detail){press(b.dataset.key);held.delete(b.dataset.key)}}
})
function step(dt){
 const p=player
 p.power=Math.max(0,p.power-dt)
 const dir=Number(held.has('right'))-Number(held.has('left'))
 if(dir)p.dir=dir
 const old=p.y
 p.x=Math.max(23,p.x+dir*235*dt)
 p.vy+=1120*dt
 p.y+=p.vy*dt
 p.ground=false
 platforms.forEach(([x,y,w],i)=>{
  if(p.x>=x-8&&p.x<=x+w+8&&old<=y&&p.y>=y&&p.vy>=0){
   p.y=y;p.vy=0;p.ground=true;p.air=false
   if(p.x>x+10&&p.x<x+w-10)p.checkpoint=i
  }
 })
 ;[891,1590].forEach((x,i)=>{
  const y=i?231:262
  if(p.bitten.has(i)||Math.abs(p.x-x)>46||p.y<y-29||p.y>y+90)return
  if(p.power&&p.i===1)p.bitten.add(i)
  else if(!(p.power&&p.i===2))p.x=x+(p.x<x?-47:47)
 })
 if(p.y>460){
  const [x,y]=platforms[p.checkpoint]
  Object.assign(p,{x:x+47,y,vy:0,ground:true,air:false})
 }
 stars.forEach(([x,y],i)=>{if(Math.hypot(x-p.x,y-p.y+27)<42)p.stars.add(i)})
 if(p.x>=2250&&p.ground)overlay(true)
}
function draw(){
 const p=player,w=innerWidth<620?540:800,cam=Math.min(2345-w,Math.max(0,p.x-w*.32))
 get('world').setAttribute('viewBox','0 0 '+w+' 400')
 get('sky').setAttribute('transform','translate('+(-cam*.38)+' 0)')
 get('scene').setAttribute('transform','translate('+(-cam)+' 0)')
 const smile=p.power>0||!p.ground
 const scale=p.power&&p.i===2?.23:.54
 const h=p.power&&p.i===0?.87:scale
 const hero=get('hero')
 if(model!==p.i+':'+smile){hero.innerHTML=friend(p.i,smile);model=p.i+':'+smile}
 hero.setAttribute('transform','translate('+p.x+' '+p.y+') scale('+p.dir*scale+' '+h+') rotate('+(p.ground?Math.sin(p.x*.13)*5:8)+') translate(-50 -100)')
 Array.from(get('stars').children).forEach((s,i)=>s.style.display=p.stars.has(i)?'none':'')
 Array.from(get('cookies').children).forEach((s,i)=>s.style.display=p.bitten.has(i)?'none':'')
 const label='★ '+p.stars.size+' / 9'
 if(get('score').textContent!==label)get('score').textContent=label
}
function loop(now){
 let dt=Math.min(.05,(now-last)/1000)
 last=now
 while(dt>0&&!paused){step(Math.min(dt,1/120));dt-=1/120}
 draw()
 if(!paused&&active)frame=requestAnimationFrame(loop)
}
