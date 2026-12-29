function skyAdventures({area,go,award,find,button}){
  const creature=`<svg viewBox="0 0 250 155" role="img" aria-label="Charlotte’s red creature with a black ear and orange wing" xmlns="http://www.w3.org/2000/svg">
  <g stroke="#473848" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
  <path d="M84 46L122 4 153 46" fill="#211f2c"/>
  <path d="M13 72Q53 59 86 41L111 45 126 39 149 42Q215 61 244 133Q211 119 188 127L199 142Q158 135 117 105L38 90Z" fill="#df343b"/>
  <path d="M24 72Q93 43 118 53M130 54Q180 57 211 98M70 88L118 98" stroke="#ff8472" stroke-width="4" opacity=".53" fill="none"/>
  <path d="M17 67Q-5 65 9 81L17 85 24 68Z" fill="#332f3a"/>
  <path d="M22 83Q86 74 68 92L54 95Z" fill="#fff7ec"/>
  <path d="M52 85L31 86M62 89L47 90" fill="none"/>
  <path d="M59 65L94 56Q82 77 59 65Z" fill="#fff"/>
  <path d="M67 63L80 60Q79 72 67 63" fill="#3d3541"/>
  <path d="M54 60Q47 72 104 53" fill="none"/>
  <g class="redWing"><path d="M136 78Q132 54 157 71Q192 90 209 144Q166 130 136 78Z" fill="#ff9025"/>
  <path d="M136 78Q132 49 160 68L185 92 176 89 198 114 189 109 209 144Q176 122 136 78Z" fill="#77707b"/>
  <path d="M150 71L170 87M181 105L196 127" stroke="#aba2ae" fill="none"/></g></g></svg>`
  const starShape='<svg viewBox="0 0 60 60" aria-hidden="true"><path d="M30 3L38 21L57 23L43 37L46 56L30 47L13 56L17 37L3 23L22 21Z" fill="#ffda45" stroke="#8f4c1f" stroke-width="3"/><path d="M22 29v3m16-3v3m-12 5q4 5 8 0" stroke="#5d3621" stroke-width="3" fill="none" stroke-linecap="round"/></svg>'
  let cleanup=()=>{}
  function leave(){cleanup();cleanup=()=>{}}
  const modes=[
    ['Glide',1,5,22,22],
    ['Breeze',2,10,28,43],
    ['Storm',3,15,38,65],
    ['Supernova',4,25,52,95]
  ]
  let mode=0
  const runs=modes.map(()=>({score:0,time:0}))

  const blank=()=>({time:0,score:0})
  let rounds=[blank(),blank()],endlessRun=blank()
  function flight(kind='flight'){
    const duel=kind==='duel',endless=kind==='endless',special=duel||endless
    const player=rounds[0].time>=30?1:0,who=['Charlotte','Dad'][player]
    const level=special?2:mode
    area.innerHTML=`<div class="speeds" role="group" aria-label="Flight difficulty"></div><div class="skyfield" tabindex="0" role="group" aria-label="Flying field. Tap a height or use the arrow keys.">
      <div class="wisps"></div><div class="redFlyer">${creature}</div><div class="skyStar">${starShape}</div>
      <div class="skyCount"></div></div>
      <p class="tip" role="status"></p><div class="tools" id="flightKeys"></div>
      <div class="skyAudio"></div><a class="skyLink" href="gallery.html#pic-dragon">See Charlotte’s drawing</a>`
    const field=find('.skyfield'),fly=find('.redFlyer'),star=find('.skyStar'),tip=find('.tip'),bar=find('#flightKeys')
    const [name,count,target,base,peak]=special?[duel?'Dad vs Charlotte':'Endless',3,Infinity,32,75]:modes[mode]
    const run=duel?rounds[player]:endless?endlessRun:runs[mode],bestKey='flightBest'+mode
    let {score}=run
    let soundOn=storage.get('skySound')!=='off',bus,melody
    const audioButton=button('',()=>{
      soundOn=!soundOn
      storage.set('skySound',soundOn?'on':'off')
      labelSound()
      if(!soundOn){silence();return}
      enableAudio()
      sparkle(false)
      if(playing)playMelody()
    },find('.skyAudio'))
    function labelSound(){
      audioButton.textContent=soundOn?'🔊 Sound on':'🔇 Sound off'
      audioButton.setAttribute('aria-pressed',String(soundOn))
    }
    labelSound()
    function enableAudio(){
      if(!soundOn||!window.AudioContext)return
      try{
        context??=new AudioContext()
        if(context.state==='suspended')context.resume().catch(()=>{})
        if(!bus){
          bus=context.createGain()
          bus.gain.value=.45
          bus.connect(context.destination)
        }
      }catch{soundOn=false;labelSound()}
    }
    function playMelody(){
      if(!soundOn||!playing)return
      if(!melody){
        melody=new Audio('cloud-melody.wav')
        melody.loop=true
        melody.volume=.68
      }
      melody.play().catch(()=>{}) // Keep flight playable if media playback is restricted.
    }
    function silence(){
      melody?.pause()
      if(bus){
        const old=bus
        old.gain.setTargetAtTime(0,context.currentTime,.009)
        setTimeout(()=>old.disconnect(),65)
        bus=null
      }
    }
    function sparkle(win){
      if(!bus)return
      const now=context.currentTime
      for(const ratio of [1,2.01]){
        const osc=context.createOscillator(),gain=context.createGain()
        const end=now+(win?.95:.28)
        osc.frequency.setValueAtTime((win?660:880)*ratio,now)
        osc.frequency.exponentialRampToValueAtTime((win?1320:990)*ratio,now+(win?.25:.06))
        gain.gain.setValueAtTime(0,now)
        gain.gain.linearRampToValueAtTime(ratio===1?.19:.045,now+.008)
        gain.gain.exponentialRampToValueAtTime(.0001,end)
        osc.connect(gain).connect(bus);osc.start(now);osc.stop(end+.01)
      }
    }
    const speeds=find('.speeds')
    if(!special)modes.forEach(([title,n],i)=>{
      const b=button(title+' · '+n+'★',()=>{mode=i;go('flight')},speeds)
      b.setAttribute('aria-pressed',String(i===mode))
    })
    const jump=(title,dest)=>button(title,()=>go(dest),speeds)
    if(special)jump('Classic','flight')
    if(!endless)jump('∞ Endless','endless')
    if(!duel)jump('Dad vs Charlotte','duel')
    const theme=document.createElement('select')
    theme.setAttribute('aria-label','Flight scenery')
    ;['Sunrise','Moonlight','Jungle'].forEach((label,i)=>theme.add(new Option(label,i)))
    theme.selectedIndex=Math.min(2,Math.max(0,Number(storage.get('scenery'))||0))
    theme.onchange=()=>{field.dataset.land=theme.selectedIndex;storage.set('scenery',theme.selectedIndex)}
    speeds.append(theme);theme.onchange()
    let magnet=0,nextMeteor=7,meteorX=-10,meteorY=0
    const meteor=document.createElement('div')
    meteor.className='comet';meteor.textContent='☄️';meteor.hidden=true;field.append(meteor)
    let y=50,goal=50,frame,last,playing=false,confirming=false
    const heights=[50,25,74,38,62]
    const down=new Set()
    const pattern=[50,25,74,38,62,15,46,82,33,65,24,55,78]
    const stars=Array.from({length:count},(_,i)=>{
      const node=i?star.cloneNode(true):star
      if(i)field.append(node)
      return {node,origin:pattern[(score+i)%pattern.length],x:-28-i*(110/count),sy:pattern[(score+i)%pattern.length]}
    })
    let sequence=score+count
    const speed=()=>special?run.time<4?22:Math.min(peak,base+(run.time-4)*(duel?1.5:.8)):score===0&&stars[0].x<60?22:base+(peak-base)*score/(target-1)
    let hud=''
    const tell=()=>{
      const label=(duel?who+' · '+Math.ceil(Math.max(0,30-run.time))+'s · ':endless?'∞ · ':'')+
        (special?'★ '+score:'★ '+score+' / '+target+' · '+(speed()/22).toFixed(1)+'×')+(magnet>0?' 🧲':'')
      if(label!==hud){find('.skyCount').textContent=label;hud=label}
    }
    const draw=()=>{
      fly.style.top=y+'%';fly.style.rotate=Math.max(-14,Math.min(14,(y-goal)*.6))+'deg'
      for(const {node,x,sy} of stars){node.style.left=x+'%';node.style.top=sy+'%'}
    }
    function stop(){
      silence();playing=false;down.clear();cancelAnimationFrame(frame);field.classList.remove('soaring')
    }
    function quit(){
      stop();speeds.hidden=true;confirming=true;bar.replaceChildren()
      tip.textContent='Return to the trail map? Your stars will stay until this page closes.'
      button('Quit flight',()=>go('home'),bar)
      button('Keep flying',start,bar).focus({preventScroll:true})
    }
    function pause(){
      stop();speeds.hidden=false;confirming=false;tip.textContent='Resting on a purple cloud. Ready when you are!'
      bar.replaceChildren();button('Resume',start,bar);button('Quit',quit,bar)
    }
    function finish(){
      stop();stars.forEach(s=>s.node.hidden=true)
      const previous=Number(storage.get(bestKey))
      if(!previous||run.time<previous)storage.set(bestKey,run.time)
      speeds.hidden=false
      tip.textContent=name+' complete! '+target+' stars in '+run.time.toFixed(1)+'s · Best '+Math.min(previous||Infinity,run.time).toFixed(1)+'s'
      bar.replaceChildren()
      const retry=i=>{mode=i;runs[i]={score:0,time:0};go('flight')}
      button('Fly again',()=>retry(mode),bar)
      if(mode<modes.length-1)button('Try '+modes[mode+1][0],()=>{mode++;go('flight')},bar)
      button('Sticker book',()=>go('stickers'),bar)
    }
    function results(){
      stop();bar.replaceChildren();speeds.hidden=false
      if(duel){
        const [a,b]=rounds.map(r=>r.score)
        const bestKey='duelBest'+player
        storage.set(bestKey,Math.max(score,Number(storage.get(bestKey))||0))
        if(!player){
          tip.textContent='Charlotte caught '+a+'! Pass the device to Dad for the same 30-second course.'
          button('Dad’s turn',()=>go('duel'),bar)
          return
        }
        tip.textContent='Charlotte '+a+' · Dad '+b+' — '+(a===b?'A draw!':a>b?'Charlotte wins!':'Dad wins!')
        if(storage.get('duelBest0')!=null&&storage.get('duelBest1')!=null)
          tip.textContent+=' · Bests on this device: Charlotte '+storage.get('duelBest0')+', Dad '+storage.get('duelBest1')
        button('Rematch',()=>{rounds=[blank(),blank()];go('duel')},bar)
      }else{
        const best=Math.max(score,Number(storage.get('marathon'))||0)
        storage.set('marathon',best)
        tip.textContent='You landed with '+score+' stars! Personal best · '+best
        button('New flight',()=>{endlessRun=blank();go('endless')},bar)
      }
    }
    function tick(now){
      if(!playing)return
      const dt=Math.max(0,Math.min(.05,(now-last)/1000));last=now
      if(down.size)goal=Math.min(88,Math.max(12,goal+dt*(100+level*28)*(Number(down.has('ArrowDown'))-Number(down.has('ArrowUp')))))
      y+=Math.sign(goal-y)*Math.min(Math.abs(goal-y),dt*(80+level*35))
      run.time+=dt
      if(duel&&run.time>=30){run.time=30;results();return}
      const distance=speed()*dt
      if(special){
        magnet=Math.max(0,magnet-dt)
        if(run.time>=nextMeteor){
          nextMeteor+=7;meteorX=-6;meteorY=nextMeteor%2?22:78;meteor.hidden=false
        }
        if(!meteor.hidden){
          meteorX+=dt*53
          meteor.style.left=meteorX+'%';meteor.style.top=meteorY+'%'
          if(Math.abs(meteorX-69)<10&&Math.abs(y-meteorY)<16){magnet=4;meteor.hidden=true;sparkle(false)}
          else if(meteorX>110)meteor.hidden=true
        }
        field.classList.toggle('shower',!meteor.hidden)
        tell()
      }
      for(const s of stars){
        s.x+=distance
        if(special)s.sy=s.origin+7*Math.sin(run.time*2.5+s.origin)
        if(duel&&s.x>105){
          s.x-=110;s.node.hidden=false;s.origin=pattern[sequence++%pattern.length]
        }
        if(!s.node.hidden&&Math.abs(s.x-69)<9&&Math.abs(y-s.sy)<(magnet>0?45:14)){
          run.score=++score
          if(score<target)sparkle(false)
          tell()
          if(score===target){award(9);finish();enableAudio();sparkle(true);return}
          if(duel){s.node.hidden=true;continue}
          s.x=count===1?-6:s.x-110
          s.sy=count===1?heights[score]:pattern[sequence++%pattern.length]
          s.origin=s.sy
          if(special)continue
          tip.textContent=count===1?['','Head up toward the next one.','Glide low over the river.','Two more!','One last star!'][score]:
            (target-score)+' left · The wind is picking up!'
        }else if(s.x>105){s.x-=110}
      }
      draw();frame=requestAnimationFrame(tick)
    }
    function start(){
      confirming=false
      if(duel&&run.time>=30||endless&&run.landed){results();return}
      if(score>=target){finish();return}
      if(playing)return
      if(window.history && !history.state?.skyFlight){
        try{history.pushState({skyFlight:true},'')}catch{}
      }
      speeds.hidden=true;tell();playing=true
      enableAudio();playMelody()
      bar.replaceChildren()
      button('↑ Up',()=>goal=Math.max(12,goal-16),bar)
      button('↓ Down',()=>goal=Math.min(88,goal+16),bar)
      button('Pause',pause,bar);button('Quit',quit,bar)
      if(endless)button('Land',()=>{run.landed=true;results()},bar)
      field.classList.add('soaring')
      tip.textContent='Stars fly in from the left. Tap or drag to steer. Missed stars come back!'
      if(special)tip.textContent='Catch a comet for four seconds of star magnet power!'
      field.focus({preventScroll:true})
      last=performance.now();frame=requestAnimationFrame(tick)
    }
    const steer=e=>{
      if(!playing)return
      const rect=field.getBoundingClientRect()
      goal=Math.max(12,Math.min(88,100*(e.clientY-rect.top)/rect.height))
    }
    field.onpointerdown=e=>{field.setPointerCapture(e.pointerId);steer(e)}
    field.onpointermove=e=>{if(field.hasPointerCapture(e.pointerId))steer(e)}
    const key=e=>{
      if(e.key==='Escape'){if(playing)pause();else if(confirming)start();return}
      if(playing&&['ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();down.add(e.key)}
    }
    const up=e=>down.delete(e.key)
    const blur=()=>{if(playing)pause()}
    window.addEventListener('keydown',key);window.addEventListener('keyup',up);window.addEventListener('blur',blur)
    const back=()=>{if(playing)pause();else if(confirming)start();else quit()}
    window.addEventListener('popstate',back)
    cleanup=()=>{window.removeEventListener('popstate',back);stop();window.removeEventListener('keydown',key);window.removeEventListener('keyup',up);window.removeEventListener('blur',blur)}
    draw();tell()
    tip.textContent='The little red creature flew right off Charlotte’s page! Help it gather the stars among the purple clouds.'
    if(count>1)tip.textContent=count+' stars in the sky. Catch '+target+' as the wind speeds up to '+(peak/22).toFixed(1)+'×!'
    if(special){
      tip.textContent=duel?who+' flies next. Most stars in 30 seconds wins!':'Fly as long as you like. Land to record a personal best.'
      if(duel&&run.time>=30||endless&&run.landed){results();return}
    }
    if(score===target)finish()
    else {
      button(score?'Continue flying':duel?who+' · Take flight':'Take flight',start,bar)
      button('Quit',quit,bar)
    }
  }
  const labels=['Friend','Colour','Hat','Wings','Extra']
  const choices=[['Fox','Dino','Monster'],['Mango','Mint','Lilac','Berry','Sky'],['None','Crown','Party','Beanie'],['None','Fairy','Dragon'],['None','Scarf','Bow']]
  const palette=['#ff9953','#88d698','#b995f6','#ff9eba','#85cfff']
  let picks=[0,0,1,0,1]
  try{
    const saved=JSON.parse(storage.get('critter'))
    if(Array.isArray(saved)&&saved.length===5&&saved.every((v,i)=>Number.isInteger(v)&&choices[i][v]))picks=saved
  }catch{}
  function portrait(){
    const [type,color,hat,wings,extra]=picks
    const mirror=shape=>shape+'<g transform="translate(320 0) scale(-1 1)">'+shape+'</g>'
    const eye='<ellipse rx="10" ry="14" fill="#39293c"/><circle cx="-3" cy="-5" r="4" fill="white" stroke="none"/>'
    return `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="600" viewBox="0 0 320 300" role="img" aria-label="${choices[1][color]} ${choices[0][type]}">
    <ellipse cx="160" cy="268" rx="103" ry="13" fill="#44254a" opacity=".16"/>
    <g stroke="#493248" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" fill="${palette[color]}">
    ${mirror(['','<path d="M115 190C24 62-26 181 64 189C-4 228 82 256 115 190" fill="#bdeefd"/>','<path d="M117 210L45 110 16 209Q42 181 54 219Q76 191 94 224Z" fill="#b391ee"/>'][wings])}
    ${type===0?'<path d="M137 253Q39 292 38 186Q90 190 137 253"/><path d="M38 186Q32 221 55 241L57 220 79 228 73 198Z" fill="#fff5dc"/>':''}
    <ellipse cx="160" cy="210" rx="63" ry="58"/><ellipse cx="160" cy="225" rx="37" ry="34" fill="#fff4d7" stroke="none"/>
    ${mirror('<ellipse cx="118" cy="256" rx="26" ry="14"/><path d="M101 200q-22 42 20 25"/>')}
    ${mirror(['<path d="M82 144L78 49Q116 62 132 99Z"/><path d="M94 108L91 72 117 98Z" fill="#fcafb5" stroke="none"/>','<path d="M160 85Q131 36 108 80Q53 68 70 114Q38 147 97 160" fill="#67aaa0"/>','<path d="M100 110Q66 86 97 56Q96 84 129 84Z" fill="#ffd463"/>'][type])}
    <path d="M75 128Q78 77 160 78Q242 77 245 128Q266 193 160 197Q54 193 75 128Z"/>
    ${type===1?mirror('<path d="M106 107L101 71 125 103Z" fill="#fff6da"/>'):''}
    ${type===2?'<g transform="translate(160 133) scale(1.4)"><circle r="22" fill="white"/>'+eye+'</g>':mirror('<g transform="translate(124 132)">'+eye+'</g>')}
    ${mirror('<ellipse cx="101" cy="153" rx="12" ry="6" fill="#ef8486" stroke="none"/>')}
    ${type===0?'<path d="M80 151Q124 135 160 163Q196 135 240 151Q211 195 160 194Q100 192 80 151" fill="#fff7da" stroke="none"/><path d="M150 158h20l-10 9Z" fill="#332536"/>':''}
    <path d="M146 171Q160 187 174 171" fill="none"/>
    ${['','<path d="M126 85L116 44 141 57 160 28 179 57 204 44 194 85Z" fill="#ffcf48"/><circle cx="160" cy="66" r="7" fill="#ff7886"/>','<path d="M125 82L165 21 194 82Z" fill="#ff768a"/><circle cx="165" cy="20" r="10" fill="#ffe56a"/><path d="M142 57l38 5" stroke="#ffdc65" stroke-width="9"/>','<path d="M106 85Q110 18 160 39Q218 32 214 85Z" fill="#61bde4"/><circle cx="160" cy="34" r="14" fill="white"/><rect x="104" y="70" width="112" height="20" rx="8" fill="#a9ebff"/>'][hat]}
    ${['','<path d="M104 186Q160 205 216 186L212 207 236 238 211 246 190 211Q155 220 105 207Z" fill="#df485c"/>',mirror('<path d="M160 200L130 186V216Z" fill="#f2779c"/>')+'<circle cx="160" cy="200" r="9" fill="#ffde6c"/>'][extra]}
    </g></svg>`
  }
  function creator(){
    area.innerHTML='<div class="workbench"><div class="portrait"></div><div class="outfits"></div></div><div class="tools"></div><p role="status" class="tip">Dress a friend and save a picture to keep.</p>'
    const redraw=()=>{find('.portrait').innerHTML=portrait()}
    const selects=labels.map((label,i)=>{
      const row=document.createElement('label')
      row.textContent=label
      const select=document.createElement('select')
      choices[i].forEach((name,n)=>select.add(new Option(name,n)))
      select.selectedIndex=picks[i]
      select.onchange=()=>{picks[i]=select.selectedIndex;redraw();find('.tip').textContent='Ready for a portrait?'}
      row.append(select);find('.outfits').append(row);return select
    })
    redraw()
    const tools=find('.tools')
    button('Surprise me',()=>selects.forEach((sel,i)=>{sel.selectedIndex=Math.floor(Math.random()*choices[i].length);sel.onchange()}),tools)
    button('Keep this friend',()=>{
      const raw=JSON.stringify(picks)
      if(storage.get('critter')!==raw)award(10)
      storage.set('critter',raw)
      find('.tip').textContent=storage.get('critter')===raw?'Saved in this browser. Come back to change their outfit!':'Kept for this visit. Download a picture to save your friend.'
    },tools)
    button('Download PNG',()=>{
      const img=new Image(),url=URL.createObjectURL(new Blob([portrait()],{type:'image/svg+xml'}))
      img.onload=()=>{
        const canvas=document.createElement('canvas')
        canvas.width=640;canvas.height=600
        canvas.getContext('2d').drawImage(img,0,0)
        URL.revokeObjectURL(url)
        const a=document.createElement('a')
        a.href=canvas.toDataURL();a.download='My-woodland-friend.png';a.click()
      }
      img.onerror=()=>{URL.revokeObjectURL(url);if(find('.tip'))find('.tip').textContent='Could not make a PNG. Try Keep this friend.'}
      img.src=url
    },tools)
  }
  const clues=[
    ['mailroom','I wear a red flag and keep letters dry. Look below the place where Little Fox delivers mail.','✉️','An envelope'],
    ['storybook','I fell from the top of a Christmas tree. Find my story and look below its cover.','⭐','A missing star'],
    ['corner','Dino and Fox share a cupcake beside the games. Can you find the little key below them?','🗝️','A golden key']
  ]
  let step=Number(storage.get('treasureStep'))
  if(!Number.isInteger(step)||step<0||step>4)step=0
  function hunt(){
    area.innerHTML='<div class="treasureMap"><small>✦ A TRAIL FROM DAD ✦</small><div class="tokens"></div><p class="tip" role="status"></p><div class="tools"></div></div>'
    const tools=find('.tools'),tip=find('.tip')
    find('.tokens').textContent=clues.map((c,i)=>step>i?c[2]:'◌').join('   ·   ')
    function advance(n){if(n===4&&step===3)award(11);step=n;storage.set('treasureStep',n);go('treasure')}
    if(step<3){
      tip.textContent='Clue '+(step+1)+' of 3  ·  '+clues[step][1]
      const [where,,symbol,name]=clues[step]
      const marker=button(symbol,()=>advance(step+1),document.getElementById(where))
      marker.className='trailToken';marker.setAttribute('aria-label','Collect '+name)
      cleanup=()=>marker.remove()
      button('Show me where to look',()=>marker.scrollIntoView({block:'center'}),tools)
    }else if(step===3){
      tip.textContent='Your key fits! What did Dad hide inside?'
      const chest=button('',()=>advance(4),tools)
      chest.innerHTML='<svg width="128" height="98" viewBox="0 0 128 98" aria-hidden="true"><g stroke="#753921" stroke-width="4" stroke-linejoin="round"><path fill="#a85835" d="M9 88V40Q9 10 36 10H92Q119 10 119 40V88Z"/><path d="M9 61H119M9 76H119"/><path d="M23 89V15H35V89M93 89V15H105V89M5 38H123V50H5Z" fill="#ffdc5a"/><rect x="50" y="35" width="28" height="28" rx="7" fill="#fff095"/><path d="M64 47v8" stroke-width="6"/></g></svg><br>Unlock the treasure chest'
    }else{
      tip.textContent='A treasure dragon! It guards a tiny book with one blank page. Draw the treasure you would leave for the next explorer.'
      button('Draw my treasure',()=>go('paint'),tools)
      button('See the dragon sticker',()=>go('stickers'),tools)
      button('Hunt again',()=>advance(0),tools)
    }
  }
  return {flight,creator,hunt,leave,creature,portrait}
}
