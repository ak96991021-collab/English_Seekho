(()=>{
/* naye words: har lesson mein 20 (1 naya level) */
const add=(i,s)=>s.split('|').forEach(x=>DATA[i].push(x.split(':')));
add(0,"Computer:کمپیوٹر|Laptop:لیپ ٹاپ|Keyboard:کی بورڈ|Mouse:ماؤس|Screen:اسکرین|Charger:چارجر|Battery:بیٹری|Bulb:بلب|Switch:سوئچ|Fridge:فریج|Oven:اوون|Iron:استری|Washing machine:کپڑے دھونے کی مشین|Toothbrush:دانتوں کا برش|Toothpaste:ٹوتھ پیسٹ|Sofa:صوفہ|Mat:چٹائی|Jug:جگ|Bowl:کٹورا|Tray:ٹرے");
add(1,"Parents:والدین|Family:خاندان|Bride:دلہن|Groom:دولہا|Orphan:یتیم|Boss:افسر|Manager:منتظم|Clerk:منشی|Chef:ماہر باورچی|Waiter:بیرا|Porter:قلی|Guard:چوکیدار|Journalist:صحافی|Dentist:دانتوں کا ڈاکٹر|Surgeon:سرجن|Principal:پرنسپل|Electrician:بجلی کا کاریگر|Plumber:نلکے کا کاریگر|Mechanic:مستری|Weaver:جولاہا");
const V="Accept:قبول کرنا:accepted accepted accepting|Add:شامل کرنا:added added adding|Agree:متفق ہونا:agreed agreed agreeing|Arrive:پہنچنا:arrived arrived arriving|Believe:یقین کرنا:believed believed believing|Borrow:ادھار لینا:borrowed borrowed borrowing|Lend:ادھار دینا:lent lent lending|Begin:آغاز کرنا:began begun beginning|Bite:دانت سے کاٹنا:bit bitten biting|Boil:ابالنا:boiled boiled boiling|Copy:نقل کرنا:copied copied copying|Decide:فیصلہ کرنا:decided decided deciding|Explain:سمجھانا:explained explained explaining|Follow:پیچھے چلنا:followed followed following|Hide:چھپانا:hid hidden hiding|Invite:دعوت دینا:invited invited inviting|Move:ہلانا:moved moved moving|Promise:وعدہ کرنا:promised promised promising|Shake:جھنجھوڑنا:shook shaken shaking|Drive:گاڑی چلانا:drove driven driving";
V.split('|').forEach(x=>{const[e,u,f]=x.split(':');DATA[2].push([e,u]);FORMS[e]=f.split(' ')});

/* 5 ki jagah jitne words utne level */
const LV=i=>Math.ceil(DATA[i].length/20);
lesson=i=>{
 clear();app.append(btn('Wapas',home),el('h2','',`Lesson ${i+1}: ${NAMES[i]}`));
 for(let l=0;l<LV(i);l++){const b=btn(`${l<S.lv[i]?'✅':l===S.lv[i]?'▶️':'🔒'} Level ${l+1}`,()=>practice(i,l),'opt');b.disabled=l>S.lv[i];app.append(b)}
 const f=btn('🏆 Final test (90% chahiye)',()=>test(i,-1),'opt');f.disabled=S.lv[i]<LV(i)&&!S.tr[i];app.append(f);
};
const oldHome=home;
home=()=>{oldHome();[...app.querySelectorAll('section.box')].slice(0,3).forEach((box,i)=>{const bar=box.querySelector('progress');bar.max=LV(i);bar.value=S.lv[i];box.querySelector('p').textContent=`${NAMES[i]}: ${S.lv[i]}/${LV(i)} level mukammal`})};

/* lambay jumle tukron mein */
const chunks=(t,n)=>{const out=[];let c='';(t.match(/\S+\s*/g)||[]).forEach(w=>{if(c&&(c+w).length>n){out.push(c);c=''}c+=w;if(/[.!?۔।]\s*$/.test(w)&&c.length>n/2){out.push(c);c=''}});if(c)out.push(c);return out};
const talk=(t,lang,v)=>chunks(t,160).forEach(p=>{const u=new SpeechSynthesisUtterance(p);u.lang=lang;u.rate=.9;if(v)u.voice=v;speechSynthesis.speak(u)});
const cache={};
async function translate(t,code){
 if(cache[code+t])return cache[code+t];
 const ai=await aiReady,out=[];
 for(const p of chunks(t,400)){
  let r='';
  if(ai)try{r=(await ai(`Translate into simple ${code==='ur'?'Urdu':'Hindi (Devanagari)'}. Reply with the translation only:\n\n${p}`)).text}catch(e){}
  if(!r){const j=await(await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(p)}&langpair=en|${code}`)).json();if(+j.responseStatus!==200)throw 0;r=j.responseData.translatedText}
  out.push(r.trim());
 }
 return cache[code+t]=out.join(' ');
}

/* Urdu awaaz: Urdu voice, warna Hindi voice */
const voices=()=>new Promise(res=>{if(speechSynthesis.getVoices().length)return res(speechSynthesis.getVoices());const d=()=>res(speechSynthesis.getVoices());speechSynthesis.addEventListener('voiceschanged',d,{once:true});setTimeout(d,1500)});
speakUrdu=async(ur,en,warn)=>{
 if(S.mute)return;
 try{
  speechSynthesis.cancel();
  const vs=await voices(),find=p=>vs.find(v=>v.lang.toLowerCase().startsWith(p));
  const u=find('ur');if(u)return talk(ur,'ur-PK',u);
  const h=find('hi');if(!h)return warn('Urdu/Hindi awaaz install nahi. Phone ki Text-to-speech settings se install karein.');
  en=en||(DATA.flat().find(w=>w[1]===ur)||[])[0];
  talk(await translate(en,'hi'),'hi-IN',h);
 }catch(e){warn('Urdu awaaz nahi chal saki.')}
};

$('sen').maxLength=3000;$('sen').rows=5;
const note=m=>$('note').textContent=m;
let prev=null;
const again=btn('🔈 Urdu suno',()=>prev&&speakUrdu(...prev,note));again.hidden=true;$('mean').after(again);
/* likhte hi tarjuma + har word ka meaning */
const list=el('p');list.style.cssText='color:var(--ink);white-space:pre-line';$('out').after(list);
let timer;
async function meanings(t){
 const dict={};
 DATA.flat().forEach(([e,u])=>dict[e.toLowerCase()]=u);
 Object.entries(FORMS).forEach(([base,f])=>f.forEach(x=>dict[x]=dict[x]||dict[base.toLowerCase()]));
 const lines=[];
 for(const w of [...new Set(t.toLowerCase().match(/[a-z']+/g)||[])].slice(0,30)){
  let u=dict[w];
  if(!u)try{u=await translate(w,'ur')}catch(e){u='meaning nahi mila'}
  if($('sen').value.trim()!==t)return;
  lines.push(`${w} = \u2067${u}\u2069`);list.textContent=lines.join('\n');
 }
}
async function show(speak){
 const t=$('sen').value.trim();if(!t)return;
 again.hidden=true;list.textContent='';note('Tarjuma ho raha hai...');
 try{
  const u=await translate(t,'ur');if($('sen').value.trim()!==t)return;
  $('out').textContent=u;note('Urdu matlab:');prev=[u,t];again.hidden=false;
  if(speak)speakUrdu(u,t,note);
 }catch(e){note('Poora tarjuma nahi mila. Internet check karein.')}
 meanings(t);
}
$('sen').oninput=()=>{clearTimeout(timer);$('out').textContent='';list.textContent='';note('');again.hidden=true;timer=setTimeout(()=>show(false),1500)};
$('mean').onclick=()=>{clearTimeout(timer);if(text())show(true)};
$('hear').onclick=()=>{const t=text();if(!t)return;if(S.mute)return note('Voice Off hai.');try{speechSynthesis.cancel();talk(t,'en-US')}catch(e){note('Voice dastiyab nahi.')}};
/* grammar samjhane ka behtar style */
const oldG=gLesson;
gLesson=i=>{oldG(i);const box=app.querySelector('.box');box.querySelectorAll('h3').forEach((h,k)=>{const c=el('div','tip');h.before(c);h.textContent=['💡','🎯','📍','🧩','✏️','⚠️'][k]+' '+h.textContent;c.append(h,c.nextElementSibling)});box.append(btn('🔊 Misaal suno',()=>say(G[i].e)))};

/* futuristic design */
const css=el('style');css.textContent=`
:root{--card:#ffffffd9;--pri:#5b3df5;--cy:#0891b2;--line:#5b3df522}
:root[data-theme=dark]{--bg:#090b22;--card:#171a42d9;--pri:#8b74ff;--cy:#22d3ee}
@media(prefers-color-scheme:dark){:root:not([data-theme=light]){--bg:#090b22;--card:#171a42d9;--cy:#22d3ee}}
body{background:radial-gradient(circle at 0 0,#7c3aed40,transparent 45%),radial-gradient(circle at 100% 25%,#06b6d433,transparent 45%),linear-gradient(var(--line) 1px,transparent 1px) 0 0/100% 44px,linear-gradient(90deg,var(--line) 1px,transparent 1px) 0 0/44px 100%,var(--bg)}
h1{background:linear-gradient(90deg,#6d28d9,#0891b2);box-shadow:0 0 28px #7c3aed88}
.box,.w{background:var(--card);border:1px solid var(--line);backdrop-filter:blur(12px)}
.box{border-top:3px solid var(--cy)}.w{border-bottom:3px solid var(--cy)}
button{background:linear-gradient(135deg,#6d28d9,#2563eb)}
.opt,.w{background:var(--card)}.opt{border:1px solid var(--pri)}
.opt.ok{background:var(--ok)}.opt.no{background:var(--no)}
button:not(:disabled):hover{box-shadow:0 0 18px #22d3ee88}
.tip{border-left:4px solid var(--cy);background:#22d3ee14;border-radius:12px;padding:2px 12px;margin:12px 0}`;
document.head.append(css);
home();
})();
