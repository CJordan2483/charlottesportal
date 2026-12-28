function paperFold(photo,open){
 const box=photo.parentElement
 box.querySelectorAll('.pleat').forEach(e=>e.remove())
 photo.getAnimations().forEach(a=>a.cancel())
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
 if(!open){
  photo.animate([{transform:'perspective(700px) rotateX(44deg) scaleY(.6)'},{transform:'none'}],{duration:280})
  return
 }
 const source=photo.src
 const ready=()=>{
  if(source!==photo.src)return
  const r=photo.getBoundingClientRect(),b=box.getBoundingClientRect()
  box.style.position='relative'
  photo.animate([{opacity:0},{opacity:0,offset:.95},{opacity:1}],{duration:750})
  for(const side of [-1,1]){
   const panel=document.createElement('span')
   panel.className='pleat'
   panel.style.cssText='position:absolute;display:block;pointer-events:none;padding:0;margin:0;border:0;border-radius:0;box-shadow:none;'
   Object.assign(panel.style,{width:r.width+'px',height:r.height/2+'px',left:r.left-b.left-box.clientLeft+'px',top:r.top-b.top-box.clientTop+(side===1?r.height/2:0)+'px',background:'url("'+source+'") center '+(side===1?'bottom':'top')+' / 100% 200% no-repeat',transformOrigin:side===1?'center top':'center bottom'})
   box.append(panel)
   const anim=panel.animate([{transform:'perspective(1000px) rotateX('+(-side*70)+'deg)',filter:side===1?'brightness(.5)':'brightness(.84)'},{transform:'perspective(1000px) rotateX(0deg)',filter:'brightness(1)'}],{duration:750,easing:'cubic-bezier(.18,.7,.22,1)'})
   anim.onfinish=()=>panel.remove()
  }
 }
 if(photo.complete)ready()
 else photo.addEventListener('load',ready,{once:true})
}
const chips=document.querySelectorAll('#filters button')
chips.forEach(b=>b.onclick=()=>{
 chips.forEach(c=>c.setAttribute('aria-pressed',c===b))
 document.querySelectorAll('.print').forEach(f=>f.hidden=!!b.dataset.set&&!b.dataset.set.split(' ').includes(f.id.slice(4)))
})
addEventListener('hashchange',()=>{if(location.hash.startsWith('#pic-')&&chips.length){chips[0].click();document.getElementById(location.hash.slice(1))?.scrollIntoView()}})
