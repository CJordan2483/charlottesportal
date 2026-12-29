function forestExtras({area,find,button,award,loadList}){
  let close=()=>{}
  const wishes=loadList('wishTree').slice(0,8)
  const shapes=['⭐','❤️','🌙','🦋','🌸','🦕']
  function wishing(){
    area.innerHTML=`<p>Choose a light, then hang a wish or a little drawing.</p>
      <div class="nightTree"></div><div class="wishEditor">
      <label>Wish <input id="littleWish" maxlength="96" placeholder="I wish for…" autocomplete="off"></label>
      <div class="tools charms"></div>
      <canvas width="320" height="120" id="wishSketch" aria-label="Draw a tiny picture"></canvas>
      <div class="tools wishActions"></div><p class="tip" role="status"></p></div>
      <p>Saved only in this browser when storage is available. Anyone using it can see these wishes.</p>`
    const tree=find('.nightTree'),text=find('#littleWish'),tip=find('.tip'),pad=find('#wishSketch'),ctx=pad.getContext('2d')
    let selected=0,symbol=0,last,dirty=false,revision=0
    const charms=shapes.map((icon,i)=>button(icon,()=>{choose(i);dirty=true},find('.charms')))
    function choose(i){
      symbol=i
      charms.forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
    }
    function clear(){
      revision++
      ctx.fillStyle='#fff6de';ctx.fillRect(0,0,320,120)
      ctx.strokeStyle='#64439e';ctx.lineWidth=5;ctx.lineCap='round'
    }
    function draw(e){
      const r=pad.getBoundingClientRect(),x=(e.clientX-r.left)*320/r.width,y=(e.clientY-r.top)*120/r.height
      ctx.beginPath();ctx.moveTo(last?.x??x,last?.y??y);ctx.lineTo(x+.05,y);ctx.stroke()
      dirty=true;last={x,y}
    }
    pad.onpointerdown=e=>{if(e.isPrimary){pad.setPointerCapture(e.pointerId);last=null;draw(e)}}
    pad.onpointermove=e=>{if(e.isPrimary&&last)draw(e)}
    pad.onlostpointercapture=pad.onpointercancel=pad.onpointerup=()=>last=null
    text.oninput=()=>dirty=true
    const spots=[[13,24],[34,21],[63,19],[84,31],[23,52],[42,54],[58,53],[76,58]].map(([x,y],i)=>{
      const b=button('',()=>{
        if(!dirty||confirm('Leave this wish without saving?'))open(i)
      },tree)
      b.style.left=x+'%';b.style.top=y+'%'
      b.setAttribute('aria-label','Wish '+(i+1));return b
    })
    function open(i){
      selected=i;dirty=false
      const wish=wishes[i]
      text.value=wish?.text||''
      choose(shapes[wish?.symbol]?wish.symbol:0)
      clear()
      if(wish?.picture?.startsWith('data:image/png;base64,')){
        const img=new Image(),token=revision
        img.onload=()=>{if(token===revision&&!dirty)ctx.drawImage(img,0,0)}
        img.src=wish.picture
      }
      spots.forEach((b,j)=>{
        b.textContent=shapes[wishes[j]?.symbol]||'✦'
        b.setAttribute('aria-pressed',j===i)
      })
      tip.textContent='Wish '+(i+1)+(wish?' · You can change this one.':' · Ready for a new wish!')
    }
    const bar=find('.wishActions')
    function save(value){
      wishes[selected]=value
      const raw=JSON.stringify(wishes)
      storage.set('wishTree',raw)
      dirty=false
      spots[selected].textContent=shapes[value?.symbol]||'✦'
      tip.textContent=storage.get('wishTree')===raw?(value?'Your wish is glowing!':'Light cleared.'):'Browser storage unavailable. Kept for this visit.'
    }
    button('Hang wish',()=>{const next={text:text.value.trim(),symbol,picture:pad.toDataURL()};if(JSON.stringify(wishes[selected])!==JSON.stringify(next))award(12);save(next)},bar)
    button('Clear drawing',()=>{clear();dirty=true},bar)
    button('Remove wish',()=>{if(confirm('Remove this wish and drawing?')){save(null);open(selected)}},bar)
    open(0)
  }
  const valid=([i,time,voice])=>Number.isInteger(i)&&i>=0&&i<10&&Number.isFinite(time)&&time>=0&&time<=60000&&[0,1].includes(voice)
  let take=loadList('forestSong').filter(e=>Array.isArray(e)&&valid(e)).slice(0,128)
  function band(){
    area.innerHTML=`<div class="forestBand" role="img" aria-label="Fox plays the xylophone while Dino plays the drum"></div>
      <div class="tools voices"></div><div class="forestNotes"></div>
      <div class="tools drums"></div><div class="tools transport"></div>
      <p class="tip" role="status"></p><p>Record up to a minute or 128 taps. Only your notes and timing are saved in this browser. No microphone.</p>`
    const tip=find('.tip'),transport=find('.transport')
    let voice=0,recording=false,playing=false,start,previous=take,timers=[],active=true
    const voices=['🍄 Mushroom bells','🎹 Piano'].map((name,i)=>button(name,()=>{
      voice=i;voices.forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
    },find('.voices')))
    voices[0].setAttribute('aria-pressed',true)
    const steps=[0,2,4,5,7,9,11,12]
    function audio(){
      context??=new AudioContext()
      if(context.state!=='running')return context.resume()
    }
    function sound(i,v){
      const now=context.currentTime,drum=i>=8
      const osc=context.createOscillator(),gain=context.createGain()
      osc.type=drum?'sine':v?'triangle':'sine'
      const hz=drum?(i===8?135:325):440*2**((3+steps[i]-(v?12:0))/12)
      osc.frequency.setValueAtTime(hz,now)
      if(drum)osc.frequency.exponentialRampToValueAtTime(hz*.35,now+.14)
      const end=now+(drum?.24:v?.65:1)
      gain.gain.setValueAtTime(0,now);gain.gain.linearRampToValueAtTime(.115,now+.007)
      gain.gain.exponentialRampToValueAtTime(.0001,end)
      osc.connect(gain).connect(context.destination);osc.start(now);osc.stop(end+.01)
      if(!matchMedia('(prefers-reduced-motion: reduce)').matches)keys[i].animate([{filter:'brightness(1.6)'},{filter:'none'}],230)
    }
    const keys=['C','D','E','F','G','A','B','C↑','🥁 Boom','🪘 Tap'].map((label,i)=>{
      const b=button(label,()=>{
        if(playing)return
        audio();sound(i,voice)
        if(recording){
          take.push([i,Math.min(60000,Math.round(performance.now()-start)),voice])
          tip.textContent='● Recording · '+take.length+' taps'
          if(take.length>=128)stop()
        }
      },find(i<8?'.forestNotes':'.drums'))
      if(i<8)b.style.background='hsl('+i*42+' 88% 79%)'
      return b
    })
    function stop(){
      timers.forEach(clearTimeout);timers=[]
      const recorded=recording&&take.length
      if(recording&&!take.length)take=previous
      recording=playing=false
      if(recorded){
        storage.set('forestSong',JSON.stringify(take));award(13)
      }
      tip.textContent=take.length?take.length+' notes · '+(storage.get('forestSong')===JSON.stringify(take)?'Saved on this browser':'Kept for this visit'):'Tap a bell or drum to try it out.'
      play.disabled=!take.length;record.disabled=false;halt.disabled=true
    }
    const record=button('● Record',()=>{
      if(take.length&&!confirm('Record a new tune? It will replace the last recording when you stop.'))return
      audio();previous=take;take=[];start=performance.now();recording=true
      record.disabled=play.disabled=true;halt.disabled=false;tip.textContent='● Recording · Tap a key!'
      timers.push(setTimeout(stop,60000))
    },transport)
    const halt=button('■ Stop',stop,transport)
    const play=button('▶ Play back',async()=>{
      playing=true;record.disabled=play.disabled=true;halt.disabled=false
      await audio()
      if(!active||!playing)return
      tip.textContent='Playing your tune…'
      const first=take[0][1]
      for(const [i,time,v] of take)timers.push(setTimeout(()=>sound(i,v),time-first))
      timers.push(setTimeout(stop,take.at(-1)[1]-first+1000))
    },transport)
    stop();close=()=>{active=false;stop()}
  }
  return {band,wishing,leave(){close();close=()=>{}}}
}
