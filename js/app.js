/* ---------- Linked effects ---------- */
/* ---------- Mindnetik logo ---------- */
(()=>{const st=document.createElement('style');st.textContent='.mlogo{display:block;width:118px;height:auto;margin:6px 0 4px -1px}footer .flogo{display:block;width:96px;height:auto;margin:10px 0 0 -1px}';document.head.appendChild(st);const w=document.querySelector('.by .wm');if(w){const i=document.createElement('img');i.className='mlogo';i.src='img/mindnetik-logo-white.svg';i.alt='Mindnetik';i.width=118;i.height=61;w.replaceWith(i);const br=i.nextElementSibling;if(br&&br.tagName==='BR')br.remove()}})();
function ripple(tf,ch){D.rip.unshift({t:tsStr(0),get title(){return tf()},ch});const el=$('#toast');el.innerHTML=`<h4>${esc(tf())}</h4><ul>${ch.map(c=>`<li>${c.txt} <a href="#${c.r}" data-act="closetoast">${c.sec}</a></li>`).join('')}</ul><p class="sm2">${ch.length} linked change${ch.length>1?'s':''} · <a href="#overview" data-act="seerip">See what changed</a></p><div style="display:flex;justify-content:flex-end;margin-top:8px"><button class="btn sm" data-act="closetoast">Close</button></div>`;el.classList.add('open');clearTimeout(ripple.t);ripple.t=setTimeout(()=>el.classList.remove('open'),innerWidth<900?5000:9000)}
function effect(x,stt){const ch=[];const d=D;
 if(stt==='More information requested'){ch.push({txt:tr(`Request sent to ${x.from}; item stays open`,`${N(x.from)}-এ অনুরোধ পাঠানো হয়েছে; বিষয়টি খোলা থাকবে`),sec:'Overview',r:'overview'});return ch}
 if(stt!=='Approved'){ch.push({txt:tr('No change until a decision is taken','সিদ্ধান্ত না হওয়া পর্যন্ত কোনো পরিবর্তন নেই'),sec:'Overview',r:'overview'});return ch}
 if(x.k==='oxy'){const m=d.meds[3];const b=stockOuts();m.stock=m.stock.map((v,j)=>j>2?v+m.use*1.2:v);m.stock[0]-=m.use*4;ch.push({txt:tr(`Oxytocin stock-out alerts ${b} → ${stockOuts()}`,`অক্সিটোসিন সংকট সতর্কতা ${b} → ${stockOuts()}`),sec:'Medicine supply',r:'supply'},{txt:tr('Transfer logged against the central store','কেন্দ্রীয় ভান্ডারের বিপরীতে স্থানান্তর লগ করা হয়েছে'),sec:'Medicine supply',r:'supply'})}
 if(x.k==='hmis'){d.ops.hmisSites=8;ch.push({txt:tr('HMIS pilot hospitals 4 → 8','এইচএমআইএস পাইলট হাসপাতাল ৪ → ৮'),sec:'HMIS pilot',r:'hmis'},{txt:tr('Training and data-quality checks scheduled for the new sites','নতুন হাসপাতালে প্রশিক্ষণ ও তথ্যমান যাচাই নির্ধারিত'),sec:'Roadmap',r:'roadmap'})}
 if(x.k==='stip'){const b=atRisk().length;d.stu.forEach(s=>{if(!s.stip&&riskOf(s).r>=60)s.stip=true});d.ser.risk[11]*=.92;ch.push({txt:tr(`Stipend added for high-risk students; high-risk list ${b} → ${atRisk().length}`,`উচ্চ ঝুঁকির শিক্ষার্থীদের উপবৃত্তি যোগ; উচ্চ ঝুঁকির তালিকা ${b} → ${atRisk().length}`),sec:'Dropout early warning',r:'dropout'})}
 if(x.k==='emis'){const o=d.k.emis.val;d.k.emis.val=Math.min(99,o+9);d.reg.forEach(r=>r.emis=Math.min(99,r.emis+9));d.dq[1].n=Math.round(d.dq[1].n*.4);ch.push({txt:tr(`EMIS completeness ${nf(o,0)}% → ${nf(d.k.emis.val,0)}% (projected)`,`ইএমআইএস সম্পূর্ণতা ${nf(o,0)}% → ${nf(d.k.emis.val,0)}% (প্রক্ষেপিত)`),sec:'Education',r:'education'})}
 if(x.k==='repair'){const o=d.k.infra.val;d.k.infra.val=Math.max(5,o-3);d.reg.forEach(r=>r.infra=Math.max(5,r.infra-3));ch.push({txt:tr(`Classrooms needing repair ${nf(o,0)}% → ${nf(d.k.infra.val,0)}% once works finish`,`মেরামত প্রয়োজন এমন শ্রেণিকক্ষ ${nf(o,0)}% → ${nf(d.k.infra.val,0)}% (কাজ শেষে)`),sec:'Education',r:'education'})}
 return ch}

/* ---------- Navigation & render ---------- */
const NAV=[['overview','Programme Overview'],['health','Health Dashboard'],['hmis','HMIS Pilot'],['supply','Medicine Supply'],['education','Education Dashboard'],['dropout','Dropout Early Warning'],['eoffice','E-Office Approvals'],['catalogue','Solutions Catalogue'],['roadmap','Roadmap & Commercials'],['governance','Governance & Security'],['meeting','Stakeholder Meeting'],['advisor','AI Assistant'],['briefing','Proposal Brief']];
const NAVG={overview:'',health:'Health',education:'Education',eoffice:'Cross-ministry',catalogue:'Proposal'};
function navStat(id){switch(id){case'health':return st(topN(D.reg,r=>r.hneed,1)[0].hneed,55,75,false);case'supply':return stockOuts()?'s-c':'s-ok';case'hmis':return's-ok';case'education':return D.dq.some(q=>!q.done&&q.s==='s-c')?'s-w':'s-ok';case'dropout':return atRisk().length>15?'s-c':'s-w';case'eoffice':return overdue().length>4?'s-c':overdue().length?'s-w':'s-ok';default:return''}}
const NI={overview:'<path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"/>',health:'<path d="M3 12h4l3-7 4 14 3-7h4"/>',hmis:'<path d="M4 3h16v18H4z"/><path d="M12 8v6M9 11h6"/>',supply:'<path d="M10.5 20.5a4.95 4.95 0 01-7-7l7-7a4.95 4.95 0 017 7z"/><path d="M8.5 8.5l7 7"/>',education:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/>',dropout:'<path d="M12 3l10 18H2z"/><path d="M12 10v4M12 17.5v.01"/>',eoffice:'<path d="M6 2h9l5 5v15H6z"/><path d="M14 2v6h6M9 15l2 2 4-4"/>',catalogue:'<path d="M4 4h16v16H4z"/><path d="M10 4v16"/>',roadmap:'<path d="M5 21V4"/><path d="M5 4h12l-2 4 2 4H5"/>',governance:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>',meeting:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.5 3-6 6.5-6s6.5 2.5 6.5 6"/><path d="M16 4.5a3.5 3.5 0 010 7M18 14c2 .8 3.5 3 3.5 6"/>',advisor:'<path d="M12 3l2.2 5.8L20 11l-5.8 2.2L12 19l-2.2-5.8L4 11l5.8-2.2z"/>',briefing:'<path d="M6 2h9l5 5v15H6z"/><path d="M14 2v6h6M9 13h7M9 17h5"/>'};
const IC={overview:'<path d="M3 12l9-8 9 8M5 10v10h14V10"/>',health:'<path d="M12 21s-7-4.5-9-9a5 5 0 019-3 5 5 0 019 3c-2 4.5-9 9-9 9z"/>',education:'<path d="M2 9l10-5 10 5-10 5zM6 11v5c3 2 9 2 12 0v-5"/>',catalogue:'<path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"/>',menu:'<path d="M4 6h16M4 12h16M4 18h16"/>'};
function render(){
 $('#nav').innerHTML=NAV.map(([id,n])=>{const s=navStat(id);const g=NAVG[id];return`${g?`<div class="ng">${g}</div>`:''}<a href="#${id}" class="${S.route===id?'on':''}" ${S.route===id?'aria-current="page"':''} data-act="closenav"><svg class="ni" viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${NI[id]||''}</svg>${n}${s?`<span class="dot ${s}"></span>`:''}</a>`}).join('');
 $('#tabs').innerHTML=[['overview','Overview'],['health','Health'],['education','Education'],['catalogue','Catalogue']].map(([id,n])=>`<a href="#${id}" class="${S.route===id?'on':''}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${IC[id]}</svg>${n}</a>`).join('')+`<button data-act="opennav"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">${IC.menu}</svg>All sections</button>`;
 $('#ptitle').textContent=(NAV.find(n=>n[0]===S.route)||NAV[0])[1];$('#cgl').textContent=ROLES[S.role].n;$('#av').textContent=ROLES[S.role].n.split(/[\s/]+/).filter(Boolean).slice(0,2).map(w=>w[0].toUpperCase()).join('');
 ro.disconnect();FIG.clear();PEND=[];
 seed('HE'+S.route+TODAY.getDate());
 $('#main').innerHTML=(V[S.route]||V.overview)()+`<footer>${tr('Demonstration build for discussion with the Ministry of Health and Family Welfare and the Ministry of Education, Bangladesh. All operational figures are simulated. In production every value is read from its owning system with date and verification status. Built by Mindnetik.','বাংলাদেশের স্বাস্থ্য ও পরিবার কল্যাণ মন্ত্রণালয় এবং শিক্ষা মন্ত্রণালয়ের সঙ্গে আলোচনার জন্য ডেমো সংস্করণ। সব কার্যক্রম-তথ্য সিমুলেটেড। বাস্তবায়নে প্রতিটি মান তার মূল ব্যবস্থা থেকে তারিখ ও যাচাই-অবস্থাসহ আসবে। নির্মাতা: Mindnetik।')} <a href="#" data-act="drawer">Audit log &amp; data sources</a><img class="flogo" src="img/mindnetik-logo.svg" alt="Mindnetik" width="96" height="50"></footer>`;
 for(const[id,dr]of PEND){const s=document.getElementById(id);if(!s)continue;const f=()=>dr(s);FIG.set(s,f);ro.observe(s);f()}
 PEND=[];
 if(S.route==='advisor'){const ch=$('#chat');if(ch&&S.chat.length)ch.lastElementChild.scrollIntoView({block:'nearest'});setAiMode()}
 if(S.tour>=0)tourMark();
}
function route(){if(innerWidth<900)$('#toast').classList.remove('open');$('#top').classList.remove('open');const h=location.hash.slice(1);const r=NAV.some(n=>n[0]===h)?h:'overview';if(r!==S.route||!$('#main .sh')){S.route=r;log('Opened section: '+NAV.find(n=>n[0]===r)[1])}render();if(S.tour<0)window.scrollTo(0,0)}

function drawer(tab){const el=$('#drawer');const t=tab||el.dataset.tab||'audit';el.dataset.tab=t;
 const src=[['Facility activity, beds, emergency load','DGHS DHIS2, hospital HMIS','Simulated in demo','Daily in production'],['Medicine stock, expiry, requisitions','CMSD and district stores','Simulated in demo','Daily'],['Health workforce','DGHS HR registry','Simulated in demo','Monthly'],['Disease alerts','IEDCR / DGHS surveillance','Simulated in demo','Daily'],['Institutions, students, teachers','BANBEIS EMIS, DPE','Simulated in demo','Monthly'],['Attendance','School attendance system','Simulated in demo','Daily'],['Approvals and files','e-Nothi / e-office','Simulated in demo','Live'],['District boundaries','geoBoundaries / BBS','CC BY 4.0','2020 boundaries']];
 el.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px"><h2 style="margin:0">Governance</h2><button class="btn sm" data-act="close">Close</button></div>${seg('dtab',[['audit','Audit log'],['src','Data sources']],t)}`+
 (t==='audit'?`<p class="note" style="margin-top:0">${tr('Append-only, hash-chained record of this session. In production it is written to tamper-evident storage.','এই সেশনের পরিবর্তন-অযোগ্য, হ্যাশ-শৃঙ্খলিত রেকর্ড। বাস্তবায়নে এটি সুরক্ষিত স্টোরেজে লেখা হবে।')}</p>`+table(['Time (UTC)','Role','Action','Hash'],[...S.audit].reverse().map(e=>[e.t,esc(e.who),esc(e.a),`<span class="mono">${e.h}</span>`]),{stack:true}):
 table(['Data','Owner','Type','As of'],src.map(r=>r.map(esc)),{stack:true}));
 el.classList.add('open')}
function modal(html){$('#mbox').innerHTML=html;$('#modal').classList.add('open');const i=$('#mbox input');if(i)i.focus()}
function closeModal(){$('#modal').classList.remove('open')}
const navOpen=o=>{$('#side').classList.toggle('open',o);$('#scrim').classList.toggle('open',o)};

/* ---------- Guided tour ---------- */
const TOUR=[
 {r:'overview',sel:'#pulse',h:'The programme at a glance',p:'Five numbers across health and education, each linked to the pilot screen that explains it. Built by Mindnetik from the Health & Education Digital Solutions Catalogue.'},
 {r:'overview',sel:'#gauges',h:'Key indicators',p:'Six interactive pie charts show the vital signs of both ministries. Hover or tap a slice to see its value; the colour shows whether it is stable, on watch or critical.'},
 {r:'overview',sel:'#pilots',h:'Five priority pilots',p:'The catalogue\'s recommended starting points, each with a working demo and its live status.'},
 {r:'overview',sel:'#decs',h:'Approvals that ripple',p:'Approve the Oxytocin transfer or the stipend release and watch the supply and dropout screens change. The platform records decisions; it never acts on its own.'},
 {r:'hmis',sel:'#queue',h:'HMIS pilot',p:'Register a patient and move the token through the queue. Patients appear by token only.'},
 {r:'supply',sel:'#reqs',h:'Medicine supply chain',p:'Stock, expiry and requisitions from the central store to facilities. Approving a requisition updates the stock alerts.'},
 {r:'education',sel:'#dq',h:'EMIS data-quality baseline',p:'Fix the data first: duplicate IDs, missing reports and missing records, before advanced analytics.'},
 {r:'dropout',sel:'#fol',h:'Dropout early warning',p:'Risk rules are configurable and every flag shows its reasons. Students appear by anonymised ID; follow-ups are logged.'},
 {r:'eoffice',sel:'#files',h:'E-office approvals',p:'Files move through stages with deadlines. AI summaries must be reviewed by an official before use.'},
 {r:'catalogue',sel:'.catg',h:'All 39 solutions',p:'Filter, search and tick solutions to build the proposal. Live-demo solutions link straight to their screen.'},
 {r:'meeting',sel:'.mq',h:'Stakeholder meeting',p:'Capture the ministry\'s answers to the seven key questions; they flow into the proposal brief.'},
 {r:'briefing',sel:'#bacts',h:'Proposal brief',p:'A shareable summary that exports as a PDF.'}
];
function tourGo(i){S.tour=i;if(i<0||i>=TOUR.length){S.tour=-1;$('#tourc').classList.remove('open');document.querySelectorAll('.hl').forEach(e=>e.classList.remove('hl'));log('Guided tour closed');return}
 const t=TOUR[i];
 if(location.hash.slice(1)!==t.r)location.hash=t.r;else render();
 $('#tourc').innerHTML=`<small>Step ${i+1} of ${TOUR.length}</small><h4>${t.h}</h4><p>${t.p}</p><div class="row"><button class="btn sm" data-act="tourx">End tour</button><span class="sp"></span>${i?'<button class="btn sm" data-act="tourp">Back</button>':''}<button class="btn sm pri" data-act="tourn">${i===TOUR.length-1?'Finish':'Next'}</button></div>`;$('#tourc').classList.add('open')}
function tourMark(){document.querySelectorAll('.hl').forEach(e=>e.classList.remove('hl'));const t=TOUR[S.tour];if(!t||t.r!==S.route)return;const el=$('#main '+t.sel);if(el){el.classList.add('hl');setTimeout(()=>el.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'}),60)}}

/* ---------- AI assistant ---------- */
function fmtAI(t){return esc(t).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/^#{1,4}\s*(.+)$/gm,'<b>$1</b>')}
function context(){const d=D;const o=S.lang;S.lang='en';try{return{country:'Bangladesh',scope:'Ministry of Health and Family Welfare and Ministry of Education',generated:tsStr(0),data_note:'ALL operational data is SIMULATED for a demo; targets are proposals.',
 kpis:Object.fromEntries(Object.entries(d.k).map(([id,x])=>[id,{label:x.label,value:+x.val.toFixed(1),unit:x.unit,source:x.src,type:KN[x.kind]}])),
 districts_health_top8:topN(d.reg,r=>r.hneed,8).map(r=>({district:r.n,need_score:r.hneed,bed_occupancy:+r.occ.toFixed(0),doctor_vacancy_pct:+r.docv.toFixed(0),medicines_available_pct:+r.med.toFixed(0)})),
 districts_education_top8:topN(d.reg,r=>r.erisk,8).map(r=>({district:r.n,risk_score:r.erisk,attendance:+r.att.toFixed(0),dropout_risk_pct:+r.drop.toFixed(1),teacher_vacancy_pct:+r.tvac.toFixed(0),emis_complete_pct:+r.emis.toFixed(0)})),
 hmis_pilot:hmisLive().map(h=>({hospital:h.n,registrations:h.reg,opd_wait_min:+h.opdWait.toFixed(0),data_complete_pct:+h.comp.toFixed(0)})),
 medicine_alerts:d.meds.flatMap(m=>m.stock.map((v,j)=>({medicine:m.n,facility:d.fac[j],days_cover:+daysCover(m,j).toFixed(1)}))).filter(x=>x.days_cover<14).sort((a,b)=>a.days_cover-b.days_cover).slice(0,12),
 expiring_batches:d.meds.filter(m=>m.exp<=90).map(m=>({medicine:m.n,batch:m.batch,days:m.exp})),
 requisitions_pending:d.req.filter(q=>q.st==='Pending').map(q=>({id:q.id,medicine:d.meds[q.m].n,to:d.fac[q.f],qty:q.qty})),
 dropout:{rules:S.thr,high_risk:atRisk().length,top_reasons:Object.entries(atRisk().flatMap(s=>riskOf(s).why).reduce((a,w)=>(a[w]=(a[w]||0)+1,a),{})).sort((a,b)=>b[1]-a[1])},
 emis_data_quality:d.dq.map(q=>({issue:q.t,records:q.n,fixed:q.done})),
 eoffice:{open:d.files.filter(f=>f.st==='Open').length,overdue:overdue().map(f=>({id:f.id,subject:f.t,stage:STAGES[f.stg],age_days:f.days,deadline_days:f.sla}))},
 approvals:d.dec.map(x=>({item:x.t,from:x.from,due:x.due,status:x.status})),
 pilots:PILOTS.map(p=>({id:p.id,name:p.en,plan:p.de})),
 proposal_selection:[...S.basket],meeting_notes:S.notes}}finally{S.lang=o}}
function localAnswer(i){const d=D,k=d.k;const tail='\n\nConfidence: medium · Data as of '+tsStr(0)+' · All operational figures simulated.';
 switch(i){
 case 0:return'Districts to invest in first (simulated) [districts_health_top8]:\n'+topN(d.reg,r=>r.hneed,5).map(r=>`- ${r.n}: need ${r.hneed}, beds ${nf(r.occ,0)}%, doctor posts vacant ${nf(r.docv,0)}%, medicines ${nf(r.med,0)}%`).join('\n')+tail;
 case 1:{const a=[];d.meds.forEach(m=>m.stock.forEach((v,j)=>{if(j&&daysCover(m,j)<7)a.push(`- ${m.n} at ${d.fac[j]}: ${nf(daysCover(m,j),1)} days left`)}));return'Stock-out risk under 7 days [medicine_alerts]:\n'+(a.slice(0,8).join('\n')||'- None')+'\nAction: approve pending requisitions on the Medicine Supply screen.'+tail}
 case 2:{const r=atRisk();const w=Object.entries(r.flatMap(s=>riskOf(s).why).reduce((a,x)=>(a[x]=(a[x]||0)+1,a),{})).sort((a,b)=>b[1]-a[1]);return`Estimate: ${r.length} students in the 10 pilot schools are high risk under the current rules (absences ≥ ${S.thr.abs}, consecutive ≥ ${S.thr.con}, grade drop ≥ ${S.thr.drop}) [dropout].\nMain reasons: ${w.map(([x,n])=>`${x} (${n})`).join(', ')}.`+tail}
 case 3:return'Files past deadline [eoffice]:\n'+(overdue().map(f=>`- ${f.id} ${f.t}: ${f.days} days at ${STAGES[f.stg]} (deadline ${f.sla})`).join('\n')||'- None')+tail;
 case 4:return'Recommendation (estimate): start with pilot 2, medicine supply chain visibility, and pilot 1, HMIS with the command dashboard.\n- Supply: '+stockOuts()+' stock-out alerts show a clear, measurable gap [medicine_alerts].\n- HMIS: data completeness '+nf(avg(hmisLive(),'comp'),0)+'% at live sites gives a baseline to improve [hmis_pilot].\n- Both reuse the same district map and dashboard, so cost is shared.\nFinal choice should follow discovery workshops.'+tail;
 case 5:return'Needed from the ministry before starting:\n- Owner directorate for each pilot\n- List of existing systems to integrate (e.g. DHIS2, EMIS, e-Nothi)\n- Data access approval and data-quality status\n- Pilot sites and success measures\n- Procurement, hosting, cybersecurity and data-governance rules'+tail;
 case 6:return'Proposal in five points:\n1. Interoperable platforms for health and education, not separate software projects.\n2. Five priority pilots: command dashboard + HMIS, medicine supply, EMIS data quality, dropout early warning, workflow automation.\n3. Discovery first, then bounded pilots with measurable targets, then phased expansion.\n4. Security, privacy, clinical safety and responsible AI built in from day one.\n5. Transparent module-based pricing and total cost of ownership.'+tail}
 return''}
let SAMPLE=null;
function setAiMode(){const el=$('#aimode');if(el)el.textContent=SAMPLE?'Answers are written by Claude from this platform\'s data. Your first question asks for permission.':'AI model not connected in this view: answers come from built-in rules over the platform data.'}
async function ask(q,pi){if(S.busy||!q.trim())return;S.chat.push({r:'u',t:q});log('Asked assistant: '+q.slice(0,80));
 if(!SAMPLE){S.chat.push({r:'a',t:pi!=null?localAnswer(pi):'The AI model is not connected in this view. Try one of the suggested questions, which are answered from built-in rules.'});render();return}
 S.busy=true;S.chat.push({r:'a',t:'Thinking…'});render();const slot=S.chat[S.chat.length-1];
 const hist=S.chat.slice(-7,-2).map(m=>(m.r==='u'?'Q: ':'A: ')+m.t.slice(0,600)).join('\n');
 const prompt=`You are the AI assistant inside a Health & Education digital-solutions demo for the Government of Bangladesh, built by Mindnetik. ALL operational data below is SIMULATED demo data; say so once.
Rules:
- Use only the DATA. Cite the data field after each factual claim in square brackets, e.g. [kpis.occ] or [dropout].
- Mark points as Simulated, Estimate or Target.
- End with "Confidence: high/medium/low" and "Data as of: <date>".
- Point out missing data rather than guessing.
- Never give clinical diagnosis or treatment advice. You advise only; never say you approved or carried out anything.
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
  const add=(t,size,bold,col)=>{doc.setFont('helvetica',bold?'bold':'normal');doc.setFontSize(size);doc.setTextColor(...(col||[20,28,45]));for(const ln of doc.splitTextToSize(String(t).replace(/[^\x00-\xFF–—’‘“”•·…−→]/g,''),W-M*2)){if(y>790){doc.addPage();y=60}doc.text(ln,M,y);y+=size*1.35}};
  doc.setFillColor(15,23,42);doc.rect(0,0,W,34,'F');doc.setTextColor(238,242,248);doc.setFont('helvetica','bold');doc.setFontSize(10);doc.text('HEALTH & EDUCATION DIGITAL PLATFORM',M,21);doc.setFont('helvetica','normal');doc.text('Mindnetik',W-M,21,{align:'right'});
  const o=S.lang;S.lang='en';const ts=tsStr(0);S.lang=o;
  add('MINISTRY-LEVEL DIGITAL SOLUTIONS: PROPOSAL BRIEF',16,true);add(`Bangladesh · Health & Education · ${ts}`,10,false,[90,100,120]);add('Discussion document. Operational figures in this brief are simulated demonstration data.',9,true,[190,120,20]);y+=6;
  for(const s of brief(false)){y+=8;add(s.h,12,true,[30,70,150]);for(const i of s.i)add('•  '+i,10.5)}
  y+=10;add('Prepared by Mindnetik. Recommendations are for discussion; decisions rest with authorised officials.',8.5,false,[120,128,140]);
  const blob=doc.output('blob');const dl=window.claude&&window.claude.use?await claude.use('downloads'):null;const fn=`Health-Education-Proposal-Brief-${new Date().toISOString().slice(0,10)}.pdf`;
  if(dl){await dl.save({filename:fn,data:blob});msg.textContent='PDF ready.'}else{doc.save(fn);msg.textContent='PDF downloaded.'}
  log('Exported proposal brief as PDF')}
 catch(e){msg.textContent='PDF export was not completed'+(e&&e.code?' ('+e.code+')':'')+'.'}}

/* ---------- Events ---------- */
const fileBy=id=>D.files.find(f=>f.id===id);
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
 if(a==='mapm'){S.mapm=v;render();return}
 if(a==='edm'){S.edm=v;render();return}
 if(a==='cat'){S.cat=v;render();return}
 if(a==='catgo'){e.preventDefault();S.cat='All';S.q='';location.hash='catalogue';setTimeout(()=>{const c=$('#c-'+v);if(c){c.scrollIntoView({block:'center'});c.classList.add('hl');setTimeout(()=>c.classList.remove('hl'),1600)}},120);return}
 if(a==='bask'){S.basket.has(v)?S.basket.delete(v):S.basket.add(v);log((S.basket.has(v)?'Added to':'Removed from')+' proposal: '+v);render();const c=$('#c-'+v);if(c)c.scrollIntoView({block:'nearest'});return}
 if(a==='hsel'){S.hsel=+v;render();return}
 if(a==='qnew'){D.qn++;D.queue.push({tok:'T-'+D.qn,dept:pick(['Medicine','Paediatrics','Gynae & Obs','Surgery','ENT']),st:0,wait:0});log('HMIS: registered token T-'+D.qn);render();return}
 if(a==='qmove'){const x=D.queue.find(q=>q.tok===v);if(x&&x.st<3){x.st++;log(`HMIS: ${x.tok} moved to step ${x.st+1}`)}else if(x){D.queue=D.queue.filter(q=>q!==x)}render();return}
 if(a==='rq'){const[id,ok]=v.split('|');const q=D.req.find(r=>r.id===id);if(!q)return;const m=D.meds[q.m];const b4=stockOuts();if(ok==='ok'){q.st='Approved';m.stock[q.f]+=q.qty;m.stock[0]=Math.max(0,m.stock[0]-q.qty)}else q.st='Rejected';log(`Requisition ${id} ${q.st.toLowerCase()}: ${m.n} to ${D.fac[q.f]}`);render();if(ok==='ok')ripple(()=>tr(`Requisition ${id} approved`,`চাহিদাপত্র ${id} অনুমোদিত`),[{txt:tr(`${m.n}: ${nf(q.qty,0)} ${m.u} to ${D.fac[q.f]}`,`${m.n}: ${nf(q.qty,0)} ${m.u} → ${N(D.fac[q.f])}`),sec:'Medicine supply',r:'supply'},{txt:tr(`Stock-out alerts ${b4} → ${stockOuts()}`,`সংকট সতর্কতা ${b4} → ${stockOuts()}`),sec:'Overview',r:'overview'}]);return}
 if(a==='dqfix'){const q=D.dq[+v];q.done=true;const o=D.k.emis.val;D.k.emis.val=Math.min(99,o+2);log('EMIS issue marked fixed: '+q.t);render();return}
 if(a==='fu'){const[id,how]=v.split('|');const s=D.stu.find(x=>x.id===id);if(s){s.st=how==='call'?'Guardian called':'Home visit planned';log(`Dropout follow-up ${id}: ${s.st}`)}render();return}
 if(a==='ffwd'){const f=fileBy(v);if(f&&f.stg<4){f.stg++;f.days=Math.max(0,f.days-1);log(`File ${f.id} forwarded to ${STAGES[f.stg]}`)}render();return}
 if(a==='fret'){const f=fileBy(v);if(f){f.st='Returned';log(`File ${f.id} returned`)}render();return}
 if(a==='fok'){const f=fileBy(v);if(f&&ROLES[S.role].lvl>=3){f.st='Approved';log(`File ${f.id} approved by Secretary`)}render();return}
 if(a==='fsum'){const f=fileBy(v);if(f){S.fsum={id:f.id,text:tr(`${f.t} from ${f.from}. Currently with ${STAGES[f.stg]} for ${f.days} days against a ${f.sla}-day deadline${f.days>f.sla?' (overdue)':''}. Suggested next step: ${f.stg<4?'forward to '+STAGES[f.stg+1]:'final decision by the Secretary'}.`,`${N(f.from)} থেকে ${f.tb}। বর্তমানে ${N(STAGES[f.stg])}-এর কাছে ${f.days} দিন, সময়সীমা ${f.sla} দিন${f.days>f.sla?' (মেয়াদোত্তীর্ণ)':''}। প্রস্তাবিত পরবর্তী ধাপ: ${f.stg<4?N(STAGES[f.stg+1])+'-এর কাছে অগ্রায়ন':'সচিবের চূড়ান্ত সিদ্ধান্ত'}।`)};log('AI summary drafted for '+f.id+' (needs review)')}render();setTimeout(()=>{const x=$('#fsum');if(x)x.scrollIntoView({block:'center'})},60);return}
 if(a==='fsumok'){log('AI summary reviewed by official: '+S.fsum.id);S.fsum=null;render();return}
 if(a==='dec'){const[id,stt]=v.split('|');const x=D.dec[+id];x.status=stt;log(`Decision recorded — ${stt}: ${x.t}`);const ch=effect(x,stt);render();ripple(()=>`${N(stt)} — ${x.t}`,ch);return}
 if(a==='ask'){ask(PRESETS[+v],+v);return}
 if(a==='pdf'){exportPDF();return}
 if(a==='copyb'){const t=brief().map(s=>s.h.toUpperCase()+'\n'+s.i.map(x=>'- '+x).join('\n')).join('\n\n');navigator.clipboard.writeText(tr('PROPOSAL BRIEF','প্রস্তাব সারসংক্ষেপ')+"\n\n"+t).then(()=>{$('#pdfmsg').textContent='Copied.'},()=>{$('#pdfmsg').textContent='Copy was blocked by the browser.'});return}
 if(a==='mfacancel'){closeModal();$('#role').value=S.role;log('MFA cancelled');return}
});
document.addEventListener('input',e=>{const t=e.target;
 if(t.dataset.thr){S.thr[t.dataset.thr]=+t.value;const lab=t.previousElementSibling&&t.previousElementSibling.querySelector('b');if(lab)lab.textContent='≥ '+(L()?toBn(t.value):t.value);clearTimeout(window._thr);window._thr=setTimeout(()=>{log('Dropout rule changed: '+t.dataset.thr+' ≥ '+t.value);render()},250);return}
 if(t.dataset.note!=null){S.notes[t.dataset.note]=t.value;return}
 if(t.id==='cq'){S.q=t.value;clearTimeout(window._cq);window._cq=setTimeout(()=>{render();const c=$('#cq');if(c){c.focus();c.setSelectionRange(c.value.length,c.value.length)}},250)}});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.matches('tr.cl'))e.target.click();if(e.key==='Escape'){$('#drawer').classList.remove('open');$('#top').classList.remove('open');navOpen(false);if($('#modal').classList.contains('open')){closeModal();$('#role').value=S.role}}});
document.addEventListener('submit',e=>{e.preventDefault();const f=e.target;
 if(f.id==='askf'){const q=$('#q').value;const pi=PRESETS.indexOf(q.trim());ask(q,pi>=0?pi:null);return}
 if(f.id==='mfaf'){const code=$('#mfa').value.trim();if(!/^\d{6}$/.test(code)){$('#mfaerr').textContent='Enter the 6-digit code.';log('MFA failed');return}S.role=f.dataset.role;closeModal();log('MFA verified — role elevated to '+ROLES[S.role].n);render()}
});
$('#role').addEventListener('change',e=>{const nr=e.target.value;if(ROLES[nr].lvl>ROLES[S.role].lvl){modal(`<h2>Verify it's you</h2><p class="lede" style="margin:0 0 12px">Raising access to <b>${ROLES[nr].n}</b> needs a second factor. Enter the 6-digit code from your authenticator. <span class="note">(Demo: any 6 digits.)</span></p><form id="mfaf" data-role="${nr}"><input id="mfa" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="000000" style="width:100%;font-size:20px;letter-spacing:.3em;text-align:center"><p id="mfaerr" class="note" style="color:var(--red)"></p><div style="display:flex;gap:8px;justify-content:flex-end"><button type="button" class="btn" data-act="mfacancel">Cancel</button><button class="btn pri">Verify</button></div></form>`)}else{S.role=nr;log('Role lowered to '+ROLES[nr].n);render()}});
function tick(){$('#clock').textContent=new Intl.DateTimeFormat(L()?'bn-BD':'en-GB',{timeZone:TZ,hour:'2-digit',minute:'2-digit',weekday:'short',day:'numeric',month:'short'}).format(new Date())+' · Dhaka'}
window.addEventListener('hashchange',route);
if(L())setTimeout(()=>setLang('bn'));D=build();log('Session started (demo sign-in, MFA verified)');tick();setInterval(tick,30000);route();
fetch('bdmap.json').then(r=>r.json()).then(m=>{const J=x=>Array.isArray(x)?x.join(''):x;m.dist.forEach(d=>d.d=J(d.d));for(const k in m.div)m.div[k]=J(m.div[k]);MAP=m;render()}).catch(()=>{});
if(window.claude&&window.claude.use){claude.use('sample').then(s=>{SAMPLE=s;setAiMode()}).catch(()=>{})}
