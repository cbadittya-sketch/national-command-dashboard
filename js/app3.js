Object.assign(BN,{'Stability':'স্থিতিশীলতা','Health pressure':'স্বাস্থ্যখাতের চাপ','Major projects':'বড় প্রকল্প','Flood and drought risk':'বন্যা ও খরার ঝুঁকি','Satisfaction':'সন্তুষ্টি','Recorded crime':'নথিভুক্ত অপরাধ','NBR share Tk 6.04 tn':'এনবিআরের অংশ ৬.০৪ ট্রিলিয়ন টাকা','Simulated.':'সিমুলেটেড।','Added to the Prime Minister\'s decision list':'প্রধানমন্ত্রীর সিদ্ধান্ত তালিকায় যুক্ত হয়েছে','Request sent to':'অনুরোধ পাঠানো হয়েছে'});
const BNM={Jan:'জানু',Feb:'ফেব্রু',Mar:'মার্চ',Apr:'এপ্রি',May:'মে',Jun:'জুন',Jul:'জুলাই',Aug:'আগ',Sep:'সেপ্টে',Oct:'অক্টো',Nov:'নভে',Dec:'ডিসে'};
const BNP={district:'জেলা',state:'রাজ্য',province:'প্রদেশ'};
/* ---------- Language ---------- */
const L=()=>S.lang==='bn';
const tr=(e,b)=>L()?b:e;
const N=x=>L()?(BN[x]??x):x;
const DIG='০১২৩৪৫৬৭৮৯';
const toBn=s=>String(s).replace(/[0-9]/g,d=>DIG[d]);
const B_=x=>tp(x)??x;
const RULES=[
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
const SUBS=[[' / 100 stability',' / ১০০ স্থিতিশীলতা'],[' per 100k',' প্রতি লাখে'],['% literacy','% সাক্ষরতা'],[' / 100 risk',' / ১০০ ঝুঁকি'],[' / 100 satisfaction',' / ১০০ সন্তুষ্টি'],['Need score ','প্রয়োজন স্কোর '],[' · beds ',' · শয্যা '],[' · stock-outs ',' · ওষুধ সংকট '],[' bn USD',' বিলিয়ন ডলার'],[' tn BDT',' ট্রিলিয়ন টাকা'],['Tk ','৳'],[' crore',' কোটি'],[' GW',' গিগাওয়াট'],[' pp',' শতাংশ পয়েন্ট'],[' late',' বিলম্বিত'],[' shelters',' আশ্রয়কেন্দ্র'],[' hospitals',' হাসপাতাল'],[' teams',' দল'],[' projects',' প্রকল্প'],[' project',' প্রকল্প'],['updated ','হালনাগাদ '],[' months',' মাস']];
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


function build(){
 const c=C[S.c];seed(S.c+TODAY.getDate());
 const d={c,rip:[],imp:{res:0,finf:0,def:0},flags:{}};
 const regs=isBD()?BD_DISTRICTS.map(([n,dv])=>({n,dv})):c.regions.map(([n,x,y])=>({n,x,y}));
 d.reg=regs.map(r=>({...r,stab:rr(48,88),occ:rr(64,108),ed:rr(55,118),doc:rr(3,14),stock:rr(2,19),lit:Math.min(99,rr(c.lit-14,c.lit+10)),drop:rr(5,22),att:rr(78,95),tchr:rr(3,24),crime:rr(60,260),flood:rr(8,70),air:rr(45,240),drought:rr(5,85),cyc:rr(0,40),sent:rr(32,74),outage:rr(.4,6.5),comp:ri(isBD()?120:800,isBD()?1500:9500),imr:rr(14,38)}));
 if(isBD())d.reg.forEach(r=>{if(COASTAL.includes(r.n)){r.cyc=rr(55,95);r.flood=rr(45,85)}if(RIVERINE.includes(r.n))r.flood=rr(60,96);if(['Dhaka','Narayanganj','Gazipur'].includes(r.n))r.air=rr(180,260);if(['Rajshahi','Chapai Nawabganj','Naogaon','Natore'].includes(r.n))r.drought=rr(60,90)});
 d.reg.forEach(r=>r.hraw=r.occ*.35+r.ed*.2+(15-r.doc)*2.5+r.stock*1.6+r.imr*.6);{const lo=Math.min(...d.reg.map(r=>r.hraw)),hi=Math.max(...d.reg.map(r=>r.hraw));d.reg.forEach(r=>r.hneed=Math.round(20+(r.hraw-lo)/(hi-lo||1)*75))}
 const I=[['National Stability Index','national stability','জাতীয় স্থিতিশীলতা'],['Economic Health Index','economic health','অর্থনৈতিক স্বাস্থ্য'],['Public Satisfaction Index','public satisfaction','জনসন্তুষ্টি'],['National Security Status','national security','জাতীয় নিরাপত্তা'],['Government Performance Index','government performance','সরকারি কর্মদক্ষতা'],['Infrastructure Health','infrastructure health','অবকাঠামো'],['Public Health Status','public health','জনস্বাস্থ্য'],['Food and Energy Security','food and energy security','খাদ্য ও জ্বালানি নিরাপত্তা'],['International Relations Status','international relations','আন্তর্জাতিক সম্পর্ক'],['Active National Emergencies','emergency response','জরুরি সাড়া']];
 d.idx=I.map(([n,sh,sb])=>({n,sh,sb,get short(){return L()?this.sb:this.sh},v:rr(56,84),ch:rr(-2.6,2.6)}));
 d.idx[7].v=rr(50,58);d.idx[1].v=isBD()?rr(55,62):d.idx[1].v;d.idx[4].v=Math.min(d.idx[4].v,rr(55,64));
 const cu=c.cur;
 d.k={
  pop:K('Total population',c.pop,' m',{vol:.0002,good:'none',src:c.bureau+' projection',kind:'EST'}),
  gdp:K('GDP (nominal, annualised)',c.gdp,' bn USD',{d:0,vol:.004,src:c.bureau,kind:'EST',sub:'Growth '+nf(c.gr,1)+'% y/y'}),
  gr:K('Real GDP growth',c.gr,'%',{vol:.04,src:c.bureau+' quarterly accounts',kind:'EST'}),
  inf:K('Inflation (CPI, y/y)',c.inf,'%',{good:'down',vol:.03,src:c.bureau+' CPI'}),
  res:K('Foreign exchange reserves',c.res,' bn USD',{vol:.02,src:c.cb}),
  debt:K('Public debt',c.debt,'% GDP',{good:'down',vol:.004,src:'Ministry of Finance'}),
  un:K('Unemployment rate',c.un,'%',{good:'down',vol:.03,src:c.bureau+' labour force survey',kind:'EST'}),
  rev:K('Govt revenue (fiscal year to date)',c.rev,' tn '+cu,{d:2,vol:.012,src:c.revA+' / Finance'}),
  exp:K('Govt expenditure (fiscal year to date)',c.exp,' tn '+cu,{d:2,good:'none',vol:.012,src:'Accountant General'}),
  def:K('Fiscal deficit (projected)',c.def,'% GDP',{good:'down',vol:.02,src:'Ministry of Finance',kind:'FCST'}),
  gen:K('Peak electricity generation',c.gen,' GW',{vol:.03,src:c.grid,sub:'Demand '+nf(c.dem,1)+' GW'}),
  short:K('Peak power shortfall (today)',c.dem-c.gen,' GW',{good:'down',vol:.08,src:c.grid+' live feed',sub:'Demand '+nf(c.dem,1)+' GW · supply '+nf(c.gen,1)+' GW'}),
  ex:K('Exports (12-month)',c.ex,' bn USD',{vol:.012,src:c.trade}),
  im:K('Imports (12-month)',c.im,' bn USD',{good:'down',vol:.012,src:c.trade}),
  finf:K('Food inflation (y/y)',c.finf,'%',{good:'down',vol:.04,src:c.bureau+' CPI'}),
  fxr:K('Exchange rate ('+cu+' per USD)',c.fxr,'',{good:'down',vol:.004,src:c.cb}),
  rate:K('Policy interest rate',c.rate,'%',{good:'none',vol:0,src:c.cb}),
  tax:K('Tax collection vs target (FYTD)',rr(84,97),'%',{vol:.01,src:c.revA}),
  fdi:K('Net FDI inflows (12-month)',c.gdp*rr(.004,.012),' bn USD',{vol:.03,src:c.cb}),
  ipi:K('Industrial production growth',rr(1,7),'%',{vol:.08,src:c.bureau+' IPI',kind:'EST'}),
  sme:K('SME credit growth (y/y)',rr(4,12),'%',{vol:.05,src:c.cb}),
  npl:K('Bank non-performing loans',rr(3,8),'%',{good:'down',vol:.02,src:c.cb}),
  pov:K('Poverty rate (latest survey)',c.pov,'%',{good:'down',vol:.002,src:c.bureau+' household survey',kind:'EST',age:60*24*90}),
  mkt:K(c.mkt[0],c.mkt[1],'',{d:0,vol:.015,src:'Stock exchange'})
 };
 if(isBD())for(const[id,p]of Object.entries(PUBK))d.k[id]={d:1,good:'up',kind:'PUB',...p,pub:true};
 d.ser={inf:walk(c.inf,.04,12),finf:walk(c.finf,.05,12),res:walk(c.res,.03,12),ex:walk(c.ex/12,.05,12),im:walk(c.im/12,.05,12),mkt:d.k.mkt.m,gen:walk(c.gen,.02,30),dem:walk(c.dem,.018,30)};
 if(!isBD()){d.k.inf.y=d.ser.inf;d.k.finf.y=d.ser.finf;d.k.res.y=d.ser.res}
 d.ops={foodRes:rr(66,78),cyber:rr(44,56),relief:0,committed:0};
 // Ministries
 d.min=MINS.map(([n,obj,kp])=>{const kpi=kp.map(([kn,u,t])=>({n:kn,u,t,a:t*rr(.58,1.05)}));const att=kpi.reduce((s,x)=>s+Math.min(1.1,x.a/x.t),0)/kpi.length*100;const exU=rr(30,40),util=Math.max(8,exU+rr(-18,10));const tot=isBD()?BD_BUDGET.tot:c.exp*1.3;const alloc=tot*rr(.02,.11);const delayed=ri(0,6);
  return{n,obj,kpi,mt:kpi.map(x=>({...x,a:x.a*rr(.95,1.04)})),att,util,exU,alloc,delayed,pend:ri(3,14),comp:ri(300,6000),compRes:rr(48,92),score:att*.55+Math.min(100,util/exU*100)*.25+(100-delayed*12)*.2,des:'Minister',review:false,
   ach:[pick(['Digital service portal launched','Procurement rules simplified','Field inspections doubled','Backlog cut by a fifth','Donor co-financing secured']),pick(['Quarterly targets published','Regional offices staffed','New dashboard reporting live','Cost overruns recovered on two contracts'])],
   out:[pick(['Approval of revised project cost','Transfer of land for priority site','Sign-off on staffing plan','Release of second budget tranche']),pick(['Inter-ministry dispute on mandate','Tariff adjustment proposal','Policy note awaiting cabinet'])]}});
 {const lo=Math.min(...d.min.map(m=>m.score)),hi=Math.max(...d.min.map(m=>m.score));d.min.forEach(m=>m.score=Math.round(50+(m.score-lo)/(hi-lo||1)*42))}
 d.min.sort((a,b)=>b.score-a.score);
 const rn=d.reg.map(r=>r.n);
 d.proj=shuffle(PROJT).slice(0,16).map((t,i)=>{const r=pick(rn);let r2=pick(rn);if(r2===r)r2=rn[(rn.indexOf(r)+1)%rn.length];const budget=(isBD()?BD_BUDGET.tot:c.exp)*rr(.0012,.012);const pct=rr(12,96);const planned=Math.min(100,pct+rr(-6,24));const delay=planned-pct>8?ri(3,22):planned-pct>3?ri(1,4):0;const dl=ri(3,36);
  return{tpl:t[1],r,r2,get name(){return(L()?PROJB[this.tpl]:this.tpl).replace('{r}',N(this.r)).replace('{r2}',N(this.r2))},ministry:t[0],sector:t[2],reg:r,budget,spent:budget*Math.min(1.15,pct/100*rr(.9,1.3)),pct,planned,deadline:monthAhead(dl),expected:monthAhead(dl+delay),delay,contractor:'Consortium '+String.fromCharCode(65+i),reasons:delay?shuffle(REASONS).slice(0,delay>8?2:1):[],risk:delay>10?'High':delay>3?'Medium':'Low'}});
 d.sect=SECTORS.map(n=>({n,v:rr(48,88)}));
 const regFor=t=>isBD()?(['Flood'].includes(t)?pick(RIVERINE):t==='Cyclone'?pick(COASTAL):t==='Fire'||t==='Industrial accident'?pick(['Gazipur','Narayanganj','Dhaka','Chattogram']):pick(rn)):pick(rn);
 const IT=[['Flood','River above danger level; low-lying villages inundated'],['Cyclone','Cyclone warning; evacuation to shelters under way'],['Fire','Major fire at industrial cluster'],['Industrial accident','Chemical leak at factory'],['Transport accident','Passenger train derailment'],['Disease outbreak','Dengue cases above seasonal threshold'],['Infrastructure failure','Grid substation trip; feeders out'],['Food shortage','Local staple shortage reported at markets']];
 d.inc=shuffle(IT).slice(0,5).map((t,i)=>{const sev=i<2?ri(3,4):ri(1,2);return{id:'INC-'+(4100+i),type:t[0],desc:t[1],reg:regFor(t[0]),sev,aff:ri(2,140)*(sev*900),teams:ri(3,40),relief:(isBD()?BD_BUDGET.tot:c.exp)*rr(.0001,.0008),shel:ri(4,120),hosp:ri(2,30),prog:rr(10,55),needs:shuffle(['Drinking water','Boats','Medical teams','Tarpaulins','Generators','Dry food','Search & rescue','Field hospital']).slice(0,ri(1,3)),lvl:sev>=3?2:1,upd:tsStr(ri(10,300))}});
 d.inc.sort((a,b)=>b.sev-a.sev);
 const wm=d.min[d.min.length-1].n, dp=[...d.proj].sort((a,b)=>b.delay-a.delay)[0];
 const reliefAmt=isBD()?3:(c.exp*1000*.0006);
 const dname=(e,b)=>({get n(){return L()?b():e()}});const dtxt=(e,b)=>({get t(){return L()?b():e()}});
 const I0=d.inc[0];const amtS=()=>isBD()?(L()?'৳'+nf(reliefAmt*100,0)+' কোটি':'Tk '+nf(reliefAmt*100,0)+' crore'):nf(reliefAmt,1)+' bn '+cu;
 const DD=[
  [{k:'relief',from:'Disaster Management',due:'Today',imp:'High',amt:reliefAmt/1000,inc:0},()=>`Relief for the ${I0.type.toLowerCase()} in ${I0.reg}`,()=>`${N(I0.reg)}-এ ${N(I0.type)}ের ত্রাণ`,()=>`Release emergency relief of ${amtS()} for the ${I0.type.toLowerCase()} in ${I0.reg}`,()=>`${N(I0.reg)}-এ ${N(I0.type)}ের জন্য ${amtS()} জরুরি ত্রাণ ছাড় করুন`],
  [{k:'grain',from:'Food',due:'Today',imp:'High'},()=>'Staple grain import',()=>'খাদ্যশস্য আমদানি',()=>'Approve import of 500,000 tonnes of staple grain to restore public reserves',()=>'সরকারি মজুত পূরণে ৫,০০,০০০ টন খাদ্যশস্য আমদানি অনুমোদন করুন'],
  [{k:'proj',from:dp.ministry,due:ahead(2),imp:'Medium',proj:d.proj.indexOf(dp)},()=>`Revised cost for ${dp.name}`,()=>`${dp.name}: সংশোধিত ব্যয়`,()=>`Approve revised cost and timeline for ${dp.name}`,()=>`${dp.name}-এর সংশোধিত ব্যয় ও সময়সূচি অনুমোদন করুন`],
  [{k:'review',from:'Cabinet Division',due:ahead(3),imp:'Medium',min:wm},()=>`Performance review of ${wm}`,()=>`${N(wm)} মন্ত্রণালয়ের কর্মদক্ষতা পর্যালোচনা`,()=>`Convene a performance review of ${wm} (lowest ranked)`,()=>`${N(wm)} মন্ত্রণালয়ের (সর্বনিম্ন র‍্যাংক) কর্মদক্ষতা পর্যালোচনা সভা ডাকুন`],
  [{k:'cyber',from:'ICT & Telecom',due:ahead(5),imp:'High'},()=>'Cyber-security directive',()=>'সাইবার নিরাপত্তা নির্দেশনা',()=>'Issue a cyber-security directive for critical infrastructure operators',()=>'গুরুত্বপূর্ণ অবকাঠামো পরিচালনাকারীদের জন্য সাইবার নিরাপত্তা নির্দেশনা জারি করুন'],
  [{k:'visit',from:'Foreign Affairs',due:ahead(7),imp:'Low'},()=>`Delegation for the ${c.partners[0][0]} visit`,()=>`${N(c.partners[0][0])} সফরের প্রতিনিধিদল`,()=>`Confirm delegation for the visit by ${c.partners[0][0]}`,()=>`${N(c.partners[0][0])} সফরের প্রতিনিধিদল চূড়ান্ত করুন`]];
 d.dec=DD.map(([x,ne,nb,te,tb],i)=>Object.defineProperties(Object.assign(x,{id:i,status:'Pending'}),{...Object.getOwnPropertyDescriptors(dname(ne,nb)),...Object.getOwnPropertyDescriptors(dtxt(te,tb))}));
 const ops=[{s:'s-c',k:'SIM',cat:'Emergency',t:`${d.inc[0].type} in ${d.inc[0].reg}: ${d.inc[0].desc.toLowerCase()}; about ${nf(d.inc[0].aff,0)} people affected`},{s:'s-w',k:'SIM',cat:'Infrastructure',t:`${dp.name} slipped a further month; now ${dp.delay} months late`}];
 d.ev=isBD()?[ops[0],...BD_EVENTS.slice(0,4),ops[1]]:[ops[0],{s:'s-w',k:'SIM',cat:'Energy',t:`Peak electricity shortfall reached ${nf(c.dem-c.gen,1)} GW`},{s:'s-w',k:'SIM',cat:'Economy',t:`Food inflation at ${nf(c.finf,1)}%; ${c.staples[4].toLowerCase()} prices up ${ri(6,18)}% week on week`},{s:'s-ok',k:'SIM',cat:'Economy',t:`FX reserves at ${nf(c.res,1)} bn USD`},ops[1]];
 const TR={BD:[14,20,9,25,4,.3,1.5,6],IN:[130,130,65,135,23,85,13,1],PK:[23,7,6,10,0,1.6,2,4]}[S.c],WATCH={BD:'Myanmar',IN:'Pakistan',PK:'Afghanistan'}[S.c];
 d.partners=c.partners.map(([n,a],i)=>({n,a,st:n===WATCH?'Watch':'Active',trade:TR[i],next:ahead(ri(4,80)),nx:pick(['Ministerial visit','Joint commission','Trade talks round','Summit sidelines','Investment forum'])}));
 d.sent=walk(8,1.2,30).map(v=>Math.max(-60,Math.min(60,v)));
 d.sec={border:['Land border — northern sector','Land border — eastern sector','Land border — western sector','Maritime zone','Airspace'].map(n=>({n,v:rr(52,90)})),ready:rr(70,90),terror:rr(58,78),mar:rr(62,85),prep:rr(55,80),cy:walk(40,.25,30).map(v=>Math.max(5,v))};
 return d;
}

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
const money=v=>isBD()?'Tk '+nf(v*1e5,0)+' crore':nf(v*1000,v*1000>=100?0:1)+' bn '+C[S.c].cur;
const seg=(act,opts,cur)=>`<div class="seg">${opts.map(([v,l])=>`<button data-act="${act}" data-v="${v}" class="${v===cur?'on':''}">${l}</button>`).join('')}</div>`;
const regN=()=>C[S.c].prov.toLowerCase();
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

/* ---------- Linked effects ---------- */
function ripple(tf,ch){D.rip.unshift({t:tsStr(0),get title(){return tf()},ch});const el=$('#toast');el.innerHTML=`<h4>${esc(tf())}</h4><ul>${ch.map(c=>`<li>${c.txt} <a href="#${c.r}" data-act="closetoast">${c.sec}</a></li>`).join('')}</ul><p class="sm2">${ch.length} linked change${ch.length>1?'s':''} · <a href="#overview" data-act="seerip">See what changed</a></p><div style="display:flex;justify-content:flex-end;margin-top:8px"><button class="btn sm" data-act="closetoast">Close</button></div>`;el.classList.add('open');clearTimeout(ripple.t);ripple.t=setTimeout(()=>el.classList.remove('open'),innerWidth<900?5000:9000)}
const bump=(i,dv)=>{const x=D.idx[i];const o=x.v;x.v=Math.max(0,Math.min(100,x.v+dv));x.ch+=dv;return`${x.n}: ${nf(o,0)} → ${nf(x.v,0)}`};
const minBy=n=>D.min.find(m=>m.n===n);
function effect(x,stt){const ch=[];const c=D.c;
 if(stt==='More information requested'){ch.push({txt:`Request sent to ${esc(x.from)}; decision stays open`,sec:'Ministries',r:'ministries'});return ch}
 if(stt==='Approved'){
  if(x.k==='relief'){const i=D.inc[x.inc];const o=i.prog;i.prog=Math.min(100,i.prog+25);i.teams+=12;i.relief+=x.amt;i.needs=i.needs.slice(1);D.ops.committed+=x.amt;const m=minBy('Disaster Management');m.util+=3;
   ch.push({txt:tr(`${esc(i.type)} in ${esc(i.reg)}: response ${nf(o,0)}% → ${nf(i.prog,0)}%, 12 more teams`,`${N(i.reg)}-এ ${N(i.type)}: সাড়া ${nf(o,0)}% → ${nf(i.prog,0)}%, আরও ১২টি দল`),sec:'Disaster',r:'disaster'},{txt:tr(`Disaster Management budget use +3 points; ${money(x.amt)} committed`,`দুর্যোগ ব্যবস্থাপনার বাজেট ব্যয় +৩ পয়েন্ট; ${money(x.amt)} বরাদ্দ`),sec:'Budget',r:'budget'},{txt:bump(9,6),sec:'Overview',r:'overview'},{txt:bump(2,1.2),sec:'Citizens',r:'citizens'})}
  if(x.k==='grain'){const o=D.ops.foodRes;D.ops.foodRes=Math.min(110,o+16);D.imp.res-=.21;D.imp.finf-=.3;
   ch.push({txt:tr(`Public grain reserves ${nf(o,0)}% → ${nf(D.ops.foodRes,0)}% of target`,`সরকারি খাদ্যশস্য মজুত লক্ষ্যের ${nf(o,0)}% → ${nf(D.ops.foodRes,0)}%`),sec:'Agriculture & Food',r:'agriculture'},{txt:bump(7,5),sec:'Overview',r:'overview'},{txt:tr('Estimated FX reserves impact −0.21 bn USD over 3 months','৩ মাসে রিজার্ভে আনুমানিক প্রভাব −০.২১ বিলিয়ন ডলার'),sec:'Economy',r:'economy'},{txt:tr('Forecast food inflation −0.3 pp within two months','দুই মাসে খাদ্য মূল্যস্ফীতি −০.৩ শতাংশ পয়েন্ট (পূর্বাভাস)'),sec:'Economy',r:'economy'})}
  if(x.k==='proj'){const p=D.proj[x.proj];const ob=p.budget;p.budget*=1.08;p.risk='Medium';p.reasons=[...p.reasons,'Revised cost approved'];D.imp.def+=.01;
   ch.push({txt:`${esc(p.name)}: budget ${money(ob)} → ${money(p.budget)}; risk now Medium`,sec:'Infrastructure',r:'infrastructure'},{txt:bump(5,1),sec:'Overview',r:'overview'},{txt:`Deficit impact +0.01 pp of GDP (estimate)`,sec:'Economy',r:'economy'})}
  if(x.k==='review'){const m=minBy(x.min);m.review=true;ch.push({txt:`${esc(x.min)} flagged "Under PM review" in the ranking`,sec:'Ministries',r:'ministries'},{txt:bump(4,.5),sec:'Overview',r:'overview'})}
  if(x.k==='cyber'){const o=D.ops.cyber;D.ops.cyber=Math.min(100,o+9);ch.push({txt:`Cyber defence score ${nf(o,0)} → ${nf(D.ops.cyber,0)}`,sec:'Security',r:'security'},{txt:bump(3,3),sec:'Overview',r:'overview'})}
  if(x.k==='visit'){ch.push({txt:bump(8,1.5),sec:'Foreign Affairs',r:'foreign'})}
  if(x.k==='pmesc'){const i=D.inc[x.inc];i.teams=Math.round(i.teams*1.6);i.prog=Math.min(100,i.prog+15);ch.push({txt:`National response authorised: ${esc(i.type)} teams ${i.teams}, progress ${nf(i.prog,0)}%`,sec:'Disaster',r:'disaster'},{txt:bump(9,5),sec:'Overview',r:'overview'})}
 }else{
  if(x.k==='relief'||x.k==='pmesc'){const i=D.inc[x.inc];i.needs=[...new Set([...i.needs,'Relief funds'])];ch.push({txt:`${esc(i.type)} in ${esc(i.reg)}: "Relief funds" added to outstanding needs`,sec:'Disaster',r:'disaster'},{txt:bump(2,-1.5),sec:'Citizens',r:'citizens'})}
  else if(x.k==='grain'){ch.push({txt:bump(7,-2),sec:'Overview',r:'overview'},{txt:'Shortage early warning stays red',sec:'Agriculture & Food',r:'agriculture'})}
  else ch.push({txt:'No change until the decision is taken',sec:'Overview',r:'overview'})}
 return ch}

