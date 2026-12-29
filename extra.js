data.journal||=[];data.quests||=['Walk normally','Climb stairs without support','First full pedal turn','First jog','First box jump (12 in)','14 in box jump','16 in box jump','Back to sport'].map((t,i)=>({id:i+1,t,d:''}));
let jedit=0,month=new Date(today()+'T00:00');
const q=s=>document.querySelectorAll(s);
function merge(h){if(h.start)data.start=h.start;for(const j of h.journal||[])if(!data.journal.some(x=>x.id===j.id))data.journal.push(j);for(const n of h.quests||[])if(!data.quests.some(x=>x.id===n.id))data.quests.unshift(n)}
const wins=()=>data.journal.filter(j=>j.a).map(j=>({d:j.date,t:j.a})).concat(data.quests.filter(x=>x.d&&!data.journal.some(j=>j.date===x.d)).map(x=>({d:x.d,t:x.t})));
const jcard=j=>`<div class="item"><div><b>${esc(j.date)}</b>${j.a?`<small class="p chip">🏆 ${esc(j.a)}</small>`:''}<small>${esc(j.t||'')}</small></div><button data-je="${+j.id}">Edit</button><button data-jd="${+j.id}">Delete</button></div>`;
function show(){
 bests();
 const n=data.start?Math.floor((Date.parse(today())-Date.parse(data.start))/864e5):-1;
 $('count').innerHTML=n<0?'':`<b>Day ${n}</b> · Week ${Math.floor(n/7)+1}`;
 $('timeline').innerHTML=[...data.journal].sort((a,b)=>b.date.localeCompare(a.date)).map(jcard).join('')||'<small>No entries yet.</small>';
 const y=month.getFullYear(),m=month.getMonth(),key=d=>`${y}-${String(m+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
 $('mname').textContent=month.toLocaleString('en',{month:'long',year:'numeric'});
 let g=['S','M','T','W','T','F','S'].map(d=>`<small>${d}</small>`).join('')+'<span></span>'.repeat(new Date(y,m,1).getDay());
 for(let d=1;d<=new Date(y,m+1,0).getDate();d++){const k=key(d);g+=`<button class="d" data-cal="${k}">${d}<br>${data.log.some(e=>e.date===k)?'●':''}${data.journal.some(j=>j.date===k)?'★':''}</button>`}
 $('cal').innerHTML=g;
 const G=[...new Set(['Comeback quest',...data.lists||[],...data.quests.map(z=>z.g||'Comeback quest')])];
 $('quests').innerHTML=G.map(g=>`<h2>${esc(g)}</h2>`+(data.quests.filter(z=>(z.g||'Comeback quest')===g).sort((a,b)=>(a.d||'9').localeCompare(b.d||'9')).map(z=>`<div class="item"><input type="checkbox" data-qt="${+z.id}" ${z.d?'checked':''} aria-label="Done"><div>${esc(z.t)}${z.d?' 🏅':''}<input type="date" data-qdate="${+z.id}" value="${esc(z.d)}" max="${today()}" aria-label="Completion date"></div><button data-qd="${+z.id}">Delete</button></div>`).join('')||'<small>No quests yet.</small>')+(g==='Comeback quest'?'':`<button data-ld="${esc(g)}">Delete list</button>`)).join('');
 const was=$('qlist').value;$('qlist').innerHTML=G.map(g=>`<option>${esc(g)}</option>`).join('');$('qlist').value=G.includes(was)?was:G[0];
 const yr=String(new Date().getFullYear()),L=data.log.filter(e=>e.date.startsWith(yr)),W=wins().filter(w=>w.d.startsWith(yr)),c={};
 L.forEach(e=>[...e.p].forEach(x=>c[x]=(c[x]||0)+1));
 $('year').innerHTML=`<p><b>${yr}</b>: ${new Set(L.map(e=>e.date)).size} workout days, ${L.length} exercises, ${data.journal.filter(j=>j.date.startsWith(yr)).length} journal entries, ${W.length} wins</p><small>Most trained: ${Object.keys(c).sort((a,b)=>c[b]-c[a]).slice(0,3).map(x=>M[x]).join(', ')||'nothing logged yet'}</small>`+W.sort((a,b)=>a.d.localeCompare(b.d)).map(w=>`<small>${esc(w.d)} · ${esc(w.t)}</small>`).join('');
}
function theme(){const l=data.theme!=='system';document.documentElement.dataset.theme=l?'light':'';$('theme').textContent='Colours: '+(l?'App':'System')}
$('theme').onclick=()=>{data.theme=data.theme==='system'?'app':'system';save();theme()};
$('jsave').onclick=()=>{const j={id:jedit||Date.now(),date:$('jdate').value,t:$('jt').value.trim(),a:$('ja').value.trim()};if(!j.date||!(j.t||j.a))return say('Write something first.');data.journal=data.journal.filter(x=>x.id!==j.id).concat(j);jedit=0;$('jt').value=$('ja').value='';$('jsave').textContent='Save entry';save();show();say('Journal saved.')};
$('jar').onclick=()=>{const w=wins();$('win').textContent=w.length?(x=>`${x.t} (${x.d})`)(w[Math.random()*w.length|0]):'Add your first achievement to fill the jar.'};
$('qadd').onclick=()=>{const t=$('qn').value.trim();if(!t)return;data.quests.push({id:Date.now(),t,d:'',g:$('qlist').value});$('qn').value='';save();show()};
for(const [id,s] of [['prev',-1],['next',1]])$(id).onclick=()=>{month=new Date(month.getFullYear(),month.getMonth()+s,1);show()};
document.addEventListener('change',e=>{const day=e.target.dataset.qdate;if(day){data.quests.find(x=>x.id==day).d=e.target.value;save();show()}const id=e.target.dataset.qt;if(id){data.quests.find(x=>x.id==id).d=e.target.checked?today():'';save();show()}});
document.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;const{tab,je,jd,cal,sure}=t.dataset;
 if(tab){q('section').forEach(s=>s.hidden=s.id!==tab);q('nav button').forEach(b=>b.classList.toggle('on',b===t));show()}
 if(je){const j=data.journal.find(x=>x.id==je);jedit=j.id;$('jdate').value=j.date;$('jt').value=j.t;$('ja').value=j.a;$('jsave').textContent='Save changes';q('[data-tab=journal]')[0].click();scrollTo(0,0)}
 if(jd){if(sure){data.journal=data.journal.filter(x=>x.id!=jd);save();show()}else{t.dataset.sure=1;t.textContent='Confirm'}}
 if(cal){$('date').value=cal;$('jdate').value=cal;draw();$('picked').innerHTML=`<h2>${cal}</h2>`+(data.log.filter(x=>x.date===cal).map(x=>`<div class="item"><div>${esc(x.n)}<small>${amount(x)}</small></div><button data-edit="${+x.id}">Edit</button></div>`).join('')+data.journal.filter(j=>j.date===cal).map(jcard).join('')||'<small>Nothing on this day.</small>')}
});
if(window.SEED)merge(SEED);
$('jdate').value=today();theme();show();
$('ladd').onclick=()=>{const n=$('ln').value.trim();if(!n)return;(data.lists||=[]).push(n);$('ln').value='';save();show();$('qlist').value=n};
document.addEventListener('click',e=>{const b=e.target.closest('button'),{qd,ld,sure}=b?b.dataset:{};if(!qd&&!ld)return;if(!sure){b.dataset.sure=1;b.textContent='Tap to confirm';return}if(qd)data.quests=data.quests.filter(z=>z.id!=qd);else{data.lists=(data.lists||[]).filter(n=>n!==ld);data.quests=data.quests.filter(z=>z.g!==ld)}save();show()});
function bests(){
 const names=[...new Set(data.log.map(e=>e.n))].sort();
 $('pbs').innerHTML=names.map(n=>{const L=data.log.filter(e=>e.n===n),top=f=>L.reduce((a,b)=>f(b)>f(a)?b:a),w=top(e=>e.kg*1000+e.reps),r=top(e=>e.reps),b=top(e=>+e.bx||0),u=r.f.includes('h')?'seconds':'reps';
  return`<div class="item"><div><b>${esc(n)}</b>${w.kg?`<small>Heaviest: ${+w.kg} kg × ${+w.reps} on ${esc(w.date)}</small>`:''}<small>Most ${u}: ${+r.reps} on ${esc(r.date)}</small>${b.bx?`<small>Highest box: ${+b.bx} in on ${esc(b.date)}</small>`:''}</div></div>`}).join('')||'<small>Log a workout and your bests will appear here.</small>';
}
