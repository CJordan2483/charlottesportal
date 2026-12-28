(()=>{
  const prints=[...document.querySelectorAll('.print')]
  const tabs=[...document.querySelectorAll('[data-pair]')]
  const slider=$('.reveal input')
  const reveal=$('.reveal')
  let current=0
  function zoom(i,illustrated=false){

    const index=(i+prints.length)%prints.length
    const item=prints[index]
    const original=item.querySelector('img')
    if(item.id==='pic-monsters' && !modal.open){
      $('#monsters').scrollIntoView({block:'start'})
      fold(true)
      return
    }
    const repaired=item.id==='pic-dragon'
    const name=item.querySelector('figcaption').textContent
    show(name,'<p></p><img class="original"><div class="games"></div>')
    inside.querySelector('p').textContent=illustrated?(repaired?'AI reconstruction · December 2025':'Storybook interpretation'):'Charlotte’s original'
    const image=inside.querySelector('img')
    image.src=illustrated?item.dataset.art:original.src
    image.alt=illustrated?name+' illustration':original.alt
    const controls=inside.querySelector('.games')
    function move(dir){let j=index;do{j=(j+dir+prints.length)%prints.length}while(prints[j].hidden);zoom(j)}
    action('← Previous',()=>move(-1),controls)
    action('Next →',()=>move(1),controls)
    if(item.id==='pic-monsters') action('Unfold the drawing',()=>{modal.close();fold(true);$('#monsters').scrollIntoView()})
    if(item.dataset.art) action(illustrated?'See the original':repaired?'See reconstruction':'See the illustration',()=>zoom(index,!illustrated))
    if(repaired)action('Fly above the clouds',()=>{location.href='index.html#flight'},controls)
    let x
    image.ontouchstart=e=>{if(e.touches.length===1)x=e.touches[0].clientX;else x=null}
    image.ontouchend=e=>{
      if(x===null)return
      const d=e.changedTouches[0].clientX-x
      if(Math.abs(d)>55)move(-Math.sign(d))
    }
  }
  function select(tab){
    const item=document.getElementById('pic-'+tab.dataset.pair)
    stop()
    current=prints.indexOf(item)
    const restored=tab.dataset.pair==='dragon'
    $('#version').textContent=restored?'AI reconstruction':'Storybook interpretation'
    $('#message').hidden=!restored
    $('#message').open=false
    tabs.forEach(t=>t.setAttribute('aria-pressed',t===tab))
    const source=item.querySelector('img')
    $('#before').src=source.src
    $('#before').alt=source.alt
    $('#after').src=item.dataset.art
    $('#after').alt=tab.textContent+(restored?' AI reconstruction':' storybook illustration')
    reveal.querySelector('img+img').alt=$('#after').alt
    reveal.querySelector('img').src=source.src
    reveal.querySelector('img+img').src=item.dataset.art
    slider.value=50
    slider.oninput()
  }
  const unfolded=new Image()
  unfolded.src='artwork/unfolded.jpg'
  function fold(open){
    const button=$('#unfold')
    const photo=$('#monsterPhoto')
    button.setAttribute('aria-expanded',String(open))
    button.querySelector('span').textContent=open?'Fold it back up ↑':'Tap to open ↓'
    photo.src=open?unfolded.src:'artwork/folded.jpg'
    photo.alt=open?'Monster Friends unfolds to reveal two enormous toothy mouths':'Charlotte’s folded BFF Monster Friends drawing'
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches && photo.animate){
      paperFold(photo,open)
    }
  }
  $('#unfold').onclick=()=>fold($('#unfold').getAttribute('aria-expanded')!=='true')
  let frame=0
  function stop(){
    cancelAnimationFrame(frame)
    frame=0
    $('#watch').textContent='✦ Watch it change'
  }
  function paint(value){
    slider.value=value
    reveal.style.setProperty('--cut',slider.value+'%')
    slider.setAttribute('aria-valuetext',slider.value+'% original')
  }
  slider.oninput=()=>{stop();paint(slider.value)}
  slider.onpointerdown=stop
  $('#center').onclick=()=>{stop();paint(50)}
  $('#axis').onclick=()=>{
    stop()
    const vertical=reveal.classList.toggle('vertical')
    slider.setAttribute('aria-orientation',vertical?'vertical':'horizontal')
    $('#axis').textContent=vertical?'Left to right':'Top to bottom'
    paint(50)
  }
  $('#watch').onclick=()=>{
    if(frame){stop();return}
    if(matchMedia('(prefers-reduced-motion: reduce)').matches){
      paint(Number(slider.value)>0?0:100)
      return
    }
    const start=performance.now()
    $('#watch').textContent='Pause'
    function tick(time){
      const t=Math.min(1,Math.max(0,(time-start)/4800))
      paint(Math.round(50+50*Math.sin(t*2*Math.PI)))
      if(t<1)frame=requestAnimationFrame(tick)
      else stop()
    }
    frame=requestAnimationFrame(tick)
  }
  $('#switch').onclick=()=>{
    stop()
    reveal.hidden=!reveal.hidden
    $('#tools').hidden=reveal.hidden
    $('.duet').hidden=!reveal.hidden
    $('#switch').textContent=reveal.hidden?'✦ Try the magic slider':'See side by side'
    if(!reveal.hidden)slider.focus({preventScroll:true})
  }
  tabs.forEach(t=>t.onclick=()=>select(t))
  prints.forEach((item,i)=>item.querySelector('button').onclick=()=>zoom(i))
  $('#paper').onclick=()=>zoom(current)
  $('#painting').onclick=()=>zoom(current,true)
  let previousPick
  $('#surprise').onclick=()=>{
    const pool=prints.filter(item=>!item.hidden&&item!==previousPick)
    previousPick=pool[Math.floor(Math.random()*pool.length)]
    zoom(prints.indexOf(previousPick))
  }
  select(tabs[0])
})()
