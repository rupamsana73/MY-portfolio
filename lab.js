(()=>{
const root=document.documentElement, reduced=matchMedia('(prefers-reduced-motion: reduce)');
const saved=(key,initial)=>{try{return localStorage[key]||initial}catch{return initial}};
const save=(key,value)=>{try{localStorage[key]=value}catch{}};
const recruiter=()=>root.classList.contains('recruit');
$('#theme').insertAdjacentHTML('beforebegin','<button id="mode" class="btn"></button>');
$('.hero').insertAdjacentHTML('beforeend',`<aside id="summary"><strong>Professional overview</strong>
<p>${esc(p.about[1])}</p>${tags(p.stack)}
<h3>${esc(exp.role)}</h3><small>${esc(exp.date)}</small><p>${esc(exp.description)}</p>
<a href="#projects">Explore case studies</a></aside>`);
$('.hero').insertAdjacentHTML('afterend',`
<section id="lab" class="wide">
<div class="labTitle"><h2>${icon('code')}Developer lab</h2><button id="xp" aria-haspopup="dialog"></button></div>
<div class="labgrid">
<div class="shell">
<div class="tools"><span class="dots"></span>Terminal<button id="wipe">Clear</button></div>
<div id="output" role="log" aria-label="Command history"></div>
<form id="cmd"><label for="line">rupam ~ $</label><input id="line" autocapitalize="off" spellcheck="false" autocomplete="off" placeholder="Type help" maxlength="90"><button>Run</button></form>
<div id="quick"></div></div>
<div id="sphere"><div class="tools">Tech globe<button id="spin"></button></div>
<canvas width="480" height="290" aria-label="Rotating skill globe. Drag to rotate or use arrow keys." tabindex="0"></canvas>
<div class="caption">Drag to rotate · Use arrow keys</div></div>
</div></section>`);
document.body.insertAdjacentHTML('beforeend',`
<canvas id="dust" aria-hidden="true"></canvas>
<dialog id="awards" aria-labelledby="awardTitle"><button aria-label="Close achievements">${icon('close')}</button><h2 id="awardTitle">Achievements</h2><div></div><small>Progress stays in this browser.</small></dialog>
<div id="toast" role="status"></div>`);
const quests={quiz:'Complete the quiz',typing:'Finish the typing test',match:'Match all pairs',secret:'Find the hidden console',terminal:'Run a terminal command',globe:'Rotate the globe',case:'Open a case study',game:'Play Byte Runner',ask:'Ask Byte a question',profile:'Run profile.py',stats:'Explore coding activity'};
const earned=new Set(saved('rsXP','').split(',').filter(k=>Object.hasOwn(quests,k)));
let toastTimer;
function renderXP(){
 $('#xp').textContent='✦ '+earned.size*25+' XP · '+earned.size+'/'+Object.keys(quests).length;
 $('#awards div').innerHTML=Object.entries(quests).map(([key,v])=>`<p><span class="medal">${earned.has(key)?'✦':'○'}</span> ${v} <small>25 XP</small></p>`).join('')
}
function unlock(k){
 if(!Object.hasOwn(quests,k)||earned.has(k)||recruiter())return;
 earned.add(k);save('rsXP',[...earned].join(','));renderXP();
 $('#toast').textContent='✦ +25 XP · '+quests[k];$('#toast').classList.add('visible');
 clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('visible'),2300)
}
document.addEventListener('badge',e=>unlock(e.detail));renderXP();
$('#xp').onclick=()=>$('#awards').showModal();
$('#awards button').onclick=()=>$('#awards').close();
$('#run').addEventListener('click',()=>unlock('profile'));
$('#start').addEventListener('click',()=>unlock('game'));
$('#ask').addEventListener('submit',()=>unlock('ask'));
$('#suggestions').addEventListener('click',e=>{if(e.target.closest('button'))unlock('ask')});
document.addEventListener('activity-view',()=>unlock('stats'));
const cases=[
 ['Planning a Puja route','Visitors choosing between 50+ pandals need to compare travel time and crowds before setting out.','A Leaflet map connects each listing to routes and arrival estimates. Crowd information and recommendations help narrow the list.','A visitor can compare locations and save favourites after signing in. Admins maintain the listings.'],
 ['Separating student and tutor access','A tutoring marketplace must keep role-specific actions and uploaded documents under the right permissions.','Django 5 and Django REST Framework serve marketplace data. Role checks control access to protected files.','Automated tests check application behaviour. The API separates data access from the interface students and tutors use.'],
 ['From individual expenses to monthly trends','A long list of purchases makes it hard to see how spending changes from month to month.','Django handles creating, editing and deleting entries. Monthly summaries group those records for comparison.','Users can correct entries, review monthly spending and export their history for further analysis.']
];
document.querySelectorAll('[data-index]').forEach((b,i)=>b.addEventListener('click',()=>{
 const [name,challenge,approach,result]=cases[i],x=p.projects[i];
 $('#projectDetail div').innerHTML=`<small>Case study · ${esc(x.category)}</small><h2 id="project-title">${esc(x.title)}</h2><strong>${name}</strong>${tags(x.tags)}<h3>Challenge</h3><p>${challenge}</p><h3>Implementation</h3><p>${approach}</p><h3>Outcome</h3><p>${result}</p>${x.url?external(x.url,esc(u.live)):''}`;
 $('dialog').scrollTop=0;unlock('case')
}));
const output=$('#output'),input=$('#line'),history=[];
let pos=0;
function print(value,link,label){
 const row=document.createElement('div');row.textContent=value;
 if(link){
 const a=document.createElement('a');a.href=link;a.textContent=label;
 if(link===p.resume)a.download='';
 if(link.startsWith('https:')){a.target='_blank';a.rel='noopener noreferrer'}
 row.append(a)
 }
 output.append(row);output.scrollTop=output.scrollHeight
}
const commands={
 matrix:()=>document.dispatchEvent(new Event('secret')),
 help:()=>print(Object.keys(commands).filter(k=>k!=='matrix').join('  ')),
 about:()=>print(p.name+' · '+p.role+' · '+p.location),
 skills:()=>print(Object.values(p.skills).flat().join(' · '),'#skills','Technical skills'),
 projects:()=>{filters[0].click();print(p.projects.map(x=>x.title).join(' · '),'#projects','Browse case studies')},
 resume:()=>print('PDF ready',p.resume,'Download résumé'),
 contact:()=>print(p.email,mail,'Email Rupam'),
 github:()=>print('Public repositories',p.github,'GitHub profile'),
 leetcode:()=>print('LeetCode · @'+p.leetcode,'#activity','Solved problems'),
 stats:()=>print('GitHub & LeetCode','#activity','Coding activity'),
 game:()=>{$('#arcade').click();print('Tap Play game to begin.','#arcade','Byte Runner')},
 clear:()=>output.replaceChildren()
};
function execute(value){
 const cmd=value.trim().toLowerCase();if(!cmd)return;
 history.push(cmd);pos=history.length;print('$ '+cmd);input.value='';
 if(Object.hasOwn(commands,cmd)){commands[cmd]();unlock('terminal')}else print('Unknown command. Type help for options.');
}
print('Welcome to '+p.name+'’s terminal.');commands.help();
$('#cmd').onsubmit=e=>{e.preventDefault();execute(input.value)};
$('#wipe').onclick=commands.clear;
input.onkeydown=e=>{
 if(!['ArrowUp','ArrowDown'].includes(e.key))return;
 e.preventDefault();pos=Math.max(0,Math.min(history.length,pos+(e.key==='ArrowUp'?-1:1)));input.value=history[pos]||''
};
for(const key of ['help','skills','projects','resume','contact']){
 const b=document.createElement('button');b.textContent=key;b.onclick=()=>execute(key);$('#quick').append(b)
}
const ball=$('#sphere canvas'),ctx=ball.getContext('2d'),dust=$('#dust'),pen=dust.getContext('2d');
let yaw=.4,pitch=-.18,spin=!reduced.matches,drag=null,visible=false,dirty=true;
const names=[...new Set([...p.stack,...Object.values(p.skills).flat()])].map(n=>n.replace('Django REST Framework','DRF'));
const points=names.map((name,i)=>{
 const y=1-2*(i+.5)/names.length,r=Math.sqrt(1-y*y);
 return {name,x:r*Math.cos(2.4*i),y,z:r*Math.sin(2.4*i)}
});
function project(x,y,z){
 const a=x*Math.cos(yaw)+z*Math.sin(yaw),b=z*Math.cos(yaw)-x*Math.sin(yaw);
 return [a,y*Math.cos(pitch)-b*Math.sin(pitch),b*Math.cos(pitch)+y*Math.sin(pitch)]
}
function draw(){
 const w=ball.clientWidth,h=ball.clientHeight;if(!w||!h)return;
 const d=Math.min(2,devicePixelRatio),r=Math.min(w*.36,h*.42);
 if(ball.width!==Math.round(w*d)||ball.height!==Math.round(h*d)){ball.width=Math.round(w*d);ball.height=Math.round(h*d)}
 ctx.setTransform(d,0,0,d,0,0);ctx.clearRect(0,0,w,h);ctx.translate(w/2,h/2);
 const light=root.classList.contains('light');
 ctx.strokeStyle=light?'#5736b233':'#c49fff3d';ctx.lineWidth=.8;
 for(let j=0;j<17;j++){
 ctx.beginPath();
 for(let i=0;i<=60;i++){
 const a=i*Math.PI/30,b=j<10?j*Math.PI/10:(j-13)*.37;
 const [x,y]=j<10?project(Math.cos(a)*Math.cos(b),Math.sin(a),Math.cos(a)*Math.sin(b)):project(Math.cos(a)*Math.cos(b),Math.sin(b),Math.sin(a)*Math.cos(b));
 ctx.lineTo(x*r,y*r)
 }
 ctx.stroke()
 }
 ctx.textAlign='center';ctx.textBaseline='middle';
 const used=[];
 for(const [x,y,z,name] of points.map(o=>[...project(o.x,o.y,o.z),o.name]).sort((a,b)=>b[2]-a[2])){
 const Y=y*r;ctx.font='600 '+(13+Math.max(0,z)*5)+'px monospace';
 const half=ctx.measureText(name).width/2,X=Math.sign(x)*Math.min(Math.abs(x*r),w/2-half-6);
 if(used.some(([a,b,c])=>Math.abs(a-X)<half+c+5&&Math.abs(b-Y)<19))continue;
 used.push([X,Y,half]);ctx.globalAlpha=.71+.29*z;
 ctx.fillStyle=light?'#f6f5fc':'#121128';ctx.fillRect(X-half-3,Y-10,half*2+6,20);
 ctx.fillStyle=light?(p.stack.includes(name)?'#006c57':'#432183'):(p.stack.includes(name)?'#79ffdc':'#ede6ff');ctx.fillText(name,X,Y)
 }
 ctx.globalAlpha=1;dirty=false
}
function spinLabel(){$('#spin').textContent=spin?'Pause':'Rotate'}
spinLabel();$('#spin').onclick=()=>{spin=!spin;spinLabel()};
ball.onpointerdown=e=>{drag=[e.clientX,e.clientY];ball.setPointerCapture(e.pointerId)};
ball.onpointermove=e=>{if(!drag)return;yaw+=(e.clientX-drag[0])*.012;pitch-=(e.clientY-drag[1])*.012;drag=[e.clientX,e.clientY];dirty=true;unlock('globe')};
ball.onlostpointercapture=()=>drag=null;
ball.onkeydown=e=>{if(!e.key.startsWith('Arrow'))return;e.preventDefault();yaw+=(e.key==='ArrowRight')*.2-(e.key==='ArrowLeft')*.2;pitch+=(e.key==='ArrowUp')*.2-(e.key==='ArrowDown')*.2;dirty=true;unlock('globe')};
new IntersectionObserver(([e])=>{visible=e.isIntersecting;dirty=true}).observe(ball);
const dots=Array.from({length:65},()=>[Math.random(),Math.random(),Math.random()*7]);
let pointer=null;
window.addEventListener('pointermove',e=>pointer=[e.clientX,e.clientY]);
document.addEventListener('pointerleave',()=>pointer=null);
function resize(){dust.width=innerWidth;dust.height=innerHeight;dirty=true}
resize();addEventListener('resize',resize);
$('#theme').addEventListener('click',()=>dirty=true);
let last=0;
function animate(now){
 requestAnimationFrame(animate);
 if(now-last<32||document.body.classList.contains('opening')||recruiter())return;
 const dt=Math.min(60,now-last);last=now;
 if(visible){if(spin&&!drag){yaw+=dt*.00028;dirty=true}if(dirty)draw()}
 if(reduced.matches)return;
 pen.clearRect(0,0,dust.width,dust.height);
 pen.fillStyle=root.classList.contains('light')?'#6738b555':'#bcabff80';pen.strokeStyle='#a687ff45';
 for(const [a,b,c] of dots){
 const x=a*dust.width+14*Math.sin(now*.00035+c),y=(b*dust.height+now*.007)%dust.height;
 if(pointer&&Math.hypot(pointer[0]-x,pointer[1]-y)<132){pen.beginPath();pen.moveTo(x,y);pen.lineTo(...pointer);pen.stroke()}
 pen.beginPath();pen.arc(x,y,.6+c*.14,0,7);pen.fill()
 }
}
requestAnimationFrame(animate);
function historyReset(){const url=new URL(location.href);url.searchParams.delete('mode');url.hash='';window.history.replaceState(null,'',url)}
function mode(){
 const on=recruiter();$('#mode').textContent=on?'Developer mode':'Recruiter mode';
 $('#mode').title=on?'Show the game and interactive tools':'Show the professional overview';
 dirty=true;
}
$('#mode').onclick=()=>{root.classList.toggle('recruit');if(location.hash||location.search.includes('mode='))historyReset();save('rsMode',recruiter()?'recruit':'dev');mode();window.scrollTo({top:0,behavior:'instant'});track()};
mode()
})();
