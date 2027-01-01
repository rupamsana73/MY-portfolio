(()=>{
const robot=`<svg class="byte" viewBox="0 0 40 40" aria-hidden="true">
<path fill="#af93ff" d="M18 5h4v8h-4zM1 18h38v11H1z"/>
<path fill="#7affec" d="M17 2h6v6h-6z"/>
<rect x="5" y="11" width="30" height="24" rx="7" fill="#f7f4ff"/>
<rect x="9" y="15" width="22" height="16" rx="5" fill="#201d46"/>
<path class="eyes" fill="#6dffed" d="M14 19h3v8h-3zM23 19h3v8h-3z"/></svg>`;
document.body.insertAdjacentHTML('beforeend',`
<button id="askByte" aria-haspopup="dialog" aria-label="Ask Byte">${robot}<span>Ask Byte</span></button>
<dialog id="chat" aria-labelledby="byteName">
<div class="chatHead">${robot}<div><strong id="byteName">Byte</strong><small>Rupam’s portfolio guide</small></div><button aria-label="Close chat">${icon('close')}</button></div>
<div id="log" role="log" aria-label="Conversation"></div>
<div id="suggestions"></div>
<form id="ask"><input aria-label="Ask about Rupam" placeholder="Ask about Rupam…" maxlength="200" autocomplete="off" required><button aria-label="Send question">${icon('mail')}</button></form>
</dialog>
<dialog id="intro" aria-label="Rupam Sana portfolio intro">
<div class="sky" aria-hidden="true"><i></i><i></i><i></i></div>
<div class="horizon" aria-hidden="true"></div>
<div class="orbit" aria-hidden="true"><div class="satellites"></div>${robot}</div>
<div class="signature"><span>&lt;</span><b>${esc(p.initials)}</b><span>/&gt;</span></div>
<div class="introName">${esc(p.name)}</div>
<div class="introTrack" aria-hidden="true"><i></i></div>
<button>Skip intro</button></dialog>`);
const intro=$('#intro'),chat=$('#chat'),launcher=$('#askByte'),log=$('#log'),box=$('#ask input'),chips=$('#suggestions');
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const introMs=3600;
intro.style.setProperty('--duration',introMs+'ms');
let timer, revealTimer;
function revealHome(){document.body.classList.remove('opening')}
function stopIntro(){
 clearTimeout(timer);
 clearTimeout(revealTimer);
 revealHome()
}
function playIntro(){
 intro.showModal();
 // Start the hero just before the overlay fades, so the two overlap.
 if(document.body.classList.contains('opening')) revealTimer=setTimeout(revealHome,introMs*.72);
 timer=setTimeout(()=>intro.close(),reduce.matches?1200:introMs+500)
}
intro.onanimationend=e=>{
 if(e.target===intro&&e.animationName==='liftIntro'&&!reduce.matches) intro.close()
};
intro.onclose=stopIntro;
intro.onclick=()=>intro.close();
if(!reduce.matches&&!location.hash&&!document.documentElement.classList.contains('recruit')){
 let first=true;
 try{first=sessionStorage.rsIntro!=='orbit3';sessionStorage.rsIntro='orbit3'}catch{}
 if(first){
 document.body.classList.add('opening');
 playIntro()
 }
}
$('footer a').insertAdjacentHTML('beforebegin','<button id="replay">Replay intro</button>');
$('#replay').onclick=playIntro;
launcher.onclick=()=>{window.resumeMode=false;chat.showModal();log.scrollTop=log.scrollHeight};
$('.chatHead button').onclick=()=>chat.close();
chat.onclick=e=>{
 if(e.target===chat&&!chat.matches(':hover'))chat.close()
};
function bubble(value,mine=false,action){
 const row=document.createElement('div');
 row.className=mine?'mine':'reply';
 row.textContent=value;
 if(action){
 const a=document.createElement('a');
 a.textContent=action[0];a.href=action[1];
 if(action[1]===p.resume)a.download='';
 else if(action[1].startsWith('#'))a.onclick=()=>{
 chat.close();
 if(action[1]==='#projects')filters[0].click();
 const target=$(action[1]);
 if(target.tagName==='SECTION')target.tabIndex=-1;target.focus({preventScroll:true});
 };
 else if(action[1].startsWith('https:')){a.target='_blank';a.rel='noopener noreferrer'}
 row.append(a)
 }
 log.append(row);log.scrollTop=log.scrollHeight
}
const topics=['Projects','Skills','Résumé','Contact','Experience','Education','Byte Runner'];
function suggest(items){
 chips.replaceChildren();
 for(const title of items){
 const b=document.createElement('button');b.textContent=title;b.onclick=()=>ask(title);chips.append(b)
 }
}
function answer(raw){
 const q=raw.toLowerCase().normalize('NFC').replace(/résumé|resumé/g,'resume');
 const bn=/[\u0980-\u09ff]|\b(ki|kothay|dao|bolo|ache|kore|koro|chai|dekhao)\b/.test(q);
 const say=(en,be)=>bn?be:en;
 const find=re=>re.test(q);
 const project=p.projects.find(x=>q.replace(/\s/g,'').includes(x.title.toLowerCase().replace(/\s/g,'')));
 if(window.resumeMode)return window.resumeMatch(raw);
 if(project)return [project.title+' · '+project.summary+' '+project.features[0]+' '+project.tags.join(' · '),project.url?['Live demo',project.url]:['View projects','#projects'],['Projects','Skills','Contact']];
 if(find(/resume|\bcv\b|রিজিউম|সিভি|বায়োডাটা/))return [say('Here’s Rupam’s résumé as a PDF.','রূপমের সিভি PDF হিসেবে ডাউনলোড করতে পারো।'),['Download résumé',p.resume]];
 if(find(/leetcode|leet code|লিটকোড/))return ["LeetCode · @"+p.leetcode,["View statistics","#activity"]];
 if(find(/github|git hub|গিটহাব/))return ['GitHub · '+p.github.split('/').pop(),['GitHub',p.github]];
 if(find(/linkedin|linked in|লিঙ্কডইন/))return [p.name,['LinkedIn',p.linkedin]];
 if(find(/contact|reach|mail|hire|hiring|available|opening|যোগাযোগ|ইমেল|ইমেইল|চাকরি/))return [say('Rupam is open to entry-level software, web and backend roles. Email him at ','রূপম সফটওয়্যার, ওয়েব আর ব্যাকএন্ড ডেভেলপারের এন্ট্রি লেভেল কাজ খুঁজছে। ইমেল করো ')+p.email,['Email Rupam','mailto:'+p.email],['Résumé','LinkedIn','GitHub','LeetCode']];
 if(find(/project|portfolio work|built|প্রজেক্ট|প্রকল্প|কী বান|ki bani/))return [say('Try MediGuardian for family care, TutorSetu for education, or Expense Tracker for finance. Pick one to explore.','ওষুধের রিমাইন্ডারের জন্য MediGuardian, শিক্ষার জন্য TutorSetu আর খরচের হিসাবের জন্য Expense Tracker। যেকোনো একটা বেছে নাও।'),['View projects','#projects'],[...p.projects.map(x=>x.title),'GitHub']];
 if(find(/game|byte runner|play|গেম|খেলা/))return [say('Start Byte Runner, then tap or press Space to jump over spikes and collect coins.','Byte Runner চালু করে স্ক্রিনে ট্যাপ করো বা Space চাপো। কাঁটা এড়িয়ে কয়েন সংগ্রহ করো।'),['Byte Runner','#arcade']];
 if(find(/educat|college|degree|study|graduat|mca|bca|cgpa|পড়া|শিক্ষা|কলেজ/))return [say(p.about[0],'রূপমের BCA-তে CGPA 7.9। এখন MAKAUT-এ MCA পড়ছে।'),['Education','#education']];
 if(find(/experien|intern|অভিজ্ঞতা|ইন্টার্ন/))return [p.experience.role+' · '+p.experience.date+'. '+say(p.experience.description,'রূপম ব্যাকএন্ড লজিক, ডেটাবেস মডেল, অথেন্টিকেশন আর Git নিয়ে কাজ করেছে।'),['Experience','#experience']];
 if(find(/where|location|based|কোথা|kothay/))return [p.location,['About Rupam','#about']];
 if(find(/skill|stack|language|tech|python|django|javascript|frontend|backend|স্কিল|দক্ষতা|কী পারে|ki pare/))return [say('Rupam builds web apps with ','রূপম ওয়েব অ্যাপ বানাতে ব্যবহার করে ')+p.stack.join(', ')+'. '+p.skills.Databases.join(' · '),['All skills','#skills'],['Projects','GitHub','Experience']];
 if(find(/rupam|about|who|hello|\bhi\b|রূপম|হ্যালো/))return [p.name+' · '+p.role+' · '+p.location+'. '+say(p.intro,'রূপম Python, Django আর JavaScript দিয়ে ওয়েব অ্যাপ তৈরি করে।'),['About Rupam','#about']];
 return [say('I only know this portfolio. Try a topic below or ask for Rupam’s GitHub or LinkedIn.','আমি শুধু এই পোর্টফোলিও নিয়ে উত্তর দিই। নিচে একটা বিষয় বেছে নাও।')];
}
function ask(value){
 const question=value.trim();if(!question)return;
 bubble(question,true);box.value='';
 const [text,link,items]=answer(question);
 bubble(text,false,link);suggest(items||topics);
 log.scrollTop=log.scrollHeight;
 if(matchMedia('(pointer:fine)').matches)box.focus()
}
window.startGuide=()=>{window.resumeMode=true;chat.showModal();bubble('Ask about experience, education or the best project for a specific role. Answers come from this résumé.');suggest(['Backend experience','Database skills','Education','Recommend a project'])};
$('#ask').onsubmit=e=>{e.preventDefault();ask(box.value)};
log.addEventListener('click',event=>{
 if(event.target.getAttribute('href')==='#arcade')$('#arcade').click()
});
bubble('Hi, I’m Byte! I can show you Rupam’s work, skills and résumé. Pick a topic or ask in English or বাংলা.');
suggest(topics);
})();
