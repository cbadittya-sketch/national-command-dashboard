const MEDS=[['Paracetamol 500 mg','tablet'],['Amoxicillin 500 mg','capsule'],['ORS sachet','sachet'],['Oxytocin 10 IU','ampoule'],['Iron-folic acid','tablet'],['Zinc 20 mg','tablet'],['Metformin 500 mg','tablet'],['Amlodipine 5 mg','tablet'],['Insulin (human) 10 ml','vial'],['Ceftriaxone 1 g','vial']];
const FILE_T=[['Teacher transfer request','শিক্ষক বদলির আবেদন','Directorate of Secondary and Higher Education'],['Emergency medicine purchase','জরুরি ওষুধ ক্রয়','Directorate General of Health Services'],['Stipend batch approval','উপবৃত্তি ব্যাচ অনুমোদন','Directorate of Primary Education'],['School repair fund release','বিদ্যালয় মেরামত তহবিল ছাড়','Education Engineering Department'],['Hospital equipment repair','হাসপাতালের যন্ত্রপাতি মেরামত','Directorate General of Health Services'],['Doctor posting order','চিকিৎসক পদায়ন আদেশ','Directorate General of Health Services'],['Textbook shortage report','পাঠ্যবই ঘাটতির প্রতিবেদন','National Curriculum and Textbook Board'],['Exam centre change','পরীক্ষাকেন্দ্র পরিবর্তন','Education board']];
const STAGES=['Submitted','Section officer','Deputy Secretary','Joint Secretary','Secretary'];

function build(){
 seed('BD-HE'+TODAY.getDate());
 const d={rip:[],ops:{},k:{}};
 d.reg=BD_DISTRICTS.map(([n,dv])=>({n,dv,occ:rr(62,108),ed:rr(55,120),docv:rr(8,38),med:rr(68,97),imm:rr(76,98),anc:rr(38,72),att:rr(74,94),drop:rr(4,19),tvac:rr(4,24),infra:rr(10,45),pass:rr(68,92),emis:rr(52,98),lit:rr(62,88),dengue:ri(0,140)}));
 d.reg.forEach(r=>{r.hraw=r.occ*.35+r.ed*.2+r.docv*.8+(100-r.med)*1.2+(100-r.imm)*.6;r.eraw=(100-r.att)*1.2+r.drop*2+r.tvac*.8+r.infra*.4});
 for(const[k,o]of[['hraw','hneed'],['eraw','erisk']]){const lo=Math.min(...d.reg.map(r=>r[k])),hi=Math.max(...d.reg.map(r=>r[k]));d.reg.forEach(r=>r[o]=Math.round(20+(r[k]-lo)/(hi-lo||1)*75))}
 const hd=topN(d.reg,r=>r.hneed,8),ed=topN(d.reg,r=>r.erisk,10);
 // HMIS pilot hospitals
 d.hosp=hd.map((r,i)=>({n:(i<3?'District Hospital, ':'Upazila Health Complex, ')+r.n,dist:r.n,beds:i<3?ri(200,350):ri(31,50),reg:ri(i<3?600:180,i<3?1100:420),opdWait:rr(i<3?55:35,i<3?120:80),adm:ri(i<3?40:6,i<3?90:22),dis:ri(i<3?35:5,i<3?85:20),ref:ri(2,24),comp:rr(48,96),live:i<4}));
 d.hosp.forEach(h=>h.occ=rr(h.beds>100?88:70,h.beds>100?126:104));
 d.queue=Array.from({length:9},(_,i)=>({tok:'T-'+(101+i),dept:pick(['Medicine','Paediatrics','Gynae & Obs','Surgery','ENT']),st:pick([0,0,0,1,1,2]),wait:ri(6,95)}));
 d.qn=110;
 // Medicine supply
 d.fac=['Central store (CMSD)','District store, '+hd[0].n,'District store, '+hd[1].n,...d.hosp.slice(0,4).map(h=>h.n)];
 d.meds=MEDS.map(([n,u],i)=>{const use=ri(i===3||i===8?40:400,i===3||i===8?300:5000);return{n,u,use,stock:d.fac.map((f,j)=>j===0?use*rr(20,60):use*(j<3?rr(1.5,6):rr(.05,1.6))),exp:ri(15,400),batch:'B'+ri(10000,99999)}});
 d.meds[3].stock=d.meds[3].stock.map((v,j)=>j>2?v*.15:v);d.meds[3].exp=48;
 d.req=Array.from({length:6},(_,i)=>{const m=i===0?3:ri(0,9);const f=3+(i%4);return{id:'RQ-'+(5200+i),m,f,qty:Math.round(d.meds[m].use*rr(.6,1.8)/10)*10,st:'Pending',age:ri(1,9)}});
 // Education
 d.sch=ed.map((r,i)=>({n:(i%2?'Govt. Secondary School, ':'Govt. Primary School, ')+r.n,dist:r.n,stu:ri(i%2?600:280,i%2?1400:700),att:rr(70,90)}));
 d.stu=Array.from({length:46},(_,i)=>{const s=ri(0,9);return{id:'STU-'+String(1000+ri(0,8999)),s,cls:d.sch[s].n.includes('Primary')?ri(3,5):ri(6,10),abs:ri(1,16),con:ri(0,8),drop:ri(0,28),dist:rr(.5,7),stip:R()<.45,st:'Open'}});
 d.dq=[['Duplicate student IDs across institutions',ri(800,4200),'s-c'],['Institutions not reported this month',ri(40,260),'s-c'],['Teachers without posting record',ri(150,900),'s-w'],['Students missing date of birth',ri(1500,9000),'s-w'],['Classrooms without condition survey',ri(300,2400),'s-w']].map(([t,n,s])=>({t,n,s,done:false}));
 // E-office
 d.files=Array.from({length:12},(_,i)=>{const t=FILE_T[i%FILE_T.length];const stg=ri(0,4);return{id:'NOTHI-'+(26000+ri(100,999)),t:t[0],tb:t[1],from:t[2],stg,days:ri(1,26),sla:pick([5,7,10]),st:'Open'}});
 // KPIs (simulated)
 const k=d.k;
 k.visits=K('Facility visits today',ri(180000,240000),'',{d:0,vol:.04,src:'DHIS2 / facility reports'});
 k.occ=K('Bed occupancy (national)',avg(d.reg,'occ'),'%',{d:0,good:'down',src:'Hospital reports'});
 k.ed=K('Emergency department load',avg(d.reg,'ed'),'%',{d:0,good:'down',src:'Hospital reports'});
 k.docv=K('Doctor posts vacant',avg(d.reg,'docv'),'%',{d:0,good:'down',src:'HR registry'});
 k.med=K('Essential medicines available',avg(d.reg,'med'),'%',{d:0,src:'Stock reports'});
 k.imm=K('Child immunisation coverage',avg(d.reg,'imm'),'%',{d:0,src:'EPI records'});
 k.anc=K('Four or more antenatal visits',avg(d.reg,'anc'),'%',{d:0,src:'MNCH tracking',kind:'EST'});
 k.alerts=K('Disease alerts (7 days)',ri(9,24),'',{d:0,good:'down',src:'Surveillance system'});
 k.inst=K('Institutions reporting',ri(118000,126000),'',{d:0,vol:.002,src:'EMIS'});
 k.enr=K('Students enrolled',rr(36,39),' m',{d:1,vol:.002,src:'EMIS'});
 k.att=K('Attendance (today)',avg(d.reg,'att'),'%',{d:0,src:'Attendance system'});
 k.drop=K('Students at high dropout risk',avg(d.reg,'drop'),'%',{good:'down',src:'Early-warning model',kind:'EST'});
 k.tvac=K('Teacher posts vacant',avg(d.reg,'tvac'),'%',{d:0,good:'down',src:'Teacher HR'});
 k.infra=K('Classrooms needing repair',avg(d.reg,'infra'),'%',{d:0,good:'down',src:'Condition surveys',kind:'EST'});
 k.pass=K('Secondary exam pass rate',avg(d.reg,'pass'),'%',{src:'Education boards'});
 k.emis=K('EMIS reporting completeness',avg(d.reg,'emis'),'%',{d:0,src:'EMIS'});
 d.ser={opd:walk(210000,.06,30),att:walk(86,.02,30),risk:walk(1200,.08,12)};
 d.alerts=[{s:'s-c',t:'Dengue cases above seasonal threshold',r:topN(d.reg,r=>r.dengue,1)[0].n,n:topN(d.reg,r=>r.dengue,1)[0].dengue},{s:'s-w',t:'Acute watery diarrhoea cluster',r:hd[2].n,n:ri(25,80)},{s:'s-w',t:'Measles suspected cases',r:hd[4].n,n:ri(4,14)}];
 // Decisions awaiting the Secretary
 const fx=d.fac[3];
 const DD=[
  {k:'oxy',from:'Directorate General of Health Services',due:'Today',imp:'High',en:()=>`Approve emergency transfer of Oxytocin to ${fx}`,bn:()=>`${N(fx)}-এ অক্সিটোসিনের জরুরি স্থানান্তর অনুমোদন করুন`},
  {k:'hmis',from:'Management Information System, DGHS',due:ahead(2),imp:'High',en:()=>'Approve HMIS pilot expansion from 4 to 8 hospitals',bn:()=>'এইচএমআইএস পাইলট ৪টি থেকে ৮টি হাসপাতালে সম্প্রসারণ অনুমোদন করুন'},
  {k:'stip',from:'Directorate of Primary Education',due:ahead(3),imp:'High',en:()=>'Release stipend top-up for high-risk students in the 10 pilot schools',bn:()=>'১০টি পাইলট বিদ্যালয়ের উচ্চ ঝুঁকির শিক্ষার্থীদের উপবৃত্তি ছাড় করুন'},
  {k:'emis',from:'BANBEIS',due:ahead(5),imp:'Medium',en:()=>'Set a 30-day deadline for EMIS data-quality fixes',bn:()=>'ইএমআইএস তথ্যমান সংশোধনে ৩০ দিনের সময়সীমা নির্ধারণ করুন'},
  {k:'repair',from:'Education Engineering Department',due:ahead(6),imp:'Medium',en:()=>'Release repair funds for 40 classrooms rated unsafe',bn:()=>'অনিরাপদ চিহ্নিত ৪০টি শ্রেণিকক্ষের মেরামত তহবিল ছাড় করুন'}
 ];
 d.dec=DD.map((x,i)=>Object.defineProperty(Object.assign(x,{id:i,status:'Pending'}),'t',{get(){return L()?this.bn():this.en()}}));
 d.rip=[];d.ops={hmisSites:4,oxyBoost:false,stip:false,emisPush:false,repair:0};
 return d;
}
const riskOf=s=>{const t=S.thr;let r=0,why=[];if(s.abs>=t.abs){r+=40;why.push('absences')}if(s.con>=t.con){r+=25;why.push('consecutive absence')}if(s.drop>=t.drop){r+=20;why.push('grade drop')}if(s.dist>4){r+=10;why.push('distance')}if(!s.stip&&r>=40){r+=5;why.push('no stipend')}return{r:Math.min(100,r),why}};
const daysCover=(m,j)=>m.stock[j]/(m.use/30)/(j===0?Math.max(1,D.fac.length-1):1);
