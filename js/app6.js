function tourMark(){document.querySelectorAll('.hl').forEach(e=>e.classList.remove('hl'));const t=TOUR[S.tour];if(!t||t.r!==S.route)return;const el=$('#main '+t.sel);if(el){el.classList.add('hl');setTimeout(()=>el.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'}),60)}}

/* ---------- AI advisor ---------- */
function fmtAI(t){return esc(t).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/^#{1,4}\s*(.+)$/gm,'<b>$1</b>')}
function context(){const d=D,k=d.k;const kk={};for(const[id,x]of Object.entries(k)){kk[id]=x.pub?{label:x.label,value:x.val,unit:x.unit,type:KN[x.kind],source:x.src,as_of:x.as,history:x.hist,sources_differ:x.conflict,out_of_date:x.stale}:{label:x.label,value:+x.val.toFixed(2),unit:x.unit,type:'Simulated',source:x.src,month_ago:+x.m[0].toFixed(2),year_ago:+x.y[0].toFixed(2)}}
 return{country:d.c.name,currency:d.c.cur,generated:tsStr(0),data_note:isBD()?'Figures typed Published are real official Bangladesh releases (as reported); everything typed Simulated is demo data.':'ALL DATA SIMULATED FOR DEMO',kpis:kk,
 indices:d.idx.map(x=>({name:x.n,score:+x.v.toFixed(0),type:'Simulated'})),
 ministries:d.min.map((m,i)=>({rank:i+1,name:m.n,score:m.score,kpi_attainment_pct:+m.att.toFixed(0),budget_alloc_tn:+m.alloc.toFixed(3),budget_used_pct:+m.util.toFixed(0),expected_used_pct:+m.exU.toFixed(0),delayed_projects:m.delayed,under_pm_review:m.review,type:'Simulated'})),
 projects:d.proj.map(p=>({name:p.name,ministry:p.ministry,district_or_region:p.reg,budget_tn:+p.budget.toFixed(3),spent_tn:+p.spent.toFixed(3),complete_pct:+p.pct.toFixed(0),planned_pct:+p.planned.toFixed(0),delay_months:p.delay,reasons:p.reasons,risk:p.risk,type:'Simulated'})),
 areas_health_top10:topN(d.reg,r=>r.hneed,10).map(r=>({name:r.n,division:r.dv,bed_occupancy:+r.occ.toFixed(0),medicine_stockout_pct:+r.stock.toFixed(0),doctors_per_10k:+r.doc.toFixed(1),infant_mortality:+r.imr.toFixed(0),need_score:r.hneed})),
 areas_flood_top10:topN(d.reg,r=>r.flood,10).map(r=>({name:r.n,flood_risk:+r.flood.toFixed(0)})),
 incidents:d.inc.map(x=>({type:x.type,area:x.reg,severity:x.sev,affected:x.aff,escalation:x.lvl,progress:+x.prog.toFixed(0),needs:x.needs,type_of_data:'Simulated'})),
 operations:{grain_reserve_pct_of_target:+d.ops.foodRes.toFixed(0),cyber_defence_score:+d.ops.cyber.toFixed(0),power_shortfall_today_gw:+d.k.short.val.toFixed(2)},
 pending_decisions:d.dec.map(x=>({decision:x.t,from:x.from,due:x.due,impact:x.imp,status:x.status})),
 decision_effects_today:d.rip.map(r=>({decision:r.title,effects:r.ch.map(c=>c.txt.replace(/<[^>]+>/g,''))})),
 budget:isBD()?BD_BUDGET:{annual_tn:+(d.c.exp*1.3).toFixed(2)},events_24h:d.ev.map(e=>e.t+' ('+KN[e.k]+')'),
 manual_reports_unverified:S.manual}}
function localAnswer(i){const d=D,k=d.k;const tail='\n\nConfidence: medium · Data as of '+tsStr(0)+(isBD()?' · Published figures as dated; others simulated.':' · All figures simulated.');
 switch(i){
 case 0:return'Five biggest problems:\n'+(isBD()?`1. Fact: inflation ${nf(k.inf.val,2)}% in October, above 8% all year [BBS]\n2. Fact: NBR revenue at 72% of target, Jul–Oct [NBR]\n3. Fact: bank bad loans at ${nf(k.npl.val,2)}% [Bangladesh Bank]\n4. Simulated: ${d.inc[0].type} in ${d.inc[0].reg}, ${nf(d.inc[0].aff,0)} affected\n5. Simulated: power shortfall ${nf(k.short.val,1)} GW today`:[...d.idx].slice(0,5).sort((a,b)=>a.v-b.v).map((x,j)=>`${j+1}. Weak ${x.short}: ${nf(x.v,0)}/100`).join('\n'))+tail;
 case 1:{const m=d.min[d.min.length-1];return`Simulated data: ${m.n} ranks last with a score of ${m.score} [ministries]. KPI attainment ${nf(m.att,0)}%, budget used ${nf(m.util,0)}% vs ${nf(m.exU,0)}% expected, ${m.delayed} delayed projects.`+tail}
 case 2:return isBD()?`Fact: inflation is not rising — it eased to 8.27% in October from 8.34% in September and a 9.42% peak in May [kpis.inf].\nFact: food inflation fell to 6.40%, but non-food rose to 9.48% [kpis.finf, kpis.nfinf].\nEstimate: non-food costs (housing, utilities, transport after the fuel price rise) now drive inflation.\nConflict: October non-food is reported as 9.48% and 9.89%.`+tail:`Inflation ${nf(k.inf.val,1)}% [kpis.inf].`+tail;
 case 3:return'Highest health-need areas (simulated) [areas_health_top10]:\n'+topN(d.reg,r=>r.hneed,4).map(r=>`- ${r.n}: beds ${nf(r.occ,0)}%, stock-outs ${nf(r.stock,0)}%, ${nf(r.doc,1)} doctors/10k`).join('\n')+tail;
 case 4:return'Delayed projects (simulated) [projects]:\n'+d.proj.filter(p=>p.delay>0).sort((a,b)=>b.delay-a.delay).slice(0,6).map(p=>`- ${p.name}: ${p.delay} months late (${p.reasons.join(', ')})`).join('\n')+tail;
 case 5:{const u=d.min.reduce((a,m)=>a+m.alloc*(1-m.util/100),0);return`Simulated: about ${money(u)} of ministry allocations is unspent this fiscal year [ministries].`+(isBD()?`\nFact: the FY27 budget is Tk 9.38 tn with an ADP of Tk 3.00 tn [budget].`:'')+tail}
 case 6:return isBD()?`Risks (forecast, not certain):\n- Revenue: NBR at 72% of target needs ~45% full-year growth [kpis.tax]\n- Banks: bad loans ${nf(k.npl.val,2)}% [kpis.npl]\n- Prices: non-food inflation at a 41-month high [kpis.nfinf]\n- Power: summer load-shedding hit a record 3.76 GW in August [kpis.gen]`+tail:'Risks: inflation, reserves, revenue.'+tail;
 case 7:return'Pending decisions [pending_decisions]:\n'+d.dec.filter(x=>x.status==='Pending').map(x=>`- ${x.t} (due ${x.due})`).join('\n')+'\nThe advisor cannot approve these; record your decision on the Overview.'+tail;
 case 8:{const h=minBy('Health');return`Scenario (estimate): +10% for Health adds about ${money(h.alloc*.1)} [ministries, simulated].\nAdvantages: fewer stock-outs and more staff in the highest-need districts.\nDisadvantages: Health has used only ${nf(h.util,0)}% of its budget, so absorption is a risk; adds to a ${nf(k.def.val,1)}% deficit target [kpis.def].\nAssumption: funded by reallocation, not borrowing.`+tail}
 case 9:return isBD()?`Fact: inflation averaged ${nf((8.32+8.26+8.34)/3,2)}% in Jul–Sep vs ${nf((9.04+9.42+9.16)/3,2)}% in Apr–Jun [kpis.inf].\nFact: exports were 13.09 bn USD in Jul–Sep (Q1 FY27) [EPB].\nMissing: quarterly GDP for Jul–Sep is not yet published.`+tail:'Quarterly comparison needs more data.'+tail}
 return''}
let SAMPLE=null;
function setAiMode(){const el=$('#aimode');if(el)el.textContent=SAMPLE?'Answers are written by Claude from this dashboard\'s data. Your first question asks for permission.':'AI model not connected in this view: answers come from built-in rules over the dashboard data.'}
async function ask(q,pi){if(S.busy||!q.trim())return;S.chat.push({r:'u',t:q});log('Asked advisor: '+q.slice(0,80));
 if(!SAMPLE){S.chat.push({r:'a',t:pi!=null?localAnswer(pi):'The AI model is not connected in this view. Try one of the suggested questions, which are answered from built-in rules.'});render();return}
 S.busy=true;S.chat.push({r:'a',t:'Thinking…'});render();const slot=S.chat[S.chat.length-1];
 const hist=S.chat.slice(-7,-2).map(m=>(m.r==='u'?'Q: ':'A: ')+m.t.slice(0,600)).join('\n');
 const prompt=`You are the AI Prime Minister's Advisor inside a decision-support dashboard for ${D.c.name}. ${isBD()?'Items typed "Published" are real official figures with dates; items typed "Simulated" are demo data. Always say which kind each fact is.':'ALL data below is SIMULATED demo data; say so once.'}
Rules:
- Use only the DATA. Cite the data field after each factual claim in square brackets, e.g. [kpis.inf] or [ministries: Health].
- Mark each point as Fact (published), Simulated, Estimate, or Forecast/Scenario.
- Where sources_differ or out_of_date is set, mention it.
- End with "Confidence: high/medium/low" and "Data as of: <date>".
- Point out missing data rather than guessing.
- For policy scenarios give advantages, disadvantages, approximate cost and likely consequences, and state assumptions.
- You advise only. Never say you have approved, ordered or carried out anything.
${L()?'- Write the whole answer in Bengali (বাংলা) with Bengali digits; keep the [field] citations as they are.\n':''}- Under 230 words. Plain text, short headings in **bold**, "- " bullets, no tables.
${hist?'Earlier conversation:\n'+hist+'\n':''}DATA:
${JSON.stringify(context())}

Question: ${q}`;
 try{const r=await SAMPLE(prompt,{cache:false,onText:({text})=>{slot.t=text;const el=$('#chat');if(el&&el.lastElementChild)el.lastElementChild.innerHTML=fmtAI(text)}});slot.t=r.text}
 catch(e){slot.t=pi!=null?localAnswer(pi):'The AI model could not answer ('+(e&&e.code||'error')+'). Try a suggested question.';if(e&&e.code==='not_granted')SAMPLE=null}
 S.busy=false;render()}

/* ---------- PDF ---------- */
let PDFLIB=null;
function loadJsPDF(){return PDFLIB||(PDFLIB=new Promise((ok,no)=>{const s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';s.onload=()=>ok(window.jspdf.jsPDF);s.onerror=no;document.head.appendChild(s)}))}
async function exportPDF(){const msg=$('#pdfmsg');msg.textContent='Preparing PDF…';
 try{const J=await loadJsPDF();const doc=new J({unit:'pt',format:'a4'});const W=595,M=48;let y=64;
  const add=(t,size,bold,col)=>{doc.setFont('helvetica',bold?'bold':'normal');doc.setFontSize(size);doc.setTextColor(...(col||[20,28,45]));for(const ln of doc.splitTextToSize(t,W-M*2)){if(y>790){doc.addPage();y=60}doc.text(ln,M,y);y+=size*1.35}};
  doc.setFillColor(10,17,32);doc.rect(0,0,W,34,'F');doc.setTextColor(238,242,248);doc.setFont('helvetica','bold');doc.setFontSize(10);doc.text('NATIONAL COMMAND DASHBOARD',M,21);doc.setFont('helvetica','normal');doc.text('Mindnetik',W-M,21,{align:'right'});
  add("PRIME MINISTER'S DAILY BRIEFING",16,true);add(`${D.c.name} · ${(()=>{const o=S.lang;S.lang='en';const t=tsStr(0);S.lang=o;return t})()} · Restricted`,10,false,[90,100,120]);add(isBD()?'Economic figures are published Bangladesh data as dated; operational items marked [simulated] are demonstration data.':'DEMONSTRATION — all figures are simulated.',9,true,[190,120,20]);y+=6;
  for(const s of brief(false)){y+=8;add(s.h,12,true,[30,70,150]);for(const i of s.i)add('•  '+i,10.5)}
  y+=10;add('Prepared by the National Command Dashboard, built by Mindnetik. Decisions are recorded by the Prime Minister; the system does not execute them.',8.5,false,[120,128,140]);
  const blob=doc.output('blob');if(L())msg.dataset.en='1';const dl=window.claude&&window.claude.use?await claude.use('downloads'):null;const fn=`PM-Daily-Briefing-${D.c.name}-${new Date().toISOString().slice(0,10)}.pdf`;
  if(dl){await dl.save({filename:fn,data:blob});msg.textContent='PDF ready.'}else{doc.save(fn);msg.textContent='PDF downloaded.'}
  log('Exported daily briefing as PDF')}
 catch(e){msg.textContent='PDF export was not completed'+(e&&e.code?' ('+e.code+')':'')+'.'}}

/* ---------- Events ---------- */
document.addEventListener('click',e=>{if(!e.target.closest('.ctlwrap'))$('#top').classList.remove('open');const b=e.target.closest('[data-act]');if(!b)return;const a=b.dataset.act,v=b.dataset.v;
 if(a==='lang'){setLang(L()?'en':'bn');log('Language: '+(L()?'Bengali':'English'));return}
 if(a==='drawer'){e.preventDefault();navOpen(false);drawer();log('Opened audit & data sources');return}
 if(a==='close'){$('#drawer').classList.remove('open');return}
 if(a==='dtab'){drawer(v);return}
 if(a==='opennav'){navOpen(true);return}
 if(a==='closenav'){navOpen(false);return}
 if(a==='ctls'){const o=$('#top').classList.toggle('open');b.setAttribute('aria-expanded',o);return}
 if(a==='closetoast'){$('#toast').classList.remove('open');return}
 if(a==='seerip'){$('#toast').classList.remove('open');setTimeout(()=>{const r=$('#ripple');if(r)r.scrollIntoView({block:'start'})},80);return}
 if(a==='decall'){S.decAll=!S.decAll;render();return}
 if(a==='tour'){$('#top').classList.remove('open');log('Guided tour started');tourGo(0);return}
 if(a==='tourn'){tourGo(S.tour+1);return}
 if(a==='tourp'){tourGo(S.tour-1);return}
 if(a==='tourx'){tourGo(-1);return}
 if(a==='tip'){const box=b.closest('.map').querySelector('.tip');const[n,dv,val]=b.dataset.tip.split('|');box.innerHTML=`<b>${esc(n)}</b>${esc(dv)}<br>${esc(val)}`;b.closest('svg').querySelectorAll('.on').forEach(x=>x.classList.remove('on'));b.classList.add('on');return}
 if(a==='min'){S.min=+v;render();log('Viewed ministry card: '+D.min[+v].n);const mc=$('#mcard');if(mc&&innerWidth<900)mc.scrollIntoView({block:'start'});return}
 if(a==='reg'){S.reg=v==='All'||S.reg===v?'All':v;render();return}
 if(a==='pstat'){S.pstat=v;render();return}
 if(a==='envm'){S.envm=v;render();return}
 if(a==='dec'){const[id,stt]=v.split('|');const x=D.dec[+id];x.status=stt;log(`Decision recorded — ${stt}: ${x.t}`);const ch=effect(x,stt);render();ripple(()=>`${N(stt)} — ${x.n||x.t}`,ch);return}
 if(a==='esc'){const x=D.inc[+v];x.lvl=Math.min(4,x.lvl+1);log(`Escalated ${x.id} (${x.type}, ${x.reg}) to level ${x.lvl}`);const ch=[{txt:tr(`${esc(x.type)} in ${esc(x.reg)} now at escalation level ${x.lvl}`,`${N(x.reg)}-এ ${N(x.type)} এখন উচ্চস্তর ${x.lvl}-এ`),sec:'Disaster',r:'disaster'}];
  if(x.lvl===3){x.teams+=8;ch.push({txt:'National crisis cell activated; 8 more teams',sec:'Disaster',r:'disaster'},{txt:bump(0,-1),sec:'Overview',r:'overview'})}
  if(x.lvl===4){D.dec.unshift({k:'pmesc',inc:+v,get n(){return tr(`National response to the ${x.type.toLowerCase()} in ${x.reg}`,`${N(x.reg)}-এ ${N(x.type)}: জাতীয় সাড়া`)},get t(){return tr(`Emergency escalated to PM: ${x.type} in ${x.reg} — authorise national response`,`প্রধানমন্ত্রীর কাছে জরুরি বিষয়: ${N(x.reg)}-এ ${N(x.type)} — জাতীয় সাড়া অনুমোদন করুন`)},from:'Disaster Management',due:'Now',imp:'High',status:'Pending'});D.dec.forEach((d,i)=>d.id=i);ch.push({txt:'Added to the Prime Minister\'s decision list',sec:'Overview',r:'overview'})}
  render();ripple(()=>tr(`Escalated: ${x.type} in ${x.reg}`,`উচ্চস্তরে প্রেরিত: ${N(x.reg)}-এ ${N(x.type)}`),ch);return}
 if(a==='ask'){ask(PRESETS[+v],+v);return}
 if(a==='pdf'){exportPDF();return}
 if(a==='copyb'){const t=brief().map(s=>s.h.toUpperCase()+'\n'+s.i.map(x=>'- '+x).join('\n')).join('\n\n');navigator.clipboard.writeText(tr('PM DAILY BRIEFING','প্রধানমন্ত্রীর দৈনিক ব্রিফিং')+"\n\n"+t).then(()=>{$('#pdfmsg').textContent='Copied.'},()=>{$('#pdfmsg').textContent='Copy was blocked by the browser.'});return}
 if(a==='mfacancel'){closeModal();$('#role').value=S.role;log('MFA cancelled');return}
});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.matches('tr.cl'))e.target.click();if(e.key==='Escape'){$('#drawer').classList.remove('open');$('#top').classList.remove('open');navOpen(false);if($('#modal').classList.contains('open')){closeModal();$('#role').value=S.role}}});
document.addEventListener('submit',e=>{e.preventDefault();const f=e.target;
 if(f.id==='askf'){const q=$('#q').value;const pi=PRESETS.indexOf(q.trim());ask(q,pi>=0?pi:null);return}
 if(f.id==='mrf'){const fd=new FormData(f);S.manual.unshift({t:tsStr(0),min:fd.get('min'),ind:fd.get('ind'),val:fd.get('val'),by:fd.get('by')});log(`Manual report submitted for ${fd.get('min')}: ${fd.get('ind')}`);render();return}
 if(f.id==='mfaf'){const code=$('#mfa').value.trim();if(!/^\d{6}$/.test(code)){$('#mfaerr').textContent='Enter the 6-digit code.';log('MFA failed');return}S.role=f.dataset.role;closeModal();log('MFA verified — role elevated to '+ROLES[S.role].n);render()}
});
$('#country').addEventListener('change',e=>{S.c=e.target.value;S.min=0;S.reg='All';S.chat=[];D=build();$('#bsub').textContent='Office of the Prime Minister · '+C[S.c].name;log('Switched country configuration to '+C[S.c].name);render();tick()});
$('#role').addEventListener('change',e=>{const nr=e.target.value;if(ROLES[nr].lvl>ROLES[S.role].lvl){modal(`<h2>Verify it's you</h2><p class="lede" style="margin:0 0 12px">Raising clearance to <b>${ROLES[nr].n}</b> needs a second factor. Enter the 6-digit code from your hardware token. <span class="note">(Demo: any 6 digits.)</span></p><form id="mfaf" data-role="${nr}"><input id="mfa" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="000000" style="width:100%;font-size:20px;letter-spacing:.3em;text-align:center"><p id="mfaerr" class="note" style="color:var(--red)"></p><div style="display:flex;gap:8px;justify-content:flex-end"><button type="button" class="btn" data-act="mfacancel">Cancel</button><button class="btn pri">Verify</button></div></form>`)}else{S.role=nr;log('Role lowered to '+ROLES[nr].n);render()}});
function tick(){$('#clock').textContent=new Intl.DateTimeFormat(L()?'bn-BD':'en-GB',{timeZone:C[S.c].tz,hour:'2-digit',minute:'2-digit',weekday:'short',day:'numeric',month:'short'}).format(new Date())+' · '+C[S.c].tz.split('/')[1]}
window.addEventListener('hashchange',route);
if(L())setTimeout(()=>setLang('bn'));D=build();$('#bsub').textContent='Office of the Prime Minister · '+C[S.c].name;log('Session started (demo sign-in, MFA verified)');tick();setInterval(tick,30000);route();
fetch('bdmap.json').then(r=>r.json()).then(m=>{const J=x=>Array.isArray(x)?x.join(''):x;m.dist.forEach(d=>d.d=J(d.d));for(const k in m.div)m.div[k]=J(m.div[k]);MAP=m;if(isBD())render()}).catch(()=>{});
if(window.claude&&window.claude.use){claude.use('sample').then(s=>{SAMPLE=s;setAiMode()}).catch(()=>{})}
