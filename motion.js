(()=>{
const art=(name,content)=>`<svg class="art ${name}" aria-hidden="true" viewBox="0 0 320 128">${content}</svg>`;
const trace=d=>`<path class="trace" pathLength="1" d="${d}"/>`;
const dot=(x,y,r=4)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="currentColor" stroke="none"/>`;
const bridge=art('bridge',`
<circle cx="206" cy="72" r="41" fill="currentColor" opacity=".19" stroke="none"/>
<path opacity=".45" d="M0 91h16V69h13v22h14V77h9v14h214V76h13v15h15V58h10v33h16"/>
${trace('M0 90L39 78 81 28 118 67H202L239 28 281 78 320 90M0 94H320M78 105V28H84V105M236 105V28H242V105M39 78H281M39 78L81 40 118 78M202 78L239 40 281 78')}
<path stroke-width="1" d="M48 94V71M58 94V62M68 94V52M96 94V55M106 94V66M214 94V66M224 94V55M252 94V52M262 94V62M272 94V71M118 94V67L132 78V67L146 78V67L160 78V67L174 78V67L188 78V67L202 78V94"/>
<g class="traffic" style="color:var(--mint)">${dot(0,89,2)}${dot(7,89,2)}${dot(24,89,2)}</g>
<path class="water" opacity=".65" d="M25 107h51m12 0h26m8 0h85m9 0h68M56 114h36m38 0h54m32 0h39M82 121h48m40 0h60"/>`);
$('#about').insertAdjacentHTML('beforeend',bridge);
const drawings={
 map:`<g opacity=".32" stroke-width="5"><path d="M38 0l80 128M143 0L65 128M211 0l80 128M0 56l320 36M0 104l320-89M190 128L275 0"/></g>
 ${trace('M53 91L99 78 130 40 168 45 192 77 255 61')}
 ${dot(53,91)}<g class="float"><path fill="currentColor" d="M255 58Q226 23 255 20Q284 23 255 58Z"/><circle cx="255" cy="35" r="6" fill="var(--panel)"/></g>`,
 book:`<g class="float">${trace('M160 103Q130 84 85 95V34Q127 23 160 42Q193 23 235 34V95Q190 84 160 103V42M77 42V104Q123 94 160 111Q197 94 243 104V42')}
 <path class="trace" pathLength="1" d="M99 49q22-4 46 5M99 61q22-4 46 5M99 73q22-4 32 2M175 54q24-9 46-5M175 66q24-9 46-5M175 78q15-6 30-6"/></g>
 <path d="M50 40h14M57 33v14M258 74h16M266 66v16M180 17h8M184 13v8"/>`,
 chart:`${[23,44,32,52,41,74,62].map((h,i)=>`<rect class="bargraph" style="--i:${i}" x="${60+i*30}" y="${108-h}" width="19" height="${h}" rx="3" fill="currentColor" opacity=".45" stroke="none"/>`).join('')}
 ${trace('M50 108H270M69 72L99 48 129 59 159 39 189 51 219 19 249 30')}${dot(219,19)}`
};
document.querySelectorAll('article').forEach((card,i)=>{
 const key=p.projects[i].icon;
 if(drawings[key])card.querySelector('svg').outerHTML=art(key,drawings[key]);
});
$('#contact>div').insertAdjacentHTML('beforeend',art('mailflight',`
<path stroke-dasharray="4 6" opacity=".65" d="M4 105C138 122 163 15 100 37S140 156 255 44"/>
<g class="float" transform="rotate(-16 257 44)">${trace('M226 23H288V65H226ZM226 23L257 48 288 23M226 65L247 41M288 65L267 41')}</g>`));
const sections=document.querySelectorAll('main>section[id]');
const animated='h2, #about p,.location,.skill,article,.row,small,h3,#experience p,#certificate p,#soft span,#contact p,#contact a,label,form button,.filters';
const observer=new IntersectionObserver(entries=>{
 for(const {target,isIntersecting,boundingClientRect} of entries){
 if(isIntersecting)target.classList.add('shown');
 else if(boundingClientRect.top>0)target.classList.remove('shown');
 target.classList.toggle('in-view',isIntersecting);
 }
},{rootMargin:'0px 0px -3% 0px'});
sections.forEach(section=>{
 section.querySelectorAll(animated).forEach((el,i)=>{
 if(el.parentElement.matches('article'))return;
 el.classList.add('step');el.style.setProperty('--delay',Math.min(i,7)*75+'ms')
 });
 observer.observe(section)
});
const progress=document.createElement('div');
progress.className='reading';document.body.append(progress);
function progressUpdate(){
 const height=document.documentElement.scrollHeight-innerHeight;
 progress.style.transform='scaleX('+(height>0?scrollY/height:0)+')'
}
addEventListener('scroll',progressUpdate,{passive:true});
new ResizeObserver(progressUpdate).observe(document.body);
const motion=matchMedia('(pointer:fine) and (prefers-reduced-motion:no-preference)');
for(const card of document.querySelectorAll('article')){
 card.addEventListener('pointermove',e=>{
 if(!motion.matches)return;
 const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
 card.style.setProperty('--rx',(0.5-y)*7+'deg');
 card.style.setProperty('--ry',(x-.5)*9+'deg');
 });
 card.onpointerleave=()=>{card.style.removeProperty('--rx');card.style.removeProperty('--ry')};
}
})();
