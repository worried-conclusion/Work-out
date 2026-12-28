const M={Q:'Quadriceps',H:'Hamstrings',G:'Glutes',M:'Hip abductors',A:'Adductors',F:'Hip flexors',R:'Hip rotators',C:'Calves',T:'Shin (tibialis)',B:'Abs and core',O:'Obliques',L:'Lower back',U:'Upper back',X:'Trapezius',D:'Shoulders',P:'Chest',S:'Serratus',E:'Triceps',I:'Biceps',K:'Ankle and balance stabilisers'};
// name|main|second|MET|flags: h=hold, u=each side
const BASE=`Squat|QG|AB|5
Back squat|QG|ABL|5
Banded squat|QG|M|3.5
Sumo squat|QGA|H|5
Spanish squat|Q|G|3.5
Split squat|QG|A|5|u
Single-leg squat|QG|MK|5|u
Single-leg quarter squat|Q|GK|3.5|u
Box sit|Q|G|3.5|h
Wall sit|Q|G|3.5|h
Wall sit with adductor squeeze|QA|G|3.5|h
Wall sit with calf raise|QC|G|3.5
Static lunge|QG|H|3.5|u
Lunge hold|QG|H|3.5|hu
Forward lunge|QG|H|3.5|u
Reverse lunge|GQ|H|3.5|u
Diagonal lunge|QG|A|5|u
Curtsy lunge|GM|QA|5|u
Lunge walk|QG|H|5
Lunge pulses to knee drive|QG|F|5|u
Step up|QG|C|5|u
Step down|Q|GM|3.5|u
Lateral step up|QGM|A|5|u
Lateral step down|QM|G|3.5|u
Skater jump|GQM|CK|6
Hip thrust|G|H|5
Bridge|G|HB|3.5
Banded bridge|GM|H|3.5
Abductor bridge|GM|H|3.5
Single-leg bridge|GH|B|3.5|u
Heel bridge|HG|B|3.5
Single-leg heel bridge|HG|B|3.5|u
Bridge march|GH|BF|3.5
Bridge hold|G|HB|2.8|h
Swiss ball single-leg bridge|GH|B|3.5|u
RDL|HG|L|5
Adductor RDL|HA|GL|5
Single-leg adductor RDL|HA|GK|5|u
Single-leg deadlift|HG|LK|5|u
Modified deadlift|HG|QL|5
Hamstring curl|H|C|3.5
Single-leg hamstring curl|H|C|3.5|u
Swiss ball hamstring curl|H|GB|3.5
Hamstring slides|H|GB|3.5
Hamstring iso hold|H|G|2.8|h
Leg extension|Q||3.5
Single-leg leg extension|Q||3.5|u
Leg extension hold|Q||2.8|h
Leg extension with adductor squeeze|QA||3.5
TKE|Q||2.8|u
Knee press|Q||2.8
Heel press|H|G|2.8
Adductor squeeze|A||2.8|h
SLR lying|FQ|B|2.8|u
SLR standing|FQ|MK|2.8|u
SLR hold|FQ|B|2.8|hu
SLR adduction|A|F|2.8|u
Standing psoas march iso hold|F|BK|2.8|hu
Marches|F|B|2.8
Clamshell|MR|G|2.8|u
Standing clamshell|MR|GK|2.8|u
Side plank clamshell|OMR|G|3.5|u
Fire hydrants|MG|R|2.8|u
Monster walk|MG|Q|3.5
Glute walk|GM|Q|3.5
Abduction iso hold|M|G|2.8|hu
Hip aeroplane|GMR|HK|2.8|u
Lying hip external rotation|R|M|2.8|u
Seated hip external rotation|R|M|2.8|u
Seated hip internal rotation|R||2.8|u
Hip circles|FRM||2.8
Hip 90-90|R|M|2.8
Hip open and close|RA|F|2.8
Hip rock|AR||2.8
Adductor rock|A|R|2.8
Calf raise|C||3.5
Single-leg calf raise|C|K|3.5|u
Seated heel raise|C||2.8
Soleus raise|C||3.5
Calf raise hold|C|K|2.8|h
Tibialis raise|T||2.8
Forefoot elevation iso hold|T|C|2.8|h
Knee to wall|C|K|2.8|u
Single-leg standing|K|MC|2.8|hu
Basketball standing|K|C|2.8|h
Bosu ball standing|K|CQ|2.8|h
Sumo standing|AG|Q|2.8|h
Y balance|KM|GQ|3.5|u
Plank|B|DG|2.8|h
Side plank with row|OU|DI|3.5|u
Dead bug|B|F|2.8
Swiss ball dead bug|B|FO|3.5
Bird dog|BL|GD|2.8|u
Russian twist|O|BF|3.5
Side bend|O|L|3.5|u
Forward bend with plate|HL|G|3.5
Trunk rotations|O|B|2.8
Wood chopper|OB|D|3.5|u
Wood chopper to knee drive|OB|FD|5|u
Pallof press|OB|D|3.5|u
Front press|DE|XB|3.5
Single-leg front press|DE|BK|3.5|u
Single-leg front press to knee drive|DF|BK|3.5|u
Arnold press|DE|X|3.5
Kneeling shoulder press|DE|B|3.5
Chest press with internal rotation|P|DE|3.5
Serratus pullover|SU|PB|3.5
Single-arm pullover|US|PB|3.5|u
Scaption|D|SX|3.5
Shrugs|X||3.5
Single-arm row|U|I|3.5|u
Seated row|U|IX|3.5
Runner's start|GQ|FC|5|u
Banded runner's start|GQ|FM|5|u`;
M.W='Forearms';M.N='Neck';
const KEY='liftlog-v1',$=id=>document.getElementById(id);
let data={custom:[],log:[]},canSave=true;
try{const s=localStorage.getItem(KEY);if(s)data={...data,...JSON.parse(s)}}catch(e){canSave=false}
const say=t=>$('msg').textContent=t;
const save=()=>{if(!canSave)return say('Saving is off: stored data could not be read.');try{localStorage.setItem(KEY,JSON.stringify(data))}catch(e){say('Could not save. Free some space and try again.')}};
const fixed=BASE.split('\n').map(l=>{const[n,p,s,,f='']=l.split('|');return{n,p,s,f}}).concat(LIB.map(([n,p,s,f,i])=>({n,p,s,f,i})));
const all=()=>fixed.concat(data.custom);
const find=n=>all().find(x=>x.n.toLowerCase()===n.trim().toLowerCase());
const esc=t=>String(t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const today=()=>{const d=new Date();return new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10)};
// stick figures: [pattern, head x, head y, limbs]
const POSES=[
[/side plank/i,14,28,'M18 32L56 52M22 34V52H32M24 34L26 16'],
[/plank|push.?up/i,12,30,'M17 33L38 40L58 52M20 35V52H28'],
[/bridge|thrust/i,10,46,'M15 49L34 34L46 36V54M16 52H34'],
[/dead bug|crunch|sit.?up|slr|lying|leg raise|russian/i,12,44,'M17 48H36L42 30L54 30M36 48L56 40M24 47V28'],
[/bird|hydrant|kneel/i,14,24,'M19 28L40 30V52H50M22 29V52M40 30L58 22'],
[/wall sit|box sit|seated|extension/i,22,12,'M22 18V38H42V56M22 24L36 30'],
[/lunge|split|step/i,32,9,'M32 15V34L46 40V56M32 34L22 48L8 52M32 20L40 32'],
[/squat|knee press/i,36,12,'M33 17L24 36L42 40L36 56M32 22L50 24'],
[/deadlift|rdl|hinge|good morning|forward bend/i,48,20,'M43 23L22 30L28 44L26 56M38 25L40 44M34 44H46'],
[/row|pullover|pull.?up|pulldown|pull.?down/i,30,10,'M30 16V36L22 56M30 36L40 56M30 22L44 28L34 32M46 8V34'],
[/curl/i,32,9,'M32 15V36L24 56M32 36L40 56M32 20L40 32L46 22'],
[/press|shrug|scaption|raise$|fly|flye/i,32,14,'M32 20V38L24 58M32 38L40 58M32 24L20 20V6M32 24L44 20V6'],
[/jump|skater|hop|bound/i,32,8,'M32 14V32L20 42L24 52M32 32L46 40L42 52M32 18L16 8M32 18L48 8'],
[/calf|heel|tibialis|ankle/i,32,9,'M32 15V34L30 50L36 56M32 34L36 50L44 56M32 20L42 30'],
[/balance|standing|single|clam|hip|walk|march/i,32,9,'M32 15V36V58M32 36L46 40L44 52M32 22L16 26M32 22L48 26']];
const fig=n=>{const p=POSES.find(q=>q[0].test(n))||[0,32,9,'M32 15V36L24 58M32 36L40 58M32 20L22 34M32 20L42 34'];return`<svg viewBox="0 0 64 64" class="fig" aria-hidden="true"><circle cx="${p[1]}" cy="${p[2]}" r="5"/><path d="${p[3]}"/></svg>`};
const chips=(p,s)=>[...p].map(c=>`<span class="chip p">${M[c]}</span>`).join('')+[...s].map(c=>`<span class="chip">${M[c]}</span>`).join('');
const amount=e=>`${e.q?e.q+', ':''}${e.bx?e.bx+' in box, ':''}${+e.sets} × ${+e.reps}${e.f.includes('h')?' s':''}${e.f.includes('u')?' each side':''}${+e.kg?', '+ +e.kg+' kg':''}`;
function draw(){
 const rows=data.log.filter(e=>e.date===$('date').value);
 $('day').innerHTML=rows.map(e=>`<div class="item">${fig(e.n)}<div><b>${esc(e.n)}</b><small>${amount(e)}</small>${chips(e.p,e.s)}</div><button data-edit="${+e.id}">Edit</button><button data-del="${+e.id}">Delete</button></div>`).join('')||'<small>Nothing logged yet. Add your first exercise above.</small>';
 const P=new Set(rows.flatMap(e=>[...e.p])),S=new Set(rows.flatMap(e=>[...e.s]).filter(c=>!P.has(c)));
 $('muscles').innerHTML=chips(P,S)+(P.size?'<small>Yellow is main work, outlined is supporting.</small>':'<small>None yet.</small>');
}
const options=()=>$('list').innerHTML=all().map(x=>`<option value="${esc(x.n)}">`).join('');
$('ex').oninput=()=>{const x=find($('ex').value);if(!x)return $('preview').innerHTML='';
 $('rl').textContent=(x.f.includes('h')?'Seconds':'Reps')+(x.f.includes('u')?' (each side)':'');
 const l=[...data.log].reverse().find(e=>e.n===x.n);$('sets').value=l?l.sets:3;$('reps').value=l?l.reps:x.f.includes('h')?30:10;$('kg').value=l?l.kg:0;
 $('eq').value=l?.q||'';$('box').value=l?.bx||'';boxRow(x.n);$('preview').innerHTML=fig(x.n)+(x.i?`<img alt="" src="https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/${encodeURI(x.i)}">`:'')+'<div>'+chips(x.p,x.s)+'</div>'};
document.addEventListener('error',e=>{if(e.target.tagName==='IMG')e.target.remove()},true);
$('add').onclick=()=>{const x=find($('ex').value),[sets,reps,kg]=['sets','reps','kg'].map(i=>+$(i).value);
 if(!x||!$('date').value||sets<1||reps<1||kg<0)return say('Pick an exercise from the list and check the numbers.');
 const rec={n:x.n,p:x.p,s:x.s,f:x.f,id:editing||Date.now(),date:$('date').value,sets,reps,kg,q:$('eq').value,bx:$('boxrow').hidden?'':$('box').value};const at=data.log.findIndex(e=>e.id===editing);at<0?data.log.push(rec):data.log[at]=rec;say((editing?'Updated ':'Added ')+x.n);editing=0;$('add').textContent='Add exercise';$('ex').value='';$('preview').innerHTML='';save();draw()};
document.onclick=e=>{const{del,day,sure}=e.target.dataset;if(del&&sure){data.log=data.log.filter(x=>x.id!=del);save();draw()}else if(del){e.target.dataset.sure=1;e.target.textContent='Tap to confirm'}if(day){$('date').value=day;draw();scrollTo(0,0)}};
$('date').onchange=draw;
$('np').innerHTML=Object.entries(M).map(([k,v])=>`<option value="${k}">${v}</option>`).join('');$('ns').innerHTML='<option value="">None</option>'+$('np').innerHTML;
$('save').onclick=()=>{const n=$('nn').value.trim();if(!n||find(n))return say('Enter a new, unused name.');data.custom.push({n,p:$('np').value,s:$('ns').value,f:$('nt').value});$('nn').value='';$('ex').value=n;save();options();$('ex').oninput();say('Saved '+n)};
$('exp').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(data)],{type:'application/json'}));a.download='liftlog-backup-'+today()+'.json';a.click()};
$('imp').onchange=async e=>{try{const d=JSON.parse(await e.target.files[0].text());if(d.merge){merge(d);save();theme();show();return say('History added.')}if(!Array.isArray(d.log)||!Array.isArray(d.custom))throw 0;data=d;canSave=true;save();options();draw();theme();show();say('Backup restored.')}catch(x){say('That file is not a Lift log backup.')}};
$('date').value=today();options();draw();
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js');
navigator.storage?.persist?.();

let editing=0;
function boxRow(n){const j=/box|jump|step|hop|depth/i.test(n);$('boxrow').hidden=!j;$('jumpnote').hidden=!/jump|hop|depth|bound/i.test(n)}
document.addEventListener('click',e=>{const id=e.target.dataset.edit;if(!id)return;const r=data.log.find(x=>x.id==id);$('ex').value=r.n;$('date').value=r.date;$('ex').oninput();for(const k of ['sets','reps','kg'])$(k).value=r[k];$('eq').value=r.q||'';$('box').value=r.bx||'';editing=r.id;$('add').textContent='Save changes';document.querySelector('[data-tab=log]').click();draw();scrollTo(0,0)});
