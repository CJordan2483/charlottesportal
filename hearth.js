function hearth(view,help,tools,dragon,button){
  const friends=['Dragon','Fox','Dino','Monster']
  const skies=['Snow','Rain','Clear'],times=['Auto','Day','Dusk','Night']
  const settings={}
  const panel=document.createElement('div')
  panel.className='hearthTools'
  tools.after(panel)
  function part(cls,parent=view){
    const node=document.createElement('span')
    node.className=cls;node.setAttribute('aria-hidden','true');parent.append(node)
    return node
  }
  part('roomShade');part('fireGlow')
  const panes=['roundPane','sidePane'].map(cls=>part('pane '+cls))
  for(const pane of panes)part('weatherDrops',pane)
  const guest=part('guest',panes[0])
  const pet=button('',wake,view)
  pet.className='hearthPet'
  const visitors=['🦉','🐦','🐿️','🐇']
  let n=0,rest
  function visit(){
    guest.textContent=visitors[n++%visitors.length]
    guest.classList.remove('peek')
    guest.getBoundingClientRect()
    guest.classList.add('peek')
  }
  function light(){
    const h=new Date().getHours()
    view.dataset.light=settings.time==='Auto'?(h<6||h>=20?'Night':h>=17?'Dusk':'Day'):settings.time
  }
  function wake(){
    clearTimeout(rest)
    pet.classList.remove('awake')
    pet.getBoundingClientRect()
    pet.classList.add('awake')
    help.textContent=[
      'Aaa… CHOO! One tiny flame. Back to dreaming about flying.',
      'Five more minutes… I’m dreaming of a forest full of cupcakes!',
      'Psst! Shall we read one more chapter?',
      'Boing! Who put a trampoline under this rug?'
    ][friends.indexOf(settings.friend)]
    rest=setTimeout(()=>pet.classList.remove('awake'),3200)
  }
  function choose(){
    clearTimeout(rest)
    const f=settings.friend
    view.dataset.friend=f
    pet.classList.remove('awake')
    pet.setAttribute('aria-label','Say hello to '+f)
    pet.innerHTML=(f==='Dragon'?dragon:'')+'<span class="nap">'+(f==='Dino'?'📖':f==='Monster'?'★':'Z ᶻ')+'</span><span class="puff">'+({Dragon:'🔥',Fox:'💛',Dino:'✨',Monster:'🌈'})[f]+'</span>'
    help.textContent=f==='Dragon'?'Tap the little red dragon snoozing by the fire.':'Tap the '+f.toLowerCase()+' on the rug to say hello!'
  }
  function picker(label,k,items,apply){
    const wrap=document.createElement('label'),select=document.createElement('select')
    wrap.textContent=label+' '
    items.forEach(v=>select.add(new Option(v,v)))
    const stored=storage.get('room.'+k)
    settings[k]=select.value=items.includes(stored)?stored:items[0]
    select.onchange=()=>{settings[k]=select.value;storage.set('room.'+k,select.value);apply()}
    wrap.append(select);panel.append(wrap);apply()
  }
  picker('Buddy','friend',friends,choose)
  picker('Light','time',times,light)
  picker('Sky','sky',skies,()=>view.dataset.sky=settings.sky)
  button('Call a visitor',visit,panel)
  const clock=setInterval(light,60000),wildlife=setInterval(visit,28000)
  return ()=>{clearInterval(clock);clearInterval(wildlife);clearTimeout(rest)}
}
