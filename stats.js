(()=>{
const git=p.github.split('/').pop();
$('#projects').insertAdjacentHTML('afterend',`<section id="activity" class="wide">
<div class="labTitle"><h2>${icon('chart')}Coding activity</h2><button id="refresh">Refresh</button></div>
<div class="labgrid"><div class="stat"><h3>${icon('github')} GitHub</h3>${external(p.github,'@'+esc(git))}<div id="gh"></div><div id="contrib"></div></div>
<div class="stat"><h3>${icon('code')} LeetCode</h3><div id="lc"></div>
<form id="lookup" ${p.leetcode?'hidden':''}><label for="handle">Look up a public LeetCode profile</label><div><input id="handle" placeholder="LeetCode username" required maxlength="50" pattern="[A-Za-z0-9_\\-]+" autocomplete="off"><button class="btn">Show stats</button></div></form></div></div></section>`);
let handle=p.leetcode,attempt=0;
async function get(url){
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),8500);
 try{
 const r=await fetch(url,{signal:controller.signal,credentials:'omit',cache:'no-store'});
 if(!r.ok)throw Error();
 return await r.json()
 }finally{clearTimeout(timer)}
}
const numbers=values=>'<div class="numbers">'+Object.entries(values).map(([label,n])=>`<div><strong>${n.toLocaleString('en-IN')}</strong>${label}</div>`).join('')+'</div>';
const valid=n=>Number.isSafeInteger(n)&&n>=0;
async function github(){
 const url='https://api.github.com/users/'+encodeURIComponent(git)+'/repos?per_page=100&sort=updated&page=';
 const repos=[];
 for(let page=1;page<=20;page++){
 const rows=await get(url+page);
 if(!Array.isArray(rows)||!rows.every(x=>valid(x.stargazers_count)&&typeof x.name==='string'))throw Error();
 repos.push(...rows);if(rows.length<100)break;if(page===20)throw Error()
 }
 const totals={};
 for(const x of repos)if(x.language)totals[x.language]=(totals[x.language]||0)+1;
 const langs=Object.entries(totals).sort((a,b)=>b[1]-a[1]).slice(0,5);
 const chart=langs.length?'<h4>Primary languages by repository</h4>'+langs.map(([k,v])=>`<label class="meter">${esc(k)}<meter max="${repos.length}" value="${v}"></meter>${v}</label>`).join(''):'';
 return chart+numbers({'Public repos':repos.length,Stars:repos.reduce((s,x)=>s+x.stargazers_count,0)})+'<h4>Recently updated</h4>'+repos.slice(0,3).map(x=>external(p.github+'/'+encodeURIComponent(x.name),esc(x.name)+' · '+esc(x.updated_at.slice(0,10)))).join('')
}
async function contributions(){
 const data=await get('https://github-contributions-api.jogruber.de/v4/'+encodeURIComponent(git)+'?y=last');
 const days=data.contributions;
 if(!Array.isArray(days)||!days.length||!days.every(d=>valid(d.count)&&valid(d.level)))throw Error();
 return '<p>'+days.reduce((sum,d)=>sum+d.count,0).toLocaleString('en-IN')+' contributions in the last year</p><div class="heat" aria-label="Most recent 26 weeks">'+days.slice(-182).map(d=>`<i data-value="${esc(d.date)} · ${d.count} contributions" title="${esc(d.date)} · ${d.count}" style="opacity:${.12+Math.min(4,d.level)*.22}"></i>`).join('')+'</div>'
}
async function leetcode(name){
 const id=encodeURIComponent(name);
 const parse=data=>{
 const {totalSolved,easySolved,mediumSolved,hardSolved}=data;
 if(![totalSolved,easySolved,mediumSolved,hardSolved].every(valid)||totalSolved!==easySolved+mediumSolved+hardSolved||data.errors||data.status==='error')throw Error();
 return [totalSolved,easySolved,mediumSolved,hardSolved,data.submissionCalendar]
 };
 let values;
 try{values=parse(await get('https://leetcode-api-faisalshohag.vercel.app/'+id))}
 catch{values=parse(await get('https://leetcode-stats-api.herokuapp.com/'+id))}
 const [n,e,m,h,calendar]=values;
 let streak='';
 if(calendar&&typeof calendar==='object'&&Object.keys(calendar).length){
 const days=new Set(Object.keys(calendar).filter(t=>calendar[t]>0).map(t=>Math.floor(Number(t)/86400)));
 let day=Math.floor(Date.now()/86400000),run=0;
 if(!days.has(day))day--;
 while(days.has(day--))run++;
 const end=Math.floor(Date.now()/86400000);
 const records=Array.from({length:91},(_,i)=>{const t=end-90+i;return [new Date(t*86400000).toISOString().slice(0,10),Number(calendar[t*86400])||0]});
 const peak=Math.max(1,...records.map(r=>r[1]));
 const bars=records.slice(-30).map(([date,count])=>`<i data-value="${date} · ${count} submissions" title="${date} · ${count}" style="height:${Math.max(3,count/peak*100)}%;opacity:${count?1:.15}"></i>`).join('');
 const cells=records.map(([date,count])=>`<i data-value="${date} · ${count} submissions" title="${date} · ${count}" style="opacity:${count?.4+.6*count/peak:.1}"></i>`).join('');
 streak='<h4>Daily submissions · 30 days</h4><div class="daily">'+bars+'</div><h4>Streak calendar · 13 weeks</h4><div class="heat">'+cells+'</div><p>'+run+' day submission streak · UTC</p>'
 }
 return '<p><b>'+n+'</b> problems solved</p><div class="breakdown">'+[e,m,h].map(v=>'<i style="flex:'+v+'"></i>').join('')+'</div>'+numbers({Easy:e,Medium:m,Hard:h})+streak
}
async function display(selector,task,fallback,token,prefix=''){
 const el=$(selector);el.innerHTML=prefix+'<p>Loading activity…</p>';
 try{
 const html=await task();
 if(token===attempt)el.innerHTML=prefix+html+(html.includes('data-value')?'<output class="readout">Select a day for details</output>':'')+'<small>Fetched '+new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'})+'</small>'
 }catch{if(token===attempt)el.innerHTML=prefix+'<p>'+fallback+'</p>'}
}
let started=false;
async function refresh(onlyLC=false){
 started=true;
 const token=++attempt;
 $('#refresh').disabled=true;
 const tasks=onlyLC?[]:[display('#gh',github,'Repository data unavailable. Visit GitHub or refresh later.',token),display('#contrib',contributions,'Contribution history unavailable.',token)];
 if(handle)tasks.push(display('#lc',()=>leetcode(handle),'Stats unavailable. Check the username or try again later.',token,external('https://leetcode.com/u/'+encodeURIComponent(handle)+'/','@'+esc(handle))));
 else $('#lc').innerHTML='<p>Explore solved problems by difficulty and submission streaks.</p>';
 await Promise.all(tasks);
 if(token===attempt)$('#refresh').disabled=false
}
$('#refresh').onclick=()=>refresh();
$('#lookup').onsubmit=e=>{e.preventDefault();handle=$('#handle').value.trim();refresh(!$('#refresh').disabled&&started)};
new IntersectionObserver(([e])=>{
 if(e.isIntersecting){
 if(!started)refresh();
 document.dispatchEvent(new Event('activity-view'))
 }
},{threshold:.03}).observe($('#activity'))
})();
