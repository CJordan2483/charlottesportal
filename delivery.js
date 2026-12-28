// The entire scene uses a shared 800 x 260 coordinate system.
const delivery = (() => {
  const host = $('#delivery')
  const seasons = [
    ['Christmas','#162954','#886583','#f4eeff','#afcce1','#21505b','❄','Light the Christmas tree','Dino sneezed. Now every branch has a star!'],
    ['Spring','#5793b0','#ffd7b7','#ade396','#66b885','#267765','🌸','Wake the blossoms','A blossom landed on Dino’s nose. Achoo!'],
    ['Summer','#2e608b','#ffad68','#afcd63','#65a266','#246659','✦','Call the fireflies','The fireflies blinked hello to Dino!'],
    ['Autumn','#7d4c74','#ffc778','#ffcb71','#d07e4e','#a34439','🍂','Shake the leaves','Fox made a leaf pile. Dino jumped in first!'],
    ['Winter','#233659','#75b7cc','#edfbff','#aacde3','#28515f','❄','Make a snow shower','Fox caught a snowflake on each ear.']
  ]
  const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
  const pine=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-7 0v-64H7V0" fill="#583934"/>
    <path d="M0-170L-37-105L-23-108L-56-62L-36-65L-70-19Q0 2 70-19L36-65L56-62L23-108L37-105Z" fill="var(--fir)"/>
    <path d="M-33-110Q0-96 33-110M-51-66Q0-48 51-66M-64-23Q0-5 64-23" stroke="var(--ground)" stroke-width="9" stroke-linecap="round" fill="none" opacity=".86"/>
  </g>`
  host.innerHTML=`<svg viewBox="0 0 800 260" aria-hidden="true">
    <defs>
      <linearGradient id="evening" x2="0" y2="1"><stop stop-color="var(--sky)"/><stop offset="1" stop-color="var(--horizon)"/></linearGradient>
      <radialGradient id="halo"><stop stop-color="#ffde82"/><stop offset="1" stop-color="#ffdf92" stop-opacity="0"/></radialGradient>
      <linearGradient id="fur" x2=".3" y2="1"><stop stop-color="#ffbe57"/><stop offset="1" stop-color="#ec6325"/></linearGradient>
    </defs>
    <rect width="800" height="260" fill="url(#evening)"/>
    <circle cx="550" cy="65" r="83" fill="url(#halo)" opacity=".46"/><circle cx="550" cy="65" r="31" fill="#fff2be"/>
    ${many(41,i=>`<circle cx="${(i*139)%800}" cy="${(i*37)%125}" r="${i%3*.7+.7}" fill="#fff7ca" opacity=".7"/>`)}
    <path d="M0 126Q170 64 360 137T800 99V260H0Z" fill="var(--hill)"/>
    ${many(18,i=>pine(i*49,158+i%3*8,.24+(i*7%11)*.036))}
    <path d="M0 142Q180 202 418 152T800 154V260H0Z" fill="var(--ground)"/>
    ${pine(16,202,1.35)}${pine(785,200,1.45)}${pine(244,183,.69)}
    <path d="M0 189Q170 155 427 199T800 164V260H0Z" fill="var(--hill)"/>
    <path d="M0 196Q200 219 426 200T800 190V260H0Z" fill="var(--ground)"/>
    <g id="pineLights">${pine(115,210,1)}
      ${many(3,j=>many(5+j*2,i=>`<circle cx="${115+(i-2-j)*12}" cy="${84+j*40+Math.sin(Math.PI*i/(4+j*2))*12}" r="4.5" fill="${['#fff09a','#ff8276','#98f4ff'][(i+j)%3]}"/>`))}
      <path d="M115 17l6 13 15 2-11 10 3 14-13-7-13 7 3-14-11-10 15-2Z" fill="#ffdb67"/>
    </g>
    <g transform="translate(114 199)"><path d="M-16 6v-20a16 16 0 0132 0V6Z" fill="#783e2c" stroke="#dd9953" stroke-width="4"/><circle cx="7" cy="-6" r="3" fill="#ffed99"/></g>
    <g transform="translate(715 178)">
      <ellipse cy="36" rx="65" ry="10" fill="#2c475c" opacity=".2"/>
      <path d="M-18 27Q-12-28 17-8Q40 18 68 1Q54 52-18 27" fill="#78af78"/>
      <g class="nod"><path d="M-38-13Q-81-62-42-68Q-47-100-14-84Q12-111 21-78Q63-83 44-53Q60-24 19-20" fill="#538e74" stroke="#b6d788" stroke-width="5"/>
      <path d="M-41-46Q-16-93 17-52Q45-4-15 1Q-78 5-41-46" fill="#9ed385"/>
      <path d="M-37-47L-50-75L-26-54M-4-57L1-85L11-52" fill="#fff1be"/>
      <ellipse cx="-32" cy="-21" rx="30" ry="18" fill="#c8e297"/>
      <path d="M-49-23h1m14 0h1M-49-13q9 9 19 0" stroke="#384138" stroke-width="4" fill="none" stroke-linecap="round"/>
      <circle cx="-14" cy="-42" r="6" fill="#282739"/><circle cx="-16" cy="-44" r="2" fill="white"/>
      <path d="M-22-77L-6-124L18-74Z" fill="#fa8574"/><path d="M-15-94l26 9" stroke="#ffd56a" stroke-width="9"/><circle cx="-6" cy="-124" r="8" fill="#ffe382"/></g>
    </g>
    <g transform="translate(604 210)">
      <circle class="mailGlow" cy="-78" r="88" fill="url(#halo)"/>
      <rect x="-9" y="-71" width="18" height="74" rx="4" fill="#8b5030"/>
      <path d="M-46-57v-40q0-26 27-26h48q26 0 26 26v40Z" fill="#bd3543" stroke="#80263a" stroke-width="3"/>
      <path d="M-46-57v-40a25 25 0 0150 0v40Z" fill="#f26a56" stroke="#8a3034" stroke-width="3"/>
      <rect x="-38" y="-98" width="34" height="7" rx="3" fill="#542037"/>
      <path d="M-18-124h48q20 0 24 21" stroke="var(--ground)" stroke-width="9" fill="none" stroke-linecap="round"/>
      <g transform="translate(31 -81)"><g class="flag"><path d="M0 0V-64" stroke="#ffc26d" stroke-width="7"/><path d="M-3-68h38l-8 12 8 12H-3Z" fill="#ff5254" stroke="#ffdf88" stroke-width="2"/></g><circle r="7" fill="#ffdc74"/></g>
      <text x="-22" y="-65" text-anchor="middle" font-size="23" fill="#ffe294">♥</text>
    </g>
    <g fill="#4a677d" opacity=".33">${many(9,i=>`<ellipse cx="${165+i*30}" cy="${217+i%2*9}" rx="8" ry="4" transform="rotate(-16 ${165+i*30} 217)"/>`)}</g>
    <g id="courier"><ellipse cx="468" cy="217" rx="61" ry="8" fill="#173c53" opacity=".19"/>
      <g class="stride">
        <g class="tail"><path d="M455 196Q398 231 371 155Q395 168 421 160Q456 159 455 196" fill="url(#fur)"/><path d="M371 155Q391 166 404 163L397 178L409 180L398 195Q381 187 371 155" fill="#fff3ce"/></g>
        <path d="M445 183l-12 28m35-27 12 28" stroke="#5f342a" stroke-width="14" stroke-linecap="round"/>
        <ellipse cx="455" cy="177" rx="36" ry="25" fill="url(#fur)"/>
        <path d="M469 162Q488 187 499 208" stroke="#76362a" stroke-width="12" stroke-linecap="round"/>
        <path d="M485 160Q444 156 417 134l-6 16 17 1-7 12Q450 158 480 174" fill="#bd2440"/>
        <path d="M444 127L436 73Q458 79 469 98Q487 88 502 97L524 71L523 129Q527 166 484 170Q443 174 434 141Z" fill="url(#fur)" stroke="#a54822" stroke-width="2"/>
        <path d="M448 111l-4-26 19 18M508 101l12-17-2 28" fill="#824034"/>
        <path d="M434 136Q449 115 485 146Q504 128 536 134Q526 176 474 169Q446 167 434 136" fill="#fff2d6"/>
        <ellipse cx="486" cy="123" rx="6" ry="8" fill="#36242c"/><circle cx="488" cy="120" r="2.4" fill="white"/>
        <ellipse cx="530" cy="135" rx="8" ry="6" fill="#35202a"/>
        <path d="M450 164Q466 177 494 166" stroke="#ee4147" stroke-width="12" fill="none" stroke-linecap="round"/>
        <g class="packet"><rect x="500" y="149" width="50" height="34" rx="4" fill="#fff1c3" stroke="#a66938" stroke-width="2"/><path d="M501 151l24 19 24-19" stroke="#c38b54" stroke-width="2" fill="none"/><circle cx="525" cy="168" r="5" fill="#d84448"/></g>
      </g>
    </g>
    <g id="flurry"></g>
  </svg>
  <button class="spot fir" aria-label="Light the tree"></button>
  <button class="spot door" aria-label="Knock on the tiny door"></button>
  <button class="spot fox-run" aria-label="Play fox delivery again"></button>
  <button class="spot box" aria-label="Open Little Fox Mailbox"></button>
  <button class="spot trike" aria-label="Say hello to birthday Dino"></button>`

  const status=$('#trailNote'), flag=$('.box'), replay=$('.fox-run')
  const picker=$('#trailSeason')
  for(const option of season.options)picker.append(option.cloneNode(true))
  picker.onchange=()=>{season.selectedIndex=picker.selectedIndex;season.onchange()}
  const mood=()=>{
    const [name,sky,horizon,ground,hill,fir,shape,label]=seasons[season.selectedIndex]
    picker.selectedIndex=season.selectedIndex
    host.dataset.scene=name
    Object.entries({sky,horizon,ground,hill,fir}).forEach(([key,value])=>host.style.setProperty('--'+key,value))
    $('.fir').setAttribute('aria-label',label)
    $('#flurry').innerHTML=many(24,i=>`<text x="${(i*173)%790}" y="${i*61%254}" fill="#fff8cf" font-size="${11+i%8}" style="animation-delay:-${i*.39}s">${shape}</text>`)
    status.textContent='Tap the tree, the tiny door or Dino!'
  }
  season.addEventListener('change',mood)
  picker.addEventListener('change',mood)
  mood()
  const motion=matchMedia('(prefers-reduced-motion: reduce)')
  let run
  function deliver(){
    if(run)run.cancel()
    if(motion.matches||!host.animate)return
    host.classList.add('running')
    run=$('#courier').animate([{transform:'translateX(-380px)'},{transform:'translateX(0)'}],{duration:3250,easing:'ease-out'})
    run.onfinish=()=>host.classList.remove('running')
  }
  if('IntersectionObserver' in window){
    const observer=new IntersectionObserver(entries=>{
      if(entries.some(e=>e.isIntersecting)){observer.disconnect();deliver()}
    },{threshold:.25})
    observer.observe(host)
  }else deliver()
  function burst(x,y){
    if(motion.matches)return
    for(let i=0;i<12;i++){
      const spark=document.createElement('i')
      spark.textContent=seasons[season.selectedIndex][6]
      spark.style.left=x+'%';spark.style.top=y+'%'
      host.append(spark)
      spark.animate([{opacity:1},{opacity:0,transform:'translate('+((Math.random()-.5)*190)+'px,'+(-25-Math.random()*90)+'px) rotate(90deg)'}],1050).onfinish=()=>spark.remove()
    }
  }
  $('.fir').onclick=()=>{
    host.classList.toggle('lit')
    status.textContent=seasons[season.selectedIndex][8]
    burst(14,46)
  }
  $('.door').onclick=()=>{
    if(friendshipKey.hidden){
      status.textContent='A tiny lock! Tap Fox and Dino one after the other in the picture above to find the key.'
      return
    }
    show('Behind the tiny door','<p>Inside was a bakery the size of a mitten. Dino had baked a cake so tall that the candles poked through the roof.</p><p>“Good thing we brought a ladder,” said Fox.</p><p>“That was the ladder,” whispered Dino.</p>')
    action('Make a birthday wish',wish)
    action('Help decorate the tree',tree)
  }
  $('.trike').onclick=()=>{
    status.textContent='Dino: I hid a present under my hat. Now where did I put my hat?'
    burst(89,40)
    if(!motion.matches)$('.nod').animate([{transform:'rotate(0)'},{transform:'rotate(-12deg)'},{transform:'rotate(0)'}],550)
  }
  replay.onclick=()=>{deliver();status.textContent='Special delivery for Charlotte!'}
  $('#replay').onclick=replay.onclick
  flag.onclick=mail
  function mark(unread){
    host.classList.toggle('unread',unread)
    mailbox.textContent=unread?'🚩 Little Fox Mailbox · New':'💌 Little Fox Mailbox'
    flag.setAttribute('aria-label',unread?'Open new postcard':'Read postcard again')
    $('#readNote').textContent=unread?'Open new postcard':'Read postcard'
  }
  postcard.then(note=>mark(Boolean(note&&storage.get('seen')!==note)))
  return {mark}
})()
