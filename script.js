const $=s=>document.querySelector(s),SL=['early','bf','mid','lunch','eve','dinner','bed'];
const SN={early:'Early morning',bf:'Breakfast',mid:'Mid-morning',lunch:'Lunch',eve:'Evening snack',dinner:'Dinner',bed:'Bedtime (optional)'};
const SI={early:'cup-hot',bf:'egg-fried',mid:'apple',lunch:'basket',eve:'cup-straw',dinner:'moon-stars',bed:'moon'};
// name|kcal|protein|carbs|fat|portion|type(v/e/n)|ingredients(item:grams per person)
const RAW={
early:`Warm water, lemon & honey|25|0|6|0|1 glass|v|lemon:20
Sattu drink (jeera, lemon)|120|7|18|2|1 glass|v|sattu:25,lemon:10
Soaked almonds & methi water|45|2|2|4|5 almonds|v|almonds:8
Amla juice with tulsi|30|0|7|0|1 small glass|v|amla:40
Jeera-ajwain water|10|0|2|0|1 glass|v|spices:3`,
bf:`Aloo paratha with curd|380|10|52|14|1 paratha + 100g curd|v|wheat:70,potato:80,curd:100,oil:5
Besan chilla with mint chutney|260|13|30|9|2 chillas|v|besan:60,onion:30,oil:5
Poha with peanuts|280|7|48|7|1 plate|v|poha:70,peanuts:10,onion:30,oil:5
Vegetable upma|270|7|44|8|1 bowl|v|suji:60,mixedveg:60,oil:5
Dalia (vegetable)|250|9|42|5|1 bowl|v|dalia:60,mixedveg:60,oil:4
Moong dal chilla|240|14|28|8|2 chillas|v|moongdal:60,onion:20,oil:5
Vegetable sandwich (brown bread)|250|9|38|7|2 slices|v|bread:60,tomato:30,onion:20
Idli and sambar|260|9|50|3|3 idli + 1 bowl|v|rice:50,urad:20,toordal:25,mixedveg:40
Egg bhurji with roti|330|18|28|16|2 eggs + 1 roti|e|egg:100,wheat:30,onion:30,oil:5
Boiled eggs with toast|300|18|26|14|2 eggs + 1 toast|e|egg:100,bread:30
Masala omelette with roti|340|17|27|17|2-egg omelette + roti|e|egg:100,wheat:30,onion:30,oil:5`,
mid:`Seasonal fruit (@F)|90|1|22|0|1 bowl|v|@F:150
Roasted chana & makhana|110|5|15|3|30 g|v|makhana:15,chana:15
Buttermilk (chaas)|50|3|5|2|1 glass|v|curd:80
Handful of nuts|120|4|5|10|25 g|v|almonds:15,peanuts:10
Seasonal fruit & curd|130|5|24|2|1 bowl|v|@F:100,curd:80`,
eve:`Sprouts chaat|130|8|20|2|1 bowl|v|moongdal:50,onion:20,tomato:20,lemon:5
Roasted makhana|100|3|18|2|30 g|v|makhana:30
Roasted chana with tea|130|7|18|3|40 g + 1 cup|v|chana:40,milk:60,tea:2
Baked vegetable cutlet|150|4|22|5|2 pieces|v|potato:60,mixedveg:40,oil:3
Dhokla with chutney|140|6|22|3|3 pieces|v|besan:50,curd:30
Boiled egg chaat|140|10|8|8|2 eggs|e|egg:100,onion:20,tomato:20,lemon:5
Clear chicken soup|110|12|6|4|1 bowl|n|chicken:80,mixedveg:30`,
lunch:`Roti, seasonal sabzi & dal|520|18|78|14|3 roti + sabzi + dal|v|wheat:90,mixedveg:120,toordal:40,oil:8
Rice, rajma & salad|540|19|88|10|1 cup rice + rajma|v|rice:70,rajma:50,onion:30,tomato:40
Kadhi chawal|510|14|80|13|kadhi + 1 cup rice|v|rice:70,curd:100,besan:25,oil:6
Chana masala with roti|530|20|78|14|2 roti + chana|v|wheat:60,chana:60,onion:30,tomato:40,oil:8
Lauki chana dal with roti|470|18|72|10|2 roti + sabzi|v|wheat:60,lauki:150,chanadal:50,oil:6
Bhindi masala, dal & roti|480|15|68|15|2 roti + bhindi + dal|v|wheat:60,bhindi:120,toordal:40,oil:10
Aloo gobhi with roti & curd|480|13|72|14|2 roti + sabzi + curd|v|wheat:60,potato:60,gobhi:100,curd:80,oil:8
Vegetable pulao & raita|490|12|78|13|1 plate + raita|v|rice:80,mixedveg:80,curd:80,oil:8
Dal, rice, roti & curd|530|20|84|11|1 each|v|rice:60,wheat:40,toordal:50,curd:80,oil:5
Chicken curry with rice|580|36|66|18|150 g chicken + rice|n|chicken:150,rice:70,onion:40,tomato:40,oil:10
Homemade chicken pulao & raita|600|34|74|17|1 plate|n|chicken:120,rice:80,curd:80,oil:10
Fish curry with rice|540|34|64|14|120 g fish + rice|n|fish:130,rice:70,onion:30,tomato:40,oil:10
Egg curry with roti|510|24|60|18|2 eggs + 2 roti|e|egg:100,wheat:60,onion:40,tomato:40,oil:10
Chicken stew with roti|500|35|50|16|130 g chicken + 2 roti|n|chicken:130,wheat:50,mixedveg:80,oil:7
Fish fry (shallow) with roti & salad|520|32|45|22|1 piece + 2 roti|n|fish:130,wheat:60,oil:12`,
dinner:`Roti with mixed vegetable curry|420|13|62|13|3 roti + curry|v|wheat:90,mixedveg:150,oil:8
Moong dal khichdi with curd|400|17|62|8|1 bowl + curd|v|rice:50,moongdal:40,curd:80,ghee:5
Paneer bhurji with roti|450|22|42|20|100 g paneer + 2 roti|v|paneer:100,wheat:60,onion:30,tomato:30,oil:6
Vegetable dalia (dinner)|350|12|58|7|1.5 bowl|v|dalia:70,mixedveg:100,oil:5
Dal & seasonal sabzi with roti|430|17|64|11|2 roti + dal + sabzi|v|wheat:60,toordal:40,mixedveg:120,oil:7
Light vegetable pulao|380|10|64|9|1 plate|v|rice:80,mixedveg:100,oil:6
Chicken curry with roti|480|34|42|18|130 g chicken + 2 roti|n|chicken:130,wheat:60,onion:30,tomato:30,oil:8
Egg bhurji, roti & salad|430|22|36|20|2 eggs + 2 roti|e|egg:100,wheat:60,onion:30,tomato:30,oil:6
Grilled chicken with sautéed veg|380|38|14|18|150 g chicken|n|chicken:150,mixedveg:100,oil:6
Grilled fish with veg & roti|400|32|30|15|130 g fish + 1 roti|n|fish:130,mixedveg:100,wheat:30,oil:5`,
bed:`Warm turmeric milk|110|6|10|5|1 glass|v|milk:200,spices:2
Warm milk|100|6|9|4|1 glass|v|milk:200
Tulsi-ginger herbal tea|5|0|1|0|1 cup|v|tea:2`};
const L={};for(const s in RAW)L[s]=RAW[s].split('\n').map(r=>{const a=r.split('|');return{name:a[0],c:+a[1],p:+a[2],cb:+a[3],f:+a[4],po:a[5],t:a[6],ing:Object.fromEntries(a[7].split(',').map(x=>{const y=x.split(':');return[y[0],+y[1]]}))}});
const CAT={Vegetables:'potato onion tomato gobhi lauki bhindi palak matar gajar tinda kaddu tori bhutta',Fruits:'lemon amla guava orange apple papaya mango watermelon muskmelon litchi jamun pear pomegranate banana','Grains and cereals':'wheat rice dalia poha suji besan bread','Pulses and legumes':'rajma chana chanadal moongdal toordal urad sattu','Dairy products':'curd milk paneer ghee',Eggs:'egg',Chicken:'chicken',Fish:'fish','Nuts and seeds':'almonds peanuts makhana'};
const SEAS=[{n:'Winter',f:['guava','orange','apple','papaya','amla'],v:['gobhi','matar','palak','gajar']},{n:'Summer',f:['mango','watermelon','muskmelon','litchi'],v:['lauki','tinda','kaddu']},{n:'Monsoon',f:['jamun','pear','apple','pomegranate','banana'],v:['bhindi','tori','bhutta']}];
const GN={1:'बाल गोविंद परिवार',2:'जय गोविंद परिवार'};const SAMPLE=[{id:1,name:'श्रीमती प्रतावी देवी',age:70,g:'Female',h:155,w:58,act:'Low',pref:'veg',goal:'Maintain Weight',al:'',grp:1},{id:2,name:'श्री बाल गोविंद चौधरी',age:50,g:'Male',h:170,w:74,act:'Moderate',pref:'nonveg',goal:'Weight Loss',al:'',grp:1},{id:3,name:'श्रीमती कन्यावती चौधरी',age:46,g:'Female',h:156,w:62,act:'Moderate',pref:'veg',goal:'Maintain Weight',al:'',grp:1},{id:4,name:'प्रियंका चौधरी',age:22,g:'Female',h:160,w:52,act:'Moderate',pref:'egg',goal:'General Fitness',al:'',grp:1},{id:5,name:'नेमिका चौधरी',age:18,g:'Female',h:158,w:48,act:'Moderate',pref:'veg',goal:'Weight Gain',al:'',grp:1},{id:6,name:'विपिन चौधरी',age:24,g:'Male',h:174,w:68,act:'High',pref:'nonveg',goal:'General Fitness',al:'',grp:1},{id:7,name:'विशाल चौधरी',age:20,g:'Male',h:172,w:62,act:'High',pref:'nonveg',goal:'Weight Gain',al:'',grp:1},{id:8,name:'प्रीति चौधरी',age:16,g:'Female',h:155,w:45,act:'Moderate',pref:'veg',goal:'General Fitness',al:'',grp:1},{id:9,name:'श्री जय गोविंद चौधरी',age:47,g:'Male',h:168,w:72,act:'Moderate',pref:'nonveg',goal:'Weight Loss',al:'',grp:2},{id:10,name:'श्रीमती इंद्रावती चौधरी',age:43,g:'Female',h:154,w:60,act:'Moderate',pref:'veg',goal:'Maintain Weight',al:'',grp:2},{id:11,name:'बृजेश चौधरी',age:25,g:'Male',h:173,w:70,act:'High',pref:'nonveg',goal:'General Fitness',al:'',grp:2},{id:12,name:'विकास चौधरी',age:21,g:'Male',h:170,w:64,act:'High',pref:'nonveg',goal:'Weight Gain',al:'',grp:2},{id:13,name:'विनय चौधरी',age:17,g:'Male',h:168,w:56,act:'Moderate',pref:'veg',goal:'General Fitness',al:'',grp:2}];
const PL={veg:'Vegetarian',egg:'Eggetarian',nonveg:'Non-vegetarian'};
let S=JSON.parse(localStorage.getItem('pa2')||'null'),CH={},MM;
let syncT;const save=()=>{localStorage.setItem('pa2',JSON.stringify(S));clearTimeout(syncT);if(S&&S.sheet)syncT=setTimeout(push,3000)};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const R=()=>{S.seed=(S.seed+0x6D2B79F5)|0;let t=S.seed;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296};
const me=()=>S.members.find(m=>m.id==S.sel)||S.members[0];
const sd=d=>new Date(S.start+'T12:00:00').getTime()+(d-1)*864e5;
const dt=d=>new Date(sd(d)).toLocaleDateString('hi-IN',{weekday:'short',day:'numeric',month:'short'});
const today=()=>Math.min(30,Math.max(1,Math.floor((Date.now()-new Date(S.start+'T00:00:00'))/864e5)+1));
const season=()=>{const m=new Date(S.start+'T12:00:00').getMonth()+1;return m>=11||m<=2?SEAS[0]:m<=6?SEAS[1]:SEAS[2]};
const target=m=>{const b=10*m.w+6.25*m.h-5*m.age+(m.g=='Male'?5:-161);const t=b*{Low:1.3,Moderate:1.55,High:1.75}[m.act]+{'Weight Loss':-400,'Weight Gain':400,'General Fitness':100,'Maintain Weight':0}[m.goal];return Math.max(1200,Math.round(t/10)*10)};
function allowed(m,x,d){if(m.pref=='veg'&&x.t!='v')return false;if(m.pref=='egg'&&x.t=='n')return false;if(/fry/.test(x.name)&&d%9)return false;
 const a=m.al.toLowerCase().split(/[,;]+/).map(t=>t.trim()).filter(Boolean).map(t=>({dairy:'milk|curd|paneer|ghee',gluten:'wheat|suji|dalia|bread|besan',nuts:'almonds|peanuts|makhana',मूंगफली:'peanuts',दूध:'milk',दही:'curd',पनीर:'paneer',अंडा:'egg',मछली:'fish',डेयरी:'milk|curd|paneer|ghee',ग्लूटेन:'wheat|suji|dalia|bread|besan',गेहूं:'wheat|suji|dalia|bread',मेवे:'almonds|peanuts|makhana',बादाम:'almonds',चना:'chana',राजमा:'rajma'}[t]||t));
 return !a.length||!new RegExp(a.join('|')).test((x.name+Object.keys(x.ing)).toLowerCase())}
const pool=(m,s,d)=>L[s].map((x,i)=>i).filter(i=>allowed(m,L[s][i],d));
function gen(m,d){const o={};SL.forEach(s=>{let p=pool(m,s,d);if(!p.length)p=L[s].map((x,i)=>i).filter(i=>L[s][i].t=='v');const rec=new Set();
 for(let k=1;k<=7;k++){const q=S.plan[m.id][d-k];if(q)rec.add(q[s])}const f=p.filter(i=>!rec.has(i));if(f.length)p=f;
 if((s=='lunch'||s=='dinner')&&m.pref!='veg'){const nv=p.filter(i=>L[s][i].t!='v'),v=p.filter(i=>L[s][i].t=='v');const c=R()<.45?nv:v;if(c.length)p=c}
 o[s]=p[Math.floor(R()*p.length)]});return o}
function genAll(){S.plan={};S.members.forEach(m=>{S.plan[m.id]={};for(let d=1;d<=30;d++)S.plan[m.id][d]=gen(m,d)})}
function meal(m,d,s){const x=L[s][S.plan[m.id][d][s]],k=target(m)/1600,fr=season().f[d%season().f.length],r=v=>Math.round(v*k*10)/10;
 return{s,d,name:x.name.replace('@F',fr),c:Math.round(x.c*k),p:r(x.p),cb:r(x.cb),f:r(x.f),t:x.t,k,fr,ing:x.ing,po:x.po+(k>1.15||k<.85?` (×${k.toFixed(1)})`:'')}}
const tot=(m,d)=>SL.map(s=>meal(m,d,s)).reduce((a,x)=>({c:a.c+x.c,p:a.p+x.p,cb:a.cb+x.cb,f:a.f+x.f}),{c:0,p:0,cb:0,f:0});
const key=(m,d,s)=>`${m.id}|${d}|${s}`;
function tog(k){S.done[k]=!S.done[k];save();go(S.page,1)}
function toast(t){$('#tb').textContent=t;bootstrap.Toast.getOrCreateInstance('#toast').show()}
function ch(id,cfg){cfg.data.labels=(cfg.data.labels||[]).map(x=>typeof x=='string'?tr(x):x);cfg.data.datasets.forEach(d=>d.label=tr(d.label));if(CH[id])CH[id].destroy();CH[id]=new Chart($('#'+id),cfg)}
function mealCard(m,d,s){const x=meal(m,d,s),k=key(m,d,s);return`<div class="meal t-${x.t}"><div class="mi"><i class="bi bi-${SI[s]}"></i></div><div class="flex-grow-1"><small class="text-muted">${SN[s]}</small><div class="fw-semibold">${esc(x.name)}</div><small>${esc(x.po)} · ${x.c} kcal · P ${x.p}g · C ${x.cb}g · F ${x.f}g</small></div><input type="checkbox" class="form-check-input" title="Mark eaten" ${S.done[k]?'checked':''} onchange="tog('${k}')"><button class="btn btn-sm btn-light" title="Replace" onclick="rep(${d},'${s}')"><i class="bi bi-arrow-repeat"></i></button></div>`}
function rep(d,s){const m=me(),cur=S.plan[m.id][d][s];$('#mt').textContent=`Replace ${SN[s]} – Day ${d}`;
 const alts=pool(m,s,d).filter(i=>i!=cur);$('#mb').innerHTML=alts.length?`<p class="small text-muted">Healthy alternatives suitable for ${esc(m.name)} (${PL[m.pref]}):</p>`+alts.map(i=>`<button class="btn btn-outline-success w-100 text-start mb-2" onclick="pick(${d},'${s}',${i})">${esc(L[s][i].name.replace('@F',season().f[d%season().f.length]))}<small class="d-block text-muted">${L[s][i].c} kcal base · ${L[s][i].po}</small></button>`).join(''):'No other suitable option for this member.';MM.show()}
function pick(d,s,i){S.plan[me().id][d][s]=i;save();MM.hide();toast('Meal replaced');go(S.page,1)}
function regen(d){const m=me();S.plan[m.id][d]=gen(m,d);SL.forEach(s=>delete S.done[key(m,d,s)]);save();toast(`Day ${d} regenerated`);go(S.page,1)}
function openDay(d){S.day=d;go('details')}
function grocery(a,b,gr){const g={};S.members.filter(m=>!gr||m.grp==gr).forEach(m=>{for(let d=a;d<=b;d++)SL.forEach(s=>{const x=meal(m,d,s);for(const i in x.ing){const q=x.ing[i]*x.k;if(i=='mixedveg'){const v=season().v;v.forEach(n=>g[n]=(g[n]||0)+q/v.length)}else{const n=i=='@F'?x.fr:i;g[n]=(g[n]||0)+q}}})});
 const o={};for(const n in g){let c='Spices and other ingredients';for(const k in CAT)if(CAT[k].split(' ').includes(n))c=k;if(season().f.includes(n))c='Fruits';(o[c]=o[c]||[]).push([n,g[n]])}return o}
const qty=(n,g)=>n=='egg'?Math.ceil(g/50)+' pcs':g>=1000?(g/1000).toFixed(1)+' kg':Math.max(10,Math.round(g/10)*10)+' g';
const nice=n=>({gobhi:'Cauliflower (gobhi)',lauki:'Bottle gourd (lauki)',moongdal:'Moong dal',toordal:'Toor dal',chanadal:'Chana dal',chana:'Chana (roasted/kala)',suji:'Suji (rava)',oil:'Cooking oil',spices:'Spices & masala',tea:'Tea leaves',egg:'Eggs'}[n]||n[0].toUpperCase()+n.slice(1));
const V={
dash(){const m=me(),d=today(),n=S.members,tg=target(m),t=tot(m,d),dn=SL.filter(s=>S.done[key(m,d,s)]).length;let all=0;for(let i=1;i<=30;i++)SL.forEach(s=>all+=S.done[key(m,i,s)]?1:0);const pc=Math.round(all/2.1),ss=season();
 return`<div class="row g-3 mb-3">${[['people','Family members',n.length],['leaf','Vegetarian',n.filter(x=>x.pref=='veg').length],['egg-fried','Non-veg / egg',n.filter(x=>x.pref!='veg').length+' ('+n.filter(x=>x.pref=='egg').length+' egg)'],['fire',m.name+"'s target",tg+' kcal']].map(c=>`<div class="col-6 col-xl-3"><div class="card-s stat"><i class="bi bi-${c[0]}"></i><b>${c[2]}</b>${c[1]}</div></div>`).join('')}</div>
 <div class="row g-3"><div class="col-lg-7"><div class="card-s"><h2 class="h6">Today · Day ${d} (${dt(d)}) · ${esc(m.name)} <span class="badge bg-success">${dn}/7 eaten</span></h2>${SL.map(s=>mealCard(m,d,s)).join('')}<small>Total ≈ ${Math.round(t.c)} kcal · P ${Math.round(t.p)}g · C ${Math.round(t.cb)}g · F ${Math.round(t.f)}g</small></div></div>
 <div class="col-lg-5"><div class="card-s mb-3"><h2 class="h6">Monthly diet progress ${pc}%</h2><div class="progress"><div class="progress-bar" style="width:${pc}%"></div></div></div>
 <div class="card-s mb-3"><h2 class="h6">Water today</h2>${water(d)}</div>
 <div class="card-s mb-3"><h2 class="h6">Weekly nutrition (g) – week of day ${Math.floor((d-1)/7)*7+1}</h2><canvas id="c1" height="170"></canvas></div>
 <div class="card-s"><h2 class="h6">${ss.n} produce this month</h2>${ss.f.concat(ss.v).map(x=>`<span class="chip">${x}</span>`).join('')}</div></div></div>`},
dash2(){const m=me(),w=Math.floor((today()-1)/7)*7+1,ds=[...Array(Math.min(7,31-w))].map((_,i)=>w+i),T=ds.map(d=>tot(m,d));
 ch('c1',{type:'bar',data:{labels:ds.map(d=>'दिन '+d),datasets:[['Protein','p','#1f6f43'],['Carbs','cb','#8fcf9f'],['Fat','f','#d99a1e']].map(a=>({label:a[0],backgroundColor:a[2],data:T.map(t=>Math.round(t[a[1]]))}))},options:{scales:{x:{stacked:true},y:{stacked:true}}}})},
family(){return`<div class="d-flex justify-content-between mb-3"><span class="text-muted">Each member gets an individual 30-day plan.</span><button class="btn btn-g" onclick="mform()"><i class="bi bi-person-plus"></i> Add member</button></div><div class="table-responsive card-s"><table class="table align-middle"><thead><tr><th>Name</th><th>Age/Sex</th><th>Ht/Wt</th><th>Activity</th><th>Diet</th><th>Goal</th><th>Group</th><th>Avoid</th><th>kcal</th><th></th></tr></thead><tbody>${S.members.map(m=>`<tr><td><b>${esc(m.name)}</b></td><td>${m.age}/${m.g[0]}</td><td>${m.h}cm/${m.w}kg</td><td>${m.act}</td><td><span class="dot ${m.pref=='veg'?'':m.pref=='egg'?'e':'n'}"></span>${PL[m.pref]}</td><td>${m.goal}</td><td>${GN[m.grp]||'–'}</td><td>${esc(m.al)||'–'}</td><td>${target(m)}</td><td class="text-nowrap"><button class="btn btn-sm btn-light" onclick="mform(${m.id})"><i class="bi bi-pencil"></i></button> <button class="btn btn-sm btn-light text-danger" onclick="mdel(${m.id})"><i class="bi bi-trash"></i></button></td></tr>`).join('')}</tbody></table></div>`},
monthly(){const m=me(),t=today();return`<div class="d-flex flex-wrap gap-2 mb-3"><button class="btn btn-g" onclick="prn()"><i class="bi bi-printer"></i> Print</button><button class="btn btn-outline-success" onclick="csv()"><i class="bi bi-download"></i> Download CSV</button><button class="btn btn-outline-success" onclick="regenMember()"><i class="bi bi-arrow-repeat"></i> Regenerate ${esc(m.name)}'s month</button><span class="ms-auto small"><span class="dot"></span>Veg <span class="dot e"></span>Egg <span class="dot n"></span>Non-veg</span></div>
 <div class="row g-2 row-cols-3 row-cols-sm-5 row-cols-lg-6">${[...Array(30)].map((_,i)=>{const d=i+1,c=Math.round(tot(m,d).c),ms=SL.map(s=>L[s][S.plan[m.id][d][s]].t),done=SL.every(s=>S.done[key(m,d,s)]);return`<div class="col"><div class="day ${d==t?'today':''} ${done?'full':''}" onclick="openDay(${d})"><b>Day ${d}</b><small class="d-block text-muted">${dt(d)}</small><small>${c} kcal</small><div>${['v','e','n'].map(k=>ms.includes(k)?`<span class="dot ${k=='v'?'':k}"></span>`:'').join('')}${done?'<i class="bi bi-check-circle-fill text-success"></i>':''}</div></div></div>`}).join('')}</div>`},
weekly(){const m=me(),w=S.wk||0,ds=[...Array(7)].map((_,i)=>w*7+i+1).filter(d=>d<=30);return`<div class="d-flex align-items-center gap-2 mb-3"><button class="btn btn-light" ${w<1?'disabled':''} onclick="S.wk=${w-1};go('weekly')"><i class="bi bi-chevron-left"></i></button><b>Week ${w+1} of 5 (Days ${ds[0]}–${ds.at(-1)})</b><button class="btn btn-light" ${w>3?'disabled':''} onclick="S.wk=${w+1};go('weekly')"><i class="bi bi-chevron-right"></i></button></div><div class="row g-3 row-cols-1 row-cols-md-2 row-cols-xl-3">${ds.map(d=>`<div class="col"><div class="card-s"><div class="d-flex justify-content-between"><h2 class="h6">Day ${d} · ${dt(d)}</h2><small>${Math.round(tot(m,d).c)} kcal</small></div>${SL.map(s=>{const x=meal(m,d,s);return`<div class="small py-1"><span class="dot ${x.t=='v'?'':x.t}"></span><span class="text-muted">${SN[s].split(' ')[0]}:</span> ${esc(x.name)}</div>`}).join('')}<div class="mt-2 d-flex gap-2"><button class="btn btn-sm btn-g" onclick="openDay(${d})">Details</button><button class="btn btn-sm btn-light" onclick="regen(${d})"><i class="bi bi-arrow-repeat"></i> Regenerate</button></div></div></div>`).join('')}</div>`},
details(){const m=me(),d=S.day,t=tot(m,d);return`<div class="d-flex align-items-center gap-2 mb-3 flex-wrap"><button class="btn btn-light" ${d<2?'disabled':''} onclick="openDay(${d-1})"><i class="bi bi-chevron-left"></i></button><b>Day ${d} · ${dt(d)} · ${esc(m.name)}</b><button class="btn btn-light" ${d>29?'disabled':''} onclick="openDay(${d+1})"><i class="bi bi-chevron-right"></i></button><button class="btn btn-sm btn-g ms-auto" onclick="regen(${d})"><i class="bi bi-arrow-repeat"></i> Regenerate this day</button></div><div class="row g-3"><div class="col-lg-6">${SL.map(s=>mealCard(m,d,s)).join('')}</div><div class="col-lg-6"><div class="card-s table-responsive"><table class="table table-sm"><thead><tr><th>Meal</th><th>kcal</th><th>P</th><th>C</th><th>F</th></tr></thead><tbody>${SL.map(s=>{const x=meal(m,d,s);return`<tr><td>${esc(x.name)}<small class="d-block text-muted">${esc(x.po)}</small></td><td>${x.c}</td><td>${x.p}</td><td>${x.cb}</td><td>${x.f}</td></tr>`}).join('')}<tr class="fw-bold"><td>Daily total (target ${target(m)})</td><td>${Math.round(t.c)}</td><td>${Math.round(t.p)}</td><td>${Math.round(t.cb)}</td><td>${Math.round(t.f)}</td></tr></tbody></table></div></div></div>`},
nutrition(){const d=S.day,m=me();return`<div class="row g-3"><div class="col-md-6"><div class="card-s"><h2 class="h6">Day ${d} macros (g) – ${esc(m.name)}</h2><canvas id="c2" height="200"></canvas></div></div><div class="col-md-6"><div class="card-s mb-3"><h2 class="h6">Calories by day (target ${target(m)})</h2><canvas id="c3" height="160"></canvas></div><div class="card-s"><h2 class="h6">Water – day ${d}</h2>${water(d)}</div></div></div>`},
nutrition2(){const m=me(),t=tot(m,S.day);ch('c2',{type:'doughnut',data:{labels:['Protein','Carbs','Fat'],datasets:[{data:[t.p,t.cb,t.f].map(Math.round),backgroundColor:['#1f6f43','#8fcf9f','#d99a1e']}]}});
 ch('c3',{type:'line',data:{labels:[...Array(30)].map((_,i)=>i+1),datasets:[{label:'kcal',data:[...Array(30)].map((_,i)=>Math.round(tot(m,i+1).c)),borderColor:'#1f6f43',tension:.3},{label:'Target',data:Array(30).fill(target(m)),borderColor:'#d99a1e',borderDash:[5,5],pointRadius:0}]}})},
grocery(){const w=S.gw||0,a=w?(w-1)*7+1:1,b=w?Math.min(30,w*7):30,g=grocery(a,b,S.gg||0);return`<div class="d-flex flex-wrap gap-2 mb-2">${[[0,'पूरा परिवार'],[1,GN[1]],[2,GN[2]]].map(x=>`<button class="btn btn-sm ${x[0]==(S.gg||0)?'btn-g':'btn-outline-success'}" onclick="S.gg=${x[0]};go('grocery')">${x[1]}</button>`).join('')}</div><div class="d-flex flex-wrap gap-2 mb-3">${['Month','Week 1','Week 2','Week 3','Week 4','Week 5'].map((x,i)=>`<button class="btn btn-sm ${i==w?'btn-g':'btn-outline-success'}" onclick="S.gw=${i};go('grocery')">${x}</button>`).join('')}<small class="ms-auto align-self-center">Days ${a}–${b}</small></div><div class="row g-3">${Object.keys(g).sort().map(c=>`<div class="col-md-6 col-xl-4"><div class="card-s"><h2 class="h6">${c}</h2>${g[c].sort().map(([n,q])=>{const k=`${S.gg||0}|${w}|${n}`;return`<label class="gi ${S.bought[k]?'bought':''}"><span><input type="checkbox" class="form-check-input me-2" ${S.bought[k]?'checked':''} onchange="S.bought['${k}']=this.checked;save();go('grocery')">${nice(n)}</span><b>${qty(n,q)}</b></label>`}).join('')}</div></div>`).join('')}</div>`},
progress(){const m=me(),w=S.weights[m.id]||[];return`<div class="row g-3"><div class="col-lg-7"><div class="card-s"><h2 class="h6">Weight – ${esc(m.name)}</h2><canvas id="c4" height="170"></canvas></div></div><div class="col-lg-5"><div class="card-s mb-3"><h2 class="h6">Log weight</h2><div class="input-group"><input id="wv" type="number" step="0.1" class="form-control" placeholder="kg"><button class="btn btn-g" onclick="addW()">Save</button></div></div><div class="card-s"><h2 class="h6">Meals eaten per week (%)</h2><canvas id="c5" height="150"></canvas></div></div></div>`},
progress2(){const m=me(),w=S.weights[m.id]||[];ch('c4',{type:'line',data:{labels:w.map(x=>x.d),datasets:[{label:'kg',data:w.map(x=>x.w),borderColor:'#1f6f43',tension:.3}]}});
 ch('c5',{type:'bar',data:{labels:['सप्ता 1','सप्ता 2','सप्ता 3','सप्ता 4','सप्ता 5'],datasets:[{label:'%',backgroundColor:'#3a9d5d',data:[0,1,2,3,4].map(i=>{let c=0,n=0;for(let d=i*7+1;d<=Math.min(30,i*7+7);d++)SL.forEach(s=>{n++;c+=S.done[key(m,d,s)]?1:0});return Math.round(c/n*100)})}]},options:{scales:{y:{max:100}}}})},
settings(){return`<div class="card-s" style="max-width:520px"><label class="form-label">Plan start date</label><input id="sdt" type="date" class="form-control mb-3" value="${S.start}" onchange="setStart(this.value)"><div class="d-grid gap-2"><button class="btn btn-g" onclick="newSeed()">Create fresh plans for everyone</button><button class="btn btn-outline-success" onclick="exp()">Export data (JSON)</button><button class="btn btn-outline-danger" onclick="if(confirm('सारा डेटा मिटाकर नमूना डेटा वापस लाएँ?')){localStorage.removeItem('pa2');location.reload()}">Reset everything</button></div><hr><label class="form-label">Google Sheet link (Apps Script URL)</label><input id="shu" class="form-control mb-2" value="${esc(S.sheet||'')}" placeholder="https://script.google.com/macros/s/.../exec"><div class="d-flex gap-2 flex-wrap"><button class="btn btn-g" onclick="sheetSet()">Connect & auto-save</button><button class="btn btn-outline-success" onclick="pull()">Load from Sheet</button></div><p class="small text-muted mt-3">Data is stored only in this browser (LocalStorage). Menu inspired by UP home cooking; calories are estimates, not medical advice.</p></div>`}};
const PAGES=[['dash','Dashboard','speedometer2'],['family','Family Members','people'],['monthly','Monthly Planner','calendar3'],['weekly','Weekly Planner','calendar-week'],['details','Meal Details','journal-text'],['nutrition','Nutrition Tracker','pie-chart'],['grocery','Grocery List','cart3'],['progress','Progress Tracker','graph-up-arrow'],['settings','Settings','gear']];
function water(d){const n=S.water[d]||0;return`<div>${[...Array(8)].map((_,i)=>`<button class="glass ${i<n?'on':''}" aria-label="glass ${i+1}" onclick="S.water[${d}]=${n==i+1?i:i+1};save();go(S.page,1)"><i class="bi bi-cup-fill"></i></button>`).join('')}</div><small>${n}/8 glasses</small>`}
function go(p,keep){S.page=p;save();$('#ttl').textContent=PAGES.find(x=>x[0]==p)[1];$('#nav').innerHTML=PAGES.map(x=>`<a class="${x[0]==p?'on':''}" onclick="go('${x[0]}')"><i class="bi bi-${x[2]}"></i>${x[1]}</a>`).join('');$('#view').innerHTML=V[p]();if(V[p+'2'])V[p+'2']();$('#side').classList.remove('open');if(!keep)scrollTo(0,0)}
function mform(id){const m=S.members.find(x=>x.id==id)||{name:'',age:'',g:'Female',h:'',w:'',act:'Moderate',pref:'veg',goal:'Maintain Weight',al:'',grp:1};const sel=(n,o,v)=>`<select class="form-select" name="${n}">${o.map(x=>`<option ${x==v||x[0]==v?'selected':''} value="${Array.isArray(x)?x[0]:x}">${Array.isArray(x)?x[1]:x}</option>`).join('')}</select>`;
 $('#mt').textContent=id?'Edit member':'Add member';$('#mb').innerHTML=`<form id="fm" class="row g-2" novalidate><input type="hidden" name="id" value="${id||''}"><div class="col-12"><input class="form-control" name="name" placeholder="Name" value="${esc(m.name)}" required></div><div class="col-6"><input class="form-control" type="number" name="age" placeholder="Age" value="${m.age}"></div><div class="col-6">${sel('g',['Male','Female','Other'],m.g)}</div><div class="col-6"><input class="form-control" type="number" name="h" placeholder="Height cm" value="${m.h}"></div><div class="col-6"><input class="form-control" type="number" step="0.1" name="w" placeholder="Weight kg" value="${m.w}"></div><div class="col-6">${sel('act',['Low','Moderate','High'],m.act)}</div><div class="col-6">${sel('pref',[['veg','Vegetarian'],['egg','Eggetarian'],['nonveg','Non-vegetarian']],m.pref)}</div><div class="col-12">${sel('goal',['Weight Loss','Weight Gain','Maintain Weight','General Fitness'],m.goal)}</div><div class="col-12">${sel('grp',[[1,GN[1]],[2,GN[2]]],m.grp||1)}</div><div class="col-12"><input class="form-control" name="al" placeholder="Allergies / avoid (e.g. peanuts, dairy)" value="${esc(m.al)}"></div><div id="er" class="text-danger small"></div><div class="col-12"><button class="btn btn-g w-100">Save</button></div></form>`;
 $('#fm').onsubmit=e=>{e.preventDefault();const f=Object.fromEntries(new FormData(e.target)),er=[];f.name=f.name.trim();if(!f.name)er.push('Name is required.');if(!(f.age>=1&&f.age<=100))er.push('Age must be 1–100.');if(!(f.h>=50&&f.h<=250))er.push('Height must be 50–250 cm.');if(!(f.w>=10&&f.w<=250))er.push('Weight must be 10–250 kg.');
  if(er.length){$('#er').textContent=er.join(' ');return}
  const o={...f,age:+f.age,h:+f.h,w:+f.w,id:f.id?+f.id:Date.now(),grp:+f.grp};if(f.id)S.members=S.members.map(x=>x.id==o.id?o:x);else{S.members.push(o);S.weights[o.id]=[{d:dt(1),w:o.w}]}
  S.plan[o.id]={};for(let d=1;d<=30;d++)S.plan[o.id][d]=gen(o,d);S.sel=o.id;save();MM.hide();who();toast('Member saved, plan generated');go('family')};MM.show()}
function mdel(id){if(S.members.length<2)return toast('Keep at least one member');if(!confirm('इस सदस्य को हटाएँ?'))return;S.members=S.members.filter(x=>x.id!=id);delete S.plan[id];S.sel=S.members[0].id;save();who();go('family')}
function who(){$('#who').innerHTML=S.members.map(m=>`<option value="${m.id}" ${m.id==S.sel?'selected':''}>${esc(m.name)}</option>`).join('')}
function regenMember(){const m=me();S.plan[m.id]={};for(let d=1;d<=30;d++)S.plan[m.id][d]=gen(m,d);save();toast('New month generated');go('monthly')}
function newSeed(){S.seed=Date.now()%99999;genAll();save();toast('New plans created');go('settings')}
function setStart(v){if(v){S.start=v;save();toast('Start date updated')}}
function addW(){const v=+$('#wv').value;if(!(v>=10&&v<=250))return toast('Enter a valid weight');(S.weights[S.sel]=S.weights[S.sel]||[]).push({d:new Date().toLocaleDateString('hi-IN',{day:'numeric',month:'short'}),w:v});save();go('progress')}
function prn(){const m=me();$('#pa').innerHTML=`<h3>${esc(m.name)} – 30-day diet chart (${target(m)} kcal/day)</h3><table border="1" cellpadding="3" width="100%"><tr><th>Day</th>${SL.map(s=>`<th>${SN[s]}</th>`).join('')}</tr>${[...Array(30)].map((_,i)=>`<tr><td>${i+1}</td>${SL.map(s=>`<td>${esc(meal(m,i+1,s).name)}</td>`).join('')}</tr>`).join('')}</table>`;print()}
function dl(n,t,type){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type}));a.download=n;a.click()}
function csv(){const m=me();dl(`${m.name}-diet-plan.csv`,'\ufeff'+tr('Day,Date,'+SL.map(s=>SN[s]).join(',')+',Calories')+'\n'+[...Array(30)].map((_,i)=>[i+1,dt(i+1),...SL.map(s=>'"'+tr(meal(m,i+1,s).name)+'"'),Math.round(tot(m,i+1).c)].join(',')).join('\n'),'text/csv')}
function exp(){dl('diet-planner-data.json',JSON.stringify(S),'application/json')}
/*I18N*/
const D={};`Parivar Aahar=परिवार आहार
Dashboard=डैशबोर्ड
Family Members=परिवार के सदस्य
Monthly Planner=मासिक योजना
Weekly Planner=साप्ताहिक योजना
Meal Details=भोजन विवरण
Nutrition Tracker=पोषण ट्रैकर
Grocery List=किराना सूची
Progress Tracker=प्रगति ट्रैकर
Settings=सेटिंग्स
Family members=परिवार के सदस्य
Non-veg / egg=मांसाहारी / अंडा
's target= का लक्ष्य
Today=आज
eaten=खाया
Total ≈=कुल ≈
Monthly diet progress=मासिक डाइट प्रगति
Water today=आज का पानी
Weekly nutrition (g) – week of day=साप्ताहिक पोषण (ग्राम) – सप्ताह, शुरुआती दिन
Winter produce this month=सर्दी की मौसमी फल-सब्जियाँ (इस माह)
Summer produce this month=गर्मी की मौसमी फल-सब्जियाँ (इस माह)
Monsoon produce this month=बरसात की मौसमी फल-सब्जियाँ (इस माह)
Each member gets an individual 30-day plan.=हर सदस्य की अपनी 30 दिन की योजना बनती है।
Add member=सदस्य जोड़ें
Edit member=सदस्य बदलें
Name=नाम
Age/Sex=आयु/लिंग
Ht/Wt=ऊँचाई/वज़न
Activity=गतिविधि
Diet=आहार
Goal=लक्ष्य
Avoid=परहेज़
Group=समूह
/M=/पु
/F=/म
/O=/अन्य
Vegetarian=शाकाहारी
Eggetarian=अंडाहारी (शाकाहारी + अंडा)
Non-vegetarian=मांसाहारी
Low=कम
Moderate=मध्यम
High=अधिक
Weight Loss=वज़न घटाना
Weight Gain=वज़न बढ़ाना
Maintain Weight=वज़न बनाए रखना
General Fitness=सामान्य फिटनेस
Male=पुरुष
Female=महिला
Other=अन्य
Age=आयु
Height cm=ऊँचाई (सेमी)
Weight kg=वज़न (किग्रा)
Allergies / avoid (e.g. peanuts, dairy)=एलर्जी / परहेज़ (जैसे मूंगफली, डेयरी)
Save=सेव करें
Name is required.=नाम ज़रूरी है।
Age must be 1–100.=आयु 1–100 के बीच हो।
Height must be 50–250 cm.=ऊँचाई 50–250 सेमी हो।
Weight must be 10–250 kg.=वज़न 10–250 किग्रा हो।
Member saved, plan generated=सदस्य सेव हुआ, योजना बन गई
Keep at least one member=कम से कम एक सदस्य रखें
Meal replaced=भोजन बदल गया
New month generated=नया महीना बन गया
New plans created=नई योजनाएँ बन गईं
Start date updated=शुरुआत की तारीख बदली
Enter a valid weight=सही वज़न लिखें
regenerated=दोबारा बनाया
Print=प्रिंट
Download CSV=CSV डाउनलोड
Regenerate=दोबारा बनाएँ
's month= का महीना
Veg=शाकाहारी
Egg=अंडा
Non-veg=मांसाहारी
Details=विवरण
Early morning=सुबह की शुरुआत
Breakfast=नाश्ता
Mid-morning=मध्य-सुबह
Lunch=दोपहर का भोजन
Evening snack=शाम का नाश्ता
Dinner=रात का खाना
Bedtime (optional)=सोने से पहले (वैकल्पिक)
Early=सुबह
Evening=शाम
Bedtime=रात
Replace=बदलें
Healthy alternatives suitable for=स्वस्थ विकल्प:
No other suitable option for this member.=इस सदस्य के लिए और कोई विकल्प नहीं है।
base=आधार
Regenerate this day=इस दिन को दोबारा बनाएँ
Meal=भोजन
P=प्रो
C=कार्ब
F=फैट
Daily total (target=दैनिक कुल (लक्ष्य
macros (g)=मैक्रोज़ (ग्राम)
Calories by day (target=दिन-वार कैलोरी (लक्ष्य
Water – day=पानी – दिन
glasses=गिलास
Protein=प्रोटीन
Carbs=कार्ब
Fat=फैट
Target=लक्ष्य
Day=दिन
Days=दिन
Week=सप्ताह
Month=पूरा महीना
Whole family · Days=दिन
 of 5= / 5
Vegetables=सब्जियाँ
Fruits=फल
Grains and cereals=अनाज
Pulses and legumes=दालें और फलियाँ
Dairy products=दूध-डेयरी उत्पाद
Eggs=अंडे
Nuts and seeds=मेवे और बीज
Spices and other ingredients=मसाले व अन्य सामग्री
pcs=नग
 kg= किग्रा
kcal=कैलोरी
 · P = · प्रोटीन 
 · C = · कार्ब 
 · F = · फैट 
Weight – =वज़न – 
Log weight=वज़न दर्ज करें
kg=किग्रा
Meals eaten per week (%)=हर सप्ताह खाए गए भोजन (%)
Plan start date=योजना की शुरुआत की तारीख
Create fresh plans for everyone=सबके लिए नई योजना बनाएँ
Export data (JSON)=डेटा एक्सपोर्ट (JSON)
Reset everything=सब कुछ रीसेट करें
Data is stored only in this browser (LocalStorage). Menu inspired by UP home cooking; calories are estimates, not medical advice.=डेटा सिर्फ़ इसी ब्राउज़र (LocalStorage) में रहता है। मेनू उत्तर प्रदेश की घरेलू रसोई पर आधारित है; कैलोरी अनुमानित हैं, यह चिकित्सा सलाह नहीं है।
Google Sheet link (Apps Script URL)=Google Sheet लिंक (Apps Script URL)
Connect & auto-save=जोड़ें और ऑटो-सेव चालू करें
Load from Sheet=Sheet से लोड करें
Saved to Google Sheet=Google Sheet में सेव हो गया
Sheet error=Sheet में दिक्कत आई
Could not load=लोड नहीं हो सका
Date=तारीख
Calories=कैलोरी
30-day diet chart=30 दिन का डाइट चार्ट
/day)=/दिन)
Mark eaten=खाया चिह्नित करें
Seasonal fruit=मौसमी फल
Warm water, lemon & honey=गुनगुना पानी, नींबू व शहद
Sattu drink (jeera, lemon)=सत्तू का शरबत (जीरा, नींबू)
Soaked almonds & methi water=भीगे बादाम व मेथी का पानी
Amla juice with tulsi=आंवला-तुलसी रस
Jeera-ajwain water=जीरा-अजवाइन का पानी
Aloo paratha with curd=आलू पराठा दही के साथ
Besan chilla with mint chutney=बेसन चीला, पुदीना चटनी
Poha with peanuts=मूंगफली वाला पोहा
Vegetable upma=सब्जी उपमा
Dalia (vegetable)=सब्जी दलिया
Moong dal chilla=मूंग दाल चीला
Vegetable sandwich (brown bread)=वेज सैंडविच (ब्राउन ब्रेड)
Idli and sambar=इडली और सांभर
Egg bhurji with roti=अंडा भुर्जी रोटी के साथ
Boiled eggs with toast=उबले अंडे व टोस्ट
Masala omelette with roti=मसाला ऑमलेट रोटी के साथ
Roasted chana & makhana=भुना चना व मखाना
Buttermilk (chaas)=छाछ
Handful of nuts=मुट्ठी भर मेवे
Sprouts chaat=अंकुरित चाट
Roasted makhana=भुना मखाना
Roasted chana with tea=भुना चना व चाय
Baked vegetable cutlet=बेक्ड वेज कटलेट
Dhokla with chutney=ढोकला चटनी के साथ
Boiled egg chaat=उबले अंडे की चाट
Clear chicken soup=क्लियर चिकन सूप
Roti, seasonal sabzi & dal=रोटी, मौसमी सब्जी व दाल
Rice, rajma & salad=चावल, राजमा व सलाद
Kadhi chawal=कढ़ी चावल
Chana masala with roti=चना मसाला रोटी के साथ
Lauki chana dal with roti=लौकी चना दाल रोटी के साथ
Bhindi masala, dal & roti=भिंडी मसाला, दाल व रोटी
Aloo gobhi with roti & curd=आलू गोभी, रोटी व दही
Vegetable pulao & raita=सब्जी पुलाव व रायता
Dal, rice, roti & curd=दाल, चावल, रोटी व दही
Chicken curry with rice=चिकन करी चावल के साथ
Homemade chicken pulao & raita=घर का चिकन पुलाव व रायता
Fish curry with rice=फिश करी चावल के साथ
Egg curry with roti=अंडा करी रोटी के साथ
Chicken stew with roti=चिकन स्टू रोटी के साथ
Fish fry (shallow) with roti & salad=फिश फ्राई (हल्का), रोटी व सलाद
Roti with mixed vegetable curry=रोटी, मिक्स सब्जी
Moong dal khichdi with curd=मूंग दाल खिचड़ी दही के साथ
Paneer bhurji with roti=पनीर भुर्जी रोटी के साथ
Vegetable dalia (dinner)=सब्जी दलिया
Dal & seasonal sabzi with roti=दाल, मौसमी सब्जी व रोटी
Light vegetable pulao=हल्का सब्जी पुलाव
Chicken curry with roti=चिकन करी रोटी के साथ
Egg bhurji, roti & salad=अंडा भुर्जी, रोटी व सलाद
Grilled chicken with sautéed veg=ग्रिल्ड चिकन व तली सब्जी
Grilled fish with veg & roti=ग्रिल्ड फिश, सब्जी व रोटी
Warm turmeric milk=हल्दी वाला गुनगुना दूध
Warm milk=गुनगुना दूध
Tulsi-ginger herbal tea=तुलसी-अदरक हर्बल चाय
small glass=छोटा गिलास
glass=गिलास
bowl=कटोरी
plate=प्लेट
paratha=पराठा
chillas=चीला
chilla=चीला
pieces=टुकड़े
piece=टुकड़ा
slices=स्लाइस
toast=टोस्ट
cup=कप
eggs=अंडे
egg=अंडा
omelette=ऑमलेट
roti=रोटी
sabzi=सब्जी
dal=दाल
curd=दही
raita=रायता
kadhi=कढ़ी
idli=इडली
each=प्रत्येक
almonds=बादाम
rice=चावल
chicken=चिकन
fish=मछली
paneer=पनीर
rajma=राजमा
chana=चना
bhindi=भिंडी
wheat=गेहूं (आटा)
potato=आलू
onion=प्याज़
tomato=टमाटर
dalia=दलिया
poha=पोहा
besan=बेसन
bread=ब्रेड
urad=उड़द दाल
sattu=सत्तू
milk=दूध
ghee=घी
peanuts=मूंगफली
makhana=मखाना
lemon=नींबू
amla=आंवला
guava=अमरूद
orange=संतरा
apple=सेब
papaya=पपीता
gobhi=फूलगोभी
matar=मटर
palak=पालक
gajar=गाजर
mango=आम
watermelon=तरबूज
muskmelon=खरबूजा
litchi=लीची
lauki=लौकी
tinda=टिंडा
kaddu=कद्दू
jamun=जामुन
pear=नाशपाती
pomegranate=अनार
banana=केला
tori=तोरई
bhutta=भुट्टा
Cauliflower (gobhi)=फूलगोभी
Bottle gourd (lauki)=लौकी
Moong dal=मूंग दाल
Toor dal=अरहर दाल
Chana dal=चना दाल
Chana (roasted/kala)=चना (भुना/काला)
Suji (rava)=सूजी (रवा)
Cooking oil=खाने का तेल
Spices & masala=मसाले
Tea leaves=चायपत्ती
Egg bhurji=अंडा भुर्जी
curry=सब्जी`.split('\n').forEach(l=>{const i=l.indexOf('=',1),a=l.slice(0,i),b=l.slice(i+1);D[a]=b;if(/^[a-z]/.test(a))D[a[0].toUpperCase()+a.slice(1)]=b});
const K=Object.keys(D).sort((a,b)=>b.length-a.length);
const tr=s=>{const t=s.trim();if(t.length<3)return D[t]?s.replace(t,D[t]):s;let o=s;for(const k of K)if(k.length>2&&o.includes(k))o=o.split(k).join(D[k]);return o.replace(/(\d) ?g\b/g,'$1 ग्राम')};
/*END*/
const walk=n=>{if(n.nodeType==3){const v=tr(n.nodeValue);if(v!==n.nodeValue)n.nodeValue=v}else if(n.nodeType==1&&!/SCRIPT|STYLE|CANVAS/.test(n.tagName)){['placeholder','title','aria-label'].forEach(a=>{const v=n.getAttribute(a);if(v){const w=tr(v);if(w!==v)n.setAttribute(a,w)}});n.childNodes.forEach(walk)}};
new MutationObserver(ms=>ms.forEach(m=>{m.addedNodes.forEach(walk);if(m.type=='characterData')walk(m.target)})).observe(document.body,{childList:true,subtree:true,characterData:true});
Chart.defaults.font.family='Mukta,sans-serif';
function sheetSet(){S.sheet=$('#shu').value.trim();save();if(S.sheet)push(1)}
function push(v){fetch(S.sheet,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain'},body:JSON.stringify(S)}).then(()=>v&&toast('Saved to Google Sheet')).catch(()=>toast('Sheet error'))}
function pull(){const u=$('#shu').value.trim();fetch(u).then(r=>r.json()).then(j=>{if(!j.members)throw 0;S=j;S.sheet=u;save();who();go('settings')}).catch(()=>toast('Could not load'))}
if(!S){S={seed:Date.now()%99999,start:new Date().toISOString().slice(0,10),sel:1,day:1,page:'dash',members:SAMPLE,plan:{},done:{},water:{},bought:{},weights:{}};genAll();SAMPLE.forEach(m=>S.weights[m.id]=[-2,-1,0].map(i=>({d:new Date(Date.now()+i*12*864e5).toLocaleDateString('hi-IN',{day:'numeric',month:'short'}),w:+(m.w-i*.6).toFixed(1)})));save()}
MM=new bootstrap.Modal('#mm');S.day=S.day||today();who();$('#who').onchange=e=>{S.sel=+e.target.value;go(S.page)};$('#burger').onclick=()=>$('#side').classList.toggle('open');go(S.page||'dash');
document.title='परिवार आहार – परिवार डाइट प्लानर';walk(document.body);
