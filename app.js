"use strict";
const p = profile, u = p.ui, $ = s => document.querySelector(s);
const esc = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const paths = {
  arrow:"M5 12h14m-6-6 6 6-6 6", out:"M5 19 19 5M6 5h13v13",
  download:"M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5",
  sun:"M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5",
  moon:"M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12Z",
  menu:"M3 7h18M3 17h18",close:"M5 5l14 14M5 19 19 5",
  pin:"M19 10q0 5-7 12-7-7-7-12a7 7 0 1 1 14 0M14 10a2 2 0 1 1-4 0 2 2 0 1 1 4 0",
  user:"M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21v-2q0-4 5-4h6q5 0 5 4v2",
  code:"m7 6-6 6 6 6m10-12 6 6-6 6M14 3l-4 18",
  folder:"M2 5h8l2 3h10v12H2Z",book:"M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14",
  bag:"M3 7h18v13H3ZM8 7V4h8v3M3 12q9 4 18 0M12 13v3",
  medal:"M19 9A7 7 0 1 1 5 9a7 7 0 1 1 14 0M8 15l-1 7 5-3 5 3-1-7",
  map:"M2 6l7-3 6 3 7-3v15l-7 3-6-3-7 3ZM9 3v15M15 6v15",
  chart:"M4 20V9m8 11V4m8 16v-6", mail:"M2 5h20v14H2ZM2 6l10 8L22 6",
  play:"M6 3v18l14-9Z", up:"M12 21V3m-7 7 7-7 7 7",
  github:"M9 22v-4c-4 1-4-2-6-3m12 7v-4q0-2-1-2c4-.5 7-2 7-7q0-2-2-4l-.1-3-4 1q-3-1-6 0L5 2v3Q3 7 3 9q0 6 7 7l-1 2",
  linkedin:"M3 9h4v12H3zM5 3a1.6 1.6 0 1 0 .01 0M11 21V9h3v2c2-4 8-3 8 2v8h-4v-7a2 2 0 0 0-4 0v7Z"
};
const icon = key => `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${paths[key]}"/></svg>`;
const tags = items => `<div class="tags">${items.map(t=>`<span>${esc(t)}</span>`).join('')}</div>`;
const heading = (id,symbol) => `<h2>${icon(symbol)}${esc(u.headings[id])}</h2>`;
const external = (url,label) => `<a target="_blank" rel="noopener noreferrer" href="${esc(url)}">${label}</a>`;
const mail = 'mailto:'+p.email;
const title = p.name+' | '+p.role;
document.title=title;
$('meta[property="og:title"]').content=title;
for(const tag of document.querySelectorAll('meta[name="description"],meta[property="og:description"]')) tag.content=p.intro+' '+p.location+'. '+p.about.join(' ');
const schema=document.createElement('script');
schema.type='application/ld+json';
schema.textContent=JSON.stringify({'@context':'https://schema.org','@type':'Person',name:p.name,jobTitle:p.role,sameAs:[p.github,p.linkedin],knowsAbout:p.stack});
document.head.append(schema);

const quoted=s=>`<b>"${esc(s)}"</b>`;
const code=[
  '<i>class</i> <strong>Developer</strong>:',
  '    <i>def</i> <strong>__init__</strong>(self):',
  '        self.name = '+quoted(p.name),
  '        self.role = '+quoted(p.role),
  '        self.stack = [',
  ...p.stack.map(t=>'            '+quoted(t)+','),
  '        ]',
  '', 'me = <strong>Developer</strong>()', '<i>print</i>(me.name, me.role)'
];
const categories=[u.all,...new Set(p.projects.map(x=>x.category))];
const exp=p.experience, cert=p.certificate;
document.body.insertAdjacentHTML('afterbegin',`
<a class="skip" href="#main">${esc(u.skip)}</a>
<header><div class="wrap bar">
<a href="#home" class="logo" aria-label="${esc(p.name)}">${esc(p.initials)}<em>.</em></a>
<nav id="nav">${Object.entries({...u.nav,activity:"Activity",contact:"Contact"}).map(([id,name])=>`<a href="#${id}">${esc(name)}</a>`).join('')}</nav>
<button id="theme"></button><a class="btn talk" href="#contact">${esc(u.talk)} </a>
<button id="menu" aria-label="Menu" aria-expanded="false" aria-controls="nav">${icon('menu')}</button>
</div></header>
<main class="wrap" id="main">
<section class="hero wide">
<div class="bio">
<span class="status">${esc(p.status)}</span>
<h1>${esc(p.name)}<em>.</em></h1>
<div class="role">${esc(p.role)}</div>
<p>${esc(p.intro)}</p>
<div class="actions"><a class="btn primary" href="#projects">${esc(u.work)} </a>
<a class="btn" download href="${esc(p.resume)}">${icon('download')} ${esc(u.download)}</a></div>
<div class="social">${external(p.github,icon('github')+'GitHub')} ${external(p.linkedin,icon('linkedin')+'LinkedIn')}<a href="${mail}">${icon('mail')}Email</a></div>
</div>
<div class="console">
<div class="switcher"><span class="dots"></span>
<button id="arcade" aria-pressed="true"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h10q3 0 4 5l1 7q-1 4-4 1l-3-3H9l-3 3q-3 3-4-1l1-7q1-5 4-5M6 10h4m-2-2v4m7-1h.3M18 9h.3"/></svg>Byte Runner</button>
<button id="source" aria-pressed="false">${icon('code')} ${esc(u.filename)}</button></div>
<div id="game">
<div class="scene"><canvas width="320" height="202" aria-label="Robot running across a neon city rooftop"></canvas>
<div class="hud"><span id="points">SCORE 0000</span><span id="best"></span></div>
<button id="pause" hidden aria-label="Pause">Ⅱ</button>
<div class="overlay"><strong id="message"></strong><button id="start">${icon('play')} Play game</button></div>
</div>
<div class="hint"><span>Tap or press <kbd>Space</kbd> to jump</span><span>Collect coins · Dodge spikes</span></div>
</div>
<div class="editor" hidden>
<div class="toolbar">Python<button id="run">${icon('play')}${esc(u.run)}</button></div>
<pre tabindex="0"><code>${code.map(line=>'<span>'+line+'</span>').join('')}</code></pre>
<output id="result"></output></div>
</div>
</section>
<section id="about">${heading('about','user')}${p.about.map(a=>`<p>${esc(a)}</p>`).join('')}<div class="location">${icon('pin')} ${esc(p.location)}</div></section>
<section id="skills">${heading('skills','code')}${Object.entries(p.skills).map(([name,list])=>`<div class="skill"><strong>${esc(name)}</strong>${tags(list)}</div>`).join('')}</section>
<section id="projects" class="wide">${heading('projects','folder')}
<div class="filters">${categories.map((c,i)=>`<button aria-pressed="${!i}">${esc(c)}</button>`).join('')}</div>
<div class="cards">${p.projects.map((x,i)=>`<article>
${icon(x.icon)}<h3>${esc(x.title)}</h3><p>${esc(x.summary)}</p>${tags(x.tags)}
<button data-index="${i}" aria-haspopup="dialog" aria-label="${esc(u.details+' for '+x.title)}">${esc(u.details)} </button></article>`).join('')}</div>
</section>
<section id="experience">${heading('experience','bag')}<small>${esc(exp.date)}</small><h3>${esc(exp.role)}</h3><p>${esc(exp.description)}</p></section>
<section id="education">${heading('education','book')}${p.education.map(([degree,school,year,grade])=>`<div class="row"><div><strong>${esc(degree)}</strong><br>${esc(school)}</div><div>${esc(year)}<br>${esc(grade)}</div></div>`).join('')}</section>
<section id="certificate">${heading('certificate','medal')}<small>${esc(cert.date)}</small><h3>${esc(cert.title)}</h3><p>${esc(cert.issuer)}</p></section>
<section id="soft" class="wide">${heading('soft','user')}${tags(p.softSkills)}</section>
<section class="wide" id="contact"><div>${heading('contact','mail')}<p>${esc(p.contact)}</p><a href="${mail}">${esc(p.email)} </a></div>
<form method="post">
<label>${esc(u.form[0])}<input required name="name" autocomplete="name" maxlength="100" pattern=".*\\S.*"></label>
<label>${esc(u.form[1])}<input required name="email" type="email" autocomplete="email" maxlength="254"></label>
<label>${esc(u.form[2])}<textarea required name="message" rows="5" maxlength="2500"></textarea></label>
<input hidden type="checkbox" name="botcheck" tabindex="-1">
<button class="btn primary">${esc(p.web3FormsKey?u.send:u.draft)} </button><output>${p.web3FormsKey?'':esc(u.fallback)}</output>
</form></section></main>
<footer class="wrap">© ${new Date().getFullYear()} ${esc(p.name)}<a href="#home">${esc(u.top)} ${icon('up')}</a></footer>
<dialog aria-labelledby="project-title"><button aria-label="Close">${icon('close')}</button><div></div></dialog>`);

function theme(light){
  document.documentElement.classList.toggle('light',light);
  $('#theme').innerHTML=icon(light?'moon':'sun');
  $('#theme').setAttribute('aria-label','Switch to '+(light?'dark':'light')+' mode');
  $('meta[name="theme-color"]').content=light?'#f6f5fc':'#0b0a10';
}
let light=false;
try { light=localStorage.theme==='light'; } catch {}
theme(light);
$('#theme').onclick=()=>{
  light=!light; theme(light);
  try {localStorage.theme=light?'light':'dark'} catch {}
};
function menu(open){
  $('#nav').classList.toggle('open',open);
  $('#menu').setAttribute('aria-expanded',open);
  $('#menu').innerHTML=icon(open?'close':'menu');
}
document.addEventListener('click',event=>menu(!!event.target.closest('#menu')&&!$('#nav').classList.contains('open')));
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&$('#nav').classList.contains('open')){menu(false);$('#menu').focus()}
});
document.body.id="home";const links=[...document.querySelectorAll('nav a')];
function track(){
  const active=links.filter(a=>$(a.hash)&&a.offsetWidth&&$(a.hash).getBoundingClientRect().top<=165).sort((a,b)=>$(a.hash).getBoundingClientRect().top-$(b.hash).getBoundingClientRect().top).pop()||links[0];
  links.forEach(a=>a===active?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'));
}
addEventListener('scroll',track,{passive:true});track();
$('#run').onclick=()=>{
  const show=!$('#result').textContent;
  $('#result').textContent=show?p.name+' '+p.role:'';
  $('#run').innerHTML=icon('play')+esc(show?u.reset:u.run);
};
const filters=[...document.querySelectorAll('.filters button')];
filters.forEach((button,i)=>button.onclick=()=>{
  filters.forEach(b=>b.setAttribute('aria-pressed',b===button));
  document.querySelectorAll('article').forEach((card,j)=>card.hidden=!!i&&p.projects[j].category!==categories[i]);
});
const dialog=$('dialog');
document.querySelectorAll('[data-index]').forEach(button=>button.onclick=()=>{
  const x=p.projects[button.dataset.index];
  $('dialog div').innerHTML=`<h2 id="project-title">${esc(x.title)}</h2><p>${esc(x.summary)}</p>${tags(x.tags)}<ul>${x.features.map(f=>'<li>'+esc(f)+'</li>').join('')}</ul>${x.url?external(x.url,esc(u.live)+icon('out')):''}`;
  dialog.showModal();
});
$('dialog button').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog&&!dialog.matches(':hover'))dialog.close()};
const form=$('form'), feedback=$('form output'), submit=$('form button');
form.message.oninput=()=>form.message.setCustomValidity(form.message.value.trim()?'':'Please enter a message.');
form.onsubmit=async event=>{
  event.preventDefault();
  const data=new FormData(form);
  if(data.has('botcheck')||submit.disabled)return;
  const subject='Portfolio enquiry from '+data.get('name').trim();
  if(!p.web3FormsKey){
    location.href=mail+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(data.get('message')+'\n\n'+data.get('name')+'\n'+data.get('email'));
    return;
  }
  data.set('access_key',p.web3FormsKey);
  data.set('subject',subject);
  submit.disabled=true; feedback.textContent=u.sending;
  const controller=new AbortController(), timer=setTimeout(()=>controller.abort(),20000);
  try{
    const response=await fetch('https://api.web3forms.com/submit',{method:'POST',body:data,signal:controller.signal});
    if(!response.ok||!(await response.json()).success)throw Error();
    form.reset(); feedback.textContent=u.success;
  }catch{feedback.textContent=u.error}
  finally{clearTimeout(timer);submit.disabled=false}
};
