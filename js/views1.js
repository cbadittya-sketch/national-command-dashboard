/* ---------- Shared bits ---------- */
/* ---------- Interactive pie charts (these replace the gauge meters and the plain donuts from core.js) ---------- */
document.head.insertAdjacentHTML('beforeend',`<style>
.pie{width:100%;max-width:170px;height:auto;display:block;overflow:visible}
.pie .sl{stroke:#fff;stroke-width:1.2;cursor:pointer;outline:none;transition:transform .18s,opacity .18s;animation:pin .5s ease-out both}
.pie .sl.on,.pie .sl:focus-visible{transform:translate(var(--dx),var(--dy))}
.hov .pie .sl:not(.on){opacity:.5}
.pc1{font-size:13px;font-weight:700;fill:#0f172a}.pc2{font-size:6.5px;fill:#64748b}
.dl2 li{cursor:pointer;border-radius:6px;padding:2px 4px;outline:none}.dl2 li.on,.dl2 li:focus-visible{background:var(--pn2)}
.pcard .pie{max-width:150px;margin:2px auto 6px}
.pcard .gs{min-height:2.6em}
@keyframes pin{from{opacity:0}}
@media(prefers-reduced-motion:reduce){.pie .sl{animation:none;transition:none}}
</style>`);
Object.assign(BN,{'Key indicators':'মূল সূচক','Hospital indicators':'হাসপাতালের সূচক','Education indicators':'শিক্ষার সূচক','Remaining':'বাকি','Free beds':'খালি শয্যা','Out of stock':'মজুদ নেই','Not yet immunised':'টিকা বাকি','Absent':'অনুপস্থিত','Vacant':'শূন্য পদ','Not reported':'প্রতিবেদন নেই','Spare capacity':'অবশিষ্ট সক্ষমতা','Did not pass':'অকৃতকার্য'});
const PIE_R=52,PIE_r=27;let PIEN=0;
function wedge(a0,a1){if(a1-a0>=Math.PI*2-1e-6)a1=a0+Math.PI*2-1e-4;const p=(a,r)=>[(60+r*Math.sin(a)).toFixed(2),(60-r*Math.cos(a)).toFixed(2)];const L=a1-a0>Math.PI?1:0;const A=p(a0,PIE_R),B=p(a1,PIE_R),C=p(a1,PIE_r),E=p(a0,PIE_r);return`M${A[0]} ${A[1]}A${PIE_R} ${PIE_R} 0 ${L} 1 ${B[0]} ${B[1]}L${C[0]} ${C[1]}A${PIE_r} ${PIE_r} 0 ${L} 0 ${E[0]} ${E[1]}Z`}
function pie(segs,o={}){const id='pie'+(++PIEN);const tot=segs.reduce((a,s)=>a+Math.max(0,s.v),0)||1;let a=0;
 const sl=segs.map((s,i)=>{const f=Math.max(0,s.v)/tot;if(f<=0)return'';const a0=a,a1=a+f*2*Math.PI;a=a1;const m=(a0+a1)/2;const pct=nf(f*100,0)+'%';
  return`<path class="sl" d="${wedge(a0,a1)}" fill="${s.c||PAL[i%PAL.length]}" style="--dx:${(Math.sin(m)*5).toFixed(2)}px;--dy:${(-Math.cos(m)*5).toFixed(2)}px;animation-delay:${i*60}ms" data-pi="${id}|${i}" data-pl="${esc(s.l)}" data-pv="${esc(s.pv||pct)}" tabindex="0" aria-label="${esc(s.l)}: ${esc(s.pv||pct)}"><title>${esc(s.l)}: ${esc(s.pv||pct)}</title></path>`}).join('');
 return{id,tot,svg:`<svg class="pie" id="${id}" viewBox="0 0 120 120" data-c="${esc(o.center||'')}" data-s="${esc(o.sub||'')}">${sl}<text x="60" y="${o.sub?60:64}" text-anchor="middle" class="pc1">${esc(o.center||'')}</text><text x="60" y="71" text-anchor="middle" class="pc2">${esc(o.sub||'')}</text></svg>`}}
function donut(segs,o={}){const P=pie(segs,o);
 return`<div class="dn">${P.svg}<ul class="dl2">${segs.map((s,i)=>{const pct=nf(Math.max(0,s.v)/P.tot*100,0)+'%';return`<li data-pi="${P.id}|${i}" data-pl="${esc(s.l)}" data-pv="${pct}" tabindex="0"><i style="background:${s.c||PAL[i%PAL.length]}"></i><span>${esc(s.l)}</span><b>${pct}</b>${s.t?`<small>${esc(s.t)}</small>`:''}</li>`}).join('')}</ul></div>`}
function gauge(o){const v=o.v;const b=o.bands.find(([f,t])=>v>=f&&v<=t)||o.bands[v<o.bands[0][0]?0:o.bands.length-1];const s=b[2];
 const ok=o.bands.find(x=>x[2]==='s-ok');const up=o.bands[o.bands.length-1][2]==='s-ok';const shown=Math.max(0,Math.min(100,v));const val=nf(v,o.d??0)+(o.unit||'');
 const goal=up?tr(`Stable at ${nf(ok[0],0)}% or more`,`${nf(ok[0],0)}% বা বেশি হলে স্থিতিশীল`):tr(`Stable at ${nf(ok[1],0)}% or less`,`${nf(ok[1],0)}% বা কম হলে স্থিতিশীল`);
 const P=pie([{l:o.label,v:shown,c:GC[s],pv:val},{l:o.rest||'Remaining',v:100-shown,c:'#e2e8f0',pv:nf(100-shown,o.d??0)+'%'}],{center:val});
 return`<div class="gauge pcard ${s}"><div class="gl2">${esc(o.label)}</div>${P.svg}<div class="gf"><span class="pill ${s}"><span class="dot"></span>${SW[s]}</span>${o.kind?tag(o.kind):''}</div><div class="gs" data-g="${esc(goal)}">${goal}</div></div>`}
function pieHi(t,on){const[id]=t.dataset.pi.split('|');const svg=document.getElementById(id);if(!svg)return;const root=svg.closest('.dn,.pcard')||svg.parentNode;
 root.querySelectorAll('[data-pi]').forEach(e=>e.classList.toggle('on',on&&e.dataset.pi===t.dataset.pi));root.classList.toggle('hov',on);
 const[c1,c2]=svg.querySelectorAll('text');const g=root.querySelector('.gs');
 if(on){c1.textContent=t.dataset.pv;if(g)g.textContent=t.dataset.pl+': '+t.dataset.pv;else c2.textContent=''}
 else{c1.textContent=svg.dataset.c;c2.textContent=svg.dataset.s;if(g)g.textContent=g.dataset.g}}
const pieT=e=>e.target.closest&&e.target.closest('[data-pi]');
document.addEventListener('mouseover',e=>{const t=pieT(e);if(t)pieHi(t,true)});
document.addEventListener('mouseout',e=>{const t=pieT(e);if(t&&!t.contains(e.relatedTarget))pieHi(t,false)});
document.addEventListener('focusin',e=>{const t=pieT(e);if(t)pieHi(t,true)});
document.addEventListener('focusout',e=>{const t=pieT(e);if(t)pieHi(t,false)});
document.addEventListener('click',e=>{const t=pieT(e);if(t)pieHi(t,!t.classList.contains('on'))});

/* ---------- Ring indicators (theme v2) ---------- */
Object.assign(BN,{'Simulated data':'সিমুলেটেড ডেটা','Programme overview':'কর্মসূচির সারসংক্ষেপ'});
function gInfo(o){const v=o.v;const b=o.bands.find(([f,t])=>v>=f&&v<=t)||o.bands[v<o.bands[0][0]?0:o.bands.length-1];const s=b[2];
 const ok=o.bands.find(x=>x[2]==='s-ok');const up=o.bands[o.bands.length-1][2]==='s-ok';const tgt=up?ok[0]:ok[1];const gap=v-tgt;const n=Math.round(Math.abs(gap));
 const bad=up?tgt-v:v-tgt;
 const gapT=n<1?tr('On target','লক্ষ্যে আছে'):gap>0?tr(`${n} points above target`,`লক্ষ্যের চেয়ে ${nf(n,0)} পয়েন্ট বেশি`):tr(`${n} points below target`,`লক্ষ্যের চেয়ে ${nf(n,0)} পয়েন্ট কম`);
 const goal=up?tr(`Stable at ${nf(tgt,0)}% or more`,`${nf(tgt,0)}% বা বেশি হলে স্থিতিশীল`):tr(`Stable at ${nf(tgt,0)}% or less`,`${nf(tgt,0)}% বা কম হলে স্থিতিশীল`);
 const cap=up?tr(`Target ≥ ${nf(tgt,0)}%`,`লক্ষ্য ≥ ${nf(tgt,0)}%`):tr(`Limit ≤ ${nf(tgt,0)}%`,`সীমা ≤ ${nf(tgt,0)}%`);
 return{s,up,tgt,gap,bad,gapT,goal,cap,rank:{'s-c':0,'s-w':1,'s-ok':2}[s]}}
const RGC={'s-c':['#fb7185','#e11d48','#f43f5e99'],'s-w':['#fcd34d','#f97316','#f59e0b99'],'s-ok':['#5eead4','#0d9488','#14b8a699']};
function gauge(o,hot){const I=gInfo(o);const id='rg'+(++PIEN);const C=2*Math.PI*48;const f=Math.max(0,Math.min(1,o.v/100));const[c1,c2,gl]=RGC[I.s];
 const a=Math.max(0,Math.min(100,I.tgt))/100*2*Math.PI;const pt=r=>(60+r*Math.sin(a)).toFixed(1)+' '+(60-r*Math.cos(a)).toFixed(1);
 const val=nf(o.v,o.d??0)+(o.unit||'');
 return`<div class="rc ${I.s}${hot?' hot':''}" style="--gl:${gl}" title="${esc(o.label)}: ${esc(val)} · ${esc(I.goal)}"><div class="rt">${esc(o.label)}</div><div class="rw"><svg viewBox="0 0 120 120" aria-hidden="true"><defs><linearGradient id="${id}" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs><circle class="tr" cx="60" cy="60" r="48"/><circle class="arc" cx="60" cy="60" r="48" stroke="url(#${id})" stroke-dasharray="${(C*f).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 60 60)"/><path class="tk" d="M${pt(37)}L${pt(55)}"/></svg><div class="rv">${val}</div></div><span class="sp ${I.s}">${SW[I.s]}</span><div class="rg1">${I.gapT}</div><div class="rg2"><span class="dsk">${I.goal}</span><span class="mob">${I.cap}</span></div></div>`}
function ringSet(list,o={}){let L=list.map(g=>({g,I:gInfo(g)}));if(o.sort)L=[...L].sort((a,b)=>a.I.rank-b.I.rank||b.I.bad-a.I.bad);
 const c=L.filter(x=>x.I.s==='s-c').length,w=L.filter(x=>x.I.s==='s-w').length,n=c+w,t=L.length;
 const ban=o.banner?`<div class="rb" ${o.id?`id="${o.id}"`:''}><div class="rbh"><span>${o.banner}</span><span class="rbt">${tr('Simulated data','সিমুলেটেড ডেটা')}</span></div><div class="rbn">${n?tr(`${n} of ${t} need attention`,`${nf(t,0)}টির মধ্যে ${nf(n,0)}টিতে মনোযোগ প্রয়োজন`):tr(`All ${t} stable`,`সব ${nf(t,0)}টি স্থিতিশীল`)}</div><div class="rbs">${L.map(x=>`<i class="${x.I.s}"></i>`).join('')}</div><div class="rbm">${tr(`${c} critical · ${w} on watch`,`${nf(c,0)}টি সংকটজনক · ${nf(w,0)}টি নজরদারিতে`)}</div></div>`:'';
 const hot=o.hot?[...L].filter(x=>x.I.s==='s-c').sort((a,b)=>b.I.bad-a.I.bad)[0]:null;
 const grid=`<div class="rgd ${t===4?'r4':''} ${o.hot?'hotm':''}">${L.map(x=>gauge(x.g,x===hot)).join('')}</div>`;
 return o.banner?`<section class="rset">${ban}${grid}</section>`:grid}
const XI={bed:'<path d="M5 3h14v18H5z"/><path d="M12 8v6M9 11h6"/>',pill:'<path d="M10.5 20.5a4.95 4.95 0 01-7-7l7-7a4.95 4.95 0 017 7z"/><path d="M8.5 8.5l7 7"/>',cap:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/>',warn:'<path d="M12 3l10 18H2z"/><path d="M12 10v4M12 17.5v.01"/>',doc:'<path d="M6 2h9l5 5v15H6z"/><path d="M14 2v6h6M9 13h7M9 17h5"/>'};
const xi=k=>`<svg viewBox="0 0 24 24">${XI[k]}</svg>`;
Object.assign(XI,{bed:'<path d="M3 18V6M3 14h18v4M21 14v-2a3 3 0 00-3-3h-7v5"/><circle cx="7" cy="11" r="2"/>',heart:'<path d="M12 20s-7-4.4-9-9a5 5 0 019-3 5 5 0 019 3c-2 4.6-9 9-9 9z"/>',bolt:'<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',bars:'<path d="M5 20v-6M12 20V8M19 20V4"/>',rocket:'<path d="M5 15c-1.5 1.5-2 5-2 5s3.5-.5 5-2M9 15l-3-3c1-4 5-9 13-9 0 8-5 12-9 13z"/><circle cx="15" cy="9" r="1.6"/>',arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8v.01"/>'});
const SPC={bed:['#4f46e5','#818cf8'],pill:['#e11d48','#fb7185'],cap:['#f97316','#fbbf24'],warn:['#059669','#34d399'],doc:['#2563eb','#818cf8']};
function xspark(a,k){a=a.filter(x=>x!=null);if(a.length<2)return'';const lo=Math.min(...a),hi=Math.max(...a),r=hi-lo||1;const id='sp'+(++PIEN);const[c1,c2]=SPC[k];
 const pts=a.map((x,i)=>[(i/(a.length-1)*100).toFixed(1),(36-(x-lo)/r*30).toFixed(1)]);const d='M'+pts.map(p=>p.join(' ')).join('L');
 return`<svg class="xsp" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" x2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient><linearGradient id="${id}a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c2}" stop-opacity=".28"/><stop offset="1" stop-color="${c2}" stop-opacity="0"/></linearGradient></defs><path d="${d}L100 40L0 40Z" fill="url(#${id}a)"/><path d="${d}" fill="none" stroke="url(#${id})" stroke-width="2" vector-effect="non-scaling-stroke" stroke-linejoin="round"/></svg>`}
const BLDG=`<svg class="xbld" viewBox="0 0 420 260" aria-hidden="true"><defs><linearGradient id="bdA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ddd6fe"/><stop offset="1" stop-color="#8b5cf6" stop-opacity=".75"/></linearGradient><radialGradient id="bdG"><stop offset="0" stop-color="#f5d0fe" stop-opacity=".7"/><stop offset="1" stop-color="#f5d0fe" stop-opacity="0"/></radialGradient><linearGradient id="bdW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a78bfa" stop-opacity=".35"/><stop offset="1" stop-color="#a78bfa" stop-opacity="0"/></linearGradient></defs><ellipse cx="210" cy="150" rx="210" ry="95" fill="url(#bdG)"/><g id="bdB"><g fill="url(#bdA)"><path d="M20 168h80v-40H20z"/><path d="M320 168h80v-40h-80z"/><path d="M88 168h54V84H88z"/><path d="M278 168h54V84h-54z"/><path d="M140 168h140V52H140z"/><path d="M186 168h48V30h-48z"/></g><g fill="#2e1065" opacity=".55"><circle cx="210" cy="78" r="13"/><path d="M196 120h28v48h-28z"/><path d="M154 70h8v80h-8zM170 70h8v80h-8zM242 70h8v80h-8zM258 70h8v80h-8z"/><path d="M100 100l15-12 15 12v40h-30zM290 100l15-12 15 12v40h-30z"/><path d="M40 168v-20a10 10 0 0120 0v20zM360 168v-20a10 10 0 0120 0v20z"/></g></g><path d="M0 168h420v92H0z" fill="url(#bdW)"/><use href="#bdB" transform="translate(0 336) scale(1 -1)" opacity=".22"/></svg>`;


const pilotOf=r=>PILOTS.find(p=>p.r===r);
const pilotBanner=r=>{const p=pilotOf(r);return p?`<div class="banner info"><b>${tr('Priority pilot '+p.id,'অগ্রাধিকার পাইলট '+p.id)}:</b> ${tr(p.en,p.bn)}. ${tr(p.de,p.db)} <span class="nowrap">${p.cat.map(c=>`<a href="#catalogue" data-act="catgo" data-v="${c}">${c}</a>`).join(' · ')}</span></div>`:''};
const catName=id=>CAT.find(c=>c.id===id).n;
const stockOuts=()=>{let n=0;for(const m of D.meds)m.stock.forEach((v,j)=>{if(j>0&&daysCover(m,j)<7)n++});return n};
const expSoon=()=>D.meds.filter(m=>m.exp<=90).length;
const atRisk=()=>D.stu.filter(s=>s.st==='Open'&&riskOf(s).r>=60);
const overdue=()=>D.files.filter(f=>f.st==='Open'&&f.days>f.sla);
const hmisLive=()=>D.hosp.slice(0,D.ops.hmisSites);

function decHTML(){const all=S.decAll||D.dec.length<=3;const LS=all?D.dec:[...D.dec.filter(x=>x.status==='Pending'),...D.dec.filter(x=>x.status!=='Pending')].slice(0,3);return`<div class="dec">${LS.map(x=>`<div class="dc ${x.status!=='Pending'?'done':''}"><p>${esc(x.t)}</p><small>From ${esc(x.from)} · due ${esc(x.due)} · impact ${x.imp} · <b>${x.status}</b></small>${x.status==='Pending'&&ROLES[S.role].lvl>=3?`<div class="acts"><button class="btn sm pri" data-act="dec" data-v="${x.id}|Approved">Approve</button><button class="btn sm" data-act="dec" data-v="${x.id}|Deferred">Defer</button><button class="btn sm" data-act="dec" data-v="${x.id}|More information requested">Ask for more</button></div>`:x.status==='Pending'?`<small style="display:block;margin-top:6px">${tr('Only the Ministry Secretary role can approve.','শুধু মন্ত্রণালয়ের সচিবের ভূমিকা অনুমোদন করতে পারে।')}</small>`:''}</div>`).join('')}</div>${D.dec.length>3?`<button class="btn sm" style="margin-top:10px" data-act="decall">${all?'Show fewer':'Show all '+D.dec.length+' decisions'}</button>`:''}<p class="note">${tr('Approvals are recorded and logged; the platform never acts on its own.','অনুমোদন রেকর্ড ও লগ করা হয়; প্ল্যাটফর্ম নিজে থেকে কোনো পদক্ষেপ নেয় না।')}</p>`}
function ripHTML(){return D.rip.length?`<div class="rip">${D.rip.map(r=>`<div class="rp"><b>${esc(r.title)}</b> <small style="color:var(--mu2)">${r.t}</small><ul>${r.ch.map(c=>`<li>${c.txt} <a href="#${c.r}">${c.sec}</a></li>`).join('')}</ul></div>`).join('')}</div>`:`<div class="empty">${tr('Approve or defer an item on the left.<br>Its effects on the pilot screens will appear here.','বাম দিকে একটি বিষয় অনুমোদন বা স্থগিত করুন।<br>পাইলট স্ক্রিনে এর প্রভাব এখানে দেখা যাবে।')}</div>`}

/* ---------- Sections ---------- */
const V={};
V.overview=()=>{const d=D,k=d.k;const so=stockOuts(),ar=atRisk().length,od=overdue().length;
 const five=[
  {l:'Bed occupancy',i:'bed',v:nf(k.occ.val,0)+'%',m:tr('64 districts','৬৪ জেলা'),s:st(k.occ.val,85,95,false),r:'health'},
  {l:'Medicine stock-out alerts',i:'pill',v:nf(so,0),m:tr('Pilot stores and facilities','পাইলট ভান্ডার ও স্বাস্থ্যকেন্দ্র'),s:so?'s-c':'s-ok',r:'supply'},
  {l:'Student attendance',i:'cap',v:nf(k.att.val,0)+'%',m:tr('Today','আজ'),s:st(k.att.val,90,82),r:'education'},
  {l:'High-risk students (pilot)',i:'warn',v:nf(ar,0),m:tr('10 pilot schools','১০টি পাইলট বিদ্যালয়'),s:ar>15?'s-c':ar?'s-w':'s-ok',r:'dropout'},
  {l:'Files past deadline',i:'doc',v:nf(od,0),m:tr('E-office pilot','ই-অফিস পাইলট'),s:od>4?'s-c':od?'s-w':'s-ok',r:'eoffice'}];
 const SR={bed:k.occ.m,pill:k.med.m.map(x=>100-x),cap:d.ser.att,warn:d.ser.risk,doc:k.alerts.m};
 const worstH=topN(d.reg,r=>r.hneed,1)[0],worstE=topN(d.reg,r=>r.erisk,1)[0];
 const G=[
  {label:'Bed occupancy',v:k.occ.val,unit:'%',bands:BAND(85,95,'down',40,120)},
  {label:'Medicines available',v:k.med.val,unit:'%',bands:BAND(85,92,'up',50,100)},
  {label:'Immunisation coverage',v:k.imm.val,unit:'%',bands:BAND(85,95,'up',50,100)},
  {label:'Student attendance',v:k.att.val,unit:'%',bands:BAND(82,90,'up',50,100)},
  {label:'Teacher posts filled',v:100-k.tvac.val,unit:'%',bands:BAND(85,93,'up',50,100)},
  {label:'EMIS completeness',v:k.emis.val,unit:'%',bands:BAND(80,95,'up',40,100)}];
 const mv=a=>a&&a.length?a.reduce((s,x)=>s+x,0)/a.length:null;const SER=[k.occ.m,k.med.m,k.imm.m,k.att.m,k.tvac.m&&k.tvac.m.map(x=>100-x),k.emis.m];
 const G30=G.map((g,i)=>{const m=mv(SER[i]);return m==null?g:{...g,v:m}});
 const GI=G.map(g=>({g,I:gInfo(g)}));const cnt=s=>GI.filter(x=>x.I.s===s).length;
 const worst=[...GI].filter(x=>x.I.s!=='s-ok').sort((a,b)=>b.I.bad-a.I.bad)[0];
 return`<section class="xhero" id="pulse"><div><h1>${tr('Programme overview','কর্মসূচির সারসংক্ষেপ')}</h1><p class="xhf">${tr(`Health and education digital programme, Bangladesh: ${so} medicine stock-out alerts and ${ar} high-risk students need action today`,`স্বাস্থ্য ও শিক্ষা ডিজিটাল কর্মসূচি, বাংলাদেশ: আজ ${nf(so,0)}টি ওষুধ সংকট সতর্কতা ও ${nf(ar,0)} জন উচ্চ ঝুঁকির শিক্ষার্থীর বিষয়ে পদক্ষেপ প্রয়োজন`)}</p>
 <div class="xhc"><span>${xi('heart')}${tr(`Highest health pressure: ${worstH.n}`,`স্বাস্থ্যখাতে সর্বোচ্চ চাপ: ${N(worstH.n)}`)}</span><span>${xi('cap')}${tr(`Highest education risk: ${worstE.n}`,`শিক্ষায় সর্বোচ্চ ঝুঁকি: ${N(worstE.n)}`)}</span></div>
 <p class="xhs">${xi('bolt')}<span>${tr(`Snapshot at ${tsStr(0)}, Dhaka time. All operational figures are simulated demonstration data.`,`${tsStr(0)}-এর চিত্র, ঢাকা সময়। সব কার্যক্রম-তথ্য সিমুলেটেড ডেমো ডেটা।`)}</span></p></div>${BLDG}
 <div class="xcard"><div class="xch"><b>${tr(`${G.length} key indicators`,`${nf(G.length,0)}টি মূল সূচক`)}</b><a href="#overview" onclick="event.preventDefault();document.getElementById('gauges').scrollIntoView({behavior:'smooth',block:'start'})">${tr('View all','সব দেখুন')} <svg viewBox="0 0 24 24">${XI.arrow}</svg></a></div><div class="x3">${['s-c','s-w','s-ok'].map(s=>`<div class="${s}"><b>${nf(cnt(s),0)}</b><span>${SW[s]}</span></div>`).join('')}</div><div class="xbar">${['s-c','s-w','s-ok'].filter(s=>cnt(s)).map(s=>`<i class="${s}" style="flex:${cnt(s)}"></i>`).join('')}</div><p>${xi('target')}<span>${worst?tr(`Largest gap: ${worst.g.label}, ${Math.round(worst.I.bad)} points ${worst.I.up?'below':'above'} target`,`সবচেয়ে বড় ঘাটতি: ${tx(worst.g.label)}, লক্ষ্যের চেয়ে ${nf(Math.round(worst.I.bad),0)} পয়েন্ট ${worst.I.up?'কম':'বেশি'}`):tr('Every indicator is at or better than target','সব সূচক লক্ষ্যে বা তার চেয়ে ভালো')}</span></p></div></section>`
 +`<div class="xk5">${five.map(x=>`<a class="xk ${x.s} xi-${x.i}" href="#${x.r}"><span class="xki">${xi(x.i)}</span><span class="xkl">${x.l}</span><span class="xkr"><span class="xkv">${x.v}</span>${xspark(SR[x.i]||[],x.i)}</span><span class="xkf"><small>${x.m}</small><span class="sp xa ${x.s}">${SW[x.s]}<svg viewBox="0 0 24 24">${XI.arrow}</svg></span></span></a>`).join('')}</div>
 <div class="xmore"><span>${tr('Built from the Health & Education Digital Solutions Catalogue: 16 health, 16 education and 7 cross-ministry solutions.','স্বাস্থ্য ও শিক্ষা ডিজিটাল সমাধান ক্যাটালগ অনুসারে তৈরি: ১৬টি স্বাস্থ্য, ১৬টি শিক্ষা ও ৭টি আন্তঃমন্ত্রণালয় সমাধান।')}</span><a href="#catalogue">${tr('Open the solutions catalogue →','সমাধান ক্যাটালগ খুলুন →')}</a></div>`
 +`<section class="pn" id="gauges"><h2><span class="hic">${xi('bars')}</span>${tr('Key indicators','মূল সূচক')}<span class="hct"><span class="tg tgv">${tr('Simulated data','সিমুলেটেড ডেটা')}</span><select class="per" aria-label="Period" onchange="S.kper=this.value;render()"><option value="t" ${S.kper!=='m'?'selected':''}>${tr('Today','আজ')}</option><option value="m" ${S.kper==='m'?'selected':''}>${tr('Last 30 days','গত ৩০ দিন')}</option></select></span></h2>`+ringSet(S.kper==='m'?G30:G,{hot:true})+`<p class="rnote">${xi('info')}${tr('Colour shows stable (green), watch (amber) or critical (red). The tick on each ring marks the target.','রং দেখায় স্থিতিশীল (সবুজ), নজরদারি (হলুদ) নাকি সংকটজনক (লাল)। প্রতিটি বৃত্তের দাগটি লক্ষ্য নির্দেশ করে।')}</p>`+`</section>`
 +`<section class="pn xpil" id="pilots"><h2><span class="hic rk">${xi('rocket')}</span>${tr('Priority pilots','অগ্রাধিকার পাইলট')}<a class="btn sm va" href="#roadmap">${tr('View all','সব দেখুন')} <svg viewBox="0 0 24 24">${XI.arrow}</svg></a></h2><div class="pil">${PILOTS.map(p=>{const m=pilotMetric(p.r);return`<a class="pc ${m.s}" href="#${p.r}" title="${esc(m.t)}"><span class="pct"><span class="pnum">${p.id}</span><span class="sp ${m.s}">${SW[m.s]}</span></span><b>${tr(p.en,p.bn)}</b><small>${tr(p.de,p.db)}</small><span class="pm">${m.t}</span><span class="pgo"><svg viewBox="0 0 24 24">${XI.arrow}</svg></span></a>`}).join('')}</div></section>`
 +`<div class="g2">${P('Approvals awaiting the Secretary',decHTML(),{id:'decs'})}${P('What your approvals changed',ripHTML(),{id:'ripple'})}</div>`
 +P('Service coverage by district',seg('mapm',[['health','Health pressure'],['edu','Education risk']],S.mapm)+(S.mapm==='edu'?rmap(r=>r.erisk,v=>'Risk score '+v,v=>st(v,45,65,false),{rank:v=>v,rankTitle:'Highest education risk'}):rmap(r=>r.hneed,(v,r)=>`Need score ${v} · beds ${nf(r.occ,0)}%`,v=>st(v,55,75,false),{rank:v=>v,rankTitle:'Needs investment first'})),{id:'omap',tag:'SIM'})};
function pilotMetric(r){const d=D;switch(r){
 case'hmis':{const h=hmisLive();return{s:'s-ok',t:tr(`${h.length} hospitals live · data ${nf(avg(h,'comp'),0)}% complete`,`${h.length}টি হাসপাতাল চালু · তথ্য ${nf(avg(h,'comp'),0)}% সম্পূর্ণ`)}}
 case'supply':{const n=stockOuts();return{s:n?'s-c':'s-ok',t:tr(`${n} stock-out alerts · ${D.req.filter(q=>q.st==='Pending').length} requisitions pending`,`${n}টি সংকট সতর্কতা · ${D.req.filter(q=>q.st==='Pending').length}টি চাহিদাপত্র অপেক্ষমাণ`)}}
 case'education':{const o=d.dq.filter(q=>!q.done).length;return{s:o>2?'s-w':'s-ok',t:tr(`${o} data-quality issues open`,`${o}টি তথ্যমান সমস্যা খোলা`)}}
 case'dropout':{const n=atRisk().length;return{s:n>15?'s-c':'s-w',t:tr(`${n} high-risk students to follow up`,`${n} জন উচ্চ ঝুঁকির শিক্ষার্থীর ফলো-আপ বাকি`)}}
 case'eoffice':{const n=overdue().length;return{s:n>4?'s-c':'s-w',t:tr(`${n} files past deadline`,`${n}টি নথি সময়সীমা পেরিয়েছে`)}}}}

V.health=()=>{const d=D,k=d.k;const tp=topN(d.reg,r=>r.hneed,8);
 return head('Health command dashboard',tr(`${N(tp[0].n)} and ${N(tp[1].n)} show the highest pressure on beds, staff and medicines`,`${N(tp[0].n)} ও ${N(tp[1].n)}-এ শয্যা, জনবল ও ওষুধের ওপর সবচেয়ে বেশি চাপ`),tr('Catalogue solution H1, with disease surveillance (H11) and maternal and child health tracking (H9). Simulated data.','ক্যাটালগ সমাধান H1, সঙ্গে রোগ নজরদারি (H11) ও মা-শিশু স্বাস্থ্য ট্র্যাকিং (H9)। সিমুলেটেড ডেটা।'))
 +ringSet([{label:'Bed occupancy',v:k.occ.val,unit:'%',bands:BAND(85,95,'down',40,120)},{label:'Emergency department load',v:k.ed.val,unit:'%',bands:BAND(85,100,'down',40,120)},{label:'Doctor posts filled',v:100-k.docv.val,unit:'%',bands:BAND(70,85,'up',40,100)},{label:'Medicines available',v:k.med.val,unit:'%',bands:BAND(85,92,'up',50,100)}],{banner:tr('Hospital indicators','হাসপাতালের সূচক'),sort:true,id:'hgauges'})
 +pilotBanner('hmis')
 +`<div class="kg">${['visits','occ','ed','docv','med','imm','anc','alerts'].map(i=>kpiTile(k[i])).join('')}</div>`
 +P('Health pressure by district',rmap(r=>r.hneed,(v,r)=>`Need score ${v} · beds ${nf(r.occ,0)}% · medicines ${nf(r.med,0)}%`,v=>st(v,55,75,false),{rank:v=>v,rankTitle:'Needs investment first'}),{tag:'SIM'})
 +`<div class="g2">${P('Facility visits, last 30 days',chart([{n:'Visits',v:d.ser.opd,d:0}],dL,''),{tag:'SIM'})}${P('Patients by service today',donut([['Outpatient',62],['Emergency',11],['Inpatient admissions',7],['Maternal care',9],['Child health',11]].map(([l,v])=>({l,v:v*rr(.9,1.1)})),{center:short(k.visits.val),sub:'visits'}),{tag:'SIM'})}</div>`
 +`<div class="g2">${P('Disease surveillance alerts',list(d.alerts.map(a=>({s:a.s,t:`${tr(a.t,N(a.t))} — ${N(a.r)}`,m:tr(`${a.n} cases this week · alert sent to district team`,`এ সপ্তাহে ${a.n} জন · জেলা দলকে সতর্কবার্তা পাঠানো হয়েছে`)}))),{tag:'SIM'})}${P('Districts needing attention',table(['District','#Beds','#Emergency','#Doctors vacant','#Medicines'],tp.map(r=>[esc(r.n),nf(r.occ,0)+'%',nf(r.ed,0)+'%',nf(r.docv,0)+'%',nf(r.med,0)+'%']),{hn:[2]}),{tag:'SIM'})}</div>`};

V.hmis=()=>{const d=D;const live=hmisLive();const h=d.hosp[S.hsel]||d.hosp[0];const q=d.queue;const wait=avg(live,'opdWait');
 const STG=['Waiting','With doctor','Lab / pharmacy','Done'];
 return head('HMIS pilot',tr(`${live.length} pilot hospitals live; average outpatient wait ${nf(wait,0)} minutes`,`${live.length}টি পাইলট হাসপাতাল চালু; বহির্বিভাগে গড় অপেক্ষা ${nf(wait,0)} মিনিট`),tr('Catalogue solutions H2 and H4: registration, queue tokens, admissions, discharge and referrals. Patients are shown by token only.','ক্যাটালগ সমাধান H2 ও H4: নিবন্ধন, সিরিয়াল টোকেন, ভর্তি, ছাড়পত্র ও রেফারাল। রোগীকে শুধু টোকেন নম্বরে দেখানো হয়।'))
 +pilotBanner('hmis')
 +P('Pilot hospitals',table(['Hospital','Status','#Registrations today','#OPD wait (min)','#Bed occupancy','#Referrals out','#Data complete'],d.hosp.map((x,i)=>({attr:`class="cl ${i===S.hsel?'sel':''}" data-act="hsel" data-v="${i}" tabindex="0"`,cells:[`<b>${esc(x.n)}</b>`,i<d.ops.hmisSites?pill('s-ok','Live'):pill('','Planned'),i<d.ops.hmisSites?nf(x.reg,0):'—',i<d.ops.hmisSites?nf(x.opdWait,0):'—',nf(x.occ,0)+'%',i<d.ops.hmisSites?x.ref:'—',i<d.ops.hmisSites?pill(st(x.comp,90,75),nf(x.comp,0)+'%'):'—']})),{stack:true,hn:[5]}),{tag:'SIM',id:'hosp'})
 +`<div class="g2">${P(`Live queue — ${esc(h.n)}`,`<div class="qbar"><button class="btn sm pri" data-act="qnew">${tr('Register patient','রোগী নিবন্ধন')}</button><span class="note" style="margin:0">${tr('Tap a token to move it to the next step.','পরবর্তী ধাপে নিতে টোকেনে চাপুন।')}</span></div><div class="kan">${STG.map((s,si)=>`<div class="kc"><h4>${s} <small>${q.filter(x=>x.st===si).length}</small></h4>${q.filter(x=>x.st===si).map(x=>`<button class="tok ${si===3?'done':''}" data-act="qmove" data-v="${x.tok}"><b>${x.tok}</b><small>${x.dept} · ${x.wait} min</small></button>`).join('')||'<div class="empty sm">—</div>'}</div>`).join('')}</div>`,{tag:'SIM',id:'queue'})}`
 +P('Registrations today by pilot hospital',cols(live.map(x=>({l:x.dist,v:x.reg,c:'#2563eb',t:nf(x.reg,0)})),{},250),{tag:'SIM'})+`</div>`
 +P('Pilot success measures',table(['Measure','Baseline','Pilot target','#Now'],[['Patient registration time','10 min','3 min',nf(rr(3.5,5),1)+' min'],['Average outpatient wait','95 min','45 min',nf(wait,0)+' min'],['Monthly report completeness','60%','95%',nf(avg(live,'comp'),0)+'%'],['Referrals with digital record','0%','80%',nf(rr(35,60),0)+'%']].map(r=>r.map(esc))),{tag:'FCST'})+`<p class="note">${tr('Baselines and targets are proposals for discussion; real values are set during discovery.','ভিত্তি ও লক্ষ্যগুলো আলোচনার প্রস্তাব; প্রকৃত মান নির্ধারিত হবে প্রাথমিক মূল্যায়নে।')}</p>`};

V.supply=()=>{const d=D;const rows=[];d.meds.forEach((m,mi)=>m.stock.forEach((v,j)=>{if(j>0){const dc=daysCover(m,j);if(dc<14)rows.push({m,mi,j,dc})}}));rows.sort((a,b)=>a.dc-b.dc);
 const so=stockOuts();const pend=d.req.filter(q=>q.st==='Pending');
 const status={ok:0,low:0,out:0};d.meds.forEach(m=>m.stock.forEach((v,j)=>{if(j){const c=daysCover(m,j);c<7?status.out++:c<30?status.low++:status.ok++}}));
 return head('Medicine supply chain',tr(`${so} stock-out alerts and ${expSoon()} batches expiring within 90 days across the pilot network`,`পাইলট নেটওয়ার্কে ${so}টি ওষুধ সংকট সতর্কতা ও ৯০ দিনের মধ্যে মেয়াদোত্তীর্ণ ${expSoon()}টি ব্যাচ`),tr('Catalogue solution H5: from the central store to district stores and facilities. Simulated data.','ক্যাটালগ সমাধান H5: কেন্দ্রীয় ভান্ডার থেকে জেলা ভান্ডার ও স্বাস্থ্যকেন্দ্র পর্যন্ত। সিমুলেটেড ডেটা।'))
 +pilotBanner('supply')
 +`<div class="g2">${P('Stock status (item × facility)',donut([{l:'Adequate (30+ days)',v:status.ok,c:'#10b981'},{l:'Low (7–30 days)',v:status.low,c:'#f59e0b'},{l:'Stock-out risk (<7 days)',v:status.out,c:'#ef4444'}],{center:String(status.ok+status.low+status.out),sub:'stock lines'}),{tag:'SIM'})}${P('Days of cover at the central store',cols(d.meds.map(m=>({l:m.n.split(' ')[0],v:daysCover(m,0),c:st(daysCover(m,0),60,30),t:nf(daysCover(m,0),0)})),{ref:30},260),{tag:'SIM'})}</div>`
 +P('Requisitions awaiting approval',pend.length?table(['Requisition','Medicine','To','#Quantity','#Age','Action'],pend.map(q=>[q.id,esc(d.meds[q.m].n),esc(d.fac[q.f]),nf(q.qty,0)+' '+d.meds[q.m].u,q.age+' d',ROLES[S.role].lvl>=2?`<button class="btn sm pri" data-act="rq" data-v="${q.id}|ok">Approve</button> <button class="btn sm" data-act="rq" data-v="${q.id}|no">Reject</button>`:`<small>${tr('Directorate officer or Secretary approves','অধিদপ্তর কর্মকর্তা বা সচিব অনুমোদন করেন')}</small>`]),{stack:true}):`<p class="note" style="margin:0">${tr('No requisitions waiting.','কোনো চাহিদাপত্র অপেক্ষমাণ নেই।')}</p>`,{tag:'SIM',id:'reqs'})
 +`<div class="g2">${P('Stock alerts (under 14 days of cover)',rows.length?table(['Medicine','Facility','#Days left'],rows.slice(0,10).map(x=>[esc(x.m.n),esc(d.fac[x.j]),pill(x.dc<7?'s-c':'s-w',nf(x.dc,1)+' d')]),{stack:true}):`<p class="note">${tr('No alerts.','কোনো সতর্কতা নেই।')}</p>`,{tag:'SIM'})}${P('Batches expiring within 90 days',table(['Medicine','Batch','#Days to expiry'],d.meds.filter(m=>m.exp<=120).sort((a,b)=>a.exp-b.exp).map(m=>[esc(m.n),m.batch,pill(m.exp<=60?'s-c':m.exp<=90?'s-w':'s-ok',m.exp+' d')]),{stack:true})+`<p class="note">${tr('Redistribute near-expiry batches to high-use facilities before they are written off.','মেয়াদ শেষ হওয়ার আগে কাছাকাছি-মেয়াদি ব্যাচ বেশি ব্যবহারকারী কেন্দ্রে পাঠান।')}</p>`,{tag:'SIM'})}</div>`};
