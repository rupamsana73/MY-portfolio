(()=>{
const canvas=$('canvas'),ctx=canvas.getContext('2d'),overlay=$('.overlay'),start=$('#start'),pause=$('#pause');
const rect=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(Math.round(x),Math.round(y),w,h)};
let seed=333;
const random=()=> (seed=seed*16807%2147483647)/2147483647;
const stars=Array.from({length:85},()=>[random()*320,random()*100,random()*7]);
const layers=[0,1,2].map(n=>{
 const buildings=[];
 for(let x=0;x<360;){
 const w=11+Math.floor(random()*22),y=86+n*19+Math.floor(random()*39)-(random()<.18?36:0),windows=[];
 for(let a=3;a<w-3;a+=4)for(let b=5;b<174-y;b+=6)if(random()<.38) windows.push([a,b,random()<.45]);
 buildings.push({x,y,w,windows,spire:random()<.4});x+=w+1
 }
 return buildings
});
let state='ready',time=0,distance,y,v,score,best=0,spikes,coins,sparks,last=0,frame;
try{best=Number(localStorage.byteBest)||0}catch{}
function hud(){
 $('#points').textContent='SCORE '+String(score).padStart(4,'0');
 $('#best').textContent='BEST '+String(best).padStart(4,'0')
}
function reset(){
 distance=y=v=score=0;spikes=[260,464];coins=[116,140,164,246,266,286];sparks=[];hud()
}
function draw(){
 const g=ctx.createLinearGradient(0,0,0,174);
 ['#161339','#382579','#8542cc','#f982bf','#ffba98'].forEach((c,i)=>g.addColorStop(i/4,c));
 ctx.fillStyle=g;ctx.fillRect(0,0,320,202);
 for(const [x,b,k] of stars){
 rect(x,b,1,1,Math.sin(time*2+k)>.1?'#fffaff':'#bc99f5');
 if(k<.48){rect(x-1,b,3,1,'#eacaff');rect(x,b-2,1,5,'#eacaff')}
 }
 for(let i=-22;i<=22;i++){
 const r=Math.round(Math.sqrt(484-i*i)),cut=Math.abs(i+7)<=19?Math.round(Math.sqrt(361-(i+7)**2)):0;
 rect(250-r,51+i,cut?Math.max(0,r+9-cut):2*r,1,'#fff2ca')
 }
 for(let i=0;i<14;i++){
 const x=((i*87-time*2)%390+390)%390-60,b=68+(i*17)%45;
 rect(x,b,45,2,'#ffb1ec55');rect(x+11,b-2,18,2,'#ffb1ec55');rect(x+28,b+4,28,1,'#ffb1ec66')
 }
 layers.forEach((buildings,n)=>{
 const color=['#643ca3','#392471','#191638'][n];
 for(const b of buildings){
 const x=Math.round((b.x-distance*[.055,.15,.32][n]+36)%360+360)%360-36;
 if(x>320)continue;
 rect(x,b.y,b.w,180-b.y,color);rect(x,b.y,b.w,1,'#ca88fe88');
 if(b.spire){rect(x+3,b.y-6,7,6,color);rect(x+6,b.y-19,1,14,color);rect(x+6,b.y-20,1,2,'#ff81b6')}
 for(const [a,h,lit] of b.windows)rect(x+a,b.y+h,2,3,lit?['#ad72e4','#d584fd','#7662db'][n]:['#845acf','#6951b6','#fc8ecc'][n])
 }
 });
 rect(0,174,320,28,'#100f2a');rect(0,174,320,2,'#8efaff');rect(0,176,320,3,'#5350bb');
 for(let x=-distance%24;x<320;x+=24){rect(x,179,22,5,'#322862');rect(x+3,187,10,2,'#282152');rect(x+13,195,8,2,'#221b49')}
 for(const x of spikes)for(const off of [0,10])for(let i=0;i<13;i++){
 rect(x+off+5-Math.floor(i/2),161+i,Math.floor(i/2)*2+1,1,'#ff487c');rect(x+off+5-Math.floor(i/2),161+i,2,1,'#ffcfeb')
 }
 for(const x of coins){
 const b=132+Math.sin(time*3+x*.07)*2;
 rect(x-4,b-5,8,11,'#e67b21');rect(x-5,b-3,10,7,'#ffc030');rect(x-3,b-5,6,9,'#ffe65a');rect(x-2,b-4,2,5,'#fffbdc');rect(x+1,b-2,1,5,'#f69e26')
 }
 for(const s of sparks)rect(s.x,s.y,2,2,'#fff090');
 const b=174-Math.round(y),step=y>0?3:Math.sin(time*13)>0?0:3;
 rect(32,172,29,2,'#09091d');
 // Pixel robot with a trailing scarf
 rect(22,b-16,17,4,'#ff5786');rect(17,b-16-step,8,4,'#ff5786');
 rect(36,b-12,14,9,'#9584ff');rect(41,b-11,9,6,'#faf6ff');
 rect(34,b-5-step,7,5,'#dfd6ff');rect(46,b-8+step,7,5,'#fff');
 rect(42,b-32,2,6,'#c6acff');rect(41,b-33,4,3,'#66ffff');
 rect(33,b-26,22,13,'#bfaeff');rect(35,b-28,18,15,'#fffaff');
 rect(38,b-25,18,10,'#201c48');rect(42,b-23,3,5,'#53fbff');rect(51,b-23,3,5,'#53fbff');rect(31,b-22,4,6,'#8471e6');
}
function mode(next){
 state=next;overlay.hidden=next==='running';pause.hidden=next!=='running';
 $('#message').textContent=next==='over'?'Game over · '+score:next==='paused'?'Paused':'';
 start.innerHTML=icon('play')+({ready:'Play game',paused:'Resume',over:'Play again'}[next]||'Play game');
}
function update(dt){
 const dx=dt*Math.min(170,93+distance/135);
 distance+=dx;v-=560*dt;y=Math.max(0,y+v*dt);if(!y)v=0;
 spikes=spikes.map(x=>x-dx);coins=coins.map(x=>x-dx).filter(x=>x>-6);
 for(const s of sparks){s.x+=s.v*dt;s.y-=dt*46;s.life-=dt}
 sparks=sparks.filter(s=>s.life>0);
 if(spikes[0]<-24){
 spikes.shift();const x=spikes[0]+155+Math.random()*62;spikes.push(x);coins.push(x-14,x+6,x+26)
 }
 coins=coins.filter(x=>{
 if(x>29&&x<59&&y>11&&y<48){
 score+=10;for(let i=-2;i<=2;i++)sparks.push({x,y:132,v:i*22,life:.28});return false
 }return true
 });
 if(spikes.some(x=>x<51&&x+20>37)){
 if(y<11)mode('over')
 }
 score+=Math.floor(distance/10)-Math.floor((distance-dx)/10);
 if(score>best)best=score;
 hud();
 if(state==='over'){mode('over');save();document.dispatchEvent(new CustomEvent('finish-run',{detail:score}))}
}
function save(){try{localStorage.byteBest=best}catch{}}
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let visible=true;
function loop(now){
 frame=0;
 if(document.documentElement.classList.contains('recruit')||!visible||$('#game').hidden||document.hidden)return;
 const dt=Math.min(.04,(now-last)/1000);last=now;
 if(state==='running'||state==='ready'&&!reduced.matches){
 time+=dt;if(state==='running')update(dt);draw();frame=requestAnimationFrame(loop)
 }else draw()
}
function wake(){if(!frame){last=performance.now();frame=requestAnimationFrame(loop)}}
function begin(){if(state!=='paused')reset();mode('running');wake()}
function stop(){if(state==='running'){mode('paused');save()}}
function jump(){if(state==='running'&&!y)v=232}
start.onclick=begin;pause.onclick=stop;canvas.onpointerdown=jump;
document.addEventListener('keydown',e=>{
 if(state!=='running')return;
 if(e.key==='Escape'){stop();return}
 if(e.code==='Space'||e.code==='ArrowUp'){e.preventDefault();if(!e.repeat)jump()}
});
function switchTab(source){
 stop();$('.editor').hidden=!source;$('#game').hidden=source;
 $('#source').setAttribute('aria-pressed',source);$('#arcade').setAttribute('aria-pressed',!source);wake()
}
$('#source').onclick=()=>switchTab(true);$('#arcade').onclick=()=>switchTab(false);
document.addEventListener('visibilitychange',()=>document.hidden?stop():wake());
window.addEventListener('blur',stop);
document.addEventListener('pointerdown',e=>{if(!e.target.closest('.console'))stop()});
document.addEventListener('focusin',e=>{if(!e.target.closest('.console'))stop()});
new IntersectionObserver(([entry])=>{visible=entry.intersectionRatio>=.5;if(visible)wake();else stop()},{threshold:.5}).observe($('.console'));
reset();draw();wake()
})();
