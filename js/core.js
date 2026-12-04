const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const nf=(v,d=1)=>Number(v).toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});
let _s=1;
const R=()=>{_s|=0;_s=_s+0x6D2B79F5|0;let t=Math.imul(_s^_s>>>15,1|_s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const seed=str=>{_s=[...str].reduce((a,ch)=>Math.imul(a,31)+ch.charCodeAt(0)|0,7)};
const rr=(a,b)=>a+R()*(b-a), ri=(a,b)=>Math.floor(rr(a,b+1)), pick=a=>a[Math.floor(R()*a.length)];
const shuffle=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b};
function walk(base,vol,n){const w=[0];for(let i=1;i<n;i++)w.push(w[i-1]+(R()-.5));const e=w[n-1];return w.map(x=>base*(1+(x-e)*vol))}
const MN=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const TODAY=new Date();
const mL=Array.from({length:12},(_,i)=>MN[new Date(TODAY.getFullYear(),TODAY.getMonth()-11+i,1).getMonth()]);
const dL=Array.from({length:30},(_,i)=>{const d=new Date(TODAY);d.setDate(d.getDate()-29+i);return d.getDate()+' '+MN[d.getMonth()]});
const ahead=days=>{const d=new Date(TODAY);d.setDate(d.getDate()+days);return d.getDate()+' '+MN[d.getMonth()]+' '+d.getFullYear()};
const monthAhead=m=>{const d=new Date(TODAY.getFullYear(),TODAY.getMonth()+m,1);return MN[d.getMonth()]+' '+d.getFullYear()};


const BD_DISTRICTS=[["Bagerhat","Khulna"],["Bandarban","Chattogram"],["Barguna","Barishal"],["Barishal","Barishal"],["Bhola","Barishal"],["Bogura","Rajshahi"],["Brahmanbaria","Chattogram"],["Chandpur","Chattogram"],["Chattogram","Chattogram"],["Chuadanga","Khulna"],["Cox's Bazar","Chattogram"],["Cumilla","Chattogram"],["Dhaka","Dhaka"],["Dinajpur","Rangpur"],["Faridpur","Dhaka"],["Feni","Chattogram"],["Gaibandha","Rangpur"],["Gazipur","Dhaka"],["Gopalganj","Dhaka"],["Habiganj","Sylhet"],["Jamalpur","Mymensingh"],["Jashore","Khulna"],["Jhalokati","Barishal"],["Jhenaidah","Khulna"],["Joypurhat","Rajshahi"],["Khagrachari","Chattogram"],["Khulna","Khulna"],["Kishoreganj","Dhaka"],["Kurigram","Rangpur"],["Kushtia","Khulna"],["Lakshmipur","Chattogram"],["Lalmonirhat","Rangpur"],["Madaripur","Dhaka"],["Magura","Khulna"],["Manikganj","Dhaka"],["Maulvibazar","Sylhet"],["Meherpur","Khulna"],["Munshiganj","Dhaka"],["Mymensingh","Mymensingh"],["Naogaon","Rajshahi"],["Narail","Khulna"],["Narayanganj","Dhaka"],["Narsingdi","Dhaka"],["Natore","Rajshahi"],["Chapai Nawabganj","Rajshahi"],["Netrokona","Mymensingh"],["Nilphamari","Rangpur"],["Noakhali","Chattogram"],["Pabna","Rajshahi"],["Panchagarh","Rangpur"],["Patuakhali","Barishal"],["Pirojpur","Barishal"],["Rajbari","Dhaka"],["Rajshahi","Rajshahi"],["Rangamati","Chattogram"],["Rangpur","Rangpur"],["Satkhira","Khulna"],["Shariatpur","Dhaka"],["Sherpur","Mymensingh"],["Sirajgonj","Rajshahi"],["Sunamganj","Sylhet"],["Sylhet","Sylhet"],["Tangail","Dhaka"],["Thakurgaon","Rangpur"]];


/* ---------- State ---------- */
const S={lang:(()=>{try{return localStorage.getItem('ncd-lang')==='bn'?'bn':'en'}catch(e){return'en'}})(),role:'sec',route:'overview',audit:[],min:0,mapm:'health',edm:'att',cat:'All',q:'',basket:new Set(['H1','H2','H5','E1','E2','E5','X3']),notes:{},busy:false,chat:[],tour:-1,thr:{abs:6,con:3,drop:10},hsel:0,decAll:false};
const ROLES={sec:{n:'Ministry Secretary',lvl:3},dir:{n:'Directorate officer',lvl:2},inst:{n:'Facility / institution manager',lvl:1}};
const TZ='Asia/Dhaka';
let D,MAP=null;
const tsStr=(m=0)=>new Intl.DateTimeFormat(L()?'bn-BD':'en-GB',{timeZone:TZ,hour:'2-digit',minute:'2-digit',day:'numeric',month:'short'}).format(new Date(Date.now()-m*60000));
function K(label,val,unit,o={}){const vol=o.vol??.01;const m=walk(val,vol,30),y=walk(val,vol*3,12);return{label,val,unit,d:o.d??1,good:o.good||'up',m,y,prev:m[28],src:o.src||'',kind:o.kind||'SIM',ts:tsStr(o.age??ri(5,240)),sub:o.sub||''}}
const st=(v,a,b,hi=true)=>hi?(v>=a?'s-ok':v>=b?'s-w':'s-c'):(v<=a?'s-ok':v<=b?'s-w':'s-c');
const SW={'s-ok':'Stable','s-w':'Watch','s-c':'Critical'};
const isBD=()=>true;
const avg=(a,k)=>a.reduce((s,r)=>s+r[k],0)/a.length;
const BAND=(lo,hi,good='up',mn=0,mx=100)=>good==='up'?[[mn,lo,'s-c'],[lo,hi,'s-w'],[hi,mx,'s-ok']]:[[mn,lo,'s-ok'],[lo,hi,'s-w'],[hi,mx,'s-c']];

const BNM={Jan:'জানু',Feb:'ফেব্রু',Mar:'মার্চ',Apr:'এপ্রি',May:'মে',Jun:'জুন',Jul:'জুলাই',Aug:'আগ',Sep:'সেপ্টে',Oct:'অক্টো',Nov:'নভে',Dec:'ডিসে'};
const BNP={district:'জেলা',state:'রাজ্য',province:'প্রদেশ'};
/* ---------- Language ---------- */
const L=()=>S.lang==='bn';
const tr=(e,b)=>L()?b:e;
const N=x=>L()?(BN[x]??(String(x).includes(', ')?String(x).split(', ').map(p=>BN[p]??p).join(', '):x)):x;
const DIG='০১২৩৪৫৬৭৮৯';
const toBn=s=>String(s).replace(/[0-9]/g,d=>DIG[d]);
const B_=x=>tp(x)??x;
const RULES=[
 [/^([\d,.]+) (min|minutes)$/,n=>`${n} মিনিট`],
 [/^([\d,.]+) (d|days)$/,n=>`${n} দিন`],
 [/^([\d,.–]+) (weeks)$/,n=>`${n} সপ্তাহ`],
 [/^([\d,.–]+) (months)$/,n=>`${n} মাস`],
 [/^([\d,.]+) \/ ([\d,.]+) d$/,(a,b)=>`${a} / ${b} দিন`],
 [/^([\d,.]+) \/ 30$/,a=>`${a} / ৩০`],
 [/^([\d,.]+) (tablet|capsule|sachet|ampoule|vial)$/,(n,u)=>`${n} ${({tablet:'ট্যাবলেট',capsule:'ক্যাপসুল',sachet:'স্যাশে',ampoule:'অ্যাম্পুল',vial:'ভায়াল'})[u]}`],
 [/^([\d,.]+) (mg|g|ml|IU)$/,(n,u)=>`${n} ${({mg:'মি.গ্রা.',g:'গ্রা.',ml:'মি.লি.',IU:'আইইউ'})[u]}`],
 [/^Month (\d+)$/,n=>`মাস ${n}`],
 [/^Priority pilot (\d)$/,n=>`অগ্রাধিকার পাইলট ${n}`],
 [/^Live queue — ([^·;]+)$/,x=>`লাইভ সারি — ${N(x)}`],
 [/^([\d,.]+) linked changes?$/,n=>`${n}টি সংযুক্ত পরিবর্তন`],
 [/^Show all (\d+) decisions$/,n=>`সব ${n}টি সিদ্ধান্ত দেখান`],
 [/^([\d,.]+) people affected$/,n=>`${n} জন ক্ষতিগ্রস্ত`],
 [/^(\d+) due today$/,n=>`আজ ${n}টির সময়সীমা`],
 [/^(\d+) active$/,n=>`${n}টি সক্রিয়`],
 [/^vs ([^·;]+)$/,x=>`বনাম ${B_(x)}`],
 [/^(\d) of 4$/,n=>`${n} / ৪`],
 [/^Level (\d) of 4$/,n=>`স্তর ${n} / ৪`],
 [/^Step (\d+) of (\d+)$/,(a,b)=>`ধাপ ${a} / ${b}`],
 [/^(\d+) mo$/,n=>`${n} মাস`],
 [/^([^·;]+) by (district|state|province)$/,(a,p)=>`${BNP[p]}ভিত্তিক ${B_(a).replace(/^./,c=>c)}`],
 [/^Ministry of ([^·;]+)$/,x=>`${B_(x)} মন্ত্রণালয়`],
 [/^([^·;]+) division$/,x=>`${B_(x)} বিভাগ`],
 [/^From ([^·;]+)$/,x=>`প্রেরক: ${B_(x)}`],
 [/^due ([^·;]+)$/,x=>`সময়সীমা ${B_(x)}`],
 [/^impact ([^·;]+)$/,x=>`প্রভাব ${B_(x)}`],
 [/^Show all (\d+) decisions$/,n=>`সব ${n}টি সিদ্ধান্ত দেখান`],
 [/^(\d+) linked changes?$/,n=>`${n}টি সংযুক্ত পরিবর্তন`],
 [/^Consortium ([A-Z])$/,x=>`কনসোর্টিয়াম ${x}`],
 [/^(\d+) pending$/,n=>`${n}টি অপেক্ষমাণ`],
 [/^(\d+) delayed$/,n=>`${n}টি বিলম্বিত`],
 [/^was ([^·;]+)$/,x=>`আগে ছিল ${x}`],
 [/^plan ([^·;]+)$/,x=>`পরিকল্পনা ${x}`],
 [/^(\d+) teams$/,n=>`${n}টি দল`],
 [/^([^·;]+) spent$/,x=>`${x} ব্যয়`],
 [/^Daily briefing — ([^·;]+)$/,x=>`দৈনিক ব্রিফিং — ${x}`],
 [/^Your role \(([^·;]+)\)$/,x=>x],
 [/^supply ([^·;]+)$/,x=>`সরবরাহ ${x}`],
 [/^Growth ([^·;]+)$/,x=>`প্রবৃদ্ধি ${x}`],
 [/^Demand ([^·;]+)$/,x=>`চাহিদা ${x}`],
 [/^Exchange rate \((\w+) per USD\)$/,c=>`বিনিময় হার (ডলারপ্রতি ${c})`],
];
const SUBS=[[' AM',' পূর্বাহ্ণ'],[' PM',' অপরাহ্ণ'],['Need score ','প্রয়োজন স্কোর '],['Risk score ','ঝুঁকি স্কোর '],[' · beds ',' · শয্যা '],[' · medicines ',' · ওষুধ '],['% attendance','% উপস্থিতি'],['% complete','% সম্পূর্ণ'],['% literacy','% সাক্ষরতা'],['% need repair','% মেরামত প্রয়োজন'],['Tk ','৳'],[' crore',' কোটি']];
const MONRE=/\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\b/g;
function tp(x){if(BN[x]!=null)return BN[x];for(const[re,f]of RULES){const m=x.match(re);if(m)return f(...m.slice(1))}return null}
function tx(x){let y=tp(x);if(y==null){for(const sep of[' · ','; ',', ',' — ',': ',' / ']){if(x.includes(sep)){const ps=x.split(sep);const t=ps.map(p=>{const m=p.trim().match(/^([\s\S]*?)(\s*·)?$/);const y=tp(m[1]);return y==null?null:y+(m[2]||'')});if(t.some(v=>v!=null)){y=ps.map((p,i)=>t[i]??p).join(sep);break}}}}
 if(y==null)y=x;for(const[a,b]of SUBS)if(y.includes(a))y=y.split(a).join(b);return toBn(y.replace(MONRE,m=>BNM[m]))}
const ORIG=[];
function bnNode(n){const p=n.parentElement;if(!p||p.closest('script,style,textarea,.mono,[data-nt]'))return;const v=n.nodeValue;const m=v.match(/^(\s*)([\s\S]*?)(\s*)$/);if(!m[2])return;const y=m[1]+tx(m[2])+m[3];if(y!==v){ORIG.push([n,v]);n.nodeValue=y}}
function bnWalk(root){if(!L())return;if(root.nodeType===3)return bnNode(root);const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);const ns=[];while(w.nextNode())ns.push(w.currentNode);ns.forEach(bnNode);
 root.querySelectorAll&&root.querySelectorAll('[placeholder],[aria-label]').forEach(el=>{for(const a of['placeholder','aria-label']){const v=el.getAttribute(a);if(v&&!el.dataset['o'+a.replace('-','')]){const y=tx(v);if(y!==v){el.dataset['o'+a.replace('-','')]=v;el.setAttribute(a,y)}}}})}
new MutationObserver(ms=>{if(!L())return;for(const m of ms){if(m.type==='characterData')bnNode(m.target);else m.addedNodes.forEach(n=>(n.nodeType===1||n.nodeType===3)&&bnWalk(n))}}).observe(document.documentElement,{childList:true,subtree:true,characterData:true});
function setLang(l){S.lang=l;try{localStorage.setItem('ncd-lang',l)}catch(e){}document.documentElement.lang=l==='bn'?'bn':'en';
 if(l==='en'){for(const[n,v]of ORIG)if(n.isConnected)n.nodeValue=v;document.querySelectorAll('[data-oplaceholder],[data-oarialabel]').forEach(el=>{if(el.dataset.oplaceholder){el.setAttribute('placeholder',el.dataset.oplaceholder);delete el.dataset.oplaceholder}if(el.dataset.oarialabel){el.setAttribute('aria-label',el.dataset.oarialabel);delete el.dataset.oarialabel}})}
 ORIG.length=0;$('#toast').classList.remove('open');$('#langb').textContent=l==='bn'?'English':'বাংলা';$('#langb').setAttribute('aria-label',l==='bn'?'Switch to English':'বাংলায় দেখুন');
 if(l==='bn')bnWalk(document.body);render();tick()}

/* ---------- Gauges, donuts, column charts ---------- */
const GC={'s-ok':'#10b981','s-w':'#f59e0b','s-c':'#ef4444'};
function gauge(o){const{v,min,max}=o;const cx=100,cy=100,r=78;const A=x=>-120+(Math.max(min,Math.min(max,x))-min)/(max-min)*240;
 const pt=(a,rr)=>{const t=(a-90)*Math.PI/180;return[cx+rr*Math.cos(t),cy+rr*Math.sin(t)]};
 const arc=(f,t,rr)=>{const a=A(f),b=A(t);const p=pt(a,rr),q=pt(b,rr);return`M${p[0].toFixed(1)} ${p[1].toFixed(1)}A${rr} ${rr} 0 ${b-a>180?1:0} 1 ${q[0].toFixed(1)} ${q[1].toFixed(1)}`};
 let g=`<path d="${arc(min,max,r)}" stroke="#eef2f6" stroke-width="12" fill="none"/>`;
 o.bands.forEach(([f,t,c])=>g+=`<path d="${arc(f,t,r)}" stroke="${GC[c]}" stroke-width="12" fill="none"/>`);
 const n=Math.round((max-min)/o.step);for(let i=0;i<=n*4;i++){const x=min+i*o.step/4;const mj=i%4===0;const p=pt(A(x),r-9),q=pt(A(x),r-(mj?19:14));g+=`<line x1="${p[0].toFixed(1)}" y1="${p[1].toFixed(1)}" x2="${q[0].toFixed(1)}" y2="${q[1].toFixed(1)}" stroke="#334155" stroke-width="${mj?1.8:.8}"/>`;if(mj){const l=pt(A(x),r-30);g+=`<text x="${l[0].toFixed(1)}" y="${(l[1]+3.5).toFixed(1)}" class="gt" text-anchor="middle">${o.tick?o.tick(x):nf(x,0)}</text>`}}
 const st0=o.bands.find(([f,t])=>o.v>=f&&o.v<=t)||o.bands[o.v<o.bands[0][0]?0:o.bands.length-1];
 g+=`<g class="ndl" style="--a:${A(v).toFixed(1)}deg"><polygon points="${cx-3.6},${cy} ${cx},${cy-r+8} ${cx+3.6},${cy}" fill="#0f172a"/></g><circle cx="${cx}" cy="${cy}" r="8" fill="#0f172a"/><circle cx="${cx}" cy="${cy}" r="3" fill="#fff"/>`;
 g+=`<text x="${cx}" y="${cy+36}" class="gv" text-anchor="middle">${nf(v,o.d??0)}<tspan class="gu">${esc(o.unit||'')}</tspan></text>`;
 return`<div class="gauge ${st0[2]}"><div class="gl2">${esc(o.label)}</div><svg viewBox="0 8 200 150" role="img" aria-label="${esc(o.label)}: ${nf(v,o.d??0)}${esc(o.unit||'')}">${g}</svg><div class="gf"><span class="pill ${st0[2]}"><span class="dot"></span>${SW[st0[2]]}</span>${o.kind?tag(o.kind):''}</div>${o.sub?`<div class="gs">${esc(o.sub)}</div>`:''}</div>`}
const gauges=(list,cls='')=>`<div class="gg ${cls}">${list.map(gauge).join('')}</div>`;
const PAL=['#2563eb','#0d9488','#d97706','#dc2626','#7c3aed','#0891b2','#65a30d','#db2777'];
function donut(segs,o={}){const tot=segs.reduce((a,s)=>a+s.v,0)||1;const r=44,C=2*Math.PI*r;let off=0;
 const arcs=segs.map((s,i)=>{const len=s.v/tot*C;const el=`<circle cx="60" cy="60" r="${r}" fill="none" stroke="${s.c||PAL[i%PAL.length]}" stroke-width="20" stroke-dasharray="${Math.max(0,len-1.2).toFixed(2)} ${(C-len+1.2).toFixed(2)}" stroke-dashoffset="${(-off).toFixed(2)}" transform="rotate(-90 60 60)"><title>${esc(s.l)}: ${nf(s.v/tot*100,0)}%</title></circle>`;off+=len;return el}).join('');
 return`<div class="dn"><svg viewBox="0 0 120 120" role="img" aria-label="${esc(o.center||'')}">${arcs}${o.center?`<text x="60" y="${o.sub?57:64}" text-anchor="middle" class="dv1">${esc(o.center)}</text>`:''}${o.sub?`<text x="60" y="73" text-anchor="middle" class="dv2">${esc(o.sub)}</text>`:''}</svg><ul class="dl2">${segs.map((s,i)=>`<li><i style="background:${s.c||PAL[i%PAL.length]}"></i><span>${esc(s.l)}</span><b>${nf(s.v/tot*100,0)}%</b>${s.t?`<small>${esc(s.t)}</small>`:''}</li>`).join('')}</ul></div>`}
function vbars(rows,o={}){return s=>{const W=s.clientWidth,H=s.clientHeight;if(!W||!H)return;const n=rows.length;const rot=n>7&&W/n<70;const L0=40,Rt=8,T=18,Bm=rot?Math.min(110,H*.42):26;
 const hi=Math.max(...rows.map(r=>r.v),...(o.ref!=null?[o.ref]:[]))*1.12||1;const rs=hi/4,mg=10**Math.floor(Math.log10(rs)),ns=[1,2,2.5,5,10].map(m=>m*mg).find(x=>x>=rs*.999);
 const Y=v=>T+(H-T-Bm)*(1-v/hi);const bw=(W-L0-Rt)/n;let g='';
 for(let v=0;v<=hi+1e-9;v+=ns)g+=`<line x1="${L0}" x2="${W-Rt}" y1="${Y(v)}" y2="${Y(v)}" class="gl"/><text x="${L0-6}" y="${Y(v)+4}" class="ax" text-anchor="end">${nf(v,ns<1?1:0)}</text>`;
 rows.forEach((r,i)=>{const x=L0+i*bw+bw*.18,w=bw*.64;const y=Y(r.v);g+=`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${(Y(0)-y).toFixed(1)}" rx="3" fill="${r.c?GC[r.c]||r.c:PAL[0]}"><title>${esc(r.l)}: ${esc(r.t??nf(r.v,1))}</title></rect>`;
  if(w>=22)g+=`<text x="${(x+w/2).toFixed(1)}" y="${(y-5).toFixed(1)}" class="ax bvt" text-anchor="middle">${esc(r.t??short(r.v))}</text>`;
  const lx=x+w/2,ly=Y(0)+14;g+=rot?`<text transform="translate(${lx.toFixed(1)},${(Y(0)+10).toFixed(1)}) rotate(-40)" class="ax" text-anchor="end">${esc(r.l.length>28?r.l.slice(0,27)+'…':r.l)}</text>`:`<text x="${lx.toFixed(1)}" y="${ly}" class="ax" text-anchor="middle">${esc(r.l)}</text>`});
 if(o.ref!=null)g+=`<line x1="${L0}" x2="${W-Rt}" y1="${Y(o.ref)}" y2="${Y(o.ref)}" stroke="#64748b" stroke-dasharray="4 4"/>`;
 g+=`<line x1="${L0}" x2="${W-Rt}" y1="${Y(0)}" y2="${Y(0)}" stroke="#94a3b8"/>`;s.innerHTML=g}}
const cols=(rows,o={},h=240)=>fig(vbars(rows,o),h);



/* ---------- Audit ---------- */
const fnv=s=>{let h=0x811c9dc5;for(const ch of s){h^=ch.charCodeAt(0);h=Math.imul(h,0x01000193)}return(h>>>0).toString(16).padStart(8,'0')};
function log(a){const prev=S.audit.length?S.audit[S.audit.length-1].h:'00000000';const t=new Date().toISOString().slice(11,19);const e={t,who:ROLES[S.role].n,a};e.h=fnv(prev+t+e.who+a);S.audit.push(e);if($('#drawer').classList.contains('open'))drawer()}

/* ---------- Helpers ---------- */
const KN={SIM:'Simulated',EST:'Estimate',FCST:'Forecast / target',PUB:'Published',VER:'Verified',UNV:'Unverified',MAN:'Manual entry',SUR:'Survey',OFF:'Official record'};
const tag=k=>`<span class="tg t-${k}">${KN[k]}</span>`;
const head=(t,f,sub)=>`<header class="sh"><h1>${t}</h1>${f?`<p class="find">${f}</p>`:''}${sub?`<p class="lede">${sub}</p>`:''}</header>`;
const P=(t,inner,o={})=>`<section class="pn ${o.cls||''}" ${o.id?`id="${o.id}"`:''}><h2>${t}${o.tag?' '+tag(o.tag):''}</h2>${inner}</section>`;
const short=v=>{const a=Math.abs(v);return a>=1e5?nf(v/1e3,0)+'k':a>=100?nf(v,0):a>=10?nf(v,1):nf(v,2)};
function delta(cur,old,k){if(old==null)return'<span class="dl">—</span>';const dv=cur-old;if(Math.abs(dv)<1e-9)return'<span class="dl">no change</span>';const up=dv>0;const pp=k.unit.startsWith('%');const txt=pp?nf(Math.abs(dv),2)+' pp':nf(Math.abs(dv/old*100),1)+'%';if(pp?Math.abs(dv)<.005:Math.abs(dv/old)<.0005)return'<span class="dl">flat</span>';const cls=k.good==='none'?'':((k.good==='up')===up?'g':'b');return`<span class="dl ${cls}">${up?'▲':'▼'} ${txt}</span>`}
function spark(a,col='#2563eb'){a=a.filter(v=>v!=null);if(a.length<2)return'';const lo=Math.min(...a),hi=Math.max(...a),r=hi-lo||1;return`<svg class="spk" viewBox="0 0 100 26" preserveAspectRatio="none" aria-hidden="true"><polyline fill="none" stroke="${col}" stroke-width="1.6" vector-effect="non-scaling-stroke" points="${a.map((v,i)=>(i/(a.length-1)*100).toFixed(1)+','+(24-(v-lo)/r*22).toFixed(1)).join(' ')}"/></svg>`}
function kpiTile(k){if(!k)return'';
 if(k.pub){const h=(k.hist||[]).filter(x=>x[1]!=null);const last=h.length?h[h.length-1]:null,prev=h.length>1?h[h.length-2]:null;const dd=!k.histOnly&&prev?`<span>vs ${esc(prev[0])} ${delta(k.val,prev[1],k)}</span>`:'';const yy=!k.histOnly&&h.length>=12?`<span>vs ${esc(h[0][0])} ${delta(k.val,h[0][1],k)}</span>`:'';
  return`<div class="kpi"><div class="kl">${esc(k.label)}</div><div class="kv">${nf(k.val,k.d)}<small>${esc(k.unit)}</small></div>${k.sub?`<div class="ks">${esc(k.sub)}</div>`:''}${dd||yy?`<div class="kd">${dd}${yy}</div>`:''}${h.length>2?spark(h.map(x=>x[1]),'#0d9488'):''}${k.conflict?`<div class="cf"><b>Sources differ:</b> ${esc(k.conflict)}</div>`:''}${k.stale?`<div class="stale"><b>Out of date:</b> ${esc(k.stale)}</div>`:''}<div class="src"><span class="k k-${k.kind}">${KN[k.kind]}</span><span>${esc(k.src)} · ${esc(k.as)}</span></div></div>`}
 return`<div class="kpi"><div class="kl">${esc(k.label)}</div><div class="kv">${nf(k.val,k.d)}<small>${esc(k.unit)}</small></div>${k.sub?`<div class="ks">${esc(k.sub)}</div>`:''}<div class="kd"><span>Day ${delta(k.val,k.prev,k)}</span><span>Month ${delta(k.val,k.m[0],k)}</span><span>Year ${delta(k.val,k.y[0],k)}</span></div>${spark(k.m)}<div class="src"><span class="k k-${k.kind}">${KN[k.kind]}</span><span>${esc(k.src)} · ${k.ts}</span></div></div>`}
const kg=ids=>`<div class="kg">${ids.filter(i=>D.k[i]).map(i=>kpiTile(D.k[i])).join('')}</div>`;
let PEND=[];const FIG=new Map();
const ro=new ResizeObserver(es=>{for(const e of es){const f=FIG.get(e.target);if(f)f()}});
function fig(drawer,h=230){const id='f'+Math.random().toString(36).slice(2,9);PEND.push([id,drawer]);return`<div class="fig" style="min-height:${h}px"><svg id="${id}" role="img"></svg></div>`}
const COL=['#2563eb','#0d9488','#d97706','#dc2626','#7c3aed'];
function line(series,labels,o={}){return s=>{const W=s.clientWidth,H=s.clientHeight;if(!W||!H)return;const L=46,Rt=14,T=10,B=24;const all=series.flatMap(x=>x.v).filter(v=>v!=null).concat(o.ref!=null?[o.ref]:[]);let lo=Math.min(...all),hi=Math.max(...all);if(o.zero)lo=Math.min(0,lo);const p=(hi-lo)*.12||Math.abs(hi)*.1||1;lo-=p;hi+=p;const n=labels.length;const X=i=>L+(W-L-Rt)*i/(n-1),Y=v=>T+(H-T-B)*(1-(v-lo)/(hi-lo));let g='';const rs=(hi-lo)/4,mg=10**Math.floor(Math.log10(rs)),ns=[1,2,2.5,5,10].map(m=>m*mg).find(x=>x>=rs*.999),dd=ns>=1?0:ns>=.1?1:2;for(let v=Math.ceil(lo/ns)*ns;v<=hi+1e-9;v+=ns){const t=Math.abs(v)>=1e4?nf(v/1e3,0)+'k':nf(Math.abs(v)<1e-9?0:v,dd);g+=`<line x1="${L}" x2="${W-Rt}" y1="${Y(v)}" y2="${Y(v)}" class="gl"/><text x="${L-6}" y="${Y(v)+4}" class="ax" text-anchor="end">${t}</text>`}const step=Math.ceil(n/(W<520?3:6));for(let i=0;i<n;i+=step)g+=`<text x="${X(i)}" y="${H-6}" class="ax" text-anchor="${i?'middle':'start'}">${esc(labels[i])}</text>`;if(o.ref!=null)g+=`<line x1="${L}" x2="${W-Rt}" y1="${Y(o.ref)}" y2="${Y(o.ref)}" stroke="#94a3b8" stroke-dasharray="3 4"/>`;
 series.forEach((sr,j)=>{const c=sr.c||COL[j];const pts=sr.v.map((v,i)=>v==null?null:[X(i),Y(v)]).filter(Boolean);g+=`<path d="${pts.map((q,i)=>(i?'L':'M')+q[0].toFixed(1)+','+q[1].toFixed(1)).join('')}" fill="none" stroke="${c}" stroke-width="2"${sr.dash?' stroke-dasharray="5 4"':''}/>`;if(sr.dots)pts.forEach(q=>g+=`<circle cx="${q[0]}" cy="${q[1]}" r="3" fill="${c}"/>`);else if(pts.length)g+=`<circle cx="${pts[pts.length-1][0]}" cy="${pts[pts.length-1][1]}" r="3.5" fill="${c}"/>`});s.innerHTML=g}}
const lastv=a=>{for(let i=a.length-1;i>=0;i--)if(a[i]!=null)return a[i]};
const legend=(series,u='')=>`<div class="lg">${series.map((s,j)=>`<span><i style="background:${s.c||COL[j]}"></i>${esc(s.n)}<b>${nf(lastv(s.v),s.d??1)}${u}</b></span>`).join('')}</div>`;
const chart=(series,labels,u,o,h)=>legend(series,u)+fig(line(series,labels,o),h);
const bars=rows=>`<div class="bars">${rows.map(r=>`<div class="br"><span class="bl" title="${esc(r.l)}">${esc(r.l)}</span><span class="bt"><i class="${r.c||''}" style="width:${Math.max(1,Math.min(100,r.p)).toFixed(1)}%"></i>${r.m!=null?`<b style="left:${Math.min(100,r.m).toFixed(1)}%"></b>`:''}</span><span class="bv">${r.t}</span></div>`).join('')}</div>`;
const table=(h,rows,o={})=>{const cl=i=>[h[i]&&h[i].startsWith('#')?'n':'',(o.hn||[]).includes(i)?'hn':'',o.w===i?'w':''].join(' ');return`<div class="scroll"><table class="${o.stack?'stack':''}"><thead><tr>${h.map((x,i)=>`<th class="${cl(i)}">${x.replace(/^#/,'')}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>{r=Array.isArray(r)?{cells:r}:r;return`<tr ${r.attr||''}>${r.cells.map((c,i)=>`<td class="${cl(i)}">${c}</td>`).join('')}</tr>`}).join('')}</tbody></table></div>`};
const pill=(s,t)=>`<span class="pill ${s}"><span class="dot"></span>${t||SW[s]}</span>`;
const list=items=>`<ul class="list">${items.map(x=>`<li class="${x.s}"><span class="dot"></span><span>${x.t}${x.m?`<small>${x.m}</small>`:''}</span></li>`).join('')}</ul>`;
const money=v=>'Tk '+nf(v,v<10?1:0)+' crore';
const seg=(act,opts,cur)=>`<div class="seg">${opts.map(([v,l])=>`<button data-act="${act}" data-v="${v}" class="${v===cur?'on':''}">${l}</button>`).join('')}</div>`;
const regN=()=>'district';
const topN=(arr,f,n)=>[...arr].sort((a,b)=>f(b)-f(a)).slice(0,n);

/* Region map: real 64-district map for Bangladesh, schematic tiles elsewhere */
function rmap(val,fmt,stf,o={}){
 if(isBD()){
  if(!MAP)return`<div class="note">Loading district map…</div>`;
  const byN=Object.fromEntries(D.reg.map(r=>[r.n,r]));
  const paths=MAP.dist.map(m=>{const r=byN[m.n];if(!r)return'';const v=val(r);return`<path class="d ${stf(v,r)} ${o.on===m.n?'on':''}" d="${m.d}" data-act="${o.act||'tip'}" data-v="${esc(m.n)}" data-tip="${esc(m.n)}|${esc(r.dv)} division|${esc(String(fmt(v,r)))}"><title>${esc(m.n)}: ${esc(String(fmt(v,r)))}</title></path>`}).join('');
  const dv=Object.values(MAP.div).map(d=>`<path class="dv" d="${d}"/>`).join('');
  const worst=o.rank?topN(D.reg,r=>o.rank(val(r)),5):[];
  return`<div class="map"><svg viewBox="0 0 ${MAP.w} ${MAP.h}" role="img" aria-label="Map of Bangladesh's 64 districts">${paths}${dv}</svg><div><div class="tip">${o.on&&byN[o.on]?`<b>${esc(o.on)}</b>${esc(byN[o.on].dv)} division<br>${esc(String(fmt(val(byN[o.on]),byN[o.on])))}`:'<b>Tap a district</b>for its figures'}</div>${worst.length?`<div class="mh">${o.rankTitle||'Most urgent'}</div>${list(worst.map(r=>({s:stf(val(r),r),t:esc(r.n),m:esc(String(fmt(val(r),r)))})))}`:''}<div class="mlg">${(o.legend||[['s-ok','Stable'],['s-w','Watch'],['s-c','Critical']]).map(([c,l])=>`<span><i style="background:${c==='s-ok'?'#3fb8a4':c==='s-w'?'#f2b54a':c==='s-c'?'#e25c5c':'#e2e8f0'}"></i>${l}</span>`).join('')}</div></div></div><p class="note">64 districts, dark lines = divisions. Boundaries: geoBoundaries (CC BY 4.0) / BBS.</p>`}
 const rg=D.reg;const cols=Math.max(...rg.map(r=>r.x))+1;
 return`<div class="tmap" style="grid-template-columns:repeat(${cols},minmax(0,1fr))">${rg.map(r=>{const v=val(r);return`<button class="tile ${stf(v,r)} ${o.on===r.n?'on':''}" style="grid-column:${r.x+1};grid-row:${r.y+1}" ${o.act?`data-act="${o.act}" data-v="${esc(r.n)}"`:'tabindex="-1"'} title="${esc(r.n)}"><span>${esc(r.n)}</span><b>${fmt(v,r)}</b></button>`}).join('')}</div><p class="note">Schematic tile map: each ${regN()} is placed roughly where it lies, not to scale.</p>`}
