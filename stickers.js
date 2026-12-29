function stickerStudio({prizes,loadList,find,go,draw}){
  const earned=new Set(loadList('patches').filter(i=>Number.isInteger(i)&&prizes[i]))
  const valid=n=>Number.isSafeInteger(n)&&n>0?n:0
  const counts=prizes.map((_,i)=>Math.max(+earned.has(i),valid(Number(storage.get('copies.'+i)))))
  counts.forEach((n,i)=>{if(n)earned.add(i)})
  const total=()=>counts.reduce((a,b)=>a+b,0)
  const foils=['Paper','Glitter','Rainbow','Gold']
  const at=[1,2,3,5]
  const tier=n=>at.filter(t=>n>=t).length-1
  const groups=[
    ['Dino Island','island',[0,1,2,17,18]],
    ['Once upon a time','library',[3,4,14,15,16]],
    ['Birthday magic','door',[6,7,8,11,19]],
    ['Make & dream','paint',[5,9,10,12,13]],
    ['Four seasons','seasons',[20,21,22,23]]
  ]
  const routes=['island','island','island','library','library','paint','door','door','door','flight','creator','treasure','wishes','forest-music','paper','paper','paper','lagoon','lagoon','snowpost','seasons','seasons','seasons','seasons']
  let latest=Number(storage.get('lastPatch')),failed=false,filter=-1
  const write=(k,v)=>{storage.set(k,v);if(storage.get(k)!==String(v))failed=true}
  function add(i){
    for(const id of loadList('patches')){
      if(!Number.isInteger(id)||!prizes[id])continue
      earned.add(id);counts[id]=Math.max(1,counts[id],valid(Number(storage.get('copies.'+id))))
    }
    const k='copies.'+i
    const n=counts[i]=Math.max(counts[i],valid(Number(storage.get(k))))+1
    earned.add(i);latest=i
    write(k,String(n));write('patches',JSON.stringify([...earned]));write('lastPatch',String(i))
    return prizes[i][0]+' '+prizes[i][1]+' ×'+n+(n===1?' · New!':at.includes(n)?' · '+foils[tier(n)]+' unlocked!':'')+(failed?' · This visit only':'')
  }
  function node(parent,tag,cls='',text=''){
    const el=document.createElement(tag);el.className=cls;el.textContent=text;parent.append(el);return el
  }
  function btn(parent,text,fn,cls=''){
    const b=node(parent,'button',cls,text);b.onclick=fn;return b
  }
  function stamp(parent,i,t=tier(counts[i])){
    const mark=node(parent,'span','medal foil'+t,t<0?'?':prizes[i][0])
    mark.setAttribute('aria-hidden','true')
    return mark
  }
  const titles={collection:'My woodland collection',stickers:'My sticker albums',scrapbook:'My sticker scrapbook'}
  let notice
  function status(){
    notice.textContent=failed?'Browser storage is full or unavailable. New changes may last only for this visit.':'Saved in this browser only. Decorating keeps every copy in your collection.'
  }
  function show(page){
    const area=find('#activity')
    area.replaceChildren();find('#place').textContent=titles[page]
    const host=node(area,'div','collector')
    const nav=node(host,'div','tools')
    for(const [key,label] of [['collection','⭐ Collection'],['stickers','📚 Albums'],['scrapbook','🎨 Scrapbook']])
      btn(nav,label,()=>go(key)).setAttribute('aria-pressed',key===page)
    const body=node(host,'div','collectionBody')
    notice=node(host,'p','collectionNote');notice.setAttribute('role','status');status()
    if(page==='collection')dashboard(body)
    if(page==='stickers')albums(body)
    if(page==='scrapbook')scrap(body)
  }
  function dashboard(body){
    const head=node(body,'div','woodBanner')
    const i=earned.has(latest)?latest:[...earned].at(-1)
    if(i!==undefined){
      stamp(head,i)
      node(head,'strong','','Last find · '+prizes[i][1]+' ×'+counts[i])
    }else node(head,'strong','','A little egg is wobbling on Dino Island…')
    btn(head,i===undefined?'Hatch my first sticker':'Find another '+prizes[i][1],()=>go(routes[i]||'island'))
    const stats=node(body,'div','patchStats')
    for(const [n,label] of [[total(),'Stickers'],[earned.size+' / '+prizes.length,'Designs'],[counts.reduce((n,c)=>n+Math.max(0,tier(c)),0),'Special editions']]){
      const part=node(stats,'div');node(part,'strong','',n);node(part,'span','',label)
    }
    node(body,'h3','','Explore my albums')
    const grid=node(body,'div','setGrid')
    groups.forEach(([name,route,ids],j)=>{
      const b=btn(grid,'',()=>{filter=j;go('stickers')},'setCard')
      node(b,'span','vignette art'+[0,1,4,2,13][j])
      node(b,'strong','',name)
      node(b,'span','',ids.filter(id=>earned.has(id)).length+' / '+ids.length+' designs · '+ids.reduce((sum,id)=>sum+counts[id],0)+' stickers')
    })
    const links=node(body,'div','tools')
    btn(links,'📚 My books',()=>go('bookshelf'))
    btn(links,'🏡 My treehouse',()=>go('treehouse'))
  }
  function albums(body){
    const tabs=node(body,'div','tools')
    const hint=node(body,'div','patchHint')
    hint.setAttribute('aria-live','polite')
    const grid=node(body,'div','album')
    function select(i){
      hint.replaceChildren()
      const [icon,name,clue]=prizes[i],n=counts[i],t=tier(n)
      node(hint,'strong','',name+(n?' ×'+n+' · '+foils[t]:''))
      node(hint,'p','',clue+(t>=0&&t<3?' '+(at[t+1]-n)+' more for '+foils[t+1]+'.':''))
      const tools=node(hint,'div','tools')
      btn(tools,'Go play',()=>go(routes[i]))
      if(n){
        btn(tools,'Draw with '+icon,()=>draw(icon))
        btn(tools,'Add to scrapbook',()=>{go('scrapbook');place(i,t)})
      }
      hint.scrollIntoView({block:'nearest'})
    }
    function display(j){
      filter=j;grid.replaceChildren()
      Array.from(tabs.children).forEach((b,k)=>b.setAttribute('aria-pressed',k===j+1))
      hint.textContent='Tap a sticker for clues. Collect 2 for glitter, 3 for rainbow and 5 for gold!'
      for(const i of j<0?prizes.keys():groups[j][2]){
        const b=btn(grid,'',()=>select(i))
        stamp(b,i);node(b,'strong','',prizes[i][1])
        node(b,'small','',counts[i]?foils[tier(counts[i])]+' ×'+counts[i]:'Find me')
      }
    }
    ;['All',...groups.map(g=>g[0])].forEach((name,i)=>btn(tabs,name,()=>display(i-1)))
    display(filter)
  }
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v))
  const sheets=['Meadow','Starlight','Snow day','Peach','Lagoon','Lavender']
  const pages=sheets.map((_,k)=>loadList('scraps.'+k).filter(p=>p&&earned.has(p.i)&&Number.isInteger(p.t)&&p.t>=0&&p.t<=tier(counts[p.i])&&[p.x,p.y,p.size,p.angle].every(Number.isFinite)).slice(0,48))
  let page=0,place
  function scrap(body){
    const pager=node(body,'div','tools')
    sheets.forEach((label,k)=>btn(pager,label,()=>{page=k;show('scrapbook')}).setAttribute('aria-pressed',page===k))
    const items=pages[page]
    const board=node(body,'div','patchPage sheet'+page)
    const controls=node(body,'div','tools')
    const message=node(body,'p')
    const tray=node(body,'div','patchTray')
    let selected,drag
    function save(){
      write('scraps.'+page,JSON.stringify(items));status()
    }
    function position(b,p){
      const r=p.size*.56
      p.x=clamp(p.x,r,100-r);p.y=clamp(p.y,r*1.25,100-r*1.25)
      Object.assign(b.style,{left:p.x+'%',top:p.y+'%',width:p.size+'%',rotate:p.angle+'deg'})
    }
    function pick(p){
      selected=p
      Array.from(board.children).forEach((b,i)=>b.setAttribute('aria-pressed',p===items[i]))
      Array.from(controls.children).forEach(b=>b.disabled=!p)
      message.textContent=p?'Drag to move, or use arrow keys. Tap a sticker below to add a copy.':'Choose a sticker below. You can use it as often as you like!'
    }
    function render(){
      board.replaceChildren()
      items.forEach(p=>{
        const b=btn(board,'',()=>pick(p),'cutout')
        b.setAttribute('aria-label',foils[p.t]+' '+prizes[p.i][1])
        stamp(b,p.i,p.t);position(b,p)
        b.onpointerdown=e=>{
          if(!e.isPrimary)return
          pick(p);b.setPointerCapture(e.pointerId)
          drag={id:e.pointerId,x:e.clientX,y:e.clientY,startX:p.x,startY:p.y}
        }
        b.onpointermove=e=>{
          if(drag?.id!==e.pointerId||p!==selected)return
          const box=board.getBoundingClientRect()
          p.x=drag.startX+100*(e.clientX-drag.x)/box.width
          p.y=drag.startY+100*(e.clientY-drag.y)/box.height
          position(b,p)
        }
        b.onlostpointercapture=b.onpointerup=b.onpointercancel=()=>{if(drag){drag=null;save()}}
        b.onkeydown=e=>{
          const d={ArrowLeft:[-2,0],ArrowRight:[2,0],ArrowUp:[0,-2],ArrowDown:[0,2]}[e.key]
          if(d){e.preventDefault();pick(p);p.x+=d[0];p.y+=d[1];position(b,p);save()}
        }
      })
      pick(selected)
    }
    place=(i,t)=>{
      if(items.length>=48){message.textContent='This page is full. Try another page!';return}
      const n=items.length
      selected={i,t,x:26+n%4*16,y:28+Math.floor(n/4)%4*15,size:17,angle:0}
      items.push(selected);render();save()
    }
    for(const [label,change] of [
      ['Smaller',p=>p.size=clamp(p.size-3,11,35)],['Bigger',p=>p.size=clamp(p.size+3,11,35)],
      ['↶ Turn',p=>p.angle-=15],['Turn ↷',p=>p.angle+=15],
      ['Lift',p=>items.push(items.splice(items.indexOf(p),1)[0])],
      ['Put away',p=>{items.splice(items.indexOf(p),1);selected=null}]
    ])btn(controls,label,()=>{if(selected){change(selected);render();save()}})
    if(!earned.size)btn(tray,'Find my first sticker',()=>go('island'))
    for(const i of earned)for(let t=0;t<=tier(counts[i]);t++){
      const b=btn(tray,'',()=>place(i,t))
      stamp(b,i,t);node(b,'small','',foils[t]);b.setAttribute('aria-label',foils[t]+' '+prizes[i][1])
    }
    render()
  }
  return {earned,total,add,show}
}
