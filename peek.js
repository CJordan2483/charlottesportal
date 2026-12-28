(() => {
  const drawings = [["pic-pizza","artwork/pizza.jpg","Pizza Pizza!"],["pic-puppy","artwork/puppy.jpg","One Ear Up"],["pic-bluebird","artwork/bluebird.jpg","Bluebird"],["pic-snacks","artwork/snacks.jpg","The Snack Club"],["pic-rainbow","artwork/rainbow.jpg","Rainbow Wishes"],["pic-safari","artwork/safari.jpg","Safari Friends"],["pic-heart","artwork/heart.jpg","Two Halves"],["pic-branch","artwork/branch.jpg","The Red Visitor"],["pic-balloon","artwork/balloon.jpg","A Floating Heart"],["monsters","artwork/folded.jpg","Monster Friends"],["pic-warriors","artwork/warriors.jpg","Three Warriors"],["pic-pool","artwork/pool.jpg","At the Pool"]]
  const illustrations = [["illustration-0","images/mainlogo.png","Our First Welcome"],["illustration-1","images/cp2.png","Forest Gate"],["illustration-2","images/HerDrawing1.png","Love You Daddy!"],["illustration-3","images/HerDrawing2.png","Pizza Pizza!"],["illustration-4","images/HernMe.png","Charcoal"]]
  const shelf = document.querySelector('.picks')
  let last = []
  try {last = JSON.parse(sessionStorage.getItem('foxPicks')) || []} catch {}
  function shuffle(items){
    const result = items.slice()
    for(let i=result.length-1;i>0;i--){
      const j=Math.floor(Math.random()*(i+1))
      ;[result[i],result[j]]=[result[j],result[i]]
    }
    return result
  }
  function render(){
    const fresh = list => shuffle(list.filter(([id])=>!last.includes(id)))
    const print = fresh(illustrations)[0]
    const originals = fresh(drawings).filter(item=>item[2]!==print[2]).slice(0,3)
    const chosen = shuffle([...originals,print])
    last=chosen.map(item=>item[0])
    try {sessionStorage.setItem('foxPicks',JSON.stringify(last))} catch {}
    shelf.replaceChildren()
    for(const [id,path,title] of chosen){
      const link=document.createElement('a')
      link.href='gallery.html#'+id
      const image=document.createElement('img')
      image.src=path
      image.alt=''
      const kind=document.createElement('small')
      kind.textContent=id.startsWith('illustration-')?'Illustration':id==='monsters'?'Fold-out':'Original'
      const label=document.createElement('strong')
      label.textContent=title
      link.append(image,kind,label)
      shelf.append(link)
    }
  }
  document.querySelector('#shuffle').onclick=render
  render()
})()
