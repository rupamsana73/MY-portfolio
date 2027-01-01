(()=>{
const dict={
'Home':'হোম','About':'পরিচয়','Skills':'দক্ষতা','Projects':'প্রজেক্ট','Experience':'অভিজ্ঞতা','Activity':'পরিসংখ্যান','Contact':'যোগাযোগ','Recruiter mode':'রিক্রুটার মোড','Developer mode':'ডেভেলপার মোড','Let’s talk':'কথা বলি','Open to work':'কাজের জন্য উপলব্ধ','Rupam Sana':'রূপম সানা','Full Stack Web Developer':'ফুল স্ট্যাক ওয়েব ডেভেলপার',
[p.intro]:'Python, Django ও JavaScript দিয়ে ডেটাবেস থেকে ইন্টারফেস পর্যন্ত ওয়েব অ্যাপ তৈরি করি।',
'View projects':'প্রজেক্ট দেখো','View résumé':'জীবনবৃত্তান্ত','Share':'শেয়ার','Email':'ইমেল','Developer lab':'ডেভেলপার ল্যাব','Terminal':'টার্মিনাল','Tech globe':'প্রযুক্তির গ্লোব','Clear':'মুছুন','Run':'চালাও','Pause':'বিরতি','Rotate':'ঘোরাও','Drag to rotate · Use arrow keys':'টেনে ঘোরাও অথবা অ্যারো কী ব্যবহার করো','Play game':'খেলা শুরু','Play again':'আবার খেলো','Resume':'চালিয়ে যাও','Tap or press':'ট্যাপ করো অথবা','to jump':'চেপে লাফ দাও','Collect coins · Dodge spikes':'কয়েন নাও · কাঁটা এড়াও',
'Arcade':'গেমস','My badges':'আমার ব্যাজ','Typing sprint':'টাইপিং পরীক্ষা','Developer quiz':'ডেভেলপার কুইজ','Memory match':'জোড়া মেলাও','Leaderboard':'লিডারবোর্ড','About me':'আমার পরিচয়',[p.about[0]]:'আমি ৭.৯ CGPA নিয়ে BCA শেষ করেছি। বর্তমানে MAKAUT-এ MCA পড়ছি।',[p.about[1]]:'আমি সফটওয়্যার, ওয়েব বা ব্যাকএন্ড ডেভেলপমেন্টে এন্ট্রি লেভেল কাজ খুঁজছি।','Howrah, West Bengal':'হাওড়া, পশ্চিমবঙ্গ','Technical skills':'প্রযুক্তিগত দক্ষতা','Languages':'ভাষা','Databases':'ডেটাবেস','Fundamentals':'মূল ধারণা','Tools & APIs':'টুল ও API','Currently learning · Roadmap':'এখন যা শিখছি · রোডম্যাপ','Selected projects':'নির্বাচিত প্রজেক্ট','All':'সব','Healthcare':'স্বাস্থ্যসেবা','Education':'শিক্ষা','Finance':'অর্থ','Find a project':'প্রজেক্ট বাছুন','Case study':'কেস স্টাডি','Watch demo':'ডেমো দেখো','Preview':'প্রিভিউ','Close preview':'প্রিভিউ বন্ধ','Architecture':'কাঠামো','Challenge':'সমস্যা','Implementation':'বাস্তবায়ন','Outcome':'ফলাফল','Source code':'সোর্স কোড','Visit live site':'সাইট দেখো',
[p.projects[0].summary]:'বয়স্কদের ওষুধের সময় মনে করায়। পরিবারের সদস্যরাও দেখতে পারেন কোন ওষুধ কখন খাওয়া হয়েছে।',[p.projects[1].summary]:'শিক্ষার্থী আর গৃহশিক্ষকদের যোগাযোগের প্ল্যাটফর্ম।',[p.projects[2].summary]:'মাসিক বিশ্লেষণসহ ব্যক্তিগত খরচের হিসাব।',
'Coding activity':'কোডিং পরিসংখ্যান','Refresh':'আপডেট','Public repos':'পাবলিক রিপো','Primary languages by repository':'রিপো অনুযায়ী প্রধান ভাষা','Recently updated':'সম্প্রতি আপডেট হয়েছে','Daily submissions · 30 days':'দৈনিক সাবমিশন · ৩০ দিন','Streak calendar · 13 weeks':'স্ট্রিক ক্যালেন্ডার · ১৩ সপ্তাহ','Select a day for details':'বিস্তারিত জানতে দিন বেছে নাও','problems solved':'সমস্যার সমাধান','Easy':'সহজ','Medium':'মাঝারি','Hard':'কঠিন',
[exp.description]:'ব্যাকএন্ড লজিক ও ডেটাবেস মডেল তৈরি করেছি। অথেন্টিকেশন নিয়ে কাজ করেছি এবং ভার্সন কন্ট্রোলে Git ব্যবহার করেছি।','Pursuing':'চলছে','Certification':'সার্টিফিকেশন','Soft skills':'ব্যক্তিগত দক্ষতা','Problem-solving':'সমস্যা সমাধান','Willingness to learn':'শেখার আগ্রহ','Communication':'যোগাযোগ','Time management':'সময় ব্যবস্থাপনা','Adaptability':'মানিয়ে নেওয়া','Teamwork':'দলগত কাজ','Get in touch':'যোগাযোগ করো',[p.contact]:'কাজের সুযোগ বা প্রজেক্ট নিয়ে কথা বলতে চাইলে বার্তা পাঠাও।','Name':'নাম','Message':'বার্তা','Send message':'পাঠাও','Request interview':'ইন্টারভিউয়ের অনুরোধ','Cancel interview request':'অনুরোধ বাতিল','Preferred interview time · IST':'পছন্দের সময় · ভারতীয় সময়','Request only. Wait for email confirmation.':'ইমেলে নিশ্চিতকরণের অপেক্ষা করো।','Save contact':'কন্ট্যাক্ট সেভ','Menu':'মেনু','Stats':'পরিসংখ্যান','Install app':'অ্যাপ ইনস্টল','Replay intro':'ইন্ট্রো দেখো','Back to top':'উপরে যাও','Quick actions':'দ্রুত নির্বাচন','Voice':'কণ্ঠস্বর','Professional overview':'পেশাগত পরিচয়','Explore case studies':'কেস স্টাডি দেখো','Download PDF':'PDF ডাউনলোড','Open PDF':'PDF খোলো','Ask résumé AI':'সিভি সহকারী','Share portfolio':'পোর্টফোলিও শেয়ার','Copy link':'লিঙ্ক কপি','Save QR':'QR সেভ','Achievements':'অর্জন','Open email app':'ইমেল খোলো'
};
const original=new WeakMap();
let bn=false;try{bn=localStorage.rsLang==='bn'}catch{}
function translate(node){
 if(node.nodeType!==3||!node.parentElement||node.parentElement.closest('script,style,pre,textarea,#output,#quick,#language,#results,#log,#suggestions,#target,#deck,#interest,.chips,#playarea'))return;
 const label=node.nodeValue.trim();if(!label)return;
 const source=original.get(node);
 if(source&&label!==dict[source])original.delete(node);
 const key=original.get(node)||label;
 if(!Object.hasOwn(dict,key))return;
 const next=bn?dict[key]:key;
 if(label!==next){original.set(node,key);node.nodeValue=node.nodeValue.replace(label,next)}
}
function traverse(el){
 if(el.nodeType===3)return translate(el);
 const walk=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);while(walk.nextNode())translate(walk.currentNode)
}
function apply(){
 document.documentElement.lang=bn?'bn':'en';
 $('#language').textContent=bn?'English':'বাংলা';
 traverse(document.body)
}
window.translateUI=apply;$('#language').onclick=()=>{bn=!bn;try{localStorage.rsLang=bn?'bn':'en'}catch{}apply()};
new MutationObserver(changes=>{if(bn)for(const change of changes)change.addedNodes.forEach(traverse)}).observe(document.body,{childList:true,subtree:true});
apply()
})();
