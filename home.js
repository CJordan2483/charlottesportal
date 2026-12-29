function woodlandHome({area,go,find,button,earned,prizes,dragon}){
  let leave=()=>{},showShelf=false
  const roomLinks=[
    [8,32,'My bookshelf','shelf'],[25,36,'Telescope','flight'],[52,17,'Art gallery','gallery'],
    [72,21,'Globe','map'],[79,46,'Piano','forest-music'],[93,51,'Easel','paint'],
    [8,75,'Mailbox','mail'],[26,79,'Toy box','home'],[79,82,'My collection','collection']]
  const regions=[
    [17,14,'Cloud Kingdom','flight'],[50,15,'Snow Village','snowpost'],[82,15,'Dino Island','island'],
    [13,41,'Wishing Tree','wishes'],[49,39,'Treehouse','treehouse'],[85,42,'Artist’s Cottage','paint'],
    [17,78,'Musical Forest','forest-music'],[47,81,'Fox Hollow','mail'],[83,76,'Storyboat','author']]
  const gallery=['bluebird','pizza','puppy','rainbow','branch','heart','restored-december-hand']
  const ornaments=['🧸','🦕','🪴','🎄','🌻','🎁','🕯️','🐇','🍄','🌈','🪑','🛋️']
  function recall(key){
    try{return JSON.parse(storage.get(key))}catch{return null}
  }
  const decor=recall('treeDecor')||{}
  let picture=gallery.includes(decor.picture)?decor.picture:gallery[0]
  let lights=decor.lights!==false
  let objects=Array.isArray(decor.objects)?decor.objects.filter(o=>o&&Number.isFinite(o.x)&&Number.isFinite(o.y)&&typeof o.icon==='string').slice(0,18):[]
  function visit(dest){
    if(dest==='gallery')location.href='gallery.html'
    else if(dest==='mail')mail()
    else if(dest==='shelf'){showShelf=true;go('author')}
    else go(dest)
  }
  function place(isRoom){
    const destinations=isRoom?roomLinks:regions
    area.innerHTML=`<div class="vista ${isRoom?'roomView':'mapView'}"></div>
      <p class="placeHelp" role="status"></p><div class="tools roomTools"></div>
      <div class="roomMenu"></div><div class="linksList"></div>`
    const view=find('.vista'),help=find('.placeHelp'),tools=find('.roomTools'),list=find('.linksList')
    help.textContent=isRoom?'Tap the globe to travel or the telescope to fly.':'Pick a glowing point to travel there.'
    destinations.forEach(([x,y,label,dest],i)=>{
      const pin=button(i+1,()=>visit(dest),view)
      pin.className='pin';pin.style.left=x+'%';pin.style.top=y+'%'
      pin.title=label;pin.setAttribute('aria-label',label)
      button((i+1)+' · '+label,()=>visit(dest),list)
    })
    if(!isRoom){
      button('All adventures',()=>go('home'),tools)
      button('Explore the lagoon',()=>go('lagoon'),tools)
      return
    }
    const frame=document.createElement('img')
    frame.alt='Charlotte’s artwork above the fireplace';frame.className='wallPicture'
    view.append(frame)
    const layer=document.createElement('div')
    layer.className='roomDecor';view.append(layer)
    let editing=false,choice=ornaments[0]
    const editor=find('.roomMenu')
    const edit=button('Decorate',()=>{editing=!editing;render()},tools)
    button('World map',()=>go('map'),tools)
    button('Make a book',()=>go('author'),tools)
    leave=hearth(view,help,tools,dragon,button)
    function save(){
      const data=JSON.stringify({picture,lights,objects})
      storage.set('treeDecor',data)
      help.textContent=storage.get('treeDecor')===data?'Saved in this browser.':'Kept for this visit. Browser storage is unavailable.'
      render()
    }
    function render(){
      frame.src='artwork/'+picture+(picture==='restored-december-hand'?'.png':'.jpg')
      view.classList.toggle('decorating',editing);view.classList.toggle('litRoom',lights)
      layer.replaceChildren()
      for(const item of objects){
        const el=document.createElement('span')
        el.textContent=item.icon;el.style.left=item.x+'%';el.style.top=item.y+'%';layer.append(el)
      }
      editor.replaceChildren();list.hidden=editing;edit.textContent=editing?'Done decorating':'Decorate'
      if(!editing)return
      const hint=document.createElement('p')
      hint.textContent='Choose a decoration, then tap the room. Tap a placed item to put it away.'
      editor.append(hint)
      const actions=document.createElement('div')
      actions.className='tools';editor.append(actions)
      button('Change painting',()=>{picture=gallery[(gallery.indexOf(picture)+1)%gallery.length];save()},actions)
      button(lights?'Dim lights':'Fairy lights',()=>{lights=!lights;save()},actions)
      button('Remove last',()=>{objects.pop();save()},actions)
      const tray=document.createElement('div')
      tray.className='tools';editor.append(tray)
      for(const icon of new Set([...ornaments,...[...earned].map(i=>prizes[i][0])])){
        const b=button(icon,()=>{choice=icon;render()},tray)
        b.setAttribute('aria-pressed',icon===choice)
      }
    }
    view.onclick=e=>{
      if(!editing)return
      const r=view.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height
      const index=objects.findLastIndex(o=>Math.hypot(o.x-x*100,(o.y-y*100)*.67)<4)
      if(index>=0)objects.splice(index,1)
      else if(objects.length===18){help.textContent='Your room is full! Put one decoration away to add another.';return}
      else objects.push({icon:choice,x:Math.min(96,Math.max(4,x*100)),y:Math.min(94,Math.max(6,y*100))})
      save()
    }
    render()
  }
  const scenes=['Treehouse','Island','Moon garden','Snow village','Rainbow sky']
  const cast=['🦊 Fox','🦕 Dino','🐰 Bunny','🐉 Dragon','🦄 Unicorn','🦉 Owl','👾 Monster','🐶 Puppy']
  const fresh=()=>({scene:0,hero:0,friend:1,text:'',marks:[]})
  function loadBook(draft){
  const book={title:typeof draft?.title==='string'?draft.title:'My Woodland Adventure',pages:[fresh()]}
  if(Array.isArray(draft?.pages)&&draft.pages.length){
    book.pages=draft.pages.slice(0,12).map(p=>({
      scene:Number.isInteger(p?.scene)&&scenes[p.scene]?p.scene:0,
      hero:Number.isInteger(p?.hero)&&cast[p.hero]?p.hero:0,
      friend:Number.isInteger(p?.friend)&&cast[p.friend]?p.friend:1,
      text:typeof p?.text==='string'?p.text.slice(0,500):'',
      marks:Array.isArray(p?.marks)?p.marks.filter(m=>Array.isArray(m)&&m.length<=400&&m.every(n=>Number.isFinite(n))).slice(0,150):[]
    }))
  }
  return book
  }
  const key=i=>i?'storybook.'+i:'storyDraft'
  const books=[loadBook(recall(key(0)))],versions=[storage.get(key(0))]
  function discover(){
    while(storage.get(key(books.length))){
      const id=key(books.length)
      versions.push(storage.get(id))
      books.push(loadBook(recall(id)))
    }
  }
  discover()
  let active=0,book=books[0],current=0
  const unsaved=new Set()
  function shelf(){
    discover()
    find('#place').textContent='Charlotte’s Bookshelf'
    area.innerHTML='<div class="tools shelfActions"></div><p class="shelfNote"></p><div class="myBooks"></div>'
    const actions=find('.shelfActions'),grid=find('.myBooks')
    find('.shelfNote').textContent=unsaved.size?'Some changes are only here for this visit. Download your books to keep them.':'Books stay in this browser. Download a copy to keep it.'
    function openBook(i,reading){
      active=i;book=books[i];current=0;author(reading)
      find('#place').focus({preventScroll:true})
    }
    button('+ New story',()=>{
      discover()
      const next=loadBook(null)
      next.title='My new story '+(books.length+1)
      books.push(next);versions.push(storage.get(key(books.length-1)))
      openBook(books.length-1,false);persist()
    },actions)
    button('Story library',()=>go('library'),actions)
    button('Treehouse',()=>go('treehouse'),actions)
    books.forEach((b,i)=>{
      const card=document.createElement('article'),name=document.createElement('strong')
      name.textContent=b.title||'Untitled adventure'
      const cover=button('',()=>openBook(i,true),card)
      cover.append(illustration(b.pages[0]),name)
      const controls=document.createElement('div')
      controls.className='tools'
      button('Read',()=>openBook(i,true),controls)
      button('Edit',()=>openBook(i,false),controls)
      card.append(controls);grid.append(card)
    })
  }
  function persist(){
    const raw=JSON.stringify(book),id=key(active)
    if(storage.get(id)!==versions[active]){
      unsaved.add(active)
      find('.saveState').textContent='This book changed in another tab. Download your version before refreshing.'
      return
    }
    storage.set(id,raw)
    const ok=storage.get(id)===raw
    if(ok)versions[active]=raw
    if(ok)unsaved.delete(active);else unsaved.add(active)
    find('.saveState').textContent=ok?'Saved on your bookshelf in this browser.':'Only saved for this visit. Download a copy to keep it.'
  }
  function illustration(p){
    const colors=[['#e4a566','#ffdca1','#98563d'],['#86dbff','#fffab3','#4aadab'],['#262655','#b681ca','#244b5b'],['#52709a','#fed9c9','#fff8ee'],['#9edbfc','#ffdded','#af9ce4']][p.scene]
    const pattern=['🌳 🏡 🌲','🌴 🌋 🌴','✨ 🌙 ✨','🎄 🏠 ⛄','☁️ 🌈 ☁️'][p.scene]
    const svg=document.createElementNS('http://www.w3.org/2000/svg','svg')
    svg.setAttribute('viewBox','0 0 600 310')
    svg.setAttribute('aria-label',scenes[p.scene]+' with '+cast[p.hero]+' and '+cast[p.friend])
    svg.innerHTML=`<rect width="600" height="310" fill="${colors[0]}"/><circle cx="310" cy="254" r="226" fill="${colors[1]}" opacity=".48"/><text x="300" y="126" font-size="96" text-anchor="middle">${pattern}</text><path d="M0 154Q150 120 300 162T600 150V310H0Z" fill="${colors[2]}"/><g text-anchor="middle"><text x="193" y="249" font-size="110">${cast[p.hero].split(' ')[0]}</text><text x="403" y="249" font-size="110">${cast[p.friend].split(' ')[0]}</text></g>`
    for(const line of p.marks)stroke(svg,line)
    return svg
  }
  function stroke(svg,line){
    const poly=document.createElementNS(svg.namespaceURI,'polyline')
    for(const [k,v] of Object.entries({stroke:'#74346b','stroke-width':5,'stroke-linecap':'round','stroke-linejoin':'round',fill:'none',points:line.join(' ')}))poly.setAttribute(k,v)
    svg.append(poly);return poly
  }
  function exportBook(){
    const out=document.implementation.createHTMLDocument(book.title)
    const charset=out.createElement('meta'),viewport=out.createElement('meta')
    charset.setAttribute('charset','utf-8')
    viewport.name='viewport';viewport.content='width=device-width,initial-scale=1'
    out.head.prepend(charset,viewport)
    const css=out.createElement('style')
    css.textContent='body{background:#fff6df;color:#43292b;text-align:center;font:1.4rem/1.5 Georgia}article{max-width:720px;margin:2em auto;break-after:page}svg{width:100%;border-radius:20px}p{white-space:pre-wrap;overflow-wrap:anywhere}article:last-child{break-after:auto}'
    out.head.append(css)
    const title=out.createElement('h1');title.textContent=book.title;out.body.append(title)
    book.pages.forEach((p,i)=>{
      const page=out.createElement('article'),words=out.createElement('p')
      words.textContent=p.text;page.append(illustration(p),words,String(i+1));out.body.append(page)
    })
    const url=URL.createObjectURL(new Blob(['<!doctype html>',out.documentElement.outerHTML],{type:'text/html'}))
    const link=document.createElement('a');link.href=url;link.download='My-woodland-book.html';link.click()
    setTimeout(()=>URL.revokeObjectURL(url),30000)
  }
  function author(read=false){
    if(showShelf){showShelf=false;shelf();return}
    find('#place').textContent=read?'Story time':'Make a Storybook'
    const p=book.pages[current]
    area.innerHTML='<div class="bookDesk"><div class="pageTitle"></div><div class="tools bookSelect"></div><div class="bookArt"></div><div class="bookWords"></div><div class="tools pageTools"></div></div><p class="saveState" role="status"></p><div class="tools bookTools"></div>'
    const nav=find('.pageTools'),tools=find('.bookTools'),state=find('.saveState')
    state.textContent=unsaved.has(active)?'Only here for this visit. Download a copy to keep it.':'Books stay in this browser. Download a copy to keep it.'
    const save=persist
    button('📚 My bookshelf',()=>visit('shelf'),find('.bookDesk'))
    function showArt(){
      const svg=illustration(p)
      find('.bookArt').replaceChildren(svg)
      if(read)return
      let line,poly
      svg.onpointerdown=e=>{
        if(!e.isPrimary||p.marks.length>=150)return
        svg.setPointerCapture(e.pointerId);line=[];p.marks.push(line);poly=stroke(svg,line);svg.onpointermove(e)
      }
      svg.onpointermove=e=>{
        if(!line||!e.isPrimary||line.length>=400)return
        const r=svg.getBoundingClientRect()
        line.push(Math.round(600*(e.clientX-r.left)/r.width),Math.round(310*(e.clientY-r.top)/r.height))
        poly.setAttribute('points',line.join(' '))
      }
      svg.onpointerup=svg.onpointercancel=svg.onlostpointercapture=()=>{if(line){line=null;save()}}
    }
    showArt()
    if(read){
      find('.pageTitle').textContent=book.title;find('.bookWords').textContent=p.text
    }else{
      const title=document.createElement('input')
      title.value=book.title;title.maxLength=60;title.setAttribute('aria-label','Book title')
      title.oninput=()=>{book.title=title.value;save()};find('.pageTitle').append(title)
      for(const [k,items] of [['scene',scenes],['hero',cast],['friend',cast]]){
        const s=document.createElement('select');s.setAttribute('aria-label',k)
        items.forEach((name,i)=>s.add(new Option(name,i)));s.selectedIndex=p[k]
        s.onchange=()=>{p[k]=s.selectedIndex;showArt();save()};find('.bookSelect').append(s)
      }
      const text=document.createElement('textarea');text.rows=3;text.maxLength=500;text.placeholder='Write your story here. Draw on the picture above!';text.value=p.text
      text.setAttribute('aria-label','Story and dialogue')
      text.oninput=()=>{p.text=text.value;save()};find('.bookWords').append(text)
      button('Undo line',()=>{p.marks.pop();showArt();save()},tools)
      if(book.pages.length<12)button('+ Page',()=>{book.pages.splice(++current,0,fresh());author();saveDraft()},tools)
      if(book.pages.length>1)button('Remove page',()=>{
        if(confirm('Remove this page from your draft?')){book.pages.splice(current,1);current=Math.min(current,book.pages.length-1);author();saveDraft()}
      },tools)
    }
    function saveDraft(){persist()}
    button('←',()=>{current--;author(read)},nav).disabled=current===0
    nav.append('Page '+(current+1)+' of '+book.pages.length)
    button('→',()=>{current++;author(read)},nav).disabled=current===book.pages.length-1
    button(read?'Edit':'Read my book',()=>{if(!read)current=0;author(!read)},tools)
    button('Download book',exportBook,tools)
  }
  return {room:()=>place(true),map:()=>place(false),author,shelf:()=>visit('shelf'),leave:()=>{leave();leave=()=>{}}}
}
