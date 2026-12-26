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
const KEY='liftlog-v1',$=id=>document.getElementById(id);
let data={bw:0,custom:[],log:[]},canSave=true;
try{const s=localStorage.getItem(KEY);if(s)data={...data,...JSON.parse(s)}}catch(e){canSave=false}
const save=()=>{if(!canSave)return $('msg').textContent='Saving is off: stored data could not be read.';try{localStorage.setItem(KEY,JSON.stringify(data))}catch(e){$('msg').textContent='Could not save. Free some space and try again.'}};
const all=()=>BASE.split('\n').map(l=>{const[n,p,s,m,f='']=l.split('|');return{n,p,s,m:+m,f}}).concat(data.custom);
const find=n=>all().find(x=>x.n.toLowerCase()===n.trim().toLowerCase());
const esc=t=>String(t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const today=()=>{const d=new Date();return new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10)};
function kcal(e){if(!data.bw)return 0;const side=e.f.includes('u')?2:1,work=e.sets*e.reps*(e.f.includes('h')?1:3)*side,rest=(e.sets-1)*e.rest;return e.m*3.5*data.bw/200*(work+rest)/60}
function draw(){
 $('list').innerHTML=all().map(x=>`<option value="${esc(x.n)}">`).join('');
 const rows=data.log.filter(e=>e.date===$('date').value);
 $('day').innerHTML=rows.map(e=>`<div class="item"><div>${esc(e.n)}<small>${+e.sets} × ${+e.reps}${e.f.includes('h')?' s':''}${e.f.includes('u')?' each side':''}, ${+e.kg} kg, about ${Math.round(kcal(e))} kcal</small></div><button data-del="${+e.id}">Delete</button></div>`).join('')||'<small>Nothing logged yet. Add your first exercise above.</small>';
 const cal=rows.reduce((a,e)=>a+kcal(e),0),vol=rows.reduce((a,e)=>a+(e.f.includes('h')?0:e.sets*e.reps*e.kg*(e.f.includes('u')?2:1)),0);
 $('totals').innerHTML=(data.bw?`<b>About ${Math.round(cal)} kcal</b>`:'<b>Enter body weight to see calories</b>')+`, ${Math.round(vol)} kg total volume`;
 const P=new Set(rows.flatMap(e=>[...e.p])),S=new Set(rows.flatMap(e=>[...e.s]).filter(c=>!P.has(c)));
 $('muscles').innerHTML=[...P].map(c=>`<span class="chip p">${M[c]}</span>`).join('')+[...S].map(c=>`<span class="chip">${M[c]}</span>`).join('')+(P.size?'<small>Yellow is main work, outlined is supporting.</small>':'<small>None yet.</small>');
 $('hist').innerHTML=[...new Set(data.log.map(e=>e.date))].sort().reverse().map(d=>`<button data-day="${esc(d)}">${esc(d)} (${data.log.filter(e=>e.date===d).length} exercises)</button>`).join('');
}
$('ex').oninput=()=>{const x=find($('ex').value);$('hint').textContent='';if(!x)return;$('rl').textContent=(x.f.includes('h')?'Seconds':'Reps')+(x.f.includes('u')?' (each side)':'');
 const l=[...data.log].reverse().find(e=>e.n===x.n);if(l){$('sets').value=l.sets;$('reps').value=l.reps;$('kg').value=l.kg;$('rest').value=l.rest;$('hint').textContent='Filled from your last entry on '+l.date}else if(x.f.includes('h'))$('reps').value=30;else $('reps').value=10};
$('add').onclick=()=>{const x=find($('ex').value),v=['sets','reps','kg','rest'].map(i=>+$(i).value);
 if(!x||!$('date').value||v[0]<1||v[1]<1||v[2]<0||v[3]<0)return $('msg').textContent='Pick an exercise from the list and check the numbers.';
 data.log.push({...x,id:Date.now(),date:$('date').value,sets:v[0],reps:v[1],kg:v[2],rest:v[3]});$('msg').textContent='Added '+x.n;$('ex').value='';save();draw()};
document.onclick=e=>{const{del,day}=e.target.dataset;if(del&&e.target.dataset.sure){data.log=data.log.filter(x=>x.id!=del);save();draw()}else if(del){e.target.dataset.sure=1;e.target.textContent='Tap to confirm'}if(day){$('date').value=day;draw();scrollTo(0,0)}};
$('bw').onchange=()=>{data.bw=+$('bw').value;save();draw()};$('date').onchange=draw;
$('np').innerHTML=Object.entries(M).map(([k,v])=>`<option value="${k}">${v}</option>`).join('');$('ns').innerHTML='<option value="">None</option>'+$('np').innerHTML;
$('save').onclick=()=>{const n=$('nn').value.trim();if(!n||find(n))return $('msg').textContent='Enter a new, unused name.';data.custom.push({n,p:$('np').value,s:$('ns').value,m:3.5,f:$('nt').value});$('nn').value='';$('ex').value=n;$('msg').textContent='Saved '+n;save();draw()};
$('exp').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(data)],{type:'application/json'}));a.download='liftlog-backup-'+today()+'.json';a.click()};
$('imp').onchange=async e=>{try{const d=JSON.parse(await e.target.files[0].text());if(!Array.isArray(d.log)||!Array.isArray(d.custom))throw 0;data=d;canSave=true;save();$('bw').value=data.bw||'';draw();$('msg').textContent='Backup restored.'}catch(x){$('msg').textContent='That file is not a Lift log backup.'}};
$('date').value=today();$('bw').value=data.bw||'';draw();
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js');
navigator.storage?.persist?.();
