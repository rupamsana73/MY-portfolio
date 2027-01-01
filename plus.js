(()=>{
const all=s=>[...document.querySelectorAll(s)],add=(selector,html,where='beforeend')=>$(selector).insertAdjacentHTML(where,html);
const root=document.documentElement;
const remember=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
const recall=k=>{try{return localStorage.getItem(k)}catch{}};
const bn=()=>root.lang==='bn';
const word=(en,b)=>bn()?b:en;
root.dataset.palette=recall('palette')||'purple';
add('body',`<div id="aurora" aria-hidden="true"></div>
<dialog id="panel" aria-labelledby="panelTitle"><div class="tools"><h2 id="panelTitle"></h2><button aria-label="Close panel">${icon('close')}</button></div><div id="inside"></div></dialog>
<div id="dock"><a href="#home">${icon('user')}Home</a><a href="#projects">${icon('folder')}Projects</a><button aria-label="Open commands">${icon('code')}Menu</button><a href="#activity">${icon('chart')}Stats</a><a href="#contact">${icon('mail')}Contact</a></div>`);
const panel=$('#panel'),inside=$('#inside');
function open(title,html){
 $('#panelTitle').textContent=title;inside.innerHTML=html;
 if(!panel.open)panel.showModal();
 inside.scrollTop=0;window.translateUI?.()
}
$('#panel .tools button').onclick=()=>panel.close();
panel.onclose=()=>{inside.replaceChildren();recognition?.abort()};
panel.onclick=e=>{if(e.target===panel&&!panel.matches(':hover'))panel.close()};
add('#theme','<button id="searchBtn" title="Commands and settings (Ctrl + K)" aria-label="Commands and settings"><svg viewBox="0 0 24 24"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg><kbd>Ctrl K</kbd></button>','beforebegin');
add('.social','<button id="shareCard">Share</button>');
add('#contact>div','<div class="actions"><button class="btn" id="meet">Request interview</button><a class="btn" download href="Rupam-Sana.vcf">Save contact</a></div>','beforeend');
add('footer','<button id="install">Install app</button><button id="language">বাংলা</button>');
let deferred,recognition;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferred=e});
if('serviceWorker' in navigator&&window.isSecureContext)navigator.serviceWorker.register('/sw.js').catch(()=>{});
$('#install').onclick=async()=>{
 if(deferred){await deferred.prompt();deferred=null;return}
 open('Install app','<h3>Android & desktop</h3><p>Use the browser menu and choose Install app or Add to Home screen if available.</p><h3>iPhone & iPad</h3><p>Open in Safari, tap Share, then Add to Home Screen.</p><p>Open the site online once before using it offline. Live statistics and messages require internet.</p>')
};
$('#shareCard').onclick=()=>{
 open('Share portfolio','<div class="share"><img width="200" height="200" alt="QR for Rupam’s portfolio" src="/qr.png"><p>rupam-sana-portfolio.vercel.app</p><div class="actions"><button class="btn primary" id="copyLink">Copy link</button><a class="btn" download href="qr.png">Save QR</a><a class="btn" download href="Rupam-Sana.vcf">Save contact</a></div></div>');
 $('#copyLink').onclick=async e=>{try{await navigator.clipboard.writeText('https://rupam-sana-portfolio.vercel.app/');e.target.textContent='Copied'}catch{e.target.textContent='Select the URL above'}}
};
function resume(){
 open('Résumé',`<div class="actions"><a class="btn primary" href="${p.resume}" download>Download PDF</a><a class="btn" href="${p.resume}" target="_blank" rel="noopener">Open PDF</a><button id="assistant" class="btn">Ask résumé AI</button></div>
 <details open><summary>Experience</summary><p>${esc(exp.role)} · ${esc(exp.date)}</p><p>${esc(exp.description)}</p></details>
 <details><summary>Education</summary>${p.education.map(row=>'<p>'+esc(row.filter(Boolean).join(' · '))+'</p>').join('')}</details>
 <details><summary>Skills</summary>${tags(Object.values(p.skills).flat())}</details>
 <iframe title="Résumé PDF" class="pdf" src="${p.resume}#view=FitH"></iframe>`);
 $('#assistant').onclick=askAI
}
$('#readCV').onclick=resume;
function askAI(){panel.close();window.startGuide()}
const projects=['eldercare-app','TUTORSETU_V2','django-expense-tracker'];
const flows=[['Medicine schedule','Django dose log','Caregiver access check','Family dashboard'],['Student or tutor','Django REST API','Role-based permissions','Enquiries & protected files'],['Signed-in user','Django views','SQLite transactions','Monthly totals & CSV']];
all('article').forEach((card,i)=>{
 const x=p.projects[i];
 addCardButtons();
 function addCardButtons(){
 const group=document.createElement('div');group.className='try';
 group.innerHTML='<button>Preview</button><button>Watch demo</button>';card.append(group);
 group.children[0].onclick=()=>{
 const existing=card.querySelector('iframe');
 if(existing){existing.remove();card.querySelector('.art').hidden=false;group.children[0].textContent='Preview';return}
 const frame=document.createElement('iframe');frame.title=x.title+' interactive sample';frame.src='demo.html?'+i;frame.setAttribute('sandbox','allow-scripts');card.querySelector('.art').hidden=true;card.prepend(frame);group.children[0].textContent='Close preview'
 };
 group.children[1].onclick=()=>open(x.title+' · Demo',`<video playsinline controls autoplay muted src="walk${i}.mp4"></video><p>Interactive sample walkthrough · illustrative data</p>${external(p.github+'/'+projects[i],'Source code')}`);
 }
 card.querySelector('[data-index]').addEventListener('click',()=>{
 add('#projectDetail div',`<h3>Architecture</h3><ol class="flow">${flows[i].map(s=>'<li>'+s+'</li>').join('')}</ol>${external(p.github+'/'+projects[i],'Source code')}`);
 window.translateUI?.()
 })
});
add('#projects .filters','<button id="recommend">Find a project</button>');
function recommend(){
 open('Find a project','<label for="interest">Which skills or problem are you interested in?</label><input id="interest" placeholder="Django, auth, finance, healthcare…"><div class="chips">'+['APIs','Healthcare','Analytics'].map(t=>'<button>'+t+'</button>').join('')+'</div><div id="matchResult" aria-live="polite"></div>');
 const find=()=>{
 const value=$('#interest').value.trim();
 const ranked=rank(value,training.slice(0,3));
 const best=ranked[0];
 $('#matchResult').innerHTML=!value?'':best.score<.055?'<p>Try a project topic above.</p>':`<h3>${p.projects[best.i].title}</h3><p>${p.projects[best.i].summary}</p>${tags(p.projects[best.i].tags)}<button class="btn" id="seeCase">Case study</button>`;
 if($('#seeCase'))$('#seeCase').onclick=()=>{panel.close();filters[0].click();all('article [data-index]')[best.i].click()}
 };
 $('#interest').oninput=find;all('#inside .chips button').forEach(b=>b.onclick=()=>{$('#interest').value=b.textContent;find()});$('#interest').focus()
}
$('#recommend').onclick=recommend;
// Character n-gram TF-IDF nearest-neighbour retrieval over portfolio facts.
const training=[
 'MediGuardian healthcare health care family elder medicine medication reminders caregivers dose tracking PWA prescription স্বাস্থ্য ওষুধ রিমাইন্ডার',
 'tutoring education testing role permissions django REST API APIs marketplace students security শিক্ষক টিউটর',
 'expense finance savings budgeting dashboard analytics data sqlite django CRUD CSV transactions spending খরচ টাকা হিসাব',
 'experience internship work job company backend developer responsibilities intern অভিজ্ঞতা কাজ ইন্টার্নশিপ',
 'degree studies education college school academic bca mca makaut cgpa marks graduation qualifications পড়াশোনা শিক্ষা কলেজ',
 'technical skills programming technologies stack language database javascript python django sql frameworks git frontend backend দক্ষতা প্রযুক্তি',
 'certification certificate training TCS ion career edge professional সার্টিফিকেট',
 'availability hiring contact email position role opportunity location howrah open work যোগাযোগ চাকরি'
];
function rank(text,docs){
 const tokenize=s=>s.toLowerCase().split(/[^\p{L}\p{M}\d]+/u).filter(w=>w.length>=2&&!['what','does','how','can','the','for','has','your','his','rupam','with','you','and','which'].includes(w)).flatMap(w=>[w,...Array.from({length:w.length-1},(_,i)=>w.slice(i,i+3))]);
 const sets=docs.map(x=>new Set(tokenize(x))),q=new Set(tokenize(text));
 const weight=k=>(1+Math.log((sets.length+1)/(sets.filter(set=>set.has(k)).length+1)))**2;
 const norm=set=>Math.sqrt([...set].reduce((n,k)=>n+weight(k),0))||1;
 return sets.map((s,i)=>({i,score:[...q].reduce((n,k)=>n+(s.has(k)?weight(k):0),0)/(norm(s)*norm(q))})).sort((a,b)=>b.score-a.score)
}
window.resumeMatch=text=>{
 const answers=[...p.projects.map(x=>x.title+' · '+x.summary+' '+x.features[0]),exp.role+' · '+exp.date+'. '+exp.description,p.about[0],Object.values(p.skills).flat().join(', '),cert.title+' · '+cert.issuer+' · '+cert.date,p.about[1]+' '+p.location+' · '+p.email];
 const best=rank(text,training)[0],quick=['Backend experience','Database skills','Education','Best project for APIs'];
 if(/recommend a project/i.test(text))return ['Which topic interests you?',null,['Finance','APIs','Healthcare']];
 if(best.score<.065)return ['I couldn’t match that question to a résumé fact. Try a topic below.',null,quick];
 const ids=['projects','projects','projects','experience','education','skills','certificate','contact'];
 return [answers[best.i],['View section','#'+ids[best.i]],quick]
};
add('#skills','<details class="learn"><summary>Currently learning · Roadmap</summary><ol class="flow"><li>Python · Data structures</li><li>SQL · LeetCode practice</li><li>Django · REST APIs</li><li>AI integration · Full stack projects</li></ol></details>');
$('#mode').insertAdjacentElement('beforebegin',$('#language'));
const destinations=[['Home','home','হোম'],['Developer lab','lab','টার্মিনাল'],['About','about','পরিচয়'],['Skills','skills','দক্ষতা'],['Projects','projects','প্রজেক্ট'],['Activity','activity','পরিসংখ্যান'],['Experience','experience','অভিজ্ঞতা'],['Education','education','শিক্ষা'],['Arcade','games','গেম'],['Contact','contact','যোগাযোগ']];
function palette(){
 open('Quick actions',`<div class="actions"><input id="query" aria-label="Search commands" placeholder="Search or speak a command"><button class="btn" id="speak">Voice</button></div><output id="heard" role="status"></output><div class="chips" id="themes">${['purple','emerald','blue','mono'].map((k,i)=>`<button data-tone="${k}" aria-pressed="${root.dataset.palette===k}">${['Purple','Emerald','Blue','Monochrome'][i]}</button>`).join('')}</div><div id="results"></div>`);
 all('#themes button').forEach(b=>b.onclick=()=>{root.dataset.palette=b.dataset.tone;remember('palette',b.dataset.tone);all('#themes button').forEach(x=>x.setAttribute('aria-pressed',x===b))});
 const actions=[...destinations.filter(([,id])=>$('#'+id)?.offsetWidth).map(([en,id,be])=>[en,be,()=>{location.hash=id;$('#'+id).scrollIntoView()}]),
 ['Résumé','জীবনবৃত্তান্ত',resume],['Ask résumé AI','সিভি সহকারী',askAI],['Find a project','প্রজেক্ট বাছুন',recommend],['Share','শেয়ার',()=>$('#shareCard').click()],['Install app','অ্যাপ ইনস্টল',()=>$('#install').click()],['Interview','ইন্টারভিউ',()=>$('#meet').click()],['বাংলা / English','বাংলা / English',()=>$('#language').click()]];
 const search=$('#query');
 function show(){
 const q=search.value.trim().toLowerCase().replace(/^(go to|open|show me|show) /,'').replace(/[.?!।]/g,'');
 $('#results').replaceChildren();
 for(const [en,be,fn] of actions.filter(([e,b])=>(e+' '+b).toLowerCase().includes(q))){
 const b=document.createElement('button');b.textContent=word(en,be);b.onclick=()=>{panel.close();setTimeout(fn,40)};$('#results').append(b)
 }
 $('#heard').textContent=$('#results button')?'':word('No command found','কমান্ড পাওয়া যায়নি')
 }
 show();search.oninput=show;search.onkeydown=e=>{if(e.key==='Enter')$('#results button')?.click()};search.focus();
 $('#speak').onclick=()=>{
 const Speech=window.SpeechRecognition||window.webkitSpeechRecognition;
 if(!Speech){$('#heard').textContent='Voice unavailable in this browser. Type a command.';return}
 recognition=new Speech();recognition.lang=bn()?'bn-IN':'en-IN';
 recognition.onerror=()=>{if($('#heard'))$('#heard').textContent='Voice unavailable. Check microphone permissions or type.'};
 recognition.onresult=e=>{if(!panel.open)return;search.value=e.results[0][0].transcript;show();if($('#results').childElementCount===1)$('#results button').click()};
 $('#heard').textContent='Listening…';recognition.start()
 }
}
$('#searchBtn').onclick=$('#dock button').onclick=palette;
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();if(!$('dialog[open]'))palette();else if(panel.open)panel.close()}});
let pending=false;
document.addEventListener('pointermove',e=>{
 if(pending||e.pointerType!=='mouse'||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 pending=true;requestAnimationFrame(()=>{root.style.setProperty('--mx',e.clientX+'px');root.style.setProperty('--my',e.clientY+'px');pending=false})
});
function day(e){
 const el=e.target.closest('[data-value]');if(el)el.parentElement.parentElement.querySelector('.readout').textContent=el.dataset.value
}
$('#activity').addEventListener('pointerover',day);$('#activity').addEventListener('click',day);
add('form[method="post"] label:nth-child(2)','<label id="slot" hidden>Preferred interview time · IST<input type="datetime-local" name="when"><small>Request only. Wait for email confirmation.</small></label>','afterend');
$('#meet').onclick=()=>{
 const slot=$('#slot');slot.hidden=!slot.hidden;form.when.required=!slot.hidden;
 form.when.min=new Date(Date.now()+19860000).toISOString().slice(0,16);
 $('#meet').textContent=slot.hidden?'Request interview':'Cancel interview request';
 if(!slot.hidden){slot.scrollIntoView({block:'center'});form.when.focus()}
};
form.onsubmit=async e=>{
 e.preventDefault();if(submit.disabled)return;
 const data=Object.fromEntries(new FormData(form));data.kind=$('#slot').hidden?'contact':'interview';
 submit.disabled=true;feedback.textContent=word('Sending…','পাঠানো হচ্ছে…');
 try{
 const res=await fetch('/api/portfolio',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data),signal:AbortSignal.timeout(15000)});
 const r=await res.json();if(!res.ok||!r.saved){feedback.textContent=r.error||'Please try again.';return}
 const saved=data.kind==='interview'?word('Interview request saved. The time is not booked yet.','ইন্টারভিউয়ের অনুরোধ জমা হয়েছে। সময় এখনও চূড়ান্ত হয়নি।'):word('Message saved in Rupam’s inbox.','বার্তা রূপমের ইনবক্সে জমা হয়েছে।');
 const receipt=r.confirmation?word('Check your email for a receipt.','রসিদের জন্য ইমেল দেখো।'):word('Email receipt unavailable. Keep this reference.','ইমেল রসিদ পাওয়া যায়নি। রেফারেন্সটি রেখে দাও।');
 feedback.textContent=[saved,receipt,r.reference?'#'+r.reference:''].join(' ');
 form.reset()
 }catch{feedback.textContent=word('Delivery unconfirmed. Please email ','পাঠানো নিশ্চিত হয়নি। ইমেল করো ')+p.email}
 finally{submit.disabled=false}
};
})();
(()=>{
 if(p.certificateFile&&/^[-A-Za-z0-9_]+\.pdf$/.test(p.certificateFile)){
 const a=document.createElement('a');a.href=p.certificateFile;a.download='';a.textContent='Download certificate';$('#certificate').append(a)
 }
 const approved=p.testimonials.filter(x=>x.approved&&x.quote&&x.author);
 if(approved.length){
 const area=document.createElement('section');area.className='wide';area.innerHTML='<h2>Testimonials</h2>';
 for(const x of approved){
 const quote=document.createElement('blockquote');quote.className='verifiedReview';quote.textContent=x.quote;
 const by=document.createElement('p');by.textContent=x.author;quote.append(by);area.append(quote)
 }
 $('#contact').before(area)
 }
})();
