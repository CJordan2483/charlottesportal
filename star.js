// Each choice points to a page ID. No personal data or decisions leave the browser.
const starBook = {
  start: {
    scene:0, title:'The Mystery of the Missing Star',
    text:`Dino stood on tiptoe. Fox balanced on his horns. Together they set the last golden star on their Christmas tree.

“Perfect,” said Fox.

WHOOSH! The star shot off into the snow. A tiny voice called, “I can’t find my way!”

Dino looked at the empty branch. “Charlotte, which way did it go?”`,
    choices:[['Follow the golden pawprints','forest'],['Listen at the snow cave','cave'],['Jump through the blue portal','portal']]
  },
  forest: {
    scene:1, title:'A trail with too many toes',
    text:`Every golden pawprint had twelve toes. Fox counted twice.

Then three tiny fox cubs popped out of one enormous mitten. They’d been hopping along inside it, chasing the star.

“Something bright fell in the pines!” they squeaked. Overhead, Owl shook a shower of glitter from her wings.`,
    choices:[['Ride in the mitten with the cubs','mitten'],['Ask Owl what she saw','owl']]
  },
  mitten: {
    scene:1, title:'The mitten express',
    text:`Dino gave the mitten a push. Down the hill they flew, right into a little tree covered with paper stars. One real star was hiding among them.

“I saw so many trees,” it whispered. “I forgot which one was mine.”

The smallest cub held out a pair of scissors. “Can we come too?”`,
    choices:[['Make a trail of paper stars','party'],['Carry their little tree home','little']]
  },
  owl: {
    scene:1, title:'Owl’s shiny collection',
    text:`Owl opened her nest. Inside sat a silver spoon, a shiny button and a rather embarrassed star.

“I came down to see my reflection in the spoon,” said the star. “Then the snow covered the path.”

Fox had an idea. “Our tree knows our voices!”`,
    choices:[['Call out with a mighty ROAR','roar'],['Whisper a Christmas wish','whisper']]
  },
  cave: {
    scene:2, title:'A very small thunderstorm',
    text:`A rumble rolled through the cave. A puff of purple smoke escaped a snowdrift.

“Sorry,” said a little dragon. “My tummy growls when I’m nervous. I was following a star to my very first Christmas.”

Something blinked beneath her wing. High above, a second light blinked back.`,
    choices:[['Offer the dragon a biscuit','biscuit'],['Climb up to the second light','ice']]
  },
  biscuit: {
    scene:2, title:'One biscuit, three friends',
    text:`The dragon toasted the biscuit with a tiny sneeze. Under her wing, the Christmas star warmed its chilly points.

“I flew down to guide her,” it said. “Now we’re both lost.”

Dino unrolled a very long scarf. “Nobody gets left behind.”`,
    choices:[['Tie everyone together for the walk','dragon'],['Fly home on the dragon’s back','flight']]
  },
  ice: {
    scene:2, title:'The upside-down sky',
    text:`Fox climbed a staircase of ice. The light above was a reflection of their star, tucked safely under the dragon’s wing below.

“Charlotte!” called Fox. “This whole cave is a mirror. We could send a signal all the way home!”

Dino polished the ice with his bottom.`,
    choices:[['Bounce the light into the sky','lights'],['Slide down the rainbow of ice','slide']]
  },
  portal: {
    scene:3, title:'Christmas, a million years ago',
    text:`They landed on a woolly mammoth wearing seventeen strings of lights.

“Did a star fly past?” asked Fox.

“Straight into Cookie Mountain,” said the mammoth. “I’d take you there, but my feet are tangled.”

Dino already had a mouthful of mountain.`,
    choices:[['Untangle the mammoth’s lights','mammoth'],['Dig a tunnel through the cookies','cookie']]
  },
  mammoth: {
    scene:3, title:'A very woolly rescue',
    text:`Dino followed the wire from the mammoth’s left foot to her right ear. Fox undid the very last knot. The lights flickered on.

There, on the summit, their star blinked a reply. It had mistaken the snowy mountain for the tip of their tree!`,
    choices:[['Invite the whole herd to a party','herd'],['Make a bridge of lights','bridge']]
  },
  cookie: {
    scene:3, title:'The tunnel of crumbs',
    text:`“You ate the front door,” said Fox.

“I was checking if it was real.”

Deep inside the mountain, the star was stuck in a puddle of frosting. Dino licked it free. The mountain began to wobble.`,
    choices:[['Surf downhill on a gingerbread roof','surf'],['Ask Dino to eat an escape hatch','chomp']]
  },
  secret: {
    scene:4, title:'The door nobody drew',
    text:`The Friendship Key turned in a tiny door beneath the tree. Inside was a room full of drawings. Every picture showed the same two friends, except for one.

On a blank sheet sat their star. “I wanted to draw my way home. But I’ve only got points, and no paws.”

Fox held out a pencil. “Charlotte, what shall we draw?”`,
    choices:[['Draw a door with a heart for a handle','heart'],['Draw a map in pawprints','map']]
  },
  little:{scene:5,title:'Two trees and a ladder',text:`The little tree fit perfectly between Dino’s horns. The cubs rode home in its branches.

They built a ladder from the little tree to the big one. Now the star walks down every night to tell the cubs a bedtime story.`},
  party:{scene:5,title:'The Woodland Christmas',text:`The cubs cut paper stars all the way up the hill. Their little tree stood beside the big one, and the golden star lit both.

That night the mitten hung by the fire. In the morning it held three very small presents and one enormous sock for Dino.`},
  roar:{scene:5,title:'The Christmas Star',text:`“ROOOOAR!” The bells on their tree jingled in reply. The star followed the sound right back to its branch.

For the rest of Christmas, every time Dino hiccupped, the tree went ding.`},
  whisper:{scene:5,title:'A wish with wings',text:`“I wish we were all home,” whispered Fox. Owl carried the wish from branch to branch until their tree whispered back.

The star settled on top. Just below it hung Owl’s silver spoon, with room in its reflection for everyone.`},
  dragon:{scene:2,title:'A new friend',text:`Three friends and one star followed the scarf’s loose end right to the front door. Fox had caught it on the latch when they left!

The dragon lit every candle with one sneeze. “Is Christmas always this warm?” she asked. Dino scooted closer. “It is now.”`},
  flight:{scene:5,title:'The first Christmas flight',text:`From the dragon’s back, their tree was easy to spot. It was the only one with a Dino-shaped hole in the snow beside it.

The star jumped onto its branch. The dragon made one more trip around the moon, just because she could.`},
  lights:{scene:5,title:'The Northern Lights',text:`The beam struck the clouds and spilled into ribbons of green and violet. One ribbon led straight home.

Back on the tree, the star gave a wink. The whole sky winked back.`},
  slide:{scene:2,title:'The world’s longest slide',text:`The slide twisted out of the cave, around the moonlit pond and straight into their garden. The star landed on the tree. Fox landed in a snowbank.

Dino landed in the kitchen. “I meant to do that,” he said, opening the biscuit tin.`},
  herd:{scene:3,title:'A prehistoric Christmas',text:`The mammoths lifted the star onto the tallest pine with their trunks. Everyone danced until the snow bounced off the branches.

When the two friends went home, they brought the star and a new tradition. Every Christmas starts with a very loud trumpet.`},
  bridge:{scene:5,title:'A bridge between Christmases',text:`They stretched the fairy lights through the portal, and the star slid home along the wire.

Now whenever the mammoth misses her friends, she taps the lights twice. Two little flashes always come back.`},
  surf:{scene:3,title:'The gingerbread express',text:`They sailed through the portal on a gingerbread roof. The star leapt onto the tree just before the roof landed in a snowdrift.

Fox made a sign for the sled. “Seats two. Serves twelve.”`},
  chomp:{scene:3,title:'The Cookie Catastrophe',text:`CHOMP. A round hole opened onto their living room. The star zipped home. Dino squeezed through with half a mountain stuck to his tail.

“Did you save me a piece?” asked Fox.

Dino turned around. “I saved you the upstairs.”`},
  heart:{scene:4,title:'The secret handshake',text:`The door swung open. On the other side stood their Christmas tree. Fox and Dino touched noses and the star floated home.

A little heart appeared in the wood. If you ever see that door again, you know the password. Boop!`},
  map:{scene:5,title:'Three sets of tracks',text:`Fox drew little paws. Dino drew giant stomps. The star dipped each point in gold and added a trail of its own.

The map unfolded into a snowy path. It led home, where a fresh page waited for Charlotte’s next adventure.`}
}

function routes(id, unlocked){
  const choices = starBook[id].choices || []
  return id==='start' && unlocked ? [...choices,['🗝️ Unlock the tiny door','secret']] : choices
}
function readBookmark(raw){
  let path
  try { path=JSON.parse(raw) } catch {}
  if(!Array.isArray(path) || path[0]!=='start' || path.length>4) return ['start']
  for(let i=1;i<path.length;i++){
    if(!routes(path[i-1],true).some(([,next])=>next===path[i])) return ['start']
  }
  return path
}

const illustrations=[
  'The star flies away from the Christmas tree.',
  'The friends follow golden tracks into the forest.',
  'A little snow dragon waits in the ice cave.',
  'Fox and Dino ride a woolly mammoth near Cookie Mountain.',
  'A golden key opens a little door in a tree.',
  'The friends sit beneath the northern lights.'
]
let trail=readBookmark(storage.get('star-trail'))
function updateCover(){
  const page=starBook[trail.at(-1)]
  $('#read-star').textContent=trail.length===1?'Open the storybook':page.choices?'Keep reading':'Revisit the ending'
  $('#bookmark').textContent=trail.length===1?'':'Bookmark · '+page.title
}
function turnPage(path){
  trail=path
  storage.set('star-trail',JSON.stringify(path))
  updateCover()
  const id=path.at(-1)
  const page=starBook[id]
  const options=routes(id,!friendshipKey.hidden)
  show(page.title,'<article class="page"><div class="picture" role="img"></div><div class="prose"></div><div class="paths"></div><div class="page-nav"></div></article>')
  const picture=$('.page .picture')
  picture.style.backgroundPosition=(page.scene%2*100)+'% '+Math.floor(page.scene/2)*50+'%'
  picture.setAttribute('aria-label',illustrations[page.scene])
  $('.prose').textContent=page.text
  for(const [label,next] of options){
    action(label,()=>turnPage([...path,next]),$('.paths'))
  }
  if(!options.length){
    const end=document.createElement('strong')
    end.textContent='✦ The End ✦'
    $('.paths').append(end)
  }
  const nav=$('.page-nav')
  if(path.length>1){
    action('← Go back',()=>turnPage(path.slice(0,-1)),nav)
    action('Start over',()=>turnPage(['start']),nav)
  }else if(friendshipKey.hidden){
    action('Hint for a secret path',()=>{
      modal.close()
      $('.pet').focus()
      hello.textContent='Tap Fox and Dino, one after the other. Then open the golden key!'
    },nav)
  }
  action('Close book',()=>modal.close(),nav)
  const heading=$('#heading')
  heading.tabIndex=-1
  heading.focus({preventScroll:true})
  modal.scrollTop=0
}
updateCover()
$('#read-star').onclick=()=>turnPage(trail)
const keyIntro=friendshipKey.onclick
friendshipKey.onclick=()=>{
  keyIntro()
  action('Open the secret story path',()=>turnPage(['start','secret']))
}
