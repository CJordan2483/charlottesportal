(() => {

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
    const chosen = shuffle(illustrations).sort((a,b)=>Number(last.includes(a[0]))-Number(last.includes(b[0]))).slice(0,4)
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
      kind.textContent='Illustration'
      const label=document.createElement('strong')
      label.textContent=title
      link.append(image,kind,label)
      shelf.append(link)
    }
  }
  document.querySelector('#shuffle').onclick=render
  render()
})()
