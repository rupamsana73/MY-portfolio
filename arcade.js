(()=>{
$('#lab').insertAdjacentHTML('afterend',`<section id="games" class="wide"><div class="labTitle"><h2>${icon('play')}Arcade</h2><button id="trophies">My badges</button></div>
<div class="gamegrid"><button data-action="type">Typing sprint<small>30 seconds</small></button><button data-action="quiz">Developer quiz<small>5 questions</small></button><button data-action="pairs">Memory match<small>6 pairs</small></button><button data-action="board">Leaderboard<small>Byte Runner · Global</small></button></div>
<dialog id="playroom" aria-labelledby="gamename"><button aria-label="Close game">${icon('close')}</button><h2 id="gamename"></h2><div id="playarea"></div></dialog></section>`);
const room=$('#playroom'),area=$('#playarea');
let timer,latest=0;
const badge=detail=>document.dispatchEvent(new CustomEvent('badge',{detail}));
room.querySelector('button').onclick=()=>room.close();
room.onclose=()=>{clearInterval(timer);clearTimeout(timer);area.replaceChildren()};
$('#trophies').onclick=()=>$('#xp').click();
document.addEventListener('secret',()=>{document.body.classList.toggle('matrix');badge('secret');$('#output').append('Console theme toggled')});
document.addEventListener('finish-run',e=>{latest=e.detail;$('#postRun').hidden=false});
$('#game').insertAdjacentHTML('beforeend','<button hidden id="postRun">Share score · Global board</button>');
$('#postRun').onclick=()=>$('[data-action="board"]').click();
function finish(text,action){
 clearInterval(timer);area.innerHTML='<p>'+text+'</p><button class="btn" id="again">Play again</button>';$('#again').onclick=action
}
function type(){
 const sentence='Build small features and test each change. Read the error message carefully before you write another line of code. A good interface helps people find what they need quickly. ';
 const target=sentence.repeat(6);let started=0;
 area.innerHTML='<p>Start typing to begin. Only correct characters count.</p><p id="target"></p><textarea aria-label="Typing test" rows="3" spellcheck="false" autocomplete="off"></textarea><output>30 s</output>';
 const field=area.querySelector('textarea');
 function draw(){
 const seconds=started?(performance.now()-started)/1000:0;
 const typed=field.value,correct=[...typed].reduce((a,c,i)=>a+(c===target[i]?1:0),0);
 $('#target').innerHTML='<mark>'+esc(target.slice(Math.max(0,typed.length-16),typed.length))+'</mark>'+esc(target.slice(typed.length,typed.length+102));
 const current=area.querySelector('output');
 current.textContent=Math.max(0,Math.ceil(30-seconds))+' s · '+correct+' correct · '+(typed.length-correct)+' errors';
 if(seconds>=30){finish(Math.round(correct/2.5)+' WPM · '+Math.round(correct*100/Math.max(1,typed.length))+'% accuracy',type);if(correct)badge('typing')}
 }
 field.onpaste=field.ondrop=e=>e.preventDefault();
 field.oninput=()=>{if(!started){started=performance.now();timer=setInterval(draw,250)}draw()};draw();field.focus()
}
function quiz(){
 const list=[['What does len([0, 1, 2]) return?','3','2','0'],['Which SQL clause filters grouped results?','HAVING','ORDER BY','WHERE'],['Which Django command applies migrations?','migrate','makemigrations','check'],['Which HTTP status means Not Found?','404','201','304'],['Which data structure is FIFO?','Queue','Stack','Set']];
 let i=0,points=0;
 function next(){
 if(i===list.length){badge('quiz');finish(points+' / 5 correct',quiz);return}
 const [q,...opts]=list[i++];
 area.innerHTML='<small>'+i+'/5</small><h3>'+q+'</h3><div class="chips"></div><output></output>';
 for(const a of [...opts].sort(()=>Math.random()-.5)){
 const b=document.createElement('button');b.textContent=a;
 b.onclick=()=>{if(a===opts[0])points++;area.querySelector('.chips').replaceChildren();area.querySelector('output').textContent=(a===opts[0]?'Correct! ':'Answer · ')+opts[0];const forward=document.createElement('button');forward.textContent=i===5?'Results':'Next question';forward.className='btn';forward.onclick=next;area.append(forward);forward.focus()};
 area.querySelector('.chips').append(b)
 }
 }
 next()
}
function pairs(){
 const keys=['JS','SQL','CSS','Git','Py','API'];
 let first=null,lock=false,count=0,turn=0;
 area.innerHTML='<p>Find matching pairs.</p><div id="deck"></div><output></output>';
 [...keys,...keys].sort(()=>Math.random()-.5).forEach((value,i)=>{
 const b=document.createElement('button');b.textContent='?';b.setAttribute('aria-label','Card '+(i+1));
 b.onclick=()=>{
 if(lock||first===b||b.disabled)return;b.textContent=value;b.setAttribute('aria-label',value);
 if(!first){first=b;return}
 turn++;area.querySelector('output').textContent=turn+' moves';
 if(first.textContent===value){
 first.disabled=b.disabled=true;count++;first=null;
 if(count===6){badge('match');finish('All pairs in '+turn+' moves',pairs)}
 }else{lock=true;timer=setTimeout(()=>{first.textContent=b.textContent='?';first.setAttribute('aria-label','Hidden card');b.setAttribute('aria-label','Hidden card');first=null;lock=false},750)}
 };
 $('#deck').append(b)
 })
}
async function board(){
 area.innerHTML='<p>Top 10 · Player-submitted scores</p><ol id="scores"></ol><p id="notice" role="status"></p>'+(latest?'<form id="publishScore"><label>Public nickname<input required pattern="[a-zA-Z0-9_\\-]{2,16}" maxlength="16" placeholder="2–16 letters or digits"></label><button class="btn">Post '+latest+' points</button></form>':'<button class="btn" id="goPlay">Play Byte Runner</button>');
 const list=$('#scores'),notice=$('#notice'),post=$('#publishScore');
 async function load(data){
 notice.textContent='Loading…';
 try{
 const res=await fetch('/api/portfolio',data?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)}:{cache:'no-store'});
 const result=await res.json();if(!res.ok||!result.rows)throw Error();
 list.innerHTML=result.rows.map(x=>'<li>'+esc(x.alias)+' · '+esc(x.score)+'</li>').join('');
 notice.textContent=!result.rows.length?'Be the first to post a score.':data?'Leaderboard updated.':'';
 if(data){post.remove();latest=0;$('#postRun').hidden=true}
 }catch{notice.textContent='Leaderboard unavailable. Try again later.'}
 }
 if(post)post.onsubmit=async e=>{e.preventDefault();post.querySelector('button').disabled=true;await load({kind:'score',score:latest,alias:post.querySelector('input').value});post.querySelector('button').disabled=false};
 else $('#goPlay').onclick=()=>{room.close();$('#arcade').click();$('#game').scrollIntoView({block:'center'})};
 await load()
}
document.querySelectorAll('[data-action]').forEach(b=>b.onclick=()=>{
 $('#gamename').textContent=b.firstChild.textContent;
 room.showModal();({type,pairs,quiz,board})[b.dataset.action]()
});
})();
