const $ = selector => document.querySelector(selector)
const modal = $('dialog')
const inside = $('#inside')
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

const cards = [...document.querySelectorAll('.card')]
function art(i){
  i = (i+cards.length)%cards.length
  const card = cards[i]
  const image = card.querySelector('img').cloneNode()
  image.alt = card.querySelector('img').alt
  show(card.querySelector('figcaption').textContent,'<div class="games"></div>')
  inside.prepend(image)
  action('← Previous',()=>art(i-1),inside.querySelector('.games'))
  action('Next →',()=>art(i+1),inside.querySelector('.games'))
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


modal.addEventListener('keydown',e=>{
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
    e.preventDefault()
    inside.querySelectorAll('.games button')[e.key==='ArrowLeft'?0:1]?.click()
  }
})
