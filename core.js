// q00.js (2026-12-24): أول دخول يفتح بالإنجليزي (طلب نضال). أول وحدة في core.js عشان تقرر قبل ما أي وحدة تحفظ البذرة.
// إذا ما فيه لغة محفوظة: زائر جديد (ما عنده تقدم ولا جولة ولا حساب محفوظ) ← 'en'، واللي استخدم المحاكي قبل (كان عربي) ← 'ar'.
// القرار ينحفظ في ln-lang عشان ما يتغير بعدين، والتبديل من زر اللغة زي ما هو. صفحة المنصات (launcher.html) فيها نفس المنطق.
try{if(location.hash!=='#selftest'){const ls=localStorage,l=ls.getItem('ln-lang');if(l!=='en'&&l!=='ar'){const old=['qiwa-portal-v1','qiwa-portal-arkavi-v1','ln-tour','ln-account'].some(k=>ls.getItem(k)!=null);ls.setItem('ln-lang',old?'ar':'en')}}}catch(e){}

const K='qiwa-portal-v1',START=Date.UTC(2026,11,12),DAY=864e5;
const NIT=['أحمر','أخضر منخفض','أخضر متوسط','أخضر مرتفع','بلاتيني'],NITC=['#c62828','#8bc34a','#2e7d32','#1b5e20','#5c6b7a'];
const PROFS=['مهندس ميكانيكي','مهندس كهربائي','مهندس مدني','فني لحام','فني كهرباء','فني تكييف','فني أجهزة دقيقة','سباك صناعي','سائق معدات ثقيلة','مشرف موقع','مساح','عامل','محاسب','أخصائي سلامة مهنية','مدير موارد بشرية','أخصائي موارد بشرية','مندوب علاقات حكومية','موظف استقبال','أمين صندوق'];
const SAUDI_ONLY=['مدير موارد بشرية','أخصائي موارد بشرية','مندوب علاقات حكومية','موظف استقبال','أمين صندوق'];
const FIX={'مهندس':['مهندس مدني','مهندس ميكانيكي','مهندس كهربائي'],'عامل عادي':['عامل']};
const NATS=['الصين','الهند','باكستان','الفلبين','مصر','بنغلاديش','الأردن','نيبال'],CITIES=['الدمام','الخبر','الجبيل','الرياض'];
const ACTS=['تركيب الآلات والمعدات الصناعية','صيانة المعدات الصناعية','الأعمال الكهربائية','أعمال السباكة والتكييف','تأجير المعدات الثقيلة'];
const PERMS=['العقود','رخص العمل','التأشيرات','نقل الموظفين','المهن','المواقع','الشهادات','إدارة المستخدمين'];
const UL={'1000000950':'سارة عبدالله الزهراني'};
const CANDS=[
 {id:'2000000301',dob:'1991-04-12',name:'ديفيد ماثيو',nat:'الهند',prof:'فني كهرباء',from:'المنشأة (ج)',ind:false,wp:60,basic:4800,hous:1200,trans:400},
 {id:'2000000302',dob:'1988-09-30',name:'نبيل حداد',nat:'لبنان',prof:'مهندس ميكانيكي',from:'المنشأة (د)',ind:true,wp:-20,basic:12000,hous:3000,trans:800},
 {id:'2000000303',dob:'1993-01-05',name:'كيران ثابا',nat:'نيبال',prof:'عامل',from:'شركة النخبة للتشغيل',ind:false,wp:150,basic:2100,hous:525,trans:200}];
const ENG=p=>/^مهندس/.test(p||'');
function seed(){
 const R=[
 ['1000000201','خالد سعد الدوسري',1,'سعودي','ذكر','1986-03-14','مدير موارد بشرية',1,'L1',14000,3500,1000,'موثق','غير محدد المدة',null,null,null],
 ['1000000202','نورة محمد الشهري',1,'سعودي','أنثى','1992-08-05','محاسب',1,'L1',9000,2250,800,'موثق','غير محدد المدة',null,null,null],
 ['1000000203','سلمان علي الغامدي',1,'سعودي','ذكر','1998-07-02','أخصائي سلامة مهنية',1,'L2',7000,1750,600,'لا يوجد',null,null,null,null],
 ['1000000204','ريم خالد العتيبي',1,'سعودي','أنثى','1995-11-20','مندوب علاقات حكومية',1,'L1',8000,2000,700,'بانتظار موافقة الموظف','غير محدد المدة',null,null,-8],
 ['2000000101','وانغ لي',0,'الصين','ذكر','1984-02-10','مهندس ميكانيكي',1,'L1',16000,4000,1000,'موثق','محدد المدة',200,null,null],
 ['2000000102','تشانغ وي',0,'الصين','ذكر','1987-06-21','مهندس كهربائي',1,'L2',15000,3750,1000,'موثق','محدد المدة',10,null,null],
 ['2000000103','راجيش كومار',0,'الهند','ذكر','1985-12-01','فني لحام',1,'L2',4500,1125,400,'موثق','محدد المدة',-5,null,null],
 ['2000000104','محمد عرفان',0,'باكستان','ذكر','1990-01-17','سائق معدات ثقيلة',1,'L2',3800,950,300,'موثق','محدد المدة',140,null,null],
 ['2000000105','أحمد السيد عبدالرحمن',0,'مصر','ذكر','1983-04-09','مهندس',0,'L1',11000,2750,800,'موثق','محدد المدة',260,null,null],
 ['2000000106','جوزيف سانتوس',0,'الفلبين','ذكر','1991-09-14','فني كهرباء',1,null,5000,1250,400,'موثق','محدد المدة',90,null,null],
 ['2000000107','عبدالكريم حسين',0,'بنغلاديش','ذكر','1994-03-28','عامل',1,null,2200,550,200,'موثق','محدد المدة',75,null,null],
 ['2000000108','ساجد خان',0,'باكستان','ذكر','1989-11-11','سباك صناعي',1,'L2',3500,875,300,'موثق','محدد المدة',300,null,null],
 ['2000000109','سوريش بابو',0,'الهند','ذكر','1988-05-30','فني تكييف',1,'L1',4200,1050,400,'موثق','محدد المدة',180,null,null],
 ['2000000110','مارك ريس',0,'الفلبين','ذكر','1986-10-03','مشرف موقع',1,'L2',7500,1875,600,'موثق','محدد المدة',120,null,null],
 ['2000000111','ليو يانغ',0,'الصين','ذكر','1996-07-19','فني أجهزة دقيقة',1,'L1',6000,1500,500,'لا يوجد',null,null,-70,null],
 ['2000000112','رامي يوسف',0,'الأردن','ذكر','1990-12-25','مساح',1,'L1',6500,1625,500,'موثق','محدد المدة',220,null,null]];
 return{v:1,auth:null,profReqs:[],empCerts:[],day:0,seq:1,redSince:null,reg:null,visas:[],transfers:[],certs:[],pays:[],
  est:{name:'المنشأة (أ)',uni:'7000000123',no:'1-2345678',cr:'2050123456',crExp:261,act:'تركيب الآلات والمعدات الصناعية وصيانتها',st:'قائمة',moi:12000,wps:96,wpsNotes:false,self:true,ownerAge:52,industrial:false},
  locs:[{id:'L1',name:'الفرع الرئيسي: المدينة الصناعية الثانية بالدمام',short:'DIRA2741',act:'تركيب الآلات والمعدات الصناعية',main:true,on:true},{id:'L2',name:'موقع مشروع: الجبيل الصناعية',short:'JBAA5520',act:'صيانة المعدات الصناعية',main:false,on:true}],
  emps:R.map(r=>({id:r[0],name:r[1],saudi:!!r[2],nat:r[3],g:r[4],dob:r[5],prof:r[6],profOk:!!r[7],loc:r[8],basic:r[9],hous:r[10],trans:r[11],c:{st:r[12],type:r[13],sent:r[16]},wp:r[14],entry:r[15],gosi:r[12]==='موثق'||!r[2],ins:true})),
  viols:[{id:'V-101',key:'noReg',t:'عدم وجود لائحة تنظيم عمل معتمدة',amt:5000,day:-20,st:'قائمة'}],
  users:[{id:'1000000901',name:'عبدالرحمن فيصل المطيري',role:'مدير المجموعة',perms:['كل الصلاحيات'],st:'نشط',exp:240},{id:'1000000902',name:'أنت (المتدرب)',role:'مفوض',perms:PERMS.slice(),st:'نشط',self:true,exp:18}],
  log:[{d:0,t:'بدأت العمل على المنشأة'}]};
}
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const dd=d=>new Date(START+d*DAY);
const fmt=d=>{const x=dd(d);return x.getUTCFullYear()+'/'+String(x.getUTCMonth()+1).padStart(2,'0')+'/'+String(x.getUTCDate()).padStart(2,'0')};
const iso=d=>fmt(d).replace(/\//g,'-');
const addMonths=(d,m)=>{const x=dd(d);x.setUTCMonth(x.getUTCMonth()+m);return Math.round((x-START)/DAY)};
const money=n=>Number(n||0).toLocaleString('en-US',{maximumFractionDigits:2});
const pct=n=>(Math.round(n*10)/10)+'%';
let NOSAVE=false,VF='all',W=null,MB=[];
function save(){if(NOSAVE)return;try{localStorage.setItem(K,JSON.stringify(S))}catch(e){}}
function load(){try{const s=JSON.parse(localStorage.getItem(K)||'null');return s&&s.v===1?s:null}catch(e){return null}}
let S=load()||seed();
function log(t){S.log.unshift({d:S.day,t});S.log=S.log.slice(0,80)}
function ref(p){return p+'-'+(1000+S.seq++)}
function sadad(){let s='';for(let i=0;i<13;i++)s+=Math.floor(Math.random()*10);return s}
function toast(t,bad){const el=$('#toast');el.textContent=t;el.className='toast'+(bad?' bad':'');el.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(()=>el.hidden=true,3400)}
const E=id=>S.emps.find(e=>e.id===id);
const cand=id=>CANDS.find(c=>c.id===id);
const active=()=>S.emps.filter(e=>!e.left);
const mainLoc=()=>S.locs.find(l=>l.main)||S.locs[0];
function wpS(e){
 if(e.saudi)return{k:'na',l:'لا تنطبق'};
 if(e.wp==null){const left=(e.entry??-999)+90-S.day;return left>=0?{k:'grace',l:'لا توجد: باقي '+left+' يوم على مهلة 90 يوم',left}:{k:'late',l:'لا توجد: تجاوز مهلة 90 يوم'}}
 const r=e.wp-S.day;if(r<0)return{k:'exp',l:'منتهية منذ '+(-r)+' يوم'};if(r<=30)return{k:'soon',l:'تنتهي بعد '+r+' يوم ('+fmt(e.wp)+')'};return{k:'ok',l:'سارية حتى '+fmt(e.wp)}}
function M(){
 const a=active(),sa=a.filter(e=>e.saudi),ex=a.filter(e=>!e.saudi);
 const saDoc=sa.filter(e=>e.c.st==='موثق').length,den=saDoc+ex.length,ratio=den?saDoc/den*100:0;
 const ci=ratio<10?0:ratio<20?1:ratio<30?2:ratio<40?3:4;
 const base=ex.filter(e=>wpS(e).k!=='grace'),okP=base.filter(e=>['ok','soon'].includes(wpS(e).k)).length;
 const validPct=base.length?okP/base.length*100:100;
 const bad=ex.filter(e=>['exp','late'].includes(wpS(e).k));
 const doc=a.filter(e=>e.c.st==='موثق').length,docPct=a.length?doc/a.length*100:100;
 const unassigned=a.filter(e=>!e.loc),badProf=a.filter(e=>!e.profOk),crOk=S.est.crExp>=S.day;
 const usedV=S.visas.filter(v=>v.st==='صادرة').reduce((s,v)=>s+v.n,0),usedT=S.transfers.filter(t=>!['ملغى','مرفوض من الموظف'].includes(t.st)).length;
 const recruit=Math.max(0,[0,1,3,5,8][ci]-usedV-usedT);
 const main={green:a.length<=5?ci>=1:ci>=2,permits:validPct>=80,wps:!S.est.wpsNotes,contracts:doc===a.length};
 const redLong=ci===0&&S.redSince!=null&&S.day-S.redSince>=28;
 return{a,sa,ex,saDoc,ratio,ci,validPct,bad,doc,docPct,unassigned,badProf,crOk,recruit,main,compliant:Object.values(main).every(Boolean),redLong};
}
function track(){const m=M();if(m.ci===0){if(S.redSince==null)S.redSince=S.day}else S.redSince=null;save()}
const names=L=>L.map(e=>e.name).join('، ');
function six(m){return[
 ['نطاقات',m.ci>=2,NIT[m.ci]+' ('+pct(m.ratio)+')','التأشيرات والنقل يحتاجون أخضر متوسط','#emps'],
 ['حماية الأجور',!S.est.wpsNotes&&S.est.wps>=80,'التزام '+S.est.wps+'%','','#svc/pays'],
 ['توثيق العقود',m.doc===m.a.length,m.doc+' من '+m.a.length+' موثق','وثّق العقود الباقية','#svc/contracts'],
 ['رخص العمل',m.bad.length===0,m.bad.length?m.bad.length+' منتهية':'كلها سارية','جدّد الرخص المنتهية','#svc/permits'],
 ['مواقع الموظفين',m.unassigned.length===0,m.unassigned.length?m.unassigned.length+' بدون موقع':'كلهم معيّنين','عيّنهم من مواقع المنشأة','#svc/locs'],
 ['السجل التجاري',m.crOk,'ساري حتى '+fmt(S.est.crExp),'','#home']]}
function visaC(m,n){n=n||1;return[
 ['المنشأة قائمة',S.est.st==='قائمة'],
 ['رخص العمل سارية لكل موظفي مجموعة المنشآت',m.bad.length===0,names(m.bad),'#svc/permits'],
 ['السجل التجاري ساري',m.crOk],
 ['نطاقات أخضر متوسط أو أعلى',m.ci>=2,'الحالي: '+NIT[m.ci],'#svc/contracts'],
 ['حماية الأجور بدون ملاحظات',!S.est.wpsNotes],
 ['رصيد كافٍ في منصات الداخلية',S.est.moi>=2000*n,'الرصيد '+money(S.est.moi)+' ريال'],
 ['التقييم الذاتي السنوي (10 موظفين فأكثر)',S.est.self],
 ['مواقع الموظفين معيّنة',m.unassigned.length===0,names(m.unassigned),'#svc/locs'],
 ['عمر صاحب العمل 18 سنة فأكثر',S.est.ownerAge>=18],
 ['رصيد استقطاب كافي',m.recruit>=n,'المتاح '+m.recruit]]}
function trC(m){return[
 ['المنشأة نشطة',S.est.st==='قائمة'],['السجل التجاري نشط',m.crOk],
 ['ما فيه رخص عمل منتهية في الرقم الموحد',m.bad.length===0,names(m.bad),'#svc/permits'],
 ['ملتزمة بحماية الأجور',!S.est.wpsNotes&&S.est.wps>=80],
 ['نطاقات أخضر متوسط',m.ci>=2,'الحالي: '+NIT[m.ci],'#svc/contracts'],
 ['رصيد استقطاب متاح',m.recruit>=1,'المتاح '+m.recruit],
 ['مستوفية خطة توثيق العقود (80% في المحاكي)',m.docPct>=80,pct(m.docPct),'#svc/contracts']]}
function profC(m){return[
 ['رخص عمل كل الموظفين سارية',m.bad.length===0,names(m.bad),'#svc/permits'],
 ['عدد المهن غير الصحيحة أقل من 21',m.badProf.length<21],
 ['فروع المنشأة نشطة',S.locs.every(l=>l.on||!active().some(e=>e.loc===l.id))],
 ['عقود العمل في المنشأة موثقة',m.doc===m.a.length,(m.a.length-m.doc)+' غير موثق','#svc/contracts'],
 ['السجل التجاري ساري',m.crOk]]}
function certC(t,m){if(t==='sa')return[['نطاق أخضر منخفض فأعلى',m.ci>=1,NIT[m.ci]],['نسبة التوطين أعلى من صفر',m.ratio>0,pct(m.ratio)],['السجل التجاري نشط',m.crOk]];
 if(t==='wps')return[['التزام 50% أو أكثر خلال آخر 12 شهر',S.est.wps>=50,'الالتزام '+S.est.wps+'%']];return[['المنشأة مسجلة',true]]}

function terminate(id,reason){const e=E(id);e.c.st='منتهي';e.c.end=reason;e.left=true;log('أنهيت عقد '+e.name+' ('+reason+')'+(e.saudi?'':'. الجاي: خروج نهائي أو نقل خدمات، والمخالصة'));track()}
function permitFees(ids,mo){const m=M(),rate=m.ex.length>m.sa.length?800:700;return ids.map(id=>({id,name:E(id).name,fee:Math.round(100*mo/12*100)/100,levy:rate*mo,rate}))}
function addViol(key,t,amt){if(S.viols.some(v=>v.key===key))return;S.viols.unshift({id:ref('V'),key,t,amt,day:S.day,st:'قائمة'});log('انفرضت مخالفة: '+t)}
function applyPermits(ids,mo){ids.forEach(id=>{const e=E(id),st=wpS(e),was=e.wp;const from=(e.wp!=null&&e.wp>=S.day)?e.wp:S.day;e.wp=addMonths(from,mo);e.wpLog=(e.wpLog||[]).concat({d:S.day,mo,was});
 if(st.k==='late')addViol('lateWP'+id,'تأخير إصدار رخصة عمل '+e.name+' بعد مهلة 90 يوم',1000);log('رخصة عمل '+e.name+': سارية حتى '+fmt(e.wp))});track()}
function newPay(svc,amt,eff){const p={id:ref('P'),sadad:sadad(),svc,amt,st:'قيد السداد',d:S.day,eff};S.pays.unshift(p);log('طلب سداد: '+svc+' ('+money(amt)+' ريال)');save();return p}
function issueVisa(d){const n=+d.n;S.est.moi-=2000*n;const v={id:ref('VS'),prof:d.prof,nat:d.nat,g:d.g,n,st:'صادرة',d:S.day};S.visas.unshift(v);log('صدرت '+n+' تأشيرة عمل دائمة ('+d.prof+'، '+d.nat+')، وانخصم '+money(2000*n)+' ريال من رصيد الداخلية');save();return v}
function cancelVisa(id){const v=S.visas.find(x=>x.id===id);v.st='ملغاة';log('ألغيت التأشيرة '+v.id+'، ورسومها '+money(2000*v.n)+' ريال ترجع لحساب المنشأة البنكي');save()}
function trNext(t){const c=cand(t.cid);
 if(t.st==='بانتظار موافقة الموظف'){if(c.wp>=S.day){t.st='بانتظار موافقة صاحب العمل الحالي';log(c.name+' وافق على عرض النقل')}else{t.st='بانتظار السداد';log(c.name+' وافق، والنقل مباشر لأن رخصته منتهية وما جددها صاحب عمله');newPay('رسوم نقل '+c.name,2000,{k:'tr',id:t.id})}}
 else if(t.st==='بانتظار موافقة صاحب العمل الحالي'){t.st='بانتظار السداد';log(c.from+' وافق على نقل '+c.name);newPay('رسوم نقل '+c.name,2000,{k:'tr',id:t.id})}
 else if(t.st==='بانتظار السداد'){t.st='عند وزارة الداخلية';t.moh=S.day;log('طلب نقل '+c.name+' عند وزارة الداخلية، ويأخذ لين 14 يوم')}
 save()}
function trDone(t){const c=cand(t.cid);t.st='مكتمل';const ok=c.wp>=S.day;S.emps.push({id:c.id,name:c.name,saudi:false,nat:c.nat,g:'ذكر',dob:c.dob,prof:c.prof,profOk:true,loc:null,basic:c.basic,hous:c.hous,trans:c.trans,c:{st:'لا يوجد'},wp:ok?c.wp:null,entry:ok?null:S.day,gosi:true,ins:false});
 log('اكتمل نقل '+c.name+' لمنشأتك. الجاي: عقد جديد، وتعيين موقع'+(ok?'':'، وإصدار رخصة عمل'))}
function changeProf(id,np){const e=E(id),old=e.prof;e.prof=np;e.profOk=true;log('تغيّرت مهنة '+e.name+' من '+old+' إلى '+np);track()}
function correctProf(id,np){const e=E(id),old=e.prof;e.prof=np;e.profOk=true;log('تصحّحت مهنة '+e.name+' من «'+old+'» إلى «'+np+'» بدون رسوم');track()}
function addLoc(d){const l={id:'L'+S.seq++,name:d.name,desc:d.desc||'',short:d.short.trim().toUpperCase(),act:d.act,acts:d.acts||[],main:false,on:true};S.locs.push(l);log('أضفت موقع: '+l.name);save();return l}
function assign(ids,lid){ids.forEach(id=>E(id).loc=lid);log('عيّنت '+ids.length+' موظف على '+S.locs.find(l=>l.id===lid).name);track()}
function issueCert(t){const nm={sa:'شهادة التوطين',wps:'شهادة الالتزام بحماية الأجور',debt:'شهادة المديونيات'};const c={id:ref('CT'),type:t,name:nm[t],d:S.day,exp:t==='sa'?addMonths(S.day,3):null};S.certs.unshift(c);log('أصدرت '+c.name+' ('+c.id+')');save();return c}
function objectV(vid,reason){const v=S.viols.find(x=>x.id===vid);const fixed=v.key==='noReg'&&!!S.reg;v.obj={d:S.day,reason};v.st=fixed?'اعتراض مقبول':'اعتراض مرفوض';log('اعتراض على المخالفة '+v.id+': '+(fixed?'مقبول لأن السبب انصلح':'مرفوض لأن السبب باقي'));save();return fixed}
function addUser(d){const u={id:d.uid.trim(),name:d._uname,role:'مفوض',perms:d.ptype==='كل الصلاحيات'?['كل الصلاحيات']:d.perms.slice(),st:'بانتظار الدفع'};S.users.push(u);log('أضفت '+u.name+' مفوض، والاشتراك بانتظار الدفع');return newPay('اشتراك سنوي للمستخدم '+u.name,1000,{k:'user',id:u.id})}

const CKEYS=['ctype','dur','start','renew','prof','title','titleEn','scope','city','wtype','htype','days','hours','payday','iban','terms','eaddr','ephone','rmob','email','addr','edu','major','mob','memail'];
function sendContract(id,d){const e=E(id),c={st:'بانتظار موافقة الموظف',sent:S.day,ref:ref('C')};CKEYS.forEach(k=>{if(d[k]!=null&&d[k]!=='')c[k]=d[k]});
 c.type=d.ctype;c.loc=d.wloc;c.probation=d.prob!==''&&d.prob!=null?+d.prob:null;c.leave=+d.leave||null;c.basic=+d.basic||e.basic;c.hous=+d.hous||0;c.trans=+d.trans||0;
 e.c=c;log('أنشأت عقد '+e.name+' وأرسلته له ('+c.ref+')');save()}
function respond(id,kind){const e=E(id),c=e.c;
 if(c.st==='بانتظار موافقة الموظف على التحديث'){if(kind==='ok'){const up=c.upd||{};if(up.prof&&e.saudi)e.prof=up.prof;Object.assign(c,up);e.basic=c.basic??e.basic;e.hous=c.hous??e.hous;e.trans=c.trans??e.trans;log(e.name+' وافق على تحديث العقد')}else log(e.name+' رفض تحديث العقد، والعقد باقي على حاله');delete c.upd;c.st='موثق';return track()}
 if(kind==='ok'){c.st='موثق';c.docDay=S.day;if(c.basic){e.basic=c.basic;e.hous=c.hous;e.trans=c.trans}if(e.saudi&&c.prof)e.prof=c.prof;log('وافق '+e.name+' على العقد من قوى أفراد، وتوثّق');if(!e.gosi){e.gosi=true;log('تسجّل '+e.name+' تلقائياً في التأمينات بعد توثيق العقد')}}
 else if(kind==='no'){c.st='مرفوض من الموظف';log(e.name+' رفض العقد')}
 else{c.st='طلب تعديل من الموظف';log(e.name+' طلب تعديل على العقد')}
 track()}
function termRequest(id,reason){const e=E(id);if(/^اتفاق/.test(reason)){e.c.st='بانتظار موافقة الموظف على الإنهاء';e.c.termReason=reason;e.c.termSent=S.day;log('أرسلت طلب إنهاء عقد '+e.name+' باتفاق الطرفين، وبانتظار موافقته');save()}else terminate(id,reason)}
function respondTerm(id,ok){const e=E(id),c=e.c;if(ok){const r=c.termReason;delete c.termReason;terminate(id,r)}else{c.st='موثق';delete c.termReason;log(e.name+' رفض إنهاء العقد، والعقد باقي');track()}}
function requestProf(L){L.forEach(x=>{const e=E(x.id);S.profReqs.unshift({id:ref('OC'),eid:x.id,from:e.prof,np:x.np,st:'بانتظار موافقة الموظف',d:S.day});log('أرسلت طلب تغيير مهنة '+e.name+' إلى '+x.np)});save()}
function respondProf(rid,ok){const r=S.profReqs.find(x=>x.id===rid);if(!r||r.st!=='بانتظار موافقة الموظف')return;r.st=ok?'مقبول':'مرفوض';if(ok)changeProf(r.eid,r.np);else{log(E(r.eid).name+' رفض تغيير المهنة');save()}}
function rejectTransfer(t){t.st='مرفوض من الموظف';log(cand(t.cid).name+' رفض عرض النقل');save()}
function makeReg(d){S.reg={type:'نموذجية',st:'معتمدة',d:S.day,payday:d.payday,cal:d.cal,cname:d.cname||'',rest:d.rest||''};log('أنشأت لائحة تنظيم العمل النموذجية، وانعتمدت تلقائياً');save()}
function issueEmpCert(eid,d){const c={id:ref('SC'),eid,type:d.type,entity:d.entity||'',kind:d.kind||'',d:S.day};S.empCerts.unshift(c);log(E(eid).name+' أصدر '+(d.type==='salary'?'شهادة التعريف بالراتب':'شهادة الخدمة')+' من قوى أفراد');save();return c}
function pay(pid){const p=S.pays.find(x=>x.id===pid);if(!p||p.st==='مدفوع')return;p.st='مدفوع';p.paid=S.day;const f=p.eff||{};log('تم السداد: '+p.svc);
 if(f.k==='wp')applyPermits(f.ids,f.mo);
 if(f.k==='viol'){const v=S.viols.find(x=>x.id===f.id);if(v)v.st='مدفوعة'}
 if(f.k==='user'){const u=S.users.find(x=>x.id===f.id);if(u){u.st='نشط';u.exp=addMonths(S.day,12)}}
 if(f.k==='renew'){const u=S.users.find(x=>x.id===f.id);if(u){u.exp=addMonths(Math.max(u.exp??S.day,S.day),12);u.st='نشط';log('تجدد اشتراك '+u.name+' لين '+fmt(u.exp))}}
 if(f.k==='tr'){const t=S.transfers.find(x=>x.id===f.id);if(t&&t.st==='بانتظار السداد')trNext(t)}
 save()}
function advance(n){for(let i=0;i<n;i++){S.day++;
 S.emps.forEach(e=>{if(e.left)return;const c=e.c;
  if(c.st==='بانتظار موافقة الموظف'&&S.day-c.sent>=10){c.st='ملغى (لم يتم الرد)';log('انلغى عقد '+e.name+' تلقائياً لأنه ما رد خلال 10 أيام')}
  if(c.st==='بانتظار موافقة الموظف على التحديث'&&S.day-c.updSent>=10){c.st='موثق';delete c.upd;log('انلغى طلب تحديث عقد '+e.name+' لأنه ما رد خلال 10 أيام')}
  if(!e.saudi&&e.wp==null&&e.entry!=null&&S.day-e.entry===91)log('تنبيه: '+e.name+' تجاوز مهلة 90 يوم بدون رخصة عمل')});
 S.transfers.forEach(t=>{if(t.st==='عند وزارة الداخلية'&&S.day-t.moh>=14)trDone(t)});
 S.users.forEach(u=>{if(u.exp!=null&&u.exp<S.day&&u.st==='نشط'){u.st='منتهي الاشتراك';log('انتهى اشتراك '+u.name+' في قوى')}});
 const m=M();if(m.ci===0){if(S.redSince==null)S.redSince=S.day}else S.redSince=null}
 log('قدّمت الوقت '+n+' يوم');save()}
const TASKS=[
 {t:'وثّق عقد سلمان الغامدي، موظف سعودي جديد',h:'الخدمات ← إدارة عقود العمل ← إنشاء عقد جديد. هويته 1000000203 وميلاده 1998/07/02. بعد الإرسال ادخل حسابه في قوى أفراد من التلميحات، ووافق على العقد.',go:'#svc/contracts',ok:()=>E('1000000203').c.st==='موثق'},
 {t:'تابع عقد ريم العتيبي قبل ما ينلغي',h:'عقدها بانتظار موافقتها من 8 أيام، وينلغي بعد 10. ادخل حسابها في قوى أفراد ووافق. وإذا انلغى، أعد إرساله من جميع العقود.',go:'#svc/contracts',ok:()=>E('1000000204').c.st==='موثق'},
 {t:'أصدر رخصة عمل لليو يانغ قبل ما تخلص مهلة الـ90 يوم',h:'وصل قبل 70 يوم. الخدمات ← رخص العمل ← إصدار أو تجديد رخص العمل، وبعدها ادفع برقم سداد.',go:'#svc/permits',ok:()=>E('2000000111').wp!=null&&!S.viols.some(v=>v.key==='lateWP2000000111')},
 {t:'جدّد رخصة راجيش كومار المنتهية',h:'رخصته منتهية من 5 أيام، وهذا يوقف التأشيرات والنقل وتغيير المهن.',go:'#svc/permits',ok:()=>['ok','soon'].includes(wpS(E('2000000103')).k)},
 {t:'جدّد رخصة تشانغ وي سنة كاملة قبل ما تنتهي',h:'تنتهي بعد 10 أيام. اختر 12 شهراً، وادفع قبل تاريخ الانتهاء.',go:'#svc/permits',ok:()=>(E('2000000102').wpLog||[]).some(x=>x.mo===12&&x.was!=null&&x.d<=x.was)},
 {t:'عيّن جوزيف سانتوس وعبدالكريم حسين على مواقعهم',h:'الخدمات ← إدارة مواقع المنشأة ← قائمة الإجراءات جنب الموقع ← تعيين موظف (موظفين).',go:'#svc/locs',ok:()=>!!E('2000000106').loc&&!!E('2000000107').loc},
 {t:'وثّق عقد ليو يانغ',h:'إقامته 2000000111 وميلاده 1996/07/19. عقد غير السعودي لازم يكون محدد المدة (المادة 37). وبعدها وافق من حسابه في قوى أفراد.',go:'#svc/contracts',ok:()=>E('2000000111').c.st==='موثق'},
 {t:'صحّح مهنة أحمد السيد عبدالرحمن',h:'مهنته «مهندس» عامة. إدارة المهن ← طلبات تصحيح المهن. الخدمة تحتاج كل العقود موثقة وكل الرخص سارية.',go:'#svc/prof',ok:()=>E('2000000105').profOk},
 {t:'وصّل المنشأة للنطاق الأخضر المتوسط',h:'نطاقات يحسب السعوديين اللي عقودهم موثقة بس. وثّق عقود السعوديين.',go:'#home',ok:()=>M().ci>=2},
 {t:'أصدر تأشيرتين عمل دائمة لفني لحام من الهند',h:'الخدمات ← تأشيرات العمل الفوري. لازم كل شروط الخدمة تتحقق أول.',go:'#svc/visas',ok:()=>S.visas.some(v=>v.st==='صادرة'&&v.prof==='فني لحام'&&v.nat==='الهند'&&v.n>=2)},
 {t:'انقل ديفيد ماثيو لمنشأتك',h:'نقل الخدمات ← نقل موظف ← موظف من منشأة أخرى. إقامته 2000000301 وميلاده 1991/04/12. بعدها وافق من حسابه في قوى أفراد، وحاكِ موافقة صاحب عمله، وادفع، وقدّم الوقت 14 يوم.',go:'#svc/transfer',ok:()=>S.transfers.some(t=>t.cid==='2000000301'&&t.st==='مكتمل')},
 {t:'أنشئ لائحة تنظيم العمل، وبعدها اعترض على المخالفة',h:'معلومات المنشأة ← لوائح تنظيم العمل. وبعدها مخالفات المنشأة ← الاعتراض على المخالفة خلال 60 يوم.',go:'#svc/reg',ok:()=>!!S.reg&&S.viols.some(v=>v.key==='noReg'&&v.st==='اعتراض مقبول')},
 {t:'أصدر شهادة التوطين',h:'الخدمات ← الشهادات ← إصدار الشهادة.',go:'#svc/certs',ok:()=>S.certs.some(c=>c.type==='sa'&&c.exp>=S.day)},
 {t:'خلّ المنشأة ممتثلة في مؤشر الامتثال الرئيسي',h:'أخضر متوسط، و80% رخص سارية، وما فيه ملاحظات في حماية الأجور، وكل العقود موثقة.',go:'#ind',ok:()=>M().compliant},
 {t:'أضف سارة الزهراني مفوضة بصلاحية العقود ورخص العمل بس',h:'الدفع والمستخدمين ← إدارة الاشتراك ← إضافة مستخدم جديد. هويتها 1000000950. وبعدها ادفع.',go:'#svc/users',ok:()=>S.users.some(u=>u.id==='1000000950'&&u.st==='نشط'&&u.perms.length===2&&u.perms.includes('العقود')&&u.perms.includes('رخص العمل'))},
 {t:'غيّر مهنة رامي يوسف إلى مشرف موقع، وخلّه يوافق',h:'إدارة المهن ← تغيير المهنة. الطلب يروح له في قوى أفراد ويوافق عليه. الخدمة تحتاج كل العقود موثقة وكل الرخص سارية.',go:'#svc/prof',ok:()=>E('2000000112').prof==='مشرف موقع'},
 {t:'أصدر شهادة تعريف بالراتب لخالد الدوسري',h:'ادخل حسابه في قوى أفراد من التلميحات ← الشهادات ← شهادة التعريف بالراتب.',go:'#home',ok:()=>S.empCerts.some(c=>c.eid==='1000000201'&&c.type==='salary')},
 {t:'جدّد اشتراكك في قوى قبل ما ينتهي',h:'الدفع والمستخدمين ← إدارة الاشتراك ← قائمة الإجراءات جنبك ← تجديد الاشتراك.',go:'#svc/users',ok:()=>(S.users.find(u=>u.self)||{}).exp>200}];

const IP={home:'M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',grid:'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',users:'M16 20v-1.5a3.5 3.5 0 0 0-3.5-3.5h-5A3.5 3.5 0 0 0 4 18.5V20M10 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM20 20v-1.5a3.5 3.5 0 0 0-2.5-3.35M15.5 4.2a3.5 3.5 0 0 1 0 6.6',gauge:'M4.5 18a8.5 8.5 0 1 1 15 0M12 14l3.5-4.5',building:'M4 21V5a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v16M15 9h4a1 1 0 0 1 1 1v11M8 8h3M8 12h3M8 16h3M3 21h18',card:'M3 6h18v12H3zM3 10h18M7 15h4',bell:'M6 9a6 6 0 1 1 12 0c0 6 2 7 2 7H4s2-1 2-7M10 20a2 2 0 0 0 4 0',menu:'M4 6h16M4 12h16M4 18h16',doc:'M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6',swap:'M7 7h13l-4-4M17 17H4l4 4',bag:'M4 8h16v12H4zM9 8V5h6v3',id:'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0',cert:'M6 3h12v14l-6-3-6 3z',pin:'M12 21s-7-6-7-11a7 7 0 1 1 14 0c0 5-7 11-7 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',plane:'M3 11l18-8-8 18-2-8z',scale:'M12 3v18M5 7h14M5 7l-3 7h6zM19 7l-3 7h6z',chart:'M4 20V10M10 20V4M16 20v-7M22 20H2',key:'M15 7a4 4 0 1 1-3.5 6L4 20.5V17h3v-3h3l1.5-1.5A4 4 0 0 1 15 7z',wallet:'M3 7h18v12H3zM16 13h2M3 7l12-4v4',search:'M11 18a7 7 0 1 1 0-14 7 7 0 0 1 0 14zM20 20l-4-4',alert:'M12 3l10 18H2zM12 10v5M12 18v.5'};
const ic=n=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${IP[n]||IP.doc}"/></svg>`;
const CH={'موثق':'g','سارية':'g','صادرة':'g','نشط':'g','مدفوع':'g','مكتمل':'g','معتمدة':'g','اعتراض مقبول':'g','مدفوعة':'g','مقبول':'g','قائمة':'r','لا يوجد':'r','ملغى (لم يتم الرد)':'r','مرفوض من الموظف':'r','مرفوض':'r','اعتراض مرفوض':'r','منتهي الاشتراك':'r','ملغاة':'n','منتهي':'n','ملغى':'n'};
const chip=st=>`<span class="chip ${CH[st]||'a'}">${esc(st)}</span>`;
const wchip=w=>w.k==='na'?'':`<span class="chip ${{ok:'g',soon:'a',exp:'r',late:'r',grace:'a'}[w.k]}">${{ok:'سارية',soon:'تنتهي قريب',exp:'منتهية',late:'بدون رخصة ومتأخر',grace:'بدون رخصة'}[w.k]}</span>`;
const dl=rows=>'<dl class="dl">'+rows.map(r=>`<div><dt>${r[0]}</dt><dd>${esc(r[1])}</dd></div>`).join('')+'</dl>';
const condList=rows=>'<ul class="conds">'+rows.map(r=>`<li class="${r[1]?'ok':'no'}"><span class="ci">${r[1]?'✓':'✗'}</span><span><b>${r[0]}</b>${r[2]?`<small>${esc(r[2])}</small>`:''}${!r[1]&&r[3]?` <a class="fx" href="${r[3]}">أصلحها</a>`:''}</span></li>`).join('')+'</ul>';
const condHead=(t,rows)=>{const ok=rows.every(r=>r[1]);return `<h2 class="sh">${t} ${ok?'<span class="okm">متحققة</span>':'<span class="erm">ناقصة</span>'}</h2>${condList(rows)}`};
const needs=e=>e.c.st!=='موثق'||['exp','late','soon','grace'].includes(wpS(e).k)||!e.loc||!e.profOk;
const me=()=>S.users.find(u=>S.auth&&u.id===S.auth.uid)||S.users.find(u=>u.self);
const selfExpired=()=>{const u=me();return !!u&&u.st==='منتهي الاشتراك'};
let CF='all',PT='change',RM=0,NAVOPEN=false,TROPEN=false,NF=null,ST=false;
const route=()=>(location.hash||'#login').slice(1)||'login';
const crumbs=L=>`<nav class="crumbs" aria-label="مسار الصفحة">${L.map(x=>x[0]?`<a href="${x[0]}">${x[1]}</a>`:`<span>${x[1]}</span>`).join(' ‹ ')}</nav>`;
const menu=(id,items)=>items.length?`<div class="mw"><button class="dots" data-menu="${id}" aria-label="الإجراءات" aria-haspopup="true">⋮</button><div class="menu" id="m-${id}">${items.map(x=>`<button data-a="${x[0]}" data-x="${esc(x[1])}">${x[2]}</button>`).join('')}</div></div>`:'';
const tile=(l,v,s,c)=>`<div class="tile ${c||''}"><small>${l}</small><b>${v}</b>${s?`<em>${s}</em>`:''}</div>`;
const BANKS={'10':'البنك الأهلي السعودي','20':'بنك الرياض','30':'البنك العربي الوطني','45':'البنك السعودي الأول','55':'البنك السعودي الفرنسي','60':'بنك الجزيرة','65':'البنك السعودي للاستثمار','80':'مصرف الراجحي','05':'مصرف الإنماء','15':'بنك البلاد'};
const bankOf=ib=>BANKS[(ib||'').slice(4,6)]||'غير معروف (آيبان تدريبي)';
const TAPE='<div class="tape">'+(window.LN_TAPE||'بيئة تدريب ببيانات وهمية. غير تابعة لقوى ولا لأي جهة حكومية، ولا تدخل فيها أي بيانات حقيقية.')+'</div>';
const CAT=[['توظيف الموظفين',[['contracts','إدارة عقود العمل','إنشاء العقود وتحديثها وإنهاؤها وتصديرها','doc'],['permits','رخص العمل','إصدار وتجديد رخص العمل لغير السعوديين','key'],['transfer','نقل الخدمات','نقل موظف من منشأة أخرى أو بين منشآتك','swap'],['visas','تأشيرات العمل الفوري','إصدار تأشيرات العمل الدائم','plane']]],
 ['إدارة الموظفين الحاليين',[['prof','إدارة المهن','تغيير مهن الموظفين وتصحيحها','id'],['x','اعتماد صرف الغرامات'],['x','إدارة التدريب']]],
 ['إدارة المنشأة',[['locs','إدارة مواقع المنشأة','إضافة المواقع وتعيين الموظفين عليها','pin'],['certs','الشهادات','التوطين وحماية الأجور والمديونيات','cert'],['reg','لوائح تنظيم العمل','إنشاء اللائحة النموذجية','scale'],['viol','مخالفات المنشأة','الاعتراض على المخالفات ودفعها','alert'],['x','توطين عقود التشغيل والصيانة']]],
 ['أداء المنشأة',[['ind','المؤشرات','مؤشر الامتثال الرئيسي','gauge'],['report','تقرير أداء المنشأة الشهري','بيانات المنشأة لكل شهر','chart']]],
 ['حساب قوى أعمال',[['users','الاشتراكات وإدارة الصلاحيات','المفوضين وصلاحياتهم واشتراكاتهم','users'],['pays','المدفوعات','الفواتير وسجل معاملات الدفع','wallet']]]];
const SVCI={};CAT.forEach(g=>g[1].forEach(s=>{if(s[0]!=='x')SVCI[s[0]]=s}));
function badge(k,m){let n=0;if(k==='contracts')n=m.a.filter(e=>e.c.st!=='موثق').length;if(k==='permits')n=m.ex.filter(e=>wpS(e).k!=='ok').length;if(k==='pays')n=S.pays.filter(p=>p.st==='قيد السداد').length;if(k==='viol')n=S.viols.filter(v=>v.st==='قائمة').length;if(k==='transfer')n=S.transfers.filter(t=>!['مكتمل','ملغى','مرفوض من الموظف'].includes(t.st)).length;if(k==='locs')n=m.unassigned.length;if(k==='prof')n=m.badProf.length;if(k==='users')n=S.users.filter(u=>u.exp!=null&&u.exp-S.day<=30).length;return n?`<span class="bdg">${n}</span>`:''}
const svCard=(k,m)=>{const s=SVCI[k];return `<a class="sv" href="${k==='ind'?'#ind':'#svc/'+k}" data-n="${s[1]}"><span class="si">${ic(s[3])}</span><span><b>${s[1]}</b><small>${s[2]}</small></span>${badge(k,m||M())}</a>`};
const FACTS={contracts:['العقد يتوثق في قوى أول، وبعدها يتحدث تلقائياً في التأمينات.','الطلب ينلغي تلقائياً إذا الموظف ما رد خلال 10 أيام، وتقدر تعيد إرسال الملغاة بشكل جماعي.','تقدر تسحب العقد وتعدله إذا حالته «بانتظار موافقة الموظف».','عقد الموظف في فترة التجربة يتوثق من تاريخ المباشرة.'],
 permits:['الرخصة تطلع خلال أول 90 يوم من دخول الموظف المملكة.','مدة الرخصة 3 أو 6 أو 9 أو 12 شهر.','الرسوم: 100 ريال سنوياً، والمقابل المالي 700 ريال شهرياً للوافد اللي ما يزيد على عدد السعوديين، و800 للزايدين.','ما تقدر تصدر أو تجدد إذا المنشأة في الأحمر 4 أسابيع متصلة.','حالة الرخصة تتحدث خلال ساعة إلى 3 ساعات بعد الدفع.'],
 visas:['رسم التأشيرة الدائمة الواحدة 2,000 ريال، وينخصم تلقائياً من رصيد المنشأة في وزارة الداخلية.','إذا ألغيت التأشيرة، الرسوم ترجع لحساب المنشأة البنكي، ورصيد الاستقطاب يتحدث حسب نسبة التوطين.','الإصدار إلكتروني، وباقي الإجراءات تكمل يدوياً عند وزارة الداخلية.','التأشيرة المؤقتة وتأشيرات الحج والعمرة لها إجراءات خاصة، وما هي في المحاكي.'],
 transfer:['فيه ثلاث أنواع نقل، والمدة تعتمد على رد الأطراف أو فترة إشعار الموظف.','الخطوة الأخيرة عند وزارة الداخلية تاخذ لين 14 يوم.','إذا رخصة الموظف انتهت وما جددها صاحب عمله، تقدر تنقله نقل مباشر.','ما يصير النقل إذا المنشأتين نشاطهم صناعي.'],
 prof:['التصحيح مجاني ولمهن محددة، والتغيير ممكن يكون له رسوم.','المهنة الجديدة ما تكون مقصورة على السعوديين.','المهن الهندسية تحتاج اعتماد مهني من الهيئة السعودية للمهندسين.','المهنة في التأشيرة ما تتغير بعد إصدارها.'],
 locs:['تضيف الموقع من رخص بلدي، أو يدوياً.','تعيين الموظفين على مواقعهم شرط للتأشيرات ولخدمة المخالفات.'],
 certs:['تشمل شهادات التوطين، وحماية الأجور، والمديونيات.','شهادة التوطين تحتاج نطاق أخضر منخفض فأعلى، وصلاحيتها في المحاكي 3 أشهر.','شهادة حماية الأجور تحتاج التزام 50% أو أكثر خلال آخر 12 شهر.'],
 reg:['النموذجية للمنشآت اللي فيها 49 موظف أو أقل، وتنعتمد تلقائياً.','المخصصة للي فيها 50 فأكثر، عن طريق مكتب محاماة.','اللائحة ما تتعدل بعد اعتمادها: تنشئ وحدة جديدة، والقديمة تنلغي تلقائياً.'],
 viol:['تقدر تعترض خلال 60 يوم من صدور المخالفة.','أشهرها: حماية الأجور، والتوطين، وعدم وجود لائحة تنظيم عمل.','شرط الخدمة: العقود موثقة، والموظفين معيّنين على مواقعهم.'],
 users:['الاشتراك سنوي لكل مستخدم، مو لكل منشأة، وما ينتقل لغيره.','الصلاحيات يحددها مدير المجموعة، أو مفوض عنده صلاحية إدارة المستخدمين.','المفوض ما يقدر يعدل صلاحياته هو.'],
 pays:['تدفع ببطاقة مدى أو فيزا أو ماستركارد أو أمريكان إكسبريس، أو برقم سداد.','تقدر تغيّر طريقة الدفع إذا ما دفعت رقم السداد للحين.'],
 ind:['ممتثلة يعني: أخضر متوسط، و80% من رخص العمل سارية، وما فيه ملاحظات في حماية الأجور، وكل العقود موثقة.'],
 report:['يعرض بيانات المنشأة لكل شهر، وتقدر تحمّله PDF.']};
const GUIDE={contracts:[{t:'إنشاء عقد العمل',s:['الخدمات ← إدارة عقود العمل ← إنشاء عقد جديد','اختر نوع العقد، وطريقة الإدخال (نموذج خطوة بخطوة أو رفع ملف)، وطريقة الإنشاء (مخصص أو نموذج مسبق)','الطرف الأول: العنوان الوطني للمنشأة، وهاتفها، وجوال الممثل، والبريد','الطرف الثاني: الهوية أو الإقامة وتاريخ الميلاد، ثم «ابحث عن موظف»، وبعدها عنوانه المختصر ومؤهله وتخصصه وجواله وبريده','فترة العقد: نوعه ومدته وتاريخ المباشرة وخيار التجديد','المهنة والمسمى بالعربي والإنجليزي، ثم «تأكيد» عشان يتأكد إن المسمى ما يتعارض مع المهنة','موقع العمل: النطاق والمقر ومكان الإبرام ونوع الدوام','فترة التجربة بالأيام (اختياري)','ساعات العمل والراحة الأسبوعية، ثم الإجازة السنوية','الأجر والمزايا وتاريخ الاستحقاق الشهري، ثم الآيبان','شروط إضافية (اختياري)، ثم «إنشاء العقد وإرساله»']},
  {t:'تحديث عقد العمل',s:['إدارة عقود العمل ← ⋮ في الإجراءات ← تحديث','«بدء التحديث» واختر سبب التحديث','حدّث اللي تبيه: تاريخ البدء، بيانات الموظف، الأجر، المهنة، البنود','«الذهاب إلى الملخص» ثم «تحديث العقد»، ويروح للموظف يراجعه']},
  {t:'إنهاء عقد العمل',s:['جميع العقود ← ⋮ ← عرض التفاصيل ← إنهاء العقد','اختر الموظف وسبب الإنهاء','«الذهاب إلى الملخص»، ووافق على الشروط والإقرار','«تقديم طلب إنهاء عقد»']},
  {t:'إعادة إرسال العقود الملغاة',s:['جميع العقود ← قائمة حالة العقد ← «ملغى (لم يتم الرد)»','⋮ ← «إعادة إرسال العقود الملغاة تلقائياً بشكل جماعي»','«الذهاب إلى الملخص» ثم «إعادة إرسال العقود»']},
  {t:'تصدير العقود',s:['جميع العقود ← تصدير ← تصدير إلى ملفات اكسل']}],
 permits:[{t:'إصدار وتجديد رخص العمل',s:['الخدمات ← رخص العمل ← إصدار أو تجديد رخص العمل','اختر الموظف أو الموظفين','اختر فترة الصلاحية','«الخطوة التالية» تحسب الرسوم، وراجع تفاصيلها','قدّم الطلب، واختر وسيلة الدفع']}],
 visas:[{t:'إصدار تأشيرة عمل دائمة',s:['الخدمات ← تأشيرات العمل الفوري ← إصدار تأشيرة عمل دائمة','اقرأ تعليمات الخدمة وابدأ بإنشاء التأشيرات','أدخل تفاصيل التأشيرات','الملخص: راجع إجمالي رسوم وزارة الداخلية وأرسل الطلب، والمبلغ ينخصم تلقائياً','تصدر التأشيرات']}],
 transfer:[{t:'نقل موظف من منشأة أخرى',s:['الخدمات ← نقل الخدمات ← نقل موظف','اختر «موظف من منشأة أخرى»، والمنشأة اللي بينتقل لها','أدخل رقم الإقامة وتاريخ الميلاد بالميلادي، ثم «البحث عن موظف»','«إضافة موظف لطلب النقل» ثم «الخطوة التالية»','«انتقل إلى الملخص»: تشوف إجمالي رسوم النقل ورصيد الاستقطاب المسموح','«تقديم طلب النقل»']},{t:'نقل موظف بين منشآتك',s:['نقل الخدمات ← نقل موظف ← «موظف من مجموعة المنشآت»','«اختر منشأة أخرى» وحدد المنشأة','اختر الموظفين','الملخص: وافق على الشروط، ثم «تقديم طلب النقل»']}],
 prof:[{t:'تغيير مهنة الموظف',s:['الخدمات ← إدارة المهن ← تغيير المهنة ← ابدأ العملية','حدد الموظف','«اختر مهنة صحيحة» من قائمة المهن، ثم «تأكيد»','«الانتقال إلى الملخص»، ووافق على «أقرأ وأوافق على ما يلي»','«تقديم الطلب»، ثم «العودة إلى إدارة المهن»']},{t:'تصحيح مهنة الموظف',s:['إدارة المهن ← طلبات تصحيح المهن','«تصحيح المهن» جنب اسم الموظف','«اختر مهنة صحيحة» ثم «تأكيد»','وافق على الشروط، ثم «تقديم الطلب»']}],
 locs:[{t:'إضافة موقع يدوياً',s:['الخدمات ← إدارة مواقع المنشأة ← إضافة موقع جديد','اقرأ التعليمات ثم «بدء الخدمة»','اختر «أضف الموقع بشكل يدوي»','حدد النشاط الرئيسي والأنشطة الثانوية','أدخل اسم ووصف الموقع، والعنوان المختصر أو حدده من الخريطة','الملخص ← أكّد الإضافة ← رمز التحقق','بعدها تقدر تعيّنه فرع رئيسي من قائمة الإجراءات']},{t:'تعيين الموظفين للموقع',s:['قائمة الإجراءات جنب الموقع ← تعيين موظف (موظفين)','اقرأ التعليمات ثم «بدء الخدمة»','اختر الموظفين ثم «تعيين موظف (موظفين)»']},{t:'تحديث الموقع',s:['قائمة الإجراءات ← تحديث الموقع ← بدء الخدمة','«تحديث النشاط» واختر النشاط الجديد والأنشطة الفرعية','عدّل العنوان إن رغبت، ثم أكّد التحديث برمز التحقق']},{t:'إلغاء التنشيط وإعادته',s:['قائمة الإجراءات ← إلغاء التنشيط ← إلغاء تنشيط الموقع','للإعادة: قائمة الإجراءات ← إعادة تنشيط ← بدء الخدمة، وعدّل الأنشطة والعنوان إن رغبت، ثم رمز التحقق']}],
 certs:[{t:'إصدار شهادة',s:['الخدمات ← الشهادات','«إصدار الشهادة» ثم أكّد الإصدار','«عرض التفاصيل» ثم «تنزيل الشهادة»','«إغلاق»']}],
 reg:[{t:'إنشاء لائحة تنظيم عمل نموذجية',s:['معلومات المنشأة ← لوائح تنظيم العمل','«النموذج الموحد للائحة تنظيم العمل»','راجع تفاصيل اللائحة وعدّل حسب منشأتك','أدخل تاريخ دفع الأجر ونوع التقويم','أدخل بيانات مسؤول التواصل','راجع وأرسل الطلب']}],
 viol:[{t:'الاعتراض أو الدفع',s:['معلومات المنشأة ← مخالفات المنشأة','⋮ جنب المخالفة ← الاعتراض عليها خلال 60 يوم، أو دفع رسومها','الشرح الرسمي لهذي الخدمة ما فيه خطوات مصورة']}],
 users:[{t:'إضافة مفوض جديد',s:['الدفع والمستخدمين ← إدارة الاشتراك ← إضافة مستخدم جديد','«ابدأ العملية»','أدخل رقم هوية المستخدم ثم «تحميل بيانات المستخدم»، وأكّد إضافته كمفوض','اختر المنشأة ونوع الصلاحيات، وحدد الصلاحيات','الملخص ← «الذهاب لخطوة الدفع»']},{t:'تجديد اشتراك منتهي',s:['الدفع والمستخدمين ← إدارة الاشتراك','قائمة الإجراءات جنب المستخدم ← تجديد الاشتراك','«الاستمرار للاشتراك» ← «أكمل العملية» ← «الذهاب لخطوة الدفع»']}],
 pays:[{t:'سجل معاملات الدفع',s:['الدفع والمستخدمين ← الذهاب إلى سجل معاملات الدفع','«تنزيل بصيغة» أو «مشاركة عبر البريد الإلكتروني»']}],
 ind:[{t:'مؤشر الامتثال الرئيسي',s:['المؤشرات من القائمة الجانبية','«عرض التفاصيل» عشان تشوف تفاصيل الامتثال']}],
 report:[{t:'التقرير الشهري',s:['الخدمات ← تقرير أداء المنشأة الشهري','اختر الشهر','استعرض التقرير أو حمّله PDF']}],
 emps:[{t:'تفاصيل الموظفين',s:['الموظفين ← الإجراءات ← عرض الملف الشخصي','من الملف: «تجديد تصريح العمل» أو «تغيير المهنة»','ومن الإجراءات بعد: «الذهاب إلى رخص العمل» أو «الذهاب إلى إدارة العقود»']}],
 i_contracts:[{t:'قبول العقد أو رفضه',s:['عندك 10 أيام ترد على العقد','«الانتقال إلى العقود الوظيفية» ← «استعراض العقد الوظيفي»','راجع الملخص: المسمى، والراتب الأساسي، ونوع العقد','قبول، أو طلب تعديل، أو رفض']},{t:'تحديث العقد',s:['«الانتقال إلى العقود الوظيفية»','راجع العقد كامل','قبول أو رفض، ثم «الموافقة والاستمرار»']},{t:'الموافقة على إنهاء العقد',s:['«الانتقال إلى العقود الوظيفية»','راجع العقد ومدته','«الموافقة على إنهاء العلاقة التعاقدية» أو الرفض، ثم «الموافقة والاستمرار»']}],
 i_certs:[{t:'شهادة التعريف بالراتب',s:['الخدمات ← شهادة التعريف بالراتب ← إصدار شهادة','اختر العقد، ثم الجهة الطالبة للشهادة، ثم نوع الشهادة','«إصدار شهادة» ← «انتقل إلى تفاصيل الشهادة»']},{t:'شهادة الخدمة',s:['الخدمات ← شهادة الخدمة ← إصدار شهادة','اختر الوظيفة، ثم نوع الشهادة','راجع الملخص ← «إصدار شهادة» ← طباعة أو تنزيل']}]};
function aboutBox(k){const f=FACTS[k],g=GUIDE[k];if(!f&&!g)return '';return `<details class="about"><summary>عن الخدمة، وخطواتها في الشرح الرسمي</summary><div class="ab2">${f?`<div><h3>من الدليل الرسمي</h3><ul>${f.map(x=>`<li>${x}</li>`).join('')}</ul></div>`:''}${g?`<div><h3>الخطوات في الشرح</h3>${g.map(fl=>`<div class="flow"><b>${fl.t}</b><ol>${fl.s.map(s=>`<li>${s}</li>`).join('')}</ol></div>`).join('')}</div>`:''}</div></details>`}
const svcHead=(k,t,desc,act,cr)=>crumbs(cr||[['#services','الخدمات'],[null,t]])+`<div class="ph"><div><h1>${t}</h1><p class="sub">${desc}</p></div>${act?`<div class="pa">${act}</div>`:''}</div>`+aboutBox(k);
function alertList(m){const L=[];
 m.a.forEach(e=>{const s=e.c.st,w=wpS(e);
  if(s==='بانتظار موافقة الموظف')L.push(['amber',`عقد ${e.name} بانتظار موافقته، وينلغي بعد ${Math.max(0,10-(S.day-e.c.sent))} يوم`,'#svc/contracts']);
  if(s==='بانتظار موافقة الموظف على التحديث')L.push(['amber',`تحديث عقد ${e.name} بانتظار موافقته`,'#svc/contracts']);
  if(s==='بانتظار موافقة الموظف على الإنهاء')L.push(['amber',`طلب إنهاء عقد ${e.name} بانتظار موافقته`,'#svc/contracts']);
  if(s==='ملغى (لم يتم الرد)')L.push(['red',`عقد ${e.name} انلغى لأنه ما رد. أعد إرساله`,'#svc/contracts']);
  if(s==='لا يوجد'||s==='مرفوض من الموظف')L.push(['amber',`${e.name} ما عنده عقد موثق`,'#svc/contracts']);
  if(s==='طلب تعديل من الموظف')L.push(['amber',`${e.name} طلب تعديل على عقده`,'#svc/contracts']);
  if(w.k==='exp'||w.k==='late')L.push(['red',`رخصة ${e.name}: ${w.l}`,'#svc/permits']);
  if(w.k==='soon'||w.k==='grace')L.push(['amber',`رخصة ${e.name}: ${w.l}`,'#svc/permits']);
  if(!e.loc)L.push(['amber',`${e.name} بدون موقع`,'#svc/locs']);
  if(!e.profOk)L.push(['amber',`مهنة ${e.name} ما تطابق التصنيف`,'#svc/prof'])});
 S.viols.filter(v=>v.st==='قائمة').forEach(v=>L.push(['red',`مخالفة: ${v.t}. باقي ${Math.max(0,v.day+60-S.day)} يوم للاعتراض`,'#svc/viol']));
 S.pays.filter(p=>p.st==='قيد السداد').forEach(p=>L.push(['amber',`فاتورة بانتظار السداد: ${p.svc}`,'#svc/pays']));
 S.transfers.filter(t=>!['مكتمل','ملغى','مرفوض من الموظف'].includes(t.st)).forEach(t=>L.push(['amber',`نقل ${cand(t.cid).name}: ${t.st}`,'#svc/transfer']));
 S.profReqs.filter(r=>r.st==='بانتظار موافقة الموظف').forEach(r=>L.push(['amber',`تغيير مهنة ${E(r.eid).name} بانتظار موافقته`,'#svc/prof']));
 const u=me();if(u&&u.exp!=null){const left=u.exp-S.day;if(left<0)L.push(['red','اشتراكك في قوى منتهي. جدّده','#svc/users']);else if(left<=30)L.push(['amber',`اشتراكك في قوى ينتهي بعد ${left} يوم`,'#svc/users'])}
 return L}
const alerts=m=>{const L=alertList(m);return L.length?`<ul class="al">${L.map(a=>`<li class="${a[0]}"><a href="${a[2]}">${esc(a[1])}</a></li>`).join('')}</ul>`:'<p class="empty">ما فيه شي معلّق.</p>'};
function subWarn(){if(S.auth.acct!=='biz')return '';const u=me();if(!u||u.exp==null)return '';const left=u.exp-S.day;
 if(left<0)return `<div class="banner bad">اشتراكك في قوى منتهي، وأغلب الخدمات موقوفة لين تجدده. <a href="#svc/users">جدّد الاشتراك</a></div>`;
 return left<=30?`<div class="banner">اشتراكك في قوى ينتهي بعد ${left} يوم. <a href="#svc/users">جدّد الاشتراك</a></div>`:''}
const BNAV=[['home','لوحة المعلومات','home'],['services','الخدمات','grid'],['emps','الموظفين','users'],['ind','المؤشرات','gauge'],['estinfo','معلومات المنشأة','building'],['payusers','الدفع والمستخدمين','card']];
const INAV=[['i/home','الرئيسية','home'],['i/contracts','العقود الوظيفية','doc'],['i/job','وظيفتي الحالية','bag'],['i/transfer','التنقل الوظيفي','swap'],['i/prof','تغيير المهنة','id'],['i/certs','الشهادات','cert']];
function navKey(){const [r,x]=route().split('/');if(r==='i')return 'i/'+(x==='c'?'contracts':x||'home');
 if(r==='svc')return {users:'payusers',pays:'payusers',reg:'estinfo',viol:'estinfo',ind:'ind'}[x]||'services';
 if(r==='emp')return 'emps';if(r==='wizard')return W&&W.cfg.nav||'services';if(r==='cdet')return 'services';if(r==='notif')return 'home';return r}
function shell(v){const biz=S.auth.acct==='biz',nk=navKey(),u=biz?me():meI(),nm=u?u.name:'',cnt=biz?alertList(M()).length:indPend(meI()).length;
 return `<header class="top"><button class="mb" data-a="nav" aria-label="القائمة">${ic('menu')}</button>
 <a class="brand" href="${biz?'#home':'#i/home'}"><span class="logo">ت</span><span><b>محاكاة قوى</b><small>${biz?'قطاع الأعمال':'الأفراد'}، بيئة تدريب</small></span></a>
 <div class="tr">${biz?`<a class="estc" href="#est" title="تبديل المنشأة"><span class="si" style="width:28px;height:28px">${ic('building')}</span><span><b>${S.est.name}</b><small>${S.est.no}</small></span></a>`:''}
 <a class="bell" href="${biz?'#notif':'#i/home'}" aria-label="الإشعارات">${ic('bell')}${cnt?`<i>${cnt}</i>`:''}</a>
 <span class="who"><span class="av">${esc(nm.replace(/[()]/g,'').trim().slice(0,1))}</span><span class="wn"><b>${esc(nm)}</b><small>${biz?esc(u.role):'قوى أفراد'}</small></span></span>
 <button class="out" data-a="logout">خروج</button></div></header>${TAPE}
 <div class="lay"><nav class="side${NAVOPEN?' open':''}" aria-label="القائمة الرئيسية">${(biz?BNAV:INAV).map(n=>`<a href="#${n[0]}" class="${nk===n[0]?'on':''}">${ic(n[2])}<span>${n[1]}</span></a>`).join('')}<div class="sfoot">${biz?'':'<button class="lnk" data-a="asBiz">رجوع لقوى أعمال</button>'}</div></nav>${NAVOPEN?'<div class="scrim" data-a="nav"></div>':''}
 <main id="mn">${subWarn()}${v}<p class="foot">محاكاة تعليمية ببيانات وهمية. غير تابعة لقوى أو وزارة الموارد البشرية أو أي جهة حكومية. الأرقام المكتوب عندها «تدريبي» مو رسمية.</p></main></div>
 <button class="trb" data-a="tr" aria-expanded="${TROPEN}">تلميحات</button>${vTrain()}`}
function vLogin(){return `<div class="gate"><div class="gcard"><span class="logo big">ت</span><h1>محاكاة منصة قوى</h1><p class="sub">بيئة تدريب على خدمات قوى بنفس خطوات الشرح الرسمي، على منشأة وهمية.</p>
 <div class="gopts"><button data-a="gate" data-x="biz"><b>قوى أعمال</b><small>للمنشآت: العقود ورخص العمل والتأشيرات والنقل والمواقع</small></button><button data-a="gate" data-x="ind"><b>قوى أفراد</b><small>للموظف: قبول العقود والنقل وتغيير المهنة والشهادات</small></button></div>
 <p class="note">الدخول تجريبي: تختار هوية وهمية، وما يطلب منك أي كلمة مرور أو بيانات حقيقية.</p></div></div>`}
function bizIds(){return S.users.filter(u=>u.st!=='بانتظار الدفع').map(u=>({id:u.id,name:u.name,sub:u.role+'، هوية وهمية '+u.id}))}
function indIds(){return active().map(e=>({id:e.id,name:e.name,sub:(e.saudi?'سعودي':e.nat)+'، '+e.prof+(indPend({id:e.id,e}).length?'، عنده طلب بانتظار رده':'')})).concat(CANDS.filter(c=>!E(c.id)).map(c=>({id:c.id,name:c.name,sub:'موظف في '+c.from+(S.transfers.some(t=>t.cid===c.id&&t.st==='بانتظار موافقة الموظف')?'، عنده عرض نقل':'')})))}
function vNafath(){const biz=NF.acct==='biz';
 if(NF.stage==='num')return `<div class="gate"><div class="gcard"><button class="lnk" data-a="nfBack">‹ رجوع</button><h1>تأكيد الدخول</h1><p class="sub">افتح تطبيق نفاذ في جوالك، واختر نفس الرقم اللي يظهر هنا.</p><div class="nfn" aria-label="رقم التحقق">${NF.num}</div>
 <div class="phone"><small>تطبيق نفاذ (محاكاة)</small><p>طلب تسجيل دخول إلى «محاكاة قوى ${biz?'أعمال':'أفراد'}». اختر الرقم المطابق:</p><div class="nums">${NF.ch.map(n=>`<button data-a="nfPick" data-x="${n}">${n}</button>`).join('')}</div></div>
 <p class="note">في الواقع تختار الرقم من تطبيق نفاذ في جوالك، مو من الموقع. هنا محاكاة بس.</p></div></div>`;
 const L=biz?bizIds():indIds();
 return `<div class="gate"><div class="gcard"><a class="lnk" href="#login">‹ رجوع</a><h1>الدخول عبر النفاذ الوطني الموحد</h1><p class="sub">محاكاة: اختر الهوية الوهمية اللي بتدخل فيها على ${biz?'قوى أعمال':'قوى أفراد'}.</p>
 <div class="idl">${L.map(u=>`<label class="idr"><input type="radio" name="nfid" value="${u.id}" data-nf="1"${NF.uid===u.id?' checked':''}><span><b>${u.name}</b><small>${u.sub}</small></span></label>`).join('')}</div><button class="pri wide" data-a="nfGo">تسجيل الدخول</button></div></div>`}
function vEst(){const m=M();return `<div class="gate"><div class="gcard"><h1>اختر المنشأة</h1><p class="sub">المنشآت المرتبطة بحسابك، ${esc(me().name)}.</p>
 <a class="estrow" href="#home"><span class="si">${ic('building')}</span><span><b>${S.est.name}</b><small>رقم المنشأة ${S.est.no}، الرقم الوطني الموحد ${S.est.uni}</small></span><span class="nchip" style="--c:${NITC[m.ci]}">${NIT[m.ci]}</span></a>
 <p class="note">في المحاكي فيه منشأة وحدة. في الواقع تظهر كل المنشآت اللي أنت مفوض عليها.</p><button class="lnk" data-a="logout">تسجيل الخروج</button></div></div>`}
function nitCard(m){const pos=Math.min(m.ratio,50)/50*100;return `<section class="card"><b>نطاقات: ${NIT[m.ci]}</b><span class="sub">، نسبة التوطين ${pct(m.ratio)}</span><div class="nbar">${NITC.map(c=>`<i style="background:${c}"></i>`).join('')}<u style="right:calc(${pos}% - 2px)"></u></div><div class="nlab">${NIT.map(n=>`<span>${n}</span>`).join('')}</div>
 <p class="note">في المحاكي: النسبة = السعوديين بعقود موثقة ÷ (هم + الوافدين)، والحدود 10 و20 و30 و40% قيم تدريبية مبسطة.</p></section>`}
function vHome(){const m=M(),x=S.est,u=me();
 return `<div class="ph"><div><h1>لوحة المعلومات</h1><p class="sub">مرحباً ${esc(u.name)}. هذي حالة المنشأة بتاريخ ${fmt(S.day)}.</p></div><div class="pa"><a class="b" href="#services">${ic('grid')} كل الخدمات</a></div></div>
 <section class="card"><div class="eh"><span class="si">${ic('building')}</span><div><b>${x.name}</b><small>${x.act}</small></div><span class="nchip" style="--c:${NITC[m.ci]}">${NIT[m.ci]}</span></div>${dl([['رقم المنشأة',x.no],['الرقم الوطني الموحد',x.uni],['السجل التجاري',x.cr+'، ساري حتى '+fmt(x.crExp)],['حالة المنشأة',x.st]])}</section>
 <div class="tiles">${tile('الموظفين',m.a.length,m.sa.length+' سعودي، '+m.ex.length+' غير سعودي')}${tile('نسبة التوطين',pct(m.ratio),NIT[m.ci],m.ci<2?'warn':'')}${tile('العقود الموثقة',pct(m.docPct),m.doc+' من '+m.a.length,m.doc<m.a.length?'warn':'')}${tile('رخص العمل السارية',pct(m.validPct),m.bad.length?m.bad.length+' منتهية':'كلها سارية',m.validPct<80?'bad':m.bad.length?'warn':'')}${tile('حماية الأجور',x.wps+'%','نسبة الالتزام')}${tile('رصيد وزارة الداخلية',money(x.moi),'ريال')}</div>
 ${nitCard(m)}<h2 class="sh">تحتاج إجراء</h2>${alerts(m)}
 <h2 class="sh">خدمات سريعة</h2><div class="svs">${['contracts','permits','visas','transfer'].map(k=>svCard(k,m)).join('')}</div>
 <h2 class="sh">آخر العمليات</h2><ul class="lg">${S.log.slice(0,6).map(l=>`<li><time>${fmt(l.d)}</time>${esc(l.t)}</li>`).join('')}</ul>`}
function vServices(){const m=M();return crumbs([[null,'الخدمات']])+`<div class="ph"><div><h1>الخدمات</h1><p class="sub">خدمات قوى أعمال في المحاكي. الرقم الأحمر يعني فيه شي يحتاج إجراء.</p></div></div>
 <div class="srch">${ic('search')}<input type="text" data-q="1" placeholder="ابحث عن خدمة" aria-label="ابحث عن خدمة"></div>`+CAT.map(g=>`<h2 class="cat">${g[0]}</h2><div class="svs">${g[1].map(s=>s[0]==='x'?`<span class="sv off" data-n="${s[1]}"><span class="si">${ic('doc')}</span><span><b>${s[1]}</b><small>غير متاحة في المحاكي</small></span></span>`:svCard(s[0],m)).join('')}</div>`).join('')}
const SVC={};
const CSTS=['all','موثق','بانتظار موافقة الموظف','بانتظار موافقة الموظف على التحديث','بانتظار موافقة الموظف على الإنهاء','طلب تعديل من الموظف','ملغى (لم يتم الرد)','مرفوض من الموظف','لا يوجد','منتهي'];
const cActs=e=>{const s=e.c.st,L=[['cdet',e.id,'عرض التفاصيل']];if(e.left)return L;
 if(s==='موثق')L.push(['upd',e.id,'تحديث']);if(s==='ملغى (لم يتم الرد)')L.push(['resend',e.id,'إعادة إرسال']);if(s==='طلب تعديل من الموظف')L.push(['upd',e.id,'تعديل العقد وإعادة إرساله']);
 if(['لا يوجد','مرفوض من الموظف'].includes(s))L.push(['newContract',e.id,'إنشاء عقد']);if(s==='بانتظار موافقة الموظف')L.push(['withdraw',e.id,'سحب العقد']);return L};
function rowC(e){const c=e.c,s=c.st,pend=/^بانتظار موافقة الموظف/.test(s);
 return `<tr><td><b>${e.name}</b><small>${e.id}</small></td><td>${c.prof||e.prof}</td><td>${c.type||'<span class="sub">لا يوجد</span>'}</td><td>${chip(s)}${s==='بانتظار موافقة الموظف'?`<small>باقي ${Math.max(0,10-(S.day-c.sent))} يوم على الإلغاء التلقائي</small>`:''}${pend?`<button class="lnk sm" data-a="asEmp" data-x="${e.id}">ادخل حسابه في قوى أفراد</button>`:''}</td><td>${menu('c'+e.id,cActs(e))}</td></tr>`}
SVC.contracts=()=>{const L=S.emps.filter(e=>CF==='all'||e.c.st===CF);
 return svcHead('contracts','إدارة عقود العمل','إنشاء عقود العمل وإرسالها للموظفين ومتابعة حالاتها.',`<button class="pri" data-a="newContract">إنشاء عقد جديد</button><div class="mw"><button data-menu="exp" aria-haspopup="true">تصدير</button><div class="menu" id="m-exp"><button data-a="exportC">تصدير إلى ملفات اكسل</button></div></div>`)+
 `<div class="tabs"><span class="on">جميع العقود</span></div><div class="tbar"><label>حالة العقد <select data-cf="1">${CSTS.map(s=>`<option value="${s}"${s===CF?' selected':''}>${s==='all'?'الكل':s}</option>`).join('')}</select></label>${CF==='ملغى (لم يتم الرد)'&&L.length?menu('bulk',[['resendAll','','إعادة إرسال العقود الملغاة تلقائياً بشكل جماعي']]):''}</div>
 <div class="tw"><table class="tb"><thead><tr><th>الموظف</th><th>المهنة</th><th>نوع العقد</th><th>حالة العقد</th><th>الإجراءات</th></tr></thead><tbody>${L.map(rowC).join('')||'<tr><td colspan="5" class="empty">ما فيه عقود بهذي الحالة.</td></tr>'}</tbody></table></div>`};
function contractDoc(e,d){const c=d?{type:d.ctype,dur:d.dur,start:d.start,renew:d.renew,prof:d.prof,title:d.title,titleEn:d.titleEn,scope:d.scope,loc:d.wloc,city:d.city,wtype:d.wtype,probation:d.prob===''||d.prob==null?null:+d.prob,htype:d.htype,days:d.days,hours:d.hours,leave:d.leave,basic:+d.basic||0,hous:+d.hous||0,trans:+d.trans||0,payday:d.payday,iban:d.iban,terms:d.terms,eaddr:d.eaddr,ephone:d.ephone,rmob:d.rmob,email:d.email,addr:d.addr,edu:d.edu,major:d.major,mob:d.mob,memail:d.memail}:Object.assign({basic:e.basic,hous:e.hous,trans:e.trans,prof:e.prof},e.c);
 const T='[سيتم تحديده]',v=x=>x==null||x===''?T:x,L=S.locs.find(l=>l.id===c.loc),tot=(+c.basic||0)+(+c.hous||0)+(+c.trans||0),ib=(c.iban||'').replace(/\s/g,'').toUpperCase(),sec=(t,rows)=>`<h4>${t}</h4>${dl(rows)}`;
 return `<article class="cdoc" data-wm="${d||c.st!=='موثق'?'مسودة تدريبية':'نموذج تدريبي'}"><h3>عقد العمل الموحد</h3><p class="sub">نسخة تدريبية بنفس ترتيب بنود العقد في المنصة، ببيانات وهمية.</p>
 ${sec('1. بيانات العقد',[['رقم العقد',d?T:v(c.ref)],['نوع العقد من حيث مدته',c.type?c.type+(c.type==='محدد المدة'&&c.dur?'، '+c.dur:''):T],['تاريخ إبرام العقد',c.docDay!=null?fmt(c.docDay):T],['تاريخ مباشرة العمل',v(c.start)],['مكان إبرام العقد',v(c.city)]])}
 ${sec('2. بيانات الطرف الأول',[['اسم المنشأة (صاحب العمل)',S.est.name],['نوع المنشأة','شركة'],['الرقم الوطني الموحد',S.est.uni],['العنوان الوطني المختصر',v(c.eaddr)],['رقم هاتف المنشأة',v(c.ephone)],['رقم الجوال',v(c.rmob)],['البريد الإلكتروني الرسمي',v(c.email)],['يمثله في توقيع العقد',me().name+'، المفوض']])}
 ${sec('3. بيانات الطرف الثاني',[['اسم العامل',e.name],['الجنسية',e.saudi?'سعودي':e.nat],['رقم '+(e.saudi?'الهوية':'الإقامة'),e.id],['الجنس',e.g],['تاريخ الميلاد',e.dob],['العنوان الوطني المختصر',v(c.addr)],['مستوى التعليم',v(c.edu)],['التخصص',v(c.major)],['رقم الجوال',v(c.mob)],['البريد الإلكتروني',v(c.memail)]])}
 ${sec('4. المهنة ومعلومات العمل',[['المهنة',v(c.prof)],['المسمى الوظيفي',c.title?c.title+(c.titleEn?' / '+c.titleEn:''):T],['نطاق العمل',v(c.scope)],['مقر العمل',L?L.name:T],['نوع عقد العمل',v(c.wtype)]])}
 ${sec('5. مدة العقد',[['المدة',c.type==='محدد المدة'?v(c.dur):c.type?'غير محددة':T],['التجديد',c.type==='محدد المدة'?v(c.renew):'لا ينطبق']])}
 ${sec('6. فترة التجربة',[['المدة',c.probation!=null?c.probation+' يوم':'بدون فترة تجربة']])}
 ${sec('7. ساعات العمل والراحة الأسبوعية',[['نوع الساعات',v(c.htype)],['أيام العمل في الأسبوع',v(c.days)],['ساعات العمل',c.hours?c.hours+(c.htype==='أسبوعي'?' ساعة في الأسبوع':' ساعات في اليوم'):T]])}
 ${sec('8. الإجازات السنوية',[['أيام الإجازة',c.leave?c.leave+' يوم':T]])}
 ${sec('9. الأجر والمزايا',[['الأجر الأساسي (شهري)',money(c.basic)],['بدل السكن',money(c.hous)],['بدل النقل',money(c.trans)],['إجمالي الأجر (شهري)',money(tot)],['تاريخ الاستحقاق',c.payday?'يوم '+c.payday+' من كل شهر':T]])}
 ${sec('10. معلومات الحساب البنكي للطرف الثاني',[['اسم البنك',ib?bankOf(ib):T],['رقم الآيبان',ib?ib.slice(0,4)+' •••• '+ib.slice(-4):T]])}
 ${c.terms?sec('11. شروط إضافية',[['الشروط',c.terms]]):''}</article>`}
function vCdet(id){const e=E(id);if(!e)return SVC.contracts();const s=e.c.st;
 return crumbs([['#services','الخدمات'],['#svc/contracts','إدارة عقود العمل'],[null,'تفاصيل العقد']])+`<div class="ph"><div><h1>عقد ${e.name}</h1><p class="sub">${chip(s)} ${e.c.ref?'رقم العقد '+e.c.ref:''}</p></div><div class="pa">${s==='موثق'&&!e.left?`<button data-a="upd" data-x="${id}">تحديث</button><button class="dng" data-a="term" data-x="${id}">إنهاء العقد</button>`:''}${['لا يوجد','مرفوض من الموظف'].includes(s)&&!e.left?`<button class="pri" data-a="newContract" data-x="${id}">إنشاء عقد</button>`:''}</div></div>
 ${/^بانتظار موافقة الموظف/.test(s)?`<p class="tip">بانتظار رد الموظف من قوى أفراد. <button class="lnk" data-a="asEmp" data-x="${id}">ادخل كـ${e.name}</button></p>`:''}${s==='لا يوجد'?'<p class="tip">ما فيه عقد لهذا الموظف للحين.</p>':contractDoc(e)}`}
SVC.permits=()=>{const m=M();return svcHead('permits','رخص العمل','إصدار وتجديد رخص العمل للموظفين غير السعوديين.',`<button class="pri" data-a="newPermit"${m.redLong?' disabled':''}>إصدار أو تجديد رخص العمل</button>`)+(m.redLong?'<p class="banner bad">الخدمة موقوفة: المنشأة في النطاق الأحمر 4 أسابيع متصلة.</p>':'')+
 `<div class="tw"><table class="tb"><thead><tr><th>الموظف</th><th>المهنة</th><th>حالة الرخصة</th><th>الإجراءات</th></tr></thead><tbody>${m.ex.map(e=>{const w=wpS(e);return `<tr><td><b>${e.name}</b><small>${e.id}</small></td><td>${e.prof}</td><td>${wchip(w)}<small>${w.l}</small></td><td>${menu('p'+e.id,[['newPermit',e.id,w.k==='grace'||w.k==='late'?'إصدار رخصة':'تجديد الرخصة'],['emp',e.id,'عرض الملف الشخصي']])}</td></tr>`}).join('')}</tbody></table></div>`};
SVC.visas=()=>{const m=M(),c=visaC(m),ok=c.every(r=>r[1]);return svcHead('visas','تأشيرات العمل الفوري','إصدار تأشيرات العمل الدائم لغير السعوديين.',`<button class="pri" data-a="newVisa"${ok?'':' disabled'}>إصدار تأشيرة عمل دائمة</button>`)+condHead('شروط الخدمة',c)+
 `<div class="tiles">${tile('رصيد وزارة الداخلية',money(S.est.moi),'ريال',S.est.moi<2000?'bad':'')}${tile('رصيد الاستقطاب',m.recruit,'تأشيرة أو نقل',m.recruit?'':'warn')}</div><h2 class="sh">التأشيرات</h2>`+
 (S.visas.length?`<div class="tw"><table class="tb"><thead><tr><th>الطلب</th><th>المهنة والجنسية</th><th>العدد</th><th>الحالة</th><th>الإجراءات</th></tr></thead><tbody>${S.visas.map(v=>`<tr><td>${v.id}<small>${fmt(v.d)}</small></td><td>${v.prof}<small>${v.nat}، ${v.g}</small></td><td>${v.n}</td><td>${chip(v.st)}</td><td>${menu('vs'+v.id,v.st==='صادرة'?[['cancelVisa',v.id,'إلغاء التأشيرة']]:[])}</td></tr>`).join('')}</tbody></table></div>`:'<p class="empty">ما فيه تأشيرات للحين.</p>')};
const tActs=t=>{const L=[['trView',t.id,'عرض التفاصيل']];if(t.st==='بانتظار موافقة الموظف')L.push(['asEmp',t.cid,'ادخل حساب الموظف في قوى أفراد']);if(t.st==='بانتظار موافقة صاحب العمل الحالي')L.push(['trOwner',t.id,'محاكاة موافقة صاحب العمل الحالي']);if(t.st==='بانتظار السداد')L.push(['goPays','','الذهاب إلى المدفوعات']);if(t.st==='عند وزارة الداخلية')L.push(['adv','14','تقديم الوقت 14 يوم']);if(/^بانتظار موافقة/.test(t.st))L.push(['trCancel',t.id,'إلغاء الطلب']);return L};
SVC.transfer=()=>{const m=M(),c=trC(m),ok=c.every(r=>r[1]);return svcHead('transfer','نقل الخدمات','نقل الموظف غير السعودي من صاحب عمل آخر لمنشأتك.',`<button class="pri" data-a="newTransfer"${ok?'':' disabled'}>نقل موظف</button>`)+condHead('شروط الخدمة',c)+`<h2 class="sh">طلبات النقل</h2>`+
 (S.transfers.length?`<div class="tw"><table class="tb"><thead><tr><th>الطلب</th><th>الموظف</th><th>المنشأة الحالية</th><th>الحالة</th><th>الإجراءات</th></tr></thead><tbody>${S.transfers.map(t=>{const x=cand(t.cid);return `<tr><td>${t.id}<small>${fmt(t.d)}</small></td><td>${x.name}<small>${x.id}</small></td><td>${x.from}</td><td>${chip(t.st)}${t.direct?'<small>نقل مباشر</small>':''}</td><td>${menu('t'+t.id,tActs(t))}</td></tr>`}).join('')}</tbody></table></div>`:'<p class="empty">ما فيه طلبات نقل.</p>')};
SVC.prof=()=>{const m=M(),c=profC(m),ok=c.every(r=>r[1]);return svcHead('prof','إدارة المهن','تغيير مهن الموظفين وتصحيحها حسب التصنيف السعودي الموحد للمهن.',`<button class="pri" data-a="newProf"${ok?'':' disabled'}>تغيير المهنة</button>`)+condHead('شروط الخدمة',c)+
 `<div class="tabs" role="tablist"><button role="tab" class="${PT==='change'?'on':''}" data-a="ptab" data-x="change">طلبات تغيير المهن</button><button role="tab" class="${PT==='fix'?'on':''}" data-a="ptab" data-x="fix">طلبات تصحيح المهن${m.badProf.length?`<span class="bdg in">${m.badProf.length}</span>`:''}</button></div>`+
 (PT==='change'?`<div class="tw"><table class="tb"><thead><tr><th>الطلب</th><th>الموظف</th><th>من</th><th>إلى</th><th>الحالة</th></tr></thead><tbody>${S.profReqs.map(r=>`<tr><td>${r.id}<small>${fmt(r.d)}</small></td><td>${E(r.eid).name}</td><td>${r.from}</td><td>${r.np}</td><td>${chip(r.st)}${r.st==='بانتظار موافقة الموظف'?`<button class="lnk sm" data-a="asEmp" data-x="${r.eid}">ادخل حسابه في قوى أفراد</button>`:''}</td></tr>`).join('')||'<tr><td colspan="5" class="empty">ما فيه طلبات تغيير مهن.</td></tr>'}</tbody></table></div>`
 :`<div class="tw"><table class="tb"><thead><tr><th>الموظف</th><th>المهنة الحالية</th><th>الحالة</th><th>الإجراء</th></tr></thead><tbody>${active().filter(e=>!e.profOk).map(e=>`<tr><td><b>${e.name}</b><small>${e.id}</small></td><td>${e.prof}</td><td><span class="chip a">غير مطابقة للتصنيف</span></td><td><button data-a="fixProf" data-x="${e.id}"${ok?'':' disabled'}>تصحيح المهن</button></td></tr>`).join('')||'<tr><td colspan="4" class="empty">كل المهن مطابقة للتصنيف.</td></tr>'}</tbody></table></div>`)};
SVC.locs=()=>{const m=M();return svcHead('locs','إدارة مواقع المنشأة','مواقع المنشأة وفروعها، وتعيين الموظفين عليها.',`<button class="pri" data-a="newLoc">إضافة موقع جديد</button>`)+(m.unassigned.length?`<p class="tip">${m.unassigned.length} موظف بدون موقع: ${names(m.unassigned)}. عيّنهم من قائمة الإجراءات جنب الموقع.</p>`:'')+
 `<div class="tw"><table class="tb"><thead><tr><th>الموقع</th><th>النشاط</th><th>الموظفين</th><th>الحالة</th><th>الإجراءات</th></tr></thead><tbody>${S.locs.map(l=>{const n=active().filter(e=>e.loc===l.id).length;return `<tr><td><b>${l.name}</b><small dir="ltr">${l.short}</small></td><td>${l.act}</td><td>${n}</td><td>${l.on?'<span class="chip g">نشط</span>':'<span class="chip n">غير نشط</span>'}${l.main?' <span class="chip n">فرع رئيسي</span>':''}</td><td>${menu('l'+l.id,l.on?[['assignLoc',l.id,'تعيين موظف (موظفين)']].concat(l.main?[]:[['setMain',l.id,'تعيين كفرع رئيسي']],[['updLoc',l.id,'تحديث الموقع'],['deact',l.id,'إلغاء التنشيط']]):[['react',l.id,'إعادة تنشيط']])}</td></tr>`}).join('')}</tbody></table></div>`};
const CERTN={sa:'شهادة التوطين',wps:'شهادة الالتزام بحماية الأجور',debt:'شهادة المديونيات'};
SVC.certs=()=>svcHead('certs','الشهادات','الاطلاع على شهادات المنشأة وإصدارها.')+`<div class="svs">${Object.keys(CERTN).map(t=>{const c=S.certs.find(x=>x.type===t),val=c&&(c.exp==null||c.exp>=S.day);return `<div class="card"><b>${CERTN[t]}</b><p class="sub">${c?(val?'سارية'+(c.exp!=null?' حتى '+fmt(c.exp):'')+'، رقم '+c.id:'منتهية من '+fmt(c.exp)):'ما فيه شهادة صادرة'}</p><div class="btns"><button class="pri" data-a="certIssue" data-x="${t}">إصدار الشهادة</button>${c?`<button data-a="certView" data-x="${c.id}">عرض التفاصيل</button>`:''}</div></div>`}).join('')}</div>`;
SVC.reg=()=>{const n=active().length,r=S.reg;return svcHead('reg','لوائح تنظيم العمل','كل منشأة يطبق عليها نظام العمل لازم يكون عندها لائحة معتمدة، وتنعلن لكل الموظفين.',r?'':`<button class="pri" data-a="newReg">النموذج الموحد للائحة تنظيم العمل</button>`,[['#estinfo','معلومات المنشأة'],[null,'لوائح تنظيم العمل']])+
 (r?`<div class="card"><div class="eh"><span class="si">${ic('scale')}</span><div><b>لائحة تنظيم العمل ال${r.type}</b><small>اعتمدت ${fmt(r.d)}</small></div>${chip(r.st)}</div>${dl([['يوم دفع الأجور',r.payday+' ('+r.cal+')'],['الراحة الأسبوعية',r.rest||'غير محدد'],['مسؤول التواصل',r.cname||'غير محدد']])}<p class="note">اللائحة ما تتعدل بعد اعتمادها. لو تبي تغيرها تنشئ وحدة جديدة، والقديمة تنلغي تلقائياً.</p></div>`:`<p class="tip">ما عندك لائحة معتمدة، وعليك مخالفة بسببها. منشأتك فيها ${n} موظف، فتقدر تستخدم النموذج الموحد.</p>`)};
SVC.viol=()=>svcHead('viol','مخالفات المنشأة','المخالفات اللي تنفرض بعد زيارات التفتيش، والاعتراض عليها أو دفعها.',null,[['#estinfo','معلومات المنشأة'],[null,'مخالفات المنشأة']])+
 `<div class="tw"><table class="tb"><thead><tr><th>رقم المخالفة</th><th>المخالفة</th><th>المبلغ</th><th>الحالة</th><th>الإجراءات</th></tr></thead><tbody>${S.viols.map(v=>`<tr><td>${v.id}<small>${fmt(v.day)}</small></td><td>${v.t}</td><td>${money(v.amt)} ريال<small>مبلغ تدريبي</small></td><td>${chip(v.st)}${v.st==='قائمة'?`<small>باقي ${Math.max(0,v.day+60-S.day)} يوم للاعتراض</small>`:''}</td><td>${menu('v'+v.id,['قائمة','اعتراض مرفوض'].includes(v.st)?(v.st==='قائمة'&&v.day+60>=S.day?[['objV',v.id,'الاعتراض على المخالفة']]:[]).concat([['payV',v.id,'دفع رسوم المخالفة']]):[])}</td></tr>`).join('')||'<tr><td colspan="5" class="empty">ما فيه مخالفات.</td></tr>'}</tbody></table></div>`;
SVC.users=()=>svcHead('users','إدارة الاشتراك','مستخدمين حساب المنشأة، وصلاحياتهم، واشتراكاتهم.',`<button class="pri" data-a="newUser">إضافة مستخدم جديد</button>`,[['#payusers','الدفع والمستخدمين'],[null,'إدارة الاشتراك']])+
 `<div class="tw"><table class="tb"><thead><tr><th>المستخدم</th><th>الدور</th><th>الصلاحيات</th><th>الاشتراك</th><th>الإجراءات</th></tr></thead><tbody>${S.users.map(u=>`<tr><td><b>${u.name}</b><small>${u.id}</small></td><td>${u.role}</td><td><small>${u.perms.join('، ')}</small></td><td>${chip(u.st)}${u.exp!=null?`<small>${u.exp>=S.day?'ينتهي '+fmt(u.exp):'انتهى '+fmt(u.exp)}</small>`:''}</td><td>${menu('u'+u.id,[['editPerm',u.id,'تعديل الصلاحيات']].concat(u.st==='بانتظار الدفع'?[]:[['renewUser',u.id,'تجديد الاشتراك']]))}</td></tr>`).join('')}</tbody></table></div>`;
const billTable=(L,pay)=>`<div class="tw"><table class="tb"><thead><tr><th>الخدمة</th><th>رقم سداد</th><th>المبلغ</th><th>التاريخ</th><th>${pay?'الدفع':'الحالة'}</th></tr></thead><tbody>${L.map(p=>`<tr><td>${p.svc}<small>${p.id}</small></td><td><span dir="ltr">${p.sadad}</span></td><td>${money(p.amt)} ريال</td><td>${fmt(p.d)}</td><td>${pay?`<button class="pri" data-a="pay" data-x="${p.id}">ادفع (محاكاة البنك)</button>`:chip(p.st)}</td></tr>`).join('')}</tbody></table></div>`;
SVC.pays=()=>{const P=S.pays.filter(p=>p.st==='قيد السداد'),H=S.pays.filter(p=>p.st!=='قيد السداد');return svcHead('pays','سجل معاملات الدفع','الفواتير المستحقة، وسجل المدفوعات.',`<button data-a="na">تنزيل بصيغة PDF</button><button data-a="na">مشاركة عبر البريد الإلكتروني</button>`,[['#payusers','الدفع والمستخدمين'],[null,'سجل معاملات الدفع']])+
 `<h2 class="sh">فواتير بانتظار السداد</h2>${P.length?billTable(P,true):'<p class="empty">ما فيه فواتير مستحقة.</p>'}<h2 class="sh">المدفوعات</h2>${H.length?billTable(H):'<p class="empty">ما فيه مدفوعات للحين.</p>'}`};
SVC.ind=()=>{const m=M(),q=m.main,n=m.a.length||1;return svcHead('ind','المؤشرات','مؤشر الامتثال الرئيسي يقيس التزام المنشأة بأنظمة العمل، وبعض الخدمات ما تنفتح إلا إذا كانت ممتثلة.',null,[[null,'المؤشرات']])+
 `<section class="card big ${m.compliant?'ok':'no'}"><small>مؤشر الامتثال الرئيسي</small><b>${m.compliant?'ممتثلة':'غير ممتثلة'}</b><details class="more"><summary>عرض التفاصيل</summary>${condList([['نطاقات أخضر متوسط',q.green,NIT[m.ci],'#svc/contracts'],['رخص العمل سارية بنسبة 80% على الأقل',q.permits,pct(m.validPct),'#svc/permits'],['ما فيه ملاحظات في حماية الأجور',q.wps,'الالتزام '+S.est.wps+'%'],['عقود موثقة لكل الموظفين',q.contracts,m.doc+' من '+m.a.length,'#svc/contracts']])}</details></section>
 <h2 class="sh">مؤشرات ثانوية</h2><div class="tiles">${tile('مطابقة المهن',pct((n-m.badProf.length)/n*100))}${tile('تعيين المواقع',pct((n-m.unassigned.length)/n*100))}${tile('حماية الأجور',S.est.wps+'%')}${tile('العقود الموثقة',pct(m.docPct))}</div>`};
SVC.report=()=>{const m=M(),mo=[0,1,2].map(i=>{const x=dd(S.day);x.setUTCDate(1);x.setUTCMonth(x.getUTCMonth()-i);return x.getUTCFullYear()+'/'+String(x.getUTCMonth()+1).padStart(2,'0')});
 return svcHead('report','تقرير أداء المنشأة الشهري','بيانات المنشأة لكل شهر، وتقدر تحمّل التقرير PDF.',`<button data-a="print">تحميل التقرير PDF</button>`)+`<div class="tbar"><label>الشهر <select data-rm="1">${mo.map((t,i)=>`<option value="${i}"${RM===i?' selected':''}>${t}</option>`).join('')}</select></label></div>`+
 (RM===0?`<section class="card"><b>${S.est.name}</b><p class="sub">تقرير شهر ${mo[0]}، بتاريخ ${fmt(S.day)}</p><h4>نظرة عامة</h4>${dl([['نطاقات',NIT[m.ci]+' ('+pct(m.ratio)+')'],['إجمالي الموظفين',m.a.length+' ('+m.sa.length+' سعودي و'+m.ex.length+' غير سعودي)']])}<h4>مؤشر الامتثال الرئيسي</h4>${dl([['الحالة',m.compliant?'ممتثلة':'غير ممتثلة'],['الرخص السارية',pct(m.validPct)],['العقود الموثقة',m.doc+' من '+m.a.length],['حماية الأجور',S.est.wps+'%']])}<h4>مؤشرات ثانوية</h4>${dl([['مهن غير مطابقة',m.badProf.length],['موظفين بدون موقع',m.unassigned.length],['مخالفات قائمة',S.viols.filter(v=>v.st==='قائمة').length]])}</section>`:'<p class="tip">في المحاكي يتوفر تقرير الشهر الحالي بس. الشهور السابقة تظهر في المنصة الحقيقية.</p>')};
function vEmps(){const a=active(),f=VF,L=a.filter(e=>f==='all'||(f==='sa'&&e.saudi)||(f==='ex'&&!e.saudi)||(f==='act'&&needs(e)));
 return crumbs([[null,'الموظفين']])+`<div class="ph"><div><h1>الموظفين</h1><p class="sub">${a.length} موظف على المنشأة.</p></div></div>${aboutBox('emps')}<div class="seg">${[['all','الكل'],['sa','السعوديين'],['ex','غير السعوديين'],['act','تحتاج إجراء']].map(x=>`<button data-a="vf" data-x="${x[0]}" class="${f===x[0]?'on':''}">${x[1]}</button>`).join('')}</div>
 <div class="tw"><table class="tb"><thead><tr><th>الموظف</th><th>الجنسية</th><th>المهنة</th><th>العقد</th><th>رخصة العمل</th><th>الإجراءات</th></tr></thead><tbody>${L.map(e=>`<tr><td><b>${e.name}</b><small>${e.id}</small></td><td>${e.saudi?'سعودي':e.nat}</td><td>${e.prof}${e.profOk?'':' <span class="chip">غير مطابقة</span>'}</td><td>${chip(e.c.st)}</td><td>${e.saudi?'<span class="sub">لا تنطبق</span>':wchip(wpS(e))}</td><td>${menu('e'+e.id,[['emp',e.id,'عرض الملف الشخصي']].concat(e.saudi?[]:[['goPermits','','الذهاب إلى رخص العمل']],[['goContracts','','الذهاب إلى إدارة العقود']]))}</td></tr>`).join('')||'<tr><td colspan="6" class="empty">ما فيه موظفين هنا.</td></tr>'}</tbody></table></div>`}
function vEmp(id){const e=E(id);if(!e)return vEmps();const L=S.locs.find(l=>l.id===e.loc),w=wpS(e);
 return crumbs([['#emps','الموظفين'],[null,'الملف الشخصي']])+`<div class="ph"><div><h1>${e.name}</h1><p class="sub">${e.saudi?'سعودي':e.nat}، ${e.prof}${e.left?'، انتهت خدمته':''}</p></div><div class="pa">${!e.saudi&&!e.left?`<button class="pri" data-a="newPermit" data-x="${e.id}">تجديد تصريح العمل</button>`:''}${e.left?'':`<button data-a="newProf" data-x="${e.id}">تغيير المهنة</button>`}</div></div>
 <details class="sec" open><summary>المعلومات الشخصية</summary>${dl([['رقم '+(e.saudi?'الهوية':'الإقامة'),e.id],['تاريخ الميلاد',e.dob],['الجنس',e.g],['الجنسية',e.saudi?'سعودي':e.nat]])}</details>
 <details class="sec" open><summary>معلومات العقد</summary>${dl([['حالة العقد',e.c.st],['نوع العقد',e.c.type||'لا يوجد'],['المسمى الوظيفي',e.c.title||e.prof],['الأجر',money(e.basic)+' أساسي + '+money(e.hous)+' سكن + '+money(e.trans)+' نقل']])}<div class="btns"><a class="b" href="#cdet/${e.id}">عرض العقد</a></div></details>
 ${e.saudi?'':`<details class="sec" open><summary>رخصة العمل</summary>${dl([['الحالة',w.l]])}</details>`}
 <details class="sec"><summary>الموقع والتأمينات</summary>${dl([['موقع العمل',L?L.name:'غير معيّن'],['التأمينات الاجتماعية',e.gosi?(e.saudi?'مسجل: معاشات وساند وأخطار مهنية':'مسجل: أخطار مهنية'):'غير مسجل، ويتسجل بعد توثيق العقد'],['التأمين الصحي',e.ins?'مسجل':'غير مسجل']])}</details>`}
function vEstInfo(){const x=S.est,m=M();return crumbs([[null,'معلومات المنشأة']])+`<div class="ph"><div><h1>معلومات المنشأة</h1><p class="sub">${x.name}</p></div></div><section class="card">${dl([['اسم المنشأة',x.name],['رقم المنشأة',x.no],['الرقم الوطني الموحد',x.uni],['السجل التجاري',x.cr],['انتهاء السجل التجاري',fmt(x.crExp)],['النشاط',x.act],['الحالة',x.st],['نطاقات',NIT[m.ci]],['رصيد وزارة الداخلية',money(x.moi)+' ريال']])}</section>
 <h2 class="sh">خدمات المنشأة</h2><div class="svs">${['reg','viol','locs','certs'].map(k=>svCard(k,m)).join('')}</div>`}
function vPayUsers(){const P=S.pays.filter(p=>p.st==='قيد السداد'),u=me();return crumbs([[null,'الدفع والمستخدمين']])+`<div class="ph"><div><h1>الدفع والمستخدمين</h1><p class="sub">الاشتراكات والمستخدمين والمدفوعات.</p></div></div>
 <div class="svs"><a class="sv" href="#svc/users"><span class="si">${ic('users')}</span><span><b>إدارة الاشتراك</b><small>${S.users.length} مستخدم. اشتراكك ${u.exp>=S.day?'ينتهي '+fmt(u.exp):'منتهي'}</small></span>${badge('users',M())}</a><a class="sv" href="#svc/pays"><span class="si">${ic('wallet')}</span><span><b>الذهاب إلى سجل معاملات الدفع</b><small>${P.length?P.length+' فاتورة بانتظار السداد':'ما فيه فواتير مستحقة'}</small></span></a></div>
 ${P.length?'<h2 class="sh">فواتير بانتظار السداد</h2>'+billTable(P,true):''}`}
function vNotif(){return crumbs([[null,'الإشعارات']])+`<div class="ph"><div><h1>الإشعارات</h1></div></div><h2 class="sh">تحتاج إجراء</h2>${alerts(M())}<h2 class="sh">سجل العمليات</h2><ul class="lg">${S.log.map(l=>`<li><time>${fmt(l.d)}</time>${esc(l.t)}</li>`).join('')}</ul>`}

const A={},X=()=>{};

const meI=()=>{if(!S.auth)return null;const id=S.auth.uid,e=E(id);if(e)return{id,name:e.name,e,kind:'emp'};const c=cand(id);return c?{id,name:c.name,c,kind:'cand'}:null};
function indPend(u){if(!u)return[];const L=[];
 if(u.e){const s=u.e.c.st;if(/^بانتظار موافقة الموظف/.test(s))L.push(['#i/contracts',s==='بانتظار موافقة الموظف'?'عقد عمل جديد بانتظار ردك':s==='بانتظار موافقة الموظف على التحديث'?'تحديث على عقدك بانتظار ردك':'طلب إنهاء عقدك بانتظار ردك']);
  S.profReqs.filter(r=>r.eid===u.id&&r.st==='بانتظار موافقة الموظف').forEach(r=>L.push(['#i/prof','طلب تغيير مهنتك إلى «'+r.np+'» بانتظار ردك']))}
 S.transfers.filter(t=>t.cid===u.id&&t.st==='بانتظار موافقة الموظف').forEach(t=>L.push(['#i/transfer','عرض نقل خدماتك إلى '+S.est.name+' بانتظار ردك']));return L}
const ihead=t=>crumbs([['#i/home','الرئيسية'],[null,t]])+`<div class="ph"><div><h1>${t}</h1></div></div>`;
const UPDL={basic:'الراتب الأساسي',hous:'بدل السكن',trans:'بدل النقل',title:'المسمى الوظيفي',start:'تاريخ بدء العقد',mob:'الجوال',memail:'البريد',dur:'مدة العقد',leave:'الإجازة السنوية',prof:'المهنة'};
const IV={};
IV.home=()=>{const u=meI(),L=indPend(u),emp=u.e?S.est.name:u.c.from,prof=u.e?u.e.prof:u.c.prof;
 return `<div class="ph"><div><h1>مرحباً ${u.name}</h1><p class="sub">قوى أفراد، بيئة تدريب. اليوم ${fmt(S.day)}.</p></div></div>
 <section class="card"><div class="eh"><span class="si">${ic('bag')}</span><div><b>وظيفتي الحالية</b><small>${emp}</small></div></div>${dl([['المهنة',prof],['حالة العقد',u.e?u.e.c.st:'موثق مع صاحب العمل الحالي']])}</section>
 <h2 class="sh">طلبات تحتاج ردك</h2>${L.length?`<ul class="al">${L.map(x=>`<li><a href="${x[0]}">${x[1]}</a></li>`).join('')}</ul>`:'<p class="empty">ما عندك طلبات معلقة.</p>'}
 <h2 class="sh">الخدمات</h2><div class="svs">${[['i/contracts','العقود الوظيفية','doc','مراجعة العقود والرد عليها'],['i/transfer','التنقل الوظيفي','swap','عروض نقل الخدمات'],['i/prof','تغيير المهنة','id','طلبات تغيير المهنة من صاحب العمل'],['i/certs','الشهادات','cert','شهادة التعريف بالراتب وشهادة الخدمة']].map(s=>`<a class="sv" href="#${s[0]}"><span class="si">${ic(s[2])}</span><span><b>${s[1]}</b><small>${s[3]}</small></span></a>`).join('')}</div>`};
IV.contracts=()=>{const u=meI();if(u.kind==='cand')return ihead('العقود الوظيفية')+`<section class="card"><b>عقدك مع ${u.c.from}</b>${dl([['المهنة',u.c.prof],['الحالة','موثق']])}<p class="note">صاحب عملك الحالي ما هو في المحاكي، فتفاصيل عقده غير متاحة.</p></section>`;
 const e=u.e,c=e.c,s=c.st;
 return ihead('العقود الوظيفية')+aboutBoxI('i_contracts')+(s==='لا يوجد'?'<p class="empty">ما عندك عقد للحين.</p>':`<section class="card"><div class="eh"><span class="si">${ic('doc')}</span><div><b>${S.est.name}</b><small>${c.title||e.prof}</small></div>${chip(s)}</div>${s==='بانتظار موافقة الموظف'?`<p class="tip">لديك مهلة 10 أيام للموافقة على العقد أو رفضه أو طلب تعديله. باقي ${Math.max(0,10-(S.day-c.sent))} يوم.</p>`:''}${dl([['نوع العقد',c.type||'غير محدد'],['الراتب الأساسي',money(c.basic??e.basic)],['رقم العقد',c.ref||'من قبل المحاكي']])}<div class="btns"><a class="b pri" href="#i/c">${/^بانتظار موافقة الموظف/.test(s)?'الانتقال إلى العقود الوظيفية':'استعراض العقد الوظيفي'}</a></div></section>`)};
const aboutBoxI=k=>{const g=GUIDE[k];return g?`<details class="about"><summary>خطواتها في الشرح الرسمي</summary><div class="ab2"><div>${g.map(fl=>`<div class="flow"><b>${fl.t}</b><ol>${fl.s.map(s=>`<li>${s}</li>`).join('')}</ol></div>`).join('')}</div></div></details>`:''};
IV.c=()=>{const u=meI();if(!u||!u.e)return IV.contracts();const e=u.e,c=e.c,s=c.st;let act='';
 if(s==='بانتظار موافقة الموظف')act=`<section class="card"><b>ملخص العقد</b>${dl([['المسمى الوظيفي',c.title||e.prof],['الراتب الأساسي',money(c.basic??e.basic)],['نوع العقد',(c.type||'')+(c.dur?'، '+c.dur:'')]])}<div class="btns"><button class="pri" data-a="iResp" data-x="ok">قبول</button><button data-a="iResp" data-x="mod">طلب تعديل</button><button class="dng" data-a="iResp" data-x="no">رفض</button></div></section>`;
 if(s==='بانتظار موافقة الموظف على التحديث'){const up=c.upd||{};act=`<section class="card"><b>التعديلات المطلوبة على عقدك</b>${dl(Object.keys(up).map(k=>[UPDL[k]||k,typeof up[k]==='number'?money(up[k]):String(up[k])]))}<div class="btns"><button class="pri" data-a="iResp" data-x="ok">قبول التحديث</button><button class="dng" data-a="iResp" data-x="no">رفض التحديث</button></div></section>`}
 if(s==='بانتظار موافقة الموظف على الإنهاء')act=`<section class="card"><b>طلب إنهاء العلاقة التعاقدية</b>${dl([['السبب',c.termReason],['تاريخ الطلب',fmt(c.termSent)]])}<div class="btns"><button class="pri" data-a="iTerm" data-x="1">الموافقة على إنهاء العلاقة التعاقدية</button><button class="dng" data-a="iTerm" data-x="0">رفض إنهاء العلاقة التعاقدية</button></div></section>`;
 return crumbs([['#i/home','الرئيسية'],['#i/contracts','العقود الوظيفية'],[null,'استعراض العقد الوظيفي']])+`<div class="ph"><div><h1>العقد الوظيفي</h1><p class="sub">${chip(s)}</p></div></div>${act}${s==='لا يوجد'?'':contractDoc(e)}`};
IV.job=()=>{const u=meI(),e=u.e;return ihead('وظيفتي الحالية')+(u.kind==='cand'?`<section class="card">${dl([['صاحب العمل',u.c.from],['المهنة',u.c.prof],['رخصة العمل',u.c.wp>=S.day?'سارية حتى '+fmt(u.c.wp):'منتهية'],['الراتب الأساسي',money(u.c.basic)]])}</section>`
 :`<section class="card">${dl([['صاحب العمل',S.est.name],['المهنة',e.prof],['المسمى الوظيفي',e.c.title||e.prof],['حالة العقد',e.c.st],['نوع العقد',e.c.type||'لا يوجد'],['الراتب الأساسي',money(e.basic)],['رخصة العمل',e.saudi?'لا تنطبق':wpS(e).l]])}</section>`)};
IV.transfer=()=>{const u=meI(),L=S.transfers.filter(t=>t.cid===u.id);return ihead('التنقل الوظيفي')+(L.length?L.map(t=>`<section class="card"><div class="eh"><span class="si">${ic('swap')}</span><div><b>عرض نقل إلى ${S.est.name}</b><small>رقم الطلب ${t.id}، ${fmt(t.d)}</small></div>${chip(t.st)}</div>${dl([['المنشأة الجديدة',S.est.name],['المهنة',u.kind==='cand'?u.c.prof:u.e.prof],['نوع النقل',t.direct?'نقل مباشر، لأن رخصتك منتهية':'نقل عادي، ويحتاج موافقة صاحب عملك الحالي']])}${t.st==='بانتظار موافقة الموظف'?`<div class="btns"><button class="pri" data-a="iTr" data-x="${t.id}|1">قبول العرض</button><button class="dng" data-a="iTr" data-x="${t.id}|0">رفض العرض</button></div>`:''}</section>`).join(''):'<p class="empty">ما عندك عروض نقل.</p>')};
IV.prof=()=>{const u=meI(),L=u.e?S.profReqs.filter(r=>r.eid===u.id):[];return ihead('تغيير المهنة')+(L.length?`<div class="tw"><table class="tb"><thead><tr><th>الطلب</th><th>من</th><th>إلى</th><th>الحالة</th><th>الرد</th></tr></thead><tbody>${L.map(r=>`<tr><td>${r.id}<small>${fmt(r.d)}</small></td><td>${r.from}</td><td>${r.np}</td><td>${chip(r.st)}</td><td>${r.st==='بانتظار موافقة الموظف'?`<button class="pri" data-a="iProf" data-x="${r.id}|1">قبول</button> <button class="dng" data-a="iProf" data-x="${r.id}|0">رفض</button>`:''}</td></tr>`).join('')}</tbody></table></div>`:'<p class="empty">ما عندك طلبات تغيير مهنة.</p>')};
IV.certs=()=>{const u=meI();if(u.kind==='cand')return ihead('الشهادات')+'<p class="empty">شهاداتك عند صاحب عملك الحالي، وهو ما هو في المحاكي.</p>';const e=u.e,ok=e.c.st==='موثق',L=S.empCerts.filter(c=>c.eid===e.id);
 return ihead('الشهادات')+aboutBoxI('i_certs')+`<div class="svs"><div class="card"><b>شهادة التعريف بالراتب</b><p class="sub">إثبات الوظيفة والراتب الحالي لجهة تطلبها.</p><button class="pri" data-a="newSalCert"${ok?'':' disabled'}>إصدار شهادة</button></div><div class="card"><b>شهادة الخدمة</b><p class="sub">شهادة بمدة خدمتك في وظيفتك.</p><button class="pri" data-a="newSrvCert"${ok?'':' disabled'}>إصدار شهادة</button></div></div>${ok?'':'<p class="tip">لازم يكون عندك عقد موثق عشان تصدر الشهادات.</p>'}
 <h2 class="sh">شهاداتي</h2>${L.length?`<div class="tw"><table class="tb"><thead><tr><th>الشهادة</th><th>التاريخ</th><th>التفاصيل</th></tr></thead><tbody>${L.map(c=>`<tr><td>${c.type==='salary'?'شهادة التعريف بالراتب':'شهادة الخدمة'}<small>${c.id}</small></td><td>${fmt(c.d)}</td><td><button data-a="iCertView" data-x="${c.id}">انتقل إلى تفاصيل الشهادة</button></td></tr>`).join('')}</tbody></table></div>`:'<p class="empty">ما أصدرت شهادات للحين.</p>'}`};
A.iResp=k=>{const e=meI().e,upd=e.c.st==='بانتظار موافقة الموظف على التحديث',L={ok:upd?'قبول التحديث':'قبول العقد',mod:'طلب تعديل',no:upd?'رفض التحديث':'رفض العقد'}[k];
 modal(`<h3>${L}</h3><p>${k==='ok'?'بعد الموافقة يتوثق العقد'+(upd?' بالتعديلات الجديدة':'')+'، ويتسجل في التأمينات تلقائياً.':k==='mod'?'صاحب العمل بيعدل العقد ويرسله لك من جديد.':'صاحب العمل بيشوف إنك رفضت.'}</p><div class="chk"><label><input type="checkbox" id="mack"> قرأت العقد، وأوافق على الشروط والأحكام</label></div>`,[['الموافقة والاستمرار',()=>{if(!$('#mack').checked){toast('ضع علامة على الإقرار أول',1);return false}respond(e.id,k);toast(k==='ok'?'تمت الموافقة، وتوثّق العقد':'انرسل ردك لصاحب العمل')},'pri'],['إلغاء',X]])};
A.iTerm=x=>{const e=meI().e,ok=x==='1';modal(`<h3>${ok?'الموافقة على إنهاء العلاقة التعاقدية':'رفض إنهاء العلاقة التعاقدية'}</h3><p>${ok?'بعد الموافقة ينتهي العقد، وتصرف المخالصة في مدتها النظامية.':'العقد يبقى ساري.'}</p><div class="chk"><label><input type="checkbox" id="mack"> أوافق على الشروط والأحكام</label></div>`,[['الموافقة والاستمرار',()=>{if(!$('#mack').checked){toast('ضع علامة على الإقرار أول',1);return false}respondTerm(e.id,ok);toast('انرسل ردك')},'pri'],['إلغاء',X]])};
A.iTr=x=>{const [id,ok]=x.split('|'),t=S.transfers.find(y=>y.id===id);modal(`<h3>${ok==='1'?'قبول عرض النقل':'رفض عرض النقل'}</h3><p>${ok==='1'?(t.direct?'النقل مباشر لأن رخصتك منتهية. بعدها المنشأة الجديدة تدفع الرسوم.':'بعد موافقتك، الطلب يروح لصاحب عملك الحالي يوافق.'):'الطلب ينلغي.'}</p><div class="chk"><label><input type="checkbox" id="mack"> أوافق على الشروط والأحكام</label></div>`,[['الموافقة والاستمرار',()=>{if(!$('#mack').checked){toast('ضع علامة على الإقرار أول',1);return false}if(ok==='1')trNext(t);else rejectTransfer(t);toast('انرسل ردك')},'pri'],['إلغاء',X]])};
A.iProf=x=>{const [id,ok]=x.split('|');respondProf(id,ok==='1');toast(ok==='1'?'وافقت على تغيير المهنة':'رفضت تغيير المهنة')};
function empCertDoc(c){const e=E(c.eid);return `<div class="certd"><small>نموذج تدريبي</small><h3>${c.type==='salary'?'شهادة التعريف بالراتب':'شهادة الخدمة'}</h3><p>تشهد ${S.est.name} إن ${e.name} (${e.saudi?'سعودي':e.nat}) يعمل لديها بمهنة ${e.prof}${e.c.start?' من '+e.c.start:''}.</p>${c.type==='salary'&&c.kind==='مع تفاصيل الراتب'?dl([['الراتب الأساسي',money(e.basic)],['بدل السكن',money(e.hous)],['بدل النقل',money(e.trans)],['الإجمالي',money(e.basic+e.hous+e.trans)]]):''}${dl([['رقم الشهادة',c.id],['تاريخ الإصدار',fmt(c.d)],['الجهة',c.entity||'لمن يهمه الأمر'],['النوع',c.kind]])}</div>`}
A.iCertView=id=>{const c=S.empCerts.find(x=>x.id===id);modal(empCertDoc(c),[['طباعة الشهادة',()=>{print();return false}],['تنزيل الشهادة',()=>{toast('التنزيل غير متاح في المحاكي. استخدم الطباعة');return false}],['إغلاق',X]])};

const addrV=v=>/^[A-Za-z]{4}\d{4}$/.test((v||'').trim())?'':'العنوان المختصر 4 حروف إنجليزية و4 أرقام، مثل ABCD1234';
const mobV=v=>/^05\d{8}$/.test(v)?'':'رقم الجوال يبدأ بـ 05 وبعده 8 أرقام';
const emailV=v=>/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)?'':'بريد إلكتروني غير صحيح';
const idV=v=>/^[12]\d{9}$/.test((v||'').trim())?'':'الرقم 10 أرقام: الهوية تبدأ بـ 1، والإقامة بـ 2';
const ibanV=v=>/^SA\d{22}$/.test((v||'').replace(/\s/g,'').toUpperCase())?'':'الآيبان السعودي 24 خانة: SA وبعدها 22 رقم';
const WA={};
function field(f,d,err){const id='f_'+f.k,v=d[f.k],lab=typeof f.l==='function'?f.l(d):f.l,e=err[f.k];
 const o=()=>(typeof f.o==='function'?f.o(d):f.o||[]).map(x=>typeof x==='object'?x:{v:x,l:f.ol?f.ol(x):x});
 if(f.t==='html')return f.html(d);
 if(f.t==='btn')return `<div class="fld"><button type="button" data-a="${f.act}">${lab}</button></div>`;
 if(f.t==='check')return `<div class="fld${e?' bad':''}"><div class="chk"><label><input type="checkbox" data-k="${f.k}"${v?' checked':''}> ${lab}</label></div>${e?`<div class="er">${e}</div>`:''}</div>`;
 let inp;
 if(f.t==='textarea')inp=`<textarea id="${id}" data-k="${f.k}">${esc(v)}</textarea>`;
 else if(f.t==='select')inp=`<select id="${id}" data-k="${f.k}"><option value="">اختر</option>${o().map(x=>`<option value="${esc(x.v)}"${String(x.v)===String(v)?' selected':''}>${esc(x.l)}</option>`).join('')}</select>`;
 else if(f.t==='radio')inp=`<div class="rad">${o().map(x=>`<label><input type="radio" name="${id}" data-k="${f.k}" value="${esc(x.v)}"${String(x.v)===String(v)?' checked':''}${x.dis?' disabled':''}> ${esc(x.l)}</label>`).join('')}</div>`;
 else if(f.t==='checks')inp=`<div class="chk">${o().map(x=>`<label><input type="checkbox" data-k="${f.k}" data-multi="1" value="${esc(x.v)}"${(v||[]).includes(x.v)?' checked':''}> ${esc(x.l)}</label>`).join('')}</div>`;
 else inp=`<input id="${id}" data-k="${f.k}" type="${f.t}" value="${esc(v)}"${f.ph?` placeholder="${esc(f.ph)}"`:''}${f.dir?` dir="${f.dir}"`:''}>`;
 return `<div class="fld${e?' bad':''}"><label${['radio','checks'].includes(f.t)?'':` for="${id}"`}>${lab}${f.req?' <i>*</i>':''}</label>${inp}${f.help?`<small>${f.help}</small>`:''}${e?`<div class="er">${e}</div>`:''}</div>`}
WA.findEmp=d=>{const e=S.emps.find(x=>x.id===(d.idn||'').trim()&&!x.left);d._emp=null;d._find='';
 if(!e)d._find='ما لقينا موظف بهذا الرقم في منشأتك.';else if(e.dob!==d.dob)d._find='تاريخ الميلاد ما يطابق السجل.';
 else if(e.c.st==='موثق')d._find=e.name+' عنده عقد موثق ساري. للتعديل استخدم «تحديث».';
 else if(e.c.st.startsWith('بانتظار'))d._find='فيه عقد بانتظار رد '+e.name+'. حاكِ رده من قائمة العقود.';
 else{d._emp=e.id;d.prof=d.prof||e.prof;if(!d.basic){d.basic=e.basic;d.hous=e.hous;d.trans=e.trans}}};
WA.checkTitle=d=>{if(!d.prof||!d.title){d._titleOk=false;d._titleMsg='اختر المهنة واكتب المسمى أول';return}
 const bad=(ENG(d.prof)!==/مهندس/.test(d.title))||(/مدير/.test(d.title)&&!/مدير/.test(d.prof));d._titleOk=!bad;
 d._titleMsg=bad?'المسمى يتعارض مع المهنة. مثلاً مسمى «مهندس» يحتاج مهنة هندسية، و«مدير» يحتاج مهنة إدارية.':'المسمى متوافق مع المهنة.'};
const empCard=d=>d._emp?(e=>`<div class="okc"><b>${e.name}</b><small>${e.saudi?'سعودي':e.nat}، ${e.prof}</small></div>`)(E(d._emp)):d._find?`<p class="erm">${d._find}</p>`:'';
const profV=(v,d)=>{const e=d._emp&&E(d._emp);if(!e||e.saudi)return '';if(SAUDI_ONLY.includes(v))return 'هذي المهنة مقصورة على السعوديين (قائمة تدريبية)';return v!==e.prof?'مهنة الوافد في العقد لازم تطابق مهنته المسجلة «'+e.prof+'». لتغييرها استخدم إدارة المهن':''};

// Easier date entry: day / month / year selects instead of the browser date box
const DT_M=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
const _fieldDT=field;
field=function(f,d,err){if(f.t!=='date')return _fieldDT(f,d,err);
 const id='f_'+f.k,v=d[f.k]||'',lab=typeof f.l==='function'?f.l(d):f.l,e=err[f.k];
 const [yy,mm,dd]=(v.match(/^\d{4}-\d{2}-\d{2}$/)?v:'--').split('-');
 const birth=/dob|birth/i.test(f.k),y0=new Date().getFullYear();
 const years=birth?Array.from({length:61},(_,i)=>y0-16-i):Array.from({length:14},(_,i)=>y0-3+i);
 const sel=(p,ph,opts)=>`<select data-dk="${f.k}" data-dp="${p}" aria-label="${ph}"${p==='d'?` id="${id}"`:''}><option value="">${ph}</option>${opts.map(([val,l])=>`<option value="${val}"${val===(p==='y'?yy:p==='m'?mm:dd)?' selected':''}>${l}</option>`).join('')}</select>`;
 const pad=n=>String(n).padStart(2,'0');
 const inp=`<div class="dt3" style="display:grid;grid-template-columns:1fr 1.6fr 1.2fr;gap:6px">${sel('d','اليوم',Array.from({length:31},(_,i)=>[pad(i+1),String(i+1)]))}${sel('m','الشهر',DT_M.map((n,i)=>[pad(i+1),`${i+1} - ${n}`]))}${sel('y','السنة',years.map(y=>[String(y),String(y)]))}</div>`;
 return `<div class="fld${e?' bad':''}"><label for="${id}">${lab}${f.req?' <i>*</i>':''}</label>${inp}${f.help?`<small>${f.help}</small>`:''}${e?`<div class="er">${e}</div>`:''}</div>`};
document.addEventListener('change',ev=>{const el=ev.target,k=el.dataset&&el.dataset.dk;if(!k||typeof W==='undefined'||!W)return;
 const box=el.closest('.dt3'),g=p=>box.querySelector(`[data-dp="${p}"]`).value,y=g('y'),m=g('m'),dd=g('d');
 let val='';if(y&&m&&dd){const max=new Date(+y,+m,0).getDate();val=`${y}-${m}-${String(Math.min(+dd,max)).padStart(2,'0')}`}
 W.data[k]=val;if(W.err)delete W.err[k]},true);

function startW(cfg){if(S.auth&&S.auth.acct==='biz'&&selfExpired()&&!cfg.free){toast('اشتراكك في قوى منتهي. جدّده من الدفع والمستخدمين ← إدارة الاشتراك',1);return}
 W={cfg,i:0,data:Object.assign({},cfg.init||{}),err:{},gerr:''};NAVOPEN=false;TROPEN=false;closeModal();if(ST)return;if(location.hash==='#wizard')render();else location.hash='#wizard'}
function vWizard(){const c=W.cfg,i=W.i,n=c.steps.length,d=W.data,r=W.result,ns=!!c.noSum,tot=ns?n:n+1;
 const cr=crumbs(c.crumbs||[['#services','الخدمات'],[c.back,c.svcName||'الخدمة'],[null,c.title]]);
 if(r)return cr+vResult(r);
 const names=c.steps.map(s=>s.t).concat(ns?[]:['الملخص']),gerr=W.gerr?`<p class="erm" role="alert">${W.gerr}</p>`:'';
 const body=i===n?`<div class="srows">${c.steps.map((s,j)=>`<div class="srow"><span class="ck">✓</span><b>${s.t}</b><button class="lnk" data-a="wGo" data-x="${j}">تعديل</button></div>`).join('')}</div>${c.sum(d)}${gerr}`:gerr+c.steps[i].f.filter(f=>!f.show||f.show(d)).map(f=>field(f,d,W.err)).join('');
 const last=i===n-1,label=i===n?(c.submitL||'إرسال'):ns&&last?(c.submitL||'إرسال'):(c.steps[i].next||(last?(c.toSum||'الذهاب إلى الملخص'):'الخطوة التالية'));
 return cr+`<div class="ph"><div><h1>${c.title}</h1></div><div class="pa"><a class="b" href="${c.back}">إلغاء</a></div></div>
 <div class="wz"><aside class="wsteps" aria-label="خطوات الخدمة"><p class="sc">خطوة ${i+1} من ${tot}</p><ol>${names.map((s,j)=>`<li class="${j<i?'past':j===i?'cur':''}"><span>${j<i?'✓':j+1}</span><em>${s}</em></li>`).join('')}</ol><div class="wbar"><i style="width:${(i+1)/tot*100}%"></i></div></aside>
 <section class="wcard"><h2>${names[i]}</h2>${body}<div class="wnav">${i>0?'<button data-a="wBack">السابق</button>':''}<button class="pri" data-a="${i===n?'wSubmit':'wNext'}">${label}</button></div></section></div>`}
function vResult(r){return `<div class="res"><span class="rok">✓</span><h1>${r.t}</h1>${r.h||''}${r.pay?payBox(r):''}<div class="btns"><button data-a="wDone" data-x="${r.go}">${r.backL||'العودة للخدمة'}</button></div></div>`}
function payBox(r){const p=S.pays.find(x=>x.id===r.pay);if(!p)return '';
 if(p.st==='مدفوع')return `<div class="paybox"><p class="okm">تم السداد. فاتورة ${p.sadad}</p></div>`;
 if(!r.stage)return `<div class="paybox"><h3>اختر وسيلة الدفع</h3><div class="pm on"><input type="radio" checked tabindex="-1" aria-hidden="true"><span><b>سداد</b><small>يطلع لك رقم فاتورة تدفعه من تطبيق بنكك.</small></span></div><div class="pm dis"><input type="radio" disabled tabindex="-1" aria-hidden="true"><span><b>بطاقة مدى أو ائتمانية</b><small>غير متاحة في المحاكي.</small></span></div><div class="btns"><button class="pri" data-a="paySadad">إصدار رقم سداد</button></div></div>`;
 return `<div class="paybox"><h3>فاتورة سداد</h3>${dl([['رقم الفاتورة',p.sadad],['المفوتر','محاكاة قوى'],['الخدمة',p.svc],['المبلغ',money(p.amt)+' ريال'],['الحالة',p.st]])}<div class="btns"><button class="pri" data-a="payRes" data-x="${p.id}">ادفع الآن (محاكاة البنك)</button><a class="b" href="#svc/pays">ادفع لاحقاً</a></div></div>`}
A.wNext=()=>{const c=W.cfg,s=c.steps[W.i],d=W.data;W.err={};W.gerr='';
 s.f.forEach(f=>{if(f.t==='html'||f.t==='btn'||(f.show&&!f.show(d)))return;const v=d[f.k],empty=v==null||v===''||(Array.isArray(v)&&!v.length)||(f.t==='check'&&!v);
  if(f.req&&empty){W.err[f.k]='هذي الخانة مطلوبة';return}const m=f.v&&f.v(v,d);if(m)W.err[f.k]=m});
 if(!Object.keys(W.err).length&&s.v)W.gerr=s.v(d)||'';
 if(Object.keys(W.err).length||W.gerr)return;
 if(s.after)s.after(d);
 if(c.noSum&&W.i===c.steps.length-1)return A.wSubmit();
 W.i++;scrollTo(0,0)};
A.wBack=()=>{W.i--;W.err={};W.gerr=''};
A.wGo=j=>{W.i=+j;W.err={};W.gerr=''};
A.wSubmit=()=>{const c=W.cfg;W.gerr=c.sumV?c.sumV(W.data)||'':'';if(W.gerr)return;W.result=c.submit(W.data);scrollTo(0,0)};
A.wDone=go=>{W=null;location.hash=go};
A.paySadad=()=>{if(W&&W.result)W.result.stage='sadad'};
A.payRes=pid=>{pay(pid);toast('تم السداد')};
const telV=v=>/^0\d{8,9}$/.test(v||'')?'':'رقم هاتف غير صحيح، مثل 0138123456';
const leaveV=v=>+v<21?'الإجازة السنوية ما تقل عن 21 يوم (المادة 109)':'';
const asEmpTip=e=>`<p class="tip">الموظف يرد من حسابه في قوى أفراد. <button class="lnk" data-a="asEmp" data-x="${e.id}">ادخل كـ${e.name}</button></p>`;
const TPL={'نموذج فني صيانة (تدريبي)':{ctype:'محدد المدة',dur:'سنتين',prob:'90',htype:'يومي',days:6,hours:8,leave:21,wtype:'دوام كامل',scope:'داخل المملكة العربية السعودية'},'نموذج موظف إداري (تدريبي)':{ctype:'غير محدد المدة',prob:'90',htype:'يومي',days:5,hours:8,leave:21,wtype:'دوام كامل',scope:'داخل المملكة العربية السعودية'}};
const CN={svcName:'إدارة عقود العمل',back:'#svc/contracts',gk:'contracts'};
A.newContract=pid=>startW(Object.assign({title:'إنشاء عقد جديد',kind:'contract',init:{ckind:'عقد عمل موحد',input:'تعبئة نموذج جديد خطوة بخطوة',method:'إنشاء عقد مخصص',idn:pid||'',renew:'يتجدد تلقائياً',start:iso(S.day),scope:'داخل المملكة العربية السعودية',wtype:'دوام كامل',htype:'يومي',days:5,hours:8,leave:21,payday:27},steps:[
 {t:'المقدمة',f:[{k:'_i',t:'html',html:()=>'<p>قبل ما تبدأ جهّز: رقم هوية أو إقامة الموظف وتاريخ ميلاده، والعنوان الوطني المختصر للمنشأة وللموظف، وآيبان الموظف.</p><p class="note">بعد الإرسال، الموظف عنده 10 أيام يقبل أو يرفض أو يطلب تعديل من قوى أفراد. وإذا ما رد، ينلغي العقد تلقائياً.</p>'},{k:'ckind',l:'اختر نوع العقد اللي تبي تنشئه',t:'radio',o:[{v:'عقد عمل موحد',l:'عقد العمل الموحد'},{v:'x',l:'أنواع عقود ثانية (غير متاحة في المحاكي)',dis:1}],req:1}]},
 {t:'إعداد العقد',after:d=>{if(d.method==='استخدام أحد النماذج المسبقة'&&TPL[d.tpl])Object.assign(d,TPL[d.tpl])},f:[{k:'input',l:'طريقة إدخال تفاصيل العقد',t:'radio',o:[{v:'تعبئة نموذج جديد خطوة بخطوة',l:'تعبئة نموذج جديد خطوة بخطوة'},{v:'رفع ملف',l:'رفع ملف (غير متاح في المحاكي)',dis:1}],req:1},{k:'method',l:'طريقة إنشاء العقد',t:'radio',o:['إنشاء عقد مخصص','استخدام أحد النماذج المسبقة'],req:1,rr:1},{k:'tpl',l:'اختر النموذج',t:'select',o:Object.keys(TPL),req:1,show:d=>d.method==='استخدام أحد النماذج المسبقة',help:'النموذج يعبي لك فترة العقد والتجربة والساعات والإجازة، وتقدر تعدلها.'}]},
 {t:'معلومات الطرف الأول',f:[{k:'_e',t:'html',html:()=>`<div class="okc"><b>${S.est.name}</b><small>الرقم الوطني الموحد ${S.est.uni}. يمثله في التوقيع: ${me().name}، المفوض.</small></div>`},{k:'eaddr',l:'العنوان الوطني المختصر للمنشأة',t:'text',req:1,dir:'ltr',ph:'ABCD1234',v:addrV,help:'عنوان الفرع الرئيسي في المحاكي: '+mainLoc().short},{k:'ephone',l:'رقم هاتف المنشأة',t:'text',req:1,dir:'ltr',ph:'0138123456',v:telV},{k:'rmob',l:'رقم جوال الممثل',t:'text',req:1,dir:'ltr',ph:'05xxxxxxxx',v:mobV},{k:'email',l:'البريد الإلكتروني الرسمي للمنشأة',t:'text',req:1,dir:'ltr',ph:'hr@example.com',v:emailV}]},
 {t:'معلومات الطرف الثاني',v:d=>d._emp?'':'ابحث عن الموظف أول برقم الهوية وتاريخ الميلاد',f:[{k:'idn',l:'رقم الهوية الوطنية أو الإقامة',t:'text',req:1,dir:'ltr',v:idV},{k:'dob',l:'تاريخ الميلاد',t:'date',req:1},{k:'_s',t:'btn',l:'ابحث عن موظف',act:'findEmp'},{k:'_c',t:'html',html:empCard},{k:'addr',l:'العنوان الوطني المختصر للموظف',t:'text',req:1,dir:'ltr',ph:'ABCD1234',v:addrV,help:'4 حروف إنجليزية و4 أرقام'},{k:'edu',l:'المؤهل التعليمي',t:'select',o:['ثانوي','دبلوم','بكالوريوس أو ما يعادلها','ماجستير'],req:1},{k:'major',l:'التخصص',t:'text',req:1},{k:'mob',l:'رقم جوال الموظف',t:'text',req:1,dir:'ltr',ph:'05xxxxxxxx',v:mobV},{k:'memail',l:'البريد الإلكتروني للموظف',t:'text',req:1,dir:'ltr',v:emailV}]},
 {t:'فترة العقد',f:[{k:'ctype',l:'نوع العقد',t:'radio',o:['محدد المدة','غير محدد المدة'],req:1,rr:1,v:(v,d)=>v==='غير محدد المدة'&&d._emp&&!E(d._emp).saudi?'عقد غير السعودي لازم يكون محدد المدة (المادة 37)':''},{k:'dur',l:'مدة العقد',t:'select',o:['سنة','سنتين','3 سنوات'],show:d=>d.ctype==='محدد المدة',req:1},{k:'start',l:'تاريخ مباشرة الموظف',t:'date',req:1},{k:'renew',l:'خيار تجديد العقد',t:'radio',o:['يتجدد تلقائياً','ينتهي بنهاية المدة'],req:1,show:d=>d.ctype==='محدد المدة'}]},
 {t:'المهنة',v:d=>d._titleOk?'':'اضغط «تأكيد» عشان تتأكد إن المسمى ما يتعارض مع المهنة',f:[{k:'prof',l:'المهنة',t:'select',o:PROFS,req:1,v:profV},{k:'title',l:'المسمى الوظيفي بالعربي',t:'text',req:1},{k:'titleEn',l:'المسمى الوظيفي بالإنجليزي',t:'text',req:1,dir:'ltr'},{k:'_t',t:'btn',l:'تأكيد',act:'checkTitle'},{k:'_m',t:'html',html:d=>d._titleMsg?`<p class="${d._titleOk?'okm':'erm'}">${d._titleMsg}</p>`:''}]},
 {t:'موقع العمل',f:[{k:'scope',l:'نطاق العمل',t:'select',o:['داخل المملكة العربية السعودية','داخل المملكة وخارجها'],req:1},{k:'wloc',l:'مقر العمل',t:'select',o:()=>S.locs.filter(l=>l.on).map(l=>({v:l.id,l:l.name})),req:1},{k:'city',l:'مكان إبرام العقد',t:'select',o:CITIES,req:1},{k:'wtype',l:'نوع العمل',t:'radio',o:['دوام كامل','دوام جزئي'],req:1}]},
 {t:'فترة التجربة (اختياري)',f:[{k:'prob',l:'فترة التجربة بالأيام',t:'number',help:'اتركها فاضية إذا ما فيه فترة تجربة.',v:v=>v===''||v==null?'':+v>180?'فترة التجربة ما تتجاوز 180 يوم (المادة 53)':+v<1?'رقم غير صحيح':''}]},
 {t:'ساعات العمل والراحة الأسبوعية',f:[{k:'htype',l:'نوع ساعات العمل',t:'radio',o:['يومي','أسبوعي'],req:1,rr:1},{k:'days',l:'الحد الأقصى لأيام العمل في الأسبوع',t:'number',req:1,v:v=>+v>6?'لازم راحة أسبوعية 24 ساعة متصلة على الأقل (المادة 104)':+v<1?'رقم غير صحيح':''},{k:'hours',l:d=>d.htype==='أسبوعي'?'ساعات العمل في الأسبوع':'ساعات العمل في اليوم',t:'number',req:1,v:(v,d)=>d.htype==='أسبوعي'?(+v>48?'الحد 48 ساعة في الأسبوع (المادة 98)':+v<1?'رقم غير صحيح':''):(+v>8?'الحد 8 ساعات في اليوم (المادة 98)':+v<1?'رقم غير صحيح':'')}]},
 {t:'الإجازات السنوية',f:[{k:'leave',l:'عدد أيام الإجازة السنوية',t:'number',req:1,v:leaveV,help:'21 يوم على الأقل، و30 يوم إذا أكمل 5 سنوات عند صاحب العمل (المادة 109).'}]},
 {t:'الأجر والمزايا',f:[{k:'basic',l:'الراتب الأساسي الشهري',t:'number',req:1,v:v=>+v>0?'':'أدخل الراتب الأساسي'},{k:'hous',l:'بدل السكن (إن وجد)',t:'number'},{k:'trans',l:'بدل النقل (إن وجد)',t:'number'},{k:'payday',l:'تاريخ الاستحقاق الشهري',t:'number',req:1,v:v=>+v>=1&&+v<=31?'':'يوم بين 1 و31',help:'يوم دفع الراتب من كل شهر'}]},
 {t:'معلومات الحساب البنكي للطرف الثاني',f:[{k:'iban',l:'رقم الآيبان',t:'text',req:1,dir:'ltr',rr:1,ph:'SA0000000000000000000000',v:ibanV,help:'استخدم آيبان وهمي، مثل SA0380000000608010167519'},{k:'_b',t:'html',html:d=>d.iban&&!ibanV(d.iban)?`<p class="okm">البنك: ${bankOf(d.iban.replace(/\s/g,'').toUpperCase())}</p>`:''}]},
 {t:'شروط إضافية',f:[{k:'terms',l:'شروط مخصصة في العقد (اختياري)',t:'textarea'}]}],
 sum:d=>contractDoc(E(d._emp),d)+field({k:'ack',l:'أقر إن البيانات صحيحة، وإني راجعت العقد قبل إرساله',t:'check'},d,W.err),
 sumV:d=>d.ack?'':'وافق على الإقرار أول',submitL:'إنشاء العقد وإرساله',
 submit:d=>{const e=E(d._emp);sendContract(e.id,d);return{t:'تم إنشاء العقد وإرساله',h:`<p>رقم العقد: <b>${e.c.ref}</b></p><p>الحالة: بانتظار موافقة الموظف خلال 10 أيام.</p>${asEmpTip(e)}`,go:'#svc/contracts'}}},CN));
const UPDR=['مراجعة العقد بالكامل','تحديث تاريخ بدء العقد','تحديث بيانات الموظف','تحديث الأجر والمزايا','تحديث المهنة','تحديث بنود العقد'];
function updVals(d,e){const r=d.reason||'',v={};if(/بالكامل|تاريخ/.test(r))v.start=d.start;if(/بالكامل|بيانات/.test(r)){v.mob=d.mob;v.memail=d.memail}if(/بالكامل|الأجر/.test(r)){v.basic=+d.basic;v.hous=+d.hous||0;v.trans=+d.trans||0}
 if(/بالكامل|المهنة/.test(r)){v.title=d.title;if(e.saudi)v.prof=d.prof}if(/بالكامل|بنود/.test(r)){if(e.c.type==='محدد المدة')v.dur=d.dur;v.leave=+d.leave}return v}
A.upd=id=>{const e=E(id),c=e.c,re=c.st==='طلب تعديل من الموظف',RX=x=>d=>x.test(d.reason||'');startW(Object.assign({title:(re?'تعديل عقد ':'تحديث عقد ')+e.name,init:{reason:re?'مراجعة العقد بالكامل':'',basic:c.basic??e.basic,hous:c.hous??e.hous,trans:c.trans??e.trans,title:c.title||e.prof,start:c.start||iso(S.day),mob:c.mob||'',memail:c.memail||'',dur:c.dur||'سنة',leave:c.leave||21,prof:e.prof},steps:[
 {t:'بدء التحديث',next:'بدء التحديث',f:[{k:'_i',t:'html',html:()=>re?'<p class="tip">الموظف طلب تعديل على العقد. عدّل اللي يحتاج، والعقد يرجع له يراجعه من جديد.</p>':'<p>التحديث يروح للموظف يراجعه، وعنده 10 أيام يقبله أو يرفضه. والعقد الحالي يبقى ساري لين يرد.</p>'},{k:'reason',l:'اختر سبب تحديث العقد',t:'radio',o:UPDR,req:1}]},
 {t:'تحديث البيانات',f:[{k:'start',l:'تاريخ بدء العقد',t:'date',req:1,show:RX(/بالكامل|تاريخ/)},{k:'mob',l:'جوال الموظف',t:'text',dir:'ltr',req:1,v:mobV,show:RX(/بالكامل|بيانات/)},{k:'memail',l:'بريد الموظف',t:'text',dir:'ltr',req:1,v:emailV,show:RX(/بالكامل|بيانات/)},
  {k:'basic',l:'الراتب الأساسي',t:'number',req:1,v:v=>+v>0?'':'أدخل الراتب',show:RX(/بالكامل|الأجر/)},{k:'hous',l:'بدل السكن',t:'number',show:RX(/بالكامل|الأجر/)},{k:'trans',l:'بدل النقل',t:'number',show:RX(/بالكامل|الأجر/)},
  {k:'prof',l:'المهنة',t:'select',o:PROFS,req:1,show:d=>e.saudi&&/بالكامل|المهنة/.test(d.reason||'')},{k:'title',l:'المسمى الوظيفي',t:'text',req:1,show:RX(/بالكامل|المهنة/),help:e.saudi?'':'مهنة الموظف الوافد نفسها تتغير من خدمة إدارة المهن.'},
  {k:'dur',l:'مدة العقد',t:'select',o:['سنة','سنتين','3 سنوات'],req:1,show:d=>c.type==='محدد المدة'&&/بالكامل|بنود/.test(d.reason||'')},{k:'leave',l:'أيام الإجازة السنوية',t:'number',req:1,v:leaveV,show:RX(/بالكامل|بنود/)}]}],
 sum:d=>{const v=updVals(d,e);return dl(Object.keys(v).map(k=>[UPDL[k]||k,typeof v[k]==='number'?money(v[k]):String(v[k])]))+'<p class="note">'+(re?'العقد يرجع للموظف يراجعه من جديد.':'التحديث يروح للموظف، وعنده 10 أيام يقبله أو يرفضه.')+'</p>'},
 submitL:'تحديث العقد',submit:d=>{const v=updVals(d,e);
  if(re){if(v.prof&&e.saudi)c.prof=v.prof;Object.assign(c,v,{st:'بانتظار موافقة الموظف',sent:S.day});log('عدّلت عقد '+e.name+' وأعدت إرساله')}else{c.upd=v;c.st='بانتظار موافقة الموظف على التحديث';c.updSent=S.day;log('أرسلت تحديث عقد '+e.name+' للموظف')}
  save();return{t:'تم إرسال '+(re?'العقد المعدّل':'التحديث')+' للموظف',h:asEmpTip(e),go:'#svc/contracts'}}},CN))};
const TERM_R=['اتفاق الطرفين (المادة 74)','انتهاء مدة العقد المحدد','إنهاء لسبب مشروع مع الإشعار (المادة 75)','فسخ العقد دون مكافأة أو إشعار (المادة 80)'];
A.term=id=>startW(Object.assign({title:'إنهاء عقد العمل',crumbs:[['#services','الخدمات'],['#svc/contracts','إدارة عقود العمل'],['#cdet/'+id,'تفاصيل العقد'],[null,'إنهاء العقد']],init:{eid:id},steps:[
 {t:'الموظف',f:[{k:'eid',l:'اختر الموظف لإتمام إنهاء العقد',t:'radio',o:()=>active().filter(x=>x.c.st==='موثق').map(x=>({v:x.id,l:x.name+' ('+x.prof+')'})),req:1}]},
 {t:'سبب الإنهاء',f:[{k:'reason',l:'سبب إنهاء العقد',t:'select',o:TERM_R,req:1,rr:1,v:(v,d)=>/^انتهاء مدة/.test(v)&&E(d.eid).c.type!=='محدد المدة'?'هذا السبب للعقد المحدد المدة بس':''},{k:'_n',t:'html',html:d=>/^اتفاق/.test(d.reason||'')?'<p class="note">الإنهاء باتفاق الطرفين يحتاج موافقة الموظف من قوى أفراد.</p>':''}]}],
 sum:d=>{const x=E(d.eid);return dl([['الموظف',x.name+' ('+x.id+')'],['المهنة',x.prof],['سبب الإنهاء',d.reason]])+'<p class="note">بعد الإنهاء: المخالصة ومكافأة نهاية الخدمة في مدتها النظامية'+(x.saudi?'':'، وخروج نهائي أو نقل خدمات')+'.</p>'+field({k:'ack',l:'قرأت الشروط والأحكام، وأقر بصحة البيانات',t:'check'},d,W.err)},
 sumV:d=>d.ack?'':'وافق على الشروط والأحكام أول',submitL:'تقديم طلب إنهاء عقد',
 submit:d=>{const x=E(d.eid);termRequest(d.eid,d.reason);const pend=x.c.st==='بانتظار موافقة الموظف على الإنهاء';return{t:pend?'انرسل طلب الإنهاء للموظف':'انتهى العقد',h:pend?'<p>الموظف يوافق أو يرفض من قوى أفراد.</p>'+asEmpTip(x):`<p>${x.name}: انتهى العقد (${d.reason}).</p>`,go:'#svc/contracts'}}},CN));
A.resendAll=()=>{const L=active().filter(e=>e.c.st==='ملغى (لم يتم الرد)');if(!L.length)return toast('ما فيه عقود ملغاة');startW(Object.assign({title:'إعادة إرسال العقود الملغاة',init:{ids:L.map(e=>e.id)},steps:[{t:'العقود الملغاة',f:[{k:'ids',l:'العقود اللي بتنرسل من جديد',t:'checks',o:()=>L.map(e=>({v:e.id,l:e.name})),req:1}]}],
 sum:d=>`<ul class="plain">${d.ids.map(id=>`<li>${E(id).name}</li>`).join('')}</ul>`+field({k:'ack',l:'قرأت العقود وأوافق على إعادة إرسالها',t:'check'},d,W.err),sumV:d=>d.ack?'':'وافق على الإقرار أول',submitL:'إعادة إرسال العقود',
 submit:d=>{d.ids.forEach(id=>{const e=E(id);e.c.st='بانتظار موافقة الموظف';e.c.sent=S.day});log('أعدت إرسال '+d.ids.length+' عقد ملغى بشكل جماعي');save();return{t:'انرسلت العقود',h:'<p>كل موظف عنده 10 أيام يرد من جديد.</p>',go:'#svc/contracts'}}},CN))};
A.resend=id=>{const e=E(id);e.c.st='بانتظار موافقة الموظف';e.c.sent=S.day;log('أعدت إرسال عقد '+e.name);save();toast('انرسل العقد من جديد')};
A.withdraw=id=>{const e=E(id);modal(`<h3>سحب عقد ${e.name}؟</h3><p>العقد ينسحب قبل ما يرد الموظف، وتقدر تنشئه من جديد بعد التعديل.</p>`,[['سحب العقد',()=>{e.c={st:'لا يوجد'};log('سحبت عقد '+e.name+' قبل رده');save();toast('انسحب العقد')},'dng'],['إلغاء',X]])};
A.exportC=()=>{modal(`<h3>تصدير إلى ملفات اكسل</h3><p>في المنصة ينزل ملف Excel فيه كل العقود. وهذي معاينة محتواه:</p><table class="tb2"><thead><tr><th>الموظف</th><th>المهنة</th><th>الحالة</th></tr></thead><tbody>${S.emps.map(e=>`<tr><td>${e.name}<small>${e.id}</small></td><td>${e.c.prof||e.prof}</td><td>${chip(e.c.st)}</td></tr>`).join('')}</tbody></table><p class="note">التنزيل نفسه غير متاح في المحاكي.</p>`,[['إغلاق',X]])};
function feeTable(ids,mo){if(!mo||!ids||!ids.length)return '<p class="note">اختر الموظفين والمدة عشان تطلع الرسوم.</p>';const f=permitFees(ids,mo),tot=f.reduce((s,x)=>s+x.fee+x.levy,0),m=M();
 return `<table class="tb2"><thead><tr><th>الموظف</th><th>رسم الرخصة</th><th>المقابل المالي</th></tr></thead><tbody>${f.map(x=>`<tr><td>${x.name}</td><td>${money(x.fee)}</td><td>${money(x.levy)}<small>${x.rate} × ${mo} شهر</small></td></tr>`).join('')}</tbody></table><p class="tot">الإجمالي: <b>${money(tot)} ريال</b></p>
 <p class="note">المحاكي يطبق ${f[0].rate} ريال شهرياً لأن الوافدين (${m.ex.length}) ${m.ex.length>m.sa.length?'أكثر من':'ما يزيدون على'} السعوديين (${m.sa.length})، ورسم الرخصة 100 ريال للسنة بنسبة المدة.</p>`}
const MOL={3:'3 أشهر',6:'6 أشهر',9:'9 أشهر',12:'12 شهراً'};
A.newPermit=pid=>{if(M().redLong)return toast('الخدمة موقوفة: المنشأة في النطاق الأحمر 4 أسابيع متصلة',1);startW({title:'إصدار أو تجديد رخص العمل',svcName:'رخص العمل',back:'#svc/permits',gk:'permits',init:{ids:pid?[pid]:[]},steps:[
 {t:'اختيار الموظفين',f:[{k:'ids',l:'اختر الموظف أو الموظفين',t:'checks',o:()=>M().ex.map(e=>({v:e.id,l:e.name+'، '+wpS(e).l})),req:1}]},
 {t:'مدة رخصة العمل',f:[{k:'mo',l:'فترة الصلاحية',t:'radio',o:['3','6','9','12'],ol:x=>MOL[x],req:1,help:'اختر الفترة اللي تناسب احتياج عملك.'}]},
 {t:'تفاصيل الرسوم',f:[{k:'_f',t:'html',html:d=>feeTable(d.ids,+d.mo)}]}],
 toSum:'الخطوة التالية',sum:d=>feeTable(d.ids,+d.mo)+'<p class="note">بعد تقديم الطلب تختار وسيلة الدفع، والرخصة تتحدث بعد السداد.</p>',
 submitL:'تقديم الطلب',submit:d=>{const tot=permitFees(d.ids,+d.mo).reduce((s,x)=>s+x.fee+x.levy,0),p=newPay('رخص عمل: '+d.ids.map(id=>E(id).name).join('، ')+' ('+MOL[d.mo]+')',tot,{k:'wp',ids:d.ids,mo:+d.mo});return{t:'تم تقديم الطلب',h:`<p>المبلغ المطلوب: <b>${money(tot)} ريال</b></p>`,pay:p.id,go:'#svc/permits'}}})};
A.newVisa=()=>{if(!visaC(M()).every(r=>r[1]))return toast('شروط الخدمة ناقصة. شوفها في صفحة الخدمة',1);startW({title:'إصدار تأشيرة عمل دائمة',svcName:'تأشيرات العمل الفوري',back:'#svc/visas',gk:'visas',init:{g:'ذكر',n:1},steps:[
 {t:'تعليمات الخدمة',next:'ابدأ بإنشاء التأشيرات',f:[{k:'_i',t:'html',html:()=>'<ul class="plain"><li>التأشيرة الدائمة لموظف غير سعودي، ورسمها 2,000 ريال للتأشيرة الوحدة.</li><li>المبلغ ينخصم تلقائياً من رصيد المنشأة في وزارة الداخلية.</li><li>بعد الإصدار تكمل باقي الإجراءات عند وزارة الداخلية.</li></ul>'},{k:'read',l:'قرأت تعليمات الخدمة',t:'check',req:1}]},
 {t:'تفاصيل التأشيرات',f:[{k:'prof',l:'المهنة',t:'select',o:PROFS.filter(p=>!SAUDI_ONLY.includes(p)),req:1},{k:'nat',l:'الجنسية',t:'select',o:NATS,req:1},{k:'g',l:'الجنس',t:'radio',o:['ذكر','أنثى'],req:1},{k:'n',l:'عدد التأشيرات',t:'number',req:1,v:v=>{const m=M();return +v<1?'العدد 1 على الأقل':+v>m.recruit?'العدد أكبر من رصيد الاستقطاب ('+m.recruit+')':S.est.moi<2000*v?'رصيد الداخلية ما يكفي':''}}]}],
 toSum:'الذهاب للملخص',sum:d=>dl([['المهنة',d.prof],['الجنسية',d.nat],['الجنس',d.g],['العدد',d.n],['إجمالي رسوم وزارة الداخلية',money(2000*d.n)+' ريال'],['رصيد الداخلية بعد الخصم',money(S.est.moi-2000*d.n)+' ريال']])+'<p class="note">المبلغ ينخصم تلقائياً بعد إرسال الطلب.</p>',
 submitL:'إرسال الطلب',submit:d=>{const v=issueVisa(d);return{t:'تم إصدار التأشيرات',h:`<p>رقم الطلب: <b>${v.id}</b></p><p>انخصم ${money(2000*v.n)} ريال من رصيد الداخلية.</p><p class="note">الجاي في الواقع: باقي الإجراءات عند وزارة الداخلية. وبعد وصول العامل: الفحص الطبي، والتأمين الصحي، ورخصة العمل، والإقامة.</p>`,go:'#svc/visas'}}})};
A.cancelVisa=id=>modal('<h3>إلغاء التأشيرة؟</h3><p>الرسوم ترجع لحساب المنشأة البنكي، ورصيد الاستقطاب يتحدث.</p>',[['إلغاء التأشيرة',()=>{cancelVisa(id);toast('انلغت التأشيرة')},'dng'],['رجوع',X]]);
WA.findCand=d=>{d._cid=null;d._cerr='';const id=(d.iq||'').trim();if(!/^2\d{9}$/.test(id)){d._cerr='رقم الإقامة 10 أرقام ويبدأ بـ 2';return}const c=cand(id);
 if(!c)d._cerr='ما لقينا موظف بهذا الرقم';else if(c.dob!==d.dob)d._cerr='تاريخ الميلاد ما يطابق';
 else if(S.transfers.some(t=>t.cid===c.id&&!['ملغى','مرفوض من الموظف'].includes(t.st))||(d._added||[]).includes(c.id))d._cerr='فيه طلب نقل سابق لهذا الموظف';
 else if(c.ind&&S.est.industrial)d._cerr='ما يصير النقل: المنشأتين نشاطهم صناعي';else d._cid=c.id};
WA.addCand=d=>{if(!d._cid)return;d._added=(d._added||[]).concat(d._cid);d._cid=null;d.iq='';d.dob=''};
const candCard=d=>{let h='';if(d._cid){const c=cand(d._cid);h+=`<div class="okc"><b>${c.name}</b><small>${c.nat}، ${c.prof}، من ${c.from}</small><small>${c.wp<S.day?'رخصته منتهية وما جددها صاحب عمله، فالنقل مباشر بدون موافقة صاحب العمل الحالي.':'رخصته سارية، فالنقل يحتاج موافقته وموافقة صاحب العمل الحالي.'}</small>${c.ind?'<small>منشأته صناعية ومنشأتك مقاولات، فالنقل مسموح.</small>':''}<button class="pri" data-a="addCand">إضافة موظف لطلب النقل</button></div>`}else if(d._cerr)h+=`<p class="erm">${d._cerr}</p>`;
 const L=d._added||[];if(L.length)h+=`<p class="okm">في طلب النقل: ${L.map(id=>cand(id).name).join('، ')}</p>`;return h};
A.newOtherTransfer=()=>{if(!trC(M()).every(r=>r[1]))return toast('شروط الخدمة ناقصة. شوفها في صفحة الخدمة',1);startW({title:'نقل موظف من منشأة أخرى',svcName:'نقل الخدمات',back:'#svc/transfer',gk:'transfer',init:{type:'موظف من منشأة أخرى'},steps:[
 {t:'المنشأة',f:[{k:'est',l:'المنشأة اللي بينتقل لها الموظف',t:'select',o:[S.est.name],req:1}]},
 {t:'البحث عن الموظف',v:d=>(d._added||[]).length?'':'أضف موظف واحد على الأقل لطلب النقل',f:[{k:'iq',l:'رقم إقامة الموظف',t:'text',dir:'ltr'},{k:'dob',l:'تاريخ الميلاد (ميلادي)',t:'date'},{k:'_b',t:'btn',l:'البحث عن موظف',act:'findCand'},{k:'_c',t:'html',html:candCard}]}],
 toSum:'انتقل إلى الملخص',
 sum:d=>{const L=d._added,m=M();return `<div class="tw"><table class="tb"><thead><tr><th>الموظف</th><th>المنشأة الحالية</th><th>نوع النقل</th></tr></thead><tbody>${L.map(id=>{const c=cand(id);return `<tr><td>${c.name}<small>${c.id}</small></td><td>${c.from}</td><td>${c.wp<S.day?'نقل مباشر':'نقل عادي'}</td></tr>`}).join('')}</tbody></table></div>`+dl([['إجمالي رسوم النقل',money(2000*L.length)+' ريال (مبلغ تدريبي)'],['رصيد الاستقطاب المسموح به',m.recruit]])},
 sumV:d=>d._added.length>M().recruit?'رصيد الاستقطاب ما يكفي لهذا العدد':'',
 submitL:'تقديم طلب النقل',submit:d=>{const T=d._added.map(cid=>{const c=cand(cid),t={id:ref('TR'),cid,st:'بانتظار موافقة الموظف',d:S.day,direct:c.wp<S.day};S.transfers.unshift(t);log('قدّمت طلب نقل '+c.name+' ('+t.id+')');return t});save();
  return{t:'تم تقديم طلب النقل',h:`<p>${T.map(t=>t.id).join('، ')}</p><p>الحالة: بانتظار موافقة الموظف من قوى أفراد.</p><p class="tip"><button class="lnk" data-a="asEmp" data-x="${T[0].cid}">ادخل كـ${cand(T[0].cid).name}</button> ووافق على العرض.</p>`,go:'#svc/transfer'}}})};
A.trView=id=>{const t=S.transfers.find(x=>x.id===id),c=cand(t.cid);modal(`<h3>طلب النقل ${t.id}</h3>${dl([['الموظف',c.name+' ('+c.id+')'],['الجنسية',c.nat],['المهنة',c.prof],['المنشأة الحالية',c.from],['نوع النقل',t.direct?'نقل مباشر':'نقل عادي'],['الحالة',t.st],['تاريخ الطلب',fmt(t.d)]])}<p class="note">المراحل: موافقة الموظف${t.direct?'':'، ثم موافقة صاحب العمل الحالي'}، ثم سداد الرسوم، ثم وزارة الداخلية لين 14 يوم.</p>`,[['إغلاق',X]])};
A.trOwner=id=>{const t=S.transfers.find(x=>x.id===id);trNext(t);toast('وافق صاحب العمل الحالي، وطلعت فاتورة رسوم النقل')};
A.trCancel=id=>{const t=S.transfers.find(x=>x.id===id);modal(`<h3>إلغاء طلب النقل ${t.id}؟</h3>`,[['إلغاء الطلب',()=>{t.st='ملغى';log('ألغيت طلب نقل '+cand(t.cid).name);save();toast('انلغى الطلب')},'dng'],['رجوع',X]])};
function profStepV(d){let bad=false;d.ids.forEach(id=>{const e=E(id),k='np_'+id,v=d[k];let m='';if(!v)m='اختر المهنة';else if(v===e.prof)m='نفس مهنته الحالية';else if(!e.saudi&&SAUDI_ONLY.includes(v))m='المهنة مقصورة على السعوديين (قائمة تدريبية)';if(m){W.err[k]=m;bad=true}});
 if(bad)return 'راجع المهن المختارة';if(d.ids.some(id=>ENG(d['np_'+id]))&&!d.sce)return 'أقر بالاعتماد المهني للمهن الهندسية';return ''}
const PRN={svcName:'إدارة المهن',back:'#svc/prof',gk:'prof'};
A.newProf=pid=>{if(!profC(M()).every(r=>r[1]))return toast('شروط الخدمة ناقصة. شوفها في صفحة إدارة المهن',1);startW(Object.assign({title:'تغيير المهنة',init:{ids:pid?[pid]:[]},steps:[
 {t:'ابدأ العملية',next:'ابدأ العملية',f:[{k:'_i',t:'html',html:()=>'<ul class="plain"><li>طلب تغيير المهنة يروح للموظف يوافق عليه من قوى أفراد.</li><li>المهنة الجديدة ما تكون مقصورة على السعوديين إذا الموظف وافد.</li><li>المهن الهندسية تحتاج اعتماد مهني ساري من الهيئة السعودية للمهندسين.</li><li>في المنصة التغيير ممكن يكون له رسوم. في المحاكي بدون رسوم.</li></ul>'}]},
 {t:'اختيار الموظفين',f:[{k:'ids',l:'حدد الموظف',t:'checks',o:()=>active().filter(e=>!S.profReqs.some(r=>r.eid===e.id&&r.st==='بانتظار موافقة الموظف')).map(e=>({v:e.id,l:e.name+' ('+e.prof+')'})),req:1}]},
 {t:'المهنة الجديدة',v:profStepV,f:[{k:'_p',t:'html',html:d=>d.ids.map(id=>{const e=E(id),k='np_'+id;return `<div class="fld${W.err[k]?' bad':''}"><label for="f_${k}">اختر مهنة صحيحة: ${e.name} <small>(الحالية: ${e.prof})</small></label><select id="f_${k}" data-k="${k}"><option value="">قائمة المهن</option>${PROFS.map(p=>`<option${d[k]===p?' selected':''}>${p}</option>`).join('')}</select>${W.err[k]?`<div class="er">${W.err[k]}</div>`:''}</div>`}).join('')},{k:'sce',l:'أقر إن الموظفين اللي مهنتهم الجديدة هندسية عندهم اعتماد مهني ساري من الهيئة السعودية للمهندسين',t:'check',show:d=>d.ids.some(id=>ENG(d['np_'+id]))}]}],
 toSum:'الانتقال إلى الملخص',
 sum:d=>`<div class="tw"><table class="tb"><thead><tr><th>الموظف</th><th>المهنة الحالية</th><th>المهنة الجديدة</th></tr></thead><tbody>${d.ids.map(id=>`<tr><td>${E(id).name}</td><td>${E(id).prof}</td><td>${d['np_'+id]}</td></tr>`).join('')}</tbody></table></div><details class="more"><summary>إظهار المزيد</summary><p>بعد تقديم الطلب، الموظف يشوفه في قوى أفراد ويقبله أو يرفضه. والمهنة تتغير بعد موافقته.</p></details>`+field({k:'agree',l:'أقرأ وأوافق على ما يلي: البيانات صحيحة، والموظف بيوافق على التغيير من حسابه',t:'check'},d,W.err),
 sumV:d=>d.agree?'':'ضع علامة على «أقرأ وأوافق على ما يلي» أول',submitL:'تقديم الطلب',
 submit:d=>{requestProf(d.ids.map(id=>({id,np:d['np_'+id]})));const e=E(d.ids[0]);return{t:'تم تقديم طلب تغيير المهنة',h:'<p>الطلب بانتظار موافقة الموظف من قوى أفراد.</p>'+asEmpTip(e),go:'#svc/prof',backL:'العودة إلى إدارة المهن'}}},PRN))};
A.fixProf=id=>{if(!profC(M()).every(r=>r[1]))return toast('شروط الخدمة ناقصة. شوفها في صفحة إدارة المهن',1);const e=E(id);startW(Object.assign({title:'تصحيح مهنة '+e.name,init:{},steps:[
 {t:'المهنة الصحيحة',v:d=>d._ok?'':'اضغط «تأكيد» بعد ما تختار المهنة',f:[{k:'_c',t:'html',html:()=>`<p>المهنة الحالية «${e.prof}» عامة، وما تطابق التصنيف السعودي الموحد للمهن.</p>`},{k:'np',l:'اختر مهنة صحيحة',t:'select',o:FIX[e.prof]||PROFS,req:1},{k:'_b',t:'btn',l:'تأكيد',act:'fixOk'},{k:'_m',t:'html',html:d=>d._ok?'<p class="okm">اخترت: '+d.np+'</p>':''}]}],
 toSum:'الخطوة التالية',sum:d=>dl([['الموظف',e.name],['المهنة الحالية',e.prof],['المهنة الصحيحة',d.np],['الرسوم','بدون رسوم']])+'<details class="more"><summary>إظهار المزيد</summary><p>التصحيح متاح لمهن محددة، ويطابق المهنة مع التصنيف السعودي الموحد للمهن.</p></details>'+field({k:'agree',l:'أوافق على الشروط والأحكام',t:'check'},d,W.err),
 sumV:d=>d.agree?'':'وافق على الشروط والأحكام أول',submitL:'تقديم الطلب',submit:d=>{correctProf(id,d.np);return{t:'تم تصحيح المهنة',h:`<p>${e.name}: ${d.np}</p>`,go:'#svc/prof',backL:'العودة إلى إدارة المهن'}}},PRN))};
WA.fixOk=d=>{d._ok=!!d.np};
const locIntro=h=>({t:'تعليمات الخدمة',next:'بدء الخدمة',f:[{k:'_i',t:'html',html:()=>h}]});
const otpF=d=>`<div class="otp"><p>أدخل رمز التحقق المرسل لرقم جوالك</p><input type="text" data-k="otp" dir="ltr" inputmode="numeric" maxlength="4" value="${esc(d.otp)}" aria-label="رمز التحقق"><small>الرمز في المحاكي: 4821</small></div>`;
const otpV=d=>d.otp==='4821'?'':'رمز التحقق غير صحيح';
const LOCN={svcName:'إدارة مواقع المنشأة',back:'#svc/locs',gk:'locs'};
A.newLoc=()=>startW(Object.assign({title:'إضافة موقع جديد',init:{method:'يدوي',acts:[]},steps:[
 locIntro('<ul class="plain"><li>تقدر تضيف الموقع من رخص بلدي، أو يدوياً.</li><li>بعد الإضافة تقدر تعيّنه فرع رئيسي، وتعيّن عليه الموظفين.</li><li>بيوصلك رمز تحقق على جوالك عشان تأكد الإضافة.</li></ul>'),
 {t:'طريقة الإضافة',f:[{k:'method',l:'كيف تبي تضيف الموقع؟',t:'radio',o:[{v:'يدوي',l:'أضف الموقع بشكل يدوي'},{v:'بلدي',l:'من رخص بلدي (غير متاح في المحاكي)',dis:1}],req:1}]},
 {t:'النشاط الاقتصادي',f:[{k:'act',l:'النشاط الرئيسي للموقع',t:'select',o:ACTS,req:1},{k:'acts',l:'الأنشطة الثانوية',t:'checks',o:ACTS}]},
 {t:'بيانات الموقع',f:[{k:'name',l:'اسم الموقع',t:'text',req:1,help:'يظهر لمستخدمين الحساب'},{k:'desc',l:'وصف الموقع',t:'text'},{k:'short',l:'العنوان المختصر',t:'text',req:1,dir:'ltr',ph:'ABCD1234',v:addrV,help:'وفي المنصة تقدر تحدده من الخريطة'}]}],
 toSum:'الذهاب للملخص',sum:d=>dl([['الاسم',d.name],['الوصف',d.desc||'لا يوجد'],['النشاط الرئيسي',d.act],['الأنشطة الثانوية',(d.acts||[]).join('، ')||'لا يوجد'],['العنوان المختصر',d.short.toUpperCase()]])+otpF(d),
 sumV:otpV,submitL:'تأكيد إضافة الموقع',submit:d=>{const l=addLoc(d);return{t:'تمت إضافة الموقع',h:`<p>${l.name}</p><p class="tip">تقدر تعيّنه فرع رئيسي، وتعيّن عليه الموظفين من قائمة الإجراءات جنب الموقع.</p>`,go:'#svc/locs'}}},LOCN));
A.assignLoc=lid=>{const l=S.locs.find(x=>x.id===lid);startW(Object.assign({title:'تعيين موظف (موظفين)',init:{ids:active().filter(e=>!e.loc).map(e=>e.id)},noSum:true,submitL:'تعيين موظف (موظفين)',steps:[
 locIntro(`<p>بتعيّن موظفين على «${l.name}». تعيين الموظفين على مواقعهم شرط للتأشيرات ولخدمة المخالفات.</p>`),
 {t:'اختيار الموظفين',f:[{k:'ids',l:'اختر الموظفين اللي يشتغلون في هذا الموقع',t:'checks',o:()=>active().map(e=>({v:e.id,l:e.name+' ('+(e.loc?S.locs.find(x=>x.id===e.loc).name:'بدون موقع')+')'})),req:1}]}],
 submit:d=>{assign(d.ids,lid);return{t:'تم تعيين الموظفين',h:`<p>${d.ids.length} موظف على «${l.name}».</p>`,go:'#svc/locs'}}},LOCN))};
A.setMain=lid=>{const l=S.locs.find(x=>x.id===lid);modal(`<h3>تعيين كفرع رئيسي</h3><p>بيصير «${l.name}» الفرع الرئيسي بدل «${mainLoc().name}».</p>`,[['تأكيد التعيين',()=>{S.locs.forEach(x=>x.main=x.id===lid);log('عيّنت الفرع الرئيسي: '+l.name);save();toast('صار الفرع الرئيسي')},'pri'],['إلغاء',X]])};
A.deact=lid=>{const l=S.locs.find(x=>x.id===lid),n=active().filter(e=>e.loc===lid).length;if(l.main)return toast('ما تقدر تلغي تنشيط الفرع الرئيسي. عيّن فرع رئيسي ثاني أول',1);if(n)return toast('فيه '+n+' موظف على الموقع. انقلهم لموقع ثاني أول',1);
 modal(`<h3>إلغاء تنشيط الموقع</h3><p>«${l.name}» بيصير غير نشط، وتقدر تعيد تنشيطه بعدين.</p>`,[['إلغاء تنشيط الموقع',()=>{l.on=false;log('ألغيت تنشيط موقع: '+l.name);save();toast('انلغى تنشيط الموقع')},'dng'],['رجوع',X]])};
A.react=lid=>{const l=S.locs.find(x=>x.id===lid);startW(Object.assign({title:'إعادة تنشيط '+l.name,init:{act:l.act,acts:(l.acts||[]).slice(),short:l.short},steps:[
 locIntro('<p>تقدر تعدّل الأنشطة والعنوان قبل ما تعيد تنشيط الموقع، أو تخليها مثل ما هي.</p>'),
 {t:'الأنشطة الرئيسية',f:[{k:'act',l:'النشاط الرئيسي',t:'select',o:ACTS,req:1}]},{t:'الأنشطة الثانوية',f:[{k:'acts',l:'الأنشطة الثانوية',t:'checks',o:ACTS}]},{t:'العنوان',f:[{k:'short',l:'العنوان المختصر',t:'text',req:1,dir:'ltr',v:addrV}]}],
 toSum:'انتقل للملخص',sum:d=>dl([['الموقع',l.name],['النشاط الرئيسي',d.act],['العنوان',d.short.toUpperCase()]])+otpF(d),sumV:otpV,submitL:'إعادة تنشيط الموقع',
 submit:d=>{Object.assign(l,{on:true,act:d.act,acts:d.acts||[],short:d.short.trim().toUpperCase()});log('أعدت تنشيط موقع: '+l.name);save();return{t:'تم تنشيط الموقع',h:'',go:'#svc/locs'}}},LOCN))};
A.updLoc=lid=>{const l=S.locs.find(x=>x.id===lid);startW(Object.assign({title:'تحديث '+l.name,init:{act:l.act,acts:(l.acts||[]).slice(),short:l.short},steps:[
 locIntro('<p>تقدر تحدّث نشاط الموقع، أو عنوانه، أو الاثنين.</p>'),
 {t:'تحديث النشاط',f:[{k:'act',l:'النشاط الجديد',t:'select',o:ACTS,req:1},{k:'acts',l:'الأنشطة الاقتصادية الفرعية',t:'checks',o:ACTS}]},{t:'العنوان',f:[{k:'short',l:'العنوان المختصر',t:'text',req:1,dir:'ltr',v:addrV,help:'عدّله إذا تبي'}]}],
 toSum:'الذهاب للملخص',sum:d=>dl([['النشاط',d.act],['الأنشطة الفرعية',(d.acts||[]).join('، ')||'لا يوجد'],['العنوان',d.short.toUpperCase()]])+otpF(d),sumV:otpV,submitL:'تأكيد تحديث موقع المنشأة',
 submit:d=>{Object.assign(l,{act:d.act,acts:d.acts||[],short:d.short.trim().toUpperCase()});log('حدّثت موقع: '+l.name);save();return{t:'تم تحديث الموقع',h:'',go:'#svc/locs'}}},LOCN))};
A.certIssue=t=>{const m=M(),c=certC(t,m),ok=c.every(r=>r[1]);modal(`<h3>إصدار ${CERTN[t]}</h3>${condList(c)}${ok?'<p>الشهادة بتصدر تلقائياً لمنشأتك.</p>':'<p class="erm">الشروط ناقصة.</p>'}`,ok?[['إصدار الشهادة',()=>{const x=issueCert(t);toast('صدرت '+x.name)},'pri'],['إلغاء',X]]:[['إغلاق',X]])};
function certDoc(c){const m=M();return `<div class="certd"><small>نموذج تدريبي</small><h3>${c.name}</h3><p>تشهد هذي الوثيقة التدريبية إن المنشأة <b>${S.est.name}</b>، الرقم الوطني الموحد ${S.est.uni}:</p><p>${c.type==='sa'?'ملتزمة بنسب التوطين، ونطاقها '+NIT[m.ci]+'.':c.type==='wps'?'نسبة التزامها بحماية الأجور '+S.est.wps+'%.':'ما عليها مديونيات مستحقة في المحاكي.'}</p>${dl([['رقم الشهادة',c.id],['تاريخ الإصدار',fmt(c.d)],['تاريخ الانتهاء',c.exp!=null?fmt(c.exp):'غير محدد']])}</div>`}
A.certView=id=>{const c=S.certs.find(x=>x.id===id);modal(certDoc(c),[['تنزيل الشهادة',()=>{toast('التنزيل غير متاح في المحاكي. تقدر تطبع الصفحة');return false}],['إغلاق',X]])};
A.newReg=()=>{if(active().length>49)return toast('منشأتك فيها 50 موظف فأكثر: تحتاج لائحة مخصصة عن طريق مكتب محاماة',1);startW({title:'إنشاء لائحة تنظيم عمل نموذجية',nav:'estinfo',back:'#svc/reg',gk:'reg',crumbs:[['#estinfo','معلومات المنشأة'],['#svc/reg','لوائح تنظيم العمل'],[null,'إنشاء لائحة نموذجية']],init:{tpl:'النموذج الموحد للائحة تنظيم العمل',cal:'ميلادي',rest:'الجمعة والسبت',hrs:8},steps:[
 {t:'النموذج',f:[{k:'tpl',l:'اختر النموذج',t:'radio',o:['النموذج الموحد للائحة تنظيم العمل'],req:1,help:'لائحة نموذجية معتمدة من وزارة الموارد البشرية والتنمية الاجتماعية.'}]},
 {t:'مراجعة اللائحة',f:[{k:'rest',l:'أيام الراحة الأسبوعية',t:'radio',o:['الجمعة','الجمعة والسبت'],req:1},{k:'hrs',l:'ساعات العمل اليومية',t:'number',req:1,v:v=>+v>8?'الحد 8 ساعات في اليوم (المادة 98)':+v<1?'رقم غير صحيح':''},{k:'rev',l:'راجعت تفاصيل اللائحة، وعدّلت حسب منشأتي',t:'check',req:1}]},
 {t:'تاريخ دفع الأجر',f:[{k:'payday',l:'يوم دفع الأجر للموظفين',t:'number',req:1,v:v=>+v>=1&&+v<=31?'':'يوم بين 1 و31'},{k:'cal',l:'نوع التقويم المعتمد',t:'radio',o:['ميلادي','هجري'],req:1}]},
 {t:'مسؤول التواصل',f:[{k:'cname',l:'اسم مسؤول التواصل',t:'text',req:1},{k:'cmob',l:'جواله',t:'text',req:1,dir:'ltr',v:mobV},{k:'cemail',l:'بريده الإلكتروني',t:'text',req:1,dir:'ltr',v:emailV}]}],
 sum:d=>dl([['النموذج',d.tpl],['الراحة الأسبوعية',d.rest],['ساعات العمل',d.hrs+' ساعات في اليوم'],['يوم دفع الأجر',d.payday+' ('+d.cal+')'],['مسؤول التواصل',d.cname+'، '+d.cmob]]),submitL:'إرسال الطلب',
 submit:d=>{makeReg(d);return{t:'تم اعتماد اللائحة',h:'<p>اللائحة النموذجية تنعتمد تلقائياً. أعلنها لكل الموظفين.</p><p class="tip">الحين تقدر تعترض على مخالفة «عدم وجود لائحة» من مخالفات المنشأة.</p>',go:'#svc/reg'}}})};
A.objV=id=>{const m=M(),c=[['عقود الموظفين موثقة',m.doc===m.a.length,m.doc+' من '+m.a.length,'#svc/contracts'],['الموظفين معيّنين على مواقعهم',m.unassigned.length===0,names(m.unassigned),'#svc/locs']];
 if(!c.every(r=>r[1]))return modal('<h3>ما تقدر تعترض الحين</h3><p>شروط خدمة المخالفات:</p>'+condList(c),[['إغلاق',X]]);
 modal(`<h3>الاعتراض على المخالفة ${id}</h3><label class="ml" for="mob">سبب الاعتراض</label><textarea id="mob"></textarea><p class="note">في المحاكي: الاعتراض ينقبل إذا سبب المخالفة انصلح قبل الاعتراض.</p>`,[['تقديم الاعتراض',()=>{if(!$('#mob').value.trim()){toast('اكتب سبب الاعتراض',1);return false}const ok=objectV(id,$('#mob').value);toast(ok?'انقبل الاعتراض':'انرفض الاعتراض: السبب باقي',!ok)},'pri'],['إلغاء',X]])};
A.payV=id=>{const v=S.viols.find(x=>x.id===id);if(S.pays.some(p=>p.eff&&p.eff.k==='viol'&&p.eff.id===id&&p.st==='قيد السداد'))return toast('فيه فاتورة سداد سابقة لهذي المخالفة في المدفوعات');const p=newPay('مخالفة '+v.id,v.amt,{k:'viol',id});toast('طلعت فاتورة سداد '+p.sadad);location.hash='#svc/pays'};
WA.findUser=d=>{const id=(d.uid||'').trim();d._uname='';d._uerr=idV(id);if(d._uerr)return;if(S.users.some(u=>u.id===id))d._uerr='المستخدم موجود في الحساب';else d._uname=UL[id]||'مستخدم تجريبي '+id.slice(-4)};
const USN={svcName:'إدارة الاشتراك',back:'#svc/users',nav:'payusers',gk:'users'};
A.newUser=()=>startW(Object.assign({title:'إضافة مستخدم جديد',crumbs:[['#payusers','الدفع والمستخدمين'],['#svc/users','إدارة الاشتراك'],[null,'إضافة مستخدم جديد']],init:{ptype:'صلاحيات مخصصة',perms:[]},steps:[
 {t:'ابدأ العملية',next:'ابدأ العملية',f:[{k:'_i',t:'html',html:()=>'<ul class="plain"><li>المفوض يدخل على المنشأة ويستخدم الخدمات حسب الصلاحيات اللي تحددها.</li><li>الاشتراك سنوي لكل مستخدم، مو لكل منشأة، وما ينتقل لغيره.</li><li>اشتراك المحاكي 1,000 ريال (مبلغ تدريبي).</li></ul>'}]},
 {t:'بيانات المستخدم',v:d=>d._uname?'':'حمّل بيانات المستخدم أول',f:[{k:'uid',l:'رقم هوية المستخدم',t:'text',req:1,dir:'ltr',v:idV},{k:'_b',t:'btn',l:'تحميل بيانات المستخدم',act:'findUser'},{k:'_u',t:'html',html:d=>d._uname?`<div class="okc"><b>${d._uname}</b><small>هوية ${esc(d.uid)}</small></div>`:d._uerr?`<p class="erm">${d._uerr}</p>`:''},{k:'cf',l:'أؤكد إضافته كمفوض على المنشأة',t:'check',req:1,show:d=>!!d._uname}]},
 {t:'الصلاحيات',f:[{k:'est',l:'اختر المنشأة',t:'select',o:[S.est.name],req:1},{k:'ptype',l:'نوع الصلاحيات',t:'radio',o:['كل الصلاحيات','صلاحيات مخصصة'],req:1,rr:1},{k:'perms',l:'حدد الصلاحيات لهذي المنشأة',t:'checks',o:PERMS,req:1,show:d=>d.ptype==='صلاحيات مخصصة'}]}],
 toSum:'انتقل للملخص',sum:d=>dl([['المستخدم',d._uname+' ('+d.uid+')'],['المنشأة',d.est],['الصلاحيات',d.ptype==='كل الصلاحيات'?'كل الصلاحيات':d.perms.join('، ')],['الاشتراك','سنوي، 1,000 ريال (مبلغ تدريبي)']]),
 submitL:'الذهاب لخطوة الدفع',submit:d=>{const p=addUser(d);return{t:'تمت إضافة المستخدم، وبانتظار الدفع',h:'<p>الاشتراك يتفعل بعد السداد.</p>',pay:p.id,go:'#svc/users'}}},USN));
A.editPerm=id=>{const u=S.users.find(x=>x.id===id),cur=me(),all=cur.perms.includes('كل الصلاحيات');
 if(u.role==='مدير المجموعة')return toast('مدير المجموعة عنده كل الصلاحيات',1);if(u.id===cur.id&&!all)return toast('المفوض ما يقدر يعدل صلاحياته هو. يعدلها مدير المجموعة',1);if(!all&&!cur.perms.includes('إدارة المستخدمين'))return toast('ما عندك صلاحية إدارة المستخدمين',1);
 modal(`<h3>صلاحيات ${u.name}</h3><div class="chk">${PERMS.map(p=>`<label><input type="checkbox" class="mp" value="${p}"${u.perms.includes(p)||u.perms[0]==='كل الصلاحيات'?' checked':''}> ${p}</label>`).join('')}</div>`,[['حفظ',()=>{const L=[...document.querySelectorAll('.mp:checked')].map(i=>i.value);if(!L.length){toast('اختر صلاحية وحدة على الأقل',1);return false}u.perms=L.length===PERMS.length?['كل الصلاحيات']:L;log('عدّلت صلاحيات '+u.name);save();toast('انحفظت الصلاحيات')},'pri'],['إلغاء',X]])};
A.renewUser=id=>{const u=S.users.find(x=>x.id===id),nx=addMonths(Math.max(u.exp??S.day,S.day),12);startW(Object.assign({title:'تجديد اشتراك '+u.name,free:true,crumbs:[['#payusers','الدفع والمستخدمين'],['#svc/users','إدارة الاشتراك'],[null,'تجديد الاشتراك']],init:{},steps:[
 {t:'تفاصيل الاشتراك',next:'الاستمرار للاشتراك',f:[{k:'_i',t:'html',html:()=>dl([['المستخدم',u.name],['الاشتراك الحالي',u.exp!=null?(u.exp>=S.day?'ينتهي '+fmt(u.exp):'منتهي من '+fmt(u.exp)):'غير محدد'],['بعد التجديد','ينتهي '+fmt(nx)],['المبلغ','1,000 ريال (مبلغ تدريبي)']])}]},
 {t:'الشروط والأحكام',next:'أكمل العملية',f:[{k:'ok',l:'أوافق على شروط وأحكام الاشتراك',t:'check',req:1}]}],
 sum:()=>'<p>راجع التفاصيل، وبعدها روح لخطوة الدفع.</p>',submitL:'الذهاب لخطوة الدفع',submit:()=>{const p=newPay('تجديد اشتراك '+u.name,1000,{k:'renew',id:u.id});return{t:'بانتظار الدفع',h:'<p>الاشتراك يتجدد بعد السداد.</p>',pay:p.id,go:'#svc/users'}}},USN))};
A.pay=pid=>{pay(pid);toast('تم السداد')};
const ICN={svcName:'الشهادات',back:'#i/certs',nav:'i/certs',gk:'i_certs'};
A.newSalCert=()=>{const u=meI(),e=u.e;startW(Object.assign({title:'إصدار شهادة التعريف بالراتب',crumbs:[['#i/home','الرئيسية'],['#i/certs','الشهادات'],[null,'شهادة التعريف بالراتب']],init:{cid:'current',kind:'مع تفاصيل الراتب'},steps:[
 {t:'العقد',f:[{k:'cid',l:'اختر العقد اللي تبي الشهادة له',t:'radio',o:[{v:'current',l:S.est.name+'، '+(e.c.title||e.prof)}],req:1}]},
 {t:'الجهة الطالبة للشهادة',f:[{k:'entity',l:'الجهة الطالبة',t:'select',o:['بنك','جهة حكومية','سفارة','جهة أخرى'],req:1}]},
 {t:'نوع الشهادة',f:[{k:'kind',l:'نوع الشهادة',t:'radio',o:['مع تفاصيل الراتب','بدون تفاصيل الراتب'],req:1}]}],
 toSum:'الخطوة التالية',sum:d=>dl([['صاحب العمل',S.est.name],['الجهة الطالبة',d.entity],['نوع الشهادة',d.kind]]),submitL:'إصدار شهادة',
 submit:d=>{const c=issueEmpCert(e.id,{type:'salary',entity:d.entity,kind:d.kind});return{t:'تم إصدار الشهادة',h:`<p>رقم الشهادة ${c.id}</p><button class="b" data-a="iCertView" data-x="${c.id}">انتقل إلى تفاصيل الشهادة</button>`,go:'#i/certs',backL:'العودة إلى الشهادات'}}},ICN))};
A.newSrvCert=()=>{const u=meI(),e=u.e;startW(Object.assign({title:'إصدار شهادة الخدمة',crumbs:[['#i/home','الرئيسية'],['#i/certs','الشهادات'],[null,'شهادة الخدمة']],init:{job:'current',kind:'شهادة مدة الخدمة'},steps:[
 {t:'الوظيفة',f:[{k:'job',l:'اختر الوظيفة اللي تبي الشهادة لها',t:'radio',o:[{v:'current',l:S.est.name+'، '+e.prof}],req:1}]},
 {t:'نوع الشهادة',f:[{k:'kind',l:'نوع الشهادة',t:'radio',o:['شهادة مدة الخدمة','شهادة الخدمة مع المسمى الوظيفي'],req:1}]}],
 toSum:'الخطوة التالية',sum:d=>dl([['صاحب العمل',S.est.name],['المهنة',e.prof],['نوع الشهادة',d.kind]]),submitL:'إصدار شهادة',
 submit:d=>{const c=issueEmpCert(e.id,{type:'service',kind:d.kind});return{t:'تم إصدار الشهادة',h:`<p>رقم الشهادة ${c.id}</p><button class="b" data-a="iCertView" data-x="${c.id}">طباعة أو عرض الشهادة</button>`,go:'#i/certs',backL:'العودة إلى شهادة الخدمة'}}},ICN))};

const SIS={name:'فرع المنشأة (أ)',no:'1-2345991'};
const DEC0={id:'2000000113',name:'شاهد إقبال',nat:'باكستان',prof:'عامل',start:'2021-03-01',died:-12,basic:2000,hous:500,trans:200,st:'بانتظار التصفية'};
const TPL0=Object.assign({},TPL),TK=['eaddr','ephone','rmob','email','ctype','dur','wtype','prob','htype','days','hours','leave','basic','hous','trans','terms'];
function mig(s){s.tpls=s.tpls||[];s.appts=s.appts||[];s.outTr=s.outTr||[];if(!s.dec)s.dec=[Object.assign({},DEC0)];if(s.fineBal==null)s.fineBal=3200;if(s.fines===undefined)s.fines=null;Object.keys(TPL).forEach(k=>{if(!TPL0[k])delete TPL[k]});s.tpls.forEach(t=>TPL[t.name]=t.data);return s}
let CTAB='all';
IP.cal='M4 6h16v14H4zM4 10h16M8 3v4M16 3v4';
Object.assign(CH,{'محجوز':'g','مكتملة':'g'});
CAT[1][1]=[['prof','إدارة المهن','تغيير مهن الموظفين وتصحيحها','id'],['dec','مستحقات العامل المتوفى','تصفية مستحقات العامل المتوفى وتنزيل البيان','doc'],['fines','اعتماد صرف الغرامات','تسجيل صرف الغرامات المخصومة على أنشطة العاملين','wallet'],['x','إدارة التدريب']];
CAT.splice(3,0,['خدمات مكاتب العمل',[['appts','مواعيد مكتب العمل','حجز موعد في مكتب العمل وتعديله','cal']]]);
CAT.forEach(g=>g[1].forEach(s=>{if(s[0]!=='x')SVCI[s[0]]=s}));
FACTS.contracts.push('نماذج العقود في «المسودات والنماذج»: تنشئ نموذج، وتستخدمه عند إنشاء العقد.');
Object.assign(FACTS,{dec:['التصفية تشمل الأجور المستحقة، ومكافأة نهاية الخدمة، وتعويض الإجازات، وتنخصم القروض إن وجدت.','بعد التصفية ترفق إثبات التحويل، وتقدر تنزّل بيان التصفية.','مكافأة نهاية الخدمة حسب المادة 84: نصف أجر شهر عن كل سنة من أول 5 سنوات، وأجر شهر عن كل سنة بعدها.'],
 fines:['تسجّل صرف الغرامات اللي انخصمت من الموظفين، وتوزعها على الأنشطة اللي صرفت عليها المنشأة.','الإفصاح عن مبلغ الصرف مرة وحدة في السنة.','بعد إرسال الطلب تحمّل شهادة صرف الغرامات.'],
 appts:['تحجز موعد في مكتب العمل للمنشأة: السبب والخدمة والمنطقة والمكتب والتاريخ والوقت.','تقدر تعدّل المكتب أو التاريخ أو الوقت من قائمة الإجراءات جنب الموعد.']});
GUIDE.contracts.push({t:'إنشاء نموذج عقد',s:['إدارة عقود العمل ← المسودات والنماذج ← إنشاء نموذج عقد','اسم النموذج ووصفه، ثم معلومات الطرف الأول','فترة العقد، ونوع العمل، وفترة التجربة (اختياري)','ساعات العمل والراحة، والإجازات السنوية، والأجر والمزايا','شروط مخصصة إن وجدت، ثم الإقرار و«إنشاء نموذج عقد»']},{t:'تحديث نموذج العقد',s:['المسودات والنماذج ← الإجراءات جنب النموذج ← تعديل','عدّل اللي تبيه، ثم الإقرار و«تحديث النموذج»']});
Object.assign(GUIDE,{dec:[{t:'تصفية المستحقات',s:['الخدمات ← مستحقات العامل المتوفى ← قائمة الإجراءات ← تصفية المستحقات','اقرأ تفاصيل الموظف وانتقل لتفاصيل العقد','أدخل تفاصيل العقد والاستحقاقات المالية','أدخل أيام الإجازة السنوية والقروض إن وجدت','راجع مبلغ التصفية وحدد طريقة التصفية','أضف إثبات التحويل، وتاريخ التصفية، والمستلم','راجع وأتمم تقديم التصفية، ثم نزّل بيان التصفية من تفاصيل الطلب']}],
 fines:[{t:'تسجيل صرف الغرامات',s:['الخدمات ← اعتماد صرف مبالغ الخصومات ← تسجيل صرف الغرامات','اقرأ التعليمات وابدأ الخدمة','أدخل مبلغ الصرف خلال السنة (الإفصاح مرة وحدة في السنة)','اختر الأنشطة اللي صرفت عليها المنشأة','وزّع المبالغ على كل نشاط','راجع الملخص وأرسل الطلب، ثم حمّل شهادة صرف الغرامات']}],
 appts:[{t:'حجز موعد',s:['الخدمات ← مواعيد مكتب العمل ← حجز موعد','اقرأ المقدمة ثم «بدء العملية»','اختر المنشأة، ثم سبب ونوع الموعد','اختر الخدمة والخدمة الفرعية','اختر المنطقة والمكتب والتاريخ والوقت','«انتقل إلى الملخص» ثم «حجز موعد»']},{t:'تعديل الموعد',s:['مواعيد مكتب العمل ← النقاط الثلاث ← تعديل الموعد','غيّر المكتب أو التاريخ أو الوقت','«التالي» ثم «تعديل موعد»']}]});
function badge(k,m){let n=0;if(k==='contracts')n=m.a.filter(e=>e.c.st!=='موثق').length;if(k==='permits')n=m.ex.filter(e=>wpS(e).k!=='ok').length;if(k==='pays')n=S.pays.filter(p=>p.st==='قيد السداد').length;if(k==='viol')n=S.viols.filter(v=>v.st==='قائمة').length;if(k==='transfer')n=S.transfers.filter(t=>!['مكتمل','ملغى','مرفوض من الموظف'].includes(t.st)).length;if(k==='locs')n=m.unassigned.length;if(k==='prof')n=m.badProf.length;if(k==='users')n=S.users.filter(u=>u.exp!=null&&u.exp-S.day<=30).length;if(k==='dec')n=S.dec.filter(x=>x.st==='بانتظار التصفية').length;if(k==='fines')n=S.fines?0:1;return n?`<span class="bdg">${n}</span>`:''}
const ctabs=()=>`<div class="tabs" role="tablist"><button role="tab" class="${CTAB==='all'?'on':''}" data-a="ctab" data-x="all">جميع العقود</button><button role="tab" class="${CTAB==='tpl'?'on':''}" data-a="ctab" data-x="tpl">المسودات والنماذج</button></div>`;
const _con=SVC.contracts;
SVC.contracts=()=>{if(CTAB!=='tpl')return _con().replace('<div class="tabs"><span class="on">جميع العقود</span></div>',ctabs());
 return svcHead('contracts','إدارة عقود العمل','إنشاء عقود العمل وإرسالها للموظفين ومتابعة حالاتها.',`<button class="pri" data-a="newTpl">إنشاء نموذج عقد</button>`)+ctabs()+(S.tpls.length?`<div class="tw"><table class="tb"><thead><tr><th>النموذج</th><th>فترة العقد</th><th>نوع العمل</th><th>الأجر الأساسي</th><th>الإجراءات</th></tr></thead><tbody>${S.tpls.map(t=>`<tr><td><b>${esc(t.name)}</b><small>${esc(t.desc||'')}</small></td><td>${t.data.ctype||''}${t.data.dur?'، '+t.data.dur:''}</td><td>${t.data.wtype||''}</td><td>${money(t.data.basic)}</td><td>${menu('tp'+t.id,[['editTpl',t.id,'تعديل'],['delTpl',t.id,'حذف']])}</td></tr>`).join('')}</tbody></table></div>`:'<p class="empty">ما عندك نماذج. أنشئ نموذج، وتقدر تستخدمه عند إنشاء العقد.</p>')+`<p class="note">النماذج الجاهزة في المحاكي: ${Object.keys(TPL0).join('، ')}.</p>`};
A.ctab=x=>{CTAB=x};
function tplCfg(t){return Object.assign({title:t?'تحديث نموذج العقد':'إنشاء نموذج عقد',init:Object.assign({ctype:'محدد المدة',dur:'سنة',wtype:'دوام كامل',htype:'يومي',days:5,hours:8,leave:21},t?t.data:{},{tname:t?t.name:'',tdesc:t?t.desc:''}),steps:[
 {t:'بيانات النموذج',f:[{k:'tname',l:'اسم النموذج',t:'text',req:1,v:v=>TPL0[v.trim()]||S.tpls.some(x=>x.name===v.trim()&&(!t||x.id!==t.id))?'فيه نموذج بنفس الاسم':''},{k:'tdesc',l:'وصف النموذج',t:'text'}]},
 {t:'معلومات الطرف الأول',f:[{k:'eaddr',l:'العنوان الوطني المختصر للمنشأة',t:'text',req:1,dir:'ltr',ph:'ABCD1234',v:addrV},{k:'ephone',l:'رقم هاتف المنشأة',t:'text',req:1,dir:'ltr',v:telV},{k:'rmob',l:'رقم جوال الممثل',t:'text',req:1,dir:'ltr',v:mobV},{k:'email',l:'البريد الإلكتروني',t:'text',req:1,dir:'ltr',v:emailV}]},
 {t:'فترة العقد',f:[{k:'ctype',l:'نوع فترة العقد',t:'radio',o:['محدد المدة','غير محدد المدة'],req:1,rr:1},{k:'dur',l:'مدة العقد',t:'select',o:['سنة','سنتين','3 سنوات'],req:1,show:d=>d.ctype==='محدد المدة'}]},
 {t:'نوع العمل',f:[{k:'wtype',l:'نوع العمل',t:'radio',o:['دوام كامل','دوام جزئي'],req:1}]},
 {t:'فترة التجربة (اختياري)',f:[{k:'prob',l:'فترة التجربة بالأيام',t:'number',v:v=>v===''||v==null?'':+v>180?'فترة التجربة ما تتجاوز 180 يوم (المادة 53)':+v<1?'رقم غير صحيح':''}]},
 {t:'ساعات العمل والراحة الأسبوعية',f:[{k:'htype',l:'نوع ساعات العمل',t:'radio',o:['يومي','أسبوعي'],req:1,rr:1},{k:'days',l:'أيام العمل في الأسبوع',t:'number',req:1,v:v=>+v>6?'لازم راحة أسبوعية 24 ساعة متصلة على الأقل (المادة 104)':+v<1?'رقم غير صحيح':''},{k:'hours',l:d=>d.htype==='أسبوعي'?'ساعات العمل في الأسبوع':'ساعات العمل في اليوم',t:'number',req:1,v:(v,d)=>d.htype==='أسبوعي'?(+v>48?'الحد 48 ساعة في الأسبوع (المادة 98)':''):(+v>8?'الحد 8 ساعات في اليوم (المادة 98)':'')}]},
 {t:'الإجازات السنوية',f:[{k:'leave',l:'أيام الإجازة السنوية',t:'number',req:1,v:leaveV}]},
 {t:'الأجر والمزايا',f:[{k:'basic',l:'الراتب الأساسي',t:'number',req:1,v:v=>+v>0?'':'أدخل الراتب'},{k:'hous',l:'بدل السكن',t:'number'},{k:'trans',l:'بدل النقل',t:'number'}]},
 {t:'شروط إضافية',f:[{k:'terms',l:'شروط مخصصة للنموذج (اختياري)',t:'textarea'}]}],
 sum:d=>dl([['اسم النموذج',d.tname],['فترة العقد',d.ctype+(d.ctype==='محدد المدة'?'، '+d.dur:'')],['نوع العمل',d.wtype],['فترة التجربة',d.prob?d.prob+' يوم':'بدون'],['الساعات',d.days+' أيام، '+d.hours+(d.htype==='أسبوعي'?' ساعة في الأسبوع':' ساعات في اليوم')],['الإجازة السنوية',d.leave+' يوم'],['الأجر',money(d.basic)+' + '+money(d.hous)+' سكن + '+money(d.trans)+' نقل']])+field({k:'ack',l:'أقر إن المعلومات المدخلة صحيحة',t:'check'},d,W.err),
 sumV:d=>d.ack?'':'وافق على الإقرار أول',submitL:t?'تحديث النموذج':'إنشاء نموذج عقد',
 submit:d=>{const data={};TK.forEach(k=>{if(d[k]!=null&&d[k]!=='')data[k]=d[k]});if(data.ctype!=='محدد المدة')delete data.dur;const nm=d.tname.trim();
  if(t){delete TPL[t.name];Object.assign(t,{name:nm,desc:d.tdesc||'',data});log('حدّثت نموذج العقد: '+nm)}else{S.tpls.push({id:ref('TP'),name:nm,desc:d.tdesc||'',data});log('أنشأت نموذج عقد: '+nm)}
  TPL[nm]=data;save();return{t:t?'تم تحديث النموذج':'تم إنشاء نموذج العقد',h:'<p>تقدر تستخدمه من «إنشاء عقد جديد» ← «استخدام أحد النماذج المسبقة».</p>',go:'#svc/contracts'}}},CN)}
A.newTpl=()=>{CTAB='tpl';startW(tplCfg())};A.editTpl=id=>startW(tplCfg(S.tpls.find(t=>t.id===id)));
A.delTpl=id=>{const t=S.tpls.find(x=>x.id===id);modal(`<h3>حذف النموذج «${esc(t.name)}»؟</h3><p>العقود اللي انرسلت قبل ما تتأثر.</p>`,[['حذف',()=>{S.tpls=S.tpls.filter(x=>x.id!==id);delete TPL[t.name];log('حذفت نموذج العقد: '+t.name);save();toast('انحذف النموذج')},'dng'],['إلغاء',X]])};
A.newTransfer=()=>{if(!trC(M()).every(r=>r[1]))return toast('شروط الخدمة ناقصة. شوفها في صفحة الخدمة',1);
 modal('<h3>نقل موظف</h3><p>اختر نوع النقل:</p><div class="gopts"><button data-mb="0"><b>موظف من منشأة أخرى</b><small>توظيف موظف غير سعودي يشتغل حالياً في منشأة ثانية</small></button><button data-mb="1"><b>موظف من مجموعة المنشآت</b><small>نقل موظف من منشأتك لمنشأة ثانية في نفس المجموعة</small></button></div>',[['',()=>{A.newOtherTransfer()},'',1],['',()=>{A.newGroupTransfer()},'',1],['إلغاء',X]])};
A.newGroupTransfer=()=>startW({title:'نقل موظف بين منشآتك',svcName:'نقل الخدمات',back:'#svc/transfer',gk:'transfer',init:{ids:[]},steps:[
 {t:'المنشأة',f:[{k:'to',l:'اختر منشأة أخرى من مجموعة المنشآت',t:'radio',o:[{v:SIS.no,l:SIS.name+' ('+SIS.no+')'}],req:1}]},
 {t:'الموظفين',f:[{k:'ids',l:'اختر الموظفين اللي بينتقلون',t:'checks',o:()=>active().filter(e=>!e.saudi).map(e=>({v:e.id,l:e.name+' ('+e.prof+')'})),req:1}]}],
 toSum:'انتقل إلى الملخص',
 sum:d=>`<p>من «${S.est.name}» إلى «${SIS.name}»:</p><ul class="plain">${d.ids.map(id=>`<li>${E(id).name}</li>`).join('')}</ul><details class="more"><summary>عرض أكثر</summary><p>الموظف يطلع من منشأتك ويدخل المنشأة الثانية في نفس المجموعة، وينحسب عليها.</p></details>`+field({k:'agree',l:'أوافق على شروط وأحكام نقل الموظف',t:'check'},d,W.err),
 sumV:d=>d.agree?'':'وافق على الشروط والأحكام أول',submitL:'تقديم طلب النقل',
 submit:d=>{d.ids.forEach(id=>{const e=E(id);e.left=true;e.c.st='منتهي';e.c.end='نقل إلى '+SIS.name;S.outTr.unshift({id:ref('GT'),eid:id,d:S.day})});log('نقلت '+d.ids.length+' موظف إلى '+SIS.name);track();
  return{t:'تم نقل الموظفين',h:`<p>${d.ids.length} موظف انتقلوا إلى «${SIS.name}».</p><p class="note">في المحاكي النقل بين منشآتك يكتمل فوراً.</p>`,go:'#svc/transfer'}}});
const _tr=SVC.transfer;
SVC.transfer=()=>_tr()+(S.outTr.length?`<h2 class="sh">النقل بين منشآتك</h2><div class="tw"><table class="tb"><thead><tr><th>الطلب</th><th>الموظف</th><th>إلى</th><th>الحالة</th></tr></thead><tbody>${S.outTr.map(t=>`<tr><td>${t.id}<small>${fmt(t.d)}</small></td><td>${E(t.eid).name}</td><td>${SIS.name}</td><td>${chip('مكتمل')}</td></tr>`).join('')}</tbody></table></div>`:'');
const REGN={'المنطقة الشرقية':['مكتب العمل بالدمام','مكتب العمل بالجبيل','مكتب العمل بالأحساء'],'منطقة الرياض':['مكتب العمل بالرياض','مكتب العمل بالخرج'],'منطقة مكة المكرمة':['مكتب العمل بجدة','مكتب العمل بمكة المكرمة']};
const ASVC={'رخص العمل':['إصدار رخصة عمل','تجديد رخصة عمل'],'نقل الخدمات':['متابعة طلب نقل','استفسار عن نقل'],'عقود العمل':['توثيق العقود','إنهاء العقود'],'المخالفات':['الاعتراض على مخالفة','الاستفسار عن مخالفة'],'نطاقات':['احتساب نسبة التوطين']};
const SLOTS=['08:00','08:30','09:00','09:30','10:00','10:30','11:00','11:30','12:00','12:30','13:00','13:30'];
const dayOf=v=>Math.round((Date.parse(v+'T00:00:00Z')-START)/DAY);
const dateV=v=>{if(!v||isNaN(Date.parse(v+'T00:00:00Z')))return 'اختر التاريخ';if(dayOf(v)<=S.day)return 'اختر تاريخ بعد اليوم ('+fmt(S.day)+')';const w=new Date(Date.parse(v+'T00:00:00Z')).getUTCDay();return w===5||w===6?'المكاتب ما تشتغل الجمعة والسبت':''};
const APN={svcName:'مواعيد مكتب العمل',back:'#svc/appts',gk:'appts'};
const apSt=a=>a.st==='ملغى'?'ملغى':dayOf(a.date)<S.day?'منتهي':'محجوز';
SVC.appts=()=>svcHead('appts','مواعيد مكتب العمل','حجز موعد في مكتب العمل، ومتابعة مواعيدك.',`<button class="pri" data-a="newAppt">حجز موعد</button>`)+(S.appts.length?`<div class="tw"><table class="tb"><thead><tr><th>الموعد</th><th>المكتب</th><th>الخدمة</th><th>الحالة</th><th>الإجراءات</th></tr></thead><tbody>${S.appts.map(a=>{const st=apSt(a);return `<tr><td>${a.date}<small>الساعة ${a.time}، ${a.id}</small></td><td>${a.office}<small>${a.type}</small></td><td>${a.svc}<small>${a.sub}</small></td><td>${chip(st)}</td><td>${menu('ap'+a.id,st==='محجوز'?[['editAppt',a.id,'تعديل الموعد'],['cancelAppt',a.id,'إلغاء الموعد']]:[])}</td></tr>`}).join('')}</tbody></table></div>`:'<p class="empty">ما عندك مواعيد.</p>')+'<p class="note">المكاتب والأوقات في المحاكي تدريبية.</p>';
A.newAppt=()=>startW(Object.assign({title:'حجز موعد',init:{est:S.est.name,type:'حضوري',region:'المنطقة الشرقية'},steps:[
 {t:'المقدمة',next:'بدء العملية',f:[{k:'_i',t:'html',html:()=>'<p>تحجز موعد في مكتب العمل للمنشأة. جهّز سبب الموعد والخدمة اللي تبيها.</p><p class="note">المكاتب ما تشتغل الجمعة والسبت.</p>'}]},
 {t:'المنشأة',f:[{k:'est',l:'اختر المنشأة اللي تبي تحجز لها',t:'radio',o:[S.est.name],req:1}]},
 {t:'سبب ونوع الموعد',f:[{k:'reason',l:'سبب الموعد',t:'select',o:['متابعة طلب أو معاملة','استفسار عن خدمة','مراجعة مخالفة'],req:1},{k:'type',l:'نوع الموعد',t:'radio',o:['حضوري','مرئي عن بعد'],req:1}]},
 {t:'الخدمة',f:[{k:'svc',l:'الخدمة',t:'select',o:Object.keys(ASVC),req:1,rr:1},{k:'sub',l:'الخدمة الفرعية',t:'select',o:d=>ASVC[d.svc]||[],req:1,show:d=>!!d.svc,v:(v,d)=>(ASVC[d.svc]||[]).includes(v)?'':'اختر الخدمة الفرعية'}]},
 {t:'المكتب والموعد',f:[{k:'region',l:'المنطقة',t:'select',o:Object.keys(REGN),req:1,rr:1},{k:'office',l:'المكتب',t:'select',o:d=>REGN[d.region]||[],req:1,v:(v,d)=>(REGN[d.region]||[]).includes(v)?'':'اختر المكتب'},{k:'date',l:'تاريخ الموعد',t:'date',req:1,v:dateV},{k:'time',l:'وقت الموعد',t:'select',o:SLOTS,req:1}]}],
 toSum:'انتقل إلى الملخص',sum:d=>dl([['المنشأة',d.est],['السبب',d.reason+'، '+d.type],['الخدمة',d.svc+': '+d.sub],['المكتب',d.office+'، '+d.region],['الموعد',d.date+' الساعة '+d.time]]),submitL:'حجز موعد',
 submit:d=>{const a={id:ref('AP'),reason:d.reason,type:d.type,svc:d.svc,sub:d.sub,region:d.region,office:d.office,date:d.date,time:d.time,st:'محجوز'};S.appts.unshift(a);log('حجزت موعد في '+a.office+' ('+a.date+' '+a.time+')');save();return{t:'تم حجز الموعد',h:dl([['رقم الموعد',a.id],['المكتب',a.office],['الموعد',a.date+' الساعة '+a.time]]),go:'#svc/appts',backL:'العودة إلى المواعيد'}}},APN));
A.editAppt=id=>{const a=S.appts.find(x=>x.id===id);startW(Object.assign({title:'تعديل الموعد',init:{office:a.office,date:a.date,time:a.time},steps:[
 {t:'الموعد الجديد',f:[{k:'office',l:'المكتب',t:'select',o:REGN[a.region],req:1},{k:'date',l:'تاريخ الموعد',t:'date',req:1,v:dateV},{k:'time',l:'وقت الموعد',t:'select',o:SLOTS,req:1}]}],
 toSum:'التالي',sum:d=>dl([['المكتب',d.office],['الموعد',d.date+' الساعة '+d.time]]),submitL:'تعديل موعد',
 submit:d=>{Object.assign(a,{office:d.office,date:d.date,time:d.time});log('عدّلت الموعد '+a.id);save();return{t:'تم تعديل الموعد',h:dl([['المكتب',a.office],['الموعد',a.date+' الساعة '+a.time]]),go:'#svc/appts',backL:'العودة إلى المواعيد'}}},APN))};
A.cancelAppt=id=>{const a=S.appts.find(x=>x.id===id);modal(`<h3>إلغاء الموعد ${a.id}؟</h3><p>${a.office}، ${a.date} الساعة ${a.time}</p>`,[['إلغاء الموعد',()=>{a.st='ملغى';log('ألغيت الموعد '+a.id);save();toast('انلغى الموعد')},'dng'],['رجوع',X]])};
const eosb=x=>{const yrs=(x.died-dayOf(x.start))/365,w=x.basic+x.hous+x.trans;return{yrs,w,a:Math.round((Math.min(yrs,5)*w/2+Math.max(0,yrs-5)*w)*100)/100}};
const decTot=d=>Math.round(((+d.unpaid||0)+(+d.award||0)+(+d.other||0)+(+d.leave||0)*(+d.wage||0)/30-(+d.loans||0))*100)/100;
SVC.dec=()=>svcHead('dec','مستحقات العامل المتوفى','تصفية مستحقات العامل المتوفى، وتنزيل بيان التصفية.')+`<div class="tw"><table class="tb"><thead><tr><th>العامل</th><th>المهنة</th><th>تاريخ الوفاة</th><th>الحالة</th><th>الإجراءات</th></tr></thead><tbody>${S.dec.map(x=>`<tr><td><b>${x.name}</b><small>${x.id}، ${x.nat}</small></td><td>${x.prof}</td><td>${fmt(x.died)}</td><td>${chip(x.st)}</td><td>${menu('dc'+x.id,x.st==='بانتظار التصفية'?[['decSettle',x.id,'تصفية المستحقات']]:[['decView',x.id,'عرض التفاصيل']])}</td></tr>`).join('')}</tbody></table></div><p class="note">بيانات العامل وهمية للتدريب.</p>`;
A.decSettle=id=>{const x=S.dec.find(y=>y.id===id),q=eosb(x);startW({title:'تصفية مستحقات '+x.name,svcName:'مستحقات العامل المتوفى',back:'#svc/dec',gk:'dec',init:{wage:q.w,unpaid:0,award:q.a,other:0,leave:0,loans:0,method:'تحويل بنكي'},steps:[
 {t:'تفاصيل الموظف',next:'انتقل لتفاصيل العقد',f:[{k:'_i',t:'html',html:()=>dl([['الاسم',x.name],['رقم الإقامة',x.id],['الجنسية',x.nat],['المهنة',x.prof],['تاريخ المباشرة',x.start],['تاريخ الوفاة',fmt(x.died)]])}]},
 {t:'تفاصيل العقد والاستحقاقات',f:[{k:'_c',t:'html',html:()=>`<p class="note">مدة الخدمة تقريباً ${q.yrs.toFixed(1)} سنة، وآخر أجر ${money(q.w)} ريال.</p>`},{k:'wage',l:'آخر أجر شهري (الأساسي والبدلات)',t:'number',req:1,v:v=>+v>0?'':'أدخل الأجر'},{k:'unpaid',l:'أجور مستحقة ما انصرفت',t:'number'},{k:'award',l:'مكافأة نهاية الخدمة',t:'number',req:1,help:'محسوبة حسب المادة 84، وتقدر تعدلها. رقم تقريبي للتدريب.'},{k:'other',l:'مستحقات ثانية',t:'number'}]},
 {t:'الإجازات والقروض',f:[{k:'leave',l:'أيام الإجازة السنوية المتبقية',t:'number'},{k:'loans',l:'القروض المستحقة على العامل',t:'number'}]},
 {t:'مبلغ التصفية',f:[{k:'_t',t:'html',html:d=>`<p class="tot">مبلغ التصفية: <b>${money(decTot(d))} ريال</b></p><p class="note">الأجور المستحقة + المكافأة + المستحقات الثانية + تعويض الإجازة (الأيام × الأجر ÷ 30) − القروض.</p>`},{k:'method',l:'طريقة التصفية',t:'radio',o:['تحويل بنكي','شيك'],req:1}]},
 {t:'إثبات التحويل',f:[{k:'proof',l:'أرفقت إثبات تحويل المستحقات (رفع الملف غير متاح في المحاكي)',t:'check',req:1},{k:'sdate',l:'تاريخ التصفية',t:'date',req:1},{k:'rec',l:'اسم المستلم',t:'text',req:1,help:'مثل الوكيل الشرعي للورثة'}]}],
 sum:d=>dl([['العامل',x.name],['مبلغ التصفية',money(decTot(d))+' ريال'],['طريقة التصفية',d.method],['تاريخ التصفية',d.sdate],['المستلم',d.rec]]),submitL:'تقديم التصفية',
 submit:d=>{x.st='مكتملة';x.set={id:ref('DS'),tot:decTot(d),method:d.method,sdate:d.sdate,rec:d.rec,unpaid:+d.unpaid||0,award:+d.award||0,other:+d.other||0,leave:+d.leave||0,loans:+d.loans||0,wage:+d.wage,d:S.day};log('صفّيت مستحقات '+x.name+' ('+money(x.set.tot)+' ريال)');save();
  return{t:'تم تقديم التصفية',h:`<p>مبلغ التصفية ${money(x.set.tot)} ريال.</p><button class="b" data-a="decView" data-x="${x.id}">تنزيل بيان التصفية</button>`,go:'#svc/dec'}}})};
A.decView=id=>{const x=S.dec.find(y=>y.id===id),s=x.set;modal(`<div class="certd"><small>نموذج تدريبي</small><h3>بيان تصفية مستحقات عامل متوفى</h3>${dl([['العامل',x.name+' ('+x.id+')'],['المنشأة',S.est.name],['الأجور المستحقة',money(s.unpaid)],['مكافأة نهاية الخدمة',money(s.award)],['تعويض الإجازة',money(s.leave*s.wage/30)],['مستحقات ثانية',money(s.other)],['القروض',money(s.loans)],['مبلغ التصفية',money(s.tot)+' ريال'],['طريقة التصفية',s.method],['المستلم',s.rec],['تاريخ التصفية',s.sdate],['رقم البيان',s.id]])}</div>`,[['تنزيل',()=>{toast('التنزيل غير متاح في المحاكي. تقدر تطبع الصفحة');return false}],['إغلاق',X]])};
const FACT=['برامج تدريب وتأهيل العاملين','أنشطة اجتماعية وترفيهية للعاملين','مساعدات للعاملين المحتاجين','جوائز وحوافز للعاملين'];
SVC.fines=()=>{const f=S.fines,y=dd(S.day).getUTCFullYear();return svcHead('fines','اعتماد صرف مبالغ الخصومات','تسجيل صرف الغرامات اللي انخصمت من الموظفين على أنشطة المنشأة.',f?'':`<button class="pri" data-a="newFines">تسجيل صرف الغرامات</button>`)+
 `<div class="tiles">${tile('الغرامات المخصومة هذي السنة',money(S.fineBal),'ريال، رقم تدريبي')}${tile('الإفصاح لسنة '+y,f?'تم':'ما تم','مرة وحدة في السنة',f?'':'warn')}</div>`+(f?`<section class="card"><b>صرف الغرامات لسنة ${f.year}</b>${dl([['المبلغ المصروف',money(f.total)+' ريال']].concat(Object.keys(f.alloc).map(k=>[k,money(f.alloc[k])])))}<div class="btns"><button data-a="finesCert">تحميل شهادة صرف الغرامات</button></div></section>`:'')};
function finesV(d){let bad=false,sum=0;d.acts.forEach((a,i)=>{const k='al_'+i,v=+d[k];if(!(v>0)){W.err[k]='أدخل المبلغ';bad=true}sum+=v||0});if(bad)return 'أدخل مبلغ كل نشاط';return Math.abs(sum-(+d.total))>0.001?'مجموع التخصيص ('+money(sum)+') ما يساوي مبلغ الصرف ('+money(d.total)+')':''}
A.newFines=()=>{if(S.fines)return toast('أفصحت عن صرف الغرامات لهذي السنة. الإفصاح مرة وحدة في السنة',1);startW({title:'تسجيل صرف الغرامات',svcName:'اعتماد صرف مبالغ الخصومات',back:'#svc/fines',gk:'fines',init:{acts:[]},steps:[
 {t:'تعليمات الخدمة',next:'ابدأ الخدمة',f:[{k:'_i',t:'html',html:()=>'<ul class="plain"><li>تسجّل المبلغ اللي صرفته المنشأة من الغرامات المخصومة على الموظفين خلال السنة.</li><li>الإفصاح مرة وحدة في السنة.</li><li>توزع المبلغ على الأنشطة اللي صرفت عليها.</li></ul>'}]},
 {t:'مبلغ الصرف',f:[{k:'total',l:'مبلغ الصرف خلال السنة',t:'number',req:1,v:v=>+v<=0?'أدخل المبلغ':+v>S.fineBal?'المبلغ أكبر من الغرامات المخصومة ('+money(S.fineBal)+')':''}]},
 {t:'الأنشطة',f:[{k:'acts',l:'اختر الأنشطة اللي صرفت عليها المنشأة',t:'checks',o:FACT,req:1}]},
 {t:'تخصيص المبالغ',v:finesV,f:[{k:'_a',t:'html',html:d=>d.acts.map((a,i)=>{const k='al_'+i;return `<div class="fld${W.err[k]?' bad':''}"><label for="f_${k}">${a}</label><input id="f_${k}" type="number" data-k="${k}" value="${esc(d[k])}">${W.err[k]?`<div class="er">${W.err[k]}</div>`:''}</div>`}).join('')+`<p class="note">مجموع التخصيص لازم يساوي ${money(d.total)} ريال.</p>`}]}],
 sum:d=>dl([['المبلغ المصروف',money(d.total)+' ريال']].concat(d.acts.map((a,i)=>[a,money(d['al_'+i])]))),submitL:'إرسال الطلب',
 submit:d=>{const alloc={};d.acts.forEach((a,i)=>alloc[a]=+d['al_'+i]);S.fines={year:dd(S.day).getUTCFullYear(),total:+d.total,alloc,d:S.day,id:ref('FD')};log('سجّلت صرف الغرامات: '+money(d.total)+' ريال');save();return{t:'تم إرسال الطلب',h:'<button class="b" data-a="finesCert">تحميل شهادة صرف الغرامات</button>',go:'#svc/fines'}}})};
A.finesCert=()=>{const f=S.fines;modal(`<div class="certd"><small>نموذج تدريبي</small><h3>شهادة صرف الغرامات</h3><p>${S.est.name}، الرقم الوطني الموحد ${S.est.uni}</p>${dl([['السنة',f.year],['المبلغ المصروف',money(f.total)+' ريال'],['رقم الشهادة',f.id],['تاريخ الإصدار',fmt(f.d)]])}</div>`,[['تحميل',()=>{toast('التحميل غير متاح في المحاكي. تقدر تطبع الصفحة');return false}],['إغلاق',X]])};
TASKS.push({t:'أنشئ نموذج عقد عمل',h:'إدارة عقود العمل ← المسودات والنماذج ← إنشاء نموذج عقد. وبعدها تقدر تستخدمه في «إنشاء عقد جديد».',go:'#svc/contracts',ok:()=>S.tpls.length>0},
 {t:'احجز موعد في مكتب العمل بالدمام',h:'الخدمات ← مواعيد مكتب العمل ← حجز موعد. المكاتب ما تشتغل الجمعة والسبت.',go:'#svc/appts',ok:()=>S.appts.some(a=>a.st!=='ملغى'&&/الدمام/.test(a.office))},
 {t:'صفّ مستحقات العامل المتوفى شاهد إقبال',h:'الخدمات ← مستحقات العامل المتوفى ← قائمة الإجراءات ← تصفية المستحقات، وبعدها نزّل بيان التصفية.',go:'#svc/dec',ok:()=>S.dec.some(x=>x.st==='مكتملة')},
 {t:'سجّل صرف الغرامات لهذي السنة',h:'الخدمات ← اعتماد صرف الغرامات. وزّع المبلغ على الأنشطة، ولازم المجموع يساوي مبلغ الصرف.',go:'#svc/fines',ok:()=>!!S.fines});
function selftest2(o,T){T('svc.appts',SVC.appts);T('svc.dec',SVC.dec);T('svc.fines',SVC.fines);CTAB='tpl';T('con.tpl',SVC.contracts);CTAB='all';T('con.all',SVC.contracts);T('services2',vServices);
 W=null;A.newTpl();const d=W.data;d.tname='نموذج فنيين';A.wNext();Object.assign(d,{eaddr:'DIRA2741',ephone:'0138123456',rmob:'0551234567',email:'hr@sawahel.test'});A.wNext();A.wNext();A.wNext();d.prob='90';A.wNext();A.wNext();A.wNext();Object.assign(d,{basic:'4500',hous:'1125',trans:'400'});A.wNext();A.wNext();o.tplI=W.i;d.ack=true;A.wSubmit();o.tpl=S.tpls.length+':'+!!TPL['نموذج فنيين'];CTAB='tpl';T('con.tpl2',SVC.contracts);CTAB='all';
 W=null;A.newAppt();A.wNext();A.wNext();W.data.reason='متابعة طلب أو معاملة';A.wNext();Object.assign(W.data,{svc:'نقل الخدمات',sub:'متابعة طلب نقل'});A.wNext();let k=1;while([5,6].includes(dd(S.day+k).getUTCDay()))k++;let f=1;while(dd(S.day+f).getUTCDay()!==5)f++;
 W.data.date=iso(S.day+f);Object.assign(W.data,{office:'مكتب العمل بالدمام',time:'09:00'});A.wNext();o.apWeekend=W.i+':'+(W.err.date||'');W.data.date=iso(S.day+k);A.wNext();o.apI=W.i;A.wSubmit();o.appt=S.appts.length;T('svc.appts2',SVC.appts);
 W=null;A.editAppt(S.appts[0].id);W.data.time='10:00';A.wNext();A.wSubmit();o.appt2=S.appts[0].time;
 W=null;A.decSettle('2000000113');A.wNext();W.data.unpaid='1500';A.wNext();W.data.leave='10';A.wNext();A.wNext();Object.assign(W.data,{proof:true,sdate:iso(S.day),rec:'وكيل الورثة'});A.wNext();A.wSubmit();o.dec=S.dec[0].st+':'+S.dec[0].set.tot;T('svc.dec2',SVC.dec);
 W=null;A.newFines();A.wNext();W.data.total='3000';A.wNext();W.data.acts=[FACT[0],FACT[1]];A.wNext();Object.assign(W.data,{al_0:'1000',al_1:'1500'});A.wNext();o.finesErr=W.gerr;W.data.al_1='2000';A.wNext();A.wSubmit();o.fines=!!S.fines;T('svc.fines2',SVC.fines);
 W=null;A.newGroupTransfer();W.data.to=SIS.no;A.wNext();W.data.ids=['2000000110'];A.wNext();W.data.agree=true;A.wSubmit();o.gt=E('2000000110').left+':'+S.outTr.length;T('svc.tr2',SVC.transfer)}

const _mig=mig;mig=function(s){_mig(s);s.trainings=s.trainings||[];if(s.trainDisc===undefined)s.trainDisc=null;s.tvisas=s.tvisas||[];s.cvLinks=s.cvLinks||[];return s};
let TRN=null;addEventListener('hashchange',()=>{TRN=null});
const TCAT=['تقني','إداري','سلامة مهنية','مهارات شخصية','لغات'];
const ACTN={'تركيب الآلات والمعدات الصناعية وصيانتها':[10,20,30,40],'الإنشاءات العامة للمباني':[6,12,20,30],'تشغيل وصيانة المرافق':[12,24,34,44],'تجارة الجملة للمعدات الصناعية':[15,25,35,45]};
const nonNeg=v=>+v>=0?'':'أدخل رقم صحيح';
CAT[1][1][3]=['train','إدارة التدريب','الدورات التدريبية وتعيين الموظفين والإفصاح','cert'];SVCI.train=CAT[1][1][3];
INAV.splice(5,0,['i/cv','السيرة الذاتية','doc']);
FACTS.visas[3]='تأشيرات الحج والعمرة المؤقتة لها إجراءات خاصة، وما هي في المحاكي.';
FACTS.visas.push('التأشيرة المؤقتة من «تأشيرات العمل المؤقت»: تعبي معلومات التأشيرة، وتضيف تفاصيلها، وترسل الطلب.');
Object.assign(FACTS,{train:['تضيف الدورة وتحدد مكانها ومدتها، وتعيّن عليها الموظفين.','تقدر تحفظ التدريب كمسودة وترسله بعدين.','الإفصاح عن بيانات التدريب: السياسة، والخطط المنفذة، والخطة المستقبلية، والتدريب المنتهي بالتوظيف.'],
 est:['تغيير النشاط يعرض لك النشاط الجديد، ونطاقك بعد التغيير، ومعدل التوطين المطلوب.','إغلاق المنشأة: تراجع الملخص، وتوافق على الشروط والأحكام، وتأكد الإغلاق.','في المحاكي: ما تقدر تغلق المنشأة وفيها موظفين أو فواتير أو مخالفات قائمة.']});
GUIDE.visas.push({t:'إصدار تأشيرة عمل مؤقت',s:['تأشيرات العمل الفوري ← الذهاب إلى صفحة الخدمة (تأشيرات العمل المؤقت)','«إصدار تأشيرة»','عبّ معلومات التأشيرة: الجنسية والمهنة وغيرها','«إضافة تفاصيل التأشيرة» ثم «الذهاب إلى الملخص»','«إرسال»']});
Object.assign(GUIDE,{train:[{t:'إضافة دورة جديدة',s:['الخدمات ← إدارة التدريب ← إضافة دورة جديدة','اسم التدريب وتصنيفه، ونوع التكلفة ومبلغها','مكان التدريب: خارج المنشأة أو داخلها أو افتراضي، والدولة والمدينة','تواريخ البداية والنهاية، وإجمالي الوقت، وهل فيه شهادة','اختر الموظفين ← «انتقل إلى الملخص» ← «إرسال التدريب»، أو «حفظ كمسودة»']},{t:'تعيين موظف أو استبعاده',s:['إدارة التدريب ← اضغط على التدريب','للاستبعاد: ⋮ جنب الموظف ← استبعاد من التدريب ← إزالة موظف','للإضافة: «تعيين موظف (أو موظفين)» ← حدد الموظفين ← «تعيين الموظفين»']},{t:'الإفصاح عن بيانات التدريب',s:['إدارة التدريب ← املأ نموذج الإفصاح','المعلومات العامة: سياسة التدريب وإدارة التدريب','الخطط المنفذة: الأعداد والتكلفة والميزانية والأنواع والتحديات','الخطة المستقبلية: الأعداد والتكلفة ونسبة الميزانية','التدريب المنتهي بالتوظيف ← «حفظ الإجابات» أو «إرسال الإجابات»']}],
 est:[{t:'تغيير نشاط المنشأة',s:['معلومات المنشأة ← تغيير النشاط','«اختيار» النشاط الاقتصادي الجديد (حسب ISIC4)','تشوف النطاق الجديد ومعدل التوطين المطلوب بعد التغيير','اختر سبب التغيير','الملخص: التغيير من النشاط الحالي للجديد ← «تغيير النشاط»']},{t:'إغلاق منشأة',s:['معلومات المنشأة ← إغلاق المنشأة','راجع الملخص ووافق على الشروط والأحكام','«إغلاق المنشأة» ثم أكّد الإغلاق']}],
 i_job:[{t:'إنهاء العقد',s:['وظيفتي الحالية ← الذهاب إلى تفاصيل العقد ← إنهاء العقد','«بدء الخدمة»، واختر سبب إنهاء العلاقة التعاقدية','«الذهاب إلى الملخص»، وراجع ووافق على الشروط والأحكام','«إرسال»']},{t:'تقليل فترة الإشعار',s:['الذهاب إلى تفاصيل الوظيفة ← تقليل فترة الإشعار','أدخل التاريخ اللي تبي تنتهي فيه فترة الإشعار','«الذهاب إلى الملخص» ثم «إرسال الطلب»']}],
 i_cv:[{t:'مشاركة السيرة الذاتية',s:['السيرة الذاتية ← مشاركة السيرة الذاتية','«إنشاء رابط مشاركة جديد»','اسم الرابط وتاريخ انتهاء صلاحيته، ووافق على المشاركة','«إنشاء رابط مشاركة»، ثم انسخ الرابط أو حمّل رمز QR']}]});
function badge(k,m){let n=0;if(k==='contracts')n=m.a.filter(e=>e.c.st!=='موثق'||e.c.termReq||(e.c.notice&&e.c.notice.req!=null)).length;if(k==='permits')n=m.ex.filter(e=>wpS(e).k!=='ok').length;if(k==='pays')n=S.pays.filter(p=>p.st==='قيد السداد').length;if(k==='viol')n=S.viols.filter(v=>v.st==='قائمة').length;if(k==='transfer')n=S.transfers.filter(t=>!['مكتمل','ملغى','مرفوض من الموظف'].includes(t.st)).length;if(k==='locs')n=m.unassigned.length;if(k==='prof')n=m.badProf.length;if(k==='users')n=S.users.filter(u=>u.exp!=null&&u.exp-S.day<=30).length;if(k==='dec')n=S.dec.filter(x=>x.st==='بانتظار التصفية').length;if(k==='fines')n=S.fines?0:1;if(k==='train')n=S.trainDisc&&S.trainDisc.st==='مرسل'?0:1;return n?`<span class="bdg">${n}</span>`:''}
M=function(){const a=active(),sa=a.filter(e=>e.saudi),ex=a.filter(e=>!e.saudi);
 const saDoc=sa.filter(e=>e.c.st==='موثق').length,den=saDoc+ex.length,ratio=den?saDoc/den*100:0,t=S.est.thr||[10,20,30,40];
 const ci=ratio<t[0]?0:ratio<t[1]?1:ratio<t[2]?2:ratio<t[3]?3:4;
 const base=ex.filter(e=>wpS(e).k!=='grace'),okP=base.filter(e=>['ok','soon'].includes(wpS(e).k)).length,validPct=base.length?okP/base.length*100:100;
 const bad=ex.filter(e=>['exp','late'].includes(wpS(e).k)),doc=a.filter(e=>e.c.st==='موثق').length,docPct=a.length?doc/a.length*100:100;
 const unassigned=a.filter(e=>!e.loc),badProf=a.filter(e=>!e.profOk),crOk=S.est.crExp>=S.day;
 const usedV=S.visas.filter(v=>v.st==='صادرة').reduce((s,v)=>s+v.n,0),usedT=S.transfers.filter(x=>!['ملغى','مرفوض من الموظف'].includes(x.st)).length,recruit=Math.max(0,[0,1,3,5,8][ci]-usedV-usedT);
 const main={green:a.length<=5?ci>=1:ci>=2,permits:validPct>=80,wps:!S.est.wpsNotes,contracts:doc===a.length},redLong=ci===0&&S.redSince!=null&&S.day-S.redSince>=28;
 return{a,sa,ex,saDoc,ratio,ci,validPct,bad,doc,docPct,unassigned,badProf,crOk,recruit,main,compliant:Object.values(main).every(Boolean),redLong}};
nitCard=function(m){const pos=Math.min(m.ratio,50)/50*100,t=S.est.thr||[10,20,30,40];return `<section class="card"><b>نطاقات: ${NIT[m.ci]}</b><span class="sub">، نسبة التوطين ${pct(m.ratio)}</span><div class="nbar">${NITC.map(c=>`<i style="background:${c}"></i>`).join('')}<u style="right:calc(${pos}% - 2px)"></u></div><div class="nlab">${NIT.map(n=>`<span>${n}</span>`).join('')}</div>
 <p class="note">في المحاكي: النسبة = السعوديين بعقود موثقة ÷ (هم + الوافدين)، والحدود ${t.join(' و')}% قيم تدريبية حسب نشاط المنشأة.</p></section>`};
const cActs2=e=>{const L=cActs(e),c=e.c;if(e.left)return L;if(c.termReq)L.push(['empTermOk',e.id,'الموافقة على إنهاء العلاقة التعاقدية'],['empTermNo',e.id,'رفض إنهاء العلاقة التعاقدية']);if(c.notice&&c.notice.req!=null)L.push(['noticeOk',e.id,'الموافقة على تقليل فترة الإشعار'],['noticeNo',e.id,'رفض تقليل فترة الإشعار']);return L};
rowC=function(e){const c=e.c,s=c.st,pend=/^بانتظار موافقة الموظف/.test(s);
 return `<tr><td><b>${e.name}</b><small>${e.id}</small></td><td>${c.prof||e.prof}</td><td>${c.type||'<span class="sub">لا يوجد</span>'}</td><td>${chip(s)}${s==='بانتظار موافقة الموظف'?`<small>باقي ${Math.max(0,10-(S.day-c.sent))} يوم على الإلغاء التلقائي</small>`:''}${c.termReq&&!e.left?'<small>الموظف طلب إنهاء العقد باتفاق الطرفين</small>':''}${c.notice&&!e.left?`<small>في فترة إشعار لين ${fmt(c.notice.end)}${c.notice.req!=null?'، وطلب تقليلها لين '+fmt(c.notice.req):''}</small>`:''}${pend?`<button class="lnk sm" data-a="asEmp" data-x="${e.id}">ادخل حسابه في قوى أفراد</button>`:''}</td><td>${menu('c'+e.id,cActs2(e))}</td></tr>`};
const _al=alertList;alertList=function(m){const L=_al(m);m.a.forEach(e=>{if(e.c.termReq)L.push(['amber',e.name+' طلب إنهاء العلاقة التعاقدية','#svc/contracts']);if(e.c.notice&&e.c.notice.req!=null)L.push(['amber',e.name+' طلب تقليل فترة الإشعار','#svc/contracts'])});return L};
const _adv=advance;advance=function(n){_adv(n);S.emps.forEach(e=>{if(!e.left&&e.c.notice&&S.day>=e.c.notice.end){delete e.c.notice;terminate(e.id,'استقالة العامل بعد فترة الإشعار')}});save()};
A.empTermOk=id=>{const e=E(id);modal(`<h3>الموافقة على إنهاء عقد ${e.name}</h3><p>السبب: ${e.c.termReq}. بعدها المخالصة في مدتها النظامية.</p>`,[['الموافقة والاستمرار',()=>{const r=e.c.termReq;delete e.c.termReq;terminate(id,r+' بطلب من الموظف');toast('انتهى العقد')},'pri'],['إلغاء',X]])};
A.empTermNo=id=>{const e=E(id);delete e.c.termReq;log('رفضت طلب '+e.name+' لإنهاء العقد');save();toast('رفضت الطلب')};
A.noticeOk=id=>{const e=E(id),n=e.c.notice;n.end=n.req;delete n.req;log('وافقت على تقليل فترة إشعار '+e.name+' لين '+fmt(n.end));save();toast('تمت الموافقة')};
A.noticeNo=id=>{const e=E(id);delete e.c.notice.req;log('رفضت تقليل فترة إشعار '+e.name);save();toast('رفضت الطلب')};
const _vis=SVC.visas;
SVC.visas=()=>_vis()+`<h2 class="sh">تأشيرات العمل المؤقت</h2><p class="sub">للأعمال المؤقتة والموسمية.</p><div class="btns"><button class="pri" data-a="newTVisa">إصدار تأشيرة مؤقتة</button></div>`+(S.tvisas.length?`<div class="tw" style="margin-top:12px"><table class="tb"><thead><tr><th>الطلب</th><th>المهنة والجنسية</th><th>العدد والمدة</th><th>الحالة</th></tr></thead><tbody>${S.tvisas.map(v=>`<tr><td>${v.id}<small>${fmt(v.d)}</small></td><td>${v.prof}<small>${v.nat}، ${v.g}</small></td><td>${v.n}<small>${v.dur}، ${v.why}</small></td><td>${chip(v.st)}</td></tr>`).join('')}</tbody></table></div>`:'');
A.newTVisa=()=>{const c=[['المنشأة قائمة',S.est.st==='قائمة'],['السجل التجاري ساري',M().crOk]];if(!c.every(r=>r[1]))return toast('شروط الخدمة ناقصة',1);startW({title:'إصدار تأشيرة عمل مؤقت',svcName:'تأشيرات العمل الفوري',back:'#svc/visas',gk:'visas',init:{g:'ذكر',n:1,dur:'3 أشهر',why:'مشروع مؤقت'},steps:[
 {t:'معلومات التأشيرة',next:'إضافة تفاصيل التأشيرة',f:[{k:'nat',l:'جنسية الموظف',t:'select',o:NATS,req:1},{k:'prof',l:'المهنة',t:'select',o:PROFS.filter(p=>!SAUDI_ONLY.includes(p)),req:1},{k:'g',l:'الجنس',t:'radio',o:['ذكر','أنثى'],req:1},{k:'n',l:'عدد التأشيرات',t:'number',req:1,v:v=>+v>=1&&+v<=10?'':'العدد بين 1 و10 في المحاكي'},{k:'dur',l:'مدة التأشيرة',t:'select',o:['3 أشهر','6 أشهر'],req:1,help:'مدد تدريبية'},{k:'why',l:'الغرض',t:'select',o:['مشروع مؤقت','عمل موسمي'],req:1}]},
 {t:'تفاصيل التأشيرة',f:[{k:'_d',t:'html',html:d=>`<div class="okc"><b>${d.n} × ${d.prof}</b><small>${d.nat}، ${d.g}، ${d.dur}، ${d.why}</small></div>`}]}],
 sum:d=>dl([['المهنة',d.prof],['الجنسية',d.nat],['الجنس',d.g],['العدد',d.n],['المدة',d.dur],['الغرض',d.why]])+'<p class="note">الرسوم حسب نوع التأشيرة ومدتها، والمحاكي ما يحسبها. وفي المحاكي تصدر فوراً.</p>',submitL:'إرسال',
 submit:d=>{const v={id:ref('TV'),nat:d.nat,prof:d.prof,g:d.g,n:+d.n,dur:d.dur,why:d.why,st:'صادرة',d:S.day};S.tvisas.unshift(v);log('أصدرت '+v.n+' تأشيرة عمل مؤقت ('+v.prof+'، '+v.nat+')');save();return{t:'تم إرسال طلب التأشيرة المؤقتة',h:`<p>رقم الطلب: <b>${v.id}</b></p>`,go:'#svc/visas'}}})};
vEstInfo=function(){const x=S.est,m=M();return crumbs([[null,'معلومات المنشأة']])+`<div class="ph"><div><h1>معلومات المنشأة</h1><p class="sub">${x.name}</p></div><div class="pa"><button data-a="estAct">تغيير النشاط</button><button class="dng" data-a="estClose">إغلاق المنشأة</button></div></div>${aboutBox('est')}
 <section class="card">${dl([['اسم المنشأة',x.name],['رقم المنشأة',x.no],['الرقم الوطني الموحد',x.uni],['السجل التجاري',x.cr],['انتهاء السجل التجاري',fmt(x.crExp)],['النشاط',x.act],['الحالة',x.st],['نطاقات',NIT[m.ci]],['رصيد وزارة الداخلية',money(x.moi)+' ريال']])}</section>
 <h2 class="sh">خدمات المنشأة</h2><div class="svs">${['reg','viol','locs','certs'].map(k=>svCard(k,m)).join('')}</div>`};
function actPrev(a){const t=ACTN[a],r=M().ratio,ci=r<t[0]?0:r<t[1]?1:r<t[2]?2:r<t[3]?3:4;return `<div class="okc"><b>${a}</b><small>نطاقك بعد التغيير: ${NIT[ci]} (نسبة التوطين ${pct(r)})</small><small>معدل التوطين المطلوب للأخضر المتوسط: ${t[1]}%، قيم تدريبية.</small></div>`}
A.estAct=()=>startW({title:'تغيير نشاط المنشأة',nav:'estinfo',back:'#estinfo',gk:'est',crumbs:[['#estinfo','معلومات المنشأة'],[null,'تغيير النشاط']],init:{},steps:[
 {t:'النشاط الجديد',f:[{k:'act',l:'اختر النشاط الاقتصادي الجديد',t:'select',o:()=>Object.keys(ACTN).filter(a=>a!==S.est.act),req:1,rr:1},{k:'_p',t:'html',html:d=>d.act?actPrev(d.act):''}]},
 {t:'سبب التغيير',f:[{k:'why',l:'سبب تغيير نشاط المنشأة',t:'select',o:['تغيير طبيعة عمل المنشأة','تصحيح النشاط المسجل','التوسع في نشاط جديد'],req:1}]}],
 sum:d=>dl([['النشاط الحالي',S.est.act],['النشاط الجديد',d.act],['النطاق الحالي',NIT[M().ci]],['السبب',d.why]])+actPrev(d.act),submitL:'تغيير النشاط',
 submit:d=>{const old=S.est.act;S.est.act=d.act;S.est.thr=ACTN[d.act];log('غيّرت نشاط المنشأة من «'+old+'» إلى «'+d.act+'»');track();return{t:'تم تغيير النشاط',h:`<p>نطاقك الحين: ${NIT[M().ci]}.</p>`,go:'#estinfo'}}});
A.estClose=()=>{const m=M(),c=[['ما فيه موظفين على المنشأة',m.a.length===0,m.a.length+' موظف'],['ما فيه فواتير بانتظار السداد',!S.pays.some(p=>p.st==='قيد السداد')],['ما فيه مخالفات قائمة',!S.viols.some(v=>v.st==='قائمة')]];
 if(S.est.st!=='قائمة')return toast('المنشأة مغلقة',1);
 if(!c.every(r=>r[1]))return modal('<h3>إغلاق المنشأة</h3><p>ما تقدر تغلق المنشأة الحين. في المحاكي لازم:</p>'+condList(c)+'<p class="note">في الواقع تنقل خدمات الموظفين أو تنهي عقودهم أول.</p>',[['رجوع',X]]);
 modal(`<h3>إغلاق المنشأة</h3>${dl([['المنشأة',S.est.name],['رقم المنشأة',S.est.no]])}<div class="chk"><label><input type="checkbox" id="mack"> قرأت شروط وأحكام إغلاق المنشأة، وأوافق عليها</label></div>`,[['إغلاق المنشأة',()=>{if(!$('#mack').checked){toast('وافق على الشروط والأحكام أول',1);return false}setTimeout(()=>modal('<h3>تأكيد الإغلاق</h3><p>بعد الإغلاق تتوقف خدمات المنشأة. وتقدر ترجع لأول حالة من «ابدأ من جديد».</p>',[['أكّد الإغلاق',()=>{S.est.st='مغلقة';log('أغلقت المنشأة');save();toast('انغلقت المنشأة')},'dng'],['إلغاء',X]]),0)},'dng'],['إلغاء',X]])};
SVC.train=()=>{const t=TRN&&S.trainings.find(x=>x.id===TRN);if(t)return trnView(t);
 return svcHead('train','إدارة التدريب','إضافة الدورات التدريبية، وتعيين الموظفين عليها، والإفصاح عن بيانات التدريب.',`<button class="pri" data-a="newTrn">إضافة دورة جديدة</button><button data-a="trnDisc">املأ نموذج الإفصاح</button>`)+
 (S.trainDisc?`<p class="okm">نموذج الإفصاح: ${S.trainDisc.st==='مرسل'?'مرسل':'محفوظ كمسودة'}</p>`:'<p class="tip">ما عبّيت نموذج الإفصاح عن بيانات التدريب.</p>')+
 (S.trainings.length?`<div class="tw"><table class="tb"><thead><tr><th>التدريب</th><th>المكان</th><th>المدة</th><th>الموظفين</th><th>الحالة</th></tr></thead><tbody>${S.trainings.map(t=>`<tr><td><button class="lnk" data-a="trnOpen" data-x="${t.id}">${esc(t.name)}</button><small>${t.cat}</small></td><td>${t.place}${t.city?'، '+t.city:''}</td><td>${t.from} إلى ${t.to}<small>${t.hours} ساعة</small></td><td>${t.ids.length}</td><td>${chip(t.st)}</td></tr>`).join('')}</tbody></table></div>`:'<p class="empty">ما فيه دورات.</p>')};
function trnView(t){return crumbs([['#services','الخدمات'],['#svc/train','إدارة التدريب'],[null,esc(t.name)]])+`<div class="ph"><div><h1>${esc(t.name)}</h1><p class="sub">${chip(t.st)} ${t.cat}، ${t.place}</p></div><div class="pa"><button data-a="trnBack">رجوع للتدريبات</button>${t.st==='مسودة'?`<button class="pri" data-a="trnSend" data-x="${t.id}">إرسال التدريب</button>`:''}<button data-a="trnAssign" data-x="${t.id}">تعيين موظف (أو موظفين)</button></div></div>
 <section class="card">${dl([['التكلفة',t.cost==='مدفوع'?money(t.amt)+' ريال':'مجاني'],['المكان',t.place+(t.city?'، '+t.city:'')+(t.country?'، '+t.country:'')],['المدة',t.from+' إلى '+t.to+'، '+t.hours+' ساعة'],['شهادة بعد الإتمام',t.cert]])}</section><h2 class="sh">الموظفين في التدريب</h2>
 ${t.ids.length?`<div class="tw"><table class="tb"><thead><tr><th>الموظف</th><th>المهنة</th><th>الإجراءات</th></tr></thead><tbody>${t.ids.map(id=>`<tr><td>${E(id).name}<small>${id}</small></td><td>${E(id).prof}</td><td>${menu('tn'+id,[['trnRemove',t.id+'|'+id,'استبعاد من التدريب']])}</td></tr>`).join('')}</tbody></table></div>`:'<p class="empty">ما فيه موظفين.</p>'}`}
function addTrn(d,st){const t={id:ref('TN'),name:d.name.trim(),cat:d.cat,cost:d.cost,amt:+d.amt||0,place:d.place,country:d.place==='تدريب افتراضي'?'':d.country,city:d.place==='تدريب افتراضي'||d.country!=='المملكة العربية السعودية'?'':d.city,from:d.from,to:d.to,hours:+d.hours,cert:d.cert,ids:d.ids.slice(),st};S.trainings.unshift(t);log((st==='مسودة'?'حفظت مسودة تدريب: ':'أرسلت التدريب للموظفين: ')+t.name);save();return{t:st==='مسودة'?'انحفظ التدريب كمسودة':'تم إرسال التدريب للموظفين',h:`<p>${esc(t.name)}، ${t.ids.length} موظف.</p>`,go:'#svc/train'}}
A.newTrn=()=>startW({title:'إضافة دورة جديدة',svcName:'إدارة التدريب',back:'#svc/train',gk:'train',init:{cost:'مجاني',place:'داخل المنشأة',country:'المملكة العربية السعودية',city:'الدمام',cert:'نعم',ids:[],from:iso(S.day+7),to:iso(S.day+9)},steps:[
 {t:'معلومات التدريب',f:[{k:'name',l:'اسم التدريب',t:'text',req:1},{k:'cat',l:'تصنيف التدريب',t:'select',o:TCAT,req:1},{k:'cost',l:'نوع التكلفة',t:'radio',o:['مجاني','مدفوع'],req:1,rr:1},{k:'amt',l:'مبلغ التكلفة',t:'number',req:1,show:d=>d.cost==='مدفوع',v:v=>+v>0?'':'أدخل المبلغ'}]},
 {t:'مكان التدريب',f:[{k:'place',l:'مكان انعقاد التدريب',t:'radio',o:['مركز تدريب خارج المنشأة','داخل المنشأة','تدريب افتراضي'],req:1,rr:1},{k:'country',l:'الدولة',t:'select',o:['المملكة العربية السعودية','خارج المملكة'],req:1,rr:1,show:d=>d.place!=='تدريب افتراضي'},{k:'city',l:'المدينة',t:'select',o:CITIES,req:1,show:d=>d.place!=='تدريب افتراضي'&&d.country==='المملكة العربية السعودية'}]},
 {t:'المدة والشهادة',f:[{k:'from',l:'بداية التدريب',t:'date',req:1},{k:'to',l:'نهاية التدريب',t:'date',req:1,v:(v,d)=>dayOf(v)<dayOf(d.from)?'النهاية لازم تكون بعد البداية':''},{k:'hours',l:'إجمالي الوقت المتوقع للتدريب (ساعات)',t:'number',req:1,v:v=>+v>0?'':'أدخل الساعات'},{k:'cert',l:'فيه شهادة بعد إتمام التدريب؟',t:'radio',o:['نعم','لا'],req:1}]},
 {t:'الموظفين',f:[{k:'ids',l:'اختر الموظفين اللي تبي تضيفهم للتدريب',t:'checks',o:()=>active().map(e=>({v:e.id,l:e.name+' ('+e.prof+')'})),req:1}]}],
 toSum:'انتقل إلى الملخص',sum:d=>dl([['التدريب',d.name+'، '+d.cat],['التكلفة',d.cost==='مدفوع'?money(d.amt)+' ريال':'مجاني'],['المكان',d.place+(d.place==='تدريب افتراضي'?'':'، '+(d.country==='المملكة العربية السعودية'?d.city:d.country))],['المدة',d.from+' إلى '+d.to+'، '+d.hours+' ساعة'],['الموظفين',d.ids.map(id=>E(id).name).join('، ')]])+'<div class="btns"><button data-a="trnDraft">حفظ كمسودة</button></div>',
 submitL:'إرسال التدريب',submit:d=>addTrn(d,'مرسل')});
A.trnDraft=()=>{if(W)W.result=addTrn(W.data,'مسودة')};
A.trnOpen=id=>{TRN=id};A.trnBack=()=>{TRN=null};
A.trnSend=id=>{const t=S.trainings.find(x=>x.id===id);t.st='مرسل';log('أرسلت التدريب للموظفين: '+t.name);save();toast('انرسل التدريب')};
A.trnRemove=x=>{const [tid,eid]=x.split('|'),t=S.trainings.find(y=>y.id===tid);modal(`<h3>استبعاد ${E(eid).name} من التدريب؟</h3>`,[['إزالة موظف',()=>{t.ids=t.ids.filter(i=>i!==eid);log('استبعدت '+E(eid).name+' من '+t.name);save();toast('تمت الإزالة')},'dng'],['إلغاء',X]])};
A.trnAssign=tid=>{const t=S.trainings.find(y=>y.id===tid),L=active().filter(e=>!t.ids.includes(e.id));if(!L.length)return toast('كل الموظفين في التدريب');modal(`<h3>تعيين موظف (أو موظفين)</h3><div class="chk">${L.map(e=>`<label><input type="checkbox" class="mt" value="${e.id}"> ${e.name}</label>`).join('')}</div>`,[['تعيين الموظفين',()=>{const ids=[...document.querySelectorAll('.mt:checked')].map(i=>i.value);if(!ids.length){toast('حدد موظف واحد على الأقل',1);return false}t.ids=t.ids.concat(ids);log('عيّنت '+ids.length+' موظف على '+t.name);save();toast('تم التعيين')},'pri'],['إلغاء',X]])};
A.trnDisc=()=>{const p=S.trainDisc&&S.trainDisc.data||{};startW({title:'نموذج الإفصاح عن بيانات التدريب',svcName:'إدارة التدريب',back:'#svc/train',gk:'train',init:Object.assign({policy:'لا',dept:'لا',types:[],chal:[],emp:'لا'},p),steps:[
 {t:'المعلومات العامة',f:[{k:'policy',l:'عند المنشأة سياسة للتدريب؟',t:'radio',o:['نعم','لا'],req:1},{k:'dept',l:'عند المنشأة إدارة مخصصة للتدريب؟',t:'radio',o:['نعم','لا'],req:1}]},
 {t:'الخطط المنفذة',f:[{k:'sa',l:'عدد السعوديين اللي تدربوا',t:'number',req:1,v:nonNeg},{k:'ex',l:'عدد غير السعوديين اللي تدربوا',t:'number',req:1,v:nonNeg},{k:'cost',l:'التكلفة الإجمالية لأنشطة التدريب (ريال)',t:'number',req:1,v:nonNeg},{k:'budget',l:'الميزانية المخصصة للتدريب (ريال)',t:'number',req:1,v:nonNeg},{k:'types',l:'أنواع وأنشطة التدريب في منشأتك',t:'checks',o:TCAT,req:1},{k:'chal',l:'أهم التحديات في تدريب الموظفين',t:'checks',o:['التكلفة','وقت الموظفين','توفر المدربين','قياس أثر التدريب']}]},
 {t:'الخطة المستقبلية',f:[{k:'fsa',l:'عدد السعوديين المخطط تدريبهم',t:'number',req:1,v:nonNeg},{k:'fex',l:'عدد غير السعوديين المخطط تدريبهم',t:'number',req:1,v:nonNeg},{k:'fcost',l:'التكلفة المستقبلية المتوقعة (ريال)',t:'number',req:1,v:nonNeg},{k:'fpct',l:'نسبة الميزانية للتدريب (%)',t:'number',req:1,v:v=>+v>=0&&+v<=100?'':'نسبة بين 0 و100'}]},
 {t:'طريقة التدريب والتوظيف',f:[{k:'emp',l:'فيه تدريب منتهي بالتوظيف؟',t:'radio',o:['نعم','لا'],req:1,rr:1},{k:'empN',l:'عدد المتدربين اللي توظفوا',t:'number',req:1,show:d=>d.emp==='نعم',v:nonNeg}]}],
 sum:d=>dl([['سياسة تدريب',d.policy],['إدارة تدريب',d.dept],['تدربوا',d.sa+' سعودي، '+d.ex+' غير سعودي'],['التكلفة والميزانية',money(d.cost)+' من '+money(d.budget)+' ريال'],['الخطة القادمة',d.fsa+' سعودي، '+d.fex+' غير سعودي'],['تدريب منتهي بالتوظيف',d.emp+(d.emp==='نعم'?' ('+d.empN+')':'')]])+'<div class="btns"><button data-a="discSave">حفظ الإجابات</button></div>',
 submitL:'إرسال الإجابات',submit:d=>{S.trainDisc={st:'مرسل',data:Object.assign({},d),d:S.day};log('أرسلت نموذج الإفصاح عن بيانات التدريب');save();return{t:'تم إرسال الإفصاح',h:'',go:'#svc/train'}}})};
A.discSave=()=>{if(!W)return;S.trainDisc={st:'مسودة',data:Object.assign({},W.data),d:S.day};save();W.result={t:'انحفظت الإجابات',h:'<p>تقدر تكمل وترسلها بعدين.</p>',go:'#svc/train'}};
const IJN={svcName:'وظيفتي الحالية',back:'#i/job',nav:'i/job',gk:'i_job'};
IV.job=()=>{const u=meI(),e=u.e;if(u.kind==='cand')return ihead('وظيفتي الحالية')+`<section class="card">${dl([['صاحب العمل',u.c.from],['المهنة',u.c.prof],['رخصة العمل',u.c.wp>=S.day?'سارية حتى '+fmt(u.c.wp):'منتهية'],['الراتب الأساسي',money(u.c.basic)]])}</section>`;
 const n=e.c.notice;return ihead('وظيفتي الحالية')+aboutBoxI('i_job')+`<section class="card">${dl([['صاحب العمل',S.est.name],['المهنة',e.prof],['المسمى الوظيفي',e.c.title||e.prof],['حالة العقد',e.c.st],['نوع العقد',e.c.type||'لا يوجد'],['الراتب الأساسي',money(e.basic)],['رخصة العمل',e.saudi?'لا تنطبق':wpS(e).l]])}
 ${n&&!e.left?`<p class="tip">أنت في فترة إشعار لين ${fmt(n.end)}${n.req!=null?'، وطلبت تقليلها لين '+fmt(n.req)+'، وبانتظار صاحب العمل':''}.</p>`:''}${e.c.termReq&&!e.left?'<p class="tip">طلبت إنهاء العقد باتفاق الطرفين، وبانتظار صاحب العمل.</p>':''}
 <div class="btns"><a class="b" href="#i/c">الذهاب إلى تفاصيل العقد</a>${e.c.st==='موثق'&&!n&&!e.c.termReq&&!e.left?'<button class="dng" data-a="iTermStart">إنهاء العقد</button>':''}${n&&n.req==null&&!e.left?'<button class="pri" data-a="iNotice">تقليل فترة الإشعار</button>':''}</div></section>`};
A.iTermStart=()=>{const e=meI().e;startW(Object.assign({title:'إنهاء العقد',crumbs:[['#i/home','الرئيسية'],['#i/job','وظيفتي الحالية'],[null,'إنهاء العقد']],init:{},steps:[
 {t:'بدء الخدمة',next:'بدء الخدمة',f:[{k:'_i',t:'html',html:()=>'<p>تقدر تنهي علاقتك التعاقدية مع صاحب العمل. الاستقالة تبدأ معها فترة إشعار، والإنهاء باتفاق الطرفين يحتاج موافقة صاحب العمل.</p><p class="note">فترة الإشعار في المحاكي 30 يوم (قيمة تدريبية).</p>'}]},
 {t:'سبب الإنهاء',f:[{k:'reason',l:'اختر سبب إنهاء العلاقة التعاقدية',t:'select',o:['استقالة','اتفاق الطرفين'],req:1}]}],
 sum:d=>dl([['صاحب العمل',S.est.name],['السبب',d.reason],['بعد الإرسال',d.reason==='استقالة'?'تبدأ فترة إشعار 30 يوم (تدريبي)':'ينتظر موافقة صاحب العمل']])+field({k:'agree',l:'راجعت المعلومات، وأوافق على الشروط والأحكام',t:'check'},d,W.err),
 sumV:d=>d.agree?'':'وافق على الشروط والأحكام أول',submitL:'إرسال',
 submit:d=>{if(d.reason==='استقالة'){e.c.notice={start:S.day,end:S.day+30};log(e.name+' قدّم استقالته من قوى أفراد، وفترة الإشعار لين '+fmt(e.c.notice.end))}else{e.c.termReq='اتفاق الطرفين';log(e.name+' طلب إنهاء العقد باتفاق الطرفين')}save();
  return{t:'تم إرسال الطلب',h:d.reason==='استقالة'?'<p>بدأت فترة الإشعار. تقدر تطلب تقليلها من «وظيفتي الحالية».</p>':'<p>صاحب العمل يوافق أو يرفض من قوى أعمال.</p><p class="tip"><button class="lnk" data-a="asBiz">رجوع لقوى أعمال</button>، ووافق من إدارة عقود العمل.</p>',go:'#i/job',backL:'العودة إلى وظيفتي الحالية'}}},IJN))};
A.iNotice=()=>{const e=meI().e,n=e.c.notice;startW(Object.assign({title:'تقليل فترة الإشعار',crumbs:[['#i/home','الرئيسية'],['#i/job','وظيفتي الحالية'],[null,'تقليل فترة الإشعار']],init:{},steps:[
 {t:'التاريخ الجديد',f:[{k:'_i',t:'html',html:()=>`<p>فترة الإشعار الحالية تنتهي ${fmt(n.end)}.</p>`},{k:'date',l:'التاريخ اللي تبي تنتهي فيه فترة الإشعار',t:'date',req:1,v:v=>{const x=dayOf(v);return x<=S.day?'اختر تاريخ بعد اليوم':x>=n.end?'التاريخ لازم يكون قبل '+fmt(n.end):''}}]}],
 sum:d=>dl([['النهاية الحالية',fmt(n.end)],['النهاية المطلوبة',d.date]])+'<p class="note">في المحاكي: الطلب يروح لصاحب العمل يوافق أو يرفض.</p>',submitL:'إرسال الطلب',
 submit:d=>{n.req=dayOf(d.date);log(e.name+' طلب تقليل فترة الإشعار لين '+d.date);save();return{t:'تم إرسال الطلب',h:'<p class="tip"><button class="lnk" data-a="asBiz">رجوع لقوى أعمال</button>، ووافق من إدارة عقود العمل.</p>',go:'#i/job',backL:'العودة إلى وظيفتي الحالية'}}},IJN))};
IV.cv=()=>{const u=meI(),p=u.e?{prof:u.e.prof,emp:S.est.name}:{prof:u.c.prof,emp:u.c.from},L=S.cvLinks.filter(l=>l.uid===u.id);
 return ihead('السيرة الذاتية')+aboutBoxI('i_cv')+`<section class="card"><div class="eh"><span class="si">${ic('id')}</span><div><b>${u.name}</b><small>${p.prof}</small></div></div>${dl([['الخبرة الحالية',p.prof+' في '+p.emp]])}</section>
 <h2 class="sh">مشاركة السيرة الذاتية</h2><div class="btns"><button class="pri" data-a="newCvLink">إنشاء رابط مشاركة جديد</button></div>${L.length?`<div class="tw" style="margin-top:12px"><table class="tb"><thead><tr><th>الرابط</th><th>ينتهي</th><th>الإجراءات</th></tr></thead><tbody>${L.map(l=>`<tr><td><b>${esc(l.name)}</b><small dir="ltr">${l.code}</small></td><td>${fmt(l.exp)}</td><td><button data-a="na">نسخ الرابط</button> <button data-a="na">تحميل رمز QR</button></td></tr>`).join('')}</tbody></table></div>`:'<p class="empty">ما عندك روابط مشاركة.</p>'}`};
A.newCvLink=()=>{const u=meI();startW({title:'إنشاء رابط مشاركة جديد',svcName:'السيرة الذاتية',back:'#i/cv',nav:'i/cv',gk:'i_cv',crumbs:[['#i/home','الرئيسية'],['#i/cv','السيرة الذاتية'],[null,'رابط مشاركة جديد']],init:{exp:iso(S.day+30)},noSum:true,submitL:'إنشاء رابط مشاركة',steps:[
 {t:'بيانات الرابط',f:[{k:'name',l:'اسم رابط السيرة الذاتية',t:'text',req:1},{k:'exp',l:'تاريخ انتهاء صلاحية الرابط',t:'date',req:1,v:v=>dayOf(v)>S.day?'':'اختر تاريخ بعد اليوم'},{k:'agree',l:'أوافق على إضافة الرابط ومشاركة معلوماتي',t:'check',req:1}]}],
 submit:d=>{const l={id:ref('CV'),uid:u.id,name:d.name.trim(),exp:dayOf(d.exp),code:'cv-'+Math.random().toString(36).slice(2,8)};S.cvLinks.unshift(l);log(u.name+' أنشأ رابط مشاركة للسيرة الذاتية');save();
  return{t:'تم إنشاء الرابط',h:`<p dir="ltr">${l.code}</p><p class="note">رابط تدريبي، ما يفتح صفحة حقيقية.</p><div class="btns" style="justify-content:center"><button data-a="na">نسخ الرابط</button><button data-a="na">تحميل رمز QR</button></div>`,go:'#i/cv',backL:'العودة إلى السيرة الذاتية'}}})};
const _gF=guideFor;guideFor=function(){const [r,x]=route().split('/'),k=r==='estinfo'?'est':r==='i'&&x==='job'?'i_job':r==='i'&&x==='cv'?'i_cv':null,g=k&&GUIDE[k];
 return g?`<section><h4>خطوات الشرح الرسمي لهذي الصفحة</h4>${g.map(fl=>`<div class="flow"><b>${fl.t}</b><ol>${fl.s.map(s=>`<li>${s}</li>`).join('')}</ol></div>`).join('')}</section>`:_gF()};
TASKS.push({t:'أضف دورة تدريبية في السلامة المهنية لموظفين اثنين',h:'الخدمات ← إدارة التدريب ← إضافة دورة جديدة، وأرسلها للموظفين.',go:'#svc/train',ok:()=>S.trainings.some(t=>t.st==='مرسل'&&t.cat==='سلامة مهنية'&&t.ids.length>=2)},
 {t:'أرسل نموذج الإفصاح عن بيانات التدريب',h:'الخدمات ← إدارة التدريب ← املأ نموذج الإفصاح.',go:'#svc/train',ok:()=>!!S.trainDisc&&S.trainDisc.st==='مرسل'},
 {t:'أصدر تأشيرة عمل مؤقت',h:'الخدمات ← تأشيرات العمل الفوري ← إصدار تأشيرة مؤقتة.',go:'#svc/visas',ok:()=>S.tvisas.length>0});
const _st2=selftest2;selftest2=function(o,T){_st2(o,T);
 T('svc.train',SVC.train);T('estinfo3',vEstInfo);T('visas3',SVC.visas);
 W=null;A.newTrn();Object.assign(W.data,{name:'السلامة في المواقع',cat:'سلامة مهنية'});A.wNext();A.wNext();W.data.hours='12';A.wNext();W.data.ids=['2000000101','2000000104'];A.wNext();o.trnI=W.i;A.wSubmit();TRN=S.trainings[0].id;T('trnView',SVC.train);A.trnSend(TRN);TRN=null;
 W=null;A.newTrn();Object.assign(W.data,{name:'مسودة',cat:'تقني',ids:['2000000102']});W.data.hours='4';A.wNext();A.wNext();A.wNext();A.wNext();A.trnDraft();o.trn=S.trainings.map(t=>t.st).join('|');
 W=null;A.trnDisc();A.wNext();Object.assign(W.data,{sa:'3',ex:'5',cost:'9000',budget:'12000',types:['سلامة مهنية']});A.wNext();Object.assign(W.data,{fsa:'4',fex:'6',fcost:'15000',fpct:'5'});A.wNext();A.wNext();A.wSubmit();o.disc=S.trainDisc.st;
 W=null;A.newTVisa();Object.assign(W.data,{nat:'الهند',prof:'فني لحام'});A.wNext();A.wNext();A.wSubmit();o.tv=S.tvisas.length;T('visas4',SVC.visas);
 W=null;const ci0=M().ci;A.estAct();W.data.act='الإنشاءات العامة للمباني';T('actWiz',vWizard);A.wNext();W.data.why='تصحيح النشاط المسجل';A.wNext();A.wSubmit();o.act=ci0+'>'+M().ci;T('home3',vHome);
 A.estClose();o.closeBlocked=!$('#ov').hidden;closeModal();
 S.auth={acct:'ind',uid:'2000000109'};T('i.job3',IV.job);T('i.cv',IV.cv);W=null;A.iTermStart();A.wNext();W.data.reason='استقالة';A.wNext();W.data.agree=true;A.wSubmit();const e9=E('2000000109');o.notice=e9.c.notice.end;
 W=null;A.iNotice();W.data.date=iso(S.day+10);A.wNext();A.wSubmit();o.req=e9.c.notice.req;S.auth={acct:'biz',uid:'1000000902'};T('con3',SVC.contracts);A.noticeOk('2000000109');advance(11);o.resigned=e9.left+':'+e9.c.st;
 S.auth={acct:'ind',uid:'2000000108'};W=null;A.iTermStart();A.wNext();W.data.reason='اتفاق الطرفين';A.wNext();W.data.agree=true;A.wSubmit();o.termReq=E('2000000108').c.termReq;S.auth={acct:'biz',uid:'1000000902'};E('2000000108').c.termReq&&(delete E('2000000108').c.termReq,terminate('2000000108','اتفاق الطرفين بطلب من الموظف'));o.agreed=E('2000000108').left;
 S.auth={acct:'ind',uid:'1000000201'};W=null;A.newCvLink();W.data.name='للتقديم';W.data.agree=true;A.wNext();o.cv=S.cvLinks.length;T('i.cv2',IV.cv);S.auth={acct:'biz',uid:'1000000902'}};

function modal(html,btns){MB=btns;const o=$('#ov');o.innerHTML=`<div class="md" role="dialog" aria-modal="true">${html}<div class="btns">${btns.map((b,i)=>b[3]?'':`<button data-mb="${i}" class="${b[2]||''}">${b[0]}</button>`).join('')}</div></div>`;o.hidden=false}
function closeModal(){const o=$('#ov');if(o){o.hidden=true;o.innerHTML=''}}
function closeMenus(){document.querySelectorAll('.menu.open').forEach(m=>m.classList.remove('open'))}
A.cdet=id=>{location.hash='#cdet/'+id};A.emp=id=>{location.hash='#emp/'+id};
A.goPermits=()=>{location.hash='#svc/permits'};A.goContracts=()=>{location.hash='#svc/contracts'};A.goPays=()=>{location.hash='#svc/pays'};
A.na=()=>toast('هذي الخاصية غير متاحة في المحاكي');A.vf=x=>{VF=x};A.ptab=x=>{PT=x};A.print=()=>print();
A.nav=()=>{NAVOPEN=!NAVOPEN};A.tr=()=>{TROPEN=!TROPEN};
A.adv=n=>{advance(+n);toast('صار اليوم في المحاكي '+fmt(S.day))};
A.reset=()=>modal('<h3>تبدأ من جديد؟</h3><p>ترجع المنشأة والموظفين والمهام لأول حالة، وينمسح كل اللي سويته.</p>',[['إي، ابدأ من جديد',()=>{S=mig(seed());W=null;TROPEN=false;save();location.hash='#login';toast('رجع كل شي لأوله')},'dng'],['لا',X]]);
function nfNum(){const r=()=>10+Math.floor(Math.random()*90),n=r();let a=r(),b=r();while(a===n)a=r();while(b===n||b===a)b=r();NF.num=n;NF.ch=[n,a,b].sort(()=>Math.random()-.5)}
A.gate=acct=>{NF={acct,uid:null,stage:'pick'};location.hash='#nafath'};
A.nfGo=()=>{if(!NF.uid)return toast('اختر الهوية اللي بتدخل فيها',1);NF.stage='num';nfNum()};
A.nfBack=()=>{NF.stage='pick'};
A.nfPick=x=>{if(+x!==NF.num){toast('الرقم ما يطابق. جرّب مرة ثانية',1);nfNum();return}login(NF.acct,NF.uid)};
function login(acct,uid){S.auth={acct,uid};NF=null;track();save();location.hash=acct==='biz'?'#est':'#i/home'}
A.logout=()=>{S.auth=null;W=null;TROPEN=false;NAVOPEN=false;save();location.hash='#login'};
A.asEmp=id=>{W=null;TROPEN=false;closeModal();S.auth={acct:'ind',uid:id};save();location.hash='#i/home'};
A.asBiz=uid=>{W=null;TROPEN=false;closeModal();S.auth={acct:'biz',uid:uid||'1000000902'};save();location.hash='#home'};
A.goTask=i=>{const t=TASKS[+i];TROPEN=false;W=null;if(!S.auth||S.auth.acct!=='biz')S.auth={acct:'biz',uid:'1000000902'};save();if(location.hash===t.go)render();else location.hash=t.go};
function switchList(){const biz=S.auth.acct==='biz',cur=S.auth.uid;
 const pend=active().filter(e=>e.id!==cur&&indPend({id:e.id,e}).length),cs=CANDS.filter(c=>!E(c.id)&&c.id!==cur&&S.transfers.some(t=>t.cid===c.id&&t.st==='بانتظار موافقة الموظف'));
 return `<div class="swl">${!biz||cur!=='1000000902'?'<button data-a="asBiz" data-x="1000000902">قوى أعمال: أنت (المتدرب)<small>المفوض على المنشأة</small></button>':''}${!biz||cur!=='1000000901'?'<button data-a="asBiz" data-x="1000000901">قوى أعمال: مدير المجموعة<small>يقدر يعدل صلاحيات المفوضين</small></button>':''}
 ${pend.map(e=>`<button data-a="asEmp" data-x="${e.id}">قوى أفراد: ${e.name}<small>عنده طلب بانتظار رده</small></button>`).join('')}${cs.map(c=>`<button data-a="asEmp" data-x="${c.id}">قوى أفراد: ${c.name}<small>عنده عرض نقل بانتظار رده</small></button>`).join('')}
 <label class="ml" for="swsel">قوى أفراد: أي موظف</label><select id="swsel" data-sw="1"><option value="">اختر الموظف</option>${active().map(e=>`<option value="${e.id}">${e.name}</option>`).join('')}${CANDS.filter(c=>!E(c.id)).map(c=>`<option value="${c.id}">${c.name} (في منشأة أخرى)</option>`).join('')}</select></div>`}
function guideFor(){const [r,x]=route().split('/');const k=r==='svc'?x:r==='wizard'&&W?W.cfg.gk:r==='ind'?'ind':r==='emps'||r==='emp'?'emps':r==='cdet'?'contracts':r==='i'?(x==='c'||x==='contracts'?'i_contracts':x==='certs'?'i_certs':null):null;const g=k&&GUIDE[k];
 return g?`<section><h4>خطوات الشرح الرسمي لهذي الصفحة</h4>${g.map(fl=>`<div class="flow"><b>${fl.t}</b><ol>${fl.s.map(s=>`<li>${s}</li>`).join('')}</ol></div>`).join('')}</section>`:''}
function vTrain(){const n=TASKS.filter(t=>t.ok()).length;
 return `<aside class="trd${TROPEN?' open':''}" aria-label="التلميحات"><div class="trh"><b>التلميحات</b><button class="x" data-a="tr" aria-label="إغلاق">✕</button></div>
 <section><h4>اليوم في المحاكي: ${fmt(S.day)}</h4><p class="sub">قدّم الوقت عشان تشوف المهل: إلغاء العقد بعد 10 أيام بدون رد، ومهلة 90 يوم لرخصة العمل، و14 يوم عند الداخلية في النقل.</p><div class="btns sm">${[[1,'يوم'],[7,'أسبوع'],[14,'14 يوم'],[30,'شهر']].map(x=>`<button data-a="adv" data-x="${x[0]}">+ ${x[1]}</button>`).join('')}</div></section>
 <section><h4>تبديل سريع للحساب</h4>${switchList()}</section>${guideFor()}
 <section><h4>المهام: ${n} من ${TASKS.length}</h4><div class="prog"><i style="width:${n/TASKS.length*100}%"></i></div><ul class="tasks">${TASKS.map((t,i)=>{const ok=t.ok();return `<li class="${ok?'done':''}"><span class="tk">${ok?'✓':''}</span><div><b>${t.t}</b><details><summary>تلميح</summary><p>${t.h}</p></details><button class="lnk" data-a="goTask" data-x="${i}">روح للخدمة</button></div></li>`}).join('')}</ul></section>
 <section><button data-a="reset">ابدأ من جديد</button></section></aside>`}
function render(){const [r,x]=route().split('/');let html;
 if(!S.auth){if(r==='nafath'&&NF)html=vNafath();else if(r!=='login'){location.replace('#login');return}else html=vLogin();$('#app').innerHTML=TAPE+html;return}
 if(r==='login'||r==='nafath'){location.replace(S.auth.acct==='biz'?'#home':'#i/home');return}
 const biz=S.auth.acct==='biz';
 if(r==='wizard'&&!W){location.replace(biz?'#services':'#i/home');return}
 if(biz){if(r==='i'){location.replace('#home');return}if(r==='est'){$('#app').innerHTML=TAPE+vEst();return}
  html=r==='wizard'?vWizard():r==='services'?vServices():r==='svc'&&SVC[x]?SVC[x]():r==='emps'?vEmps():r==='emp'?vEmp(x):r==='cdet'?vCdet(x):r==='ind'?SVC.ind():r==='estinfo'?vEstInfo():r==='payusers'?vPayUsers():r==='notif'?vNotif():vHome()}
 else{if(r!=='i'&&r!=='wizard'){location.replace('#i/home');return}if(!meI()){S.auth=null;save();location.replace('#login');return}html=r==='wizard'?vWizard():(IV[x]||IV.home)()}
 $('#app').innerHTML=shell(html)}
function fieldOf(k){if(!W)return;for(const s of W.cfg.steps)for(const f of s.f)if(f.k===k)return f}
function onInput(ev){const el=ev.target,ds=el.dataset||{};
 if(ds.q!=null){if(ev.type==='input'){const q=el.value.trim();document.querySelectorAll('.sv[data-n]').forEach(c=>c.hidden=!!q&&!c.dataset.n.includes(q))}return}
 if(ds.nf){NF.uid=el.value;return}
 if(ev.type==='change'&&ds.cf){CF=el.value;render();return}
 if(ev.type==='change'&&ds.rm){RM=+el.value;render();return}
 if(ev.type==='change'&&ds.sw){if(el.value){A.asEmp(el.value);render()}return}
 const k=ds.k;if(!W||!k)return;const d=W.data;
 if(el.type==='checkbox'){if(ds.multi){const s=new Set(d[k]||[]);el.checked?s.add(el.value):s.delete(el.value);d[k]=[...s]}else d[k]=el.checked}
 else if(el.type==='radio'){if(el.checked)d[k]=el.value}else d[k]=el.value;
 if(k==='prof'||k==='title'){d._titleOk=false;d._titleMsg=''}
 if(W.cfg.kind==='contract'&&(k==='idn'||k==='dob'))d._emp=null;
 if(k==='iq'||k==='dob')d._cid=null;if(k==='uid'){d._uname='';d._uerr=''}if(k==='np')d._ok=false;
 const f=fieldOf(k);if(ev.type==='change'&&((f&&f.rr)||k.startsWith('np_')))render()}
document.addEventListener('input',onInput);document.addEventListener('change',onInput);
document.addEventListener('click',ev=>{
 const mb=ev.target.closest('[data-mb]');if(mb){const r=MB[+mb.dataset.mb][1]();if(r!==false){closeModal();save();render()}return}
 if(ev.target.id==='ov'){closeModal();return}
 const mt=ev.target.closest('[data-menu]');if(mt){ev.preventDefault();const m=document.getElementById('m-'+mt.dataset.menu),open=m&&m.classList.contains('open');closeMenus();
  if(m&&!open){m.classList.add('open');const r=mt.getBoundingClientRect(),w=m.offsetWidth,h=m.offsetHeight;m.style.top=(r.bottom+4+h>innerHeight?Math.max(8,r.top-h-4):r.bottom+4)+'px';m.style.left=Math.max(8,Math.min(r.right-w,innerWidth-w-8))+'px'}return}
 const b=ev.target.closest('[data-a]');closeMenus();if(!b||b.disabled)return;const n=b.dataset.a;
 if(A[n]){ev.preventDefault();A[n](b.dataset.x);render()}else if(W&&WA[n]){ev.preventDefault();WA[n](W.data);render()}});
document.addEventListener('keydown',ev=>{if(ev.key==='Escape'){closeMenus();if(!$('#ov').hidden)closeModal();else if(TROPEN){TROPEN=false;render()}}});
addEventListener('scroll',closeMenus,true);addEventListener('resize',closeMenus);
addEventListener('hashchange',()=>{if(location.hash!=='#wizard')W=null;NAVOPEN=false;closeModal();closeMenus();render();scrollTo(0,0)});
function selftest(){NOSAVE=true;ST=true;S=mig(seed());const o={},err=[],T=(n,f)=>{try{const r=f();if(typeof r!=='string'||r.length<30)err.push(n+': short')}catch(e){err.push(n+': '+e.message)}};
 const m0=M();o.m0=[+m0.ratio.toFixed(2),m0.ci,+m0.validPct.toFixed(1),m0.unassigned.length,m0.badProf.length,m0.recruit];
 T('login',vLogin);NF={acct:'biz',uid:null,stage:'pick'};T('nafath',vNafath);NF.uid='1000000902';A.nfGo();T('nafathNum',vNafath);NF.acct='ind';NF.stage='pick';T('nafathInd',vNafath);
 S.auth={acct:'biz',uid:'1000000902'};T('est',vEst);T('home',vHome);T('services',vServices);Object.keys(SVC).forEach(k=>T('svc.'+k,SVC[k]));T('emps',vEmps);T('emp',()=>vEmp('2000000101'));T('cdet',()=>vCdet('1000000201'));T('estinfo',vEstInfo);T('payusers',vPayUsers);T('notif',vNotif);T('shell',()=>shell('<p>x</p>'));
 PT='fix';T('svc.prof.fix',SVC.prof);PT='change';CF='ملغى (لم يتم الرد)';T('contracts.f',SVC.contracts);CF='all';RM=1;T('report1',SVC.report);RM=0;
 A.newContract('1000000203');const d=W.data,st=[],go=()=>{const i=W.i;A.wNext();st.push(W.i===i?'stuck@'+i+':'+Object.keys(W.err).join('|')+W.gerr:W.i)};
 Object.assign(d,{eaddr:'DIRA2741',ephone:'0138123456',rmob:'0551234567',email:'hr@sawahel.test',dob:'1998-07-02'});T('wiz0',vWizard);go();go();go();
 WA.findEmp(d);Object.assign(d,{addr:'ABCD1234',edu:'دبلوم',major:'السلامة المهنية',mob:'0551112222',memail:'salman@mail.test'});go();
 d.ctype='غير محدد المدة';go();Object.assign(d,{prof:'أخصائي سلامة مهنية',title:'أخصائي سلامة',titleEn:'Safety Specialist'});WA.checkTitle(d);go();
 Object.assign(d,{wloc:'L2',city:'الجبيل'});go();d.prob='90';go();go();go();Object.assign(d,{basic:'7000',hous:'1750',trans:'600'});go();d.iban='SA0380000000608010167519';go();T('wizIban',vWizard);go();
 T('wizSum',vWizard);A.wSubmit();o.noAck=W.gerr;d.ack=true;A.wSubmit();T('wizRes',vWizard);o.cSteps=st.join(',');o.cAfter=E('1000000203').c.st;o.bank=bankOf('SA0380000000608010167519');
 S.auth={acct:'ind',uid:'1000000203'};Object.keys(IV).forEach(k=>T('i.'+k,IV[k]));T('ishell',()=>shell('<p>x</p>'));respond('1000000203','ok');o.cDoc=E('1000000203').c.st;T('i.c2',IV.c);
 S.auth={acct:'ind',uid:'2000000301'};Object.keys(IV).forEach(k=>T('cand.'+k,IV[k]));
 S.auth={acct:'biz',uid:'1000000902'};W=null;A.newPermit('2000000103');W.data.mo='12';A.wNext();A.wNext();A.wNext();o.pI=W.i;A.wSubmit();T('payBox',vWizard);A.paySadad();T('payBox2',vWizard);pay(W.result.pay);o.pOk=wpS(E('2000000103')).k;
 W=null;applyPermits(['2000000111'],12);A.newOtherTransfer();o.trW=!!W;if(W){W.data.est=S.est.name;A.wNext();Object.assign(W.data,{iq:'2000000301',dob:'1991-04-12'});WA.findCand(W.data);WA.addCand(W.data);A.wNext();o.trI=W.i;A.wSubmit();o.tr=S.transfers[0]&&S.transfers[0].st;
  const t=S.transfers[0];S.auth={acct:'ind',uid:t.cid};T('i.tr',IV.transfer);trNext(t);trNext(t);pay(S.pays.find(p=>p.eff&&p.eff.k==='tr').id);advance(14);o.tr2=t.st;S.auth={acct:'biz',uid:'1000000902'}}
 W=null;A.term('1000000202');W.data.reason=TERM_R[0];A.wNext();A.wNext();W.data.ack=true;A.wSubmit();o.term=E('1000000202').c.st;respondTerm('1000000202',true);o.term2=E('1000000202').c.st;
 W=null;A.assignLoc('L2');W.data.ids=['2000000106','2000000107'];A.wNext();A.wNext();o.assigned=!!E('2000000106').loc&&!!W.result;
 W=null;A.newUser();A.wNext();W.data.uid='1000000950';WA.findUser(W.data);W.data.cf=true;A.wNext();Object.assign(W.data,{est:S.est.name,ptype:'صلاحيات مخصصة',perms:['العقود','رخص العمل']});A.wNext();A.wSubmit();pay(W.result.pay);o.user=S.users.find(u=>u.id==='1000000950').st;
 W=null;A.renewUser('1000000902');A.wNext();W.data.ok=true;A.wNext();A.wSubmit();pay(W.result.pay);o.renew=S.users.find(u=>u.self).exp;
 W=null;A.newReg();Object.assign(W.data,{rev:true,payday:'27',cname:'خالد الدوسري',cmob:'0551234567',cemail:'k@sawahel.test'});A.wNext();A.wNext();A.wNext();A.wNext();A.wSubmit();objectV('V-101','x');
 W=null;A.newLoc();A.wNext();A.wNext();W.data.act=ACTS[0];A.wNext();Object.assign(W.data,{name:'مستودع الخبر',short:'KHBR1234'});A.wNext();A.wSubmit();o.locOtp=W.gerr;W.data.otp='4821';A.wSubmit();o.locs=S.locs.length;
 o.preFix=profC(M()).filter(r=>!r[1]).map(r=>r[0]).join('|');active().forEach(e=>{if(e.c.st!=='موثق')e.c={st:'موثق',type:e.saudi?'غير محدد المدة':'محدد المدة'}});track();if(M().bad.length)applyPermits(M().bad.map(e=>e.id),12);
 W=null;A.fixProf('2000000105');W.data.np='مهندس مدني';WA.fixOk(W.data);A.wNext();W.data.agree=true;A.wSubmit();o.fix=E('2000000105').prof;
 W=null;A.newProf('2000000112');o.profW=!!W;if(W){A.wNext();A.wNext();W.data.np_2000000112='مشرف موقع';A.wNext();W.data.agree=true;A.wSubmit();const r=S.profReqs[0];S.auth={acct:'ind',uid:'2000000112'};T('i.prof',IV.prof);respondProf(r.id,true);S.auth={acct:'biz',uid:'1000000902'}}
 W=null;A.newVisa();o.visaW=!!W;if(W){W.data.read=true;A.wNext();Object.assign(W.data,{prof:'فني لحام',nat:'الهند',n:'2'});A.wNext();A.wSubmit()}
 W=null;S.auth={acct:'ind',uid:'1000000201'};A.newSalCert();A.wNext();W.data.entity='بنك';A.wNext();A.wNext();A.wSubmit();T('certDoc',()=>empCertDoc(S.empCerts[0]));
 S.auth={acct:'biz',uid:'1000000902'};issueCert('sa');T('cdoc',()=>certDoc(S.certs[0]));T('home2',vHome);T('train',vTrain);Object.keys(SVC).forEach(k=>T('svc2.'+k,SVC[k]));
 selftest2(o,T);o.tasks=TASKS.map(t=>t.ok()?1:0).join('');o.m1=[pct(M().ratio),M().ci,M().compliant];o.err=err;
 document.body.innerHTML='<pre id="st">'+esc(JSON.stringify(o))+'</pre>'}


document.head.insertAdjacentHTML('beforeend','<style>#app.mq{--plum:#1d3b4f;--plum2:#2b5570;--pri:#9a4f14;--prid:#7d3f0f;--tint:#f8eee4}#app.mq .side a.on{box-shadow:inset -3px 0 0 #e0a458}</style>');
Object.assign(CH,{'منتهية':'r','لم تصدر':'a','خارج المملكة':'a','خرج ولم يعد':'r','مستخدمة':'n','غادر':'n','منتهية بدون مغادرة':'r'});
const MQSEED={'2000000104':{car:true},'2000000108':{tfine:300},'2000000110':{ppExp:60},'2000000111':{iq:null,border:'3001234567'}};
const IQF={3:163,6:325,9:488,12:650};
const FEVA=['المخالصة النهائية','تذكرة العودة على صاحب العمل (المادة 40)','استبعاده من التأمينات الاجتماعية','حذفه من التأمين الطبي'];
function mqInit(e){if(e.saudi||e.iq!==undefined)return;const o=MQSEED[e.id]||{};e.iq=('iq' in o)?o.iq:(e.wp!=null?e.wp:null);e.border=o.border||null;e.pp={no:'E'+e.id.slice(-7),exp:o.ppExp!=null?o.ppExp:900};e.med=true;e.inKSA=true;e.tfine=o.tfine||0;e.car=!!o.car}
const _mig3=mig;mig=function(s){_mig3(s);s.erv=s.erv||[];s.fev=s.fev||[];s.mqPaid=s.mqPaid||[];if(s.mqSub==null)s.mqSub=200;s.emps.forEach(mqInit);return s};
const mqEx=()=>{S.emps.forEach(mqInit);return active().filter(e=>!e.saudi)};
const iqSt=e=>e.iq==null?'لم تصدر':e.iq<S.day?'منتهية':e.iq-S.day<=30?'تنتهي قريب':'سارية';
const issueLate=e=>e.entry!=null&&S.day-e.entry>90?500:0;
const iqLate=e=>e.iq!=null&&S.day-e.iq>3?500:0;
const ervFee=(t,m)=>t==='مفردة'?200+Math.max(0,m-2)*100:500+Math.max(0,m-3)*200;
const extFee=(t,m,out)=>(t==='مفردة'?100:200)*m*(out?2:1);
const mqActiveVisa=e=>S.erv.some(v=>v.eid===e.id&&['صادرة','خارج المملكة'].includes(v.st))||S.fev.some(v=>v.eid===e.id&&v.st==='صادرة');
const wpOk=e=>['ok','soon'].includes(wpS(e).k);
function cIssue(e){return[['عنده رقم حدود والإقامة ما صدرت',e.iq==null],['الفحص الطبي موجود',!!e.med],['رخصة العمل صادرة من قوى',wpOk(e),wpS(e).l,{a:'asBiz',l:'افتح قوى لإصدار الرخصة'}]]}
function cRenew(e){return[['الإقامة صادرة',e.iq!=null],['باقي على الإقامة أقل من 6 شهور',e.iq!=null&&e.iq-S.day<180,e.iq!=null?'تنتهي '+fmt(e.iq):''],['رخصة العمل سارية والمقابل مدفوع',wpOk(e),wpS(e).l,{a:'asBiz',l:'جدّدها من قوى'}],['التأمين الطبي ساري',!!e.ins,'',{a:'mqIns',x:e.id,l:'سجّل التأمين (محاكاة)'}],['ما عليه مخالفات مرورية غير مسددة',!e.tfine,e.tfine?money(e.tfine)+' ريال':'',{a:'mqFine',x:e.id,l:'سدّد المخالفة (محاكاة)'}]]}
function cErv(e){return[['الموظف داخل المملكة',!!e.inKSA],['الإقامة سارية',e.iq!=null&&e.iq>=S.day,e.iq!=null?'تنتهي '+fmt(e.iq):'لم تصدر'],['الجواز صالح أكثر من 90 يوم',e.pp.exp-S.day>90,'ينتهي '+fmt(e.pp.exp),{h:'#m/pass',l:'حدّث الجواز'}],['ما عنده تأشيرة سارية',!mqActiveVisa(e)],['المخالفات المرورية مسددة',!e.tfine,e.tfine?money(e.tfine)+' ريال':'',{a:'mqFine',x:e.id,l:'سدّد المخالفة (محاكاة)'}]]}
function cFev(e){return[['الإقامة سارية',e.iq!=null&&e.iq>=S.day],['الجواز ساري 60 يوم أو أكثر',e.pp.exp-S.day>=60,'ينتهي '+fmt(e.pp.exp),{h:'#m/pass',l:'حدّث الجواز'}],['ما فيه مركبة مسجلة باسمه',!e.car,'',{a:'mqCar',x:e.id,l:'نقل ملكية المركبة (محاكاة)'}],['الفواتير والمخالفات مسددة',!e.tfine,'',{a:'mqFine',x:e.id,l:'سدّد المخالفة (محاكاة)'}],['ما عنده تأشيرة ثانية سارية',!mqActiveVisa(e)]]}
function mqConds(rows){return '<ul class="conds">'+rows.map(r=>`<li class="${r[1]?'ok':'no'}"><span class="ci">${r[1]?'✓':'✗'}</span><span><b>${r[0]}</b>${r[2]?`<small>${esc(r[2])}</small>`:''}${!r[1]&&r[3]?(r[3].h?` <a class="fx" href="${r[3].h}">${r[3].l}</a>`:` <button class="lnk fx" data-a="${r[3].a}" data-x="${r[3].x||''}">${r[3].l}</button>`):''}</span></li>`).join('')+'</ul>'}
A.mqIns=id=>{E(id).ins=true;log('سجّلت التأمين الطبي لـ'+E(id).name+' (محاكاة)');save()};
A.mqFine=id=>{E(id).tfine=0;log('انسددت المخالفة المرورية على '+E(id).name+' (محاكاة)');save()};
A.mqCar=id=>{E(id).car=false;log('انتقلت ملكية مركبة '+E(id).name+' (محاكاة)');save()};
const mqPaidOk=(eid,svc,amt)=>amt<=0||S.mqPaid.some(p=>p.eid===eid&&p.svc===svc&&!p.used&&p.amt>=amt);
function mqUse(eid,svc,amt){if(amt<=0)return;const p=S.mqPaid.find(p=>p.eid===eid&&p.svc===svc&&!p.used&&p.amt>=amt);if(p){p.used=true;p.usedDay=S.day}}
A.mqPay=x=>{const i=x.lastIndexOf('|'),svc=x.slice(0,i),amt=+x.slice(i+1),eid=W&&W.data.eid;if(!eid)return;const p={id:ref('MP'),sadad:sadad(),eid,svc,amt,d:S.day,used:false};S.mqPaid.unshift(p);log('سددت '+money(amt)+' ريال رسوم '+svc+' لـ'+E(eid).name+' عن طريق سداد (محاكاة)');save();toast('تم السداد. رقم الفاتورة '+p.sadad)};
function feeStepF(svc,calc){return{t:'الرسوم والسداد',v:d=>mqPaidOk(d.eid,svc,calc(d).tot)?'':'سدّد الرسوم عن طريق «سداد» أول',f:[{k:'_fee',t:'html',html:d=>{const c=calc(d),ok=mqPaidOk(d.eid,svc,c.tot);
 return dl(c.rows.map(r=>[r[0],money(r[1])+' ريال']).concat([['الإجمالي',money(c.tot)+' ريال']]))+(c.tot<=0?'<p class="okm">الخدمة بدون رسوم</p>':ok?'<p class="okm">✓ تم السداد</p>':`<p class="note">في الواقع تسدد من تطبيق بنكك عن طريق «سداد» برقم الإقامة أو رقم الحدود، وبعدها تنفذ الخدمة في مقيم.</p><button class="pri" data-a="mqPay" data-x="${svc}|${c.tot}">سدّد ${money(c.tot)} ريال (محاكاة البنك)</button>`)}}]}}
const empSel=(l,flt)=>({k:'eid',l,t:'select',o:()=>mqEx().filter(flt||(()=>true)).map(e=>({v:e.id,l:e.name+' ('+(e.iq!=null?e.id:'رقم حدود '+e.border)+')'})),req:1,rr:1});
const mqCr=(back,name,title)=>[['#m/home','الرئيسية'],[back,name],[null,title]];
A.mqIssue=pid=>startW({title:'إصدار هوية مقيم',svcName:'الإقامات',back:'#m/res',nav:'m/res',gk:'mq_res',crumbs:mqCr('#m/res','الإقامات','إصدار هوية مقيم'),init:{eid:pid||''},steps:[
 {t:'رقم الحدود',v:d=>d.eid&&cIssue(E(d.eid)).every(r=>r[1])?'':'شروط الإصدار ناقصة',f:[empSel('اختر الموظف برقم الحدود',e=>e.iq==null),{k:'_c',t:'html',html:d=>{if(!d.eid)return '';const e=E(d.eid);return mqConds(cIssue(e))+(issueLate(e)?'<p class="erm">تجاوز 90 يوم من الدخول: غرامة تأخير 500 ريال.</p>':`<p class="note">باقي ${Math.max(0,e.entry+90-S.day)} يوم على مهلة 90 يوم من الدخول.</p>`)}}]},
 {t:'مدة الإقامة',f:[{k:'mo',l:'المدة',t:'radio',o:['3','6','9','12'],ol:x=>MOL[x],req:1,v:(v,d)=>{const e=E(d.eid);return addMonths(S.day,+v)>e.wp+3?'رخصة العمل تغطي لين '+fmt(e.wp)+'. اختر مدة أقصر، أو جدّد الرخصة من قوى':''}}]},
 feeStepF('إصدار الإقامة',d=>{const e=E(d.eid),f=IQF[d.mo]||0,l=issueLate(e);return{rows:[['رسم الإقامة ('+MOL[d.mo]+')',f]].concat(l?[['غرامة التأخير',l]]:[]),tot:f+l}}),
 {t:'بيانات المقيم',f:[{k:'_d',t:'html',html:d=>{const e=E(d.eid);return dl([['الاسم',e.name],['رقم الحدود',e.border||''],['الجنسية',e.nat],['المهنة',e.prof],['رقم الجواز',e.pp.no],['انتهاء الجواز',fmt(e.pp.exp)]])}},{k:'ok',l:'تأكدت من صحة البيانات',t:'check',req:1}]}],
 sum:d=>{const e=E(d.eid);return dl([['الموظف',e.name],['رقم الحدود',e.border||''],['مدة الإقامة',MOL[d.mo]],['تنتهي',fmt(addMonths(S.day,+d.mo))]])},submitL:'إصدار الإقامة',
 submit:d=>{const e=E(d.eid);mqUse(e.id,'إصدار الإقامة',(IQF[d.mo]||0)+issueLate(e));e.iq=addMonths(S.day,+d.mo);e.iqIssued=S.day;log('أصدرت هوية مقيم لـ'+e.name+'، تنتهي '+fmt(e.iq));save();return{t:'تم إصدار هوية مقيم',h:dl([['الموظف',e.name],['رقم الإقامة',e.id],['تنتهي',fmt(e.iq)]]),go:'#m/res',backL:'العودة إلى الإقامات'}}});
A.mqRenew=pid=>startW({title:'تجديد الإقامة',svcName:'الإقامات',back:'#m/res',nav:'m/res',gk:'mq_res',crumbs:mqCr('#m/res','الإقامات','تجديد الإقامة'),init:{eid:pid||''},steps:[
 {t:'المقيم',v:d=>d.eid&&cRenew(E(d.eid)).every(r=>r[1])?'':'شروط التجديد ناقصة',f:[empSel('رقم الإقامة',e=>e.iq!=null),{k:'_c',t:'html',html:d=>d.eid?mqConds(cRenew(E(d.eid)))+(iqLate(E(d.eid))?'<p class="erm">الإقامة منتهية من أكثر من 3 أيام: غرامة تأخير 500 ريال.</p>':''):''}]},
 {t:'مدة التجديد',f:[{k:'mo',l:'المدة',t:'radio',o:['3','6','9','12'],ol:x=>MOL[x],req:1,v:(v,d)=>{const e=E(d.eid),nx=addMonths(Math.max(e.iq,S.day),+v);return nx>e.wp+3?'رخصة العمل تغطي لين '+fmt(e.wp)+'. جدّدها من قوى لنفس المدة أول (الرابط تحت)، أو اختر مدة أقصر':''}},{k:'_wpb',t:'html',html:d=>{const e=E(d.eid);return e&&addMonths(Math.max(e.iq,S.day),12)>e.wp+3?`<div class="fld"><small>رخصة العمل الحالية تغطي لين ${fmt(e.wp)}، فأقصى مدة للإقامة محدودة بها. جدّد الرخصة في قوى، وترجع هنا تلقاها محدّثة.</small><a class="lnk" href="qiwa.html#svc/permits" style="display:inline-block;margin-top:6px;font-weight:700">افتح قوى: رخص العمل</a></div>`:''}}]},
 feeStepF('تجديد الإقامة',d=>{const e=E(d.eid),f=IQF[d.mo]||0,l=iqLate(e);return{rows:[['رسم التجديد ('+MOL[d.mo]+')',f]].concat(l?[['غرامة التأخير',l]]:[]),tot:f+l}})],
 sum:d=>{const e=E(d.eid);return dl([['الموظف',e.name+' ('+e.id+')'],['الإقامة الحالية',fmt(e.iq)],['بعد التجديد',fmt(addMonths(Math.max(e.iq,S.day),+d.mo))]])},submitL:'تجديد الإقامة',
 submit:d=>{const e=E(d.eid),old=e.iq;mqUse(e.id,'تجديد الإقامة',(IQF[d.mo]||0)+iqLate(e));e.iq=addMonths(Math.max(e.iq,S.day),+d.mo);log('جددت إقامة '+e.name+' لين '+fmt(e.iq));save();return{t:'تم تجديد الإقامة',h:dl([['الموظف',e.name],['كانت تنتهي',fmt(old)],['صارت تنتهي',fmt(e.iq)]])+'<p class="note">ما يحتاج العامل يراجع الجوازات لطباعة الإقامة.</p>',go:'#m/res',backL:'العودة إلى الإقامات'}}});
const ervMonths=d=>d.how==='العودة قبل'?Math.max(1,Math.ceil((dayOf(d.ret)-S.day)/30)):+d.months;
const ervRet=d=>d.how==='العودة قبل'?dayOf(d.ret):addMonths(S.day,+d.months);
function ervDurV(d){const e=E(d.eid);if(d.how==='بالأشهر'){if(!(+d.months>=1))return 'أدخل المدة'}else{if(!d.ret||isNaN(dayOf(d.ret)))return 'اختر التاريخ';if(dayOf(d.ret)<=S.day)return 'اختر تاريخ بعد اليوم'}return ervRet(d)>e.iq?'مدة التأشيرة تتجاوز صلاحية الإقامة ('+fmt(e.iq)+'). جدّد الإقامة أول':''}
const VN={svcName:'التأشيرات',back:'#m/visas',nav:'m/visas',gk:'mq_visas'};
A.mqErv=pid=>startW(Object.assign({title:'إصدار تأشيرة خروج وعودة',crumbs:mqCr('#m/visas','التأشيرات','إصدار تأشيرة خروج وعودة'),init:{eid:pid||'',type:'مفردة',how:'بالأشهر',months:2},steps:[
 {t:'المقيم',v:d=>d.eid&&cErv(E(d.eid)).every(r=>r[1])?'':'شروط التأشيرة ناقصة',f:[empSel('رقم الإقامة',e=>e.iq!=null),{k:'_c',t:'html',html:d=>d.eid?mqConds(cErv(E(d.eid))):''}]},
 {t:'نوع التأشيرة والمدة',f:[{k:'type',l:'نوع التأشيرة',t:'radio',o:['مفردة','متعددة'],req:1,rr:1},{k:'how',l:'تحديد المدة',t:'radio',o:['بالأشهر','العودة قبل'],req:1,rr:1},{k:'months',l:'المدة بالأشهر',t:'number',req:1,show:d=>d.how==='بالأشهر',v:(v,d)=>ervDurV(d)},{k:'ret',l:'العودة قبل',t:'date',req:1,show:d=>d.how==='العودة قبل',v:(v,d)=>ervDurV(d)},{k:'_n',t:'html',html:d=>`<p class="note">المدة تنحسب من تاريخ الإصدار، ولازم تكون داخل صلاحية الإقامة${d.eid?' (تنتهي '+fmt(E(d.eid).iq)+')':''}.</p>`}]},
 feeStepF('خروج وعودة',d=>{const m=ervMonths(d);return{rows:[[(d.type==='مفردة'?'مفردة: 200 ريال لشهرين، و100 لكل شهر زيادة':'متعددة: 500 ريال لـ3 أشهر، و200 لكل شهر زيادة')+' ('+m+' شهر)',ervFee(d.type,m)]],tot:ervFee(d.type,m)}})],
 sum:d=>dl([['الموظف',E(d.eid).name],['النوع',d.type],['المدة',ervMonths(d)+' شهر'],['العودة قبل',fmt(ervRet(d))]]),submitL:'إصدار التأشيرة',
 submit:d=>{const e=E(d.eid),m=ervMonths(d);mqUse(e.id,'خروج وعودة',ervFee(d.type,m));const v={id:'EV'+(2000+S.seq++),eid:e.id,type:d.type,months:m,ret:ervRet(d),d:S.day,st:'صادرة'};S.erv.unshift(v);log('أصدرت تأشيرة خروج وعودة '+d.type+' لـ'+e.name+' ('+v.id+')، العودة قبل '+fmt(v.ret));save();
  return{t:'تم إصدار التأشيرة',h:dl([['رقم التأشيرة',v.id],['الموظف',e.name],['النوع',v.type],['العودة قبل',fmt(v.ret)]])+'<p class="tip">سجّل موعد رجوعه وتابعه. إذا سافر وما رجع وانتهت التأشيرة، تتحول حالته إلى «خرج ولم يعد».</p>',go:'#m/visas',backL:'العودة إلى التأشيرات'}}},VN));
A.mqExt=vid=>{const v=S.erv.find(x=>x.id===vid),e=E(v.eid),out=!e.inKSA;startW(Object.assign({title:'تمديد تأشيرة خروج وعودة',crumbs:mqCr('#m/visas','التأشيرات','تمديد تأشيرة خروج وعودة'),init:{eid:e.id,add:1},steps:[
 {t:'المدة الإضافية',f:[{k:'_i',t:'html',html:()=>dl([['رقم التأشيرة',v.id],['الموظف',e.name],['النوع',v.type],['العودة قبل حالياً',fmt(v.ret)],['مكان الموظف',out?'خارج المملكة':'داخل المملكة']])},{k:'add',l:'عدد الأشهر الإضافية',t:'number',req:1,v:x=>!(+x>=1)?'أدخل عدد الأشهر':addMonths(v.ret,+x)>e.iq?'التمديد يتجاوز صلاحية الإقامة ('+fmt(e.iq)+'). جدّد الإقامة أول':''},{k:'_n',t:'html',html:()=>out?'<p class="note">الموظف برا المملكة: رسم الشهر الإضافي يتضاعف.</p>':''}]},
 feeStepF('تمديد خروج وعودة',d=>{const a=+d.add||0,f=extFee(v.type,a,out);return{rows:[[(v.type==='مفردة'?'100':'200')+' ريال للشهر'+(out?' × 2 لأنه خارج المملكة':'')+' × '+a,f]],tot:f}})],
 sum:d=>dl([['التأشيرة',v.id],['العودة قبل الجديد',fmt(addMonths(v.ret,+d.add))]]),submitL:'تمديد التأشيرة',
 submit:d=>{mqUse(e.id,'تمديد خروج وعودة',extFee(v.type,+d.add,out));v.ret=addMonths(v.ret,+d.add);v.months+=+d.add;log('مددت تأشيرة '+v.id+' لـ'+e.name+' لين '+fmt(v.ret));save();return{t:'تم تمديد التأشيرة',h:dl([['رقم التأشيرة',v.id],['العودة قبل',fmt(v.ret)]]),go:'#m/visas',backL:'العودة إلى التأشيرات'}}},VN))};
A.mqErvCancel=vid=>{const v=S.erv.find(x=>x.id===vid);modal(`<h3>إلغاء تأشيرة ${v.id}؟</h3><p>الإلغاء متاح لأن الموظف داخل المملكة وما استخدمها.</p>`,[['إلغاء التأشيرة',()=>{v.st='ملغاة';log('ألغيت تأشيرة الخروج والعودة '+v.id);save();toast('انلغت التأشيرة')},'dng'],['رجوع',X]])};
A.mqTravel=vid=>{const v=S.erv.find(x=>x.id===vid),e=E(v.eid);v.st='خارج المملكة';e.inKSA=false;log(e.name+' سافر بتأشيرة '+v.id+' (محاكاة)');save()};
A.mqReturn=vid=>{const v=S.erv.find(x=>x.id===vid),e=E(v.eid);e.inKSA=true;v.st=v.type==='متعددة'&&S.day<=v.ret?'صادرة':'مستخدمة';log(e.name+' رجع للمملكة (محاكاة)');save()};
A.mqFev=pid=>startW(Object.assign({title:'إصدار تأشيرة خروج نهائي',crumbs:mqCr('#m/visas','التأشيرات','إصدار تأشيرة خروج نهائي'),init:{eid:pid||'',acks:[]},steps:[
 {t:'المقيم',v:d=>d.eid&&cFev(E(d.eid)).every(r=>r[1])?'':'شروط الخروج النهائي ناقصة',f:[empSel('رقم الإقامة',e=>e.iq!=null),{k:'_c',t:'html',html:d=>d.eid?mqConds(cFev(E(d.eid))):''}]},
 {t:'قبل الخروج النهائي',f:[{k:'acks',l:'تأكد إنك خلصت هذي قبل الإصدار',t:'checks',o:FEVA,req:1,v:v=>v.length<FEVA.length?'لازم تخلص الأربع قبل الإصدار':''},{k:'_n',t:'html',html:()=>'<p class="note">التأشيرة صالحة 60 يوم من الإصدار، وإذا ما غادر خلالها يدفع 1,000 ريال لإلغائها. فلا تصدرها إلا لما تتأكد من موعد السفر.</p>'}]}],
 sum:d=>dl([['الموظف',E(d.eid).name],['الرسوم','بدون رسوم'],['صالحة لين',fmt(S.day+60)]]),submitL:'إصدار التأشيرة',
 submit:d=>{const e=E(d.eid),v={id:'FE'+(3000+S.seq++),eid:e.id,d:S.day,exp:S.day+60,st:'صادرة'};S.fev.unshift(v);log('أصدرت تأشيرة خروج نهائي لـ'+e.name+' ('+v.id+')، صالحة لين '+fmt(v.exp));save();return{t:'تم إصدار تأشيرة الخروج النهائي',h:dl([['رقم التأشيرة',v.id],['الموظف',e.name],['صالحة لين',fmt(v.exp)]]),go:'#m/visas',backL:'العودة إلى التأشيرات'}}},VN));
A.mqFevCancel=fid=>{const v=S.fev.find(x=>x.id===fid),e=E(v.eid);
 if(v.st==='صادرة'){if(!(e.iq>=S.day))return toast('الإقامة منتهية، فما تقدر تلغي التأشيرة',1);return modal(`<h3>إلغاء خروج نهائي ${v.id}؟</h3><p>قبل نهاية الستين يوم والإقامة سارية، فالإلغاء بدون غرامة.</p>`,[['إلغاء التأشيرة',()=>{v.st='ملغاة';log('ألغيت خروج نهائي '+e.name);save();toast('انلغت التأشيرة')},'dng'],['رجوع',X]])}
 if(v.st==='منتهية بدون مغادرة')modal(`<h3>إلغاء خروج نهائي ${v.id}</h3><p>ما غادر خلال 60 يوم، فالإلغاء برسوم 1,000 ريال.</p>`,[['سدّد 1,000 ريال وألغِ (محاكاة البنك)',()=>{S.mqPaid.unshift({id:ref('MP'),sadad:sadad(),eid:e.id,svc:'إلغاء خروج نهائي',amt:1000,d:S.day,used:true});v.st='ملغاة';log('سددت 1,000 ريال وألغيت خروج نهائي '+e.name);save();toast('انلغت التأشيرة')},'dng'],['رجوع',X]])};
A.mqDepart=fid=>{const v=S.fev.find(x=>x.id===fid),e=E(v.eid);v.st='غادر';e.left=true;e.inKSA=false;if(e.c.st!=='منتهي'){e.c.st='منتهي';e.c.end='خروج نهائي'}log(e.name+' غادر بالخروج النهائي (محاكاة)، وطلع من المنشأة');track()};
A.mqPass=pid=>startW({title:'تحديث معلومات الجواز',svcName:'الجوازات',back:'#m/pass',nav:'m/pass',gk:'mq_pass',crumbs:mqCr('#m/pass','الجوازات','تحديث معلومات الجواز'),init:{eid:pid||''},steps:[
 {t:'المقيم',f:[empSel('رقم الإقامة'),{k:'_c',t:'html',html:d=>d.eid?dl([['الجواز الحالي',E(d.eid).pp.no],['ينتهي',fmt(E(d.eid).pp.exp)]]):''}]},
 {t:'الجواز الجديد',f:[{k:'no',l:'رقم الجواز الجديد',t:'text',req:1,dir:'ltr',ph:'P12345678',v:v=>/^[A-Z][0-9]{7,8}$/.test((v||'').trim().toUpperCase())?'':'حرف وبعده 7 أو 8 أرقام، مثل P12345678'},{k:'exp',l:'تاريخ انتهاء الجواز',t:'date',req:1,v:v=>dayOf(v)>S.day?'':'اختر تاريخ بعد اليوم'}]}],
 sum:d=>dl([['الموظف',E(d.eid).name],['الجواز الجديد',d.no.trim().toUpperCase()],['ينتهي',d.exp]]),submitL:'تحديث معلومات الجواز',
 submit:d=>{const e=E(d.eid);e.pp={no:d.no.trim().toUpperCase(),exp:dayOf(d.exp)};log('حدّثت معلومات جواز '+e.name);save();return{t:'تم تحديث معلومات الجواز',h:dl([['الموظف',e.name],['الجواز',e.pp.no],['ينتهي',fmt(e.pp.exp)]]),go:'#m/pass',backL:'العودة إلى الجوازات'}}});
A.mqReport=id=>{const e=E(id);modal(`<div class="certd"><small>نموذج تدريبي</small><h3>تقرير مقيم</h3>${dl([['الاسم',e.name],['رقم الإقامة',e.iq!=null?e.id:'لم تصدر'],['الجنسية',e.nat],['المهنة',e.prof],['صاحب العمل',S.est.name],['انتهاء الإقامة',e.iq!=null?fmt(e.iq):'لم تصدر'],['رقم الجواز',e.pp.no],['انتهاء الجواز',fmt(e.pp.exp)],['داخل المملكة',e.inKSA?'نعم':'لا']])}</div>`,[['طباعة',()=>{print();return false}],['إغلاق',X]])};
Object.assign(FACTS,{mq_res:['مقيم ما ينشر شروحات مصورة مثل قوى، فالخطوات هنا من شروط الجوازات وأبشر الرسمية.','الإقامة لازم تطلع خلال 90 يوم من دخول العامل، وبعدها غرامة 500 ريال.','قبل التجديد: رخصة العمل سارية والمقابل مدفوع، والتأمين الطبي ساري، وما على العامل مخالفات مرورية غير مسددة.','رسم الإقامة 650 ريال للسنة، وتقدر تجدد 3 أو 6 أو 9 أشهر بنسبتها: 163، و325، و488 ريال.','غرامة التأخير تبدأ بعد 3 أيام من انتهاء الإقامة: 500 ريال أول مرة، و1,000 ريال في التكرار.'],
 mq_visas:['الخروج والعودة: مفردة 200 ريال لشهرين و100 لكل شهر زيادة، ومتعددة 500 ريال لـ3 أشهر و200 لكل شهر زيادة.','تحدد المدة بالأشهر، أو بتاريخ «العودة قبل»، والمدة تنحسب من تاريخ الإصدار.','الإقامة سارية وتغطي مدة التأشيرة، والعامل داخل المملكة وقت الإصدار، والجواز صالح أكثر من 90 يوم.','التمديد والعامل برا ممكن، ورسم الشهر الإضافي يتضاعف.','الخروج النهائي بدون رسوم، وصلاحيته 60 يوم، وإذا ما غادر خلالها يدفع 1,000 ريال لإلغائه.','إذا سافر وما رجع وانتهت تأشيرته، تتحول حالته إلى «خرج ولم يعد».'],
 mq_pass:['تحدّث رقم الجواز وتاريخ انتهائه بعد ما يجدد العامل جوازه، عشان تقدر تصدر له التأشيرات.'],mq_inq:['تستعلم عن تأشيرة الخروج والعودة برقم التأشيرة أو رقم الإقامة: نوعها وصلاحيتها وتفاصيلها.'],mq_reports:['تقارير عن العمالة، مثل الإقامات اللي بتنتهي، تفيدك في المتابعة كل أسبوع.']});
Object.assign(GUIDE,{mq_res:[{t:'إصدار هوية مقيم لوافد جديد',s:['تأكد إن عنده رقم حدود، وإن فحصه الطبي موجود','تأكد إن رخصة عمله انصدرت من قوى','سدّد رسم الإقامة، وغرامة التأخير إن وجدت، عن طريق «سداد»','مقيم ← إصدار هوية مقيم ← رقم الحدود، وكمّل البيانات']},{t:'تجديد هوية مقيم',s:['جدّد رخصة العمل في قوى أول، وسدّد المقابل المالي','تأكد إن التأمين الطبي ساري، وما عليه مخالفات مرورية','سدّد رسم التجديد عن طريق «سداد»','مقيم ← تجديد الإقامة ← رقم الإقامة والمدة ← تأكيد']}],
 mq_visas:[{t:'إصدار تأشيرة خروج وعودة',s:['سدّد رسم التأشيرة عن طريق «سداد»','مقيم ← إصدار تأشيرة خروج وعودة ← رقم الإقامة','اختر النوع: مفردة أو متعددة','حدّد المدة بالأشهر، أو بتاريخ «العودة قبل»','أكّد، وسجّل رقم التأشيرة وموعد الرجوع']},{t:'تمديد تأشيرة خروج وعودة',s:['سدّد رسم التمديد عن طريق «سداد»','مقيم ← تمديد تأشيرة خروج وعودة ← رقم الإقامة','حدّد المدة الجديدة وأكّد']},{t:'إصدار خروج نهائي',s:['خلّص قبلها المخالصة، وتذكرة العودة، والاستبعاد من التأمينات، والحذف من التأمين الطبي','تأكد من موعد سفره، لأن التأشيرة صالحة 60 يوم','مقيم ← إصدار تأشيرة خروج نهائي ← رقم الإقامة ← تأكيد']}],
 mq_pass:[{t:'تحديث معلومات الجواز',s:['مقيم ← تحديث معلومات الجواز','اختر الموظف','أدخل رقم الجواز الجديد وتاريخ انتهائه ← تأكيد']}],mq_inq:[{t:'الاستعلام عن تأشيرة',s:['مقيم ← الاستعلامات','اختر الاستعلام برقم التأشيرة أو رقم الإقامة','أدخل الرقم ← استعلام']}],mq_reports:[{t:'تقارير العمالة',s:['مقيم ← التقارير','اختر التقرير، مثل الإقامات اللي بتنتهي','اطبعه، أو تابعه كل أسبوع']}]});
let VT='erv',RS='exp',INQ={by:'visa',q:'',res:''};
const MV={};
const mqHead=(t,desc,act,key)=>crumbs([['#m/home','الرئيسية'],[null,t]])+`<div class="ph"><div><h1>${t}</h1><p class="sub">${desc}</p></div>${act?`<div class="pa">${act}</div>`:''}</div>`+aboutBox(key);
function mqAlertList(){const L=[];mqEx().forEach(e=>{if(e.iq==null){const left=(e.entry??0)+90-S.day;L.push([left<0?'red':'amber',e.name+' بدون إقامة: '+(left<0?'تجاوز مهلة 90 يوم':'باقي '+left+' يوم على مهلة 90 يوم'),'#m/res'])}else if(e.iq<S.day)L.push(['red','إقامة '+e.name+' منتهية من '+fmt(e.iq),'#m/res']);else if(e.iq-S.day<=30)L.push(['amber','إقامة '+e.name+' تنتهي '+fmt(e.iq),'#m/res']);if(e.pp.exp-S.day<=90)L.push(['amber','جواز '+e.name+' ينتهي '+fmt(e.pp.exp),'#m/pass'])});
 S.erv.filter(v=>v.st==='خارج المملكة').forEach(v=>L.push([v.ret-S.day<=7?'red':'amber',E(v.eid).name+' خارج المملكة، والعودة قبل '+fmt(v.ret),'#m/visas']));
 S.fev.filter(v=>v.st==='صادرة').forEach(v=>L.push(['amber','خروج نهائي '+E(v.eid).name+': باقي '+(v.exp-S.day)+' يوم على صلاحيته','#m/visas']));return L}
const MQS=[['m/res','الإقامات','إصدار هوية مقيم وتجديد الإقامة','id'],['m/visas','التأشيرات','الخروج والعودة والخروج النهائي','plane'],['m/pass','الجوازات','تحديث معلومات الجواز','doc'],['m/inq','الاستعلامات','الاستعلام عن التأشيرات','search'],['m/reports','التقارير','تقارير العمالة والرسوم','chart']];
MV.home=()=>{const L=mqEx(),A2=mqAlertList(),n=f=>L.filter(f).length;return `<div class="ph"><div><h1>الرئيسية</h1><p class="sub">${S.est.name}. اشتراك المنشأة في مقيم ساري لين ${fmt(S.mqSub)}.</p></div></div>
 <div class="tiles">${tile('العمالة الوافدة',L.length)}${tile('إقامات تنتهي خلال 30 يوم',n(e=>e.iq!=null&&e.iq>=S.day&&e.iq-S.day<=30),'',n(e=>e.iq!=null&&e.iq>=S.day&&e.iq-S.day<=30)?'warn':'')}${tile('إقامات منتهية',n(e=>e.iq!=null&&e.iq<S.day),'',n(e=>e.iq!=null&&e.iq<S.day)?'bad':'')}${tile('بدون إقامة',n(e=>e.iq==null),'رقم حدود',n(e=>e.iq==null)?'warn':'')}${tile('خارج المملكة',n(e=>!e.inKSA))}</div>
 <h2 class="sh">تحتاج إجراء</h2>${A2.length?`<ul class="al">${A2.map(a=>`<li class="${a[0]}"><a href="${a[2]}">${esc(a[1])}</a></li>`).join('')}</ul>`:'<p class="empty">ما فيه شي معلّق.</p>'}
 <h2 class="sh">الخدمات</h2><div class="svs">${MQS.map(s=>`<a class="sv" href="#${s[0]}"><span class="si">${ic(s[3])}</span><span><b>${s[1]}</b><small>${s[2]}</small></span></a>`).join('')}</div>`};
MV.res=()=>mqHead('الإقامات','إصدار هوية مقيم للوافد الجديد، وتجديد الإقامات.',`<button class="pri" data-a="mqIssue">إصدار هوية مقيم</button><button data-a="mqRenew">تجديد الإقامة</button>`,'mq_res')+
 `<div class="tw"><table class="tb"><thead><tr><th>الموظف</th><th>رقم الإقامة</th><th>تنتهي</th><th>الحالة</th><th>الإجراءات</th></tr></thead><tbody>${mqEx().map(e=>`<tr><td><b>${e.name}</b><small>${e.nat}، ${e.prof}</small></td><td>${e.iq!=null?e.id:'<small>رقم حدود</small>'+e.border}</td><td>${e.iq!=null?fmt(e.iq):'<small>باقي '+Math.max(0,(e.entry??0)+90-S.day)+' يوم على مهلة 90 يوم</small>'}</td><td>${chip(iqSt(e))}</td><td>${menu('mr'+e.id,e.iq==null?[['mqIssue',e.id,'إصدار هوية مقيم']]:[['mqRenew',e.id,'تجديد الإقامة'],['mqReport',e.id,'طباعة تقرير مقيم']])}</td></tr>`).join('')}</tbody></table></div>`;
function ervTable(){return S.erv.length?`<div class="tw"><table class="tb"><thead><tr><th>التأشيرة</th><th>الموظف</th><th>النوع</th><th>العودة قبل</th><th>الحالة</th><th>الإجراءات</th></tr></thead><tbody>${S.erv.map(v=>{const e=E(v.eid),L=[];if(['صادرة','خارج المملكة'].includes(v.st))L.push(['mqExt',v.id,'تمديد التأشيرة']);if(v.st==='صادرة'&&e.inKSA)L.push(['mqErvCancel',v.id,'إلغاء التأشيرة'],['mqTravel',v.id,'محاكاة سفر الموظف']);if(v.st==='خارج المملكة')L.push(['mqReturn',v.id,'محاكاة عودة الموظف']);
 return `<tr><td>${v.id}<small>${fmt(v.d)}</small></td><td>${e.name}</td><td>${v.type}<small>${v.months} شهر</small></td><td>${fmt(v.ret)}</td><td>${chip(v.st)}</td><td>${menu('ev'+v.id,L)}</td></tr>`}).join('')}</tbody></table></div>`:'<p class="empty">ما فيه تأشيرات خروج وعودة.</p>'}
function fevTable(){return S.fev.length?`<div class="tw"><table class="tb"><thead><tr><th>التأشيرة</th><th>الموظف</th><th>صالحة لين</th><th>الحالة</th><th>الإجراءات</th></tr></thead><tbody>${S.fev.map(v=>{const L=v.st==='صادرة'?[['mqFevCancel',v.id,'إلغاء التأشيرة'],['mqDepart',v.id,'محاكاة المغادرة']]:v.st==='منتهية بدون مغادرة'?[['mqFevCancel',v.id,'إلغاء التأشيرة (برسوم)']]:[];
 return `<tr><td>${v.id}<small>${fmt(v.d)}</small></td><td>${E(v.eid).name}</td><td>${fmt(v.exp)}</td><td>${chip(v.st)}</td><td>${menu('fv'+v.id,L)}</td></tr>`}).join('')}</tbody></table></div>`:'<p class="empty">ما فيه تأشيرات خروج نهائي.</p>'}
MV.visas=()=>mqHead('التأشيرات','تأشيرات الخروج والعودة، والخروج النهائي.',`<button class="pri" data-a="mqErv">إصدار تأشيرة خروج وعودة</button><button data-a="mqFev">إصدار تأشيرة خروج نهائي</button>`,'mq_visas')+`<div class="tabs" role="tablist"><button role="tab" class="${VT==='erv'?'on':''}" data-a="mqVT" data-x="erv">الخروج والعودة</button><button role="tab" class="${VT==='fev'?'on':''}" data-a="mqVT" data-x="fev">الخروج النهائي</button></div>`+(VT==='erv'?ervTable():fevTable());
A.mqVT=x=>{VT=x};
MV.pass=()=>mqHead('الجوازات','تحديث معلومات جوازات العمالة.',`<button class="pri" data-a="mqPass">تحديث معلومات الجواز</button>`,'mq_pass')+`<div class="tw"><table class="tb"><thead><tr><th>الموظف</th><th>رقم الجواز</th><th>ينتهي</th><th>الإجراءات</th></tr></thead><tbody>${mqEx().map(e=>`<tr><td>${e.name}<small>${e.nat}</small></td><td><span dir="ltr">${e.pp.no}</span></td><td>${fmt(e.pp.exp)}${e.pp.exp-S.day<=90?' <span class="chip r">أقل من 90 يوم</span>':''}</td><td>${menu('pp'+e.id,[['mqPass',e.id,'تحديث معلومات الجواز']])}</td></tr>`).join('')}</tbody></table></div>`;
MV.inq=()=>mqHead('الاستعلامات','الاستعلام عن تأشيرة الخروج والعودة برقم التأشيرة أو رقم الإقامة.','','mq_inq')+`<section class="card"><div class="fld"><label>الاستعلام بـ</label><div class="rad"><label><input type="radio" name="iqby" value="visa" data-iqby="1"${INQ.by==='visa'?' checked':''}> رقم التأشيرة</label><label><input type="radio" name="iqby" value="iqama" data-iqby="1"${INQ.by==='iqama'?' checked':''}> رقم الإقامة</label></div></div><div class="fld"><label for="iqq">الرقم</label><input id="iqq" type="text" dir="ltr" value="${esc(INQ.q)}"></div><button class="pri" data-a="mqInq">استعلام</button></section>${INQ.res}`;
A.mqInq=()=>{const el=$('#iqq');if(el)INQ.q=el.value;const q=INQ.q.trim().toUpperCase(),L=INQ.by==='visa'?S.erv.filter(v=>v.id===q):S.erv.filter(v=>v.eid===q);
 INQ.res=L.length?`<div class="tw"><table class="tb"><thead><tr><th>التأشيرة</th><th>الموظف</th><th>النوع</th><th>الصلاحية</th><th>الحالة</th></tr></thead><tbody>${L.map(v=>`<tr><td>${v.id}</td><td>${E(v.eid).name}</td><td>${v.type}</td><td>من ${fmt(v.d)} لين ${fmt(v.ret)}</td><td>${chip(v.st)}</td></tr>`).join('')}</tbody></table></div>`:'<p class="empty">ما فيه نتائج بهذا الرقم.</p>'};
const RSN={exp:'الإقامات المنتهية والقريبة من الانتهاء',out:'العمالة خارج المملكة',fev:'تأشيرات الخروج النهائي',fees:'الرسوم المسددة عن طريق سداد'};
MV.reports=()=>{let b='';const T=(h,rows)=>rows.length?`<div class="tw"><table class="tb"><thead><tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`:'<p class="empty">ما فيه بيانات.</p>';
 if(RS==='exp')b=T(['الموظف','رقم الإقامة','تنتهي','الحالة'],mqEx().filter(e=>e.iq==null||e.iq-S.day<=60).sort((a,c)=>(a.iq??-1e9)-(c.iq??-1e9)).map(e=>[e.name,e.iq!=null?e.id:'رقم حدود '+e.border,e.iq!=null?fmt(e.iq):'لم تصدر',chip(iqSt(e))]));
 if(RS==='out')b=T(['الموظف','التأشيرة','العودة قبل'],S.erv.filter(v=>v.st==='خارج المملكة').map(v=>[E(v.eid).name,v.id,fmt(v.ret)]));
 if(RS==='fev')b=T(['الموظف','التأشيرة','صالحة لين','الحالة'],S.fev.map(v=>[E(v.eid).name,v.id,fmt(v.exp),chip(v.st)]));
 if(RS==='fees')b=T(['الخدمة','الموظف','المبلغ','رقم سداد','الحالة'],S.mqPaid.map(p=>[p.svc,E(p.eid).name,money(p.amt)+' ريال','<span dir="ltr">'+p.sadad+'</span>',p.used?'مستخدم':'ما استخدم']));
 return mqHead('التقارير','تقارير العمالة، تفيدك في المتابعة كل أسبوع.','<button data-a="print">طباعة التقرير</button>','mq_reports')+`<div class="tbar"><label>التقرير <select data-rs="1">${Object.keys(RSN).map(k=>`<option value="${k}"${RS===k?' selected':''}>${RSN[k]}</option>`).join('')}</select></label></div>`+b};
document.addEventListener('change',ev=>{const t=ev.target;if(t.dataset.rs){RS=t.value;render()}if(t.dataset.iqby)INQ.by=t.value});
const MNAV=[['m/home','الرئيسية','home'],['m/res','الإقامات','id'],['m/visas','التأشيرات','plane'],['m/pass','الجوازات','doc'],['m/inq','الاستعلامات','search'],['m/reports','التقارير','chart']];
const TAPE_MQ='<div class="tape">بيئة تدريب ببيانات وهمية. غير تابعة لمقيم ولا للجوازات ولا لأي جهة حكومية، ولا تدخل فيها أي بيانات حقيقية.</div>';
function mqShell(v){const [r,x]=route().split('/'),nk=r==='wizard'?(W&&W.cfg.nav||'m/home'):'m/'+(x||'home'),u=me(),cnt=mqAlertList().length;
 return `<header class="top"><button class="mb" data-a="nav" aria-label="القائمة">${ic('menu')}</button><a class="brand" href="#m/home"><span class="logo">م</span><span><b>محاكاة مقيم</b><small>خدمات الجوازات للمنشآت، بيئة تدريب</small></span></a>
 <div class="tr"><span class="estc"><span class="si" style="width:28px;height:28px">${ic('building')}</span><span><b>${S.est.name}</b><small>${S.est.no}</small></span></span><a class="bell" href="#m/home" aria-label="التنبيهات">${ic('bell')}${cnt?`<i>${cnt}</i>`:''}</a><span class="who"><span class="av">${esc(u.name.replace(/[()]/g,'').trim().slice(0,1))}</span><span class="wn"><b>${esc(u.name)}</b><small>مستخدم مقيم</small></span></span><button class="out" data-a="logout">خروج</button></div></header>${TAPE_MQ}
 <div class="lay"><nav class="side${NAVOPEN?' open':''}" aria-label="قائمة مقيم">${MNAV.map(n=>`<a href="#${n[0]}" class="${nk===n[0]?'on':''}">${ic(n[2])}<span>${n[1]}</span></a>`).join('')}<div class="sfoot"><button class="lnk" data-a="asBiz">قوى أعمال</button></div></nav>${NAVOPEN?'<div class="scrim" data-a="nav"></div>':''}
 <main id="mn">${v}<p class="foot">محاكاة تعليمية ببيانات وهمية. غير تابعة لمقيم أو المديرية العامة للجوازات أو أي جهة حكومية. الأرقام المكتوب عندها «تدريبي» مو رسمية.</p></main></div>
 <button class="trb" data-a="tr" aria-expanded="${TROPEN}">تلميحات</button>${vTrain()}`}
const _render=render;render=function(){const app=$('#app'),mq=S.auth&&S.auth.acct==='mq';if(app)app.className=mq||(!S.auth&&NF&&NF.acct==='mq'&&route()==='nafath')?'mq':'';
 if(!mq)return _render();const [r,x]=route().split('/');
 if(r==='wizard'&&W){app.innerHTML=mqShell(vWizard());return}
 if(r!=='m'){location.replace('#m/home');return}
 app.innerHTML=mqShell((MV[x]||MV.home)())};
vLogin=function(){return `<div class="gate"><div class="gcard"><span class="logo big">ت</span><h1>محاكاة المنصات الحكومية</h1><p class="sub">بيئة تدريب على خدمات المنصات بنفس خطوات الشروحات الرسمية، على منشأة وهمية.</p>
 <div class="gopts"><button data-a="gate" data-x="biz"><b>قوى أعمال</b><small>للمنشآت: العقود ورخص العمل والتأشيرات والنقل والمواقع</small></button><button data-a="gate" data-x="ind"><b>قوى أفراد</b><small>للموظف: قبول العقود والنقل وتغيير المهنة والشهادات</small></button><button data-a="gate" data-x="mq"><b>مقيم</b><small>خدمات الجوازات للمنشآت: الإقامات والتأشيرات والجوازات</small></button></div>
 <p class="note">الدخول تجريبي: تختار هوية وهمية، وما يطلب منك أي كلمة مرور أو بيانات حقيقية.</p></div></div>`};
const _vn=vNafath;vNafath=function(){if(NF.acct!=='mq')return _vn();
 if(NF.stage==='otp')return `<div class="gate"><div class="gcard"><button class="lnk" data-a="nfBack">‹ رجوع</button><h1>رمز التحقق</h1><p class="sub">في الواقع يوصل الرمز على جوال المستخدم المسجل في مقيم.</p><div class="phone"><small>رسالة نصية (محاكاة)</small><p>رمز التحقق لدخول مقيم: <b dir="ltr">${NF.otp}</b></p></div><div class="fld"><label for="mqotp">أدخل رمز التحقق</label><input id="mqotp" type="text" inputmode="numeric" maxlength="4" dir="ltr"></div><button class="pri wide" data-a="mqOtp">دخول</button></div></div>`;
 return `<div class="gate"><div class="gcard"><a class="lnk" href="#login">‹ رجوع</a><h1>الدخول إلى مقيم</h1><p class="sub">محاكاة: اختر مستخدم المنشأة الوهمي. ما فيه اسم مستخدم ولا كلمة مرور حقيقية.</p><div class="idl">${bizIds().map(u=>`<label class="idr"><input type="radio" name="nfid" value="${u.id}" data-nf="1"${NF.uid===u.id?' checked':''}><span><b>${u.name}</b><small>${u.sub}</small></span></label>`).join('')}</div><button class="pri wide" data-a="nfGo">التالي</button></div></div>`};
const _nfGo=A.nfGo;A.nfGo=()=>{if(NF&&NF.acct==='mq'){if(!NF.uid)return toast('اختر المستخدم',1);NF.stage='otp';NF.otp=String(1000+Math.floor(Math.random()*9000));return}_nfGo()};
A.mqOtp=()=>{const el=$('#mqotp');if(!el||el.value.trim()!==NF.otp)return toast('رمز التحقق غير صحيح',1);login('mq',NF.uid)};
const _login=login;login=function(acct,uid){if(acct!=='mq')return _login(acct,uid);S.auth={acct,uid};NF=null;track();save();location.hash='#m/home'};
A.asMq=()=>{W=null;TROPEN=false;closeModal();S.auth={acct:'mq',uid:'1000000902'};save();location.hash='#m/home'};
const _sw=switchList;switchList=function(){return (S.auth.acct==='mq'?'':'<div class="swl" style="margin-bottom:6px"><button data-a="asMq">مقيم: أنت (المتدرب)<small>خدمات الجوازات للمنشأة</small></button></div>')+_sw()};
A.goTask=i=>{const t=TASKS[+i],m=t.go.startsWith('#m/');TROPEN=false;W=null;if(!S.auth||S.auth.acct!==(m?'mq':'biz'))S.auth={acct:m?'mq':'biz',uid:'1000000902'};save();if(location.hash===t.go)render();else location.hash=t.go};
const _gF2=guideFor;guideFor=function(){const [r,x]=route().split('/');if(r!=='m')return _gF2();const g=GUIDE['mq_'+(x||'home')];return g?`<section><h4>خطوات الشرح لهذي الصفحة</h4>${g.map(fl=>`<div class="flow"><b>${fl.t}</b><ol>${fl.s.map(s=>`<li>${s}</li>`).join('')}</ol></div>`).join('')}</section>`:''};
const _adv3=advance;advance=function(n){_adv3(n);S.erv.forEach(v=>{const e=E(v.eid);if(!e)return;if(v.st==='خارج المملكة'&&S.day>v.ret){v.st='خرج ولم يعد';e.left=true;e.inKSA=false;if(e.c.st!=='منتهي'){e.c.st='منتهي';e.c.end='خرج ولم يعد'}log(e.name+': خرج ولم يعد، وانستبعد من المنشأة')}else if(v.st==='صادرة'&&S.day>v.ret)v.st='منتهية'});
 S.fev.forEach(v=>{if(v.st==='صادرة'&&S.day>v.exp){v.st='منتهية بدون مغادرة';log('خروج نهائي '+E(v.eid).name+' انتهى بدون مغادرة، وإلغاؤه برسوم 1,000 ريال')}});track()};
TASKS.push({t:'أصدر هوية مقيم لليو يانغ',h:'أصدر رخصة عمله من قوى أول، وبعدها مقيم ← الإقامات ← إصدار هوية مقيم، وسدّد الرسم عن طريق سداد.',go:'#m/res',ok:()=>E('2000000111').iq!=null},
 {t:'جدّد إقامة راجيش كومار المنتهية',h:'جدّد رخصة عمله من قوى لنفس المدة أول. وعليه غرامة تأخير لأن إقامته منتهية من أكثر من 3 أيام.',go:'#m/res',ok:()=>E('2000000103').iq>=S.day},
 {t:'أصدر خروج وعودة مفردة لوانغ لي لمدة شهرين',h:'مقيم ← التأشيرات ← إصدار تأشيرة خروج وعودة. الرسم 200 ريال لشهرين.',go:'#m/visas',ok:()=>S.erv.some(v=>v.eid==='2000000101'&&v.type==='مفردة')},
 {t:'حدّث جواز مارك ريس، وبعدها أصدر له خروج وعودة',h:'جوازه ينتهي بعد 60 يوم، والخروج والعودة يحتاج جواز صالح أكثر من 90 يوم. مقيم ← الجوازات.',go:'#m/pass',ok:()=>S.erv.some(v=>v.eid==='2000000110')},
 {t:'أصدر خروج نهائي لمحمد عرفان',h:'عنده مركبة مسجلة باسمه، وهذا يمنع الخروج النهائي. حاكِ نقل ملكيتها، وخلّص قائمة «قبل الخروج النهائي».',go:'#m/visas',ok:()=>S.fev.some(v=>v.eid==='2000000104')});
const _st3=selftest2;selftest2=function(o,T){_st3(o,T);
 S.auth=null;NF={acct:'mq',uid:null,stage:'pick'};T('mqLogin',vNafath);NF.uid='1000000902';A.nfGo();T('mqOtp',vNafath);T('login3',vLogin);
 S.auth={acct:'mq',uid:'1000000902'};Object.keys(MV).forEach(k=>T('mq.'+k,MV[k]));T('mqShell',()=>mqShell('<p>x</p>'));
 const liu=E('2000000111');W=null;A.mqIssue('2000000111');A.wNext();W.data.mo='12';A.wNext();o.mqTooLong=!!W.err.mo;W.data.mo='9';A.wNext();A.wNext();o.mqFeeBlock=W.gerr;A.mqPay('إصدار الإقامة|'+((IQF[9])+issueLate(liu)));A.wNext();W.data.ok=true;A.wNext();A.wSubmit();o.liuIq=liu.iq!=null;
 const raj=E('2000000103');W=null;A.mqRenew('2000000103');A.wNext();o.rajErr=W.gerr;W.data.mo='9';A.wNext();A.mqPay('تجديد الإقامة|'+(IQF[9]+iqLate(raj)));A.wNext();A.wSubmit();o.raj=raj.iq>=S.day;
 W=null;A.mqErv('2000000101');A.wNext();W.data.months='2';A.wNext();A.mqPay('خروج وعودة|200');A.wNext();A.wSubmit();const ev=S.erv[0];o.erv=ev&&ev.st;A.mqTravel(ev.id);W=null;A.mqExt(ev.id);W.data.add='1';A.wNext();o.extFee=extFee(ev.type,1,true);A.mqPay('تمديد خروج وعودة|200');A.wNext();A.wSubmit();A.mqReturn(ev.id);o.erv2=ev.st+':'+ev.months;
 E('2000000102').pp.exp=S.day+30;W=null;A.mqErv('2000000102');A.wNext();o.ppBlocked=W.gerr;W=null;A.mqPass('2000000102');A.wNext();Object.assign(W.data,{no:'P12345678',exp:iso(S.day+1500)});A.wNext();A.wSubmit();o.pp=E('2000000102').pp.no;
 W=null;A.mqFev('2000000104');A.wNext();o.carBlocked=W.gerr;A.mqCar('2000000104');A.wNext();W.data.acks=FEVA.slice();A.wNext();A.wSubmit();const fv=S.fev[0];A.mqDepart(fv.id);o.fev=fv.st+':'+E('2000000104').left;
 VT='fev';T('mq.visas.fev',MV.visas);VT='erv';['exp','out','fev','fees'].forEach(k=>{RS=k;T('mq.rep.'+k,MV.reports)});RS='exp';INQ.by='visa';INQ.q=ev.id;A.mqInq();o.inq=INQ.res.includes(ev.id);
 W=null;A.mqErv('2000000112');A.wNext();W.data.months='2';A.wNext();A.mqPay('خروج وعودة|200');A.wNext();A.wSubmit();const e9=S.erv[0];A.mqTravel(e9.id);advance(70);o.noReturn=e9.st;T('mq.home2',MV.home);S.auth={acct:'biz',uid:'1000000902'}};

// GOSI (التأمينات الاجتماعية) business-services simulator. Standalone page: loads after q7's body (build_gs.py).
document.head.insertAdjacentHTML('beforeend','<style>#app.gs .side a.on{box-shadow:inset -3px 0 0 #8fb3ec}.sms{background:#f4f6f8;border:1px solid #d9dee3;border-radius:12px;padding:10px 12px;margin:10px 0}.sms small{color:#5b6670}.sms p{margin:4px 0 0}.sv .pri{margin-top:8px}</style>');
Object.assign(CH,{'مستبعد':'n','مسددة':'g','متأخرة':'r','مقسطة':'n','مقبولة':'g'});
const GMN=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
const gsM=d=>{const x=dd(d);return{y:x.getUTCFullYear(),m:x.getUTCMonth()}};
const gsDay=(y,m,n)=>Math.round((Date.UTC(y,m,n)-START)/DAY);
const gsKey=(y,m)=>y+'-'+String(m+1).padStart(2,'0');
const gsLbl=(y,m)=>GMN[m]+' '+y;
const gsRegDue=j=>{const t=gsM(j);return gsDay(t.y,t.m+1,15)};
const gsExclDue=d=>{const t=gsM(d);return gsDay(t.y,t.m+1,0)};
const annRate=d=>{const t=gsM(d);return 9+0.5*Math.max(0,Math.min(4,(t.y-2025)+(t.m>=6?1:0)))};
const gr2=n=>Math.round(n*100)/100;
const GS0={'1000000201':{join:-1500},'1000000202':{join:-900,basic:8000,hous:2000},'1000000203':{reg:false,join:-20,prior:false},'1000000204':{reg:false,join:-10},'2000000106':{left:-5},'2000000111':{reg:false,join:-6,border:'3001234567'}};
function gsInit(e,i){if(e.gs)return;const o=GS0[e.id]||{};e.gs={reg:o.reg!==undefined?o.reg:!e.left,join:o.join!=null?o.join:-(300+i*61),basic:o.basic||+e.basic||0,hous:o.hous!=null?o.hous:(+e.hous||0),comm:0,sys:e.saudi?(o.prior===false?'new':'old'):null,border:o.border||null,excl:null};if(o.left!=null&&e.c){e.c.st='منتهي';e.c.end='استقالة';e.c.lastDay=o.left}}
const gsW=e=>Math.min(45000,(+e.gs.basic||0)+(+e.gs.hous||0)+(+e.gs.comm||0));
function gsRates(e,d){if(!e.saudi)return{emp:0,er:2,lab:'أخطار مهنية 2% على صاحب العمل بس'};if(e.gs.sys==='new'){const a=annRate(d);return{emp:a+0.75,er:a+2.75,lab:'نظام جديد: معاشات '+a+'% لكل طرف، وساند 0.75% لكل طرف، وأخطار مهنية 2% على صاحب العمل'}}return{emp:9.75,er:11.75,lab:'مسجل قبل 3 يوليو 2024: 9.75% على الموظف، و11.75% على صاحب العمل'}}
function gsContrib(e,d){const w=gsW(e),r=gsRates(e,d),emp=Math.round(w*r.emp)/100,er=Math.round(w*r.er)/100;return{w,emp,er,tot:gr2(emp+er),r}}
const gsIn=(e,ms,me_)=>e.gs&&e.gs.reg&&e.gs.join<=me_&&(!e.gs.excl||e.gs.excl.d>=ms);
function gsBillFor(s,y,m){const ms=gsDay(y,m,1),me_=gsDay(y,m+1,0);let sa=0,nsa=0,emp=0;s.emps.forEach(e=>{if(!gsIn(e,ms,me_))return;const c=gsContrib(e,me_);if(e.saudi)sa+=c.tot;else nsa+=c.tot;emp+=c.emp});return{id:'B-'+gsKey(y,m),key:gsKey(y,m),lbl:gsLbl(y,m),sa:gr2(sa),nsa:gr2(nsa),emp:gr2(emp),amt:gr2(sa+nsa),due:gsDay(y,m+1,15),paid:false,fee:0,inst:false}}
function gsEnsureBills(s){const t=gsM(s.day);let cy=2026,cm=9;while(cy<t.y||(cy===t.y&&cm<t.m)){const k=gsKey(cy,cm);if(!s.gs.bills.some(b=>b.key===k))s.gs.bills.unshift(gsBillFor(s,cy,cm));if(++cm>11){cm=0;cy++}}}
const _migG=mig;mig=function(s){_migG(s);s.emps.forEach((e,i)=>gsInit(e,i));
 if(!s.gs){s.gs={estNo:'5012345678',bills:[],req:[],inj:[],certs:[],inst:null,seq:0,notice:{eid:'2000000108',d:-1,know:-1,loc:'L2',desc:'تزحلق من سلّم أثناء صيانة معدة في موقع الجبيل، وعنده ألم وتورم في الكاحل'}};gsEnsureBills(s);const oct=s.gs.bills.find(b=>b.key==='2026-10');if(oct){oct.paid=true;oct.payDay=-38;oct.sadad=sadad()}}
 else gsEnsureBills(s);return s};
const gsLate=b=>!b.paid&&!b.inst&&S.day>b.due?Math.ceil((S.day-b.due)/30):0;
const gsFee=b=>b.paid||b.inst?(b.fee||0):Math.round(b.amt*2*gsLate(b))/100;
const gsBillSt=b=>b.paid?'مسددة':b.inst?'مقسطة':S.day>b.due?'متأخرة':'مستحقة';
const gsArrears=()=>gr2(S.gs.bills.filter(b=>!b.paid&&!b.inst&&S.day>b.due).reduce((t,b)=>t+b.amt+gsFee(b),0));
function gsDue(){let t=0;S.gs.bills.forEach(b=>{if(!b.paid&&!b.inst)t+=b.amt+gsFee(b)});const p=S.gs.inst;if(p&&p.st==='مقبول')p.items.forEach(x=>{if(!x.paid)t+=x.amt});return gr2(t)}
const gsOverdue=()=>S.gs.bills.some(b=>!b.paid&&!b.inst&&S.day>b.due)||!!(S.gs.inst&&S.gs.inst.st==='مقبول'&&S.gs.inst.items.some(x=>!x.paid&&S.day>x.due));
const gsAct=()=>S.emps.filter(e=>e.gs&&e.gs.reg&&!e.gs.excl);
const gsUnreg=cat=>S.emps.filter(e=>e.gs&&!e.gs.reg&&!e.left&&(cat==='sa'?e.saudi:!e.saudi));
const gsId=e=>e.gs.border&&!e.gs.reg?'رقم حدود '+e.gs.border:e.id;
const gsSt=e=>!e.gs.reg?'غير مسجل':e.gs.excl?'مستبعد':'نشط';
const gsEnded=e=>!!(e.c&&e.c.st==='منتهي');
const gsMis=e=>e.gs.reg&&!e.gs.excl&&!gsEnded(e)&&(+e.gs.basic!==+e.basic||+e.gs.hous!==+e.hous);
function gsReq(svc,eid,st,days,apply){const n=++S.gs.seq,r={no:String(41000000+n*37),svc,eid:eid||null,d:S.day,st,due:days!=null?S.day+days:null,apply:apply||null};S.gs.req.unshift(r);return r}
const gsSms=no=>`<div class="sms"><small>رسالة نصية (محاكاة)</small><p>تم استلام طلبك رقم ${no}، وتقدر تتابعه من «متابعة الطلبات».</p></div>`;
function gsConds(rows){return '<ul class="conds">'+rows.map(r=>`<li class="${r[1]?'ok':'no'}"><span class="ci">${r[1]?'✓':'✗'}</span><span><b>${r[0]}</b>${r[2]?`<small>${esc(r[2])}</small>`:''}</span></li>`).join('')+'</ul>'}
function gsApply(r){const a=r.apply;if(!a)return;
 if(a.k==='excl'){const e=E(a.eid);e.gs.excl={d:a.d,why:a.why};log('انقبل طلب استبعاد '+e.name+' بأثر رجعي')}
 if(a.k==='inst'){const p=S.gs.inst;if(!p)return;const per=gr2(a.amt/a.n);p.st='مقبول';p.items=[...Array(a.n)].map((_,i)=>({i:i+1,amt:i===a.n-1?gr2(a.amt-per*(a.n-1)):per,due:S.day+i*30,paid:false}));S.gs.bills.forEach(b=>{if(!b.paid&&!b.inst&&S.day>b.due){b.fee=gsFee(b);b.inst=true}});log('انقبل طلب تقسيط المديونية')}}
function gsAlerts(){const L=[];S.emps.forEach(e=>{if(!e.gs)return;
 if(!e.gs.reg&&!e.left){const due=gsRegDue(e.gs.join);L.push([S.day>due?'red':'amber',e.name+' غير مسجل في التأمينات: '+(S.day>due?'تجاوز المهلة ('+fmt(due)+')':'آخر موعد '+fmt(due)),'#g/subs'])}
 if(e.gs.reg&&!e.gs.excl&&gsEnded(e))L.push(['amber','عقد '+e.name+' انتهى في قوى، وهو للحين نشط في التأمينات','#g/subs']);
 if(gsMis(e))L.push(['amber','أجر '+e.name+' في التأمينات ما يطابق عقده في قوى','#g/wages'])});
 const n=S.gs.notice;if(n&&!n.done)L.push([S.day>n.know+3?'red':'amber','بلّغك '+E(n.eid).name+' بإصابة عمل: بلّغ التأمينات قبل '+fmt(n.know+3),'#g/ohs']);
 S.gs.bills.forEach(b=>{if(!b.paid&&!b.inst)L.push([S.day>b.due?'red':'amber','فاتورة '+b.lbl+': '+money(gr2(b.amt+gsFee(b)))+' ريال، '+(S.day>b.due?'متأخرة وعليها غرامة 2% عن كل شهر':'آخر موعد للسداد '+fmt(b.due)),'#g/fin'])});
 const p=S.gs.inst;if(p&&p.st==='مقبول')p.items.forEach(x=>{if(!x.paid&&x.due-S.day<=7)L.push([S.day>x.due?'red':'amber','القسط '+x.i+': '+money(x.amt)+' ريال، يستحق '+fmt(x.due),'#g/fin'])});
 return L}
Object.assign(FACTS,{gs_subs:['الخطوات هنا من صفحات خدمات الأعمال في موقع التأمينات الرسمي.','بعد ما يتوثق عقد الموظف في قوى، ينسجل في التأمينات تلقائياً. وإذا ما انسجل، تسجّله من «تسجيل مشترك».','التسجيل إلزامي لكل العاملين، سعوديين وغير سعوديين، فور بدء العمل وبحد أقصى منتصف الشهر التالي. وعدم التسجيل مخالفة عليها غرامة.','الاستبعاد بتاريخ آخر يوم عمل، فور ترك العمل وبحد أقصى نهاية شهر ترك العمل. وبعد المهلة يصير طلب «تعديل مدة اشتراك».','تسجيل شخص بدون علاقة عمل حقيقية مخالفة.','الخدمة مجانية والتنفيذ فوري، وتوصلك رسالة نصية فيها رقم الطلب.'],
 gs_wages:['الأجر الخاضع للاشتراك = الأساسي + السكن + العمولات إن وجدت، والحد الأعلى 45,000 ريال.','أي تغيير في الأجر تحدّثه في التأمينات، من قائمة المشتركين أو برفع ملف إكسل.','السعودي المسجل قبل 3 يوليو 2024: 9.75% على الموظف و11.75% على صاحب العمل.','السعودي المشترك الجديد: المعاشات 10% على كل طرف من يوليو 2026، وتزيد 0.5% كل يوليو لين توصل 11% في 2028، وفوقها ساند 0.75% لكل طرف و2% أخطار مهنية على صاحب العمل.','غير السعودي: 2% أخطار مهنية على صاحب العمل بس.'],
 gs_ohs:['المصاب يبلّغ صاحب العمل خلال 7 أيام من الإصابة.','صاحب العمل يبلّغ التأمينات خلال 3 أيام من علمه بالإصابة، إذا كانت تحتاج أكثر من إسعافات أولية.','إذا تأخر صاحب العمل بدون عذر مقبول، ترجع عليه التأمينات بالبدل اليومي للمصاب عن المدة قبل البلاغ.','الإبلاغ من «خدمات الأخطار المهنية» ← «الإبلاغ عن أخطار مهنية» ← نوع البلاغ: إصابة.'],
 gs_fin:['اشتراكات كل شهر تتسدد قبل يوم 15 من الشهر اللي بعده، عن طريق «سداد».','غرامة التأخير 2% من الاشتراك المتأخر عن كل شهر تأخير أو جزء منه.','تقدر تطلب تقسيط مديونية المنشأة إذا وصلت 6,000 ريال أو أكثر: الخدمات المالية ← طلب تقسيط.','لوحة معلومات الفاتورة تعرض الفاتورة الحالية، وإيصالات السداد، وسجل الفواتير.'],
 gs_certs:['الشهادات تصدر من أيقونة «الشهادات»، وتختار نوع الشهادة.','شهادة الالتزام تطلبها الجهات الحكومية والشركات اللي تملك الدولة أكثر من نصفها قبل بعض الإجراءات.','شهادة السلامة والصحة المهنية تعرض عدد إصابات العمل في المنشأة ونتيجة كل إصابة.'],
 gs_req:['تتابع هنا الطلبات المقدمة من الموقع أو التطبيق أو مراكز الخدمة: تضغط رقم الطلب وتشوف تفاصيله وحالته.']});
Object.assign(GUIDE,{gs_home:[{t:'أي خدمة أعمال',s:['اضغط «ابدأ الخدمة» وسجّل الدخول بالنفاذ الوطني','اختر المنشأة','اختر الخدمة من القائمة الرئيسية']}],
 gs_subs:[{t:'تسجيل مشترك',s:['سجّل الدخول واختر المنشأة','القائمة الرئيسية ← خدمات المشتركين ← تسجيل مشترك، واختر فئة المشترك','كمّل البيانات الشخصية وبيانات مدة الاشتراك','أرفق المستندات إن وجدت، وقدّم الطلب. توصلك رسالة برقم الطلب']},{t:'استبعاد مشترك',s:['سجّل الدخول واختر المنشأة','خدمات المشتركين ← قائمة المشتركين','اختر المشترك، وتقدر تبحث برقم الهوية. أو من ملفه: الخيارات (ثلاث نقاط) ← استبعاد','كمّل بيانات الاستبعاد وقدّم الطلب']},{t:'إصدار قائمة بالمشتركين',s:['خدمات المشتركين ← قائمة المشتركين','تطلع قائمة بالمشتركين النشطين وغير النشطين','صدّرها إكسل أو PDF من الأيقونات فوق']}],
 gs_wages:[{t:'تحديث الأجور',s:['سجّل الدخول واختر المنشأة','القائمة الرئيسية ← خدمات المشتركين','اختر «إدارة الأجور»','حدّث الأجر من قائمة المشتركين، أو حمّل ملف إكسل']}],
 gs_ohs:[{t:'الإبلاغ عن إصابة عمل',s:['سجّل الدخول واختر المنشأة','خدمات الأخطار المهنية ← الإبلاغ عن أخطار مهنية','نوع البلاغ: إصابة، وأدخل رقم الهوية أو الإقامة أو الحدود أو رقم المشترك','دخّل بيانات الإصابة وتفاصيلها ومكانها، وبيانات الاتصال','أرفق المستندات وقدّم الطلب. توصلك رسالة برقم الطلب']}],
 gs_fin:[{t:'لوحة معلومات الفاتورة',s:['سجّل الدخول واختر المنشأة','الخدمات المالية ← لوحة معلومات الفاتورة','تطلع تفاصيل الفاتورة، وإيصالات السداد، وسجل الفواتير']},{t:'تقسيط مديونية منشأة',s:['سجّل الدخول واختر المنشأة','الخدمات المالية ← طلب تقسيط','المديونية لازم توصل 6,000 ريال أو أكثر']}],
 gs_certs:[{t:'إصدار شهادة منشأة',s:['سجّل الدخول واختر المنشأة','القائمة الرئيسية ← الشهادات','اختر نوع الشهادة وأصدرها']}],
 gs_req:[{t:'متابعة الطلبات',s:['سجّل الدخول','اضغط رقم المعاملة','شوف التفاصيل وحالة الطلب']}]});
const gsCr=(back,name,title)=>[['#g/home','الرئيسية'],[back,name],[null,title]];
const gsLateReg=d=>!!d.join&&!isNaN(dayOf(d.join))&&S.day>gsRegDue(dayOf(d.join));
const gsSum=d=>Math.min(45000,(+d.basic||0)+(+d.hous||0)+(+d.comm||0));
function gsWageBox(d){const e=d.eid?E(d.eid):null;if(!e)return '';const raw=(+d.basic||0)+(+d.hous||0)+(+d.comm||0),w=Math.min(45000,raw),r=gsRates(e,S.day);
 return dl([['الأجر الخاضع للاشتراك',money(w)+' ريال'+(raw>45000?' (الحد الأعلى 45,000)':'')],['النسب',r.lab],['حصة الموظف',money(Math.round(w*r.emp)/100)+' ريال'],['حصة صاحب العمل',money(Math.round(w*r.er)/100)+' ريال']])+(e.saudi?`<p class="note">حسب سجلات التأمينات (وهمية): ${e.gs.sys==='new'?'ما سبق له اشتراك قبل 3 يوليو 2024، فتنطبق عليه نسب النظام الجديد.':'سبق له اشتراك قبل 3 يوليو 2024، فتنطبق عليه النسب السابقة.'}</p>`:'')}
A.gsAdd=pid=>{const p=pid?E(pid):null;startW({title:'تسجيل مشترك',svcName:'قائمة المشتركين',back:'#g/subs',nav:'g/subs',gk:'gs_subs',crumbs:gsCr('#g/subs','قائمة المشتركين','تسجيل مشترك'),
 init:{cat:p?(p.saudi?'sa':'nsa'):'',eid:pid||'',join:iso(p?p.gs.join:S.day),basic:p?p.basic:'',hous:p?p.hous:'',comm:0,doc:false},steps:[
 {t:'فئة المشترك',f:[{k:'cat',l:'فئة المشترك',t:'radio',o:[{v:'sa',l:'سعودي'},{v:'nsa',l:'غير سعودي'},{v:'gcc',l:'مواطن خليجي',dis:1}],req:1,rr:1}]},
 {t:'البيانات الشخصية',v:d=>d.eid?'':'اختر المشترك',after:d=>{const e=E(d.eid);Object.assign(d,{join:iso(e.gs.join),basic:e.basic,hous:e.hous})},f:[{k:'eid',l:'رقم الهوية أو الإقامة أو الحدود',t:'select',o:()=>gsUnreg(W.data.cat).map(e=>({v:e.id,l:gsId(e)+'، '+e.name})),req:1,rr:1},
  {k:'_p',t:'html',html:d=>{if(!d.eid)return gsUnreg(d.cat).length?'':'<p class="note">كل موظفي هذي الفئة مسجلين.</p>';const e=E(d.eid);return dl([['الاسم',e.name],['الجنسية',e.nat],['المهنة في قوى',e.prof],['رقم الهوية',gsId(e)]])+'<p class="note">في الواقع تكتب الرقم، والبيانات الشخصية تجي تلقائياً من الأحوال المدنية أو الجوازات.</p>'}}]},
 {t:'بيانات مدة الاشتراك',f:[{k:'join',l:'تاريخ الالتحاق بالعمل',t:'date',req:1,v:v=>{if(!v||isNaN(dayOf(v)))return 'اختر التاريخ';if(dayOf(v)>S.day)return 'تاريخ الالتحاق ما يكون بعد اليوم';if(S.day-dayOf(v)>365)return 'في المحاكي: الأقدم من سنة يحتاج خدمة «إضافة مدة الاشتراك بأثر رجعي»';return ''}},
  {k:'basic',l:'الأجر الأساسي',t:'number',req:1,rr:1,v:v=>+v>0?'':'أدخل الأجر الأساسي'},{k:'hous',l:'بدل السكن',t:'number',req:1,rr:1,v:v=>v!==''&&+v>=0?'':'أدخل بدل السكن، أو صفر'},{k:'comm',l:'العمولات (إن وجدت)',t:'number',rr:1},{k:'_w',t:'html',html:d=>gsWageBox(d)}]},
 {t:'المستندات',f:[{k:'_n',t:'html',html:d=>gsLateReg(d)?`<p class="erm">التسجيل متأخر: آخر موعد كان ${fmt(gsRegDue(dayOf(d.join)))}. عدم التسجيل في وقته مخالفة عليها غرامة.</p>`:'<p class="okm">التسجيل في وقته، وما يحتاج مستندات.</p>'},{k:'doc',l:'أرفقت عقد العمل (رفع وهمي)',t:'check',req:1,show:d=>gsLateReg(d)}]}],
 sum:d=>dl([['المشترك',E(d.eid).name],['الفئة',d.cat==='sa'?'سعودي':'غير سعودي'],['تاريخ الالتحاق',d.join],['الأجر الخاضع',money(gsSum(d))+' ريال']]),submitL:'تقديم الطلب',
 submit:d=>{const e=E(d.eid),late=gsLateReg(d);Object.assign(e.gs,{reg:true,join:dayOf(d.join),basic:+d.basic,hous:+d.hous,comm:+d.comm||0,excl:null});e.gosi=true;const r=gsReq('تسجيل مشترك',e.id,'مكتمل');log('سجّلت '+e.name+' في التأمينات'+(late?' (تسجيل متأخر)':''));save();
  return{t:'تم تسجيل المشترك',h:gsSms(r.no)+dl([['المشترك',e.name],['الأجر الخاضع',money(gsW(e))+' ريال'],['الاشتراك الشهري',money(gsContrib(e,S.day).tot)+' ريال']]),go:'#g/subs',backL:'العودة إلى قائمة المشتركين'}}})};
const GWHY=['انتهاء مدة العقد','استقالة','إنهاء العقد من صاحب العمل','اتفاق الطرفين','وفاة','سبب آخر'];
A.gsTerm=pid=>{const p=pid?E(pid):null;startW({title:'استبعاد مشترك',svcName:'قائمة المشتركين',back:'#g/subs',nav:'g/subs',gk:'gs_subs',crumbs:gsCr('#g/subs','قائمة المشتركين','استبعاد مشترك'),
 init:{eid:pid||'',last:iso(p&&p.c&&p.c.lastDay!=null?p.c.lastDay:S.day),why:p&&p.c&&p.c.end==='استقالة'?'استقالة':''},steps:[
 {t:'المشترك',v:d=>d.eid?'':'اختر المشترك',after:d=>{const e=E(d.eid);if(e.c&&e.c.lastDay!=null)d.last=iso(e.c.lastDay);if(e.c&&e.c.end==='استقالة')d.why='استقالة'},f:[{k:'eid',l:'ابحث برقم الهوية واختر المشترك',t:'select',o:()=>gsAct().map(e=>({v:e.id,l:e.id+'، '+e.name})),req:1,rr:1},
  {k:'_i',t:'html',html:d=>{if(!d.eid)return '';const e=E(d.eid);return dl([['الاسم',e.name],['تاريخ الالتحاق',fmt(e.gs.join)],['العقد في قوى',e.c?e.c.st:'-']])}}]},
 {t:'بيانات الاستبعاد',f:[{k:'last',l:'تاريخ آخر يوم عمل',t:'date',req:1,rr:1,v:(v,d)=>{if(!v||isNaN(dayOf(v)))return 'اختر التاريخ';const x=dayOf(v);if(x>S.day)return 'آخر يوم عمل ما يكون بعد اليوم';if(x<E(d.eid).gs.join)return 'قبل تاريخ الالتحاق';return ''}},{k:'why',l:'سبب الاستبعاد',t:'radio',o:GWHY,req:1},
  {k:'_n',t:'html',html:d=>{if(!d.last||isNaN(dayOf(d.last)))return '';const due=gsExclDue(dayOf(d.last));return S.day>due?`<p class="erm">تجاوزت المهلة (نهاية شهر ترك العمل: ${fmt(due)}). في الواقع يصير طلب «تعديل مدة اشتراك» ويتراجع. في المحاكي: يتراجع خلال 3 أيام.</p>`:`<p class="note">المهلة: فور ترك العمل، وبحد أقصى نهاية شهر ترك العمل (${fmt(due)}).</p>`}}]}],
 sum:d=>dl([['المشترك',E(d.eid).name],['آخر يوم عمل',d.last],['السبب',d.why]]),submitL:'تقديم الطلب',
 submit:d=>{const e=E(d.eid),x=dayOf(d.last),late=S.day>gsExclDue(x);let r;if(late)r=gsReq('استبعاد مشترك (تعديل مدة اشتراك)',e.id,'قيد المراجعة',3,{k:'excl',eid:e.id,d:x,why:d.why});else{e.gs.excl={d:x,why:d.why};r=gsReq('استبعاد مشترك',e.id,'مكتمل')}
  log((late?'قدّمت طلب استبعاد بأثر رجعي لـ':'استبعدت ')+e.name+' من التأمينات');save();return{t:late?'تم تقديم الطلب للمراجعة':'تم استبعاد المشترك',h:gsSms(r.no)+dl([['المشترك',e.name],['آخر يوم عمل',fmt(x)],['السبب',d.why],['الحالة',r.st]]),go:'#g/subs',backL:'العودة إلى قائمة المشتركين'}}})};
A.gsWage=pid=>{const p=pid?E(pid):null;startW({title:'تعديل الأجر',svcName:'إدارة الأجور',back:'#g/wages',nav:'g/wages',gk:'gs_wages',crumbs:gsCr('#g/wages','إدارة الأجور','تعديل الأجر'),
 init:p?{eid:pid,basic:p.gs.basic,hous:p.gs.hous,comm:p.gs.comm}:{eid:''},steps:[
 {t:'المشترك',v:d=>d.eid?'':'اختر المشترك',after:d=>{const e=E(d.eid);if(d.basic==null||d.basic==='')Object.assign(d,{basic:e.gs.basic,hous:e.gs.hous,comm:e.gs.comm})},f:[{k:'eid',l:'المشترك',t:'select',o:()=>gsAct().map(e=>({v:e.id,l:e.name})),req:1,rr:1},
  {k:'_i',t:'html',html:d=>{if(!d.eid)return '';const e=E(d.eid);return dl([['الأجر الحالي في التأمينات',money(gsW(e))+' ريال'],['الأجر في عقد قوى (أساسي وسكن)',money((+e.basic||0)+(+e.hous||0))+' ريال']])}}]},
 {t:'الأجر الجديد',f:[{k:'basic',l:'الأجر الأساسي',t:'number',req:1,rr:1,v:v=>+v>0?'':'أدخل الأجر الأساسي'},{k:'hous',l:'بدل السكن',t:'number',req:1,rr:1,v:v=>v!==''&&+v>=0?'':'أدخل بدل السكن، أو صفر'},{k:'comm',l:'العمولات (إن وجدت)',t:'number',rr:1},
  {k:'_w',t:'html',html:d=>gsWageBox(d)+'<p class="note">التعديل ينعكس على فاتورة الشهر الحالي. في المحاكي ينقبل مباشرة.</p>'}]}],
 sum:d=>dl([['المشترك',E(d.eid).name],['الأجر السابق',money(gsW(E(d.eid)))+' ريال'],['الأجر الجديد',money(gsSum(d))+' ريال']]),submitL:'حفظ التعديلات',
 submit:d=>{const e=E(d.eid),old=gsW(e);Object.assign(e.gs,{basic:+d.basic,hous:+d.hous,comm:+d.comm||0});const r=gsReq('تحديث الأجور',e.id,'مكتمل');log('حدّثت أجر '+e.name+' في التأمينات من '+money(old)+' إلى '+money(gsW(e)));save();
  return{t:'تم تحديث الأجر',h:gsSms(r.no)+dl([['المشترك',e.name],['الأجر الخاضع',money(gsW(e))+' ريال'],['الاشتراك الشهري',money(gsContrib(e,S.day).tot)+' ريال']]),go:'#g/wages',backL:'العودة إلى إدارة الأجور'}}})};
const GPL=['داخل موقع العمل','في الطريق من العمل أو إليه','خارج موقع العمل أثناء مهمة عمل'];
A.gsInj=pid=>{const n=S.gs.notice,fromN=!!(n&&!n.done&&(!pid||pid===n.eid));startW({title:'الإبلاغ عن إصابة عمل',svcName:'الأخطار المهنية',back:'#g/ohs',nav:'g/ohs',gk:'gs_ohs',crumbs:gsCr('#g/ohs','الأخطار المهنية','الإبلاغ عن إصابة عمل'),
 init:{type:'inj',eid:pid||(fromN?n.eid:''),d:iso(fromN?n.d:S.day),know:iso(fromN?n.know:S.day),time:'10:30',place:fromN?GPL[0]:'',loc:fromN?n.loc:'',desc:fromN?n.desc:'',ct:'',doc:false},steps:[
 {t:'نوع البلاغ',v:d=>d.eid?'':'اختر المصاب',f:[{k:'type',l:'نوع البلاغ',t:'radio',o:[{v:'inj',l:'إصابة'},{v:'dis',l:'مرض مهني',dis:1}],req:1},{k:'eid',l:'رقم الهوية أو الإقامة أو رقم المشترك',t:'select',o:()=>gsAct().map(e=>({v:e.id,l:e.id+'، '+e.name})),req:1},{k:'_h',t:'html',html:()=>'<p class="note">في الواقع تقدر تشوف هنا قائمة المستشفيات المعتمدة لدى شركة الطرف الثالث (TCS).</p>'}]},
 {t:'بيانات الإصابة',f:[{k:'d',l:'تاريخ الإصابة',t:'date',req:1,v:v=>!v||isNaN(dayOf(v))?'اختر التاريخ':dayOf(v)>S.day?'تاريخ الإصابة ما يكون بعد اليوم':''},{k:'time',l:'وقت الإصابة',t:'text',dir:'ltr',ph:'10:30',req:1,v:v=>/^([01]?\d|2[0-3]):[0-5]\d$/.test((v||'').trim())?'':'اكتب الوقت مثل 10:30'},
  {k:'know',l:'تاريخ علمك بالإصابة',t:'date',req:1,v:(v,d)=>!v||isNaN(dayOf(v))?'اختر التاريخ':dayOf(v)>S.day?'ما يكون بعد اليوم':dayOf(v)<dayOf(d.d)?'قبل تاريخ الإصابة':''},{k:'place',l:'مكان وقوع الإصابة',t:'radio',o:GPL,req:1},{k:'loc',l:'موقع العمل',t:'select',o:()=>S.locs.map(l=>({v:l.id,l:l.name})),req:1},
  {k:'desc',l:'وصف الإصابة وكيف صارت',t:'textarea',req:1,v:v=>(v||'').trim().length<15?'اكتب وصف أوضح (15 حرف أو أكثر)':''}]},
 {t:'بيانات الاتصال',f:[{k:'ct',l:'المسؤول عن التواصل',t:'select',o:()=>S.users.map(u=>({v:u.id,l:u.name+'، '+u.role})),req:1},{k:'_c',t:'html',html:()=>'<p class="note">في المحاكي نستخدم بيانات تواصل وهمية مسجلة في المنشأة.</p>'}]},
 {t:'المستندات',f:[{k:'doc',l:'أرفقت تقرير الإسعاف أو المستشفى (رفع وهمي)',t:'check',req:1}]}],
 sum:d=>{const late=S.day-dayOf(d.know)>3;return dl([['المصاب',E(d.eid).name],['تاريخ الإصابة',d.d+'، '+d.time],['تاريخ علمك',d.know],['المكان',d.place]])+(late?'<p class="erm">البلاغ متأخر أكثر من 3 أيام من علمك. إذا ما عندك عذر مقبول، ترجع عليك التأمينات بالبدل اليومي عن المدة قبل البلاغ.</p>':'<p class="okm">البلاغ داخل مهلة 3 أيام.</p>')},submitL:'تقديم الطلب',
 submit:d=>{const e=E(d.eid),late=S.day-dayOf(d.know)>3,r=gsReq('الإبلاغ عن إصابة عمل',e.id,'قيد المراجعة');S.gs.inj.unshift({no:r.no,eid:e.id,d:dayOf(d.d),know:dayOf(d.know),rep:S.day,place:d.place,loc:d.loc,desc:d.desc,st:'قيد المراجعة',late});if(n&&n.eid===e.id)n.done=true;log('بلّغت عن إصابة عمل لـ'+e.name+(late?' (متأخر)':''));save();
  return{t:'تم تقديم البلاغ',h:gsSms(r.no)+dl([['رقم البلاغ',r.no],['المصاب',e.name],['الحالة','قيد المراجعة']])+'<p class="note">في المحاكي: الحالة تنقبل بعد 5 أيام. قدّم الوقت من «تلميحات» عشان تشوفها.</p>',go:'#g/ohs',backL:'العودة إلى الأخطار المهنية'}}})};
function gsSadad(title,amt,onPay){const no=sadad();modal(`<h3>${title}</h3><div class="fld"><label>طريقة السداد</label><div class="rad"><label><input type="radio" name="gpm" checked> سداد</label><label><input type="radio" name="gpm" disabled> بطاقة مدى أو ائتمانية (غير متاحة في المحاكي)</label></div></div>${dl([['الجهة','التأمينات الاجتماعية'],['رقم الفاتورة (وهمي)',no],['المبلغ',money(amt)+' ريال']])}<p class="note">في الواقع تسدد من تطبيق بنكك عن طريق «سداد» برقم الفاتورة.</p>`,[['ادفع (محاكاة البنك)',()=>{onPay(no);save();toast('تم السداد عن طريق سداد (محاكاة)')}],['رجوع',X]])}
A.gsPay=id=>{const b=S.gs.bills.find(x=>x.id===id);if(!b||b.paid||b.inst)return;const amt=gr2(b.amt+gsFee(b));gsSadad('سداد فاتورة '+b.lbl,amt,no=>{b.fee=gsFee(b);b.paid=true;b.payDay=S.day;b.sadad=no;gsReq('سداد فاتورة '+b.lbl,null,'مكتمل');log('سددت فاتورة التأمينات لشهر '+b.lbl+' ('+money(amt)+' ريال)')})};
A.gsRcpt=id=>{const b=S.gs.bills.find(x=>x.id===id);modal(`<div class="certd"><small>نموذج تدريبي</small><h3>إيصال سداد</h3>${dl([['المنشأة',S.est.name],['الفاتورة',b.lbl],['المبلغ',money(gr2(b.amt+(b.fee||0)))+' ريال'],['رقم سداد (وهمي)',b.sadad||'-'],['تاريخ السداد',b.payDay!=null?fmt(b.payDay):'-']])}</div>`,[['طباعة',()=>{print();return false}],['إغلاق',X]])};
A.gsInst=()=>{const p=S.gs.inst;if(p&&p.st!=='مكتمل')return toast('عندك طلب تقسيط حالته: '+p.st,1);
 startW({title:'طلب تقسيط',svcName:'الخدمات المالية',back:'#g/fin',nav:'g/fin',gk:'gs_fin',crumbs:gsCr('#g/fin','الخدمات المالية','طلب تقسيط'),init:{n:'6'},steps:[
 {t:'شروط التقسيط',v:()=>gsArrears()>=6000?'':'المديونية المتأخرة أقل من 6,000 ريال، فما تقدر تطلب تقسيط',f:[{k:'_c',t:'html',html:()=>gsConds([['المديونية المتأخرة 6,000 ريال أو أكثر',gsArrears()>=6000,money(gsArrears())+' ريال'],['ما عندك خطة تقسيط قائمة',!(S.gs.inst&&S.gs.inst.st==='مقبول')]])}]},
 {t:'خطة التقسيط',f:[{k:'n',l:'عدد الأقساط (تدريبي)',t:'radio',o:['3','6','12'],req:1,rr:1},{k:'_p',t:'html',html:d=>{const a=gsArrears(),k=+d.n||6;return dl([['المبلغ',money(a)+' ريال'],['القسط الشهري',money(gr2(a/k))+' ريال'],['أول قسط','بعد قبول الطلب مباشرة']])+'<p class="note">في المحاكي: الطلب يتراجع خلال يومين، وبعد القبول توقف غرامة التأخير على الفواتير المقسطة.</p>'}}]}],
 sum:d=>dl([['المبلغ',money(gsArrears())+' ريال'],['عدد الأقساط',d.n]]),submitL:'تقديم الطلب',
 submit:d=>{const a=gsArrears(),r=gsReq('تقسيط مديونية منشأة',null,'قيد المراجعة',2,{k:'inst',n:+d.n,amt:a});S.gs.inst={no:r.no,n:+d.n,amt:a,st:'قيد المراجعة',items:[]};log('قدّمت طلب تقسيط '+money(a)+' ريال على '+d.n+' أقساط');save();
  return{t:'تم تقديم طلب التقسيط',h:gsSms(r.no)+dl([['رقم الطلب',r.no],['الحالة','قيد المراجعة']]),go:'#g/fin',backL:'العودة إلى الخدمات المالية'}}})};
A.gsInstPay=i=>{const p=S.gs.inst,x=p&&p.items.find(y=>y.i===+i);if(!x||x.paid)return;gsSadad('سداد القسط '+x.i,x.amt,no=>{x.paid=true;x.payDay=S.day;x.sadad=no;if(p.items.every(y=>y.paid)){p.st='مكتمل';S.gs.bills.forEach(b=>{if(b.inst&&!b.paid){b.paid=true;b.payDay=S.day}})}log('سددت القسط '+x.i+' من خطة التقسيط')})};
const GCT={comp:['شهادة الالتزام','تثبت إن المنشأة ملتزمة بسداد اشتراكاتها. تطلبها الجهات الحكومية قبل بعض الإجراءات.'],ohs:['شهادة السلامة والصحة المهنية','تعرض سجل إصابات العمل في المنشأة ونتائجها.']};
A.gsCert=k=>{if(k==='comp'&&gsOverdue())return modal('<h3>ما تقدر تصدر شهادة الالتزام</h3><p>عليك مبالغ متأخرة. سددها، أو اطلب تقسيطها وسدد الأقساط في وقتها، وبعدها أصدر الشهادة.</p><p class="note">في المحاكي: الشهادة ما تطلع إذا عليك مبالغ متأخرة.</p>',[['روح للخدمات المالية',()=>{location.hash='#g/fin'}],['إغلاق',X]]);
 const c={no:'GC'+(70000+(++S.gs.seq)),k,d:S.day};S.gs.certs.unshift(c);gsReq('إصدار '+GCT[k][0],null,'مكتمل');log('أصدرت '+GCT[k][0]);save();A.gsCertView(c.no)};
A.gsCertView=no=>{const c=S.gs.certs.find(x=>x.no===no);if(!c)return;const body=c.k==='comp'?dl([['المنشأة',S.est.name],['رقم المنشأة',S.gs.estNo],['المشتركين النشطين',gsAct().length],['حالة الالتزام','ملتزمة بسداد الاشتراكات حتى تاريخه'],['تاريخ الإصدار',fmt(c.d)]]):dl([['المنشأة',S.est.name],['إصابات العمل المبلّغ عنها',S.gs.inj.length],['منها المقبولة',S.gs.inj.filter(x=>x.st==='مقبولة').length],['حالات الوفاة المهنية','لا يوجد'],['تاريخ الإصدار',fmt(c.d)]]);
 modal(`<div class="certd"><small>نموذج تدريبي</small><h3>${GCT[c.k][0]}</h3><p>رقم الشهادة ${c.no}</p>${body}<p class="note">نموذج تدريبي ببيانات وهمية، وما له أي قيمة رسمية.</p></div>`,[['طباعة',()=>{print();return false}],['إغلاق',X]])};
A.gsExport=x=>{if(x==='xls')return toast('تصدير إكسل غير متاح في المحاكي. جرّب PDF',1);modal(`<div class="certd"><small>نموذج تدريبي</small><h3>قائمة المشتركين المسجلين لدى المنشأة</h3><p>${S.est.name}، رقم المنشأة ${S.gs.estNo}، بتاريخ ${fmt(S.day)}</p><div class="tw"><table class="tb"><thead><tr><th>المشترك</th><th>الهوية</th><th>الالتحاق</th><th>الأجر الخاضع</th><th>الحالة</th></tr></thead><tbody>${S.emps.filter(e=>e.gs&&e.gs.reg).map(e=>`<tr><td>${e.name}</td><td>${e.id}</td><td>${fmt(e.gs.join)}</td><td>${money(gsW(e))}</td><td>${gsSt(e)}</td></tr>`).join('')}</tbody></table></div></div>`,[['طباعة',()=>{print();return false}],['إغلاق',X]])};
A.gsXls=()=>toast('تحميل ملف إكسل غير متاح في المحاكي. عدّل الأجر من القائمة',1);
A.gsReqView=no=>{const r=S.gs.req.find(x=>x.no===no);if(!r)return;modal(`<h3>الطلب ${r.no}</h3>${dl([['الخدمة',r.svc],['المشترك',r.eid?E(r.eid).name:'-'],['تاريخ التقديم',fmt(r.d)],['الحالة',r.st]].concat(r.st==='قيد المراجعة'&&r.due!=null?[['موعد البت (في المحاكي)',fmt(r.due)]]:[]))}`,[['إغلاق',X]])};
A.gsEst=x=>{if(x!=='main')return toast('المحاكي فيه منشأة وحدة للتدريب. اختر '+S.est.name,1);location.hash='#g/home'};
const gsHead=(t,desc,act,key)=>crumbs([['#g/home','الرئيسية'],[null,t]])+`<div class="ph"><div><h1>${t}</h1><p class="sub">${desc}</p></div>${act?`<div class="pa">${act}</div>`:''}</div>`+aboutBox(key);
const GSV=[['g/subs','قائمة المشتركين','تسجيل مشترك، واستبعاده، وتصدير القائمة','users'],['g/wages','إدارة الأجور','تحديث أجور المشتركين','wallet'],['g/ohs','الأخطار المهنية','الإبلاغ عن إصابة عمل','alert'],['g/fin','الخدمات المالية','الفاتورة والسداد والتقسيط','card'],['g/certs','الشهادات','شهادة الالتزام، وشهادة السلامة والصحة المهنية','cert'],['g/req','متابعة الطلبات','حالة الطلبات اللي قدمتها','search']];
const GV={};
GV.home=()=>{const L=gsAlerts(),act=gsAct(),mo=gr2(act.reduce((t,e)=>t+gsContrib(e,S.day).tot,0)),un=S.emps.filter(e=>e.gs&&!e.gs.reg&&!e.left).length,due=gsDue();
 return `<div class="ph"><div><h1>الرئيسية</h1><p class="sub">${S.est.name}. <a href="#g/est">تغيير المنشأة</a></p></div></div>
 <div class="tiles">${tile('المشتركين النشطين',act.length)}${tile('غير مسجلين',un,'من موظفي المنشأة',un?'warn':'')}${tile('الاشتراكات الشهرية',money(mo),'ريال، تقديرية')}${tile('المستحق للسداد',money(due),'ريال',gsOverdue()?'bad':due?'warn':'')}</div>
 <h2 class="sh">تحتاج إجراء</h2>${L.length?`<ul class="al">${L.map(a=>`<li class="${a[0]}"><a href="${a[2]}">${esc(a[1])}</a></li>`).join('')}</ul>`:'<p class="empty">ما فيه شي معلّق.</p>'}
 <h2 class="sh">الخدمات</h2><div class="svs">${GSV.map(s=>`<a class="sv" href="#${s[0]}"><span class="si">${ic(s[3])}</span><span><b>${s[1]}</b><small>${s[2]}</small></span></a>`).join('')}</div>`};
GV.subs=()=>gsHead('قائمة المشتركين','المشتركين النشطين وغير النشطين، وتسجيل مشترك واستبعاده.',`<button class="pri" data-a="gsAdd">تسجيل مشترك</button><button data-a="gsExport" data-x="pdf">تصدير PDF</button><button data-a="gsExport" data-x="xls">تصدير إكسل</button>`,'gs_subs')+
 `<div class="tw"><table class="tb"><thead><tr><th>المشترك</th><th>الهوية</th><th>الالتحاق</th><th>الأجر الخاضع</th><th>الحالة</th><th>الإجراءات</th></tr></thead><tbody>${S.emps.filter(e=>e.gs&&!(e.left&&!e.gs.reg)).map(e=>{const L=!e.gs.reg?[['gsAdd',e.id,'تسجيل مشترك']]:e.gs.excl?[]:[['gsTerm',e.id,'استبعاد'],['gsWage',e.id,'تعديل الأجر']];
 return `<tr><td><b>${e.name}</b><small>${e.saudi?'سعودي':'غير سعودي، '+e.nat}${gsEnded(e)?'، عقده منتهي في قوى':''}</small></td><td><span dir="ltr">${gsId(e)}</span></td><td>${e.gs.reg?fmt(e.gs.join):'<small>بدأ العمل '+fmt(e.gs.join)+'</small>'}</td><td>${e.gs.reg?money(gsW(e)):'-'}</td><td>${chip(gsSt(e))}${e.gs.excl?'<small>من '+fmt(e.gs.excl.d)+'</small>':''}</td><td>${L.length?menu('gs'+e.id,L):''}</td></tr>`}).join('')}</tbody></table></div>`;
GV.wages=()=>gsHead('إدارة الأجور','حدّث أجور المشتركين. التحديث يأثر على الاشتراكات الشهرية.',`<button data-a="gsXls">تحميل ملف إكسل</button>`,'gs_wages')+
 `<div class="tw"><table class="tb"><thead><tr><th>المشترك</th><th>الأساسي</th><th>السكن</th><th>العمولات</th><th>الخاضع</th><th>في عقد قوى</th><th>الإجراءات</th></tr></thead><tbody>${gsAct().map(e=>`<tr><td><b>${e.name}</b></td><td>${money(e.gs.basic)}</td><td>${money(e.gs.hous)}</td><td>${money(e.gs.comm)}</td><td>${money(gsW(e))}</td><td>${money((+e.basic||0)+(+e.hous||0))}${gsMis(e)?' <span class="chip r">ما يطابق</span>':''}</td><td>${menu('gw'+e.id,[['gsWage',e.id,'تعديل الأجر']])}</td></tr>`).join('')}</tbody></table></div>`;
GV.ohs=()=>{const n=S.gs.notice;return gsHead('الأخطار المهنية','الإبلاغ عن إصابات العمل ومتابعتها.',`<button class="pri" data-a="gsInj">الإبلاغ عن أخطار مهنية</button>`,'gs_ohs')+
 (n&&!n.done?`<section class="card"><h3>بلاغ داخلي من موظف</h3><p>${E(n.eid).name} بلّغك يوم ${fmt(n.know)}: ${esc(n.desc)}.</p><p class="${S.day>n.know+3?'erm':'note'}">لازم تبلّغ التأمينات خلال 3 أيام من علمك، يعني قبل ${fmt(n.know+3)}.</p><button class="pri" data-a="gsInj" data-x="${n.eid}">بلّغ الآن</button></section>`:'')+
 (S.gs.inj.length?`<div class="tw"><table class="tb"><thead><tr><th>البلاغ</th><th>المصاب</th><th>تاريخ الإصابة</th><th>تاريخ البلاغ</th><th>الحالة</th></tr></thead><tbody>${S.gs.inj.map(x=>`<tr><td>${x.no}</td><td>${E(x.eid).name}</td><td>${fmt(x.d)}</td><td>${fmt(x.rep)}${x.late?' <span class="chip r">متأخر</span>':''}</td><td>${chip(x.st)}</td></tr>`).join('')}</tbody></table></div>`:'<p class="empty">ما فيه بلاغات إصابة.</p>')};
GV.fin=()=>{const cur=S.gs.bills.find(b=>!b.paid&&!b.inst)||S.gs.bills[0],p=S.gs.inst,arr=gsArrears();
 return gsHead('الخدمات المالية','لوحة معلومات الفاتورة، وإيصالات السداد، وسجل الفواتير، وطلب التقسيط.',`<button data-a="gsInst">طلب تقسيط</button>`,'gs_fin')+
 (cur?`<section class="card"><h3>الفاتورة: ${cur.lbl}</h3>${dl([['اشتراكات السعوديين',money(cur.sa)+' ريال'],['اشتراكات غير السعوديين',money(cur.nsa)+' ريال'],['منها حصة الموظفين (تنخصم من رواتبهم)',money(cur.emp)+' ريال'],['غرامة التأخير',money(gsFee(cur))+' ريال'],['الإجمالي',money(gr2(cur.amt+gsFee(cur)))+' ريال'],['آخر موعد للسداد',fmt(cur.due)],['الحالة',gsBillSt(cur)]])}${!cur.paid&&!cur.inst?`<button class="pri" data-a="gsPay" data-x="${cur.id}">سداد</button>`:''}</section>`:'')+
 `<h2 class="sh">سجل الفواتير</h2><div class="tw"><table class="tb"><thead><tr><th>الشهر</th><th>المبلغ</th><th>الغرامة</th><th>آخر موعد</th><th>الحالة</th><th>الإجراءات</th></tr></thead><tbody>${S.gs.bills.map(b=>`<tr><td>${b.lbl}</td><td>${money(b.amt)}</td><td>${money(gsFee(b))}</td><td>${fmt(b.due)}</td><td>${chip(gsBillSt(b))}</td><td>${!b.paid&&!b.inst?`<button class="lnk" data-a="gsPay" data-x="${b.id}">سداد</button>`:b.paid?`<button class="lnk" data-a="gsRcpt" data-x="${b.id}">الإيصال</button>`:''}</td></tr>`).join('')}</tbody></table></div>`+
 (p?`<h2 class="sh">خطة التقسيط</h2><p>${chip(p.st)} ${p.n} أقساط، طلب رقم ${p.no}</p>${p.st==='مقبول'?`<div class="tw"><table class="tb"><thead><tr><th>القسط</th><th>المبلغ</th><th>يستحق</th><th>الحالة</th><th>الإجراءات</th></tr></thead><tbody>${p.items.map(x=>`<tr><td>${x.i}</td><td>${money(x.amt)}</td><td>${fmt(x.due)}</td><td>${chip(x.paid?'مسددة':S.day>x.due?'متأخرة':'مستحقة')}</td><td>${x.paid?'':`<button class="lnk" data-a="gsInstPay" data-x="${x.i}">سداد</button>`}</td></tr>`).join('')}</tbody></table></div>`:''}`:arr>=6000?`<p class="note">عليك متأخرات ${money(arr)} ريال، وتقدر تطلب تقسيطها لأنها 6,000 ريال أو أكثر.</p>`:'')};
GV.certs=()=>gsHead('الشهادات','اختر نوع الشهادة المطلوبة وأصدرها.','','gs_certs')+`<div class="svs">${Object.keys(GCT).map(k=>`<div class="sv"><span class="si">${ic('cert')}</span><span><b>${GCT[k][0]}</b><small>${GCT[k][1]}</small><button class="pri" data-a="gsCert" data-x="${k}">إصدار الشهادة</button></span></div>`).join('')}</div>`+
 (S.gs.certs.length?`<h2 class="sh">الشهادات الصادرة</h2><div class="tw"><table class="tb"><thead><tr><th>الشهادة</th><th>الرقم</th><th>الإصدار</th><th>الإجراءات</th></tr></thead><tbody>${S.gs.certs.map(c=>`<tr><td>${GCT[c.k][0]}</td><td>${c.no}</td><td>${fmt(c.d)}</td><td><button class="lnk" data-a="gsCertView" data-x="${c.no}">عرض</button></td></tr>`).join('')}</tbody></table></div>`:'');
GV.req=()=>gsHead('متابعة الطلبات','الطلبات اللي قدمتها وحالتها. اضغط رقم الطلب عشان تشوف التفاصيل.','','gs_req')+(S.gs.req.length?`<div class="tw"><table class="tb"><thead><tr><th>رقم الطلب</th><th>الخدمة</th><th>التاريخ</th><th>الحالة</th></tr></thead><tbody>${S.gs.req.map(r=>`<tr><td><button class="lnk" data-a="gsReqView" data-x="${r.no}">${r.no}</button></td><td>${r.svc}${r.eid?'<small>'+E(r.eid).name+'</small>':''}</td><td>${fmt(r.d)}</td><td>${chip(r.st)}</td></tr>`).join('')}</tbody></table></div>`:'<p class="empty">ما قدمت أي طلب للحين.</p>');
function vGsEst(){return `<div class="gate"><div class="gcard"><span class="logo big">ت</span><h1>اختيار المنشأة</h1><p class="sub">اختر المنشأة اللي بتشتغل عليها. هذي الخطوة الثانية في كل خدمات الأعمال.</p><div class="gopts"><button data-a="gsEst" data-x="main"><b>${S.est.name}</b><small>رقم المنشأة في التأمينات ${S.gs.estNo} (وهمي)</small></button><button data-a="gsEst" data-x="sis"><b>${SIS.name}</b><small>منشأة مرتبطة، للعرض في المحاكي</small></button></div><button class="lnk" data-a="logout">خروج</button></div></div>`}
const GNAV=[['g/home','الرئيسية','home'],['g/subs','المشتركين','users'],['g/wages','الأجور','wallet'],['g/ohs','الأخطار المهنية','alert'],['g/fin','الخدمات المالية','card'],['g/certs','الشهادات','cert'],['g/req','متابعة الطلبات','search']];
const TAPE_GS='<div class="tape">بيئة تدريب ببيانات وهمية. غير تابعة للتأمينات الاجتماعية ولا لأي جهة حكومية، ولا تدخل فيها أي بيانات حقيقية.</div>';
function gsShell(v){const [r,x]=route().split('/'),nk=r==='wizard'?(W&&W.cfg.nav||'g/home'):'g/'+(x||'home'),u=me(),cnt=gsAlerts().length;
 return `<header class="top"><button class="mb" data-a="nav" aria-label="القائمة">${ic('menu')}</button><a class="brand" href="#g/home"><span class="logo">ت</span><span><b>محاكاة التأمينات الاجتماعية</b><small>خدمات الأعمال للمنشآت، بيئة تدريب</small></span></a>
 <div class="tr"><span class="estc"><span class="si" style="width:28px;height:28px">${ic('building')}</span><span><b>${S.est.name}</b><small>رقم المنشأة ${S.gs.estNo}</small></span></span><a class="bell" href="#g/home" aria-label="التنبيهات">${ic('bell')}${cnt?`<i>${cnt}</i>`:''}</a><span class="who"><span class="av">${esc(u.name.replace(/[()]/g,'').trim().slice(0,1))}</span><span class="wn"><b>${esc(u.name)}</b><small>مشرف المنشأة</small></span></span><button class="out" data-a="logout">خروج</button></div></header>${TAPE_GS}
 <div class="lay"><nav class="side${NAVOPEN?' open':''}" aria-label="قائمة التأمينات">${GNAV.map(n=>`<a href="#${n[0]}" class="${nk===n[0]?'on':''}">${ic(n[2])}<span>${n[1]}</span></a>`).join('')}</nav>${NAVOPEN?'<div class="scrim" data-a="nav"></div>':''}
 <main id="mn">${v}<p class="foot">محاكاة تعليمية ببيانات وهمية. غير تابعة للمؤسسة العامة للتأمينات الاجتماعية أو أي جهة حكومية. الأرقام المكتوب عندها «تدريبي» مو رسمية.</p></main></div>
 <button class="trb" data-a="tr" aria-expanded="${TROPEN}">تلميحات</button>${vTrain()}`}
const _rG=render;render=function(){const app=$('#app'),gs=!!(S.auth&&S.auth.acct==='gs');if(app)app.className=gs||(!S.auth&&NF&&NF.acct==='gs')?'gs':'';
 if(!gs)return _rG();const [r,x]=route().split('/');
 if(r==='wizard'&&W){app.innerHTML=gsShell(vWizard());return}
 if(r!=='g'){location.replace('#g/home');return}
 if(x==='est'){app.innerHTML=vGsEst();return}
 app.innerHTML=gsShell((GV[x]||GV.home)())};
const _vnG=vNafath;vNafath=function(){if(!NF||NF.acct!=='gs')return _vnG();NF.acct='biz';let h;try{h=_vnG()}finally{NF.acct='gs'}return h.replace(/محاكاة قوى أعمال/g,'محاكاة التأمينات الاجتماعية').replace(/قوى أعمال/g,'التأمينات الاجتماعية (أعمال)')};
const _lgG=login;login=function(acct,uid){if(acct!=='gs')return _lgG(acct,uid);S.auth={acct,uid};NF=null;track();save();location.hash='#g/est'};
const _gtG=A.goTask;A.goTask=i=>{const t=TASKS[+i];if(!t||!t.go.startsWith('#g/'))return _gtG(i);TROPEN=false;W=null;if(!S.auth||S.auth.acct!=='gs')S.auth={acct:'gs',uid:'1000000902'};save();if(location.hash===t.go)render();else location.hash=t.go};
const _gfG=guideFor;guideFor=function(){const [r,x]=route().split('/');if(r!=='g')return _gfG();const g=GUIDE['gs_'+(x||'home')];return g?`<section><h4>خطوات الشرح لهذي الصفحة</h4>${g.map(fl=>`<div class="flow"><b>${fl.t}</b><ol>${fl.s.map(s=>`<li>${s}</li>`).join('')}</ol></div>`).join('')}</section>`:''};
const _advG=advance;advance=function(n){_advG(n);if(!S.gs)return;gsEnsureBills(S);
 S.gs.req.forEach(r=>{if(r.st==='قيد المراجعة'&&r.due!=null&&S.day>=r.due){r.st='مقبول';gsApply(r)}});
 S.gs.inj.forEach(x=>{if(x.st==='قيد المراجعة'&&S.day-x.rep>=5){x.st='مقبولة';const r=S.gs.req.find(q=>q.no===x.no);if(r)r.st='مقبول';log('بلاغ إصابة '+E(x.eid).name+': انقبلت الحالة')}});track()};
TASKS.push({t:'تأكد إن سلمان علي الغامدي مسجّل في التأمينات',h:'يتسجّل آلياً بعد توثيق عقده في قوى. لو ما انعكس، سجّله يدوياً: المشتركين ← تسجيل مشترك ← سعودي.',go:'#g/subs',ok:()=>!!E('1000000203').gs.reg},
 {t:'تأكد إن ليو يانغ (غير سعودي) مسجّل في التأمينات',h:'يتسجّل آلياً بعد توثيق عقده في قوى. لو ما انعكس، سجّله يدوياً برقم حدوده: تسجيل مشترك ← غير سعودي.',go:'#g/subs',ok:()=>!!E('2000000111').gs.reg},
 {t:'تأكد إن جوزيف سانتوس انستبعد من التأمينات',h:'استقال وآخر يوم عمله 07/12. أنهِ علاقته التعاقدية في قوى، والاستبعاد يتم هنا آلياً. لو ما انعكس، استبعده يدوياً: المشتركين ← الإجراءات ← استبعاد.',go:'#g/subs',ok:()=>!!E('2000000106').gs.excl||S.gs.req.some(r=>r.apply&&r.apply.eid==='2000000106')},
 {t:'حدّث أجر نورة الشهري ليطابق عقدها في قوى',h:'الأجور ← تعديل الأجر: الأساسي 9,000 والسكن 2,250. (أي تعديل للعقد في قوى بعد التوثيق يحدّث الأجر هنا آلياً.)',go:'#g/wages',ok:()=>{const g=E('1000000202').gs;return +g.basic===9000&&+g.hous===2250}},
 {t:'بلّغ عن إصابة ساجد خان خلال 3 أيام',h:'الأخطار المهنية ← الإبلاغ عن أخطار مهنية ← إصابة.',go:'#g/ohs',ok:()=>S.gs.inj.some(x=>x.eid==='2000000108')},
 {t:'سدّد فاتورة نوفمبر، وبعدها أصدر شهادة الالتزام',h:'الخدمات المالية ← سداد، وبعدها الشهادات ← شهادة الالتزام.',go:'#g/fin',ok:()=>S.gs.bills.some(b=>b.key==='2026-11'&&b.paid)&&S.gs.certs.some(c=>c.k==='comp')});
const _stG=selftest2;selftest2=function(o,T){_stG(o,T);
 S=mig(seed());S.auth=null;NF={acct:'gs',uid:null,stage:'pick'};T('gsNafath',vNafath);NF.uid='1000000902';A.nfGo();T('gsNafathNum',vNafath);o.gsNum=NF.stage;
 S.auth={acct:'gs',uid:'1000000902'};T('gsEst',vGsEst);Object.keys(GV).forEach(k=>T('gs.'+k,GV[k]));T('gsShell',()=>gsShell('<p>x</p>'));o.gsBills=S.gs.bills.map(b=>b.key+':'+b.amt+':'+b.paid).join('|');
 W=null;A.gsAdd();W.data.cat='sa';A.wNext();W.data.eid='1000000203';A.wNext();o.gsJoin=W.data.join;A.wNext();A.wNext();A.wSubmit();o.gsAdd=E('1000000203').gs.reg+':'+E('1000000203').gs.sys+':'+gsContrib(E('1000000203'),S.day).tot;
 W=null;A.gsAdd('2000000111');A.wNext();A.wNext();A.wNext();A.wNext();A.wSubmit();o.gsAddN=E('2000000111').gs.reg;
 W=null;A.gsTerm('2000000106');A.wNext();A.wNext();A.wSubmit();o.gsTerm=JSON.stringify(E('2000000106').gs.excl);
 W=null;A.gsWage('1000000202');A.wNext();Object.assign(W.data,{basic:'9000',hous:'2250'});A.wNext();A.wSubmit();o.gsWage=gsW(E('1000000202'));
 W=null;A.gsInj();A.wNext();A.wNext();W.data.ct='1000000902';A.wNext();W.data.doc=true;A.wNext();A.wSubmit();o.gsInj=S.gs.inj.length+':'+S.gs.inj[0].late;
 A.gsCert('ohs');closeModal();const nov=S.gs.bills.find(b=>b.key==='2026-11');A.gsPay(nov.id);MB[0][1]();closeModal();o.gsPaid=nov.paid+':'+nov.fee;A.gsCert('comp');closeModal();o.gsCerts=S.gs.certs.map(c=>c.k).join(',');
 o.gsTasks=TASKS.filter(t=>t.go.startsWith('#g/')).map(t=>t.ok()?1:0).join('');
 advance(40);o.gsDec=S.gs.bills.map(b=>b.key+':'+gsBillSt(b)+':'+gsFee(b)).join('|');o.gsArr=gsArrears();A.gsCert('comp');o.gsCompBlocked=S.gs.certs.filter(c=>c.k==='comp').length;closeModal();
 W=null;A.gsInst();A.wNext();A.wNext();A.wSubmit();o.gsInstReq=S.gs.inst.st;advance(2);o.gsInst=S.gs.inst.st+':'+S.gs.inst.items.length+':'+gsArrears();A.gsInstPay(1);MB[0][1]();closeModal();o.gsInstPaid=S.gs.inst.items[0].paid;o.gsInjSt=S.gs.inj[0].st;
 T('gs.fin2',GV.fin);T('gs.req2',GV.req);T('gs.home2',GV.home);T('gs.certs2',GV.certs);T('gsTrain',vTrain);A.gsReqView(S.gs.req[0].no);closeModal();S.auth={acct:'biz',uid:'1000000902'}};

// Mudad (مُدد) simulator: wage-protection compliance + payroll system. Standalone page: loads after q7's body (build_md.py).
document.head.insertAdjacentHTML('beforeend','<style>#app.mdd .side a.on{box-shadow:inset -3px 0 0 #7fd1c3}.side .sep{color:#e7ddd5;opacity:.75;font-size:12px;padding:12px 16px 4px}.sms{background:#f4f6f8;border:1px solid #d9dee3;border-radius:12px;padding:10px 12px;margin:10px 0}.sv .pri{margin-top:8px}</style>');
Object.assign(CH,{'مرفوع':'g','متأخر':'r','مبرر مسبقاً':'n','تم التحويل':'g'});
const MMN=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
const mdM=d=>{const x=dd(d);return{y:x.getUTCFullYear(),m:x.getUTCMonth()}};
const mdDay=(y,m,n)=>Math.round((Date.UTC(y,m,n)-START)/DAY);
const mdKey=(y,m)=>y+'-'+String(m+1).padStart(2,'0');
const mdYM=k=>k.split('-').map(Number);
const mdLbl=k=>{const [y,m]=mdYM(k);return MMN[m-1]+' '+y};
const mdDue=k=>{const [y,m]=mdYM(k);return mdDay(y,m,1)};
const mdEnd=k=>mdDue(k)+30;
const mdMs=k=>{const [y,m]=mdYM(k);return mdDay(y,m-1,1)};
const mdMe=k=>{const [y,m]=mdYM(k);return mdDay(y,m,0)};
const mr2=n=>Math.round(n*100)/100;
const MD_BANKS=['الراجحي','الأهلي','الإنماء','الرياض','البلاد','العربي الوطني'];
const MD0={'2000000107':{bank:null,iq:false},'2000000109':{bank:null},'2000000111':{join:-22}};
function mdInit(e,i){if(e.md)return;const o=MD0[e.id]||{};e.md={bank:o.bank===null?null:MD_BANKS[i%6],last4:String(1000+(i*397)%9000),wallet:false,iq:o.iq!==false,join:o.join!=null?o.join:-(300+i*61)}}
const mdGw=e=>e.gs&&e.gs.reg&&!e.gs.excl?(+e.gs.basic||0)+(+e.gs.hous||0):(+e.basic||0)+(+e.hous||0);
const mdGross=e=>(+e.basic||0)+(+e.hous||0)+(+e.trans||0);
const mdPm=e=>e.md.bank?'حساب '+e.md.bank+' •••• '+e.md.last4:e.md.wallet?'محفظة إلكترونية':null;
const mdPayable=()=>S.emps.filter(e=>e.md&&!e.left);
const mdExp=k=>S.emps.filter(e=>e.md&&e.gosi&&!e.left&&e.md.join<=mdMe(k));
const MDK={unpaid:'عدم صرف الأجر',less:'أجر أقل من المسجل في التأمينات',late:'تأخر رفع ملف الأجور'};
const MDJ=['موظف جديد','إنهاء العمل','إجازة بدون أجر','غياب عن العمل','خصم نظامي (سلفة أو جزاء)','الأجر انصرف مع شهر لاحق','سبب آخر'];
const MD_ERR=[['السطر 4','رقم الهوية غير صحيح (9 أرقام بدل 10)'],['السطر 9','تاريخ صرف الأجر خارج شهر الأجور المختار'],['السطر 12','الأجر الأساسي فاضي'],['الملف كامل','الصيغة ما تطابق قالب الملف المعالج من البنك']];
function mdCur(){const t=mdM(S.day);return t.m===0?mdKey(t.y-1,11):mdKey(t.y,t.m-1)}
function mdMonths(){const out=[],c=mdYM(mdCur());let y=2026,m=10;while(y<c[0]||(y===c[0]&&m<=c[1]-1)){out.push(mdKey(y,m));if(++m>11){m=0;y++}}return out}
function mdCheck(v,why){const e=E(v.eid);if(why==='موظف جديد')return e.md.join>=mdMs(v.key);if(why==='إنهاء العمل')return !!(e.left||(e.c&&e.c.st==='منتهي'));return null}
const mdRes=v=>!!v.just&&(v.just.st==='مقبول'||v.just.st==='مبرر مسبقاً');
function mdPct(k){const r=S.md.wps[k];if(!r)return null;if(r.late)return 0;const n=S.md.viol.filter(v=>v.key===k&&v.kind!=='late'&&!mdRes(v)).length;return r.exp?Math.round((r.exp-n)/r.exp*1000)/10:100}
const mdViolOpen=()=>S.md.viol.filter(v=>v.kind!=='late'&&(!v.just||v.just.st==='مرفوض')).length;
function mdProcess(k,paid,src,pj){const ex=mdExp(k),rec={key:k,up:true,day:S.day,src,exp:ex.length};
 ex.forEach(e=>{const p=paid[e.id]!=null?paid[e.id]:0,gw=mdGw(e),kind=p<=0?'unpaid':p<gw?'less':null;if(!kind)return;const v={id:'V'+(++S.md.seq),key:k,eid:e.id,kind,exp:gw,paid:p,just:null};
  if(pj&&pj[e.id]){const r=mdCheck(v,pj[e.id]);v.just={why:pj[e.id],st:r===null?'مبرر مسبقاً':r?'مقبول':'مرفوض',d:S.day,pre:true}}S.md.viol.push(v)});
 S.md.wps[k]=rec;return rec}
function mdBankFile(k){const P={};mdExp(k).forEach(e=>{P[e.id]=mdGross(e)});if(k==='2026-11'){P['2000000107']=0;P['2000000110']=8000;P['2000000111']=0}return P}
function mdTransfer(p){p.st='تم التحويل';p.done=S.day;if(!S.md.wps[p.key]){const P={};p.rows.forEach(r=>P[r.eid]=r.net);mdProcess(p.key,P,'payroll',p.pj)}log('تحولت رواتب '+mdLbl(p.key)+' (محاكاة البنك)')}
function mdPrMonths(){const t=mdM(S.day),out=[];[[t.y,t.m-1],[t.y,t.m]].forEach(([y,m])=>{if(m<0){m=11;y--}const k=mdKey(y,m);if(!S.md.prs.some(p=>p.key===k))out.push(k)});return out}
function mdConds(rows){return '<ul class="conds">'+rows.map(r=>`<li class="${r[1]?'ok':'no'}"><span class="ci">${r[1]?'✓':'✗'}</span><span><b>${r[0]}</b></span></li>`).join('')+'</ul>'}
const _migM=mig;mig=function(s){_migM(s);s.emps.forEach((e,i)=>mdInit(e,i));
 if(!s.md)s.md={hist:[['2026-06',100],['2026-07',100],['2026-08',92.9],['2026-09',100],['2026-10',100]].map(x=>({key:x[0],pct:x[1]})),wps:{},viol:[],prs:[],other:[],roles:[{uid:'1000000901',role:'المالك'},{uid:'1000000902',role:'مفوض حماية الأجور'}],seq:0};return s};
function mdAlerts(){const L=[];mdMonths().forEach(k=>{const r=S.md.wps[k];if(!r&&S.day<=mdEnd(k))L.push([mdEnd(k)-S.day<=7?'red':'amber','ملف حماية الأجور لشهر '+mdLbl(k)+' ما انرفع: باقي '+(mdEnd(k)-S.day)+' يوم (آخر موعد '+fmt(mdEnd(k))+')','#d/up']);if(r&&r.late)L.push(['red','فات موعد رفع ملف '+mdLbl(k)+'، ونسبة التزامه صفر','#d/comp'])});
 const o=mdViolOpen();if(o)L.push(['amber',o+' مخالفة تحتاج تبرير','#d/viol']);
 S.md.viol.filter(v=>v.just&&v.just.st==='بانتظار رد الموظف').forEach(v=>L.push(['amber','تبرير '+E(v.eid).name+' بانتظار رد العامل (لين '+fmt(v.just.due)+')','#d/viol']));
 const nw=mdPayable().filter(e=>!mdPm(e));if(nw.length)L.push(['amber',nw.length+' موظف ما عندهم حساب بنكي ولا محفظة إلكترونية','#d/emps']);
 const k=mdCur(),p=mdPct(k);if(p!=null&&p<80)L.push(['red','نسبة التزام '+mdLbl(k)+' '+p+'%، أقل من المطلوبة (80% تدريبي)','#d/comp']);return L}
Object.assign(FACTS,{md_up:['الخطوات هنا من الأسئلة الشائعة في موقع مُدد، ومن دليل خدمة «رفع ملف حماية الأجور» في وزارة الموارد البشرية.','ملف حماية الأجور يترفع على مُدد بس، والتسجيل والرفع مجاني.','تاريخ استحقاق الأجر أول يوم من كل شهر ميلادي، وتقدر ترفع الملف خلال 30 يوم بس من تاريخ الاستحقاق.','يرفع الملف المالك أو مفوض حماية الأجور، أو اللي يتفوض من المنصة.','الملف الشهري يتعالج لحظياً على مرحلتين: صيغة الملف وقراءة بياناته، وبعدها مطابقته مع أنظمة البرنامج. وإذا فيه أخطاء يطلع لك «تقرير الخطأ».','المنشأة اللي لها فروع ترفع من المنشأة الرئيسية، وتقدر ترفع لين 5 ملفات في العملية الوحدة.','التسويات: مبالغ غير الأجر الشهري، مثل أجور متأخرة أكثر من 90 يوم، أو عمل إضافي، أو بدل سكن مقدم.'],
 md_viol:['تحسّن نسبة الالتزام برفع الملف وتبرير المخالفات.','حسب نوع المخالفة، يوصل تبريرك للعامل يقبله أو يرفضه.','تبرير «موظف جديد» أو «إنهاء العمل» ما يوصل للعامل، النظام يتحقق منه من بيانات التأمينات ويقبله أو يرفضه.','إذا العامل ما رد على التبرير خلال 3 أيام من إشعاره، النظام يعالجه تلقائياً.','العامل اللي عليه تبريرات معلقة لازم يسجّل في مُدد عشان يقبلها أو يرفضها.'],
 md_comp:['نسبة التزام الشهر الحالي في «المؤشرات»، والأشهر الستة السابقة في «معلومات الالتزام».','توصلك رسالة على البريد إذا النسبة أقل من المطلوبة، أو إذا استحق الأجر وما رفعت الملف.','استمرار عدم الالتزام يوقف خدمات في وزارة الموارد البشرية، مثل رصيد التأسيس أو التوسع، وإصدار التأشيرات، ونقل العمالة بين العقود، وإصدار شهادة السعودة.','الالتزام بحماية الأجور شرط في خدمات قوى، منها نقل خدمات عامل من منشأة ثانية.','إذا ما انصرف راتب العامل 3 أشهر ورا بعض، يحق له ينقل خدماته بدون موافقة صاحب العمل.'],
 md_pay:['نظام إدارة الرواتب يجيب بيانات المنشأة والموظفين من التأمينات، ويرفع ملف حماية الأجور تلقائياً بعد ما تكتمل التحويلات.','تقدر تضيف استحقاقات واستقطاعات قبل التحويل، وتدفع الرواتب أكثر من مرة في نفس الشهر.','«الكشف الاستباقي» ينبهك على مخالفات حماية الأجور قبل التحويل، و«التبرير الاستباقي» تبرر فيه التغيير قبل ما يتسجل كمخالفة.','البنوك المرتبطة: الرياض، والعربي الوطني، والإنماء، والراجحي، والأهلي، والبلاد، وSTC Bank، وurpay، وneoleap.','التقارير: سجل الرواتب، وكشف الراتب، وتقرير التباين، وتقرير المتغيرات.'],
 md_emps:['الموظف اللي ما عنده حساب بنكي تصدر له محفظة إلكترونية من النظام، بشرط إن هويته أو إقامته سارية.','تقدر تضيف موظفين مو مسجلين في التأمينات، مثل العاملين بدوام جزئي.','فتح الحساب مجاني بالباقة الأساسية. والباقة الممتازة اشتراكها السنوي من 460 إلى 920 ريال حسب عدد الموظفين.','تقدر تحمّل البيانات Excel أو PDF.'],
 md_other:['المدفوعات الأخرى تصرف فيها مستحقات غير الراتب الشهري: مكافأة أداء، وبدل انتداب، وعمل إضافي، وعمولات، ومستحقات ترقية، ونهاية خدمة، وتعويضات.'],
 md_roles:['تعبي رقم الهوية والبريد الإلكتروني والفرع والدور الوظيفي، والموظف لازم يكون على نفس المنشأة.','مفوض الرواتب لازم يكون مفوض على الحساب البنكي للمنشأة. وصاحب العمل يقدر يفعّل حساب مفوض الرواتب وحساب مدقق الرواتب.']});
Object.assign(GUIDE,{md_home:[{t:'أي خدمة',s:['سجّل الدخول على مُدد','اختر المنشأة من قائمة المنشآت التابعة لهويتك','اختر الخدمة من الشريط الجانبي']}],
 md_up:[{t:'رفع ملف حماية الأجور',s:['سجّل الدخول على مُدد واختر المنشأة','من الشريط الجانبي اضغط «رفع الملفات»، وبعدها «رفع ملف جديد»','اختر شهر الأجور ونوع الأجر','اضغط «اختيار ملف» وحمّل ملف الأجور والتسويات','راجع «تقرير الخطأ» إذا طلع']}],
 md_viol:[{t:'تبرير مخالفة',s:['من الشريط الجانبي اضغط «المخالفات»','اختر المخالفة واضغط «تبرير»','اختر سبب التبرير وأرسله','تابع رد العامل، أو تحقق النظام من التأمينات']}],
 md_comp:[{t:'نسبة الالتزام',s:['«المؤشرات»: نسبة الشهر الحالي','«معلومات الالتزام»: الأشهر الستة السابقة']}],
 md_pay:[{t:'تحويل الرواتب',s:['ادخل حسابك وروح لنظام إدارة الرواتب','اختر المنشأة','إدارة الرواتب ← الرواتب الشهرية','حدّد الموظفين','حدّد تاريخ التحويل','أكّد']}],
 md_roles:[{t:'تعيين موظف',s:['من الشريط الجانبي: إدارة الأدوار الوظيفية ← الأدوار الوظيفية','اضغط «تعيين موظف لفرع المنشأة»','عبّي رقم الهوية والبريد الإلكتروني والفرع والدور الوظيفي','تقدر تعيّنه لأكثر من فرع، أو تعدّل وتحذف']}]});
const mdCr=(back,name,title)=>[['#d/home','المؤشرات'],[back,name],[null,title]];
A.mdUp=()=>{const ms=mdMonths().filter(k=>!S.md.wps[k]&&S.day<=mdEnd(k));if(!ms.length)return toast('ما فيه شهر مستحق الرفع الحين: كل الأشهر مرفوعة أو انتهت مهلتها',1);
 startW({title:'رفع ملف جديد',svcName:'رفع الملفات',back:'#d/up',nav:'d/up',gk:'md_up',crumbs:mdCr('#d/up','رفع الملفات','رفع ملف جديد'),init:{key:ms[0],typ:'m',file:''},steps:[
 {t:'بيانات الملف',f:[{k:'key',l:'شهر الأجور',t:'select',o:()=>ms.map(k=>({v:k,l:mdLbl(k)+' (آخر موعد '+fmt(mdEnd(k))+')'})),req:1},{k:'typ',l:'نوع الأجر',t:'radio',o:[{v:'m',l:'شهري'},{v:'w',l:'أسبوعي',dis:1}],req:1},
  {k:'file',l:'اختيار ملف (وهمي)',t:'radio',o:[{v:'ok',l:'ملف الأجور المعالج من البنك (CSV)'},{v:'bad',l:'ملف من شيت داخلي (CSV)'}],req:1},{k:'_n',t:'html',html:()=>'<p class="note">في الواقع تضغط «اختيار ملف» وتحمّل ملف الأجور والتسويات من جهازك.</p>'}]}],
 sum:d=>dl([['شهر الأجور',mdLbl(d.key)],['نوع الأجر','شهري'],['الملف',d.file==='ok'?'معالج من البنك':'من شيت داخلي']]),submitL:'رفع الملف',
 submit:d=>{if(d.file==='bad'){log('رفعت ملف أجور '+mdLbl(d.key)+' وطلع فيه أخطاء');return{t:'الملف فيه أخطاء وما انقبل',h:'<p>«تقرير الخطأ» بعد المرحلة الأولى (صيغة الملف وقراءة بياناته). أمثلة تدريبية:</p><div class="tw"><table class="tb"><thead><tr><th>المكان</th><th>الخطأ</th></tr></thead><tbody>'+MD_ERR.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join('')+'</tbody></table></div><p class="note">صحّح الملف أو حمّل الملف المعالج من البنك، وارفعه من جديد.</p>',go:'#d/up',backL:'العودة إلى رفع الملفات'}}
  const rec=mdProcess(d.key,mdBankFile(d.key),'file'),n=S.md.viol.filter(v=>v.key===d.key&&!mdRes(v)).length;log('رفعت ملف حماية الأجور لشهر '+mdLbl(d.key)+'، والنسبة '+mdPct(d.key)+'%');save();
  return{t:'انرفع الملف وتعالج',h:dl([['شهر الأجور',mdLbl(d.key)],['العمال في الملف',rec.exp],['المخالفات',n],['نسبة الالتزام',mdPct(d.key)+'%']])+(n?'<p class="note">برّر المخالفات من «المخالفات» عشان ترتفع النسبة.</p>':''),go:n?'#d/viol':'#d/home',backL:n?'روح للمخالفات':'العودة إلى المؤشرات'}}})};
A.mdJust=vid=>{const v=S.md.viol.find(x=>x.id===vid);if(!v||v.kind==='late')return;const e=E(v.eid);startW({title:'تبرير مخالفة',svcName:'المخالفات',back:'#d/viol',nav:'d/viol',gk:'md_viol',crumbs:mdCr('#d/viol','المخالفات','تبرير مخالفة'),init:{why:'',note:'',att:false},steps:[
 {t:'التبرير',f:[{k:'_i',t:'html',html:()=>dl([['العامل',e.name],['شهر الأجور',mdLbl(v.key)],['المخالفة',MDK[v.kind]],['الأجر في التأمينات',money(v.exp)+' ريال'],['المصروف',money(v.paid)+' ريال']])},{k:'why',l:'سبب التبرير',t:'radio',o:MDJ,req:1,rr:1},
  {k:'_w',t:'html',html:d=>!d.why?'':['موظف جديد','إنهاء العمل'].includes(d.why)?'<p class="note">هذا التبرير ما يوصل للعامل. النظام يتحقق منه من بيانات التأمينات ويقبله أو يرفضه.</p>':'<p class="note">هذا التبرير يوصل للعامل يقبله أو يرفضه. إذا ما رد خلال 3 أيام، النظام يعالجه تلقائياً.</p>'},{k:'note',l:'ملاحظة (اختياري)',t:'textarea'},{k:'att',l:'أرفقت مستند يدعم التبرير (رفع وهمي)',t:'check'}]}],
 sum:d=>dl([['العامل',e.name],['السبب',d.why]]),submitL:'إرسال التبرير',
 submit:d=>{const r=mdCheck(v,d.why);v.just={why:d.why,st:r===null?'بانتظار رد الموظف':r?'مقبول':'مرفوض',d:S.day,due:S.day+3};log('برّرت مخالفة '+e.name+' ('+mdLbl(v.key)+'): '+d.why+'، والحالة: '+v.just.st);save();
  return{t:'تم إرسال التبرير',h:dl([['العامل',e.name],['السبب',d.why],['الحالة',v.just.st]])+(r===false?'<p class="erm">حسب بيانات التأمينات (وهمية) التبرير ما ينطبق، فانرفض. برّر بسبب ثاني.</p>':r===null?'<p class="note">في المحاكي: تقدر تحاكي رد العامل من جدول المخالفات، أو تقدّم الوقت 3 أيام ويعالجه النظام (نفترض القبول).</p>':''),go:'#d/viol',backL:'العودة إلى المخالفات'}}})};
A.mdResp=x=>{const [vid,a]=String(x).split('|'),v=S.md.viol.find(y=>y.id===vid);if(!v||!v.just)return;v.just.st=a==='acc'?'مقبول':'مرفوض';log('رد العامل '+E(v.eid).name+' على التبرير: '+v.just.st+' (محاكاة)');save()};
const mdSelE=()=>{const s=(W&&W.data.sel)||[];return mdPayable().filter(e=>s.includes(e.id)).map(e=>({v:e.id,l:e.name}))};
function mdRows(d){const s=d.sel||[];return mdPayable().filter(e=>s.includes(e.id)).map(e=>{const add=e.id===d.ot_e?(+d.ot_a||0):0,ded=e.id===d.de_e?(+d.de_a||0):0,g=mdGross(e);return{eid:e.id,gross:g,add,ded,net:mr2(g+add-ded),m:mdPm(e)}})}
function mdFlags(d){const R=mdRows(d),F=[];mdExp(d.key).forEach(e=>{const r=R.find(x=>x.eid===e.id);if(!r)F.push({e,kind:'unpaid',net:0});else if(r.net<mdGw(e))F.push({e,kind:'less',net:r.net})});return F}
A.mdPay=()=>{const ks=mdPrMonths();if(!ks.length)return toast('سويت مسير الشهر الماضي والحالي',1);startW({title:'الرواتب الشهرية',svcName:'إدارة الرواتب',back:'#d/pay',nav:'d/pay',gk:'md_pay',crumbs:mdCr('#d/pay','إدارة الرواتب','الرواتب الشهرية'),
 init:{key:ks[ks.length-1],sel:mdPayable().filter(e=>mdPm(e)).map(e=>e.id),ot_e:'',ot_a:'',de_e:'',de_a:'',de_r:'',date:iso(S.day)},steps:[
 {t:'الشهر',f:[{k:'key',l:'شهر الرواتب',t:'select',o:()=>ks.map(k=>({v:k,l:mdLbl(k)})),req:1}]},
 {t:'تحديد الموظفين',v:d=>(d.sel||[]).length?'':'حدّد موظف واحد على الأقل',f:[{k:'sel',l:'الموظفين',t:'checks',o:()=>mdPayable().filter(e=>mdPm(e)).map(e=>({v:e.id,l:e.name+'، '+money(mdGross(e))+' ريال'}))},
  {k:'_x',t:'html',html:()=>{const L=mdPayable().filter(e=>!mdPm(e));return L.length?'<p class="erm">ما يقدرون يستلمون راتب (ما عندهم حساب بنكي ولا محفظة): '+L.map(e=>e.name).join('، ')+'. أصدر لهم محفظة إلكترونية من «الموظفين».</p>':''}}]},
 {t:'الاستحقاقات والاستقطاعات',f:[{k:'ot_e',l:'عمل إضافي: الموظف (اختياري)',t:'select',o:mdSelE,rr:1},{k:'ot_a',l:'مبلغ العمل الإضافي',t:'number',show:d=>!!d.ot_e,req:1,v:v=>+v>0?'':'أدخل المبلغ'},
  {k:'de_e',l:'استقطاع: الموظف (اختياري)',t:'select',o:mdSelE,rr:1},{k:'de_a',l:'مبلغ الاستقطاع',t:'number',show:d=>!!d.de_e,req:1,v:v=>+v>0?'':'أدخل المبلغ'},{k:'de_r',l:'سبب الاستقطاع',t:'radio',o:['غياب','سلفة','جزاء'],show:d=>!!d.de_e,req:1}]},
 {t:'الكشف الاستباقي',v:d=>mdFlags(d).every(f=>d['pj_'+f.e.id])?'':'برّر كل تنبيه قبل ما تكمل',f:[{k:'_f',t:'html',html:d=>{const F=mdFlags(d);return F.length?'<p class="note">هذي مخالفات حماية أجور بتتسجل إذا حوّلت كذا. برّرها الحين (تبرير استباقي):</p>'+F.map(f=>`<div class="fld"><label>${f.e.name}: ${MDK[f.kind]} (${money(f.net)} من ${money(mdGw(f.e))})</label><select data-k="pj_${f.e.id}"><option value="">اختر سبب التبرير</option>${MDJ.map(j=>`<option${d['pj_'+f.e.id]===j?' selected':''}>${j}</option>`).join('')}</select></div>`).join(''):'<p class="okm">ما فيه مخالفات متوقعة، كل الأجور تغطي المسجل في التأمينات.</p>'}}]},
 {t:'تاريخ التحويل',f:[{k:'date',l:'تاريخ التحويل',t:'date',req:1,v:v=>!v||isNaN(dayOf(v))?'اختر التاريخ':dayOf(v)<S.day?'ما يكون قبل اليوم':''},{k:'_b',t:'html',html:()=>dl([['حساب المنشأة','مصرف الراجحي •••• 4471 (وهمي)']])+'<p class="note">في المحاكي: الرواتب تتحول في التاريخ اللي تحدده، وبعدها ينرفع ملف حماية الأجور تلقائياً.</p>'}]}],
 sum:d=>{const R=mdRows(d);return dl([['الشهر',mdLbl(d.key)],['عدد الموظفين',R.length],['الاستحقاقات',money(R.reduce((a,r)=>a+r.add,0))+' ريال'],['الاستقطاعات',money(R.reduce((a,r)=>a+r.ded,0))+' ريال'],['صافي التحويل',money(mr2(R.reduce((a,r)=>a+r.net,0)))+' ريال'],['تاريخ التحويل',d.date]])},submitL:'تأكيد',
 submit:d=>{const R=mdRows(d),pj={};mdFlags(d).forEach(f=>pj[f.e.id]=d['pj_'+f.e.id]);const p={id:'PR'+(++S.md.seq),key:d.key,rows:R,total:mr2(R.reduce((a,r)=>a+r.net,0)),date:dayOf(d.date),st:'مجدول',pj};S.md.prs.unshift(p);if(p.date<=S.day)mdTransfer(p);log('سويت مسير رواتب '+mdLbl(d.key)+' ('+money(p.total)+' ريال): '+p.st);save();
  return{t:p.st==='تم التحويل'?'تم تحويل الرواتب':'تمت جدولة المسير',h:dl([['الشهر',mdLbl(p.key)],['صافي التحويل',money(p.total)+' ريال'],['الحالة',p.st]])+(p.st==='تم التحويل'?(S.md.wps[p.key]&&S.md.wps[p.key].src==='payroll'?'<p class="okm">انرفع ملف حماية الأجور لهذا الشهر تلقائياً.</p>':'<p class="note">ملف حماية الأجور لهذا الشهر مرفوع من قبل.</p>'):''),go:'#d/pay',backL:'العودة إلى إدارة الرواتب'}}})};
A.mdPr=id=>{const p=S.md.prs.find(x=>x.id===id);if(!p)return;modal(`<h3>مسير ${mdLbl(p.key)}</h3><p>${chip(p.st)} تاريخ التحويل ${fmt(p.date)}</p><div class="tw"><table class="tb"><thead><tr><th>الموظف</th><th>الإجمالي</th><th>الاستحقاقات</th><th>الاستقطاعات</th><th>الصافي</th><th>الإجراءات</th></tr></thead><tbody>${p.rows.map(r=>`<tr><td>${E(r.eid).name}</td><td>${money(r.gross)}</td><td>${money(r.add)}</td><td>${money(r.ded)}</td><td>${money(r.net)}</td><td><button class="lnk" data-a="mdSlip" data-x="${p.id}|${r.eid}">كشف الراتب</button></td></tr>`).join('')}</tbody></table></div>`,[['إغلاق',X]])};
A.mdSlip=x=>{const [pid,eid]=String(x).split('|'),p=S.md.prs.find(y=>y.id===pid),r=p&&p.rows.find(y=>y.eid===eid),e=E(eid);if(!r)return;
 modal(`<div class="certd"><small>نموذج تدريبي</small><h3>كشف الراتب: ${mdLbl(p.key)}</h3>${dl([['الموظف',e.name],['المنشأة',S.est.name],['الأساسي',money(e.basic)],['السكن',money(e.hous)],['النقل',money(e.trans)],['الاستحقاقات',money(r.add)],['الاستقطاعات',money(r.ded)],['الصافي',money(r.net)+' ريال'],['طريقة الصرف',r.m||'-'],['الحالة',p.st]])}</div>`,[['طباعة',()=>{print();return false}],['رجوع للمسير',()=>{setTimeout(()=>A.mdPr(pid),0)}],['إغلاق',X]])};
A.mdWallet=id=>{const e=E(id),C=[['الهوية أو الإقامة سارية',e.md.iq],['ما عنده حساب بنكي',!e.md.bank],['ما عنده محفظة من قبل',!e.md.wallet]],ok=C.every(c=>c[1]);
 modal(`<h3>إصدار محفظة إلكترونية: ${e.name}</h3>${mdConds(C)}<p class="note">المحفظة تستخدم مثل الحساب البنكي لتحويل الراتب.${ok?'':' ما تقدر تصدرها قبل ما تتوفر الشروط.'}</p>`,[['إصدار المحفظة',()=>{e.md.wallet=true;log('أصدرت محفظة إلكترونية لـ'+e.name);toast('انصدرت المحفظة')},'pri',!ok],['إغلاق',X]])};
A.mdExport=x=>{if(x==='xls')return toast('تحميل Excel غير متاح في المحاكي. جرّب PDF',1);modal(`<div class="certd"><small>نموذج تدريبي</small><h3>بيانات الموظفين</h3><div class="tw"><table class="tb"><thead><tr><th>الموظف</th><th>الهوية</th><th>الراتب</th><th>طريقة الصرف</th></tr></thead><tbody>${mdPayable().map(e=>`<tr><td>${e.name}</td><td>${e.id}</td><td>${money(mdGross(e))}</td><td>${mdPm(e)||'لا يوجد'}</td></tr>`).join('')}</tbody></table></div></div>`,[['طباعة',()=>{print();return false}],['إغلاق',X]])};
const MDO=['مكافأة الأداء الوظيفي','بدل انتداب','عمل إضافي','عمولات','مستحقات ترقية','نهاية الخدمة','تعويضات','مستحقات أخرى'];
A.mdOther=()=>startW({title:'المدفوعات الأخرى',svcName:'المدفوعات الأخرى',back:'#d/other',nav:'d/other',gk:'md_other',crumbs:mdCr('#d/other','المدفوعات الأخرى','دفعة جديدة'),init:{typ:'',sel:[],amt:'',date:iso(S.day)},steps:[
 {t:'نوع المستحقات',f:[{k:'typ',l:'نوع المستحقات',t:'radio',o:MDO,req:1}]},
 {t:'الموظفين والمبلغ',v:d=>(d.sel||[]).length?'':'حدّد موظف واحد على الأقل',f:[{k:'sel',l:'الموظفين',t:'checks',o:()=>mdPayable().filter(e=>mdPm(e)).map(e=>({v:e.id,l:e.name}))},{k:'amt',l:'المبلغ لكل موظف',t:'number',req:1,v:v=>+v>0?'':'أدخل المبلغ'}]},
 {t:'تاريخ التحويل',f:[{k:'date',l:'تاريخ التحويل',t:'date',req:1,v:v=>!v||isNaN(dayOf(v))?'اختر التاريخ':dayOf(v)<S.day?'ما يكون قبل اليوم':''}]}],
 sum:d=>dl([['النوع',d.typ],['عدد الموظفين',(d.sel||[]).length],['الإجمالي',money(mr2((d.sel||[]).length*(+d.amt||0)))+' ريال'],['تاريخ التحويل',d.date]]),submitL:'تأكيد',
 submit:d=>{const o={id:'OP'+(++S.md.seq),typ:d.typ,sel:d.sel.slice(),amt:+d.amt,date:dayOf(d.date),st:dayOf(d.date)<=S.day?'تم التحويل':'مجدول'};S.md.other.unshift(o);log('سويت دفعة '+d.typ+' لـ'+o.sel.length+' موظف');save();
  return{t:'تم تأكيد الدفعة',h:dl([['النوع',o.typ],['الإجمالي',money(mr2(o.sel.length*o.amt))+' ريال'],['الحالة',o.st]])+'<p class="note">في حماية الأجور، المبالغ اللي غير الراتب الشهري تعتبر «تسويات».</p>',go:'#d/other',backL:'العودة إلى المدفوعات الأخرى'}}});
const MDR=['مفوض حماية الأجور','مفوض الرواتب','مدقق الرواتب'];
A.mdRole=()=>startW({title:'تعيين موظف لفرع المنشأة',svcName:'الأدوار الوظيفية',back:'#d/roles',nav:'d/roles',gk:'md_roles',crumbs:mdCr('#d/roles','الأدوار الوظيفية','تعيين موظف'),init:{eid:'',email:'',br:'main',role:'',bank:false},steps:[
 {t:'بيانات الموظف',f:[{k:'eid',l:'رقم الهوية',t:'select',o:()=>S.emps.filter(e=>!e.left).map(e=>({v:e.id,l:e.id+'، '+e.name})),req:1},{k:'email',l:'البريد الإلكتروني (وهمي)',t:'text',dir:'ltr',ph:'name@example.com',req:1,v:v=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test((v||'').trim())?'':'اكتب بريد صحيح، مثل name@example.com'},
  {k:'br',l:'الفرع',t:'select',o:()=>[{v:'main',l:S.est.name+' (الرئيسي)'}],req:1},{k:'role',l:'الدور الوظيفي',t:'radio',o:MDR,req:1,rr:1},{k:'bank',l:'مفوض على الحساب البنكي للمنشأة (محاكاة)',t:'check',req:1,show:d=>d.role==='مفوض الرواتب'}]}],
 sum:d=>dl([['الموظف',E(d.eid).name],['البريد',d.email],['الدور',d.role]]),submitL:'حفظ',
 submit:d=>{if(S.md.roles.some(r=>r.eid===d.eid&&r.role===d.role))return{t:'الدور موجود',h:'<p>هذا الموظف عنده نفس الدور من قبل.</p>',go:'#d/roles',backL:'العودة إلى الأدوار الوظيفية'};S.md.roles.push({eid:d.eid,email:d.email.trim(),role:d.role,d:S.day});log('عيّنت '+E(d.eid).name+' بدور '+d.role);save();
  return{t:'تم تعيين الموظف',h:dl([['الموظف',E(d.eid).name],['الدور',d.role],['الفرع',S.est.name]]),go:'#d/roles',backL:'العودة إلى الأدوار الوظيفية'}}});
A.mdRoleDel=x=>{const i=+x,r=S.md.roles[i];if(!r||!r.eid)return;S.md.roles.splice(i,1);log('حذفت دور '+r.role+' عن '+E(r.eid).name);save()};
A.mdEst=x=>{if(x!=='main')return toast('المحاكي فيه منشأة وحدة للتدريب. اختر '+S.est.name,1);location.hash='#d/home'};
const mdHead=(t,desc,act,key)=>crumbs([['#d/home','المؤشرات'],[null,t]])+`<div class="ph"><div><h1>${t}</h1><p class="sub">${desc}</p></div>${act?`<div class="pa">${act}</div>`:''}</div>`+aboutBox(key);
const MDS=[['d/up','رفع الملفات','رفع ملف حماية الأجور الشهري','doc'],['d/viol','المخالفات','تبرير المخالفات','alert'],['d/comp','معلومات الالتزام','نسبة الالتزام لستة أشهر','chart'],['d/pay','الرواتب الشهرية','مسير الرواتب والتحويل','wallet'],['d/emps','الموظفين','طرق الصرف والمحافظ الإلكترونية','users'],['d/other','المدفوعات الأخرى','مكافآت ومستحقات غير الراتب','card'],['d/roles','الأدوار الوظيفية','تعيين المفوضين','key']];
const MDV={};
MDV.home=()=>{const k=mdCur(),r=S.md.wps[k],p=mdPct(k),o=mdViolOpen(),L=mdAlerts(),lp=S.md.prs[0];
 return `<div class="ph"><div><h1>المؤشرات</h1><p class="sub">${S.est.name}، الرقم الموحد ${S.est.no}. <a href="#d/est">تغيير المنشأة</a></p></div></div>
 <div class="tiles">${tile('ملف '+mdLbl(k),r?(r.late?'متأخر':'مرفوع'):'ما انرفع',r?'':'آخر موعد '+fmt(mdEnd(k)),r?(r.late?'bad':''):'warn')}${tile('نسبة الالتزام',p==null?'-':p+'%','المطلوبة 80% (تدريبي)',p!=null&&p<80?'bad':'')}${tile('مخالفات بدون تبرير',o,'',o?'warn':'')}${tile('آخر مسير رواتب',lp?mdLbl(lp.key):'لا يوجد',lp?lp.st:'')}</div>
 <h2 class="sh">تحتاج إجراء</h2>${L.length?`<ul class="al">${L.map(a=>`<li class="${a[0]}"><a href="${a[2]}">${esc(a[1])}</a></li>`).join('')}</ul>`:'<p class="empty">ما فيه شي معلّق.</p>'}
 <h2 class="sh">الخدمات</h2><div class="svs">${MDS.map(s=>`<a class="sv" href="#${s[0]}"><span class="si">${ic(s[3])}</span><span><b>${s[1]}</b><small>${s[2]}</small></span></a>`).join('')}</div>`};
MDV.up=()=>mdHead('رفع الملفات','ارفع ملف حماية الأجور الشهري المعالج من البنك، وتابع نتيجة المعالجة.',`<button class="pri" data-a="mdUp">رفع ملف جديد</button>`,'md_up')+
 `<div class="tw"><table class="tb"><thead><tr><th>شهر الأجور</th><th>آخر موعد</th><th>الحالة</th><th>طريقة الرفع</th><th>نسبة الالتزام</th></tr></thead><tbody>${mdMonths().slice().reverse().map(k=>{const r=S.md.wps[k];return `<tr><td>${mdLbl(k)}</td><td>${fmt(mdEnd(k))}</td><td>${chip(r?(r.late?'متأخر':'مرفوع'):'ما انرفع')}</td><td>${r&&r.up?(r.src==='payroll'?'تلقائي من نظام الرواتب':'رفع يدوي'):'-'}</td><td>${r?mdPct(k)+'%':'-'}</td></tr>`}).join('')}</tbody></table></div>`;
MDV.viol=()=>mdHead('المخالفات','مخالفات حماية الأجور وتبريراتها.','','md_viol')+(S.md.viol.length?`<div class="tw"><table class="tb"><thead><tr><th>العامل</th><th>الشهر</th><th>المخالفة</th><th>التبرير</th><th>الإجراءات</th></tr></thead><tbody>${S.md.viol.map(v=>{const L=v.kind==='late'?[]:(!v.just||v.just.st==='مرفوض')?[['mdJust',v.id,'تبرير']]:v.just.st==='بانتظار رد الموظف'?[['mdResp',v.id+'|acc','محاكاة: العامل قبل'],['mdResp',v.id+'|rej','محاكاة: العامل رفض']]:[];
 return `<tr><td>${v.kind==='late'?'المنشأة':E(v.eid).name}</td><td>${mdLbl(v.key)}</td><td>${MDK[v.kind]}${v.kind==='less'?`<small>${money(v.paid)} من ${money(v.exp)}</small>`:''}</td><td>${v.just?chip(v.just.st)+'<small>'+v.just.why+'</small>':'<small>بدون تبرير</small>'}</td><td>${L.length?menu('mv'+v.id,L):''}</td></tr>`}).join('')}</tbody></table></div>`:'<p class="empty">ما فيه مخالفات.</p>');
MDV.comp=()=>{const rows=S.md.hist.map(h=>({k:h.key,p:h.pct,st:'مرفوع'})).concat(mdMonths().map(k=>{const r=S.md.wps[k];return{k,p:r?mdPct(k):null,st:r?(r.late?'متأخر':'مرفوع'):'ما انرفع'}})).slice(-6),last=rows.filter(r=>r.p!=null).slice(-1)[0];
 return mdHead('معلومات الالتزام','نسبة الالتزام للأشهر الستة السابقة.','','md_comp')+`<div class="tw"><table class="tb"><thead><tr><th>الشهر</th><th>الملف</th><th>نسبة الالتزام</th></tr></thead><tbody>${rows.map(r=>`<tr><td>${mdLbl(r.k)}</td><td>${chip(r.st)}</td><td>${r.p==null?'-':r.p+'%'}${r.p!=null&&r.p<80?' <span class="chip r">أقل من المطلوبة</span>':''}</td></tr>`).join('')}</tbody></table></div>`+
 (last&&last.p<80?'<section class="card"><h3>إيقاف خدمات</h3><p>في الواقع، استمرار عدم الالتزام يوقف خدمات في وزارة الموارد البشرية، مثل:</p><ul><li>طلب رصيد تأسيس أو توسع بالنشاط</li><li>إصدار التأشيرات</li><li>طلب صرف مؤقت مشروط للعقود الحكومية</li><li>نقل العمالة بين العقود</li><li>إصدار شهادة السعودة</li></ul></section>':'')};
MDV.pay=()=>mdHead('إدارة الرواتب','أنشئ مسير الرواتب الشهري وحوّل الرواتب، وينرفع ملف حماية الأجور تلقائياً.',`<button class="pri" data-a="mdPay">الرواتب الشهرية</button>`,'md_pay')+
 (S.md.prs.length?`<h2 class="sh">سجل الرواتب</h2><div class="tw"><table class="tb"><thead><tr><th>الشهر</th><th>الموظفين</th><th>صافي التحويل</th><th>تاريخ التحويل</th><th>الحالة</th><th>الإجراءات</th></tr></thead><tbody>${S.md.prs.map(p=>`<tr><td>${mdLbl(p.key)}</td><td>${p.rows.length}</td><td>${money(p.total)}</td><td>${fmt(p.date)}</td><td>${chip(p.st)}</td><td><button class="lnk" data-a="mdPr" data-x="${p.id}">التفاصيل</button></td></tr>`).join('')}</tbody></table></div>`:'<p class="empty">ما سويت أي مسير للحين.</p>');
MDV.emps=()=>mdHead('الموظفين','بيانات الموظفين من التأمينات، وطريقة صرف الراتب لكل موظف.',`<button data-a="mdExport" data-x="pdf">تحميل PDF</button><button data-a="mdExport" data-x="xls">تحميل Excel</button>`,'md_emps')+
 '<section class="card"><h3>الباقة</h3><p>الباقة الأساسية مفعّلة، وهي مجانية. الباقة الممتازة اشتراكها السنوي من 460 إلى 920 ريال حسب عدد الموظفين، وتندفع ببطاقة مدى أو فيزا (غير متاح في المحاكي).</p></section>'+
 `<div class="tw"><table class="tb"><thead><tr><th>الموظف</th><th>الراتب</th><th>طريقة الصرف</th><th>الهوية أو الإقامة</th><th>الإجراءات</th></tr></thead><tbody>${mdPayable().map(e=>`<tr><td><b>${e.name}</b><small>${e.id}${e.gosi?'':'، مو مسجل في التأمينات'}</small></td><td>${money(mdGross(e))}</td><td>${mdPm(e)||'<span class="chip r">لا يوجد</span>'}</td><td>${e.md.iq?'سارية':'<span class="chip r">منتهية</span>'}</td><td>${!e.md.bank&&!e.md.wallet?menu('me'+e.id,[['mdWallet',e.id,'إصدار محفظة إلكترونية']]):''}</td></tr>`).join('')}</tbody></table></div>`;
MDV.other=()=>mdHead('المدفوعات الأخرى','صرف مستحقات غير الراتب الشهري.',`<button class="pri" data-a="mdOther">دفعة جديدة</button>`,'md_other')+(S.md.other.length?`<div class="tw"><table class="tb"><thead><tr><th>النوع</th><th>الموظفين</th><th>المبلغ لكل موظف</th><th>تاريخ التحويل</th><th>الحالة</th></tr></thead><tbody>${S.md.other.map(o=>`<tr><td>${o.typ}</td><td>${o.sel.length}</td><td>${money(o.amt)}</td><td>${fmt(o.date)}</td><td>${chip(o.st)}</td></tr>`).join('')}</tbody></table></div>`:'<p class="empty">ما فيه مدفوعات أخرى.</p>');
MDV.roles=()=>mdHead('الأدوار الوظيفية','مين يقدر يرفع ملف حماية الأجور ويدير الرواتب في منشأتك.',`<button class="pri" data-a="mdRole">تعيين موظف لفرع المنشأة</button>`,'md_roles')+`<div class="tw"><table class="tb"><thead><tr><th>المستخدم</th><th>الدور</th><th>الفرع</th><th>الإجراءات</th></tr></thead><tbody>${S.md.roles.map((r,i)=>{const nm=r.uid?(S.users.find(u=>u.id===r.uid)||{name:r.uid}).name:E(r.eid).name;return `<tr><td>${esc(nm)}${r.email?`<small dir="ltr">${esc(r.email)}</small>`:''}</td><td>${r.role}</td><td>الرئيسي</td><td>${r.eid?menu('mr'+i,[['mdRoleDel',String(i),'حذف الدور']]):''}</td></tr>`}).join('')}</tbody></table></div>`;
function vMdEst(){return `<div class="gate"><div class="gcard"><span class="logo big">م</span><h1>اختيار المنشأة</h1><p class="sub">اختر المنشأة من قائمة المنشآت التابعة لهويتك.</p><div class="gopts"><button data-a="mdEst" data-x="main"><b>${S.est.name}</b><small>الرقم الموحد ${S.est.no} (وهمي)</small></button><button data-a="mdEst" data-x="sis"><b>${SIS.name}</b><small>منشأة ثانية، للعرض في المحاكي</small></button></div><button class="lnk" data-a="logout">خروج</button></div></div>`}
const MNAV2=[['sep','حماية الأجور'],['d/home','المؤشرات','gauge'],['d/up','رفع الملفات','doc'],['d/viol','المخالفات','alert'],['d/comp','معلومات الالتزام','chart'],['sep','إدارة الرواتب'],['d/pay','الرواتب','wallet'],['d/emps','الموظفين','users'],['d/other','المدفوعات الأخرى','card'],['sep','الإعدادات'],['d/roles','الأدوار الوظيفية','key']];
const TAPE_MD='<div class="tape">بيئة تدريب ببيانات وهمية. غير تابعة لمُدد ولا لوزارة الموارد البشرية ولا لأي جهة حكومية، ولا تدخل فيها أي بيانات حقيقية.</div>';
function mdShell(v){const [r,x]=route().split('/'),nk=r==='wizard'?(W&&W.cfg.nav||'d/home'):'d/'+(x||'home'),u=me(),cnt=mdAlerts().length;
 return `<header class="top"><button class="mb" data-a="nav" aria-label="القائمة">${ic('menu')}</button><a class="brand" href="#d/home"><span class="logo">م</span><span><b>محاكاة مُدد</b><small>حماية الأجور وإدارة الرواتب، بيئة تدريب</small></span></a>
 <div class="tr"><span class="estc"><span class="si" style="width:28px;height:28px">${ic('building')}</span><span><b>${S.est.name}</b><small>الرقم الموحد ${S.est.no}</small></span></span><a class="bell" href="#d/home" aria-label="التنبيهات">${ic('bell')}${cnt?`<i>${cnt}</i>`:''}</a><span class="who"><span class="av">${esc(u.name.replace(/[()]/g,'').trim().slice(0,1))}</span><span class="wn"><b>${esc(u.name)}</b><small>مفوض حماية الأجور</small></span></span><button class="out" data-a="logout">خروج</button></div></header>${TAPE_MD}
 <div class="lay"><nav class="side${NAVOPEN?' open':''}" aria-label="قائمة مدد">${MNAV2.map(n=>n[0]==='sep'?`<div class="sep">${n[1]}</div>`:`<a href="#${n[0]}" class="${nk===n[0]?'on':''}">${ic(n[2])}<span>${n[1]}</span></a>`).join('')}</nav>${NAVOPEN?'<div class="scrim" data-a="nav"></div>':''}
 <main id="mn">${v}<p class="foot">محاكاة تعليمية ببيانات وهمية. غير تابعة لمُدد أو وزارة الموارد البشرية أو أي جهة حكومية. الأرقام المكتوب عندها «تدريبي» مو رسمية.</p></main></div>
 <button class="trb" data-a="tr" aria-expanded="${TROPEN}">تلميحات</button>${vTrain()}`}
const _rM=render;render=function(){const app=$('#app'),md=!!(S.auth&&S.auth.acct==='md');if(app)app.className=md||(!S.auth&&NF&&NF.acct==='md')?'mdd':'';
 if(!md)return _rM();const [r,x]=route().split('/');
 if(r==='wizard'&&W){app.innerHTML=mdShell(vWizard());return}
 if(r!=='d'){location.replace('#d/home');return}
 if(x==='est'){app.innerHTML=vMdEst();return}
 app.innerHTML=mdShell((MDV[x]||MDV.home)())};
const _vnM=vNafath;vNafath=function(){if(!NF||NF.acct!=='md')return _vnM();
 if(NF.stage==='otp')return `<div class="gate"><div class="gcard"><button class="lnk" data-a="nfBack">‹ رجوع</button><h1>رمز التحقق</h1><p class="sub">في الواقع تدخل رقم الهوية وكلمة المرور، وبعدها يوصلك رمز على جوالك المسجل في مُدد. هنا نتخطى كلمة المرور.</p><div class="phone"><small>رسالة نصية (محاكاة)</small><p>رمز التحقق لدخول مُدد: <b dir="ltr">${NF.otp}</b></p></div><div class="fld"><label for="mdotp">أدخل رمز التحقق</label><input id="mdotp" type="text" inputmode="numeric" maxlength="4" dir="ltr"></div><button class="pri wide" data-a="mdOtp">دخول</button></div></div>`;
 return `<div class="gate"><div class="gcard"><a class="lnk" href="#login">‹ رجوع</a><h1>الدخول إلى مُدد</h1><p class="sub">محاكاة: اختر مستخدم المنشأة الوهمي. ما فيه كلمة مرور ولا بيانات حقيقية.</p><div class="idl">${bizIds().map(u=>`<label class="idr"><input type="radio" name="nfid" value="${u.id}" data-nf="1"${NF.uid===u.id?' checked':''}><span><b>${u.name}</b><small>${u.sub}</small></span></label>`).join('')}</div><button class="pri wide" data-a="nfGo">التالي</button></div></div>`};
const _nfGoM=A.nfGo;A.nfGo=()=>{if(NF&&NF.acct==='md'){if(!NF.uid)return toast('اختر المستخدم',1);NF.stage='otp';NF.otp=String(1000+Math.floor(Math.random()*9000));return}_nfGoM()};
A.mdOtp=()=>{const el=$('#mdotp');if(!el||el.value.trim()!==NF.otp)return toast('رمز التحقق غير صحيح',1);login('md',NF.uid)};
const _lgM=login;login=function(acct,uid){if(acct!=='md')return _lgM(acct,uid);S.auth={acct,uid};NF=null;track();save();location.hash='#d/est'};
const _gtM=A.goTask;A.goTask=i=>{const t=TASKS[+i];if(!t||!t.go.startsWith('#d/'))return _gtM(i);TROPEN=false;W=null;if(!S.auth||S.auth.acct!=='md')S.auth={acct:'md',uid:'1000000902'};save();if(location.hash===t.go)render();else location.hash=t.go};
const _gfM=guideFor;guideFor=function(){const [r,x]=route().split('/');if(r!=='d')return _gfM();const g=GUIDE['md_'+(x||'home')];return g?`<section><h4>خطوات الشرح لهذي الصفحة</h4>${g.map(fl=>`<div class="flow"><b>${fl.t}</b><ol>${fl.s.map(s=>`<li>${s}</li>`).join('')}</ol></div>`).join('')}</section>`:''};
const _advM=advance;advance=function(n){_advM(n);if(!S.md)return;
 mdMonths().forEach(k=>{if(!S.md.wps[k]&&S.day>mdEnd(k)){S.md.wps[k]={key:k,up:false,late:true,day:S.day,exp:mdExp(k).length};S.md.viol.push({id:'V'+(++S.md.seq),key:k,eid:null,kind:'late',exp:0,paid:0,just:null});log('فات موعد رفع ملف حماية الأجور لشهر '+mdLbl(k))}});
 S.md.viol.forEach(v=>{if(v.just&&v.just.st==='بانتظار رد الموظف'&&S.day>=v.just.due){v.just.st='مقبول';log('عالج النظام تبرير '+E(v.eid).name+' تلقائياً بعد 3 أيام')}});
 S.md.prs.forEach(p=>{if(p.st==='مجدول'&&S.day>=p.date)mdTransfer(p)});S.md.other.forEach(o=>{if(o.st==='مجدول'&&S.day>=o.date)o.st='تم التحويل'});track()};
TASKS.push({t:'ارفع ملف حماية الأجور لشهر نوفمبر',h:'رفع الملفات ← رفع ملف جديد. جرّب ملف الشيت الداخلي أول عشان تشوف «تقرير الخطأ»، وبعدها الملف المعالج من البنك.',go:'#d/up',ok:()=>!!(S.md.wps['2026-11']&&S.md.wps['2026-11'].up)},
 {t:'برّر مخالفة ليو يانغ بالسبب الصحيح',h:'التحق بالعمل في نوفمبر وما انصرف له راتب. مُدد ياخذ الموظفين من التأمينات، فالمخالفة تطلع إذا كان مسجّل فيها قبل رفع الملف. المخالفات ← تبرير.',go:'#d/viol',ok:()=>S.md.viol.some(v=>v.eid==='2000000111'&&mdRes(v))||!!(S.md.wps['2026-11']&&!S.md.viol.some(v=>v.eid==='2000000111'))},
 {t:'برّر نقص راتب مارك ريس، وحاكِ رد العامل',h:'انخصم منه غياب. المخالفات ← تبرير ← غياب عن العمل، وبعدها محاكاة رد العامل.',go:'#d/viol',ok:()=>S.md.viol.some(v=>v.eid==='2000000110'&&v.just&&v.just.st!=='بانتظار رد الموظف')},
 {t:'أصدر محفظة إلكترونية لسوريش بابو',h:'ما عنده حساب بنكي. الموظفين ← إصدار محفظة إلكترونية. وشوف ليش عبدالكريم حسين ما تنصدر له.',go:'#d/emps',ok:()=>!!E('2000000109').md.wallet},
 {t:'سوّ مسير رواتب ديسمبر فيه عمل إضافي، وحوّله',h:'إدارة الرواتب ← الرواتب الشهرية. انتبه للكشف الاستباقي قبل التأكيد.',go:'#d/pay',ok:()=>S.md.prs.some(p=>p.key==='2026-12'&&p.rows.some(r=>r.add>0))},
 {t:'عيّن نورة الشهري مدققة رواتب',h:'الأدوار الوظيفية ← تعيين موظف لفرع المنشأة.',go:'#d/roles',ok:()=>S.md.roles.some(r=>r.eid==='1000000202'&&r.role==='مدقق الرواتب')});
const _stM=selftest2;selftest2=function(o,T){_stM(o,T);
 S=mig(seed());S.auth=null;NF={acct:'md',uid:null,stage:'pick'};T('mdLogin',vNafath);NF.uid='1000000902';A.nfGo();T('mdOtp',vNafath);o.mdOtp=NF.stage;
 S.auth={acct:'md',uid:'1000000902'};T('mdEst',vMdEst);Object.keys(MDV).forEach(k=>T('md.'+k,MDV[k]));T('mdShell',()=>mdShell('<p>x</p>'));o.mdCur=mdCur()+':'+fmt(mdEnd(mdCur()));
 (l=>{l.gs.reg=true;l.gs.join=-22;if(typeof lnSync==='function')lnSync(S)})(E('2000000111'));W=null;A.mdUp();T('wz.up',vWizard);W.data.file='bad';A.wNext();A.wSubmit();o.mdBad=!S.md.wps['2026-11'];
 W=null;A.mdUp();W.data.file='ok';A.wNext();A.wSubmit();o.mdUp=mdPct('2026-11')+':'+S.md.viol.length;
 const vl=S.md.viol.find(v=>v.eid==='2000000111');W=null;A.mdJust(vl.id);T('wz.just',vWizard);W.data.why='موظف جديد';A.wNext();A.wSubmit();o.mdLiu=vl.just.st;
 const vm=S.md.viol.find(v=>v.eid==='2000000110');W=null;A.mdJust(vm.id);W.data.why='موظف جديد';A.wNext();A.wSubmit();o.mdMarkWrong=vm.just.st;W=null;A.mdJust(vm.id);W.data.why='غياب عن العمل';A.wNext();A.wSubmit();o.mdMark=vm.just.st;A.mdResp(vm.id+'|acc');
 const va=S.md.viol.find(v=>v.eid==='2000000107');W=null;A.mdJust(va.id);W.data.why='إجازة بدون أجر';A.wNext();A.wSubmit();advance(3);o.mdAuto=va.just.st;o.mdPct=mdPct('2026-11');
 A.mdWallet('2000000107');o.mdW107=!!MB[0][3];closeModal();A.mdWallet('2000000109');MB[0][1]();closeModal();o.mdW109=E('2000000109').md.wallet;
 W=null;A.mdPay();T('wz.pay',vWizard);W.data.key='2026-12';A.wNext();A.wNext();Object.assign(W.data,{ot_e:'2000000101',ot_a:'500',de_e:'2000000110',de_a:'2000',de_r:'غياب'});A.wNext();o.mdFlags=mdFlags(W.data).map(f=>f.e.id.slice(-3)+':'+f.kind).join(',');T('wz.pay4',vWizard);A.wNext();o.mdPjBlock=W.gerr;mdFlags(W.data).forEach(f=>W.data['pj_'+f.e.id]='إجازة بدون أجر');A.wNext();A.wNext();A.wSubmit();
 const pr=S.md.prs[0];o.mdPr=pr.st+':'+pr.rows.length+':'+pr.total;o.mdDecWps=(S.md.wps['2026-12']||{}).src+':'+mdPct('2026-12');A.mdPr(pr.id);A.mdSlip(pr.id+'|2000000101');closeModal();
 W=null;A.mdOther();W.data.typ='مكافأة الأداء الوظيفي';A.wNext();Object.assign(W.data,{sel:['2000000101','1000000201'],amt:'1000'});A.wNext();A.wNext();A.wSubmit();o.mdOther=S.md.other.length;
 W=null;A.mdRole();Object.assign(W.data,{eid:'1000000202',email:'nora@example.com',role:'مدقق الرواتب'});A.wNext();A.wSubmit();o.mdRole=S.md.roles.length;
 o.mdTasks=TASKS.filter(t=>t.go.startsWith('#d/')).map(t=>t.ok()?1:0).join('');T('md.home2',MDV.home);T('md.viol2',MDV.viol);T('md.pay2',MDV.pay);T('mdTrain',vTrain);
 S=mig(seed());S.auth={acct:'md',uid:'1000000902'};advance(25);o.mdLate=!!(S.md.wps['2026-11']&&S.md.wps['2026-11'].late)+':'+mdPct('2026-11');T('md.home3',MDV.home);T('md.comp3',MDV.comp);T('md.viol3',MDV.viol);S.auth={acct:'biz',uid:'1000000902'}};

// Chamber of Commerce (الغرفة التجارية) simulator. Standalone page: loads after q7's body (build_cc.py).
document.head.insertAdjacentHTML('beforeend','<style>#app.cc .side a.on{box-shadow:inset -3px 0 0 #d9a3aa}.sv .pri{margin-top:8px}.ltr{direction:ltr;display:inline-block}</style>');
Object.assign(CH,{'معتمد':'g','مصدق':'g','ساري':'g'});
const CC_OK=['تعريف بالراتب','شهادة خبرة','عقد عمل','خطاب موجه لسفارة','خطاب تعريف لجهة خاصة'];
const CC_NO={'تفويض أجنبي بمراجعة الدوائر الحكومية':'تفويض الأجنبي بمراجعة الدوائر الحكومية من المستندات اللي ما تصدقها الغرفة.','ترجمة وثيقة حكومية':'الشهادات والوثائق الحكومية وترجمتها ما تتصدق في الغرفة.','عقد إعارة عمالة':'عقود إعارة العمالة وتأجيرها ما تتصدق في الغرفة.','تعريف صادر من منشأة ثانية':'التعريف الصادر من منشأة ما ينصدق من منشأة ثانية.'};
const CC_FEE=35,CC_RENEW=2000;
const ccName=id=>{const u=S.users.find(x=>x.id===id);if(u)return u.name;const e=E(id);return e?e.name:id};
const ccSigOk=id=>S.cc.sigs.some(s=>s.uid===id&&s.st==='معتمد');
const ccSubOk=()=>S.cc.exp>=S.day;
const ccPaidOk=(svc,amt)=>S.cc.paid.some(p=>p.svc===svc&&!p.used&&p.amt>=amt);
function ccUse(svc,amt){const p=S.cc.paid.find(x=>x.svc===svc&&!x.used&&x.amt>=amt);if(p){p.used=true;p.usedDay=S.day}}
function ccConds(rows){return '<ul class="conds">'+rows.map(r=>`<li class="${r[1]?'ok':'no'}"><span class="ci">${r[1]?'✓':'✗'}</span><span><b>${r[0]}</b>${r[2]?`<small>${esc(r[2])}</small>`:''}</span></li>`).join('')+'</ul>'}
const _migC=mig;mig=function(s){_migC(s);if(!s.cc)s.cc={memNo:'205874',cat:'الثالثة',exp:20,sigs:[{id:'SG1',uid:'1000000901',role:'صاحب الصلاحية',stamp:true,st:'معتمد',d:-400}],docs:[],dele:[],rej:[],paid:[],verified:false,seq:0};return s};
A.ccPay=x=>{const i=String(x).lastIndexOf('|'),svc=x.slice(0,i),amt=+x.slice(i+1),no=sadad();modal(`<h3>سداد: ${svc}</h3><div class="fld"><label>طريقة السداد</label><div class="rad"><label><input type="radio" name="cpm" checked> سداد</label><label><input type="radio" name="cpm" disabled> بطاقة (غير متاحة في المحاكي)</label></div></div>${dl([['رقم الفاتورة (وهمي)',no],['المبلغ',money(amt)+' ريال']])}<p class="note">في الواقع تسدد بالطريقة اللي تتيحها البوابة. هنا محاكاة بدون أي بيانات بنكية.</p>`,[['ادفع (محاكاة البنك)',()=>{S.cc.paid.unshift({svc,amt,sadad:no,d:S.day,used:false});log('سددت '+money(amt)+' ريال رسوم '+svc+' (محاكاة)');toast('تم السداد')}],['رجوع',X]])};
function ccFeeStep(svc,amtF,note){return{t:'الرسوم والسداد',v:()=>ccPaidOk(svc,amtF())?'':'سدّد الرسوم أول',f:[{k:'_fee',t:'html',html:()=>{const a=amtF(),ok=ccPaidOk(svc,a);return dl([['الخدمة',svc],['الرسوم',money(a)+' ريال'+(note?' ('+note+')':'')]])+(ok?'<p class="okm">✓ تم السداد</p>':`<button class="pri" data-a="ccPay" data-x="${svc}|${a}">سداد (محاكاة)</button>`)}}]}}
const ccCr=(back,name,title)=>[['#c/home','الرئيسية'],[back,name],[null,title]];
const ccSigners=()=>S.users.map(u=>({v:u.id,l:u.name+(ccSigOk(u.id)?'، توقيعه معتمد':'، توقيعه مو معتمد')})).concat(S.cc.sigs.filter(s=>!S.users.some(u=>u.id===s.uid)).map(s=>({v:s.uid,l:ccName(s.uid)+(s.st==='معتمد'?'، توقيعه معتمد':'، '+s.st)})));
A.ccAtt=()=>{if(!ccSubOk())return modal('<h3>اشتراكك في الغرفة منتهي</h3><p>جدّد الاشتراك أول، وبعدها صدّق المستند.</p><p class="note">في المحاكي: التصديق يحتاج اشتراك ساري.</p>',[['روح للاشتراك',()=>{location.hash='#c/sub'}],['إغلاق',X]]);
 startW({title:'تصديق مستند',svcName:'التصديقات',back:'#c/att',nav:'c/att',gk:'cc_att',crumbs:ccCr('#c/att','التصديقات','تصديق مستند'),init:{typ:'',eid:'',to:'إلى من يهمه الأمر',signer:'',orig:false,up:false},steps:[
 {t:'نوع المستند',v:d=>{if(CC_NO[d.typ]){if(!S.cc.rej.includes(d.typ))S.cc.rej.push(d.typ);return 'هذا المستند ما تصدقه الغرفة'}return ''},f:[{k:'typ',l:'نوع المستند',t:'radio',o:CC_OK.concat(Object.keys(CC_NO)),req:1,rr:1},{k:'_n',t:'html',html:d=>CC_NO[d.typ]?`<p class="erm">${CC_NO[d.typ]} شوف «دليل التصديق».</p>`:''}]},
 {t:'بيانات المستند',f:[{k:'eid',l:'الموظف المعني بالخطاب',t:'select',o:()=>S.emps.filter(e=>!e.left).map(e=>({v:e.id,l:e.name})),req:1},{k:'to',l:'موجه إلى',t:'text',req:1},
  {k:'signer',l:'الموقّع على الخطاب',t:'select',o:ccSigners,req:1,v:v=>ccSigOk(v)?'':'توقيع هذا الشخص مو معتمد في الغرفة. اعتمد توقيعه أول من «اعتماد التوقيع»'},{k:'orig',l:'التوقيع والختم أصليين على الخطاب، مو منسوخين ولا مصورين',t:'check',req:1}]},
 {t:'رفع المستند',f:[{k:'up',l:'رفعت المستند على ورق المنشأة الرسمي (رفع وهمي)',t:'check',req:1},{k:'_n',t:'html',html:()=>'<p class="note">مضمون الخطاب لازم يطابق بيانات المنشأة المسجلة في الغرفة.</p>'}]},
 ccFeeStep('تصديق مستند',()=>CC_FEE,'من البوابة الرقمية')],
 sum:d=>dl([['نوع المستند',d.typ],['الموظف',E(d.eid).name],['موجه إلى',d.to],['الموقّع',ccName(d.signer)],['الرسوم',CC_FEE+' ريال']]),submitL:'تقديم الطلب',
 submit:d=>{ccUse('تصديق مستند',CC_FEE);const doc={no:'ES'+(52000+(++S.cc.seq)),typ:d.typ,eid:d.eid,to:d.to,signer:d.signer,d:S.day};S.cc.docs.unshift(doc);log('صدّقت '+d.typ+' لـ'+E(d.eid).name+' ('+doc.no+')');save();
  return{t:'تم تصديق المستند',h:dl([['رقم الوثيقة',doc.no],['نوع المستند',doc.typ],['الحالة','مصدق']])+`<button class="pri" data-a="ccDoc" data-x="${doc.no}">عرض المستند المصدق</button><p class="note">تقدر تتحقق من الوثيقة برقمها من «الاستعلام عن الوثائق».</p>`,go:'#c/att',backL:'العودة إلى التصديقات'}}})};
function ccLetter(doc){const e=E(doc.eid),sal=(+e.basic||0)+(+e.hous||0)+(+e.trans||0),T={'تعريف بالراتب':`تشهد ${S.est.name} بأن ${e.name} يعمل لديها بمهنة ${e.prof}، وراتبه الشهري الإجمالي ${money(sal)} ريال، وأعطي هذا التعريف بناءً على طلبه.`,'شهادة خبرة':`تشهد ${S.est.name} بأن ${e.name} عمل لديها بمهنة ${e.prof}، وأعطيت هذي الشهادة بناءً على طلبه.`,'عقد عمل':`نسخة من عقد العمل بين ${S.est.name} و${e.name} بمهنة ${e.prof}.`,'خطاب موجه لسفارة':`نفيدكم بأن ${e.name} يعمل لدى ${S.est.name} بمهنة ${e.prof}، ونأمل تسهيل إجراءاته.`,'خطاب تعريف لجهة خاصة':`نعرّف بأن ${e.name} يعمل لدى ${S.est.name} بمهنة ${e.prof}.`};return T[doc.typ]||''}
A.ccDoc=no=>{const d=S.cc.docs.find(x=>x.no===no);if(!d)return;modal(`<div class="certd"><small>نموذج تدريبي</small><h3>${d.typ}</h3><p>${esc(d.to)}</p><p>${ccLetter(d)}</p>${dl([['الموقّع',ccName(d.signer)],['تاريخ التصديق',fmt(d.d)],['رقم الوثيقة',d.no],['رقم العضوية',S.cc.memNo]])}<p class="note">مصدق إلكترونياً (محاكاة). نموذج تدريبي ببيانات وهمية، وما له أي قيمة رسمية.</p></div>`,[['طباعة',()=>{print();return false}],['إغلاق',X]])};
A.ccSig=()=>startW({title:'اعتماد توقيع',svcName:'اعتماد التوقيع',back:'#c/sig',nav:'c/sig',gk:'cc_sig',crumbs:ccCr('#c/sig','اعتماد التوقيع','اعتماد توقيع'),init:{who:'',role:'مفوض بالتوقيع',form:false,stamp:false},steps:[
 {t:'بيانات المفوض',v:d=>S.cc.sigs.some(s=>s.uid===d.who&&s.st!=='مرفوض')?'هذا الشخص عنده توقيع معتمد أو طلب قيد المراجعة':'',f:[{k:'who',l:'الشخص',t:'select',o:()=>S.users.map(u=>({v:u.id,l:u.name+'، '+u.role})).concat(S.emps.filter(e=>e.saudi&&!e.left).map(e=>({v:e.id,l:e.name+'، موظف'}))),req:1},{k:'role',l:'الصفة',t:'radio',o:['صاحب الصلاحية','مفوض بالتوقيع'],req:1}]},
 {t:'النماذج',f:[{k:'form',l:'عبّيت «نموذج اعتماد توقيع» على الأوراق الرسمية للمنشأة كامل ودقيق (وهمي)',t:'check',req:1},{k:'stamp',l:'أضيف «نموذج اعتماد توقيع (كليشة)» للختم',t:'check'},{k:'_n',t:'html',html:()=>'<p class="note">في الواقع تسلم النموذج للموظف المختص في أحد فروع الغرفة أو مراكز الخدمات. هنا نحاكي التقديم.</p>'}]}],
 sum:d=>dl([['الشخص',ccName(d.who)],['الصفة',d.role],['الكليشة',d.stamp?'نعم':'لا']]),submitL:'تقديم الطلب',
 submit:d=>{const s={id:'SG'+(++S.cc.seq),uid:d.who,role:d.role,stamp:!!d.stamp,st:'قيد المراجعة',d:S.day};S.cc.sigs.push(s);log('قدّمت طلب اعتماد توقيع '+ccName(d.who));save();
  return{t:'تم تقديم الطلب',h:dl([['الشخص',ccName(d.who)],['الحالة','قيد المراجعة']])+'<p class="note">في المحاكي: الطلب يتراجع خلال يوم. قدّم الوقت من «تلميحات».</p>',go:'#c/sig',backL:'العودة إلى اعتماد التوقيع'}}});
A.ccDele=()=>startW({title:'تفويض موظف لإدارة الخدمات الإلكترونية',svcName:'تفويض الموظفين',back:'#c/dele',nav:'c/dele',gk:'cc_dele',crumbs:ccCr('#c/dele','تفويض الموظفين','تفويض موظف'),init:{eid:'',scope:[],form:false},steps:[
 {t:'بيانات الموظف',f:[{k:'eid',l:'الموظف',t:'select',o:()=>S.emps.filter(e=>!e.left).map(e=>({v:e.id,l:e.name})),req:1},{k:'scope',l:'الخدمات اللي يديرها',t:'checks',o:['التصديقات','الاشتراك والتجديد','الاستعلامات'],v:v=>(v||[]).length?'':'اختر خدمة وحدة على الأقل'},
  {k:'form',l:'عبّيت نموذج «تفويض موظف لإدارة الخدمات الإلكترونية» على ورق المنشأة الرسمي (وهمي)',t:'check',req:1},{k:'_n',t:'html',html:()=>'<p class="note">في الواقع تسلم النموذج في أحد الفروع أو مراكز الخدمات.</p>'}]}],
 sum:d=>dl([['الموظف',E(d.eid).name],['الخدمات',(d.scope||[]).join('، ')]]),submitL:'تقديم الطلب',
 submit:d=>{S.cc.dele.unshift({id:'DL'+(++S.cc.seq),eid:d.eid,scope:(d.scope||[]).slice(),st:'قيد المراجعة',d:S.day});log('قدّمت تفويض '+E(d.eid).name+' لإدارة الخدمات الإلكترونية');save();
  return{t:'تم تقديم التفويض',h:dl([['الموظف',E(d.eid).name],['الحالة','قيد المراجعة']])+'<p class="note">في المحاكي: يتراجع خلال يوم.</p>',go:'#c/dele',backL:'العودة إلى تفويض الموظفين'}}});
A.ccRenew=()=>startW({title:'تجديد الاشتراك',svcName:'الاشتراك',back:'#c/sub',nav:'c/sub',gk:'cc_sub',crumbs:ccCr('#c/sub','الاشتراك','تجديد الاشتراك'),init:{},steps:[
 {t:'بيانات الاشتراك',v:()=>S.est.crExp>S.day?'':'السجل التجاري لازم يكون ساري',f:[{k:'_i',t:'html',html:()=>dl([['رقم العضوية',S.cc.memNo],['الفئة',S.cc.cat+' (تدريبي)'],['ينتهي',fmt(S.cc.exp)],['السجل التجاري',S.est.cr]])+ccConds([['السجل التجاري ساري',S.est.crExp>S.day,'في المحاكي']])}]},
 ccFeeStep('تجديد الاشتراك',()=>CC_RENEW,'تدريبي، والرسوم الحقيقية حسب فئة الاشتراك')],
 sum:()=>dl([['رقم العضوية',S.cc.memNo],['ينتهي بعد التجديد',fmt(Math.max(S.cc.exp,S.day)+365)]]),submitL:'تجديد الاشتراك',
 submit:()=>{ccUse('تجديد الاشتراك',CC_RENEW);S.cc.exp=Math.max(S.cc.exp,S.day)+365;log('جددت اشتراك الغرفة لين '+fmt(S.cc.exp));save();
  return{t:'تم تجديد الاشتراك',h:dl([['رقم العضوية',S.cc.memNo],['ساري لين',fmt(S.cc.exp)]])+'<button class="pri" data-a="ccCert">عرض شهادة الاشتراك</button>',go:'#c/sub',backL:'العودة إلى الاشتراك'}}});
A.ccCert=()=>{S.cc.certSeen=true;modal(`<div class="certd"><small>نموذج تدريبي</small><h3>شهادة اشتراك</h3>${dl([['المنشأة',S.est.name],['رقم العضوية',S.cc.memNo],['السجل التجاري',S.est.cr],['الفئة',S.cc.cat+' (تدريبي)'],['حالة الاشتراك',ccSubOk()?'ساري':'منتهي'],['ينتهي',fmt(S.cc.exp)]])}<p class="note">نموذج تدريبي ببيانات وهمية، وما له أي قيمة رسمية.</p></div>`,[['طباعة',()=>{print();return false}],['إغلاق',X]])};
let CCQ={q:'',res:''};
A.ccVerify=()=>{const el=$('#ccq');if(el)CCQ.q=el.value;const q=(CCQ.q||'').trim().toUpperCase(),d=S.cc.docs.find(x=>x.no===q);
 if(d)S.cc.verified=true;CCQ.res=d?`<section class="card"><h3>✓ الوثيقة صحيحة</h3>${dl([['رقم الوثيقة',d.no],['النوع',d.typ],['المنشأة',S.est.name],['تاريخ التصديق',fmt(d.d)]])}</section>`:'<p class="erm">ما فيه وثيقة مصدقة بهذا الرقم.</p>'};
A.ccEst=x=>{if(x!=='main')return toast('المحاكي فيه اشتراك واحد للتدريب. اختر '+S.est.name,1);location.hash='#c/home'};
Object.assign(FACTS,{cc_att:['المعلومات هنا من موقع غرفة الشرقية الرسمي.','رسوم التصديق 35 ريال من البوابة الرقمية، و40 ريال من الفروع ومراكز الخدمات.','ما ينصدق الخطاب إذا التوقيع أو الختم منسوخ أو مصور، أو إذا مضمونه يختلف عن المسجل في الغرفة.','فيه مستندات ما تصدقها الغرفة أبداً، تلقاها في «دليل التصديق».'],
 cc_sig:['نموذج اعتماد التوقيع ونموذج اعتماد الختم (الكليشة) تعبيهم على الأوراق الرسمية للمنشأة كامل ودقيق، وتسلمهم للموظف المختص في أحد الفروع أو مراكز الخدمات.','الخطاب الموقّع من شخص توقيعه مو معتمد في الغرفة ما ينصدق.'],
 cc_dele:['«تفويض موظف لإدارة الخدمات الإلكترونية» نموذج من نماذج إدارة المشتركين، تعبيه على ورق المنشأة الرسمي وتسلمه في أحد الفروع أو مراكز الخدمات.'],
 cc_sub:['المنشأة اللي تقيدت في السجل التجاري بعد نفاذ نظام الغرف الجديد معفاة من رسوم الاشتراك 3 سنوات من تاريخ القيد، وفي السنة الرابعة والخامسة رسوم مخفضة.','حسب وزارة التجارة، الرسوم المخفضة 500 ريال للمؤسسات، و200 ريال للشركات اللي رأس مالها أقل من 375 ألف ريال وعمالها ما يزيدون عن 5.','اشتراك واحد في الغرفة يكفي مهما كان عدد الفروع، إذا كانت بنفس اسم السجل.','من 3 أبريل 2025 صار للمنشأة سجل تجاري واحد على مستوى المملكة، وانلغت سجلات الفروع.','من حقوق المشترك: مزايا العضوية وحضور الجمعية العمومية، وانتخاب مجلس إدارة الغرفة والترشح له، والحصول على تصريح فترة التخفيضات لمنشأته.'],
 cc_verify:['«الاستعلام عن الوثائق» موجود في صفحة دخول بوابة الغرفة، وتتحقق فيه من الوثيقة المصدقة برقمها.']});
Object.assign(GUIDE,{cc_home:[{t:'الدخول للبوابة',s:['ادخل «بوابة الأعمال» برقم الهوية وكلمة المرور، أو بالنفاذ الوطني الموحد','اختر الاشتراك','اختر الخدمة']}],
 cc_att:[{t:'التصديق الإلكتروني (خطوات عامة)',s:['سجّل الدخول بحساب المنشأة','اختر خدمة التصديق وحدد نوع المستند','ارفع المستند على ورق المنشأة الرسمي، بتوقيع وختم أصليين','سدّد الرسوم','حمّل المستند المصدق، وتقدر تتحقق منه من «الاستعلام عن الوثائق»']}],
 cc_sig:[{t:'اعتماد توقيع',s:['حمّل «نموذج اعتماد توقيع» من صفحة نماذج إدارة المشتركين','عبّه على الأوراق الرسمية للمنشأة كامل ودقيق','سلّمه للموظف المختص في أحد الفروع أو مراكز الخدمات']}],
 cc_dele:[{t:'تفويض موظف',s:['حمّل نموذج «تفويض موظف لإدارة الخدمات الإلكترونية»','عبّه على الأوراق الرسمية للمنشأة','سلّمه في أحد الفروع أو مراكز الخدمات']}],
 cc_sub:[{t:'تجديد الاشتراك (خطوات عامة)',s:['سجّل الدخول','اختر تجديد الاشتراك وراجع البيانات','سدّد الرسوم','اطبع شهادة الاشتراك']}],
 cc_verify:[{t:'الاستعلام عن الوثائق',s:['من صفحة دخول البوابة اضغط «الاستعلام عن الوثائق»','أدخل رقم الوثيقة','شوف نتيجة التحقق']}]});
const CC_NOT=['تفويض الأجنبي بمراجعة الدوائر الحكومية','استلام مبالغ نقدية أو شيكات باسم المندوب','خطابات الزيارة الموقعة من أجنبي، إلا إذا اسمه في السجل أو شريك في المنشأة','خطابات التفويض للجوازات إذا الموقّع أو المفوض أجنبي، إلا المستثمر أو المسجل اسمه في السجل','عقود بيع وشراء العقارات (مكانها كتابة العدل أو الموثقين)، إلا التنازل عن الأراضي الصناعية أو تأجيرها','الشهادات والوثائق الحكومية ومضامينها وترجمتها','عقود تأسيس الشركات الجديدة','الخطاب اللي مضمونه يختلف عن المسجل في الغرفة','التوقيع أو الختم المنسوخ أو المصور','الأوراق الفاضية من المضمون، إلا تفاويض قيادة السيارات لشركات تأجير السيارات المرخصة','التعريف الصادر من منشأة ومصدق من منشأة ثانية','خطابات المهن للأفراد، إلا العمالة المنزلية والرعاة والسائقين الخاصين','عقود إعارة العمالة وتأجيرها','التعريف والكفالة لأجنبي من غير صاحب عمله'];
const ccHead=(t,desc,act,key)=>crumbs([['#c/home','الرئيسية'],[null,t]])+`<div class="ph"><div><h1>${t}</h1><p class="sub">${desc}</p></div>${act?`<div class="pa">${act}</div>`:''}</div>`+aboutBox(key);
function ccAlerts(){const L=[],left=S.cc.exp-S.day;if(left<0)L.push(['red','اشتراك الغرفة منتهي من '+fmt(S.cc.exp)+'. جدّده عشان تصدق مستنداتك','#c/sub']);else if(left<=30)L.push(['amber','اشتراك الغرفة ينتهي '+fmt(S.cc.exp)+' (باقي '+left+' يوم)','#c/sub']);
 S.cc.sigs.filter(s=>s.st==='قيد المراجعة').forEach(s=>L.push(['amber','طلب اعتماد توقيع '+ccName(s.uid)+' قيد المراجعة','#c/sig']));
 if(!ccSigOk(S.auth&&S.auth.uid))L.push(['amber','توقيعك مو معتمد في الغرفة، فالخطابات اللي توقّعها ما تنصدق','#c/sig']);
 S.cc.dele.filter(x=>x.st==='قيد المراجعة').forEach(x=>L.push(['amber','تفويض '+E(x.eid).name+' قيد المراجعة','#c/dele']));return L}
const CCS=[['c/att','التصديقات','تصديق التعريف بالراتب وشهادات الخبرة والعقود','doc'],['c/sig','اعتماد التوقيع','تسجيل توقيع المفوضين والختم','key'],['c/sub','الاشتراك','تجديد الاشتراك وشهادة الاشتراك','cert'],['c/dele','تفويض الموظفين','تفويض موظف لإدارة الخدمات الإلكترونية','users'],['c/verify','الاستعلام عن الوثائق','التحقق من وثيقة مصدقة','search'],['c/guide','دليل التصديق','الرسوم والمستندات اللي ما تنصدق','scale']];
const CCX={};
CCX.home=()=>{const L=ccAlerts(),ok=ccSubOk(),pend=S.cc.sigs.filter(s=>s.st==='قيد المراجعة').length+S.cc.dele.filter(x=>x.st==='قيد المراجعة').length;
 return `<div class="ph"><div><h1>الرئيسية</h1><p class="sub">${S.est.name}، رقم العضوية ${S.cc.memNo}. <a href="#c/est">تغيير الاشتراك</a></p></div></div>
 <div class="tiles">${tile('الاشتراك',ok?'ساري':'منتهي','لين '+fmt(S.cc.exp),ok?(S.cc.exp-S.day<=30?'warn':''):'bad')}${tile('المستندات المصدقة',S.cc.docs.length)}${tile('التوقيعات المعتمدة',S.cc.sigs.filter(s=>s.st==='معتمد').length)}${tile('طلبات قيد المراجعة',pend,'',pend?'warn':'')}</div>
 <h2 class="sh">تحتاج إجراء</h2>${L.length?`<ul class="al">${L.map(a=>`<li class="${a[0]}"><a href="${a[2]}">${esc(a[1])}</a></li>`).join('')}</ul>`:'<p class="empty">ما فيه شي معلّق.</p>'}
 <h2 class="sh">الخدمات</h2><div class="svs">${CCS.map(s=>`<a class="sv" href="#${s[0]}"><span class="si">${ic(s[3])}</span><span><b>${s[1]}</b><small>${s[2]}</small></span></a>`).join('')}</div>`};
CCX.att=()=>ccHead('التصديقات','صدّق خطابات المنشأة ومستنداتها للجهات الخارجية.',`<button class="pri" data-a="ccAtt">تصديق مستند</button>`,'cc_att')+(S.cc.docs.length?`<div class="tw"><table class="tb"><thead><tr><th>رقم الوثيقة</th><th>النوع</th><th>الموظف</th><th>الموقّع</th><th>التاريخ</th><th>الإجراءات</th></tr></thead><tbody>${S.cc.docs.map(d=>`<tr><td><span dir="ltr">${d.no}</span></td><td>${d.typ}</td><td>${E(d.eid).name}</td><td>${ccName(d.signer)}</td><td>${fmt(d.d)}</td><td><button class="lnk" data-a="ccDoc" data-x="${d.no}">عرض</button></td></tr>`).join('')}</tbody></table></div>`:'<p class="empty">ما صدقت أي مستند للحين.</p>');
CCX.sig=()=>ccHead('اعتماد التوقيع','اللي توقيعهم معتمد في الغرفة، تنصدق الخطابات اللي يوقعونها.',`<button class="pri" data-a="ccSig">اعتماد توقيع</button>`,'cc_sig')+`<div class="tw"><table class="tb"><thead><tr><th>الشخص</th><th>الصفة</th><th>الكليشة</th><th>تاريخ الطلب</th><th>الحالة</th></tr></thead><tbody>${S.cc.sigs.map(s=>`<tr><td>${esc(ccName(s.uid))}</td><td>${s.role}</td><td>${s.stamp?'معتمدة':'-'}</td><td>${fmt(s.d)}</td><td>${chip(s.st)}</td></tr>`).join('')}</tbody></table></div>`;
CCX.sub=()=>{const ok=ccSubOk();return ccHead('الاشتراك','بيانات اشتراك المنشأة في الغرفة، وتجديده.',`<button class="pri" data-a="ccRenew">تجديد الاشتراك</button><button data-a="ccCert">شهادة الاشتراك</button>`,'cc_sub')+`<section class="card">${dl([['المنشأة',S.est.name],['رقم العضوية',S.cc.memNo],['السجل التجاري',S.est.cr],['الفئة',S.cc.cat+' (تدريبي)'],['الحالة',ok?'سارية':'منتهية'],['ينتهي',fmt(S.cc.exp)]])}</section>`};
CCX.dele=()=>ccHead('تفويض الموظفين','الموظفين المفوضين بإدارة الخدمات الإلكترونية للمنشأة.',`<button class="pri" data-a="ccDele">تفويض موظف</button>`,'cc_dele')+(S.cc.dele.length?`<div class="tw"><table class="tb"><thead><tr><th>الموظف</th><th>الخدمات</th><th>التاريخ</th><th>الحالة</th></tr></thead><tbody>${S.cc.dele.map(x=>`<tr><td>${E(x.eid).name}</td><td>${x.scope.join('، ')}</td><td>${fmt(x.d)}</td><td>${chip(x.st)}</td></tr>`).join('')}</tbody></table></div>`:'<p class="empty">ما فيه موظفين مفوضين.</p>');
CCX.verify=()=>ccHead('الاستعلام عن الوثائق','تحقق من وثيقة مصدقة برقمها.','','cc_verify')+`<section class="card"><div class="fld"><label for="ccq">رقم الوثيقة</label><input id="ccq" type="text" dir="ltr" placeholder="ES52001" value="${esc(CCQ.q)}"></div><button class="pri" data-a="ccVerify">استعلام</button></section>${CCQ.res}`;
CCX.guide=()=>ccHead('دليل التصديق','الرسوم، والمستندات اللي ما تصدقها الغرفة (من موقع غرفة الشرقية).','','')+`<section class="card">${dl([['من البوابة الرقمية','35 ريال'],['من الفروع ومراكز الخدمات','40 ريال']])}</section><h2 class="sh">مستندات ما تنصدق</h2><ul class="al">${CC_NOT.map(x=>`<li class="amber"><span>${x}</span></li>`).join('')}</ul>`;
function vCcEst(){return `<div class="gate"><div class="gcard"><span class="logo big">غ</span><h1>اختيار الاشتراك</h1><p class="sub">اختر اشتراك المنشأة اللي بتشتغل عليه.</p><div class="gopts"><button data-a="ccEst" data-x="main"><b>${S.est.name}</b><small>رقم العضوية ${S.cc.memNo} (وهمي)</small></button><button data-a="ccEst" data-x="sis"><b>${SIS.name}</b><small>اشتراك ثاني، للعرض في المحاكي</small></button></div><button class="lnk" data-a="logout">خروج</button></div></div>`}
const CNAV=[['c/home','الرئيسية','home'],['c/att','التصديقات','doc'],['c/sig','اعتماد التوقيع','key'],['c/sub','الاشتراك','cert'],['c/dele','تفويض الموظفين','users'],['c/verify','الاستعلام عن الوثائق','search'],['c/guide','دليل التصديق','scale']];
const TAPE_CC='<div class="tape">بيئة تدريب ببيانات وهمية. غير تابعة لأي غرفة تجارية ولا لأي جهة حكومية، ولا تدخل فيها أي بيانات حقيقية.</div>';
function ccShell(v){const [r,x]=route().split('/'),nk=r==='wizard'?(W&&W.cfg.nav||'c/home'):'c/'+(x||'home'),u=me(),cnt=ccAlerts().length;
 return `<header class="top"><button class="mb" data-a="nav" aria-label="القائمة">${ic('menu')}</button><a class="brand" href="#c/home"><span class="logo">غ</span><span><b>محاكاة الغرفة التجارية</b><small>بوابة الأعمال للمشتركين، بيئة تدريب</small></span></a>
 <div class="tr"><span class="estc"><span class="si" style="width:28px;height:28px">${ic('building')}</span><span><b>${S.est.name}</b><small>رقم العضوية ${S.cc.memNo}</small></span></span><a class="bell" href="#c/home" aria-label="التنبيهات">${ic('bell')}${cnt?`<i>${cnt}</i>`:''}</a><span class="who"><span class="av">${esc(u.name.replace(/[()]/g,'').trim().slice(0,1))}</span><span class="wn"><b>${esc(u.name)}</b><small>مستخدم البوابة</small></span></span><button class="out" data-a="logout">خروج</button></div></header>${TAPE_CC}
 <div class="lay"><nav class="side${NAVOPEN?' open':''}" aria-label="قائمة الغرفة">${CNAV.map(n=>`<a href="#${n[0]}" class="${nk===n[0]?'on':''}">${ic(n[2])}<span>${n[1]}</span></a>`).join('')}</nav>${NAVOPEN?'<div class="scrim" data-a="nav"></div>':''}
 <main id="mn">${v}<p class="foot">محاكاة تعليمية ببيانات وهمية. غير تابعة لأي غرفة تجارية أو جهة حكومية. الأرقام المكتوب عندها «تدريبي» مو رسمية.</p></main></div>
 <button class="trb" data-a="tr" aria-expanded="${TROPEN}">تلميحات</button>${vTrain()}`}
const _rC=render;render=function(){const app=$('#app'),cc=!!(S.auth&&S.auth.acct==='cc');if(app)app.className=cc||(!S.auth&&NF&&NF.acct==='cc')?'cc':'';
 if(!cc)return _rC();const [r,x]=route().split('/');
 if(r==='wizard'&&W){app.innerHTML=ccShell(vWizard());return}
 if(r!=='c'){location.replace('#c/home');return}
 if(x==='est'){app.innerHTML=vCcEst();return}
 app.innerHTML=ccShell((CCX[x]||CCX.home)())};
const _vnC=vNafath;vNafath=function(){if(!NF||NF.acct!=='cc')return _vnC();NF.acct='biz';let h;try{h=_vnC()}finally{NF.acct='cc'}return h.replace(/محاكاة قوى أعمال/g,'محاكاة الغرفة التجارية').replace(/قوى أعمال/g,'بوابة أعمال الغرفة')};
const _lgC=login;login=function(acct,uid){if(acct!=='cc')return _lgC(acct,uid);S.auth={acct,uid};NF=null;track();save();location.hash='#c/est'};
const _gtC=A.goTask;A.goTask=i=>{const t=TASKS[+i];if(!t||!t.go.startsWith('#c/'))return _gtC(i);TROPEN=false;W=null;if(!S.auth||S.auth.acct!=='cc')S.auth={acct:'cc',uid:'1000000902'};save();if(location.hash===t.go)render();else location.hash=t.go};
const _gfC=guideFor;guideFor=function(){const [r,x]=route().split('/');if(r!=='c')return _gfC();const g=GUIDE['cc_'+(x||'home')];return g?`<section><h4>خطوات الشرح لهذي الصفحة</h4>${g.map(fl=>`<div class="flow"><b>${fl.t}</b><ol>${fl.s.map(s=>`<li>${s}</li>`).join('')}</ol></div>`).join('')}</section>`:''};
const _advC=advance;advance=function(n){_advC(n);if(!S.cc)return;
 S.cc.sigs.forEach(s=>{if(s.st==='قيد المراجعة'&&S.day-s.d>=1){s.st='معتمد';log('انعتمد توقيع '+ccName(s.uid)+' في الغرفة')}});
 S.cc.dele.forEach(x=>{if(x.st==='قيد المراجعة'&&S.day-x.d>=1){x.st='معتمد';log('انعتمد تفويض '+E(x.eid).name+'')}});track()};
TASKS.push({t:'صدّق تعريف بالراتب لموظف، موقّع من المدير',h:'التصديقات ← تصديق مستند. المدير توقيعه معتمد في الغرفة.',go:'#c/att',ok:()=>S.cc.docs.some(d=>d.typ==='تعريف بالراتب')},
 {t:'اعرف ليش ما ينصدق «تفويض أجنبي بمراجعة الدوائر الحكومية»',h:'جرّب تختاره في تصديق مستند، وبعدها شوف «دليل التصديق».',go:'#c/att',ok:()=>S.cc.rej.length>0},
 {t:'اعتمد توقيعك في الغرفة',h:'اعتماد التوقيع ← اعتماد توقيع. وبعدها قدّم الوقت يوم من «تلميحات».',go:'#c/sig',ok:()=>ccSigOk('1000000902')},
 {t:'صدّق شهادة خبرة موقّعة منك',h:'بعد ما يعتمد توقيعك، صدّق شهادة خبرة وأنت الموقّع.',go:'#c/att',ok:()=>S.cc.docs.some(d=>d.typ==='شهادة خبرة'&&d.signer==='1000000902')},
 {t:'جدّد اشتراك الغرفة قبل ما ينتهي',h:'الاشتراك ← تجديد الاشتراك، وسدّد الرسوم (تدريبية)، واطبع الشهادة.',go:'#c/sub',ok:()=>S.cc.exp>300},
 {t:'تحقق من وثيقة مصدقة',h:'الاستعلام عن الوثائق ← أدخل رقم وثيقة صدقتها.',go:'#c/verify',ok:()=>!!S.cc.verified});
const _stC=selftest2;selftest2=function(o,T){_stC(o,T);
 S=mig(seed());S.auth=null;NF={acct:'cc',uid:null,stage:'pick'};T('ccNafath',vNafath);NF.uid='1000000902';A.nfGo();T('ccNafathNum',vNafath);o.ccNum=NF.stage;
 S.auth={acct:'cc',uid:'1000000902'};T('ccEst',vCcEst);Object.keys(CCX).forEach(k=>T('cc.'+k,CCX[k]));T('ccShell',()=>ccShell('<p>x</p>'));
 W=null;A.ccAtt();T('wz.att',vWizard);W.data.typ='تفويض أجنبي بمراجعة الدوائر الحكومية';A.wNext();o.ccRej=W.gerr+':'+S.cc.rej.length;
 W.data.typ='تعريف بالراتب';A.wNext();Object.assign(W.data,{eid:'2000000101',signer:'1000000902',orig:true});A.wNext();o.ccSigBlock=W.err.signer||'';
 W.data.signer='1000000901';A.wNext();W.data.up=true;A.wNext();A.wNext();o.ccFeeBlock=W.gerr;A.ccPay('تصديق مستند|35');MB[0][1]();closeModal();A.wNext();A.wSubmit();o.ccDoc=S.cc.docs.length;A.ccDoc(S.cc.docs[0].no);closeModal();
 W=null;A.ccSig();Object.assign(W.data,{who:'1000000902',role:'مفوض بالتوقيع'});A.wNext();W.data.form=true;A.wNext();A.wSubmit();o.ccSigReq=S.cc.sigs.find(s=>s.uid==='1000000902').st;advance(1);o.ccSigOk=S.cc.sigs.find(s=>s.uid==='1000000902').st;
 W=null;A.ccAtt();W.data.typ='شهادة خبرة';A.wNext();Object.assign(W.data,{eid:'1000000201',signer:'1000000902',orig:true});A.wNext();W.data.up=true;A.wNext();A.ccPay('تصديق مستند|35');MB[0][1]();closeModal();A.wNext();A.wSubmit();o.ccDoc2=S.cc.docs.length;
 W=null;A.ccRenew();A.wNext();A.ccPay('تجديد الاشتراك|'+CC_RENEW);MB[0][1]();closeModal();A.wNext();A.wSubmit();o.ccExp=S.cc.exp;A.ccCert();closeModal();
 CCQ.q=S.cc.docs[0].no;A.ccVerify();o.ccVer=S.cc.verified;CCQ.q='XX1';A.ccVerify();o.ccVerBad=CCQ.res.includes('ما فيه');
 W=null;A.ccDele();Object.assign(W.data,{eid:'1000000202',scope:['التصديقات'],form:true});A.wNext();A.wSubmit();o.ccDele=S.cc.dele.length;
 o.ccTasks=TASKS.filter(t=>t.go.startsWith('#c/')).map(t=>t.ok()?1:0).join('');T('cc.att2',CCX.att);T('cc.sig2',CCX.sig);T('cc.verify2',CCX.verify);
 S=mig(seed());S.auth={acct:'cc',uid:'1000000902'};advance(25);o.ccExpired=CCX.home().includes('منتهي');W=null;A.ccAtt();o.ccBlocked=!W;closeModal();T('cc.home2',CCX.home);T('ccTrain',vTrain);S.auth={acct:'biz',uid:'1000000902'}};

// Balady (بلدي) simulator: commercial licenses + health certificates. Standalone page: loads after q7's body (build_bl.py).
document.head.insertAdjacentHTML('beforeend','<style>#app.bl .side a.on{box-shadow:inset -3px 0 0 #9cc7dc}.sms{background:#f4f6f8;border:1px solid #d9dee3;border-radius:12px;padding:10px 12px;margin:10px 0}</style>');
Object.assign(CH,{'منتهية':'r','قيد المعالجة':'','بانتظار السداد':'','غير مسددة':'r'});
const BL_ACTS={'مكتب إداري':{inst:true,cd:false},'ورشة صيانة معدات صناعية':{inst:false,cd:true},'مستودع':{inst:true,cd:true},'مقصف داخل منشأة':{inst:false,cd:false,food:true}};
const BL_CD=300,BL_HC=50,BL_LATE=1000;
const blFee=a=>Math.max(1000,Math.round((+a||0)*8));
const blLoc=id=>{const l=S.locs.find(x=>x.id===id);return l?l.name:id==='KH'?'الخبر: مستودع':id};
const blLicSt=l=>l.st==='ملغاة'?'ملغاة':l.st==='قيد المعالجة'?'قيد المعالجة':l.exp<S.day?'منتهية':l.exp-S.day<=30?'تنتهي قريب':'سارية';
const blLicValid=no=>{const l=S.bl.lic.find(x=>x.no===no);return !!l&&l.st==='سارية'&&l.exp>=S.day};
const blReqOk=()=>S.bl.lease>=S.day&&S.bl.safety>=S.day;
const blPaidOk=(svc,amt)=>S.bl.paid.some(p=>p.svc===svc&&!p.used&&p.amt>=amt);
function blUse(svc,amt){const p=S.bl.paid.find(x=>x.svc===svc&&!x.used&&x.amt>=amt);if(p){p.used=true;p.usedDay=S.day}}
function blReq(svc,ref,st,days,apply){const n=++S.bl.seq,r={no:String(30500000+n*41),svc,ref,d:S.day,st,due:days!=null?S.day+days:null,apply:apply||null};S.bl.req.unshift(r);return r}
const blSms=no=>`<div class="sms"><small>رسالة نصية (محاكاة)</small><p>تم استلام طلبك رقم ${no} في منصة بلدي.</p></div>`;
function blConds(rows){return '<ul class="conds">'+rows.map(r=>`<li class="${r[1]?'ok':'no'}"><span class="ci">${r[1]?'✓':'✗'}</span><span><b>${r[0]}</b>${r[2]?`<small>${esc(r[2])}</small>`:''}${!r[1]&&r[3]?` <button class="lnk fx" data-a="${r[3].a}" data-x="${r[3].x||''}">${r[3].l}</button>`:''}</span></li>`).join('')+'</ul>'}
function blSadad(title,amt,onPay){const no=sadad();modal(`<h3>${title}</h3><div class="fld"><label>طريقة السداد</label><div class="rad"><label><input type="radio" name="bpm" checked> سداد</label><label><input type="radio" name="bpm" disabled> بطاقة (غير متاحة في المحاكي)</label></div></div>${dl([['رقم الفاتورة (وهمي)',no],['المبلغ',money(amt)+' ريال (تدريبي)']])}<p class="note">في الواقع تسدد الفاتورة من تطبيق بنكك عن طريق «سداد».</p>`,[['ادفع (محاكاة البنك)',()=>{onPay(no);log('سددت '+money(amt)+' ريال: '+title+' (محاكاة)');toast('تم السداد')}],['رجوع',X]])}
A.blPay=x=>{const i=String(x).lastIndexOf('|'),svc=x.slice(0,i),amt=+x.slice(i+1);blSadad(svc,amt,no=>S.bl.paid.unshift({svc,amt,sadad:no,d:S.day,used:false}))};
function blFeeStep(svcF,amtF,note){const sv=d=>typeof svcF==='function'?svcF(d):svcF;return{t:'الرسوم والسداد',v:d=>blPaidOk(sv(d),amtF(d))?'':'سدّد الرسوم أول',f:[{k:'_fee',t:'html',html:d=>{const s=sv(d),a=amtF(d),ok=blPaidOk(s,a);return dl([['الفاتورة',s],['المبلغ',money(a)+' ريال'+(note?' ('+note+')':'')]])+(ok?'<p class="okm">✓ تم السداد</p>':`<button class="pri" data-a="blPay" data-x="${s}|${a}">سداد (محاكاة)</button>`)}}]}}
const _migB=mig;mig=function(s){_migB(s);if(!s.bl)s.bl={lic:[{no:'4512309871',name:'الفرع الرئيسي: مكتب وورشة',act:'ورشة صيانة معدات صناعية',loc:'L1',area:420,exp:25,st:'سارية'},{no:'4512309872',name:'كافتيريا الموظفين',act:'مقصف داخل منشأة',loc:'L1',area:60,exp:300,st:'سارية'},{no:'4512309873',name:'مستودع الخبر (مغلق)',act:'مستودع',loc:'KH',area:800,exp:150,st:'سارية'}],
 hc:[{no:'HC-71001',eid:'2000000107',lic:'4512309872',exp:-8},{no:'HC-71002',eid:'2000000109',lic:'4512309872',exp:200}],cafe:['2000000107','2000000109','2000000106'],med:{'2000000107':true},edu:{'2000000107':true,'2000000109':true},safety:-3,lease:400,req:[],viol:[],paid:[],printed:[],seq:0};return s};
const blCr=(back,name,title)=>[['#b/home','الرئيسية'],[back,name],[null,title]];
A.blSafety=()=>{S.bl.safety=S.day+365;log('صدرت شهادة أدوات سلامة من شركة سلامة معتمدة (محاكاة)');save()};
A.blMed=id=>{S.bl.med[id]=true;log(E(id).name+' سوى الكشف الطبي في مركز صحي معتمد (محاكاة)');save()};
A.blEdu=id=>{S.bl.edu[id]=true;log(E(id).name+' اجتاز اختبار التثقيف الصحي (محاكاة)');save()};
A.blRenew=no=>{const l=S.bl.lic.find(x=>x.no===no);if(!l||l.st!=='سارية')return toast('الرخصة لازم تكون قائمة عشان تجددها',1);const cd=BL_ACTS[l.act].cd,svM='الرسوم البلدية: تجديد '+l.no,svC='رسوم الدفاع المدني: '+l.no,amt=d=>blFee(d.mod?d.area:l.area);
 const steps=[{t:'بيانات الرخصة',f:[{k:'_i',t:'html',html:()=>dl([['رقم الرخصة',l.no],['الاسم',l.name],['النشاط',l.act],['الموقع',blLoc(l.loc)],['المساحة',l.area+' م²'],['تنتهي',fmt(l.exp)]])+(l.exp<S.day?'<p class="erm">الرخصة منتهية. شوف «المخالفات البلدية»، فالتأخير في التجديد عليه غرامة.</p>':'')},{k:'mod',l:'تجديد مع تعديل بيانات الرخصة (المساحة)',t:'check',rr:1},{k:'area',l:'المساحة الجديدة (م²)',t:'number',show:d=>!!d.mod,req:1,rr:1,v:v=>+v>0?'':'أدخل المساحة'}]},
  {t:'المتطلبات',v:()=>blReqOk()?'':'المتطلبات ناقصة',f:[{k:'_c',t:'html',html:()=>blConds([['عقد الإيجار أو الصك أو عقد الاستثمار ساري',S.bl.lease>=S.day,'ينتهي '+fmt(S.bl.lease)],['شهادة أدوات سلامة أو تقرير فني معتمد لدى الدفاع المدني',S.bl.safety>=S.day,S.bl.safety>=S.day?'تنتهي '+fmt(S.bl.safety):'انتهت '+fmt(S.bl.safety),{a:'blSafety',l:'محاكاة: إصدار شهادة أدوات سلامة من شركة سلامة'}],['عقد النظافة (اختياري حسب التعاقد ونوع النشاط)',true]])}]}];
 if(cd)steps.push(blFeeStep(svC,()=>BL_CD,'تدريبي، فاتورة مستقلة وتنسدد أول'));steps.push(blFeeStep(svM,amt,'تدريبي'));
 startW({title:'تجديد رخصة تجارية',svcName:'إدارة الرخص',back:'#b/lic',nav:'b/lic',gk:'bl_lic',crumbs:blCr('#b/lic','إدارة الرخص','تجديد رخصة تجارية'),init:{mod:false,area:l.area},steps,
 sum:d=>dl([['الرخصة',l.no],['المساحة',(d.mod?d.area:l.area)+' م²'],['تنتهي بعد التجديد',fmt(Math.max(l.exp,S.day)+365)]]),submitL:'تجديد الرخصة',
 submit:d=>{if(cd)blUse(svC,BL_CD);blUse(svM,amt(d));if(d.mod)l.area=+d.area;l.exp=Math.max(l.exp,S.day)+365;const r=blReq('تجديد رخصة تجارية',l.no,'مكتمل');log('جددت الرخصة التجارية '+l.no+' لين '+fmt(l.exp));save();
  return{t:'تم تجديد الرخصة',h:blSms(r.no)+dl([['رقم الرخصة',l.no],['تنتهي',fmt(l.exp)]])+`<button class="pri" data-a="blLicDoc" data-x="${l.no}">عرض الرخصة</button>`,go:'#b/lic',backL:'العودة إلى إدارة الرخص'}}})};
const blNewSv=k=>(k==='cd'?'رسوم الدفاع المدني: رخصة جديدة':'الرسوم البلدية: رخصة جديدة');
A.blIssue=()=>startW({title:'إصدار رخصة تجارية',svcName:'إدارة الرخص',back:'#b/lic',nav:'b/lic',gk:'bl_lic',crumbs:blCr('#b/lic','إدارة الرخص','إصدار رخصة تجارية'),init:{act:'',area:'',loc:'',name:'',sign:true,c1:false,c2:false,c3:false,c4:false,c5:false},steps:[
 {t:'السجل والنشاط والمساحة',f:[{k:'_cr',t:'html',html:()=>dl([['السجل التجاري',S.est.cr],['المنشأة',S.est.name]])},{k:'act',l:'النشاط',t:'radio',o:Object.keys(BL_ACTS).map(a=>({v:a,l:a+(BL_ACTS[a].inst?' (فوري)':' (غير فوري)')})),req:1,rr:1},{k:'area',l:'المساحة (م²)',t:'number',req:1,rr:1,v:v=>+v>0?'':'أدخل المساحة'},{k:'_n',t:'html',html:()=>'<p class="note">في المحاكي: تصنيف النشاط فوري أو غير فوري تدريبي. في الواقع يحدده بلدي حسب النشاط والموقع، وتعرف اشتراطاته من «الاستعلام عن اشتراطات الأنشطة البلدية».</p>'}]},
 {t:'الموقع وتفاصيل المحل',f:[{k:'loc',l:'الموقع',t:'select',o:()=>S.locs.map(l=>({v:l.id,l:l.name})),req:1},{k:'name',l:'اسم المحل أو الفرع',t:'text',req:1},{k:'sign',l:'للمحل لوحة خارجية',t:'check'}]},
 {t:'المتطلبات',f:[{k:'c1',l:'صورة خارجية للمحل تبين اللوحة (رفع وهمي)',t:'check',req:1},{k:'c2',l:'عقد الإيجار أو الصك أو عقد الاستثمار (رفع وهمي)',t:'check',req:1},{k:'c3',l:'عقد النظافة (اختياري حسب التعاقد ونوع النشاط)',t:'check'},{k:'c4',l:'فاتورة أدوات السلامة أو تقرير سلامة من الدفاع المدني (رفع وهمي)',t:'check',req:1,show:d=>!!(BL_ACTS[d.act]||{}).inst},{k:'c5',l:'صورة رخصة البناء (رفع وهمي)',t:'check',req:1}]},
 {t:'الرسوم',v:d=>{const a=BL_ACTS[d.act]||{};if(!a.inst)return '';if(a.cd&&!blPaidOk(blNewSv('cd'),BL_CD))return 'سدّد رسوم الدفاع المدني أول';return blPaidOk(blNewSv('m'),blFee(d.area))?'':'سدّد الرسوم البلدية'},f:[{k:'_f',t:'html',html:d=>{const a=BL_ACTS[d.act]||{};if(!a.inst)return '<p class="note">النشاط غير فوري: بينرسل الطلب للبلدية، وبعد الموافقة تسدد الرسوم من «إدارة الطلبات».</p>';const cdOk=!a.cd||blPaidOk(blNewSv('cd'),BL_CD),mOk=blPaidOk(blNewSv('m'),blFee(d.area));
  return (a.cd?dl([['فاتورة رسوم الدفاع المدني',BL_CD+' ريال (تدريبي)']])+(cdOk?'<p class="okm">✓ انسددت رسوم الدفاع المدني</p>':`<button class="pri" data-a="blPay" data-x="${blNewSv('cd')}|${BL_CD}">سدّد رسوم الدفاع المدني (محاكاة)</button>`):'')+(cdOk?dl([['فاتورة الرسوم البلدية',money(blFee(d.area))+' ريال (تدريبي)']])+(mOk?'<p class="okm">✓ انسددت الرسوم البلدية</p>':`<button class="pri" data-a="blPay" data-x="${blNewSv('m')}|${blFee(d.area)}">سدّد الرسوم البلدية (محاكاة)</button>`):'<p class="note">حالة الطلب: بانتظار سداد رسوم الدفاع المدني. الفاتورة البلدية تطلع بعدها.</p>')}}]}],
 sum:d=>dl([['النشاط',d.act],['المساحة',d.area+' م²'],['الموقع',blLoc(d.loc)],['اسم المحل',d.name]]),submitL:'تقديم الطلب',
 submit:d=>{const a=BL_ACTS[d.act],l={no:String(4512309874+S.bl.seq),name:d.name,act:d.act,loc:d.loc,area:+d.area,exp:0,st:'قيد المعالجة'};S.bl.lic.push(l);let r;
  if(a.inst){if(a.cd)blUse(blNewSv('cd'),BL_CD);blUse(blNewSv('m'),blFee(d.area));l.st='سارية';l.exp=S.day+365;r=blReq('إصدار رخصة تجارية',l.no,'مكتمل');log('أصدرت رخصة تجارية '+l.no+' ('+d.act+')');save();
   return{t:'تم إصدار الرخصة',h:blSms(r.no)+dl([['رقم الرخصة',l.no],['تنتهي',fmt(l.exp)]])+'<p class="note">ويطلع معها تصريح السلامة من الدفاع المدني للأنشطة المعتمدة.</p>',go:'#b/lic',backL:'العودة إلى إدارة الرخص'}}
  r=blReq('إصدار رخصة تجارية',l.no,'قيد المراجعة',3,{k:'issue',no:l.no});log('أرسلت طلب رخصة تجارية للبلدية ('+d.act+')');save();
  return{t:'انرسل الطلب للبلدية',h:blSms(r.no)+dl([['رقم الطلب',r.no],['الحالة','قيد المراجعة']])+'<p class="note">في المحاكي: البلدية توافق خلال 3 أيام، وبعدها تسدد الرسوم من «إدارة الطلبات».</p>',go:'#b/req',backL:'روح لإدارة الطلبات'}}});
A.blReqPay=no=>{const r=S.bl.req.find(x=>x.no===no);if(!r||r.st!=='بانتظار السداد')return;const l=S.bl.lic.find(x=>x.no===r.ref),a=BL_ACTS[l.act],svC='رسوم الدفاع المدني: '+l.no;
 if(a.cd&&!blPaidOk(svC,BL_CD))return blSadad('فاتورة رسوم الدفاع المدني: '+l.no,BL_CD,n=>S.bl.paid.unshift({svc:svC,amt:BL_CD,sadad:n,d:S.day,used:false}));
 blSadad('الرسوم البلدية: إصدار '+l.no,blFee(l.area),()=>{if(a.cd)blUse(svC,BL_CD);l.st='سارية';l.exp=S.day+365;r.st='مكتمل';log('صدرت الرخصة التجارية '+l.no)})};
A.blCancel=no=>{const l=S.bl.lic.find(x=>x.no===no);if(!l||l.st==='ملغاة'||l.st==='قيد المعالجة')return;const inst=BL_ACTS[l.act].inst;
 startW({title:'إلغاء رخصة نشاط تجاري',svcName:'إدارة الرخص',back:'#b/lic',nav:'b/lic',gk:'bl_lic',crumbs:blCr('#b/lic','إدارة الرخص','إلغاء رخصة نشاط تجاري'),init:{cap:'',why:'',proof:false},steps:[
 {t:'صفة مقدم الطلب والرخصة',f:[{k:'cap',l:'صفة مقدم الطلب',t:'radio',o:['مالك المنشأة','مفوض عن المنشأة'],req:1},{k:'_l',t:'html',html:()=>dl([['الرخصة',l.no],['الاسم',l.name],['الحالة',blLicSt(l)]])}]},
 {t:'بيانات الطلب',f:[{k:'why',l:'سبب الإلغاء',t:'radio',o:['إغلاق النشاط','نقل النشاط لموقع ثاني','سبب آخر'],req:1},{k:'proof',l:'أرفقت ما يثبت إغلاق النشاط (رفع وهمي)',t:'check',req:1,show:()=>!inst},{k:'_n',t:'html',html:()=>'<p class="note">بعد الإلغاء، تنلغي التصاريح المرتبطة بالرخصة تلقائياً. وما فيه رسوم إلغاء في المحاكي.</p>'+(inst?'':'<p class="note">في المحاكي: هذا النشاط إلغاؤه غير فوري، فيحتاج مرفقات تثبت الإغلاق.</p>')}]}],
 sum:d=>dl([['الرخصة',l.no],['السبب',d.why]]),submitL:'تقديم الطلب',
 submit:d=>{l.st='ملغاة';l.cancelDay=S.day;const r=blReq('إلغاء رخصة نشاط تجاري',l.no,'مكتمل');log('ألغيت الرخصة التجارية '+l.no+' ('+d.why+')');save();return{t:'تم إلغاء الرخصة',h:blSms(r.no)+dl([['رقم الرخصة',l.no],['الحالة','ملغاة']]),go:'#b/lic',backL:'العودة إلى إدارة الرخص'}}})};
A.blHc=eid=>{const ex=eid?S.bl.hc.find(h=>h.eid===eid):null,title=ex?'تجديد شهادة صحية':'إصدار شهادة صحية';
 startW({title,svcName:'الشهادات الصحية',back:'#b/hc',nav:'b/hc',gk:'bl_hc',crumbs:blCr('#b/hc','الشهادات الصحية',title),init:{eid:eid||'',lic:'4512309872'},steps:[
 {t:'تقديم الطلب',f:[{k:'eid',l:'العامل',t:'select',o:()=>S.bl.cafe.map(id=>({v:id,l:E(id).name+(S.bl.hc.some(h=>h.eid===id)?'، عنده شهادة':'، بدون شهادة')})),req:1,rr:1},{k:'lic',l:'رخصة المحل',t:'select',o:()=>S.bl.lic.filter(l=>BL_ACTS[l.act]&&BL_ACTS[l.act].food).map(l=>({v:l.no,l:l.name+' ('+l.no+')'})),req:1},{k:'_n',t:'html',html:()=>'<p class="note">يقدّم الطلب العامل نفسه أو ممثل المنشأة.</p>'}]},
 {t:'التحقق من رخصة المحل',v:d=>blLicValid(d.lic)?'':'رخصة المحل لازم تكون سارية',f:[{k:'_c',t:'html',html:d=>{const l=S.bl.lic.find(x=>x.no===d.lic);return blConds([['رخصة المحل سارية',blLicValid(d.lic),l?'تنتهي '+fmt(l.exp):'']])+'<p class="note">التحقق من مهنة العامل مو مطلوب.</p>'}}]},
 {t:'الكشف الطبي',v:d=>S.bl.med[d.eid]?'':'لازم يسوي العامل الكشف الطبي أول',f:[{k:'_m',t:'html',html:d=>S.bl.med[d.eid]?'<p class="okm">✓ عنده كشف طبي لائق من مركز صحي معتمد من وزارة الصحة.</p>':`<p class="erm">ما عنده كشف طبي لهذا الطلب.</p><button class="pri" data-a="blMed" data-x="${d.eid}">محاكاة: سوى الكشف الطبي في مركز صحي معتمد</button>`}]},
 {t:'التثقيف الصحي',v:d=>S.bl.edu[d.eid]?'':'لازم يجتاز العامل اختبار التثقيف الصحي',f:[{k:'_e',t:'html',html:d=>S.bl.edu[d.eid]?'<p class="okm">✓ اجتاز اختبار دورة التثقيف الصحي.</p>':`<p class="note">أمانة الشرقية من المدن المشمولة ببرنامج التثقيف الصحي.</p><button class="pri" data-a="blEdu" data-x="${d.eid}">محاكاة: اجتاز اختبار التثقيف الصحي</button>`}]},
 blFeeStep(d=>'رسوم الشهادة الصحية: '+(d.eid?E(d.eid).name:''),()=>BL_HC,'تدريبي، والرسوم حسب لائحة رسوم بلدي')],
 sum:d=>dl([['العامل',E(d.eid).name],['رخصة المحل',d.lic],['الصلاحية','سنة (في المحاكي)']]),submitL:'إصدار الشهادة',
 submit:d=>{blUse('رسوم الشهادة الصحية: '+E(d.eid).name,BL_HC);let h=S.bl.hc.find(x=>x.eid===d.eid);if(h)h.exp=Math.max(h.exp,S.day)+365;else{h={no:'HC-'+(71003+S.bl.seq),eid:d.eid,lic:d.lic,exp:S.day+365};S.bl.hc.push(h)}S.bl.seq++;S.bl.med[d.eid]=false;const r=blReq(title,h.no,'مكتمل');log((ex?'جددت':'أصدرت')+' الشهادة الصحية لـ'+E(d.eid).name);save();
  return{t:'تم '+(ex?'تجديد':'إصدار')+' الشهادة الصحية',h:blSms(r.no)+dl([['العامل',E(d.eid).name],['رقم الشهادة',h.no],['تنتهي',fmt(h.exp)]])+`<button class="pri" data-a="blHcDoc" data-x="${h.no}">طباعة الشهادة الصحية</button>`,go:'#b/hc',backL:'العودة إلى الشهادات الصحية'}}})};
A.blLicDoc=no=>{const l=S.bl.lic.find(x=>x.no===no);if(!l)return;if(!S.bl.printed.includes(no))S.bl.printed.push(no);modal(`<div class="certd"><small>نموذج تدريبي</small><h3>رخصة نشاط تجاري</h3>${dl([['رقم الرخصة',l.no],['المنشأة',S.est.name],['السجل التجاري',S.est.cr],['الاسم',l.name],['النشاط',l.act],['الموقع',blLoc(l.loc)],['المساحة',l.area+' م²'],['الحالة',blLicSt(l)],['تنتهي',l.exp?fmt(l.exp):'-']])}<p class="note">نموذج تدريبي ببيانات وهمية، وما له أي قيمة رسمية.</p></div>`,[['طباعة',()=>{print();return false}],['إغلاق',X]])};
A.blHcDoc=no=>{const h=S.bl.hc.find(x=>x.no===no);if(!h)return;const e=E(h.eid);if(!S.bl.printed.includes(no))S.bl.printed.push(no);modal(`<div class="certd"><small>نموذج تدريبي</small><h3>شهادة صحية</h3>${dl([['الاسم',e.name],['الجنسية',e.nat],['رقم الهوية',e.id],['المنشأة',S.est.name],['رخصة المحل',h.lic],['رقم الشهادة',h.no],['تنتهي',fmt(h.exp)]])}<p class="note">الشهادة الحقيقية تطلع بختم رقمي، ويتحقق منها برمز QR. هذا نموذج تدريبي ببيانات وهمية.</p></div>`,[['طباعة',()=>{print();return false}],['إغلاق',X]])};
A.blViolPay=id=>{const v=S.bl.viol.find(x=>x.id===id);if(!v||v.st!=='غير مسددة')return;blSadad('غرامة: '+v.t,v.amt,n=>{v.st='مسددة';v.sadad=n;v.payDay=S.day})};
Object.assign(FACTS,{bl_lic:['الخطوات والمتطلبات من صفحات الخدمات في منصة بلدي الرسمية.','إصدار الرخصة: تدخل السجل وتحدد النشاط والمساحة، وبعدها الموقع وتفاصيل المحل، وبعدها تسدد إذا النشاط فوري، أو ينرسل الطلب للبلدية إذا غير فوري.','الرخصة التجارية يطلع معها تصريح السلامة من الدفاع المدني للأنشطة المعتمدة.','المتطلبات: صورة خارجية للمحل تبين اللوحة، وعقد الإيجار أو الصك أو عقد الاستثمار، وعقد النظافة حسب النشاط، وفاتورة أدوات السلامة أو تقرير الدفاع المدني للأنشطة الفورية، وصورة رخصة البناء.','فاتورة رسوم الدفاع المدني مستقلة عن الرسوم البلدية، ولازم تنسدد أول. وقبلها تكون حالة الطلب «بانتظار سداد رسوم الدفاع المدني».','التجديد نوعين، فوري وغير فوري حسب النشاط والموقع، وتقدر تجدد مع تعديل بيانات الرخصة.','جدّد الرخصة قبل انتهائها، أو ألغها إذا ما تبغى تجددها، عشان تتجنب غرامة التأخير.','إذا وقفت النشاط لازم تلغي الرخصة، وتنلغي التصاريح المرتبطة فيها تلقائياً. والإلغاء غير الفوري يطلب مرفقات تثبت الإغلاق، والرخصة المنتهية تقدر تلغيها بعد.'],
 bl_hc:['الشهادة الصحية للعاملين في منشآت الغذاء والصحة العامة، مثل المطاعم وصوالين الحلاقة ومغاسل الملابس.','الكشف الطبي لازم يكون لائق ومن مركز صحي معتمد من وزارة الصحة.','أمانة الشرقية من المدن المشمولة ببرنامج التثقيف الصحي، فلازم العامل يجتاز اختبار الدورة.','التحقق من مهنة العامل مو مطلوب.','الشهادة تطلع بختم رقمي معتمد بدون ختم يدوي، ويتحقق منها بمسح رمز QR.','الرسوم حسب لائحة رسوم بلدي.'],
 bl_req:['بعد ما تقدّم أي طلب توصلك رسالة، وتتابعه من «إدارة الطلبات».'],
 bl_viol:['غرامات المخالفات البلدية حسب لائحة الغرامات والجزاءات عن المخالفات البلدية، ومنها التأخر في تجديد الرخصة التجارية.']});
Object.assign(GUIDE,{bl_home:[{t:'الدخول',s:['ادخل منصة بلدي بالنفاذ الوطني الموحد','الخدمات ← قائمة الخدمات','ابحث عن الخدمة، واضغط التفاصيل وبعدها «بدء الخدمة»']}],
 bl_lic:[{t:'إصدار رخصة تجارية',s:['أدخل سجل المنشأة وحدد النشاط والمساحة','حدد الموقع وعبّ تفاصيل المحل أو العربة','سدّد الرسوم إذا النشاط فوري، أو أرسل الطلب للبلدية إذا غير فوري','توصلك رسالة بعد تقديم الطلب']},{t:'تجديد رخصة تجارية',s:['ادخل منصة بلدي','الخدمات ← قائمة الخدمات','ابحث عن «تجديد رخصة تجارية» واضغط التفاصيل','اضغط «بدء الخدمة»']},{t:'إلغاء رخصة نشاط تجاري',s:['ادخل بلدي بالنفاذ الوطني','الرخصة التجارية ← إلغاء رخصة نشاط تجاري','حدد صفة مقدم الطلب، وبعدها الرخصة','عبّ بيانات الطلب وسدّد الرسوم إن وجدت']}],
 bl_hc:[{t:'إصدار أو تجديد شهادة صحية',s:['قدّم الطلب في بلدي (العامل أو ممثل المنشأة)','التحقق من رخصة المحل','الكشف الطبي للعامل في وزارة الصحة','اجتياز التثقيف الصحي','سداد الرسوم','طباعة الشهادة الصحية']}]});
function blAlerts(){const L=[];S.bl.lic.forEach(l=>{const st=blLicSt(l);if(l.no==='4512309873'&&st!=='ملغاة')L.push(['amber','مستودع الخبر مغلق ورخصته للحين قائمة: ألغها عشان ما تتجدد عليك','#b/lic']);if(st==='منتهية')L.push(['red','الرخصة '+l.no+' ('+l.name+') منتهية من '+fmt(l.exp),'#b/lic']);else if(st==='تنتهي قريب')L.push(['amber','الرخصة '+l.no+' ('+l.name+') تنتهي '+fmt(l.exp),'#b/lic'])});
 S.bl.cafe.forEach(id=>{const h=S.bl.hc.find(x=>x.eid===id);if(!h)L.push(['amber',E(id).name+' يشتغل في الكافتيريا بدون شهادة صحية','#b/hc']);else if(h.exp<S.day)L.push(['red','الشهادة الصحية لـ'+E(id).name+' منتهية من '+fmt(h.exp),'#b/hc']);else if(h.exp-S.day<=30)L.push(['amber','الشهادة الصحية لـ'+E(id).name+' تنتهي '+fmt(h.exp),'#b/hc'])});
 S.bl.req.filter(r=>r.st==='بانتظار السداد').forEach(r=>L.push(['amber','الطلب '+r.no+' انقبل وبانتظار السداد','#b/req']));S.bl.viol.filter(v=>v.st==='غير مسددة').forEach(v=>L.push(['red','غرامة غير مسددة: '+v.t,'#b/viol']));return L}
const blHead=(t,desc,act,key)=>crumbs([['#b/home','الرئيسية'],[null,t]])+`<div class="ph"><div><h1>${t}</h1><p class="sub">${desc}</p></div>${act?`<div class="pa">${act}</div>`:''}</div>`+aboutBox(key);
const BLS=[['b/lic','إدارة الرخص','إصدار الرخصة التجارية وتجديدها وإلغاؤها','doc'],['b/hc','الشهادات الصحية','إصدار الشهادة الصحية للعاملين وتجديدها','cert'],['b/req','إدارة الطلبات','متابعة طلباتك وسداد المقبول منها','search'],['b/viol','المخالفات البلدية','الغرامات وسدادها','alert']];
const BLX={};
BLX.home=()=>{const L=blAlerts(),act=S.bl.lic.filter(l=>blLicSt(l)==='سارية'||blLicSt(l)==='تنتهي قريب').length,soon=S.bl.lic.filter(l=>['تنتهي قريب','منتهية'].includes(blLicSt(l))).length,hcBad=S.bl.cafe.filter(id=>{const h=S.bl.hc.find(x=>x.eid===id);return !h||h.exp<S.day}).length,pend=S.bl.req.filter(r=>['قيد المراجعة','بانتظار السداد'].includes(r.st)).length;
 return `<div class="ph"><div><h1>الرئيسية</h1><p class="sub">${S.est.name}، السجل التجاري ${S.est.cr}.</p></div></div>
 <div class="tiles">${tile('الرخص القائمة',act)}${tile('رخص منتهية أو تنتهي قريب',soon,'',soon?'warn':'')}${tile('عمال الأغذية بدون شهادة سارية',hcBad,'',hcBad?'bad':'')}${tile('طلبات قيد المعالجة',pend,'',pend?'warn':'')}</div>
 <h2 class="sh">تحتاج إجراء</h2>${L.length?`<ul class="al">${L.map(a=>`<li class="${a[0]}"><a href="${a[2]}">${esc(a[1])}</a></li>`).join('')}</ul>`:'<p class="empty">ما فيه شي معلّق.</p>'}
 <h2 class="sh">الخدمات</h2><div class="svs">${BLS.map(s=>`<a class="sv" href="#${s[0]}"><span class="si">${ic(s[3])}</span><span><b>${s[1]}</b><small>${s[2]}</small></span></a>`).join('')}</div>`};
BLX.lic=()=>blHead('إدارة الرخص','الرخص التجارية لمنشأتك: إصدار وتجديد وإلغاء.',`<button class="pri" data-a="blIssue">إصدار رخصة تجارية</button>`,'bl_lic')+`<div class="tw"><table class="tb"><thead><tr><th>الرخصة</th><th>النشاط</th><th>الموقع</th><th>تنتهي</th><th>الحالة</th><th>الإجراءات</th></tr></thead><tbody>${S.bl.lic.map(l=>{const st=blLicSt(l),L=st==='ملغاة'||st==='قيد المعالجة'?[['blLicDoc',l.no,'عرض الرخصة']]:[['blRenew',l.no,'تجديد الرخصة'],['blCancel',l.no,'إلغاء الرخصة'],['blLicDoc',l.no,'عرض الرخصة']];
 return `<tr><td><b>${l.name}</b><small dir="ltr">${l.no}</small></td><td>${l.act}<small>${l.area} م²</small></td><td>${blLoc(l.loc)}</td><td>${l.exp?fmt(l.exp):'-'}</td><td>${chip(st)}</td><td>${menu('bl'+l.no,L)}</td></tr>`}).join('')}</tbody></table></div>`;
BLX.hc=()=>blHead('الشهادات الصحية','الشهادات الصحية لعمال كافتيريا الموظفين.',`<button class="pri" data-a="blHc">إصدار شهادة صحية</button>`,'bl_hc')+`<div class="tw"><table class="tb"><thead><tr><th>العامل</th><th>رقم الشهادة</th><th>تنتهي</th><th>الحالة</th><th>الإجراءات</th></tr></thead><tbody>${S.bl.cafe.map(id=>{const h=S.bl.hc.find(x=>x.eid===id),st=!h?'لا يوجد':h.exp<S.day?'منتهية':h.exp-S.day<=30?'تنتهي قريب':'سارية',L=h?[['blHc',id,'تجديد الشهادة'],['blHcDoc',h.no,'طباعة الشهادة']]:[['blHc',id,'إصدار شهادة صحية']];
 return `<tr><td><b>${E(id).name}</b><small>${E(id).nat}</small></td><td>${h?h.no:'-'}</td><td>${h?fmt(h.exp):'-'}</td><td>${chip(st)}</td><td>${menu('hc'+id,L)}</td></tr>`}).join('')}</tbody></table></div>`;
BLX.req=()=>blHead('إدارة الطلبات','طلباتك في بلدي وحالتها.','','bl_req')+(S.bl.req.length?`<div class="tw"><table class="tb"><thead><tr><th>رقم الطلب</th><th>الخدمة</th><th>التاريخ</th><th>الحالة</th><th>الإجراءات</th></tr></thead><tbody>${S.bl.req.map(r=>`<tr><td><span dir="ltr">${r.no}</span></td><td>${r.svc}<small>${r.ref}</small></td><td>${fmt(r.d)}</td><td>${chip(r.st)}</td><td>${r.st==='بانتظار السداد'?`<button class="lnk" data-a="blReqPay" data-x="${r.no}">سداد</button>`:''}</td></tr>`).join('')}</tbody></table></div>`:'<p class="empty">ما قدمت أي طلب للحين.</p>');
BLX.viol=()=>blHead('المخالفات البلدية','المخالفات المسجلة على منشأتك وسدادها.','','bl_viol')+(S.bl.viol.length?`<div class="tw"><table class="tb"><thead><tr><th>المخالفة</th><th>التاريخ</th><th>المبلغ</th><th>الحالة</th><th>الإجراءات</th></tr></thead><tbody>${S.bl.viol.map(v=>`<tr><td>${v.t}</td><td>${fmt(v.d)}</td><td>${money(v.amt)} <small>تدريبي</small></td><td>${chip(v.st)}</td><td>${v.st==='غير مسددة'?`<button class="lnk" data-a="blViolPay" data-x="${v.id}">سداد</button>`:''}</td></tr>`).join('')}</tbody></table></div>`:'<p class="empty">ما فيه مخالفات.</p>');
const BLNAV=[['b/home','الرئيسية','home'],['b/lic','إدارة الرخص','doc'],['b/hc','الشهادات الصحية','cert'],['b/req','إدارة الطلبات','search'],['b/viol','المخالفات البلدية','alert']];
const TAPE_BL='<div class="tape">بيئة تدريب ببيانات وهمية. غير تابعة لبلدي ولا لوزارة البلديات والإسكان ولا لأي جهة حكومية، ولا تدخل فيها أي بيانات حقيقية.</div>';
function blShell(v){const [r,x]=route().split('/'),nk=r==='wizard'?(W&&W.cfg.nav||'b/home'):'b/'+(x||'home'),u=me(),cnt=blAlerts().length;
 return `<header class="top"><button class="mb" data-a="nav" aria-label="القائمة">${ic('menu')}</button><a class="brand" href="#b/home"><span class="logo">ب</span><span><b>محاكاة بلدي</b><small>خدمات الرخص والشهادات الصحية، بيئة تدريب</small></span></a>
 <div class="tr"><span class="estc"><span class="si" style="width:28px;height:28px">${ic('building')}</span><span><b>${S.est.name}</b><small>السجل التجاري ${S.est.cr}</small></span></span><a class="bell" href="#b/home" aria-label="التنبيهات">${ic('bell')}${cnt?`<i>${cnt}</i>`:''}</a><span class="who"><span class="av">${esc(u.name.replace(/[()]/g,'').trim().slice(0,1))}</span><span class="wn"><b>${esc(u.name)}</b><small>ممثل المنشأة</small></span></span><button class="out" data-a="logout">خروج</button></div></header>${TAPE_BL}
 <div class="lay"><nav class="side${NAVOPEN?' open':''}" aria-label="قائمة بلدي">${BLNAV.map(n=>`<a href="#${n[0]}" class="${nk===n[0]?'on':''}">${ic(n[2])}<span>${n[1]}</span></a>`).join('')}</nav>${NAVOPEN?'<div class="scrim" data-a="nav"></div>':''}
 <main id="mn">${v}<p class="foot">محاكاة تعليمية ببيانات وهمية. غير تابعة لبلدي أو وزارة البلديات والإسكان أو أي جهة حكومية. الأرقام المكتوب عندها «تدريبي» مو رسمية.</p></main></div>
 <button class="trb" data-a="tr" aria-expanded="${TROPEN}">تلميحات</button>${vTrain()}`}
const _rB=render;render=function(){const app=$('#app'),bl=!!(S.auth&&S.auth.acct==='bl');if(app)app.className=bl||(!S.auth&&NF&&NF.acct==='bl')?'bl':'';
 if(!bl)return _rB();const [r,x]=route().split('/');
 if(r==='wizard'&&W){app.innerHTML=blShell(vWizard());return}
 if(r!=='b'){location.replace('#b/home');return}
 app.innerHTML=blShell((BLX[x]||BLX.home)())};
const _vnB=vNafath;vNafath=function(){if(!NF||NF.acct!=='bl')return _vnB();NF.acct='biz';let h;try{h=_vnB()}finally{NF.acct='bl'}return h.replace(/محاكاة قوى أعمال/g,'محاكاة بلدي').replace(/قوى أعمال/g,'منصة بلدي')};
const _lgB=login;login=function(acct,uid){if(acct!=='bl')return _lgB(acct,uid);S.auth={acct,uid};NF=null;track();save();location.hash='#b/home'};
const _gtB=A.goTask;A.goTask=i=>{const t=TASKS[+i];if(!t||!t.go.startsWith('#b/'))return _gtB(i);TROPEN=false;W=null;if(!S.auth||S.auth.acct!=='bl')S.auth={acct:'bl',uid:'1000000902'};save();if(location.hash===t.go)render();else location.hash=t.go};
const _gfB=guideFor;guideFor=function(){const [r,x]=route().split('/');if(r!=='b')return _gfB();const g=GUIDE['bl_'+(x||'home')];return g?`<section><h4>خطوات الشرح لهذي الصفحة</h4>${g.map(fl=>`<div class="flow"><b>${fl.t}</b><ol>${fl.s.map(s=>`<li>${s}</li>`).join('')}</ol></div>`).join('')}</section>`:''};
const _advB=advance;advance=function(n){_advB(n);if(!S.bl)return;
 S.bl.req.forEach(r=>{if(r.st==='قيد المراجعة'&&r.due!=null&&S.day>=r.due){r.st='بانتظار السداد';log('البلدية وافقت على الطلب '+r.no+'، وبانتظار السداد')}});
 S.bl.lic.forEach(l=>{if(l.st==='سارية'&&l.exp<S.day&&!S.bl.viol.some(v=>v.lic===l.no&&v.exp===l.exp)){S.bl.viol.push({id:'BV'+(++S.bl.seq),t:'التأخر في تجديد الرخصة التجارية '+l.no,lic:l.no,exp:l.exp,d:S.day,amt:BL_LATE,st:'غير مسددة'});log('تسجلت مخالفة تأخر تجديد الرخصة '+l.no+'')}});track()};
TASKS.push({t:'جدّد رخصة الفرع الرئيسي قبل ما تنتهي',h:'إدارة الرخص ← تجديد الرخصة. شهادة أدوات السلامة منتهية، وفاتورة الدفاع المدني تنسدد قبل الرسوم البلدية.',go:'#b/lic',ok:()=>S.bl.lic[0].exp>300},
 {t:'ألغِ رخصة مستودع الخبر المغلق',h:'إدارة الرخص ← إلغاء الرخصة.',go:'#b/lic',ok:()=>S.bl.lic.some(l=>l.no==='4512309873'&&l.st==='ملغاة')},
 {t:'جدّد الشهادة الصحية المنتهية لعبدالكريم حسين',h:'الشهادات الصحية ← تجديد الشهادة. سوى الكشف الطبي ومجتاز التثقيف الصحي.',go:'#b/hc',ok:()=>{const h=S.bl.hc.find(x=>x.eid==='2000000107');return !!h&&h.exp>S.day}},
 {t:'أصدر شهادة صحية لجوزيف سانتوس',h:'انضم للكافتيريا جديد: لازم الكشف الطبي والتثقيف الصحي قبل الإصدار.',go:'#b/hc',ok:()=>S.bl.hc.some(x=>x.eid==='2000000106')},
 {t:'أصدر رخصة تجارية لمكتب موقع الجبيل',h:'إدارة الرخص ← إصدار رخصة تجارية، النشاط «مكتب إداري» والموقع الجبيل.',go:'#b/lic',ok:()=>S.bl.lic.some(l=>l.loc==='L2'&&l.st==='سارية')},
 {t:'اطبع رخصة الفرع الرئيسي بعد التجديد',h:'إدارة الرخص ← عرض الرخصة ← طباعة.',go:'#b/lic',ok:()=>S.bl.printed.includes('4512309871')&&S.bl.lic[0].exp>300});
const _stB=selftest2;selftest2=function(o,T){_stB(o,T);
 S=mig(seed());S.auth=null;NF={acct:'bl',uid:null,stage:'pick'};T('blNafath',vNafath);NF.uid='1000000902';A.nfGo();T('blNafathNum',vNafath);o.blNum=NF.stage;
 S.auth={acct:'bl',uid:'1000000902'};Object.keys(BLX).forEach(k=>T('bl.'+k,BLX[k]));T('blShell',()=>blShell('<p>x</p>'));
 W=null;A.blRenew('4512309871');T('wz.renew',vWizard);A.wNext();A.wNext();o.blReqBlock=W.gerr;A.blSafety();A.wNext();A.wNext();o.blCdBlock=W.gerr;A.blPay('رسوم الدفاع المدني: 4512309871|'+BL_CD);MB[0][1]();closeModal();A.wNext();A.blPay('الرسوم البلدية: تجديد 4512309871|'+blFee(420));MB[0][1]();closeModal();A.wNext();A.wSubmit();o.blRenew=S.bl.lic[0].exp;A.blLicDoc('4512309871');closeModal();
 W=null;A.blCancel('4512309873');W.data.cap='مفوض عن المنشأة';A.wNext();W.data.why='إغلاق النشاط';A.wNext();A.wSubmit();o.blCancel=S.bl.lic[2].st;
 W=null;A.blHc('2000000107');T('wz.hc',vWizard);A.wNext();A.wNext();A.wNext();A.wNext();A.blPay('رسوم الشهادة الصحية: عبدالكريم حسين|'+BL_HC);MB[0][1]();closeModal();A.wNext();A.wSubmit();o.blHc107=S.bl.hc[0].exp;
 W=null;A.blHc('2000000106');A.wNext();A.wNext();A.wNext();o.blMedBlock=W.gerr;A.blMed('2000000106');A.wNext();A.wNext();o.blEduBlock=W.gerr;A.blEdu('2000000106');A.wNext();A.blPay('رسوم الشهادة الصحية: جوزيف سانتوس|'+BL_HC);MB[0][1]();closeModal();A.wNext();A.wSubmit();o.blHc106=S.bl.hc.length;A.blHcDoc(S.bl.hc[S.bl.hc.length-1].no);closeModal();
 W=null;A.blIssue();T('wz.issue',vWizard);Object.assign(W.data,{act:'مكتب إداري',area:'80'});A.wNext();Object.assign(W.data,{loc:'L2',name:'مكتب موقع الجبيل'});A.wNext();Object.assign(W.data,{c1:true,c2:true,c4:true,c5:true});A.wNext();A.blPay('الرسوم البلدية: رخصة جديدة|'+blFee(80));MB[0][1]();closeModal();A.wNext();A.wSubmit();o.blIssue=S.bl.lic.filter(l=>l.loc==='L2').map(l=>l.st).join();
 W=null;A.blIssue();Object.assign(W.data,{act:'ورشة صيانة معدات صناعية',area:'300'});A.wNext();Object.assign(W.data,{loc:'L2',name:'ورشة الجبيل'});A.wNext();Object.assign(W.data,{c1:true,c2:true,c5:true});A.wNext();A.wNext();A.wSubmit();const rq=S.bl.req[0];o.blNonInst=rq.st;advance(3);o.blApproved=rq.st;A.blReqPay(rq.no);MB[0][1]();closeModal();A.blReqPay(rq.no);MB[0][1]();closeModal();o.blIssued=rq.st+':'+S.bl.lic[S.bl.lic.length-1].st;
 o.blTasks=TASKS.filter(t=>t.go.startsWith('#b/')).map(t=>t.ok()?1:0).join('');T('bl.req2',BLX.req);T('bl.hc2',BLX.hc);
 S=mig(seed());S.auth={acct:'bl',uid:'1000000902'};advance(30);o.blViol=S.bl.viol.length+':'+S.bl.viol[0].amt;A.blViolPay(S.bl.viol[0].id);MB[0][1]();closeModal();o.blViolPaid=S.bl.viol[0].st;T('bl.viol2',BLX.viol);T('bl.home2',BLX.home);T('blTrain',vTrain);S.auth={acct:'biz',uid:'1000000902'}};

// ===== link.js: all platforms share one data store, like the real government integration =====
// Loaded after every platform module (q10..q14) and before the page's own solo file.
// Real rules (verified, see LN_RULES): Qiwa contract documented -> GOSI registration; contract update -> GOSI wage;
// contract end -> GOSI exclusion; Mudad matches WPS files against GOSI wages; Qiwa shows Mudad compliance;
// work permits from Qiwa gate iqama issue/renewal in Muqeem (shared field e.wp).
const LN_PL=window.LN_PL||'qiwa';
const LN_ACCT={qiwa:['biz','ind'],mq:['mq'],gs:['gs'],md:['md'],cc:['cc'],bl:['bl'],bz:['bz'],sn:['sn'],hr:['hr']};
const LN_FILES={qiwa:'qiwa.html',mq:'muqeem.html',gs:'gosi.html',md:'mudad.html',cc:'chamber.html',bl:'balady.html',bz:'business.html',sn:'senaei.html',hr:'index.html'};
// Two separate accounts (own data each): a = the running company, b = the company being founded (est.js).
const LN_ACCS={a:{key:K,name:'المنشأة (أ)'},b:{key:'qiwa-portal-arkavi-v1',name:'المنشأة (ب) قيد التأسيس'}};
const LN_ACC=(()=>{try{const a=localStorage.getItem('ln-account');return LN_ACCS[a]?a:'a'}catch(e){return 'a'}})();
const LN_KEY=LN_ACCS[LN_ACC].key;
const LN_AK=LN_KEY+'-auth-'+LN_PL;
const LN_LEGACY=LN_ACC==='a'&&(()=>{try{const t=JSON.parse(localStorage.getItem(K)||'null');return !!(t&&t.v===1&&!t.lnV)}catch(e){return false}})();
// Joseph resigned: in the linked story his contract is still active in Qiwa until you end it there.
if(typeof GS0!=='undefined'&&GS0['2000000106'])delete GS0['2000000106'].left;
// Fictional people the national register (NIC) knows, so a new Saudi hire can be found by ID + birth date in Qiwa.
const LN_NIC={'1000000205':{name:'فهد ناصر القحطاني',g:'ذكر',dob:'1999-03-15'},'1000000206':{name:'لمى عبدالله الحربي',g:'أنثى',dob:'1997-09-08'}};

function lnOK(a){return !!(a&&(LN_ACCT[LN_PL]||[]).includes(a.acct))}
function lnLoadAuth(){try{return JSON.parse(localStorage.getItem(LN_AK)||'null')}catch(e){return null}}
S.auth=(()=>{const a=lnLoadAuth();if(lnOK(a))return a;return lnOK(S.auth)?S.auth:null})();

function lnLog(s,t){s.log.unshift({d:s.day,t});s.log=s.log.slice(0,80)}
function lnW(e){return (+e.basic||0)+'/'+(+e.hous||0)}
function lnWps(s){if(!s.md||typeof mdMonths!=='function')return null;
 const rows=(s.md.hist||[]).map(h=>h.pct).concat(mdMonths().map(k=>{const r=s.md.wps[k];return r?mdPct(k):null})).filter(p=>p!=null);
 return rows.length?Math.round(rows[rows.length-1]):null}

// One pass over the shared data: applies every automatic cross-platform effect. Safe to run any number of times.
function lnSync(s){if(!s||!s.emps)return;
 s.emps.forEach(e=>{const g=e.gs,c=e.c||{};if(!g)return;
  if(e._lw===undefined)e._lw=lnW(e);
  const ended=!!e.left||c.st==='منتهي';
  // Qiwa contract documented -> registered in GOSI automatically
  if(c.st==='موثق'&&!ended&&!g.reg&&!g.excl){
   const j=c.start?dayOf(c.start):(c.docDay!=null?c.docDay:s.day);
   Object.assign(g,{reg:true,join:j,basic:+e.basic||0,hous:+e.hous||0,auto:true});e._lw=lnW(e);
   if(!e.gosi)lnLog(s,'التأمينات: تسجّل '+e.name+' آلياً بعد توثيق عقده في قوى')}
  // documented contract wage changed in Qiwa -> GOSI wage follows
  if(c.st==='موثق'&&g.reg&&!g.excl&&e._lw!==lnW(e)){g.basic=+e.basic||0;g.hous=+e.hous||0;e._lw=lnW(e);
   lnLog(s,'التأمينات: تحدّث أجر '+e.name+' آلياً من عقده الموثق في قوى')}
  // contract ended in Qiwa (termination, transfer out, final exit) -> excluded from GOSI automatically
  if(ended&&g.reg&&!g.excl){g.excl={d:e.resignDay!=null?e.resignDay:s.day,why:c.end||'انتهاء العلاقة التعاقدية',auto:true};
   lnLog(s,'التأمينات: انستبعد '+e.name+' آلياً بعد انتهاء علاقته في قوى')}
  e.gosi=!!(g.reg&&!g.excl)});
 // Qiwa shows the wage protection compliance that Mudad calculates
 const w=lnWps(s);if(w!=null&&s.est)s.est.wps=w}

// Progress done before the platforms were linked (on the separate pages), carried over once.
function lnCarry(s){const F=id=>s.emps.find(e=>e.id===id);
 const n=F('1000000202');if(n&&n.gs){n.gs.basic=+n.basic||0;n.gs.hous=+n.hous||0}
 if(s.gs){const sj=F('2000000108'),nt=s.gs.notice;
  if(sj&&!s.gs.inj.some(x=>x.eid==='2000000108')){const no=String(41000000+(++s.gs.seq)*37);
   s.gs.req.unshift({no,svc:'الإبلاغ عن إصابة عمل',eid:'2000000108',d:0,st:'قيد المراجعة',due:null,apply:null});
   s.gs.inj.unshift({no,eid:'2000000108',d:nt?nt.d:-1,know:nt?nt.know:-1,rep:0,place:'موقع العمل',loc:nt?nt.loc:'L2',desc:nt?nt.desc:'',st:'قيد المراجعة',late:false});if(nt)nt.done=true}
  const b=(s.gs.bills||[]).find(x=>x.key==='2026-11');if(b&&!b.paid){b.paid=true;b.payDay=0;b.sadad=sadad()}}
 const r=F('2000000103');if(r&&r.wp>0&&(r.iq==null||r.iq<r.wp))r.iq=Math.min(365,r.wp);
 lnLog(s,'ربط المنصات: انتقل لهنا شغلك السابق في التأمينات ومقيم')}

const _migLN=mig;mig=function(s){_migLN(s);
 const j=s.emps.find(e=>e.id==='2000000106');if(j&&j.resignDay===undefined&&!j.left)j.resignDay=-5;
 if(s===S&&LN_LEGACY&&!s.lnV)lnCarry(s);s.lnV=1;lnSync(s);return s};

// Each platform keeps its own login; the data itself is shared.
const _svLN=save;save=function(){lnSync(S);if(NOSAVE)return;try{localStorage.setItem(LN_AK,JSON.stringify(S.auth||null))}catch(e){}
 const a=S.auth;S.auth=null;try{if(LN_ACC==='a')_svLN();else localStorage.setItem(LN_KEY,JSON.stringify(S))}catch(e){}finally{S.auth=a}};
addEventListener('storage',ev=>{if(ev.key!==LN_KEY||!ev.newValue)return;try{const t=JSON.parse(ev.newValue);if(!t||t.v!==1)return;const a=S.auth;S=mig(t);S.auth=a;if(!W)render()}catch(e){}});

// New Saudi hire: Qiwa pulls the person's data from the national register by ID + birth date.
function lnHire(id){const p=LN_NIC[id],e={id,name:p.name,saudi:true,nat:'سعودي',g:p.g,dob:p.dob,prof:'',profOk:true,loc:null,basic:0,hous:0,trans:0,c:{st:'لا يوجد',type:null,sent:null},wp:null,entry:null,gosi:false,ins:true,hire:true};
 S.emps.push(e);e.gs={reg:false,join:S.day,basic:0,hous:0,comm:0,sys:'new',border:null,excl:null};if(typeof mdInit==='function')mdInit(e,S.emps.length-1);e._lw=lnW(e);
 log('قوى: جبنا بيانات '+p.name+' من السجل الوطني')}
const _feLN=WA.findEmp;WA.findEmp=d=>{const id=(d.idn||'').trim(),p=LN_NIC[id];
 if(p&&p.dob===d.dob&&!S.emps.some(x=>x.id===id&&!x.left))lnHire(id);return _feLN(d)};

// Keep each page's own look whatever module rendered last.
const LN_CLS={qiwa:'',mq:'mq',gs:'gs',md:'mdd',cc:'cc',bl:'bl',bz:'bz',sn:'sn',hr:'hrx'}[LN_PL]||'';
const _rLN=render;render=function(){const r=_rLN.apply(this,arguments),app=$('#app');
 if(app){const on=!!LN_CLS&&(lnOK(S.auth)||!!(typeof NF!=='undefined'&&NF&&(LN_ACCT[LN_PL]||[]).includes(NF.acct))),c=on?LN_CLS:'';if(app.className!==c)app.className=c}return r};

const _vtLN=vTrain;vTrain=function(){return _vtLN().replace('<button data-a="reset">ابدأ من جديد</button>','<button data-a="reset">ابدأ من جديد</button><p class="sub">البيانات مشتركة بين كل المنصات، فالبداية الجديدة وتقديم الوقت يمشون على الكل، في الحساب الحالي بس.</p>')};

// Menu that opens the other platforms (separate pages, same data).
const LN_MENU=[['platforms.html','المنصات الحكومية'],['business.html','منصة الأعمال'],['senaei.html','صناعي'],['qiwa.html','قوى'],['muqeem.html','مقيم'],['gosi.html','التأمينات الاجتماعية'],['mudad.html','مُدد'],['chamber.html','الغرفة التجارية'],['balady.html','بلدي']];
function lnMenu(){if(location.hash==='#selftest'||$('#lnk'))return;const cur=LN_FILES[LN_PL];
 document.head.insertAdjacentHTML('beforeend','<style>#lnk{position:fixed;bottom:14px;left:128px;z-index:60}#lnk summary{list-style:none;cursor:pointer;background:#fff;color:#222;border:1px solid #d6d0e2;border-radius:999px;padding:9px 16px;font-weight:700;box-shadow:0 2px 8px rgba(0,0,0,.14)}#lnk summary::-webkit-details-marker{display:none}#lnk summary:focus-visible,#lnk a:focus-visible{outline:2px solid var(--pri,#6b3fb6);outline-offset:2px}#lnk nav{position:absolute;bottom:48px;left:0;background:#fff;border:1px solid #d6d0e2;border-radius:12px;padding:6px;min-width:190px;box-shadow:0 10px 28px rgba(0,0,0,.18)}#lnk nav p{margin:4px 8px 6px;font-size:12px;color:#666}#lnk a{display:block;padding:9px 10px;border-radius:8px;color:#222;text-decoration:none}#lnk a:hover{background:#f2eef8}#lnk a[aria-current]{font-weight:700;background:#f2eef8}</style>');
 const w=document.createElement('div');w.id='lnk';
 w.innerHTML='<details><summary>المنصات</summary><nav aria-label="المنصات المرتبطة"><p>الحساب: '+LN_ACCS[LN_ACC].name+'. <a href="platforms.html" style="display:inline;padding:0;text-decoration:underline">تبديل</a></p>'+LN_MENU.map(([h,l])=>'<a href="'+h+'"'+(h===cur?' aria-current="page"':'')+'>'+l+'</a>').join('')+'</nav></details>';
 document.body.appendChild(w)}
lnMenu();

const _stLN=selftest2;selftest2=function(o,T){_stLN(o,T);
 S=mig(seed());S.auth={acct:'biz',uid:'1000000902'};const r={};
 const sal=E('1000000203');sendContract('1000000203',{ctype:'محدد المدة',dur:'سنتين',start:'2026-11-22',basic:7000,hous:1750,trans:600});respond('1000000203','ok');save();
 r.autoReg=!!(sal.gs.reg&&sal.gs.join===-20&&sal.gs.basic===7000&&sal.gosi);
 const nr=E('1000000202');nr.c.st='بانتظار موافقة الموظف على التحديث';nr.c.upd={basic:9500,hous:2375,trans:800};respond('1000000202','ok');save();r.wageSync=nr.gs.basic===9500&&nr.gs.hous===2375;
 terminate('2000000106','استقالة');save();const jo=E('2000000106');r.autoExcl=!!(jo.gs.excl&&jo.gs.excl.d===-5&&!jo.gosi);
 const cw=E('2000000102');applyPermits(['2000000102'],12);r.wpShared=cw.wp>300;
 const d={idn:'1000000205',dob:'1999-03-15'};WA.findEmp(d);r.hire=d._emp==='1000000205';
 if(d._emp){sendContract('1000000205',{ctype:'غير محدد المدة',start:'2026-12-14',basic:6000,hous:1500,trans:500,prof:'أخصائي موارد بشرية'});respond('1000000205','ok');save();const f=E('1000000205');r.hireGosi=!!(f.gs.reg&&f.gosi&&f.gs.basic===6000)}
 r.mudadGosi=mdGw(nr)===nr.gs.basic+nr.gs.hous;r.wps=S.est.wps===lnWps(S);
 o.linked=r;Object.keys(r).forEach(k=>T('linked.'+k,()=>{if(!r[k])throw new Error('failed');return 'ok'.repeat(20)}))};

// ===== est.js: second account «المنشأة (ب)» — founding a foreign-owned factory from zero =====
// Own data key (see link.js LN_ACCS). Every platform starts unregistered and shows its registration service,
// and each registration needs what comes before it (CR, industrial license, Qiwa file, GOSI file...).
// Verified rules used: CR (new law, 3 Apr 2025) has annual confirmation instead of renewal; trade names are reserved
// without entity type or activity; GOSI file opens automatically with the CR; new CRs are exempt from chamber fees
// for 3 years; Qiwa start-up period is 6 months, start-up program gives 2 visas, new establishments max 5 instant visas;
// MOI balance is a visa condition; iqama needs medical exam and work permit. Other values are labelled «تدريبي»/«في المحاكي».
const ARK_ACT='تصنيع العبوات والأكياس البلاستيكية',ARK_FACT='مصنع عبوات وأكياس بلاستيكية';
const ARK_CO={tn:'المنشأة (ب) للعبوات البلاستيكية',city:'الدمام',addr:'DMSA3517',tel:'0138000000',mail:'info@new-company.example',iban:'SA4410000000000000004711',ins:'INS-2026-55120'};
const ARK_PAR={name:'Fictional Partner Pvt. Ltd.',ctry:'الهند',reg:'IN-TR-0045821',rep:'Ravi Menon',repId:'X0000001',att:'EMB-2026-0915'};
const ARK_W=[
 {id:'2000000982',pp:'X0000002',name:'فيكرام ناير',nat:'الهند',dob:'1979-11-02',prof:'مدير مصنع',basic:15000,hous:3750,trans:1500,ppExp:'2031-05-10',from:'مومباي'},
 {id:'2000000983',pp:'X0000003',name:'روهان داس',nat:'الهند',dob:'1988-06-21',prof:'مشرف إنتاج',basic:7000,hous:1750,trans:600,ppExp:'2030-09-01',from:'مومباي'},
 {id:'2000000984',pp:'X0000004',name:'تنوير أحمد',nat:'بنغلاديش',dob:'1995-02-09',prof:'مشغل آلات',basic:3000,hous:750,trans:300,ppExp:'2032-01-15',from:'دكا'}];
const MQ_FEE=500;
const rnd=n=>{let s='';for(let i=0;i<n;i++)s+=Math.floor(Math.random()*10);return s};
const nz=v=>String(v||'').toLowerCase().replace(/[\s.\-]/g,'');
const estSu=()=>S.est.su!=null&&S.day-S.est.su<=180;
const arkV=()=>S.visas.filter(v=>v.st==='صادرة').reduce((s,v)=>s+v.n,0);
const arkBl=()=>!!(S.bl&&S.bl.lic.some(l=>l.act===ARK_FACT&&['سارية','تنتهي قريب'].includes(blLicSt(l))));

function lnSeedB(){const s=seed();
 Object.assign(s,{acc:'b',emps:[],locs:[],visas:[],transfers:[],certs:[],pays:[],viols:[],profReqs:[],empCerts:[],tvisas:[],outTr:[],dec:[],trainings:[],cvLinks:[],
  users:[{id:'1000000971',name:'أنت (مسؤول العلاقات الحكومية)',role:'مفوض بوكالة من الشركة',perms:PERMS.slice(),st:'نشط',self:true,exp:365}],
  log:[{d:0,t:'بدأت تأسيس المنشأة (ب) من الصفر'}],fineBal:0,fines:null,mqSub:-1,mqReg:false,erv:[],fev:[],mqPaid:[],
  est:{name:'المنشأة (ب) قيد التأسيس',uni:'—',no:'—',cr:null,crExp:-1,act:ARK_ACT,st:'قيد التأسيس',moi:0,wps:100,wpsNotes:false,self:false,ownerAge:40,industrial:true,qw:false,su:null,vsu:0},
  gs:{estNo:'قيد التسجيل',bills:[],req:[],inj:[],certs:[],inst:null,seq:0,notice:null,on:false,auto:false,from:null},
  md:{hist:[],wps:{},viol:[],prs:[],other:[],roles:[],seq:0,on:false,from:null},
  cc:{memNo:'—',cat:'—',exp:-1,sigs:[],docs:[],dele:[],rej:[],paid:[],verified:false,seq:0,on:false},
  bl:{lic:[],hc:[],cafe:[],med:{},edu:{},safety:-1,lease:-1,req:[],viol:[],paid:[],printed:[],seq:0},
  bz:{inv:null,tn:null,co:null},sn:{lic:null}});
 return s}

// the founding account loads its own data (link.js picked the account and the key)
if(LN_ACC==='b'){S=(()=>{try{const t=JSON.parse(localStorage.getItem(LN_KEY)||'null');return t&&t.v===1&&t.acc==='b'?t:null}catch(e){return null}})()||lnSeedB();S.auth=(()=>{const a=lnLoadAuth();return lnOK(a)?a:null})()}
const ARK_CAND={id:'2000000981',dob:'1987-08-30',name:'مارلون كروز',nat:'الفلبين',prof:'فني صيانة',from:'المنشأة (هـ)',ind:true,wp:150,basic:4500,hous:1125,trans:400};
function arkSetup(){LN_NIC['1000000971']={name:'أنت (مسؤول العلاقات الحكومية)',g:'ذكر',dob:'1990-04-18'};if(!CANDS.includes(ARK_CAND))CANDS.push(ARK_CAND);
 ['مدير مصنع','مشرف إنتاج','مشغل آلات','فني صيانة','مندوب علاقات حكومية'].forEach(p=>{if(!PROFS.includes(p))PROFS.push(p)});BL_ACTS[ARK_FACT]={inst:false,cd:true}}
function arkUnsetup(){delete LN_NIC['1000000971'];const i=CANDS.indexOf(ARK_CAND);if(i>=0)CANDS.splice(i,1);delete BL_ACTS[ARK_FACT]}
if(LN_ACC==='b'){arkSetup();CANDS.splice(0,CANDS.length,ARK_CAND);Object.keys(BL_ACTS).forEach(k=>{if(k!==ARK_FACT)delete BL_ACTS[k]});
 CAT[0][1].push(['startup','برنامج المنشآت الجديدة','رصيد تأشيرات التأسيس للمنشأة الجديدة','plane'])}
FACTS.startup=['المنشأة الجديدة تقدر تطلب تأشيرات التأسيس خلال فترة التأسيس، ومدتها 6 أشهر من فتح ملفها.','برنامج المنشآت الجديدة يعطي تأشيرتين، وتزيد التأشيرات بعد رفع نسبة التوطين.','الحد الأعلى للتأشيرات الفورية للمنشأة الجديدة 5 تأشيرات.','لازم يكون في رصيد المنشأة بوزارة الداخلية مبلغ يغطي رسوم التأشيرات.'];

// ---- automatic effects for the new company ----
const _lnSE=lnSync;lnSync=function(s){_lnSE(s);if(!s||s.acc!=='b')return;
 if(s.est.cr&&!s.gs.auto){s.gs.auto=true;s.gs.estNo='50'+rnd(8);s.gs.from=s.day;lnLog(s,'التأمينات: انفتح ملف المنشأة آلياً مع إصدار السجل التجاري، ورقمها '+s.gs.estNo+' (تدريبي)')}
 if(s===S)s.arkDone=ARK.map(a=>a[3]()?1:0).join('')};
const _gEB=gsEnsureBills;gsEnsureBills=function(s){if(s.acc!=='b')return _gEB(s);if(!s.gs.on||s.gs.from==null)return;
 const t=gsM(s.day),f=gsM(s.gs.from);let y=f.y,m=f.m;while(y<t.y||(y===t.y&&m<t.m)){const k=gsKey(y,m);if(!s.gs.bills.some(b=>b.key===k))s.gs.bills.unshift(gsBillFor(s,y,m));if(++m>11){m=0;y++}}};
const _mmE=mdMonths;mdMonths=function(){const o=_mmE();if(S.acc!=='b')return o;if(!S.md.on||S.md.from==null)return [];const x=dd(S.md.from),k=mdKey(x.getUTCFullYear(),x.getUTCMonth());return o.filter(m=>m>=k)};
const _ME=M;M=function(){const m=_ME();if(S.acc==='b'){const sd=active().some(e=>e.saudi&&e.c.st==='موثق'),uT=S.transfers.filter(t=>!['ملغى','مرفوض من الموظف'].includes(t.st)).length;m.recruit=Math.max(0,(S.est.vsu||0)+(sd?2:0)-arkV()-uT)}return m};
const _visaCE=visaC;visaC=function(m,n){if(S.acc!=='b'||!estSu())return _visaCE(m,n);n=n||1;const u=arkV();return[
 ['المنشأة في فترة التأسيس (6 أشهر من فتح الملف)',estSu(),'لين '+fmt(S.est.su+180)],
 ['السجل التجاري ساري',m.crOk],
 ['رخص العمل سارية لكل الموظفين',m.bad.length===0,names(m.bad),'#svc/permits'],
 ['رصيد كافٍ في منصات الداخلية',S.est.moi>=2000*n,'الرصيد '+money(S.est.moi)+' ريال','muqeem.html#m/bal'],
 ['رصيد تأشيرات كافي',m.recruit>=n,'المتاح '+m.recruit,'#svc/startup'],
 ['ما تتجاوز 5 تأشيرات فورية للمنشأة الجديدة',u+n<=5,'المستخدم '+u]]};
const _payE=pay;pay=function(pid){const p=S.pays.find(x=>x.id===pid),was=p&&p.st;_payE(pid);if(!p||was==='مدفوع')return;const f=p.eff||{};
 if(f.k==='bzinv'&&S.bz.inv){Object.assign(S.bz.inv,{st:'مسجل',no2:'INV-'+rnd(7),paid:S.day});log('وزارة الاستثمار: صدر تسجيل المستثمر رقم '+S.bz.inv.no2+' (تدريبي)')}
 if(f.k==='bzcr')bzIssueCR();
 if(f.k==='mqsub'){S.mqReg=true;S.mqSub=S.day+365;log('مقيم: تفعّل اشتراك المنشأة لين '+fmt(S.mqSub))}
 if(f.k==='qsub'){S.est.qsub=S.day+365;log('قوى: تفعّل اشتراك المنشأة في قوى لين '+fmt(S.est.qsub))}
 if(f.k==='moi'){S.est.moi+=+f.amt||0;log('انشحن رصيد المنشأة في وزارة الداخلية '+money(f.amt)+' ريال، وصار '+money(S.est.moi))}
 save()};
function bzIssueCR(){const c=S.bz.co;if(!c||S.est.cr)return;c.st='صادر';c.issued=S.day;
 Object.assign(S.est,{cr:'2050'+rnd(6),uni:'70'+rnd(8),name:'شركة '+S.bz.tn.ar+' ذات مسؤولية محدودة',crExp:S.day+365,cap:c.cap,mgr:c.mgr});
 S.locs=[{id:'L1',name:'المصنع: '+c.city+' ('+c.addr+')',short:c.addr,act:ARK_ACT,main:true,on:true}];
 log('وزارة التجارة: صدر السجل التجاري '+S.est.cr+' والرقم الوطني الموحد '+S.est.uni+' (تدريبي)، وانقيد عقد التأسيس');save()}
const _advE=advance;advance=function(n){_advE(n);if(S.acc!=='b')return;const b=S.bz.inv;
 if(b&&b.st==='قيد المراجعة'&&S.day>=b.due){b.st='بانتظار السداد';b.acc=S.day;b.pay=newPay('رسوم تسجيل المستثمر (وزارة الاستثمار)',2000,{k:'bzinv'}).id;log('وزارة الاستثمار: انقبل طلب تسجيل المستثمر، وطلعت فاتورة الرسوم')}
 else if(b&&b.st==='بانتظار السداد'&&S.day-b.acc>21){b.st='ملغى';log('وزارة الاستثمار: انلغى الطلب لأن الرسوم ما انسددت خلال 15 يوم عمل')}
 S.visas.forEach(v=>(v.links||[]).forEach(l=>{if(!l.done&&l.arr<=S.day){l.done=true;arkArrive(l.w,l.arr)}}));save()};
function arkArrive(wid,d){const w=ARK_W.find(x=>x.id===wid);if(!w||E(wid))return;
 const e={id:w.id,name:w.name,saudi:false,nat:w.nat,g:'ذكر',dob:w.dob,prof:w.prof,profOk:true,loc:'L1',basic:w.basic,hous:w.hous,trans:w.trans,c:{st:'لا يوجد',type:null,sent:null},wp:null,entry:d,gosi:false,ins:false,
  iq:null,border:'30'+w.id.slice(-8),pp:{no:w.pp,exp:dayOf(w.ppExp)},med:false,inKSA:true,tfine:0,car:false};
 e.gs={reg:false,join:d,basic:0,hous:0,comm:0,sys:null,border:e.border,excl:null};S.emps.push(e);mdInit(e,S.emps.length-1);e._lw=lnW(e);
 log('وصل '+w.name+' من '+w.from+'، ورقم الحدود '+e.border+'. الجاي: الفحص الطبي والتأمين، ثم رخصة العمل، ثم الإقامة')}
const _trDE=trDone;trDone=function(t){_trDE(t);if(S.acc!=='b')return;const c=cand(t.cid),e=c&&E(c.id);if(!e||e.gs)return;
 e.loc='L1';e.gs={reg:false,join:S.day,basic:0,hous:0,comm:0,sys:null,border:null,excl:null};mdInit(e,S.emps.length-1);mqInit(e);e.med=true;e.ins=true;e._lw=lnW(e);save()};
const _ngtE=A.newGroupTransfer;A.newGroupTransfer=()=>{if(S.acc==='b')return toast('ما عندك منشأة ثانية في مجموعة المنشآت',1);_ngtE()};
const _asBE=A.asBiz;A.asBiz=uid=>_asBE(S.acc==='b'?'1000000971':uid);
A.reset=(_r=>()=>{if(S.acc!=='b')return _r();modal('<h3>تبدأ تأسيس المنشأة (ب) من جديد؟</h3><p>يرجع كل شي لأول التأسيس، وينمسح كل اللي سويته في حساب المنشأة (ب) بس.</p>',[['إي، ابدأ من جديد',()=>{S=mig(lnSeedB());W=null;TROPEN=false;save();location.hash='#login';toast('رجع حساب المنشأة (ب) لأول التأسيس')},'dng'],['لا',X]])})(A.reset);

// ---- registration gates on the existing platforms ----
const EG={biz:()=>S.est.qw,gs:()=>S.gs.on,mq:()=>S.mqReg,md:()=>S.md.on,cc:()=>S.cc.on,bl:()=>!!S.est.cr};
const EGV={
 biz:()=>({logo:'ق',t:'اختر المنشأة',sub:'ما فيه منشأة مرتبطة بحسابك في قوى. المنشأة الجديدة تفتح ملفها من «فتح ملف منشأة».',c:[['السجل التجاري صادر',!!S.est.cr,'','business.html'],['الترخيص الصناعي صادر (النشاط صناعي)',!!S.sn.lic,'','senaei.html']],bl:'فتح ملف منشأة',note:'بعد فتح الملف تبدأ فترة التأسيس 6 أشهر، وفيها تطلب تأشيرات التأسيس.'}),
 gs:()=>({logo:'ت',t:'اختيار المنشأة',sub:S.gs.auto?'المنشأة تسجلت آلياً مع إصدار السجل التجاري، وتحتاج مشرف يديرها.':'ما فيه منشأة مسجلة لك. المنشأة تنسجل آلياً في التأمينات أول ما يصدر السجل التجاري.',c:[['السجل التجاري صادر',!!S.est.cr,'','business.html'],['ملف المنشأة في التأمينات',!!S.gs.auto,S.gs.auto?'رقم المنشأة '+S.gs.estNo:'']],bl:'تعيين مشرف المنشأة',note:'ما تحتاج تسجل المنشأة بنفسك: الربط مع منصة الأعمال يفتح الملف.'}),
 mq:()=>({logo:'م',t:'اشتراك جديد في مقيم',sub:'المنشأة ما عندها اشتراك في مقيم. الاشتراك يحتاج رقم المنشأة في قوى (مكتب العمل).',c:[['ملف المنشأة في قوى',!!S.est.qw,'','qiwa.html']],bl:'اشتراك جديد',note:'رسوم الاشتراك في المحاكي '+money(MQ_FEE)+' ريال (تدريبي).'}),
 md:()=>({logo:'د',t:'تسجيل منشأة جديدة',sub:'سجّل المنشأة في مُدد عشان ترفع ملفات حماية الأجور.',c:[['ملف المنشأة في قوى',!!S.est.qw,'','qiwa.html'],['حساب المنشأة مفعّل في التأمينات',!!S.gs.on,'','gosi.html']],bl:'تسجيل المنشأة',note:'مُدد يسحب بيانات المنشأة من قوى والتأمينات.'}),
 cc:()=>({logo:'غ',t:'اشتراك جديد',sub:'المنشأة ما عندها اشتراك في الغرفة التجارية.',c:[['السجل التجاري صادر',!!S.est.cr,'','business.html']],bl:'اشتراك جديد',note:'السجل الجديد معفى من رسوم اشتراك الغرفة 3 سنوات.'}),
 bl:()=>({logo:'ب',t:'ما فيه سجل تجاري',sub:'الرخص التجارية في بلدي تحتاج سجل تجاري ساري.',c:[['السجل التجاري صادر',!!S.est.cr,'','business.html']],bl:null,note:'أصدر السجل من منصة الأعمال، وارجع هنا.'})};
function gateView(a){const G=EGV[a](),ok=G.c.every(r=>r[1]);
 return `<div class="gate"><div class="gcard"><span class="logo big">${G.logo}</span><h1>${G.t}</h1><p class="sub">${G.sub}</p>${condList(G.c)}${G.bl?`<button class="pri wide" data-a="estReg" data-x="${a}"${ok?'':' disabled'}>${G.bl}</button>`:''}<p class="note">${G.note}</p><button class="lnk" data-a="logout">خروج</button></div></div><button class="trb" data-a="tr" aria-expanded="${TROPEN}">تلميحات</button>${vTrain()}`}
const _rEG=render;render=function(){if(S.acc==='b'&&S.auth&&EG[S.auth.acct]&&!EG[S.auth.acct]()&&!(route().split('/')[0]==='wizard'&&W)){const app=$('#app');if(app){app.className=LN_CLS;app.innerHTML=TAPE+gateView(S.auth.acct)}return}return _rEG.apply(this,arguments)};
const estPick=(logo,act,sub)=>`<div class="gate"><div class="gcard"><span class="logo big">${logo}</span><h1>اختيار المنشأة</h1><p class="sub">اختر المنشأة اللي بتشتغل عليها.</p><div class="gopts"><button data-a="${act}" data-x="main"><b>${esc(S.est.name)}</b><small>${sub}</small></button></div><button class="lnk" data-a="logout">خروج</button></div></div>`;
const _vgsE=vGsEst;vGsEst=function(){return S.acc==='b'?estPick('ت','gsEst','رقم المنشأة في التأمينات '+S.gs.estNo+' (تدريبي)'):_vgsE()};
const _vmdE=vMdEst;vMdEst=function(){return S.acc==='b'?estPick('د','mdEst','الرقم الوطني الموحد '+S.est.uni):_vmdE()};
const _vccE=vCcEst;vCcEst=function(){return S.acc==='b'?estPick('غ','ccEst','رقم العضوية '+S.cc.memNo+' (تدريبي)'):_vccE()};
const estDl=()=>dl([['اسم المنشأة',S.est.name],['السجل التجاري',S.est.cr||'—'],['الرقم الوطني الموحد',S.est.uni],['النشاط',S.est.act],['العنوان الوطني المختصر',S.locs[0]?S.locs[0].short:'—']]);
const EGW={
 biz:()=>startW({title:'فتح ملف منشأة',svcName:'فتح ملف منشأة',back:'#est',gk:'est_open',crumbs:[['#est','اختيار المنشأة'],[null,'فتح ملف منشأة']],init:{},steps:[
  {t:'بيانات المنشأة الرئيسية',f:[{k:'_i',t:'html',html:()=>estDl()+'<p class="note">البيانات تنسحب من السجل التجاري، وتعديلها يكون من وزارة التجارة.</p>'},{k:'ok',l:'تأكدت إن البيانات صحيحة',t:'check',req:1}]},
  {t:'التراخيص المطلوبة',f:[{k:'_l',t:'html',html:()=>'<p>النشاط صناعي، فلازم تضيف الترخيص الصناعي للمنشأة.</p>'+dl([['الترخيص الصناعي',S.sn.lic?S.sn.lic.no+' (حالة «'+S.sn.lic.st+'»)':'ما فيه']])},{k:'lic',l:'أضف الترخيص الصناعي',t:'check',req:1}]},
  {t:'المستندات',f:[{k:'d1',l:'صورة السجل التجاري (رفع وهمي)',t:'check',req:1},{k:'d2',l:'صورة الترخيص الصناعي (رفع وهمي)',t:'check',req:1},{k:'d3',l:'عقد التأسيس (رفع وهمي)',t:'check',req:1}]}],
  sum:()=>estDl()+'<p class="note">بعد الإرسال ينفتح الملف ويطلع رقم المنشأة في مكتب العمل.</p>',submitL:'إرسال الطلب',
  submit:()=>{Object.assign(S.est,{no:'1-'+rnd(7),qw:true,st:'قائمة',su:S.day});log('قوى: انفتح ملف المنشأة رقم '+S.est.no+' (تدريبي)، وبدأت فترة التأسيس 6 أشهر');save();
   return{t:'انفتح ملف المنشأة',h:`<p>رقم المنشأة: <b>${S.est.no}</b> (تدريبي)</p><p>فترة التأسيس لين ${fmt(S.day+180)}. فيها تطلب رصيد التأسيس من «برنامج المنشآت الجديدة».</p>`,go:'#home'}}}),
 gs:()=>startW({title:'تعيين مشرف المنشأة',svcName:'إدارة المنشأة',back:'#g/est',nav:'g/home',gk:'gs_adm',crumbs:[['#g/est','اختيار المنشأة'],[null,'تعيين مشرف المنشأة']],init:{},steps:[
  {t:'بيانات المنشأة',f:[{k:'_i',t:'html',html:()=>estDl()+dl([['رقم المنشأة في التأمينات',S.gs.estNo],['تاريخ التسجيل',fmt(S.gs.from)],['طريقة التسجيل','آلياً مع إصدار السجل التجاري']])},{k:'ok',l:'تأكدت من بيانات المنشأة',t:'check',req:1}]},
  {t:'المشرف',f:[{k:'_u',t:'html',html:()=>dl([['المشرف',me().name],['الهوية',me().id+' (وهمية)']])},{k:'auth',l:'مرفق تفويض من مدير الشركة (رفع وهمي)',t:'check',req:1}]}],
  sum:()=>'<p>بعد التأكيد تصير مشرف المنشأة، وتقدر تدير المشتركين والفواتير.</p>',submitL:'تأكيد',
  submit:()=>{S.gs.on=true;S.gs.admin=me().id;log('التأمينات: تعينت مشرف لمنشأة '+S.est.name);save();return{t:'تفعّل حساب المنشأة',h:'<p>المشتركين ينسجلون آلياً لما توثق عقودهم في قوى، والفاتورة الشهرية تطلع بعد نهاية كل شهر.</p>',go:'#g/home'}}}),
 mq:()=>startW({title:'اشتراك جديد في مقيم',svcName:'الاشتراك',back:'#m/home',nav:'m/home',gk:'mq_sub',crumbs:[['#m/home','مقيم'],[null,'اشتراك جديد']],init:{},steps:[
  {t:'بيانات المنشأة',f:[{k:'_i',t:'html',html:()=>dl([['اسم المنشأة',S.est.name],['الرقم الوطني الموحد',S.est.uni],['رقم المنشأة في قوى',S.est.no]])},{k:'ok',l:'تأكدت من البيانات',t:'check',req:1}]},
  {t:'المستخدم الرئيسي',f:[{k:'_u',t:'html',html:()=>dl([['المستخدم',me().name],['الصفة','مفوض المنشأة']])},{k:'auth',l:'مرفق تفويض من مدير الشركة (رفع وهمي)',t:'check',req:1}]}],
  sum:()=>dl([['رسوم الاشتراك السنوي',money(MQ_FEE)+' ريال (تدريبي)']]),submitL:'الذهاب لخطوة الدفع',
  submit:()=>{const p=newPay('اشتراك مقيم للمنشأة',MQ_FEE,{k:'mqsub'});return{t:'بانتظار السداد',h:'<p>الاشتراك يتفعل بعد السداد.</p>',pay:p.id,go:'#m/home'}}}),
 md:()=>startW({title:'تسجيل منشأة جديدة',svcName:'تسجيل المنشأة',back:'#d/est',nav:'d/home',gk:'md_reg',crumbs:[['#d/est','اختيار المنشأة'],[null,'تسجيل منشأة جديدة']],init:{},steps:[
  {t:'بيانات المنشأة',f:[{k:'_i',t:'html',html:()=>estDl()+dl([['رقم المنشأة في قوى',S.est.no],['رقم المنشأة في التأمينات',S.gs.estNo]])},{k:'ok',l:'تأكدت من البيانات',t:'check',req:1}]},
  {t:'حساب الرواتب',f:[{k:'acc',l:'الحساب البنكي اللي تنصرف منه الرواتب',t:'select',o:['حساب الشركة SA44 •••• '+ARK_CO.iban.slice(-4)+' (تدريبي)'],req:1},{k:'_n',t:'html',html:()=>'<p class="note">في المحاكي ما تكتب أي رقم حساب: الحساب الوهمي مسحوب من بيانات الشركة.</p>'}]},
  {t:'الأدوار',f:[{k:'_r',t:'html',html:()=>dl([['مفوض حماية الأجور',me().name]])},{k:'terms',l:'أوافق على الشروط والأحكام',t:'check',req:1}]}],
  sum:()=>'<p>بعد التسجيل ترفع ملف الأجور كل شهر من «رفع ملف الأجور».</p>',submitL:'تسجيل',
  submit:d=>{Object.assign(S.md,{on:true,from:S.day,acc:d.acc,roles:[{uid:me().id,role:'مفوض حماية الأجور'}]});log('مُدد: تسجلت المنشأة');save();return{t:'تسجلت المنشأة في مُدد',h:'<p>أول ملف أجور يكون للشهر الحالي، وترفعه بعد ما يخلص الشهر.</p>',go:'#d/home'}}}),
 cc:()=>startW({title:'اشتراك جديد',svcName:'الاشتراك',back:'#c/est',nav:'c/sub',gk:'cc_new',crumbs:[['#c/est','اختيار الاشتراك'],[null,'اشتراك جديد']],init:{},steps:[
  {t:'بيانات السجل',f:[{k:'_i',t:'html',html:()=>estDl()+dl([['رأس المال',money(S.est.cap)+' ريال']])},{k:'ok',l:'تأكدت من البيانات',t:'check',req:1}]},
  {t:'الدرجة والرسوم',f:[{k:'_f',t:'html',html:()=>dl([['درجة الاشتراك','الثالثة (في المحاكي)'],['رسوم الاشتراك','معفى 3 سنوات (سجل جديد)']])}]}],
  sum:()=>'<p>الاشتراك يصدر على طول بدون رسوم.</p>',submitL:'إصدار الاشتراك',
  submit:()=>{const c0=(S.bz.co&&S.bz.co.issued!=null)?S.bz.co.issued:S.day;Object.assign(S.cc,{on:true,memNo:rnd(6),cat:'الثالثة',exp:c0+1095});log('الغرفة التجارية: صدر الاشتراك رقم '+S.cc.memNo+' معفى لين '+fmt(S.cc.exp));save();
   return{t:'صدر الاشتراك',h:`<p>رقم العضوية: <b>${S.cc.memNo}</b> (تدريبي)</p><p>الإعفاء لين ${fmt(S.cc.exp)}. الجاي: اعتماد توقيعك من «اعتماد التوقيع».</p>`,go:'#c/home'}}})};
A.estReg=a=>{const G=EGV[a]&&EGV[a]();if(!G||!G.c.every(r=>r[1]))return toast('الشروط ناقصة',1);EGW[a]()};

// ---- Qiwa subscription for the new establishment (official guide «الاشتراك في قوى»: review establishment info, accept terms, go to payment) ----
const QSUB_FEE=2000;
const qwSubOk=()=>S.acc!=='b'||!!(S.est.qsub&&S.est.qsub>=S.day);
const _swE=startW;startW=function(cfg){if(S.acc==='b'&&S.auth&&S.auth.acct==='biz'&&S.est.qw&&!qwSubOk()&&!(cfg&&(cfg.free||cfg.qsub))){modal('<h3>المنشأة غير مشتركة في قوى</h3><p>عشان تستخدم خدمات قوى أعمال، اشترك في قوى أول.</p>',[['اشترك في قوى',()=>{A.qwSub()},'pri'],['إلغاء',X]]);return}return _swE(cfg)};
A.qwSub=()=>startW({title:'الاشتراك في قوى',svcName:'الاشتراكات وإدارة الصلاحيات',back:'#home',gk:'qw_sub',free:1,qsub:1,crumbs:[['#home','لوحة المعلومات'],[null,'الاشتراك في قوى']],init:{},steps:[
 {t:'معلومات المنشأة',f:[{k:'_i',t:'html',html:()=>estDl()+dl([['رقم المنشأة في قوى',S.est.no]])},{k:'ok',l:'راجعت معلومات المنشأة',t:'check',req:1}]},
 {t:'الشروط والأحكام',f:[{k:'_t',t:'html',html:()=>'<ul class="plain"><li>الاشتراك سنوي، ويتجدد من «الاشتراكات وإدارة الصلاحيات».</li><li>الاشتراك يفعّل خدمات قوى أعمال للمنشأة ومفوضيها.</li></ul>'},{k:'terms',l:'قرأت الشروط والأحكام وأوافق عليها',t:'check',req:1}]}],
 sum:()=>dl([['المنشأة',S.est.name],['مدة الاشتراك','سنة'],['المبلغ',money(QSUB_FEE)+' ريال (تدريبي)']]),submitL:'الذهاب لخطوة الدفع',
 submit:()=>{const p=newPay('الاشتراك في قوى',QSUB_FEE,{k:'qsub'});return{t:'بانتظار الدفع',h:'<p>الاشتراك يتفعّل بعد السداد.</p>',pay:p.id,go:'#home'}}});
const _vhE=vHome;vHome=function(){const h=_vhE();if(S.acc!=='b'||qwSubOk())return h;return '<section class="card" style="border-inline-start:4px solid var(--pri)"><h2 class="sh" style="margin-top:0">المنشأة غير مشتركة في قوى</h2><p>اشترك في قوى عشان تقدر تستخدم خدمات قوى أعمال.</p><button class="pri" data-a="qwSub">اشترك في قوى</button></section>'+h};

// ---- new services on existing platforms ----
SVC.startup=()=>{const m=M(),c=[['ملف المنشأة مفتوح في قوى',!!S.est.qw],['المنشأة في فترة التأسيس (6 أشهر)',estSu(),S.est.su!=null?'لين '+fmt(S.est.su+180):''],['السجل التجاري ساري',m.crOk],['ملف المنشأة في مقيم (في المحاكي)',!!S.mqReg,'','muqeem.html']],ok=c.every(r=>r[1]);
 return svcHead('startup','برنامج المنشآت الجديدة','رصيد تأشيرات التأسيس للمنشأة الجديدة خلال فترة التأسيس.',`<button class="pri" data-a="suReq"${ok&&!S.est.vsu?'':' disabled'}>طلب رصيد التأسيس</button>`)+condHead('شروط الخدمة',c)+
 `<div class="tiles">${tile('رصيد التأسيس',S.est.vsu||0,'تأشيرة')}${tile('المتاح الحين',m.recruit,'تأشيرة أو نقل')}${tile('التأشيرات الصادرة',arkV(),'من 5')}</div><p class="note">في المحاكي: بعد توثيق عقد أول سعودي يزيد الرصيد 2 (تأشيرة فورية ونقل خدمات).</p>`};
A.suReq=()=>startW({title:'طلب رصيد التأسيس',svcName:'برنامج المنشآت الجديدة',back:'#svc/startup',gk:'startup',init:{},steps:[
 {t:'تعليمات الخدمة',f:[{k:'_i',t:'html',html:()=>'<ul class="plain">'+FACTS.startup.map(x=>'<li>'+x+'</li>').join('')+'</ul>'},{k:'read',l:'قرأت تعليمات الخدمة',t:'check',req:1}]}],
 sum:()=>dl([['المنشأة',S.est.name],['رصيد التأسيس','تأشيرتين']]),submitL:'إرسال الطلب',
 submit:()=>{S.est.vsu=2;log('قوى: انضاف رصيد التأسيس (تأشيرتين)');save();return{t:'انضاف رصيد التأسيس',h:'<p>صار عندك رصيد تأشيرتين. أصدرهم من «تأشيرات العمل الفوري».</p>',go:'#svc/visas'}}});
const _svE=SVC.visas;SVC.visas=()=>{const h=_svE();if(S.acc!=='b')return h;const V=S.visas.filter(v=>v.st==='صادرة');
 return h+'<h2 class="sh">ربط التأشيرات بالعمالة</h2><p class="sub">في الواقع تفوّض على التأشيرة في منصة التأشيرات (برا المحاكي)، ويختمها العامل في سفارة بلده ويسافر. هنا تربطها بالعامل، ويوصل بعد 7 أيام (في المحاكي).</p>'+
 (V.length?`<div class="tw"><table class="tb"><thead><tr><th>التأشيرة</th><th>العمالة المربوطة</th><th>الإجراء</th></tr></thead><tbody>${V.map(v=>{const L=v.links||[];return `<tr><td>${v.id}<small>${v.prof}، ${v.nat}، العدد ${v.n}</small></td><td>${L.length?L.map(l=>esc(ARK_W.find(x=>x.id===l.w).name)+`<small>${l.done?'وصل '+fmt(l.arr):'يوصل '+fmt(l.arr)}</small>`).join(''):'—'}</td><td>${L.length<v.n?`<button class="lnk" data-a="arkLink" data-x="${v.id}">ربط بعامل</button>`:'مكتمل'}</td></tr>`}).join('')}</tbody></table></div>`:'<p class="empty">أصدر التأشيرات أول.</p>')};
A.arkLink=vid=>{const v=S.visas.find(x=>x.id===vid);if(!v)return;const used=S.visas.flatMap(x=>(x.links||[]).map(l=>l.w)),C=ARK_W.filter(w=>!used.includes(w.id)&&w.prof===v.prof&&w.nat===v.nat);
 if(!C.length)return modal(`<h3>ما فيه عامل يناسب التأشيرة</h3><p>التأشيرة صادرة لمهنة «${esc(v.prof)}» من ${esc(v.nat)}، وما فيه عامل بنفس المهنة والجنسية ما انربط. راجع ورقة «الموظفين» في الإكسل.</p>`,[['تمام',X]]);
 modal(`<h3>ربط التأشيرة بعامل</h3><p>اختر العامل اللي بيجي على التأشيرة ${v.id}.</p><p><select id="arkw" aria-label="العامل">${C.map(w=>`<option value="${w.id}">${esc(w.name)}، جواز ${w.pp}</option>`).join('')}</select></p><p class="note">في المحاكي يوصل بعد 7 أيام من الربط.</p>`,
  [['ربط',()=>{const el=$('#arkw'),id=el?el.value:C[0].id;(v.links=v.links||[]).push({w:id,arr:S.day+7});log('ربطت التأشيرة '+v.id+' بـ'+ARK_W.find(w=>w.id===id).name+' في منصة التأشيرات (محاكاة)');save();render()},'pri'],['إلغاء',X]])};
MNAV.push(['m/bal','رصيد المنشأة','wallet']);
MV.bal=()=>{const P=S.pays.filter(p=>p.eff&&p.eff.k==='moi'&&p.st==='قيد السداد');return mqHead('رصيد المنشأة','رصيد المنشأة في وزارة الداخلية. منه تنخصم رسوم التأشيرات وخدمات الجوازات.',`<button class="pri" data-a="moiTop">شحن الرصيد</button>`)+
 `<div class="tiles">${tile('الرصيد الحالي',money(S.est.moi),'ريال',S.est.moi<2000?'warn':'')}${tile('يكفي تأشيرات',Math.floor(S.est.moi/2000),'كل تأشيرة 2,000 ريال')}</div>`+(P.length?'<h2 class="sh">فواتير شحن ما انسددت</h2>'+P.map(p=>payBox({pay:p.id,stage:'sadad'})).join(''):'')};
A.moiTop=()=>startW({title:'شحن رصيد المنشأة',svcName:'رصيد المنشأة',back:'#m/bal',nav:'m/bal',gk:'mq_bal',crumbs:[['#m/home','الرئيسية'],['#m/bal','رصيد المنشأة'],[null,'شحن الرصيد']],init:{},free:1,steps:[
 {t:'المبلغ',f:[{k:'amt',l:'مبلغ الشحن',t:'radio',o:[2000,4000,6000,10000].map(x=>({v:String(x),l:money(x)+' ريال'})),req:1}]}],
 sum:d=>dl([['مبلغ الشحن',money(d.amt)+' ريال'],['طريقة الدفع','سداد']]),submitL:'إصدار فاتورة سداد',
 submit:d=>{const p=newPay('شحن رصيد المنشأة (وزارة الداخلية)',+d.amt,{k:'moi',amt:+d.amt});return{t:'طلعت فاتورة الشحن',h:'<p>الرصيد يزيد بعد السداد.</p>',pay:p.id,go:'#m/bal'}}});

const BILLER={qiwa:'محاكاة قوى',mq:'محاكاة وزارة الداخلية',gs:'محاكاة التأمينات',md:'محاكاة مُدد',cc:'محاكاة الغرفة التجارية',bl:'محاكاة بلدي',bz:'محاكاة منصة الأعمال',sn:'محاكاة صناعي'};
const _pbE=payBox;payBox=function(r){const h=_pbE(r),p=r&&S.pays.find(x=>x.id===r.pay),who=(p&&p.biller)||BILLER[LN_PL]||'محاكاة';if(LN_PL==='qiwa'&&!(p&&p.biller))return h;return h.replace('محاكاة قوى',who).replace('<a class="b" href="#svc/pays">ادفع لاحقاً</a>',LN_PL==='qiwa'?'<a class="b" href="#svc/pays">ادفع لاحقاً</a>':'')};
// ---- the founding checklist in «تلميحات» ----
const PLN={'qiwa.html':'قوى','muqeem.html':'مقيم','gosi.html':'التأمينات','mudad.html':'مُدد','chamber.html':'الغرفة','balady.html':'بلدي','business.html':'منصة الأعمال','senaei.html':'صناعي'};
const ARK=[
 ['تسجيل المستثمر الأجنبي','business.html','#z/inv',()=>!!(S.bz.inv&&S.bz.inv.st==='مسجل'),'منصة الأعمال ← تسجيل المستثمر. بيانات الشركة الأم في ورقة «بيانات التسجيل». بعد الإرسال قدّم الوقت أسبوعين وسدّد الفاتورة.'],
 ['حجز الاسم التجاري','business.html','#z/name',()=>!!S.bz.tn,'منصة الأعمال ← الأسماء التجارية. اختر أي اسم وهمي من عندك، واكتبه بدون «شركة» و«ذات مسؤولية محدودة».'],
 ['تأسيس الشركة وإصدار السجل التجاري','business.html','#z/co',()=>!!S.est.cr,'منصة الأعمال ← تأسيس الشركات. المدير فيكرام ناير، ورأس المال 1,000,000، والعنوان DMSA3517. بعد السداد يصدر السجل، والتأمينات تفتح ملف المنشأة آلياً.'],
 ['الاشتراك في الغرفة التجارية','chamber.html','#c/home',()=>!!S.cc.on,'الغرفة التجارية ← اشتراك جديد. السجل الجديد معفى من الرسوم 3 سنوات.'],
 ['الترخيص الصناعي: حالة «التأسيس»','senaei.html','#s/lic',()=>!!S.sn.lic,'صناعي ← الترخيص الصناعي ← إصدار ترخيص. المنتجات والمواد الخام والطاقة في قسم المصنع بالإكسل. الإصدار مجاني.'],
 ['الرخصة التجارية للمصنع','balady.html','#b/lic',()=>arkBl(),'بلدي ← إدارة الرخص ← إصدار رخصة. النشاط غير فوري: بعد الإرسال قدّم الوقت، وسدّد من «إدارة الطلبات».'],
 ['فتح ملف المنشأة في قوى والاشتراك','qiwa.html','#est',()=>!!S.est.qw&&qwSubOk(),'قوى أعمال ← فتح ملف منشأة، ويحتاج السجل والترخيص الصناعي. بعدها «اشترك في قوى» من لوحة المعلومات وسدّد.'],
 ['تفعيل حساب المنشأة في التأمينات','gosi.html','#g/home',()=>!!S.gs.on,'التأمينات ← تعيين مشرف المنشأة. الملف انفتح آلياً مع السجل.'],
 ['الاشتراك في مقيم وشحن رصيد الداخلية','muqeem.html','#m/bal',()=>!!S.mqReg&&S.pays.some(p=>p.eff&&p.eff.k==='moi'&&p.st==='مدفوع'),'مقيم ← اشتراك جديد وسدّد. بعدها «رصيد المنشأة» واشحن 6,000 ريال (رسوم 3 تأشيرات).'],
 ['التسجيل في مُدد','mudad.html','#d/home',()=>!!S.md.on,'مُدد ← تسجيل منشأة جديدة. يحتاج ملف قوى وحساب التأمينات مفعّل.'],
 ['توظيفك أنت: أول سعودي','qiwa.html','#svc/contracts',()=>S.emps.some(e=>e.saudi&&e.c.st==='موثق'),'قوى ← إدارة عقود العمل ← عقد جديد: هويتك 1000000971 وميلادك 1990/04/18، والأجر 8000 و2000 و800. بعدها ادخل قوى أفراد من «تبديل سريع للحساب» ووافق.'],
 ['رصيد التأسيس وأول تأشيرتين','qiwa.html','#svc/startup',()=>arkV()>=2,'قوى ← برنامج المنشآت الجديدة ← طلب رصيد التأسيس. بعدها تأشيرات العمل الفوري: «مدير مصنع» من الهند، و«مشرف إنتاج» من الهند.'],
 ['التأشيرة الثالثة بعد التوطين','qiwa.html','#svc/visas',()=>arkV()>=3,'بعد توثيق عقدك يزيد الرصيد. أصدر تأشيرة «مشغل آلات» من بنغلاديش.'],
 ['نقل خدمات مارلون كروز','qiwa.html','#svc/transfer',()=>!!E('2000000981'),'قوى ← نقل الخدمات: إقامته 2000000981 وميلاده 1987/08/30. يوافق من قوى أفراد، وبعدها صاحب عمله، وتسدد، و14 يوم عند الداخلية.'],
 ['وصول العمالة: فحص وتأمين، رخصة عمل، إقامة','qiwa.html','#svc/visas',()=>ARK_W.every(w=>{const e=E(w.id);return !!(e&&e.wp>S.day&&e.iq!=null&&e.iq>S.day)}),'اربط كل تأشيرة بعاملها، وقدّم الوقت أسبوع. بعد الوصول سجّل الفحص والتأمين من تحت، ثم رخصة العمل من قوى، ثم الإقامة من مقيم.'],
 ['الترخيص الصناعي: «الإنشاء» ثم «الإنتاج»','senaei.html','#s/lic',()=>!!(S.sn.lic&&S.sn.lic.st==='الإنتاج'),'«الإنشاء» يحتاج عقد الإيجار وتصريح الإنشاء البيئي. «الإنتاج» يحتاج تصريح التشغيل وشهادة السلامة ورخصة بلدي سارية. الأرقام في الإكسل.'],
 ['أول ملف حماية أجور','mudad.html','#d/up',()=>Object.keys(S.md.wps||{}).length>0,'مُدد ← رفع ملف الأجور. ملف الشهر ينرفع بعد ما يخلص: قدّم الوقت لين الشهر الجاي.']];
A.arkGo=i=>{const a=ARK[+i];TROPEN=false;W=null;if(location.hash===a[2])render();else location.hash=a[2]};
A.arkMed=id=>{const e=E(id);if(!e)return;e.med=true;e.ins=true;log('انسجل الفحص الطبي والتأمين الصحي لـ'+e.name+' (وثيقة '+ARK_CO.ins+'، تدريبي)');save();render()};
function arkList(){const n=ARK.filter(a=>a[3]()).length,cur=LN_FILES[LN_PL],med=S.emps.filter(e=>!e.saudi&&!e.left&&!e.med);
 return `<section><h4>خطوات تأسيس المنشأة (ب): ${n} من ${ARK.length}</h4><div class="prog"><i style="width:${n/ARK.length*100}%"></i></div><ul class="tasks">${ARK.map((a,i)=>{const ok=a[3]();return `<li class="${ok?'done':''}"><span class="tk">${ok?'✓':''}</span><div><b>${i+1}. ${a[0]}</b><details><summary>تلميح</summary><p>${a[4]}</p></details>${a[1]===cur?`<button class="lnk" data-a="arkGo" data-x="${i}">روح للخدمة</button>`:`<a class="lnk" href="${a[1]}${a[2]}">افتح ${PLN[a[1]]}</a>`}</div></li>`}).join('')}</ul>
 <p class="note">العنوان الوطني والحساب البنكي والزكاة والتصاريح البيئية وشهادة السلامة برا المحاكي، وأرقامها جاهزة في الإكسل وتدخلها لما تطلبها المنصة.</p></section>`+
 (med.length?`<section><h4>برا المنصات: الفحص الطبي والتأمين الصحي</h4><p class="sub">في الواقع الفحص في مركز طبي معتمد والتأمين من شركة تأمين، والنتيجة توصل الجوازات إلكترونياً.</p>${med.map(e=>`<button data-a="arkMed" data-x="${e.id}">سجّل الفحص والتأمين لـ${esc(e.name)}</button>`).join(' ')}</section>`:'')}
const _vtE=vTrain;vTrain=function(){if(S.acc!=='b')return _vtE();const T0=TASKS.splice(0);try{return _vtE().replace(/<section><h4>المهام:[\s\S]*?<\/ul><\/section>/,arkList())}finally{TASKS.push(...T0)}};

// ---- shared builder for the two founding platforms (منصة الأعمال، صناعي) ----
function lnPlat(c){
 const sh=v=>{const [r,x]=route().split('/'),nk=r==='wizard'?(W&&W.cfg.nav||c.pre+'/home'):c.pre+'/'+(x||'home'),u=me();
  return `<header class="top"><button class="mb" data-a="nav" aria-label="القائمة">${ic('menu')}</button><a class="brand" href="#${c.pre}/home"><span class="logo">${c.logo}</span><span><b>محاكاة ${c.name}</b><small>${c.sub}، بيئة تدريب</small></span></a>
  <div class="tr"><span class="estc"><span class="si" style="width:28px;height:28px">${ic('building')}</span><span><b>${esc(S.est.name)}</b><small>${S.est.cr?'السجل التجاري '+S.est.cr:'ما صدر سجل للحين'}</small></span></span><span class="who"><span class="av">${esc(u.name.replace(/[()]/g,'').trim().slice(0,1))}</span><span class="wn"><b>${esc(u.name)}</b><small>${c.role}</small></span></span><button class="out" data-a="logout">خروج</button></div></header>${TAPE}
  <div class="lay"><nav class="side${NAVOPEN?' open':''}" aria-label="قائمة ${c.name}">${c.nav.map(n=>`<a href="#${n[0]}" class="${nk===n[0]?'on':''}">${ic(n[2])}<span>${n[1]}</span></a>`).join('')}</nav>${NAVOPEN?'<div class="scrim" data-a="nav"></div>':''}
  <main id="mn">${v}<p class="foot">محاكاة تعليمية ببيانات وهمية. غير تابعة لـ${c.org} ولا لأي جهة حكومية. الأرقام المكتوب عندها «تدريبي» مو رسمية.</p></main></div>
  <button class="trb" data-a="tr" aria-expanded="${TROPEN}">تلميحات</button>${vTrain()}`};
 const _r=render;render=function(){const on=!!(S.auth&&S.auth.acct===c.acct),app=$('#app');if(!on)return _r.apply(this,arguments);if(app)app.className=c.cls;const [r,x]=route().split('/');
  if(S.acc!=='b'){app.innerHTML=TAPE+`<div class="gate"><div class="gcard"><span class="logo big">${c.logo}</span><h1>${c.name}</h1><p class="sub">هذي المنصة لتأسيس منشأة جديدة. المنشأة (أ) قائمة من قبل، فبدّل لحساب «المنشأة (ب)» من صفحة المنصات.</p><a class="pri wide" href="index.html">صفحة المنصات</a><button class="lnk" data-a="logout">خروج</button></div></div>`;return}
  if(r==='wizard'&&W){app.innerHTML=sh(vWizard());return}
  if(r!==c.pre){location.replace('#'+c.pre+'/home');return}
  app.innerHTML=sh((c.views[x]||c.views.home)())};
 const _vn=vNafath;vNafath=function(){if(!NF||NF.acct!==c.acct)return _vn();NF.acct='biz';let h;try{h=_vn()}finally{NF.acct=c.acct}return h.replace(/محاكاة قوى أعمال/g,'محاكاة '+c.name).replace(/قوى أعمال/g,c.name)};
 const _lg=login;login=function(acct,uid){if(acct!==c.acct)return _lg(acct,uid);S.auth={acct,uid};NF=null;track();save();location.hash='#'+c.pre+'/home'};
 return sh}

// ===== q15.js: منصة الأعمال (محاكاة) — investor registration (MISA), trade name and LLC + CR (MoC). Account «المنشأة (ب)». =====
document.head.insertAdjacentHTML('beforeend','<style>#app.bz .side a.on{box-shadow:inset -3px 0 0 #e7b3cf}.aoa{border:1px dashed #c9a3b8;border-radius:10px;padding:12px 14px;position:relative;background:#fff;overflow:hidden}.aoa::after{content:"نموذج تدريبي";position:absolute;inset:0;display:grid;place-items:center;font-size:34px;font-weight:800;color:rgba(163,54,111,.12);transform:rotate(-12deg);pointer-events:none}</style>');
Object.assign(CH,{'مسجل':'g','صادر':'g','محجوز':'g','مستخدم':'g','الإنتاج':'g'});
const BZ_CR=1600;
const BZNAV=[['z/home','الرئيسية','home'],['z/inv','تسجيل المستثمر','id'],['z/name','الأسماء التجارية','doc'],['z/co','تأسيس الشركات','building'],['z/req','طلباتي','search']];
const BZS=[['z/inv','تسجيل مستثمر أجنبي','وزارة الاستثمار: تسجيل الشركة الأجنبية كمستثمر','id'],['z/name','حجز اسم تجاري','وزارة التجارة: حجز الاسم بدون نوع الكيان','doc'],['z/co','تأسيس شركة ذات مسؤولية محدودة','عقد التأسيس وقيد السجل التجاري','building']];
const BZ_CTRY=['الهند','الإمارات','المملكة المتحدة','الصين','سنغافورة'];
const bzTnOk=()=>!!(S.bz.tn&&!S.bz.tn.used&&S.bz.tn.exp>=S.day);
const bzHead=(t,desc,act)=>crumbs([['#z/home','الرئيسية'],[null,t]])+`<div class="ph"><div><h1>${t}</h1><p class="sub">${desc}</p></div>${act?`<div class="pa">${act}</div>`:''}</div>`;
const bzCoC=()=>[['المستثمر مسجل في وزارة الاستثمار',!!(S.bz.inv&&S.bz.inv.st==='مسجل'),'','#z/inv'],['الاسم التجاري محجوز وساري',bzTnOk(),'','#z/name']];
const bzAoaHtml=d=>`<div class="aoa"><h3>عقد تأسيس ${esc('شركة '+S.bz.tn.ar+' ذات مسؤولية محدودة')}</h3><ol class="plain"><li>الشريك: ${ARK_PAR.name} (${ARK_PAR.ctry})، بنسبة ${S.bz.inv?S.bz.inv.share:100}%.</li><li>رأس المال: ${money(d.cap)} ريال.</li><li>المدير: ${esc(d.mgr||'')}.</li><li>النشاط: ${ARK_ACT}.</li><li>المركز الرئيسي: ${esc(d.city||'')}، العنوان الوطني ${esc(String(d.addr||'').toUpperCase())}.</li><li>باقي الأحكام حسب نظام الشركات (مختصرة في المحاكي).</li></ol></div>`;
const BZX={};
BZX.home=()=>{const L=[],i=S.bz.inv,c=S.bz.co;
 if(!i||i.st==='ملغى')L.push(['amber','ابدأ بتسجيل الشركة الأم كمستثمر أجنبي','#z/inv']);
 else if(i.st==='قيد المراجعة')L.push(['amber','طلب تسجيل المستثمر عند وزارة الاستثمار، والرد المتوقع '+fmt(i.due),'#z/inv']);
 else if(i.st==='بانتظار السداد')L.push(['red','فاتورة تسجيل المستثمر بانتظار السداد','#z/inv']);
 if(!S.bz.tn)L.push(['amber','احجز الاسم التجاري','#z/name']);
 if(c&&c.st==='بانتظار السداد')L.push(['red','رسوم قيد السجل بانتظار السداد','#z/co']);
 return `<div class="ph"><div><h1>الرئيسية</h1><p class="sub">تأسيس المنشأة من مكان واحد: الطلبات تروح لوزارة الاستثمار ووزارة التجارة، والسجل لما يصدر ينربط مع التأمينات والغرفة.</p></div></div>
 <div class="tiles">${tile('تسجيل المستثمر',i?i.st:'ما سجّلت')}${tile('الاسم التجاري',S.bz.tn?'محجوز':'ما انحجز')}${tile('السجل التجاري',S.est.cr||'ما صدر')}</div>
 <h2 class="sh">تحتاج إجراء</h2>${L.length?`<ul class="al">${L.map(a=>`<li class="${a[0]}"><a href="${a[2]}">${esc(a[1])}</a></li>`).join('')}</ul>`:'<p class="empty">ما فيه شي معلّق.</p>'}
 <h2 class="sh">الخدمات</h2><div class="svs">${BZS.map(s=>`<a class="sv" href="#${s[0]}"><span class="si">${ic(s[3])}</span><span><b>${s[1]}</b><small>${s[2]}</small></span></a>`).join('')}</div>`};
BZX.inv=()=>{const i=S.bz.inv,can=!i||i.st==='ملغى';
 return bzHead('تسجيل مستثمر أجنبي','تسجيل الشركة الأجنبية كمستثمر في وزارة الاستثمار. في نظام الاستثمار الجديد التسجيل حل محل الترخيص.',can?'<button class="pri" data-a="bzInv">تسجيل مستثمر جديد</button>':'')+
 '<details class="about"><summary>عن الخدمة</summary><div class="ab2"><div><ul><li>المستثمر الأجنبي يسجل قبل ما يبدأ الاستثمار.</li><li>المستندات: السجل التجاري للشركة الأم مصدق من السفارة السعودية، والقوائم المالية لآخر سنة مصدقة.</li><li>المراجعة 10 أيام عمل، وبعد القبول تسدد الرسوم خلال 15 يوم عمل.</li><li>مبلغ الرسوم في المحاكي تدريبي.</li></ul></div></div></details>'+
 (i?'<h2 class="sh">الطلب</h2>'+dl([['رقم الطلب',i.no],['الحالة',i.st],['تاريخ التقديم',fmt(i.d)],['الشركة الأم',ARK_PAR.name]].concat(i.no2?[['رقم تسجيل المستثمر',i.no2+' (تدريبي)']]:[]).concat(i.st==='قيد المراجعة'?[['الرد المتوقع',fmt(i.due)]]:[]))+
  (i.st==='بانتظار السداد'?payBox({pay:i.pay,stage:'sadad'})+`<p class="note">آخر مهلة للسداد ${fmt(i.acc+21)} (15 يوم عمل).</p>`:'')+(i.st==='قيد المراجعة'?'<p class="note">قدّم الوقت من «تلميحات» عشان يوصل الرد.</p>':''):'<p class="empty">ما فيه طلب تسجيل للحين.</p>')};
A.bzInv=()=>{const i=S.bz.inv;if(i&&i.st!=='ملغى')return toast('عندك طلب تسجيل قائم',1);startW({title:'تسجيل مستثمر أجنبي',svcName:'تسجيل المستثمر',back:'#z/inv',nav:'z/inv',gk:'bz_inv',crumbs:[['#z/home','الرئيسية'],['#z/inv','تسجيل المستثمر'],[null,'تسجيل مستثمر جديد']],init:{typ:'شركة',share:100},steps:[
 {t:'نوع المستثمر',f:[{k:'typ',l:'نوع المستثمر',t:'radio',o:[{v:'شركة',l:'شخص اعتباري أجنبي (شركة)'},{v:'فرد',l:'شخص طبيعي أجنبي',dis:1}],req:1}]},
 {t:'بيانات الشركة الأم',f:[{k:'par',l:'اسم الشركة الأم (مثل سجلها)',t:'text',dir:'ltr',req:1,v:v=>nz(v)===nz(ARK_PAR.name)?'':'الاسم لازم يطابق سجل الشركة الأم: '+ARK_PAR.name},
  {k:'ctry',l:'بلد التأسيس',t:'select',o:BZ_CTRY,req:1,v:v=>v===ARK_PAR.ctry?'':'البلد ما يطابق سجل الشركة الأم'},
  {k:'reg',l:'رقم السجل في بلد الشركة',t:'text',dir:'ltr',req:1,v:v=>nz(v)===nz(ARK_PAR.reg)?'':'الرقم ما يطابق سجل الشركة الأم'},
  {k:'rep',l:'الممثل النظامي',t:'text',dir:'ltr',req:1,v:v=>nz(v)===nz(ARK_PAR.rep)?'':'الاسم ما يطابق الممثل في المستندات'},
  {k:'repId',l:'رقم جواز الممثل (وهمي)',t:'text',dir:'ltr',req:1,v:v=>nz(v)===nz(ARK_PAR.repId)?'':'الرقم ما يطابق المستندات'}]},
 {t:'بيانات الاستثمار',f:[{k:'sec',l:'القطاع',t:'select',o:['الصناعة التحويلية','التجارة','الخدمات'],req:1,v:v=>v==='الصناعة التحويلية'?'':'النشاط صناعي، فالقطاع الصناعة التحويلية'},{k:'act',l:'النشاط',t:'radio',o:[{v:ARK_ACT,l:ARK_ACT}],req:1},{k:'share',l:'نسبة ملكية المستثمر %',t:'number',req:1,v:v=>+v>0&&+v<=100?'':'النسبة بين 1 و100'}]},
 {t:'المستندات',f:[{k:'c1',l:'السجل التجاري للشركة الأم مصدق من السفارة السعودية (رفع وهمي)',t:'check',req:1},{k:'c2',l:'القوائم المالية لآخر سنة مالية مصدقة (رفع وهمي)',t:'check',req:1},{k:'att',l:'رقم التصديق',t:'text',dir:'ltr',req:1,v:v=>nz(v)===nz(ARK_PAR.att)?'':'رقم التصديق ما يطابق المستندات'}]}],
 sum:d=>dl([['نوع المستثمر','شخص اعتباري أجنبي'],['الشركة الأم',d.par],['بلد التأسيس',d.ctry],['رقم السجل',d.reg],['الممثل النظامي',d.rep],['القطاع',d.sec],['النشاط',d.act],['نسبة الملكية',d.share+'%']])+'<p class="note">بعد الإرسال يراجع الطلب في وزارة الاستثمار 10 أيام عمل.</p>',submitL:'إرسال الطلب',
 submit:d=>{S.bz.inv={no:'MISA-'+rnd(6),st:'قيد المراجعة',d:S.day,due:S.day+14,share:+d.share,sec:d.sec};log('منصة الأعمال: انرسل طلب تسجيل المستثمر '+S.bz.inv.no+' لوزارة الاستثمار');save();
  return{t:'انرسل طلب تسجيل المستثمر',h:`<p>رقم الطلب: <b>${S.bz.inv.no}</b></p><p>الطلب عند وزارة الاستثمار للمراجعة 10 أيام عمل. بعد القبول تطلع فاتورة الرسوم، وتسددها خلال 15 يوم عمل.</p><p class="note">في المحاكي: قدّم الوقت أسبوعين من «تلميحات».</p>`,go:'#z/inv'}}})};
BZX.name=()=>{const t=S.bz.tn;return bzHead('الأسماء التجارية','حجز الاسم التجاري قبل التأسيس.',t?'':'<button class="pri" data-a="bzName">حجز اسم تجاري</button>')+
 '<p class="note">في نظام الأسماء التجارية الجديد (من 3 أبريل 2025) تحجز الاسم بس، بدون نوع الكيان (مؤسسة أو شركة) وبدون النشاط.</p>'+
 (t?dl([['الاسم بالعربي',t.ar],['الاسم بالإنجليزي',t.en],['رقم الحجز',t.no+' (تدريبي)'],['الحالة',t.used?'مقيد في السجل':bzTnOk()?'محجوز':'انتهى الحجز'],['ينتهي الحجز',t.used?'—':fmt(t.exp)+' (في المحاكي)']]):'<p class="empty">ما حجزت اسم للحين.</p>')};
A.bzName=()=>startW({title:'حجز اسم تجاري',svcName:'الأسماء التجارية',back:'#z/name',nav:'z/name',gk:'bz_tn',crumbs:[['#z/home','الرئيسية'],['#z/name','الأسماء التجارية'],[null,'حجز اسم تجاري']],init:{},steps:[
 {t:'الاسم',f:[{k:'ar',l:'الاسم التجاري بالعربي',t:'text',req:1,v:v=>/شركة|مؤسسة|مسؤولية|محدودة/.test(v)?'اكتب الاسم بس، بدون نوع الكيان':''},
  {k:'en',l:'الاسم التجاري بالإنجليزي',t:'text',dir:'ltr',req:1,v:v=>/\b(llc|co|company|ltd)\b/i.test(v)?'اكتب الاسم بس، بدون نوع الكيان':''}]},
 {t:'التحقق',f:[{k:'_c',t:'html',html:d=>'<p class="okm">✓ الاسم متاح وما يشابه اسم محجوز (محاكاة)</p>'+dl([['بالعربي',d.ar],['بالإنجليزي',d.en]])},{k:'ack',l:'أقر إن الاسم ما يخالف ضوابط الأسماء التجارية',t:'check',req:1}]}],
 sum:d=>dl([['بالعربي',d.ar],['بالإنجليزي',d.en]])+'<p class="note">في المحاكي الحجز بدون رسوم.</p>',submitL:'حجز الاسم',
 submit:d=>{S.bz.tn={ar:d.ar.trim(),en:d.en.trim(),no:'TN-'+rnd(7),d:S.day,exp:S.day+60};log('وزارة التجارة: انحجز الاسم التجاري «'+S.bz.tn.ar+'»');save();
  return{t:'انحجز الاسم',h:`<p>رقم الحجز: <b>${S.bz.tn.no}</b> (تدريبي)</p><p>الجاي: تأسيس الشركة، ونوع الكيان ينضاف للاسم وقت القيد.</p>`,go:'#z/co'}}});
BZX.co=()=>{const c=S.bz.co,C=bzCoC(),ok=C.every(r=>r[1]);
 return bzHead('تأسيس الشركات','تأسيس شركة ذات مسؤولية محدودة: عقد التأسيس وقيد السجل التجاري.',!c?`<button class="pri" data-a="bzCo"${ok?'':' disabled'}>تأسيس شركة</button>`:'')+(!c?condHead('شروط الخدمة',C):'')+
 (c?'<h2 class="sh">الطلب</h2>'+dl([['الكيان','شركة ذات مسؤولية محدودة'],['الاسم','شركة '+S.bz.tn.ar+' ذات مسؤولية محدودة'],['رأس المال',money(c.cap)+' ريال'],['المدير',c.mgr],['الحالة',c.st]].concat(S.est.cr?[['السجل التجاري',S.est.cr+' (تدريبي)'],['الرقم الوطني الموحد',S.est.uni+' (تدريبي)'],['موعد التأكيد السنوي للبيانات',fmt(S.est.crExp)]]:[]))+
  (c.st==='بانتظار السداد'?payBox({pay:c.pay,stage:'sadad'}):'')+(S.est.cr?'<p class="note">السجل في النظام الجديد ما له تاريخ انتهاء: تأكد بياناته كل سنة، ولو ما أكدتها خلال 90 يوم من موعدها ينعلق القيد.</p><div class="btns"><button data-a="bzAoa">عرض عقد التأسيس</button></div>':''):'')};
A.bzAoa=()=>{if(S.bz.co)modal('<h3>عقد التأسيس</h3>'+bzAoaHtml(S.bz.co),[['إغلاق',X]])};
A.bzCo=()=>{if(S.bz.co)return toast('الطلب موجود',1);if(!bzCoC().every(r=>r[1]))return toast('شروط الخدمة ناقصة',1);startW({title:'تأسيس شركة ذات مسؤولية محدودة',svcName:'تأسيس الشركات',back:'#z/co',nav:'z/co',gk:'bz_co',crumbs:[['#z/home','الرئيسية'],['#z/co','تأسيس الشركات'],[null,'تأسيس شركة']],init:{typ:'ذ.م.م'},steps:[
 {t:'نوع الكيان',f:[{k:'typ',l:'نوع الكيان',t:'radio',o:[{v:'ذ.م.م',l:'شركة ذات مسؤولية محدودة'},{v:'مبسطة',l:'شركة مساهمة مبسطة',dis:1},{v:'فرع',l:'فرع شركة أجنبية',dis:1}],req:1},{k:'_n',t:'html',html:()=>dl([['الاسم بعد القيد','شركة '+S.bz.tn.ar+' ذات مسؤولية محدودة']])}]},
 {t:'الشركاء ورأس المال',f:[{k:'_p',t:'html',html:()=>dl([['الشريك',ARK_PAR.name+' (مستثمر مسجل '+S.bz.inv.no2+')'],['نسبة الملكية',S.bz.inv.share+'%']])},{k:'cap',l:'رأس المال (ريال)',t:'number',req:1,v:v=>+v>0?'':'أدخل رأس المال'}]},
 {t:'المدير والعنوان',f:[{k:'mgr',l:'مدير الشركة',t:'text',req:1,v:v=>/فيكرام|vikram/i.test(v)?'':'المدير في عقد التأسيس فيكرام ناير (شوف الإكسل)'},{k:'city',l:'مدينة المركز الرئيسي',t:'select',o:CITIES,req:1,v:v=>v===ARK_CO.city?'':'المدينة في الإكسل الدمام'},
  {k:'addr',l:'العنوان الوطني المختصر',t:'text',dir:'ltr',req:1,v:v=>/^[A-Za-z]{4}\d{4}$/.test(String(v).trim())?'':'العنوان المختصر 4 حروف و4 أرقام، مثل DMSA3517'},{k:'tel',l:'هاتف المنشأة',t:'text',dir:'ltr',req:1,v:telV},{k:'mail',l:'البريد الإلكتروني',t:'text',dir:'ltr',req:1,v:v=>/^\S+@\S+\.\S+$/.test(v)?'':'بريد غير صحيح'}]},
 {t:'عقد التأسيس',f:[{k:'_a',t:'html',html:d=>bzAoaHtml(d)},{k:'sign',l:'وقّع الشركاء على عقد التأسيس إلكترونياً (محاكاة النفاذ)',t:'check',req:1}]}],
 sum:d=>dl([['الكيان','شركة ذات مسؤولية محدودة'],['رأس المال',money(d.cap)+' ريال'],['المدير',d.mgr],['المدينة',d.city],['العنوان الوطني',String(d.addr).toUpperCase()],['رسوم القيد ونشر العقد',money(BZ_CR)+' ريال (تدريبي)']]),submitL:'الذهاب لخطوة الدفع',
 submit:d=>{S.bz.co={st:'بانتظار السداد',d:S.day,cap:+d.cap,mgr:d.mgr.trim(),city:d.city,addr:String(d.addr).trim().toUpperCase(),tel:d.tel,mail:d.mail};const p=newPay('قيد السجل التجاري ونشر عقد التأسيس',BZ_CR,{k:'bzcr'});S.bz.co.pay=p.id;S.bz.tn.used=true;save();
  return{t:'بانتظار السداد',h:'<p>بعد السداد يصدر السجل التجاري، وينقيد عقد التأسيس، ويطلع الرقم الوطني الموحد.</p>',pay:p.id,go:'#z/co'}}})};
BZX.req=()=>{const R=[],i=S.bz.inv,t=S.bz.tn,c=S.bz.co;if(i)R.push([i.no,'تسجيل مستثمر أجنبي',i.d,i.st]);if(t)R.push([t.no,'حجز اسم تجاري',t.d,t.used?'مستخدم':bzTnOk()?'محجوز':'منتهي']);if(c)R.push(['CR-'+(5000+c.d),'تأسيس شركة وقيد السجل',c.d,c.st]);
 return bzHead('طلباتي','كل طلباتك في منصة الأعمال وحالتها.')+(R.length?`<div class="tw"><table class="tb"><thead><tr><th>رقم الطلب</th><th>الخدمة</th><th>التاريخ</th><th>الحالة</th></tr></thead><tbody>${R.map(r=>`<tr><td>${esc(r[0])}</td><td>${r[1]}</td><td>${fmt(r[2])}</td><td>${chip(r[3])}</td></tr>`).join('')}</tbody></table></div>`:'<p class="empty">ما فيه طلبات.</p>')};
const BZSH=lnPlat({acct:'bz',pre:'z',cls:'bz',logo:'أ',name:'منصة الأعمال',sub:'تأسيس المنشآت',role:'مفوض الشركة',org:'المركز السعودي للأعمال',nav:BZNAV,views:BZX});

// ===== q16.js: صناعي (محاكاة) — industrial license states التأسيس → الإنشاء → الإنتاج. Account «المنشأة (ب)». =====
// Verified: the license moves through these three states, issuing it is free, and in «الإنتاج» it is valid 5 years.
document.head.insertAdjacentHTML('beforeend','<style>#app.sn .side a.on{box-shadow:inset -3px 0 0 #b5d39a}.stg{display:flex;gap:6px;list-style:none;margin:12px 0;padding:0}.stg li{flex:1;padding:9px 6px;border-radius:8px;background:#eef0ea;text-align:center;font-size:13px;color:#4a4f45}.stg li.dn{background:var(--tint);color:var(--prid);font-weight:700}.stg li.on{background:var(--pri);color:#fff;font-weight:700}</style>');
Object.assign(CH,{'التأسيس':'a','الإنشاء':'a'});
const SN_ST=['التأسيس','الإنشاء','الإنتاج'];
const SNNAV=[['s/home','الرئيسية','home'],['s/lic','الترخيص الصناعي','cert'],['s/req','الطلبات','search']];
const snStg=l=>{const k=l?SN_ST.indexOf(l.st):-1;return `<ol class="stg" aria-label="حالات الترخيص">${SN_ST.map((s,i)=>`<li class="${i<k?'dn':i===k?'on':''}"${i===k?' aria-current="step"':''}>${i<k?'✓ ':''}${s}</li>`).join('')}</ol>`};
const snHead=(t,desc,act)=>crumbs([['#s/home','الرئيسية'],[null,t]])+`<div class="ph"><div><h1>${t}</h1><p class="sub">${desc}</p></div>${act?`<div class="pa">${act}</div>`:''}</div>`;
const snCr=t=>[['#s/home','الرئيسية'],['#s/lic','الترخيص الصناعي'],[null,t]];
const reV=(re,m)=>v=>re.test(String(v||'').trim())?'':m;
const snNewC=()=>[['السجل التجاري صادر',!!S.est.cr,'','business.html'],['النشاط في السجل صناعي',/تصنيع/.test(S.est.act||'')]];
const snBuildC=()=>[['الترخيص في حالة «التأسيس»',!!(S.sn.lic&&S.sn.lic.st==='التأسيس')]];
const snProdC=()=>[['الترخيص في حالة «الإنشاء»',!!(S.sn.lic&&S.sn.lic.st==='الإنشاء')],['رخصة بلدي للمصنع سارية',arkBl(),'','balady.html']];
const SNX={};
SNX.home=()=>{const l=S.sn.lic;return `<div class="ph"><div><h1>الرئيسية</h1><p class="sub">الترخيص الصناعي يمر بثلاث حالات: التأسيس، ثم الإنشاء، ثم الإنتاج.</p></div></div>
 <div class="tiles">${tile('رقم الترخيص',l?l.no:'ما صدر')}${tile('الحالة',l?l.st:'—')}${tile('ينتهي',l?fmt(l.exp):'—')}</div>${snStg(l)}
 <div class="svs"><a class="sv" href="#s/lic"><span class="si">${ic('cert')}</span><span><b>الترخيص الصناعي</b><small>${!l?'إصدار ترخيص جديد (مجاني)':l.st==='الإنتاج'?'عرض الترخيص':'الترقية للحالة الجاية'}</small></span></a></div>`};
SNX.lic=()=>{const l=S.sn.lic;
 if(!l){const c=snNewC();return snHead('الترخيص الصناعي','إصدار ترخيص صناعي جديد في حالة «التأسيس».',`<button class="pri" data-a="snNew"${c.every(r=>r[1])?'':' disabled'}>إصدار ترخيص صناعي</button>`)+condHead('شروط الخدمة',c)+snStg(null)+'<p class="note">الإصدار مجاني، والترخيص في حالة «الإنتاج» صلاحيته 5 سنوات.</p>'}
 const nx=l.st==='التأسيس'?['snBuild','الترقية لحالة «الإنشاء»',snBuildC()]:l.st==='الإنشاء'?['snProd','الترقية لحالة «الإنتاج»',snProdC()]:null;
 return snHead('الترخيص الصناعي','بيانات الترخيص وحالته.',nx?`<button class="pri" data-a="${nx[0]}"${nx[2].every(r=>r[1])?'':' disabled'}>${nx[1]}</button>`:'')+snStg(l)+
  dl([['رقم الترخيص',l.no+' (تدريبي)'],['الحالة',l.st],['المنتجات',l.prods],['المواد الخام',l.raw],['الطاقة الإنتاجية',money(l.cap)+' طن في السنة'],['حجم الاستثمار',money(l.inv)+' ريال'],['ينتهي',fmt(l.exp)]].concat(l.lease?[['عقد الإيجار',l.lease],['تصريح الإنشاء البيئي',l.ncecC]]:[]).concat(l.ncecO?[['تصريح التشغيل البيئي',l.ncecO],['شهادة السلامة',l.slm]]:[]))+
  (nx?condHead('شروط '+nx[1],nx[2]):'<p class="okm">✓ المصنع في حالة الإنتاج.</p>')};
SNX.req=()=>{const H=(S.sn.lic&&S.sn.lic.hist)||[];return snHead('الطلبات','طلبات الترخيص الصناعي.')+(H.length?`<div class="tw"><table class="tb"><thead><tr><th>الطلب</th><th>التاريخ</th><th>الحالة</th></tr></thead><tbody>${H.map(h=>`<tr><td>${h.st==='التأسيس'?'إصدار ترخيص صناعي':'ترقية لحالة «'+h.st+'»'}</td><td>${fmt(h.d)}</td><td>${chip('مكتمل')}</td></tr>`).join('')}</tbody></table></div>`:'<p class="empty">ما فيه طلبات.</p>')};
A.snNew=()=>{if(S.sn.lic)return toast('الترخيص صادر',1);if(!snNewC().every(r=>r[1]))return toast('شروط الخدمة ناقصة',1);startW({title:'إصدار ترخيص صناعي',svcName:'الترخيص الصناعي',back:'#s/lic',nav:'s/lic',gk:'sn_new',crumbs:snCr('إصدار ترخيص'),init:{loc:'بلدي'},steps:[
 {t:'بيانات المنشأة',f:[{k:'_i',t:'html',html:()=>dl([['المنشأة',S.est.name],['السجل التجاري',S.est.cr],['النشاط',S.est.act]])},{k:'ok',l:'تأكدت من البيانات',t:'check',req:1}]},
 {t:'بيانات المشروع',f:[{k:'prods',l:'المنتجات',t:'text',req:1},{k:'raw',l:'المواد الخام',t:'text',req:1},{k:'cap',l:'الطاقة الإنتاجية (طن في السنة)',t:'number',req:1,v:v=>+v>0?'':'أدخل الطاقة'},{k:'inv',l:'حجم الاستثمار (ريال)',t:'number',req:1,v:v=>+v>0?'':'أدخل حجم الاستثمار'},
  {k:'loc',l:'موقع المصنع',t:'radio',o:[{v:'بلدي',l:'داخل النطاق البلدي (خارج المدن الصناعية)'},{v:'مدن',l:'داخل مدينة صناعية تابعة لمدن',dis:1}],req:1},{k:'_n',t:'html',html:()=>'<p class="note">داخل مدن: رخصة التشغيل من مدن بدل بلدي. المحاكي يمشي على النطاق البلدي مثل الإكسل.</p>'}]},
 {t:'المستندات',f:[{k:'d1',l:'دراسة مبدئية للمشروع (رفع وهمي)',t:'check',req:1}]}],
 sum:d=>dl([['المنتجات',d.prods],['المواد الخام',d.raw],['الطاقة',money(d.cap)+' طن في السنة'],['الاستثمار',money(d.inv)+' ريال'],['الرسوم','مجاني']]),submitL:'إرسال الطلب',
 submit:d=>{S.sn.lic={no:'4'+rnd(9),st:'التأسيس',d:S.day,exp:S.day+365,prods:d.prods,raw:d.raw,cap:+d.cap,inv:+d.inv,hist:[{st:'التأسيس',d:S.day}]};log('صناعي: صدر الترخيص الصناعي '+S.sn.lic.no+' في حالة «التأسيس» (تدريبي)');save();
  return{t:'صدر الترخيص الصناعي',h:`<p>رقم الترخيص: <b>${S.sn.lic.no}</b> (تدريبي)، والحالة «التأسيس».</p><p>في المحاكي حالة التأسيس سنة (حسب مصدر غير رسمي)، وفيها تجهز الموقع والتصاريح وترقي الترخيص لحالة «الإنشاء».</p>`,go:'#s/lic'}}})};
A.snBuild=()=>{if(!snBuildC().every(r=>r[1]))return toast('شروط الخدمة ناقصة',1);startW({title:'الترقية لحالة الإنشاء',svcName:'الترخيص الصناعي',back:'#s/lic',nav:'s/lic',gk:'sn_build',crumbs:snCr('الترقية لحالة الإنشاء'),init:{},steps:[
 {t:'موقع المصنع',f:[{k:'lease',l:'رقم عقد الإيجار',t:'text',dir:'ltr',req:1,v:reV(/^EJR-\d{4}-\d+$/i,'رقم عقد الإيجار مثل EJR-2026-118420')},{k:'area',l:'مساحة الموقع (م²)',t:'number',req:1,v:v=>+v>0?'':'أدخل المساحة'}]},
 {t:'التصريح البيئي للإنشاء',f:[{k:'ncecC',l:'رقم تصريح الإنشاء من المركز الوطني للرقابة على الالتزام البيئي',t:'text',dir:'ltr',req:1,v:reV(/^NCEC-C-\d{4}-\d+$/i,'رقم تصريح الإنشاء يبدأ بـNCEC-C')},{k:'cons',l:'المكتب الاستشاري البيئي',t:'text',req:1}]},
 {t:'المعدات',f:[{k:'mach',l:'المعدات الرئيسية',t:'textarea',req:1}]}],
 sum:d=>dl([['عقد الإيجار',d.lease],['المساحة',d.area+' م²'],['تصريح الإنشاء',d.ncecC],['المكتب الاستشاري',d.cons]]),submitL:'إرسال الطلب',
 submit:d=>{const l=S.sn.lic;Object.assign(l,{st:'الإنشاء',lease:d.lease.trim().toUpperCase(),area:+d.area,ncecC:d.ncecC.trim().toUpperCase(),cons:d.cons,mach:d.mach});l.hist.push({st:'الإنشاء',d:S.day});S.bl.lease=Math.max(S.bl.lease,S.day+1095);log('صناعي: ترقى الترخيص لحالة «الإنشاء»');save();
  return{t:'ترقى الترخيص لحالة «الإنشاء»',h:'<p>الجاي: رخصة بلدي للمصنع، وتصريح التشغيل البيئي، وشهادة السلامة، وبعدها الترقية لحالة «الإنتاج».</p>',go:'#s/lic'}}})};
A.snProd=()=>{if(!snProdC().every(r=>r[1]))return toast('شروط الخدمة ناقصة',1);const bl=S.bl.lic.find(x=>x.act===ARK_FACT&&blLicSt(x)!=='منتهية');startW({title:'الترقية لحالة الإنتاج',svcName:'الترخيص الصناعي',back:'#s/lic',nav:'s/lic',gk:'sn_prod',crumbs:snCr('الترقية لحالة الإنتاج'),init:{},steps:[
 {t:'تصريح التشغيل البيئي',f:[{k:'ncecO',l:'رقم تصريح التشغيل',t:'text',dir:'ltr',req:1,v:reV(/^NCEC-O-\d{4}-\d+$/i,'رقم تصريح التشغيل يبدأ بـNCEC-O')}]},
 {t:'شهادة السلامة',f:[{k:'slm',l:'رقم شهادة السلامة من الدفاع المدني',t:'text',dir:'ltr',req:1,v:reV(/^SLM-\d{4}-\d+$/i,'رقم شهادة السلامة يبدأ بـSLM')}]},
 {t:'الرخصة البلدية',f:[{k:'_b',t:'html',html:()=>dl([['رقم الرخصة',bl.no],['النشاط',bl.act],['الحالة',blLicSt(bl)]])+'<p class="note">الرخصة تنسحب من بلدي آلياً.</p>'},{k:'ok',l:'تأكدت من الرخصة',t:'check',req:1}]},
 {t:'بدء الإنتاج',f:[{k:'start',l:'المصنع بدأ الإنتاج وجاهز للزيارة الميدانية',t:'check',req:1}]}],
 sum:d=>dl([['تصريح التشغيل',d.ncecO],['شهادة السلامة',d.slm],['الرخصة البلدية',bl.no]]),submitL:'إرسال الطلب',
 submit:d=>{const l=S.sn.lic;Object.assign(l,{st:'الإنتاج',ncecO:d.ncecO.trim().toUpperCase(),slm:d.slm.trim().toUpperCase(),exp:S.day+1825});l.hist.push({st:'الإنتاج',d:S.day});log('صناعي: ترقى الترخيص لحالة «الإنتاج»، وصلاحيته 5 سنوات');save();
  return{t:'ترقى الترخيص لحالة «الإنتاج»',h:`<p>الترخيص ساري لين ${fmt(l.exp)}.</p>`,go:'#s/lic'}}})};
const SNSH=lnPlat({acct:'sn',pre:'s',cls:'sn',logo:'ص',name:'صناعي',sub:'التراخيص الصناعية',role:'مفوض المنشأة',org:'وزارة الصناعة والثروة المعدنية',nav:SNNAV,views:SNX});

// ---- self-test: the whole Fictional founding path on its own data ----
const _stArk=selftest2;selftest2=function(o,T){_stArk(o,T);const S0=S,r={},go=f=>{try{f()}catch(e){r.err=(r.err||'')+e.message+'; '}};
 arkSetup();S=mig(lnSeedB());S.auth={acct:'biz',uid:'1000000971'};
 ['biz','gs','mq','md','cc','bl'].forEach(a=>T('ark.gate.'+a,()=>gateView(a)));r.gated=!EG.biz()&&!EG.gs()&&!EG.bl();T('ark.train',vTrain);
 S.auth={acct:'bz',uid:'1000000971'};Object.keys(BZX).forEach(k=>T('bz.'+k,BZX[k]));T('bz.shell',()=>BZSH('<p>x</p>'));
 go(()=>{W=null;A.bzInv();T('bz.wzInv',vWizard);A.wNext();Object.assign(W.data,{par:'fictional partner pvt ltd',ctry:'الهند',reg:'IN-TR-0045821',rep:'Ravi Menon',repId:'X0000001'});A.wNext();
  Object.assign(W.data,{sec:'الصناعة التحويلية',act:ARK_ACT,share:100});A.wNext();Object.assign(W.data,{c1:true,c2:true,att:'EMB-2026-0915'});A.wNext();A.wSubmit()});
 r.inv1=S.bz.inv&&S.bz.inv.st==='قيد المراجعة';advance(14);r.inv2=S.bz.inv.st==='بانتظار السداد';T('bz.inv2',BZX.inv);pay(S.bz.inv.pay);r.inv3=S.bz.inv.st==='مسجل';
 go(()=>{W=null;A.bzName();W.data={ar:'شركة المنشأة (ب)',en:'Fictional'};A.wNext();r.tnBlock=!!W.err.ar;W.data={ar:'المنشأة (ب) للعبوات البلاستيكية',en:'New Fictional Plastic Packaging'};A.wNext();W.data.ack=true;A.wNext();A.wSubmit()});r.tn=!!S.bz.tn;
 go(()=>{W=null;A.bzCo();A.wNext();W.data.cap=1000000;A.wNext();Object.assign(W.data,{mgr:'فيكرام ناير',city:'الدمام',addr:'dmsa3517',tel:'0138000000',mail:'info@new-company.example'});A.wNext();W.data.sign=true;T('bz.wzCo',vWizard);A.wNext();A.wSubmit();pay(S.bz.co.pay)});save();
 r.cr=!!S.est.cr&&S.est.name==='شركة المنشأة (ب) للعبوات البلاستيكية ذات مسؤولية محدودة';r.gsAuto=!!S.gs.auto;r.loc=S.locs.length===1&&S.locs[0].short==='DMSA3517';T('bz.co2',BZX.co);T('bz.req2',BZX.req);
 go(()=>{S.auth={acct:'cc',uid:'1000000971'};W=null;A.estReg('cc');A.wNext();A.wNext();A.wSubmit()});r.cc=S.cc.on&&S.cc.exp>S.day+1000;T('ark.ccEst',vCcEst);Object.keys(CCX).forEach(k=>T('ark.cc.'+k,CCX[k]));
 S.auth={acct:'sn',uid:'1000000971'};T('sn.lic0',SNX.lic);T('sn.shell',()=>SNSH('<p>x</p>'));
 go(()=>{W=null;A.snNew();W.data.ok=true;A.wNext();Object.assign(W.data,{prods:'عبوات PET وأكياس تغليف',raw:'حبيبات PET وبولي إيثيلين',cap:400,inv:3500000});A.wNext();W.data.d1=true;A.wNext();A.wSubmit()});r.sn1=!!S.sn.lic&&S.sn.lic.st==='التأسيس';
 go(()=>{W=null;A.snBuild();Object.assign(W.data,{lease:'EJR-2026-118420',area:1500});A.wNext();Object.assign(W.data,{ncecC:'NCEC-C-2026-07731',cons:'مكتب الأفق للاستشارات البيئية'});A.wNext();W.data.mach='آلات نفخ وبثق';A.wNext();A.wSubmit()});r.sn2=S.sn.lic.st==='الإنشاء';
 r.snProdBlocked=!snProdC().every(x=>x[1]);Object.keys(SNX).forEach(k=>T('sn.'+k,SNX[k]));
 go(()=>{S.auth={acct:'bl',uid:'1000000971'};W=null;A.blIssue();Object.assign(W.data,{act:ARK_FACT,area:1500});A.wNext();Object.assign(W.data,{loc:'L1',name:'مصنع المنشأة (ب)'});A.wNext();Object.assign(W.data,{c1:true,c2:true,c5:true});A.wNext();A.wNext();A.wSubmit();
  advance(3);const l=S.bl.lic.find(x=>x.act===ARK_FACT),q=S.bl.req.find(x=>x.ref===l.no);A.blReqPay(q.no);MB[0][1]();closeModal();A.blReqPay(q.no);MB[0][1]();closeModal()});r.bl=arkBl();Object.keys(BLX).forEach(k=>T('ark.bl.'+k,BLX[k]));
 go(()=>{S.auth={acct:'sn',uid:'1000000971'};W=null;A.snProd();W.data.ncecO='NCEC-O-2027-01290';A.wNext();W.data.slm='SLM-2026-004517';A.wNext();W.data.ok=true;A.wNext();W.data.start=true;A.wNext();A.wSubmit()});r.sn3=S.sn.lic.st==='الإنتاج';
 go(()=>{S.auth={acct:'biz',uid:'1000000971'};W=null;A.estReg('biz');W.data.ok=true;A.wNext();W.data.lic=true;A.wNext();Object.assign(W.data,{d1:true,d2:true,d3:true});A.wNext();A.wSubmit()});r.qw=S.est.qw&&S.est.st==='قائمة';T('ark.homeSub',vHome);go(()=>{W=null;A.suReq();r.subGuard=!W;closeModal();A.qwSub();W.data.ok=true;A.wNext();W.data.terms=true;A.wNext();A.wSubmit();pay(W.result.pay)});r.qsub=qwSubOk();T('ark.home',vHome);T('ark.est',vEst);T('ark.services',vServices);
 go(()=>{S.auth={acct:'gs',uid:'1000000971'};W=null;A.estReg('gs');W.data.ok=true;A.wNext();W.data.auth=true;A.wNext();A.wSubmit()});r.gs=S.gs.on;T('ark.gsEst',vGsEst);Object.keys(GV).forEach(k=>T('ark.gv.'+k,GV[k]));
 go(()=>{S.auth={acct:'mq',uid:'1000000971'};W=null;A.estReg('mq');A.wNext();W.data.ok=true;A.wNext();W.data.auth=true;A.wNext();A.wNext();A.wSubmit();pay(W.result.pay);W=null;A.moiTop();W.data.amt='6000';A.wNext();A.wSubmit();pay(W.result.pay)});
 r.mq=S.mqReg&&S.mqPkg==='مطور'&&S.mqPts===0;r.moi=S.est.moi===6000;Object.keys(MV).forEach(k=>T('ark.mv.'+k,MV[k]));
 go(()=>{S.auth={acct:'md',uid:'1000000971'};W=null;A.estReg('md');W.data.ok=true;A.wNext();W.data.acc=fieldOf('acc').o[0];A.wNext();W.data.terms=true;A.wNext();A.wSubmit()});r.md=S.md.on;T('ark.mdEst',vMdEst);Object.keys(MDV).forEach(k=>T('ark.md.'+k,MDV[k]));
 S.auth={acct:'biz',uid:'1000000971'};r.visaNoBal=!visaC(M()).every(x=>x[1]);
 go(()=>{const d={idn:'1000000971',dob:'1990-04-18'};WA.findEmp(d);r.hireSelf=d._emp==='1000000971';sendContract('1000000971',{ctype:'غير محدد المدة',start:'2027-01-01',basic:8000,hous:2000,trans:800,prof:'مندوب علاقات حكومية'});respond('1000000971','ok');save()});
 r.selfGosi=!!(E('1000000971')&&E('1000000971').gs.reg);
 go(()=>{W=null;A.suReq();W.data.read=true;A.wNext();A.wSubmit()});r.vsu=S.est.vsu===2;r.rec4=M().recruit===4;r.visaOk=visaC(M()).every(x=>x[1]);
 go(()=>{issueVisa({prof:'مدير مصنع',nat:'الهند',g:'ذكر',n:1});issueVisa({prof:'مشرف إنتاج',nat:'الهند',g:'ذكر',n:1});issueVisa({prof:'مشغل آلات',nat:'بنغلاديش',g:'ذكر',n:1})});
 r.moiLeft=S.est.moi===0;r.rec1=M().recruit===1;T('ark.visas',SVC.visas);T('ark.startup',SVC.startup);
 go(()=>{S.visas.slice().forEach(v=>{A.arkLink(v.id);MB[0][1]();closeModal()})});r.links=S.visas.every(v=>(v.links||[]).length===1);advance(7);r.arrived=ARK_W.every(w=>!!E(w.id));
 go(()=>{const vk=E('2000000982');r.medBlock=!cIssue(vk).every(x=>x[1]);A.arkMed('2000000982');applyPermits(['2000000982'],12);r.iqOk=cIssue(vk).every(x=>x[1])});
 go(()=>{const t={id:ref('TR'),cid:'2000000981',st:'بانتظار موافقة الموظف',d:S.day,direct:false};S.transfers.unshift(t);trNext(t);trNext(t);pay(S.pays.find(p=>p.eff&&p.eff.k==='tr'&&p.st!=='مدفوع').id);advance(14)});
 const mr=E('2000000981');r.marlon=!!(mr&&mr.gs&&!mr.gs.reg&&mr.md);
 Object.keys(SVC).forEach(k=>T('ark.svc.'+k,SVC[k]));T('ark.train2',vTrain);T('ark.gsBills',()=>{advance(30);return GV.fin()});
 S.auth={acct:'ind',uid:'1000000971'};Object.keys(IV).forEach(k=>T('ark.iv.'+k,IV[k]));
 o.arkSteps=ARK.map(a=>a[3]()?1:0).join('');o.ark=r;o.arkVis=S.visas.map(v=>v.prof+'|'+v.nat+'|'+(v.links||[]).length).join(',');
 Object.keys(r).forEach(k=>T('ark.'+k,()=>{if(k==='err'||!r[k])throw new Error(k==='err'?r.err:'failed');return 'ok'.repeat(20)}));
 arkUnsetup();S=S0};

// q42 (2026-12-23): «الموارد البشرية» نظام المنشأة الداخلي، المرحلة 1: صفحة hr.html بدخولها وشكلها، اللوحة، ملفات الموظفين، الهيكل التنظيمي، مركز التنبيهات.
// البيانات: S.hr (الأقسام والملف الوظيفي) فوق S.emps المشتركة، فأي تغيير في المنصات يطلع هنا على طول.
// التنبيهات: rvItems (نفس «مراجعة المنشأة») + تنبيهات الموارد البشرية (نهاية فترة التجربة حسب المادة 53، والمستندات قبل 60 يوم).
// يتحمّل بعد est.js وقبل q22، عشان غلافات #lib و#ai و#rv والترجمة (q31) تلف عليه مثل صفحات منصة الأعمال وصناعي.
const HR_PG=window.LN_PL==='hr';
Object.assign(IP,{hCaret:'M6 9l6 6 6-6',hOrg:'M9 3h6v4H9zM3 17h6v4H3zM15 17h6v4h-6zM12 7v5M6 17v-5h12v5',hLink:'M10 14a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1 1M14 10a4 4 0 0 0-5.66 0l-3 3a4 4 0 0 0 5.66 5.66l1-1',hPlus:'M12 5v14M5 12h14',hEdit:'M4 20h4L19 9l-4-4L4 16zM14 6l4 4',hFam:'M7 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM17 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM2 20v-1a5 5 0 0 1 10 0v1M12 20v-1a5 5 0 0 1 10 0v1',hPay:'M3 7h18v10H3zM7 12h.01M17 12h.01M12 14.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z'});
const HR_TONES=[['#e0e7ff','#3730a3'],['#ccfbf1','#115e59'],['#fef3c7','#92400e'],['#ffe4e6','#9f1239'],['#e0f2fe','#075985'],['#ede9fe','#5b21b6'],['#ecfccb','#3f6212'],['#e2e8f0','#334155']];
const HR_DA=[['hra','الموارد البشرية والشؤون الإدارية','1000000201'],['fin','المالية','1000000202'],['hse','السلامة والصحة المهنية','1000000203'],['eng','الهندسة','2000000101'],['mnt','الصيانة','2000000102','eng'],['ops','المشاريع والتشغيل','2000000110']];
const HR_DB=[['adm','الإدارة العامة'],['prd','الإنتاج'],['qc','الجودة'],['hra','الموارد البشرية والشؤون الإدارية']];
const HR_MA={'1000000201':'hra','1000000204':'hra','1000000202':'fin','1000000203':'hse','2000000101':'eng','2000000105':'eng','2000000112':'eng','2000000102':'mnt','2000000106':'mnt','2000000109':'mnt','2000000111':'mnt','2000000110':'ops','2000000103':'ops','2000000104':'ops','2000000107':'ops','2000000108':'ops'};
const HR_X={'1000000201':['ماجستير','متزوج'],'1000000202':['بكالوريوس','متزوجة'],'1000000203':['بكالوريوس','أعزب'],'1000000204':['دبلوم','عزباء'],'2000000101':['بكالوريوس','متزوج'],'2000000102':['بكالوريوس','أعزب'],'2000000103':['دبلوم','متزوج'],'2000000104':['ثانوية عامة','متزوج'],'2000000105':['بكالوريوس','متزوج'],'2000000106':['دبلوم','أعزب'],'2000000107':['ثانوية عامة','أعزب'],'2000000108':['دبلوم','متزوج'],'2000000109':['دبلوم','أعزب'],'2000000110':['بكالوريوس','متزوج'],'2000000111':['دبلوم','أعزب'],'2000000112':['بكالوريوس','أعزب']};
const HR_DEPS={'1000000201':[['منى عبدالله القحطاني','زوجة','1990-02-11'],['سعد خالد الدوسري','ابن','2015-06-03'],['ريما خالد الدوسري','ابنة','2018-10-21']],'2000000101':[['لي نا','زوجة','1989-04-02'],['وانغ هاو','ابن','2016-08-19']],'2000000105':[['هبة محمود','زوجة','1987-01-30'],['يوسف أحمد السيد','ابن','2012-03-14'],['مريم أحمد السيد','ابنة','2016-11-05']],'2000000110':[['آنا ريس','زوجة','1985-07-22']]};
const HR_LV={a:'عاجل',b:'قريب',c:'للمتابعة'},HR_CAT={doc:'الإقامات والجوازات',wp:'رخص العمل',con:'العقود والخدمات في قوى',gs:'التأمينات والأجور',md:'الرواتب وحماية الأجور',hc:'الشهادات الصحية',prob:'فترة التجربة',est:'المنشأة'};
const HR_PLN={qiwa:'قوى',mq:'مقيم',gs:'التأمينات',md:'مُدد',cc:'الغرفة التجارية',bl:'بلدي',bz:'منصة الأعمال',sn:'صناعي'};
const HR_PLC={qiwa:['#6b3fb6','ق','Q'],mq:['#9a4f14','م','M'],gs:['#1f5fbf','ت','G'],md:['#0f7b6c','د','D'],bl:['#2f6f8f','ب','B']};
const HRF={n:'',s:''};let HRT='ov',HRT_ID=null,HRV={lv:'',pl:'',who:'',m:0,all:0};const HR_OPEN=new Set();

// البيانات
const hrNm=n=>(typeof EN_NM!=='undefined'&&EN_NM[n])||'';
const hrGuess=(s,e)=>{if(s.acc!=='b'&&HR_MA[e.id])return HR_MA[e.id];const p=e.prof||'',D=s.hr.depts.map(d=>d.id);
 const g=/موارد|علاقات حكومية|إدار|سكرتير/.test(p)?'hra':/محاسب|مالي/.test(p)?'fin':/سلامة/.test(p)?'hse':/مهندس|مساح/.test(p)?'eng':/جودة/.test(p)?'qc':/صيانة|تكييف|كهرباء|أجهزة/.test(p)?'mnt':/مشغل|إنتاج|عامل|سائق|لحام|سباك|مشرف|فني/.test(p)?(D.includes('prd')?'prd':'ops'):D[0];
 return D.includes(g)?g:D[0]};
function hrMk(s,e,no){const x=(s.acc!=='b'&&HR_X[e.id])||[],nm=hrNm(e.name),u=nm?nm.toLowerCase().replace(/[^a-z ]/g,' ').trim().replace(/\s+/g,'.'):'emp'+no;
 return {no,d:hrGuess(s,e),mgr:null,title:null,hire:(e.gs&&typeof e.gs.join==='number')?e.gs.join:s.day,prob:90,mob:'055'+String(e.id).slice(-7),mail:u+'@'+(s.acc==='b'?'est-b':'est-a')+'.test',edu:x[0]||'',ms:x[1]||'',deps:((s.acc!=='b'&&HR_DEPS[e.id])||[]).map(([n,r,dob])=>({n,r,dob}))}}
const hrMgrOf=(H,id)=>{const p=H.p[id];if(!p)return null;let d=H.depts.find(x=>x.id===p.d),n=0;while(d&&n++<20){if(d.head&&d.head!==id)return d.head;d=d.par?H.depts.find(x=>x.id===d.par):null}return null};
function hrMig(s){if(!s||!Array.isArray(s.emps))return;
 if(!s.hr)s.hr={v:1,depts:(s.acc==='b'?HR_DB:HR_DA).map(([id,n,head,par])=>({id,n,head:head||null,par:par||null})),p:{},log:[],seq:1001,dseq:1};
 const H=s.hr,L=s.emps.filter(e=>!H.p[e.id]).sort((a,b)=>((a.gs&&a.gs.join)||0)-((b.gs&&b.gs.join)||0));
 L.forEach(e=>{H.p[e.id]=hrMk(s,e,H.seq++)});
 H.depts.forEach(d=>{if(d.head&&!s.emps.some(e=>e.id===d.head&&!e.left))d.head=null});
 L.forEach(e=>{const p=H.p[e.id];if(p.mgr==null)p.mgr=hrMgrOf(H,e.id)});
 s.emps.forEach(e=>{const p=H.p[e.id];if(p&&p.mgr&&!s.emps.some(x=>x.id===p.mgr&&!x.left))p.mgr=hrMgrOf(H,e.id)})}
const _migH42=mig;mig=function(s){s=_migH42(s);try{hrMig(s)}catch(e){}return s};
const hrEnsure=()=>hrMig(S);
const hrP=id=>(S.hr&&S.hr.p[id])||null,hrD=id=>(S.hr&&S.hr.depts.find(d=>d.id===id))||null,hrDN=id=>{const d=hrD(id);return d?d.n:'بدون قسم'};
const hrAct=()=>S.emps.filter(e=>!e.left);
const hrTitle=e=>{const p=hrP(e.id);return (p&&p.title)||e.prof||''};
const hrTone=did=>{const i=S.hr?S.hr.depts.findIndex(d=>d.id===did):-1;return HR_TONES[(i<0?7:i)%8]};
function hrSt(e){const p=hrP(e.id)||{},day=S.day,c=e.c||{};
 if(e.left)return ['انتهت خدمته','n'];if(c.st==='منتهي')return ['انتهى عقده','n'];
 if(e.resignDay!=null)return ['مستقيل','w'];
 if(p.hire>day)return ['لم يباشر','i'];
 if(p.prob&&day-p.hire<p.prob)return ['تحت التجربة','i'];
 return ['على رأس العمل','o']}
function hrLog(eid,t,k){const H=S.hr;H.log.unshift({d:S.day,t,eid,k:k||''});if(H.log.length>80)H.log.length=80;try{log(t)}catch(e){}}
const hrReMgr=ds=>{hrAct().forEach(e=>{const p=hrP(e.id);if(!p)return;const x=hrD(p.d);if(ds.has(p.d)||(x&&ds.has(x.par)))p.mgr=hrMgrOf(S.hr,e.id)})};
function hrSetJob(id,o){const p=hrP(id),e=E(id);if(!p||!e)return;const dn0=hrDN(p.d);
 if(o.d&&o.d!==p.d&&hrD(o.d)){p.d=o.d;const ds=new Set();S.hr.depts.forEach(x=>{if(x.head===id){x.head=null;ds.add(x.id)}});if(ds.size)hrReMgr(ds);
  if(o.mgr===undefined){const h=hrD(o.d).head;p.mgr=(h&&h!==id)?h:hrMgrOf(S.hr,id)}hrLog(id,'نقل '+e.name+' من «'+dn0+'» إلى «'+hrDN(o.d)+'»','job')}
 if(o.mgr!==undefined&&(o.mgr||null)!==(p.mgr||null)){p.mgr=o.mgr||null;hrLog(id,'تغيير المدير المباشر لـ'+e.name,'job')}
 if(o.title!==undefined){const t=String(o.title||'').trim(),nt=t&&t!==e.prof?t:null;if(nt!==(p.title||null)){p.title=nt;hrLog(id,'تعديل المسمى الوظيفي لـ'+e.name,'job')}}
 if(o.prob!==undefined&&+o.prob!==p.prob){p.prob=+o.prob;hrLog(id,'تعديل مدة التجربة لـ'+e.name,'job')}}
function hrSetHead(did,eid){const d=hrD(did),H=S.hr;if(!d)return;const ds=new Set([did]);
 if(eid){H.depts.forEach(x=>{if(x.id!==did&&x.head===eid){x.head=null;ds.add(x.id)}});const p=hrP(eid);if(p&&p.d!==did){ds.add(p.d);p.d=did}}
 d.head=eid||null;hrReMgr(ds);if(eid&&hrP(eid))hrP(eid).mgr=hrMgrOf(H,eid);
 hrLog(eid||null,'مدير قسم «'+d.n+'»: '+(eid?E(eid).name:'بدون'),'org')}

// التنبيهات
const hrCat=r=>/^#m\//.test(r)?'doc':/^#svc\/permits/.test(r)?'wp':/^#svc\//.test(r)?'con':/^#g\//.test(r)?'gs':/^#d\//.test(r)?'md':/^#b\//.test(r)?'hc':/^#h\//.test(r)?'prob':'est';
function hrAlerts(){const R=[],byN={},day=S.day;S.emps.forEach(e=>{byN[e.name]=e});let I=[];try{I=rvItems()}catch(e){}
 I.forEach(x=>{if(!x.who&&!/^#(g|d|home|svc\/(users|reg))/.test(x.r))return;if(/^#b\/lic|^#c\//.test(x.r))return;const e=x.who?byN[x.who]:null;R.push({lv:x.lv,t:x.t,r:x.r,eid:e?e.id:null,k:hrCat(x.r)})});
 hrAct().forEach(e=>{const p=hrP(e.id);if(!p)return;
  if(p.prob&&p.hire<=day&&e.resignDay==null){const l=p.hire+p.prob-day;if(l>=0&&l<=30)R.push({lv:l<=7?'a':'b',t:l?'فترة التجربة تنتهي بعد '+l+' يوم: قيّم أداءه قبلها':'فترة التجربة تنتهي اليوم: قيّم أداءه',r:'#h/emp/'+e.id,eid:e.id,k:'prob',law:'53'})}
  if(!e.saudi)[['الإقامة',e.iq,'#m/res'],['رخصة العمل',e.wp,'#svc/permits']].forEach(([n,d,r])=>{if(typeof d!=='number')return;const x=d-day;if(x>30&&x<=60&&!R.some(a=>a.eid===e.id&&a.r===r))R.push({lv:'c',t:n+' تنتهي بعد '+x+' يوم',r,eid:e.id,k:hrCat(r)})})});
 const o={a:0,b:1,c:2};return R.sort((x,y)=>o[x.lv]-o[y.lv])}
const hrAlFor=(id,AL)=>{const L=(AL||hrAlerts()).filter(a=>a.eid===id);return {a:L.filter(a=>a.lv==='a').length,b:L.filter(a=>a.lv==='b').length,L}};
const hrHref=r=>/^#h\//.test(r)?r:(typeof rvHref==='function'?rvHref(r):r);
const hrAlLi=(a,self)=>{const e=a.eid&&E(a.eid),pl=/^#h\//.test(a.r)?null:rvPl(a.r),cat=HR_CAT[a.k]||HR_CAT.est,who=self?'':e?`<a href="#h/emp/${e.id}">${esc(e.name)}</a>`:(a.k==='est'?'':'<span>المنشأة</span>');
 return `<li class="lv-${a.lv}"><span class="hxs ${a.lv}">${HR_LV[a.lv]}</span><span class="tx"><b>${esc(a.t)}</b><small>${who}${who?'<span> · </span>':''}<span>${cat}</span></small></span><span class="go">${a.law?lbLnk('libArt','law:'+a.law,'المادة '+a.law):''}${pl?`<a class="b" href="${hrHref(a.r)}">افتح في ${HR_PLN[pl]||'قوى'}</a>`:(e?`<a class="b" href="#h/emp/${e.id}">افتح الملف</a>`:'')}</span></li>`};

// أدوات العرض
const hrIni=n=>{const w=String(n||'').replace(/[()]/g,' ').trim().split(/\s+/).filter(Boolean),f=s=>s.replace(/^ال(?=.)/,'').charAt(0);return w.length>1?f(w[0])+f(w[w.length-1]):w.length?f(w[0]):''};
// اسم المتدرب نفسه مكتوب هنا لأن القاموس ينحمل بعد أول رسم
const HR_ME={'أنت (المتدرب)':'You Trainee','أنت (مسؤول العلاقات الحكومية)':'You Officer'};
const hrIniE=n=>{const en=hrNm(n)||HR_ME[n]||(window.LIBEN&&typeof enT==='function'?enT(n):'');const w=String(en||'').replace(/[()]/g,' ').replace(/\b(Al|El)-/g,'').trim().split(/\s+/).filter(x=>/^[A-Za-z]/.test(x));return w.length?(w[0][0]+(w.length>1?w[w.length-1][0]:'')).toUpperCase():''};
const hrAvN=(n,tone,cls)=>{const [b,f]=tone||HR_TONES[0],en=hrIniE(n);return `<span class="hxav${en?' dual':''}${cls?' '+cls:''}" style="--ab:${b};--af:${f}" aria-hidden="true"><span class="har" data-ln-keep>${esc(hrIni(n))}</span>${en?`<span class="hen">${esc(en)}</span>`:''}</span>`};
const hrAv=(e,cls)=>hrAvN(e.name,hrTone((hrP(e.id)||{}).d),cls);
const hrY=n=>n===1?'سنة واحدة':n===2?'سنتين':n<=10?n+' سنوات':n+' سنة',hrMo=n=>n===1?'شهر واحد':n===2?'شهرين':n<=10?n+' شهور':n+' شهر';
const hrTen=d=>{if(d<0)return '<span>ما باشر للحين</span>';if(d<30)return '<span>أقل من شهر</span>';const y=Math.floor(d/365),m=Math.floor(d%365/30);return [y?`<span>${hrY(y)}</span>`:'',m?`<span>${hrMo(m)}</span>`:''].filter(Boolean).join('، ')};
const hrAge=dob=>{if(!dob)return null;const t=dd(S.day),b=new Date(dob+'T12:00:00');let a=t.getFullYear()-b.getFullYear();if(t.getMonth()<b.getMonth()||t.getMonth()===b.getMonth()&&t.getDate()<b.getDate())a--;return a};
const hrKV=L=>`<dl class="hxkv">${L.filter(Boolean).map(([k,v])=>`<div><dt>${k}</dt><dd>${v==null||v===''?'<span class="hxmut">ما فيه</span>':v}</dd></div>`).join('')}</dl>`;

const hrOpt=(L,v)=>L.map(([k,l])=>`<option value="${esc(k)}"${k===v?' selected':''}>${esc(l)}</option>`).join('');

// الغلاف
const hrRail=()=>{try{return localStorage.getItem('hr-rail')==='1'}catch(e){return false}};
function hrSh(v,mc){const x=route().split('/')[1]||'home',u=hrMe(),on=n=>x===n||(n==='emps'&&x==='emp'),rail=hrRail();let na=0;try{na=rvItems().filter(a=>a.lv==='a').length}catch(e){}
 const it=(h,l,i,b,o)=>`<a href="${h}" class="${o?'on':''}"${o?' aria-current="page"':''} title="${l}">${ic(i)}<span class="hxl">${l}</span>${b?`<span class="hxn">${b}</span>`:''}</a>`;
 return `<header class="top"><button class="mb hxmb" data-a="hrNav" aria-label="إظهار القائمة وإخفاؤها" aria-expanded="${innerWidth>900?!rail:NAVOPEN}">${ic('menu')}</button><a class="brand" href="#h/home"><span class="logo">${ic('building')}</span><span><b>نظام المنشأة</b><small>محاكاة، بيئة تدريب</small></span></a>
 <div class="tr"><span class="who">${hrAvN(u.name,HR_TONES[0],'sm')}<span class="wn"><b>${esc(u.name)}</b><small>${esc(u.role)}</small></span></span></div></header>${TAPE}
 <div class="lay"><nav class="side${NAVOPEN?' open':''}" aria-label="القائمة الرئيسية">${it('#h/home','المنشأة','gauge',na,on('home'))}${it('#h/emps','الموظفين','users',0,on('emps'))}${it('#h/org','الهيكل التنظيمي','hOrg',0,on('org'))}
 <p class="hxg"></p>${it('platforms.html','المنصات الحكومية','grid')}</nav>${NAVOPEN?'<div class="scrim" data-a="hrNav"></div>':''}
 <main id="mn"${mc?` class="${mc}"`:''}>${v}<p class="foot">محاكاة تعليمية ببيانات وهمية. نظام داخلي تدريبي غير تابع لأي جهة حكومية. الأرقام المكتوب عندها «تدريبي» مو رسمية.</p></main></div>
 <button class="trb" data-a="tr" aria-expanded="${TROPEN}">تلميحات</button>${vTrain()}`}
const hrUsers=()=>{const L=[{id:'u-hr1',name:'أنت (المتدرب)',role:'أخصائي موارد بشرية وشؤون إدارية'}],k=S.acc!=='b'&&E('1000000201');if(k&&!k.left)L.push({id:'u-hr2',name:k.name,role:'مدير الموارد البشرية',eid:k.id});return L};
const hrMe=()=>{const L=hrUsers();return L.find(u=>S.auth&&u.id===S.auth.uid)||L[0]};

// الصفحات
const HV={};
const HR_PLH={qiwa:'#home',mq:'#m/home',gs:'#g/home',md:'#d/home',bl:'#b/home',cc:'#c/home',bz:'#z/home',sn:'#s/home'};
HV.home=()=>{let I=[],k={},mt=null,MO={L:[],tot:0},h='';try{I=rvItems()}catch(e){}try{k=rvKNow()}catch(e){}try{mt=rvMetrics(I)}catch(e){}try{MO=rvMoney()}catch(e){}try{h=vRV()}catch(e){}
 const est=S.est||{},byN={},o={a:0,b:1,c:2},n=l=>I.filter(x=>x.lv===l).length,acc=S.acc==='b'?'b':'a';S.emps.forEach(e=>{byN[e.name]=e});
 let tools='';if(h){const d=document.createElement('div');d.innerHTML=h;d.querySelectorAll('details.rvs').forEach(x=>{const s=(x.querySelector('summary')||{}).textContent||'';if(/سجل التقدم|بيانات التدريب|نسخة احتياطية/.test(s)){x.open=true;tools+=x.outerHTML}})}
 const accB=(x,l,s)=>`<button data-a="hrAcc" data-x="${x}"${acc===x?' aria-current="true"':''}><b>${l}</b><small>${s}</small></button>`;
 const top=`<section class="hxtop"><div class="hxtt"><h1>المنشأة</h1><div class="mw hxaccw"><button class="hxacc" data-menu="hacc" aria-haspopup="true" title="اختيار المنشأة">${ic('building')}<span>${esc(est.name||'')}</span>${ic('hCaret')}</button><div class="menu hxaccm" id="m-hacc">${accB('a','المنشأة (أ)','منشأة قائمة، 16 موظف')}${accB('b','المنشأة (ب)','تأسيس مصنع من الصفر')}</div></div>
 <p class="hxsub"><span>${est.cr?'السجل التجاري '+est.cr:'ما صدر سجل للحين'}</span><span> · </span><span>${'اليوم في المحاكي '+fmt(S.day)}</span>${typeof lnCChip==='function'?lnCChip():''}</p></div>
 <div class="hxtb2"><button class="b" data-a="rvXls">نسخ البنود للإكسل</button><button class="b" data-a="rvPrint">طباعة التقرير</button></div></section>`;
 const sc=mt?mt.score:0,ci=k.ci,w=k.w,g=+k.g||0;let nl='';try{nl=typeof rvNitLine==='function'?rvNitLine():''}catch(e){}
 const K=[['score','صحة الامتثال',String(sc),mt?mt.word:'',sc>=80?'#2e7d32':sc>=60?'#b26a00':'#c8372d'],['nit','النطاق',ci!=null?NIT[ci]:'—',k.r!=null?'التوطين '+k.r+'%':'',ci!=null?NITC[ci]:'#5c6b7a'],
  ['wps','حماية الأجور',w!=null?w+'%':'—',w==null?'ما فيه بيانات':w>=80?'ملتزم':'غير ملتزم',w==null?'#5c6b7a':w>=80?'#2e7d32':'#c8372d'],['gs','التأمينات',money(g)+' ريال',g?'فواتير غير مسددة':'ما عليها فواتير',g?'#b26a00':'#2e7d32'],
  ['money','المبالغ المفتوحة',money(MO.tot)+' ريال',MO.L.length?MO.L.length+' مبالغ مفتوحة':'ما فيه مبالغ',MO.tot?'#c8372d':'#2e7d32']];
 const act=HRV.m?'money':HRV.lv||HRV.who?'':HRV.pl==='qiwa'?'nit':HRV.pl==='md'?'wps':HRV.pl==='gs'?'gs':'';
 const kpi=`<div class="hxkpi">${K.map(([x,l,v,s,c])=>`<button data-a="hrKF" data-x="${x}" style="--kc:${c}" aria-pressed="${act===x}"><small>${l}</small><b>${esc(v)}</b><span>${esc(s)}</span>${x==='nit'&&nl?`<span class="hxknl">${nl}</span>`:''}</button>`).join('')}</div>`;
 const plOf=x=>rvPl(x.r),PLs=[...new Set(I.map(plOf))],WHO=[...new Set(I.map(x=>x.who).filter(Boolean))];
 const L=I.filter(x=>(!HRV.lv||x.lv===HRV.lv)&&(!HRV.pl||plOf(x)===HRV.pl)&&(!HRV.who||x.who===HRV.who)).sort((a,b)=>o[a.lv]-o[b.lv]);
 const li=x=>{const e=x.who&&byN[x.who],pl=plOf(x);return `<li class="lv-${x.lv}"><span class="hxs ${x.lv}">${HR_LV[x.lv]}</span><span class="tx"><b>${esc(x.t)}</b><small><span>${RV_PL[pl]||''}</span>${x.who?`<span> · </span>${e?`<a href="#h/emp/${e.id}">${esc(x.who)}</a>`:`<span>${esc(x.who)}</span>`}`:''}</small></span><span class="go"><a class="b" href="${hrHref(x.r)}">افتح</a></span></li>`};
 const mli=x=>`<li class="lv-a"><span class="hxs a">${money(x.amt)} ريال</span><span class="tx"><b>${esc(x.t)}</b><small>${RV_PL[x.pl]||''}</small></span><span class="go"><a class="b" href="${hrHref(HR_PLH[x.pl]||'#home')}">افتح</a></span></li>`;
 const flt=HRV.lv||HRV.pl||HRV.who||HRV.m,LIM=10,cut=L.length>LIM+2,LV=cut&&!HRV.all?L.slice(0,LIM):L;
 const list=`<section class="hxc hxlist"><div class="hxlh"><h2>${ic('bell')}<span>${HRV.m?'المبالغ المفتوحة':'اللي يحتاج إجراء'}</span></h2>${HRV.m?'':`<div class="seg hxseg" role="group" aria-label="المستوى">${[['','الكل',I.length],['a','عاجل',n('a')],['b','قريب',n('b')],['c','للمتابعة',n('c')]].map(([v,l,c])=>`<button data-a="hrLv" data-x="${v}" aria-pressed="${HRV.lv===v}"><span>${l}</span><span class="hxcnt">${c}</span></button>`).join('')}</div>
 <select data-hv="pl" aria-label="المنصة">${hrOpt([['','كل المنصات']].concat(PLs.map(p=>[p,RV_PL[p]||p])),HRV.pl)}</select>${WHO.length?`<select data-hv="who" aria-label="الموظف">${hrOpt([['','كل الموظفين']].concat(WHO.map(x=>[x,x])),HRV.who)}</select>`:''}`}${flt?'<button class="lnk" data-a="hrKF" data-x="score">مسح التصفية</button>':''}</div>
 ${HRV.m?(MO.L.length?`<ul class="hxal">${MO.L.map(mli).join('')}</ul>`:'<p class="empty">ما فيه مبالغ مفتوحة.</p>'):(L.length?`<ul class="hxal">${LV.map(li).join('')}</ul>${cut?`<button class="b hxmore" data-a="hrAll">${HRV.all?'عرض أقل':'عرض الكل ('+L.length+')'}</button>`:''}`:`<p class="empty">${I.length?'ما فيه بنود بهالتصفية.':'ما فيه شي يحتاج إجراء. كل شي تمام.'}</p>`)}</section>`;
 const LG=(S.log||[]).slice(0,8);
 const rec=`<section class="hxc hxrec"><h2>${ic('doc')}<span>آخر ما تم</span></h2>${LG.length?`<ul class="hxlog">${LG.map(l=>`<li><bdi class="hxd">${fmt(l.d||0)}</bdi><span>${esc(String(l.t||''))}</span></li>`).join('')}</ul>`:'<p class="empty">ما فيه شي للحين. أي إجراء تسويه في المنصات يطلع هنا.</p>'}</section>`;
 const tl=tools?`<details class="hxc hxtools" data-hd="tools"${HR_OPEN.has('tools')?' open':''}><summary>${ic('hCaret')}<span>سجل التقدم، وبيانات التدريب، والنسخة الاحتياطية</span></summary><div class="hxtin"><p class="hxcln">تقدمك ينحفظ تلقائياً في حسابك على Claude لما تفتح الرابط من Claude وأنت مسجل دخول، فيتبعك على أي جهاز. وفي النسخة اللي على GitHub ينحفظ في المتصفح بس، فخذ نسخة احتياطية.</p>${tools}</div></details>`:'';
 return top+kpi+list+rec+tl};
HV.emps=y=>{const d=y&&hrD(y)?y:'',AL=hrAlerts(),L=S.emps.filter(e=>{const p=hrP(e.id)||{},st=hrSt(e)[0];
  if(HRF.s==='left'){if(!(e.left||(e.c&&e.c.st==='منتهي')))return false}else if(e.left)return false;
  if(d&&p.d!==d)return false;if(HRF.n==='sa'&&!e.saudi||HRF.n==='ns'&&e.saudi)return false;
  if(HRF.s==='prob'&&st!=='تحت التجربة'||HRF.s==='res'&&st!=='مستقيل')return false;return true}).sort((a,b)=>(hrP(a.id)||{}).no-(hrP(b.id)||{}).no);
 const day=S.day,card=e=>{const p=hrP(e.id)||{},[st,sk]=hrSt(e),n=hrAlFor(e.id,AL),dn=hrDN(p.d),en=hrNm(e.name),q=[e.name,e.id,p.no,hrTitle(e),dn,e.nat,en,en.toLowerCase()].join(' '),pl=p.hire+(p.prob||0)-day;
  const pbar=st==='تحت التجربة'?`<span class="hxpr"><span class="hxbt"><i style="width:${Math.min(100,Math.max(0,(day-p.hire)*100/(p.prob||1)))}%"></i></span><span>${pl?'باقي '+pl+' يوم من التجربة':'التجربة تنتهي اليوم'}</span></span>`:'';
  return `<a class="hxe sv" href="#h/emp/${e.id}" data-n="${esc(q)}">${hrAv(e)}<span class="bd"><b>${esc(e.name)}</b><span class="t">${esc(hrTitle(e))}</span><span class="t">${esc(dn)}</span><span class="m"><span class="hxs ${sk}">${st}</span>${n.a?`<span class="hxs a">${n.a} عاجل</span>`:n.b?`<span class="hxs b">${n.b} قريب</span>`:''}</span>${pbar}</span><span class="hxno">${p.no}</span></a>`};
 const A=hrAct(),ns=A.filter(e=>!e.saudi).length,PR=A.filter(e=>hrSt(e)[0]==='تحت التجربة'),pay=A.reduce((t,e)=>t+(+e.basic||0)+(+e.hous||0)+(+e.trans||0),0);
 const nx=PR.map(e=>{const p=hrP(e.id)||{};return p.hire+(p.prob||0)-day}).filter(x=>x>=0).sort((a,b)=>a-b)[0];
 const DD=S.hr.depts.map(x=>[x,A.filter(e=>(hrP(e.id)||{}).d===x.id).length]).sort((a,b)=>b[1]-a[1]),dm=Math.max(1,...DD.map(x=>x[1])),NN={};A.forEach(e=>{const k=e.saudi?'سعودي':(e.nat||'');NN[k]=(NN[k]||0)+1});
 const NL=Object.entries(NN).sort((a,b)=>b[1]-a[1]),nm=Math.max(1,...NL.map(x=>x[1])),bar=(n,m)=>`<span class="hxbt"><i style="width:${Math.max(n?4:0,n*100/m)}%"></i></span>`;
 const tiles=`<div class="hxst"><div><small>على رأس العمل</small><b>${A.length}</b><span><span>${A.length-ns} سعودي</span><span> · </span><span>${ns} غير سعودي</span></span></div>
 <button data-a="hrProb" aria-pressed="${HRF.s==='prob'}"><small>تحت التجربة</small><b>${PR.length}</b><span>${nx!=null?'أقربهم تنتهي بعد '+nx+' يوم':'ما فيه أحد تحت التجربة'}</span></button>
 <div><small>الرواتب الشهرية (ريال)</small><b>${money(pay)}</b><span>الأساسي مع البدلات</span></div><a href="#h/org"><small>الأقسام</small><b>${S.hr.depts.length}</b><span>الهيكل التنظيمي</span></a></div>`;
 const dist=A.length?`<details class="hxc hxdist"><summary>${ic('hOrg')}<span>توزيع الموظفين</span></summary><div class="hxgrid"><div><h3>حسب القسم</h3><ul class="hxbars">${DD.map(([x,n])=>`<li><a href="#h/emps/${x.id}"><span class="hxbn">${esc(x.n)}</span>${bar(n,dm)}<b>${n}</b></a></li>`).join('')}</ul></div><div><h3>حسب الجنسية</h3><ul class="hxbars">${NL.map(([k,n])=>`<li><div class="hxbr"><span class="hxbn">${esc(k)}</span>${bar(n,nm)}<b>${n}</b></div></li>`).join('')}</ul></div></div></details>`:'';
 const DS=[['','كل الأقسام']].concat(S.hr.depts.map(x=>[x.id,x.n]));
 return `<div class="ph"><div><h1>الموظفين</h1><p class="sub">${L.length} موظف في هالقائمة. اضغط على أي موظف يفتح ملفه.</p></div><a class="b" href="qiwa.html#svc/contracts">${ic('hPlus')}<span>توظيف عبر قوى</span></a></div>${tiles}
 <div class="hxbar"><label class="srch">${ic('search')}<input data-q placeholder="ابحث بالاسم أو الرقم" aria-label="بحث في الموظفين"></label>
 <select data-hf="d" aria-label="القسم">${hrOpt(DS,d)}</select><select data-hf="n" aria-label="الجنسية">${hrOpt([['','كل الجنسيات'],['sa','سعودي'],['ns','غير سعودي']],HRF.n)}</select><select data-hf="s" aria-label="الحالة">${hrOpt([['','على رأس العمل'],['prob','تحت التجربة'],['res','مستقيل'],['left','انتهت خدمتهم']],HRF.s)}</select></div>
 ${L.length?`<div class="hxcards">${L.map(card).join('')}</div>`:'<div class="hxc"><p class="empty">ما فيه موظفين بهالتصفية.</p></div>'}${dist}`};
HV.emp=id=>{const e=E(id),p=e&&hrP(id);if(!e||!p)return `<div class="hxc"><p class="empty">ما لقينا الموظف.</p><p style="text-align:center"><a class="b" href="#h/emps">الموظفين</a></p></div>`;
 if(HRT_ID!==id){HRT_ID=id;HRT='ov'}const [st,sk]=hrSt(e),day=S.day,c=e.c||{},AL=hrAlFor(id).L,mg=p.mgr&&E(p.mgr),age=hrAge(e.dob),loc=(S.locs||[]).find(l=>l.id===e.loc);
 const tabs=[['ov','نظرة عامة'],['job','الوظيفة والعقد'],['pay','الراتب'],['fam','العائلة'],['pl','في المنصات']];
 const lnk=(x,l)=>x?`<a href="#h/emp/${x.id}">${esc(x.name)}</a>`:(l||'');
 let body='';
 if(HRT==='ov'){const lg=S.hr.log.filter(l=>l.eid===id).slice(0,5);
  body=`<div class="hxgrid"><section class="hxc"><h2>${ic('id')}<span>البيانات الشخصية</span></h2>${hrKV([['الجنسية',esc(e.saudi?'سعودي':e.nat)],['الجنس',esc(e.g)],['تاريخ الميلاد',e.dob?`<span>${esc(e.dob.split('-').reverse().join('/'))}</span>${age!=null?` <small class="hxmut">(<span>${age} سنة</span>)</small>`:''}`:''],['الحالة الاجتماعية',esc(p.ms)],['المؤهل',esc(p.edu)],['رقم الجوال',`<span class="ltr" dir="ltr">${esc(p.mob)}</span>`],['البريد الإلكتروني',`<span class="ltr" dir="ltr">${esc(p.mail)}</span>`],['موقع العمل',loc?esc(loc.name):'']])}</section>
  <div><section class="hxc"><h2>${ic('bell')}<span>تنبيهات الموظف</span></h2>${AL.length?`<ul class="hxal">${AL.map(a=>hrAlLi(a,1)).join('')}</ul>`:'<p class="empty">ما عليه تنبيهات.</p>'}</section>
  ${lg.length?`<section class="hxc"><h2>${ic('doc')}<span>آخر التعديلات</span></h2><ul class="hxlog">${lg.map(l=>`<li><span class="ltr" dir="ltr">${fmt(l.d)}</span><span>${esc(l.t)}</span></li>`).join('')}</ul></section>`:''}</div></div>`}
 else if(HRT==='job'){const pe=p.hire+(p.prob||0),pl=pe-day,reps=hrAct().filter(x=>(hrP(x.id)||{}).mgr===id);
  const prob=!p.prob?'بدون فترة تجربة':`<span>${p.prob} يوم</span> · <span>${pl>=0?'تنتهي '+fmt(pe):'انتهت '+fmt(pe)}</span>`;
  body=`<section class="hxc"><h2>${ic('hOrg')}<span>الوظيفة</span><button class="lnk" data-a="hrJob" data-x="${id}">تعديل الوظيفة</button></h2>${hrKV([['القسم',`<a href="#h/emps/${p.d}">${esc(hrDN(p.d))}</a>`],['المدير المباشر',lnk(mg,'الإدارة العليا')],['المسمى الوظيفي',esc(hrTitle(e))],['المهنة في قوى',esc(e.prof)+(e.profOk===false?' <span class="hxs w">ما تطابق شغله</span>':'')],['موقع العمل',loc?esc(loc.name):''],['تاريخ المباشرة',fmt(p.hire)],['مدة الخدمة',hrTen(day-p.hire)],['فترة التجربة',prob]])}
  <p class="note hxnote">المسمى هنا داخلي. المهنة الرسمية تتعدل من قوى (خدمة تعديل المهنة). فترة التجربة لازم تنكتب في العقد، وما يزيد مجموعها على 180 يوم. ${lbLnk('libArt','law:53','المادة 53')}</p></section>
  <section class="hxc"><h2>${ic('doc')}<span>العقد</span><a href="qiwa.html#svc/contracts">قوى</a></h2>${hrKV([['حالة العقد في قوى',`<span class="hxs ${c.st==='موثق'?'o':c.st==='لا يوجد'||c.st==='منتهي'?'a':'w'}">${esc(c.st||'لا يوجد')}</span>`],['نوع العقد',esc(c.type||'')],['مدة العقد',c.dur?esc(c.dur):'']])}</section>
  ${reps.length?`<section class="hxc"><h2>${ic('users')}<span>اللي يرفعون له</span></h2><div class="hxmem">${reps.map(x=>`<a href="#h/emp/${x.id}" class="hxm">${hrAv(x)}<span><b>${esc(x.name)}</b><small>${esc(hrTitle(x))}</small></span></a>`).join('')}</div></section>`:''}`}
 else if(HRT==='pay'){const tot=(+e.basic||0)+(+e.hous||0)+(+e.trans||0),g=e.gs||{},gw=g.reg&&!g.excl?(+g.basic||0)+(+g.hous||0):null,md=e.md||{};
  body=`<section class="hxc"><h2>${ic('hPay')}<span>الراتب الشهري</span></h2><table class="hxtb"><tbody><tr><th scope="row">الراتب الأساسي</th><td>${money(e.basic)} ريال</td></tr><tr><th scope="row">بدل السكن</th><td>${money(e.hous)} ريال</td></tr><tr><th scope="row">بدل النقل</th><td>${money(e.trans)} ريال</td></tr><tr class="tot"><th scope="row">الإجمالي</th><td>${money(tot)} ريال</td></tr></tbody></table>
  <p class="note hxnote">الراتب هنا من العقد. أي تعديل على الأجر يكون بتعديل العقد في قوى، وبعد ما يوثقه الموظف يتحدّث أجره في التأمينات تلقائياً.</p></section>
  <section class="hxc"><h2>${ic('hLink')}<span>في المنصات</span></h2>${hrKV([['الأجر المسجل في التأمينات',gw==null?'غير مسجل':`<span>${money(gw)} ريال</span> ${gw===(+e.basic||0)+(+e.hous||0)?'<span class="hxs o">يطابق العقد</span>':'<span class="hxs w">يختلف عن العقد</span>'}`],['حساب الراتب في مُدد',md.wallet?'محفظة إلكترونية':md.bank?`<span>${esc(md.bank)}</span> <span class="ltr" dir="ltr">•••• ${esc(md.last4||'')}</span>`:'ما له حساب']])}</section>`}
 else if(HRT==='fam'){const D=p.deps||[];
  body=`<section class="hxc"><h2>${ic('hFam')}<span>التابعين</span><button class="lnk" data-a="hrDepAdd" data-x="${id}">إضافة تابع</button></h2><p class="sub hxlead">الحالة الاجتماعية: <b>${esc(p.ms||'ما فيه')}</b></p>
  ${D.length?`<table class="hxtb"><thead><tr><th scope="col">الاسم</th><th scope="col">الصلة</th><th scope="col">تاريخ الميلاد</th><th scope="col">العمر</th><th scope="col"><span class="hxsr">إجراء</span></th></tr></thead><tbody>${D.map((x,i)=>`<tr><td>${esc(x.n)}</td><td>${esc(x.r)}</td><td>${esc(String(x.dob||'').split('-').reverse().join('/'))}</td><td>${hrAge(x.dob)!=null?hrAge(x.dob)+' سنة':''}</td><td><button class="lnk" data-a="hrDepDel" data-x="${id}|${i}">حذف</button></td></tr>`).join('')}</tbody></table>`:'<p class="empty">ما له تابعين مسجلين.</p>'}</section>`}
 else{const R=[],wpd=(()=>{try{return wpS(e)}catch(x){return null}})(),cls=d=>typeof d!=='number'?'a':d<day?'a':d-day<=30?'w':'o';
  R.push(['qiwa','عقد العمل',esc(c.st||'لا يوجد'),c.st==='موثق'?'o':c.st==='لا يوجد'||c.st==='منتهي'?'a':'w','#svc/contracts']);
  if(!e.saudi&&wpd)R.push(['qiwa','رخصة العمل',esc(wpd.l),wpd.k==='exp'||wpd.k==='late'?'a':wpd.k==='grace'||wpd.k==='soon'?'w':'o','#svc/permits']);
  if(!e.saudi)R.push(['mq','هوية مقيم',typeof e.iq!=='number'?'ما صدرت':e.iq<day?'منتهية منذ '+fmt(e.iq):'سارية حتى '+fmt(e.iq),cls(e.iq),'#m/res']);
  if(!e.saudi&&e.pp)R.push(['mq','الجواز',e.pp.exp<day?'منتهي منذ '+fmt(e.pp.exp):'ساري حتى '+fmt(e.pp.exp),e.pp.exp<day?'a':e.pp.exp-day<=90?'w':'o','#m/pass']);
  const g=e.gs||{};R.push(['gs','التسجيل في التأمينات',g.excl?'مستبعد':g.reg?'مسجل منذ '+fmt(g.join):'غير مسجل',g.excl?'n':g.reg?'o':'a','#g/subs']);
  const md=e.md||{};R.push(['md','حساب الراتب',md.wallet?'محفظة إلكترونية':md.bank?esc(md.bank):'ما له حساب',md.wallet||md.bank?'o':'w','#d/emps']);
  const hc=((S.bl&&S.bl.hc)||[]).find(h=>h.eid===id);if(hc)R.push(['bl','الشهادة الصحية',hc.exp<day?'منتهية منذ '+fmt(hc.exp):'سارية حتى '+fmt(hc.exp),cls(hc.exp),'#b/hc']);
  const SL={o:'سليم',w:'يحتاج متابعة',a:'يحتاج إجراء',n:'منتهي'};
  body=`<section class="hxc"><h2>${ic('hLink')}<span>الموظف في المنصات</span></h2><p class="sub hxlead">كل سطر من بيانات المنصة نفسها. لو فيه شي يحتاج إجراء، افتح المنصة وسوّه هناك، وبيتحدّث هنا على طول.</p>
  <ul class="hxpl">${R.map(([pl,l,v,k,r])=>{const cc=HR_PLC[pl]||HR_PLC.qiwa;return `<li><span class="pi" style="--c:${cc[0]}" aria-hidden="true"><span class="har" data-ln-keep>${cc[1]}</span><span class="hen">${cc[2]}</span></span><span class="bd"><b>${l}</b><small><span>${HR_PLN[pl]}</span><span> · </span><span>${v}</span></small></span><span class="hxs ${k}">${SL[k]}</span><a class="b" href="${hrHref(r)}">افتح في ${HR_PLN[pl]}</a></li>`}).join('')}</ul></section>`}
 return `<nav class="hxcr" aria-label="مسار التنقل"><a href="#h/emps">الموظفين</a><span aria-hidden="true"> ‹ </span><span>${esc(e.name)}</span></nav>
 <section class="hxc hxph"><div class="hxphr">${hrAv(e,'lg')}<div class="bd"><h1>${esc(e.name)}</h1><p class="sub">${esc(hrTitle(e))}<span> · </span>${esc(hrDN(p.d))}</p><div class="m"><span class="hxs ${sk}">${st}</span><span class="hxs n">${e.saudi?'سعودي':'غير سعودي'}</span></div></div>
 <div class="hxact"><button data-a="hrJob" data-x="${id}">${ic('hEdit')}<span>تعديل الوظيفة</span></button><button data-a="hrInfo" data-x="${id}">${ic('id')}<span>تعديل البيانات</span></button></div></div>
 <div class="hxfacts"><div><small>رقم الموظف</small><b>${p.no}</b></div><div><small>${e.saudi?'رقم الهوية':'رقم الإقامة'}</small><b class="ltr" dir="ltr">${esc(e.id)}</b></div><div><small>تاريخ المباشرة</small><b>${fmt(p.hire)}</b></div><div><small>مدة الخدمة</small><b>${hrTen(day-p.hire)}</b></div></div></section>
 <div class="hxtabs" role="group" aria-label="أقسام الملف">${tabs.map(([k,l])=>`<button data-a="hrTab" data-x="${k}" aria-pressed="${HRT===k}">${l}</button>`).join('')}</div>${body}`};
HV.org=()=>{const H=S.hr,A=hrAct(),gm=S.acc!=='b'&&(S.users||[]).find(u=>u.role==='مدير المجموعة'),kids=pid=>H.depts.filter(d=>(d.par||null)===pid);
 const node=d=>{const mem=A.filter(e=>(hrP(e.id)||{}).d===d.id).sort((a,b)=>(b.id===d.head)-(a.id===d.head)),h=d.head&&E(d.head),[ab,af]=hrTone(d.id),sub=kids(d.id);
  return `<li><details class="hxdn" style="--ab:${ab};--af:${af}" data-hd="${d.id}"${HR_OPEN.has(d.id)?' open':''}><summary><span class="hxdt" aria-hidden="true"></span><span class="bd"><b>${esc(d.n)}</b><small>${h?'مدير القسم: '+esc(h.name):'بدون مدير'}</small></span><span class="hxs i">${mem.length} موظف</span>${menu('hd-'+d.id,[['hrDHead',d.id,'غيّر مدير القسم'],['hrDRen',d.id,'غيّر الاسم'],['hrDNew',d.id,'قسم فرعي جديد'],['hrDDel',d.id,'احذف القسم']])}</summary>
  <div class="hxmem">${mem.map(e=>`<a href="#h/emp/${e.id}" class="hxm">${hrAv(e)}<span><b>${esc(e.name)}</b><small>${esc(hrTitle(e))}${e.id===d.head?'<span> · </span><span>مدير القسم</span>':''}</small></span></a>`).join('')||'<p class="empty">ما فيه موظفين في هالقسم.</p>'}</div></details>${sub.length?`<ul>${sub.map(node).join('')}</ul>`:''}</li>`};
 const orphan=A.filter(e=>!hrD((hrP(e.id)||{}).d));
 return `<div class="ph"><div><h1>الهيكل التنظيمي</h1><p class="sub">الأقسام ومدراؤها. اضغط على القسم يفتح لك موظفينه، ومن زر النقاط تغيّر مدير القسم أو تضيف قسم فرعي.</p></div><button class="pri" data-a="hrDNew" data-x="">${ic('hPlus')}<span>قسم جديد</span></button></div>
 <div class="hxc hxorg"><div class="hxroot"><span class="hxri">${ic('building')}</span><span class="bd"><b>${esc(S.est.name)}</b><small>${gm?'المدير العام: '+esc(gm.name):'الإدارة العليا'}</small></span><span class="hxs">${A.length} موظف</span></div>
 <ul class="hxtree">${kids(null).map(node).join('')}</ul>${orphan.length?`<p class="note">بدون قسم: ${orphan.map(e=>`<a href="#h/emp/${e.id}">${esc(e.name)}</a>`).join('، ')}</p>`:''}</div>`};
// الإجراءات
A.hrTab=x=>{HRT=x||'ov'};A.hrKF=x=>{HRV={lv:'',pl:'',who:'',m:0,all:0};if(x==='nit')HRV.pl='qiwa';else if(x==='wps')HRV.pl='md';else if(x==='gs')HRV.pl='gs';else if(x==='money')HRV.m=1};A.hrLv=x=>{HRV.lv=x||'';HRV.m=0};A.hrAll=()=>{HRV.all=HRV.all?0:1};
A.hrAcc=x=>{if(x!=='a'&&x!=='b')return;try{localStorage.setItem('ln-account',x)}catch(e){}if(x===(S.acc==='b'?'b':'a'))return;location.hash='#h/home';location.reload()};A.hrNav=()=>{if(innerWidth>900){try{localStorage.setItem('hr-rail',hrRail()?'0':'1')}catch(e){}NAVOPEN=false}else NAVOPEN=!NAVOPEN};A.hrProb=()=>{HRF.s='prob';HRF.n='';location.hash='#h/emps'};
A.hrJob=id=>{const e=E(id),p=hrP(id);if(!e||!p)return;const M=[['','الإدارة العليا (بدون مدير)']].concat(hrAct().filter(x=>x.id!==id).map(x=>[x.id,x.name+' · '+hrTitle(x)]));
 modal(`<h3>تعديل الوظيفة: ${esc(e.name)}</h3><div class="hxf"><label>القسم<select id="hjd" data-hjd="${id}">${hrOpt(S.hr.depts.map(d=>[d.id,d.n]),p.d)}</select></label><label>المدير المباشر<select id="hjm">${hrOpt(M,p.mgr||'')}</select></label>
 <label>المسمى الوظيفي (داخلي)<input id="hjt" type="text" maxlength="60" value="${esc(p.title||'')}" placeholder="${esc(e.prof||'')}"></label><label>مدة فترة التجربة في العقد (يوم)<input id="hjp" type="number" min="0" max="180" inputmode="numeric" value="${p.prob||0}"></label>
 <p class="note">المهنة في قوى ما تتغير من هنا. ومجموع فترة التجربة ما يزيد على 180 يوم (المادة 53).</p><p class="hxerr" id="hje" role="alert"></p></div>`,
 [['حفظ',()=>{const pv=$('#hjp').value.trim(),pr=+pv,er=$('#hje');if(pv===''||!/^\d+$/.test(pv)||pr>180){er.textContent='مدة التجربة لازم تكون من 0 إلى 180 يوم.';return false}
  const d=$('#hjd').value,mg=$('#hjm').value||null;if(mg){let x=mg,n=0;while(x&&n++<30){if(x===id){er.textContent='ما يصير المدير المباشر يرفع للموظف نفسه.';return false}x=(hrP(x)||{}).mgr}}
  hrSetJob(id,{d,mgr:mg,title:$('#hjt').value,prob:pr});toast('انحفظت الوظيفة')},'pri'],['إلغاء',()=>{}]])};
A.hrInfo=id=>{const e=E(id),p=hrP(id);if(!e||!p)return;const MS=e.g==='أنثى'?['عزباء','متزوجة','مطلقة','أرملة']:['أعزب','متزوج','مطلق','أرمل'];
 modal(`<h3>تعديل البيانات: ${esc(e.name)}</h3><div class="hxf"><label>رقم الجوال<input id="hmo" type="tel" dir="ltr" inputmode="tel" maxlength="10" value="${esc(p.mob)}" placeholder="05XXXXXXXX"></label><label>البريد الإلكتروني<input id="hml" dir="ltr" type="email" maxlength="60" value="${esc(p.mail)}"></label>
 <label>الحالة الاجتماعية<select id="hms">${hrOpt(MS.map(x=>[x,x]),p.ms)}</select></label><label>المؤهل<select id="hed">${hrOpt(['ثانوية عامة','دبلوم','بكالوريوس','ماجستير','دكتوراه'].map(x=>[x,x]),p.edu)}</select></label>
 <p class="note">بيانات وهمية للتدريب. الاسم والجنسية وتاريخ الميلاد تجي من المنصات ولا تتعدل من هنا.</p><p class="hxerr" id="hie" role="alert"></p></div>`,
 [['حفظ',()=>{const mo=$('#hmo').value.trim(),ml=$('#hml').value.trim(),er=$('#hie');if(!/^05\d{8}$/.test(mo)){er.textContent='رقم الجوال لازم يبدأ بـ05 ويكون 10 أرقام.';return false}
  if(!/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(ml)){er.textContent='البريد الإلكتروني مو صحيح.';return false}
  p.mob=mo;p.mail=ml;p.ms=$('#hms').value;p.edu=$('#hed').value;hrLog(id,'تحديث بيانات '+e.name,'info');toast('انحفظت البيانات')},'pri'],['إلغاء',()=>{}]])};
A.hrDepAdd=id=>{const e=E(id),p=hrP(id);if(!e||!p)return;
 modal(`<h3>إضافة تابع لـ${esc(e.name)}</h3><div class="hxf"><label>الاسم<input id="hdn" type="text" maxlength="60"></label><label>الصلة<select id="hdr">${hrOpt(['زوجة','زوج','ابن','ابنة'].map(x=>[x,x]),'')}</select></label><label>تاريخ الميلاد<input id="hdb" type="date"></label><p class="note">بيانات وهمية للتدريب.</p><p class="hxerr" id="hde" role="alert"></p></div>`,
 [['إضافة',()=>{const n=$('#hdn').value.trim(),b=$('#hdb').value,er=$('#hde'),t=dd(S.day).toISOString().slice(0,10);if(n.length<3){er.textContent='اكتب اسم التابع.';return false}
  if(!/^\d{4}-\d{2}-\d{2}$/.test(b)||b>t){er.textContent='اختر تاريخ ميلاد صحيح.';return false}p.deps=(p.deps||[]).concat([{n,r:$('#hdr').value,dob:b}]);hrLog(id,'انضاف تابع لـ'+e.name,'dep');toast('انضاف التابع')},'pri'],['إلغاء',()=>{}]])};
A.hrDepDel=x=>{const [id,i]=String(x).split('|'),e=E(id),p=hrP(id),d=p&&(p.deps||[])[+i];if(!d)return;
 modal(`<h3>تحذف «${esc(d.n)}» من التابعين؟</h3>`,[['حذف',()=>{p.deps.splice(+i,1);hrLog(id,'انحذف تابع من '+e.name,'dep');toast('انحذف التابع')},'pri'],['إلغاء',()=>{}]])};
A.hrDNew=par=>{const P=[['','بدون (قسم رئيسي)']].concat(S.hr.depts.map(d=>[d.id,d.n]));
 modal(`<h3>قسم جديد</h3><div class="hxf"><label>اسم القسم<input id="hnn" type="text" maxlength="50"></label><label>يتبع<select id="hnp">${hrOpt(P,par||'')}</select></label><label>مدير القسم<select id="hnh">${hrOpt([['','بدون مدير للحين']].concat(hrAct().map(x=>[x.id,x.name])),'')}</select></label><p class="hxerr" id="hne" role="alert"></p></div>`,
 [['إنشاء',()=>{const n=$('#hnn').value.trim(),er=$('#hne');if(n.length<2){er.textContent='اكتب اسم القسم.';return false}if(S.hr.depts.some(d=>d.n===n)){er.textContent='فيه قسم بنفس الاسم.';return false}
  const id='d'+(S.hr.dseq=(S.hr.dseq||1)+1);S.hr.depts.push({id,n,head:null,par:$('#hnp').value||null});const h=$('#hnh').value;hrLog(null,'انضاف قسم «'+n+'»','org');if(h)hrSetHead(id,h);toast('انضاف القسم')},'pri'],['إلغاء',()=>{}]])};
A.hrDHead=did=>{const d=hrD(did);if(!d)return;const A2=hrAct(),mem=A2.filter(e=>(hrP(e.id)||{}).d===did),oth=A2.filter(e=>(hrP(e.id)||{}).d!==did);
 modal(`<h3>مدير قسم «${esc(d.n)}»</h3><div class="hxf"><label>المدير<select id="hdh">${hrOpt([['','بدون مدير']].concat(mem.map(x=>[x.id,x.name])).concat(oth.map(x=>[x.id,x.name+' · '+hrDN((hrP(x.id)||{}).d)])),d.head||'')}</select></label><p class="note">لو اخترت موظف من قسم ثاني، بينتقل لهالقسم. وموظفين القسم يصير مديرهم المباشر المدير الجديد.</p></div>`,
 [['حفظ',()=>{hrSetHead(did,$('#hdh').value||null);toast('انحفظ مدير القسم')},'pri'],['إلغاء',()=>{}]])};
A.hrDRen=did=>{const d=hrD(did);if(!d)return;modal(`<h3>اسم القسم</h3><div class="hxf"><label>الاسم<input id="hrn" type="text" maxlength="50" value="${esc(d.n)}"></label><p class="hxerr" id="hre" role="alert"></p></div>`,
 [['حفظ',()=>{const n=$('#hrn').value.trim();if(n.length<2){$('#hre').textContent='اكتب اسم القسم.';return false}if(S.hr.depts.some(x=>x.n===n&&x.id!==did)){$('#hre').textContent='فيه قسم بنفس الاسم.';return false}const o=d.n;d.n=n;if(o!==n)hrLog(null,'تغيير اسم قسم «'+o+'» إلى «'+n+'»','org');toast('انحفظ الاسم')},'pri'],['إلغاء',()=>{}]])};
A.hrDDel=did=>{const d=hrD(did);if(!d)return;if(S.emps.some(e=>!e.left&&(hrP(e.id)||{}).d===did)||S.hr.depts.some(x=>x.par===did)){toast('القسم فيه موظفين أو أقسام فرعية. انقلهم أول.',true);return}
 modal(`<h3>تحذف قسم «${esc(d.n)}»؟</h3><p class="sub">القسم فاضي، والحذف ما يأثر على أي موظف.</p>`,[['حذف',()=>{S.hr.depts=S.hr.depts.filter(x=>x.id!==did);hrLog(null,'انحذف قسم «'+d.n+'»','org');toast('انحذف القسم')},'pri'],['إلغاء',()=>{}]])};
const _gtH42=A.goTask;A.goTask=i=>{const t=TASKS[+i];if(!t||!t.go.startsWith('#h/'))return _gtH42(i);TROPEN=false;W=null;if(!S.auth||S.auth.acct!=='hr')S.auth={acct:'hr',uid:'u-hr1'};save();if(location.hash===t.go)render();else location.hash=t.go};
document.addEventListener('change',ev=>{const el=ev.target,ds=el&&el.dataset;if(!ds)return;
 if(ds.hv){HRV[ds.hv]=el.value;HRV.m=0;render();return}
 if(ds.hf){if(ds.hf==='d'){location.hash='#h/emps'+(el.value?'/'+el.value:'');return}HRF[ds.hf]=el.value;render();return}
 if(ds.hjd){const d=hrD(el.value),m=$('#hjm');if(d&&m){const h=d.head&&d.head!==ds.hjd?d.head:hrMgrOf({depts:S.hr.depts,p:{[ds.hjd]:{d:d.id}}},ds.hjd);m.value=h||''}}});
document.addEventListener('toggle',ev=>{const d=ev.target;if(d&&d.dataset&&d.dataset.hd){if(d.open)HR_OPEN.add(d.dataset.hd);else HR_OPEN.delete(d.dataset.hd)}},true);

// العرض
const _rH42=render;render=function(){const on=!!(S.auth&&S.auth.acct==='hr'),app=$('#app');if(!on||!app)return _rH42.apply(this,arguments);
 hrEnsure();if(!window.LIBD&&typeof libLoad==='function'){try{libLoad()}catch(e){}}
 const [r,x,y]=route().split('/');if(r!=='h'){location.replace('#h/home');return}if(x==='alerts'||x==='rv'){location.replace('#h/home');return}
 const k=HV[x]?x:'home';app.className='hrx'+(hrRail()?' rail':'');app.innerHTML=hrSh(HV[k](y),k==='home'?'libm rvm':'')};

// مهام التدريب (صفحة الموارد البشرية فقط)
if(HR_PG)TASKS.push(
 {t:'انقل ساجد خان لقسم الصيانة',h:'الموظفين ← ساجد خان ← تعديل الوظيفة: القسم «الصيانة». المدير المباشر يتعدل لمدير القسم تلقائياً.',go:'#h/emps',ok:()=>{const p=hrP('2000000108');return !!p&&p.d==='mnt'&&p.mgr==='2000000102'}},
 {t:'حل تنبيه استقالة جوزيف سانتوس',h:'المنشأة ← «قدّم استقالته وعقده ما انتهى في قوى» ← افتح، وأنهِ عقده في قوى بسبب الاستقالة. ارجع هنا تلقى البند راح، وحالته في ملفه «انتهت خدمته».',go:'#h/home',ok:()=>{const e=E('2000000106');return !!e&&(!!e.left||(e.c&&e.c.st==='منتهي'))}},
 {t:'جدّد مستندات راجيش كومار من المنصات',h:'ملف راجيش ← في المنصات: رخصة العمل والإقامة منتهية. جدّد الرخصة من قوى، وبعدها الإقامة من مقيم، وارجع للملف تلقاها سارية.',go:'#h/emps',ok:()=>{const e=E('2000000103');return !!e&&typeof e.iq==='number'&&e.iq>S.day}},
 {t:'أضف تابع لموظف',h:'ملف أي موظف ← العائلة ← إضافة تابع. البيانات وهمية.',go:'#h/emps',ok:()=>!!(S.hr&&S.hr.log.some(l=>l.k==='dep'))});

// الشكل
if(HR_PG)document.head.insertAdjacentHTML('beforeend',`<style id="q42css">
body:has(#app.hrx){background:#f5f6fb}
#app.hrx .top{box-shadow:0 1px 0 #e9ebf5}
#app.hrx .brand .logo{background:linear-gradient(135deg,#4338ca,#6d5ce8);color:#fff}
#app.hrx .brand .logo svg.i{width:20px;height:20px}
#app.hrx .side{background:linear-gradient(180deg,#172036,#1e2846);padding:16px 12px}
#app.hrx .side a{color:#d3d8ec}
#app.hrx .side a.on{background:rgba(124,108,242,.24);color:#fff;box-shadow:inset -3px 0 0 #a5b4fc}
#app.hrx .side .hxg{font-size:12px;color:#a3abc8;margin:18px 12px 6px;padding-top:12px;border-top:1px solid rgba(255,255,255,.1)}
#app.hrx .hxn{margin-inline-start:auto;background:#c8372d;color:#fff;border-radius:999px;font-size:12px;font-weight:700;min-width:22px;padding:0 6px;text-align:center;line-height:22px}
#app.hrx main{background:#f5f6fb}
#app.hrx .ph h1{font-size:24px}
#app.hrx .hxc{background:#fff;border:1px solid #e6e8f2;border-radius:16px;padding:18px;box-shadow:0 1px 2px rgba(16,24,40,.04),0 8px 20px -12px rgba(16,24,40,.1);margin-bottom:14px}
#app.hrx .hxc h2{font-size:16px;margin:0 0 12px;display:flex;align-items:center;gap:8px}
#app.hrx .hxc h2 svg.i{color:var(--pri)}
#app.hrx .hxc h2>a,#app.hrx .hxc h2>.lnk{margin-inline-start:auto;font-size:13.5px;font-weight:500}
#app.hrx .hxlead{margin:-4px 0 12px;font-size:13.5px}
#app.hrx .hxmut{color:var(--mut);font-weight:400}
#app.hrx .hxgrid{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);gap:14px;align-items:start}
#app.hrx .hxgrid>div>.hxc:last-child{margin-bottom:0}
#app.hrx .hxbars{list-style:none;margin:0;padding:0;display:grid;gap:6px}
#app.hrx .hxbars a,#app.hrx .hxbr{display:grid;grid-template-columns:minmax(110px,44%) 1fr 30px;align-items:center;gap:10px;color:inherit;text-decoration:none;border-radius:8px;padding:4px 6px}
#app.hrx .hxbars a:hover{background:#f3f4fb}
#app.hrx .hxbn{font-size:13.5px;line-height:1.35}
#app.hrx .hxbt{display:block;height:10px;background:#eceef8;border-radius:999px;overflow:hidden}
#app.hrx .hxbt i{display:block;height:100%;background:var(--pri);border-radius:999px}
#app.hrx .hxbars b{font-variant-numeric:tabular-nums;text-align:end;font-size:14px}
#app.hrx .hxs{display:inline-flex;align-items:center;gap:6px;font-size:12px;font-weight:600;padding:2px 10px;border-radius:999px;white-space:nowrap;line-height:1.7;background:#eef0f5;color:#3f4659}
#app.hrx .hxs::before{content:'';width:7px;height:7px;border-radius:50%;background:currentColor;flex:none}
#app.hrx .hxs.a{background:#fde8e6;color:#9b1c13}#app.hrx .hxs.b,#app.hrx .hxs.w{background:#fdf0d9;color:#7a4300}#app.hrx .hxs.c{background:#dcf3f0;color:#0d5a52}
#app.hrx .hxs.o{background:#e3f4ea;color:#17603a}#app.hrx .hxs.i{background:#e8eaff;color:#3730a3}#app.hrx .hxs.n{background:#eef0f5;color:#3f4659}
#app.hrx .hxal{list-style:none;margin:0;padding:0;display:grid;gap:8px}
#app.hrx .hxal li{--c:#1a9a8c;display:flex;align-items:center;gap:10px 12px;flex-wrap:wrap;background:#fff;border:1px solid #e6e8f2;border-inline-start:4px solid var(--c);border-radius:12px;padding:10px 12px}
#app.hrx .hxal li.lv-a{--c:#c8372d}#app.hrx .hxal li.lv-b{--c:#d98a14}
#app.hrx .hxal .tx{flex:1;min-width:190px}
#app.hrx .hxal .tx b{display:block;font-size:14px;font-weight:600;line-height:1.5}
#app.hrx .hxal .tx small{color:var(--mut);font-size:12.5px}
#app.hrx .hxal .go{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
#app.hrx .hxal .go .b,#app.hrx .hxpl .b{padding:5px 12px;font-size:13px;border-radius:9px}
#app.hrx .hxpl{list-style:none;margin:0;padding:0;display:grid;gap:8px}
#app.hrx .hxpl li{display:grid;grid-template-columns:38px minmax(0,1fr) auto auto;gap:12px;align-items:center;border:1px solid #e9ebf4;border-radius:12px;padding:10px 12px}
#app.hrx .pi{width:38px;height:38px;border-radius:11px;display:grid;place-items:center;font-weight:700;color:#fff;background:var(--c);font-size:15px}
#app.hrx .hxpl .bd b{display:block;font-size:14px}
#app.hrx .hxpl .bd small{display:block;color:var(--mut);font-size:12.5px;margin-bottom:4px}
#app.hrx .hxbar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:14px}
#app.hrx .hxbar .srch{flex:1 1 260px;max-width:none;border-radius:12px}
#app.hrx .hxbar select{width:auto;min-width:150px;border-radius:12px}
#app.hrx .hxcards{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:12px}
#app.hrx .hxe{position:relative;display:flex;gap:12px;align-items:flex-start;background:#fff;border:1px solid #e6e8f2;border-radius:16px;padding:14px;color:inherit;text-decoration:none;transition:box-shadow .15s,border-color .15s}
#app.hrx .hxe:hover{border-color:#c3c8f4;box-shadow:0 12px 26px -16px rgba(67,56,202,.55)}
#app.hrx .hxe[hidden]{display:none}
#app.hrx .hxe .bd{min-width:0;flex:1}
#app.hrx .hxe b{display:block;font-size:14.5px;line-height:1.4;padding-inline-end:36px}
#app.hrx .hxe .t{display:block;font-size:12.5px;color:var(--mut);line-height:1.5}
#app.hrx .hxe .m,#app.hrx .hxph .m{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
#app.hrx .hxno{position:absolute;top:12px;inset-inline-end:12px;font-size:12px;color:var(--mut);font-variant-numeric:tabular-nums}
.hxav{width:44px;height:44px;border-radius:14px;display:grid;place-items:center;font-weight:700;font-size:16px;flex:none;background:var(--ab);color:var(--af);letter-spacing:.02em}
.hxav.sm{width:32px;height:32px;border-radius:50%;font-size:13px}
.hxav.lg{width:68px;height:68px;border-radius:20px;font-size:24px}
.hxav .hen,.pi .hen{display:none}
html[dir=ltr] .hxav.dual .har,html[dir=ltr] .pi .har{display:none}html[dir=ltr] .hxav.dual .hen,html[dir=ltr] .pi .hen{display:inline}
#app.hrx .hxcr{font-size:13.5px;color:var(--mut);margin-bottom:10px}
#app.hrx .hxph{padding:20px}
#app.hrx .hxphr{display:flex;gap:16px;align-items:center;flex-wrap:wrap}
#app.hrx .hxphr .bd{flex:1;min-width:200px}
#app.hrx .hxph h1{font-size:23px;margin:0;line-height:1.35}
#app.hrx .hxph .sub{margin:2px 0 0}
#app.hrx .hxact{display:flex;gap:8px;flex-wrap:wrap}
#app.hrx .hxact button{gap:6px}
#app.hrx .hxfacts{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin-top:16px}
#app.hrx .hxfacts div{background:#f7f8fc;border:1px solid #eceef6;border-radius:12px;padding:10px 12px}
#app.hrx .hxfacts small{display:block;color:var(--mut);font-size:12px}
#app.hrx .hxfacts b{font-size:15px;font-variant-numeric:tabular-nums}
#app.hrx .hxtabs{display:flex;gap:4px;background:#e9ebf6;border-radius:13px;padding:4px;overflow-x:auto;margin:0 0 14px}
#app.hrx .hxtabs button{border:0;background:none;border-radius:10px;padding:8px 16px;font-size:14px;color:#3f4659;white-space:nowrap;flex:none}
#app.hrx .hxtabs button[aria-pressed=true]{background:#fff;color:#3730a3;font-weight:600;box-shadow:0 1px 3px rgba(16,24,40,.14)}
#app.hrx .hxkv{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:0 20px;margin:0}
#app.hrx .hxkv>div{padding:10px 0;border-bottom:1px dashed #e5e7f1}
#app.hrx .hxkv dt{font-size:12.5px;color:var(--mut)}
#app.hrx .hxkv dd{margin:2px 0 0;font-size:14.5px;font-weight:500;overflow-wrap:anywhere}
#app.hrx .hxnote{margin:14px 0 0}
#app.hrx .hxtb{width:100%;border-collapse:collapse}
#app.hrx .hxtb th,#app.hrx .hxtb td{text-align:start;padding:10px 12px;border-bottom:1px solid #eceef5;font-size:14px}
#app.hrx .hxtb thead th{font-size:12.5px;color:var(--mut);font-weight:600;background:#f7f8fc}
#app.hrx .hxtb tbody th{font-weight:500;color:#3f4659}
#app.hrx .hxtb td{font-variant-numeric:tabular-nums}
#app.hrx .hxtb tr.tot th,#app.hrx .hxtb tr.tot td{font-weight:700;background:#f3f4fb;border-bottom:0}
#app.hrx .hxsr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
#app.hrx .hxlog{list-style:none;margin:0;padding:0;display:grid;gap:8px;font-size:13.5px}
#app.hrx .hxlog li{display:flex;gap:10px}
#app.hrx .hxlog li>span:first-child{color:var(--mut);font-variant-numeric:tabular-nums;flex:none}
#app.hrx .hxmem{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:8px}
#app.hrx .hxm{display:flex;gap:10px;align-items:center;border:1px solid #eceef6;border-radius:12px;padding:8px 10px;color:inherit;text-decoration:none;background:#fff}
#app.hrx .hxm:hover{border-color:#c3c8f4}
#app.hrx .hxm .hxav{width:36px;height:36px;border-radius:11px;font-size:13.5px}
#app.hrx .hxm b{display:block;font-size:13.5px;line-height:1.4}
#app.hrx .hxm small{display:block;font-size:12px;color:var(--mut)}
#app.hrx .hxorg{padding:20px}
#app.hrx .hxroot{display:flex;align-items:center;gap:12px;background:linear-gradient(135deg,#1b2456,#3730a3);color:#fff;border-radius:16px;padding:14px 16px;max-width:560px}
#app.hrx .hxroot .bd{flex:1}#app.hrx .hxroot b{display:block;font-size:15.5px}#app.hrx .hxroot small{color:#e2e5ff;font-size:12.5px}
#app.hrx .hxroot .hxs{background:rgba(255,255,255,.16);color:#fff}
#app.hrx .hxri{width:40px;height:40px;border-radius:12px;display:grid;place-items:center;background:rgba(255,255,255,.14)}
#app.hrx .hxtree,#app.hrx .hxtree ul{list-style:none;margin:0;padding:0}
#app.hrx .hxtree{margin-inline-start:26px;padding-top:4px}
#app.hrx .hxtree ul{margin-inline-start:30px}
#app.hrx .hxtree li{position:relative;padding:10px 0 0;padding-inline-start:24px}
#app.hrx .hxtree li::before{content:'';position:absolute;inset-inline-start:0;top:40px;width:20px;border-top:2px solid #d3d7ea}
#app.hrx .hxtree li::after{content:'';position:absolute;inset-inline-start:0;top:0;bottom:0;border-inline-start:2px solid #d3d7ea}
#app.hrx .hxtree li:last-child::after{bottom:auto;height:41px}
#app.hrx .hxdn{background:#fff;border:1px solid #e3e6f2;border-radius:14px;box-shadow:0 1px 2px rgba(16,24,40,.04)}
#app.hrx .hxdn[open]{box-shadow:0 10px 24px -16px rgba(16,24,40,.25)}
#app.hrx .hxdn summary{list-style:none;display:flex;align-items:center;gap:12px;padding:10px 12px;cursor:pointer;border-radius:14px}
#app.hrx .hxdn summary::-webkit-details-marker{display:none}
#app.hrx .hxdn summary:hover{background:#f8f9fd}
#app.hrx .hxdn summary .bd{flex:1;min-width:0}
#app.hrx .hxdn summary b{display:block;font-size:14.5px}
#app.hrx .hxdn summary small{display:block;font-size:12.5px;color:var(--mut)}
#app.hrx .hxdt{width:8px;align-self:stretch;min-height:36px;border-radius:6px;background:var(--af);opacity:.85}
#app.hrx .hxdn .hxmem{padding:0 12px 12px}
#app.hrx .hxlog a{color:inherit}
#app.hrx main.rvm{background:transparent}
#app.hrx main.rvm .rvhero{margin-top:0;background:linear-gradient(135deg,#1b2456 0%,#3730a3 58%,#4338ca 100%);box-shadow:0 16px 32px -20px rgba(55,48,163,.75)}
#app.hrx .mb{display:grid;place-items:center;border-radius:10px;width:40px;height:40px}
#app.hrx .mb:hover{background:#eef0f8}
#app.hrx .side .hxg{min-height:1px}
@media(min-width:901px){#app.hrx .side{transition:width .18s}
 #app.hrx.rail .side{width:72px;padding:14px 10px}
 #app.hrx.rail .side .hxl{display:none}
 #app.hrx.rail .side .hxg{margin:12px 6px 8px;padding-top:0}
 #app.hrx.rail .side a{justify-content:center;position:relative;padding:11px 0}
 #app.hrx.rail .side a .hxn{position:absolute;top:3px;inset-inline-end:4px;min-width:18px;line-height:18px;font-size:11px;padding:0 4px}}
#app.hrx .hxst{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin:0 0 14px}
#app.hrx .hxst>*{display:block;text-align:start;background:#fff;border:1px solid #e6e8f2;border-radius:14px;padding:12px 14px;color:inherit;text-decoration:none;font:inherit}
#app.hrx .hxst>a:hover,#app.hrx .hxst>button:hover{border-color:#c3c8f4}
#app.hrx .hxst>button[aria-pressed=true]{border-color:var(--pri);box-shadow:0 0 0 3px #e0e3ff}
#app.hrx .hxst small,#app.hrx .hxst>*>span{display:block;color:var(--mut);font-size:12.5px}
#app.hrx .hxst b{display:block;font-size:24px;line-height:1.25;margin:2px 0;font-variant-numeric:tabular-nums}
#app.hrx .hxpr{display:block;margin-top:8px;font-size:12px;color:var(--mut)}#app.hrx .hxpr .hxbt{height:6px;margin-bottom:4px}
#app.hrx .hxdist{margin-top:14px}#app.hrx .hxdist summary{display:flex;align-items:center;gap:8px;font-weight:600;cursor:pointer}#app.hrx .hxdist summary svg.i{color:var(--pri)}
#app.hrx .hxdist h3{font-size:14px;margin:14px 0 8px}
#app.hrx .hxtop{display:flex;align-items:flex-end;justify-content:space-between;gap:16px;flex-wrap:wrap;background:linear-gradient(135deg,#1b2456 0%,#3730a3 58%,#4338ca 100%);color:#fff;border-radius:20px;padding:20px 22px;margin-bottom:14px;box-shadow:0 16px 32px -20px rgba(55,48,163,.75)}
#app.hrx .hxtop h1{font-size:26px;margin:0 0 8px;color:#fff;line-height:1.3}
#app.hrx .hxacc{display:inline-flex;align-items:center;gap:8px;background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.28);color:#fff;border-radius:12px;padding:6px 12px;font:inherit;font-weight:600;cursor:pointer}
#app.hrx .hxacc:hover{background:rgba(255,255,255,.22)}#app.hrx .hxacc svg.i{width:18px;height:18px}
#app.hrx .hxsub{margin:8px 0 0;color:#e2e5ff;font-size:13.5px}
#app.hrx .hxtb2{display:flex;gap:8px;flex-wrap:wrap}
#app.hrx .hxtb2 .b{background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.3);color:#fff}#app.hrx .hxtb2 .b:hover{background:rgba(255,255,255,.2)}
.hxaccm{min-width:240px}.hxaccm button{display:grid!important;text-align:start;gap:1px;width:100%}.hxaccm button small{color:var(--mut);font-size:12px;font-weight:400}.hxaccm button[aria-current=true]{background:#eef0ff}
#app.hrx .hxkpi{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:10px;margin-bottom:14px}
#app.hrx .hxkpi button{display:flex;flex-direction:column;justify-content:flex-start;align-items:stretch;text-align:start;background:#fff;border:1px solid #e6e8f2;border-inline-start:4px solid var(--kc);border-radius:14px;padding:12px 14px;font:inherit;color:inherit;cursor:pointer;transition:box-shadow .15s}
#app.hrx .hxkpi button:hover{box-shadow:0 10px 22px -16px rgba(16,24,40,.4)}
#app.hrx .hxkpi button[aria-pressed=true]{box-shadow:0 0 0 3px #e0e3ff;border-color:#4338ca;border-inline-start-color:var(--kc)}
#app.hrx .hxkpi small{display:block;color:var(--mut);font-size:12.5px}
#app.hrx .hxkpi b{display:block;font-size:22px;line-height:1.3;margin:2px 0;font-variant-numeric:tabular-nums}
#app.hrx .hxkpi span{display:block;font-size:12.5px;color:#3f4659}
#app.hrx .hxkpi .hxknl{margin-top:4px;color:var(--mut)}
#app.hrx .hxlh{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:12px}
#app.hrx .hxlh h2{margin:0;margin-inline-end:auto}
#app.hrx .hxlh select{width:auto;min-width:150px;border-radius:12px}
#app.hrx .hxseg button{display:inline-flex;align-items:center;gap:6px}
#app.hrx .hxcnt{background:#eceef7;color:#3f4659;border-radius:999px;font-size:12px;padding:0 7px;line-height:1.6;font-weight:600}
#app.hrx .hxseg button[aria-pressed=true] .hxcnt{background:rgba(255,255,255,.22);color:inherit}
#app.hrx .hxtools summary{display:flex;align-items:center;gap:8px;font-weight:600;cursor:pointer;list-style:none}
#app.hrx .hxtools summary::-webkit-details-marker{display:none}
#app.hrx .hxtools summary svg.i{transition:transform .15s;color:var(--pri)}#app.hrx .hxtools[open] summary svg.i{transform:rotate(180deg)}
#app.hrx .hxtin{margin-top:12px}#app.hrx .hxcln{margin:0 0 12px;padding:10px 12px;border-radius:12px;background:#f3f4fb;color:#3f4659;font-size:13.5px}
body:has(#app.hrx) #lnk{display:none!important}
#app.hrx .hxlog{list-style:none;margin:0;padding:0}#app.hrx .hxlog li{display:flex;gap:14px;align-items:baseline;padding:9px 0;border-bottom:1px solid #eef0f6}#app.hrx .hxlog li:last-child{border-bottom:0}
#app.hrx .hxd{flex:none;min-width:86px;color:var(--mut);font-size:12.5px;font-variant-numeric:tabular-nums}
#app.hrx .hxmore{display:block;margin:12px auto 0}
@media(max-width:1100px){#app.hrx .hxkpi{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media(max-width:760px){#app.hrx .hxkpi{grid-template-columns:repeat(2,minmax(0,1fr))}#app.hrx .hxkpi button:last-child{grid-column:1/-1}#app.hrx .hxtop{padding:16px}#app.hrx .hxlh select{flex:1 1 140px}}
#app.hrx main.rvm .dbw[style*="2e9e5b"]{color:#17603a!important}#app.hrx main.rvm .dbw[style*="e8952a"]{color:#8a4b00!important}#app.hrx main.rvm .dbw[style*="d64545"]{color:#b42318!important}
#app.hrx main.rvm summary small{color:#5f5a6e}
#ov .hxf{display:grid;gap:12px;margin:12px 0 4px}
#ov .hxf label{display:grid;gap:4px;font-size:13.5px;font-weight:600}
#ov .hxf input,#ov .hxf select{width:100%;font:inherit;font-size:15px;font-weight:400;padding:9px 12px;border:1px solid #cfcadc;border-radius:8px;background:#fff;color:var(--ink)}
#ov .hxerr{color:#9b1c13;font-size:13.5px;margin:0;min-height:1em}
@media(max-width:1000px){#app.hrx .hxgrid{grid-template-columns:1fr}#app.hrx .hxgrid>div>.hxc:last-child{margin-bottom:14px}}
@media(max-width:760px){#app.hrx .hxst{grid-template-columns:repeat(2,minmax(0,1fr))}
 #app.hrx .hxpl li{grid-template-columns:38px minmax(0,1fr) auto}#app.hrx .hxpl li .b{grid-column:2/-1;justify-self:start}
 #app.hrx .hxtree{margin-inline-start:8px}#app.hrx .hxtree ul{margin-inline-start:12px}#app.hrx .hxtree li{padding-inline-start:16px}#app.hrx .hxtree li::before{width:12px}
 #app.hrx .hxbar select{flex:1 1 140px}#app.hrx .hxroot .hxs{display:none}}
</style>`);

// الاختبار الذاتي: مجموعة hr1
const _stH42=selftest2;selftest2=function(o,T){_stH42(o,T);const r={},S0=S,F0=JSON.stringify(HRF),V0=[HRT,HRT_ID],HV0=HRV;try{
 S=mig(seed());S.auth={acct:'hr',uid:'u-hr1'};const H=S.hr;
 r.seed=!!H&&H.depts.length===6&&S.emps.every(e=>H.p[e.id]);
 r.no=H.p['1000000201'].no===1001&&H.p['2000000111'].no===1016;
 r.mgr=H.p['2000000106'].mgr==='2000000102'&&H.p['2000000102'].mgr==='2000000101'&&H.p['2000000101'].mgr===null&&H.p['1000000204'].mgr==='1000000201';
 r.mail=/^rajesh\.kumar@est-a\.test$/.test(H.p['2000000103'].mail)||H.p['2000000103'].mail.endsWith('@est-a.test');
 T('hr.home',HV.home);T('hr.emps',()=>HV.emps());T('hr.empsD',()=>HV.emps('mnt'));T('hr.org',HV.org);T('hr.sh',()=>hrSh('x'.repeat(40)));
 const HO=HV.home(),SH=hrSh('x'.repeat(40)),EM=HV.emps(),IT=rvItems();
 r.home=HO.includes('<h1>المنشأة</h1>')&&(HO.match(/data-a="hrKF" data-x=/g)||[]).length>=5&&(HO.match(/<li class="lv-/g)||[]).length===(IT.length>12?10:IT.length)&&HO.includes('آخر ما تم')&&HO.includes('سجل التقدم')&&HO.includes('data-a="hrAcc"')&&!/وش أسوي الحين|المؤشرات الحيوية|البنود حسب المنصة|<header/.test(HO);
 const SHN=SH.slice(0,SH.indexOf('<main'));r.nav=['#h/home','#h/emps','#h/org','platforms.html'].every(x=>SHN.includes(x))&&!/#ai|#h\/doc|#h\/train|data-a="logout"|مراجعة/.test(SHN)&&SHN.includes('data-a="hrNav"');
 HRV={lv:'',pl:'md',who:'',m:0,all:1};const H1=HV.home();HRV={lv:'',pl:'',who:'',m:1,all:0};const H2=HV.home();HRV={lv:'',pl:'',who:'',m:0,all:1};const H3=HV.home();HRV={lv:'',pl:'',who:'',m:0,all:0};
 r.filt=(H1.match(/<li class="lv-/g)||[]).length===IT.filter(x=>rvPl(x.r)==='md').length&&(H2.match(/<li class="lv-a">/g)||[]).length===rvMoney().L.length&&(H3.match(/<li class="lv-/g)||[]).length===IT.length;
 r.emps=EM.includes('class="hxst"')&&(EM.match(/class="hxpr"/g)||[]).length===3&&EM.includes('hxdist');
 ['ov','job','pay','fam','pl'].forEach(t=>{HRT_ID='2000000103';HRT=t;T('hr.emp.'+t,()=>HV.emp('2000000103'))});HRT_ID='1000000201';HRT='fam';r.fam=HV.emp('1000000201').includes('سعد خالد الدوسري');
 const AL=hrAlerts();r.alRaj=AL.some(a=>a.eid==='2000000103'&&a.lv==='a');r.alJos=AL.some(a=>a.eid==='2000000106'&&/استقالت/.test(a.t));r.noLic=!AL.some(a=>/^#b\/lic|^#c\//.test(a.r));
 r.st=hrSt(E('1000000203'))[0]==='تحت التجربة'&&hrSt(E('2000000106'))[0]==='مستقيل'&&hrSt(E('2000000101'))[0]==='على رأس العمل';
 hrSetJob('2000000108',{d:'mnt'});r.move=H.p['2000000108'].d==='mnt'&&H.p['2000000108'].mgr==='2000000102'&&H.log[0].k==='job';
 hrSetHead('ops','2000000103');r.head=hrD('ops').head==='2000000103'&&H.p['2000000104'].mgr==='2000000103'&&H.p['2000000103'].mgr===null;
 H.depts.push({id:'dx',n:'تجربة',head:null,par:'eng'});r.sub=HV.org().includes('تجربة');
 r.prob0=!AL.some(a=>a.k==='prob');advance(60);r.prob=hrAlerts().some(a=>a.k==='prob'&&a.eid==='1000000203'&&a.lv==='b');
 r.ten=hrTen(400).includes('سنة واحدة')&&hrTen(800).includes('سنتين')&&hrY(3)==='3 سنوات';
 S.emps.push(Object.assign(JSON.parse(JSON.stringify(E('1000000203'))),{id:'1000000299',name:'موظف اختبار',prof:'محاسب'}));hrEnsure();r.newP=!!hrP('1000000299')&&hrP('1000000299').d==='fin'&&hrP('1000000299').no===1017;
 const B=mig(seed());B.acc='b';B.hr=null;B.emps=[];hrMig(B);r.b=B.hr.depts.length===4&&B.hr.depts[0].id==='adm';
 r.users=hrUsers().length===2;r.task=!HR_PG||TASKS.filter(t=>t.go.startsWith('#h/')).length===4;
}catch(e){r.err=e.message+' '+(e.stack||'').split('\n')[1]}finally{S=S0;Object.assign(HRF,JSON.parse(F0));[HRT,HRT_ID]=V0;HRV=HV0}o.hr1=r};

// ===== q17.js: مقيم، الجولة الثانية — أقرب لطريقة شغل المنصة الرسمية (muqeem.sa، 2026-12-14) =====
// Verified on muqeem.sa (packages page and FAQ): packages أساسي/مطور/احترافي priced by number of residents (6 tiers),
// free users per package and tier, extra user 150 ريال; Muqeem's own operations use a points balance and the price
// table lists each service in points and ريال (5 points = 1 ريال). Passport (government) fees stay paid by SADAD (q10).
const MQ_TIERS=[[0,9],[10,49],[50,99],[100,199],[200,800],[801,1e9]];
const MQ_PK={'أساسي':[1100,2300,3600,5600,7550,11],'مطور':[1210,2645,4140,6160,7928,11.55],'احترافي':[1485,3220,5220,7000,9060,12.65]};
const MQ_USERS={'أساسي':1,'مطور':2,'احترافي':3};
const mqN=()=>S.emps.filter(e=>!e.saudi&&!e.left).length;
const mqTier=n=>Math.max(0,MQ_TIERS.findIndex(t=>n>=t[0]&&n<=t[1]));
const mqPrice=(pk,n)=>{const t=mqTier(n),v=MQ_PK[pk][t];return t===5?Math.round(v*n):v};
const MQ_PTS={'تمديد تأشيرة خروج وعودة':450,'تحديث معلومات الجواز':300,'إصدار تأشيرة خروج نهائي خلال فترة التجربة':300,'التبليغ عن فقدان إقامة':150,'طباعة الإقامة':d=>75+(d.del==='توصيل'?150:0),'تحديث الاسم المترجم':125,'إسقاط مقيم خرج ولم يعد':350};
const ptsCost=(t,d)=>{const c=MQ_PTS[t];return typeof c==='function'?c(d||{}):(c||0)};
const MQ_PRICE_ROWS=[['إصدار وتجديد الإقامة، وإصدار وإلغاء الخروج والعودة والخروج النهائي','مجاناً'],['تمديد تأشيرة خروج وعودة','450 نقطة (90 ريال)'],['تحديث معلومات الجواز','300 نقطة (60 ريال)'],['خروج نهائي خلال فترة التجربة','300 نقطة (60 ريال)'],['التبليغ عن فقدان إقامة','150 نقطة (30 ريال)'],['طباعة الإقامة','75 نقطة (15 ريال)'],['توصيل حزمة الطباعة','150 نقطة (30 ريال)'],['تحديث الاسم المترجم','125 نقطة (25 ريال)'],['إسقاط مقيم خرج ولم يعد','350 نقطة (70 ريال)'],['طباعة تقرير مقيم','125 نقطة (25 ريال)']];
const _migMQ2=mig;mig=function(s){s=_migMQ2(s);if(s.mqPts==null)s.mqPts=s.acc==='b'?0:1500;if(!s.mqPtsLog)s.mqPtsLog=[];if(s.mqPkg===undefined)s.mqPkg=s.acc==='b'?null:'مطور';return s};
Object.assign(CH,{'لم يعد':'r','مبلّغ عن فقدانها':'r'});
function mqSpend(pts,svc){if(!pts)return true;if(S.mqPts<pts){toast('رصيد النقاط ما يكفي. اشترِ نقاط من «رصيد النقاط»',1);return false}S.mqPts-=pts;S.mqPtsLog.unshift({d:S.day,svc,pts:-pts});return true}
// every priced Muqeem service gets a «رسوم مقيم» step, and its points are taken when the service runs
const _swMQ=startW;startW=function(cfg){if(cfg&&!cfg._pts&&S.auth&&S.auth.acct==='mq'&&MQ_PTS[cfg.title]!=null){const t=cfg.title,sub=cfg.submit;
 cfg=Object.assign({},cfg,{_pts:1,steps:cfg.steps.concat([{t:'رسوم مقيم',v:d=>S.mqPts>=ptsCost(t,d)?'':'رصيد النقاط ما يكفي. اشترِ نقاط أول',f:[{k:'_pts',t:'html',html:d=>{const c=ptsCost(t,d),ok=S.mqPts>=c;
  return dl([['رسم الخدمة في مقيم',money(c)+' نقطة ('+money(c/5)+' ريال)'],['رصيد النقاط',money(S.mqPts)+' نقطة']])+(ok?'<p class="okm">✓ الرصيد يكفي، والنقاط تنخصم بعد تنفيذ الخدمة</p>':`<p class="note">النقاط تشتريها من «رصيد النقاط»، وكل 5 نقاط بريال.</p><button class="pri" data-a="mqPtsQuick" data-x="${c-S.mqPts}">اشترِ ${money(Math.max(500,Math.ceil((c-S.mqPts)/500)*500))} نقطة (محاكاة البنك)</button>`)}}]}]),
  submit:d=>{if(!mqSpend(ptsCost(t,d),t))return{t:'رصيد النقاط ما يكفي',h:'<p>اشترِ نقاط وارجع للخدمة.</p>',go:'#m/pts'};return sub(d)}})}
 return _swMQ(cfg)};
const _payMQ2=pay;pay=function(pid){const p=S.pays.find(x=>x.id===pid),was=p&&p.st;_payMQ2(pid);if(!p||was==='مدفوع')return;const f=p.eff||{};
 if(f.k==='mqpts'){S.mqPts+=+f.pts||0;S.mqPtsLog.unshift({d:S.day,svc:'شراء نقاط',pts:+f.pts||0});log('مقيم: انضاف '+money(f.pts)+' نقطة لرصيد المنشأة')}
 if(f.k==='mqsub'&&f.pkg)S.mqPkg=f.pkg;save()};
A.mqPtsQuick=need=>{const pts=Math.max(500,Math.ceil(+need/500)*500),p=newPay('شراء نقاط مقيم',pts/5,{k:'mqpts',pts});p.biller='محاكاة مقيم (علم)';pay(p.id);toast('انضافت '+money(pts)+' نقطة');if(!ST)render()};

// ---- رصيد النقاط ----
MNAV.push(['m/pts','رصيد النقاط','card']);
MV.pts=()=>mqHead('رصيد النقاط','عمليات مقيم تنخصم من رصيد النقاط، وكل 5 نقاط بريال.','<button class="pri" data-a="mqBuyPts">شراء نقاط</button>')+
 `<div class="tiles">${tile('رصيد النقاط',money(S.mqPts),'نقطة، تعادل '+money(S.mqPts/5)+' ريال',S.mqPts<300?'warn':'')}${tile('الباقة',S.mqPkg||'—')}${tile('الاشتراك ساري لين',S.acc==='b'&&!S.mqReg?'—':fmt(S.mqSub))}</div>
 <h2 class="sh">رسوم خدمات مقيم</h2>${dl(MQ_PRICE_ROWS)}<p class="note">رسوم مقيم غير رسوم الجوازات. رسوم الجوازات، مثل الخروج والعودة وتجديد الإقامة، تسددها عن طريق «سداد».</p>
 <h2 class="sh">سجل النقاط</h2>${S.mqPtsLog.length?`<div class="tw"><table class="tb"><thead><tr><th>العملية</th><th>النقاط</th><th>التاريخ</th></tr></thead><tbody>${S.mqPtsLog.slice(0,30).map(x=>`<tr><td>${esc(x.svc)}</td><td dir="ltr">${x.pts>0?'+':''}${money(x.pts)}</td><td>${fmt(x.d)}</td></tr>`).join('')}</tbody></table></div>`:'<p class="empty">ما فيه عمليات.</p>'}`;
A.mqBuyPts=()=>startW({title:'شراء نقاط',svcName:'رصيد النقاط',back:'#m/pts',nav:'m/pts',gk:'mq_pts',crumbs:mqCr('#m/pts','رصيد النقاط','شراء نقاط'),init:{},free:1,steps:[
 {t:'عدد النقاط',f:[{k:'pts',l:'عدد النقاط',t:'radio',o:[500,1000,2500,5000].map(x=>({v:String(x),l:money(x)+' نقطة ('+money(x/5)+' ريال)'})),req:1}]}],
 sum:d=>dl([['النقاط',money(d.pts)],['المبلغ',money(d.pts/5)+' ريال']]),submitL:'إصدار فاتورة سداد',
 submit:d=>{const p=newPay('شراء نقاط مقيم',+d.pts/5,{k:'mqpts',pts:+d.pts});p.biller='محاكاة مقيم (علم)';return{t:'طلعت الفاتورة',h:'<p>النقاط تنضاف بعد السداد.</p>',pay:p.id,go:'#m/pts'}}});
const _mvHome=MV.home;MV.home=()=>_mvHome().replace(/اشتراك المنشأة في مقيم ساري لين [^.<]*\./,()=>`باقة ${S.mqPkg||'—'}، والاشتراك ساري لين ${fmt(S.mqSub)}، ورصيد النقاط ${money(S.mqPts)} نقطة.`);

// ---- الإقامات: طباعة، فقدان وبدل فاقد، الاسم المترجم ----
MV.res=()=>mqHead('الإقامات','إصدار هوية مقيم للوافد الجديد، وتجديد الإقامات وطباعتها.',`<button class="pri" data-a="mqIssue">إصدار هوية مقيم</button><button data-a="mqRenew">تجديد الإقامة</button>`,'mq_res')+
 `<div class="tw"><table class="tb"><thead><tr><th>الموظف</th><th>رقم الإقامة</th><th>تنتهي</th><th>الحالة</th><th>الإجراءات</th></tr></thead><tbody>${mqEx().map(e=>`<tr><td><b>${e.name}</b><small>${e.nat}، ${e.prof}${e.nameEn?'، '+esc(e.nameEn):''}</small></td><td>${e.iq!=null?e.id:'<small>رقم حدود</small>'+e.border}</td><td>${e.iq!=null?fmt(e.iq):'<small>باقي '+Math.max(0,(e.entry??0)+90-S.day)+' يوم على مهلة 90 يوم</small>'}</td><td>${chip(e.lost?'مبلّغ عن فقدانها':iqSt(e))}</td><td>${menu('mr'+e.id,e.iq==null?[['mqIssue',e.id,'إصدار هوية مقيم']]:e.lost?[['mqLostNew',e.id,'إصدار إقامة بدل فاقد']]:[['mqRenew',e.id,'تجديد الإقامة'],['mqPrint',e.id,'طباعة الإقامة'],['mqLost',e.id,'التبليغ عن فقدان إقامة'],['mqNameEn',e.id,'تحديث الاسم المترجم'],['mqReport',e.id,'طباعة تقرير مقيم']])}</td></tr>`).join('')}</tbody></table></div>`;
const RC=t=>mqCr('#m/res','الإقامات',t);
A.mqPrint=pid=>startW({title:'طباعة الإقامة',svcName:'الإقامات',back:'#m/res',nav:'m/res',gk:'mq_res',crumbs:RC('طباعة الإقامة'),init:{eid:pid||'',del:'بدون'},steps:[
 {t:'المقيم',f:[empSel('رقم الإقامة',e=>e.iq!=null&&e.iq>=S.day&&!e.lost)]},
 {t:'التوصيل',f:[{k:'del',l:'توصيل حزمة الطباعة',t:'radio',o:[{v:'بدون',l:'بدون توصيل'},{v:'توصيل',l:'مع التوصيل (150 نقطة)'}],req:1}]}],
 sum:d=>dl([['الموظف',E(d.eid).name],['التوصيل',d.del==='توصيل'?'نعم':'لا']]),submitL:'طباعة الإقامة',
 submit:d=>{const e=E(d.eid);e.printed=true;e.printDay=S.day;log('طبعت إقامة '+e.name+(d.del==='توصيل'?' مع التوصيل':''));save();return{t:'انطبعت الإقامة',h:'<p>'+(d.del==='توصيل'?'البطاقة توصل على عنوان المنشأة (في المحاكي).':'الطباعة تمت بدون توصيل (في المحاكي).')+'</p>',go:'#m/res'}}});
A.mqLost=pid=>startW({title:'التبليغ عن فقدان إقامة',svcName:'الإقامات',back:'#m/res',nav:'m/res',gk:'mq_res',crumbs:RC('التبليغ عن فقدان إقامة'),init:{eid:pid||''},steps:[
 {t:'المقيم',f:[empSel('رقم الإقامة',e=>e.iq!=null&&!e.lost)]},
 {t:'تفاصيل البلاغ',f:[{k:'where',l:'مكان الفقدان',t:'select',o:['داخل المملكة','خارج المملكة'],req:1},{k:'when',l:'تاريخ الفقدان',t:'date',req:1},{k:'ack',l:'أقر بصحة البلاغ، وإن الإقامة المفقودة تنلغي بعد التبليغ',t:'check',req:1}]}],
 sum:d=>dl([['الموظف',E(d.eid).name],['مكان الفقدان',d.where],['تاريخ الفقدان',d.when]]),submitL:'إرسال البلاغ',
 submit:d=>{const e=E(d.eid);e.lost=true;log('بلّغت عن فقدان إقامة '+e.name);save();return{t:'انرسل البلاغ',h:'<p>الإقامة المفقودة انلغت. الجاي: «إصدار إقامة بدل فاقد».</p>',go:'#m/res'}}});
A.mqLostNew=pid=>startW({title:'إصدار إقامة بدل فاقد',svcName:'الإقامات',back:'#m/res',nav:'m/res',gk:'mq_res',crumbs:RC('إصدار إقامة بدل فاقد'),init:{eid:pid||''},steps:[
 {t:'المقيم',f:[empSel('رقم الإقامة',e=>!!e.lost),{k:'_n',t:'html',html:()=>'<p class="note">الخدمة في مقيم بدون رسوم. رسوم الجوازات لبدل الفاقد ما تنحسب في المحاكي.</p>'}]}],
 sum:d=>dl([['الموظف',E(d.eid).name],['الإقامة تنتهي',fmt(E(d.eid).iq)]]),submitL:'إصدار الإقامة',
 submit:d=>{const e=E(d.eid);e.lost=false;e.repl=(e.repl||0)+1;log('صدرت إقامة بدل فاقد لـ'+e.name);save();return{t:'صدرت إقامة بدل فاقد',h:'<p>الجاي: «طباعة الإقامة» عشان تطلع البطاقة.</p>',go:'#m/res'}}});
A.mqNameEn=pid=>startW({title:'تحديث الاسم المترجم',svcName:'الإقامات',back:'#m/res',nav:'m/res',gk:'mq_res',crumbs:RC('تحديث الاسم المترجم'),init:{eid:pid||''},steps:[
 {t:'المقيم',f:[empSel('رقم الإقامة',e=>e.iq!=null&&!e.lost)]},
 {t:'الاسم المترجم',f:[{k:'en',l:'الاسم بالإنجليزي مثل الجواز',t:'text',dir:'ltr',req:1,v:v=>/^[A-Za-z][A-Za-z .'-]{2,60}$/.test(String(v).trim())?'':'اكتب الاسم بحروف إنجليزية مثل الجواز'}]}],
 sum:d=>dl([['الموظف',E(d.eid).name],['الاسم المترجم',d.en]]),submitL:'تحديث',
 submit:d=>{const e=E(d.eid);e.nameEn=String(d.en).trim();log('حدّثت الاسم المترجم لـ'+e.name);save();return{t:'تحدّث الاسم المترجم',h:dl([['الاسم',e.nameEn]]),go:'#m/res'}}});
const _mqRepE=A.mqReport;A.mqReport=id=>{if(!E(id))return;modal(`<h3>طباعة تقرير مقيم</h3><p>الخدمة تخصم 125 نقطة (25 ريال) من رصيد النقاط. رصيدك ${money(S.mqPts)} نقطة.</p>`,[['اطبع التقرير',()=>{if(!mqSpend(125,'طباعة تقرير مقيم'))return;save();setTimeout(()=>_mqRepE(id),0)},'pri'],['إلغاء',X]])};

// ---- التأشيرات: إعادة طباعة، خروج نهائي خلال فترة التجربة، إسقاط مقيم خرج ولم يعد ----
function ervTable(){return S.erv.length?`<div class="tw"><table class="tb"><thead><tr><th>التأشيرة</th><th>الموظف</th><th>النوع</th><th>العودة قبل</th><th>الحالة</th><th>الإجراءات</th></tr></thead><tbody>${S.erv.map(v=>{const e=E(v.eid),L=[];
 if(['صادرة','خارج المملكة'].includes(v.st))L.push(['mqExt',v.id,'تمديد التأشيرة']);if(v.st==='صادرة'&&e.inKSA)L.push(['mqErvCancel',v.id,'إلغاء التأشيرة'],['mqTravel',v.id,'محاكاة سفر الموظف']);
 if(v.st==='خارج المملكة')L.push(['mqReturn',v.id,'محاكاة عودة الموظف']);if(v.st==='خارج المملكة'&&S.day>v.ret&&!e.left)L.push(['mqDrop',v.id,'إسقاط مقيم خرج ولم يعد']);if(v.st!=='ملغاة')L.push(['mqErvPrint',v.id,'إعادة طباعة التأشيرة']);
 return `<tr><td>${v.id}<small>${fmt(v.d)}</small></td><td>${e.name}</td><td>${v.type}<small>${v.months} شهر</small></td><td>${fmt(v.ret)}</td><td>${chip(v.st)}</td><td>${menu('ev'+v.id,L)}</td></tr>`}).join('')}</tbody></table></div>`:'<p class="empty">ما فيه تأشيرات خروج وعودة.</p>'}
A.mqErvPrint=vid=>{const v=S.erv.find(x=>x.id===vid),e=v&&E(v.eid);if(!e)return;modal(`<div class="certd"><small>نموذج تدريبي</small><h3>تأشيرة خروج وعودة</h3>${dl([['رقم التأشيرة',v.id],['الاسم',e.name],['رقم الإقامة',e.id],['النوع',v.type],['المدة',v.months+' شهر'],['تاريخ الإصدار',fmt(v.d)],['العودة قبل',fmt(v.ret)]])}</div>`,[['طباعة',()=>{print();return false}],['إغلاق',X]])};
const probOk=e=>!!e&&!e.saudi&&!e.left&&e.entry!=null&&S.day-e.entry<=90&&!S.fev.some(v=>v.eid===e.id&&v.st==='صادرة');
const VC=t=>mqCr('#m/visas','التأشيرات',t);
A.mqFevP=pid=>startW({title:'إصدار تأشيرة خروج نهائي خلال فترة التجربة',svcName:'التأشيرات',back:'#m/visas',nav:'m/visas',gk:'mq_visas',crumbs:VC('خروج نهائي خلال فترة التجربة'),init:{eid:pid||''},steps:[
 {t:'المقيم',v:d=>probOk(E(d.eid))?'':'الخدمة للمقيم اللي ما كمّل 90 يوم من دخوله',f:[empSel('رقم الإقامة أو الحدود',e=>probOk(e)),{k:'_n',t:'html',html:()=>'<p class="note">فترة التجربة في نظام العمل 90 يوم، وتقدر تمتد لـ180 يوم باتفاق مكتوب. المحاكي يحسبها 90 يوم من تاريخ الدخول.</p>'}]},
 {t:'الإقرار',f:[{k:'ack',l:'أقر إن الموظف في فترة التجربة، وإن العلاقة التعاقدية انتهت خلالها',t:'check',req:1}]}],
 sum:d=>dl([['الموظف',E(d.eid).name],['تاريخ الدخول',fmt(E(d.eid).entry)],['صالحة لين',fmt(S.day+60)]]),submitL:'إصدار التأشيرة',
 submit:d=>{const e=E(d.eid),v={id:'FE'+(3000+S.seq++),eid:e.id,d:S.day,exp:S.day+60,st:'صادرة',prob:true};S.fev.unshift(v);log('أصدرت تأشيرة خروج نهائي خلال فترة التجربة لـ'+e.name+' ('+v.id+')');save();
  return{t:'تم إصدار التأشيرة',h:dl([['رقم التأشيرة',v.id],['الموظف',e.name],['صالحة لين',fmt(v.exp)]]),go:'#m/visas',backL:'العودة إلى التأشيرات'}}});
A.mqDrop=vid=>{const v=S.erv.find(x=>x.id===vid),e=v&&E(v.eid);if(!e)return;startW({title:'إسقاط مقيم خرج ولم يعد',svcName:'التأشيرات',back:'#m/visas',nav:'m/visas',gk:'mq_visas',crumbs:VC('إسقاط مقيم خرج ولم يعد'),init:{},steps:[
 {t:'المقيم',f:[{k:'_i',t:'html',html:()=>dl([['الموظف',e.name],['التأشيرة',v.id+' ('+v.type+')'],['كان لازم يرجع قبل',fmt(v.ret)]])},{k:'ack',l:'أقر إن الموظف خرج بتأشيرة خروج وعودة وما رجع خلال مدتها',t:'check',req:1}]}],
 sum:()=>'<p>بعد الإسقاط يطلع الموظف من المنشأة، وينتهي عقده وتسجيله في التأمينات.</p>',submitL:'إسقاط المقيم',
 submit:()=>{v.st='لم يعد';e.left=true;e.resignDay=S.day;e.inKSA=false;log('أسقطت '+e.name+' (خرج ولم يعد)');save();return{t:'تم الإسقاط',h:'<p>الموظف طلع من بيانات المنشأة.</p>',go:'#m/visas'}}})};
const _mvVis=MV.visas;MV.visas=()=>_mvVis().replace('<button data-a="mqFev">إصدار تأشيرة خروج نهائي</button>','<button data-a="mqFev">إصدار تأشيرة خروج نهائي</button><button data-a="mqFevP">خروج نهائي خلال فترة التجربة</button>');

// ---- التقارير حسب الباقة (أمثلة من جدول باقات مقيم) ----
const MQ_REP=[['أساسي',['تقرير المقيمين النشطين','تقرير المقيمين النشطين وتابعيهم','تقرير عمليات إصدار الإقامة','تقرير عمليات تجديد الإقامة','تقرير عمليات إصدار تأشيرة الخروج والعودة','تقرير عمليات إصدار تأشيرة الخروج النهائي']],
 ['مطور',['تقرير المقيمين غير النشيطين','تقرير المقيمين الهاربين','تقرير المخالفات المرورية للمقيمين','تقرير رخص القيادة للمقيمين']],
 ['احترافي',['تقرير المقيمين حاملي تأشيرة الخروج والعودة المنتهية','تقرير حالة السفر للمقيمين','تقرير تأشيرات الخروج والعودة النشطة','تقرير حالة التأمين للمقيمين']]];
const _mvRep=MV.reports;MV.reports=()=>{const lv=['أساسي','مطور','احترافي'].indexOf(S.mqPkg);return _mvRep()+`<h2 class="sh">التقارير حسب باقتك (${S.mqPkg||'—'})</h2><ul class="plain">${MQ_REP.map((g,i)=>g[1].map(r=>`<li>${i<=lv?'✓':'🔒'} ${r}${i>lv?' <small>(باقة '+g[0]+')</small>':''}</li>`).join('')).join('')}</ul><p class="note">القائمة أمثلة من تقارير مقيم الـ33. باقة أساسي فيها تقارير محدودة، والمطورة أكثر، والاحترافية كلها.</p>`};

// ---- تسجيل المنشأة الجديدة في مقيم (حساب المنشأة (ب)) باختيار الباقة ----
EGV.mq=()=>({logo:'م',t:'تسجيل منشأة',sub:'المنشأة ما عندها اشتراك في مقيم. سجّلها واختر الباقة.',c:[['ملف المنشأة في قوى',!!S.est.qw,'','qiwa.html']],bl:'تسجيل منشأة',note:'أسعار الباقات للمنشأة اللي عندها من 0 إلى 9 مقيمين: أساسي 1,100، ومطور 1,210، واحترافي 1,485 ريال.'});
EGW.mq=()=>startW({title:'تسجيل منشأة',svcName:'التسجيل',back:'#m/home',nav:'m/home',gk:'mq_reg',crumbs:mqCr('#m/home','مقيم','تسجيل منشأة'),init:{req:'جديد',typ:'شركة',pkg:'مطور'},steps:[
 {t:'نوع الطلب',f:[{k:'req',l:'نوع الطلب',t:'radio',o:[{v:'جديد',l:'طلب جديد'},{v:'حالي',l:'إدارة طلب حالي',dis:1}],req:1},{k:'typ',l:'نوع المنشأة',t:'radio',o:[{v:'شركة',l:'شركة'},{v:'مؤسسة',l:'مؤسسة فردية'}],req:1,v:v=>v==='شركة'?'':'المنشأة (ب) شركة ذات مسؤولية محدودة'}]},
 {t:'بيانات المنشأة',f:[{k:'_i',t:'html',html:()=>dl([['اسم المنشأة',S.est.name],['الرقم الوطني الموحد',S.est.uni],['رقم المنشأة في قوى',S.est.no]])},{k:'ok',l:'تأكدت من البيانات',t:'check',req:1}]},
 {t:'المستخدم الرئيسي',f:[{k:'_u',t:'html',html:()=>dl([['المستخدم الرئيسي',me().name],['الصفة','مفوض المنشأة']])},{k:'auth',l:'مرفق تفويض من مدير الشركة (رفع وهمي)',t:'check',req:1}]},
 {t:'الباقة',f:[{k:'pkg',l:'الباقة',t:'radio',o:Object.keys(MQ_PK).map(k=>({v:k,l:k+': '+money(mqPrice(k,mqN()))+' ريال، وعدد المستخدمين '+MQ_USERS[k]*(mqTier(mqN())+1)})),req:1},
  {k:'_f',t:'html',html:()=>'<ul class="plain"><li>أساسي: خدمات الجوازات لكل مقيم على حدة، وتقارير محدودة.</li><li>مطور: إنجاز جماعي، وموافقة المستخدم الرئيسي برمز تحقق، وتقارير أكثر.</li><li>احترافي: كل التقارير، والربط البرمجي، والنماذج الإلكترونية.</li></ul><p class="note">إضافة مستخدم زيادة 150 ريال.</p>'}]}],
 sum:d=>dl([['المنشأة',S.est.name],['الباقة',d.pkg],['الشريحة',(mqTier(mqN())+1)+' ('+mqN()+' مقيم)'],['المبلغ',money(mqPrice(d.pkg,mqN()))+' ريال']]),submitL:'الذهاب لخطوة الدفع',
 submit:d=>{const p=newPay('اشتراك مقيم: باقة '+d.pkg,mqPrice(d.pkg,mqN()),{k:'mqsub',pkg:d.pkg});p.biller='محاكاة مقيم (علم)';return{t:'بانتظار السداد',h:'<p>الاشتراك يتفعّل بعد السداد.</p>',pay:p.id,go:'#m/home'}}});

// ---- self-test ----
const _stMQ2=selftest2;selftest2=function(o,T){_stMQ2(o,T);const S0=S,r={},go=f=>{try{f()}catch(e){r.err=(r.err||'')+e.message+' @'+String(e.stack||'').split('\n')[1]+'; '}};
 S=mig(seed());S.auth={acct:'mq',uid:'1000000902'};
 ['pts','res','visas','home','reports'].forEach(k=>T('mq2.'+k,MV[k]));r.btn=MV.visas().includes('mqFevP');r.pts0=S.mqPts===1500;
 const e=mqEx().find(x=>x.iq!=null&&x.iq>S.day+60&&x.inKSA);
 go(()=>{W=null;A.mqNameEn(e.id);A.wNext();W.data.en='Test Name';A.wNext();A.wNext();A.wSubmit()});r.nameEn=e.nameEn==='Test Name'&&S.mqPts===1375;
 go(()=>{W=null;A.mqPrint(e.id);A.wNext();W.data.del='توصيل';A.wNext();A.wNext();A.wSubmit()});r.print=!!e.printed&&S.mqPts===1150;
 go(()=>{W=null;A.mqLost(e.id);A.wNext();Object.assign(W.data,{where:'داخل المملكة',when:'2026-12-10',ack:true});A.wNext();A.wNext();A.wSubmit()});r.lost=!!e.lost&&S.mqPts===1000;T('mq2.resLost',MV.res);
 go(()=>{W=null;A.mqLostNew(e.id);A.wNext();A.wSubmit()});r.lostNew=!e.lost&&e.repl===1;
 S.mqPts=100;r.spendBlock=!mqSpend(500,'x');go(()=>A.mqPtsQuick(400));r.quick=S.mqPts===600;S.auth={acct:'mq',uid:'1000000902'};
 go(()=>{const n=S.emps.find(x=>!x.saudi&&!x.left&&x.id!==e.id);n.entry=S.day-10;W=null;A.mqFevP(n.id);A.wNext();W.data.ack=true;A.wNext();A.wNext();A.wSubmit();r.fevp=S.fev.some(v=>v.eid===n.id&&v.prob)&&S.mqPts===300});
 go(()=>{const v={id:'EVT1',eid:e.id,type:'مفردة',months:2,ret:S.day-1,d:S.day-70,st:'خارج المملكة'};S.erv.unshift(v);e.inKSA=false;T('mq2.ervTable',ervTable);r.dropMenu=ervTable().includes('mqDrop');S.mqPts=1000;
  W=null;A.mqDrop('EVT1');W.data.ack=true;A.wNext();A.wNext();A.wSubmit();r.drop=!!e.left&&v.st==='لم يعد'&&S.mqPts===650});
 go(()=>{W=null;A.mqBuyPts();W.data.pts='1000';A.wNext();A.wSubmit();pay(W.result.pay);r.buy=S.mqPts===1650});
 go(()=>{A.mqReport(S.emps.find(x=>!x.saudi&&!x.left).id);MB[0][1]();closeModal();r.rep=S.mqPts===1525});
 o.mq2=r;Object.keys(r).forEach(k=>T('mq2.'+k,()=>{if(k==='err'||!r[k])throw new Error(k==='err'?r.err:'failed');return 'ok'.repeat(20)}));S=S0};

// ===== q18.js: التأمينات، الجولة الثانية — أقرب لخدمات الأعمال الرسمية (gosi.gov.sa/ar/BusinessServices، 2026-12-14) =====
// Steps, requirements, documents and cost below follow each service's official page. Review times the pages
// don't give are marked «في المحاكي».
Object.assign(GCT,{zakat:['شهادة الزكاة والدخل','تقدمها لهيئة الزكاة والضريبة والجمارك.']});
Object.assign(CH,{'معطّل':'r'});
Object.assign(FACTS,{gs_estp:['بيانات الاتصال تتعدل وتنعتمد فوراً، وبدون مستندات.','تعديل الحساب البنكي يحتاج تعريف الحساب البنكي للمنشأة، وتوصلك رسالة برقم الطلب.','إضافة مشرف تكون من حساب مدير حساب الفروع أو مشرف المنشأة، ويتم التحقق من أهلية المشرف.','تعطيل حساب المشرف يصير فوراً بعد التأكيد.','كل هذي الخدمات مجانية.']});
GNAV.splice(1,0,['g/estp','ملف المنشأة','building']);
GSV.unshift(['g/estp','ملف المنشأة','بيانات الاتصال، والحساب البنكي، والمشرفين','building']);
const GS_BANKS=['SA03 •••• 8812','SA44 •••• 4711','SA26 •••• 3590'];
const GEXW=['انتهاء العقد','استقالة','إنهاء من صاحب العمل','خروج نهائي','وفاة','أخرى'];
const _migG2=mig;mig=function(s){s=_migG2(s);const g=s.gs;if(g){if(!g.contact)g.contact=s.acc==='b'?{tel:'0138000000',mail:'info@new-company.example'}:{tel:'0138123456',mail:'info@est-a-training.example'};
 if(!g.bank)g.bank=s.acc==='b'?'SA44 •••• 4711':'SA03 •••• 8812';if(!g.admins)g.admins=s.acc==='b'?[]:[{id:'1000000902',name:'أنت (المتدرب)',role:'مشرف المنشأة',st:'نشط'}];if(g.waived==null)g.waived=false}return s};
function gsAdmins(){const g=S.gs;if(!g.admins)g.admins=[];if(g.admin&&!g.admins.some(a=>a.id===g.admin)){const u=S.users.find(x=>x.id===g.admin);g.admins.push({id:g.admin,name:u?u.name:'مشرف',role:'مشرف المنشأة',st:'نشط'})}return g.admins}
const gsAdmCands=()=>S.emps.filter(e=>e.saudi&&!e.left&&!gsAdmins().some(a=>a.id===e.id));
const _gsApE=gsApply;gsApply=function(r){_gsApE(r);const a=r.apply;if(!a)return;
 if(a.k==='bank'){S.gs.bank=a.acc;S.gs.bankReq=null;log('التأمينات: انقبل تعديل الحساب البنكي للمنشأة')}
 if(a.k==='join'){const e=E(a.eid);Object.assign(e.gs,{join:a.join,wt:a.wt,empNo:a.empNo});log('التأمينات: انقبل تعديل مدة اشتراك '+e.name)}
 if(a.k==='exclEdit'){const e=E(a.eid);e.gs.excl={d:a.d,why:a.why};log('التأمينات: انقبل تعديل بيانات اشتراك '+e.name+' بأثر رجعي')}
 if(a.k==='past'){const e=E(a.eid);(e.gs.past=e.gs.past||[]).push({from:a.from,to:a.to,wage:a.wage});log('التأمينات: انضافت مدة اشتراك بأثر رجعي لـ'+e.name)}};

// ---- ملف المنشأة: بيانات الاتصال، الحساب البنكي، المشرفين ----
GV.estp=()=>{const g=S.gs,A2=gsAdmins();return gsHead('ملف المنشأة','بيانات المنشأة والاتصال والحساب البنكي، ومشرفو المنشأة.','','gs_estp')+
 `<section class="card"><h3>بيانات المنشأة</h3>${dl([['اسم المنشأة',S.est.name],['رقم المنشأة',g.estNo],['السجل التجاري',S.est.cr||'—'],['الرقم الوطني الموحد',S.est.uni]])}</section>
 <section class="card"><h3>بيانات الاتصال</h3>${dl([['رقم الهاتف',g.contact.tel],['البريد الإلكتروني',g.contact.mail]])}<button data-a="gsContact">تعديل</button></section>
 <section class="card"><h3>الحساب البنكي</h3>${dl([['الحساب',g.bank+' (تدريبي)']].concat(g.bankReq?[['طلب التعديل',g.bankReq]]:[]))}<button data-a="gsBank"${g.bankReq?' disabled':''}>تعديل</button></section>
 <section class="card"><h3>مشرفو المنشأة</h3>${A2.length?`<div class="tw"><table class="tb"><thead><tr><th>المشرف</th><th>الصفة</th><th>الحالة</th><th>الإجراءات</th></tr></thead><tbody>${A2.map(a=>`<tr><td>${esc(a.name)}<small dir="ltr">${a.id}</small></td><td>${a.role}${a.perm?'<small>'+a.perm+'</small>':''}</td><td>${chip(a.st)}</td><td>${a.st==='نشط'&&a.id!==me().id?`<button class="lnk" data-a="gsAdmOff" data-x="${a.id}">تعطيل الحساب</button>`:''}</td></tr>`).join('')}</tbody></table></div>`:'<p class="empty">ما فيه مشرفين.</p>'}<button class="pri" data-a="gsAdmAdd">إضافة مشرف</button></section>`};
const EC=t=>gsCr('#g/estp','ملف المنشأة',t);
A.gsContact=()=>startW({title:'تعديل بيانات الاتصال للمنشأة',svcName:'ملف المنشأة',back:'#g/estp',nav:'g/estp',gk:'gs_estp',crumbs:EC('تعديل بيانات الاتصال'),init:{tel:S.gs.contact.tel,mail:S.gs.contact.mail},steps:[
 {t:'بيانات الاتصال',f:[{k:'tel',l:'رقم الهاتف',t:'text',dir:'ltr',req:1,v:telV},{k:'mail',l:'البريد الإلكتروني',t:'text',dir:'ltr',req:1,v:v=>/^\S+@\S+\.\S+$/.test(v)?'':'بريد غير صحيح'}]}],
 sum:d=>dl([['رقم الهاتف',d.tel],['البريد الإلكتروني',d.mail]]),submitL:'اعتماد الطلب',
 submit:d=>{Object.assign(S.gs.contact,{tel:d.tel,mail:d.mail});const r=gsReq('تعديل بيانات الاتصال للمنشأة',null,'مكتمل');log('عدّلت بيانات اتصال المنشأة في التأمينات');save();return{t:'تعدّلت بيانات الاتصال',h:gsSms(r.no),go:'#g/estp'}}});
A.gsBank=()=>startW({title:'تعديل بيانات الحساب البنكي للمنشأة',svcName:'ملف المنشأة',back:'#g/estp',nav:'g/estp',gk:'gs_estp',crumbs:EC('تعديل الحساب البنكي'),init:{},steps:[
 {t:'الحساب البنكي',f:[{k:'acc',l:'الحساب الجديد',t:'select',o:()=>GS_BANKS.filter(x=>x!==S.gs.bank).map(x=>x+' (تدريبي)'),req:1},{k:'_n',t:'html',html:()=>'<p class="note">في المحاكي ما تكتب رقم حساب: تختار من حسابات وهمية.</p>'}]},
 {t:'المستندات',f:[{k:'doc',l:'تعريف الحساب البنكي للمنشأة (رفع وهمي)',t:'check',req:1}]}],
 sum:d=>dl([['الحساب الحالي',S.gs.bank+' (تدريبي)'],['الحساب الجديد',d.acc]]),submitL:'إكمال الطلب',
 submit:d=>{const acc=String(d.acc).replace(' (تدريبي)',''),r=gsReq('تعديل بيانات الحساب البنكي للمنشأة',null,'قيد المراجعة',3,{k:'bank',acc});S.gs.bankReq='قيد المراجعة';log('قدّمت طلب تعديل الحساب البنكي للمنشأة في التأمينات');save();
  return{t:'انرفع الطلب',h:gsSms(r.no)+'<p class="note">في المحاكي: الطلب ينقبل بعد 3 أيام.</p>',go:'#g/req'}}});
A.gsAdmAdd=()=>startW({title:'إضافة مشرف للمنشأة',svcName:'إدارة المشرفين',back:'#g/estp',nav:'g/estp',gk:'gs_estp',crumbs:EC('إضافة مشرف'),init:{perm:'كل الصلاحيات'},steps:[
 {t:'بيانات المشرف',v:d=>d.uid?'':'اختر المشرف',f:[{k:'uid',l:'المشرف',t:'select',o:()=>gsAdmCands().map(e=>({v:e.id,l:e.name+' ('+e.id+')'})),req:1},{k:'_e',t:'html',html:d=>d.uid?'<p class="okm">✓ الشخص مؤهل يكون مشرف (محاكاة التحقق)</p>':gsAdmCands().length?'':'<p class="note">ما فيه موظف سعودي ثاني تقدر تضيفه.</p>'}]},
 {t:'الصلاحيات',f:[{k:'perm',l:'الصلاحيات',t:'radio',o:['كل الصلاحيات','المشتركين والأجور','الخدمات المالية'],req:1}]}],
 sum:d=>dl([['المشرف',E(d.uid).name],['الصلاحيات',d.perm]]),submitL:'تقديم الطلب',
 submit:d=>{const e=E(d.uid);gsAdmins().push({id:e.id,name:e.name,role:'مشرف المنشأة',st:'نشط',perm:d.perm});const r=gsReq('إدارة مشرفي المنشأة',null,'مكتمل');log('أضفت '+e.name+' مشرف للمنشأة في التأمينات');save();return{t:'انضاف المشرف',h:gsSms(r.no),go:'#g/estp'}}});
A.gsAdmOff=id=>{const a=gsAdmins().find(x=>x.id===id);if(!a)return;modal(`<h3>تعطيل حساب ${esc(a.name)}؟</h3><p>الحساب يتعطل فوراً بعد التأكيد، وتنسحب كل صلاحياته.</p>`,[['تعطيل الحساب',()=>{a.st='معطّل';gsReq('تعطيل حساب مشرف المنشأة',null,'مكتمل');log('عطّلت حساب المشرف '+a.name+' في التأمينات');save();render()},'dng'],['إلغاء',X]])};

// ---- الشهادات: شهادة الزكاة والدخل ----
const _gsCvE=A.gsCertView;A.gsCertView=no=>{const c=S.gs.certs.find(x=>x.no===no);if(!c||c.k!=='zakat')return _gsCvE(no);const act=gsAct();
 modal(`<div class="certd"><small>نموذج تدريبي</small><h3>شهادة الزكاة والدخل</h3>${dl([['رقم الشهادة',c.no],['المنشأة',S.est.name],['رقم المنشأة',S.gs.estNo],['الغرض','تقديمها لهيئة الزكاة والضريبة والجمارك'],['المشتركين النشطين',act.length],['الأجور الخاضعة الشهرية',money(gr2(act.reduce((t,e)=>t+gsW(e),0)))+' ريال'],['تاريخ الإصدار',fmt(c.d)]])}</div>`,[['طباعة',()=>{print();return false}],['إغلاق',X]])};

// ---- المشتركين: تعديل مدة الاشتراك، تعديل بيانات اشتراك بأثر رجعي، إضافة مدة بأثر رجعي ----
GV.subs=()=>gsHead('قائمة المشتركين','المشتركين النشطين وغير النشطين، وتسجيل مشترك واستبعاده.',`<button class="pri" data-a="gsAdd">تسجيل مشترك</button><button data-a="gsPast">إضافة مدة اشتراك بأثر رجعي</button><button data-a="gsExport" data-x="pdf">تصدير PDF</button><button data-a="gsExport" data-x="xls">تصدير إكسل</button>`,'gs_subs')+
 `<div class="tw"><table class="tb"><thead><tr><th>المشترك</th><th>الهوية</th><th>الالتحاق</th><th>الأجر الخاضع</th><th>الحالة</th><th>الإجراءات</th></tr></thead><tbody>${S.emps.filter(e=>e.gs&&!(e.left&&!e.gs.reg)).map(e=>{const pend=S.gs.req.some(r=>r.eid===e.id&&r.st==='قيد المراجعة'),
  L=!e.gs.reg?[['gsAdd',e.id,'تسجيل مشترك']]:e.gs.excl?(pend?[]:[['gsExclEdit',e.id,'تعديل بيانات اشتراك بأثر رجعي']]):[['gsTerm',e.id,'استبعاد'],['gsWage',e.id,'تعديل الأجر']].concat(pend?[]:[['gsJoin',e.id,'تعديل مدة الاشتراك']]);
  return `<tr><td><b>${e.name}</b><small>${e.saudi?'سعودي':'غير سعودي، '+e.nat}${gsEnded(e)?'، عقده منتهي في قوى':''}${pend?'، عليه طلب قيد المراجعة':''}</small></td><td><span dir="ltr">${gsId(e)}</span></td><td>${e.gs.reg?fmt(e.gs.join):'<small>بدأ العمل '+fmt(e.gs.join)+'</small>'}</td><td>${e.gs.reg?money(gsW(e)):'-'}</td><td>${chip(gsSt(e))}${e.gs.excl?'<small>من '+fmt(e.gs.excl.d)+'</small>':''}</td><td>${L.length?menu('gs'+e.id,L):''}</td></tr>`}).join('')}</tbody></table></div>`;
const SC=t=>gsCr('#g/subs','قائمة المشتركين',t);
const dV=(lo,msg)=>v=>{const x=dayOf(v);return isNaN(x)?'تاريخ غير صحيح':x>S.day?'التاريخ ما يكون بعد اليوم':S.day-x>730?'ما يتجاوز 24 شهر قبل تاريخ الطلب':lo!=null&&x<lo()?msg:''};
A.gsJoin=id=>{const e=E(id);if(S.day-e.gs.join>730)return modal('<h3>ما تقدر تعدّل تاريخ الالتحاق</h3><p>تاريخ الالتحاق ما يتعدل بعد مضي 24 شهر.</p>',[['تمام',X]]);
 startW({title:'تعديل مدة اشتراك مشترك نشط',svcName:'خدمات المشتركين',back:'#g/subs',nav:'g/subs',gk:'gs_subs',crumbs:SC('تعديل مدة الاشتراك'),init:{join:iso(e.gs.join),wt:e.gs.wt||'دوام كامل',empNo:e.gs.empNo||''},steps:[
 {t:'بيانات مدة الاشتراك',f:[{k:'_i',t:'html',html:()=>dl([['المشترك',e.name],['تاريخ الالتحاق الحالي',fmt(e.gs.join)]])},{k:'join',l:'تاريخ الالتحاق',t:'date',req:1,v:dV()},{k:'wt',l:'نوع العمل',t:'select',o:['دوام كامل','دوام جزئي','عمل عن بعد'],req:1},{k:'empNo',l:'الرقم الوظيفي',t:'text',dir:'ltr'}]},
 {t:'المستندات',f:[{k:'doc',l:'عقد العمل (رفع وهمي)',t:'check',req:1}]}],
 sum:d=>dl([['المشترك',e.name],['تاريخ الالتحاق',fmt(dayOf(d.join))],['نوع العمل',d.wt]].concat(d.empNo?[['الرقم الوظيفي',d.empNo]]:[])),submitL:'تقديم الطلب',
 submit:d=>{const r=gsReq('تعديل مدة اشتراك مشترك نشط',e.id,'قيد المراجعة',2,{k:'join',eid:e.id,join:dayOf(d.join),wt:d.wt,empNo:d.empNo||''});log('قدّمت طلب تعديل مدة اشتراك '+e.name);save();
  return{t:'انرفع الطلب',h:gsSms(r.no)+'<p class="note">في المحاكي: الطلب ينقبل بعد يومين، والفواتير السابقة ما تتعدل.</p>',go:'#g/req'}}})};
A.gsExclEdit=id=>{const e=E(id);startW({title:'تعديل بيانات اشتراك بأثر رجعي',svcName:'خدمات المشتركين',back:'#g/subs',nav:'g/subs',gk:'gs_subs',crumbs:SC('تعديل بيانات اشتراك بأثر رجعي'),init:{d:iso(e.gs.excl.d),why:e.gs.excl.why&&GEXW.includes(e.gs.excl.why)?e.gs.excl.why:''},steps:[
 {t:'بيانات الاستبعاد',f:[{k:'_i',t:'html',html:()=>dl([['المشترك',e.name],['تاريخ الاستبعاد الحالي',fmt(e.gs.excl.d)],['السبب الحالي',e.gs.excl.why||'—']])},{k:'d',l:'تاريخ الاستبعاد الصحيح',t:'date',req:1,v:dV(()=>e.gs.join,'التاريخ قبل تاريخ الالتحاق')},{k:'why',l:'سبب الاستبعاد الصحيح',t:'select',o:GEXW,req:1}]},
 {t:'المستندات',f:[{k:'d1',l:'عقد العمل أو قرار التعيين أو المباشرة (رفع وهمي)',t:'check',req:1},{k:'d2',l:'مسيرات الأجور أو كشف البنك (رفع وهمي)',t:'check',req:1},{k:'d3',l:'ما يثبت سبب الاستبعاد الصحيح (رفع وهمي)',t:'check',req:1}]}],
 sum:d=>dl([['المشترك',e.name],['تاريخ الاستبعاد',fmt(dayOf(d.d))],['السبب',d.why]]),submitL:'تقديم الطلب',
 submit:d=>{const r=gsReq('تعديل بيانات اشتراك بأثر رجعي',e.id,'قيد المراجعة',5,{k:'exclEdit',eid:e.id,d:dayOf(d.d),why:d.why});log('قدّمت طلب تعديل بيانات اشتراك '+e.name+' بأثر رجعي');save();
  return{t:'انرفع الطلب',h:gsSms(r.no)+'<p class="note">في المحاكي: الطلب ينقبل بعد 5 أيام.</p>',go:'#g/req'}}})};
A.gsPast=()=>startW({title:'إضافة مدة الاشتراك بأثر رجعي',svcName:'خدمات المشتركين',back:'#g/subs',nav:'g/subs',gk:'gs_subs',crumbs:SC('إضافة مدة بأثر رجعي'),init:{cat:'سعودي'},steps:[
 {t:'فئة المشترك',f:[{k:'cat',l:'فئة المشترك',t:'radio',o:[{v:'سعودي',l:'سعودي'},{v:'غير سعودي',l:'غير سعودي',dis:1}],req:1},{k:'eid',l:'المشترك',t:'select',o:()=>S.emps.filter(e=>e.saudi&&e.gs).map(e=>({v:e.id,l:e.name+' ('+e.id+')'})),req:1}]},
 {t:'بيانات مدة الاشتراك',f:[{k:'from',l:'بداية المدة',t:'date',req:1,v:dV()},{k:'to',l:'نهاية المدة',t:'date',req:1,v:(v,d)=>{const x=dayOf(v),f=dayOf(d.from),e=E(d.eid);return isNaN(x)?'تاريخ غير صحيح':!isNaN(f)&&x<f?'النهاية قبل البداية':e&&e.gs.reg&&x>=e.gs.join?'المدة تتداخل مع اشتراكه الحالي':x>S.day?'التاريخ ما يكون بعد اليوم':''}},{k:'wage',l:'الأجر الشهري الخاضع (ريال)',t:'number',req:1,v:v=>+v>0?'':'أدخل الأجر'}]},
 {t:'المستندات',f:[{k:'d1',l:'عقد العمل (رفع وهمي)',t:'check',req:1},{k:'d2',l:'مسير الرواتب (رفع وهمي)',t:'check',req:1},{k:'d3',l:'التأمين الطبي (رفع وهمي)',t:'check',req:1},{k:'d4',l:'سجل الحضور (رفع وهمي)',t:'check',req:1},{k:'d5',l:'مستند نهاية علاقة العمل، إذا ترك العمل (رفع وهمي)',t:'check'}]},
 {t:'الإقرار',f:[{k:'ack',l:'أقر بصحة البيانات والمستندات المرفقة',t:'check',req:1}]}],
 sum:d=>dl([['المشترك',E(d.eid).name],['المدة',fmt(dayOf(d.from))+' إلى '+fmt(dayOf(d.to))],['الأجر الشهري',money(d.wage)+' ريال']]),submitL:'تقديم الطلب',
 submit:d=>{const e=E(d.eid),r=gsReq('إضافة مدة الاشتراك بأثر رجعي',e.id,'قيد المراجعة',23,{k:'past',eid:e.id,from:dayOf(d.from),to:dayOf(d.to),wage:+d.wage});log('قدّمت طلب إضافة مدة اشتراك بأثر رجعي لـ'+e.name);save();
  return{t:'انرفع الطلب',h:gsSms(r.no)+'<p class="note">مدة إنجاز الخدمة 17 يوم عمل (في المحاكي 23 يوم). وفي المحاكي ما تطلع فاتورة للمدة السابقة.</p>',go:'#g/req'}}});

// ---- الخدمات المالية: الإعفاء من غرامات التأخير ----
const gsOpen=()=>S.gs.bills.filter(b=>!b.paid&&!b.inst);
const gsFeesTot=()=>gr2(gsOpen().reduce((t,b)=>t+gsFee(b),0));
const gsWaiveC=()=>[['ما صدر للمنشأة إعفاء سابق',!S.gs.waived],['ما فيه إجراءات معلقة (في المحاكي: طلب قيد المراجعة)',!S.gs.req.some(r=>r.st==='قيد المراجعة')],['كل العاملين في المنشأة مسجلين',!S.emps.some(e=>e.gs&&!e.gs.reg&&!e.left)],['على المنشأة غرامات تأخير',gsFeesTot()>0]];
A.gsWaive=()=>startW({title:'الإعفاء من غرامات التأخير',svcName:'الخدمات المالية',back:'#g/fin',nav:'g/fin',gk:'gs_fin',crumbs:gsCr('#g/fin','الخدمات المالية','الإعفاء من غرامات التأخير'),init:{},steps:[
 {t:'بيانات المنشأة والحساب',v:()=>gsWaiveC().every(r=>r[1])?'':'شروط الخدمة ناقصة',f:[{k:'_i',t:'html',html:()=>dl([['المنشأة',S.est.name],['رقم المنشأة',S.gs.estNo],['الاشتراكات غير المسددة',money(gr2(gsOpen().reduce((t,b)=>t+b.amt,0)))+' ريال'],['غرامات التأخير المطلوب إعفاؤها',money(gsFeesTot())+' ريال']])+condHead('شروط الخدمة',gsWaiveC())}]},
 {t:'الإقرار',f:[{k:'ack',l:'اطلعت على الشروط والأحكام، وأقر بسداد المبلغ خلال 7 أيام عمل من اعتماد الطلب، وإلا ينلغي الإعفاء',t:'check',req:1}]}],
 sum:()=>dl([['المبلغ المطلوب سداده',money(gr2(gsOpen().reduce((t,b)=>t+b.amt,0)))+' ريال'],['الغرامات المعفاة',money(gsFeesTot())+' ريال']]),submitL:'تقديم الطلب',
 submit:()=>{const due=S.day+9,fees=gsFeesTot(),amt=gr2(gsOpen().reduce((t,b)=>t+b.amt,0));gsOpen().forEach(b=>{if(gsFee(b)>0){b.origDue=b.due;b.due=due}});Object.assign(S.gs,{waived:true,waiveDue:due});const r=gsReq('الإعفاء من غرامات التأخير',null,'مقبول');log('التأمينات: انقبل طلب الإعفاء من غرامات التأخير ('+money(fees)+' ريال)');save();
  return{t:'انقبل طلب الإعفاء',h:gsSms(r.no)+dl([['المبلغ المطلوب سداده',money(amt)+' ريال'],['آخر موعد للسداد',fmt(due)]])+'<p class="note">في المحاكي: 7 أيام عمل تنحسب 9 أيام. لو ما سددت قبل الموعد ترجع الغرامات.</p>',go:'#g/fin'}}});
const _advG2=advance;advance=function(n){_advG2(n);const g=S.gs;if(!g||!g.waiveDue||S.day<=g.waiveDue)return;const B=g.bills.filter(b=>b.origDue!=null&&!b.paid&&!b.inst);
 if(B.length){B.forEach(b=>{b.due=b.origDue;delete b.origDue});log('التأمينات: انلغى الإعفاء من غرامات التأخير لأن المبلغ ما انسدد خلال المهلة')}g.waiveDue=null;save()};
const _gvFin=GV.fin;GV.fin=()=>_gvFin().replace('<button data-a="gsInst">طلب تقسيط</button>','<button data-a="gsInst">طلب تقسيط</button><button data-a="gsWaive">الإعفاء من غرامات التأخير</button>');

// ---- self-test ----
const _stG2=selftest2;selftest2=function(o,T){_stG2(o,T);const S0=S,r={},go=f=>{try{f()}catch(e){r.err=(r.err||'')+e.message+'; '}};
 S=mig(seed());S.auth={acct:'gs',uid:'1000000902'};gsEnsureBills(S);['estp','subs','fin','certs'].forEach(k=>T('g2.'+k,GV[k]));r.waiveBtn=GV.fin().includes('gsWaive');
 go(()=>{W=null;A.gsContact();W.data.tel='0138999999';A.wNext();A.wSubmit()});r.contact=S.gs.contact.tel==='0138999999';
 go(()=>{W=null;A.gsBank();W.data.acc=fieldOf('acc').o()[0];A.wNext();W.data.doc=true;A.wNext();A.wSubmit();advance(3)});r.bank=S.gs.bank!=='SA03 •••• 8812'&&!S.gs.bankReq;
 go(()=>{W=null;A.gsAdmAdd();W.data.uid=gsAdmCands()[0].id;A.wNext();A.wNext();A.wSubmit()});r.admAdd=gsAdmins().length===2;
 go(()=>{A.gsAdmOff(gsAdmins()[1].id);MB[0][1]();closeModal()});r.admOff=gsAdmins()[1].st==='معطّل';
 go(()=>{A.gsCert('zakat');closeModal()});r.zakat=S.gs.certs[0]&&S.gs.certs[0].k==='zakat';
 go(()=>{const e=gsAct()[0];e.gs.join=S.day-100;W=null;A.gsJoin(e.id);W.data.join=iso(S.day-130);W.data.wt='عمل عن بعد';A.wNext();W.data.doc=true;A.wNext();A.wSubmit();advance(2);r.join=e.gs.join===S.day-132&&e.gs.wt==='عمل عن بعد'});
 go(()=>{const e=gsAct()[1];e.gs.excl={d:S.day-5,why:'استقالة'};W=null;A.gsExclEdit(e.id);W.data.d=iso(S.day-20);W.data.why='انتهاء العقد';A.wNext();Object.assign(W.data,{d1:true,d2:true,d3:true});A.wNext();A.wSubmit();advance(5);r.exclEdit=e.gs.excl.why==='انتهاء العقد'});
 go(()=>{const e=S.emps.find(x=>x.saudi&&x.gs&&x.gs.reg);e.gs.join=S.day-100;W=null;A.gsPast();W.data.eid=e.id;A.wNext();Object.assign(W.data,{from:iso(S.day-300),to:iso(S.day-120),wage:6000});A.wNext();Object.assign(W.data,{d1:true,d2:true,d3:true,d4:true});A.wNext();W.data.ack=true;A.wNext();A.wSubmit();advance(23);r.past=!!(e.gs.past&&e.gs.past.length)});
 go(()=>{S.emps.forEach(e=>{if(e.gs&&!e.left)e.gs.reg=true});const b=gsOpen()[0];b.due=S.day-40;r.fee0=gsFeesTot()>0;W=null;A.gsWaive();A.wNext();W.data.ack=true;A.wNext();A.wSubmit();r.waived=gsFeesTot()===0&&S.gs.waived;advance(10);r.lapse=gsFeesTot()>0});
 o.g2=r;Object.keys(r).forEach(k=>T('g2.'+k,()=>{if(k==='err'||!r[k])throw new Error(k==='err'?r.err:'failed');return 'ok'.repeat(20)}));S=S0};

// ===== q19.js: مُدد، الجولة الثانية — أقرب لموقع مُدد الرسمي (mudad.com.sa: «عن النظام»، «الباقات»، «الأسئلة الشائعة»، 2026-12-14) =====
// Packages, prices, compliance levels, points rates, certificate conditions and financing features follow those pages.
// Anything the pages don't state is marked «في المحاكي».
const MD_TIERS=[[0,9,460],[10,29,575],[30,59,690],[60,99,805],[100,1000,920]];
const MD_FEAT=[['توفير بيانات المنشأة من نظام التأمينات الاجتماعية',1],['توفير بيانات الموظفين من نظام التأمينات الاجتماعية',1],['تحديث ومراجعة بيانات رواتب الموظفين',1],['إصدار المحافظ الإلكترونية مجانًا',0],['مراجعة الرواتب وإضافة الاستقطاعات والاستحقاقات',0],['الكشف الاستباقي عن مخالفات نظام حماية الأجور',0],['إرسال وتحويل رواتب الموظفين برسوم رمزية بقيمة 3 ريال',0],['رفع ملف حماية الأجور تلقائياً',0]];
const MD_LV=[['الأزرق',3],['الذهبي',4],['الماسي',5]];
const MD_FEE=3,MD_PPR=3;
const MD_ACCS=['مصرف الراجحي •••• 4471','بنك الرياض •••• 2290','مصرف الإنماء •••• 7302','بنك البلاد •••• 5518'];
const MD_FINS=[{id:'A',n:'جهة تمويل تدريبية (أ)',r:7,max:12},{id:'B',n:'جهة تمويل تدريبية (ب)',r:8.5,max:6},{id:'C',n:'جهة تمويل تدريبية (ج)',r:6,max:12,lv:1}];
const MD_PJW=['غياب عن العمل','إجازة بدون أجر','إنهاء العمل','تأخير الأجر لأسباب نظامية','سبب آخر'];
Object.entries({'قيد الدراسة':'n','مقبول':'g','انطبق على مخالفة':'g','ما طلعت مخالفة':'n','بانتظار ملف الشهر':'n','مجدول':'n'}).forEach(([k,v])=>{if(!CH[k])CH[k]=v});

// ---- state ----
function mdEns(s){s=s||S;const m=s&&s.md;if(!m)return;const b=s.acc==='b';
 if(!m.pkg)m.pkg=b?{k:'basic'}:{k:'prem',from:-200,until:165,tier:1};
 if(m.acc==null&&!b)m.acc='مصرف الراجحي •••• 4471 (وهمي)';
 if(m.pts==null){m.pts=b?0:900;m.ptsLog=b?[]:[{d:-30,t:'شراء نقاط (رصيد سابق، تدريبي)',n:900}]}
 ['ptsLog','pre','certs','fin'].forEach(k=>{if(!m[k])m[k]=[]})}
const _q19mig=mig;mig=function(s){s=_q19mig(s)||s;mdEns(s);return s};
const mdN=()=>mdPayable().length;
const mdTier=n=>Math.max(0,MD_TIERS.findIndex(t=>n>=t[0]&&n<=t[1]));
const mdPrem=()=>{mdEns();const g=S.md.pkg;return g.k==='prem'&&S.day<=g.until};
const mdAcc=()=>S.md.acc||null;
const mdFeePts=n=>n*MD_FEE*MD_PPR;
function mdSpend(n,t){S.md.pts-=n;S.md.ptsLog.unshift({d:S.day,t,n:-n})}
const mdAfterHead=(h,x)=>{const i=h.indexOf('<div class="ph">'),j=i<0?-1:h.indexOf('</div></div>',i);return j<0?x+h:h.slice(0,j+12)+x+h.slice(j+12)};
const mdIsOwner=()=>{const u=me();return !!u&&S.md.roles.some(r=>(r.uid===u.id||r.eid===u.id)&&['المالك','مفوض حماية الأجور','مفوض الرواتب'].includes(r.role))};

// ---- نظام إدارة الرواتب: الباقات ----
function mdNeedPrem(nm){if(mdPrem())return false;const g=S.md.pkg;
 modal(`<h3>${nm} في الباقة الممتازة</h3><p>${g.k==='prem'?'اشتراكك في الباقة الممتازة انتهى '+fmt(g.until)+'.':'باقتك الحالية الأساسية، وهي مجانية: تطّلع فيها على بيانات المنشأة والموظفين وتراجع الرواتب بس.'}</p><p class="note">من غير الباقة الممتازة تحوّل الرواتب من بنكك، وترفع ملف حماية الأجور بنفسك من «رفع الملفات».</p>`,[['الباقات والاشتراك',()=>{location.hash='#d/pkg'},'pri'],['إغلاق',X]]);return true}
[['mdPay','تحويل الرواتب'],['mdOther','المدفوعات الأخرى'],['mdWallet','إصدار المحافظ الإلكترونية']].forEach(([k,nm])=>{const f=A[k];A[k]=function(){if(mdNeedPrem(nm))return;return f.apply(this,arguments)}});
const mdSubC=()=>[['سجل تجاري ورقم وطني موحد',!!S.est.cr],['المنشأة مسجلة في وزارة الموارد البشرية (قوى)',S.acc!=='b'||!!S.est.qw],['المنشأة مسجلة في التأمينات الاجتماعية',S.acc!=='b'||!!S.gs.on],['للمنشأة فرع رئيسي',true],['التسجيل من المالك أو المفوض',mdIsOwner()],['عدد الموظفين ما يتجاوز 1000',mdN()<=1000]];
const mdAccOpts=()=>{const a=mdAcc();return (a?[a]:[]).concat(MD_ACCS.filter(x=>!a||!a.includes(x.slice(-4))).map(x=>x+' (تدريبي)'))};
MDV.pkg=()=>{mdEns();const g=S.md.pkg,pr=mdPrem(),n=mdN(),ti=mdTier(n),soon=pr&&g.until-S.day<=30;
 return mdHead('الباقات','باقات نظام إدارة الرواتب حسب عدد موظفي منشأتك.',pr&&!soon?'':`<button class="pri" data-a="mdSub">${pr?'تجديد الاشتراك':'الاشتراك في الباقة الممتازة'}</button>`,'md_pkg')+
 `<div class="tiles">${tile('باقتك',pr?'الممتازة':'الأساسية',pr?'سارية لين '+fmt(g.until):g.k==='prem'?'الممتازة انتهت '+fmt(g.until):'مجانًا بشكل دائم',pr?(soon?'warn':''):'')}${tile('عدد الموظفين',n,'فئة '+MD_TIERS[ti][0]+' إلى '+MD_TIERS[ti][1]+' موظف')}${tile('حساب المنشأة البنكي',mdAcc()?'مربوط':'غير مربوط',mdAcc()||'')}</div>
 <h2 class="sh">الباقة الأساسية: مجانًا بشكل دائم</h2><p class="sub">تطّلع فيها على بيانات منشأتك، وتراجع بيانات موظفينك ورواتبهم.</p>${condList(MD_FEAT.map(f=>[f[0],!!f[1]]))}
 <h2 class="sh">الباقة الممتازة: ${money(MD_TIERS[ti][2])} ريال سنوياً لمنشأتك</h2><p class="sub">فيها كل المزايا اللي فوق، وتستفيد فيها من خدمات النظام بشكل غير محدود مهما كان عدد موظفينك.</p>
 <h2 class="sh">سعر الباقة الممتازة حسب عدد الموظفين</h2>${dl(MD_TIERS.map((t,i)=>[t[0]+' إلى '+t[1]+' موظف'+(i===ti?' (منشأتك)':''),money(t[2])+' ريال لمدة سنة، شامل الضريبة 15%']))}<p class="note">الدفع في الموقع ببطاقة مدى أو فيزا. في المحاكي تدفع بفاتورة وهمية.</p>`};
A.mdSub=()=>{mdEns();const n=mdN(),ti=mdTier(n),pr=MD_TIERS[ti][2],re=S.md.pkg.k==='prem';
 startW({title:re?'تجديد الباقة الممتازة':'الاشتراك في الباقة الممتازة',svcName:'الباقات',back:'#d/pkg',nav:'d/pkg',gk:'md_pkg',crumbs:mdCr('#d/pkg','الباقات',re?'تجديد الاشتراك':'الاشتراك'),init:{acc:mdAcc()||''},steps:[
 {t:'شروط الاشتراك',v:()=>mdSubC().every(c=>c[1])?'':'شروط الاشتراك ناقصة',f:[{k:'_c',t:'html',html:()=>condHead('شروط التسجيل والاشتراك',mdSubC())}]},
 {t:'ربط الحساب البنكي',f:[{k:'acc',l:'حساب المنشأة البنكي',t:'select',o:()=>mdAccOpts(),req:1},{k:'auth',l:'أنا مفوض على الحساب البنكي للمنشأة (محاكاة)',t:'check',req:1},{k:'_n',t:'html',html:()=>'<p class="note">البنوك المرتبطة: الرياض، والعربي الوطني، والإنماء، والراجحي، والأهلي، والبلاد، وSTC Bank، وurpay، وneoleap. في المحاكي تختار من حسابات وهمية وما تكتب رقم حساب.</p>'}]},
 {t:'الباقة',f:[{k:'_p',t:'html',html:()=>dl([['الباقة','الممتازة'],['عدد الموظفين',n+' (فئة '+MD_TIERS[ti][0]+' إلى '+MD_TIERS[ti][1]+')'],['المدة','سنة'],['السعر',money(pr)+' ريال، شامل الضريبة 15%']])}]}],
 sum:d=>dl([['الباقة','الممتازة لمدة سنة'],['السعر',money(pr)+' ريال'],['حساب المنشأة',d.acc]]),submitL:'الدفع',
 submit:d=>{const p=newPay('اشتراك الباقة الممتازة في مُدد',pr,{k:'mdsub',tier:ti,acc:d.acc});p.biller='محاكاة مُدد';log('مُدد: طلعت فاتورة اشتراك الباقة الممتازة');save();
  return{t:'طلعت فاتورة الاشتراك',h:'<p>الباقة تتفعل مباشرة بعد الدفع.</p><p class="note">في الموقع الدفع ببطاقة مدى أو فيزا. في المحاكي فاتورة وهمية.</p>',pay:p.id,go:'#d/pkg'}}})};

// ---- رسوم التحويل ونقاط مُدد ----
const mdFeeBox=n=>{const need=mdFeePts(n),lack=S.md.pts<need;return `<div class="fld"><label>رسوم التحويل</label>${dl([['عدد التحويلات',n+' موظف'],['الرسوم',money(MD_FEE*n)+' ريال (3 ريال لكل موظف)'],['تنخصم من نقاط مُدد',money(need)+' نقطة'],['رصيد النقاط',money(S.md.pts)+' نقطة']])}<p class="note">في المحاكي: رسوم التحويل تنخصم من نقاط مُدد، وكل ريال من الرسوم بـ3 نقاط.</p>${lack?`<p class="erm">الرصيد ما يكفي. <button class="lnk" data-a="mdPtsQuick" data-x="${need}">اشحن النقاط</button></p>`:''}</div>`};
const _q19sw=startW;startW=function(cfg){
 if(cfg&&!cfg._q19&&String(cfg.nav||'').startsWith('d/')&&(cfg.title==='الرواتب الشهرية'||cfg.title==='المدفوعات الأخرى')){cfg._q19=1;mdEns();
  const isPr=cfg.title==='الرواتب الشهرية',cnt=d=>(d.sel||[]).length,L=cfg.steps[cfg.steps.length-1],v0=L.v,s0=cfg.sum,sb=cfg.submit;
  L.f=L.f.map(x=>x.t==='html'&&typeof x.html==='function'?Object.assign({},x,{html:(h=>d=>String(h(d)).replace('مصرف الراجحي •••• 4471 (وهمي)',mdAcc()||'—'))(x.html)}):x).concat([{k:'_fee',t:'html',html:d=>mdFeeBox(cnt(d))}]);
  L.v=d=>(v0&&v0(d))||(S.md.pts<mdFeePts(cnt(d))?'رصيد نقاط مُدد ما يكفي لرسوم التحويل. اشحن النقاط وكمّل':'');
  cfg.sum=d=>s0(d)+dl([['رسوم التحويل',money(MD_FEE*cnt(d))+' ريال، تنخصم '+money(mdFeePts(cnt(d)))+' نقطة']]);
  cfg.submit=d=>{const n=cnt(d),r=sb(d);mdSpend(mdFeePts(n),'رسوم تحويل '+(isPr?'رواتب '+mdLbl(d.key):'المدفوعات الأخرى')+' ('+n+' موظف)');save();return r}}
 return _q19sw.apply(this,arguments)};
A.mdPtsQuick=need=>{mdEns();const r=MD_LV[mdLevel().lv][1],amt=Math.max(50,Math.ceil((+need-S.md.pts)/r/50)*50),n=amt*r;
 modal(`<h3>شحن نقاط مُدد</h3>${dl([['المبلغ',money(amt)+' ريال'],['النقاط',money(n)+' نقطة'],['قيمة النقاط','1 ريال = '+r+' نقاط']])}<p class="note">في المحاكي الفاتورة وهمية وتنسدد مباشرة.</p>`,[['ادفع (محاكاة البنك)',()=>{const p=newPay('شراء نقاط مُدد',amt,{k:'mdpts',n});p.biller='محاكاة مُدد';pay(p.id);toast('انضافت '+money(n)+' نقطة');if(!ST)render()},'pri'],['إلغاء',X]])};
const _q19pay=pay;pay=function(pid){const p=S.pays.find(x=>x.id===pid),was=p&&p.st;_q19pay(pid);if(!p||was==='مدفوع')return;const f=p.eff||{};if(f.k!=='mdpts'&&f.k!=='mdsub')return;mdEns();
 if(f.k==='mdpts'){S.md.pts+=+f.n||0;S.md.ptsLog.unshift({d:S.day,t:'شراء نقاط',n:+f.n||0});log('مُدد: انضاف '+money(f.n)+' نقطة لمحفظة المنشأة')}
 if(f.k==='mdsub'){const g=S.md.pkg,live=g.k==='prem'&&g.until>=S.day;S.md.pkg={k:'prem',from:live?g.from:S.day,until:(live?g.until:S.day)+365,tier:f.tier};if(f.acc)S.md.acc=f.acc;log('مُدد: تفعّلت الباقة الممتازة لين '+fmt(S.md.pkg.until))}
 save()};
MDV.wal=()=>{mdEns();const L=mdLevel(),r=MD_LV[L.lv][1];return mdHead('محفظة المنشأة','نقاط مُدد: رصيد تشحنه مقدماً عشان تنفذ عمليات المنصة بسرعة.','<button class="pri" data-a="mdBuyPts">شراء النقاط</button>','md_wal')+
 `<div class="tiles">${tile('رصيد النقاط',money(S.md.pts),'نقطة',S.md.pts<150?'warn':'')}${tile('قيمة النقاط','1 ريال = '+r+' نقاط','مستوى الالتزام: '+MD_LV[L.lv][0])}</div><h2 class="sh">قيمة النقاط حسب مستوى الالتزام</h2>${dl(MD_LV.map(x=>['المستوى '+x[0],'1 ريال = '+x[1]+' نقاط']))}
 <h2 class="sh">حركة النقاط</h2>${S.md.ptsLog.length?`<div class="tw"><table class="tb"><thead><tr><th>التاريخ</th><th>العملية</th><th>النقاط</th></tr></thead><tbody>${S.md.ptsLog.map(x=>`<tr><td>${fmt(x.d)}</td><td>${esc(x.t)}</td><td dir="ltr">${x.n>0?'+':''}${money(x.n)}</td></tr>`).join('')}</tbody></table></div>`:'<p class="empty">ما فيه حركة.</p>'}`};
A.mdBuyPts=()=>{mdEns();const lv=mdLevel().lv,r=MD_LV[lv][1];startW({title:'شراء النقاط',svcName:'محفظة المنشأة',back:'#d/wal',nav:'d/wal',gk:'md_wal',crumbs:mdCr('#d/wal','محفظة المنشأة','شراء النقاط'),init:{},steps:[
 {t:'عدد النقاط',f:[{k:'pts',l:'عدد النقاط',t:'radio',o:[300,600,1500,3000].map(x=>({v:String(x),l:money(x)+' نقطة ('+money(x/r)+' ريال)'})),req:1},{k:'_n',t:'html',html:()=>'<p class="note">قيمة النقاط حسب مستوى التزامك (المستوى '+MD_LV[lv][0]+'): 1 ريال = '+r+' نقاط.</p>'}]}],
 sum:d=>dl([['النقاط',money(d.pts)+' نقطة'],['المبلغ',money(d.pts/r)+' ريال']]),submitL:'الدفع',
 submit:d=>{const p=newPay('شراء نقاط مُدد',+d.pts/r,{k:'mdpts',n:+d.pts});p.biller='محاكاة مُدد';return{t:'طلعت الفاتورة',h:'<p>النقاط تنضاف للمحفظة مباشرة بعد الدفع.</p><p class="note">في الموقع الدفع بمدى أو بطاقة ائتمانية أو تحويل بنكي. في المحاكي فاتورة وهمية.</p>',pay:p.id,go:'#d/wal'}}})};

// ---- برنامج مزايا الالتزام: الأزرق، الذهبي، الماسي ----
function mdLvMonths(){mdEns();return S.md.hist.map(h=>({k:h.key,p:h.pct})).concat(mdMonths().filter(k=>S.md.wps[k]).map(k=>({k,p:mdPct(k)})))}
function mdLevel(){let lv=0,st=0,grace=null;mdLvMonths().forEach(x=>{if(x.p!=null&&x.p>=80){st++;if(st>=12)lv=2;else if(st>=6&&lv<1)lv=1;return}const ge=mdEnd(x.k)+30;if(S.day<=ge){grace={k:x.k,until:ge};return}lv=Math.max(0,lv-1);st=[0,6,12][lv]});return{lv,st,grace}}
const _q19vh=MDV.home;MDV.home=()=>{const L=mdLevel(),nx=L.lv<2?[6,12][L.lv]-L.st:0;return _q19vh().replace('<div class="tiles">','<div class="tiles">'+tile('مستوى الالتزام','المستوى '+MD_LV[L.lv][0],L.grace?'عالج مخالفات '+mdLbl(L.grace.k)+' لين '+fmt(L.grace.until):L.lv<2?'باقي '+nx+' شهر التزام للمستوى '+MD_LV[L.lv+1][0]:'أعلى مستوى',L.grace?'warn':''))};
const _q19vc=MDV.comp;MDV.comp=()=>{const L=mdLevel();return _q19vc()+`<section class="card"><h3>مستوى الالتزام: ${MD_LV[L.lv][0]}</h3>${dl([['المستوى الأزرق','المستوى الافتراضي، ما عندك سجل التزام متواصل'],['المستوى الذهبي','التزام 6 أشهر متتالية'],['المستوى الماسي','التزام 12 شهر متواصل، وهو أعلى مستوى'],['أشهر الالتزام المتتالية',L.st+' شهر']])}<p class="note">إذا طلعت مخالفة، عندك شهر تحافظ فيه على مستواك، وإذا ما عالجتها ينزل مستواك درجة وحدة. في المحاكي: الشهر الملتزم نسبته 80% أو أكثر.</p></section>`};
const _q19al=mdAlerts;mdAlerts=function(){const L=_q19al();if(!S.md)return L;const g=mdLevel().grace;if(g)L.push(['amber','ملف '+mdLbl(g.k)+' أقل من النسبة المطلوبة: عالجه لين '+fmt(g.until)+' عشان تحافظ على مستوى الالتزام','#d/viol']);
 const p=S.md.pkg;if(p&&p.k==='prem'){const d=p.until-S.day;if(d<0)L.push(['red','اشتراك الباقة الممتازة انتهى '+fmt(p.until),'#d/pkg']);else if(d<=30)L.push(['amber','اشتراك الباقة الممتازة ينتهي '+fmt(p.until),'#d/pkg'])}return L};

// ---- الشهادات: شهادة الالتزام، والتحقق منها ----
function mdAvg(){const L=mdLvMonths().filter(x=>x.p!=null).slice(-12),nw=S.acc==='b';return{avg:L.length?Math.round(L.reduce((a,x)=>a+x.p,0)/L.length*10)/10:null,n:L.length,nw,need:nw?50:70}}
const mdCertC=()=>{const a=mdAvg();return[[a.nw?'منشأة حديثة: معدل التزام 50% أو أكثر خلال الأشهر اللي التحقت فيها بسوق العمل':'معدل التزام 70% أو أكثر خلال 12 شهر السابقة',a.avg!=null&&a.avg>=a.need]]};
const mdCertFind=no=>(S.md.certs||[]).find(x=>x.no===no);
MDV.cert=()=>{mdEns();const a=mdAvg();return mdHead('الشهادات','شهادة الالتزام ببرنامج حماية الأجور.','<button class="pri" data-a="mdCert">إصدار شهادة الالتزام</button><button data-a="mdCertChk">التحقق من شهادة</button>','md_cert')+
 `<div class="tiles">${tile('معدل الالتزام',a.avg==null?'-':a.avg+'%',a.n+' شهر محسوب'+(a.nw?'، منشأة حديثة':''),a.avg!=null&&a.avg<a.need?'bad':'')}${tile('المطلوب للشهادة',a.need+'%',a.nw?'للمنشآت الحديثة':'خلال 12 شهر')}</div>`+condHead('شروط الشهادة',mdCertC())+
 (S.md.certs.length?`<h2 class="sh">الشهادات الصادرة</h2><div class="tw"><table class="tb"><thead><tr><th>رقم الشهادة</th><th>تاريخ الإصدار</th><th>معدل الالتزام</th><th>الإجراءات</th></tr></thead><tbody>${S.md.certs.map(c=>`<tr><td dir="ltr">${c.no}</td><td>${fmt(c.d)}</td><td>${c.avg}%</td><td><button class="lnk" data-a="mdCertView" data-x="${c.no}">عرض</button></td></tr>`).join('')}</tbody></table></div>`:'<p class="empty">ما أصدرت شهادات.</p>')};
A.mdCert=()=>{mdEns();if(!mdCertC().every(c=>c[1]))return modal('<h3>ما تقدر تصدر الشهادة</h3>'+condList(mdCertC()),[['تمام',X]]);const c={no:'WPS-'+(26000+(++S.md.seq)),d:S.day,avg:mdAvg().avg};S.md.certs.unshift(c);log('مُدد: صدرت شهادة الالتزام '+c.no);save();if(!ST)render();A.mdCertView(c.no)};
A.mdCertView=no=>{const c=mdCertFind(no);if(!c)return;modal(`<div class="certd"><small>نموذج تدريبي</small><h3>شهادة الالتزام ببرنامج حماية الأجور</h3>${dl([['رقم الشهادة',c.no],['المنشأة',S.est.name],['الرقم الموحد',S.est.no],['معدل الالتزام',c.avg+'%'],['تاريخ الإصدار',fmt(c.d)]])}<p class="note">أي أحد يقدر يتحقق من الشهادة برقمها من «التحقق من شهادة الالتزام».</p></div>`,[['طباعة',()=>{print();return false}],['إغلاق',X]])};
A.mdCertChk=()=>modal(`<h3>التحقق من شهادة الالتزام</h3><div class="fld"><label for="mdck">رقم الشهادة</label><input id="mdck" dir="ltr" placeholder="WPS-26001"></div><div id="mdckr"></div>`,[['تحقق',()=>{const v=(($('#mdck')||{}).value||'').trim().toUpperCase(),c=mdCertFind(v),o=$('#mdckr');if(o)o.innerHTML=c?`<p class="okm">الشهادة صحيحة: ${esc(S.est.name)}، صادرة ${fmt(c.d)}، ومعدل الالتزام ${c.avg}%.</p>`:'<p class="erm">ما فيه شهادة بهالرقم.</p>';return false},'pri'],['إغلاق',X]]);

// ---- التبرير الاستباقي (للأشهر الجاية) ----
const mdNextKeys=()=>{const t=mdM(S.day),o=[];for(let i=1;i<=3;i++){let y=t.y,m=t.m+i;while(m>11){m-=12;y++}o.push(mdKey(y,m))}return o};
A.mdPreJ=()=>{mdEns();startW({title:'التبرير الاستباقي',svcName:'المخالفات',back:'#d/viol',nav:'d/viol',gk:'md_viol',crumbs:mdCr('#d/viol','المخالفات','تبرير استباقي'),init:{},steps:[
 {t:'بيانات التبرير',f:[{k:'key',l:'الشهر',t:'select',o:()=>mdNextKeys().map(k=>({v:k,l:mdLbl(k)})),req:1},{k:'eid',l:'الموظف',t:'select',o:()=>mdPayable().filter(e=>e.gosi).map(e=>({v:e.id,l:e.name})),req:1},{k:'why',l:'سبب التبرير',t:'radio',o:MD_PJW,req:1},{k:'_n',t:'html',html:()=>'<p class="note">التبرير الاستباقي للأشهر الجاية بس، وما ينقدم لشهر حالي أو سابق.</p>'}]}],
 sum:d=>dl([['الشهر',mdLbl(d.key)],['الموظف',E(d.eid).name],['السبب',d.why]]),submitL:'تقديم التبرير',
 submit:d=>{S.md.pre.push({id:'PJ'+(++S.md.seq),key:d.key,eid:d.eid,why:d.why,d:S.day});log('مُدد: قدّمت تبرير استباقي لـ'+E(d.eid).name+' عن '+mdLbl(d.key));save();
  return{t:'انحفظ التبرير الاستباقي',h:'<p>إذا طلعت مخالفة لهالموظف في ملف '+mdLbl(d.key)+'، ينطبق عليها التبرير تلقائياً.</p>',go:'#d/viol'}}})};
const _q19prc=mdProcess;mdProcess=function(k,paid,src,pj){mdEns();const P={},X2=S.md.pre.filter(x=>x.key===k&&!x.st);X2.forEach(x=>{P[x.eid]=x.why});const r=_q19prc(k,paid,src,Object.assign(P,pj||{}));
 X2.forEach(x=>{x.st=S.md.viol.some(v=>v.key===k&&v.eid===x.eid&&v.just&&v.just.pre)?'انطبق على مخالفة':'ما طلعت مخالفة'});return r};
const _q19vv=MDV.viol;MDV.viol=()=>{mdEns();const P=S.md.pre;return _q19vv()+`<section class="card"><h3>التبرير الاستباقي</h3><p>برّر التغييرات اللي بتأثر على ملف حماية الأجور قبل ما تتسجل مخالفة، للأشهر الجاية بس.</p><button class="pri" data-a="mdPreJ">تقديم تبرير استباقي</button>${P.length?`<div class="tw"><table class="tb"><thead><tr><th>الشهر</th><th>الموظف</th><th>السبب</th><th>الحالة</th></tr></thead><tbody>${P.map(x=>`<tr><td>${mdLbl(x.key)}</td><td>${E(x.eid)?E(x.eid).name:x.eid}</td><td>${x.why}</td><td>${chip(x.st||'بانتظار ملف الشهر')}</td></tr>`).join('')}</tbody></table></div>`:''}</section>`};

// ---- تمويل الرواتب ----
const mdFinPr=()=>S.md.prs.filter(p=>p.st==='مجدول'&&!p.fin);
const mdFinC=()=>{const k=mdLvMonths().filter(x=>x.p!=null).slice(-1)[0];return[['مشترك في الباقة الممتازة',mdPrem()],['عندك مسير رواتب مجدول ما تحوّل',mdFinPr().length>0],['آخر نسبة التزام 80% أو أكثر (في المحاكي)',!!k&&k.p>=80]]};
const mdFinQ=d=>{const p=S.md.prs.find(x=>x.id===d.pr),f=MD_FINS.find(x=>x.id===d.off);if(!p||!f||!d.mo)return null;const amt=d.typ==='جزئي'?+d.amt||0:p.total,pr=Math.round(amt*f.r/100*(+d.mo)/12*100)/100;return{amt,pr,inst:Math.round((amt+pr)/(+d.mo)*100)/100}};
const mdFinPaid=f=>f.ok!=null?Math.min(f.mo,Math.floor((S.day-f.ok)/30)):0;
MDV.fin=()=>{mdEns();return mdHead('تمويل الرواتب','تمويل جزئي أو كامل لرواتب الموظفين من جهات تمويلية، مربوط بمسير الرواتب.','<button class="pri" data-a="mdFin">طلب تمويل</button>','md_fin')+
 `<section class="card"><h3>مميزات الخدمة</h3><ul>${['خطط سداد مرنة','عروض من جهات تمويلية متعددة من منصة وحدة','تمويل جزئي أو كامل لدفع الرواتب','سرعة في دراسة الطلب','تقدر تقدم أكثر من طلب','متوافقة مع برنامج حماية الأجور ومع أحكام الشريعة الإسلامية'].map(x=>'<li>'+x+'</li>').join('')}</ul><p class="note">قرار التمويل مبني على بيانات التزام المنشأة في برنامج حماية الأجور. الجهات والنسب في المحاكي تدريبية.</p></section>`+
 (S.md.fin.length?`<h2 class="sh">طلبات التمويل</h2><div class="tw"><table class="tb"><thead><tr><th>الطلب</th><th>المسير</th><th>المبلغ</th><th>الجهة</th><th>القسط الشهري</th><th>الحالة</th><th>المسدد</th></tr></thead><tbody>${S.md.fin.map(f=>`<tr><td dir="ltr">${f.id}</td><td>${mdLbl(f.key)}</td><td>${money(f.amt)}</td><td>${(MD_FINS.find(x=>x.id===f.off)||{}).n}</td><td>${money(f.inst)} × ${f.mo}</td><td>${chip(f.st)}</td><td>${mdFinPaid(f)} من ${f.mo}</td></tr>`).join('')}</tbody></table></div>`:'<p class="empty">ما فيه طلبات تمويل.</p>')};
A.mdFin=()=>{if(mdNeedPrem('تمويل الرواتب'))return;startW({title:'طلب تمويل الرواتب',svcName:'تمويل الرواتب',back:'#d/fin',nav:'d/fin',gk:'md_fin',crumbs:mdCr('#d/fin','تمويل الرواتب','طلب تمويل'),init:{typ:'كلي'},steps:[
 {t:'الشروط والمسير',v:()=>mdFinC().every(c=>c[1])?'':'شروط الخدمة ناقصة',f:[{k:'_c',t:'html',html:()=>condHead('شروط الخدمة',mdFinC())},{k:'pr',l:'مسير الرواتب',t:'select',o:()=>mdFinPr().map(p=>({v:p.id,l:mdLbl(p.key)+'، '+money(p.total)+' ريال، يتحول '+fmt(p.date)})),req:1},{k:'typ',l:'نوع التمويل',t:'radio',o:['كلي','جزئي'],req:1},
  {k:'amt',l:'مبلغ التمويل (ريال)',t:'number',show:d=>d.typ==='جزئي',req:1,v:(v,d)=>{const p=S.md.prs.find(x=>x.id===d.pr);return !(+v>0)?'أدخل المبلغ':p&&+v>=p.total?'التمويل الجزئي أقل من إجمالي المسير':''}}]},
 {t:'العروض',f:[{k:'off',l:'العرض',t:'radio',o:()=>MD_FINS.map(f=>({v:f.id,l:f.n+': هامش ربح '+f.r+'% سنوياً (تدريبي)، سداد لين '+f.max+' شهر'+(f.lv?'، للمستوى الذهبي وأعلى':''),dis:f.lv&&mdLevel().lv<f.lv?1:0})),req:1}]},
 {t:'خطة السداد',f:[{k:'mo',l:'مدة السداد',t:'radio',o:d=>[3,6,12].filter(m=>{const f=MD_FINS.find(x=>x.id===d.off);return !f||m<=f.max}).map(m=>({v:String(m),l:m+' أشهر'})),req:1},{k:'_x',t:'html',html:d=>{const q=mdFinQ(d);return q?dl([['مبلغ التمويل',money(q.amt)+' ريال'],['الربح',money(q.pr)+' ريال (تدريبي)'],['القسط الشهري',money(q.inst)+' ريال']]):''}}]},
 {t:'الإقرار',f:[{k:'ack',l:'أوافق على مشاركة بيانات التزام المنشأة في برنامج حماية الأجور مع جهة التمويل',t:'check',req:1}]}],
 sum:d=>{const q=mdFinQ(d)||{amt:0,inst:0},p=S.md.prs.find(x=>x.id===d.pr);return dl([['المسير',p?mdLbl(p.key):'—'],['الجهة',(MD_FINS.find(x=>x.id===d.off)||{}).n],['مبلغ التمويل',money(q.amt)+' ريال'],['مدة السداد',d.mo+' أشهر'],['القسط الشهري',money(q.inst)+' ريال']])},submitL:'تقديم الطلب',
 submit:d=>{const q=mdFinQ(d),p=S.md.prs.find(x=>x.id===d.pr),f={id:'FN'+(++S.md.seq),pr:d.pr,key:p.key,off:d.off,amt:q.amt,mo:+d.mo,inst:q.inst,st:'قيد الدراسة',d:S.day,due:S.day+2};S.md.fin.unshift(f);p.fin=f.id;log('مُدد: قدّمت طلب تمويل رواتب '+mdLbl(f.key)+' ('+money(q.amt)+' ريال)');save();
  return{t:'انرفع طلب التمويل',h:dl([['رقم الطلب',f.id],['الحالة',f.st]])+'<p class="note">في المحاكي: دراسة الطلب تاخذ يومين، والجهات والنسب تدريبية.</p>',go:'#d/fin'}}})};
const _q19adv=advance;advance=function(n){_q19adv(n);if(!S.md||!S.md.fin)return;let ch=0;S.md.fin.forEach(f=>{if(f.st==='قيد الدراسة'&&S.day>=f.due){f.st='مقبول';f.ok=S.day;ch=1;log('مُدد: انقبل طلب تمويل رواتب '+mdLbl(f.key)+'، وانضاف '+money(f.amt)+' ريال لحساب المنشأة (محاكاة)')}});if(ch)save()};

// ---- الموظفين، والرواتب للباقة الأساسية ----
const _q19ve=MDV.emps;MDV.emps=()=>{mdEns();return _q19ve().replace(/<section class="card"><h3>الباقة<\/h3>[\s\S]*?<\/section>/,`<section class="card"><h3>الباقة</h3><p>${mdPrem()?'الباقة الممتازة مفعّلة لين '+fmt(S.md.pkg.until)+'.':'الباقة الأساسية مفعّلة، وهي مجانية: تطّلع فيها على البيانات وتراجع الرواتب بس.'} <a href="#d/pkg">الباقات</a></p></section>`).replace('<button data-a="mdExport" data-x="pdf">','<button data-a="mdEBank">تعديل الحساب البنكي لموظف</button><button data-a="mdExport" data-x="pdf">')};
A.mdEBank=()=>startW({title:'تعديل الحساب البنكي للموظف',svcName:'الموظفين',back:'#d/emps',nav:'d/emps',gk:'md_emps',crumbs:mdCr('#d/emps','الموظفين','تعديل الحساب البنكي'),init:{},steps:[
 {t:'الموظف والحساب',f:[{k:'eid',l:'الموظف',t:'select',o:()=>mdPayable().map(e=>({v:e.id,l:e.name+'، '+(mdPm(e)||'بدون حساب')})),req:1},{k:'bank',l:'البنك',t:'select',o:()=>MD_BANKS,req:1},{k:'_n',t:'html',html:()=>'<p class="note">في المحاكي ما تكتب رقم الآيبان: يطلع رقم حساب وهمي.</p>'}]}],
 sum:d=>dl([['الموظف',E(d.eid).name],['الحساب الحالي',mdPm(E(d.eid))||'—'],['البنك الجديد',d.bank]]),submitL:'حفظ',
 submit:d=>{const e=E(d.eid);e.md.bank=d.bank;e.md.last4=String(1000+((+e.id.slice(-4))*7919+S.day*31+7)%9000);log('مُدد: تعدّل الحساب البنكي لـ'+e.name);save();return{t:'تعدّل الحساب البنكي',h:dl([['طريقة الصرف',mdPm(e)]]),go:'#d/emps'}}});
const mdBasicNote='<p class="erm">باقتك الأساسية: تراجع فيها الرواتب بس. تحويل الرواتب والمدفوعات الأخرى في الباقة الممتازة. <a href="#d/pkg">الباقات</a></p>';
const _q19vp=MDV.pay;MDV.pay=()=>{const h=_q19vp();return mdPrem()?h:mdAfterHead(h,mdBasicNote)};
const _q19vo=MDV.other;MDV.other=()=>{const h=_q19vo();return mdPrem()?h:mdAfterHead(h,mdBasicNote)};

// ---- القائمة، والخدمات، والشرح ----
MNAV2.splice(MNAV2.findIndex(x=>x[0]==='d/comp')+1,0,['d/cert','الشهادات','cert']);
MNAV2.splice(MNAV2.findIndex(x=>x[0]==='d/other')+1,0,['d/wal','محفظة المنشأة','wallet'],['d/fin','تمويل الرواتب','card']);
MNAV2.push(['d/pkg','الباقات','grid']);
MDS.push(['d/cert','الشهادات','شهادة الالتزام بحماية الأجور','cert'],['d/wal','محفظة المنشأة','نقاط مُدد ورصيدها','wallet'],['d/fin','تمويل الرواتب','تمويل جزئي أو كامل للمسير','card'],['d/pkg','الباقات','الأساسية والممتازة','grid']);
Object.assign(FACTS,{
 md_pkg:['الباقات من صفحة «الباقات» في موقع مُدد ومن أسئلته الشائعة.','فتح الحساب مجاني. الباقة الأساسية مجانية بشكل دائم: تطّلع فيها على بيانات المنشأة والموظفين من التأمينات، وتراجع بيانات الرواتب.','الباقة الممتازة سنوية، وفيها المحافظ الإلكترونية، ومراجعة الرواتب مع الاستحقاقات والاستقطاعات، والكشف الاستباقي، وتحويل الرواتب برسوم رمزية 3 ريال، والرفع التلقائي لملف حماية الأجور.','سعر الممتازة شامل الضريبة 15%: 460 ريال (0 إلى 9 موظفين)، و575 (10 إلى 29)، و690 (30 إلى 59)، و805 (60 إلى 99)، و920 (100 إلى 1000).','شروط التسجيل: سجل تجاري ورقم وطني موحد، والتسجيل في وزارة الموارد البشرية والتأمينات، وفرع رئيسي، والتسجيل من المالك أو المفوض، وعدد الموظفين ما يتجاوز 1000.','رسوم الاشتراك تندفع ببطاقة مدى أو فيزا، وما تحتاج اتفاقية مع البنك.'],
 md_wal:['نقاط مُدد رصيد تشحنه مقدماً عشان تنفذ عمليات المنصة بسرعة.','تشتري النقاط من محفظة المنشأة، وتنضاف للرصيد مباشرة بعد الدفع.','الدفع بمدى أو بطاقة ائتمانية أو تحويل بنكي.','قيمة النقاط حسب مستوى الالتزام: الماسي 1 ريال = 5 نقاط، والذهبي 4 نقاط، والأزرق 3 نقاط.'],
 md_cert:['تصدر الشهادة من بوابة الالتزام في مُدد، من أيقونة «الشهادات».','الشرط: معدل التزام 70% أو أكثر خلال 12 شهر السابقة.','المنشأة الحديثة: معدل التزام 50% أو أكثر خلال الأشهر اللي التحقت فيها بسوق العمل.','وفي موقع مُدد صفحة «التحقق من شهادة الالتزام».'],
 md_fin:['تمويل جزئي أو كامل لرواتب الموظفين، عن طريق جهات تمويلية مربوطة بمسيرات الرواتب في مُدد.','قرار التمويل مبني على بيانات التزام المنشأة في برنامج حماية الأجور.','المميزات: سرعة في دراسة الطلب، وجهات تمويلية متعددة، وخطط سداد مرنة، وتقدر تقدم أكثر من طلب.','الخدمة متوافقة مع برنامج حماية الأجور ومع أحكام الشريعة الإسلامية.']});
FACTS.md_comp=(FACTS.md_comp||[]).concat(['برنامج مزايا الالتزام يصنف المنشآت ثلاث مستويات: الأزرق (الافتراضي)، والذهبي (التزام 6 أشهر متتالية)، والماسي (التزام 12 شهر متواصل).','إذا طلعت مخالفة عندك شهر تحافظ فيه على المستوى، وإذا ما عالجتها ينزل مستواك درجة وحدة بس.','المنشأة الملتزمة واللي في النطاق الأخضر 13 أسبوع متواصلة تستفيد من الاحتساب الفوري في نطاقات عند أول تحديث.','عقد العمل الموثق سند تنفيذي: إذا ما انصرف الأجر كامل يقدر العامل ينفذ بعد 30 يوم من استحقاقه، وإذا انصرف جزء منه بعد 90 يوم.']);
FACTS.md_viol=(FACTS.md_viol||[]).concat(['التبرير الاستباقي للأشهر الجاية بس، وما ينقدم لشهر حالي أو سابق.','يستخدم للتغييرات اللي تأثر على ملف حماية الأجور، مثل غياب موظف، أو إجازة بدون أجر، أو انتهاء علاقة العمل، أو تأخير الأجر لأسباب نظامية.']);
FACTS.md_emps=(FACTS.md_emps||[]).concat(['تقدر تعدّل الحساب البنكي للموظف من بياناته في النظام.']);
FACTS.md_pay=(FACTS.md_pay||[]).concat(['تحويل الرواتب والمحافظ الإلكترونية والكشف الاستباقي في الباقة الممتازة بس، ورسوم التحويل رمزية: 3 ريال.']);
Object.assign(GUIDE,{md_wal:[{t:'شراء النقاط',s:['ادخل على محفظة المنشأة في مُدد','اختر «شراء النقاط» وحدد عدد النقاط','ادفع بوسيلة من وسائل الدفع المعتمدة','بعد الدفع تنضاف النقاط مباشرة لرصيد المحفظة']}],md_cert:[{t:'إصدار شهادة الالتزام',s:['سجّل الدخول في بوابة الالتزام في مُدد','اضغط أيقونة «الشهادات»','استخرج الشهادة إذا تحققت الشروط']}]});
TASKS.push({t:'اشحن نقاط مُدد من محفظة المنشأة',h:'محفظة المنشأة ← شراء النقاط. في المحاكي رسوم تحويل الرواتب (3 ريال لكل موظف) تنخصم من النقاط، وقيمة النقاط تزيد مع مستوى الالتزام.',go:'#d/wal',ok:()=>!!(S.md&&S.md.ptsLog&&S.md.ptsLog.some(x=>x.t==='شراء نقاط'))},
 {t:'أصدر شهادة الالتزام بحماية الأجور',h:'الشهادات ← إصدار شهادة الالتزام، وبعدها جرّب «التحقق من شهادة» برقمها.',go:'#d/cert',ok:()=>!!(S.md&&S.md.certs&&S.md.certs.length)},
 {t:'قدّم تبرير استباقي لإجازة بدون أجر الشهر الجاي',h:'المخالفات ← تقديم تبرير استباقي. ينقدم للأشهر الجاية بس.',go:'#d/viol',ok:()=>!!(S.md&&S.md.pre&&S.md.pre.length)},
 {t:'اطلب تمويل جزئي لمسير رواتب مجدول',h:'سوّ مسير رواتب بتاريخ تحويل قادم، وبعدها تمويل الرواتب ← طلب تمويل.',go:'#d/fin',ok:()=>!!(S.md&&S.md.fin&&S.md.fin.length)});

// ---- self-test ----
const _q19st=selftest2;selftest2=function(o,T){_q19st(o,T);const S0=S,r={},go=f=>{try{f()}catch(e){r.err=(r.err||'')+e.message+'; '}};
 S=mig(seed());S.auth={acct:'md',uid:'1000000902'};['pkg','wal','cert','fin','viol','home','comp','emps','pay','other'].forEach(k=>T('md2.'+k,MDV[k]));
 r.tiers=mdTier(5)===0&&mdTier(16)===1&&mdTier(150)===4&&mdPrem()&&S.md.pts===900;
 go(()=>{const L=mdLevel();r.lvBlue=L.lv===0&&L.st===5});
 go(()=>{const l=E('2000000111');l.gs.reg=true;l.gs.join=-22;if(typeof lnSync==='function')lnSync(S);W=null;A.mdUp();W.data.file='ok';A.wNext();A.wSubmit();const v=S.md.viol.find(x=>x.eid==='2000000111');W=null;A.mdJust(v.id);W.data.why='موظف جديد';A.wNext();A.wSubmit();r.lvGold=mdPct('2026-11')>=80&&mdLevel().lv===1});
 go(()=>{W=null;A.mdPay();W.data.key='2026-12';A.wNext();A.wNext();A.wNext();mdFlags(W.data).forEach(f=>W.data['pj_'+f.e.id]='إجازة بدون أجر');A.wNext();A.wNext();A.wSubmit();r.fee=S.md.pts===900-mdFeePts(S.md.prs[0].rows.length)});
 go(()=>{S.md.pts=0;W=null;A.mdOther();W.data.typ='مكافأة الأداء الوظيفي';A.wNext();Object.assign(W.data,{sel:['2000000101','1000000201'],amt:'1000'});A.wNext();A.wNext();r.feeBlock=!!W.gerr;const rr=MD_LV[mdLevel().lv][1];A.mdPtsQuick(mdFeePts(2));MB[0][1]();closeModal();A.wNext();A.wSubmit();r.other=S.md.other.length===1&&S.md.pts===50*rr-18});
 go(()=>{const p0=S.md.pts;W=null;A.mdBuyPts();W.data.pts='300';A.wNext();A.wSubmit();pay(W.result.pay);r.buy=S.md.pts===p0+300&&S.md.ptsLog[0].t==='شراء نقاط'});
 go(()=>{W=null;A.mdEBank();Object.assign(W.data,{eid:'2000000107',bank:'البلاد'});A.wNext();A.wSubmit();r.ebank=E('2000000107').md.bank==='البلاد'});
 go(()=>{A.mdCert();closeModal();const c=S.md.certs[0];r.cert=!!c&&!!mdCertFind(c.no)&&!mdCertFind('WPS-0')});
 go(()=>{const K=mdNextKeys()[0],e=mdExp(K)[0];W=null;A.mdPreJ();Object.assign(W.data,{key:K,eid:e.id,why:'إجازة بدون أجر'});A.wNext();A.wSubmit();mdProcess(K,{},'test');r.pre=S.md.pre[0].st==='انطبق على مخالفة'&&S.md.viol.some(v=>v.key===K&&v.eid===e.id&&mdRes(v));delete S.md.wps[K];S.md.viol=S.md.viol.filter(v=>v.key!==K)});
 go(()=>{S.md.pkg={k:'basic'};W=null;A.mdPay();r.gate=!W&&!mdPrem();closeModal();T('md2.payBasic',MDV.pay);r.basicNote=MDV.pay().includes('باقتك الأساسية');
  W=null;A.mdSub();A.wNext();W.data.acc=fieldOf('acc').o()[0];W.data.auth=true;A.wNext();A.wNext();A.wSubmit();pay(W.result.pay);r.sub=mdPrem()&&S.md.pkg.until===S.day+365});
 go(()=>{W=null;A.mdPay();W.data.key='2026-11';A.wNext();A.wNext();A.wNext();mdFlags(W.data).forEach(f=>W.data['pj_'+f.e.id]='إجازة بدون أجر');A.wNext();W.data.date=iso(S.day+5);A.wNext();A.wSubmit();r.sched=S.md.prs[0].st==='مجدول';
  W=null;A.mdFin();W.data.pr=fieldOf('pr').o()[0].v;W.data.typ='جزئي';W.data.amt='5000';A.wNext();W.data.off='A';A.wNext();W.data.mo='6';A.wNext();W.data.ack=true;A.wNext();A.wSubmit();advance(2);const f=S.md.fin[0];r.fin=!!f&&f.st==='مقبول'&&f.amt===5000&&f.inst>0;T('md2.fin2',MDV.fin)});
 go(()=>{r.alerts=Array.isArray(mdAlerts())&&MNAV2.some(x=>x[0]==='d/pkg')});
 ['wal','cert','viol','home','comp','emps'].forEach(k=>T('md2.'+k+'2',MDV[k]));
 o.md2=r;Object.keys(r).forEach(k=>T('md2.'+k,()=>{if(k==='err'||!r[k])throw new Error(k==='err'?r.err:'failed');return 'ok'.repeat(20)}));W=null;S=S0};

// ===== q20.js: الغرفة التجارية، الجولة الثانية — أقرب لموقع غرفة الشرقية الرسمي (chamber.org.sa: «خدمات الأعمال»، «نماذج إدارة المشتركين»، «برنامج تقدير»، 2026-12-14) =====
// Steps, conditions and fees follow those pages. Review times the pages don't give are marked «في المحاكي».
const CC_REX=100,CC_REXU=35,CC_REXI=35,CC_REXC=20,CC_CMP=500,CC_CMPU=35,CC_DRAW={'أيام الأسبوع':600,'إجازة رسمية':1000};
const CC_CTRY=['الإمارات','الكويت','البحرين','قطر','عُمان','الأردن','مصر','العراق','الهند','باكستان','الصين','تركيا','ألمانيا','الولايات المتحدة'];
const CC_CUR=['ريال سعودي','دولار أمريكي','يورو','درهم إماراتي'],CC_UNIT=['كرتون','قطعة','طن','كيلوجرام','لتر'],CC_CMPW=['تعبئة قسيمة','عبر المتجر الإلكتروني','عبر تطبيق المنشأة','بشرط الشراء'];
const CC_TERMS=['المراجعة خلال 7 أيام من التقديم، وإذا انرفض الطلب تنبلغ المنشأة بالأسباب خلال 10 أيام.','ما يحق للمنشأة أكثر من مسابقتين في السنة.','مدة المسابقة ما تتجاوز 60 يوم من بدايتها لنهايتها.','إعلان النتائج وتوزيع الجوائز خلال 30 يوم من نهاية المسابقة.','تقديم الطلب والإعلان عن المسابقة قبل بدايتها بـ30 يوم على الأقل.','الطلب فيه موضوع المسابقة وغرضها ونطاقها المكاني، وتاريخ البداية والنهاية وإعلان النتائج، وطريقة الاشتراك، والجوائز المثبتة ملكيتها، وعدد القسائم ونموذج منها.','التصريح فيه اسم المرخص له، وتاريخ بداية المسابقة ونهايتها، ونطاقها المكاني.','ما يجوز اشتراط الشراء للمشاركة، ولا وضع القسيمة داخل السلعة.','ما يزيد سعر السلعة السائد خلال المسابقة.','إذا فاز متسابق بأكثر من جائزة تنحسب له الأولى بس، ويتعاد السحب على الباقي.','ما يشترك المرخص له ولا أقاربه من الدرجة الأولى ولا موظفينه.','ما يكون في المسابقة شي يخالف الشريعة الإسلامية أو الأعراف في المملكة.','لجنة فرز برئاسة مندوب من الوزارة أو الغرفة تسوي محضر بأسماء الفائزين وجوائزهم وعناوينهم.','تسليم الجوائز للفائزين خلال 7 أيام من إعلان النتائج.','الفائز عنده 7 أيام يستلم جائزته، وإذا ما قدرتوا توصلون له تثبتون محاولات التواصل ويتعاد السحب.'];
Object.entries({'مصرّحة':'g','قائمة':'g','انتهت، بانتظار السحب':'n','تم السحب':'g','صادرة':'g','جاهز للاستلام':'n','بانتظار الموافقة':'n','مقبول':'g','مرفوض':'r','قيد المراجعة':'n'}).forEach(([k,v])=>{if(!CH[k])CH[k]=v});

// ---- state ----
function ccEns(s){s=s||S;const c=s&&s.cc;if(!c)return;const b=s.acc==='b';['rex','comp','ltr'].forEach(k=>{if(!c[k])c[k]=[]});
 if(!c.tq)c.tq=b?[]:(s.emps||[]).filter(e=>!e.left).slice(1,3).map((e,i)=>({id:'TQ'+'AB'[i],eid:e.id,d:-2-i,st:'بانتظار الموافقة'}));
 if(!c.contact)c.contact=b?{tel:'0138000000',mail:'info@new-company.example'}:{tel:'0555000902',mail:'eservices@est-a-training.example'};
 if(c.esd===undefined)c.esd=null}
const _q20mig=mig;mig=function(s){s=_q20mig(s)||s;ccEns(s);return s};
const ccNeedSub=w=>{if(ccSubOk())return false;modal(`<h3>اشتراكك في الغرفة منتهي</h3><p>${w} لمشتركي الغرفة، فجدّد الاشتراك أول.</p>`,[['روح للاشتراك',()=>{location.hash='#c/sub'}],['إغلاق',X]]);return true};
const ccWm=(t,rows,note)=>`<div class="certd"><small>نموذج تدريبي</small><h3>${t}</h3>${dl(rows)}${note?`<p class="note">${note}</p>`:''}</div>`;

// ---- خدمات الأعمال ----
const ccCmpSt=c=>c.draw?'تم السحب':c.st!=='مصرّحة'?c.st:S.day>c.end?'انتهت، بانتظار السحب':S.day>=c.start?'قائمة':'مصرّحة';
const ccCmpN=y=>S.cc.comp.filter(c=>c.st!=='مرفوض'&&mdM(c.start).y===y).length;
const ccRexFee=d=>CC_REX+CC_REXU+CC_REXI+CC_REXC*Math.max(0,((d&&d.mfg)||[]).length-1);
const ccTop=()=>S.cc.sigs.filter(s=>s.role==='صاحب الصلاحية'&&s.st==='معتمد').map(s=>s.uid);
CCX.biz=()=>{ccEns();const C=S.cc,tb=(h,rows)=>`<div class="tw"><table class="tb"><thead><tr>${h.map(x=>'<th>'+x+'</th>').join('')}</tr></thead><tbody>${rows.join('')}</tbody></table></div>`;
 return ccHead('خدمات الأعمال','إقامة المسابقات التجارية، وشهادة إعادة التصدير، وخطاب التعريف.','','cc_biz')+
 `<section class="card"><h3>إقامة مسابقة تجارية</h3><p>تصريح إقامة مسابقة تجارية للمنشآت والمتاجر الإلكترونية، بالتعاون مع وزارة التجارة.</p>${dl([['رسوم التصريح','500 ريال'],['السحب في أيام الأسبوع','600 ريال'],['السحب في الإجازات الرسمية','1,000 ريال']])}<button class="pri" data-a="ccComp">طلب إقامة مسابقة</button>${C.comp.length?tb(['الطلب','الموضوع','المدة','الحالة','الإجراءات'],C.comp.map(c=>{const st=ccCmpSt(c);return `<tr><td dir="ltr">${c.no}</td><td>${esc(c.topic)}</td><td>${fmt(c.start)} إلى ${fmt(c.end)}</td><td>${chip(st)}</td><td>${c.st==='مصرّحة'?`<button class="lnk" data-a="ccCmpView" data-x="${c.no}">التصريح</button>`:''}${st==='انتهت، بانتظار السحب'?` <button class="lnk" data-a="ccDraw" data-x="${c.no}">طلب السحب</button>`:''}</td></tr>`})):''}</section>
 <section class="card"><h3>شهادة منشأ لإعادة التصدير</h3><p>لتصدير منتج أجنبي استوردته قبل، مع شهادة توضح منشأ البضاعة.</p>${dl([['رسوم التصريح','100 ريال'],['تصديق التعهد والإقرار','35 ريال'],['تصديق فاتورة البيع','35 ريال'],['كل دولة إضافية لبلد التصنيع','20 ريال']])}<button class="pri" data-a="ccRex">طلب شهادة إعادة تصدير</button>${C.rex.length?tb(['الشهادة','المستورد','البضاعة','الرسوم',''],C.rex.map(x=>`<tr><td dir="ltr">${x.no}</td><td>${esc(x.imp)}، ${x.cty}</td><td>${esc(x.goods)}</td><td>${money(x.fee)}</td><td><button class="lnk" data-a="ccRexView" data-x="${x.no}">عرض</button></td></tr>`)):''}</section>
 <section class="card"><h3>خطاب التعريف</h3><p>خطاب رسمي يثبت بيانات المشترك. ما يصدر إلكترونياً ولا من الفروع: تستلمه من المركز الرئيسي للغرفة.</p><button data-a="ccLtr">حاكِ تقديم الطلب في المركز الرئيسي</button>${C.ltr.length?tb(['الطلب','موجه إلى','الحالة',''],C.ltr.map(l=>`<tr><td dir="ltr">${l.no}</td><td>${esc(l.to)}</td><td>${chip(l.st)}</td><td><button class="lnk" data-a="ccLtrView" data-x="${l.no}">عرض</button></td></tr>`)):''}</section>`};
A.ccComp=()=>{ccEns();if(ccNeedSub('خدمات البوابة'))return;startW({title:'طلب إقامة مسابقة',svcName:'خدمات الأعمال',back:'#c/biz',nav:'c/biz',gk:'cc_comp',crumbs:ccCr('#c/biz','خدمات الأعمال','طلب إقامة مسابقة'),init:{scope:'المنطقة الشرقية',how:'تعبئة قسيمة'},steps:[
 {t:'برنامج المسابقة',v:d=>{const s=dayOf(d.start);return !isNaN(s)&&ccCmpN(mdM(s).y)>=2?'ما يحق للمنشأة أكثر من مسابقتين في السنة':''},f:[{k:'topic',l:'موضوع المسابقة',t:'text',req:1},{k:'goal',l:'الغرض منها',t:'text',req:1},{k:'scope',l:'النطاق المكاني',t:'select',o:['المنطقة الشرقية','كل مناطق المملكة','فروع المنشأة','المتجر الإلكتروني'],req:1},
  {k:'start',l:'تاريخ البداية',t:'date',req:1,v:v=>{const x=dayOf(v);return isNaN(x)?'تاريخ غير صحيح':x-S.day<30?'لازم تقدم الطلب قبل بداية المسابقة بـ30 يوم على الأقل':''}},
  {k:'end',l:'تاريخ النهاية',t:'date',req:1,v:(v,d)=>{const x=dayOf(v),s=dayOf(d.start);return isNaN(x)?'تاريخ غير صحيح':!isNaN(s)&&x<s?'النهاية قبل البداية':!isNaN(s)&&x-s>60?'مدة المسابقة ما تتجاوز 60 يوم':''}},
  {k:'res',l:'تاريخ إعلان النتائج',t:'date',req:1,v:(v,d)=>{const x=dayOf(v),e=dayOf(d.end);return isNaN(x)?'تاريخ غير صحيح':!isNaN(e)&&x<e?'إعلان النتائج بعد نهاية المسابقة':!isNaN(e)&&x-e>30?'إعلان النتائج خلال 30 يوم من نهاية المسابقة':''}},
  {k:'how',l:'طريقة الاشتراك',t:'radio',o:CC_CMPW,req:1,v:v=>v==='بشرط الشراء'?'ما يجوز اشتراط الشراء للمشاركة في المسابقة':''},{k:'cpn',l:'عدد القسائم',t:'number',req:1,v:v=>+v>0?'':'أدخل عدد القسائم'},{k:'cpnS',l:'أرفقت نموذج من القسيمة (رفع وهمي)',t:'check',req:1}]},
 {t:'الجوائز',f:[{k:'prz',l:'الجوائز',t:'textarea',req:1,ph:'مثلاً: سيارة، وجوال، وقسائم شراء'},{k:'przV',l:'القيمة التقريبية للجوائز (ريال)',t:'number',req:1,v:v=>+v>0?'':'أدخل القيمة'},{k:'own',l:'أرفقت ما يثبت ملكية الجوائز (رفع وهمي)',t:'check',req:1}]},
 {t:'تعهد المسابقة',f:[{k:'_t',t:'html',html:()=>`<details class="about" open><summary>شروط وأحكام إقامة المسابقة (15 شرط)</summary><ol>${CC_TERMS.map(x=>'<li>'+x+'</li>').join('')}</ol></details>`},{k:'und',l:'كتبت الشروط الـ15 كاملة على ورق المنشأة الرسمي، وصدّقتها إلكترونياً من بوابة الغرفة، وأرفقتها في خانة «تعهد المسابقة» (رفع وهمي)',t:'check',req:1}]},
 ccFeeStep('إقامة مسابقة تجارية',()=>CC_CMP+CC_CMPU,'تصريح المسابقة 500 ريال، وتصديق التعهد 35 ريال')],
 sum:d=>dl([['الموضوع',d.topic],['النطاق المكاني',d.scope],['المدة',fmt(dayOf(d.start))+' إلى '+fmt(dayOf(d.end))],['إعلان النتائج',fmt(dayOf(d.res))],['طريقة الاشتراك',d.how],['الجوائز',d.prz]]),submitL:'رفع الطلب',
 submit:d=>{ccUse('إقامة مسابقة تجارية',CC_CMP+CC_CMPU);const c={no:'CMP'+(41000+(++S.cc.seq)),topic:d.topic,scope:d.scope,start:dayOf(d.start),end:dayOf(d.end),res:dayOf(d.res),how:d.how,prz:d.prz,st:'قيد المراجعة',d:S.day,due:S.day+3};S.cc.comp.unshift(c);log('الغرفة: رفعت طلب إقامة مسابقة «'+c.topic+'»');save();
  return{t:'انرفع طلب المسابقة',h:dl([['رقم الطلب',c.no],['الحالة',c.st]])+'<p class="note">المراجعة خلال 7 أيام من التقديم، وإذا انرفض الطلب توصلك الأسباب خلال 10 أيام. في المحاكي: الطلب ينقبل بعد 3 أيام.</p>',go:'#c/biz',backL:'العودة إلى خدمات الأعمال'}}})};
A.ccCmpView=no=>{const c=S.cc.comp.find(x=>x.no===no);if(!c)return;modal(ccWm('تصريح إقامة مسابقة تجارية',[['رقم التصريح',c.no],['المرخص له',S.est.name],['موضوع المسابقة',esc(c.topic)],['تاريخ البداية',fmt(c.start)],['تاريخ النهاية',fmt(c.end)],['النطاق المكاني',c.scope]],'أعلن النتائج ووزّع الجوائز لين '+fmt(c.res)+'.'),[['طباعة',()=>{print();return false}],['إغلاق',X]])};
A.ccDraw=no=>{const c=S.cc.comp.find(x=>x.no===no);if(!c)return;startW({title:'طلب إجراء السحب',svcName:'خدمات الأعمال',back:'#c/biz',nav:'c/biz',gk:'cc_comp',crumbs:ccCr('#c/biz','خدمات الأعمال','إجراء السحب'),init:{day:'أيام الأسبوع'},steps:[
 {t:'موعد السحب',v:()=>S.day<=c.end?'السحب يكون بعد نهاية المسابقة '+fmt(c.end):'',f:[{k:'_i',t:'html',html:()=>dl([['المسابقة',esc(c.topic)],['نهاية المسابقة',fmt(c.end)],['إعلان النتائج لين',fmt(c.res)]])+(S.day>c.res?'<p class="erm">تأخرت عن موعد إعلان النتائج.</p>':'')},{k:'day',l:'يوم السحب',t:'radio',o:Object.keys(CC_DRAW).map(k=>({v:k,l:k+': '+money(CC_DRAW[k])+' ريال'})),req:1},{k:'_n',t:'html',html:()=>'<p class="note">لجنة الفرز برئاسة مندوب من الوزارة أو الغرفة، وتسوي محضر بأسماء الفائزين وجوائزهم وعناوينهم.</p>'}]},
 ccFeeStep('إجراء السحب',()=>CC_DRAW[(W&&W.data.day)||'أيام الأسبوع'],'')],
 sum:d=>dl([['المسابقة',esc(c.topic)],['يوم السحب',d.day],['الرسوم',money(CC_DRAW[d.day])+' ريال']]),submitL:'تقديم الطلب',
 submit:d=>{ccUse('إجراء السحب',CC_DRAW[d.day]);c.draw={d:S.day,day:d.day,fee:CC_DRAW[d.day]};log('الغرفة: تم السحب على مسابقة «'+c.topic+'»، وانعمل محضر الفائزين');save();
  return{t:'تم السحب',h:'<p>لجنة الفرز سوّت محضر بأسماء الفائزين وجوائزهم.</p><p class="note">سلّم الجوائز للفائزين خلال 7 أيام من إعلان النتائج. والفائز عنده 7 أيام يستلم جائزته، وإذا ما قدرت توصل له أثبت محاولات التواصل ويتعاد السحب.</p>',go:'#c/biz',backL:'العودة إلى خدمات الأعمال'}}})};
A.ccRex=()=>{ccEns();if(ccNeedSub('خدمات البوابة'))return;startW({title:'شهادة منشأ لإعادة التصدير',svcName:'خدمات الأعمال',back:'#c/biz',nav:'c/biz',gk:'cc_rex',crumbs:ccCr('#c/biz','خدمات الأعمال','شهادة إعادة التصدير'),init:{cur:'ريال سعودي',unit:'كرتون',mfg:[]},steps:[
 {t:'بيانات المستورد',f:[{k:'_e',t:'html',html:()=>dl([['الطلب باسم المنشأة',S.est.name]])},{k:'imp',l:'اسم المستورد (الجهة اللي بتصدّر لها البضاعة)',t:'text',req:1},{k:'cty',l:'دولة المستورد',t:'select',o:CC_CTRY,req:1},{k:'addr',l:'عنوان المستورد',t:'text'}]},
 {t:'بيانات البضاعة',f:[{k:'goods',l:'نوع البضاعة',t:'text',req:1},{k:'qty',l:'الكمية',t:'number',req:1,v:v=>+v>0?'':'أدخل الكمية'},{k:'unit',l:'الوحدة',t:'select',o:CC_UNIT,req:1},{k:'val',l:'القيمة',t:'number',req:1,v:v=>+v>0?'':'أدخل القيمة'},{k:'cur',l:'العملة',t:'select',o:CC_CUR,req:1},{k:'mfg',l:'بلد التصنيع',t:'checks',o:CC_CTRY,v:v=>(v||[]).length?'':'اختر بلد التصنيع'},{k:'foreign',l:'المنتج أجنبي المنشأ',t:'check',req:1},{k:'match',l:'بيانات المنشأ والمستورد مطابقة للمستندات الرسمية',t:'check',req:1}]},
 {t:'تعهد إعادة التصدير',f:[{k:'und',l:'رفعت تعهد وإقرار إعادة التصدير على ورق المنشأة الرسمي (رفع وهمي)',t:'check',req:1},{k:'inv',l:'رفعت فاتورة البيع (رفع وهمي)',t:'check',req:1},{k:'_n',t:'html',html:()=>'<p class="erm">ما تقدر تعدّل الطلب ولا تلغيه بعد ما ترسله، وتقديمه إقرار بالشروط وبمسؤوليتك عن صحة البيانات.</p>'}]},
 ccFeeStep('شهادة إعادة التصدير',()=>ccRexFee(W&&W.data),'التصريح 100، وتصديق التعهد 35، وتصديق الفاتورة 35، و20 لكل دولة تصنيع إضافية')],
 sum:d=>dl([['المستورد',esc(d.imp)+'، '+d.cty],['البضاعة',esc(d.goods)+'، '+money(d.qty)+' '+d.unit],['القيمة',money(d.val)+' '+d.cur],['بلد التصنيع',(d.mfg||[]).join('، ')],['الرسوم',money(ccRexFee(d))+' ريال']]),submitL:'إرسال الطلب',
 submit:d=>{const fee=ccRexFee(d);ccUse('شهادة إعادة التصدير',fee);const x={no:'RX'+(31000+(++S.cc.seq)),imp:d.imp,cty:d.cty,goods:d.goods,qty:+d.qty,unit:d.unit,val:+d.val,cur:d.cur,mfg:(d.mfg||[]).slice(),fee,d:S.day,st:'صادرة'};S.cc.rex.unshift(x);log('الغرفة: صدرت شهادة إعادة تصدير '+x.no+' ('+x.goods+')');save();
  return{t:'صدرت شهادة إعادة التصدير',h:dl([['رقم الشهادة',x.no],['الرسوم',money(fee)+' ريال']])+`<button class="pri" data-a="ccRexView" data-x="${x.no}">عرض الشهادة</button><p class="note">في المحاكي: الشهادة تصدر مباشرة بعد الدفع.</p>`,go:'#c/biz',backL:'العودة إلى خدمات الأعمال'}}})};
A.ccRexView=no=>{const x=S.cc.rex.find(y=>y.no===no);if(!x)return;modal(ccWm('شهادة منشأ لإعادة التصدير',[['رقم الشهادة',x.no],['المصدّر',S.est.name],['المستورد',esc(x.imp)+'، '+x.cty],['البضاعة',esc(x.goods)],['الكمية',money(x.qty)+' '+x.unit],['القيمة',money(x.val)+' '+x.cur],['بلد التصنيع (المنشأ)',x.mfg.join('، ')],['تاريخ الإصدار',fmt(x.d)]]),[['طباعة',()=>{print();return false}],['إغلاق',X]])};
A.ccLtr=()=>{ccEns();startW({title:'خطاب التعريف',svcName:'خدمات الأعمال',back:'#c/biz',nav:'c/biz',gk:'cc_ltr',crumbs:ccCr('#c/biz','خدمات الأعمال','خطاب التعريف'),init:{to:'إلى من يهمه الأمر'},steps:[
 {t:'الطلب الرسمي',v:()=>ccSubOk()?'':'لازم يكون اشتراك المنشأة في الغرفة ساري',f:[{k:'_n',t:'html',html:()=>'<p class="note">في الواقع تقدم الطلب في المركز الرئيسي للغرفة، والخطاب ما يصدر إلكترونياً ولا من الفروع.</p>'+condList([['اشتراك المنشأة في الغرفة ساري',ccSubOk()]])},{k:'to',l:'موجه إلى',t:'text',req:1},{k:'why',l:'الغرض من الخطاب',t:'text',req:1}]},
 {t:'اعتماد المسؤول الأول',f:[{k:'by',l:'المسؤول الأول اللي يوقّع الطلب',t:'select',o:()=>S.users.map(u=>({v:u.id,l:u.name})),req:1,v:v=>ccTop().includes(v)?'':'الطلب لازم يكون معتمد وموقّع من المسؤول الأول في المنشأة'},{k:'sig',l:'الطلب موقّع من المسؤول الأول (محاكاة)',t:'check',req:1}]}],
 sum:d=>dl([['موجه إلى',esc(d.to)],['الغرض',esc(d.why)],['الموقّع',ccName(d.by)]]),submitL:'تقديم الطلب',
 submit:d=>{const l={no:'TL'+(61000+(++S.cc.seq)),to:d.to,why:d.why,by:d.by,st:'جاهز للاستلام',d:S.day};S.cc.ltr.unshift(l);log('الغرفة: قدّمت طلب خطاب تعريف ('+l.no+')');save();
  return{t:'الخطاب جاهز للاستلام',h:dl([['رقم الطلب',l.no],['مكان الاستلام','المركز الرئيسي للغرفة']])+`<button class="pri" data-a="ccLtrView" data-x="${l.no}">عرض الخطاب</button><p class="note">في المحاكي: الخطاب يجهز مباشرة. والموقع ما يذكر رسوم للخطاب.</p>`,go:'#c/biz',backL:'العودة إلى خدمات الأعمال'}}})};
A.ccLtrView=no=>{const l=S.cc.ltr.find(x=>x.no===no);if(!l)return;modal(ccWm('خطاب تعريف',[['رقم الخطاب',l.no],['موجه إلى',esc(l.to)],['المنشأة',S.est.name],['رقم العضوية',S.cc.memNo],['الاشتراك','ساري لين '+fmt(S.cc.exp)],['الغرض',esc(l.why)],['تاريخ الإصدار',fmt(l.d)]],'تشهد الغرفة بأن المنشأة مشتركة لديها، وأعطيت هذا الخطاب بناءً على طلبها المعتمد من المسؤول الأول.'),[['طباعة',()=>{print();return false}],['إغلاق',X]])};

// ---- برنامج تقدير ----
CCX.tq=()=>{ccEns();const T2=S.cc.tq;return ccHead('برنامج تقدير','عروض وخصومات لمشتركي الغرفة وموظفيهم. تقبل هنا طلبات انضمام موظفينك أو ترفضها.','<button data-a="ccTqSim">حاكِ طلب انضمام من موظف</button>','cc_tq')+
 (T2.length?`<div class="tw"><table class="tb"><thead><tr><th>الموظف</th><th>تاريخ الطلب</th><th>الحالة</th><th>الإجراءات</th></tr></thead><tbody>${T2.map(x=>{const e=E(x.eid);return `<tr><td>${e?e.name:x.eid}</td><td>${fmt(x.d)}</td><td>${chip(x.st)}</td><td>${x.st==='بانتظار الموافقة'?`<button class="lnk" data-a="ccTq" data-x="ok|${x.id}">قبول</button> <button class="lnk" data-a="ccTq" data-x="no|${x.id}">رفض</button>`:x.st==='مقبول'?`<button class="lnk" data-a="ccTq" data-x="del|${x.id}">حذف</button>`:''}</td></tr>`}).join('')}</tbody></table></div>`:'<p class="empty">ما فيه طلبات انضمام. الموظف يقدم طلبه من تطبيق تقدير برقم الاشتراك أو السجل التجاري.</p>')};
A.ccTq=x=>{const [a,id]=String(x).split('|'),t=S.cc.tq.find(y=>y.id===id);if(!t||ccNeedSub('برنامج تقدير'))return;const e=E(t.eid),nm=e?e.name:t.eid;
 if(a==='ok'){t.st='مقبول';log('الغرفة: قبلت عضوية '+nm+' في برنامج تقدير');toast('انقبلت العضوية')}
 if(a==='no'){t.st='مرفوض';log('الغرفة: رفضت طلب '+nm+' في برنامج تقدير');toast('انرفض الطلب')}
 if(a==='del'){S.cc.tq=S.cc.tq.filter(y=>y.id!==id);log('الغرفة: حذفت عضوية '+nm+' من برنامج تقدير');toast('انحذفت العضوية')}
 save();if(!ST)render()};
A.ccTqSim=()=>{ccEns();const c=S.emps.filter(e=>!e.left&&!S.cc.tq.some(t=>t.eid===e.id));if(!c.length)return toast('كل الموظفين قدّموا طلباتهم');const e=c[0];S.cc.tq.unshift({id:'TQ'+(++S.cc.seq),eid:e.id,d:S.day,st:'بانتظار الموافقة'});log('الغرفة: وصل طلب انضمام '+e.name+' لبرنامج تقدير (محاكاة التطبيق)');save();if(!ST)render()};

// ---- تعديل بيانات الخدمات الإلكترونية ----
A.ccEsd=()=>{ccEns();if(S.cc.esd&&S.cc.esd.st==='قيد المراجعة')return modal('<h3>عندك طلب قيد المراجعة</h3><p>طلب تعديل بيانات الخدمات الإلكترونية تحت المراجعة.</p>',[['تمام',X]]);
 startW({title:'تعديل بيانات الخدمات الإلكترونية',svcName:'تفويض الموظفين',back:'#c/dele',nav:'c/dele',gk:'cc_dele',crumbs:ccCr('#c/dele','تفويض الموظفين','تعديل بيانات الخدمات الإلكترونية'),init:{tel:S.cc.contact.tel,mail:S.cc.contact.mail},steps:[
 {t:'بيانات التواصل',f:[{k:'tel',l:'رقم الجوال',t:'text',dir:'ltr',req:1,v:telV},{k:'mail',l:'البريد الإلكتروني',t:'text',dir:'ltr',req:1,v:v=>/^\S+@\S+\.\S+$/.test(v)?'':'بريد غير صحيح'},{k:'form',l:'عبّيت «نموذج تعديل بيانات الخدمات الإلكترونية» على ورق المنشأة الرسمي (وهمي)',t:'check',req:1},{k:'_n',t:'html',html:()=>'<p class="note">في الواقع تسلم النموذج في أحد الفروع أو مراكز الخدمات.</p>'}]}],
 sum:d=>dl([['رقم الجوال',d.tel],['البريد الإلكتروني',d.mail]]),submitL:'تقديم الطلب',
 submit:d=>{S.cc.esd={tel:d.tel,mail:d.mail,st:'قيد المراجعة',d:S.day,due:S.day+1};log('الغرفة: قدّمت طلب تعديل بيانات الخدمات الإلكترونية');save();return{t:'انرفع الطلب',h:dl([['الحالة','قيد المراجعة']])+'<p class="note">في المحاكي: يتراجع خلال يوم.</p>',go:'#c/dele',backL:'العودة إلى تفويض الموظفين'}}})};
const _q20vd=CCX.dele;CCX.dele=()=>{ccEns();const c=S.cc.contact,q=S.cc.esd;return _q20vd()+`<section class="card"><h3>بيانات التواصل للخدمات الإلكترونية</h3>${dl([['رقم الجوال',c.tel],['البريد الإلكتروني',c.mail]].concat(q&&q.st==='قيد المراجعة'?[['طلب التعديل','قيد المراجعة']]:[]))}<button data-a="ccEsd">تعديل بيانات الخدمات الإلكترونية</button></section>`};

// ---- الوقت، والتنبيهات ----
const _q20adv=advance;advance=function(n){_q20adv(n);if(!S.cc)return;ccEns();let ch=0;
 S.cc.comp.forEach(c=>{if(c.st==='قيد المراجعة'&&S.day>=c.due){c.st='مصرّحة';ch=1;log('الغرفة: انقبل طلب المسابقة «'+c.topic+'» وصدر التصريح')}});
 const q=S.cc.esd;if(q&&q.st==='قيد المراجعة'&&S.day>=q.due){S.cc.contact={tel:q.tel,mail:q.mail};q.st='معتمد';ch=1;log('الغرفة: تعدّلت بيانات الخدمات الإلكترونية')}
 if(ch)save()};
const _q20al=ccAlerts;ccAlerts=function(){const L=_q20al();if(!S.cc)return L;ccEns();const p=S.cc.tq.filter(x=>x.st==='بانتظار الموافقة').length;if(p)L.push(['amber','فيه '+p+' طلب انضمام لبرنامج تقدير ينتظر موافقتك','#c/tq']);
 S.cc.comp.forEach(c=>{if(ccCmpSt(c)==='انتهت، بانتظار السحب')L.push([S.day>c.res?'red':'amber','مسابقة «'+c.topic+'» انتهت: اطلب السحب وأعلن النتائج لين '+fmt(c.res),'#c/biz'])});
 if(S.cc.esd&&S.cc.esd.st==='قيد المراجعة')L.push(['amber','طلب تعديل بيانات الخدمات الإلكترونية قيد المراجعة','#c/dele']);return L};

// ---- القائمة، والخدمات، والشرح ----
CNAV.splice(CNAV.findIndex(x=>x[0]==='c/sub')+1,0,['c/biz','خدمات الأعمال','bag'],['c/tq','برنامج تقدير','grid']);
CCS.push(['c/biz','خدمات الأعمال','المسابقات التجارية، وشهادة إعادة التصدير، وخطاب التعريف','bag'],['c/tq','برنامج تقدير','قبول طلبات انضمام الموظفين','grid']);
Object.assign(FACTS,{
 cc_biz:['المعلومات من صفحة «خدمات الأعمال» في موقع غرفة الشرقية الرسمي.','إقامة المسابقات التجارية وشهادة إعادة التصدير تنقدم من البوابة الإلكترونية، وخطاب التعريف من المركز الرئيسي بس.'],
 cc_comp:['تصريح إقامة المسابقات التجارية بالتعاون مع وزارة التجارة، ووفق لائحة تنظيم المسابقات، للمنشآت والمتاجر الإلكترونية.','تقدم الطلب قبل بداية المسابقة بـ30 يوم على الأقل، ومدة المسابقة ما تتجاوز 60 يوم، وما يحق للمنشأة أكثر من مسابقتين في السنة.','المراجعة خلال 7 أيام من التقديم، وإذا انرفض الطلب توصلك الأسباب خلال 10 أيام.','الشروط الـ15 تنكتب على ورق المنشأة الرسمي وتتصدق إلكترونياً من بوابة الغرفة، وترفقها في خانة «تعهد المسابقة».','الرسوم: تصريح المسابقة 500 ريال، والسحب في أيام الأسبوع 600 ريال، وفي الإجازات الرسمية 1000 ريال.'],
 cc_rex:['شهادة منشأ لإعادة التصدير: لتصدير منتج أجنبي استوردته قبل، مع شهادة توضح منشأ البضاعة.','الطلب باسم المنشأة النظامي بس، والمنتج لازم يكون أجنبي المنشأ، والبيانات تطابق المستندات الرسمية.','ما تقدر تعدّل الطلب ولا تلغيه بعد ما ترسله.','الرسوم: التصريح 100 ريال، وتصديق التعهد والإقرار 35 ريال، وتصديق فاتورة البيع 35 ريال، و20 ريال لكل دولة إضافية لبلد التصنيع.'],
 cc_ltr:['خطاب تعريف رسمي يثبت بيانات المشترك، فرد أو منشأة، للمعاملات الرسمية أو التجارية.','الطلب معتمد وموقّع من المسؤول الأول في المنشأة، والاشتراك لازم يكون ساري.','الخطاب ما يصدر إلكترونياً ولا من الفروع: تستلمه من المركز الرئيسي للغرفة بس.'],
 cc_tq:['برنامج تقدير لمشتركي الغرفة من منشآت وأفراد وموظفيهم: عروض وخصومات من شركاء في قطاعات مختلفة.','الموظف يقدم طلب الانضمام من تطبيق تقدير برقم الاشتراك أو السجل التجاري، ويدخل رمز التحقق اللي يوصله.','المسؤول الأول أو المفوض يدخل صفحة تقدير بحساب بوابة الأعمال، ويقبل العضوية أو يرفضها أو يحذفها.']});
FACTS.cc_dele=(FACTS.cc_dele||[]).concat(['بيانات التواصل للخدمات الإلكترونية تتعدل بـ«نموذج تعديل بيانات الخدمات الإلكترونية»: تعبيه على ورق المنشأة الرسمي وتسلمه في أحد الفروع أو مراكز الخدمات.']);
Object.assign(GUIDE,{
 cc_comp:[{t:'إقامة مسابقة تجارية',s:['سجّل الدخول للبوابة الإلكترونية من المسؤول أو المفوض','اختر «طلب جديد» ثم «طلب إقامة مسابقة»','عبّ نموذج برنامج المسابقة بكل التفاصيل','أرفق ما يثبت ملكية الجوائز','أرفق نموذج تعهد المسابقة بعد ما تصدقه من الغرفة','ارفع الطلب وانتظر الموافقة','بعد الموافقة يصدر تصريح إقامة المسابقة']}],
 cc_rex:[{t:'شهادة منشأ لإعادة التصدير',s:['سجّل الدخول للبوابة من المسؤول الأول أو المفوض','اختر تقديم طلب جديد','اختر شهادة منشأ لإعادة التصدير','عبّ بيانات المستورد','عبّ بيانات البضاعة: النوع والكمية والقيمة والعملة','قدّم تعهد إعادة التصدير','ادفع إلكترونياً عشان يكتمل الطلب']}],
 cc_ltr:[{t:'خطاب التعريف',s:['قدّم طلب رسمي معتمد من المسؤول الأول في المنشأة','تتحقق الغرفة إن اشتراك المنشأة ساري','يعتمد الطلب بتوقيع المسؤول الأول','استلم الخطاب من المركز الرئيسي للغرفة']}],
 cc_tq:[{t:'تفعيل عضوية تقدير',s:['ادخل صفحة تقدير','سجّل الدخول بحساب المسؤول الأول أو المفوض في بوابة الأعمال','اعرض تفاصيل العضوية','اقبل العضوية أو ارفضها أو احذفها']}]});
TASKS.push({t:'استخرج شهادة إعادة تصدير لشحنة مستوردة',h:'خدمات الأعمال ← طلب شهادة إعادة تصدير. جرّب أكثر من بلد تصنيع وشوف كيف تتغير الرسوم.',go:'#c/biz',ok:()=>!!(S.cc&&S.cc.rex&&S.cc.rex.length)},
 {t:'قدّم طلب إقامة مسابقة تجارية',h:'خدمات الأعمال ← طلب إقامة مسابقة. انتبه: الطلب قبل البداية بـ30 يوم، والمدة ما تتجاوز 60 يوم، وما يجوز اشتراط الشراء.',go:'#c/biz',ok:()=>!!(S.cc&&S.cc.comp&&S.cc.comp.length)},
 {t:'وافق على طلب انضمام موظف لبرنامج تقدير',h:'برنامج تقدير ← قبول. البرنامج لمشتركي الغرفة، فلازم الاشتراك يكون ساري.',go:'#c/tq',ok:()=>!!(S.cc&&S.cc.tq&&S.cc.tq.some(x=>x.st==='مقبول'))});

// ---- self-test ----
const _q20st=selftest2;selftest2=function(o,T){_q20st(o,T);const S0=S,r={},go=f=>{try{f()}catch(e){r.err=(r.err||'')+e.message+'; '}};
 S=mig(seed());S.auth={acct:'cc',uid:'1000000902'};['biz','tq','dele','home'].forEach(k=>T('cc2.'+k,CCX[k]));
 r.seed=S.cc.tq.length===2&&ccSubOk();
 go(()=>{W=null;A.ccRex();Object.assign(W.data,{imp:'شركة تدريبية للتجارة',cty:'البحرين'});A.wNext();Object.assign(W.data,{goods:'قطع غيار',qty:'20',val:'50000',mfg:['الصين','تركيا'],foreign:true,match:true});A.wNext();Object.assign(W.data,{und:true,inv:true});A.wNext();A.wNext();r.rexBlock=!!W.gerr;A.ccPay('شهادة إعادة التصدير|'+ccRexFee(W.data));MB[0][1]();closeModal();A.wNext();A.wSubmit();r.rex=S.cc.rex.length===1&&S.cc.rex[0].fee===190;A.ccRexView(S.cc.rex[0].no);closeModal()});
 go(()=>{W=null;A.ccComp();Object.assign(W.data,{topic:'مسابقة اليوم الوطني',goal:'ترويج',start:iso(S.day+10),end:iso(S.day+40),res:iso(S.day+50),cpn:'1000',cpnS:true});A.wNext();r.early=!!(W.err&&W.err.start);
  Object.assign(W.data,{start:iso(S.day+35),end:iso(S.day+60),res:iso(S.day+70),how:'بشرط الشراء'});A.wNext();r.buy=!!(W.err&&W.err.how);W.data.how='تعبئة قسيمة';A.wNext();Object.assign(W.data,{prz:'جوال',przV:'4000',own:true});A.wNext();W.data.und=true;A.wNext();
  A.ccPay('إقامة مسابقة تجارية|535');MB[0][1]();closeModal();A.wNext();A.wSubmit();r.comp=S.cc.comp[0].st==='قيد المراجعة'});
 go(()=>{W=null;A.ccLtr();Object.assign(W.data,{to:'جهة تدريبية',why:'معاملة تدريبية'});A.wNext();Object.assign(W.data,{by:'1000000902',sig:true});A.wNext();r.ltrBlock=!!(W.err&&W.err.by);W.data.by=ccTop()[0];A.wNext();A.wSubmit();r.ltr=S.cc.ltr.length===1;A.ccLtrView(S.cc.ltr[0].no);closeModal()});
 go(()=>{const a=S.cc.tq[0].id,b=S.cc.tq[1].id;A.ccTq('ok|'+a);A.ccTq('no|'+b);A.ccTqSim();r.tq=S.cc.tq.find(x=>x.id===a).st==='مقبول'&&S.cc.tq.find(x=>x.id===b).st==='مرفوض'&&S.cc.tq.length===3;A.ccTq('del|'+a);r.tqDel=!S.cc.tq.some(x=>x.id===a)});
 go(()=>{W=null;A.ccEsd();Object.assign(W.data,{tel:'0555111222',mail:'hr@est-a-training.example',form:true});A.wNext();A.wSubmit();r.esdReq=S.cc.esd.st==='قيد المراجعة';advance(3);r.esd=S.cc.contact.tel==='0555111222';r.compOk=S.cc.comp[0].st==='مصرّحة';A.ccCmpView(S.cc.comp[0].no);closeModal()});
 go(()=>{S.day=S.cc.comp[0].end+1;r.ended=ccCmpSt(S.cc.comp[0])==='انتهت، بانتظار السحب'&&ccAlerts().some(a=>a[2]==='#c/biz');W=null;A.ccDraw(S.cc.comp[0].no);W.data.day='إجازة رسمية';A.wNext();A.ccPay('إجراء السحب|1000');MB[0][1]();closeModal();A.wNext();A.wSubmit();r.draw=!!S.cc.comp[0].draw&&S.cc.comp[0].draw.fee===1000&&ccCmpSt(S.cc.comp[0])==='تم السحب'});
 go(()=>{r.nav=CNAV.some(x=>x[0]==='c/biz')&&CNAV.some(x=>x[0]==='c/tq')});
 ['biz','tq','dele','home'].forEach(k=>T('cc2.'+k+'2',CCX[k]));
 o.cc2=r;Object.keys(r).forEach(k=>T('cc2.'+k,()=>{if(k==='err'||!r[k])throw new Error(k==='err'?r.err:'failed');return 'ok'.repeat(20)}));W=null;S=S0};

// ===== q21.js: مكتبة الأنظمة واللوائح، قطاع العمل (موقع وزارة الموارد البشرية والتنمية الاجتماعية hrsd.gov.sa، صفحة «اللوائح والأنظمة والأدلة»، سُحبت 2026-12-14) =====
// العناوين والتواريخ والروابط منقولة من الموقع الرسمي. الوصف مختصر بصياغتنا للتعريف بس، والمرجع هو النص الرسمي.
// الخدمات المرتبطة ربط «في المحاكي». المكتبة مسار #lib يشتغل في كل الصفحات، ولا يحتاج دخول.
const LIB_BASE='https://www.hrsd.gov.sa/knowledge-centre/decisions-and-regulations/regulation-and-procedures/',LIB_DATE='2026-12-14',LIB_GO='ln-lib-go';
const LIB_MON=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
const LIB_PN={qiwa:'قوى',mq:'مقيم',gs:'التأمينات',md:'مُدد',cc:'الغرفة التجارية'};
// t العنوان، k تبويب الموقع (n الأنظمة، l اللوائح)، c نوع المرجع، d تاريخ النشر في الموقع، s الرابط، x الوصف، r الخدمات المرتبطة [صفحة، مسار، اسم]، n ملاحظة
const LIB=[
 {t:'نظام العمل بالمملكة العربية السعودية',k:'n',c:'نظام',d:'2024-10-06',s:'نظام-العمل',x:'الإطار اللي ينظم علاقة العامل وصاحب العمل: حقوق وواجبات الطرفين، وعقود العمل، والأجور، والإجازات، وساعات العمل، وانتهاء العلاقة التعاقدية.',r:[['qiwa','svc/contracts','إدارة عقود العمل'],['qiwa','svc/reg','لوائح تنظيم العمل'],['md','d/pay','الرواتب']]},
 {t:'التنظيم الموحد لبيئة العمل في منشآت القطاع الخاص',k:'n',c:'قرار تنظيمي',d:'2020-09-14',s:'746029',x:'قرار يحدد ضوابط موحدة لبيئة العمل في منشآت القطاع الخاص، هدفه تكون بيئة العمل جاذبة ومناسبة للعاملين.',r:[]},
 {t:'السياسة الوطنية لتشجيع تكافؤ الفرص والمساواة في المعاملة في الاستخدام والمهنة',k:'l',c:'سياسة',d:'2026-02-04',s:'السياسة-الوطنية-لتشجيع-تكافؤ-الفرص-والمساواة',x:'سياسة لمنع التمييز في التوظيف والعمل، وتعزز متابعة وتقييم أثر الإجراءات المرتبطة بتكافؤ الفرص.',r:[]},
 {t:'القواعد المنظمة لتعهيد خدمات العمالة غير السعودية بين المنشآت من خلال برنامج أجير',k:'l',c:'قواعد',d:'2025-10-28',s:'القواعد-المنظمة-لتعهيد-خدمات-العمالة-غير-السعودية',x:'تنظم إعارة العمالة الوافدة بين المنشآت داخل المملكة عن طريق منصة أجير وتصاريح الإعارة.',r:[]},
 {t:'ضوابط الإعلان عن خدمات العمالة المساندة',k:'l',c:'ضوابط',d:'2025-10-26',s:'ضوابط-الإعلان-عن-خدمات-العمالة-المساندة',x:'ضوابط الإعلانات اللي تعرض خدمات العمالة المساندة.',r:[]},
 {t:'لائحة تنظيم عقد العمل البحري',k:'l',c:'لائحة',d:'2025-04-08',s:'لائحة-تنظيم\u00a0عقد-العمل-البحري',x:'أحكام عقود العمل للعاملين على السفن.',r:[]},
 {t:'لائحة عمال الزراعة والرعاة الخاصون ومن في حكمهم',k:'l',c:'لائحة',d:'2025-02-18',s:'لائحة-عمال-الزراعة-والرعاة-الخاصون-ومن-في-حكمهم',x:'تنظم علاقة العمل لعمال الزراعة والرعاة ومن في حكمهم.',r:[]},
 {t:'دليل حوكمة المجالس القطاعية للمهارات',k:'l',c:'دليل',d:'2024-06-04',s:'040620242',x:'ينظم عمل المجالس القطاعية اللي تحدد احتياج المهارات الحالي والمستقبلي في القطاعات ذات الأولوية، وتربط التعليم والتدريب بسوق العمل.',r:[]},
 {t:'معايير التزام المنشآت بقواعد السوق',k:'l',c:'معايير',d:'2022-03-17',s:'1036166',x:'10 معايير توضح التزامات المنشآت التجارية للحد من الاشتباه بالتستر، منها السجل التجاري والحساب البنكي.',r:[]},
 {t:'الأسئلة الشائعة لبرنامج نطاقات المطور',k:'l',c:'أسئلة شائعة',d:'2022-01-09',s:'975211',x:'إجابات عن أسئلة برنامج نطاقات المطور لتوطين الوظائف.',r:[['qiwa','ind','المؤشرات (نطاقات)']]},
 {t:'اللائحة التنفيذية لضبط أعمال تفتيش العمل وتنظيمها',k:'l',c:'لائحة',d:'2021-12-02',s:'اللائحة-التنفيذية-لضبط-أعمال-تفتيش-العمل-وتنظيمها',x:'تنظم أعمال تفتيش العمل على المنشآت. وافق عليها مجلس الوزراء بالقرار رقم 264 وتاريخ 14/8/1428هـ، حسب وصفها في موقع الوزارة.',r:[['qiwa','svc/viol','مخالفات المنشأة']]},
 {t:'المقابل المالي في رخص العمل: قواعد عمل حساب المقابل المالي',k:'l',c:'قواعد',d:'2021-11-24',s:'952023',x:'قواعد حساب قيمة رخصة العمل والمقابل المالي والرسوم اللازمة لإصدارها، وطريقة تجزئة سدادها.',r:[['qiwa','svc/permits','رخص العمل'],['mq','m/res','الإقامات']]},
 {t:'اللائحة التنفيذية لنظام العمل وملحقاتها',k:'l',c:'لائحة',d:'2021-06-15',s:'اللائحة-التنفيذية-لنظام-العمل-وملحقاتها',x:'تفصّل أحكام نظام العمل وطريقة تطبيقها، ومعها الملحقات.',r:[['qiwa','svc/contracts','إدارة عقود العمل'],['qiwa','svc/reg','لوائح تنظيم العمل']],n:'تاريخ نشرها في موقع الوزارة يونيو 2021، وتاريخ نظام العمل في الموقع أكتوبر 2024. تأكد من آخر نسخة في المصدر الرسمي قبل ما تعتمد عليها.'},
 {t:'الدليل الإجرائي لقرار توطين التموينات والأسواق المركزية',k:'l',c:'دليل',d:'2021-04-07',s:'813564',x:'خطوات تطبيق قرار توطين المهن في التموينات والأسواق المركزية.',r:[['qiwa','ind','المؤشرات (نطاقات)']]},
 {t:'قواعد ممارسة نشاط الاستقدام وتقديم الخدمات العمالية',k:'l',c:'قواعد',d:'2021-03-31',s:'813383',x:'تنظم نشاط شركات ومكاتب الاستقدام وتقديم الخدمات العمالية.',r:[]},
 {t:'ملحق نسب التوطين لأنشطة الاتصالات وتقنية المعلومات',k:'l',c:'ملحق',d:'2021-02-21',s:'ملحق-نسب-التوطين-لانشطة-الاتصالات-وتقنية-المعلومات',x:'نسب التوطين المطلوبة في أنشطة الاتصالات وتقنية المعلومات.',r:[['qiwa','ind','المؤشرات (نطاقات)']]},
 {t:'الخدمات الرقمية الأكثر طلباً',k:'l',c:'وثيقة',d:'2020-10-01',s:'756520',x:'تحدد الخدمات الرقمية الأكثر طلباً، ومنها خدمة المعاش الضماني وإصدار مشهد إعاقة.',r:[]},
 {t:'لائحة العمالة المنزلية ومن في حكمهم',k:'l',c:'لائحة',d:'2017-05-10',s:'لائحة-العمالة-المنزلية-ومن-في-حكمهم-0',x:'تنظم علاقة العمل بين العمالة المنزلية ومن في حكمهم وأصحاب العمل.',r:[]}];
let LIBK='all';
const libUrl=it=>LIB_BASE+encodeURIComponent(it.s);
function libDate(iso){const p=iso.split('-');return (+p[2])+' '+LIB_MON[+p[1]-1]+' '+p[0]}
function libHref(p,h){return (p===window.LN_PL?'':LN_FILES[p])+'#'+h}
function libRouteOk(p,h){const has=a=>a.some(n=>n[0]===h);
 if(p==='qiwa')return h==='ind'||(h.startsWith('svc/')&&typeof SVC[h.slice(4)]==='function');
 return p==='mq'?has(MNAV):p==='md'?has(MDS):p==='gs'?has(GNAV):p==='cc'?has(CNAV):false}
// بعد الضغط على خدمة مرتبطة: إذا احتاجت دخول، نرجعه لها بعد ما يدخل ويوصل للرئيسية
function libGoNext(g,pl,hash,auth){if(!g)return '';const i=g.indexOf('#'),p=g.slice(0,i),h=g.slice(i);
 if(p!==pl)return 'clear';if(!auth)return '';if(hash===h)return 'clear';return /^#(.*\/)?home$/.test(hash)?'go':''}
function vLib(){const tabs=[['all','الكل'],['n','الأنظمة'],['l','اللوائح والقواعد والأدلة']],list=LIB.filter(i=>LIBK==='all'||i.k===LIBK);
 const card=i=>`<div class="sv libi" data-n="${esc(i.t+' '+i.c+' '+i.x+' '+i.r.map(r=>r[2]).join(' '))}"><div class="lh"><b>${esc(i.t)}</b><span class="chip n">${i.c}</span></div><small>تاريخ النشر في موقع الوزارة: ${libDate(i.d)}</small><p>${esc(i.x)}</p>${i.n?`<p class="note">${esc(i.n)}</p>`:''}
 <div class="lr"><a class="b pri" href="${libUrl(i)}" target="_blank" rel="noopener noreferrer">النص الرسمي ↗</a>${i.r.length?i.r.map(r=>`<a class="b" href="${libHref(r[0],r[1])}" data-lg="${r[0]}#${r[1]}">${LIB_PN[r[0]]}: ${esc(r[2])}</a>`).join(''):'<span class="chip n">ما لها خدمة في المحاكي</span>'}</div></div>`;
 return `<header class="top"><a class="brand" href="#lib"><span class="logo">ن</span><span><b>مكتبة الأنظمة واللوائح</b><small>محاكاة، بيئة تدريب</small></span></a><div class="tr"><button data-a="libBack">رجوع</button></div></header>${TAPE}
 <main id="mn" class="libm"><div class="ph"><div><h1>الأنظمة واللوائح: قطاع العمل</h1><p class="sub">${LIB.length} مرجع من صفحة «اللوائح والأنظمة والأدلة» في موقع وزارة الموارد البشرية والتنمية الاجتماعية (آخر سحب ${libDate(LIB_DATE)}). الوصف مختصر للتعريف، والمرجع هو النص الرسمي.</p></div></div>
 <div class="srch">${ic('search')}<input type="text" data-q="1" placeholder="ابحث في الأنظمة واللوائح" aria-label="ابحث في الأنظمة واللوائح"></div>
 <div class="seg" role="group" aria-label="نوع المرجع" style="margin-top:12px">${tabs.map(([k,l])=>`<button data-a="libK" data-x="${k}" class="${LIBK===k?'on':''}" aria-pressed="${LIBK===k}">${l} (${k==='all'?LIB.length:LIB.filter(i=>i.k===k).length})</button>`).join('')}</div>
 <div class="libl">${list.map(card).join('')}</div>
 <p class="note" style="margin-top:14px">أزرار الخدمات تفتح الخدمة المرتبطة داخل المحاكي (الربط في المحاكي). وإذا طلبت دخول، بعد ما تدخل ترجع لها تلقائياً. للأحدث دايماً راجع <a href="${LIB_BASE.slice(0,-1)}" target="_blank" rel="noopener noreferrer">صفحة الوزارة</a>.</p>
 <p class="foot">محاكاة تعليمية. العناوين والتواريخ والروابط من موقع الوزارة الرسمي، والخدمات المرتبطة ببيانات وهمية.</p></main>`}
A.libK=x=>{LIBK=['all','n','l'].includes(x)?x:'all'};
A.libBack=()=>{if(history.length>1)history.back();else location.hash=''};
document.head.insertAdjacentHTML('beforeend','<style>.libm{max-width:1000px;margin:0 auto}.libl{display:grid;gap:10px}.libm .sv{display:block}.libm .sv[hidden]{display:none}.libi .lh{display:flex;gap:8px;align-items:flex-start;justify-content:space-between}.libi .lh b{font-size:15.5px}.libi p{margin:8px 0 0;font-size:14px}.libi .lr{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}.libi .lr .b{font-size:13px;padding:6px 10px}</style>');
document.addEventListener('click',ev=>{const a=ev.target.closest&&ev.target.closest('[data-lg]');if(a){try{sessionStorage.setItem(LIB_GO,a.dataset.lg)}catch(e){}}},true);
addEventListener('hashchange',()=>{const d=document.querySelector('#lnk details');if(d)d.open=false});
const _rLIB=render;render=function(){if(/^#lib(\/|$)/.test(location.hash)){const app=$('#app');if(app)app.innerHTML=vLib();return}
 const out=_rLIB();if(!ST){let g=null;try{g=sessionStorage.getItem(LIB_GO)}catch(e){}
  const a=libGoNext(g,window.LN_PL,location.hash,!!S.auth);if(a){try{sessionStorage.removeItem(LIB_GO)}catch(e){}if(a==='go')location.replace(g.slice(g.indexOf('#')))}}
 return out};
// مداخل المكتبة: قائمة «المنصات» في كل الصفحات، وقائمة قوى أعمال
LN_MENU.push(['#lib','مكتبة الأنظمة واللوائح']);
(function(){const nv=document.querySelector('#lnk nav');if(nv&&!nv.querySelector('a[href="#lib"]'))nv.insertAdjacentHTML('beforeend','<a href="#lib">مكتبة الأنظمة واللوائح</a>')})();
BNAV.push(['lib','الأنظمة واللوائح','scale']);

// ---- self-test ----
const _q21st=selftest2;selftest2=function(o,T){_q21st(o,T);const S0=S,r={},go=f=>{try{f()}catch(e){r.err=(r.err||'')+e.message+'; '}};
 T('lib.view',vLib);
 go(()=>{r.n=LIB.length===18&&LIB.filter(i=>i.k==='n').length===2;
  r.fields=LIB.every(i=>i.t&&i.c&&i.x&&/^\d{4}-\d{2}-\d{2}$/.test(i.d)&&i.s&&libUrl(i).startsWith(LIB_BASE)&&!/\s/.test(libUrl(i))&&!/undefined/.test(libDate(i.d)));
  r.rel=LIB.every(i=>i.r.every(x=>LN_FILES[x[0]]&&LIB_PN[x[0]]&&libRouteOk(x[0],x[1])))&&LIB.filter(i=>i.r.length).length===7;
  const h=vLib();r.html=LIB.every(i=>h.includes(esc(i.t)))&&h.includes('class="tape"')&&h.includes('محاكاة')&&(h.match(/data-lg=/g)||[]).length===11;
  A.libK('n');r.tabN=(vLib().match(/class="sv libi"/g)||[]).length===2;A.libK('l');r.tabL=(vLib().match(/class="sv libi"/g)||[]).length===16;A.libK('zz');r.tabAll=LIBK==='all';
  r.menu=LN_MENU.some(m=>m[0]==='#ai'); // من 2026-12-24 المساعد زر عائم (q45) مو في BNAV // من 2026-12-17 المكتبة داخل المساعد (q27)S.auth={acct:'biz',uid:'1000000902'};r.shell=shell('<p>x</p>').includes('<p>x</p>');
  r.go=libGoNext('qiwa#svc/contracts','qiwa','#home',true)==='go'&&libGoNext('qiwa#svc/contracts','qiwa','#svc/contracts',true)==='clear'&&libGoNext('qiwa#svc/contracts','qiwa','#login',false)===''
   &&libGoNext('mq#m/res','qiwa','#home',true)==='clear'&&libGoNext('cc#c/x','cc','#c/est',true)===''&&libGoNext('md#d/pay','md','#d/home',true)==='go'&&libGoNext(null,'qiwa','#home',true)==='';
  r.href=libHref(window.LN_PL,'x')==='#x'&&/\.html#y$/.test(libHref(window.LN_PL==='mq'?'qiwa':'mq','y'))});
 o.lib=r;Object.keys(r).forEach(k=>T('lib.'+k,()=>{if(k==='err'||!r[k])throw new Error(k==='err'?r.err:'failed');return 'ok'.repeat(20)}));LIBK='all';S=S0};

// ===== q22.js: المكتبة الذكية: مساعد البحث والقرار والتدريب (نظام العمل ولوائحه) =====
// البيانات في libdata.js وتنحمل أول ما تنفتح المكتبة. المصدر ملفات وزارة الموارد البشرية الرسمية (سحب 2026-12-14).
// الخلاصات والحاسبات للتدريب، والمرجع النص الرسمي. مراجع q21 (LIB) تظهر في تبويب «الإجراءات والأدلة».
let LBV='ask',LBQ='',LBT=null,LBS='law',LBLQ='',LBVK='org',LBVG='all',LBVQ='',LBW=0,LBZ=null,LBF={i:0,show:false},LBE=null,LBX=null,LBLD=0,LBDOC='';
const LB_CAT={a:'فئة أ (50 عاملاً فأكثر)',b:'فئة ب (21 إلى 49)',c:'فئة ج (20 فأقل)'},LB_SK='ln-lib-quiz';
function lbCat(n){n=+n||0;return n>=50?'a':n>=21?'b':n>=1?'c':''}
const lbN=v=>v==null?'لا ينطبق':Number(v).toLocaleString('en-US');
const lbK=k=>String(k).replace(/م(\d?)$/,(m,d)=>' مكرر'+(d?' '+d:''));
const lbAN=s=>String(s||'').replace(/[\u064B-\u0652\u0670\u0640]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/ؤ/g,'و').replace(/ئ/g,'ي').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).toLowerCase();
const LB_STOP=new Set('في من على عن الي الى هل ما ماذا وش ايش كم متى اذا لو مع او ثم هو هي ان انه عند لي له لها يبي ابي ابغي ابغى ودي يعني بس كيف وين اللي الذي التي ذلك هذا هذه كل اي عشان لازم يحق حق حقه صاحب العمل عمل عامل العامل موظف الموظف موظفه المنشاه منشاه شي يصير يكون قد لا لم لن تم بعد قبل حتي ولا يا وهو وهي'.split(' '));
const LB_SYN={استقال:'استقال',يستقيل:'استقال',استقالته:'استقال',استقلت:'استقال',طرد:'فصل فسخ',فنش:'فصل انهاء',تفنيش:'فصل انهاء',راتب:'اجر',رواتب:'اجر',معاش:'اجر',خصم:'حسم',خصومات:'حسم',سلفه:'قرض',دوام:'ساعات',تاخير:'تاخر',متاخر:'تاخر',غاب:'غياب',تغيب:'غياب',انقطع:'انقطاع غياب',حامل:'حمل وضع',ولاده:'وضع مولود',امومه:'وضع',اوفرتايم:'اضافي',اوفر:'اضافي',overtime:'اضافي',بروبيشن:'تجربه',سعوده:'توطين',تحرش:'تعديات',سكليف:'مرضيه',عقوبه:'عقوب جزاء غرام',غرامه:'غرام مخالف',مخالفه:'مخالف',عطله:'اجاز عطل',خبره:'شهاده خدمه',فيزا:'تاشير',تاشيره:'تاشير',اقامه:'اقام رخص'};
function lbTok(q){const out=[];lbAN(q).split(/[^\u0621-\u064a0-9a-z]+/).forEach(w=>{if(!w||LB_STOP.has(w))return;
 if(LB_SYN[w]){out.push(...LB_SYN[w].split(' '));return}
 let s=w.replace(/^(وال|بال|كال|فال|لل|ال|و)(?=...)/,'');if(LB_SYN[s]){out.push(...LB_SYN[s].split(' '));return}
 const t=s.replace(/(ات|ون|ين|ها|هم|ه)$/,'');s=t.length>=3?t:s;if(s.length>=2&&!LB_STOP.has(s))out.push(s)});return [...new Set(out)]}
function lbIndex(){if(LBX||!window.LIBD)return;const D=LIBD,X=[],add=(ty,id,ti,tx,w)=>X.push({ty,id,ti,nt:lbAN(ti),n:lbAN(ti+' '+tx),w:w||1});
 D.topics.forEach(t=>add('tp',t.id,t.t,t.k+' '+t.s.join(' ')+' '+t.d.join(' '),3));
 D.law.forEach(a=>add('law',a.k,'المادة '+lbK(a.k)+' من نظام العمل',a.t));
 D.reg.forEach(a=>add('reg',a.k,'المادة '+lbK(a.k)+' من اللائحة التنفيذية',a.t));
 D.insp.forEach(a=>add('insp',a.k,'المادة '+a.k+' من لائحة تفتيش العمل',a.t));
 D.viol.forEach(v=>add('viol',String(v.n),'بند '+v.n+' في جدول المخالفات',v.t,1.5));
 D.pen.forEach(p=>add('pen',p.s+'|'+p.n,'جزاء: '+p.s+' '+p.n,p.t,1.5));
 D.faq.forEach((f,i)=>add('faq',String(i),f.q,f.a,2));
 [['settle',D.settle],['jobs',D.jobs],['levy',D.levy]].forEach(([id,d])=>add('doc',id,d.t,d.b.join(' '),1.5));
 Object.entries(D.idx).forEach(([k,v])=>v.forEach((x,i)=>add('idx',k+'|'+i,x.t,'')));
 LIB.forEach((x,i)=>add('ref',String(i),x.t,x.x));LBX=X}
// قاعدة ذكية: التأخر بالدقائق والغياب بالأيام ← بند الجزاء في النموذج الموحد
function lbRule(nq){const num=+((nq.match(/(\d{1,3})/)||[])[1]||0);
 if(/تاخر|تاخير|متاخر/.test(nq)&&/دقيق|ساعه|ساعتين/.test(nq)){const mins=/ساعتين/.test(nq)?120:(/ساعه/.test(nq)&&!/دقيق/.test(nq)?(num||1)*60:num);if(!mins)return null;const blk=/عطل|تعطيل/.test(nq);
  return {s:'مواعيد العمل',n:mins<=15?(blk?2:1):mins<=30?(blk?4:3):mins<=60?(blk?6:5):7,why:'تأخر '+mins+' دقيقة'+(mins<=60?(blk?' مع تعطيل عمال آخرين':' بدون تعطيل عمال آخرين'):'')}}
 if(/غياب|غاب|تغيب|انقطع|انقطاع/.test(nq)&&/يوم|ايام/.test(nq)){const d=num||(/يومين/.test(nq)?2:/يوم/.test(nq)?1:0),sep=/متقطع|متفرق/.test(nq);if(!d)return null;
  const n=sep?(d>30?16:0):d===1?11:d<=6?12:d<=10?13:d<=14?14:15;return n?{s:'مواعيد العمل',n,why:'غياب '+d+(d<=10&&d>2?' أيام':' يوم')+(sep?' متقطع':d>1?' متصل':'')}:null}
 return null}
function lbSearch(q){lbIndex();const r={toks:lbTok(q),art:null,top:null,rule:null,g:{}};if(!LBX)return r;const nq=lbAN(q).trim();
 const m=nq.match(/(?:الماده|ماده)\s*(\d{1,3})(\s*مكرر)?/)||nq.match(/^م?\s*(\d{1,3})(\s*مكرر)?$/);
 if(m)r.art=LIBD.law.find(a=>a.k===m[1]+(m[2]?'م':''))||null;
 r.rule=lbRule(nq);const T=r.toks;if(!T.length)return r;
 const sc=X=>{let s=0,hit=0;T.forEach(t=>{const a=X.nt.includes(t),c=X.n.split(t).length-1;if(a||c)hit++;s+=(a?4:0)+Math.min(c,3)});return hit?s*X.w*(hit/T.length)**2+(nq.length>4&&X.n.includes(nq)?6:0):0};
 const all=LBX.map(X=>({X,s:sc(X)})).filter(z=>z.s>0).sort((a,b)=>b.s-a.s);all.forEach(z=>(r.g[z.X.ty]=r.g[z.X.ty]||[]).push(z.X));
 const tp=all.find(z=>z.X.ty==='tp');if(tp&&tp.s>=4)r.top=LIBD.topics.find(t=>t.id===tp.X.id);return r}
function lbEos(y,mo,w,why){const t=(+y||0)+(+mo||0)/12,W=+w||0,full=W*(0.5*Math.min(t,5)+Math.max(0,t-5));
 if(why==='a80')return 0;if(why==='res')return Math.round(t<2?0:t<=5?full/3:t<10?full*2/3:full);return Math.round(full)}
// ---- أجزاء العرض ----
const lbLnk=(a,x,l)=>`<button class="lnk" data-a="${a}" data-x="${esc(x)}">${l}</button>`;
function lbArtLabel(src,k){return src==='law'?'المادة '+lbK(k)+' (النظام)':src==='reg'?'المادة '+lbK(k)+' (اللائحة)':'المادة '+k+' (التفتيش)'}
function lbArtLi(src,k){const a=LIBD[src].find(x=>x.k===k);return a?`<li>${lbLnk('libArt',src+':'+k,lbArtLabel(src,k))} <span class="sub">${esc(a.t.slice(0,110))}…</span></li>`:''}
function lbFines(v){const c=lbCat(LBW),f=[['c','ج'],['b','ب'],['a','أ']];return (c?`${LB_CAT[c]}: <b>${lbN(v[c])}</b>`:f.map(([k,l])=>`فئة ${l}: ${lbN(v[k])}`).join(' · '))+(v.m?` · تتعدد بتعدد ${esc(v.m)}`:'')}
function lbViolLine(v){return `<b>بند ${v.n}:</b> ${esc(v.t)} <span class="chip ${v.g?'r':'n'}">${v.g?'جسيمة':'غير جسيمة'}</span><br><small>${lbFines(v)} ريال</small>`}
function lbPenTxt(p){return p.p[1]===''?esc(p.p[0]):['أول مرة','ثاني مرة','ثالث مرة','رابع مرة'].map((l,i)=>l+': '+esc(p.p[i])).join(' · ')}
function lbPenLine(p){return `<b>${esc(p.t)}</b> <span class="chip n">${esc(p.s)} ${p.n}</span><br><small>${lbPenTxt(p)}${p.x?' · '+esc(p.x):''}</small>`}
function lbPenTable(rows){return `<div class="sc"><table><thead><tr><th>م</th><th>المخالفة</th><th>أول مرة</th><th>ثاني مرة</th><th>ثالث مرة</th><th>رابع مرة</th></tr></thead><tbody>${rows.map(p=>`<tr><td>${p.n}</td><td>${esc(p.t)}${p.x?`<br><small>${esc(p.x)}</small>`:''}</td>${p.p[1]===''?`<td colspan="4">${esc(p.p[0])}</td>`:p.p.map(x=>`<td>${esc(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`}
function lbViolTable(rows){const c=lbCat(LBW),h=k=>c===k?' class="hl"':'';return `<div class="sc"><table><thead><tr><th>بند</th><th>المخالفة</th><th>التصنيف</th><th${h('c')}>فئة ج</th><th${h('b')}>فئة ب</th><th${h('a')}>فئة أ</th><th>تتعدد بتعدد</th></tr></thead><tbody>${rows.map(v=>`<tr><td>${v.n}</td><td>${esc(v.t)}</td><td><span class="chip ${v.g?'r':'n'}">${v.g?'جسيمة':'غير جسيمة'}</span></td><td${h('c')}>${lbN(v.c)}</td><td${h('b')}>${lbN(v.b)}</td><td${h('a')}>${lbN(v.a)}</td><td>${esc(v.m||'-')}</td></tr>`).join('')}</tbody></table></div><p class="note">الغرامات بالريال. ${c?'العمود المظلل فئة منشأتك.':'اكتب عدد عمال منشأتك عشان تتظلل فئتها.'}</p>`}
function lbSvc(sv){return sv.length?`<div class="lr">${sv.map(r=>`<a class="b" href="${libHref(r[0],r[1])}" data-lg="${r[0]}#${r[1]}">${LIB_PN[r[0]]}: ${esc(r[2])}</a>`).join('')}</div>`:''}
function lbTopicCard(t,short){const D=LIBD,nums=t.a.map(k=>parseInt(k)),regs=D.reg.filter(r=>nums.includes(r.law)),V=t.v.map(n=>D.viol.find(v=>v.n===n)),P=t.p.map(([s,n])=>D.pen.find(p=>p.s===s&&p.n===n));
 return `<div class="card lbhit"><h3>${esc(t.t)}</h3><p class="lbh">الخلاصة</p><ul class="lbl2">${t.s.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>
 <p class="lbh">وش تسوي</p><ol class="lbl2">${t.d.map(x=>`<li>${esc(x)}</li>`).join('')}</ol>
 ${t.a.length?`<p class="lbh">المواد</p><div class="lr">${t.a.map(k=>lbLnk('libArt','law:'+k,'م'+lbK(k))).join(' · ')}${regs.length?' · اللائحة: '+regs.slice(0,short?4:20).map(r=>lbLnk('libArt','reg:'+r.k,'م'+lbK(r.k))).join(' · '):''}</div>`:''}
 ${V.length?`<p class="lbh">المخالفة والغرامة على المنشأة</p><ul class="lbl2">${V.slice(0,short?3:20).map(v=>`<li>${lbViolLine(v)}</li>`).join('')}</ul>`:''}
 ${P.length?`<p class="lbh">جزاءات العامل (النموذج الموحد)</p><ul class="lbl2">${P.map(p=>`<li>${lbPenLine(p)}</li>`).join('')}</ul>`:''}
 ${t.sv.length?`<p class="lbh">نفّذها في المحاكي</p>${lbSvc(t.sv)}`:''}
 <div class="lr" style="margin-top:12px">${short?`<button class="b" data-a="libTp" data-x="${t.id}">افتح الموضوع</button>`:''}<button class="b pri" data-a="libQz" data-x="${t.id}">اختبر نفسك (${t.q.length})</button></div></div>`}
function lbRes(){if(!LBQ.trim())return `<p class="note">اكتب سؤالك بكلامك، وتطلع لك الخلاصة والمواد والمخالفات والجزاءات المرتبطة.</p>`;
 const r=lbSearch(LBQ),D=LIBD,G=r.g;let h='';
 if(r.rule){const p=D.pen.find(x=>x.s===r.rule.s&&x.n===r.rule.n);h+=`<div class="card lbhit"><h3>الجزاء المقترح (النموذج الموحد للائحة تنظيم العمل)</h3><p class="sub">${esc(r.rule.why)}</p>${lbPenTable([p])}<p class="note">المرجع لائحة تنظيم العمل المعتمدة لمنشأتك. وقبل الجزاء: بلّغ العامل كتابة، واسمع دفاعه، وخلّك خلال 30 يوماً من كشف المخالفة (المادتان 69 و71).</p></div>`}
 if(r.art)h+=`<div class="card lbhit"><h3>المادة ${lbK(r.art.k)} من نظام العمل</h3>${lbArtBody('law',r.art)}</div>`;
 if(r.top)h+=lbTopicCard(r.top,true);
 const sec=(ty,ttl,f,max)=>G[ty]&&G[ty].length?`<section class="lbg"><h3>${ttl} <small>(${G[ty].length})</small></h3><ul class="lbl2">${G[ty].slice(0,max||5).map(f).join('')}</ul></section>`:'';
 h+=sec('tp','مواضيع',x=>`<li>${lbLnk('libTp',x.id,esc(x.ti))}</li>`,4);
 h+=sec('law','مواد نظام العمل',x=>lbArtLi('law',x.id));
 h+=sec('reg','مواد اللائحة التنفيذية',x=>lbArtLi('reg',x.id),4);
 h+=sec('viol','مخالفات المنشأة (جدول الوزارة)',x=>`<li>${lbViolLine(D.viol.find(v=>String(v.n)===x.id))}</li>`,4);
 h+=sec('pen','جزاءات العمال',x=>{const [s,n]=x.id.split('|');return `<li>${lbPenLine(D.pen.find(p=>p.s===s&&String(p.n)===n))}</li>`},4);
 h+=sec('faq','من دليل استفسارات التعديلات',x=>{const f=D.faq[+x.id];return `<li><b>${esc(f.q)}</b><br>${esc(f.a)}</li>`},3);
 h+=sec('doc','الإجراءات والضوابط',x=>`<li>${lbLnk('libDoc',x.id,esc(x.ti))}</li>`,3);
 h+=sec('insp','لائحة تفتيش العمل',x=>lbArtLi('insp',x.id),3);
 h+=sec('idx','أدلة وقرارات في موقع الوزارة',x=>{const [k,i]=x.id.split('|'),it=D.idx[k][+i];return `<li><a href="${esc(it.u)}" target="_blank" rel="noopener noreferrer">${esc(it.t)} ↗</a></li>`},4);
 h+=sec('ref','المراجع',x=>{const it=LIB[+x.id];return `<li><a href="${libUrl(it)}" target="_blank" rel="noopener noreferrer">${esc(it.t)} ↗</a></li>`},3);
 return h||`<p class="note">ما لقيت نتيجة. جرّب كلمة ثانية، مثل «إجازة» أو «غياب» أو رقم المادة.</p>`}
function lbArtBody(src,a){const D=LIBD,doc=D.docs.find(d=>d.id===src),tx=esc(a.t).replace(/ (\d{1,2})\s*[.-] (?=\S)/g,'<br>$1. ').replace(/ ([أ-ي])\s*[.-] (?=\S)/g,'<br>$1- ');
 const regs=src==='law'?D.reg.filter(r=>r.law===a.n):[],tps=src==='law'?D.topics.filter(t=>t.a.includes(a.k)):[];
 return `${a.b?`<p class="sub">${esc(a.b)}${a.f?' · '+esc(a.f):''}</p>`:''}${src==='reg'&&a.law?`<p class="sub">تنفيذاً للمادة ${a.law} من النظام</p>`:''}<div class="artx">${tx}</div>
 ${regs.length?`<p class="lbh">مواد اللائحة التنفيذية لهذه المادة</p><div class="lr">${regs.map(r=>lbLnk('libArt','reg:'+r.k,'م'+lbK(r.k))).join(' · ')}</div>`:''}
 ${tps.length?`<p class="lbh">مواضيع مرتبطة</p><div class="lr">${tps.map(t=>lbLnk('libTp',t.id,esc(t.t))).join(' · ')}</div>`:''}
 ${doc?`<p class="note">${esc(doc.ref)}. <a href="${esc(doc.pdf)}" target="_blank" rel="noopener noreferrer">الملف الرسمي ↗</a></p>`:''}`}
function lbCalc(){const e=LBE;return `<div class="card"><h3>حاسبة مكافأة نهاية الخدمة (تقريبي)</h3><div class="row">
 <label>سنوات الخدمة<input id="leY" type="number" min="0" max="60" value="${e?e.y:''}"></label><label>وأشهر<input id="leM" type="number" min="0" max="11" value="${e?e.m:''}"></label>
 <label>آخر أجر شهري<input id="leW" type="number" min="0" value="${e?e.w:''}"></label>
 <label>سبب انتهاء العلاقة<select id="leR">${[['emp','إنهاء من صاحب العمل أو انتهاء العقد أو الاتفاق'],['res','استقالة العامل'],['fm','قوة قاهرة، أو العاملة خلال 6 أشهر من زواجها أو 3 من وضعها'],['a81','ترك العمل بالمادة 81'],['a80','فصل بالمادة 80']].map(([v,l])=>`<option value="${v}"${e&&e.r===v?' selected':''}>${l}</option>`).join('')}</select></label>
 <button class="b pri" data-a="libEos">احسب</button></div>
 ${e?`<p class="lbres"><b>المكافأة: ${lbN(e.v)} ريال</b><br><small>${esc(e.why)}</small></p>`:''}<p class="note">الحساب حسب المواد 84 و85 و87 و80، وما يشمل رصيد الإجازات ولا باقي المستحقات. للتدريب فقط.</p></div>
 <div class="card"><h3>فئة منشأتك في جدول المخالفات</h3><div class="row"><label>عدد العمال<input id="libw" type="number" min="0" value="${LBW||''}"></label><p class="lbres">${LBW?'<b>'+LB_CAT[lbCat(LBW)]+'</b>':'أ: 50 فأكثر · ب: 21 إلى 49 · ج: 20 فأقل'}</p></div></div>`}
function lbAsk(){const sug=['موظف يبي يستقيل','كم إجازة الوضع؟','عامل تأخر 20 دقيقة','غاب 3 أيام بدون عذر','مكافأة نهاية الخدمة','المادة 80','غرامة تشغيل بدون رخصة عمل','فترة التجربة','ساعات العمل في رمضان','تسوية المخالفة'];
 return `<div class="lbq"><label for="libq" class="lbl">اسأل أو ابحث بكلامك</label><div class="srch">${ic('search')}<input id="libq" type="search" value="${esc(LBQ)}" placeholder="مثلاً: موظف تأخر 20 دقيقة وش جزاؤه؟" autocomplete="off"></div>
 <div class="lbs">${sug.map(s=>`<button class="chip n" data-a="libSug" data-x="${esc(s)}">${esc(s)}</button>`).join('')}</div></div><div id="libres" aria-live="polite">${lbRes()}</div>${lbCalc()}`}
function lbTopics(){const D=LIBD;if(LBT){const t=D.topics.find(x=>x.id===LBT);if(t)return `<p>${lbLnk('libTp','','← كل المواضيع')}</p>${lbTopicCard(t,false)}`}
 return `<p class="sub">${D.topics.length} موضوع لأشهر قرارات الموارد البشرية. كل موضوع فيه الخلاصة والخطوات والمواد والغرامات والخدمة في المحاكي.</p><div class="tpg">${D.topics.map(t=>`<button data-a="libTp" data-x="${t.id}"><b>${esc(t.t)}</b><small>${esc(t.s[0].slice(0,95))}…</small></button>`).join('')}</div>`}
function lbLawList(){const D=LIBD,src=LBS,list=D[src],q=lbAN(LBLQ.trim());
 if(q){const num=/^\d{1,3}$/.test(q),rows=list.filter(a=>num?String(a.n)===q:lbAN(a.t).includes(q));return rows.length?`<ul class="lbl2">${rows.slice(0,80).map(a=>lbArtLi(src,a.k)).join('')}</ul><p class="note">${rows.length} مادة.</p>`:'<p class="note">ما فيه مادة تطابق.</p>'}
 if(src!=='law')return `<ul class="lbl2">${list.map(a=>lbArtLi(src,a.k)).join('')}</ul>`;
 const G=[];list.forEach(a=>{const g=G.find(x=>x.b===a.b);g?g.a.push(a):G.push({b:a.b,a:[a]})});
 return G.map(g=>`<details><summary>${esc(g.b||'مواد')} (${g.a.length})</summary><ul class="lbl2">${g.a.map(a=>lbArtLi('law',a.k)).join('')}</ul></details>`).join('')}
function lbLaw(){const D=LIBD,doc=D.docs.find(d=>d.id===LBS);
 return `<div class="seg" role="group" aria-label="المصدر">${[['law','نظام العمل',D.law.length],['reg','اللائحة التنفيذية',D.reg.length],['insp','لائحة تفتيش العمل',D.insp.length]].map(([k,l,n])=>`<button data-a="libLS" data-x="${k}" class="${LBS===k?'on':''}" aria-pressed="${LBS===k}">${l} (${n})</button>`).join('')}</div>
 <p class="note">${esc(doc.ref)}. <a href="${esc(doc.pdf)}" target="_blank" rel="noopener noreferrer">الملف الرسمي ↗</a></p>
 <div class="srch">${ic('search')}<input id="libll" type="search" value="${esc(LBLQ)}" placeholder="رقم المادة أو كلمة" aria-label="ابحث في المواد"></div><div id="libll-list">${lbLawList()}</div>
 ${LBS==='reg'?`<p class="lbh">ملاحق اللائحة التنفيذية</p><ul class="lbl2">${D.ann.map(a=>`<li>ملحق ${a.n}: ${esc(a.t)}</li>`).join('')}</ul><p class="note">جداول الجزاءات من الملحق 1 تحت تبويب «المخالفات والجزاءات».</p>`:''}`}
function lbViolRows(){const q=lbAN(LBVQ.trim());return LIBD.viol.filter(v=>(LBVG==='all'||(LBVG==='g')===!!v.g)&&(!q||lbAN(v.t).includes(q)))}
function lbViol(){const D=LIBD,doc=D.docs.find(d=>d.id==='viol');
 const head=`<div class="seg" role="group">${[['org','مخالفات المنشأة (جدول الوزارة)'],['emp','جزاءات العمال (لائحة تنظيم العمل)']].map(([k,l])=>`<button data-a="libVK" data-x="${k}" class="${LBVK===k?'on':''}" aria-pressed="${LBVK===k}">${l}</button>`).join('')}</div>`;
 if(LBVK==='emp')return head+`<p class="note">من النموذج الموحد للائحة تنظيم العمل (الملحق 1 في اللائحة التنفيذية). النسب من الأجر اليومي، وتتصاعد بتكرار المخالفة.</p>`+['مواعيد العمل','تنظيم العمل','سلوك العامل'].map(s=>`<h3 class="lbh2">مخالفات تتعلق بـ${s}</h3>${lbPenTable(D.pen.filter(p=>p.s===s))}`).join('');
 return head+`<p class="note">${esc(doc.ref)}، القسم (أ) المخالفات العامة لكافة الأنشطة (${D.viol.length} بند). <a href="${esc(doc.pdf)}" target="_blank" rel="noopener noreferrer">ملف القرار ↗</a></p>
 <div class="row"><label>عدد عمال منشأتك<input id="libw" type="number" min="0" value="${LBW||''}"></label><p class="lbres">${LBW?'<b>'+LB_CAT[lbCat(LBW)]+'</b>':''}</p></div>
 <div class="seg" role="group" style="margin-top:10px">${[['all','الكل'],['g','جسيمة'],['n','غير جسيمة']].map(([k,l])=>`<button data-a="libVG" data-x="${k}" class="${LBVG===k?'on':''}" aria-pressed="${LBVG===k}">${l}</button>`).join('')}</div>
 <div class="srch" style="margin-top:10px">${ic('search')}<input id="libvq" type="search" value="${esc(LBVQ)}" placeholder="ابحث في المخالفات" aria-label="ابحث في المخالفات"></div><div id="libvt">${lbViolTable(lbViolRows())}</div>
 <p class="note">الجدول فيه أقسام ثانية لأنشطة محددة ما نقلناها: ${D.violOther.map(esc).join('، ')}. الأوصاف منقولة من القرار مع اختصار بسيط في الصياغة.</p>`}
function lbDocs(){const D=LIBD,card=(id,d,extra)=>`<div class="card${LBDOC===id?' lbhit':''}" id="lbd-${id}"><h3>${esc(d.t)}</h3><p class="sub">${esc(d.ref)}</p><ul class="lbl2">${d.b.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>${extra||''}${lbDocLinks(id)}</div>`;
 const lv=D.levy,ix=[['procedure','الإجراءات'],['violations','المخالفات'],['evidence','الأدلة'],['decisions','القرارات الوزارية'],['regulation','اللوائح'],['system','الأنظمة']];
 return `<p class="sub">ملفات الوزارة اللي سحبناها، وفهرس باقي الأدلة والقرارات لقطاع العمل.</p>
 ${card('settle',D.settle)}${card('jobs',D.jobs)}${card('levy',lv,`<div class="sc"><table><thead><tr><th>مدة الرخصة</th><th>رسوم الرخصة</th><th>المقابل المالي (الوافدون مساوون للسعوديين أو أقل)</th><th>المقابل المالي (الوافدون أكثر)</th></tr></thead><tbody>${lv.rows.map(r=>`<tr><td>${r[0]} أشهر</td><td>${lbN(r[1])}</td><td>${lbN(r[2])}</td><td>${lbN(r[3])}</td></tr>`).join('')}</tbody></table></div><p class="note">${esc(lv.note)}</p>`)}
 <details${LBDOC==='faq'?' open':''}><summary>دليل استفسارات تعديلات نظام العمل 2025 (${D.faq.length} سؤال)</summary><ul class="lbl2">${D.faq.map(f=>`<li><b>${esc(f.q)}</b><br>${esc(f.a)}</li>`).join('')}</ul>${lbDocLinks('faq')}</details>
 <details><summary>التنظيم الموحد لبيئة العمل في منشآت القطاع الخاص (النص)</summary>${D.env.map(p=>`<p>${esc(p)}</p>`).join('')}${lbDocLinks('env')}</details>
 <details><summary>الملفات الرسمية (${D.docs.length})</summary><ul class="lbl2">${D.docs.map(d=>`<li><b>${esc(d.t)}</b>: ${esc(d.ref)}. ${lbDocLinks(d.id)}</li>`).join('')}</ul></details>
 ${ix.map(([k,l])=>D.idx[k]&&D.idx[k].length?`<details><summary>فهرس ${l} في موقع الوزارة (${D.idx[k].length})</summary><ul class="lbl2">${D.idx[k].map(x=>`<li><a href="${esc(x.u)}" target="_blank" rel="noopener noreferrer">${esc(x.t)} ↗</a></li>`).join('')}</ul></details>`:'').join('')}
 <details><summary>المراجع المربوطة بالمحاكي (${LIB.length})</summary><ul class="lbl2">${LIB.map(i=>`<li><b>${esc(i.t)}</b> <span class="chip n">${i.c}</span><br><small>${esc(i.x)}</small><div class="lr"><a class="b" href="${libUrl(i)}" target="_blank" rel="noopener noreferrer">النص الرسمي ↗</a>${lbSvc(i.r.map(r=>[r[0],r[1],r[2]]))}</div></li>`).join('')}</ul></details>
 <p class="note">آخر سحب من موقع الوزارة ${esc(D.pulled)}. للأحدث دايماً راجع <a href="${LIB_BASE.slice(0,-1)}" target="_blank" rel="noopener noreferrer">صفحة الوزارة</a>.</p>`}
function lbDocLinks(id){const d=LIBD.docs.find(x=>x.id===id);return d?`<p class="note"><a href="${esc(d.pg)}" target="_blank" rel="noopener noreferrer">صفحة الوزارة ↗</a> · <a href="${esc(d.pdf)}" target="_blank" rel="noopener noreferrer">الملف ↗</a></p>`:''}
function lbStore(v){try{if(v===undefined)return JSON.parse(localStorage.getItem(LB_SK)||'null');localStorage.setItem(LB_SK,JSON.stringify(v))}catch(e){return null}}
function lbQuiz(src){const T=LIBD.topics,pool=[];T.filter(t=>src==='all'||t.id===src).forEach(t=>t.q.forEach(q=>pool.push({q:q[0],o:q[1],why:q[2],tp:t.id})));
 for(let i=pool.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]]}
 const qs=pool.slice(0,src==='all'?10:pool.length).map(x=>{const o=x.o.map((t,i)=>({t,ok:i===0}));for(let i=o.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[o[i],o[j]]=[o[j],o[i]]}return {...x,o,a:o.findIndex(z=>z.ok)}});
 return {src,qs,i:0,sc:0,pick:null}}
function lbTrain(){const D=LIBD,st=lbStore(),Z=LBZ;let h='';
 if(Z&&Z.i<Z.qs.length){const q=Z.qs[Z.i],p=Z.pick;
  h=`<div class="card qz"><p class="sub">سؤال ${Z.i+1} من ${Z.qs.length} · الصح ${Z.sc}</p><h3>${esc(q.q)}</h3>${q.o.map((o,i)=>`<button class="opt${p!=null?(i===q.a?' ok':i===p?' bad':''):''}" data-a="libQa" data-x="${i}"${p!=null?' disabled':''}>${esc(o.t)}</button>`).join('')}
  ${p!=null?`<p class="lbres"><b>${p===q.a?'صح.':'مو صح.'}</b> ${esc(q.why)}</p><div class="lr"><button class="b pri" data-a="libQn">${Z.i+1<Z.qs.length?'السؤال التالي':'النتيجة'}</button>${lbLnk('libTp',q.tp,'افتح الموضوع')}</div>`:''}<div class="lr"><button class="b" data-a="libQx">إنهاء الاختبار</button></div></div>`}
 else if(Z){h=`<div class="card qz"><h3>نتيجتك: ${Z.sc} من ${Z.qs.length}</h3><p class="sub">${Z.sc===Z.qs.length?'ممتاز، كلها صح.':Z.sc>=Z.qs.length*0.7?'زين، راجع اللي غلطت فيه.':'راجع المواضيع وجرب مرة ثانية.'}</p><div class="lr"><button class="b pri" data-a="libQz" data-x="all">اختبار جديد</button><button class="b" data-a="libQx">رجوع</button></div></div>`}
 else h=`<div class="card"><h3>اختبار سريع</h3><p class="sub">10 أسئلة عشوائية من ${D.topics.length} موضوع (${D.topics.reduce((s,t)=>s+t.q.length,0)} سؤال).${st?' آخر نتيجة: '+st.last+' من '+st.n+'، وأعلى نتيجة: '+st.best+'.':''}</p><div class="lr"><button class="b pri" data-a="libQz" data-x="all">ابدأ الاختبار</button></div></div>`;
 const f=D.faq[LBF.i%D.faq.length];
 return h+`<div class="card"><h3>بطاقات مراجعة: تعديلات نظام العمل 2025</h3><p class="sub">بطاقة ${LBF.i%D.faq.length+1} من ${D.faq.length}</p><button class="fc" data-a="libFc" data-x="flip" aria-label="اقلب البطاقة"><b>${esc(f.q)}</b>${LBF.show?`<span>${esc(f.a)}</span>`:'<small>اضغط عشان تشوف الجواب</small>'}</button>
 <div class="lr"><button class="b" data-a="libFc" data-x="prev">السابقة</button><button class="b" data-a="libFc" data-x="next">التالية</button></div></div>`}
function lbShell(body){const tabs=[['ask','اسأل المكتبة'],['topics','المواضيع'],['law','المواد'],['viol','المخالفات والجزاءات'],['docs','الإجراءات والأدلة'],['train','التدريب']];
 return `<header class="top"><a class="brand" href="#lib"><span class="logo">ن</span><span><b>مكتبة الأنظمة واللوائح</b><small>محاكاة، بيئة تدريب</small></span></a><div class="tr"><button data-a="libBack">رجوع</button></div></header>${TAPE}
 <main id="mn" class="libm"><div class="ph"><div><h1>مكتبة الأنظمة واللوائح</h1><p class="sub">مساعدك في نظام العمل ولوائحه: ابحث بكلامك، وخذ القرار، وتدرّب. المصدر ملفات وزارة الموارد البشرية الرسمية.</p></div></div>
 <div class="seg lbt" role="tablist" aria-label="أقسام المكتبة">${tabs.map(([k,l])=>`<button role="tab" data-a="libV" data-x="${k}" class="${LBV===k?'on':''}" aria-selected="${LBV===k}">${l}</button>`).join('')}</div>${body}
 <p class="foot">محاكاة تعليمية. النصوص والأرقام من ملفات الوزارة الرسمية، والخلاصات والحاسبات للتدريب. للقرار النهائي ارجع للنص الرسمي.</p></main>`}
function vLib2(){if(!window.LIBD)return lbShell(`<div class="card"><p>${LBLD===3?'تعذّر تحميل ملف المكتبة (libdata.js). تأكد إنه موجود جنب صفحات المحاكي، وحدّث الصفحة.':'جاري تحميل المكتبة…'}</p></div>`);
 lbIndex();return lbShell(LBV==='topics'?lbTopics():LBV==='law'?lbLaw():LBV==='viol'?lbViol():LBV==='docs'?lbDocs():LBV==='train'?lbTrain():lbAsk())}
function libLoad(){if(window.LIBD||LBLD===1)return;LBLD=1;const s=document.createElement('script');s.src='libdata.js';s.onload=()=>{LBLD=2;if(/^#lib/.test(location.hash))render()};s.onerror=()=>{LBLD=3;if(/^#lib/.test(location.hash))render()};document.head.appendChild(s)}
if(location.hash==='#selftest'&&!window.LIBD)document.write('<script src="libdata.js"><\/script>');
// ---- الأفعال ----
A.libV=x=>{LBV=['ask','topics','law','viol','docs','train'].includes(x)?x:'ask';LBT=null;LBDOC=''};
A.libSug=x=>{LBQ=x;LBV='ask'};
A.libTp=x=>{LBV='topics';LBT=x||null;setTimeout(()=>scrollTo(0,0),0)};
A.libLS=x=>{LBS=['law','reg','insp'].includes(x)?x:'law';LBLQ=''};
A.libVK=x=>{LBVK=x==='emp'?'emp':'org'};A.libVG=x=>{LBVG=['g','n'].includes(x)?x:'all'};
A.libDoc=x=>{LBV='docs';LBDOC=x;setTimeout(()=>{const e=document.getElementById('lbd-'+x);if(e)e.scrollIntoView({block:'start'})},30)};
A.libArt=x=>{const [src,k]=String(x).split(':'),a=window.LIBD&&LIBD[src]&&LIBD[src].find(z=>z.k===k);if(a)modal(`<h3>${lbArtLabel(src,k)}</h3><div class="libm">${lbArtBody(src,a)}</div>`,[['إغلاق',()=>{}]])};
A.libEos=()=>{const v=id=>(document.getElementById(id)||{}).value,y=+v('leY')||0,m=+v('leM')||0,w=+v('leW')||0,r=v('leR')||'emp',t=y+m/12;
 const lab={emp:'مكافأة كاملة (المادة 84)',res:t<2?'أقل من سنتين في الاستقالة: ما فيه مكافأة (المادة 85)':t<=5?'استقالة من سنتين إلى 5 سنوات: ثلث المكافأة (المادة 85)':t<10?'استقالة من 5 إلى 10 سنوات: ثلثا المكافأة (المادة 85)':'استقالة بعد 10 سنوات: كاملة (المادة 85)',fm:'كاملة (المادة 87)',a81:'كاملة، لأن العامل يحتفظ بحقوقه (المادة 81)',a80:'الفصل بالمادة 80 بدون مكافأة'}[r];
 LBE={y,m,w,r,v:lbEos(y,m,w,r),why:lab+'. الأساس: نصف شهر عن كل سنة من أول 5 سنوات، وشهر عن كل سنة بعدها، على آخر أجر.'}};
A.libQz=x=>{LBV='train';LBZ=lbQuiz(LIBD.topics.some(t=>t.id===x)?x:'all')};
A.libQa=x=>{const Z=LBZ;if(!Z||Z.pick!=null)return;Z.pick=+x;if(Z.pick===Z.qs[Z.i].a)Z.sc++};
A.libQn=()=>{const Z=LBZ;if(!Z)return;Z.i++;Z.pick=null;if(Z.i>=Z.qs.length){const st=lbStore()||{best:0};lbStore({last:Z.sc,n:Z.qs.length,best:Math.max(st.best||0,Z.sc)})}};
A.libQx=()=>{LBZ=null};
A.libFc=x=>{const n=LIBD.faq.length;if(x==='flip')LBF.show=!LBF.show;else{LBF.i=(LBF.i+(x==='prev'?n-1:1))%n;LBF.show=false}};
let LB_T=0;
document.addEventListener('input',e=>{const id=e.target&&e.target.id;if(!window.LIBD)return;
 if(id==='libq'){LBQ=e.target.value;clearTimeout(LB_T);LB_T=setTimeout(()=>{const o=document.getElementById('libres');if(o)o.innerHTML=lbRes()},220)}
 else if(id==='libll'){LBLQ=e.target.value;const o=document.getElementById('libll-list');if(o)o.innerHTML=lbLawList()}
 else if(id==='libvq'){LBVQ=e.target.value;const o=document.getElementById('libvt');if(o)o.innerHTML=lbViolTable(lbViolRows())}});
document.addEventListener('change',e=>{if(e.target&&e.target.id==='libw'){LBW=Math.max(0,+e.target.value||0);render()}});
document.head.insertAdjacentHTML('beforeend','<style>.libm .lbt{flex-wrap:wrap;margin:4px 0 14px}.libm .lbl{display:block;font-weight:700;margin-bottom:6px}.libm .lbs{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0 4px}.libm .lbs .chip{cursor:pointer;border:0;font:inherit;font-size:13px;min-height:32px}.libm .card{background:#fff;border:1px solid #e4dfee;border-radius:12px;padding:14px 16px;margin:12px 0}.libm .card h3{margin:0 0 6px;font-size:16px}.libm .lbhit{border-color:#b9a3e3}.libm .lbh{font-weight:700;margin:12px 0 4px;font-size:14px}.libm .lbh2{font-size:15px;margin:16px 0 6px}.libm .lbg{margin:14px 0}.libm .lbg h3{font-size:15px;margin:0 0 6px}.libm .lbl2{margin:0;padding-inline-start:20px}.libm .lbl2 li{margin:6px 0;line-height:1.75}.libm .lnk{background:none;border:0;padding:0;color:#5a32a3;font:inherit;font-weight:700;cursor:pointer;text-align:start;text-decoration:underline}.libm .lr{display:flex;flex-wrap:wrap;gap:8px;align-items:center}.libm .sc{overflow-x:auto}.libm table{width:100%;border-collapse:collapse;font-size:13.5px;background:#fff}.libm th,.libm td{border-bottom:1px solid #ece8f3;padding:7px 8px;text-align:start;vertical-align:top}.libm th{background:#f6f3fb}.libm td.hl,.libm th.hl{background:#fff4d6}.libm .tpg{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:10px}.libm .tpg button{text-align:start;background:#fff;border:1px solid #e4dfee;border-radius:12px;padding:12px;font:inherit;cursor:pointer}.libm .tpg button b{display:block;margin-bottom:4px}.libm .tpg small{color:#6b6478}.libm .artx{line-height:1.9;font-size:14.5px}.libm .qz .opt{display:block;width:100%;text-align:start;margin:6px 0;padding:10px 12px;border:1px solid #ddd5ea;border-radius:10px;background:#fff;font:inherit;cursor:pointer;min-height:44px}.libm .qz .ok{border-color:#2e7d32;background:#e8f5e9}.libm .qz .bad{border-color:#c62828;background:#fdecea}.libm details{border:1px solid #ece8f3;border-radius:10px;padding:8px 12px;margin:8px 0;background:#fff}.libm summary{cursor:pointer;font-weight:700;min-height:32px}.libm .row{display:flex;flex-wrap:wrap;gap:10px;align-items:flex-end}.libm .row label{display:flex;flex-direction:column;gap:4px;font-size:13px}.libm .row input,.libm .row select{min-height:40px;padding:6px 8px;border:1px solid #cfc6df;border-radius:8px;font:inherit;font-size:16px;max-width:100%}.libm .lbres{margin:8px 0;line-height:1.8}.libm .fc{display:block;width:100%;min-height:110px;text-align:start;background:#f8f6fc;border:1px dashed #b9a3e3;border-radius:12px;padding:14px;font:inherit;cursor:pointer}.libm .fc span,.libm .fc small{display:block;margin-top:8px}.libm .fc small{color:#6b6478}</style>');
const _rL22=render;render=function(){if(/^#lib(\/|$)/.test(location.hash)){const app=$('#app');if(app){if(!window.LIBD)libLoad();app.innerHTML=vLib2()}return}return _rL22()};

// ---- self-test ----
const _q22st=selftest2;selftest2=function(o,T){_q22st(o,T);const r={},sv={V:LBV,Q:LBQ,T:LBT,W:LBW,Z:LBZ,E:LBE},go=f=>{try{f()}catch(e){r.err=(r.err||'')+e.message+'; '}};
 go(()=>{const D=window.LIBD;r.data=!!D&&D.law.length===249&&D.viol.length===57&&D.pen.length===50&&D.reg.length>=40&&D.faq.length>=15&&D.topics.length>=20&&D.topics.reduce((s,t)=>s+t.q.length,0)>=40;
  r.links=D.topics.every(t=>t.sv.every(x=>LN_FILES[x[0]]&&LIB_PN[x[0]]&&libRouteOk(x[0],x[1]))&&t.a.every(k=>D.law.some(a=>a.k===k))&&t.v.every(n=>D.viol.some(v=>v.n===n))&&t.q.every(q=>q[1].length===4));
  r.s1=(lbSearch('موظف يبي يستقيل').top||{}).id==='resign';r.s2=(lbSearch('المادة 80').art||{}).k==='80'&&(lbSearch('م79 مكرر').art||{}).k==='79م';
  r.s3=(lbSearch('عامل تأخر 20 دقيقة').rule||{}).n===3&&(lbSearch('تاخر ساعتين').rule||{}).n===7&&(lbSearch('غاب 3 أيام بدون عذر').rule||{}).n===12&&(lbSearch('غياب 16 يوم').rule||{}).n===15;
  r.s4=((lbSearch('غرامة تشغيل عامل بدون رخصة عمل').g.viol||[])[0]||{}).id==='20'&&(lbSearch('كم إجازة الوضع؟').top||{}).id==='women'&&(lbSearch('ساعات العمل في رمضان').top||{}).id==='hours';
  r.eos=lbEos(8,0,10000,'emp')===55000&&lbEos(7,0,10000,'res')===30000&&lbEos(1,6,10000,'res')===0&&lbEos(4,0,9000,'res')===6000&&lbEos(12,0,5000,'a80')===0&&lbEos(12,0,5000,'res')===lbEos(12,0,5000,'emp');
  r.cat=lbCat(30)==='b'&&lbCat(50)==='a'&&lbCat(20)==='c'&&lbCat(0)==='';
  const ok=h=>h.includes('class="tape"')&&h.includes('محاكاة')&&!/undefined|NaN|\[object/.test(h);LBQ='عامل تأخر 20 دقيقة';
  r.views=['ask','topics','law','viol','docs','train'].every(v=>{LBV=v;return ok(vLib2())})&&(LBV='topics',LBT='resign',ok(vLib2()))&&(LBV='viol',LBVK='emp',ok(vLib2()));LBVK='org';
  LBW=30;r.hl=lbViolTable(D.viol.slice(0,2)).includes('class="hl"');LBW=0;
  A.libQz('all');r.quiz=LBZ.qs.length===10&&LBZ.qs.every(q=>q.o.length===4&&q.a>=0&&q.o[q.a].ok);A.libQa(String(LBZ.qs[0].a));r.quiz=r.quiz&&LBZ.sc===1;LBV='train';r.quiz=r.quiz&&ok(vLib2());
  A.libQz('eos');r.quizTp=LBZ.qs.length===D.topics.find(t=>t.id==='eos').q.length;
  r.load=typeof libLoad==='function'});
 T('lib2.view',()=>{LBV='ask';return vLib2()});
 o.lib2=r;Object.keys(r).forEach(k=>T('lib2.'+k,()=>{if(k==='err'||!r[k])throw new Error(k==='err'?r.err:'failed');return 'ok'.repeat(20)}));
 LBV=sv.V;LBQ=sv.Q;LBT=sv.T;LBW=sv.W;LBZ=sv.Z;LBE=sv.E};

// ===== q23.js: المساعد، الطريقة الأولى (بدون توكنز): بحث ذكي في الإجراءات والأنظمة، ومسارات موجهة، ومستندات، وحاسبات =====
// مسار #ai في كل الصفحات. خطوات قوى من GUIDE وFACTS، وخدمات باقي المنصات من قوائمها، والمسارات تربطها بالترتيب.
// الطريقة الثانية (بتوكنز) زر «قريباً». المستندات نماذج استرشادية تتعبى من بيانات المحاكي.
let AIV='find',AIQ='',AIJ=null,AIO=0,AIG='all',AIDOC=null,AIF={},AIC='eos',AIR={},AIX=null;
const AI_PN={qiwa:'قوى',mq:'مقيم',gs:'التأمينات',md:'مُدد',cc:'الغرفة التجارية',bl:'بلدي',bz:'منصة الأعمال',sn:'صناعي'};
function aiRouteOk(p,h){if(['qiwa','mq','gs','md','cc'].includes(p))return libRouteOk(p,h);const N=p==='bl'?BLNAV:p==='bz'?BZNAV:p==='sn'?SNNAV:null;return !!N&&N.some(n=>n[0]===h)}
const AI_GR=[['all','الكل'],['hire','التوظيف'],['res','الإقامات والسفر'],['end','انتهاء الخدمة'],['pay','الأجور والعقود'],['comp','المخالفات والسلامة'],['biz','الغرفة وبلدي والتأسيس']];
// المسارات: s = [المنصة، المسار، النص، عنوان دليل قوى (اختياري)] ، المنصة '' = خطوة خارج المحاكي
const AIJS=[
 {id:'hire_saudi',g:'hire',t:'توظيف موظف سعودي جديد',k:'توظيف تعيين اوظف موظف سعودي سعوديه جديد عقد تسجيل',lb:['contract','probation'],s:[
  ['qiwa','svc/contracts','أنشئ عقد العمل ووثّقه في قوى، والموظف يوافق عليه من قوى أفراد. حدد فترة التجربة في العقد إذا تبيها.','إنشاء عقد العمل'],
  ['gs','g/subs','بعد توثيق العقد يتسجل الموظف في التأمينات تلقائياً بأجر العقد. تأكد من تسجيله، وإذا ما تزامن سجّله يدوياً.'],
  ['md','d/emps','تأكد من بيانات الموظف وحسابه البنكي في مُدد.'],
  ['md','d/pay','اصرف راتبه في موعده من الرواتب الشهرية، والتحويل يرفع ملف حماية الأجور.']]},
 {id:'gosi_reg',g:'hire',t:'تسجيل موظف في التأمينات',k:'تسجيل اسجل مشترك تامينات التامينات الاجتماعيه',lb:['contract'],s:[
  ['qiwa','svc/contracts','الموظف يتسجل في التأمينات تلقائياً بعد توثيق عقده في قوى، فوثّق العقد أول.','إنشاء عقد العمل'],
  ['gs','g/subs','إذا ما تزامن: في التأمينات ← قائمة المشتركين ← تسجيل مشترك، وأدخل تاريخ الالتحاق والأجر.'],
  ['','','التسجيل يكون فور بدء العمل، وبحد أقصى منتصف الشهر التالي. وعدم التسجيل مخالفة عليها غرامة.']]},
 {id:'hire_foreign',g:'hire',t:'توظيف عامل وافد من خارج المملكة',k:'استقدام توظيف اوظف عامل وافد اجنبي من الخارج تاشيره عمل فيزا جديده استقدم',lb:['permits','contract'],s:[
  ['qiwa','svc/visas','اطلب تأشيرة العمل من قوى. والمنشأة الجديدة تقدر تبدأ من برنامج المنشآت الجديدة.','إصدار تأشيرة عمل دائمة'],
  ['','','كمّل إصدار التأشيرة وربطها بالعامل في منصة التأشيرات (خارج المحاكي)، وبعدها يوصل العامل.'],
  ['','','بعد وصول العامل: الفحص الطبي والتأمين الطبي.'],
  ['qiwa','svc/permits','أصدر رخصة العمل وادفع المقابل المالي.','إصدار وتجديد رخص العمل'],
  ['mq','m/res','أصدر هوية مقيم خلال 90 يوماً من دخول العامل، ومدتها ما تتجاوز رخصة العمل.'],
  ['qiwa','svc/contracts','أنشئ عقد العمل ووثّقه، وبعدها يتسجل في التأمينات تلقائياً.','إنشاء عقد العمل'],
  ['md','d/pay','أضفه في الرواتب الشهرية في مُدد.']]},
 {id:'transfer',g:'hire',t:'نقل خدمات عامل وافد من منشأة أخرى',k:'نقل خدمات نقل كفاله كفالة تنقل وظيفي عامل من شركه ثانيه',lb:['permits','contract'],s:[
  ['qiwa','svc/transfer','ارفع طلب النقل في قوى، والعامل يوافق عليه من قوى أفراد.','نقل موظف من منشأة أخرى'],
  ['qiwa','svc/permits','بعد اكتمال النقل تأكد من رخصة العمل ومدتها، وجددها إذا لزم.'],
  ['mq','m/res','تأكد من الإقامة في مقيم، وجددها إذا قربت تنتهي.'],
  ['qiwa','svc/contracts','وثّق عقد العمل معه.','إنشاء عقد العمل'],
  ['md','d/emps','أضفه في مُدد مع حسابه البنكي.']]},
 {id:'iqama_issue',g:'res',t:'إصدار إقامة (هوية مقيم) لعامل جديد',k:'اصدار استخراج استخرج اطلع اقامه هويه مقيم جديده لعامل جديد واصل',lb:['permits'],s:[
  ['','','قبل ما تبدأ: العامل داخل المملكة بتأشيرة عمل ومعه رقم حدود، وسوّى الفحص الطبي والتأمين الطبي.'],
  ['qiwa','svc/permits','أصدر رخصة العمل في قوى أول، لأن مدة الإقامة ما تتجاوز مدة الرخصة.','إصدار وتجديد رخص العمل'],
  ['mq','m/res','في مقيم: الإقامات ← إصدار هوية مقيم ← اختر العامل برقم الحدود ← اختر المدة ← ادفع فاتورة سداد. المهلة 90 يوماً من الدخول، والتأخير عليه غرامة.'],
  ['mq','m/res','بعد الإصدار: اطبع الإقامة أو اطلب توصيلها من نفس القسم.']]},
 {id:'iqama_renew',g:'res',t:'تجديد إقامة',k:'تجديد اجدد جدد اقامه منتهيه تنتهي قربت',lb:['permits'],s:[
  ['qiwa','svc/permits','جدّد رخصة العمل في قوى أول، لأن الإقامة ما تتجدد لمدة أطول من الرخصة.','إصدار وتجديد رخص العمل'],
  ['mq','m/res','في مقيم: الإقامات ← تجديد الإقامة ← اختر الموظف والمدة ← ادفع فاتورة سداد.']]},
 {id:'reentry',g:'res',t:'إصدار تأشيرة خروج وعودة',k:'خروج وعوده تاشيره سفر اجازه فيزا اصدار يسافر مسافر',lb:['annual'],s:[
  ['','','تأكد إن الإقامة والجواز ساريين لمدة السفر.'],
  ['mq','m/visas','في مقيم: التأشيرات ← خروج وعودة ← إصدار، واختر الموظف والمدة وادفع.'],
  ['mq','m/visas','إذا ما سافر العامل، تقدر تلغي التأشيرة من نفس القسم.']]},
 {id:'reentry_ext',g:'res',t:'تمديد خروج وعودة لعامل خارج المملكة',k:'تمديد خروج وعوده فيزا العامل برا خارج المملكه امدد',lb:[],s:[
  ['','','تأكد إن إقامة العامل سارية.'],
  ['mq','m/pts','خدمة التمديد تخصم 450 نقطة من رصيد نقاط الخدمة في باقة مقيم، فتأكد من الرصيد.'],
  ['mq','m/visas','في مقيم: التأشيرات ← خروج وعودة ← تمديد، واختر الموظف والمدة الجديدة.']]},
 {id:'passport',g:'res',t:'تحديث معلومات الجواز',k:'جواز جديد تحديث بيانات الجواز تجديد جواز انتهي منتهي',lb:[],s:[
  ['mq','m/pts','الخدمة تخصم 300 نقطة من رصيد نقاط الخدمة.'],
  ['mq','m/pass','في مقيم: الجوازات ← تحديث معلومات الجواز، وأدخل بيانات الجواز الجديد.']]},
 {id:'final_exit',g:'end',t:'خروج نهائي لعامل وافد',k:'خروج نهائي مغادره نهائيه انهاء وافد تسفير',lb:['eos','termination'],doc:['cert'],calc:['eos'],s:[
  ['','','صفِّ حقوق العامل قبل سفره: المكافأة ورصيد الإجازات والأجر المستحق.'],
  ['mq','m/visas','في مقيم: التأشيرات ← خروج نهائي ← إصدار. تأكد إن ما عليه مخالفات مرورية أو التزامات.'],
  ['','','بعد مغادرته ينتهي عقده، والتأمينات تستبعده تلقائياً.'],
  ['gs','g/subs','تأكد من استبعاده في التأمينات.']]},
 {id:'resign',g:'end',t:'استقالة موظف',k:'استقاله استقالة يستقيل ترك العمل',lb:['resign','eos'],doc:['resign','cert'],calc:['eos'],s:[
  ['','','سجّل تاريخ تقديم الاستقالة. إذا ما رديت خلال 30 يوماً تعتبر مقبولة، ولك تأجل القبول حتى 60 يوماً لمصلحة العمل بإيضاح مكتوب ومسبب قبل نهاية الـ30 يوماً. وللعامل يتراجع خلال 7 أيام من تقديمها ما لم تقبلها (المادة 79 مكرر).'],
  ['qiwa','svc/contracts','بعد القبول أو مضي المدة: أنهِ العقد في قوى بسبب الاستقالة.','إنهاء عقد العمل'],
  ['','','احسب المكافأة: ثلثها من سنتين إلى 5 سنوات، وثلثاها من 5 إلى 10، وكاملة بعد 10. وصفِّ حقوقه خلال أسبوعين.'],
  ['gs','g/subs','تأكد من استبعاده في التأمينات.'],
  ['md','d/pay','اصرف آخر راتب ومستحقاته في مُدد.']]},
 {id:'terminate',g:'end',t:'إنهاء عقد موظف من صاحب العمل',k:'انهاء فصل طرد فسخ عقد موظف من صاحب العمل انهي',lb:['termination','art80','eos'],doc:['notice','invest','cert'],calc:['notice','eos'],o:[
  {l:'بسبب مشروع مع إشعار (المادة 75)',s:[
   ['','','العقد غير محدد المدة والأجر شهري: وجّه إشعار كتابي قبل 60 يوماً على الأقل. وإذا الأجر مو شهري: 30 يوماً.'],
   ['','','إذا ما التزمت بالمهلة، تدفع له أجر مدة الإشعار (المادة 76). والإنهاء بدون سبب مشروع فيه تعويض (المادة 77).'],
   ['qiwa','svc/contracts','بعد انتهاء المهلة: أنهِ العقد في قوى.','إنهاء عقد العمل'],
   ['','','احسب المكافأة كاملة، وصفِّ حقوقه خلال أسبوع من انتهاء العلاقة (المادة 88).'],
   ['gs','g/subs','تأكد من استبعاده في التأمينات.']]},
  {l:'فصل بدون مكافأة (المادة 80)',s:[
   ['','','تأكد إن الحالة من حالات المادة 80، مثل الاعتداء، أو الغياب بدون سبب مشروع أكثر من 15 يوماً متتالية بعد إنذاره كتابة عند 10 أيام، أو أكثر من 30 يوماً في السنة العقدية بعد إنذاره عند 20 يوماً.'],
   ['','','أتِح له يبدي أسباب معارضته للفسخ، ووثّق ذلك في محضر.'],
   ['qiwa','svc/contracts','أنهِ العقد في قوى بالسبب الصحيح.','إنهاء عقد العمل'],
   ['gs','g/subs','تأكد من استبعاده في التأمينات.']]},
  {l:'باتفاق الطرفين',s:[
   ['','','خذ موافقة العامل كتابة (المادة 74)، واتفقوا على الحقوق وتاريخ الإنهاء.'],
   ['qiwa','svc/contracts','أنهِ العقد في قوى، والعامل يوافق على الإنهاء من قوى أفراد.','إنهاء عقد العمل'],
   ['','','احسب المكافأة كاملة وصفِّ حقوقه خلال أسبوع.'],
   ['gs','g/subs','تأكد من استبعاده في التأمينات.']]}]},
 {id:'wage_change',g:'pay',t:'تعديل أجر موظف',k:'تعديل اجر راتب زياده زيادة زيد تخفيض بدل سكن',lb:['wages'],s:[
  ['qiwa','svc/contracts','حدّث العقد في قوى بالأجر الجديد، والموظف يوافق على التحديث.','تحديث عقد العمل'],
  ['gs','g/wages','يتحدث الأجر في التأمينات تلقائياً بعد التوثيق، فتأكد منه.'],
  ['md','d/pay','اصرف الراتب الجديد في مُدد، لأن ملف حماية الأجور يتطابق مع أجر التأمينات.']]},
 {id:'wps',g:'pay',t:'رفع ملف حماية الأجور الشهري',k:'حمايه الاجور اجر رواتب صرف الرواتب مدد ملف شهري تحويل التزام',lb:['wages'],s:[
  ['','','الأجور تستحق أول كل شهر، والرفع يكون خلال 30 يوماً.'],
  ['md','d/pay','من الرواتب الشهرية: اختر الموظفين، وحدد الإضافي والخصومات وتاريخ التحويل. والتحويل يرفع ملف حماية الأجور تلقائياً.'],
  ['md','d/up','أو ارفع ملف البنك من رفع الملفات.'],
  ['md','d/viol','إذا طلعت مخالفات، برّرها، مثل موظف جديد أو إنهاء عمل.'],
  ['md','d/comp','راقب نسبة الالتزام، لأن عدم الالتزام يوقف خدمات الوزارة.']]},
 {id:'prof_change',g:'pay',t:'تغيير مهنة موظف',k:'تغيير مهنه تعديل مهنة تصحيح المهنه',lb:['saudization','permits'],s:[
  ['','','تأكد إن المهنة الجديدة مو مقصورة على السعوديين إذا الموظف وافد (بند 29 في جدول المخالفات).'],
  ['qiwa','svc/prof','في قوى: إدارة المهن ← تغيير مهنة الموظف.','تغيير مهنة الموظف'],
  ['qiwa','svc/contracts','حدّث العقد بالمهنة الجديدة.','تحديث عقد العمل']]},
 {id:'violation',g:'comp',t:'مخالفة من وزارة الموارد البشرية',k:'مخالفه غرامه اعتراض تسويه دفع مخالفات التفتيش مكتب العمل الوزاره مفتش',lb:['inspection'],s:[
  ['qiwa','svc/viol','شوف المخالفة في قوى: اعترض عليها أو ادفعها.','الاعتراض أو الدفع'],
  ['','','التسوية لها شروط: أول مخالفة على المنشأة، والطلب خلال 90 يوماً من تبليغك بقرار العقوبة، والمخالفة مصححة، والغرامة غير مسددة و1,000 ريال فأكثر. ومع الشروط تنخفض الغرامة 80% للمنشأة اللي تصدر لها قرارات المخالفات لأول مرة.']]},
 {id:'injury',g:'comp',t:'إصابة عمل',k:'اصابه عمل حادث اصيب اصابة اخطار مهنيه',lb:['safety'],s:[
  ['gs','g/ohs','بلّغ عن الإصابة في التأمينات خلال 3 أيام من علمك بها: الأخطار المهنية ← الإبلاغ عن إصابة عمل.'],
  ['gs','g/req','تابع الطلب من متابعة الطلبات.'],
  ['','','إذا المنشأة مو خاضعة لفرع الأخطار المهنية، تعالج العامل على حسابها (بند 56).']]},
 {id:'wp_renew',g:'res',t:'تجديد رخصة العمل',k:'رخصه عمل رخص العمل تجديد اصدار مقابل مالي',lb:['permits'],s:[
  ['qiwa','svc/permits','في قوى: رخص العمل ← اختر الموظف والمدة ← ادفع المقابل المالي بفاتورة سداد.','إصدار وتجديد رخص العمل'],
  ['mq','m/res','بعدها جدّد الإقامة في مقيم، ومدتها ما تتجاوز مدة رخصة العمل.']]},
 {id:'discipline',g:'comp',t:'مخالفة موظف وتوقيع الجزاء',k:'مخالفه موظف تاخر تاخير جزاء عقوبه انذار لفت نظر تحقيق حسم خصم لائحه سلوك تاديب',lb:['discipline','workreg'],doc:['warn','invest','decision'],s:[
  ['','','حدد المخالفة وارجع لجدول الجزاءات في لائحة تنظيم العمل المعتمدة. في المكتبة تكتب مثلاً «تأخر 20 دقيقة» ويطلع لك الجزاء.'],
  ['','','اتهامه بالمخالفة يكون خلال 30 يوماً من اكتشافها (المادة 69).'],
  ['','','بلّغه كتابة بما نسب إليه، واستجوبه وحقق دفاعه في محضر يودع في ملفه. وفي المخالفات البسيطة (إنذار أو حسم أجر يوم) يكفي الاستجواب شفاهة مع إثباته في المحضر (المادة 71).'],
  ['','','وقّع الجزاء خلال 30 يوماً من انتهاء التحقيق وثبوت المخالفة (المادة 69). والغرامة ما تتجاوز أجر 5 أيام عن المخالفة الواحدة، ولا أكثر من جزاء على نفس المخالفة (المادة 70).'],
  ['','','بلّغه بالقرار كتابة. وله يتظلم خلال 30 يوماً، وبعدها يعترض أمام المحكمة العمالية (المادة 72).'],
  ['qiwa','svc/reg','تأكد إن لائحة تنظيم العمل معتمدة في قوى، لأن الجزاء يكون وفقها.','إنشاء لائحة تنظيم عمل نموذجية']]},
 {id:'absence',g:'comp',t:'غياب موظف بدون عذر',k:'غياب انقطاع تغيب بدون عذر ما داوم فصل انذار',lb:['art80','discipline'],doc:['absence','invest','decision'],s:[
  ['','','سجّل أيام الغياب: المتصلة، والمتقطعة خلال السنة العقدية.'],
  ['','','الجزاء حسب جدول الجزاءات في لائحة تنظيم العمل، بعد التحقيق معه (المادة 71).'],
  ['','','إذا وصل غيابه 10 أيام متصلة أو 20 يوماً متقطعة: وجّه له إنذار كتابي (المادة 80).'],
  ['','','إذا تجاوز 15 يوماً متتالية أو 30 يوماً في السنة العقدية، تقدر تفسخ العقد بدون مكافأة أو إشعار أو تعويض، بعد ما تتيح له يبدي أسباب معارضته.'],
  ['','','للعامل الوافد في نفس الحالة: يرفع صاحب العمل «بلاغ انقطاع عن العمل» في منصة قوى، وتتحول حالته إلى «منقطع عن العمل». هذي الخدمة ما هي في المحاكي.'],
  ['qiwa','svc/contracts','عند الفسخ: أنهِ العقد في قوى بالسبب الصحيح.','إنهاء عقد العمل'],
  ['gs','g/subs','تأكد من استبعاده في التأمينات.']]},
 {id:'workreg',g:'comp',t:'اعتماد لائحة تنظيم العمل',k:'لائحه تنظيم العمل داخليه اعتماد نموذج',lb:['workreg','discipline'],s:[
  ['qiwa','svc/reg','في قوى: لوائح تنظيم العمل ← أنشئ لائحة على النموذج الموحد واعتمدها.','إنشاء لائحة تنظيم عمل نموذجية'],
  ['','','أعلن اللائحة للعمال في مكان ظاهر أو بوسيلة تضمن علمهم. والمخالفة 300 / 500 / 1,000 حسب الفئة (بند 27).']]},
 {id:'attest',g:'biz',t:'تصديق مستند في الغرفة التجارية',k:'تصديق مستند خطاب الغرفه التجاريه توقيع اعتماد',lb:[],s:[
  ['cc','c/sig','إذا أول مرة: اعتمد توقيع المفوض.'],
  ['cc','c/sub','تأكد إن اشتراك الغرفة ساري.'],
  ['cc','c/att','من التصديقات: اختر المستند وادفع الرسوم (35 ريال عبر البوابة).'],
  ['cc','c/guide','شوف دليل التصديق للمستندات اللي ما تتصدق.']]},
 {id:'health_cert',g:'biz',t:'شهادة صحية لعامل',k:'شهاده صحيه صحية بلدي عامل مطعم كافتيريا',lb:[],s:[
  ['bl','b/lic','لازم تكون رخصة المحل سارية.'],
  ['bl','b/hc','في بلدي: الشهادات الصحية ← الطلب ← التحقق من رخصة المحل ← الفحص الطبي ← التثقيف الصحي ← الرسوم ← الطباعة.']]},
 {id:'muni_license',g:'biz',t:'رخصة تجارية من بلدي (إصدار أو تجديد)',k:'رخصه تجاريه بلديه بلدي محل نشاط تجديد',lb:[],s:[
  ['bl','b/lic','الإصدار: السجل والنشاط والمساحة ← الموقع والمحل ← المتطلبات ← فاتورة الدفاع المدني ثم البلدية للأنشطة الفورية.'],
  ['bl','b/req','تابع الطلب. الأنشطة غير الفورية تراجعها البلدية وبعدها تدفع.']]},
 {id:'new_company',g:'biz',t:'تأسيس منشأة جديدة من الصفر',k:'تاسيس منشاه جديده شركه سجل تجاري مصنع فتح',lb:[],s:[
  ['bz','z/inv','تسجيل المستثمر (للمستثمر الأجنبي).'],
  ['bz','z/name','حجز الاسم التجاري.'],
  ['bz','z/co','تأسيس الشركة واستخراج السجل، وبعدها ينفتح ملف التأمينات تلقائياً.'],
  ['qiwa','svc/startup','الاشتراك في قوى، وبرنامج المنشآت الجديدة للتأشيرات الأولى.'],
  ['mq','m/bal','التسجيل في مقيم وشحن رصيد المنشأة.'],
  ['cc','c/sub','الاشتراك في الغرفة التجارية.'],
  ['bl','b/lic','رخصة بلدي للمقر.'],
  ['sn','s/lic','الترخيص الصناعي إذا كان النشاط مصنع.'],
  ['','','في حساب المنشأة (ب) في المحاكي فيه قائمة تأسيس من 17 خطوة تمشي عليها.']]},
];
const aiSteps=j=>j.o?j.o[Math.min(AIO,j.o.length-1)].s:j.s;
// المستندات (نماذج استرشادية)
const AI_EMPF=[{k:'name',l:'اسم الموظف'},{k:'idn',l:'رقم الهوية أو الإقامة'},{k:'prof',l:'المهنة'}];
const AIT=[
 {id:'warn',t:'إنذار كتابي',fn:'warning',k:'انذار كتابي لفت نظر مخالفه جزاء تاخر',f:[{k:'date',l:'التاريخ'},{k:'viol',l:'المخالفة',ph:'مثلاً: التأخر عن الدوام 20 دقيقة بدون عذر'},{k:'occ',l:'رقم التكرار',t:'select',o:['أول مرة','ثاني مرة','ثالث مرة','رابع مرة']},{k:'pen',l:'الجزاء',ph:'مثلاً: إنذار كتابي'}],
  b:d=>['نحيطكم علماً بأنه ثبت ارتكابكم المخالفة التالية: '+d.viol+' ('+d.occ+').','وبناءً على لائحة تنظيم العمل المعتمدة في المنشأة، تقرر توقيع الجزاء التالي: '+d.pen+'.','نأمل الالتزام بأنظمة العمل وتعليماته، علماً بأن تكرار المخالفة يعرّضكم لجزاء أشد وفق اللائحة.','ويحق لكم التظلم كتابةً خلال ثلاثين يوماً، عدا أيام العطل الرسمية، من تاريخ إبلاغكم بهذا القرار (المادة 72 من نظام العمل).']},
 {id:'absence',t:'إنذار غياب قبل الفصل (المادة 80)',fn:'absence-warning',k:'انذار غياب انقطاع تغيب فصل ماده 80',f:[{k:'date',l:'التاريخ'},{k:'from',l:'بداية الغياب'},{k:'days',l:'عدد أيام الغياب',t:'number'},{k:'kind',l:'نوع الغياب',t:'select',o:['متصل','متقطع']}],
  b:d=>['نفيدكم بأنكم تغيبتم عن العمل دون سبب مشروع اعتباراً من '+d.from+' لمدة ('+(d.days||'....')+') يوماً، غياباً '+d.kind+'.','وننذركم بأنه في حال تجاوز غيابكم '+(d.kind==='متقطع'?'ثلاثين يوماً خلال السنة العقدية الواحدة':'خمسة عشر يوماً متتالية')+'، يحق للمنشأة فسخ عقد العمل دون مكافأة أو إشعار أو تعويض، بعد إتاحة الفرصة لكم لإبداء أسباب معارضتكم، وفق الفقرة (7) من المادة (80) من نظام العمل.','نأمل مباشرة العمل فوراً وتقديم ما لديكم من عذر مقبول.']},
 {id:'invest',t:'محضر تحقيق (المادة 71)',fn:'investigation',k:'محضر تحقيق لجنه استجواب دفاع',f:[{k:'date',l:'تاريخ التحقيق'},{k:'viol',l:'المخالفة المنسوبة'},{k:'members',l:'أعضاء لجنة التحقيق'},{k:'stmt',l:'أقوال الموظف',t:'textarea'},{k:'res',l:'نتيجة التحقيق',t:'textarea'}],
  b:d=>['بناءً على المادة (71) من نظام العمل، تم إبلاغ الموظف كتابة بما نسب إليه، وهو: '+d.viol+'.','وجرى استجوابه وسماع أقواله وتحقيق دفاعه، وكانت أقواله: '+(d.stmt||'................................')+'.','نتيجة التحقيق: '+(d.res||'................................')+'.','أعضاء لجنة التحقيق: '+(d.members||'................................')+'.','ويودع هذا المحضر في ملف الموظف.']},
 {id:'decision',t:'قرار توقيع جزاء',fn:'penalty-decision',k:'قرار جزاء خصم ايقاف عقوبه',f:[{k:'date',l:'التاريخ'},{k:'viol',l:'المخالفة'},{k:'inv',l:'تاريخ التحقيق'},{k:'pen',l:'الجزاء',ph:'مثلاً: حسم أجر يوم واحد'}],
  b:d=>['بعد التحقيق معكم بتاريخ '+d.inv+' وثبوت المخالفة التالية: '+d.viol+'،','تقرر توقيع الجزاء التالي: '+d.pen+'، وفق لائحة تنظيم العمل المعتمدة في المنشأة.','ويحق لكم التظلم كتابةً خلال ثلاثين يوماً، عدا أيام العطل الرسمية، من تاريخ إبلاغكم، فإن رُفض التظلم أو لم يُبت فيه كتابةً خلال خمسة عشر يوماً، فلكم الاعتراض أمام المحكمة العمالية خلال ثلاثين يوماً عدا أيام العطل الرسمية (المادة 72 من نظام العمل).']},
 {id:'notice',t:'إشعار إنهاء عقد (المادة 75)',fn:'termination-notice',k:'اشعار انهاء عقد فصل مهله ماده 75',f:[{k:'date',l:'تاريخ الإشعار',t:'date'},{k:'days',l:'مدة الإشعار بالأيام',t:'number',dv:'60'},{k:'reason',l:'السبب المشروع'}],
  b:d=>['نشعركم برغبة المنشأة في إنهاء عقد العمل غير محدد المدة المبرم معكم، وذلك للسبب التالي: '+d.reason+'.','ويسري هذا الإشعار لمدة ('+(d.days||'60')+') يوماً من تاريخ استلامكم له'+(aiAddDays(d.date,d.days)?'، وتنتهي مدته في '+aiAddDays(d.date,d.days):'')+'، وفق المادة (75) من نظام العمل.','وسيتم صرف جميع مستحقاتكم النظامية خلال أسبوع من انتهاء العلاقة التعاقدية (المادة 88).']},
 {id:'resign',t:'الرد على طلب استقالة',fn:'resignation-reply',k:'رد قبول تاجيل استقاله استقالة',f:[{k:'date',l:'التاريخ'},{k:'req',l:'تاريخ تقديم الاستقالة'},{k:'dec',l:'القرار',t:'select',o:['قبول','تأجيل']},{k:'post',l:'مدة التأجيل بالأيام (60 حد أقصى)',t:'number',dv:'30'},{k:'why',l:'سبب التأجيل'}],
  b:d=>d.dec==='تأجيل'?['إشارة إلى طلب الاستقالة المقدم منكم بتاريخ '+d.req+'،','نفيدكم بتأجيل قبوله مدة ('+Math.min(60,+d.post||0)+') يوماً لمصلحة العمل، للأسباب التالية: '+d.why+'.','وتحتسب مدة التأجيل من تاريخ استلامكم هذا الإيضاح، ويبقى العقد سارياً خلالها، وفق المادة (79 مكرر) من نظام العمل.']:['إشارة إلى طلب الاستقالة المقدم منكم بتاريخ '+d.req+'،','نفيدكم بقبول الاستقالة، وينتهي عقد العمل من تاريخ هذا القبول وفق المادة (79 مكرر) من نظام العمل.','وسيتم صرف جميع مستحقاتكم خلال أسبوعين (المادة 88).']},
 {id:'cert',t:'شهادة خدمة (المادة 64)',fn:'service-certificate',k:'شهاده خدمه خبره تعريف نهايه',f:[{k:'join',l:'تاريخ الالتحاق'},{k:'end',l:'تاريخ انتهاء العلاقة'},{k:'wage',l:'آخر أجر شهري',t:'number'}],
  b:d=>['تشهد '+aiEst()+' بأن الموظف المذكور أعلاه عمل لديها بمهنة '+d.prof+' خلال الفترة من '+d.join+' إلى '+d.end+'.','وكان آخر أجر شهري له '+(+d.wage>0?aiN(+d.wage)+' ريال':'....')+'.','وقد أعطيت له هذه الشهادة بناءً على طلبه دون مقابل، وفق المادة (64) من نظام العمل.']}];
const AI_CALC=[['eos','مكافأة نهاية الخدمة','مكافاه نهايه الخدمه حساب'],['notice','الإشعار والتعويض عند الإنهاء','اشعار تعويض انهاء ماده 75 76 77'],['ot','أجر العمل الإضافي','اضافي اوفرتايم ساعات'],['sick','أجر الإجازة المرضية','مرضيه اجازه مرض'],['fine','غرامة مخالفة حسب فئة المنشأة','غرامه مخالفه فئه عدد العمال']];
const aiEst=()=>(S&&S.est&&S.est.name)||'المنشأة',aiIso=()=>dd(S.day||0).toISOString().slice(0,10);
function aiAddDays(iso,n){if(!/^\d{4}-\d{2}-\d{2}$/.test(iso||'')||!(+n))return '';const d=new Date(iso+'T00:00:00Z');d.setUTCDate(d.getUTCDate()+(+n));return d.toISOString().slice(0,10)}
const aiN=v=>Number(Math.round(v||0)).toLocaleString('en-US');
// الحاسبات
function aiNotice(who,mon,type,wage,yrs,rem,legit,given){const W=+wage||0,req=type==='fixed'?0:(mon==='no'?30:who==='wrk'?30:60),short=Math.max(0,req-(+given||0));
 const pay76=type==='fixed'?0:Math.round(W/30*short);let comp=0;if(legit==='no')comp=Math.max(2*W,type==='fixed'?W*(+rem||0):W/30*15*(+yrs||0));return {req,short,pay76,comp:Math.round(comp)}}
function aiOT(wage,basic,h){const hr=(+wage||0)/30/8,b=(+basic||0)/30/8,one=hr+0.5*b;return {one:Math.round(one*100)/100,tot:Math.round(one*(+h||0))}}
function aiSick(days){const d=+days||0;return {full:Math.min(d,30),q:Math.min(Math.max(d-30,0),60),none:Math.min(Math.max(d-90,0),30),over:Math.max(d-120,0)}}
// البحث
const AI_DIA={اجدد:'تجديد',نجدد:'تجديد',يجدد:'تجديد',جدد:'تجديد',اطلع:'اصدار',نطلع:'اصدار',استخرج:'اصدار',نستخرج:'اصدار',اصدر:'اصدار',نصدر:'اصدار',امدد:'تمديد',نمدد:'تمديد',مدد:'تمديد',افصل:'فصل',نفصل:'فصل',افنش:'فصل',انهي:'انهاء',ننهي:'انهاء',اوظف:'توظيف',نوظف:'توظيف',وظف:'توظيف',اعين:'توظيف',نعين:'توظيف',غايب:'غياب',غايبه:'غياب',متغيب:'غياب',منقطع:'غياب',هارب:'غياب انقطاع',هروب:'غياب انقطاع',تصاوب:'اصابه',انصاب:'اصابه',اصيب:'اصابه',تعور:'اصابه',انجرح:'اصابه',كفاله:'نقل',الكفاله:'نقل',كفيل:'نقل',ازيد:'زياده',نزيد:'زياده',ارفع:'رفع',نرفع:'رفع',افتح:'فتح',نفتح:'فتح',اصدق:'تصديق',نصدق:'تصديق'};
const AI_DROP=new Set('اسوي نسوي سوي ابا ابغا ابيه ابغيه اريد ممكن طيب الحين عندي عندنا لموظف لعامل للموظف للعامل موظفين الموظفين عمال العمال شغل الشغل سمحت شلون وشلون كيفيه طريقه خطوات اجراءات اجراء'.split(' '));
let aiDia=q=>lbAN(q).split(/[^\u0621-\u064a0-9a-z]+/).filter(w=>w&&!AI_DROP.has(w)).map(w=>AI_DIA[w]||w).join(' ');
const aiVar=t=>t.length>=4&&/^[اني]/.test(t)?[t,t.slice(1)]:[t];
function aiIndex(){if(AIX)return;const X=[],add=(ty,id,ti,tx,w,kw)=>X.push({ty,id,ti,nt:lbAN(ti+' '+(kw||'')),n:lbAN(ti+' '+(kw||'')+' '+tx),w:w||1});
 AIJS.forEach(j=>add('j',j.id,j.t,(j.o?j.o.map(o=>o.l+' '+o.s.map(s=>s[2]).join(' ')).join(' '):j.s.map(s=>s[2]).join(' ')),3,j.k));
 CAT.forEach(g=>g[1].forEach(s=>{if(s[0]==='x'||!SVC[s[0]])return;add('qs',s[0],s[1],s[2]+' '+(FACTS[s[0]]||[]).join(' ')+' '+(GUIDE[s[0]]||[]).map(x=>x.t+' '+x.s.join(' ')).join(' '),1.5)}));
 aiSv().forEach((s,i)=>add('sv',String(i),s[2],s[3]||'',1.5));
 AIT.forEach(t=>add('t',t.id,t.t,'',2,t.k));AI_CALC.forEach(c=>add('c',c[0],c[1],'',2,c[2]));AIX=X}
let AISV=null;function aiSv(){if(AISV)return AISV;const L=[['mq','m/res','إصدار هوية مقيم','اقامه جديده استخراج'],['mq','m/res','تجديد الإقامة','تجديد اقامه'],['mq','m/res','طباعة الإقامة وبدل فاقد','طباعه فقدان ضايعه'],['mq','m/visas','خروج وعودة: إصدار وتمديد وإلغاء','فيزا سفر تاشيره'],['mq','m/visas','خروج نهائي: إصدار وإلغاء','نهائي'],['mq','m/pass','تحديث معلومات الجواز','جواز'],['mq','m/inq','الاستعلامات في مقيم','استعلام'],['mq','m/pts','رصيد نقاط الخدمة في مقيم','نقاط باقه']],
 m=(p,a)=>(a||[]).forEach(x=>L.push([p,x[0],x[1],typeof x[2]==='string'?x[2]:'']));
 m('gs',typeof GSV!=='undefined'&&GSV);m('md',typeof MDS!=='undefined'&&MDS);m('cc',typeof CCS!=='undefined'&&CCS);m('bl',typeof BLS!=='undefined'&&BLS);m('bz',typeof BZS!=='undefined'&&BZS);L.push(['sn','s/lic','الترخيص الصناعي','مصنع صناعي']);return AISV=L}
function aiSearch(q){aiIndex();const nq=lbAN(q).trim(),r={toks:lbTok(aiDia(q)),top:null,best:null,clar:false,g:{}};
 r.clar=/فيزا|تاشير/.test(nq)&&!/خروج|عوده|نهائي|استقدام|زياره|من الخارج|اصدار تاشيره عمل/.test(nq);const T=r.toks;if(!T.length)return r;const V=T.map(aiVar);
 const sc=X=>{let s=0,hit=0;V.forEach(vs=>{let a=false,c=0;vs.forEach(t=>{if(X.nt.includes(t))a=true;c=Math.max(c,X.n.split(t).length-1)});if(a||c)hit++;s+=(a?4:0)+Math.min(c,3)});const hr=hit/T.length;return {s:hit?s*X.w*hr*hr:0,hr}};
 const all=AIX.map(X=>Object.assign({X},sc(X))).filter(z=>z.s>0).sort((a,b)=>b.s-a.s);all.forEach(z=>(r.g[z.X.ty]=r.g[z.X.ty]||[]).push(z.X));
 if(!r.clar&&all.length){const b=all[0],j=all.find(z=>z.X.ty==='j');
  if(j&&j.hr>=0.6&&j.s>=6&&j.s>=b.s*0.6)r.top=AIJS.find(x=>x.id===j.X.id);else if((b.X.ty==='t'||b.X.ty==='c')&&b.hr>=0.6)r.best=b.X}
 return r}
// العرض
const aiBtn=(a,x,l,c)=>`<button class="${c||'lnk'}" data-a="${a}" data-x="${esc(x)}">${l}</button>`;
function aiStepLink(p,h){return p?`<a class="b" href="${libHref(p,h)}" data-lg="${p}#${h}">افتح في ${AI_PN[p]}</a>`:''}
function aiGuide(key,title){const G=(GUIDE[key]||[]).filter(g=>!title||g.t===title);return G.map(g=>`<details><summary>خطوات قوى: ${esc(g.t)}</summary><ol class="lbl2">${g.s.map(x=>`<li>${esc(x)}</li>`).join('')}</ol></details>`).join('')}
function aiJourney(j,short){const st=aiSteps(j),L=window.LIBD;
 return `<div class="card lbhit"><h3>${esc(j.t)}</h3>${j.o?`<div class="seg" role="group" aria-label="الحالة">${j.o.map((o,i)=>`<button data-a="aiO" data-x="${i}" class="${AIO===i?'on':''}" aria-pressed="${AIO===i}">${esc(o.l)}</button>`).join('')}</div>`:''}
 <ol class="aist">${st.map(s=>`<li><span class="chip ${s[0]?'g':'n'}">${s[0]?AI_PN[s[0]]:'خارج المحاكي'}</span> ${esc(s[2])}${s[0]==='qiwa'&&s[3]?aiGuide(s[1].replace('svc/',''),s[3]):''}<div class="lr">${aiStepLink(s[0],s[1])}</div></li>`).join('')}</ol>
 ${j.lb&&j.lb.length&&L?`<p class="lbh">النظام والغرامات (من المكتبة)</p><div class="lr">${j.lb.map(id=>{const t=L.topics.find(x=>x.id===id);return t?aiBtn('aiLibTp',id,esc(t.t)):''}).join(' · ')}</div>`:''}
 ${j.doc?`<p class="lbh">مستندات جاهزة</p><div class="lr">${j.doc.map(id=>aiBtn('aiDoc',id,esc(AIT.find(t=>t.id===id).t))).join(' · ')}</div>`:''}
 ${j.calc?`<p class="lbh">حاسبات</p><div class="lr">${j.calc.map(id=>aiBtn('aiCalcGo',id,esc(AI_CALC.find(c=>c[0]===id)[1]))).join(' · ')}</div>`:''}
 ${short?`<div class="lr" style="margin-top:10px">${aiBtn('aiJ',j.id,'افتح المسار','b')}</div>`:''}</div>`}
function aiAI(){return `<div class="card aiai"><h3>الطريقة الثانية: اسأل المساعد الذكي</h3><p class="sub">لما ما يكفيك البحث، المساعد الذكي يفهم حالتك ويرد عليك بجواب مخصص. يستهلك من حد استخدامك في Claude.</p><button class="b" disabled aria-disabled="true">قريباً</button></div>`}
function aiRes(){if(!AIQ.trim())return `<p class="note">اكتب اللي تبي تسويه بكلامك، مثل «أبي أطلع إقامة لعامل جديد» أو «موظف يبي يستقيل».</p>`;
 const r=aiSearch(AIQ),G=r.g;let h='';
 if(r.clar)h+=`<div class="card lbhit"><h3>أي فيزا تقصد؟</h3><div class="lr">${[['reentry','خروج وعودة (إصدار)'],['reentry_ext','تمديد خروج وعودة'],['final_exit','خروج نهائي'],['hire_foreign','تأشيرة عمل لعامل من الخارج']].map(([id,l])=>aiBtn('aiJ',id,l,'b')).join('')}</div></div>`;
 if(r.top)h+=aiJourney(r.top,true);else if(r.best)h+=`<div class="card lbhit"><h3>${esc(r.best.ti)}</h3><p class="sub">${r.best.ty==='t'?'مستند جاهز يتعبى من بيانات منشأتك وموظفيك في المحاكي.':'حاسبة تقريبية للتدريب.'}</p><div class="lr">${aiBtn(r.best.ty==='t'?'aiDoc':'aiCalcGo',r.best.id,r.best.ty==='t'?'افتح المستند':'افتح الحاسبة','b pri')}</div></div>`;
 const sec=(ty,ttl,f,max)=>G[ty]&&G[ty].length?`<section class="lbg"><h3>${ttl} <small>(${G[ty].length})</small></h3><ul class="lbl2">${G[ty].slice(0,max||5).map(f).join('')}</ul></section>`:'';
 h+=sec('j','المسارات',x=>`<li>${aiBtn('aiJ',x.id,esc(x.ti))}</li>`,4);
 h+=sec('qs','خدمات قوى',x=>{const k=x.id,s=SVCI[k];return `<li><b>${esc(x.ti)}</b>${s&&s[2]?` <span class="sub">${esc(s[2])}</span>`:''}${aiGuide(k)}<div class="lr">${aiStepLink('qiwa','svc/'+k)}</div></li>`},4);
 h+=sec('sv','خدمات المنصات الثانية',x=>{const s=aiSv()[+x.id];return `<li><span class="chip g">${AI_PN[s[0]]}</span> ${esc(s[2])} <div class="lr">${aiStepLink(s[0],s[1])}</div></li>`},4);
 h+=sec('t','مستندات جاهزة',x=>`<li>${aiBtn('aiDoc',x.id,esc(x.ti))}</li>`,3);
 h+=sec('c','حاسبات',x=>`<li>${aiBtn('aiCalcGo',x.id,esc(x.ti))}</li>`,3);
 if(window.LIBD){const L=lbSearch(aiDia(AIQ)),n=Object.values(L.g).reduce((s,a)=>s+a.length,0);if(L.top||L.rule||L.art||n)h+=`<section class="lbg"><h3>من المكتبة</h3><ul class="lbl2">${L.rule?`<li>الجزاء المقترح: ${lbPenLine(LIBD.pen.find(p=>p.s===L.rule.s&&p.n===L.rule.n))}</li>`:''}${L.art?`<li>${lbLnk('libArt','law:'+L.art.k,'المادة '+lbK(L.art.k))}</li>`:''}${L.top?`<li>${aiBtn('aiLibTp',L.top.id,esc(L.top.t))}</li>`:''}${(L.g.viol||[]).slice(0,2).map(x=>`<li>${lbViolLine(LIBD.viol.find(v=>String(v.n)===x.id))}</li>`).join('')}</ul><div class="lr">${aiBtn('aiLibQ',AIQ,'افتح البحث في المكتبة','b')}</div></section>`}
 return (h||`<p class="note">ما لقيت شي يطابق. جرّب كلمة ثانية، أو اختر من المسارات.</p>`)+aiAI()}
function aiFind(){const sug=['أبي أطلع إقامة لعامل جديد','أبي أمدد فيزا لموظف','موظف يبي يستقيل','أوظف عامل من الخارج','رفع ملف حماية الأجور','إصابة عمل','تصديق خطاب في الغرفة','نقل خدمات عامل'];
 return `<div class="lbq"><label for="aiq" class="lbl">وش تبي تسوي؟</label><div class="srch">${ic('search')}<input id="aiq" type="search" value="${esc(AIQ)}" placeholder="اكتب بكلامك، مثل: أبي أطلع إقامة لعامل جديد" autocomplete="off"></div>
 <div class="lbs">${sug.map(s=>aiBtn('aiSug',s,esc(s),'chip n')).join('')}</div></div><div id="aires" aria-live="polite">${aiRes()}</div>`}
function aiPaths(){if(AIJ){const j=AIJS.find(x=>x.id===AIJ);if(j)return `<p>${aiBtn('aiJ','','← كل المسارات')}</p>${aiJourney(j,false)}`}
 const L=AIJS.filter(j=>AIG==='all'||j.g===AIG);
 return `<div class="seg" role="group" aria-label="التصنيف">${AI_GR.map(([k,l])=>`<button data-a="aiG" data-x="${k}" class="${AIG===k?'on':''}" aria-pressed="${AIG===k}">${l}</button>`).join('')}</div>
 <div class="tpg" style="margin-top:12px">${L.map(j=>`<button data-a="aiJ" data-x="${j.id}"><b>${esc(j.t)}</b><small>${aiSteps(j).length} خطوات${j.o?' · '+j.o.length+' حالات':''} · ${[...new Set(aiSteps(j).map(s=>s[0]).filter(Boolean))].map(p=>AI_PN[p]).join('، ')}</small></button>`).join('')}</div>`}
function aiTplData(t){const F=AIF[t.id]||(AIF[t.id]={}),d={};AI_EMPF.concat(t.f).forEach(f=>{d[f.k]=F[f.k]!=null&&F[f.k]!==''?F[f.k]:(f.dv||(f.t==='date'?aiIso():f.k==='date'?fmt(S.day):f.t==='select'?f.o[0]:'....'))});return d}
function aiLetter(t,d){return `<div class="ltr"><div class="lth"><b>${esc(aiEst())}</b>${S.est&&S.est.cr?`<span>السجل التجاري: ${esc(S.est.cr)}</span>`:''}<span>التاريخ: ${esc(d.date||'')}</span></div><h4>${esc(t.t.replace(/ \(.*\)$/,''))}</h4>
 <p>السيد/ة: <b>${esc(d.name)}</b>، رقم الهوية أو الإقامة: ${esc(d.idn)}، المهنة: ${esc(d.prof)}</p>${t.b(d).map(x=>`<p>${esc(x)}</p>`).join('')}
 <div class="lts"><p>المدير المسؤول: ........................ التوقيع: ............ الختم</p>${t.id!=='cert'?'<p>استلمت الأصل: ........................ التاريخ: ............</p>':''}</div><p class="ltn">نموذج استرشادي من محاكي المنصات، راجعه قبل الاعتماد.</p></div>`}
function aiDocs(){if(!AIDOC)return `<p class="sub">نماذج تتعبى من بيانات منشأتك وموظفيك في المحاكي. تنسخ نصها أو تطبعها، والطباعة تقدر تحفظها PDF.</p><div class="tpg">${AIT.map(t=>`<button data-a="aiDoc" data-x="${t.id}"><b>${esc(t.t)}</b></button>`).join('')}</div>`;
 const t=AIT.find(x=>x.id===AIDOC),F=AIF[t.id]||(AIF[t.id]={}),d=aiTplData(t),E=(S.emps||[]).filter(e=>!e.left);
 const inp=f=>{const v=F[f.k]!=null?F[f.k]:(f.dv||(f.t==='date'?aiIso():''));return `<label>${f.l}${f.t==='select'?`<select data-aif="${f.k}">${f.o.map(o=>`<option${(F[f.k]||f.o[0])===o?' selected':''}>${o}</option>`).join('')}</select>`:f.t==='textarea'?`<textarea data-aif="${f.k}" rows="3">${esc(v)}</textarea>`:`<input data-aif="${f.k}" type="${f.t==='number'?'number':f.t==='date'?'date':'text'}" value="${esc(v)}"${f.ph?` placeholder="${esc(f.ph)}"`:''}>`}</label>`};
 return `<p>${aiBtn('aiDoc','','← كل المستندات')}</p><div class="card"><h3>${esc(t.t)}</h3><div class="row"><label>اختر الموظف<select id="aiemp"><option value="">بدون</option>${E.map(e=>`<option value="${esc(e.id)}"${F.eid===e.id?' selected':''}>${esc(e.name)}</option>`).join('')}</select></label></div>
 <div class="row aif">${AI_EMPF.concat(t.f).map(inp).join('')}</div></div>
 <div id="aiprev">${aiLetter(t,d)}</div><div class="lr"><button class="b pri" data-a="aiPrint">معاينة وطباعة</button><button class="b" data-a="aiCopy">نسخ النص</button></div>`}
function aiCalc(){const tabs=AI_CALC.map(c=>`<button data-a="aiCalcGo" data-x="${c[0]}" class="${AIC===c[0]?'on':''}" aria-pressed="${AIC===c[0]}">${c[1]}</button>`).join(''),R=AIR[AIC],I=(id,l,t,o)=>`<label>${l}${t==='sel'?`<select id="${id}">${o.map(([v,x])=>`<option value="${v}">${x}</option>`).join('')}</select>`:`<input id="${id}" type="number" min="0">`}</label>`;let b='';
 if(AIC==='eos')b=window.LIBD?`<div class="libm">${lbCalc().split('<div class="card"><h3>فئة')[0]}</div>`:'<p class="note">جاري تحميل المكتبة…</p>';
 else if(AIC==='notice')b=`<div class="row">${I('anW','من ينهي العقد','sel',[['emp','صاحب العمل'],['wrk','العامل']])}${I('anT','نوع العقد','sel',[['open','غير محدد المدة'],['fixed','محدد المدة']])}${I('anM','الأجر يدفع شهرياً؟','sel',[['yes','نعم'],['no','لا']])}${I('anL','السبب مشروع؟','sel',[['yes','نعم'],['no','لا']])}${I('anA','الأجر الشهري')}${I('anY','سنوات الخدمة')}${I('anR','الأشهر الباقية (للعقد المحدد)')}${I('anG','أيام الإشعار اللي أعطيتها')}<button class="b pri" data-a="aiCalcRun">احسب</button></div>${R?`<p class="lbres">مدة الإشعار المطلوبة: <b>${R.req?R.req+' يوماً':'ما فيه (العقد المحدد ينتهي بمدته)'}</b>${R.short?`<br>نقص الإشعار ${R.short} يوماً، وتدفع عنها <b>${aiN(R.pay76)} ريال</b> (المادة 76)`:''}${R.comp?`<br>التعويض عن الإنهاء لسبب غير مشروع: <b>${aiN(R.comp)} ريال</b> (المادة 77، وبحد أدنى أجر شهرين)`:''}</p>`:''}<p class="note">المادة 75: صاحب العمل 60 يوماً والعامل 30 يوماً إذا الأجر شهري، و30 يوماً للطرفين إذا مو شهري. تقريبي للتدريب.</p>`;
 else if(AIC==='ot')b=`<div class="row">${I('aoW','الأجر الشهري الفعلي')}${I('aoB','الأجر الأساسي')}${I('aoH','عدد الساعات الإضافية')}<button class="b pri" data-a="aiCalcRun">احسب</button></div>${R?`<p class="lbres">أجر الساعة الإضافية تقريباً: <b>${R.one} ريال</b><br>المجموع: <b>${aiN(R.tot)} ريال</b></p>`:''}<p class="note">المادة 107: أجر الساعة مضافاً إليه 50% من الأجر الأساسي. الحساب على شهر 30 يوماً ويوم 8 ساعات، تقريبي.</p>`;
 else if(AIC==='sick')b=`<div class="row">${I('asD','مجموع أيام الإجازة المرضية في السنة')}<button class="b pri" data-a="aiCalcRun">احسب</button></div>${R?`<p class="lbres">بأجر كامل: <b>${R.full}</b> يوم · بثلاثة أرباع الأجر: <b>${R.q}</b> يوم · بدون أجر: <b>${R.none}</b> يوم${R.over?`<br>${R.over} يوم زيادة عن الحد (120 يوماً)`:''}</p>`:''}<p class="note">المادة 117، والسنة تبدأ من أول إجازة مرضية.</p>`;
 else b=window.LIBD?`<div class="row"><label>بند المخالفة<select id="afV">${LIBD.viol.map(v=>`<option value="${v.n}">${v.n}. ${esc(v.t.slice(0,60))}</option>`).join('')}</select></label>${I('afN','عدد عمال المنشأة')}${I('afC','عدد الحالات (إذا تتعدد)')}<button class="b pri" data-a="aiCalcRun">احسب</button></div>${R?`<p class="lbres">${esc(R.cat)}: <b>${R.amt==null?'لا ينطبق':aiN(R.amt)+' ريال'}</b>${R.m&&R.amt!=null?` × ${R.cnt} (${esc(R.m)}) = <b>${aiN(R.amt*R.cnt)} ريال</b>`:''}</p>`:''}<p class="note">من جدول المخالفات (القرار 112377 وتاريخ 21/8/1447هـ).</p>`:'<p class="note">جاري تحميل المكتبة…</p>';
 return `<div class="seg" role="group" aria-label="الحاسبة">${tabs}</div><div class="card" style="margin-top:12px">${b}</div>`}
function vAI(){const tabs=[['find','ابحث'],['paths','المسارات'],['docs','المستندات'],['calc','الحاسبات']];
 return `<header class="top"><a class="brand" href="#ai"><span class="logo">م</span><span><b>المساعد</b><small>محاكاة، بيئة تدريب</small></span></a><div class="tr"><a class="b" href="#lib">المكتبة</a><button data-a="libBack">رجوع</button></div></header>${TAPE}
 <main id="mn" class="libm"><div class="ph"><div><h1>المساعد</h1><p class="sub">قل له وش تبي تسوي، ويعطيك الإجراء كامل عبر المنصات، والنظام اللي يحكمه، والمستند الجاهز. هذي الطريقة ما تستهلك توكنز.</p></div></div>
 <div class="seg lbt" role="tablist" aria-label="أقسام المساعد">${tabs.map(([k,l])=>`<button role="tab" data-a="aiV" data-x="${k}" class="${AIV===k?'on':''}" aria-selected="${AIV===k}">${l}</button>`).join('')}</div>
 ${AIV==='paths'?aiPaths():AIV==='docs'?aiDocs():AIV==='calc'?aiCalc():aiFind()}
 <p class="foot">محاكاة تعليمية. الخطوات من أدلة المنصات الرسمية كما في المحاكي، والمستندات نماذج استرشادية. للقرار النهائي ارجع للنص الرسمي.</p></main>`}
// الأفعال
A.aiV=x=>{AIV=['find','paths','docs','calc'].includes(x)?x:'find'};A.aiSug=x=>{AIQ=x;AIV='find'};A.aiG=x=>{AIG=AI_GR.some(g=>g[0]===x)?x:'all'};
A.aiJ=x=>{AIV='paths';AIJ=x||null;AIO=0;setTimeout(()=>scrollTo(0,0),0)};A.aiO=x=>{AIO=+x||0};
A.aiDoc=x=>{AIV='docs';AIDOC=AIT.some(t=>t.id===x)?x:null};A.aiCalcGo=x=>{AIV='calc';AIC=AI_CALC.some(c=>c[0]===x)?x:'eos'};
A.aiLibTp=x=>{LBV='topics';LBT=x;location.hash='#lib'};A.aiLibQ=x=>{LBV='ask';LBQ=x;location.hash='#lib'};
A.aiCalcRun=()=>{const v=id=>(document.getElementById(id)||{}).value;
 if(AIC==='notice')AIR.notice=aiNotice(v('anW'),v('anM'),v('anT'),v('anA'),v('anY'),v('anR'),v('anL'),v('anG'));
 else if(AIC==='ot')AIR.ot=aiOT(v('aoW'),v('aoB'),v('aoH'));else if(AIC==='sick')AIR.sick=aiSick(v('asD'));
 else if(AIC==='fine'&&window.LIBD){const V=LIBD.viol.find(x=>String(x.n)===v('afV')),c=lbCat(v('afN'))||'c';AIR.fine={cat:LB_CAT[c],amt:V[c],m:V.m,cnt:Math.max(1,+v('afC')||1)}}};
function aiText(){const t=AIT.find(x=>x.id===AIDOC),d=aiTplData(t);return [aiEst(),'التاريخ: '+d.date,t.t,'السيد/ة: '+d.name+'، رقم الهوية أو الإقامة: '+d.idn+'، المهنة: '+d.prof,...t.b(d),'المدير المسؤول: ........ التوقيع: ........ الختم'].join('\n')}
A.aiCopy=()=>{const t=aiText(),ok=()=>toast('انسخ النص'),old=()=>{try{const ta=document.createElement('textarea');ta.value=t;ta.setAttribute('readonly','');ta.style.cssText='position:fixed;top:-1000px';document.body.appendChild(ta);ta.select();const r=document.execCommand('copy');ta.remove();r?ok():toast('ما قدرت أنسخ، حدد النص من المعاينة وانسخه',1)}catch(e){toast('ما قدرت أنسخ، حدد النص من المعاينة وانسخه',1)}};
 try{navigator.clipboard.writeText(t).then(ok,old)}catch(e){old()}};
A.aiPrint=()=>{const t=AIT.find(x=>x.id===AIDOC);if(!t)return;modal(`<div class="libm">${aiLetter(t,aiTplData(t))}</div>`,[['طباعة',()=>{print();return false}],['إغلاق',X]])};
let AI_T=0;
document.addEventListener('input',e=>{const el=e.target;if(!el)return;
 if(el.id==='aiq'){AIQ=el.value;clearTimeout(AI_T);AI_T=setTimeout(()=>{const o=document.getElementById('aires');if(o)o.innerHTML=aiRes()},220)}
 else if(el.dataset&&el.dataset.aif&&AIDOC){(AIF[AIDOC]=AIF[AIDOC]||{})[el.dataset.aif]=el.value;const t=AIT.find(x=>x.id===AIDOC),o=document.getElementById('aiprev');if(o)o.innerHTML=aiLetter(t,aiTplData(t))}});
document.addEventListener('change',e=>{const el=e.target;if(el&&el.id==='aiemp'&&AIDOC){const F=AIF[AIDOC]=AIF[AIDOC]||{},em=(S.emps||[]).find(x=>x.id===el.value);F.eid=el.value;if(em){F.name=em.name;F.idn=em.id;F.prof=em.prof;if(AIDOC==='cert')F.wage=String((em.basic||0)+(em.hous||0)+(em.trans||0))}render()}
 else if(el&&el.tagName==='SELECT'&&el.dataset&&el.dataset.aif&&AIDOC){(AIF[AIDOC]=AIF[AIDOC]||{})[el.dataset.aif]=el.value;const t=AIT.find(x=>x.id===AIDOC),o=document.getElementById('aiprev');if(o)o.innerHTML=aiLetter(t,aiTplData(t))}});
document.head.insertAdjacentHTML('beforeend','<style>.libm .aist{margin:10px 0;padding-inline-start:22px}.libm .aist>li{margin:10px 0;line-height:1.8}.libm .aist .lr{margin-top:6px}.libm .aif label{min-width:200px;flex:1}.libm .aif textarea{min-height:70px;padding:6px 8px;border:1px solid #cfc6df;border-radius:8px;font:inherit;font-size:16px}.libm .ltr{background:#fff;border:1px solid #ddd5ea;border-radius:10px;padding:18px 20px;margin:12px 0;line-height:1.9}.libm .lth{display:flex;flex-wrap:wrap;gap:6px 18px;justify-content:space-between;border-bottom:1px solid #eee;padding-bottom:8px}.libm .ltr h4{text-align:center;margin:12px 0;font-size:17px}.libm .lts{margin-top:18px}.libm .ltn{color:#7a7386;font-size:12.5px;border-top:1px dashed #ddd;padding-top:6px}.libm .aiai{background:#f8f6fc}.libm .srch input{flex:1;min-width:0;font-size:16px}</style>');
LN_MENU.push(['#ai','المساعد']);BNAV.push(['ai','المساعد','search']);
(function(){const nv=document.querySelector('#lnk nav');if(nv&&!nv.querySelector('a[href="#ai"]'))nv.insertAdjacentHTML('beforeend','<a href="#ai">المساعد</a>')})();
let AI_W=0;const _rL23=render;render=function(){if(/^#ai(\/|$)/.test(location.hash)){const app=$('#app');if(app){if(!window.LIBD){libLoad();if(!AI_W)AI_W=setInterval(()=>{if(window.LIBD||LBLD===3){clearInterval(AI_W);AI_W=0;if(/^#ai/.test(location.hash))render()}},300)}app.innerHTML=vAI()}return}return _rL23()};

// ---- self-test ----
const _q23st=selftest2;selftest2=function(o,T){_q23st(o,T);const r={},sv={V:AIV,Q:AIQ,J:AIJ,O:AIO,D:AIDOC,C:AIC,F:JSON.stringify(AIF),R:JSON.stringify(AIR)},go=f=>{try{f()}catch(e){r.err=(r.err||'')+e.message+'; '}};
 go(()=>{const ok=h=>h.includes('class="tape"')&&h.includes('محاكاة')&&!/undefined|NaN|\[object/.test(h);
  r.routes=AIJS.every(j=>(j.o?j.o.flatMap(x=>x.s):j.s).every(s=>!s[0]||(AI_PN[s[0]]&&LN_FILES[s[0]]&&aiRouteOk(s[0],s[1])&&(!s[3]||(GUIDE[s[1].replace('svc/','')]||[]).some(g=>g.t===s[3])))));
  r.refs=AIJS.every(j=>(j.lb||[]).every(id=>!window.LIBD||LIBD.topics.some(t=>t.id===id))&&(j.doc||[]).every(id=>AIT.some(t=>t.id===id))&&(j.calc||[]).every(id=>AI_CALC.some(c=>c[0]===id)))&&AIJS.length>=25&&new Set(AIJS.map(j=>j.id)).size===AIJS.length;
  r.s1=(aiSearch('ابغي استخرج اقامة لعامل جديد').top||{}).id==='iqama_issue'&&(aiSearch('تمديد خروج وعودة').top||{}).id==='reentry_ext'&&aiSearch('ابغي امدد فيزا لموظف جديد').clar===true;
  r.s2=(aiSearch('أوظف عامل من الخارج').top||{}).id==='hire_foreign'&&(aiSearch('موظف يبي يستقيل').top||{}).id==='resign'&&(aiSearch('رفع ملف حماية الأجور').top||{}).id==='wps'&&((aiSearch('تغيير مهنة').g.qs||[])[0]||{}).id==='prof';
  const tq=(q,id)=>(aiSearch(q).top||{}).id===id,bq=(q,id)=>(aiSearch(q).best||{}).id===id;
  r.s3=tq('كيف اجدد اقامه','iqama_renew')&&tq('ابي افصل موظف','terminate')&&tq('عامل تصاوب في الشغل','injury')&&tq('ابي انقل كفالة عامل','transfer')&&tq('تجديد رخصة العمل','wp_renew')&&tq('موظف غايب 12 يوم','absence')&&tq('الموظف تأخر 20 دقيقة','discipline')&&tq('ابغى ارفع الرواتب','wps')&&tq('ابي افتح شركة','new_company')&&tq('كيف اسجل موظف في التأمينات','gosi_reg')&&tq('عندي مخالفة من مكتب العمل','violation')&&tq('عامل هارب','absence');
  r.s4=bq('ابي اسوي شهادة خبرة','cert')&&bq('كم مكافأة نهاية الخدمة','eos')&&!aiSearch('').top&&aiSearch('فيزا').clar;
  const n=aiNotice('emp','yes','open',9000,4,0,'no',20);r.calc=n.req===60&&n.short===40&&n.pay76===12000&&n.comp===18000&&aiNotice('wrk','yes','open',6000,1,0,'yes',30).short===0&&aiNotice('emp','yes','fixed',5000,0,6,'no',0).comp===30000&&aiOT(9000,6000,10).one===50&&aiOT(9000,6000,10).tot===500&&aiSick(100).q===60&&aiSick(100).none===10&&aiAddDays('2026-12-17',60)==='2027-02-15';
  r.tpl=AIT.every(t=>{AIDOC=t.id;AIF[t.id]={name:'س',idn:'1',prof:'محاسب',dec:'تأجيل',post:'90'};const h=aiLetter(t,aiTplData(t));return !/undefined|NaN/.test(h)&&h.includes(esc(aiEst()))&&(t.id!=='resign'||h.includes('(60)'))&&aiText().length>40});
  AIQ='أبي أمدد فيزا لموظف';r.views=['find','paths','docs','calc'].every(v=>{AIV=v;AIDOC=null;AIJ=null;return ok(vAI())})&&(AIV='paths',AIJ='terminate',AIO=1,ok(vAI()))&&(AIV='docs',AIDOC='notice',ok(vAI()))&&['eos','notice','ot','sick','fine'].every(c=>{AIV='calc';AIC=c;return ok(vAI())});
  r.menu=LN_MENU.some(m=>m[0]==='#ai')});
 T('ai.view',()=>{AIV='find';return vAI()});
 o.ai=r;Object.keys(r).forEach(k=>T('ai.'+k,()=>{if(k==='err'||!r[k])throw new Error(k==='err'?r.err:'failed');return 'ok'.repeat(20)}));
 AIV=sv.V;AIQ=sv.Q;AIJ=sv.J;AIO=sv.O;AIDOC=sv.D;AIC=sv.C;AIF=JSON.parse(sv.F);AIR=JSON.parse(sv.R)};

// ===== q24.js: عربي وإنجليزي مع بعض في المساعد (#ai) والمكتبة (#lib) =====
// القاموس في endata.js (window.LIBEN.d: النص العربي ← الإنجليزي) وينحمل أول ما تنفتح الصفحتين.
// بعد كل عرض: كل نص عربي له ترجمة ينضاف تحته سطر إنجليزي (span.en). النصوص الرسمية (المواد والجداول) تبقى عربي.
// المستندات تطلع بالعربي وتحت كل فقرة الإنجليزي، والحاسبات تضيف سطر النتيجة بالإنجليزي. زر EN يخفيها ويظهرها.
let ENLD=0;
const EN_ON=()=>{try{return localStorage.getItem('ln-en')!=='0'}catch(e){return true}};
let enActive=()=>/^#(ai|lib)(\/|$)/.test(location.hash);
const enC=t=>String(t==null?'':t).replace(/\s+/g,' ').trim();
const EN_AR=/[\u0621-\u064a]/;
function enLoad(){if(window.LIBEN||ENLD===1)return;ENLD=1;const s=document.createElement('script');s.src='endata.js';s.onload=()=>{ENLD=2;enAll()};s.onerror=()=>{ENLD=3};document.head.appendChild(s)}
if(location.hash==='#selftest'&&!window.LIBEN)document.write('<script src="endata.js"><\/script>');
const EN_PN={'قوى':'Qiwa','مقيم':'Muqeem','التأمينات':'GOSI','مُدد':'Mudad','الغرفة التجارية':'Chamber of Commerce','بلدي':'Balady','منصة الأعمال':'Business Platform','صناعي':'Senaei (industry)','خارج المحاكي':'Outside the simulator'};
const EN_ORD=['الأول','الثاني','الثالث','الرابع','الخامس','السادس','السابع','الثامن','التاسع','العاشر','الحادي عشر','الثاني عشر','الثالث عشر','الرابع عشر','الخامس عشر','السادس عشر'];
const EN_SRC={'النظام':'Labor Law','اللائحة':'Executive Regulation','التفتيش':'Inspection Regulation','نظام العمل':'the Labor Law','اللائحة التنفيذية':'the Executive Regulation','لائحة تفتيش العمل':'the Labor Inspection Regulation'};
const EN_TIME={'أول مرة':'1st time','ثاني مرة':'2nd time','ثالث مرة':'3rd time','رابع مرة':'4th time'};
const enD=t=>{const D=window.LIBEN&&LIBEN.d;return D&&D[t]||''};
const enArt=(n,b,b2)=>'Article '+n+(b?' bis'+(b2?' '+b2.trim():''):'');
const enFine=t=>t.replace(/فئة ج/g,'Cat. C').replace(/فئة ب/g,'Cat. B').replace(/فئة أ/g,'Cat. A').replace(/لا ينطبق/g,'N/A').replace(/تتعدد بتعدد (.+?)( ريال)?$/,(m,x,r)=>'× each '+(enD(x)||x)+(r?' SAR':'')).replace(/ ريال$/,' SAR');
const EN_P=[
 [/^\d+\. /,()=>''],
 [/^← (.+)$/,m=>{const e=enT(m[1]);return e?'← '+e:''}],
 [/^(.+?) ?↗$/,m=>{const e=enT(m[1]);return e?e+' ↗':''}],
 [/^خطوات قوى: (.+)$/,m=>{const e=enT(m[1]);return e?'Qiwa steps: '+e:''}],
 [/^افتح في (.+)$/,m=>EN_PN[m[1]]?'Open in '+EN_PN[m[1]]:''],
 [/^(قوى|مقيم|التأمينات|مُدد|الغرفة التجارية|بلدي|منصة الأعمال|صناعي): (.+)$/,m=>{const e=enT(m[2]);return e?EN_PN[m[1]]+': '+e:''}],
 [/^بند (\d+)(:?)$/,m=>'Item '+m[1]+m[2]],
 [/^بند (\d+) في جدول المخالفات$/,m=>'Item '+m[1]+' in the violations table'],
 [/^المادة (\d+)( مكرر( \d)?)?(?: \((النظام|اللائحة|التفتيش)\))?$/,m=>enArt(m[1],m[2],m[3])+(m[4]?' ('+EN_SRC[m[4]]+')':'')],
 [/^المادة (\d+)( مكرر( \d)?)? من (نظام العمل|اللائحة التنفيذية|لائحة تفتيش العمل)$/,m=>enArt(m[1],m[2],m[3])+' of '+EN_SRC[m[4]]],
 [/^\(المادة (\d+)\)$/,m=>'(Article '+m[1]+')'],
 [/^م(\d+)( مكرر( \d)?)?$/,m=>'Art. '+m[1]+(m[2]?' bis'+(m[3]?' '+m[3].trim():''):'')],
 [/^: (.+)$/,m=>{const e=enT(m[1]);return e?': '+e:''}],
 [/^بطاقة (\d+) من (\d+)$/,m=>'Card '+m[1]+' of '+m[2]],
 [/^نتيجتك: (\d+) من (\d+)$/,m=>'Your score: '+m[1]+' of '+m[2]],
 [/^(\d+) أسئلة عشوائية من (\d+) موضوع \((\d+) سؤال\)\.(?: آخر نتيجة: (\d+) من (\d+)، وأعلى نتيجة: (\d+)\.)?$/,m=>m[1]+' random questions from '+m[2]+' topics ('+m[3]+' questions).'+(m[4]?' Last score: '+m[4]+' of '+m[5]+', best score: '+m[6]+'.':'')],
 [/^([\d,\.]+) ريال$/,m=>m[1]+' SAR'],
 [/^فئة [أبج]: /,m=>enFine(m.input)],
 [/^· تتعدد بتعدد (.+?)( ريال)?$/,m=>'· × each '+(enD(m[1])||m[1])+(m[2]?' SAR':'')],
 [/^فئة ([أبج]) \(.+\)(:?)$/,m=>{const e=enD(m.input.replace(/:$/,''));return e?e+m[2]:''}],
 [/^(أول مرة|ثاني مرة|ثالث مرة|رابع مرة): /,m=>m.input.split(' · ').map(p=>{const i=p.indexOf(': ');if(i<0)return enD(p)||p;const l=p.slice(0,i),v=p.slice(i+2);return (EN_TIME[l]||l)+': '+(/^[\d%\-\s]+$/.test(v)?v:(enD(v)||v))}).join(' · ')],
 [/^(مواعيد العمل|تنظيم العمل|سلوك العامل) (\d+)$/,m=>(enD(m[1])||m[1])+' '+m[2]],
 [/^جزاء: (.+) (\d+)$/,m=>'Penalty: '+(enD(m[1])||m[1])+' '+m[2]],
 [/^(\d+) خطوات(?: · (\d+) حالات)? · (.+)$/,m=>m[1]+' steps'+(m[2]?' · '+m[2]+' cases':'')+' · '+m[3].split('، ').map(p=>EN_PN[p]||p).join(', ')],
 [/^سؤال (\d+) من (\d+) · الصح (\d+)$/,m=>'Question '+m[1]+' of '+m[2]+' · Correct '+m[3]],
 [/^الباب (.+?)(?: · الفصل (.+?))?(?: \((\d+)\))?$/,m=>{const i=EN_ORD.indexOf(m[1]),j=m[2]?EN_ORD.indexOf(m[2]):-2;if(i<0||j===-1)return '';return 'Part '+(i+1)+(m[2]?' · Chapter '+(j+1):'')+(m[3]?' ('+m[3]+')':'')}],
 [/^الفصل (.+?)(?: \((\d+)\))?$/,m=>{const j=EN_ORD.indexOf(m[1]);return j<0?'':'Chapter '+(j+1)+(m[2]?' ('+m[2]+')':'')}],
 [/^(.+) \((\d+)\)$/,m=>{const e=enT(m[1]);return e?e+' ('+m[2]+')':''}]];
let EN_PX=null;function enPre(t){const D=window.LIBEN&&LIBEN.d;if(!D)return '';const p=t.replace(/…$/,'').trim();if(p.length<25)return '';
 if(!EN_PX){EN_PX=new Map();Object.keys(D).forEach(k=>{if(k.length>=30){const h=k.slice(0,25);if(!EN_PX.has(h))EN_PX.set(h,[]);EN_PX.get(h).push(k)}})}
 const k=(EN_PX.get(p.slice(0,25))||[]).find(x=>x.startsWith(p));if(!k)return '';const e=D[k],n=Math.max(50,Math.round(e.length*p.length/k.length));if(n>=e.length)return e;const c=e.lastIndexOf(' ',n);return e.slice(0,c>30?c:n)+'…'}
function enT(t){t=enC(t);if(!t)return '';const d=enD(t);if(d)return d;if(/…$/.test(t)){const x=enPre(t);if(x)return x}
 const m=t.match(/^(.*?[^:.؟?،,!])([:.؟?،,!]+)$/);if(m){const e=enD(m[1]);if(e)return e+m[2].replace(/؟/g,'?').replace(/،/g,',')}
 for(const [re,f] of EN_P){const x=t.match(re);if(x){const r=f(x);if(r)return r;if(re.source==='^\\d+\\. ')return ''}}
 return ''}
function enNode(n){const p=n.parentElement;if(!p||!EN_ON()||p.closest('script,style,textarea,[data-en-skip],.en'))return;
 const t=enC(n.data);if(!t||!EN_AR.test(t))return;
 if(p.tagName==='OPTION'){if(p.dataset.en)return;const e=enT(t);if(!e)return;if(!p.hasAttribute('value'))p.setAttribute('value',p.textContent);p.dataset.en='1';p.textContent=t+' | '+e;return}
 const nx=n.nextSibling;if(nx&&nx.nodeType===1&&nx.classList.contains('en'))return;
 const e=enT(t);if(!e)return;const s=document.createElement('span');s.className='en';s.lang='en';s.dir='ltr';s.textContent=e;n.after(s)}
function enRoot(r){if(!r||!window.LIBEN||!EN_ON())return;if(r.nodeType===3){enNode(r);return}if(r.nodeType!==1)return;
 if(r.closest&&r.closest('[data-en-skip],.en'))return;const tw=document.createTreeWalker(r,NodeFilter.SHOW_TEXT),L=[];let n;while(n=tw.nextNode())L.push(n);L.forEach(enNode)}
function enBtn(){if(!enActive())return;const tr=document.querySelector('#app main .ph');if(!tr||tr.querySelector('[data-a="enTog"]'))return;const on=EN_ON();
 tr.insertAdjacentHTML('beforeend',`<button class="b en-tog" data-a="enTog" aria-pressed="${on}" title="${on?'إخفاء الإنجليزي':'إظهار الإنجليزي'}" lang="en">${on?'EN ✓':'EN'}</button>`)}
function enAll(){if(!enActive())return;enBtn();if(!EN_ON())return;enRoot(document.getElementById('app'));const ov=document.getElementById('ov');if(ov)enRoot(ov)}
A.enTog=()=>{try{localStorage.setItem('ln-en',EN_ON()?'0':'1')}catch(e){}};
const EN_Q=new Set();let EN_RAF=0;
new MutationObserver(ms=>{if(!enActive())return;ms.forEach(m=>m.addedNodes.forEach(a=>{if(a.nodeType===1&&a.classList&&a.classList.contains('en'))return;EN_Q.add(a)}));
 if(!EN_RAF)EN_RAF=requestAnimationFrame(()=>{EN_RAF=0;const q=[...EN_Q];EN_Q.clear();enBtn();if(EN_ON())q.forEach(a=>{if(a.isConnected)enRoot(a)})})}).observe(document.body,{childList:true,subtree:true});
// ---- المستندات: العربي وتحت كل فقرة الإنجليزي ----
const EN_EST={'المنشأة (أ)':'Establishment A','المنشأة (ب)':'Establishment B','المنشأة (ب) قيد التأسيس':'Establishment B (under formation)','فرع المنشأة (أ)':'Establishment A – Branch'};
const enEst=n=>EN_EST[n]||(S.bz&&S.bz.tn&&S.bz.tn.en&&String(n).includes(S.bz.tn.ar)?S.bz.tn.en+' LLC':n);
const EN_NM={'خالد سعد الدوسري':'Khalid Saad Al-Dosari','نورة محمد الشهري':'Noura Mohammed Al-Shehri','سلمان علي الغامدي':'Salman Ali Al-Ghamdi','ريم خالد العتيبي':'Reem Khalid Al-Otaibi','وانغ لي':'Wang Li','تشانغ وي':'Zhang Wei','راجيش كومار':'Rajesh Kumar','محمد عرفان':'Mohammed Irfan','أحمد السيد عبدالرحمن':'Ahmed Elsayed Abdelrahman','جوزيف سانتوس':'Joseph Santos','عبدالكريم حسين':'Abdulkarim Hussein','ساجد خان':'Sajid Khan','سوريش بابو':'Suresh Babu','مارك ريس':'Mark Reyes','ليو يانغ':'Liu Yang','رامي يوسف':'Rami Youssef','فهد ناصر القحطاني':'Fahad Nasser Al-Qahtani','لمى عبدالله الحربي':'Lama Abdullah Al-Harbi'};
const enV=v=>v==null||v===''?'....':String(v)==='....'?'....':enD(enC(v))||EN_NM[v]||String(v);
const enN=v=>+v>0?Number(Math.round(+v)).toLocaleString('en-US'):'....';
const EN_TB={
 warn:d=>['We inform you that you have been found to have committed the following violation: '+enV(d.viol)+' ('+enV(d.occ)+').','Based on the approved work regulations of the establishment, the following penalty has been decided: '+enV(d.pen)+'.','Please comply with work rules and instructions. Repeating the violation will expose you to a harsher penalty under the regulations.','You may file a written grievance within thirty days, excluding official holidays, from the date you are notified of this decision (Article 72 of the Labor Law).'],
 absence:d=>['We inform you that you have been absent from work without a valid reason since '+enV(d.from)+' for ('+(d.days||'....')+') days, '+(d.kind==='متقطع'?'intermittently':'continuously')+'.','We warn you that if your absence exceeds '+(d.kind==='متقطع'?'thirty days within one contract year':'fifteen consecutive days')+', the establishment may terminate the employment contract without an award, notice or compensation, after giving you the chance to state your objections, under paragraph (7) of Article (80) of the Labor Law.','Please return to work immediately and submit any acceptable excuse you have.'],
 invest:d=>['Under Article (71) of the Labor Law, the employee was notified in writing of the charge against him, which is: '+enV(d.viol)+'.','He was questioned, his statement was heard and his defense was investigated. His statement: '+(d.stmt?enV(d.stmt):'................................')+'.','Result of the investigation: '+(d.res?enV(d.res):'................................')+'.','Investigation committee members: '+(d.members?enV(d.members):'................................')+'.','This record is filed in the employee\'s file.'],
 decision:d=>['After investigating you on '+enV(d.inv)+' and confirming the following violation: '+enV(d.viol)+',','the following penalty has been decided: '+enV(d.pen)+', according to the approved work regulations of the establishment.','You may file a written grievance within thirty days, excluding official holidays, from the date you are notified. If it is rejected or not decided in writing within fifteen days, you may object before the labor court within thirty days, excluding official holidays (Article 72 of the Labor Law).'],
 notice:d=>['We notify you of the establishment\'s wish to terminate the open-ended employment contract concluded with you, for the following reason: '+enV(d.reason)+'.','This notice runs for ('+(d.days||'60')+') days from the date you receive it'+(aiAddDays(d.date,d.days)?', and its period ends on '+aiAddDays(d.date,d.days):'')+', under Article (75) of the Labor Law.','All your statutory dues will be paid within one week of the end of the contractual relationship (Article 88).'],
 resign:d=>d.dec==='تأجيل'?['With reference to the resignation request you submitted on '+enV(d.req)+',','we inform you that its acceptance is postponed for ('+Math.min(60,+d.post||0)+') days in the interest of work, for the following reasons: '+enV(d.why)+'.','The postponement period counts from the date you receive this explanation, and the contract remains in force during it, under Article (79 bis) of the Labor Law.']:['With reference to the resignation request you submitted on '+enV(d.req)+',','we inform you that the resignation is accepted, and the employment contract ends from the date of this acceptance under Article (79 bis) of the Labor Law.','All your dues will be paid within two weeks (Article 88).'],
 cert:d=>[enEst(aiEst())+' certifies that the above employee worked for it as '+enV(d.prof)+' from '+enV(d.join)+' to '+enV(d.end)+'.','His last monthly wage was '+(+d.wage>0?enN(d.wage)+' SAR':'....')+'.','This certificate was issued at his request free of charge, under Article (64) of the Labor Law.']};
const EN_TT={warn:'Written Warning',absence:'Absence Warning Before Termination',invest:'Investigation Record',decision:'Penalty Decision',notice:'Contract Termination Notice',resign:'Reply to Resignation Request',cert:'Service Certificate'};
const _q24L=aiLetter;aiLetter=function(t,d){if(!EN_ON()||!EN_TB[t.id])return _q24L(t,d);const A2=t.b(d),E=EN_TB[t.id](d),est=aiEst(),en=x=>`<span class="en" lang="en" dir="ltr">${esc(x)}</span>`;
 return `<div class="ltr" data-en-skip="1"><div class="lth"><b>${esc(est)}${en(enEst(est))}</b>${S.est&&S.est.cr?`<span>السجل التجاري: ${esc(S.est.cr)}${en('CR No.: '+S.est.cr)}</span>`:''}<span>التاريخ: ${esc(d.date||'')}${en('Date: '+(d.date||''))}</span></div><h4>${esc(t.t.replace(/ \(.*\)$/,''))}${en(EN_TT[t.id])}</h4>
 <p>السيد/ة: <b>${esc(d.name)}</b>، رقم الهوية أو الإقامة: ${esc(d.idn)}، المهنة: ${esc(d.prof)}${en('Mr./Ms. '+enV(d.name)+', ID/Iqama No.: '+d.idn+', Occupation: '+enV(d.prof))}</p>${A2.map((x,i)=>`<p>${esc(x)}${E[i]?en(E[i]):''}</p>`).join('')}
 <div class="lts"><p>المدير المسؤول: ........................ التوقيع: ............ الختم${en('Responsible manager: ............ Signature: ............ Stamp')}</p>${t.id!=='cert'?`<p>استلمت الأصل: ........................ التاريخ: ............${en('Original received by: ............ Date: ............')}</p>`:''}</div><p class="ltn">نموذج استرشادي من محاكي المنصات، راجعه قبل الاعتماد.${en('Guidance template from the platforms simulator. Review it before use.')}</p></div>`};
const _q24X=aiText;aiText=function(){const ar=_q24X();if(!EN_ON())return ar;const t=AIT.find(x=>x.id===AIDOC);if(!t||!EN_TB[t.id])return ar;const d=aiTplData(t),est=aiEst();
 return ar+'\n\n'+[enEst(est),'Date: '+d.date,EN_TT[t.id],'Mr./Ms. '+enV(d.name)+', ID/Iqama No.: '+d.idn+', Occupation: '+enV(d.prof),...EN_TB[t.id](d),'Responsible manager: ........ Signature: ........ Stamp'].join('\n')};
// ---- الحاسبات: سطر النتيجة بالإنجليزي ----
function enCalcLine(c,R){if(c==='notice')return 'Required notice: '+(R.req?R.req+' days':'none (a fixed-term contract ends with its term)')+(R.short?' · Notice shortfall '+R.short+' days, you pay '+aiN(R.pay76)+' SAR (Article 76)':'')+(R.comp?' · Compensation for termination without a valid reason: '+aiN(R.comp)+' SAR (Article 77, at least two months\' wage)':'');
 if(c==='ot')return 'Overtime hour pay, approx.: '+R.one+' SAR · Total: '+aiN(R.tot)+' SAR';
 if(c==='sick')return 'Full pay: '+R.full+' days · Three-quarters pay: '+R.q+' days · Unpaid: '+R.none+' days'+(R.over?' · '+R.over+' days over the limit (120 days)':'');
 if(c==='fine')return (enD(R.cat)||R.cat)+': '+(R.amt==null?'not applicable':aiN(R.amt)+' SAR'+(R.m?' × '+R.cnt+' ('+(enD(R.m)||R.m)+') = '+aiN(R.amt*R.cnt)+' SAR':''));return ''}
const enRes=(h,line)=>line?h.replace(/<p class="lbres">([\s\S]*?)<\/p>/,(m,x)=>`<p class="lbres" data-en-skip="1">${x}</p><p class="en lbres-en" lang="en" dir="ltr">${esc(line)}</p>`):h;
const _q24C=aiCalc;aiCalc=function(){const h=_q24C(),R=AIR[AIC];return EN_ON()&&R&&AIC!=='eos'?enRes(h,enCalcLine(AIC,R)):h};
const EN_WHY={emp:'termination by the employer, end of contract or agreement: full award',res:'resignation: none under 2 years, one third for 2 to 5 years, two thirds for 5 to 10 years, full after 10 years',fm:'force majeure, or a female worker within 6 months of marriage or 3 of giving birth: full award',a81:'leaving work under Article 81: full award',a80:'termination under Article 80: no award'};
const _q24E=lbCalc;lbCalc=function(){const h=_q24E(),e=LBE;return EN_ON()&&e?enRes(h,'End-of-service award: '+lbN(e.v)+' SAR · '+(EN_WHY[e.r]||'')):h};
document.head.insertAdjacentHTML('beforeend','<style>.en{display:block;direction:ltr;text-align:right;unicode-bidi:isolate;font-family:system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;font-size:.8em;line-height:1.45;font-weight:400;color:#5d6876;margin-top:2px}h1>.en{font-size:.5em;margin-top:4px}h3>.en,h4>.en{font-size:.72em}button>.en,a.b>.en,.chip>.en,summary>.en{text-align:center;color:inherit;opacity:.8;font-size:.72em}summary>.en{display:inline;margin-inline-start:6px}th>.en{font-size:.72em;text-align:center}.tape>.en{text-align:center;color:inherit;opacity:.85}.lbres-en{font-size:.85em;margin:-4px 0 10px}.ltr .en{font-size:.86em;color:#4d5866}.libm .lbl>.en,label>.en{margin-bottom:2px}header.top .en{display:none}.ph .en-tog{flex:none;font-size:13px;padding:6px 12px}</style>');
const _rL24=render;render=function(){const r=_rL24();if(enActive()){enLoad();enBtn()}return r};

// ---- self-test ----
const _q24st=selftest2;selftest2=function(o,T){_q24st(o,T);const r={},sv={V:AIV,Q:AIQ,J:AIJ,D:AIDOC,C:AIC,F:JSON.stringify(AIF),R:JSON.stringify(AIR),LV:LBV,LT:LBT,LQ:LBQ,LS:LBS,LK:LBVK,LG:LBVG,LE:LBE},go=f=>{try{f()}catch(e){r.err=(r.err||'')+e.message+'; '}};
 let on=true;try{on=localStorage.getItem('ln-en')}catch(e){}
 go(()=>{try{localStorage.setItem('ln-en','1')}catch(e){}
  r.dict=!!(window.LIBEN&&LIBEN.d&&Object.keys(LIBEN.d).length>800);
  const D=LIBD,OFF=[];D.law.concat(D.reg,D.insp).forEach(a=>OFF.push(enC(a.t)));D.viol.forEach(v=>OFF.push(enC(v.t)));D.pen.forEach(p=>{OFF.push(enC(p.t));if(p.x)OFF.push(enC(p.x))});D.env.forEach(e=>OFF.push(enC(e)));Object.values(D.idx).forEach(a=>a.forEach(x=>OFF.push(enC(x.t))));D.docs.forEach(d=>OFF.push(enC(d.ref)));
  const IDX=new Set(Object.values(D.idx).flatMap(a=>a.map(x=>enC(x.t)))),names=new Set((S.emps||[]).map(e=>e.name).concat(Object.keys(EN_EST))),off=t=>{const k=t.replace(/…$/,'').replace(/ ?↗$/,'').trim();return names.has(k)||IDX.has(k)||/^[مأن]$/.test(k)||(k.length>=20&&OFF.some(x=>x.includes(k)))||/^\d+\. /.test(k)};
  const miss=new Set(),chk=h=>{const el=document.createElement('div');el.innerHTML=h;enRoot(el);const tw=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);let n;while(n=tw.nextNode()){const p=n.parentElement,t=enC(n.data);if(!t||!EN_AR.test(t)||p.closest('.en,[data-en-skip],script,style,textarea'))continue;
   if(p.tagName==='OPTION'){if(!p.dataset.en&&!off(t))miss.add(t);continue}const nx=n.nextSibling;if(!(nx&&nx.nodeType===1&&nx.classList.contains('en'))&&!off(t))miss.add(t)}};
  const V=(h,f)=>{f();chk(h==='#ai'?vAI():vLib2())};
  AIF={};AIR={};
  ['','ابغى استخرج اقامة لعامل جديد','فيزا','كم مكافأة نهاية الخدمة','موظف غايب 12 يوم','حماية الأجور','zzz'].forEach(q=>V('#ai',()=>{AIV='find';AIQ=q}));
  AI_GR.forEach(g=>V('#ai',()=>{AIV='paths';AIJ=null;AIG=g[0]}));AIJS.forEach(j=>(j.o||[0]).forEach((x,i)=>V('#ai',()=>{AIV='paths';AIJ=j.id;AIO=i})));
  V('#ai',()=>{AIV='docs';AIDOC=null});AIT.forEach(t=>V('#ai',()=>{AIV='docs';AIDOC=t.id}));
  AI_CALC.forEach(c=>V('#ai',()=>{AIV='calc';AIC=c[0];AIR={notice:{req:60,short:40,pay76:12000,comp:18000},ot:{one:50,tot:500},sick:{full:30,q:60,none:10,over:5},fine:{cat:LB_CAT.c,amt:1000,m:'العمال',cnt:2}}}));
  V('#ai',()=>{AIV='calc';AIC='eos';LBE={y:4,m:0,w:9000,r:'res',v:12000,why:'x'}});LBE=null;
  ['','موظف تأخر 20 دقيقة وش جزاؤه؟','غاب 3 أيام','المادة 80','استقالة','zzz'].forEach(q=>V('#lib',()=>{LBV='ask';LBQ=q}));
  V('#lib',()=>{LBV='topics';LBT=null});LIBD.topics.forEach(t=>V('#lib',()=>{LBV='topics';LBT=t.id}));
  ['law','reg','insp'].forEach(s=>V('#lib',()=>{LBV='law';LBS=s;LBLQ=''}));['org','emp'].forEach(k=>['all','g','n'].forEach(g=>V('#lib',()=>{LBV='viol';LBVK=k;LBVG=g})));
  V('#lib',()=>{LBV='docs';LBDOC=null});V('#lib',()=>{LBV='train';LBZ=null});
  V('#lib',()=>{A.libQz('all');LBZ.i=LBZ.qs.length;LBZ.sc=7});LBZ=null;V('#lib',()=>{LBV='train';LBF.show=true});
  r.miss=[...miss].slice(0,12);r.cover=miss.size===0&&enT('10 أسئلة عشوائية من 22 موضوع (50 سؤال). آخر نتيجة: 3 من 10، وأعلى نتيجة: 7.').includes('best score: 7');
  const q=D.topics.flatMap(t=>t.q);const ok=x=>!EN_AR.test(x)||!!enT(x);r.quiz=q.every(x=>ok(x[0])&&x[1].every(ok)&&ok(x[2]));r.faq=D.faq.every(f=>ok(f.q)&&ok(f.a));
  r.letters=AIT.every(t=>{AIDOC=t.id;AIF[t.id]={name:'وانغ لي',idn:'2000000101',prof:'مهندس ميكانيكي',viol:'x',dec:'تأجيل',post:'30'};const h=aiLetter(t,aiTplData(t));return h.includes('class="en"')&&h.includes(EN_TT[t.id])&&!/undefined|NaN/.test(h)&&h.includes('Wang Li')&&aiText().includes(EN_TT[t.id])});
  const sel=document.createElement('div');sel.innerHTML='<select><option>أول مرة</option></select>';enRoot(sel);const op=sel.querySelector('option');r.option=op.value==='أول مرة'&&op.textContent.includes('1st time');
  r.calc=(AIV='calc',AIC='notice',AIR={notice:{req:60,short:40,pay76:12000,comp:18000}},aiCalc().includes('Required notice: 60 days'));
  try{localStorage.setItem('ln-en','0')}catch(e){}const el=document.createElement('div');el.innerHTML='<p>المكتبة</p>';enRoot(el);r.off=!el.querySelector('.en')&&!aiLetter(AIT[0],aiTplData(AIT[0])).includes('class="en"')});
 try{on==null?localStorage.removeItem('ln-en'):localStorage.setItem('ln-en',on)}catch(e){}
 o.en=r;Object.keys(r).forEach(k=>{if(k!=='miss')T('en.'+k,()=>{if(k==='err'||!r[k])throw new Error(k==='err'?r.err:'failed '+(k==='cover'?r.miss.join(' ¦ '):''));return 'ok'.repeat(20)})});
 AIV=sv.V;AIQ=sv.Q;AIJ=sv.J;AIDOC=sv.D;AIC=sv.C;AIF=JSON.parse(sv.F);AIR=JSON.parse(sv.R);LBV=sv.LV;LBT=sv.LT;LBQ=sv.LQ;LBS=sv.LS;LBVK=sv.LK;LBVG=sv.LG;LBE=sv.LE};

// ===== q25.js: المساعد، الطريقة الثانية (بتوكنز): سؤال حر يجاوب عليه Claude من مقتطفات المكتبة والمسارات =====
// تحت نتائج البحث في تبويب «ابحث». يستخدم قدرة sample (لازم تكون معلنة في الصفحة). المقتطفات تنبني محلياً
// من بحث الطريقة الأولى (المسارات وخطوات قوى) ومن المكتبة (المواضيع والمواد والمخالفات والجزاءات)، بحد 9000 حرف.
// الجواب يتحفظ في localStorage (ln-ai2) ويرجع بدون توكنز، وكاش المنصة 24 ساعة. EN شغال: الجواب عربي وتحته إنجليزي.
let AI2S=null;const AI2={q:'',tier:'quick',busy:false,text:'',err:'',used:[],saved:false,avail:'?',ctl:null},AI2K='ln-ai2';
const AI2_OFF=['not_granted','sampling_disabled','not_declared','capability_disabled','capability_removed'];
function ai2Init(){if(AI2.avail!=='?')return;AI2.avail='checking';
 if(!(window.claude&&typeof window.claude.use==='function')){AI2.avail='no';ai2Paint();return}
 window.claude.use('sample').then(s=>{AI2S=s;AI2.avail=s?'yes':'no';ai2Paint()},()=>{AI2.avail='no';ai2Paint()})}
function ai2Load(){try{const L=JSON.parse(localStorage.getItem(AI2K)||'[]');return Array.isArray(L)?L:[]}catch(e){return []}}
function ai2Save(L){try{localStorage.setItem(AI2K,JSON.stringify(L.slice(0,30)))}catch(e){}}
const ai2Key=(q,t,en)=>lbAN(q).replace(/[؟?!.،,]/g,' ').replace(/\s+/g,' ').trim()+'|'+t+'|'+(en?1:0);
const ai2Pen=p=>p.p[1]===''?p.p[0]:['أول مرة','ثاني مرة','ثالث مرة','رابع مرة'].map((l,i)=>l+': '+(p.p[i]||'-')).join('، ');
const ai2Na=v=>v==null?'لا ينطبق':v;
function ai2Ctx(q){const r=aiSearch(q),L=window.LIBD?lbSearch(aiDia(q)):null,P=[],U=[],pn=s=>s[0]?AI_PN[s[0]]:'خارج المحاكي';
 const J=(r.top?[r.top]:[]).concat((r.g.j||[]).map(x=>AIJS.find(j=>j.id===x.id)).filter(j=>j&&j!==r.top)).slice(0,2);
 J.forEach(j=>{const one=s=>'['+pn(s)+'] '+s[2]+(s[0]==='qiwa'&&s[3]?' (خطوات قوى: '+(((GUIDE[s[1].replace('svc/','')]||[]).find(g=>g.t===s[3])||{s:[]}).s.join('؛ '))+')':'');
  P.push('مسار في المحاكي: '+j.t+'\n'+(j.o?j.o.map(o=>'حالة: '+o.l+'\n'+o.s.map((s,i)=>(i+1)+'. '+one(s)).join('\n')).join('\n'):j.s.map((s,i)=>(i+1)+'. '+one(s)).join('\n')));U.push(j.t)});
 if(!J.length)(r.g.qs||[]).slice(0,2).forEach(x=>{P.push('خدمة قوى: '+x.ti+'\n'+(GUIDE[x.id]||[]).map(g=>g.t+': '+g.s.join('؛ ')).join('\n'));U.push(x.ti)});
 if(!J.length)(r.g.sv||[]).slice(0,2).forEach(x=>{const s=aiSv()[+x.id];if(s){P.push('خدمة في '+AI_PN[s[0]]+': '+s[2]);U.push(s[2])}});
 if(L){const D=LIBD;if(L.top){const t=L.top;P.push('موضوع من المكتبة: '+t.t+'\nالخلاصة: '+t.s.join(' ')+'\nوش تسوي: '+t.d.join(' '));U.push(t.t)}
  if(L.rule){const p=D.pen.find(p=>p.s===L.rule.s&&p.n===L.rule.n);if(p){P.push('الجزاء في النموذج الموحد للائحة تنظيم العمل ('+p.s+'، بند '+p.n+'): '+p.t+'. '+ai2Pen(p));U.push('جزاءات '+p.s+' '+p.n)}}
  const arts=[];if(L.art)arts.push(L.art);(L.g.law||[]).slice(0,3).forEach(x=>{const a=D.law.find(a=>a.k===x.id);if(a&&!arts.includes(a))arts.push(a)});
  arts.slice(0,3).forEach(a=>{P.push('المادة '+lbK(a.k)+' من نظام العمل: '+a.t.slice(0,1500));U.push('المادة '+lbK(a.k))});
  (L.g.viol||[]).slice(0,2).forEach(x=>{const v=D.viol.find(v=>String(v.n)===x.id);if(v){P.push('بند '+v.n+' في جدول المخالفات: '+v.t+'. الغرامة بالريال: فئة ج '+ai2Na(v.c)+'، فئة ب '+ai2Na(v.b)+'، فئة أ '+ai2Na(v.a)+(v.m?'، وتتعدد بتعدد '+v.m:''));U.push('بند '+v.n)}});
  (L.g.pen||[]).slice(0,2).forEach(x=>{const p=D.pen.find(p=>p.s+'|'+p.n===x.id);if(p&&!(L.rule&&L.rule.s===p.s&&L.rule.n===p.n)){P.push('جزاء العامل ('+p.s+'، بند '+p.n+'): '+p.t+'. '+ai2Pen(p));U.push('جزاءات '+p.s+' '+p.n)}});
  (L.g.faq||[]).slice(0,2).forEach(x=>{const f=D.faq[+x.id];if(f){P.push('من دليل استفسارات التعديلات: '+f.q+' '+f.a);U.push('دليل التعديلات')}})}
 const E=S.est||{},em=(S.emps||[]).filter(e=>!e.left),sa=em.filter(e=>e.saudi).length;
 P.push('المنشأة في المحاكي (بيانات وهمية): '+(E.name||'')+'، عدد الموظفين '+em.length+' (السعوديين '+sa+')، وفئتها في جدول المخالفات: '+(LB_CAT[lbCat(em.length)]||'غير محددة')+'.');
 let ctx=P.join('\n\n');if(ctx.length>9000)ctx=ctx.slice(0,9000)+'…';return {ctx,used:[...new Set(U)]}}
function ai2Prompt(q,ctx,en){return ['أنت مساعد موارد بشرية وعلاقات حكومية في «محاكي المنصات الحكومية»، وهو بيئة تدريب ببيانات وهمية.',
 'جاوب على سؤال المستخدم من المقتطفات اللي تحت بس: نظام العمل السعودي ولوائحه، وجدول المخالفات، وخطوات المنصات كما هي في المحاكي.','القواعد:',
 '1. جاوب بالعربي بلهجة سعودية خفيفة، ومختصر.','2. إذا السؤال عن إجراء، اكتب الخطوات مرقمة، واذكر المنصة والخدمة لكل خطوة.','3. اذكر رقم المادة أو البند اللي تعتمد عليه بين قوسين.',
 '4. إذا المقتطفات ما تكفي للجواب، قل هذا بوضوح، ولا تخترع رسوم أو مدد أو أرقام مواد.','5. اكتب نص عادي بدون جداول وبدون Markdown، والقوائم تبدأ بـ "- " أو برقم.','6. اختم بسطر: للقرار النهائي ارجع للنص الرسمي.',
 ...(en?['7. بعد الجواب العربي، اكتب سطر فيه كلمة English بس، وتحته ترجمة الجواب كامل بالإنجليزي بنفس الترتيب.']:[]),'','سؤال المستخدم:',q,'','المقتطفات:',ctx].join('\n')}
function ai2Fmt(t){let h='',ls=null,enm=false;const cl=()=>{if(ls){h+='</'+ls+'>';ls=null}};
 String(t||'').split('\n').forEach(line=>{const x=line.trim();let m;if(!x){cl();return}
  if(/^\**english\**:?$/i.test(x)&&!enm){cl();enm=true;h+='<div class="ai2e" dir="ltr" lang="en"><h4>English</h4>';return}
  if(m=x.match(/^[-•*]\s+(.+)$/)){if(ls!=='ul'){cl();h+='<ul>';ls='ul'}h+='<li>'+esc(m[1])+'</li>';return}
  if(m=x.match(/^(\d{1,2})[.)]\s+(.+)$/)){if(ls!=='ol'){cl();h+='<ol>';ls='ol'}h+='<li>'+esc(m[2])+'</li>';return}
  cl();h+='<p>'+esc(x.replace(/^#+\s*/,'').replace(/\*\*/g,''))+'</p>'});cl();return h+(enm?'</div>':'')}
function ai2ErrMsg(e){const c=e&&e.code;return c==='cancelled'?'وقفته.':c==='rate_limited'?(e.reason==='usage_limit'?'وصلت حد استخدامك في Claude. جرّب بعدين.':'أسئلة كثيرة ورا بعض. انتظر شوي وجرّب.'):c==='session_expired'?'سجّل دخولك في Claude من جديد.':c==='refused'?'ما قدر يجاوب على هذا السؤال. غيّر صياغته.':c==='empty_completion'?'ما طلع جواب. جرّب سؤال أقصر.':c==='prompt_too_large'?'السؤال طويل. اختصره.':AI2_OFF.includes(c)?'الطريقة الثانية ما هي متاحة هنا.':'صار خلل في الاتصال. جرّب مرة ثانية.'}
function ai2Hist(){const L=ai2Load();if(!L.length)return '';return `<details class="ai2h"><summary>الأجوبة المحفوظة (${L.length})</summary><ul class="lbl2">${L.slice(0,10).map((x,i)=>`<li><button class="lnk" data-a="ai2Open" data-x="${i}">${esc(String(x.q||'').slice(0,90))}</button> <button class="lnk" data-a="ai2Del" data-x="${i}">حذف</button></li>`).join('')}</ul></details>`}
function ai2Card(){const no=AI2.avail==='no',st=AI2.err||(AI2.busy&&!AI2.text?'يفكر…':AI2.saved?'جواب محفوظ، ما استهلك توكنز.':'');
 return `<div class="card aiai" id="ai2"><h3>الطريقة الثانية: اسأل المساعد الذكي</h3><p class="sub">لما ما يكفيك البحث، اكتب سؤالك ويجاوبك Claude من مواد النظام وخطوات المنصات اللي في المحاكي.</p><p class="sub">كل سؤال جديد يستهلك من حد استخدامك في Claude، والجواب يتحفظ ويرجع لك بدون توكنز.</p>
 ${no?'<p class="note">الطريقة الثانية تشتغل لما تفتح المحاكي داخل Claude بس.</p>':''}<label class="lbl" for="aiq2">سؤالك</label><textarea id="aiq2" rows="3" placeholder="مثلاً: عامل غاب 12 يوم متقطعة، وش أسوي معه؟">${esc(AI2.q||AIQ)}</textarea>
 <div class="row"><label>الدقة<select id="ai2t"><option value="quick"${AI2.tier==='quick'?' selected':''}>سريع (أقل استهلاك)</option><option value="default"${AI2.tier==='default'?' selected':''}>أدق (يستهلك أكثر)</option></select></label></div>
 <div class="lr">${AI2.busy?'<button class="b" data-a="ai2Stop">وقّف</button>':`<button class="b pri" data-a="ai2Ask"${no?' disabled':''}>اسأل (يستهلك توكنز)</button>${AI2.saved&&!no?'<button class="b" data-a="ai2Ask" data-x="new">اسأل من جديد</button>':''}`}</div>
 <p id="ai2st" class="note" aria-live="polite"${st?'':' hidden'}>${esc(st)}</p><div id="aians" class="ai2a" data-en-skip="1" aria-live="polite">${AI2.text?ai2Fmt(AI2.text):''}</div>
 ${AI2.text&&AI2.used.length?`<p class="sub ai2u">اعتمد على:<span data-en-skip="1"> ${AI2.used.map(esc).join('، ')}</span></p>`:''}${ai2Hist()}</div>`}
function ai2Paint(){const c=document.getElementById('ai2');if(c)c.outerHTML=ai2Card()}
A.ai2Ask=x=>{const q=enC(AI2.q||AIQ);if(!q){AI2.err='اكتب سؤالك أول.';return}AI2.q=q;const en=EN_ON(),tier=AI2.tier==='default'?'default':'quick',k=ai2Key(q,tier,en),hit=ai2Load().find(e=>e.k===k);
 if(hit&&x!=='new'){AI2.text=hit.a;AI2.used=hit.used||[];AI2.saved=true;AI2.err='';return}
 if(AI2.avail!=='yes'||!AI2S){AI2.err=AI2.avail==='no'?'الطريقة الثانية تشتغل لما تفتح المحاكي داخل Claude بس.':'لحظة، جاري التجهيز. جرّب بعد ثواني.';ai2Init();return}
 const C=ai2Ctx(q),ctl=new AbortController();Object.assign(AI2,{ctl,busy:true,text:'',err:'',used:C.used,saved:false});
 AI2S(ai2Prompt(q,C.ctx,en),{modelTier:tier,signal:ctl.signal,cache:x==='new'?{gcTime:86400000,refresh:true}:{gcTime:86400000},onText:({text})=>{AI2.text=text;const o=document.getElementById('aians');if(o)o.innerHTML=ai2Fmt(text);const s=document.getElementById('ai2st');if(s)s.hidden=true}})
 .then(res=>{Object.assign(AI2,{text:res.text,busy:false,err:res.truncated?'الجواب انقطع لأنه طويل. اسأل عن جزء أصغر.':''});const L=ai2Load().filter(e=>e.k!==k);L.unshift({k,q,a:res.text,tier,en,used:C.used,t:Date.now()});ai2Save(L);ai2Paint()})
 .catch(e=>{Object.assign(AI2,{busy:false,text:e&&e.code!=='refused'&&e.text||'',err:ai2ErrMsg(e)});if(e&&AI2_OFF.includes(e.code))AI2.avail='no';ai2Paint()})};
A.ai2Stop=()=>{if(AI2.ctl)AI2.ctl.abort()};
A.ai2Open=x=>{const e=ai2Load()[+x];if(e)Object.assign(AI2,{q:e.q,text:e.a,used:e.used||[],saved:true,err:'',tier:e.tier==='default'?'default':'quick'})};
A.ai2Del=x=>{const L=ai2Load();L.splice(+x,1);ai2Save(L)};
document.addEventListener('input',e=>{if(e.target&&e.target.id==='aiq2')AI2.q=e.target.value});
document.addEventListener('change',e=>{if(e.target&&e.target.id==='ai2t')AI2.tier=e.target.value==='default'?'default':'quick'});
aiAI=function(){return ''};
const _q25F=aiFind;aiFind=function(){setTimeout(ai2Init,0);return _q25F()+ai2Card()};
document.head.insertAdjacentHTML('beforeend','<style>.libm #ai2 textarea{width:100%;min-height:76px;padding:8px 10px;border:1px solid #cfc6df;border-radius:8px;font:inherit;font-size:16px;margin:4px 0 8px}.libm .ai2a{line-height:1.85;margin-top:8px}.libm .ai2a ol,.libm .ai2a ul{padding-inline-start:22px;margin:6px 0}.libm .ai2e{border-top:1px dashed #d8d0e6;margin-top:10px;padding-top:6px;text-align:left}.libm .ai2e h4{margin:4px 0;font-size:14px;color:#5d6876}.libm .ai2h{margin-top:12px}.libm .ai2u{margin-top:8px}</style>');

// ---- self-test ----
const _q25st=selftest2;selftest2=function(o,T){_q25st(o,T);const r={},sv=JSON.stringify(Object.assign({},AI2,{ctl:null})),svQ=AIQ,svV=AIV;let svL=null;try{svL=localStorage.getItem(AI2K)}catch(e){}
 const go=f=>{try{f()}catch(e){r.err=(r.err||'')+e.message+'; '}};
 go(()=>{const a=ai2Ctx('عامل غاب 12 يوم متقطعة وش أسوي معه'),b=ai2Ctx('المادة 80'),c=ai2Ctx('أبي أطلع إقامة لعامل جديد');
  r.ctx=a.ctx.length<=9100&&/غياب|المادة 80/.test(a.ctx)&&b.ctx.includes('المادة 80 من نظام العمل')&&c.ctx.includes('إصدار إقامة (هوية مقيم) لعامل جديد')&&c.ctx.includes('خطوات قوى')&&c.used.length>0&&c.ctx.includes('المنشأة في المحاكي');
  const p1=ai2Prompt('س؟','ق',true),p0=ai2Prompt('س؟','ق',false);r.prompt=p1.includes('سؤال المستخدم:\nس؟')&&p1.includes('English')&&!p0.includes('English')&&p0.includes('المقتطفات:\nق');
  const f=ai2Fmt('1. <b>x</b>\n2. y\n- z\nسطر\nEnglish\n1. Step one\nDone');r.fmt=f.includes('&lt;b&gt;')&&!f.includes('<b>')&&f.includes('<ol>')&&f.includes('<ul>')&&f.includes('class="ai2e" dir="ltr"')&&(f.match(/<ol>/g)||[]).length===2;
  ai2Save([{k:ai2Key('سؤال تجربة؟','quick',EN_ON()),q:'سؤال تجربة؟',a:'جواب محفوظ للتجربة',tier:'quick',used:['المادة 80']}]);Object.assign(AI2,{q:'سؤال تجربة',tier:'quick',text:'',saved:false,avail:'no'});A.ai2Ask();
  r.cache=AI2.saved&&AI2.text==='جواب محفوظ للتجربة'&&AI2.used[0]==='المادة 80';Object.assign(AI2,{q:'غير محفوظ أبداً',saved:false,text:''});A.ai2Ask();r.noRun=!AI2.busy&&AI2.err.includes('داخل Claude');
  r.err2=ai2ErrMsg({code:'rate_limited',reason:'usage_limit'}).includes('حد استخدامك')&&ai2ErrMsg({code:'not_granted'}).includes('متاحة')&&ai2ErrMsg({code:'zzz'}).includes('خلل');
  Object.assign(AI2,{avail:'no',text:'',err:'',saved:false});const h0=ai2Card();Object.assign(AI2,{avail:'yes',text:'1. أ\n2. ب',used:['المادة 75'],saved:true});const h1=ai2Card();
  r.card=h0.includes('disabled')&&h0.includes('داخل Claude بس')&&!h1.includes('disabled')&&h1.includes('اسأل من جديد')&&h1.includes('<ol>')&&h1.includes('الأجوبة المحفوظة (1)')&&!/undefined|NaN/.test(h0+h1);
  AIV='find';AIQ='';r.view=vAI().includes('id="ai2"')&&!vAI().includes('قريباً')});
 o.ai2=r;Object.keys(r).forEach(k=>T('ai2.'+k,()=>{if(k==='err'||!r[k])throw new Error(k==='err'?r.err:'failed');return 'ok'.repeat(20)}));
 Object.assign(AI2,JSON.parse(sv));AIQ=svQ;AIV=svV;try{svL==null?localStorage.removeItem(AI2K):localStorage.setItem(AI2K,svL)}catch(e){}};

// ===== q26.js: أسماء عامة للمنشآت الوهمية (2026-12-17) =====
// طلب نضال: بدون أسماء. «المنشأة (أ)» للمنشأة القائمة، و«المنشأة (ب)» لحساب التأسيس، و«فرع المنشأة (أ)»،
// و«المنشأة (ج) و2 و3» للمنشآت اللي تجي في النقل. الحساب الجديد ياخذ اسمه من حجز الاسم التجاري (أي اسم وهمي يختاره).
// الأسماء القديمة تغيرت في المصادر، وهنا ترحيل التقدم المحفوظ مرة وحدة لكل حساب (العلامة nmV).
const NM_MAP=[['شركة أركافي العربية للعبوات البلاستيكية ذات مسؤولية محدودة','شركة المنشأة (ب) للعبوات البلاستيكية ذات مسؤولية محدودة'],['شركة أركافي العربية للعبوات البلاستيكية ذ.م.م','المنشأة (ب)'],
 ['شركة سواحل الشرق للمقاولات الصناعية','المنشأة (أ)'],['مؤسسة سواحل الشرق للخدمات الفنية','فرع المنشأة (أ)'],['شركة سواحل الشرق','المنشأة (أ)'],['سواحل الشرق','المنشأة (أ)'],
 ['مؤسسة الواحة للصيانة','المنشأة (ج)'],['مصنع الريان للبلاستيك','المنشأة (د)'],['مصنع الخليج للتغليف (منشأة ثانية)','المنشأة (هـ)'],['مصنع الخليج للتغليف','المنشأة (هـ)'],
 ['منشأة قيد التأسيس','المنشأة (ب) قيد التأسيس'],['أركافي العربية (قيد التأسيس)','المنشأة (ب) قيد التأسيس'],['شركة أركافي العربية','المنشأة (ب)'],
 ['أركافي العربية للعبوات البلاستيكية','المنشأة (ب) للعبوات البلاستيكية'],['Arkavi Arabia Plastic Packaging','New Fictional Plastic Packaging'],['Arkavi Polypack Pvt. Ltd.','Fictional Partner Pvt. Ltd.'],
 ['info@arkavi-training.example','info@new-company.example'],['مصنع أركافي','مصنع المنشأة (ب)'],['أركافي','المنشأة (ب)'],['Arkavi','Fictional']];
// يعدّل نفس الكائن، لأن بداية الصفحة تستدعي mig(S) بدون ما تاخذ القيمة الراجعة
function nmMig(s){if(!s||s.nmV)return s;try{let j=JSON.stringify(s);NM_MAP.forEach(([a,b])=>{j=j.split(a).join(b)});const n=JSON.parse(j);Object.keys(s).forEach(k=>{delete s[k]});Object.assign(s,n)}catch(e){}s.nmV=1;return s}
// 2026-12-17 مساءً: نضال اختار «المنشأة (أ)» و«المنشأة (ب)». ترحيل ثاني للحالات اللي انرحلت للأسماء العامة الأولى (nmV=1).
const NM2=[["الشركة الوهمية الجديدة (قيد التأسيس)", "المنشأة (ب) قيد التأسيس"], ["الوهمية الجديدة للعبوات البلاستيكية", "المنشأة (ب) للعبوات البلاستيكية"], ["الشركة الوهمية الجديدة", "المنشأة (ب)"], ["شركة الوهمية الجديدة", "شركة المنشأة (ب)"], ["فرع الشركة الوهمية", "فرع المنشأة (أ)"], ["الشركة الوهمية", "المنشأة (أ)"], ["منشأة وهمية أخرى 1", "المنشأة (ج)"], ["منشأة وهمية أخرى 2", "المنشأة (د)"], ["منشأة وهمية أخرى 3", "المنشأة (هـ)"]];
function nmMig2(s){if(!s||(s.nmV||0)>=2)return s;try{let j=JSON.stringify(s);NM2.forEach(([a,b])=>{j=j.split(a).join(b)});const n=JSON.parse(j);Object.keys(s).forEach(k=>{delete s[k]});Object.assign(s,n)}catch(e){}s.nmV=2;return s}
const _q26M=mig;mig=function(s){return nmMig2(nmMig(_q26M(s)))};
// ---- self-test ----
const _q26st=selftest2;selftest2=function(o,T){_q26st(o,T);const r={},go=f=>{try{f()}catch(e){r.err=(r.err||'')+e.message+'; '}};
 go(()=>{const a=nmMig({est:{name:'شركة سواحل الشرق للمقاولات الصناعية'},emps:[{from:'مؤسسة الواحة للصيانة'}],log:[{t:'بدأت تأسيس شركة أركافي العربية من الصفر'}]}),
  b=nmMig({est:{name:'شركة أركافي العربية للعبوات البلاستيكية ذات مسؤولية محدودة'},bz:{tn:{ar:'أركافي العربية للعبوات البلاستيكية',en:'Arkavi Arabia Plastic Packaging'}}});
  const c0={est:{name:'سواحل الشرق'}},c1=nmMig(c0);r.mig=c1===c0&&c0.est.name==='المنشأة (أ)'&&a.est.name==='المنشأة (أ)'&&a.emps[0].from==='المنشأة (ج)'&&a.log[0].t.includes('المنشأة (ب)')&&b.est.name==='شركة '+b.bz.tn.ar+' ذات مسؤولية محدودة'&&b.bz.tn.en==='New Fictional Plastic Packaging'&&nmMig(Object.assign(a,{est:{name:'سواحل الشرق'}})).est.name==='سواحل الشرق';
  r.names=LN_ACCS.a.name==='المنشأة (أ)'&&LN_ACCS.b.name.startsWith('المنشأة (ب)')&&(S.acc==='b'||S.est.name==='المنشأة (أ)');
  r.en=enEst('المنشأة (أ)')==='Establishment A'&&enEst('المنشأة (ب)')==='Establishment B'});
 o.nm=r;Object.keys(r).forEach(k=>T('nm.'+k,()=>{if(k==='err'||!r[k])throw new Error(k==='err'?r.err:'failed');return 'ok'.repeat(20)}))};

// ===== q27.js: بوابة وحدة «المساعد»، والمكتبة صارت تبويب «المراجع» داخله (2026-12-17) =====
// المحتوى ما تغير: #lib نفس المكتبة، بس رأسها صار رأس المساعد، وفوقها تبويبات المساعد و«المراجع» مختار.
// انشالت المكتبة من صفحة البداية ومن قائمة «المنصات» ومن قائمة قوى الجانبية.
const AI_TABS=[['find','ابحث'],['paths','المسارات'],['docs','المستندات'],['calc','الحاسبات'],['refs','المراجع']];
const aiTabBar=cur=>`<div class="seg lbt" role="tablist" aria-label="أقسام المساعد">${AI_TABS.map(([k,l])=>`<button role="tab" data-a="aiV" data-x="${k}" class="${cur===k?'on':''}" aria-selected="${cur===k}">${l}</button>`).join('')}</div>`;
const AI_HEAD=`<header class="top"><a class="brand" href="#ai"><span class="logo">م</span><span><b>المساعد</b><small>محاكاة، بيئة تدريب</small></span></a><div class="tr"><button data-a="libBack">رجوع</button></div></header>`;
const _q27V=A.aiV;A.aiV=x=>{if(x==='refs'){location.hash='#lib';return}_q27V(x);if(!/^#ai/.test(location.hash))location.hash='#ai'};
const _q27A=vAI;vAI=function(){return _q27A().replace(/<a class="b" href="#lib">المكتبة<\/a>/,'').replace(/<div class="seg lbt" role="tablist" aria-label="أقسام المساعد">[\s\S]*?<\/div>/,aiTabBar(AIV))};
const _q27S=lbShell;lbShell=function(body){return _q27S(body).replace(/<header class="top">[\s\S]*?<\/header>/,AI_HEAD).replace(/(<main id="mn" class="libm">)<div class="ph"><div><h1>مكتبة الأنظمة واللوائح<\/h1>/,'$1'+aiTabBar('refs')+'<div class="ph"><div><h1>المراجع</h1>')};
// طلب نضال: يشيل «اسأل المكتبة» (وفيه حاسبة المكافأة) من المراجع. البحث والحاسبات صارت في المساعد بس، وأول تبويب في المراجع «المواضيع».
const _q27L=vLib2;vLib2=function(){if(LBV==='ask')LBV='topics';return _q27L().replace(/<button[^>]*data-x="ask"[^>]*>[\s\S]*?<\/button>/,'')};
const _q27LV=A.libV;A.libV=x=>_q27LV(x==='ask'?'topics':x);
const _q27R=aiRes;aiRes=function(){return _q27R().replace(/<div class="lr"><button class="b" data-a="aiLibQ"[\s\S]*?<\/button><\/div>/,'')};
A.aiLibQ=x=>{AIV='find';AIQ=x||AIQ};
(function(){const rm=(L,f)=>{for(let i=L.length-1;i>=0;i--)if(f(L[i]))L.splice(i,1)};rm(LN_MENU,m=>m[0]==='#lib');rm(BNAV,n=>n[0]==='lib');const a=document.querySelector('#lnk nav a[href="#lib"]');if(a)a.remove()})();
// ---- self-test ----
const _q27st=selftest2;selftest2=function(o,T){_q27st(o,T);const r={},sv=[AIV,LBV];try{
 AIV='find';const a=vAI();r.aiTabs=a.includes('data-x="refs"')&&!a.includes('href="#lib">المكتبة')&&(a.match(/role="tablist"/g)||[]).length===1;
 LBV='ask';const b=vLib2();r.libTabs=b.includes('data-x="refs" class="on"')&&b.includes('<h1>المراجع</h1>')&&b.includes('<b>المساعد</b>')&&b.includes('أقسام المكتبة')&&b.includes('class="tape"');
 LBV='ask';const c=vLib2();r.noAsk=!c.includes('data-x="ask"')&&!c.includes('حاسبة مكافأة نهاية')&&LBV==='topics';AIQ='موظف تأخر 20 دقيقة';AIV='find';r.noLibQ=!vAI().includes('data-a="aiLibQ"');AIQ='';
 r.menus=!LN_MENU.some(m=>m[0]==='#lib')&&!BNAV.some(n=>n[0]==='lib')&&LN_MENU.some(m=>m[0]==='#ai')}catch(e){r.err=e.message}
 AIV=sv[0];LBV=sv[1];o.ai3=r;Object.keys(r).forEach(k=>T('ai3.'+k,()=>{if(k==='err'||!r[k])throw new Error(k==='err'?r.err:'failed');return 'ok'.repeat(20)}))};

// q28 (2026-12-17): لوحة «مراجعة المنشأة» (#rv) في كل الصفحات، ونسخة احتياطية للتقدم، وبيانات مساعدة باهتة تحت خانات النماذج، وتطوير الحاسبات.
// مراجعة الحاسبات: نظام العمل بعد تعديلات م/44 السارية 19/2/2025 (المواد 75، 84، 85، 88، 98، 107، 109، 111، 117)، والتأمينات (الأجر الخاضع = الأساسي + السكن + العمولات، الحد الأعلى 45,000، الحد الأدنى للسعودي 1,500، وزيادة المعاشات 0.5% كل يوليو للمشتركين الجدد).
document.head.insertAdjacentHTML('beforeend',`<style id="q28css">
.fh{display:block;margin-top:4px;font-size:12px;line-height:1.7;color:#8a8399}
.fh bdi{color:#6d6683}.fh bdi[dir=ltr]{font-family:ui-monospace,Menlo,Consolas,monospace;letter-spacing:.3px}
.fh.ok,.fh.ok bdi{color:#2e7d32}
.rvk{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin:12px 0}
.rvk>div{background:#fff;border:1px solid var(--line,#e6e1ee);border-radius:12px;padding:10px 12px}
.rvk b{display:block;font-size:20px;margin:2px 0}.rvk small{color:#6f6880}
.rvl{list-style:none;margin:0;padding:0}.rvl li{display:flex;gap:10px;align-items:center;padding:9px 0;border-bottom:1px solid var(--line,#eee)}
.rvl li:last-child{border-bottom:0}.rvl li>div{flex:1;min-width:0}.rvl small{display:block;color:#6f6880}
.rvp{font-size:11px;padding:2px 8px;border-radius:99px;background:#efeaf7;color:#4b3a78;white-space:nowrap}
.rvh{display:flex;align-items:center;gap:8px}.rvh i{width:10px;height:10px;border-radius:50%;display:inline-block}
.rva i{background:#c62828}.rvb i{background:#e0a100}.rvc i{background:#5c6b7a}
.rvt td,.rvt th{white-space:nowrap}
</style>`);

// ---- أدوات ----
const RV_PL={qiwa:'قوى',mq:'مقيم',gs:'التأمينات',md:'مُدد',cc:'الغرفة',bl:'بلدي',bz:'منصة الأعمال',sn:'صناعي'};
const rvPl=r=>/^#m\//.test(r)?'mq':/^#g\//.test(r)?'gs':/^#d\//.test(r)?'md':/^#c\//.test(r)?'cc':/^#b\//.test(r)?'bl':/^#z\//.test(r)?'bz':/^#s\//.test(r)?'sn':'qiwa';
const rvHere=f=>{try{return location.pathname.split('/').pop()===f}catch(e){return false}};
const rvHref=(r,file)=>{const f=file||LN_FILES[rvPl(r)];return rvHere(f)?r:f+r};
const hnISO=d=>dd(d).toISOString().slice(0,10);
const hnDT=iso=>{const p=String(iso||'').split('-');return p.length===3?(+p[2])+' '+DT_M[+p[1]-1]+' '+p[0]:String(iso||'')};
const rvDl=rows=>'<dl class="dl">'+rows.map(r=>`<div><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join('')+'</dl>';
const rvPM=()=>{const x=dd(S.day);let y=x.getUTCFullYear(),m=x.getUTCMonth()-1;if(m<0){m=11;y--}return{key:y+'-'+String(m+1).padStart(2,'0'),lbl:DT_M[m]+' '+y}};
const rvSelf=()=>(S.users||[]).find(x=>x.self||/^أنت/.test(x.name||''));
// في المنشأة (ب) ما نحاسب منصة قبل ما تتسجل فيها (نفس بوابات التأسيس EG)
const rvOn=k=>S.acc!=='b'||(()=>{try{return !!EG[k]()}catch(e){return false}})();

// ---- البنود اللي تحتاج إجراء ----
function rvItems(){const I=[],add=(lv,r,t,who)=>I.push({lv,r,t,who:who||''}),A=active(),day=S.day,go=f=>{try{f()}catch(e){}};
 // قوى
 go(()=>A.forEach(e=>{const c=e.c||{};
  if(c.st==='لا يوجد')add('a','#svc/contracts','ما له عقد موثق في قوى',e.name);
  else if(c.st==='بانتظار موافقة الموظف')add('b','#svc/contracts','عقده بانتظار موافقة الموظف',e.name);
  if(e.resignDay!=null&&c.st==='موثق'&&!e.left)add('b','#svc/contracts','قدّم استقالته وعقده ما انتهى في قوى',e.name);
  if(e.profOk===false)add('b','#svc/prof','مهنته في قوى ما تطابق شغله',e.name);
  if(e.loc==null&&c.st==='موثق')add('c','#svc/locs','ما له موقع عمل في قوى',e.name);
  if(!e.saudi){const w=wpS(e);if(w.k==='exp'||w.k==='late')add('a','#svc/permits','رخصة العمل '+w.l,e.name);else if(w.k==='grace'||w.k==='soon')add('b','#svc/permits','رخصة العمل '+w.l,e.name)}}));
 go(()=>{if(!A.length)return;const m=M();if(m.ci<2)add(m.ci?'c':'a','#home','النطاق '+NIT[m.ci]+'، ونسبة التوطين '+Math.round(m.ratio)+'%')});
 go(()=>(S.viols||[]).filter(v=>v.st==='قائمة').forEach(v=>add('a',v.key==='noReg'?'#svc/reg':'#home','مخالفة قائمة: '+v.t+' ('+money(v.amt)+' ريال)')));
 go(()=>{const u=rvSelf();if(!u||u.exp==null)return;const r=u.exp-day;if(u.st==='منتهي الاشتراك'||r<0)add('a','#svc/users','اشتراكك في قوى منتهي');else if(r<=30)add('b','#svc/users','اشتراكك في قوى ينتهي بعد '+r+' يوم')});
 go(()=>{const es=S.est||{};if(!es.cr||es.crExp==null)return;const r=es.crExp-day;if(r<0)add('a','#estinfo','السجل التجاري: فات موعد التأكيد السنوي');else if(r<=30)add('b','#estinfo','السجل التجاري: التأكيد السنوي بعد '+r+' يوم')});
 // مقيم
 go(()=>A.filter(e=>!e.saudi).forEach(e=>{if(e.iq===undefined&&typeof mqInit==='function')mqInit(e);
  if(e.iq==null){if(e.entry!=null){const l=e.entry+90-day;add(l<0?'a':'b','#m/res',l<0?'ما صدرت له هوية مقيم، وتجاوز مهلة 90 يوم':'ما صدرت له هوية مقيم: باقي '+l+' يوم على مهلة 90 يوم',e.name)}}
  else{const r=e.iq-day;if(r<0)add('a','#m/res','الإقامة منتهية منذ '+(-r)+' يوم',e.name);else if(r<=30)add('b','#m/res','الإقامة تنتهي بعد '+r+' يوم',e.name)}
  if(e.pp&&e.pp.exp!=null){const r=e.pp.exp-day;if(r<0)add('a','#m/pass','الجواز منتهي',e.name);else if(r<=90)add('b','#m/pass','الجواز ينتهي بعد '+r+' يوم',e.name)}
  if(+e.tfine>0)add('b','#m/inq','عليه مخالفة مرورية '+money(e.tfine)+' ريال',e.name);
  if(e.med===false)add('b','#m/res','تأمينه الطبي مو ساري',e.name)}));
 // التأمينات
 go(()=>{if(!rvOn('gs'))return;const G=S.gs||{};(G.bills||[]).filter(b=>!b.paid).forEach(b=>{const r=b.due-day;add(r<0?'a':'b','#g/fin','فاتورة '+b.lbl+(r<0?' متأخرة':' تستحق بعد '+r+' يوم')+': '+money(Math.round((+b.amt||0)+(+b.fee||0)))+' ريال')});
  A.forEach(e=>{const g=e.gs;if(!g)return;const doc=e.c&&e.c.st==='موثق';
   if(doc&&!g.reg)add('a','#g/subs','عقده موثق وما هو مسجل في التأمينات',e.name);
   else if(doc&&g.reg&&!g.excl&&((+g.basic||0)!==(+e.basic||0)||(+g.hous||0)!==(+e.hous||0)))add('b','#g/wages','أجره في التأمينات يختلف عن عقده في قوى',e.name)});
  S.emps.filter(e=>e.left&&e.gs&&e.gs.reg&&!e.gs.excl).forEach(e=>add('a','#g/subs','ترك العمل وما انستبعد من التأمينات',e.name));
  const n=G.notice;if(n&&!(G.inj||[]).some(x=>x.eid===n.eid)){const e=E(n.eid);if(e&&!e.left)add('a','#g/ohs','إصابة عمل: بلّغ عنها خلال 3 أيام من علمك',e.name)}});
 // مُدد
 go(()=>{if(!rvOn('md'))return;const w=typeof lnWps==='function'?lnWps(S):null;if(w!=null&&w<80)add('a','#d/up','الالتزام بحماية الأجور '+w+'%، والمطلوب 80% في المحاكي');
  A.forEach(e=>{if(e.md&&!e.md.bank&&!e.md.wallet)add('b','#d/emps','ما له حساب بنكي ولا محفظة، فراتبه ما ينصرف',e.name)});
  const pm=rvPM(),H=S.md&&S.md.hist;if(A.length&&Array.isArray(H)&&!H.some(h=>h.key===pm.key))add('b','#d/up','ملف حماية الأجور لشهر '+pm.lbl+' ما انرفع');
  ((S.md&&S.md.viol)||[]).filter(v=>!v.just&&!v.paid).forEach(v=>{const e=v.eid&&E(v.eid);add('b','#d/viol','مخالفة حماية أجور تحتاج تبرير',e?e.name:'')})});
 // الغرفة
 go(()=>{const c=S.cc;if(!rvOn('cc')||!c||c.exp==null||!c.memNo)return;const r=c.exp-day;if(r<0)add('a','#c/sub','اشتراك الغرفة التجارية منتهي');else if(r<=30)add('b','#c/sub','اشتراك الغرفة التجارية ينتهي بعد '+r+' يوم')});
 // بلدي
 go(()=>{const b=S.bl;if(!b||!rvOn('bl'))return;
  (b.lic||[]).forEach(l=>{if(l.st==='ملغاة')return;if(/مغلق/.test(l.name||'')){add('c','#b/lic','رخصة «'+l.name+'»: المحل مقفل، ألغِ الرخصة');return}const r=l.exp-day;if(r<0)add('a','#b/lic','رخصة «'+l.name+'» منتهية');else if(r<=30)add('b','#b/lic','رخصة «'+l.name+'» تنتهي بعد '+r+' يوم')});
  (b.hc||[]).forEach(h=>{const e=E(h.eid);if(!e||e.left)return;const r=h.exp-day;if(r<0)add('a','#b/hc','الشهادة الصحية منتهية',e.name);else if(r<=30)add('b','#b/hc','الشهادة الصحية تنتهي بعد '+r+' يوم',e.name)});
  (b.cafe||[]).forEach(id=>{const e=E(id);if(e&&!e.left&&!(b.hc||[]).some(h=>h.eid===id))add('b','#b/hc','يشتغل في الكافتيريا بدون شهادة صحية',e.name)});
  if(b.safety!=null&&b.safety<day&&(b.lic||[]).some(l=>l.st!=='ملغاة'))add('b','#b/lic','شهادة السلامة من الدفاع المدني منتهية');
  (b.viol||[]).filter(v=>v.st==='غير مسددة').forEach(v=>add('a','#b/viol','مخالفة بلدية ما انسددت: '+v.t+' ('+money(v.amt)+' ريال)'))});
 const o={a:0,b:1,c:2};return I.sort((x,y)=>o[x.lv]-o[y.lv])}

function rvKpi(){const A=active(),sa=A.filter(e=>e.saudi).length,K=[['الموظفين',String(A.length),sa+' سعودي · '+(A.length-sa)+' غير سعودي']];
 if(A.length){const m=M();K.push(['النطاق',NIT[m.ci],'التوطين '+Math.round(m.ratio)+'%'])}
 const w=typeof lnWps==='function'?lnWps(S):null;K.push(['حماية الأجور',w==null?'—':w+'%','نسبة الالتزام في مُدد']);
 const due=((S.gs&&S.gs.bills)||[]).filter(b=>!b.paid).reduce((t,b)=>t+(+b.amt||0)+(+b.fee||0),0);K.push(['التأمينات',money(Math.round(due)),'ريال ما انسددت']);return K}

function rvArk(){if(S.acc!=='b'||typeof ARK==='undefined')return '';const P=ARK.filter(x=>{try{return !x[3]()}catch(e){return true}});
 return `<div class="card"><h3>التأسيس</h3><p>خلصت <b>${ARK.length-P.length}</b> من <b>${ARK.length}</b> خطوة.</p>${P.length?`<p>الخطوة الجاية: <b>${esc(P[0][0])}</b></p>${P[0][4]?`<p class="note">${esc(P[0][4])}</p>`:''}<a class="b pri" href="${rvHref(P[0][2],P[0][1])}">افتحها</a>`:'<p class="okm">خلصت كل خطوات التأسيس.</p>'}</div>`}

function rvData(){const B=S.acc==='b',ct=hnCt(),es=S.est||{},rows=[],P=(l,v)=>{if(v!=null&&v!=='')rows.push([l,`<bdi dir="ltr">${esc(v)}</bdi>`])};
 rows.push(['اسم المنشأة',esc(es.name||'')]);P('الرقم الموحد',B&&!es.cr?null:es.uni);P('رقم المنشأة في قوى',rvOn('biz')?es.no:null);P('السجل التجاري',es.cr);P('العنوان المختصر',hnAddrMain());P('الهاتف',ct.tel);P('البريد',ct.mail);
 P('رقم اشتراك التأمينات',rvOn('gs')&&S.gs?S.gs.estNo:null);P('رقم عضوية الغرفة',rvOn('cc')&&S.cc?S.cc.memNo:null);if(ct.rep)rows.push(['الممثل',esc(ct.rep)+' · <bdi dir="ltr">'+esc(ct.rmob)+'</bdi>']);
 if(B){P('الشركة الأم',ARK_PAR.name);P('رقم سجل الشركة الأم',ARK_PAR.reg);P('الممثل النظامي',ARK_PAR.rep);P('جواز الممثل',ARK_PAR.repId);P('رقم التصديق',ARK_PAR.att);P('آيبان المنشأة',ARK_CO.iban);
  rows.push(['رأس المال','<bdi dir="ltr">1,000,000</bdi> ريال'],['نسبة ملكية المستثمر','<bdi dir="ltr">100%</bdi> (في المحاكي)']);P('رقم عقد الإيجار',HN_FIX.lease);P('تصريح الإنشاء البيئي',HN_FIX.ncecC);P('تصريح التشغيل البيئي',HN_FIX.ncecO);P('شهادة السلامة',HN_FIX.slm)}
 const T=active().map(e=>{const x=hnE(e);return `<tr><td>${esc(e.name)}</td><td><bdi dir="ltr">${esc(e.id)}</bdi></td><td>${e.dob?hnDT(e.dob):'—'}</td><td><bdi dir="ltr">${x.mob}</bdi></td><td><bdi dir="ltr">${esc(x.mail)}</bdi></td><td><bdi dir="ltr">${x.addr}</bdi></td><td><bdi dir="ltr">${x.iban||'—'}</bdi></td></tr>`}).join('');
 return `<details class="card more"><summary><b>بيانات التدريب</b>: الأرقام والأسماء الوهمية اللي تحتاجها في النماذج</summary>${rvDl(rows)}${T?`<div class="tw"><table class="tb rvt"><thead><tr><th>الموظف</th><th>الهوية أو الإقامة</th><th>تاريخ الميلاد</th><th>الجوال</th><th>البريد</th><th>العنوان المختصر</th><th>الآيبان</th></tr></thead><tbody>${T}</tbody></table></div>`:''}<p class="note">نفس هالبيانات تطلع باهتة تحت الخانات وأنت تعبّي النماذج، وتعيد كتابتها بنفسك. تقدر تخفيها من زر «إخفاء البيانات المساعدة» فوق النموذج.</p></details>`}

const rvBackup=()=>`<div class="card"><h3>نسخة احتياطية لتقدمك</h3><p>تقدمك محفوظ في هذا المتصفح بس. خذ كود تقدمك واحفظه عندك، في ملاحظات الجوال مثلاً. وإذا مسحت بيانات المتصفح أو غيرت الجهاز، الصق الكود هنا ويرجع كل شي.</p><div class="row"><button class="b pri" data-a="bkOut">خذ كود تقدمي</button><button class="b" data-a="bkIn">استرجع من كود</button></div><p class="note">الكود يشمل المنشأتين (أ) و(ب) وإعداداتك مثل اللغة.</p></div>`;

function vRV(){const I=rvItems(),K=rvKpi(),L={a:['عاجل','rva'],b:['قريب','rvb'],c:['للمتابعة','rvc']};
 const li=x=>`<li><span class="rvp">${RV_PL[rvPl(x.r)]}</span><div><b>${esc(x.t)}</b>${x.who?`<small>${esc(x.who)}</small>`:''}</div><a class="b" href="${rvHref(x.r)}">افتح</a></li>`;
 const grp=['a','b','c'].map(l=>{const g=I.filter(x=>x.lv===l);return g.length?`<div class="card"><h3 class="rvh ${L[l][1]}"><i></i>${L[l][0]} <small>(${g.length})</small></h3><ul class="rvl">${g.map(li).join('')}</ul></div>`:''}).join('');
 return `<header class="top"><a class="brand" href="#rv"><span class="logo">م</span><span><b>مراجعة المنشأة</b><small>محاكاة، بيئة تدريب</small></span></a><div class="tr"><button data-a="libBack">رجوع</button></div></header>${TAPE}
 <main id="mn" class="libm rvm"><div class="ph"><div><h1>مراجعة المنشأة</h1><p class="sub">${esc((S.est&&S.est.name)||'')} · اليوم في المحاكي ${fmt(S.day)}. كل بند معه زر يوديك للمنصة اللي تحله فيها.</p></div></div>
 <div class="rvk">${K.map(k=>`<div><small>${k[0]}</small><b>${esc(k[1])}</b><small>${esc(k[2])}</small></div>`).join('')}</div>
 ${rvArk()}${grp||'<div class="card"><p class="okm">ما فيه شي ناقص في المنشأة الحين.</p></div>'}${rvData()}${rvBackup()}
 <p class="foot">محاكاة تعليمية ببيانات وهمية. البنود محسوبة من بيانات المحاكي، واللي مكتوب جنبه «في المحاكي» افتراض تدريبي.</p></main>`}

const _q28r=render;render=function(){if(/^#rv(\/|$)/.test(location.hash)){const app=$('#app');if(app)app.innerHTML=vRV();return}return _q28r.apply(this,arguments)};
LN_MENU.push(['#rv','مراجعة المنشأة']);
(function(){const nv=document.querySelector('#lnk nav');if(nv&&!nv.querySelector('a[href="#rv"]'))nv.insertAdjacentHTML('beforeend','<a href="#rv">مراجعة المنشأة</a>')})();

// ---- البيانات المساعدة تحت الخانات ----
let HN_ON=true;try{HN_ON=localStorage.getItem('ln-hints')!=='0'}catch(e){}
const HN_BK={'الراجحي':'80','الأهلي':'10','الإنماء':'05','الرياض':'20','البلاد':'15','العربي الوطني':'30'};
const HN_EN={'فيكرام ناير':'Vikram Nair','روهان داس':'Rohan Das','تنوير أحمد':'Tanvir Ahmed','مارلون كروز':'Marlon Cruz','ديفيد ماثيو':'David Mathew','نبيل حداد':'Nabil Haddad','كيران ثابا':'Kiran Thapa'};
const HN_FIX={lease:'EJR-2026-118420',ncecC:'NCEC-C-2026-07731',ncecO:'NCEC-O-2027-01290',slm:'SLM-2026-004517',tradeEn:'Establishment B Plastic Packaging'};
const hnMob=id=>'055'+String(id).slice(-7);
const hnEnName=n=>(typeof EN_NM!=='undefined'&&EN_NM[n])||HN_EN[n]||'';
const hnMail=(name,id)=>{const p=hnEnName(name).toLowerCase().replace(/[^a-z\s-]/g,'').replace(/-/g,'').split(/\s+/).filter(Boolean);return (p.length?p[0]+'.'+p[p.length-1]:'emp'+String(id).slice(-4))+'@mail.example'};
function hnIban(code,acct){const n=code+acct+'281000';let r=0;for(const c of n)r=(r*10+(+c))%97;return 'SA'+String(98-r).padStart(2,'0')+code+acct}
const hnMaj=p=>/مهندس/.test(p)?'هندسة ميكانيكية':/محاسب/.test(p)?'محاسبة':/سلامة/.test(p)?'السلامة والصحة المهنية':/موارد|شؤون|علاقات/.test(p)?'إدارة الموارد البشرية':/فني|مشغل|لحام|كهرباء|ميكانيك/.test(p)?'تقنية صناعية':'إدارة أعمال';
function hnE(e){if(!e)return null;const id=String(e.id),i=Math.max(0,S.emps.indexOf(e)),md=e.md||{},bank=md.bank===null?null:(md.bank||MD_BANKS[i%6]),l4=md.last4||String(1000+(i*397)%9000);
 return {mob:hnMob(id),mail:hnMail(e.name,id),addr:['DMMA','KHBR','DHRN','QTIF','JBLA'][(+id.slice(-2))%5]+id.slice(-4),iban:bank?hnIban(HN_BK[bank]||'80','0000000000'+id.slice(-4)+l4):'',en:hnEnName(e.name)||e.nameEn||'',ppNew:'N'+id.slice(-8),major:hnMaj(e.prof||'')}}
const hnAddrMain=()=>{if(S.acc==='b')return ARK_CO.addr;try{const l=mainLoc();return (l&&l.short)||''}catch(e){return ''}};
function hnCt(){if(S.acc==='b'){const m=ARK_W.find(w=>/مدير/.test(w.prof))||ARK_W[0],hr={name:m.name,mob:hnMob(m.id),mail:hnMail(m.name,m.id)};return {tel:ARK_CO.tel,mail:ARK_CO.mail,rep:m.name,rmob:hr.mob,hr}}
 const g=(S.gs&&S.gs.contact)||{},u=(S.users||[]).find(x=>x.role==='مدير المجموعة')||(S.users||[])[0],h=S.emps.find(e=>e.id==='1000000201'&&!e.left)||active().find(e=>e.saudi);
 return {tel:g.tel||'0138123456',mail:g.mail||'info@est-a-training.example',rep:u?u.name:'',rmob:u?hnMob(u.id):'',hr:h?{name:h.name,mob:hnMob(h.id),mail:hnMail(h.name,h.id)}:null}}
function hnPerson(id){if(!id)return null;const e=S.emps.find(x=>x.id===id);if(e)return {id,name:e.name,dob:e.dob};if(typeof LN_NIC!=='undefined'&&LN_NIC[id])return {id,name:LN_NIC[id].name,dob:LN_NIC[id].dob};
 const c=CANDS.find(x=>x.id===id)||(typeof ARK_CAND!=='undefined'&&ARK_CAND.id===id?ARK_CAND:null);return c?{id,name:c.name,dob:c.dob}:null}
function hnCands(){const a=active().filter(e=>!['موثق','بانتظار موافقة الموظف'].includes((e.c||{}).st)).map(e=>[e.id,e.name]);
 if(typeof LN_NIC!=='undefined')Object.keys(LN_NIC).forEach(id=>{if(!S.emps.some(e=>e.id===id))a.push([id,LN_NIC[id].name])});return a.slice(0,4)}
function hnTrCands(){const c=CANDS.filter(x=>!S.emps.some(e=>e.id===x.id)).map(x=>[x.id,x.name]);if(S.acc==='b'&&typeof ARK_CAND!=='undefined'&&!S.emps.some(e=>e.id===ARK_CAND.id))c.unshift([ARK_CAND.id,ARK_CAND.name]);return c.slice(0,3)}
const hnCur=d=>{const id=d._emp||d.eid||d.emp;return typeof id==='string'?(S.emps.find(x=>x.id===id)||null):null};
// القيمة المتوقعة لكل خانة: نص، أو {l:[[قيمة، اسم]]} لما فيه أكثر من خيار، أو {v,p} مع بادئة مختلفة
function hnRaw(f,d,lab){const k=f.k,e=hnCur(d),x=hnE(e),B=S.acc==='b',ct=hnCt(),wp=()=>window.LN_PL!=='qiwa'?'حسب عقده في قوى':(e&&e.c&&e.c.st==='موثق'?'الحالي في العقد':'');
 switch(k){
  case 'idn':{if(e)return null;const c=hnCands();return c.length?{l:c}:null}
  case 'dob':{const p=hnPerson(String(d.idn||d.iq||'').trim());if(p&&p.dob)return p.dob;const c=/ميلادي/.test(lab)?hnTrCands():hnCands();const l=c.map(([id,n])=>{const q=hnPerson(id);return q&&q.dob?[q.dob,n]:null}).filter(Boolean);return l.length?{l}:null}
  case 'iq':{const c=hnTrCands();return c.length?{l:c}:null}
  case 'uid':{const c=Object.keys(UL).filter(id=>!(S.users||[]).some(u=>u.id===id)).map(id=>[id,UL[id]]);return c.length?{l:c}:null}
  case 'addr':return /للموظف/.test(lab)?(x&&x.addr):/المستورد/.test(lab)?null:hnAddrMain();
  case 'eaddr':return hnAddrMain();
  case 'ephone':return ct.tel;
  case 'tel':return /الجوال/.test(lab)?ct.rmob:ct.tel;
  case 'email':return /وهمي/.test(lab)?(x&&x.mail):ct.mail;
  case 'mail':return ct.mail;
  case 'rmob':return ct.rmob;
  case 'cname':return ct.hr&&ct.hr.name;case 'cmob':return ct.hr&&ct.hr.mob;case 'cemail':return ct.hr&&ct.hr.mail;
  case 'mob':return x&&x.mob;case 'memail':return x&&x.mail;case 'iban':return x&&x.iban;case 'major':return x&&x.major;
  case 'title':return (e&&e.prof)||null;case 'titleEn':return e&&e.prof&&typeof enT==='function'?(enT(e.prof)||null):null;
  case 'basic':case 'hous':case 'trans':return e&&+e[k]?{v:String(e[k]),p:wp()}:null;
  case 'wage':return e?(/الخاضع/.test(lab)?{v:String((+e.basic||0)+(+e.hous||0)),p:wp()}:/الأساسي والبدلات/.test(lab)?{v:String((+e.basic||0)+(+e.hous||0)+(+e.trans||0)),p:wp()}:null):null;
  case 'en':return /التجاري/.test(lab)?HN_FIX.tradeEn:(x&&x.en)||null;
  case 'ar':return B?ARK_CO.tn:null;
  case 'cap':return B&&/رأس المال/.test(lab)?'1000000':null;
  case 'share':return B?{v:'100',p:'في المحاكي'}:null;
  case 'no':return /الجواز/.test(lab)&&x?x.ppNew:null;
  case 'exp':return /الجواز/.test(lab)?hnISO(S.day+3650):null;
  case 'par':return ARK_PAR.name;case 'reg':return ARK_PAR.reg;case 'rep':return ARK_PAR.rep;case 'repId':return ARK_PAR.repId;case 'att':return ARK_PAR.att;
  case 'mgr':{const m=ARK_W.find(w=>/مدير/.test(w.prof));return m?m.name:null}
  case 'lease':case 'ncecC':case 'ncecO':case 'slm':return HN_FIX[k];
  case 'last':return e&&e.resignDay!=null?hnISO(e.resignDay):null;
  case 'join':return /بالعمل/.test(lab)&&e&&e.gs&&e.gs.join!=null?hnISO(e.gs.join):null;
  case 'd':case 'know':case 'desc':{const n=S.gs&&S.gs.notice;if(!n||!/الإصابة/.test(lab)||(e&&e.id!==n.eid))return null;return k==='desc'?n.desc:hnISO(k==='d'?n.d:n.know)}}
 return null}
function hnVal(f,d){if(!['text','number','date','textarea'].includes(f.t))return null;const lab=typeof f.l==='function'?f.l(d):(f.l||'');let h=hnRaw(f,d,String(lab));if(h==null||h==='')return null;
 const ok=v=>{if(!f.v)return true;try{return !f.v(v,d)}catch(e){return false}};
 if(typeof h==='object'&&h.l){const l=h.l.filter(([v])=>ok(v));return l.length?{l}:null}
 if(typeof h!=='object')h={v:String(h),p:''};if(!h.v||!ok(h.v))return null;return h}
function hnHtml(f,d,h){const date=f.t==='date',sh=v=>date?hnDT(v):v,ar=v=>/[\u0600-\u06FF]/.test(v);
 if(h.l)return `<small class="fh">تقدر تكتب: ${h.l.map(([v,n])=>`<bdi${ar(sh(v))?'':' dir="ltr"'}>${esc(sh(v))}</bdi> ${esc(n)}`).join(' · ')}</small>`;
 const cur=String(d[f.k]==null?'':d[f.k]).replace(/\s/g,'').toUpperCase(),ok=cur&&cur===String(h.v).replace(/\s/g,'').toUpperCase();
 return `<small class="fh${ok?' ok':''}">${ok?'✓ ':''}${h.p||(date?'اختر':'اكتب')}: <bdi${ar(sh(h.v))?'':' dir="ltr"'}>${esc(sh(h.v))}</bdi></small>`}
const _q28f=field;field=function(f,d,err){const h=_q28f.apply(this,arguments);if(!HN_ON||!f||!d)return h;let v=null;try{v=hnVal(f,d)}catch(e){}if(!v||(v.v&&typeof f.help==='string'&&f.help.includes(v.v)))return h;
 let i=typeof f.help==='string'?h.lastIndexOf('<small>'+f.help):-1;if(i<0&&err&&err[f.k])i=h.lastIndexOf('<div class="er">');if(i<0)i=h.lastIndexOf('</div>');return i<0?h:h.slice(0,i)+hnHtml(f,d,v)+h.slice(i)};
const _q28vw=vWizard;vWizard=function(){const h=_q28vw.apply(this,arguments);if(!W||W.result)return h;return h.replace('<div class="pa">',`<div class="pa"><button type="button" class="b" data-a="hnT" aria-pressed="${HN_ON}">${HN_ON?'إخفاء البيانات المساعدة':'إظهار البيانات المساعدة'}</button>`)};
A.hnT=()=>{HN_ON=!HN_ON;try{localStorage.setItem('ln-hints',HN_ON?'1':'0')}catch(e){}};

// ---- النسخة الاحتياطية ----
let BK_LOCK=false;
const BK_KEYS=['qiwa-portal-v1','qiwa-portal-arkavi-v1','ln-account','ln-en','ln-ai2','ln-hints'];
const bkB64=u8=>{let s='';for(let i=0;i<u8.length;i+=32768)s+=String.fromCharCode.apply(null,u8.subarray(i,i+32768));return btoa(s)},bkU8=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
function bkCollect(){const k={};BK_KEYS.forEach(x=>{try{const v=localStorage.getItem(x);if(v!=null)k[x]=v}catch(e){}});return {v:1,t:Date.now(),k}}
const bkPlain=o=>'LN1.'+bkB64(new TextEncoder().encode(JSON.stringify(o)));
async function bkPack(o){try{if(typeof CompressionStream==='undefined')throw 0;const u8=new Uint8Array(await new Response(new Blob([JSON.stringify(o)]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer());return 'LNZ1.'+bkB64(u8)}catch(e){return bkPlain(o)}}
function bkCheck(o){if(!o||o.v!==1||!o.k||typeof o.k!=='object')throw new Error('bad');const ks=['qiwa-portal-v1','qiwa-portal-arkavi-v1'].filter(x=>o.k[x]);if(!ks.length)throw new Error('bad');
 ks.forEach(x=>{const s=JSON.parse(o.k[x]);if(!s||!Array.isArray(s.emps))throw new Error('bad')});Object.keys(o.k).forEach(x=>{if(!BK_KEYS.includes(x)||typeof o.k[x]!=='string')delete o.k[x]});return o}
async function bkUnpack(s){s=String(s||'').replace(/\s+/g,'');let j;
 if(s.startsWith('LN1.'))j=new TextDecoder().decode(bkU8(s.slice(4)));
 else if(s.startsWith('LNZ1.')){if(typeof DecompressionStream==='undefined')throw new Error('nz');j=await new Response(new Blob([bkU8(s.slice(5))]).stream().pipeThrough(new DecompressionStream('gzip'))).text()}
 else throw new Error('bad');return bkCheck(JSON.parse(j))}
function bkCopy(t){const ok=()=>toast('انسخ الكود'),old=()=>{try{const ta=$('#bkT');ta.removeAttribute('readonly');ta.select();const r=document.execCommand('copy');ta.setAttribute('readonly','');r?ok():toast('حدد الكود وانسخه بنفسك',1)}catch(e){toast('حدد الكود وانسخه بنفسك',1)}};try{navigator.clipboard.writeText(t).then(ok,old)}catch(e){old()}}
A.bkOut=()=>{try{save()}catch(e){}bkPack(bkCollect()).then(code=>{modal(`<h3>كود تقدمك</h3><p>انسخه واحفظه عندك. طوله ${money(code.length)} حرف.</p><textarea id="bkT" readonly dir="ltr" style="width:100%;min-height:150px;font-size:12px">${esc(code)}</textarea>`,[['انسخ الكود',()=>{bkCopy(code);return false},'pri'],['إغلاق',X]])})};
A.bkIn=()=>modal(`<h3>استرجع تقدمك</h3><p>الصق كود التقدم اللي أخذته من قبل. المحاكي يرجع مثل ما كان وقت أخذت الكود، واللي سويته بعده يروح.</p><textarea id="bkI" dir="ltr" style="width:100%;min-height:150px;font-size:12px" placeholder="LNZ1..."></textarea>`,[['استرجع',()=>{const v=($('#bkI')||{}).value;
 bkUnpack(v).then(o=>{BK_LOCK=true;try{Object.keys(o.k).forEach(x=>localStorage.setItem(x,o.k[x]))}catch(e){BK_LOCK=false;toast('ما قدرت أحفظ في المتصفح',1);return}toast('رجع تقدمك، والمحاكي يتحدث الحين');setTimeout(()=>location.reload(),700)})
 .catch(e=>toast(e&&e.message==='nz'?'متصفحك ما يقدر يفك هالكود، جرّب متصفح أحدث':'الكود ناقص أو مو من المحاكي',1));return false},'pri'],['إلغاء',X]]);

// ---- ملخص للشاشة الرئيسية، وتصحيح بريد بقى فيه الاسم القديم ----
function q28Fix(s){if(s)[s.gs&&s.gs.contact,s.cc&&s.cc.contact].forEach(c=>{if(c&&typeof c.mail==='string'&&/sawahil/i.test(c.mail))c.mail=c.mail.replace(/sawahil-training/ig,'est-a-training')});return s}
const _q28mig=mig;mig=function(s){s=_q28mig(s);q28Fix(s);return s};
const _q28sv=save;save=function(){if(BK_LOCK)return;try{if(S&&!ST){if(typeof lnSync==='function')lnSync(S);const I=rvItems();S.rvSum={a:I.filter(x=>x.lv==='a').length,b:I.filter(x=>x.lv==='b').length,c:I.filter(x=>x.lv==='c').length,top:I.slice(0,3).map(x=>(x.who?x.who+': ':'')+x.t),pl:I.reduce((o,x)=>{const p=rvPl(x.r),c=o[p]||(o[p]={a:0,b:0,c:0});c[x.lv]=(c[x.lv]||0)+1;return o},{})}}}catch(e){}return _q28sv.apply(this,arguments)}; // pl من 2026-12-24: عدد البنود لكل منصة لبطاقات صفحة المنصات
setTimeout(()=>{try{if(!ST&&S&&(!S.rvSum||!S.rvSum.pl))save()}catch(e){}},1500);

// ---- الحاسبات ----
AI_CALC.push(['gosi','اشتراكات التأمينات','تامينات اشتراك اشتراكات استقطاع خصم نسبه حصه'],['leave','الإجازة السنوية وبدلها','اجازه سنويه رصيد بدل اجازات']);
let CQ={};
const cqN=v=>Number(v||0).toLocaleString('en-US',{maximumFractionDigits:2}),r2=x=>Math.round(x*100)/100;
const cqI=(id,l,t,o,dv)=>{const v=CQ[id]!=null&&CQ[id]!==''?CQ[id]:(dv!=null?dv:'');return `<label>${l}${t==='sel'?`<select id="${id}">${o.map(([x,y])=>`<option value="${x}"${String(v)===x?' selected':''}>${y}</option>`).join('')}</select>`:`<input id="${id}" type="number" min="0" value="${esc(v)}">`}</label>`};
function cqOT(W,B,D,H){const d=+D>0?+D:8,hr=(+W||0)/30/d,b=(+B||0)/30/d,one=hr+0.5*b;return {hr:r2(hr),half:r2(0.5*b),one:r2(one),tot:Math.round(one*(+H||0)),d}}
function cqSick(D,W){const s=aiSick(D),w=+W||0,dy=w/30;return Object.assign(s,w?{w,pf:Math.round(dy*s.full),pq:Math.round(dy*0.75*s.q),pt:Math.round(dy*s.full+dy*0.75*s.q)}:{})}
function cqGosi(nat,sys,B,H,C){const wage=(+B||0)+(+H||0)+(+C||0),cap=Math.min(wage,45000),a=annRate(S.day);let emp,er,lab;
 if(nat==='ns'){emp=0;er=2;lab='غير سعودي: أخطار مهنية 2% على صاحب العمل بس'}
 else if(sys==='new'){emp=a+0.75;er=a+2.75;lab='النظام الجديد: معاشات '+a+'% على كل طرف، وساند 0.75% على كل طرف، وأخطار مهنية 2% على صاحب العمل'}
 else{emp=9.75;er=11.75;lab='مسجل قبل 3 يوليو 2024: معاشات 9% على كل طرف، وساند 0.75% على كل طرف، وأخطار مهنية 2% على صاحب العمل'}
 return {wage,cap,capped:wage>45000,low:nat!=='ns'&&cap>0&&cap<1500,emp,er,ea:r2(cap*emp/100),ra:r2(cap*er/100),tot:r2(cap*(emp+er)/100),lab,a,nat:nat==='ns'?'ns':'sa',sys:sys==='new'?'new':'old'}}
function cqLeave(Y,Mo,R,W){const y=+Y||0,ent=y>=5?30:21,m=Math.min(11,Math.max(0,+Mo||0)),acc=r2(ent*m/12),bal=+R||0,days=r2(acc+bal),w=+W||0;return {ent,acc,bal,days,pay:Math.round(days*w/30),w}}
const _q28ac=aiCalc;aiCalc=function(){if(!['ot','sick','gosi','leave'].includes(AIC))return _q28ac.apply(this,arguments);const R=AIR[AIC],m=cqN;let b='';
 if(AIC==='ot')b=`<div class="row">${cqI('aoW','الأجر الشهري الفعلي (الأساسي والبدلات)')}${cqI('aoB','الأجر الأساسي')}${cqI('aoD','ساعات العمل في اليوم',0,0,8)}${cqI('aoH','عدد الساعات الإضافية')}<button class="b pri" data-a="aiCalcRun">احسب</button></div>${R?`<p class="lbres">${R.hr!=null?`أجر الساعة العادية: <b>${m(R.hr)} ريال</b> · 50% من أجر الساعة الأساسي: <b>${m(R.half)} ريال</b><br>`:''}أجر الساعة الإضافية: <b>${m(R.one)} ريال</b><br>المجموع: <b>${m(R.tot)} ريال</b></p>`:''}<p class="note">المادة 107: أجر الساعة مضافاً إليه 50% من الأجر الأساسي. أجر الساعة تقريباً = الأجر الشهري ÷ 30 ÷ ساعات اليوم، والساعات 8 في اليوم، و6 في رمضان للمسلمين (المادة 98). وكل ساعات العمل في العطل والأعياد إضافية. وبعد تعديلات 2025 يجوز لصاحب العمل بموافقة العامل يعطيه أيام إجازة مدفوعة الأجر بدل أجر الساعات الإضافية.</p>`;
 else if(AIC==='sick')b=`<div class="row">${cqI('asD','مجموع أيام الإجازة المرضية في السنة')}${cqI('asW','الأجر الشهري الفعلي (اختياري)')}<button class="b pri" data-a="aiCalcRun">احسب</button></div>${R?`<p class="lbres">بأجر كامل: <b>${R.full}</b> يوم · بثلاثة أرباع الأجر: <b>${R.q}</b> يوم · بدون أجر: <b>${R.none}</b> يوم${R.over?`<br>${R.over} يوم زيادة عن الحد (120 يوماً)`:''}${R.w?`<br>أجر الأيام الكاملة: <b>${m(R.pf)} ريال</b> · أجر أيام ثلاثة الأرباع: <b>${m(R.pq)} ريال</b> · المجموع: <b>${m(R.pt)} ريال</b>`:''}</p>`:''}<p class="note">المادة 117: أول 30 يوم بأجر كامل، و60 يوم بعدها بثلاثة أرباع الأجر، و30 يوم بعدها بدون أجر، خلال السنة الواحدة متصلة أو متقطعة. والسنة تبدأ من أول إجازة مرضية. أجر اليوم = الأجر الشهري ÷ 30.</p>`;
 else if(AIC==='gosi')b=`<div class="row">${cqI('agN','الجنسية','sel',[['sa','سعودي'],['ns','غير سعودي']])}${cqI('agS','النظام (للسعودي)','sel',[['old','مسجل قبل 3 يوليو 2024'],['new','أول اشتراك بعد 3 يوليو 2024']])}${cqI('agB','الأجر الأساسي')}${cqI('agH','بدل السكن')}${cqI('agC','العمولات (إن وجدت)')}<button class="b pri" data-a="aiCalcRun">احسب</button></div>${R?`<p class="lbres">الأجر الخاضع: <b>${m(R.cap)} ريال</b>${R.capped?' (الحد الأعلى)':''}<br>على الموظف وينخصم من راتبه: <b>${m(R.ea)} ريال</b> (${R.emp}%)<br>على صاحب العمل: <b>${m(R.ra)} ريال</b> (${R.er}%)<br>المجموع: <b>${m(R.tot)} ريال</b><br><small>${esc(R.lab)}</small>${R.low?'<br><small>الأجر أقل من الحد الأدنى للسعودي في فرع المعاشات (1,500 ريال).</small>':''}</p>`:''}<p class="note">الأجر الخاضع = الأساسي + بدل السكن + العمولات، بحد أعلى 45,000 ريال في الشهر، والحد الأدنى للسعودي في فرع المعاشات 1,500 ريال. ساند للسعودي بس. والنظام الجديد للي بدأ اشتراكه أول مرة بعد 3 يوليو 2024، ونسبة المعاشات فيه تزيد 0.5% كل يوليو لين توصل 11% في يوليو 2028، وهي حسب تاريخ المحاكي <b>${annRate(S.day)}%</b>.</p>`;
 else b=`<div class="row">${cqI('alY','سنوات الخدمة المتصلة')}${cqI('alM','الأشهر من سنته الحالية (0 إلى 11)')}${cqI('alR','أيام رصيد ما استخدمها')}${cqI('alW','الأجر الشهري الفعلي')}<button class="b pri" data-a="aiCalcRun">احسب</button></div>${R?`<p class="lbres">استحقاقه السنوي: <b>${R.ent}</b> يوم · عن أجزاء السنة: <b>${m(R.acc)}</b> يوم · مع الرصيد: <b>${m(R.days)}</b> يوم${R.w?`<br>بدلها لو انتهت العلاقة: <b>${m(R.pay)} ريال</b> (المادة 111)`:''}</p>`:''}<p class="note">المادة 109: 21 يوم في السنة على الأقل، و30 يوم إذا أكمل 5 سنوات متصلة عند صاحب العمل نفسه، وأجرها يندفع مقدماً، ويبلغه صاحب العمل بموعدها قبل 30 يوم على الأقل. والمادة 111: إذا انتهت العلاقة يستحق أجر الأيام اللي ما أخذها، وعن أجزاء السنة بنسبتها. أجر اليوم = الأجر الشهري ÷ 30.</p>`;
 const tabs=AI_CALC.map(c=>`<button data-a="aiCalcGo" data-x="${c[0]}" class="${AIC===c[0]?'on':''}" aria-pressed="${AIC===c[0]}">${c[1]}</button>`).join(''),h=`<div class="seg" role="group" aria-label="الحاسبة">${tabs}</div><div class="card" style="margin-top:12px">${b}</div>`;
 return EN_ON()&&R?enRes(h,enCalcLine(AIC,R)):h};
const _q28run=A.aiCalcRun;A.aiCalcRun=()=>{const v=id=>{const el=document.getElementById(id);return el?el.value:''},keep=ids=>ids.forEach(id=>{CQ[id]=v(id)});
 if(AIC==='ot'){keep(['aoW','aoB','aoD','aoH']);AIR.ot=cqOT(v('aoW'),v('aoB'),v('aoD'),v('aoH'));return}
 if(AIC==='sick'){keep(['asD','asW']);AIR.sick=cqSick(v('asD'),v('asW'));return}
 if(AIC==='gosi'){keep(['agN','agS','agB','agH','agC']);AIR.gosi=cqGosi(v('agN'),v('agS'),v('agB'),v('agH'),v('agC'));return}
 if(AIC==='leave'){keep(['alY','alM','alR','alW']);AIR.leave=cqLeave(v('alY'),v('alM'),v('alR'),v('alW'));return}
 _q28run()};
const _q28en=enCalcLine;enCalcLine=function(c,R){
 if(c==='ot'&&R.hr!=null)return 'Normal hour pay: '+cqN(R.hr)+' SAR · 50% of the basic hour: '+cqN(R.half)+' SAR · Overtime hour pay: '+cqN(R.one)+' SAR · Total: '+cqN(R.tot)+' SAR';
 if(c==='sick'&&R.w)return _q28en(c,R)+' · Pay for full-pay days: '+cqN(R.pf)+' SAR · Pay for three-quarter days: '+cqN(R.pq)+' SAR · Total: '+cqN(R.pt)+' SAR';
 if(c==='gosi')return 'Contributory wage: '+cqN(R.cap)+' SAR'+(R.capped?' (the cap)':'')+' · Employee share, deducted from pay: '+cqN(R.ea)+' SAR ('+R.emp+'%) · Employer share: '+cqN(R.ra)+' SAR ('+R.er+'%) · Total: '+cqN(R.tot)+' SAR · '+(R.nat==='ns'?'Non-Saudi: occupational hazards 2% on the employer only':R.sys==='new'?'New system: annuities '+R.a+'% each, SANED 0.75% each, occupational hazards 2% on the employer':'Registered before 3 July 2024: annuities 9% each, SANED 0.75% each, occupational hazards 2% on the employer');
 if(c==='leave')return 'Annual entitlement: '+R.ent+' days · For part of the year: '+cqN(R.acc)+' days · With the balance: '+cqN(R.days)+' days'+(R.w?' · Pay if the employment ends: '+cqN(R.pay)+' SAR (Article 111)':'');
 return _q28en(c,R)};
// نهاية الخدمة: الأساس هو الأجر الفعلي (المادة 2 و84)، وتفصيل المبلغ، وموعد الصرف (المادة 88)
const _q28lc=lbCalc;lbCalc=function(){return _q28lc.apply(this,arguments).replace('<label>آخر أجر شهري<input','<label>آخر أجر فعلي (الأساسي والبدلات)<input')};
const _q28le=A.libEos;A.libEos=()=>{_q28le();const e=LBE;if(!e||e.r==='a80')return;const t=(+e.y||0)+(+e.m||0)/12,W=+e.w||0,f5=W*0.5*Math.min(t,5),rest=W*Math.max(0,t-5);
 e.why=String(e.why).replace('على آخر أجر.','على آخر أجر فعلي (الأساسي والبدلات).')+' أول 5 سنوات: '+lbN(Math.round(f5))+' ريال، وبعدها: '+lbN(Math.round(rest))+' ريال، والكاملة: '+lbN(Math.round(f5+rest))+' ريال. وتنصرف خلال أسبوع إذا صاحب العمل أنهى العلاقة، وخلال أسبوعين إذا العامل أنهاها (المادة 88).'};

// ---- اختبار ذاتي ----
const _q28st=selftest2;selftest2=function(o,T){_q28st(o,T);const r={},S0=S,sv={C:AIC,R:JSON.stringify(AIR),Q:JSON.stringify(CQ),W,H:HN_ON,V:AIV};try{
 S=mig(seed());HN_ON=true;
 const I=rvItems(),has=(t,w)=>I.some(x=>x.t.includes(t)&&(!w||x.who.includes(w)));
 r.items=has('رخصة العمل منتهية','راجيش')&&has('ما صدرت له هوية مقيم','ليو')&&has('أجره في التأمينات يختلف','نورة')&&has('بانتظار موافقة','ريم')&&has('ما له عقد موثق','سلمان')&&has('فاتورة نوفمبر')&&has('اشتراك الغرفة التجارية ينتهي')&&has('الشهادة الصحية منتهية')&&has('ملف حماية الأجور لشهر نوفمبر')&&has('الجواز ينتهي','مارك');
 r.sorted=I.every((x,i)=>!i||'abc'.indexOf(I[i-1].lv)<='abc'.indexOf(x.lv));
 r.links=rvHref('#m/res')===(rvHere('muqeem.html')?'#m/res':'muqeem.html#m/res')&&rvHref('#g/fin').endsWith('#g/fin')&&rvHref('#z/inv','business.html').endsWith('business.html#z/inv')||rvHere('business.html');
 const v=vRV();r.view=v.includes('<h1>مراجعة المنشأة</h1>')&&v.includes('class="tape"')&&v.includes('بيانات التدريب')&&v.includes('data-a="bkOut"')&&v.includes('#m/res')&&v.includes('class="foot"');
 r.menu=LN_MENU.some(m=>m[0]==='#rv');
 S=lnSeedB();const IB=rvItems(),vb=vRV();r.bClean=S.acc==='b'&&!IB.some(x=>/الغرفة|فاتورة|حماية الأجور|رخصة «/.test(x.t))&&vb.includes('<h3>التأسيس</h3>')&&!vb.includes('رقم عضوية الغرفة');
 r.hnCap=field({k:'cap',l:'رأس المال (ريال)',t:'number',v:v=>+v>0?'':'x'},{},{}).includes('1000000')&&!field({k:'cap',l:'الطاقة الإنتاجية (طن في السنة)',t:'number',v:v=>+v>0?'':'x'},{},{}).includes('1000000')&&field({k:'share',l:'نسبة ملكية المستثمر %',t:'number',v:v=>+v>0&&+v<=100?'':'x'},{},{}).includes('في المحاكي')&&vb.includes('1,000,000');S=mig(seed());
 const C=S.emps.find(e=>e.id==='1000000203'),x=hnE(C),ibOk=s=>{const q=s.slice(4)+s.slice(0,4);let n='';for(const ch of q)n+=/[A-Z]/.test(ch)?String(ch.charCodeAt(0)-55):ch;let m=0;for(const c of n)m=(m*10+(+c))%97;return m===1};
 r.iban=!ibanV(x.iban)&&x.iban.length===24&&ibOk(x.iban)&&!mobV(x.mob)&&!addrV(x.addr)&&!emailV(x.mail);
 const dC={_emp:'1000000203'};r.hnContract=field({k:'iban',l:'رقم الآيبان',t:'text',v:ibanV},dC,{}).includes(x.iban)&&field({k:'mob',l:'رقم جوال الموظف',t:'text',v:mobV},dC,{}).includes(x.mob)&&field({k:'addr',l:'العنوان الوطني المختصر للموظف',t:'text',v:addrV},dC,{}).includes(x.addr)&&field({k:'title',l:'المسمى الوظيفي',t:'text'},dC,{}).includes(esc(C.prof));
 const li=field({k:'idn',l:'رقم الهوية الوطنية أو الإقامة',t:'text',v:idV},{},{});r.hnList=li.includes('1000000203')&&li.includes('2000000111')&&li.includes('1000000205')&&!li.includes('1000000201');
 r.hnDate=field({k:'dob',l:'تاريخ الميلاد',t:'date',req:1},{idn:'1000000205'},{}).includes('15 مارس 1999');
 r.hnB=field({k:'par',l:'اسم الشركة الأم (مثل سجلها)',t:'text',v:v=>nz(v)===nz(ARK_PAR.name)?'':'x'},{},{}).includes(ARK_PAR.name)&&field({k:'ncecC',l:'رقم تصريح الإنشاء',t:'text',v:reV(/^NCEC-C-\d{4}-\d+$/i,'x')},{},{}).includes(HN_FIX.ncecC);
 r.hnValid=!field({k:'iban',l:'رقم الآيبان',t:'text',v:()=>'غلط'},dC,{}).includes('class="fh');
 r.hnMatch=field({k:'iban',l:'رقم الآيبان',t:'text',v:ibanV},{_emp:'1000000203',iban:x.iban},{}).includes('fh ok');
 HN_ON=false;r.hnOff=!field({k:'iban',l:'رقم الآيبان',t:'text',v:ibanV},dC,{}).includes('class="fh');HN_ON=true;
 W={cfg:{title:'تجربة',back:'#home',steps:[{t:'خطوة',f:[{k:'iban',l:'رقم الآيبان',t:'text',v:ibanV}]}]},i:0,data:{_emp:'1000000203'},err:{},gerr:''};const wh=vWizard();r.toggle=wh.includes('data-a="hnT"')&&wh.includes('class="fh');
 const bo={v:1,t:1,k:{'qiwa-portal-v1':JSON.stringify({emps:[{id:'1'}],n:'عربي'}),zzz:'1'}},bc=bkPlain(bo),back=bkCheck(JSON.parse(new TextDecoder().decode(bkU8(bc.slice(4)))));
 r.bk=bc.startsWith('LN1.')&&back.k['qiwa-portal-v1']===bo.k['qiwa-portal-v1']&&!('zzz' in back.k);r.bkBad=(()=>{try{bkCheck({v:1,k:{'ln-en':'1'}});return false}catch(e){return true}})();
 const fx=q28Fix({gs:{contact:{mail:'info@sawahil-training.example'}},cc:{contact:{mail:'eservices@sawahil-training.example'}}});r.mail=!/sawahil/.test(JSON.stringify(fx))&&!/sawahil/i.test(JSON.stringify(S.gs.contact||{}));
 const g=cqGosi('sa','old',10000,2500,0),g2=cqGosi('sa','new',40000,10000,0),g3=cqGosi('ns','old',3000,750,0);r.gosi=g.cap===12500&&g.ea===1218.75&&g.ra===1468.75&&g2.cap===45000&&g2.capped&&g2.emp===annRate(S.day)+0.75&&g3.ea===0&&g3.ra===75;
 const lv=cqLeave(6,6,4,9000),sk=cqSick(100,6000),ot=cqOT(9000,6000,8,10),otR=cqOT(9000,6000,6,10);
 r.calcs=lv.ent===30&&lv.acc===15&&lv.days===19&&lv.pay===5700&&sk.full===30&&sk.q===60&&sk.none===10&&sk.pf===6000&&sk.pq===9000&&ot.hr===37.5&&ot.half===12.5&&ot.one===50&&ot.tot===500&&otR.one===66.67&&cqLeave(4,0,0,0).ent===21;
 r.enLines=/SAR/.test(enCalcLine('gosi',g))&&/days/.test(enCalcLine('leave',lv))&&/three-quarter/.test(enCalcLine('sick',sk))&&/Normal hour/.test(enCalcLine('ot',ot))&&/Overtime hour pay/.test(enCalcLine('ot',{one:50,tot:500}));
 AIV='calc';AIC='gosi';AIR.gosi=g;const gv=vAI();r.gosiView=gv.includes('data-x="gosi"')&&gv.includes('1,218.75')&&gv.includes('data-x="leave"');
 AIC='leave';AIR.leave=null;r.leaveView=vAI().includes('سنوات الخدمة المتصلة');AIC='eos';r.eosLabel=lbCalc().includes('آخر أجر فعلي (الأساسي والبدلات)');
}catch(e){r.err=e.message}
 S=S0;AIC=sv.C;AIR=JSON.parse(sv.R);CQ=JSON.parse(sv.Q);W=sv.W;HN_ON=sv.H;AIV=sv.V;o.rv=r;Object.keys(r).forEach(k=>T('rv.'+k,()=>{if(k==='err'||!r[k])throw new Error(k==='err'?r.err:'failed');return 'ok'.repeat(20)}))};

// q29 (2026-12-17): العربي والإنجليزي في كل المنصات (المرحلة الأولى: القوائم وأسماء الخدمات والأزرار وعناوين الخانات والحالات ورؤوس الجداول ولوحة المراجعة).
// نفس طبقة q24: الإنجليزي تحت العربي بخط صغير، والقاموس endata.js (يبنيه en/build_endata.py من todo_pl.json وملفات pl*.txt). زر EN عائم في كل صفحة، وفي المساعد والمراجع يبقى في صف العنوان.
const enOnHash=h=>h!=='#selftest';
enActive=()=>enOnHash(location.hash);
document.head.insertAdjacentHTML('beforeend',`<style id="q29css">
.en-fab{position:fixed;bottom:14px;left:244px;z-index:60;border-radius:999px;padding:9px 14px;font-weight:700;background:#fff;color:#222;border:1px solid #d6d0e2;box-shadow:0 2px 8px rgba(0,0,0,.14)}
.en-fab[aria-pressed="true"]{background:#efeaf7;color:#4b3a78}
.fld>label{display:flex;flex-wrap:wrap;align-items:baseline;column-gap:4px}.fld>label>.en{order:3;flex-basis:100%;font-size:.78em}.fld .chk label>.en,.fld .rad label>.en{display:block;font-size:.78em}
td>.en,dd>.en,dt>.en,li>.en,.rvp>.en,.chip>.en{font-size:.74em}
nav a>.en,.side a>.en,.menu a>.en{font-size:.72em;opacity:.8}
@media print{.en-fab{display:none}}
</style>`);
const enIsLib=()=>/^#(ai|lib)(\/|$)/.test(location.hash);
const enFabHtml=on=>`<button type="button" id="enFab" class="b en-fab" data-a="enTog" lang="en" aria-pressed="${on}" title="${on?'إخفاء الإنجليزي':'إظهار الإنجليزي'}">${on?'EN ✓':'EN'}</button>`;
const _q29b=enBtn;enBtn=function(){if(!enActive())return;const f=document.getElementById('enFab');
 if(enIsLib()){if(f)f.remove();return _q29b()}
 const on=EN_ON();if(!f){document.body.insertAdjacentHTML('beforeend',enFabHtml(on));return}
 f.setAttribute('aria-pressed',String(on));f.title=on?'إخفاء الإنجليزي':'إظهار الإنجليزي';f.textContent=on?'EN ✓':'EN'};
// بعد أي عرض، حتى المسارات اللي ترجع بدري مثل #rv
const _q29r=render;render=function(){const r=_q29r.apply(this,arguments);if(enActive()){enLoad();enBtn()}return r};
// البيانات المساعدة تحت الخانات (q28) تبقى عربي وأرقام، بدون سطور إنجليزي تزحمها
const _q29h=hnHtml;hnHtml=function(){return _q29h.apply(this,arguments).replace('<small class="fh','<small data-en-skip="1" class="fh')};
// قوائم اليوم والشهر والسنة ضيقة، فتبقى بالعربي
const _q29f=field;field=function(f){const h=_q29f.apply(this,arguments);return f&&f.t==='date'?h.split('<select data-dk=').join('<select data-en-skip="1" data-dk='):h};
// أنماط للنصوص اللي فيها أرقام
EN_P.push(
 [/^خطوة (\d+) من (\d+)$/,m=>'Step '+m[1]+' of '+m[2]],
 [/^(\d+) (?:يوم|أيام|يوماً)$/,m=>m[1]+' days'],
 [/^باقي (\d+) (?:يوم|أيام|يوماً)$/,m=>m[1]+' days left'],
 [/^منتهية منذ (\d+) (?:يوم|أيام|يوماً)$/,m=>'expired '+m[1]+' days ago'],
 [/^تنتهي بعد (\d+) (?:يوم|أيام|يوماً)(?: \(([\d\/]+)\))?$/,m=>'expires in '+m[1]+' days'+(m[2]?' ('+m[2]+')':'')],
 [/^سارية حتى ([\d\/]+)$/,m=>'valid until '+m[1]],
 [/^(\d+) (?:موظف|موظفين)$/,m=>m[1]+' employees'],
 [/^(\d+) سعودي · (\d+) غير سعودي$/,m=>m[1]+' Saudi · '+m[2]+' non-Saudi'],
 [/^التوطين ([\d.]+)%$/,m=>'Saudization '+m[1]+'%'],
 [/^(عاجل|قريب|للمتابعة)$/,m=>({'عاجل':'Urgent','قريب':'Soon','للمتابعة':'Follow up'})[m[1]]]);

// المرحلة الأولى (تكملة): الحروف المفردة (شعار الصفحة والصورة الرمزية) ما تحتاج ترجمة، وأنماط للنصوص الظاهرة دايم
const _q29n=enNode;enNode=function(n){const t=enC(n&&n.data);if(t.length<2)return;return _q29n(n)};
const enE=x=>enT(x)||x,enLow=x=>x?x.charAt(0).toLowerCase()+x.slice(1):x;
const EN_AFF={'لقوى أو وزارة الموارد البشرية':'Qiwa or the Ministry of Human Resources','لمقيم أو المديرية العامة للجوازات':'Muqeem or the General Directorate of Passports','للتأمينات الاجتماعية':'GOSI','لمدد أو وزارة الموارد البشرية':'Mudad or the Ministry of Human Resources','لمُدد أو وزارة الموارد البشرية':'Mudad or the Ministry of Human Resources','للغرفة التجارية':'the Chamber of Commerce','لبلدي أو وزارة البلديات والإسكان':'Balady or the Ministry of Municipalities and Housing','لبلدي أو وزارة الشؤون البلدية':'Balady or the Ministry of Municipal Affairs','للمركز السعودي للأعمال أو وزارة التجارة':'the Saudi Business Center or the Ministry of Commerce','لصناعي أو وزارة الصناعة والثروة المعدنية':'Senaei or the Ministry of Industry and Mineral Resources'};
EN_P.push(
 [/^(.+?) ·$/,m=>{const e=enT(m[1]);return e?e+' ·':''}],
 [/^(\d+) - (.+)$/,m=>{const e=enT(m[2]);return e?m[1]+' - '+e:''}],
 [/^اشتراكك في قوى ينتهي بعد (\d+) يوم\.?$/,m=>'Your Qiwa subscription expires in '+m[1]+' days.'],
 [/^اليوم في المحاكي:? ([\d\/]+)\.?$/,m=>'Today in the simulator: '+m[1]],
 [/^(\d+) موظف على المنشأة\.?$/,m=>m[1]+' employees on the establishment.'],
 [/^(\d+) من (\d+)$/,m=>m[1]+' of '+m[2]],
 [/^(\d+) (منتهية|سارية|ملغاة|مسددة|متأخرة)$/,m=>{const e=enT(m[2]);return e?m[1]+' '+enLow(e):''}],
 [/^(\d+) سعودي، (\d+) غير سعودي$/,m=>m[1]+' Saudi, '+m[2]+' non-Saudi'],
 [/^مرحباً (.+)\. هذي حالة المنشأة بتاريخ ([\d\/]+)\.?$/,m=>'Welcome, '+enE(m[1])+'. This is the establishment\'s status on '+m[2]+'.'],
 [/^رخصة العمل (.+)$/,m=>{const e=enT(m[1]);return e?'Work permit '+enLow(e):''}],
 [/^الإقامة (منتهية منذ .+|تنتهي بعد .+)$/,m=>{const e=enT(m[1]);return e?'Iqama '+enLow(e):''}],
 [/^الجواز ينتهي بعد (\d+) يوم$/,m=>'Passport expires in '+m[1]+' days'],
 [/^عليه مخالفة مرورية ([\d,]+) ريال$/,m=>'Has an unpaid traffic fine of '+m[1]+' SAR'],
 [/^مخالفة قائمة: (.+) \(([\d,]+) ريال\)$/,m=>'Open violation: '+enE(m[1])+' ('+m[2]+' SAR)'],
 [/^مخالفة بلدية ما انسددت: (.+) \(([\d,]+) ريال\)$/,m=>'Unpaid municipal violation: '+enE(m[1])+' ('+m[2]+' SAR)'],
 [/^فاتورة (\S+) (\d{4}) (?:متأخرة|تستحق بعد (\d+) يوم): ([\d,]+) ريال$/,m=>enE(m[1])+' '+m[2]+' bill '+(m[3]?'due in '+m[3]+' days':'overdue')+': '+m[4]+' SAR'],
 [/^ملف حماية الأجور لشهر (\S+) (\d{4}) ما انرفع$/,m=>'Wage Protection file for '+enE(m[1])+' '+m[2]+' not uploaded'],
 [/^اشتراك الغرفة التجارية ينتهي بعد (\d+) يوم$/,m=>'Chamber of Commerce subscription expires in '+m[1]+' days'],
 [/^رخصة «(.+)» (?:منتهية|تنتهي بعد (\d+) يوم)$/,m=>'License "'+enE(m[1])+'" '+(m[2]?'expires in '+m[2]+' days':'expired')],
 [/^رخصة «(.+)»: المحل مقفل، ألغِ الرخصة$/,m=>'License "'+enE(m[1])+'": the shop is closed, cancel the license'],
 [/^الشهادة الصحية تنتهي بعد (\d+) يوم$/,m=>'Health certificate expires in '+m[1]+' days'],
 [/^ما صدرت له هوية مقيم: باقي (\d+) يوم على مهلة 90 يوم$/,m=>'Resident ID not issued: '+m[1]+' days left of the 90-day deadline'],
 [/^لا توجد: باقي (\d+) يوم على مهلة 90 يوم$/,m=>'none: '+m[1]+' days left of the 90-day deadline'],
 [/^النطاق (.+)، ونسبة التوطين (\d+)%$/,m=>'Band '+enE(m[1])+', Saudization '+m[2]+'%'],
 [/^الالتزام بحماية الأجور (\d+)%، والمطلوب 80% في المحاكي$/,m=>'Wage Protection compliance '+m[1]+'%, 80% required in the simulator'],
 [/^اشتراكك في قوى ينتهي بعد (\d+) يوم$/,m=>'Your Qiwa subscription expires in '+m[1]+' days'],
 [/^السجل التجاري: التأكيد السنوي بعد (\d+) يوم$/,m=>'Commercial Registration: annual confirmation in '+m[1]+' days'],
 [/^(.+) · اليوم في المحاكي ([\d\/]+)\. كل بند معه زر يوديك للمنصة اللي تحله فيها\.?$/,m=>enE(m[1])+' · Today in the simulator '+m[2]+'. Each item has a button to the platform where you fix it.'],
 [/^إقامة (.+) تنتهي ([\d\/]+)$/,m=>enE(m[1])+'\'s iqama expires '+m[2]],
 [/^إقامة (.+) منتهية من ([\d\/]+)$/,m=>enE(m[1])+'\'s iqama expired on '+m[2]],
 [/^جواز (.+) ينتهي ([\d\/]+)$/,m=>enE(m[1])+'\'s passport expires '+m[2]],
 [/^(.+) بدون إقامة: باقي (\d+) يوم على مهلة 90 يوم$/,m=>enE(m[1])+' has no iqama: '+m[2]+' days left of the 90-day deadline'],
 [/^(.+)\. باقة (\S+)، والاشتراك ساري لين ([\d\/]+)، ورصيد النقاط ([\d,]+) نقطة\.?$/,m=>enE(m[1])+'. '+enE(m[2])+' package, subscription valid until '+m[3]+', points balance '+m[4]+'.'],
 [/^محاكاة تعليمية ببيانات وهمية\. غير تابعة (.+?) أو أي جهة حكومية\. الأرقام المكتوب عندها «تدريبي» مو رسمية\.?$/,m=>'Educational simulation with fictional data. Not affiliated with '+(EN_AFF[m[1]]||'this platform')+' or any government entity. Numbers marked "training" are not official.'],
 [/^(\d+) (?:نقطة|نقاط)$/,m=>m[1]+' points'],
 [/^(\d{1,2}) (\S+) (\d{4})$/,m=>{const i=DT_M.indexOf(m[2]);return i<0?'':m[1]+' '+['January','February','March','April','May','June','July','August','September','October','November','December'][i]+' '+m[3]}],
 [/^\+ (?:(\d+) )?(يوم|أسبوع|شهر)$/,m=>'+ '+(m[1]?m[1]+' days':({'يوم':'day','أسبوع':'week','شهر':'month'})[m[2]])],
 [/^نطاقات: (.+)$/,m=>{const e=enT(m[1]);return e?'Nitaqat: '+e:''}],
 [/^، نسبة التوطين ([\d.]+)%$/,m=>', Saudization rate '+m[1]+'%'],
 [/^(.+) ما عنده عقد موثق$/,m=>enE(m[1])+' has no documented contract'],
 [/^(\d{10}|[\d-]+)، ساري حتى ([\d\/]+)$/,m=>m[1]+', valid until '+m[2]]);

// ---- اختبار ذاتي ----
const _q29st=selftest2;selftest2=function(o,T){_q29st(o,T);const r={};try{
 r.hash=enOnHash('#svc/contracts')&&enOnHash('#m/res')&&enOnHash('')&&!enOnHash('#selftest');
 r.dict=!!(window.LIBEN&&LIBEN.d&&Object.keys(LIBEN.d).length>3000);
 const need=['بدء الخدمة','عقود العمل','رخص العمل','الإقامات','حماية الأجور','مراجعة المنشأة','بيانات التدريب','خالد سعد الدوسري'];r.terms=need.every(t=>!!enT(t));
 r.patterns=enT('خطوة 3 من 14')==='Step 3 of 14'&&enT('تنتهي بعد 10 يوم (2026/12/22)')==='expires in 10 days (2026/12/22)'&&enT('منتهية منذ 5 يوم')==='expired 5 days ago'&&enT('باقي 20 يوم')==='20 days left';
 r.more=enT('رخصة العمل منتهية منذ 5 يوم')==='Work permit expired 5 days ago'&&enT('اشتراكك في قوى ينتهي بعد 18 يوم.')==='Your Qiwa subscription expires in 18 days.'&&enT('1 - يناير')==='1 - January'&&/Open violation/.test(enT('مخالفة قائمة: عدم وجود لائحة تنظيم عمل معتمدة (5,000 ريال)'))&&/Not affiliated with Muqeem/.test(enT('محاكاة تعليمية ببيانات وهمية. غير تابعة لمقيم أو المديرية العامة للجوازات أو أي جهة حكومية. الأرقام المكتوب عندها «تدريبي» مو رسمية.'));
 r.fab=enFabHtml(true).includes('id="enFab"')&&enFabHtml(true).includes('EN ✓')&&!enFabHtml(false).includes('✓');
 // نسبة النصوص العربية اللي لها إنجليزي في شاشات المنصات الرئيسية (المرحلة الأولى)
 const cov=h=>{const el=document.createElement('div');el.innerHTML=h;let a=0,b=0;const tw=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);let n;while(n=tw.nextNode()){const t=enC(n.data),p=n.parentElement;if(!t||!EN_AR.test(t)||p.closest('script,style,textarea,[data-en-skip]'))continue;a++;if(enT(t))b++}return a?b/a:1};
 const views=[];const tryV=f=>{try{const h=f();if(h&&h.length>50)views.push(h)}catch(e){}};
 if(typeof CAT!=='undefined')tryV(()=>CAT.map(g=>`<h3>${g[0]}</h3>`+g[1].map(s=>`<b>${s[1]}</b>`).join('')).join(''));
 [typeof MV!=='undefined'&&MV,typeof GV!=='undefined'&&GV,typeof MDV!=='undefined'&&MDV,typeof CCX!=='undefined'&&CCX,typeof BLX!=='undefined'&&BLX].forEach(V=>{if(V&&V.home)tryV(()=>V.home())});
 tryV(()=>vRV());
 const c=views.map(cov);r.cover=c.length>=3&&c.every(x=>x>=0.6);r.coverAvg=Math.round(c.reduce((t,x)=>t+x,0)/(c.length||1)*100)>=75;o.enpCov=c.map(x=>Math.round(x*100));
}catch(e){r.err=e.message}
 o.enp=r;Object.keys(r).forEach(k=>T('enp.'+k,()=>{if(k==='err'||!r[k])throw new Error(k==='err'?r.err:'failed');return 'ok'.repeat(20)}))};

// q30.js (2026-12-17): الترجمة المرحلة 2 و3. قوالب الرسائل اللي فيها أسماء وأرقام وتواريخ (LIBEN.t)
// القالب العربي فيه {1} {2}، والإنجليزي نفس الأرقام بأي ترتيب. الجزء المتغير يترجم بـenT، وإذا فيه عربي ما له ترجمة ما ينطبق القالب
const EN_G={'أكثر من':'outnumber','ما يزيدون على':'do not outnumber','نموذجية':'model','خاصة':'custom','جددت':'Renewed','أصدرت':'Issued'};
const EN_MN=['January','February','March','April','May','June','July','August','September','October','November','December'];
EN_P.push([/^(\S+) (\d{4})$/,m=>{const i=DT_M.indexOf(m[1]);return i<0?'':EN_MN[i]+' '+m[2]}],[/^(\S+)$/,m=>{const i=DT_M.indexOf(m[1]);return i<0?'':EN_MN[i]}],[/^\d[\d.,]*%?(?: و\d[\d.,]*%?)+$/,m=>{const p=m[0].split(' و');return p.slice(0,-1).join(', ')+' and '+p[p.length-1]}]);
let EN_TP=null;const EN_TC=new Map();
function enTplInit(){EN_TP=[];const L=window.LIBEN&&LIBEN.t;if(!L)return;
 L.forEach(([a,e])=>{const parts=a.split(/\{(\d+)\}/);let re='^';const lits=[],ord=[];
  parts.forEach((s,i)=>{if(i%2===0){re+=s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');if(s.trim())lits.push(s.trim())}else{re+='(.+?)';ord.push(+s)}});
  if(!lits.length)return;
  re+='([:.؟?،,!]*)$';lits.sort((x,y)=>y.length-x.length);
  EN_TP.push({re:new RegExp(re),ord,e,anchor:lits[0],n:a.length})});
 EN_TP.sort((x,y)=>y.n-x.n)}
function enTpl(t){if(!t||t.length>700||!EN_AR.test(t))return '';if(EN_TP===null)enTplInit();if(!EN_TP.length)return '';
 if(EN_TC.has(t))return EN_TC.get(t);let r='';
 for(const p of EN_TP){if(!t.includes(p.anchor))continue;const m=t.match(p.re);if(!m)continue;
  const g={};let ok=true;
  p.ord.forEach((n,i)=>{if(!ok)return;const v=m[i+1],tv=v.trim();
   if(!tv){g[n]=v;return}
   if(!EN_AR.test(tv)){g[n]=v;return}
   const x=EN_G[tv]||enT(tv);if(x&&!EN_AR.test(x))g[n]=v.replace(tv,x);else ok=false});
  if(!ok)continue;
  const tail=(m[m.length-1]||'').replace(/؟/g,'?').replace(/،/g,',');
  r=p.e.replace(/\{(\d+)\}/g,(_,n)=>g[n]!=null?g[n]:'')+(tail&&!/[:.?,!]$/.test(p.e)?tail:'');break}
 if(EN_TC.size>4000)EN_TC.clear();EN_TC.set(t,r);return r}
const _enT30=enT;enT=function(t){const r=_enT30(t);if(r)return r;return enTpl(enC(t))};
// الاختبار الذاتي: مجموعة tp
const _q30st=selftest2;selftest2=function(o,T){_q30st(o,T);const r={};try{
 r.tpl=!!(window.LIBEN&&Array.isArray(LIBEN.t)&&LIBEN.t.length>500);
 r.basic=enT('أصدرت هوية مقيم لـراجيش كومار، تنتهي 2027/03/15')==='Issued a resident ID for Rajesh Kumar, expires 2027/03/15';
 r.order=enT('رخصة عمل وانغ لي: سارية حتى 2027/01/30')==="Wang Li's work permit: valid until 2027/01/30";
 r.multi=enT('رفعت ملف حماية الأجور لشهر نوفمبر 2026، والنسبة 92%')==='Uploaded the Wage Protection file for November 2026, and the rate is 92%';
 r.punct=enT('جددت إقامة تشانغ وي لين 2027/12/01.')==="Renewed Zhang Wei's iqama until 2027/12/01.";
 r.group=/outnumber the Saudis/.test(enT('المحاكي يطبق 800 ريال شهرياً لأن الوافدين (9) أكثر من السعوديين (5)، ورسم الرخصة 100 ريال للسنة بنسبة المدة'));
 r.noFalse=enT('كلام عربي عشوائي ما له أي ترجمة 3 شهر')===''&&enT('سددت ريال لشي ما نعرفه أبداً')==='';
 r.long=enT('ملف حماية الأجور يترفع على مُدد بس، والتسجيل والرفع مجاني')==='The Wage Protection file is uploaded on Mudad only, and registering and uploading are free';
 r.month=enT('نوفمبر 2026')==='November 2026'&&enT('مارس')==='March'&&enT('فاتورة نوفمبر: 4,250 ريال')==='November bill: 4,250 SAR';
 r.list=/limits 10, 20, 30 and 40% are training values/.test(enT('في المحاكي: النسبة = السعوديين بعقود موثقة ÷ (هم + الوافدين)، والحدود 10 و20 و30 و40% قيم تدريبية حسب نشاط المنشأة.'))&&enT('هوية 1000000205، ميلاد 1999-03-15')==='ID 1000000205, born 1999-03-15';
 r.cache=EN_TC.size>0;
 T('tp',()=>'قوالب: '+LIBEN.t.length+' · مثال: '+enT('سددت فاتورة التأمينات لشهر نوفمبر 2026 (4,250 ريال)'));
}catch(e){r.err=e.message}o.tp=r};

// q31.js (2026-12-17): تبديل اللغة الكامل. عربي كامل أو إنجليزي كامل، والعربي هو الافتراضي (طلب نضال)
// في الإنجليزي: النص العربي ينستبدل بترجمته (enT: القاموس والأنماط والقوالب) ويرجع لما يرجع العربي، والصفحة تصير ltr.
// المستندات (العقود والشهادات والخطابات) تبقى عربي. البيانات الباهتة تحت الخانات تبقى مثل ما هي.
const LN_DOCS='.certd,.cdoc,.aoa,.ltr';
const LN_SKIP='script,style,textarea,.fh,[data-ln-keep],[data-en-skip]:not(select):not(.lbres),'+LN_DOCS;
let EN_FULL=false;try{EN_FULL=location.hash!=='#selftest'&&localStorage.getItem('ln-lang')==='en'}catch(e){}
enActive=()=>false;
if(typeof BK_KEYS!=='undefined'&&!BK_KEYS.includes('ln-lang'))BK_KEYS.push('ln-lang');
// الوضع القديم (الإنجليزي تحت العربي) انتهى: ln-en يصير 0 عشان الحاسبات والخطابات والمساعد ما يضيفون إنجليزي تحت العربي
if(location.hash!=='#selftest'){try{localStorage.setItem('ln-en','0')}catch(e){}}
document.head.insertAdjacentHTML('beforeend',`<style id="q31css">
span.en[lang=en],p.en[lang=en],div.en[lang=en]{display:none!important}
html[data-ln=en] p.lbres-en{display:block!important;text-align:start;font-size:inherit;color:inherit}
html[data-ln=en] p.lbres[data-en-skip]{display:none!important}
html[dir=ltr] :is(.certd,.cdoc,.aoa,.ltr){direction:rtl;unicode-bidi:isolate}
html.ln-wait body{visibility:hidden}
html[data-ln=en] select{max-width:100%}html[data-ln=en] .tbar>label{min-width:0;max-width:100%}html[data-ln=en] .tbar label select{min-width:0}
#lnLang{font-family:system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif}
</style>`);
// ---- عكس الاتجاه في CSS (يسار ↔ يمين) بدون ما تتغير الأولوية: القاعدة تنقسم، والجزء الفيزيائي يصير لكل اتجاه قاعدته
const LN_SW={'left':'right','right':'left','margin-left':'margin-right','margin-right':'margin-left','padding-left':'padding-right','padding-right':'padding-left',
 'border-left-width':'border-right-width','border-right-width':'border-left-width','border-left-style':'border-right-style','border-right-style':'border-left-style',
 'border-left-color':'border-right-color','border-right-color':'border-left-color','border-top-left-radius':'border-top-right-radius','border-top-right-radius':'border-top-left-radius',
 'border-bottom-left-radius':'border-bottom-right-radius','border-bottom-right-radius':'border-bottom-left-radius'};
const lnNeg=x=>{x=x.trim();if(/^-?0(\.0+)?[a-z%]*$/i.test(x))return x;if(/^-[\d.]/.test(x))return x.slice(1);if(/^[\d.]/.test(x))return '-'+x;return 'calc(-1 * '+x+')'};
const lnSplitTop=(s,ch)=>{const out=[];let d=0,b='';for(const c of s){if(c==='(')d++;else if(c===')')d--;if(c===ch&&d===0){out.push(b);b=''}else b+=c}out.push(b);return out};
function lnMir(p,v){
 if(LN_SW[p])return [LN_SW[p],v];
 if(p==='text-align'||p==='float'||p==='clear'){if(v==='left')return [p,'right'];if(v==='right')return [p,'left'];return null}
 if(p==='transform'){if(!/translate(X|3d)?\(/.test(v))return null;const w=v.replace(/translateX\(([^()]*(?:\([^()]*\))?[^()]*)\)/g,(m,a)=>'translateX('+lnNeg(a)+')').replace(/translate(3d)?\(([^,()]+),/g,(m,d,a)=>'translate'+(d||'')+'('+lnNeg(a)+',');return w===v?null:[p,w]}
 if(p==='box-shadow'){if(v==='none')return null;let ch=false;const w=lnSplitTop(v,',').map(sh=>{const t=lnSplitTop(sh.trim(),' ');const i=t.findIndex(x=>/^-?[\d.]+[a-z%]*$/i.test(x));if(i<0)return sh.trim();const n=lnNeg(t[i]);if(n!==t[i]){ch=true;t[i]=n}return t.join(' ')}).join(', ');return ch?[p,w]:null}
 if(p==='background-position-x'){if(!/\b(left|right)\b/.test(v))return null;return [p,v.replace(/\b(left|right)\b/g,m=>m==='left'?'right':'left')]}
 return null}
function lnSel(sel,ltr){const W=ltr?':where([dir="ltr"])':':where(:not([dir="ltr"]))';
 return lnSplitTop(sel,',').map(x=>{x=x.trim();if(/^html(?![\w-])/.test(x))return 'html'+W+x.slice(4);if(/^:root(?![\w-])/.test(x))return ':root'+W+x.slice(5);return ':where(html'+(ltr?'[dir="ltr"]':':not([dir="ltr"])')+') '+x}).join(', ')}
const LN_DONE=new WeakSet();let LN_MIRN=0;
function lnRules(L){for(let i=0;i<L.cssRules.length;i++){const r=L.cssRules[i];
  if(r.type===1&&r.style&&r.selectorText){const st=r.style,ph=[],mi=[];
   for(let k=0;k<st.length;k++){const p=st[k];if(p.startsWith('--'))continue;const v=st.getPropertyValue(p),pr=st.getPropertyPriority(p),m=lnMir(p,v);if(m){ph.push([p,v,pr]);mi.push([m[0],m[1],pr])}}
   // left/right بنفس القيمة ما تحتاج عكس
   const val=Object.fromEntries(ph.map(x=>[x[0],x[1]+'|'+x[2]]));
   const keep=ph.map((x,j)=>j).filter(j=>{const p=ph[j][0];return !(LN_SW[p]&&val[LN_SW[p]]===val[p])});
   if(!keep.length)continue;
   const P=keep.map(j=>ph[j]),Q=keep.map(j=>mi[j]);P.forEach(x=>st.removeProperty(x[0]));
   const tx=A=>A.map(x=>x[0]+':'+x[1]+(x[2]?' !important':'')).join(';');
   try{L.insertRule(lnSel(r.selectorText,false)+'{'+tx(P)+'}',i+1);L.insertRule(lnSel(r.selectorText,true)+'{'+tx(Q)+'}',i+2);i+=2;LN_MIRN++}catch(e){P.forEach(x=>st.setProperty(x[0],x[1],x[2]))}}
  else if(r.cssRules&&r.type!==7)lnRules(r)}}
function lnMirror(){[...document.styleSheets].forEach(s=>{if(LN_DONE.has(s))return;try{s.cssRules;LN_DONE.add(s);lnRules(s)}catch(e){LN_DONE.add(s)}});return LN_MIRN}
// ---- استبدال النصوص وإرجاعها
const LN_OR=new WeakMap(),LN_OA=new WeakMap();let LN_TITLE=null;
const lnFix=e=>e.replace(/←/g,'→');
function lnTxt(n){const raw=n.data;if(!EN_AR.test(raw)&&!/[←،؛؟‹]/.test(raw))return;const p=n.parentElement;if(!p||p.closest(LN_SKIP))return;
 const t=enC(raw);if(!t)return;let e;
 if(EN_AR.test(t)){e=enT(t);if(!e)return;e=lnFix(e)}else{e=t.replace(/،/g,',').replace(/؛/g,';').replace(/؟/g,'?');if(e==='‹')e='›';e=lnFix(e)}
 if(!e||e===t)return;
 if(p.tagName==='OPTION'){const o=LN_OA.get(p)||{};if(o.text==null){o.text=p.textContent;if(!p.hasAttribute('value')){p.setAttribute('value',p.textContent);o.addVal=1}}LN_OA.set(p,o)}
 LN_OR.set(n,raw);n.data=raw.match(/^\s*/)[0]+e+raw.match(/\s*$/)[0]}
function lnEl(el){if(el.closest(LN_SKIP))return;const o=LN_OA.get(el)||{};let ch=false;
 ['placeholder','title','aria-label'].forEach(a=>{const v=el.getAttribute(a);if(!v||!EN_AR.test(v))return;const e=enT(enC(v));if(!e)return;if(!o['@'+a])o['@'+a]=v;el.setAttribute(a,lnFix(e));ch=true});
 const s=el.getAttribute('style');if(s&&!o.style&&/(^|[;\s])(left|right|margin-left|margin-right|padding-left|padding-right|text-align|float)\s*:|translate/.test(s)){
  const st=el.style,set=[];for(let k=0;k<st.length;k++){const p=st[k],m=lnMir(p,st.getPropertyValue(p));if(m)set.push([p,m[0],m[1],st.getPropertyPriority(p)])}
  if(set.length){o.style=s;const vals=set.map(x=>x);vals.forEach(x=>st.removeProperty(x[0]));vals.forEach(x=>st.setProperty(x[1],x[2],x[3]));ch=true}}
 if(ch)LN_OA.set(el,o)}
function lnRoot(r){if(!r||!EN_FULL||!window.LIBEN)return;if(r.nodeType===3){lnTxt(r);return}if(r.nodeType!==1&&r.nodeType!==9&&r.nodeType!==11)return;
 if(r.nodeType===1&&r.closest&&r.closest(LN_SKIP))return;
 const tw=document.createTreeWalker(r,NodeFilter.SHOW_TEXT),L=[];let n;while(n=tw.nextNode())L.push(n);L.forEach(lnTxt);
 const E=r.querySelectorAll?[...r.querySelectorAll('[placeholder],[title],[aria-label],[style]')]:[];if(r.nodeType===1&&r.matches('[placeholder],[title],[aria-label],[style]'))E.push(r);E.forEach(lnEl);
 if(LN_TITLE==null&&EN_AR.test(document.title)){const e=enT(enC(document.title));if(e){LN_TITLE=document.title;document.title=lnFix(e)}}}
function lnRestore(r){r=r||document.body;const tw=document.createTreeWalker(r,NodeFilter.SHOW_TEXT);let n;while(n=tw.nextNode()){if(LN_OR.has(n)){n.data=LN_OR.get(n);LN_OR.delete(n)}}
 const E=r.querySelectorAll?[...r.querySelectorAll('*')]:[];if(r.nodeType===1)E.push(r);
 E.forEach(el=>{const o=LN_OA.get(el);if(!o)return;Object.keys(o).forEach(k=>{if(k[0]==='@')el.setAttribute(k.slice(1),o[k])});if(o.style!=null)el.setAttribute('style',o.style);if(o.text!=null)el.textContent=o.text;LN_OA.delete(el)});
 if(LN_TITLE!=null&&r===document.body){document.title=LN_TITLE;LN_TITLE=null}}
// ---- الاتجاه والزر
function lnDir(){const h=document.documentElement;if(EN_FULL){lnMirror();h.dir='ltr';h.lang='en';h.dataset.ln='en'}else{h.dir='rtl';h.lang='ar';delete h.dataset.ln}}
function lnBtn(){if(location.hash==='#selftest')return;let b=document.getElementById('lnLang');
 if(!b){document.body.insertAdjacentHTML('beforeend','<button type="button" id="lnLang" class="en-fab" data-a="lnLang" data-ln-keep="1"></button>');b=document.getElementById('lnLang')}
 const t=EN_FULL?'العربية':'English';if(b.textContent!==t){b.textContent=t;b.lang=EN_FULL?'ar':'en';b.title=EN_FULL?'Switch to Arabic':'التبديل للإنجليزي';b.setAttribute('aria-label',b.title)}}
function lnSet(on){if(on===EN_FULL)return;EN_FULL=on;if(!on)lnRestore(document.body);lnDir();if(on){if(window.LIBEN)lnRoot(document.body);else enLoad()}lnBtn()}
A.lnLang=()=>{const on=!EN_FULL;try{localStorage.setItem('ln-lang',on?'en':'ar')}catch(e){}lnSet(on)};
A.enTog=A.lnLang;
addEventListener('storage',ev=>{if(ev.key==='ln-lang'){lnSet(ev.newValue==='en');try{render()}catch(e){}}});
// بعد تحميل القاموس، وبعد أي عرض
const _enAll31=enAll;enAll=function(){_enAll31();if(EN_FULL){lnMirror();lnRoot(document.body)}document.documentElement.classList.remove('ln-wait')};
const _r31=render;render=function(){const r=_r31.apply(this,arguments);lnBtn();if(EN_FULL){if(window.LIBEN){lnMirror();lnRoot(document.body)}else enLoad()}return r};
// نتيجة الحاسبة: في الإنجليزي سطرها الإنجليزي يطلع بدل العربي
const _q31C=aiCalc;aiCalc=function(){const h=_q31C();if(!EN_FULL||h.includes('lbres-en'))return h;const R=AIR[AIC];if(!R||AIC==='eos')return h;try{return enRes(h,enCalcLine(AIC,R))}catch(e){return h}};
// أي شي ينضاف أو يتغير في الصفحة يترجم وهو إنجليزي
const LN_Q=new Set();let LN_P=false;
new MutationObserver(ms=>{if(!EN_FULL)return;ms.forEach(m=>{if(m.type==='characterData')LN_Q.add(m.target);else m.addedNodes.forEach(a=>LN_Q.add(a))});
 if(!LN_P){LN_P=true;queueMicrotask(()=>{LN_P=false;const L=[...LN_Q];LN_Q.clear();lnMirror();if(window.LIBEN)L.forEach(x=>{if(x.isConnected)lnRoot(x)})})}}).observe(document.documentElement,{childList:true,subtree:true,characterData:true});
if(EN_FULL){document.documentElement.classList.add('ln-wait');setTimeout(()=>document.documentElement.classList.remove('ln-wait'),2500);lnDir();enLoad()}
// المساعد (الطريقة الثانية): في الإنجليزي يطلب الجواب بالإنجليزي بس، وله ذاكرة منفصلة
if(typeof ai2Prompt==='function'){const _ai2P=ai2Prompt;ai2Prompt=function(q,ctx,en){if(!EN_FULL)return _ai2P(q,ctx,en);return _ai2P(q,ctx,false).replace('\n\nسؤال المستخدم:','\n7. Write the whole answer in English only, because the user is using the English interface. Keep the article numbers, and give platform and service names in English.\n\nسؤال المستخدم:')}}
if(A.ai2Ask){const _ai2A=A.ai2Ask;A.ai2Ask=function(){if(!EN_FULL)return _ai2A.apply(this,arguments);let o=null;try{o=localStorage.getItem('ln-en');localStorage.setItem('ln-en','1')}catch(e){}try{return _ai2A.apply(this,arguments)}finally{try{localStorage.setItem('ln-en',o==null?'0':o)}catch(e){}}}}
// ---- الاختبار الذاتي: مجموعة fl
const _q31st=selftest2;selftest2=function(o,T){_q31st(o,T);const r={},was=EN_FULL;let el;try{
 r.def=!EN_FULL&&document.documentElement.dir!=='ltr';
 el=document.createElement('div');el.innerHTML='<p>بدء الخدمة</p><p> مُدد ← تسجيل منشأة جديدة. يحتاج ملف قوى وحساب التأمينات مفعّل </p><select><option>1 - يناير</option></select><input placeholder="رقم الهوية" title="بدء الخدمة"><div class="certd"><p>بدء الخدمة</p></div><span class="fh">حسب عقده في قوى</span><u style="right:calc(30% - 4px)"></u><p>رفعت ملف حماية الأجور لشهر نوفمبر 2026، والنسبة 92%</p><b>، </b><nav><a>الخدمات</a> ‹ <span>بدء الخدمة</span></nav>';
 document.body.appendChild(el);EN_FULL=true;lnRoot(el);const P=el.querySelectorAll('p');
 r.text=P[0].textContent==='Start the service';
 r.arrow=/^ Mudad → Register a new establishment\. /.test(P[1].textContent)&&!P[1].textContent.includes('←');
 r.opt=el.querySelector('option').textContent==='1 - January'&&el.querySelector('select').value==='1 - يناير';
 r.attr=el.querySelector('input').placeholder==='ID number'&&el.querySelector('input').title==='Start the service';
 r.doc=el.querySelector('.certd p').textContent==='بدء الخدمة';
 r.hint=el.querySelector('.fh').textContent==='حسب عقده في قوى';
 r.inline=el.querySelector('u').style.left.startsWith('calc')&&!el.querySelector('u').style.right;
 r.tpl=P[3].textContent==='Uploaded the Wage Protection file for November 2026, and the rate is 92%';
 r.punct=el.querySelector('b').textContent===', '&&el.querySelector('nav').textContent==='Services › Start the service';
 EN_FULL=was;lnRestore(el);
 r.restore=P[0].textContent==='بدء الخدمة'&&P[1].textContent.includes('←')&&el.querySelector('option').textContent==='1 - يناير'&&el.querySelector('input').placeholder==='رقم الهوية'&&el.querySelector('input').title==='بدء الخدمة'&&el.querySelector('u').style.right.startsWith('calc')&&el.querySelector('b').textContent==='، ';
 r.sel=lnSel('.a .b, html.x .c, :is(.d,.e) f',true)===':where(html[dir="ltr"]) .a .b, html:where([dir="ltr"]).x .c, :where(html[dir="ltr"]) :is(.d,.e) f';
 r.mir=lnMir('left','18px')[0]==='right'&&lnMir('transform','translateX(-104%)')[1]==='translateX(104%)'&&lnMir('transform','translateX(-50%)')[1]==='translateX(50%)'&&lnMir('text-align','left')[1]==='right'&&/ 3px /.test(lnMir('box-shadow','rgb(1, 2, 3) -3px 0px 0px 0px inset')[1])&&lnMir('color','red')===null&&lnMir('text-align','center')===null;
 r.css=lnMirror()>=5&&[...document.styleSheets].some(s=>{try{return [...s.cssRules].some(x=>x.selectorText&&x.selectorText.includes('[dir="ltr"]'))}catch(e){return false}});
 r.rtlKeep=getComputedStyle(document.documentElement).direction==='rtl';
 r.bk=BK_KEYS.includes('ln-lang');
 r.ai2=typeof ai2Prompt!=='function'||(()=>{EN_FULL=true;const p=ai2Prompt('س؟','ق',true);EN_FULL=was;return p.includes('English only')&&!p.includes('كلمة English')})();
 r.calc=(()=>{const h=enRes('<p class="lbres">المجموع: 100 ريال</p>','Total: 100 SAR');return h.includes('lbres-en')&&h.includes('data-en-skip')})();
 T('fl',()=>'تبديل اللغة: '+(EN_FULL?'en':'ar')+' · قواعد معكوسة '+LN_MIRN+' · '+lnSel('.trb',true));
}catch(e){r.err=e.message}finally{EN_FULL=was;if(el)el.remove()}o.fl=r};

// q32.js (2026-12-18): الطريقة الثانية في المساعد تختفي لما ما تشتغل (طلب نضال)
// تشتغل داخل Claude بس (قدرة sample). برا Claude، مثل نسخة GitHub، أو إذا القدرة ما انسمحت، ما تطلع البطاقة أبداً.
const ai2Can=()=>!!(window.claude&&typeof window.claude.use==='function')&&AI2.avail!=='no';
const _q32C=ai2Card;ai2Card=function(){if(typeof ST!=='undefined'&&ST&&!window.__q32t)return _q32C();return ai2Can()?_q32C():'<div id="ai2" hidden></div>'};
const _q32st=selftest2;selftest2=function(o,T){_q32st(o,T);const r={},had=Object.prototype.hasOwnProperty.call(window,'claude'),oc=window.claude,oa=AI2.avail;try{
 window.__q32t=1;
 if(had)delete window.claude;AI2.avail='?';
 const h0=ai2Card();r.outHidden=h0.includes('id="ai2"')&&h0.includes('hidden')&&!h0.includes('الطريقة الثانية');
 r.findClean=!aiFind().includes('الطريقة الثانية');
 window.claude={use:()=>new Promise(()=>{})};AI2.avail='yes';
 r.inShown=ai2Card().includes('الطريقة الثانية');
 AI2.avail='no';r.noHidden=!ai2Card().includes('الطريقة الثانية');
 T('a2h',()=>'المساعد: الطريقة الثانية برا Claude مخفية · '+ai2Card().length+' حرف');
}catch(e){r.err=e.message}finally{delete window.__q32t;if(had)window.claude=oc;else delete window.claude;AI2.avail=oa}o.a2h=r};

// q33.js (2026-12-19): زر «نسخ» جنب البيانات الباهتة تحت الخانات (طلب نضال): يحط القيمة في الخانة بدل ما تكتبها، وينسخها للحافظة إذا أمكن
document.head.insertAdjacentHTML('beforeend','<style id="q33css">.fh .hncp{font:inherit;font-size:11px;padding:0 7px;margin-inline-start:6px;border:1px solid #c9bde0;border-radius:10px;background:#fff;color:#6b3fb6;cursor:pointer;line-height:17px;vertical-align:baseline}.fh .hncp:hover{background:#f3eefb}.fh.ok .hncp{display:none}</style>');
const hnCpB=(k,v)=>`<button type="button" class="hncp" data-a="hnCp" data-x="${esc(JSON.stringify([k,String(v)]))}" title="${EN_FULL?'Put it in the field':'حطها في الخانة'}">${EN_FULL?'Copy':'نسخ'}</button>`;
const _q33h=hnHtml;hnHtml=function(f,d,h){let r=_q33h.apply(this,arguments);if(!f||!h)return r;
 if(h.l){h.l.forEach(([v])=>{const sv=f.t==='date'?hnDT(v):v,tag=esc(sv)+'</bdi>';const i=r.indexOf(tag);if(i>=0)r=r.slice(0,i+tag.length)+hnCpB(f.k,v)+r.slice(i+tag.length)});return r}
 if(h.v==null||h.v===''||r.includes('class="fh ok'))return r;return r.replace(/<\/small>$/,hnCpB(f.k,h.v)+'</small>')};
A.hnCp=x=>{let k,v;try{[k,v]=JSON.parse(x)}catch(e){return}if(!W||!W.data||!k)return;W.data[k]=v;
 try{navigator.clipboard&&navigator.clipboard.writeText(v).catch(()=>{})}catch(e){}
 setTimeout(()=>{const el=document.querySelector('[data-k="'+k+'"]');if(el&&el.focus&&el.tagName!=='SELECT')try{el.focus()}catch(e){}},0)};
// قبل «ابحث عن موظف»: إذا رقم الهوية مكتوب، تطلع بيانات العنوان والجوال والبريد والتخصص على طول (2026-12-19)
const _q33r=hnRaw;hnRaw=function(f,d,lab){const r=_q33r.apply(this,arguments);if((r!=null&&r!=='')||!d||!f||hnCur(d))return r;
 if(!['addr','mob','memail','major'].includes(f.k))return r;const id=String(d.idn||d.iq||'').trim();if(!/^\d{10}$/.test(id))return r;
 const ex=S.emps.find(x=>x.id===id),p=ex||hnPerson(id);if(!p)return r;const x=hnE(ex||{id,name:p.name,prof:''});if(!x)return r;
 if(f.k==='addr')return /للموظف/.test(lab)?x.addr:r;if(f.k==='mob')return x.mob;if(f.k==='memail')return x.mail;return x.major||r};
const _q33st=selftest2;selftest2=function(o,T){_q33st(o,T);const r={};try{
 const f={k:'iban',t:'text',l:'الآيبان'},d={};const h=hnHtml(f,d,{v:'SA0380000000608010167519'});
 r.btn=h.includes('data-a="hnCp"')&&h.includes('SA0380000000608010167519');
 const l=hnHtml({k:'idn',t:'text'},{},{l:[['1000000205','فهد'],['1000000206','لمى']]});r.list=(l.match(/data-a="hnCp"/g)||[]).length===2;
 const dt=hnHtml({k:'dob',t:'date'},{},{v:'1990-04-18'});r.date=dt.includes('[&quot;dob&quot;,&quot;1990-04-18&quot;]');
 const pre=hnRaw({k:'mob',t:'text'},{idn:'1000000205'},'رقم الجوال');r.pre=/^05\d{8}$/.test(String(pre||''))&&hnRaw({k:'major',t:'text'},{idn:'1000000205'},'التخصص')!=null&&hnRaw({k:'mob',t:'text'},{idn:'12'},'الجوال')==null;
 const sw=W;W={data:{}};A.hnCp(JSON.stringify(['iban','SA03']));r.fill=W.data.iban==='SA03';W=sw;
 T('hncp',()=>'زر نسخ البيانات المساعدة: '+h.length+' حرف في المثال');
}catch(e){r.err=e.message}o.hncp=r};

// q34.js (2026-12-19): لوحة مؤشرات تفاعلية أعلى «مراجعة المنشأة» (طلب نضال). تضيف فوق الموجود بدون ما تحذف أو تغيّر أي بند أو إجراء
document.head.insertAdjacentHTML('beforeend',`<style id="q34css">
.dbx{display:grid;gap:12px;margin:12px 0 16px}
.dbx .dbr{display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(220px,1fr))}
.dbx .dbc{background:#fff;border:1px solid var(--line,#e6e1ee);border-radius:14px;padding:12px 14px;box-shadow:0 1px 2px rgba(44,32,69,.05)}
.dbx h3{margin:0 0 8px;font-size:15px}
.dbsc{display:flex;align-items:center;gap:14px}
.dbring{position:relative;width:96px;height:96px;flex:none}.dbring svg{width:96px;height:96px;transform:rotate(-90deg)}
.dbring circle{fill:none;stroke-width:10}.dbring .bg{stroke:#eee9f5}.dbring .fg{stroke-linecap:round;transition:stroke-dashoffset 1s ease}
.dbring b{position:absolute;inset:0;display:grid;place-items:center;font-size:24px}.dbring b small{display:block;font-size:10px;color:#777;font-weight:400;margin-top:-26px}
.dbsc .dbw{font-weight:700;font-size:16px}.dbsc p{margin:4px 0 0;font-size:12px;color:#666}
.dbt{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:10px}
.dbt button{border:0;border-radius:12px;padding:10px 12px;text-align:start;cursor:pointer;color:#fff;font:inherit;transition:transform .15s,box-shadow .15s}
.dbt button:hover{transform:translateY(-2px);box-shadow:0 4px 12px rgba(0,0,0,.15)}
.dbt button b{display:block;font-size:26px;line-height:1.1}.dbt button small{font-size:12px;opacity:.95}
.dbt .dta{background:linear-gradient(135deg,#d64545,#b8323c)}.dbt .dtb{background:linear-gradient(135deg,#e8952a,#d0761b)}.dbt .dtc{background:linear-gradient(135deg,#3b7fd0,#2c62a8)}.dbt .dtd{background:linear-gradient(135deg,#6b3fb6,#53308f)}
.dbm{display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:10px}
.dbm>div{text-align:center}.dbm .dbring{width:78px;height:78px;margin:0 auto}.dbm .dbring svg{width:78px;height:78px}.dbm .dbring b{font-size:17px}
.dbm small{display:block;font-size:12px;color:#555;margin-top:4px}
.dbbar{display:grid;gap:7px}.dbbar a{display:grid;grid-template-columns:90px 1fr 28px;align-items:center;gap:8px;text-decoration:none;color:inherit;font-size:13px}
.dbbar i{display:block;height:10px;border-radius:6px;background:#eee9f5;overflow:hidden}.dbbar i u{display:block;height:100%;border-radius:6px;transition:width .9s ease}
.dbchips{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px}.dbchips button{border:1px solid #d9cfea;background:#fff;border-radius:14px;padding:2px 10px;font:inherit;font-size:12px;cursor:pointer}.dbchips button[aria-pressed=true]{background:#6b3fb6;color:#fff;border-color:#6b3fb6}
.dbup{list-style:none;margin:0;padding:0;display:grid;gap:6px;max-height:260px;overflow:auto}
.dbup li{display:grid;grid-template-columns:auto 1fr auto;gap:8px;align-items:center;font-size:13px;border-bottom:1px dashed #eee;padding-bottom:5px}
.dbup .dl{border-radius:10px;padding:1px 8px;font-size:12px;color:#fff;white-space:nowrap}
.dbup a{font-size:12px}@media(max-width:520px){.dbup li{grid-template-columns:1fr auto}.dbup .dl{grid-column:1/-1;justify-self:start}}
.dbp{font-size:11px;color:#777;margin:6px 0 0}
</style>`);
let DB_WIN=60,DB_ANIM='';
const dbCol=p=>p>=80?'#2e9e5b':p>=60?'#e8952a':'#d64545';
const dbRing=(p,lab,big,col)=>{const r=big?40:32,c=2*Math.PI*r,v=Math.max(0,Math.min(100,Math.round(p||0)));return `<div class="dbring"><svg viewBox="0 0 ${2*r+12} ${2*r+12}"><circle class="bg" cx="${r+6}" cy="${r+6}" r="${r}"/><circle class="fg" cx="${r+6}" cy="${r+6}" r="${r}" stroke="${col||dbCol(v)}" stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${c.toFixed(1)}" data-off="${(c*(1-v/100)).toFixed(1)}"/></svg><b><span><span data-cnt="${v}">${v}</span>${lab||''}</span></b></div>`};
function dbUpcoming(){const U=[],day=S.day,add=(t,who,d,r)=>{if(typeof d==='number')U.push({t,who,left:d-day,r})},go=f=>{try{f()}catch(e){}};
 go(()=>active().forEach(e=>{if(!e.saudi){add('الإقامة',e.name,e.iq,'#m/home');add('رخصة العمل',e.name,e.wp,'#svc/permits');if(e.pp)add('الجواز',e.name,e.pp.exp,'#m/home')}}));
 go(()=>{if(S.cc)add('اشتراك الغرفة','',S.cc.exp,'#c/home')});
 go(()=>((S.bl&&S.bl.lic)||[]).forEach(l=>{if(l.st!=='ملغاة')add('رخصة بلدي',l.name,l.exp,'#b/home')}));
 go(()=>((S.bl&&S.bl.hc)||[]).forEach(h=>add('الشهادة الصحية',(S.emps.find(e=>e.id===h.eid)||{}).name||'',h.exp,'#b/home')));
 go(()=>(S.users||[]).forEach(u=>{if(u.st!=='موقوف')add('اشتراك قوى',u.name,u.exp,'#payusers')}));
 go(()=>{if(typeof S.mqSub==='number')add('اشتراك مقيم','',S.mqSub,'#m/home')});
 return U.sort((a,b)=>a.left-b.left)}
function dbHtml(I){const n=l=>I.filter(x=>x.lv===l).length,a=n('a'),b=n('b'),c=n('c');
 const U=dbUpcoming(),soon=U.filter(u=>u.left>=0&&u.left<=30).length;
 const A=active(),pct=(x,y)=>y?x*100/y:100,ns=A.filter(e=>!e.saudi);let rings=[];
 try{rings.push([pct(A.filter(e=>(e.c||{}).st==='موثق').length,A.length),'العقود الموثقة'])}catch(e){}
 try{if(ns.length)rings.push([pct(ns.filter(e=>{const w=wpS(e);return w.k!=='exp'&&w.k!=='late'}).length,ns.length),'رخص العمل السارية'])}catch(e){}
 try{rings.push([pct(A.filter(e=>e.gosi).length,A.length),'المسجلين في التأمينات'])}catch(e){}
 try{const w=typeof lnWps==='function'?lnWps(S):null;if(w!=null)rings.push([w,'حماية الأجور'])}catch(e){}
 const base=rings.length?rings.reduce((t,r)=>t+r[0],0)/rings.length:100,score=Math.max(0,Math.min(100,Math.round(base-a*2-b)));
 try{if(A.length){const m=M();rings.push([m.ratio,'التوطين','#6b3fb6'])}}catch(e){}
 const word=score>=85?'ممتاز':score>=70?'جيد':score>=50?'يحتاج متابعة':'حرج';
 const P={};I.forEach(x=>{const k=rvPl(x.r);P[k]=(P[k]||0)+1});const PC={qiwa:'#6b3fb6',mq:'#c0392b',gs:'#2f5fb3',md:'#1f8f86',cc:'#7a6a1e',bl:'#8e2d3a',bz:'#a3366f',sn:'#4f7d2f'},mx=Math.max(1,...Object.values(P));
 const bars=Object.keys(P).sort((x,y)=>P[y]-P[x]).map(k=>{const f=I.find(x=>rvPl(x.r)===k);return `<a href="${rvHref(f.r)}"><span>${RV_PL[k]||k}</span><i><u style="width:0" data-w="${Math.round(P[k]*100/mx)}%" data-c="${PC[k]||'#6b3fb6'}"></u></i><b data-cnt="${P[k]}">${P[k]}</b></a>`}).join('');
 const W=U.filter(u=>u.left<=DB_WIN),lc=l=>l<0?'#d64545':l<=30?'#e8952a':l<=60?'#d9b21f':'#2e9e5b';
 const ups=W.length?W.map(u=>`<li><span class="dl" style="background:${lc(u.left)}">${u.left<0?'منتهي من '+(-u.left)+' يوم':'باقي '+u.left+' يوم'}</span><span><b>${esc(u.t)}</b>${u.who?' · '+esc(u.who):''}</span><a href="${rvHref(u.r)}">افتح</a></li>`).join(''):'<li>ما فيه شي ينتهي خلال هالفترة.</li>';
 return `<section class="dbx" aria-label="لوحة المؤشرات">
 <div class="dbr"><div class="dbc"><h3>صحة الامتثال</h3><div class="dbsc">${dbRing(score,'',1)}<div><div class="dbw" style="color:${dbCol(score)}">${word}</div><p>${a+b+c} بند مفتوح</p><p class="dbp">المؤشر تدريبي: متوسط المؤشرات الحيوية، ناقص 2 لكل بند عاجل و1 لكل بند قريب (في المحاكي).</p></div></div></div>
 <div class="dbc"><h3>البنود المفتوحة</h3><div class="dbt"><button class="dta" data-a="dbGo" data-x="a"><b data-cnt="${a}">${a}</b><small>عاجل</small></button><button class="dtb" data-a="dbGo" data-x="b"><b data-cnt="${b}">${b}</b><small>قريب</small></button><button class="dtc" data-a="dbGo" data-x="c"><b data-cnt="${c}">${c}</b><small>للمتابعة</small></button><button class="dtd" data-a="dbGo" data-x="up"><b data-cnt="${soon}">${soon}</b><small>ينتهي خلال 30 يوم</small></button></div></div></div>
 ${rings.length?`<div class="dbc"><h3>المؤشرات الحيوية</h3><div class="dbm">${rings.map(([p,l,col])=>`<div>${dbRing(p,'%',0,col)}<small>${l}</small></div>`).join('')}</div></div>`:''}
 <div class="dbr">${bars?`<div class="dbc"><h3>البنود حسب المنصة</h3><div class="dbbar">${bars}</div></div>`:''}
 <div class="dbc" id="dbup"><h3>التواريخ الجاية</h3><div class="dbchips">${[30,60,90].map(w=>`<button data-a="dbWin" data-x="${w}" aria-pressed="${DB_WIN===w}">خلال ${w} يوم</button>`).join('')}</div><ul class="dbup">${ups}</ul></div></div>
 </section>`}
A.dbGo=x=>{setTimeout(()=>{const el=x==='up'?document.getElementById('dbup'):document.getElementById('rvg-'+x);if(el)el.scrollIntoView({behavior:'smooth',block:'start'})},60)};
A.dbWin=x=>{DB_WIN=+x||60};
const _q34v=vRV;vRV=function(){let h=_q34v.apply(this,arguments);let I=[];try{I=rvItems()}catch(e){}
 ['a','b','c'].forEach(l=>{h=h.replace(`<div class="card"><h3 class="rvh rv${l}">`,`<div class="card" id="rvg-${l}"><h3 class="rvh rv${l}">`)});
 let d='';try{d=dbHtml(I)}catch(e){d=''}
 const i=h.indexOf('<div class="rvk">');return i<0?h:h.slice(0,i)+d+h.slice(i)};
function dbAnim(){const fresh=DB_ANIM!==location.hash;DB_ANIM=location.hash;
 requestAnimationFrame(()=>{document.querySelectorAll('.dbring .fg').forEach(c=>c.style.strokeDashoffset=c.dataset.off);
  document.querySelectorAll('.dbbar u').forEach(u=>{u.style.background=u.dataset.c;u.style.width=u.dataset.w});
  if(!fresh)return;document.querySelectorAll('.dbx [data-cnt]').forEach(el=>{const t=+el.dataset.cnt;if(!(t>0))return;const t0=performance.now();const st=n=>{const k=Math.min(1,(n-t0)/700);el.textContent=Math.round(t*k*(2-k));if(k<1)requestAnimationFrame(st)};requestAnimationFrame(st)})})}
const _q34r=render;render=function(){const r=_q34r.apply(this,arguments);if(/^#rv(\/|$)/.test(location.hash))try{dbAnim()}catch(e){}else DB_ANIM='';return r};
const _q34st=selftest2;selftest2=function(o,T){_q34st(o,T);const r={};try{
 const h=vRV();r.dash=h.includes('class="dbx"')&&h.includes('صحة الامتثال');
 r.keep=h.includes('class="rvk"')&&h.includes('مراجعة المنشأة')&&(h.match(/class="rvl"/g)||[]).length>=1;
 r.ids=h.includes('id="rvg-a"')||!h.includes('class="rvh rva"');
 r.up=Array.isArray(dbUpcoming())&&dbUpcoming().length>0;
 const w=DB_WIN;A.dbWin('30');r.win=DB_WIN===30;DB_WIN=w;
 r.ring=dbRing(75,'%').includes('data-off');
 T('db',()=>vRV());
}catch(e){r.err=e.message}o.db=r};

// q35.js (2026-12-19): ترتيب «مراجعة المنشأة» بطريقة احترافية (طلب نضال): اللوحة فوق، وكل قسم ينطوي وينفتح ويتذكر حالته،
// والبنود في قائمة وحدة بفلتر حسب المستوى والمنصة. ما انحذف ولا تغيّر أي بند أو إجراء: نفس البنود ونفس روابط «افتح» ونفس الأقسام.
document.head.insertAdjacentHTML('beforeend',`<style id="q35css">
.rvbar{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:2px 0 10px}.rvbar .b{font-size:13px}
details.rvs{background:#fff;border:1px solid var(--line,#e6e1ee);border-radius:14px;margin:12px 0;box-shadow:0 1px 2px rgba(44,32,69,.05)}
details.rvs>summary{list-style:none;cursor:pointer;display:flex;align-items:center;gap:8px;padding:12px 14px;font-weight:700;font-size:15px;user-select:none;border-radius:14px}
details.rvs>summary:hover{background:#faf8fd}details.rvs>summary::-webkit-details-marker{display:none}
details.rvs>summary::after{content:"";margin-inline-start:auto;width:8px;height:8px;border-inline-end:2px solid #8a7fa0;border-bottom:2px solid #8a7fa0;transform:rotate(45deg);transition:transform .2s;flex:none}
details.rvs[open]>summary::after{transform:rotate(-135deg)}
html:not([dir=ltr]) details.rvs>summary::after{transform:rotate(-45deg)}html:not([dir=ltr]) details.rvs[open]>summary::after{transform:rotate(135deg)}
details.rvs>summary .cnt{background:#f1ecf9;color:#6b3fb6;border-radius:10px;padding:0 8px;font-size:12px;font-weight:600}
details.rvs>summary small{font-weight:400;color:#777;font-size:12px}
.rvsb{padding:0 14px 14px}.rvsb>.card{border:0;box-shadow:none;margin:0;padding:0;background:none}.rvsb>.card>h3:first-child{display:none}
.dbr2{display:grid;gap:0 12px;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));align-items:start}
.rvf{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 8px}.rvf button{border:1px solid #d9cfea;background:#fff;border-radius:14px;padding:3px 10px;font:inherit;font-size:12px;cursor:pointer}
.rvf button[aria-pressed=true]{background:#6b3fb6;color:#fff;border-color:#6b3fb6}.rvf button small{opacity:.8;margin-inline-start:5px}
.rvgh{margin:12px 0 6px;font-size:14px}.dbx .rvk{margin:0}
.dbbar button{display:grid;grid-template-columns:90px 1fr 28px;align-items:center;gap:8px;border:0;background:none;font:inherit;font-size:13px;cursor:pointer;padding:3px 4px;text-align:start;color:inherit;border-radius:8px;width:100%}
.dbbar button:hover{background:#faf8fd}.dbbar button[aria-pressed=true]{background:#f1ecf9}.dbbar button[aria-pressed=true] span{font-weight:700;color:#6b3fb6}
</style>`);
const RV_DEF={ark:1,ind:1,items:1,pl:1,up:1,data:0,bk:0};let RV_OPEN={};try{RV_OPEN=JSON.parse(localStorage.getItem('ln-rv-open')||'{}')||{}}catch(e){}
const rvIsOpen=k=>k in RV_OPEN?!!RV_OPEN[k]:!!RV_DEF[k],rvSave=()=>{try{localStorage.setItem('ln-rv-open',JSON.stringify(RV_OPEN))}catch(e){}};
document.addEventListener('toggle',e=>{const d=e.target;if(d&&d.matches&&d.matches('details.rvs[data-rvs]')&&RV_OPEN[d.dataset.rvs]!==d.open&&(d.dataset.rvs in RV_OPEN||d.open!==!!RV_DEF[d.dataset.rvs])){RV_OPEN[d.dataset.rvs]=d.open;rvSave()}},true);
const rvSec=(k,t,body,extra)=>`<details class="rvs" data-rvs="${k}"${rvIsOpen(k)?' open':''}><summary>${t}${extra||''}</summary><div class="rvsb">${body}</div></details>`;
let RVF={lv:'all',pl:'all'};
const rvTo=k=>setTimeout(()=>{const el=document.querySelector('details[data-rvs="'+k+'"]');if(el)el.scrollIntoView({behavior:'smooth',block:'start'})},60);
A.rvAll=x=>{Object.keys(RV_DEF).forEach(k=>RV_OPEN[k]=x==='1');rvSave()};
A.rvF=x=>{const [t,v]=String(x).split(':');if(t==='clr')RVF={lv:'all',pl:'all'};else if(t==='lv'||t==='pl')RVF[t]=RVF[t]===v&&v!=='all'?'all':v;RV_OPEN.items=true;rvSave();rvTo('items')};
A.dbGo=x=>{if(x==='up'){RV_OPEN.up=true;rvSave();rvTo('up');return}A.rvF('lv:'+x)};
function rvDash(I){const n=l=>I.filter(x=>x.lv===l).length,a=n('a'),b=n('b'),c=n('c'),A_=active(),pct=(x,y)=>y?x*100/y:100,ns=A_.filter(e=>!e.saudi),R=[];
 try{R.push([pct(A_.filter(e=>(e.c||{}).st==='موثق').length,A_.length),'العقود الموثقة'])}catch(e){}
 try{if(ns.length)R.push([pct(ns.filter(e=>{const w=wpS(e);return w.k!=='exp'&&w.k!=='late'}).length,ns.length),'رخص العمل السارية'])}catch(e){}
 try{R.push([pct(A_.filter(e=>e.gosi).length,A_.length),'المسجلين في التأمينات'])}catch(e){}
 try{const w=typeof lnWps==='function'?lnWps(S):null;if(w!=null)R.push([w,'حماية الأجور'])}catch(e){}
 const base=R.length?R.reduce((t,r)=>t+r[0],0)/R.length:100,score=Math.max(0,Math.min(100,Math.round(base-a*2-b)));
 try{if(A_.length){const m=M();R.push([m.ratio,'التوطين','#6b3fb6'])}}catch(e){}
 const word=score>=85?'ممتاز':score>=70?'جيد':score>=50?'يحتاج متابعة':'حرج',U=dbUpcoming(),soon=U.filter(u=>u.left>=0&&u.left<=30).length;
 const pr=(lv)=>RVF.lv===lv?' aria-pressed="true"':'';
 const top=`<div class="dbr"><div class="dbc"><h3>صحة الامتثال</h3><div class="dbsc">${dbRing(score,'',1)}<div><div class="dbw" style="color:${dbCol(score)}">${word}</div><p>${a+b+c} بند مفتوح</p><p class="dbp">المؤشر تدريبي: متوسط المؤشرات الحيوية، ناقص 2 لكل بند عاجل و1 لكل بند قريب (في المحاكي).</p></div></div></div>
 <div class="dbc"><h3>البنود المفتوحة</h3><div class="dbt"><button class="dta" data-a="dbGo" data-x="a"${pr('a')}><b data-cnt="${a}">${a}</b><small>عاجل</small></button><button class="dtb" data-a="dbGo" data-x="b"${pr('b')}><b data-cnt="${b}">${b}</b><small>قريب</small></button><button class="dtc" data-a="dbGo" data-x="c"${pr('c')}><b data-cnt="${c}">${c}</b><small>للمتابعة</small></button><button class="dtd" data-a="dbGo" data-x="up"><b data-cnt="${soon}">${soon}</b><small>ينتهي خلال 30 يوم</small></button></div></div></div>`;
 const rings=R.length?`<div class="dbm">${R.map(([p,l,col])=>`<div>${dbRing(p,'%',0,col)}<small>${l}</small></div>`).join('')}</div>`:'';
 const P={};I.forEach(x=>{const k=rvPl(x.r);P[k]=(P[k]||0)+1});const PC={qiwa:'#6b3fb6',mq:'#c0392b',gs:'#2f5fb3',md:'#1f8f86',cc:'#7a6a1e',bl:'#8e2d3a',bz:'#a3366f',sn:'#4f7d2f'},mx=Math.max(1,...Object.values(P));
 const bars=Object.keys(P).length?`<div class="dbbar">${Object.keys(P).sort((x,y)=>P[y]-P[x]).map(k=>`<button data-a="rvF" data-x="pl:${k}" aria-pressed="${RVF.pl===k}"><span>${RV_PL[k]||k}</span><i><u style="width:0" data-w="${Math.round(P[k]*100/mx)}%" data-c="${PC[k]||'#6b3fb6'}"></u></i><b>${P[k]}</b></button>`).join('')}</div><p class="dbp">اضغط على منصة عشان تشوف بنودها بس.</p>`:'';
 const W=U.filter(u=>u.left<=DB_WIN),lc=l=>l<0?'#d64545':l<=30?'#e8952a':l<=60?'#d9b21f':'#2e9e5b';
 const ups=`<div class="dbchips">${[30,60,90].map(w=>`<button data-a="dbWin" data-x="${w}" aria-pressed="${DB_WIN===w}">خلال ${w} يوم</button>`).join('')}</div><ul class="dbup">${W.length?W.map(u=>`<li><span class="dl" style="background:${lc(u.left)}">${u.left<0?'منتهي من '+(-u.left)+' يوم':'باقي '+u.left+' يوم'}</span><span><b>${esc(u.t)}</b>${u.who?' · '+esc(u.who):''}</span><a href="${rvHref(u.r)}">افتح</a></li>`).join(''):'<li>ما فيه شي ينتهي خلال هالفترة.</li>'}</ul>`;
 return {top,rings,bars,ups,soon}}
function rvList(I){const L={a:['عاجل','rva'],b:['قريب','rvb'],c:['للمتابعة','rvc']},P={};I.forEach(x=>{const k=rvPl(x.r);P[k]=(P[k]||0)+1});
 const n=l=>I.filter(x=>x.lv===l).length,ch=(t,v,lab,c)=>`<button data-a="rvF" data-x="${t}:${v}" aria-pressed="${RVF[t]===v}">${lab}<small>${c}</small></button>`;
 const F=I.filter(x=>(RVF.lv==='all'||x.lv===RVF.lv)&&(RVF.pl==='all'||rvPl(x.r)===RVF.pl));
 const li=x=>`<li><span class="rvp">${RV_PL[rvPl(x.r)]}</span><div><b>${esc(x.t)}</b>${x.who?`<small>${esc(x.who)}</small>`:''}</div><a class="b" href="${rvHref(x.r)}">افتح</a></li>`;
 const grp=['a','b','c'].map(l=>{const g=F.filter(x=>x.lv===l);return g.length?`<h3 class="rvh ${L[l][1]} rvgh" id="rvg-${l}"><i></i>${L[l][0]} <small>(${g.length})</small></h3><ul class="rvl">${g.map(li).join('')}</ul>`:''}).join('');
 return (I.length?`<div class="rvf" role="group" aria-label="المستوى">${ch('lv','all','الكل',I.length)}${['a','b','c'].map(l=>ch('lv',l,L[l][0],n(l))).join('')}</div><div class="rvf" role="group" aria-label="المنصة">${ch('pl','all','كل المنصات',I.length)}${Object.keys(P).map(k=>ch('pl',k,RV_PL[k]||k,P[k])).join('')}</div>`:'')+(grp||`<p class="okm">${I.length?'ما فيه بنود بهالفلتر.':'ما فيه شي ناقص في المنشأة الحين.'}</p>`)}
vRV=function(){let I=[];try{I=rvItems()}catch(e){}const K=rvKpi(),D=rvDash(I),ark=rvArk(),flt=RVF.lv!=='all'||RVF.pl!=='all';
 return `<header class="top"><a class="brand" href="#rv"><span class="logo">م</span><span><b>مراجعة المنشأة</b><small>محاكاة، بيئة تدريب</small></span></a><div class="tr"><button data-a="libBack">رجوع</button></div></header>${TAPE}
 <main id="mn" class="libm rvm"><div class="ph"><div><h1>مراجعة المنشأة</h1><p class="sub">${esc((S.est&&S.est.name)||'')} · اليوم في المحاكي ${fmt(S.day)}. كل بند معه زر يوديك للمنصة اللي تحله فيها.</p></div></div>
 <div class="rvbar"><button class="b" data-a="rvAll" data-x="1">فتح الكل</button><button class="b" data-a="rvAll" data-x="0">طي الكل</button>${flt?'<button class="b" data-a="rvF" data-x="clr:">مسح الفلتر</button>':''}</div>
 <section class="dbx" aria-label="لوحة المؤشرات">${D.top}<div class="rvk">${K.map(k=>`<div><small>${k[0]}</small><b>${esc(k[1])}</b><small>${esc(k[2])}</small></div>`).join('')}</div></section>
 ${ark?rvSec('ark','التأسيس',ark):''}${D.rings?rvSec('ind','المؤشرات الحيوية',D.rings):''}
 ${rvSec('items','البنود المفتوحة',rvList(I),`<span class="cnt">${I.length}</span>${flt?'<small>مفلترة</small>':''}`)}
 <div class="dbr2">${D.bars?rvSec('pl','البنود حسب المنصة',D.bars):''}${rvSec('up','التواريخ الجاية',D.ups,`<span class="cnt">${D.soon}</span><small>خلال 30 يوم</small>`)}</div>
 ${rvSec('data','بيانات التدريب',rvData(),'<small>للنسخ في النماذج</small>')}${rvSec('bk','نسخة احتياطية لتقدمك',rvBackup(),'<small>كود التقدم</small>')}
 <p class="foot">محاكاة تعليمية ببيانات وهمية. البنود محسوبة من بيانات المحاكي، واللي مكتوب جنبه «في المحاكي» افتراض تدريبي.</p></main>`};
const _q35st=selftest2;selftest2=function(o,T){_q35st(o,T);const r={},f0={...RVF},o0={...RV_OPEN};try{
 const I=rvItems();RV_OPEN={};let h=vRV();
 r.secs=['items','up','data','bk'].every(k=>h.includes('data-rvs="'+k+'"'))&&/data-rvs="items" open/.test(h)&&!/data-rvs="data" open/.test(h);
 r.same=I.every(x=>h.includes(esc(x.t)))&&(h.match(/<li><span class="rvp">/g)||[]).length===I.length;
 A.rvF('lv:a');h=vRV();r.fltLv=(h.match(/<li><span class="rvp">/g)||[]).length===I.filter(x=>x.lv==='a').length&&h.includes('مسح الفلتر');
 A.rvF('lv:a');r.toggle=RVF.lv==='all';
 const pl=rvPl(I[0].r);A.rvF('pl:'+pl);h=vRV();r.fltPl=(h.match(/<li><span class="rvp">/g)||[]).length===I.filter(x=>rvPl(x.r)===pl).length;
 A.rvF('clr:');A.rvAll('0');h=vRV();r.all=!/<details[^>]*open/.test(h);A.rvAll('1');h=vRV();r.allOpen=(h.match(/<details[^>]*open/g)||[]).length>=5;
 T('rvx',()=>vRV());
}catch(e){r.err=e.message}finally{RVF=f0;RV_OPEN=o0}o.rvx=r};

// q36.js (2026-12-19): مراجعة المنشأة (طلب نضال: 1 2 3 4): طباعة التقرير، وسجل التقدم، وترتيب البنود حسب الأولوية، و«وش أسوي الحين؟»
document.head.insertAdjacentHTML('beforeend',`<style id="q36css">
.rvnow{background:linear-gradient(135deg,#2c2045,#4a3478);color:#fff;border-radius:14px;padding:12px 14px;margin:10px 0}
.rvnow h3{margin:0 0 8px;font-size:15px;color:#fff}.rvnow ol{margin:0;padding:0;list-style:none;display:grid;gap:8px;counter-reset:n}
.rvnow li{display:grid;grid-template-columns:26px 1fr auto;gap:10px;align-items:center;background:rgba(255,255,255,.08);border-radius:10px;padding:8px 10px;counter-increment:n}
.rvnow li::before{content:counter(n);width:26px;height:26px;border-radius:50%;background:#fff;color:#2c2045;display:grid;place-items:center;font-weight:700;font-size:13px}
.rvnow li b{display:block;font-size:14px}.rvnow li small{opacity:.85;font-size:12px}.rvnow .b{background:#fff;color:#2c2045;border-color:#fff}
.rvnow p{margin:0;opacity:.9}
.rvbd{display:inline-block;border-radius:9px;padding:0 7px;font-size:11px;color:#fff;margin-inline-start:6px;vertical-align:middle;white-space:nowrap}
.rvbd.od{background:#d64545}.rvbd.sn{background:#e8952a}.rvbd.ft{background:#9a8fb0}.rvbd.am{background:#5b6475}
.rvhc{width:100%;height:auto;display:block}.rvhd{font-size:13px;margin:0 0 6px}
.md.rvpm{max-width:860px}
.rvr{font-size:12px;color:#222;line-height:1.5}.rvr h2{margin:0;font-size:18px}.rvr h3{font-size:14px;margin:14px 0 6px;border-bottom:2px solid #6b3fb6;padding-bottom:3px}
.rvr-h{display:flex;justify-content:space-between;align-items:center;gap:12px}.rvr-h p{margin:2px 0 0;color:#555}
.rvr-sc{border:4px solid;border-radius:50%;width:74px;height:74px;display:grid;place-items:center;text-align:center;flex:none}.rvr-sc b{font-size:22px;line-height:1}.rvr-sc small{font-size:10px}
.rvr table{width:100%;border-collapse:collapse;margin:4px 0}.rvr th,.rvr td{border:1px solid #ddd;padding:4px 6px;text-align:start;vertical-align:top}.rvr th{background:#f3eefb}
.rvr .lv{display:inline-block;width:8px;height:8px;border-radius:50%;margin-inline-end:4px}.rvr-note{color:#666;font-size:11px;margin:6px 0 0}
.rvr .bar{display:inline-block;height:8px;border-radius:4px;vertical-align:middle}
#rvpr{display:none}
@media print{html.rvp body>*:not(#rvpr){display:none!important}html.rvp #rvpr{display:block!important}html.rvp body{background:#fff}.rvr h3{break-after:avoid}.rvr tr{break-inside:avoid}}
</style>`);
RV_DEF.hist=1;
// ---- 3) الأولوية: الموعد أو المبلغ من نص البند ----
function rvPri(x){const t=String(x.t||'');let due=null,amt=null,m;
 if(m=t.match(/منتهي(?:ة)? منذ (\d+) يوم/))due=-(+m[1]);
 else if(m=t.match(/(?:تنتهي|ينتهي|تستحق) بعد (\d+) يوم/))due=+m[1];
 else if(m=t.match(/باقي (\d+) يوم على مهلة/))due=+m[1];
 else if(m=t.match(/خلال (\d+) (?:أيام|يوم)/))due=+m[1];
 else if(/منتهي(?:ة)?(?:$|[^\u0621-\u064a])/.test(t))due=-0.5;
 if(m=t.match(/([\d][\d,]*(?:\.\d+)?) ريال/))amt=+m[1].replace(/,/g,'');
 return {due,amt}}
const rvKey=x=>{const p=rvPri(x);return p.due!=null&&p.due<=30?[0,p.due]:p.amt?[1,-p.amt]:p.due!=null?[2,p.due]:[3,0]};
const rvLvN={a:0,b:1,c:2};
function rvSort(I,byLv){return I.map((x,i)=>[x,i,rvKey(x)]).sort((p,q)=>(byLv?(rvLvN[p[0].lv]-rvLvN[q[0].lv]):0)||(p[2][0]-q[2][0])||(p[2][1]-q[2][1])||(p[1]-q[1])).map(p=>p[0])}
function rvBadge(x){const p=rvPri(x);if(p.due!=null){if(p.due<0)return `<span class="rvbd od">${p.due===-0.5?'منتهي':'متأخر '+(-p.due)+' يوم'}</span>`;return `<span class="rvbd ${p.due<=30?'sn':'ft'}">باقي ${p.due} يوم</span>`}return p.amt?`<span class="rvbd am">${money(p.amt)} ريال</span>`:''}
rvList=function(I){const L={a:['عاجل','rva'],b:['قريب','rvb'],c:['للمتابعة','rvc']},P={};I.forEach(x=>{const k=rvPl(x.r);P[k]=(P[k]||0)+1});
 const n=l=>I.filter(x=>x.lv===l).length,ch=(t,v,lab,c)=>`<button data-a="rvF" data-x="${t}:${v}" aria-pressed="${RVF[t]===v}">${lab}<small>${c}</small></button>`;
 const F=rvSort(I.filter(x=>(RVF.lv==='all'||x.lv===RVF.lv)&&(RVF.pl==='all'||rvPl(x.r)===RVF.pl)));
 const li=x=>`<li><span class="rvp">${RV_PL[rvPl(x.r)]}</span><div><b>${esc(x.t)}</b>${rvBadge(x)}${x.who?`<small>${esc(x.who)}</small>`:''}</div><a class="b" href="${rvHref(x.r)}">افتح</a></li>`;
 const grp=['a','b','c'].map(l=>{const g=F.filter(x=>x.lv===l);return g.length?`<h3 class="rvh ${L[l][1]} rvgh" id="rvg-${l}"><i></i>${L[l][0]} <small>(${g.length})</small></h3><ul class="rvl">${g.map(li).join('')}</ul>`:''}).join('');
 return (I.length?`<div class="rvf" role="group" aria-label="المستوى">${ch('lv','all','الكل',I.length)}${['a','b','c'].map(l=>ch('lv',l,L[l][0],n(l))).join('')}</div><div class="rvf" role="group" aria-label="المنصة">${ch('pl','all','كل المنصات',I.length)}${Object.keys(P).map(k=>ch('pl',k,RV_PL[k]||k,P[k])).join('')}</div><p class="dbp">مرتبة حسب الأولوية: المتأخر أول، بعده الأقرب موعداً، بعده الأعلى مبلغاً.</p>`:'')+(grp||`<p class="okm">${I.length?'ما فيه بنود بهالفلتر.':'ما فيه شي ناقص في المنشأة الحين.'}</p>`)};
// ---- 4) وش أسوي الحين؟ ----
function rvNow(I){const T=rvSort(I,1).slice(0,3);if(!T.length)return `<div class="rvnow"><h3>وش أسوي الحين؟</h3><p>ما عندك شي ناقص الحين. المنشأة ممتازة.</p></div>`;
 return `<div class="rvnow"><h3>وش أسوي الحين؟</h3><ol>${T.map(x=>`<li><div><b>${esc(x.t)}</b><small>${RV_PL[rvPl(x.r)]}${x.who?' · '+esc(x.who):''}</small>${rvBadge(x)}</div><a class="b" href="${rvHref(x.r)}">افتح</a></li>`).join('')}</ol></div>`}
// ---- 2) سجل التقدم ----
function rvMetrics(I){const n=l=>I.filter(x=>x.lv===l).length,a=n('a'),b=n('b'),c=n('c'),A_=active(),pct=(x,y)=>y?x*100/y:100,ns=A_.filter(e=>!e.saudi),R=[];
 try{R.push([pct(A_.filter(e=>(e.c||{}).st==='موثق').length,A_.length),'العقود الموثقة'])}catch(e){}
 try{if(ns.length)R.push([pct(ns.filter(e=>{const w=wpS(e);return w.k!=='exp'&&w.k!=='late'}).length,ns.length),'رخص العمل السارية'])}catch(e){}
 try{R.push([pct(A_.filter(e=>e.gosi).length,A_.length),'المسجلين في التأمينات'])}catch(e){}
 try{const w=typeof lnWps==='function'?lnWps(S):null;if(w!=null)R.push([w,'حماية الأجور'])}catch(e){}
 const base=R.length?R.reduce((t,r)=>t+r[0],0)/R.length:100,score=Math.max(0,Math.min(100,Math.round(base-a*2-b)));
 try{if(A_.length){const m=M();R.push([m.ratio,'التوطين'])}}catch(e){}
 return {a,b,c,score,R,word:score>=85?'ممتاز':score>=70?'جيد':score>=50?'يحتاج متابعة':'حرج'}}
function rvRec(){if(typeof BK_LOCK!=='undefined'&&BK_LOCK)return;if(!S||!Array.isArray(S.emps)||/^#selftest/.test(location.hash))return;const m=rvMetrics(rvItems());
 if(!Array.isArray(S.rvHist))S.rvHist=[];const h=S.rvHist,e={d:S.day,s:m.score,a:m.a,b:m.b,c:m.c},l=h[h.length-1];
 if(l&&l.d===e.d)Object.assign(l,e);else{h.push(e);h.sort((x,y)=>x.d-y.d)}if(h.length>120)h.splice(0,h.length-120)}
const _q36s=save;save=function(){try{rvRec()}catch(e){}return _q36s.apply(this,arguments)};
function rvChart(H){H=(H||[]).slice(-60);if(H.length<2)return `<p class="dbp">سجل التقدم يتسجل يوم بيوم. حل بنود أو قدّم الوقت في المحاكي من «تلميحات»، وارجع هنا تشوف الخط يتحرك.</p>${H.length?`<p class="rvhd">اليوم ${fmt(H[0].d)}: <b>${H[0].s}</b> من 100</p>`:''}`;
 const W=600,Hh=180,px=34,py=14,d0=H[0].d,d1=H[H.length-1].d,sx=d=>px+(W-px-10)*((d-d0)/((d1-d0)||1)),sy=s=>py+(Hh-py-26)*(1-s/100);
 const band=(y0,y1,c)=>`<rect x="${px}" y="${sy(y1)}" width="${W-px-10}" height="${sy(y0)-sy(y1)}" fill="${c}" opacity=".12"/>`;
 const pts=H.map(h=>`${sx(h.d).toFixed(1)},${sy(h.s).toFixed(1)}`).join(' '),L=H[H.length-1],P=H[H.length-2],df=L.s-P.s;
 return `<p class="rvhd">آخر تسجيل ${fmt(L.d)}: <b>${L.s}</b> من 100 <span class="rvbd ${df>0?'':'od'}" style="${df>0?'background:#2e9e5b':df===0?'background:#9a8fb0':''}">${df>0?'+':''}${df} من التسجيل اللي قبله</span></p>
 <svg class="rvhc" viewBox="0 0 ${W} ${Hh}" direction="ltr" style="direction:ltr" role="img" aria-label="سجل صحة الامتثال">${band(0,50,'#d64545')}${band(50,70,'#e8952a')}${band(70,85,'#d9b21f')}${band(85,100,'#2e9e5b')}
 ${[0,50,100].map(v=>`<text x="${px-6}" y="${sy(v)+4}" font-size="10" text-anchor="end" fill="#777">${v}</text>`).join('')}
 <polyline points="${pts}" fill="none" stroke="#6b3fb6" stroke-width="2.5" stroke-linejoin="round"/>${H.map(h=>`<circle cx="${sx(h.d).toFixed(1)}" cy="${sy(h.s).toFixed(1)}" r="3.5" fill="${dbCol(h.s)}"><title>${fmt(h.d)}: ${h.s}</title></circle>`).join('')}
 <text x="${px}" y="${Hh-6}" font-size="10" fill="#777">${fmt(d0)}</text><text x="${W-10}" y="${Hh-6}" font-size="10" fill="#777" text-anchor="end">${fmt(d1)}</text></svg>`}
// ---- 1) طباعة التقرير ----
function rvReport(){const I=rvItems(),m=rvMetrics(I),K=rvKpi(),T=rvSort(I,1),U=dbUpcoming().filter(u=>u.left<=90),LV={a:['عاجل','#d64545'],b:['قريب','#e8952a'],c:['للمتابعة','#3b7fd0']};
 const due=x=>{const p=rvPri(x);return p.due!=null?(p.due<0?(p.due===-0.5?'منتهي':'متأخر '+(-p.due)+' يوم'):'باقي '+p.due+' يوم'):p.amt?money(p.amt)+' ريال':''};
 return `<div class="rvr"><div class="rvr-h"><div><h2>تقرير المنشأة</h2><p>${esc((S.est&&S.est.name)||'')} · اليوم في المحاكي ${fmt(S.day)}</p></div><div class="rvr-sc" style="border-color:${dbCol(m.score)}"><div><b>${m.score}</b><br><small>${m.word}</small></div></div></div>
 <p class="rvr-note">بيئة تدريب ببيانات وهمية. التقرير محسوب من بيانات المحاكي، وغير تابع لأي جهة حكومية. مؤشر صحة الامتثال تدريبي (في المحاكي).</p>
 <h3>الملخص</h3><table><tr>${K.map(k=>`<th>${k[0]}</th>`).join('')}<th>عاجل</th><th>قريب</th><th>للمتابعة</th></tr><tr>${K.map(k=>`<td><b>${esc(k[1])}</b><br><small>${esc(k[2])}</small></td>`).join('')}<td>${m.a}</td><td>${m.b}</td><td>${m.c}</td></tr></table>
 <h3>المؤشرات الحيوية</h3><table>${m.R.map(([p,l])=>`<tr><td>${l}</td><td style="width:70px">${Math.round(p)}%</td><td><span class="bar" style="width:${Math.max(2,Math.round(p))}%;background:${l==='التوطين'?'#6b3fb6':dbCol(p)}"></span></td></tr>`).join('')}</table>
 <h3>وش أسوي الحين؟</h3><ol>${T.slice(0,3).map(x=>`<li><b>${esc(x.t)}</b>${x.who?' · '+esc(x.who):''} (${RV_PL[rvPl(x.r)]})</li>`).join('')||'<li>ما فيه شي ناقص.</li>'}</ol>
 <h3>البنود المفتوحة (${I.length})</h3><table><tr><th>#</th><th>المستوى</th><th>المنصة</th><th>البند</th><th>الموظف</th><th>الموعد أو المبلغ</th></tr>${T.map((x,i)=>`<tr><td>${i+1}</td><td><span class="lv" style="background:${LV[x.lv][1]}"></span>${LV[x.lv][0]}</td><td>${RV_PL[rvPl(x.r)]}</td><td>${esc(x.t)}</td><td>${esc(x.who||'')}</td><td>${due(x)}</td></tr>`).join('')}</table>
 <h3>التواريخ الجاية (90 يوم)</h3>${U.length?`<table><tr><th>النوع</th><th>الاسم</th><th>الحالة</th></tr>${U.map(u=>`<tr><td>${esc(u.t)}</td><td>${esc(u.who||'')}</td><td>${u.left<0?'منتهي من '+(-u.left)+' يوم':'باقي '+u.left+' يوم'}</td></tr>`).join('')}</table>`:'<p>ما فيه شي ينتهي خلال 90 يوم.</p>'}
 ${(S.rvHist||[]).length>1?`<h3>سجل التقدم</h3>${rvChart(S.rvHist)}`:''}
 <p class="rvr-note">طُبع من محاكي المنصات الحكومية (بيئة تدريب).</p></div>`}
function rvDoPrint(){let c=document.getElementById('rvpr');if(c)c.remove();document.body.insertAdjacentHTML('beforeend',`<div id="rvpr">${rvReport()}</div>`);
 const h=document.documentElement,done=()=>{h.classList.remove('rvp');const x=document.getElementById('rvpr');if(x)x.remove();removeEventListener('afterprint',done)};
 h.classList.add('rvp');addEventListener('afterprint',done);setTimeout(()=>{try{print()}catch(e){}setTimeout(()=>{if(!matchMedia('print').matches&&h.classList.contains('rvp'))done()},1500)},80)}
A.rvPrint=()=>{modal(`<div class="rvr-prev">${rvReport()}</div>`,[['اطبع أو احفظه PDF',()=>{rvDoPrint();return false},'pri'],['إغلاق',X]]);setTimeout(()=>{const d=document.querySelector('#ov .md');if(d)d.classList.add('rvpm')},0)};
// ---- تركيبها في الصفحة ----
const _q36v=vRV;vRV=function(){let h=_q36v.apply(this,arguments);let I=[];try{I=rvItems()}catch(e){}
 h=h.replace('<div class="rvbar">','<div class="rvbar"><button class="b pri" data-a="rvPrint">طباعة التقرير</button>');
 h=h.replace('<section class="dbx"',rvNow(I)+'<section class="dbx"');
 const H=S.rvHist||[],L=H[H.length-1],P=H[H.length-2];
 h=h.replace('<details class="rvs" data-rvs="items"',rvSec('hist','سجل التقدم',rvChart(H),L&&P?`<span class="cnt">${L.s-P.s>0?'+':''}${L.s-P.s}</span>`:'')+'<details class="rvs" data-rvs="items"');
 return h};
const _q36st=selftest2;selftest2=function(o,T){_q36st(o,T);const r={},hs=S.rvHist,dy=S.day;try{
 const P=t=>rvPri({t});r.pri=P('رخصة العمل منتهية منذ 5 يوم').due===-5&&P('رخصة العمل تنتهي بعد 10 يوم (2026/12/22)').due===10&&P('مخالفة قائمة: عدم وجود لائحة تنظيم عمل معتمدة (5,000 ريال)').amt===5000&&P('فاتورة نوفمبر 2026 تستحق بعد 3 يوم: 7,893 ريال').due===3&&P('الشهادة الصحية منتهية').due<0&&P('ما له موقع عمل في قوى').due===null;
 const I=rvItems(),Sa=rvSort(I.filter(x=>x.lv==='a'));r.sort=Sa.length<2||rvKey(Sa[0])[0]===0;
 const top=rvSort(I,1).slice(0,3);r.nowLv=top.every((x,i)=>i===0||rvLvN[x.lv]>=rvLvN[top[i-1].lv]);
 const v=vRV();r.now=v.includes('وش أسوي الحين؟')&&(v.match(/class="rvnow"[\s\S]*?<\/ol>/)||[''])[0].split('<li>').length-1===Math.min(3,I.length);
 r.btn=v.includes('data-a="rvPrint"')&&v.includes('data-rvs="hist"');r.keep=(v.match(/<li><span class="rvp">/g)||[]).length===I.length;
 S.rvHist=[{d:0,s:50,a:1,b:1,c:1},{d:3,s:62,a:1,b:0,c:1}];const c=rvChart(S.rvHist);r.chart=c.includes('<polyline')&&c.includes('+12');
 const rp=rvReport();r.report=rp.includes('تقرير المنشأة')&&rp.includes('<table>')&&(rp.match(/<tr><td>\d+<\/td>/g)||[]).length===I.length;
 S.rvHist=[];const was=location.hash;r.rec=typeof rvRec==='function';
 T('rvy',()=>rvReport());
}catch(e){r.err=e.message}finally{S.rvHist=hs;S.day=dy}o.rvy=r};

// q37.js (2026-12-19): ألوان أرقام المنشأة في «مراجعة المنشأة» حسب حالتها (طلب نضال): النطاق بلونه، وحماية الأجور حسب النسبة، والتأمينات حسب المتأخر
document.head.insertAdjacentHTML('beforeend',`<style id="q37css">
.rvk>div.kt{border-inline-start:5px solid var(--kc);background:linear-gradient(90deg,color-mix(in srgb,var(--kc) 9%,#fff),#fff)}
html[dir=rtl] .rvk>div.kt,html:not([dir]) .rvk>div.kt{background:linear-gradient(270deg,color-mix(in srgb,var(--kc) 9%,#fff),#fff)}
.rvk>div.kt b{color:var(--kc)}.rvk>div.kt .kst{display:inline-block;margin-top:3px;margin-inline-start:6px;border-radius:9px;padding:0 8px;font-size:11px;color:#fff;background:var(--kc)}
</style>`);
function rvKTone(k){const[l,v]=k;
 if(l==='النطاق'){const i=NIT.indexOf(v);return i<0?null:{c:NITC[i],s:i===0?'خطر: الخدمات موقوفة':i===1?'تحت المتوسط':i===4?'أعلى نطاق':'آمن'}}
 if(l==='حماية الأجور'){if(v==='—')return {c:'#9a8fb0',s:'ما فيه ملفات'};const p=parseFloat(v);return p>=80?{c:'#2e9e5b',s:'ملتزم'}:p>=60?{c:'#e08a1e',s:'تحت المطلوب'}:{c:'#d64545',s:'غير ملتزم'}}
 if(l==='التأمينات'){const u=((S.gs&&S.gs.bills)||[]).filter(b=>!b.paid);if(!u.length)return {c:'#2e9e5b',s:'ما عليك شي'};const late=u.some(b=>b.due!=null&&b.due<S.day);return late?{c:'#d64545',s:'متأخرة'}:{c:'#e08a1e',s:'مستحقة قريب'}}
 if(l==='الموظفين')return {c:'#6b3fb6',s:''};return null}
function rvKHtml(K){return `<div class="rvk">${K.map(k=>{const t=rvKTone(k);return `<div${t?` class="kt" style="--kc:${t.c}"`:''}><small>${k[0]}</small><b>${esc(k[1])}</b><small>${esc(k[2])}</small>${t&&t.s?`<span class="kst">${t.s}</span>`:''}</div>`}).join('')}</div>`}
const _q37v=vRV;vRV=function(){const h=_q37v.apply(this,arguments);let K;try{K=rvKpi()}catch(e){return h}return h.replace(/<div class="rvk">(?:<div>[\s\S]*?<\/div>)*<\/div>/,rvKHtml(K))};
const _q37st=selftest2;selftest2=function(o,T){_q37st(o,T);const r={};try{
 r.band=rvKTone(['النطاق','أحمر'])?.c===NITC[0]&&rvKTone(['النطاق','أخضر مرتفع'])?.c===NITC[3];
 r.wps=rvKTone(['حماية الأجور','100%']).c==='#2e9e5b'&&rvKTone(['حماية الأجور','65%']).c==='#e08a1e'&&rvKTone(['حماية الأجور','40%']).c==='#d64545';
 const v=vRV();r.tiles=(v.match(/class="kt"/g)||[]).length>=3&&v.includes('class="kst"')&&(v.match(/<div class="rvk">/g)||[]).length===1;
 T('kt',()=>rvKHtml(rvKpi()));
}catch(e){r.err=e.message}o.kt=r};

// q38.js (2026-12-19): مراجعة المنشأة، 7 تحسينات (طلب نضال: «كلهم»):
// 1 كم سعودي ناقص للنطاق اللي فوق · 2 أسهم التغير عن آخر تسجيل · 3 شرح كل مؤشر بضغطة · 4 المبالغ المفتوحة
// 5 بنود الموظف بضغطة على اسمه · 6 نسخ البنود للإكسل · 7 عدد العاجل جنب «مراجعة المنشأة» في قائمة المنصات
document.head.insertAdjacentHTML('beforeend',`<style id="q38css">
.rvk>div[data-a],.dbm>div[data-a],.dbsc .dbring[data-a]{cursor:pointer;transition:transform .15s,box-shadow .15s}
.rvk>div[data-a]:hover,.dbm>div[data-a]:hover{transform:translateY(-2px);box-shadow:0 4px 12px rgba(44,32,69,.12)}.dbsc .dbring[data-a]:hover{transform:scale(1.04)}
.rvk>div[data-a]:focus-visible,.dbm>div[data-a]:focus-visible,.dbring[data-a]:focus-visible{outline:2px solid #6b3fb6;outline-offset:2px}
.kar{font-size:13px;font-weight:700;margin-inline-start:6px}.kar.up{color:#2e9e5b}.kar.dn{color:#d64545}.kar.eq,.kar.nt{color:#9a8fb0}
.knext{display:block;font-size:11.5px;color:#3d3550;margin-top:5px;line-height:1.4}.kdl{margin:2px 0 0;font-size:12px}.kdl.up{color:#2e9e5b}.kdl.dn{color:#d64545}.kdl.eq{color:#888}
.dbmoney .tot{font-size:26px;font-weight:800}.dbmoney ul{list-style:none;margin:8px 0 0;padding:0;display:grid;gap:5px}
.dbmoney li{display:grid;grid-template-columns:auto 1fr auto;gap:8px;align-items:center;font-size:13px}.dbmoney li .rvp{font-size:11px}
.dbmoney li button{border:0;background:none;padding:0;font:inherit;text-align:start;cursor:pointer;color:inherit}.dbmoney li button:hover{color:#6b3fb6;text-decoration:underline}
.rvwho{border:0;background:none;padding:0;font:inherit;font-size:inherit;color:#6b3fb6;text-decoration:underline dotted;cursor:pointer}
.rvbg{display:inline-block;min-width:18px;text-align:center;background:#d64545;color:#fff;border-radius:9px;padding:0 5px;font-size:11px;line-height:17px;margin-inline-start:6px;font-weight:700}
.rvwhy h3{margin:0 0 4px}.rvwhy h4{margin:12px 0 2px;font-size:14px;color:#6b3fb6}.rvwhy p{margin:0}.rvwv{font-size:20px;font-weight:800;margin:4px 0 0!important}
.rvtsv{width:100%;height:220px;font:12px/1.5 ui-monospace,Consolas,monospace;direction:ltr;margin-top:8px}
</style>`);
// ---- 1) كم سعودي ناقص ----
function rvNitNeed(){const a=active();if(!a.length)return null;const sa=a.filter(e=>e.saudi),ex=a.filter(e=>!e.saudi).length,sd=sa.filter(e=>(e.c||{}).st==='موثق').length,t=(S.est&&S.est.thr)||[10,20,30,40],m=M();
 if(m.ci>=4)return {top:1};const T=t[m.ci];let k=Math.max(1,Math.ceil(((T/100)*(sd+ex)-sd)/(1-T/100)-1e-9));while(k<500&&(sd+k)/(sd+k+ex)*100<T)k++;return {k,next:NIT[m.ci+1],undoc:sa.length-sd,t}}
function rvNitLine(){const n=rvNitNeed();if(!n)return '';if(n.top)return '<span class="knext">أنت في أعلى نطاق</span>';
 return `<span class="knext">ناقصك ${n.k} سعودي بعقد موثق عشان توصل ${n.next}${n.undoc>0?`<br>عندك ${n.undoc} سعودي عقده مو موثق`:''}</span>`}
// ---- 2) أسهم التغير ----
function rvKNow(){const o={e:active().length};try{const m=M();o.ci=m.ci;o.r=Math.round(m.ratio*10)/10}catch(e){}try{const w=typeof lnWps==='function'?lnWps(S):null;if(w!=null)o.w=w}catch(e){}
 o.g=Math.round(((S.gs&&S.gs.bills)||[]).filter(b=>!b.paid).reduce((t,b)=>t+(+b.amt||0)+(+b.fee||0),0));return o}
const _q38rec=rvRec;rvRec=function(){_q38rec.apply(this,arguments);try{const h=S.rvHist,l=h&&h[h.length-1];if(l&&l.d===S.day)l.k=rvKNow()}catch(e){}};
function rvPrev(){const H=S.rvHist||[];for(let i=H.length-1;i>=0;i--)if(H[i].d<S.day)return H[i];return null}
function rvArrow(key,cur,P){if(!P||!P.k||!key)return '';const m={emps:['e',0],nit:['r',1],wps:['w',1],gosiDue:['g',-1]}[key];if(!m)return '';const [f,dir]=m,a=cur[f],b=P.k[f];if(a==null||b==null)return '';
 const d=a-b,tt=`مقارنة بتسجيل ${fmt(P.d)}`;if(Math.abs(d)<1e-9)return `<span class="kar eq" title="${tt}">=</span>`;const good=dir===0?null:d*dir>0;return `<span class="kar ${good===null?'nt':good?'up':'dn'}" title="${tt}">${d>0?'↑':'↓'}</span>`}
// ---- 3) شرح المؤشر ----
const RVK_KEY={'الموظفين':'emps','النطاق':'nit','حماية الأجور':'wps','التأمينات':'gosiDue'};
const RVR_KEY={'العقود الموثقة':'docs','رخص العمل السارية':'wp','المسجلين في التأمينات':'gosi','حماية الأجور':'wps','التوطين':'sa'};
rvKHtml=function(K){const P=rvPrev(),cur=rvKNow();return `<div class="rvk">${K.map(k=>{const t=rvKTone(k),key=RVK_KEY[k[0]];return `<div${t?` class="kt" style="--kc:${t.c}"`:''}${key?` data-a="rvWhy" data-x="${key}" role="button" tabindex="0" title="اضغط لشرح المؤشر"`:''}><small>${k[0]}</small><b>${esc(k[1])}${rvArrow(key,cur,P)}</b><small>${esc(k[2])}</small>${t&&t.s?`<span class="kst">${t.s}</span>`:''}${key==='nit'?rvNitLine():''}</div>`}).join('')}</div>`};
function rvWhyData(k){const I=rvItems(),m=rvMetrics(I),rv=l=>{const r=m.R.find(x=>x[1]===l);return r?Math.round(r[0])+'%':'—'},t=(S.est&&S.est.thr)||[10,20,30,40],n=rvNitNeed();
 const sa=n?(n.top?'أنت في أعلى نطاق.':`ناقصك ${n.k} سعودي بعقد موثق عشان توصل ${n.next}.${n.undoc>0?` عندك ${n.undoc} سعودي عقده مو موثق، وتوثيقه يرفع النسبة على طول.`:''}`):'';
 const nitHow=`السعوديين بعقود موثقة، مقسوم على (هم + غير السعوديين). حدود النطاقات في المحاكي ${t.join(' و')}% (قيم تدريبية)، والنسبة الرسمية تحسبها قوى.`;
 const D={score:{t:'صحة الامتثال',v:`${m.score} من 100 · ${m.word}`,how:'متوسط أربع نسب: العقود الموثقة، ورخص العمل السارية، والمسجلين في التأمينات، وحماية الأجور. بعدها ينقص 2 عن كل بند عاجل و1 عن كل بند قريب. مؤشر تدريبي في المحاكي، مو رقم رسمي.',up:'ابدأ بالبنود اللي في «وش أسوي الحين؟»، بعدها العاجل ثم القريب.'},
  docs:{t:'العقود الموثقة',v:rv('العقود الموثقة'),how:'عدد الموظفين اللي عقودهم موثقة في قوى، مقسوم على كل الموظفين.',up:'وثّق العقود الناقصة من قوى ← إدارة عقود العمل، والموظف يوافق من قوى أفراد.',pl:'qiwa'},
  wp:{t:'رخص العمل السارية',v:rv('رخص العمل السارية'),how:'غير السعوديين اللي رخص عملهم سارية، مقسوم على كل غير السعوديين.',up:'جدّد الرخص المنتهية من قوى ← رخص العمل، وبعدها جدّد الإقامة من مقيم.',pl:'qiwa'},
  gosi:{t:'المسجلين في التأمينات',v:rv('المسجلين في التأمينات'),how:'الموظفين المسجلين في التأمينات، مقسوم على كل الموظفين. التسجيل يصير آلياً بعد توثيق العقد في قوى.',up:'وثّق العقد في قوى، وإذا ما انعكس، سجّله يدوي من التأمينات ← تسجيل مشترك.',pl:'gs'},
  wps:{t:'حماية الأجور',v:rv('حماية الأجور'),how:'آخر نسبة التزام في مُدد: كم من الأجور في ملف حماية الأجور يطابق المسجل في التأمينات. المطلوب 80% (قيمة تدريبية).',up:'ارفع ملف الشهر من مُدد ← رفع الملفات، وبرّر المخالفات من «المخالفات».',pl:'md'},
  sa:{t:'التوطين',v:rv('التوطين'),how:nitHow,up:sa,pl:'qiwa'},
  nit:{t:'النطاق',v:(()=>{try{const x=M();return NIT[x.ci]+' · '+Math.round(x.ratio)+'%'}catch(e){return '—'}})(),how:nitHow,up:sa,pl:'qiwa'},
  emps:{t:'الموظفين',v:String(active().length),how:'الموظفين النشطين في المنشأة، سعوديين وغير سعوديين.',up:''},
  gosiDue:{t:'التأمينات',v:money(rvKNow().g)+' ريال',how:'مجموع فواتير التأمينات اللي ما انسددت مع غرامة التأخير. الاشتراكات تستحق قبل يوم 15 من الشهر اللي بعده، وغرامة التأخير 2% عن كل شهر.',ul:'كيف تقلله',up:'سدد من التأمينات ← لوحة الفاتورة والسداد، أو اطلب تقسيط إذا المديونية 6,000 ريال أو أكثر.',pl:'gs'}};
 return D[k]||null}
A.rvWhy=k=>{const W=rvWhyData(k);if(!W)return;modal(`<div class="rvwhy"><h3>${W.t}</h3><p class="rvwv">${esc(W.v)}</p><h4>كيف ينحسب</h4><p>${W.how}</p>${W.up?`<h4>${W.ul||'كيف ترفعه'}</h4><p>${W.up}</p>`:''}</div>`,[...(W.pl?[['اعرض بنودها',()=>{RVF.pl='all';A.rvF('pl:'+W.pl);render()},'pri']]:[]),['إغلاق',X]])};
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target&&e.target.matches&&e.target.matches('[role="button"][data-a="rvWhy"]')){e.preventDefault();e.target.click()}});
// ---- 4) المبالغ المفتوحة ----
function rvMoney(){const L=[],go=f=>{try{f()}catch(e){}};
 go(()=>(S.viols||[]).filter(v=>v.st==='قائمة'&&+v.amt).forEach(v=>L.push({t:'مخالفة قوى: '+v.t,amt:+v.amt,pl:'qiwa'})));
 go(()=>((S.gs&&S.gs.bills)||[]).filter(b=>!b.paid).forEach(b=>L.push({t:'فاتورة التأمينات '+b.lbl,amt:Math.round(((+b.amt||0)+(+b.fee||0))*100)/100,pl:'gs'})));
 go(()=>((S.bl&&S.bl.viol)||[]).filter(v=>v.st!=='مسددة'&&+v.amt).forEach(v=>L.push({t:'مخالفة بلدي: '+v.t,amt:+v.amt,pl:'bl'})));
 go(()=>active().filter(e=>+e.tfine).forEach(e=>L.push({t:'مخالفة مرورية على '+e.name,amt:+e.tfine,pl:'mq'})));
 go(()=>(S.pays||[]).filter(p=>p.st==='قيد السداد'&&+p.amt).forEach(p=>L.push({t:'فاتورة بانتظار السداد: '+p.svc,amt:+p.amt,pl:'qiwa'})));
 L.sort((a,b)=>b.amt-a.amt);return {L,tot:Math.round(L.reduce((t,x)=>t+x.amt,0)*100)/100}}
function rvMoneyHtml(){const M_=rvMoney();return `<div class="dbc dbmoney"><h3>المبالغ المفتوحة</h3>${M_.L.length?`<div class="tot" style="color:#d64545">${money(M_.tot)} ريال</div><ul>${M_.L.slice(0,6).map(x=>`<li class="mn"><span class="rvp">${RV_PL[x.pl]||''}</span><button data-a="rvF" data-x="pl:${x.pl}">${esc(x.t)}</button><b>${money(x.amt)}</b></li>`).join('')}</ul>`:'<div class="tot" style="color:#2e9e5b">0</div><p>ما فيه مبالغ مفتوحة.</p>'}<p class="dbp">المبالغ من بيانات المحاكي، وكلها وهمية.</p></div>`}
// ---- 5) بنود الموظف ----
const rvMatch=x=>(RVF.lv==='all'||x.lv===RVF.lv)&&(RVF.pl==='all'||rvPl(x.r)===RVF.pl)&&(!RVF.who||x.who===RVF.who);
rvList=function(I){const L={a:['عاجل','rva'],b:['قريب','rvb'],c:['للمتابعة','rvc']},P={};I.forEach(x=>{const k=rvPl(x.r);P[k]=(P[k]||0)+1});
 const n=l=>I.filter(x=>x.lv===l).length,ch=(t,v,lab,c)=>`<button data-a="rvF" data-x="${t}:${v}" aria-pressed="${RVF[t]===v}">${lab}<small>${c}</small></button>`;
 const F=rvSort(I.filter(rvMatch));
 const li=x=>`<li><span class="rvp">${RV_PL[rvPl(x.r)]}</span><div><b>${esc(x.t)}</b>${rvBadge(x)}${x.who?`<small><button class="rvwho" data-a="rvF" data-x="who:${esc(x.who)}" title="كل بنود هذا الموظف">${esc(x.who)}</button></small>`:''}</div><a class="b" href="${rvHref(x.r)}">افتح</a></li>`;
 const grp=['a','b','c'].map(l=>{const g=F.filter(x=>x.lv===l);return g.length?`<h3 class="rvh ${L[l][1]} rvgh" id="rvg-${l}"><i></i>${L[l][0]} <small>(${g.length})</small></h3><ul class="rvl">${g.map(li).join('')}</ul>`:''}).join('');
 return (I.length?`<div class="rvf" role="group" aria-label="المستوى">${ch('lv','all','الكل',I.length)}${['a','b','c'].map(l=>ch('lv',l,L[l][0],n(l))).join('')}</div><div class="rvf" role="group" aria-label="المنصة">${ch('pl','all','كل المنصات',I.length)}${Object.keys(P).map(k=>ch('pl',k,RV_PL[k]||k,P[k])).join('')}</div>${RVF.who?`<div class="rvf"><button data-a="rvF" data-x="who:" aria-pressed="true">الموظف: ${esc(RVF.who)} ✕</button></div>`:''}<p class="dbp">مرتبة حسب الأولوية: المتأخر أول، بعده الأقرب موعداً، بعده الأعلى مبلغاً. اضغط على اسم الموظف عشان تشوف كل بنوده.</p>`:'')+(grp||`<p class="okm">${I.length?'ما فيه بنود بهالفلتر.':'ما فيه شي ناقص في المنشأة الحين.'}</p>`)};
const _q38f=A.rvF;A.rvF=x=>{const s=String(x),i=s.indexOf(':'),t=i<0?s:s.slice(0,i),v=i<0?'':s.slice(i+1);
 if(t==='who'){RVF.who=v&&RVF.who!==v?v:'';RV_OPEN.items=true;rvSave();rvTo('items');return}_q38f(x);if(t==='clr')RVF.who=''};
// ---- 6) نسخ البنود للإكسل ----
const rvDueTxt=x=>{const p=rvPri(x);return p.due!=null?(p.due<0?(p.due===-0.5?'منتهي':'متأخر '+(-p.due)+' يوم'):'باقي '+p.due+' يوم'):p.amt?money(p.amt)+' ريال':''};
function rvTsv(){const F=rvSort(rvItems().filter(rvMatch),1),L={a:'عاجل',b:'قريب',c:'للمتابعة'},tr=v=>{v=String(v||'');return EN_FULL&&/[\u0621-\u064a]/.test(v)?(enT(v)||v):v};
 const rows=[['المستوى','المنصة','البند','الموظف','الموعد أو المبلغ'].map(tr)].concat(F.map(x=>[tr(L[x.lv]),tr(RV_PL[rvPl(x.r)]),tr(x.t),tr(x.who||''),tr(rvDueTxt(x))]));
 return rows.map(r=>r.map(c=>String(c).replace(/[\t\r\n]+/g,' ')).join('\t')).join('\n')}
A.rvXls=()=>{const tsv=rvTsv(),fb=()=>{modal(`<h3>جدول البنود</h3><p>المتصفح منع النسخ التلقائي. حدد النص وانسخه بـ Ctrl+C، وبعدها الصقه في Excel.</p><textarea class="rvtsv" readonly>${esc(tsv)}</textarea>`,[['إغلاق',X]]);setTimeout(()=>{const t=document.querySelector('.rvtsv');if(t){t.focus();t.select()}},60)};
 try{if(!navigator.clipboard||!navigator.clipboard.writeText)return fb();navigator.clipboard.writeText(tsv).then(()=>toast('انسخت البنود. الصقها في Excel')).catch(fb)}catch(e){fb()}};
// ---- تركيبها في الصفحة ----
const _q38v=vRV;vRV=function(){let h=_q38v.apply(this,arguments);
 h=h.replace(/<div><div class="dbring">([\s\S]*?)<\/div><small>([^<]*)<\/small><\/div>/g,(m,inner,lab)=>{const k=RVR_KEY[lab];return k?`<div data-a="rvWhy" data-x="${k}" role="button" tabindex="0" title="اضغط لشرح المؤشر"><div class="dbring">${inner}</div><small>${lab}</small></div>`:m});
 h=h.replace('<div class="dbsc"><div class="dbring">','<div class="dbsc"><div class="dbring" data-a="rvWhy" data-x="score" role="button" tabindex="0" title="اضغط لشرح المؤشر">');
 try{const P=rvPrev();if(P){const cur=rvMetrics(rvItems()).score,d=cur-P.s;h=h.replace(/(<div class="dbw"[^>]*>[^<]*<\/div>)/,`$1<p class="kdl ${d>0?'up':d<0?'dn':'eq'}">${d>0?'↑ +'+d:d<0?'↓ '+d:'= 0'} عن تسجيل ${fmt(P.d)}</p>`)}}catch(e){}
 h=h.replace('</section>',rvMoneyHtml()+'</section>');
 h=h.replace('<div class="rvbar">','<div class="rvbar"><button class="b" data-a="rvXls">نسخ البنود للإكسل</button>');
 if(RVF.who&&!h.includes('data-x="clr:"'))h=h.replace('<div class="rvbar">','<div class="rvbar"><button class="b" data-a="rvF" data-x="clr:">مسح الفلتر</button>');
 return h};
// ---- 7) عدد العاجل في قائمة المنصات ----
function rvMenuBadge(){let n=0;try{n=S.rvSum&&typeof S.rvSum.a==='number'?S.rvSum.a:rvItems().filter(x=>x.lv==='a').length}catch(e){}
 const put=(el,txt)=>{if(!el)return;let b=el.querySelector(':scope>.rvbg');if(!n){if(b)b.remove();return}if(!b){el.insertAdjacentHTML('beforeend','<span class="rvbg" data-ln-keep="1"></span>');b=el.querySelector(':scope>.rvbg')}if(b.textContent!==String(n))b.textContent=n;b.title=txt};
 document.querySelectorAll('#lnk nav a[href$="#rv"]').forEach(a=>put(a,n+' بند عاجل'));put(document.querySelector('#lnk summary'),n+' بند عاجل في المنشأة');return n}
const _q38r=render;render=function(){const r=_q38r.apply(this,arguments);try{rvMenuBadge()}catch(e){}return r};
// ---- الاختبار الذاتي: مجموعة rvz ----
const _q38st=selftest2;selftest2=function(o,T){_q38st(o,T);const r={},f0={...RVF},hs=S.rvHist;try{
 const nn=rvNitNeed(),a=active(),sa=a.filter(e=>e.saudi),ex=a.filter(e=>!e.saudi).length,sd=sa.filter(e=>(e.c||{}).st==='موثق').length,m=M();
 r.nit=!!nn&&(nn.top?m.ci>=4:((sd+nn.k)/(sd+nn.k+ex)*100>=nn.t[m.ci]&&(nn.k===1||(sd+nn.k-1)/(sd+nn.k-1+ex)*100<nn.t[m.ci])));
 const cur=rvKNow();S.rvHist=[{d:S.day-2,s:40,a:9,b:20,c:5,k:{e:cur.e,r:cur.r-5,w:(cur.w||0)-10,g:cur.g+500}}];
 const kh=rvKHtml(rvKpi());r.arrows=kh.includes('kar up')&&!kh.includes('kar dn')&&kh.includes('data-a="rvWhy"')&&kh.includes('class="knext"');
 const v=vRV();r.rings=(v.match(/data-a="rvWhy"/g)||[]).length>=8&&v.includes('class="kdl up"')&&v.includes('class="dbc dbmoney"')&&v.includes('data-a="rvXls"');
 A.rvWhy('docs');const ov=document.getElementById('ov');r.why=!!ov&&!ov.hidden&&ov.innerHTML.includes('كيف ينحسب');closeModal();
 const M_=rvMoney();r.money=M_.L.length>=1&&Math.abs(M_.tot-M_.L.reduce((t,x)=>t+x.amt,0))<0.01;
 const I=rvItems(),w=(I.find(x=>x.who)||{}).who;if(w){A.rvF('who:'+w);const v2=vRV();r.who=(v2.match(/<li><span class="rvp">/g)||[]).length===I.filter(x=>x.who===w).length&&v2.includes('الموظف: ');A.rvF('who:'+w);r.whoOff=!RVF.who}else r.who=r.whoOff=true;
 const ts=rvTsv().split('\n');r.tsv=ts.length===I.length+1&&ts[0].split('\t').length===5;
 r.badge=typeof rvMenuBadge()==='number';
 T('rvz',()=>vRV());
}catch(e){r.err=e.message}finally{RVF=f0;S.rvHist=hs}o.rvz=r};

// q39.js (2026-12-19): مراجعة المنشأة بشكل احترافي (طلب نضال: «خلفية وألوان مناسبة»).
// تنسيق بس: ما يغيّر بيانات ولا إجراء. الألوان من ألوان المحاكي نفسه (--plum, --pri, --ok/--warn/--bad).
// فحص الألوان (2026-12-19): كل نص على خلفيته ≥ 4.5:1، وألوان البطاقات الأربع (#c8372d #d98a14 #1a9a8c #6b3fb6)
// نجحت في فحص عمى الألوان (أقل فرق 12.8)؛ البرتقالي أقل من 3:1 على الأبيض، فكل بطاقة معها اسمها مكتوب.
document.head.insertAdjacentHTML('beforeend',`<style id="q39css">
html.rvon body{background:radial-gradient(1200px 440px at 50% -170px,rgba(107,63,182,.14),transparent 70%) no-repeat,linear-gradient(180deg,#f6f4fa,#f0eef5 900px) no-repeat;background-color:#f0eef5}
main.rvm{--rv-line:#e5e1ee;--rv-sh:0 1px 2px rgba(30,27,46,.05),0 10px 28px -18px rgba(44,32,69,.30);padding-bottom:28px}
main.rvm .rvhero{position:relative;isolation:isolate;overflow:hidden;margin:18px 0 16px;padding:22px 24px 16px;border-radius:18px;color:#fff;background:linear-gradient(135deg,#2c2045 0%,#3d2d61 55%,#55309a 100%);box-shadow:0 16px 34px -20px rgba(44,32,69,.75)}
main.rvm .rvhero::before,main.rvm .rvhero::after{content:"";position:absolute;z-index:-1;border-radius:50%;pointer-events:none}
main.rvm .rvhero::before{width:360px;height:360px;inset-inline-end:-120px;top:-190px;background:radial-gradient(closest-side,rgba(255,255,255,.15),transparent)}
main.rvm .rvhero::after{width:280px;height:280px;inset-inline-start:-100px;bottom:-170px;background:radial-gradient(closest-side,rgba(240,180,60,.18),transparent)}
main.rvm .rvhero .ph{margin:0}
main.rvm .rvhero h1{color:#fff;font-size:26px}
main.rvm .rvhero .sub{color:rgba(255,255,255,.82);margin-top:6px;max-width:62ch}
main.rvm .rvhero .rvbar{margin:16px 0 0;padding-top:14px;border-top:1px solid rgba(255,255,255,.15)}
main.rvm .rvhero .rvbar .b{background:rgba(255,255,255,.08);color:#fff;border:1px solid rgba(255,255,255,.32);border-radius:10px;min-height:36px}
main.rvm .rvhero .rvbar .b:hover{background:rgba(255,255,255,.17)}
main.rvm .rvhero .rvbar .b.pri{background:#fff;color:#2c2045;border-color:#fff;font-weight:700}
main.rvm .rvhero .rvbar .b.pri:hover{background:#f0eafa}
main.rvm .rvhero .rvbar .b:focus-visible{outline:2px solid #f0b43c;outline-offset:2px}
main.rvm .rvnow{background:#fff;color:var(--ink);border:1px solid var(--rv-line);border-inline-start:4px solid #c8372d;border-radius:16px;padding:14px 16px;margin:0 0 16px;box-shadow:var(--rv-sh)}
main.rvm .rvnow h3{color:var(--ink);display:flex;align-items:center;gap:10px;margin-bottom:10px}
main.rvm .rvnow h3::before{content:"";flex:none;width:8px;height:8px;border-radius:50%;background:#c8372d;box-shadow:0 0 0 4px var(--badb)}
main.rvm .rvnow li{background:#faf9fc;border:1px solid #efecf5}
main.rvm .rvnow li::before{background:var(--pri);color:#fff}
main.rvm .rvnow li small,main.rvm .rvnow p{opacity:1;color:var(--mut)}
main.rvm .rvnow .b{background:var(--pri);color:#fff;border-color:var(--pri)}
main.rvm .rvnow .b:hover{background:var(--prid);border-color:var(--prid)}
main.rvm .dbx{gap:16px;margin:0 0 16px}
main.rvm .dbx .dbr{gap:16px}
main.rvm .dbc,main.rvm .rvs{background:#fff;border:1px solid var(--rv-line);border-radius:16px;box-shadow:var(--rv-sh)}
main.rvm .dbx .dbc{padding:16px 18px}
main.rvm .dbx h3{display:flex;align-items:center;gap:8px;margin:0 0 12px;color:var(--ink)}
main.rvm .dbx h3::before,main.rvm .rvs>summary::before{content:"";flex:none;width:4px;height:16px;border-radius:2px;background:var(--pri)}
main.rvm .dbp,main.rvm .dbsc p{color:var(--mut)}
main.rvm .rvs{margin:0 0 16px}
main.rvm .rvs>summary{padding:14px 18px;border-radius:16px;color:var(--ink)}
main.rvm .rvs[open]>summary{border-radius:16px 16px 0 0;border-bottom:1px solid #f0edf6;margin-bottom:12px}
main.rvm .rvsb{padding:0 18px 16px}
main.rvm .dbr2{gap:0 16px}
main.rvm .dbt{gap:10px}
main.rvm .dbt button{--t-ac:var(--pri);--t-bg:var(--tint);--t-tx:var(--prid);background:var(--t-bg);color:var(--t-tx);border:1px solid color-mix(in srgb,var(--t-ac) 24%,#fff);box-shadow:inset 0 3px 0 var(--t-ac);padding:12px 14px}
main.rvm .dbt button:hover{box-shadow:inset 0 3px 0 var(--t-ac),0 8px 18px -10px color-mix(in srgb,var(--t-ac) 70%,transparent)}
main.rvm .dbt button b{font-size:28px;font-weight:800}
main.rvm .dbt button small{opacity:1;font-weight:600;color:var(--ink)}
main.rvm .dbt .dta{--t-ac:#c8372d;--t-bg:var(--badb);--t-tx:var(--bad)}
main.rvm .dbt .dtb{--t-ac:#d98a14;--t-bg:var(--warnb);--t-tx:var(--warn)}
main.rvm .dbt .dtc{--t-ac:#1a9a8c;--t-bg:#e6f5f3;--t-tx:#0b5f58}
main.rvm .dbt .dtd{--t-ac:#6b3fb6;--t-bg:var(--tint);--t-tx:var(--prid)}
main.rvm .rva i{background:#c8372d}main.rvm .rvb i{background:#d98a14}main.rvm .rvc i{background:#1a9a8c}
main.rvm .rvk{gap:12px}
main.rvm .rvk>div{background:#fff;border:1px solid var(--rv-line);border-radius:14px;box-shadow:var(--rv-sh)}
main.rvm .rvk>div.kt,html:not([dir]) main.rvm .rvk>div.kt{background:#fff;border-inline-start:4px solid var(--kc)}
main.rvm .rvk>div.kt b{color:var(--ink)}
main.rvm .rvk small{color:var(--mut)}
main.rvm .rvk>div.kt .kst{background:#f5f3f9;color:var(--ink);border:1px solid #e9e5f1;font-weight:600;padding:1px 9px 1px 8px}
main.rvm .rvk>div.kt .kst::before{content:"";display:inline-block;width:8px;height:8px;border-radius:50%;background:var(--kc);margin-inline-end:5px}
main.rvm .kar.up{color:var(--ok)}main.rvm .kar.dn{color:var(--bad)}
main.rvm .dbmoney .tot[style*="#d64545"]{color:var(--bad)!important}
main.rvm .dbmoney .tot[style*="#2e9e5b"]{color:var(--ok)!important}
main.rvm .dbmoney li{padding:6px 0;border-bottom:1px dashed #ebe7f2}
main.rvm .dbmoney li:last-child{border-bottom:0}
main.rvm .dbm>div{background:#faf9fc;border:1px solid #efecf5;border-radius:14px;padding:12px 8px}
main.rvm .rvf button{border-color:#ddd5ec;color:var(--ink);border-radius:999px;padding:4px 12px}
main.rvm .rvf button:hover{background:#f6f2fc}
main.rvm .rvf button[aria-pressed=true]{background:var(--pri);border-color:var(--pri);color:#fff}
main.rvm .rvh{margin:18px 0 4px;color:var(--ink)}
main.rvm .rvl li{padding:10px 8px;border-radius:10px;border-bottom-color:#f0edf6}
main.rvm .rvl li:hover{background:#faf8fd}
main.rvm .rvl small{color:var(--mut)}
main.rvm .rvl .b{background:#fff;color:var(--pri);border:1px solid #d9cfea;border-radius:9px;font-weight:600}
main.rvm .rvl .b:hover{background:var(--tint);border-color:#c4b2e6}
main.rvm .rvp{background:#f3f1f7;color:#4a445c;border:1px solid #e6e2ee}
main.rvm .rvbd{font-weight:600;border-radius:8px;padding:1px 8px}
main.rvm .rvbd.od{background:var(--badb);color:var(--bad)}
main.rvm .rvbd.sn{background:var(--warnb);color:var(--warn)}
main.rvm .rvbd.ft{background:#efedf4;color:#57506a}
main.rvm .rvbd.am{background:#eceef3;color:#3c4354}
main.rvm .dbt{grid-template-columns:repeat(2,minmax(0,1fr))}
main.rvm .rvhd .rvbd[style*="#2e9e5b"]{background:var(--okb)!important;color:var(--ok)}
main.rvm .rvhd .rvbd[style*="#9a8fb0"]{background:#efedf4!important;color:#57506a}
main.rvm .dbup .dl{display:inline-flex;align-items:center;gap:6px;width:auto;font-weight:600}
main.rvm .dbup .dl::before{content:"";flex:none;width:7px;height:7px;border-radius:50%;background:currentColor}
main.rvm .dbup .dl[style*="#d64545"]{background:var(--badb)!important;color:var(--bad)}
main.rvm .dbup .dl[style*="#e8952a"]{background:var(--warnb)!important;color:var(--warn)}
main.rvm .dbup .dl[style*="#d9b21f"]{background:#fbf3d3!important;color:#6f5600}
main.rvm .dbup .dl[style*="#2e9e5b"]{background:var(--okb)!important;color:var(--ok)}
@media (max-width:600px){main.rvm .rvhero{margin-top:12px;padding:18px 16px 14px;border-radius:16px}main.rvm .rvhero h1{font-size:22px}main.rvm .dbx .dbc{padding:14px}main.rvm .rvs>summary{padding:12px 14px}main.rvm .rvsb{padding:0 14px 14px}}
</style>`);
// العنوان والأزرار داخل شريط علوي واحد
const _q39v=vRV;vRV=function(){let h=_q39v.apply(this,arguments);if(h.includes('class="rvhero"'))return h;
 const i=h.indexOf('<div class="ph">');if(i<0)return h;const m=h.slice(i).match(/<div class="rvbar">[\s\S]*?<\/div>/);if(!m)return h;
 const j=h.indexOf(m[0],i)+m[0].length;return h.slice(0,i)+'<div class="rvhero">'+h.slice(i,j)+'</div>'+h.slice(j)};
// خلفية الصفحة تتغير بس في صفحة المراجعة
const _q39r=render;render=function(){const r=_q39r.apply(this,arguments);try{document.documentElement.classList.toggle('rvon',!!document.querySelector('main.rvm'))}catch(e){}return r};
// الاختبار الذاتي: مجموعة rvq
const _q39st=selftest2;selftest2=function(o,T){_q39st(o,T);const r={};try{const v=vRV();
 r.hero=v.includes('<div class="rvhero"><div class="ph">')&&/<div class="rvhero">[\s\S]*?<div class="rvbar">[\s\S]*?<\/div><\/div>/.test(v);
 r.once=(v.match(/class="rvhero"/g)||[]).length===1;const k=v.indexOf('class="rvhero"'),e=v.indexOf('<section class="dbx"');r.btns=k>=0&&e>k&&v.slice(k,e).includes('data-a="rvXls"')&&v.slice(k,e).includes('data-a="rvPrint"');
 r.css=!!document.getElementById('q39css');T('rvq',()=>vRV())}catch(e){r.err=e.message}o.rvq=r};

// q40.js (2026-12-20): المساعد بشكل احترافي (طلب نضال بعد ما عجبه تنسيق المراجعة في q39).
// تنسيق بس، بنفس لغة صفحة المراجعة: خلفية ناعمة، شريط علوي بنفسجي فيه العنوان والأقسام، بطاقات بيضاء.
// ما يغيّر أي بيانات ولا خطوات. الألوان من ألوان المحاكي (--plum, --pri, --tint)، وكل نص على خلفيته ≥ 4.5:1.
document.head.insertAdjacentHTML('beforeend',`<style id="q40css">
html.aion body{background:radial-gradient(1200px 440px at 50% -170px,rgba(107,63,182,.14),transparent 70%) no-repeat,linear-gradient(180deg,#f6f4fa,#f0eef5 900px) no-repeat;background-color:#f0eef5}
main.aim{--ai-line:#e5e1ee;--ai-sh:0 1px 2px rgba(30,27,46,.05),0 10px 28px -18px rgba(44,32,69,.30)}
main.aim .aihero{position:relative;isolation:isolate;overflow:hidden;margin:18px 0 16px;padding:22px 24px 18px;border-radius:18px;color:#fff;background:linear-gradient(135deg,#2c2045 0%,#3d2d61 55%,#55309a 100%);box-shadow:0 16px 34px -20px rgba(44,32,69,.75)}
main.aim .aihero::before,main.aim .aihero::after{content:"";position:absolute;z-index:-1;border-radius:50%;pointer-events:none}
main.aim .aihero::before{width:360px;height:360px;inset-inline-end:-120px;top:-190px;background:radial-gradient(closest-side,rgba(255,255,255,.15),transparent)}
main.aim .aihero::after{width:280px;height:280px;inset-inline-start:-100px;bottom:-170px;background:radial-gradient(closest-side,rgba(240,180,60,.18),transparent)}
main.aim .aihero .ph{margin:0}
main.aim .aihero h1{color:#fff;font-size:26px}
main.aim .aihero .sub{color:rgba(255,255,255,.82);margin-top:6px;max-width:66ch}
main.aim .aihero .seg.lbt{display:inline-flex;flex-wrap:wrap;gap:4px;margin:16px 0 0;padding:4px;background:rgba(255,255,255,.10);border:1px solid rgba(255,255,255,.18);border-radius:12px}
main.aim .aihero .seg.lbt button{background:transparent;color:#fff;border:0;border-radius:9px;padding:7px 16px;min-height:36px;font-weight:600;text-align:center;justify-content:center}
main.aim .aihero .seg.lbt button:hover{background:rgba(255,255,255,.14)}
main.aim .aihero .seg.lbt button.on{background:#fff;color:#2c2045}
main.aim .aihero .seg.lbt button:focus-visible{outline:2px solid #f0b43c;outline-offset:2px}
main.aim .lbq,main.aim>.card,main.aim #aires>.card,main.aim .lbg,main.aim #ai2{background:#fff;border:1px solid var(--ai-line);border-radius:16px;box-shadow:var(--ai-sh)}
main.aim .lbq{padding:16px 18px;margin:0 0 16px}
main.aim>.card,main.aim #aires>.card,main.aim #ai2{padding:16px 18px;margin:0 0 14px}
main.aim .lbg{padding:14px 18px;margin:0 0 14px}
main.aim .lbq .lbl,main.aim .lbg>h3,main.aim>.card>h3,main.aim #aires>.card>h3,main.aim #ai2>h3,main.aim .lbh{display:flex;align-items:center;gap:8px;color:var(--ink)}
main.aim .lbq .lbl,main.aim .lbg>h3,main.aim>.card>h3,main.aim #aires>.card>h3,main.aim #ai2>h3{font-size:15px;margin:0 0 10px}
main.aim .lbq .lbl::before,main.aim .lbg>h3::before,main.aim>.card>h3::before,main.aim #aires>.card>h3::before,main.aim #ai2>h3::before,main.aim .lbh::before{content:"";flex:none;width:4px;height:16px;border-radius:2px;background:var(--pri)}
main.aim .lbg>h3 small{color:var(--mut);font-weight:600}
main.aim .srch{max-width:none;min-height:50px;border:1.5px solid #d9d1e8;border-radius:12px;padding:0 14px;background:#fff}
main.aim .srch:focus-within{outline:0;border-color:var(--pri);box-shadow:0 0 0 4px rgba(107,63,182,.14)}
main.aim .srch svg{color:var(--pri)}
main.aim .srch input{padding:12px 0}
main.aim .lbs{gap:8px}
main.aim .lbs .chip.n{background:#f5f2fb;color:#4f2c8f;border:1px solid #e6dff3;padding:4px 12px}
main.aim .lbs .chip.n:hover{background:#ece4f8;border-color:#d6c8ee}
main.aim .card.lbhit{border-inline-start:4px solid var(--pri)}
main.aim details{background:#faf9fc;border-color:#ebe7f2;border-radius:10px}
main.aim details[open]{background:#fff}
main.aim .lr .b:not(.pri){background:#fff;color:var(--pri);border:1px solid #d9cfea;border-radius:9px;font-weight:600}
main.aim .lr .b:not(.pri):hover{background:var(--tint);border-color:#c4b2e6}
main.aim .lr .b.pri{border-radius:9px}
main.aim .lbhit .lr .lnk{display:inline-block;background:#f5f2fb;border:1px solid #e6dff3;border-radius:999px;padding:3px 12px;color:#4f2c8f;text-decoration:none;font-weight:600}
main.aim .lbhit .lr .lnk:hover{background:#ece4f8}
main.aim .aist{list-style:none;counter-reset:aist;padding:0;margin:14px 0}
main.aim .aist>li{counter-increment:aist;position:relative;padding-inline-start:44px;margin:0 0 16px}
main.aim .aist>li::before{content:counter(aist);position:absolute;inset-inline-start:0;top:2px;width:30px;height:30px;border-radius:50%;background:var(--pri);color:#fff;display:grid;place-items:center;font-weight:700;font-size:14px;line-height:1}
main.aim .aist>li:not(:last-child)::after{content:"";position:absolute;inset-inline-start:14px;top:38px;bottom:-14px;width:2px;border-radius:1px;background:#e6dff3}
main.aim>p>.lnk{display:inline-flex;align-items:center;gap:6px;background:#fff;border:1px solid var(--ai-line);border-radius:999px;padding:5px 14px;color:var(--pri);text-decoration:none;font-weight:600;box-shadow:var(--ai-sh)}
main.aim>p>.lnk:hover{background:var(--tint)}
main.aim>.seg{gap:6px;margin:0 0 14px}
main.aim>.seg button{border-radius:999px;border:1px solid #ddd5ec;background:#fff;color:var(--ink);padding:5px 14px;min-height:34px}
main.aim>.seg button:hover{background:#f6f2fc}
main.aim>.seg button.on{background:var(--pri);border-color:var(--pri);color:#fff}
main.aim>p.sub{color:var(--mut)}
main.aim .tpg{gap:12px}
main.aim .tpg button{position:relative;overflow:hidden;border:1px solid var(--ai-line);border-radius:14px;box-shadow:var(--ai-sh);padding:14px 16px;transition:transform .15s,box-shadow .15s,border-color .15s}
main.aim .tpg button::before{content:"";position:absolute;inset-block:0;inset-inline-start:0;width:4px;background:var(--pri);opacity:0;transition:opacity .15s}
main.aim .tpg button:hover{transform:translateY(-2px);border-color:#cdbfe6;box-shadow:0 14px 28px -18px rgba(44,32,69,.5)}
main.aim .tpg button:hover::before,main.aim .tpg button:focus-visible::before{opacity:1}
main.aim .tpg button b{color:var(--ink)}
main.aim .tpg small{color:var(--mut)}
main.aim>.card>.libm{padding:0;margin:0;max-width:none}
main.aim>.card>.libm>.card{border:0;box-shadow:none;background:none;padding:0;margin:0}
main.aim .card input:not([type=checkbox]):not([type=radio]),main.aim .card select,main.aim #ai2 textarea{border:1.5px solid #d9d1e8;border-radius:10px;background:#fff}
main.aim .card input:not([type=checkbox]):not([type=radio]):focus,main.aim .card select:focus,main.aim #ai2 textarea:focus{outline:0;border-color:var(--pri);box-shadow:0 0 0 4px rgba(107,63,182,.14)}
main.aim #ai2{background:linear-gradient(180deg,#f8f5fe,#fff 140px);border-inline-start:4px solid var(--pri)}
main.aim #ai2 textarea{padding:10px 12px;min-height:90px}
main.aim .ai2a:not(:empty){background:#faf9fc;border:1px solid #efecf5;border-radius:12px;padding:12px 14px}
main.aim #aiprev{background:#ece9f3;border-radius:16px;padding:18px;margin:0 0 14px}
main.aim #aiprev .ltr{box-shadow:0 12px 28px -16px rgba(30,27,46,.45)}
@media (max-width:600px){main.aim .aihero{margin-top:12px;padding:18px 16px 14px;border-radius:16px}main.aim .aihero h1{font-size:22px}main.aim .aihero .seg.lbt{display:grid;grid-template-columns:repeat(auto-fit,minmax(92px,1fr))}main.aim .aihero .seg.lbt button{padding:6px 8px}main.aim .lbq,main.aim>.card,main.aim #aires>.card,main.aim .lbg,main.aim #ai2{padding:14px}main.aim #aiprev{padding:10px}}
</style>`);
// العنوان والأقسام داخل شريط علوي واحد، وكلاس للصفحة
const _q40v=vAI;vAI=function(){let h=_q40v.apply(this,arguments);if(h.includes('class="aihero"'))return h;
 h=h.replace('<main id="mn" class="libm">','<main id="mn" class="libm aim">');
 const i=h.indexOf('<div class="ph">'),k=h.indexOf('<div class="seg lbt"',i);if(i<0||k<0)return h;const e=h.indexOf('</div>',k)+6;
 return h.slice(0,i)+'<div class="aihero">'+h.slice(i,e)+'</div>'+h.slice(e)};
// خلفية الصفحة تتغير بس في صفحة المساعد
const _q40r=render;render=function(){const r=_q40r.apply(this,arguments);try{document.documentElement.classList.toggle('aion',!!document.querySelector('main.aim'))}catch(e){}return r};
// الاختبار الذاتي: مجموعة aih
const _q40st=selftest2;selftest2=function(o,T){_q40st(o,T);const r={},sv=[AIV,AIQ,AIJ,AIDOC];try{
 r.views=['find','paths','docs','calc'].every(v=>{AIV=v;AIJ=null;AIDOC=null;const h=vAI();return h.includes('<main id="mn" class="libm aim">')&&/<div class="aihero"><div class="ph">[\s\S]*?<div class="seg lbt"[\s\S]*?<\/div><\/div>/.test(h)&&(h.match(/class="aihero"/g)||[]).length===1});
 AIV='paths';AIJ='hire_saudi';r.path=vAI().includes('class="aist"');r.css=!!document.getElementById('q40css');T('aih',()=>{AIV='find';return vAI()})
}catch(e){r.err=e.message}finally{[AIV,AIQ,AIJ,AIDOC]=sv}o.aih=r};

// q41.js (2026-12-20): وضع الإنجليزي: نماذج المساعد السبعة، والمواد النظامية اللي يستخدمها المحاكي (37 مادة من نظام العمل).
// طلب نضال: «المستندات نماذج المساعد فقط، والمواد الخيار أ». ترجمة غير رسمية للتدريب، والنص الرسمي هو العربي (يظهر بزر).
// في الوضع العربي ما يتغير شي. أسماء الموظفين والمهن الوهمية تطلع بالإنجليزي داخل النماذج فقط.
document.head.insertAdjacentHTML('beforeend',`<style id="q41css">.enxn{font-size:12.5px;color:var(--mut);margin:8px 0 0}.enxa{margin-top:10px;border:0;background:none;padding:0}.enxa>summary{cursor:pointer;color:var(--pri);font-weight:600;min-height:auto}.artx.enx{line-height:1.75}html[dir=ltr] .ltr[dir=ltr]{direction:ltr;unicode-bidi:isolate;text-align:start}html[dir=ltr] .ltr[dir=ltr] p{text-align:start!important}.ltr[dir=ltr] h4{text-align:center}html:not([dir=ltr]) :is(#aiprev,#ov .libm)>.ltr:not([dir]){direction:rtl}</style>`);
const ENX_ON=()=>!!EN_FULL;
const ENX_NAME={"عبدالرحمن فيصل المطيري":"Abdulrahman Faisal Al-Mutairi","أحمد السيد عبدالرحمن":"Ahmed El-Sayed Abdelrahman","خالد سعد الدوسري":"Khalid Saad Al-Dosari","نورة محمد الشهري":"Noura Mohammed Al-Shehri","سلمان علي الغامدي":"Salman Ali Al-Ghamdi","ريم خالد العتيبي":"Reem Khalid Al-Otaibi","عبدالكريم حسين":"Abdulkarim Hussain","جوزيف سانتوس":"Joseph Santos","راجيش كومار":"Rajesh Kumar","سوريش بابو":"Suresh Babu","محمد عرفان":"Mohammed Irfan","رامي يوسف":"Rami Youssef","تشانغ وي":"Zhang Wei","ساجد خان":"Sajid Khan","مارك ريس":"Mark Reyes","ليو يانغ":"Liu Yang","وانغ لي":"Wang Li","أنت (المتدرب)":"You (trainee)","أنت (مسؤول العلاقات الحكومية)":"You (Government Relations Officer)","فهد ناصر القحطاني":"Fahad Nasser Al-Qahtani","لمى عبدالله الحربي":"Lama Abdullah Al-Harbi"};
const ENX_PROF={"مدير موارد بشرية":"HR Manager","محاسب":"Accountant","أخصائي سلامة مهنية":"Occupational Safety Specialist","مندوب علاقات حكومية":"Government Relations Representative","مهندس ميكانيكي":"Mechanical Engineer","مهندس كهربائي":"Electrical Engineer","فني لحام":"Welding Technician","سائق معدات ثقيلة":"Heavy Equipment Driver","مهندس":"Engineer","فني كهرباء":"Electrician","عامل":"Laborer","سباك صناعي":"Industrial Plumber","فني تكييف":"HVAC Technician","مشرف موقع":"Site Supervisor","فني أجهزة دقيقة":"Precision Instruments Technician","مساح":"Surveyor"};
const ENX_EST={"المنشأة (أ)":"Establishment A","المنشأة":"The establishment","شركة أركافي العربية للعبوات البلاستيكية ذ.م.م":"Arkavi Arabia Plastic Packaging Co. LLC"};
const enxTr=s=>{try{const r=enT(s);return r&&r!==s?r:''}catch(e){return ''}};
const enxName=n=>ENX_NAME[n]||n,enxProf=p=>ENX_PROF[p]||enxTr(p)||p,enxEst=()=>{const n=aiEst();return ENX_EST[n]||enxTr(n)||n};
const ENX_OCC={"أول مرة":"first time","ثاني مرة":"second time","ثالث مرة":"third time","رابع مرة":"fourth time"},ENX_KIND={"متصل":"consecutive","متقطع":"intermittent"};
const ENX_T={warn:"Written warning",absence:"Absence warning before dismissal",invest:"Investigation record",decision:"Penalty decision",notice:"Contract termination notice",resign:"Reply to a resignation request",cert:"Service certificate"};
const ENX_B={
 warn:d=>["We inform you that it has been established that you committed the following violation: "+d.viol+" ("+(ENX_OCC[d.occ]||d.occ)+").","Based on the establishment's approved Work Regulations, the following penalty has been imposed: "+d.pen+".","We expect you to comply with the work rules and instructions. Repeating the violation will expose you to a stricter penalty under the Regulations.","You may file a written grievance within thirty days, excluding official holidays, from the date you are notified of this decision (Article 72 of the Labor Law)."],
 absence:d=>["We inform you that you have been absent from work without a legitimate reason since "+d.from+" for ("+(d.days||"....")+") days of "+(ENX_KIND[d.kind]||d.kind)+" absence.","We warn you that if your absence exceeds "+(d.kind==="متقطع"?"thirty days within one contractual year":"fifteen consecutive days")+", the establishment may terminate the employment contract without an award, notice or compensation, after giving you the chance to state your reasons for objecting, under paragraph (7) of Article (80) of the Labor Law.","Please resume work immediately and submit any acceptable excuse you may have."],
 invest:d=>["Under Article (71) of the Labor Law, the employee was notified in writing of the allegation against him, namely: "+d.viol+".","He was questioned, his statements were heard and his defense was recorded. His statements were: "+(d.stmt||"................................")+".","Result of the investigation: "+(d.res||"................................")+".","Investigation committee members: "+(d.members||"................................")+".","This record is kept in the employee's file."],
 decision:d=>["Following the investigation with you on "+d.inv+", and as the following violation was established: "+d.viol+",","it has been decided to impose the following penalty: "+d.pen+", in accordance with the establishment's approved Work Regulations.","You may file a written grievance within thirty days, excluding official holidays, from the date you are notified. If the grievance is rejected or not decided in writing within fifteen days, you may object before the Labor Court within thirty days, excluding official holidays (Article 72 of the Labor Law)."],
 notice:d=>{const e=aiAddDays(d.date,d.days);return ["We notify you of the establishment's wish to end the open-ended employment contract concluded with you, for the following reason: "+d.reason+".","This notice runs for ("+(d.days||"60")+") days from the date you receive it"+(e?", ending on "+e:"")+", in accordance with Article (75) of the Labor Law.","All your statutory dues will be paid within one week of the end of the contractual relationship (Article 88)."]},
 resign:d=>d.dec==="تأجيل"?["With reference to the resignation request you submitted on "+d.req+",","we inform you that its acceptance has been postponed for ("+Math.min(60,+d.post||0)+") days in the interest of work, for the following reasons: "+d.why+".","The postponement period is counted from the date you receive this explanation, and the contract remains in force during it, in accordance with Article (79 bis) of the Labor Law."]:["With reference to the resignation request you submitted on "+d.req+",","we inform you that the resignation has been accepted. The employment contract ends on the date of this acceptance, in accordance with Article (79 bis) of the Labor Law.","All your dues will be paid within two weeks (Article 88)."],
 cert:d=>[enxEst()+" certifies that the above-named employee worked for it as "+enxProf(d.prof)+" from "+d.join+" to "+d.end+".","His last monthly wage was "+(+d.wage>0?aiN(+d.wage)+" SAR":"....")+".","This certificate is issued at his request, free of charge, in accordance with Article (64) of the Labor Law."]};
function enxLetter(t,d){const B=(ENX_B[t.id]||t.b)(d);
 return `<div class="ltr" dir="ltr" lang="en"><div class="lth"><b>${esc(enxEst())}</b>${S.est&&S.est.cr?`<span>CR No.: ${esc(S.est.cr)}</span>`:''}<span>Date: ${esc(d.date||'')}</span></div><h4>${esc(ENX_T[t.id]||t.t)}</h4>
 <p>Mr./Ms.: <b>${esc(enxName(d.name))}</b>, ID or Iqama No.: ${esc(d.idn)}, Occupation: ${esc(enxProf(d.prof))}</p>${B.map(x=>`<p>${esc(x)}</p>`).join('')}
 <div class="lts"><p>Responsible manager: ........................ Signature: ............ Stamp</p>${t.id!=='cert'?'<p>Original received by: ........................ Date: ............</p>':''}</div><p class="ltn">Guidance template from the platforms simulator; review it before use. Unofficial English version for training; official letters are issued in Arabic.</p></div>`}
const _q41L=aiLetter;aiLetter=function(t,d){return ENX_ON()?enxLetter(t,d):_q41L.apply(this,arguments)};
const _q41X=aiText;aiText=function(){if(!ENX_ON())return _q41X.apply(this,arguments);const t=AIT.find(x=>x.id===AIDOC),d=aiTplData(t);
 return [enxEst(),'Date: '+d.date,ENX_T[t.id]||t.t,'Mr./Ms.: '+enxName(d.name)+', ID or Iqama No.: '+d.idn+', Occupation: '+enxProf(d.prof),...(ENX_B[t.id]||t.b)(d),'Responsible manager: ........ Signature: ........ Stamp'].join('\n')};
document.addEventListener('change',e=>{const el=e.target;if(!ENX_ON()||!el||el.id!=='aiemp'||!AIDOC)return;const F=AIF[AIDOC];if(!F)return;let ch=0;
 if(F.name&&ENX_NAME[F.name]){F.name=ENX_NAME[F.name];ch=1}if(F.prof&&ENX_PROF[F.prof]){F.prof=ENX_PROF[F.prof];ch=1}if(ch)render()});
// ---- المواد النظامية (37 مادة من نظام العمل كما في المكتبة) ----
const ENX_ART={
"2":"The following words and expressions, wherever they appear in this Law, have the meanings shown next to them, unless the context requires otherwise:\n- Ministry: the Ministry of Human Resources and Social Development.\n- Minister: the Minister of Human Resources and Social Development.\n- Labor Office: the administrative body in charge of labor affairs within the geographic area set by a decision of the Minister.\n- Employer: any natural or legal person who employs one or more workers for a wage.\n- Worker: any natural person, male or female, who works for the benefit of an employer and under his management or supervision for a wage, even if away from his direct supervision.\n- Juvenile: a person who has completed fifteen years of age and has not reached eighteen.\n- Work: the effort exerted in all human activities in performance of an employment contract (written or unwritten), regardless of its nature or type, whether industrial, commercial, agricultural, technical or other, physical or mental.\n- Original work: for individuals, the subject of their usual activity; for establishments, the work for which the establishment was set up as stated in its memorandum of association, its concession contract (if it is a concession company) or the commercial register.\n- Temporary work: work that by its nature falls within the employer's activity and whose completion requires a specific period, or that concerns a specific job and ends with it, and in both cases does not exceed ninety days.\n- Casual work: work that by its nature does not fall within the employer's usual activity and whose performance does not take more than ninety days.\n- Seasonal work: work performed in known periodic seasons.\n- Part-time work: work performed by a worker who is not full-time, for working hours less than half of the establishment's usual daily working hours, whether he works daily or on some days of the week.\n- Continuous service: the worker's uninterrupted service with the same employer or his legal successor from the date the service started. Service is considered continuous in the following cases: 1. Leaves and holidays prescribed by law. 2. The period of absence to sit for examinations as provided in this Law. 3. The worker's absences from work without pay that do not exceed twenty intermittent days during the work year.\n- Outsourcing: the service of providing a worker to work for someone other than the employer, through an establishment licensed for this purpose.\n- Resignation: the worker's written expression, without coercion, of his wish to end a fixed-term employment contract, without making it subject to a restriction or condition, and the employer's acceptance of it.\n- Basic wage: everything given to the worker for his work under a written or unwritten employment contract, whatever the type of wage or the method of payment, plus periodic increments.\n- Actual wage: the basic wage plus all other increases due to the worker for an effort he exerts at work or risks he faces in performing his work, or that are decided for him under the employment contract or the Work Regulations, including: 1- Commission, or a percentage of sales or profits, paid for what he markets, produces or collects, or for increasing or improving production. 2- Allowances the worker earns for the effort he exerts or the risks he faces in performing his work. 3- Increases granted according to the cost of living or to meet family burdens. 4- Grant or bonus: what the employer gives the worker, and what is paid to him as a reward for his honesty, competence and the like, if it is stated in the employment contract or the establishment's Work Regulations, or is customarily granted so that workers consider it part of the wage, not a donation. 5- In-kind benefits: those the employer undertakes to provide to the worker for his work, as stated in the employment contract or the Work Regulations. They are valued at a maximum equal to two months' basic wage for each year, unless the employment contract or the Work Regulations value them higher.\n- Wage: the actual wage.\n- Establishment: every project managed by a natural or legal person that employs one or more workers for a wage of any kind.\n- Month: thirty days, unless otherwise stated in the employment contract or the Work Regulations.\n- Regulations: the Implementing Regulations of this Law.",
"13":"1. Every employer must prepare Work Regulations for his establishment according to the model prepared by the Ministry; the Minister may grant exemptions from this.\n2. The employer may include additional terms and provisions in the Regulations, provided they do not conflict with this Law, its Implementing Regulations and the decisions issued to implement it.\n3. The employer must announce the Work Regulations and any amendment to them in a visible place in the establishment, or by any other means that ensures those subject to them know their provisions.",
"37":"The employment contract of a non-Saudi must be written and for a fixed term. If the contract does not state its term, its term is one year from the date the worker actually starts work. If the work continues after this term ends, the contract is considered renewed for a similar period.",
"40":"1. The employer bears the fees for recruiting a non-Saudi worker, the fees for the iqama and the work permit and their renewal, any fines for delays caused by the employer, the fees for changing occupation, exit and re-entry, and the worker's ticket back to his home country after the relationship between the two parties ends.\n2. The worker bears the costs of returning to his country if he is unfit for work or if he wishes to return without a legitimate reason.\n3. The employer bears the fees for transferring the services of a worker who wishes to transfer his services to him.\n4. The employer bears the expenses of preparing the worker's body and transporting it to the place where the contract was concluded or from which the worker was recruited, unless he is buried in the Kingdom with his family's consent. The employer is exempted if the General Organization for Social Insurance undertakes this.",
"53":"If the worker is on probation, this must be stated explicitly in the employment contract and its period clearly specified, provided that the total period does not in any case exceed one hundred and eighty days. The Regulations set out the related provisions, including the leaves that are not counted in the period. Either party may terminate the contract during this period.",
"54":"A worker may not be placed on probation more than once with the same employer. As an exception, the two parties may agree in writing to subject the worker to another probation period, provided it is in a different occupation or work, or that at least six months have passed since the end of the worker's relationship with the employer. If the contract is terminated during the probation period, neither party is entitled to compensation, nor is the worker entitled to an end-of-service award for it.",
"55":"1. A fixed-term employment contract ends when its term expires. If both parties continue to perform it, the contract is considered renewed for an indefinite period, taking into account Article (37) of this Law for non-Saudis.\n2. If the fixed-term contract includes a clause renewing it for a similar or specified period, it is renewed for the agreed period. If it is renewed three consecutive times, or the original term plus the renewals reaches four years, whichever is less, and the parties continue to perform it, the contract becomes an open-ended contract.",
"64":"When the employment contract ends, the employer must:\n1. Give the worker, at his request, a service certificate free of charge, stating the date he joined, the date his relationship ended, his occupation and his last wage. The employer may not include in the certificate anything that may harm the worker's reputation or reduce his job opportunities.\n2. Return to the worker all certificates or documents he deposited with him.",
"69":"A worker may not be charged with a violation discovered more than thirty days earlier. Nor may a disciplinary penalty be imposed more than thirty days after the investigation of the violation is completed and the violation is proven against the worker.",
"70":"A disciplinary penalty may not be imposed on a worker for something he committed outside the workplace, unless it is related to the work, the employer or the responsible manager. Nor may the worker be fined for a single violation more than five days' wage, nor may more than one penalty be imposed for a single violation, nor may more than five days' wage per month be deducted from his wage to pay fines imposed on him, nor may his suspension from work without pay exceed five days per month.",
"71":"A disciplinary penalty may not be imposed on a worker until he has been notified in writing of the allegation against him, questioned, and his defense heard, and this is recorded in a report kept in his personal file. Questioning may be oral for minor violations whose penalty does not exceed a warning or a fine of no more than one day's wage, provided this is recorded in the report.",
"72":"The worker must be notified in writing of the decision to impose a penalty on him. If he refuses to receive it or is absent, the notice is sent by registered mail to the address in his file. He may file a written grievance with the competent body at the employer within thirty days, excluding official holidays, from the date he is notified of the decision. If his grievance is rejected or not decided in writing within fifteen days of submitting it, he may object to the penalty decision before the labor courts within thirty days, excluding official holidays, from the date his grievance was rejected or the period for deciding it ended, whichever comes first.",
"74":"The employment contract ends in any of the following cases:\n1. If the two parties agree to end it, provided the worker's consent is in writing.\n2. If the term specified in the contract ends, unless the contract has been explicitly renewed in accordance with this Law, in which case it continues until its term.\n3. By the will of either party in open-ended contracts, in accordance with Article (75) of this Law.\n3 (bis). Resignation.\n4. The worker reaching retirement age as provided in the Social Insurance Law, unless the two parties agree to continue working after this age.\n5. Force majeure.\n6. The final closure of the establishment.\n7. Ending the activity in which the worker works, unless otherwise agreed.\n7 (bis). A decision or a final judgment of the competent court ending the worker's contract in any bankruptcy proceedings opened under the Bankruptcy Law.\n8. Any other case provided for in another law.",
"75":"1- If the contract is open-ended and the wage is paid monthly, either party may terminate it for a legitimate reason, as follows:\na- If the termination is by the worker, he must give the employer written notice at least thirty days before the termination date.\nb- If the termination is by the employer, he must give the worker written notice at least sixty days before the termination date.\n2- If the contract is open-ended and the wage is not paid monthly, the party terminating the contract for a legitimate reason, whether the worker or the employer, must give the other party written notice at least thirty days before the termination date.",
"76":"If the party who terminated an open-ended contract did not observe the notice period set in Article (75) of this Law, he must pay the other party, for the notice period, an amount equal to the worker's wage for the same period, unless the two parties agree on more.",
"77":"Unless the contract includes specific compensation for its termination by either party for an illegitimate reason, the party harmed by the termination is entitled to compensation as follows:\n1. Fifteen days' wage for each year of the worker's service, if the contract is open-ended.\n2. The wage for the remaining period of the contract, if the contract is fixed-term.\n3. The compensation referred to in paragraphs (1) and (2) of this Article must not be less than two months' wage of the worker.",
"79":"The employment contract does not end with the death of the employer, unless his person was a consideration in concluding the contract. It ends with the death of the worker or his inability to perform his work, based on a medical certificate approved by the authorized health authorities or by the authorized physician appointed by the employer.",
"79م":"1. A resignation request is considered accepted if thirty days pass after its submission without a reply from the employer. The employer may postpone accepting the resignation request for no more than sixty days if the interest of work requires it, by a written, reasoned explanation given to the worker, provided the postponement is made before the thirty days referred to in this paragraph end. The postponement period is counted from the date the explanation is given to the worker.\n2. The employment contract ends by resignation on the date the employer accepts it, or when the thirty days referred to in paragraph (1) of this Article pass without a reply from the employer, or when the postponement period referred to in paragraph (1) of this Article passes.\n3. The worker may withdraw the resignation request within no more than seven days from the date of submitting it, unless the employer accepted it before the withdrawal.\n4. A deferred date may not be set in the resignation request.\n5. The employment contract remains in force during the resignation request period, and both parties must perform all the obligations arising from it during this period.\n6. A worker whose contract ended by resignation is entitled to all his rights under this Law.",
"80":"The employer may not terminate the contract without an award, notice or compensation to the worker, except in the following cases, provided he gives the worker the chance to state his reasons for objecting to the termination:\n1. If the worker assaults the employer, the responsible manager, or one of his superiors or subordinates during work or because of it.\n2. If the worker does not perform the essential obligations arising from the employment contract, does not obey legitimate orders, or deliberately disregards the instructions on the safety of work and workers that the employer has announced in a visible place, despite a written warning.\n3. If it is proven that the worker behaved badly or committed an act that breaches honor or integrity.\n4. If the worker deliberately commits any act or omission intended to cause material loss to the employer, provided the employer reports the incident to the competent authorities within twenty-four hours of learning of it.\n5. If it is proven that the worker used forgery to obtain the job.\n6. If the worker is appointed on probation.\n7. If the worker is absent without a legitimate reason for more than thirty days during one contractual year or more than fifteen consecutive days, provided the dismissal is preceded by a written warning from the employer to the worker after twenty days of absence in the first case and ten days of absence in the second case.\n8. If it is proven that the worker exploited his position illegitimately to obtain personal results and gains.\n9. If it is proven that the worker disclosed the industrial or commercial secrets of the work he does.",
"81":"The worker may leave work without notice while keeping all his statutory rights in any of the following cases:\n1. If the employer does not fulfill his essential contractual or statutory obligations toward the worker.\n2. If it is proven that the employer or his representative deceived the worker at the time of contracting regarding the terms and conditions of work.\n3. If the employer assigns him, without his consent, work that differs essentially from the agreed work, contrary to Article (60) of this Law.\n4. If the employer, a member of his family or the responsible manager commits a violent assault or immoral conduct toward the worker or a member of his family.\n5. If the treatment by the employer or the responsible manager shows cruelty, injustice or insult.\n6. If there is a serious danger at the workplace threatening the worker's safety or health, provided the employer knew of it and did not take measures indicating its removal.\n7. If the employer or his representative, through his actions, and especially through unfair treatment or violating the terms of the contract, pushed the worker to appear to be the one who ended the contract.",
"84":"When the employment relationship ends, the employer must pay the worker an award for his period of service, calculated on the basis of half a month's wage for each of the first five years and one month's wage for each of the following years. The last wage is the basis for calculating the award, and the worker is entitled to an award for parts of a year in proportion to the time he spent working in it.",
"85":"If the employment relationship ends because of the worker's resignation, he is entitled to one third of the award after service of no less than two consecutive years and no more than five years, to two thirds if his service exceeds five consecutive years but is less than ten years, and to the full award if his service reaches ten years or more.",
"87":"As an exception to Article (85) of this Law, the full award is due if the worker leaves work as a result of force majeure beyond his control. It is also due to a female worker who ends the contract within six months from the date of her marriage contract or within three months from the date of giving birth.",
"88":"When the worker's service ends, the employer must pay his wage and settle his dues within one week at most from the date the contractual relationship ends. If the worker is the one who ended the contract, the employer must settle his dues in full within no more than two weeks. The employer may deduct any debt due to him because of the work from the amounts due to the worker.",
"92":"No amount may be deducted from the worker's wage for private rights without his written consent, except in the following cases:\n1. Recovering the employer's loans, provided the deduction does not exceed 10% of the worker's wage.\n2. Social insurance contributions and any other contributions due from the worker and prescribed by law.\n3. The worker's contributions to the savings fund and loans due to the fund.\n4. Installments of any project by the employer to build housing for the workers' ownership, or any other benefit.\n5. Fines imposed on the worker for violations he commits, and the amount deducted for what he damaged.\n6. Recovering a debt in execution of a court judgment, provided the monthly deduction for it does not exceed a quarter of the worker's due wage, unless the judgment states otherwise. Alimony debt is recovered first, then debt for food, clothing and housing, before other debts.",
"93":"In all cases, the deducted amounts may not exceed half of the worker's due wage, unless the Labor Court finds that a higher deduction is possible, or finds that the worker needs more than half of his wage; in the latter case the worker is not given more than three quarters of his wage, whatever the case.",
"98":"A worker may not actually work more than eight hours a day if the employer adopts the daily standard, or more than forty-eight hours a week if he adopts the weekly standard. Actual working hours are reduced during the month of Ramadan for Muslims so that they do not exceed six hours a day or thirty-six hours a week.",
"101":"Working hours and rest periods during the day are organized so that the worker does not work more than five consecutive hours without a period for rest, prayer and meals of no less than half an hour each time during the total working hours, and so that the worker does not stay at the workplace more than twelve hours a day.",
"104":"1. Friday is the weekly rest day for all workers. After notifying the competent labor office, the employer may replace this day for some of his workers with any day of the week, and must enable them to perform their religious duties. The weekly rest day may not be compensated with cash.\n2. The weekly rest day is with full pay and is no less than twenty-four consecutive hours.",
"107":"1. The employer must pay the worker an additional wage for overtime hours equal to the hourly wage plus 50% of his basic wage. With the worker's consent, the employer may grant the worker paid compensatory leave days instead of the wage due for the overtime hours. The Regulations set out the related provisions.\n2. If work in the establishment is based on the weekly standard of working hours, the hours exceeding the hours of this standard are considered overtime hours.\n3. All working hours performed on holidays and Eids are considered overtime hours.",
"109":"1. The worker is entitled each year to annual leave of no less than twenty-one days, increased to no less than thirty days if the worker has spent five continuous years in the employer's service. The leave is paid, with the pay given in advance.\n2. The worker must take his leave in the year it is due and may not waive it or receive cash in lieu of taking it during his service. The employer may set the dates of these leaves according to work requirements, or grant them in rotation to keep the work running, and must notify the worker of the date set for his leave sufficiently in advance, no less than thirty days.",
"111":"The worker is entitled to be paid for the leave days due if he leaves work before using them, for the period for which he did not take leave. He is also entitled to leave pay for parts of a year in proportion to the time he spent working in it.",
"113":"Taking into account the leaves of the working woman set in this Law, the worker is entitled to fully paid leave of five days upon his marriage or upon the death of his spouse or one of his ascendants or descendants, and of three days upon the death of a brother or sister, all counted from the date of the event; and of three days upon the birth of his child, within seven days from the date of birth. The employer may ask for documents supporting these cases.",
"114":"The worker is entitled to paid leave of no less than ten days and no more than fifteen days, including the Eid al-Adha holiday, to perform Hajj once during his service if he has not performed it before. To be entitled to this leave, the worker must have spent at least two continuous years working for the employer. The employer may set the number of workers granted this leave each year according to work requirements.",
"117":"A worker whose illness is proven is entitled to sick leave with pay for the first thirty days, with three quarters of the pay for the following sixty days, and without pay for the next thirty days within one year, whether these leaves are continuous or intermittent. One year means the year starting from the date of the first sick leave.",
"151":"1. A working woman is entitled to fully paid maternity leave of twelve weeks, of which the six weeks following delivery are mandatory; she may distribute the remaining six weeks as she wishes, starting from four weeks before the expected date of delivery. The expected date of delivery is set by a medical certificate certified by a health authority. If the remaining leave is less than six weeks because delivery was later than expected, the period completing it is counted as unpaid leave. In all cases, the working woman may extend this leave by one month without pay.\n2. A working woman who gives birth to a sick child or a child with a disability whose health condition requires a constant companion is entitled to fully paid leave of one month starting after the end of the maternity leave, and may extend it by one month without pay.",
"155":"The employer may not dismiss a female worker or warn her of dismissal during her pregnancy or maternity leave, including the period of her illness arising from either of them, provided the illness is proven by an approved medical certificate and her absence does not exceed one hundred and eighty days in a year, whether continuous or intermittent."};
const ENX_ORD={"الأول":"One","الثاني":"Two","الثالث":"Three","الرابع":"Four","الخامس":"Five","السادس":"Six","السابع":"Seven","الثامن":"Eight","التاسع":"Nine","العاشر":"Ten","الحادي عشر":"Eleven","الثاني عشر":"Twelve","الثالث عشر":"Thirteen","الرابع عشر":"Fourteen","الخامس عشر":"Fifteen","السادس عشر":"Sixteen"};
const enxPart=s=>String(s||'').trim().replace(/^الباب\s+(.+)$/,(m,o)=>'Part '+(ENX_ORD[o.trim()]||o)).replace(/^الفصل\s+(.+)$/,(m,o)=>'Chapter '+(ENX_ORD[o.trim()]||o));
const enxK=k=>String(k).replace(/م(\d?)$/,(m,d)=>' bis'+(d?' '+d:''));
const _q41AL=lbArtLabel;lbArtLabel=function(src,k){if(!ENX_ON())return _q41AL.apply(this,arguments);return src==='law'?'Article '+enxK(k)+' (Labor Law)':src==='reg'?'Article '+enxK(k)+' (Implementing Regulations)':'Article '+k+' (Inspection)'};
const _q41AB=lbArtBody;lbArtBody=function(src,a){let h=_q41AB.apply(this,arguments);if(!ENX_ON()||!a)return h;
 const en=src==='law'?ENX_ART[a.k]:null;
 if(a.b)h=h.replace(/^<p class="sub">[^<]*<\/p>/,`<p class="sub">${esc(enxPart(a.b))}${a.f?' · '+esc(enxPart(a.f)):''}</p>`);
 h=h.replace(/<p class="sub">تنفيذاً للمادة (\d+) من النظام<\/p>/,'<p class="sub">Implements Article $1 of the Labor Law</p>');
 const m=h.match(/<div class="artx">([\s\S]*?)<\/div>/);
 if(m){const ar=`<div class="artx" dir="rtl" lang="ar" data-ln-keep="1">${m[1]}</div>`;
  h=h.replace(m[0],en?`<div class="artx enx" dir="ltr" lang="en">${esc(en).replace(/\n/g,'<br>')}</div><p class="enxn">Unofficial English translation for training. The official text is the Arabic one.</p><details class="enxa" data-ln-keep="1"><summary>Show the Arabic text</summary>${ar}</details>`:`<p class="enxn">This article is shown in Arabic. English translations are available for the articles the simulator uses.</p>${ar}`)}
 return h.replace(/(data-x="reg:([^"]+)"[^>]*>)[^<]*</g,(x,p,k)=>p+'Reg. art. '+enxK(k)+'<')};
const _q41LI=lbArtLi;lbArtLi=function(src,k){if(!ENX_ON())return _q41LI.apply(this,arguments);const a=LIBD[src]&&LIBD[src].find(x=>x.k===k);if(!a)return '';const en=src==='law'?ENX_ART[k]:null;
 return `<li>${lbLnk('libArt',src+':'+k,lbArtLabel(src,k))}${en?` <span class="sub">${esc(en.replace(/\n/g,' ').slice(0,110))}…</span>`:''}</li>`};
// ---- الاختبار الذاتي: مجموعة enx ----
const _q41st=selftest2;selftest2=function(o,T){_q41st(o,T);const r={},sv=EN_FULL,sd=[AIDOC,JSON.stringify(AIF)];try{
 const AR=/[\u0621-\u064A]/;EN_FULL=true;
 r.tpl=AIT.every(t=>{const d=aiTplData(t);d.name='سلمان علي الغامدي';d.prof='أخصائي سلامة مهنية';d.viol='Late';d.pen='Warning';d.reason='Restructuring';d.why='Project';const h=aiLetter(t,d);return h.includes('dir="ltr"')&&h.includes(ENX_T[t.id])&&!AR.test(h.replace(/<[^>]+>/g,''))});
 AIDOC='warn';r.text=!AR.test(aiText());
 r.label=lbArtLabel('law','79م')==='Article 79 bis (Labor Law)';r.n=Object.keys(ENX_ART).length===37;
 if(window.LIBD){const a=LIBD.law.find(x=>x.k==='80'),h=lbArtBody('law',a);r.art=h.includes('Unofficial English translation')&&h.includes('Show the Arabic text')&&h.includes('written warning from the employer');
  const b=LIBD.law.find(x=>!ENX_ART[x.k]);r.other=!b||lbArtBody('law',b).includes('This article is shown in Arabic');r.keys=Object.keys(ENX_ART).every(k=>LIBD.law.some(x=>x.k===k))}else r.art=r.other=r.keys=true;
 EN_FULL=false;r.arabic=aiLetter(AIT[0],aiTplData(AIT[0])).includes('السيد/ة')&&lbArtLabel('law','80').startsWith('المادة');
 T('enx',()=>{EN_FULL=true;const h=aiLetter(AIT[0],aiTplData(AIT[0]));EN_FULL=false;return h});
}catch(e){r.err=e.message}finally{EN_FULL=sv;AIDOC=sd[0];try{Object.assign(AIF,JSON.parse(sd[1]))}catch(e){}}o.enx=r};

// q43 (2026-12-23): «مراجعة المنشأة» صارت قسم داخل منصة الموارد البشرية (طلب نضال: منصة وحدة بدون تكرار).
// أي رابط #rv في أي صفحة يروح لـ hr.html#h/rv، وفي صفحة الموارد البشرية نفسها لـ #h/rv. يتحمّل آخر شي عشان يلف على غلاف q28.
document.head.insertAdjacentHTML('beforeend','<style id="q43css">.rvbg{background:#c62828!important;color:#fff!important}</style>');
const hrRvTo=()=>HR_PG?'#h/home':'index.html#h/home';
// في قائمة «المنصات»: رابط #rv صار «المنشأة» (الصفحة الأولى index.html) وأول القائمة.
(()=>{const i=LN_MENU.findIndex(m=>m[0]==='#rv');if(i<0)return;const it=LN_MENU.splice(i,1)[0];it[1]='المنشأة';LN_MENU.unshift(it)})();
(()=>{const nv=document.querySelector('#lnk nav'),a=nv&&nv.querySelector('a[href="#rv"]');if(!a)return;a.textContent='المنشأة';const p=nv.querySelector('p');p?p.after(a):nv.prepend(a)})();
const _rQ43=render;render=function(){if(/^#rv(\/|$)/.test(location.hash)&&!(typeof ST!=='undefined'&&ST)){location.replace(hrRvTo());return}return _rQ43.apply(this,arguments)};
const _stQ43=selftest2;selftest2=function(o,T){_stQ43(o,T);const r={};try{r.to=hrRvTo()===(HR_PG?'#h/home':'index.html#h/home');r.menu=LN_MENU[0][0]==='#rv'&&LN_MENU[0][1]==='المنشأة'&&LN_MENU.some(m=>m[0]==='platforms.html')&&!LN_MENU.some(m=>/^(index|hr)\.html/.test(m[0]));r.pill=(()=>{const a=document.querySelector('#lnk nav a[href="#rv"]');return !a||(a.firstChild&&a.firstChild.textContent==='المنشأة')})();r.hv=typeof HV.home==='function'&&!HV.doc&&!HV.train&&!HV.rv&&!HV.alerts&&LN_FILES.hr==='index.html'}catch(e){r.err=e.message}o.hrm=r};

// q45.js (2026-12-24): زر «المساعد» العائم جنب «تلميحات» تحت، في كل الصفحات (طلب نضال: «حط المساعد كزر عائم جمب التلميحات في الاسفل»).
// انشال «المساعد» من القائمة الجانبية في المنشأة (q42)، ومن قائمة «المنصات» العائمة، ومن قائمة قوى الجانبية (BNAV).
// LN_MENU يبقى فيه #ai لأن اختبارات q23 وq27 تعتمد عليه، بس ما ينعرض في أي قائمة.
// lnFab() بعد كل render وكل ما تغيّر مقاس زر (ResizeObserver، مثلاً بعد الترجمة): يرص الأزرار العائمة ورا «تلميحات» (المساعد، ثم «المنصات»؛ زر اللغة صار فوق من q46)، وإذا ما كفّت الشاشة يصير المساعد أيقونة بس.
// المسافة في متغير --fx مو left/right مباشرة: q31 يقلب left/right في الستايل المكتوب على العنصر وفي ملفات CSS، فالقاعدة left:var(--fx) تنقلب لحالها right:var(--fx) في الإنجليزي.
(()=>{const i=BNAV.findIndex(n=>n[0]==='ai');if(i>=0)BNAV.splice(i,1);const a=document.querySelector('#lnk nav a[href="#ai"]');if(a)a.remove()})();
document.head.insertAdjacentHTML('beforeend',`<style id="q45css">.ai-fab{position:fixed;bottom:14px;z-index:60;display:inline-flex;align-items:center;gap:6px;border-radius:999px;padding:9px 15px;font-weight:700;line-height:1.2;text-decoration:none;background:var(--pri,#6b3fb6);color:#fff;border:1px solid rgba(0,0,0,.08);box-shadow:0 2px 8px rgba(0,0,0,.18)}
.ai-fab:hover{filter:brightness(.9)}.ai-fab:focus-visible{outline:3px solid #ffbf47;outline-offset:2px}.ai-fab svg.i{width:18px;height:18px;flex:none}
.ai-fab.cmp{padding:9px 10px}.ai-fab.cmp span{display:none}.ai-fab[aria-current=page]{box-shadow:0 0 0 2px #fff,0 0 0 4px var(--pri,#6b3fb6)}
#lnAi{left:var(--fx,110px)!important;right:auto!important}#lnk{left:var(--fx,128px)!important;right:auto!important}
#lnk nav a[href="#ai"]{display:none!important}
@media print{.ai-fab{display:none!important}}</style>`);
const LN_FRO=typeof ResizeObserver==='function'?new ResizeObserver(()=>{try{lnFab()}catch(e){}}):null;let LN_FT=null;
const LN_AIF=document.createElement('a');LN_AIF.id='lnAi';LN_AIF.className='ai-fab';LN_AIF.href='#ai';LN_AIF.setAttribute('data-ln-keep','');LN_AIF.innerHTML=ic('search')+'<span></span>';document.body.appendChild(LN_AIF);
function lnFab(){const f=LN_AIF,en=document.documentElement.dir==='ltr',l=en?'Assistant':'المساعد';
 const sp=f.querySelector('span');if(sp.textContent!==l){sp.textContent=l;f.setAttribute('aria-label',l);f.title=l;f.lang=en?'en':'ar'}
 if(/^#ai(\/|$)/.test(location.hash))f.setAttribute('aria-current','page');else f.removeAttribute('aria-current');
 const vis=el=>!!el&&getComputedStyle(el).display!=='none'&&el.getClientRects().length>0,t=document.querySelector('#app .trb');
 const K=[f,document.getElementById('lnk')],L=K.filter(vis); // زر اللغة صار فوق (q46)
 if(LN_FRO){K.forEach(e=>e&&LN_FRO.observe(e));if(t!==LN_FT){if(LN_FT)LN_FRO.unobserve(LN_FT);if(t)LN_FRO.observe(t);LN_FT=t}}
 const place=cmp=>{f.classList.toggle('cmp',cmp);let x=vis(t)?(en?innerWidth-t.getBoundingClientRect().left:t.getBoundingClientRect().right)+8:14;
  L.forEach(el=>{el.style.removeProperty('left');el.style.removeProperty('right');el.style.setProperty('--fx',Math.round(x)+'px');x+=el.getBoundingClientRect().width+8});return x};
 if(place(false)>innerWidth-6)place(true)}
const _r45=render;render=function(){const r=_r45.apply(this,arguments);try{lnFab()}catch(e){}return r};
addEventListener('resize',()=>{try{lnFab()}catch(e){}});
const _st45=selftest2;selftest2=function(o,T){_st45(o,T);const r={};try{lnFab();const f=document.getElementById('lnAi');
 r.btn=!!f&&f.getAttribute('href')==='#ai'&&!!f.getAttribute('aria-label')&&f.parentElement===document.body;
 r.menus=!document.querySelector('#lnk nav a[href="#ai"]')&&!BNAV.some(n=>n[0]==='ai')&&LN_MENU.some(m=>m[0]==='#ai');
 const R=[document.querySelector('#app .trb'),f,document.getElementById('lnk')].filter(e=>e&&getComputedStyle(e).display!=='none'&&e.getClientRects().length).map(e=>e.getBoundingClientRect());
 r.gap=R.every((a,i)=>R.every((b,j)=>j<=i||a.right<=b.left+.5||b.right<=a.left+.5||a.bottom<=b.top||b.bottom<=a.top));
 r.fit=R.every(a=>a.left>=0&&a.right<=innerWidth+.5)}catch(e){r.err=e.message}o.fab=r};

// q46.js (2026-12-24): زر اللغة صار فوق في شريط الصفحة (طلب نضال: «ابغي تحويل اللغه يصير فوق في الصفحة وخليه على شكل او رمز مناسب»، واختار «كرة أرضية + EN»).
// الشكل: كرة أرضية + «EN» وأنت بالعربي، و«عربي» وأنت بالإنجليزي. مكانه أول عنصر في `.tr` برأس الصفحة (جنب اسم المستخدم)،
// وفي شاشات الدخول (ما فيها رأس) ينحط فوق في زاوية `.gate` تحت الشريط (`.ln-gate`)، وإذا ما فيه لا رأس ولا بوابة يطلع ثابت فوق (`.ln-fx`). lnBtn حق q31 انعادت كتابتها هنا،
// والزر محفوظ في LN_LB لأن render يمسح محتوى #app والزر داخله، فيرجع ينحط في الرأس الجديد بعد كل عرض.
Object.assign(IP,{hGlobe:'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18zM3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9M12 3c-2.5 2.6-3.8 5.6-3.8 9s1.3 6.4 3.8 9'});
document.head.insertAdjacentHTML('beforeend',`<style id="q46css">.ln-top{display:inline-flex;align-items:center;gap:6px;height:34px;padding:0 12px;border:1px solid var(--line,#e3e0ea);border-radius:999px;background:#fff;color:#222;font-weight:700;font-size:13.5px;line-height:1;cursor:pointer;flex:none;white-space:nowrap}
.ln-top:hover{background:var(--tint,#f3eefb)}.ln-top:focus-visible{outline:3px solid #ffbf47;outline-offset:2px}.ln-top svg.i{width:18px;height:18px;color:var(--pri,#6b3fb6)}
.ln-top.ln-fx{position:fixed;top:10px;left:12px;z-index:70;box-shadow:0 2px 8px rgba(0,0,0,.14)}
.gate{position:relative}.gate>.ln-gbar{position:absolute;top:12px;left:14px;z-index:5;display:flex;align-items:center;gap:8px}.ln-gbar>.ln-top{box-shadow:0 2px 8px rgba(0,0,0,.1)}
@media print{.ln-top{display:none!important}}</style>`);
let LN_LB=null;
function lnTopMake(b){if(!b){b=document.createElement('button');b.type='button';b.id='lnLang';b.setAttribute('data-a','lnLang');b.setAttribute('data-ln-keep','1')}
 b.classList.remove('en-fab');b.classList.add('ln-top');const l=EN_FULL?'عربي':'EN';
 if(b.dataset.l!==l){b.dataset.l=l;b.innerHTML=ic('hGlobe')+'<span>'+l+'</span>';b.lang=EN_FULL?'ar':'en';b.title=EN_FULL?'Switch to Arabic':'التبديل للإنجليزي';b.setAttribute('aria-label',EN_FULL?'العربية':'English')}
 return b}
function lnTopPlace(b,root){const R=root||document,h=R.querySelector(root?'header.top':'#app header.top'),slot=h&&(h.querySelector('.tr')||h),g=!slot&&R.querySelector(root?'.gate':'#app .gate');
 b.classList.toggle('ln-fx',!slot&&!g);b.classList.toggle('ln-gate',!slot&&!!g);
 if(slot){if(slot.firstElementChild!==b)slot.insertBefore(b,slot.firstElementChild)}
 else if(g){let bar=g.querySelector(':scope>.ln-gbar');if(!bar){bar=document.createElement('div');bar.className='ln-gbar';g.insertBefore(bar,g.firstElementChild)}if(bar.firstElementChild!==b)bar.insertBefore(b,bar.firstElementChild)}
 else if(b.parentElement!==document.body)document.body.appendChild(b)}
lnBtn=function(){if(location.hash==='#selftest')return;LN_LB=lnTopMake(document.getElementById('lnLang')||LN_LB);lnTopPlace(LN_LB)};
const _st46=selftest2;selftest2=function(o,T){_st46(o,T);const r={};try{
 const d=document.createElement('div');d.innerHTML='<header class="top"><a class="brand">x</a><div class="tr"><span class="who">u</span></div></header>';
 const b=lnTopMake(null);r.look=!!b.querySelector('svg.i')&&b.textContent===(EN_FULL?'عربي':'EN')&&b.getAttribute('aria-label')===(EN_FULL?'العربية':'English')&&b.getAttribute('data-a')==='lnLang'&&b.hasAttribute('data-ln-keep')&&!b.classList.contains('en-fab');
 lnTopPlace(b,d);const tr=d.querySelector('.tr');r.top=b.parentElement===tr&&tr.firstElementChild===b&&tr.children.length===2&&!b.classList.contains('ln-fx');
 const b3=lnTopMake(null),d3=document.createElement('div');d3.innerHTML='<div class="gate"><div class="gc">x</div></div>';lnTopPlace(b3,d3);r.gate=b3.parentElement===d3.querySelector('.gate>.ln-gbar')&&b3.classList.contains('ln-gate')&&!b3.classList.contains('ln-fx');
 const b2=lnTopMake(null);b2.id='lnLangT';lnTopPlace(b2,document.createElement('div'));r.fixed=b2.parentElement===document.body&&b2.classList.contains('ln-fx');b2.remove();
 r.fab=!document.querySelector('#lnLang.en-fab')}catch(e){r.err=e.message}o.lang=r};

// q47.js (2026-12-24): حفظ التقدم في حساب Claude (طلب نضال: «حفظ التقدم … مالقيت استراتيجية لحلها»، ووافق على الحل).
// لما تنفتح الصفحة من Claude والمستخدم مسجل دخول، يتوفر db (تخزين خاص لكل شخص تحت data/users/<id>/، ما يشوفه غيره حتى المالك).
// المتصفح (localStorage) يبقى نسخة الشغل السريعة، والحساب نسخة ثانية: وثيقة لكل منشأة data/users/<id>/sim-a وsim-b
// فيها {v:1, at, dev, s} (s = حالة S كنص JSON بدون auth؛ الحجم اليوم 17 إلى 20 ألف حرف، والحد 256 كيلوبايت).
// بيانات المزامنة في المتصفح: <LN_KEY>-cloud = {syncedAt (رقم at لآخر نسخة حساب تطابقنا معها، يُقارن بالمساواة عشان فرق ساعات الأجهزة ما يأثر), dirty (فيه تغيير هنا ما انرفع), localAt (وقت آخر تغيير هنا), sig (بصمة الحالة بدون rvSum وauth)}.
// القرار (lnCDecide): الحساب تغيّر وهنا ما تغيّر ← نحمّل من الحساب؛ هنا تغيّر والحساب لا ← نرفع؛ تغيّر الاثنين ← الأحدث بالوقت يفوز.
// أول مزامنة في جهاز (syncedAt=0) وفيه تقدم هنا وتقدم مختلف في الحساب ← نسأل المستخدم أيهم يكمل عليه.
// أي حالة تنستبدل تنحفظ في <LN_KEY>-before-cloud. نسخة GitHub أو بدون تسجيل دخول: يبقى الحفظ في المتصفح مثل قبل.
Object.assign(IP,{hCloud:'M7 18h10a4 4 0 0 0 .6-7.96A6 6 0 0 0 6.3 8.6 4.7 4.7 0 0 0 7 18z'});
const LNC={st:'local',ref:null,dev:'',ready:false,mute:false,busy:false,again:false,timer:0,to:0,retry:0};
const LNC_MK=LN_KEY+'-cloud';
const LNC_T={local:'محفوظ في هالجهاز بس',wait:'جاري ربط الحفظ بحسابك',ok:'محفوظ في حسابك',saving:'جاري الحفظ في حسابك',slow:'الحفظ في حسابك ما رد للحين',err:'تعذّر الحفظ في حسابك، وتقدمك محفوظ في هالجهاز',ro:'ما عندك صلاحية الحفظ في الحساب، وتقدمك محفوظ في هالجهاز',big:'تقدمك أكبر من حد الحفظ في الحساب',full:'مساحة الحفظ في الحساب ممتلية'};
function lnCMeta(){try{const m=JSON.parse(localStorage.getItem(LNC_MK)||'null');if(m&&typeof m==='object')return m}catch(e){}return {syncedAt:0,dirty:false,localAt:0,sig:''}}
function lnCSetMeta(m){try{localStorage.setItem(LNC_MK,JSON.stringify(m))}catch(e){}}
function lnCSig(s){if(!s||typeof s!=='object')return '';const c=Object.assign({},s);delete c.auth;delete c.rvSum;const t=JSON.stringify(c);let h=0x811c9dc5;for(let i=0;i<t.length;i++){h^=t.charCodeAt(i);h=Math.imul(h,0x01000193)}return (h>>>0).toString(36)+':'+t.length}
function lnCDecide(at,m){const ch=at!==(+m.syncedAt||0),dirty=!!m.dirty;if(ch&&!dirty)return 'adopt';if(!ch&&dirty)return 'push';if(ch&&dirty)return (+m.localAt||0)>at?'push':'adopt';return 'none'}
// «فيه تقدم»: البداية في المنشأتين فيها سطر سجل واحد واليوم 0، فأي إجراء يزيد السجل أو يقدّم اليوم.
function lnCHas(s){return !!s&&((Array.isArray(s.log)&&s.log.length>1)||(+s.day||0)>0)}
function lnCRead(d){return d&&typeof d.s==='string'?d.s:''}
function lnCStr(){const a=S.auth;S.auth=null;try{return JSON.stringify(S)}finally{S.auth=a}}
function lnCChip(){return `<span class="lncl" data-st="${LNC.st}">${ic('hCloud')}<span>${LNC_T[LNC.st]||''}</span></span>`}
function lnCSt(st){LNC.st=st;document.querySelectorAll('.lncl').forEach(el=>{el.dataset.st=st;const t=el.lastElementChild;if(t&&t.textContent!==LNC_T[st])t.textContent=LNC_T[st]||''})}
function lnCAdopt(json,at){let t;try{t=JSON.parse(json)}catch(e){return false}
 if(!t||t.v!==1||(LN_ACC==='b')!==(t.acc==='b'))return false;
 try{const cur=localStorage.getItem(LN_KEY);if(cur&&cur!==json)localStorage.setItem(LN_KEY+'-before-cloud',cur)}catch(e){}
 const a=S.auth;S=mig(t);S.auth=a;LNC.mute=true;try{save()}finally{LNC.mute=false}
 const m=lnCMeta();m.syncedAt=at;m.dirty=false;m.sig=lnCSig(S);lnCSetMeta(m);if(!W)render();return true}
function lnCQueue(){clearTimeout(LNC.timer);LNC.timer=setTimeout(lnCPush,2500)}
async function lnCPush(){if(!LNC.ref)return;if(LNC.busy){LNC.again=true;return}LNC.busy=true;let done=false;
 try{const s=lnCStr();if(s.length>240000){lnCSt('big');return}lnCSt('saving');const sg=lnCSig(S),at=Date.now();await LNC.ref.set({v:1,at,dev:LNC.dev,s});
  const m=lnCMeta();m.syncedAt=at;if(m.sig===sg||!m.sig)m.dirty=false;lnCSetMeta(m);done=true;lnCSt('ok')}
 catch(e){const c=e&&e.code;if(c==='unavailable'&&!LNC.retry){LNC.retry=1;setTimeout(()=>{LNC.retry=0;lnCPush()},1200+Math.random()*1500)}
  else if(c==='invalid_argument'){LNC.ref=null;lnCSt('ro')}else lnCSt(c==='quota_exceeded'?'full':c==='revoked'?'local':'err')}
 finally{LNC.busy=false;if(LNC.again){LNC.again=false;if(done)lnCQueue()}}}
function lnCAsk(json,at){let c=null;try{c=JSON.parse(json)}catch(e){}const n=s=>(s&&Array.isArray(s.log)?s.log.length:0),dy=s=>fmt(+(s&&s.day)||0);
 modal(`<h2>وين تكمل؟</h2><p>عندك تقدم محفوظ في حسابك على Claude، وتقدم ثاني في هالجهاز. اختر اللي تكمل عليه، والثاني ينحفظ كنسخة في هالجهاز.</p>
 <ul class="lncq"><li><b>المحفوظ في حسابك</b><span>${n(c)} إجراء</span><span>${'اليوم في المحاكي '+dy(c)}</span></li><li><b>اللي في هالجهاز</b><span>${n(S)} إجراء</span><span>${'اليوم في المحاكي '+dy(S)}</span></li></ul>`,
  [['المحفوظ في حسابك',()=>{if(lnCAdopt(json,at))toast('حمّلت تقدمك المحفوظ في حسابك');lnCSt('ok')},'pri'],['اللي في هالجهاز',()=>{const m=lnCMeta();m.dirty=true;m.localAt=Date.now();m.sig=lnCSig(S);lnCSetMeta(m);lnCPush()}]])}
function lnCSnap(snap){const m=lnCMeta();
 if(!snap.exists){if(!LNC.ready){LNC.ready=true;m.sig=lnCSig(S);lnCSetMeta(m);if(lnCHas(S))lnCPush();else lnCSt('ok')}return}
 const d=snap.data()||{},at=+d.at||0,json=lnCRead(d);
 if(!LNC.ready){LNC.ready=true;m.sig=lnCSig(S);lnCSetMeta(m);
  if(!(+m.syncedAt)){let c=null;try{c=JSON.parse(json)}catch(e){}
   if(!lnCHas(S)){if(lnCAdopt(json,at))toast('حمّلت تقدمك المحفوظ في حسابك');lnCSt('ok');return}
   if(lnCSig(c)===m.sig){m.syncedAt=at;m.dirty=false;lnCSetMeta(m);lnCSt('ok');return}
   if(!lnCHas(c)){m.dirty=true;m.localAt=Date.now();lnCSetMeta(m);lnCPush();return}
   lnCSt('ok');lnCAsk(json,at);return}
  const k=lnCDecide(at,m);
  if(k==='adopt'){if(lnCAdopt(json,at))toast('حمّلت تقدمك المحفوظ في حسابك');lnCSt('ok')}else if(k==='push')lnCPush();else lnCSt('ok');return}
 if(d.dev===LNC.dev||at===(+m.syncedAt||0))return;
 const k=lnCDecide(at,m);if(k==='adopt'){lnCAdopt(json,at);lnCSt('ok')}else if(k==='push')lnCQueue()}
// تغيّر الحالة المحفوظة من برا متابعتنا (مثل استرجاع نسخة احتياطية): نعتبره تغيير جديد هنا، عشان ما يضيع إذا كان في الحساب نسخة أقدم أو ثانية.
(()=>{if(location.hash==='#selftest')return;try{const m=lnCMeta(),raw=localStorage.getItem(LN_KEY);if(!m.sig||!raw)return;const s=lnCSig(JSON.parse(raw));if(s&&s!==m.sig){m.sig=s;m.dirty=true;m.localAt=Date.now();lnCSetMeta(m)}}catch(e){}})();
const _q47sv=save;save=function(){const r=_q47sv.apply(this,arguments);try{if(!ST&&!LNC.mute&&!NOSAVE&&!BK_LOCK){const sig=lnCSig(S),m=lnCMeta();if(sig!==m.sig){const real=LNC.ready&&!!m.sig&&lnCHas(S);m.sig=sig;if(real){m.dirty=true;m.localAt=Date.now()}lnCSetMeta(m);if(real&&LNC.ref)lnCQueue()}}}catch(e){}return r};
(async()=>{try{if(location.hash==='#selftest'||typeof claude==='undefined'||!claude||typeof claude.use!=='function')return;lnCSt('wait');
 const [db,user]=await Promise.all([claude.use('db'),claude.use('user')]);const uid=db&&user?await user.id():null;if(!uid){lnCSt('local');return}
 LNC.dev=(()=>{try{let d=localStorage.getItem('ln-dev');if(!d){d=Math.random().toString(36).slice(2,10);localStorage.setItem('ln-dev',d)}return d}catch(e){return 'x'}})();
 LNC.ref=db.doc('data/users/'+uid+'/sim-'+LN_ACC);LNC.to=setTimeout(()=>{if(!LNC.ready)lnCSt('slow')},10000);
 LNC.ref.onSnapshot(snap=>{if(snap.metadata&&(snap.metadata.fromCache||snap.metadata.hasPendingWrites))return;clearTimeout(LNC.to);try{lnCSnap(snap)}catch(e){}},
  e=>{clearTimeout(LNC.to);LNC.ref=null;lnCSt(e&&e.code==='revoked'?'local':'err')})}catch(e){lnCSt('local')}})();
document.head.insertAdjacentHTML('beforeend',`<style id="q47css">.lncl{display:inline-flex;align-items:center;gap:5px;margin-inline-start:10px;padding:1px 9px;border-radius:999px;background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.22);color:#fff;font-size:12.5px;vertical-align:middle}
.lncl svg.i{width:15px;height:15px;color:#ffd58a}.lncl[data-st=ok] svg.i{color:#a7f3c4}.lncl[data-st=local] svg.i{color:#d6dcff}
.lncq{list-style:none;margin:12px 0 0;padding:0;display:grid;gap:8px}.lncq li{display:grid;gap:2px;border:1px solid #e3e5f0;border-radius:12px;padding:10px 12px}.lncq span{color:#5f5b70;font-size:13px}</style>`);
const _st47=selftest2;selftest2=function(o,T){_st47(o,T);const r={};try{
 r.sig=lnCSig({v:1,a:[1,2],rvSum:{a:3},auth:{u:1}})===lnCSig({v:1,a:[1,2]})&&lnCSig({v:1,a:[1,2]})!==lnCSig({v:1,a:[1,3]});
 r.decide=lnCDecide(100,{syncedAt:100})==='none'&&lnCDecide(100,{syncedAt:100,dirty:true})==='push'&&lnCDecide(200,{syncedAt:100})==='adopt'&&lnCDecide(200,{syncedAt:100,dirty:true,localAt:150})==='adopt'&&lnCDecide(200,{syncedAt:100,dirty:true,localAt:250})==='push'&&lnCDecide(50,{syncedAt:100})==='adopt'&&lnCDecide(5,{})==='adopt';
 r.has=!lnCHas({v:1,log:[{d:0,t:'x'}],day:0})&&lnCHas({log:[{d:0,t:'x'},{d:1,t:'y'}]})&&lnCHas({log:[],day:3})&&lnCRead({s:'{"v":1}'})==='{"v":1}'&&lnCRead({})==='';
 r.off=LNC.ref===null&&!!LNC_T[LNC.st];r.chip=/class="lncl"/.test(lnCChip())&&lnCChip().includes(LNC_T[LNC.st]);
 r.home=typeof HV==='undefined'||!HV.home||!HR_PG||HV.home().includes('class="lncl"')}catch(e){r.err=e.message}o.cloud=r};

// q48.js (2026-12-24): جولة تعريفية في صفحة «المنشأة» (طلب نضال: «جولة تعريفية او فيديو تعريفي»، ووافق نبدأ بالجولة).
// تطلع أول مرة تنفتح فيها «المنشأة» على الجهاز (localStorage ln-tour)، وتنعاد من زر «الجولة» في الشريط اللي فوق (جنب زر اللغة).
// كل خطوة تأشر على عنصر حقيقي بإضاءة (#lnTour .lts) وبطاقة شرح (.ltc)؛ الخطوة اللي عنصرها مو موجود تنتخطى.
// النصوص عربي وإنجليزي هنا مباشرة (data-ln-keep) عشان ما تعتمد على الترجمة الآلية. Esc يقفلها، والصفحة تحتها inert وقت الجولة.
Object.assign(IP,{hHelp:'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18zM9.6 9.3a2.5 2.5 0 0 1 4.8.9c0 1.7-2.4 2.2-2.4 3.8M12 17.2h.01'});
const LNT_STEPS=[
 {sel:null,t:['أهلاً بك في المحاكي','Welcome to the simulator'],d:['هذا محاكي تدريبي للمنصات الحكومية ببيانات وهمية. خلني أوريك كيف يشتغل في دقيقة.','This is a training simulator of government platforms with fictional data. Let me show you how it works in a minute.']},
 {sel:'#app .hxacc',t:['اختيار المنشأة','Choose the establishment'],d:['هنا تختار المنشأة: (أ) منشأة قائمة فيها 16 موظف، و(ب) مصنع تأسسه من الصفر. كل وحدة لها بياناتها وتقدمها.','Here you choose the establishment: A is an existing establishment with 16 employees, and B is a factory you found from scratch. Each has its own data and progress.']},
 {sel:'#app .hxkpi',t:['المؤشرات','Indicators'],d:['حالة المنشأة بنظرة: صحة الامتثال والنطاق وحماية الأجور والتأمينات والمبالغ المفتوحة. اضغط أي مؤشر يصفّي القائمة اللي تحته.','The establishment at a glance: compliance health, Nitaqat band, wage protection, GOSI and open amounts. Click any indicator to filter the list below it.']},
 {sel:'#app .hxlist',top:1,maxh:300,t:['اللي يحتاج إجراء','Needs action'],d:['أهم جزء: كل اللي يحتاج إجراء في كل المنصات بمكان واحد، والعاجل أول. وتقدر تصفّيها بالمنصة أو بالموظف.','The most important part: everything that needs action on all platforms in one place, urgent first. You can filter it by platform or employee.']},
 {sel:'#app .hxal li .go a',t:['«افتح»','"Open"'],d:['اضغط «افتح» ويوديك على طول للمنصة والخدمة المطلوبة، وتسوي الإجراء هناك مثل الواقع.','Click "Open" to go straight to the right platform and service, and do the procedure there as in real life.']},
 {sel:'#app .hxrec',t:['آخر ما تم','Recently done'],d:['لما تخلص الإجراء، البند ينشال من القائمة ويطلع هنا. والمنصات مربوطة ببعض: اللي تسويه في منصة ينعكس في الثانية.','When you finish a procedure, the item leaves the list and shows up here. The platforms are linked: what you do in one is reflected in the others.']},
 {sel:'#app .side a[href="platforms.html"]',alt:'#app .hxmb',t:['المنصات الحكومية','Government platforms'],d:['من هنا تفتح أي منصة مباشرة: قوى ومقيم والتأمينات ومُدد والغرفة وبلدي.','From here you open any platform directly: Qiwa, Muqeem, GOSI, Mudad, the Chamber and Balady.'],da:['من زر القائمة تلقى الموظفين والهيكل التنظيمي والمنصات الحكومية.','The menu button has the employees, the org structure and the government platforms.']},
 {sel:'#app .trb',t:['«تلميحات» و«المساعد»','"Hints" and the "Assistant"'],d:['تحت: «تلميحات» فيها مهام تدريبية تمشي فيها خطوة بخطوة، و«المساعد» تسأله عن أي إجراء أو نظام.','At the bottom: "Hints" has training tasks you follow step by step, and the "Assistant" answers questions about any procedure or regulation.']},
 {sel:null,t:['جاهز','You are ready'],d:['ابدأ بأول بند عاجل في القائمة. وتقدر تعيد الجولة من زر «الجولة» اللي فوق.','Start with the first urgent item in the list. You can replay the tour from the "Tour" button at the top.']}];
const LNT={on:false,i:0,box:null,raf:0,steps:[]};
const lnTL=()=>EN_FULL?1:0;
const lnTVis=el=>{if(!el)return false;const r=el.getBoundingClientRect();if(r.width<2||r.height<2)return false;const cs=getComputedStyle(el);if(cs.visibility==='hidden'||cs.display==='none')return false;const x=r.left+r.width/2;return x>=0&&x<=innerWidth};
function lnTEl(st){if(!st.sel)return null;let el=document.querySelector(st.sel),alt=false;if(!lnTVis(el)&&st.alt){el=document.querySelector(st.alt);alt=true}return lnTVis(el)?{el,alt}:null}
// مكان البطاقة: تحت العنصر إذا فيه مكان، وإلا فوقه، وإلا داخل الشاشة تحت؛ وأفقياً على وسط العنصر بدون ما تطلع برا الشاشة.
function lnTPos(r,w,h,vw,vh){const g=12,m=8;let top,side;
 if(!r){return {left:Math.max(m,(vw-w)/2),top:Math.max(m,(vh-h)/2),side:'c'}}
 if(r.bottom+g+h<=vh-m){top=r.bottom+g;side='b'}else if(r.top-g-h>=m){top=r.top-g-h;side='t'}else{top=Math.max(m,vh-h-m);side='i'}
 let left=r.left+r.width/2-w/2;left=Math.min(Math.max(m,left),Math.max(m,vw-w-m));return {left,top,side}}
function lnTAuto(){try{return HR_PG&&!ST&&location.hash!=='#selftest'&&/^(#?|#h\/home)$/.test(location.hash)&&localStorage.getItem('ln-tour')!=='1'}catch(e){return false}}
function lnTInert(v){['app','lnAi','lnk','lnLang'].forEach(id=>{const e=document.getElementById(id);if(e){if(v)e.setAttribute('inert','');else e.removeAttribute('inert')}})}
function lnTStart(){if(!HR_PG)return;if(location.hash&&!/^#h\/home/.test(location.hash)){location.hash='#h/home'}
 LNT.steps=LNT_STEPS.filter(s=>!s.sel||lnTEl(s));LNT.i=0;LNT.on=true;if(!LNT.box){const b=document.createElement('div');b.id='lnTour';b.setAttribute('data-ln-keep','');
  b.innerHTML='<div class="lts"></div><div class="ltc" role="dialog" aria-modal="true" aria-labelledby="ltcT" tabindex="-1"><p class="ltn"></p><h2 id="ltcT"></h2><p class="ltd"></p><div class="ltb"><button type="button" class="ltx"></button><span></span><button type="button" class="b ltp"></button><button type="button" class="b pri ltf"></button></div></div>';
  document.body.appendChild(b);LNT.box=b;
  b.querySelector('.ltf').addEventListener('click',()=>lnTGo(1));b.querySelector('.ltp').addEventListener('click',()=>lnTGo(-1));b.querySelector('.ltx').addEventListener('click',()=>lnTEnd());
  addEventListener('keydown',e=>{if(!LNT.on)return;if(e.key==='Escape'){e.preventDefault();lnTEnd()}},true);
  addEventListener('resize',()=>{if(LNT.on)lnTLay()});addEventListener('scroll',()=>{if(LNT.on){cancelAnimationFrame(LNT.raf);LNT.raf=requestAnimationFrame(lnTLay)}},true)}
 LNT.box.hidden=false;document.documentElement.classList.add('lnt-on');lnTInert(true);lnTShow(true)}
function lnTGo(d){let i=LNT.i+d;while(i>0&&i<LNT.steps.length-1&&LNT.steps[i].sel&&!lnTEl(LNT.steps[i]))i+=d;if(i<0)i=0;if(i>=LNT.steps.length){lnTEnd();return}LNT.i=i;lnTShow(true)}
function lnTEnd(){LNT.on=false;if(LNT.box)LNT.box.hidden=true;document.documentElement.classList.remove('lnt-on');lnTInert(false);try{localStorage.setItem('ln-tour','1')}catch(e){}
 const q=document.getElementById('lnTourB');if(q)q.focus()}
function lnTShow(scroll){const st=LNT.steps[LNT.i],L=lnTL(),f=lnTEl(st),b=LNT.box,c=b.querySelector('.ltc'),n=LNT.steps.length,last=LNT.i===n-1;
 c.querySelector('h2').textContent=st.t[L];c.querySelector('.ltd').textContent=(f&&f.alt&&st.da?st.da:st.d)[L];c.querySelector('.ltn').textContent=L?`Step ${LNT.i+1} of ${n}`:`${LNT.i+1} من ${n}`;
 const fb=c.querySelector('.ltf'),pb=c.querySelector('.ltp'),xb=c.querySelector('.ltx');fb.textContent=last?(L?"Let's start":'يلا نبدأ'):(L?'Next':'التالي');pb.textContent=L?'Back':'السابق';pb.hidden=LNT.i===0;xb.textContent=L?'Skip tour':'تخطي الجولة';xb.hidden=last;
 c.lang=L?'en':'ar';c.dir=L?'ltr':'rtl';
 if(f&&scroll&&getComputedStyle(f.el).position!=='fixed'&&!f.el.closest('header.top')){const r=f.el.getBoundingClientRect(),hh=lnTHdr();if(r.top<hh+10||r.bottom>innerHeight-20){const y=st.top||r.height>innerHeight*.6?scrollY+r.top-hh-14:scrollY+r.top+r.height/2-(innerHeight+hh)/2;scrollTo({top:Math.max(0,y),behavior:'instant'})}}
 lnTLay();try{c.focus({preventScroll:true})}catch(e){}}
// الشريط اللي فوق ثابت وقت التمرير، فالإضاءة والتمرير يحسبون حسابه.
function lnTHdr(){const h=document.querySelector('#app header.top');if(!h)return 0;const r=h.getBoundingClientRect();return r.bottom>0&&r.top<=1?r.bottom:0}
function lnTLay(){if(!LNT.on||!LNT.box)return;const st=LNT.steps[LNT.i],f=lnTEl(st),s=LNT.box.querySelector('.lts'),c=LNT.box.querySelector('.ltc');let r=null;
 if(f){const q=f.el.getBoundingClientRect(),p=6,top=Math.max(f.el.closest('header.top')?4:lnTHdr()+4,q.top-p),bot=Math.min(innerHeight-4,q.bottom+p,st.maxh?top+st.maxh:1e9);r={left:q.left-p,top,width:q.width+2*p,height:Math.max(24,bot-top)};r.right=r.left+r.width;r.bottom=r.top+r.height;
  Object.assign(s.style,{left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px'});s.hidden=false;LNT.box.classList.remove('ltc0')}else{s.hidden=true;LNT.box.classList.add('ltc0')}
 const w=Math.min(360,innerWidth-16);c.style.width=w+'px';const ps=lnTPos(r,w,c.offsetHeight,innerWidth,innerHeight);c.style.left=ps.left+'px';c.style.top=ps.top+'px';c.dataset.side=ps.side}
A.tourGo=()=>{setTimeout(lnTStart,0)};
// زر «الجولة» في الشريط اللي فوق بصفحة «المنشأة»، بعد زر اللغة؛ ينبني من جديد مع كل عرض لأن الشريط ينرسم من جديد.
function lnTBtn(){if(!HR_PG||!document.querySelector('#app .lay>nav.side'))return; /* بس في شاشات «المنشأة» (فيها القائمة الجانبية) */const tr=document.querySelector('#app header.top .tr');if(!tr||tr.querySelector('#lnTourB'))return;const b=document.createElement('button');b.type='button';b.id='lnTourB';b.className='ln-top ln-tq';b.setAttribute('data-a','tourGo');b.setAttribute('data-ln-keep','');
 const L=lnTL();b.innerHTML=ic('hHelp')+'<span>'+(L?'Tour':'الجولة')+'</span>';b.title=L?'Replay the intro tour':'إعادة الجولة التعريفية';b.setAttribute('aria-label',b.title);const lb=tr.querySelector('#lnLang');if(lb)lb.after(b);else tr.insertBefore(b,tr.firstElementChild)}
const _r48=render;render=function(){const r=_r48.apply(this,arguments);try{lnTBtn();if(LNT.on)requestAnimationFrame(lnTLay)}catch(e){}return r};
// تنتظر لين يرد الحفظ في الحساب (q47) أو تنقفل أي نافذة مفتوحة، عشان ما تطلع فوق سؤال «وين تكمل؟».
let LNT_AUTO=0;function lnTAutoTry(){if(!lnTAuto()||LNT.on)return;const ov=document.getElementById('ov'),busy=(ov&&!ov.hidden)||(typeof LNC!=='undefined'&&LNC.st==='wait');if(busy){if(LNT_AUTO++<15)setTimeout(lnTAutoTry,800);return}if(document.querySelector('#app .hxlist'))lnTStart()}
setTimeout(lnTAutoTry,900);
document.head.insertAdjacentHTML('beforeend',`<style id="q48css">#lnTour{position:fixed;inset:0;z-index:9000}#lnTour[hidden]{display:none}
#lnTour .lts{position:fixed;border-radius:14px;box-shadow:0 0 0 3px #ffbf47,0 0 0 9999px rgba(15,23,42,.58);transition:left .2s,top .2s,width .2s,height .2s;pointer-events:none}
#lnTour.ltc0{background:rgba(15,23,42,.58)}
#lnTour .ltc{position:fixed;background:#fff;color:#1e1b2e;border-radius:16px;padding:16px 18px 14px;box-shadow:0 24px 48px -20px rgba(0,0,0,.55);outline:none;font-size:14.5px;line-height:1.65}
#lnTour .ltn{margin:0 0 2px;color:#5f5b70;font-size:12.5px;font-weight:600}#lnTour h2{margin:0 0 6px;font-size:17px;color:#1b2456}#lnTour .ltd{margin:0 0 14px}
#lnTour .ltb{display:flex;align-items:center;gap:8px}#lnTour .ltb span{flex:1}#lnTour .ltb .b[hidden],#lnTour .ltx[hidden]{display:none}
#lnTour .ltx{background:none;border:0;padding:6px 2px;color:#4338ca;font:inherit;font-size:13.5px;font-weight:600;cursor:pointer;text-decoration:underline}
#lnTour .ltc button:focus-visible{outline:3px solid #ffbf47;outline-offset:2px}
@media(max-width:600px){.top .ln-tq{padding:0 9px}.top .ln-tq span{display:none}}
@media print{#lnTour,.ln-tq{display:none!important}}</style>`);
const _st48=selftest2;selftest2=function(o,T){_st48(o,T);const r={};try{
 r.steps=LNT_STEPS.length>=8&&LNT_STEPS.every(s=>s.t.length===2&&s.d.length===2&&s.t.every(x=>x&&x.length>1)&&s.d.every(x=>x.length>20))&&!LNT_STEPS[0].sel&&!LNT_STEPS[LNT_STEPS.length-1].sel;
 const P=[lnTPos({left:100,top:100,right:300,bottom:140,width:200,height:40},360,200,1280,800),lnTPos({left:10,top:700,right:60,bottom:740,width:50,height:40},360,200,1280,800),lnTPos({left:1200,top:300,right:1270,bottom:340,width:70,height:40},300,200,390,844),lnTPos({left:0,top:0,right:390,bottom:844,width:390,height:844},300,200,390,844),lnTPos(null,360,200,1280,800)];
 r.pos=P[0].side==='b'&&P[1].side==='t'&&P[3].side==='i'&&P[4].side==='c'&&P.every((p,i)=>p.left>=8&&p.top>=8&&p.left+([360,360,300,300,360][i])<=[1280,1280,390,390,1280][i]-7);
 r.auto=!lnTAuto();r.act=typeof A.tourGo==='function'&&IP.hHelp.length>10}catch(e){r.err=e.message}o.tour=r};

// q49.js (2026-12-24): سجل القيم الرسمية + «آخر تحقق» في كل صفحة (طلب نضال: الدقة مع الوقت).
// البيانات بين /*VALS*/ و/*END*/ بصيغة JSON، وbuild_linked.py يطلعها كملف values.json للمستودع (المراجعة المجدولة كل 3 شهور تقراه).
// t: o رسمي (من المصدر الرسمي، آخر تحقق LNV.at) · t تدريبي (قيمة للتدريب بس) · s في المحاكي (افتراض المحاكي).
// العرض: تبويب «القيم الرسمية» داخل «المراجع» في المساعد (#lib و LBV='vals'، والرابط المباشر #lib/vals)، وسطر في تذييل كل صفحة.
const LNV=/*VALS*/{"at":"2026-12","atAr":"ديسمبر 2026","atEn":"December 2026",
"src":{"qiwa":["قوى","Qiwa","https://qiwa.sa"],"law":["وزارة الموارد البشرية (نظام العمل)","HRSD (Labor Law)","https://hrsd.gov.sa"],"mq":["مقيم","Muqeem","https://muqeem.sa"],"gs":["التأمينات الاجتماعية","GOSI","https://www.gosi.gov.sa"],"md":["مُدد","Mudad","https://mudad.com.sa"],"cc":["الغرفة التجارية","Chamber of Commerce","https://chamber.org.sa"],"mc":["وزارة التجارة","Ministry of Commerce","https://mc.gov.sa"],"bl":["بلدي","Balady","https://balady.gov.sa"],"misa":["وزارة الاستثمار","Ministry of Investment","https://misa.gov.sa"],"sn":["صناعي","Senaei","https://industry.sa"]},
"groups":[["qiwa","قوى","Qiwa"],["law","نظام العمل","Labor Law"],["mq","مقيم","Muqeem"],["gs","التأمينات الاجتماعية","GOSI"],["md","مُدد","Mudad"],["cc","الغرفة التجارية","Chamber of Commerce"],["bl","بلدي","Balady"],["bz","منصة الأعمال","Business Platform"],["sn","صناعي","Senaei"]],
"v":[
["qiwa","qiwa","o","رخصة العمل: الرسم 100 ريال في السنة، والمقابل المالي 700 ريال في الشهر للوافد إذا عدد الوافدين ما يزيد على السعوديين، و800 ريال إذا زاد.","Work permit: 100 SAR a year, plus an expat levy of 700 SAR a month when expats do not outnumber Saudis, and 800 SAR when they do."],
["qiwa","qiwa","o","مدة رخصة العمل 3 أو 6 أو 9 أو 12 شهر، وتطلع خلال أول 90 يوم من دخول العامل المملكة.","A work permit lasts 3, 6, 9 or 12 months and is issued within the worker's first 90 days in the Kingdom."],
["qiwa","qiwa","o","التأشيرة الدائمة 2,000 ريال للتأشيرة، وتنخصم من رصيد المنشأة في وزارة الداخلية.","A permanent work visa costs 2,000 SAR per visa, deducted from the establishment's Ministry of Interior balance."],
["qiwa","qiwa","o","نقل الخدمات: الخطوة الأخيرة عند وزارة الداخلية تاخذ لين 14 يوم.","Transfer of services: the last step at the Ministry of Interior takes up to 14 days."],
["qiwa","qiwa","o","طلب توثيق العقد ينلغي إذا ما رد الموظف خلال 10 أيام.","A contract documentation request is cancelled if the employee does not respond within 10 days."],
["qiwa","qiwa","o","الاعتراض على المخالفة خلال 60 يوم من صدورها.","A violation can be appealed within 60 days of its issue."],
["qiwa","qiwa","o","اللائحة النموذجية لتنظيم العمل للمنشآت اللي فيها 49 موظف أو أقل، وتنعتمد تلقائياً.","The model work regulations are for establishments with 49 employees or fewer and are approved automatically."],
["qiwa","qiwa","o","شهادة التوطين تحتاج نطاق أخضر منخفض أو أعلى.","The Saudization certificate needs a Low Green band or higher."],
["qiwa","qiwa","s","صلاحية شهادة التوطين 3 أشهر.","The Saudization certificate is valid for 3 months."],
["qiwa","qiwa","o","شهادة حماية الأجور في قوى تحتاج التزام 50% أو أكثر خلال آخر 12 شهر.","The wage protection certificate in Qiwa needs 50% compliance or more over the last 12 months."],
["qiwa","qiwa","o","فترة التأسيس للمنشأة الجديدة 6 أشهر من فتح ملفها في قوى، وفيها تطلب تأشيرات التأسيس.","A new establishment's founding period is 6 months from opening its Qiwa file, and founding visas are requested during it."],
["qiwa","qiwa","t","رسوم الاشتراك في قوى 2,000 ريال.","The Qiwa subscription fee is 2,000 SAR."],
["qiwa","qiwa","t","فترة الإشعار عند الاستقالة 30 يوم.","The notice period on resignation is 30 days."],
["law","law","o","فترة التجربة 90 يوم، وتمتد لين 180 يوم باتفاق مكتوب (المادة 53).","The probation period is 90 days and can be extended to 180 days by written agreement (Article 53)."],
["law","law","o","ساعات العمل 8 في اليوم و48 في الأسبوع (المادة 98).","Working hours are 8 a day and 48 a week (Article 98)."],
["law","law","o","مكافأة نهاية الخدمة: نصف أجر شهر عن كل سنة من أول 5 سنوات، وأجر شهر عن كل سنة بعدها (المادة 84).","End-of-service award: half a month's wage for each of the first 5 years, and a full month's wage for each year after (Article 84)."],
["law","law","o","إذا ما انصرف أجر العامل 3 أشهر متتالية، يحق له ينقل خدماته بدون موافقة صاحب العمل.","If a worker's wage is unpaid for 3 consecutive months, the worker may transfer services without the employer's approval."],
["law","md","o","عقد العمل الموثق سند تنفيذي: إذا ما انصرف الأجر كامل يقدر العامل ينفذه بعد 30 يوم من استحقاقه، وإذا انصرف جزء منه بعد 90 يوم.","A documented employment contract is an enforceable instrument: if the wage is unpaid the worker can enforce it 30 days after it is due, or 90 days after if part was paid."],
["mq","mq","o","رسم الإقامة 650 ريال في السنة، والتجديد 3 أو 6 أو 9 أشهر بنسبته: 163 و325 و488 ريال.","The iqama fee is 650 SAR a year; renewing for 3, 6 or 9 months costs a pro-rated 163, 325 or 488 SAR."],
["mq","mq","o","الإقامة تطلع خلال 90 يوم من دخول العامل، وبعدها غرامة 500 ريال.","The iqama must be issued within 90 days of the worker's entry, after which there is a 500 SAR fine."],
["mq","mq","o","غرامة تأخير تجديد الإقامة تبدأ بعد 3 أيام من انتهائها: 500 ريال أول مرة، و1,000 ريال إذا تكرر.","The late iqama renewal fine starts 3 days after expiry: 500 SAR the first time and 1,000 SAR if repeated."],
["mq","mq","o","الخروج والعودة: المفردة 200 ريال لشهرين و100 لكل شهر زيادة، والمتعددة 500 ريال لـ3 أشهر و200 لكل شهر زيادة، وتحتاج جواز صالح أكثر من 90 يوم.","Exit and re-entry: single 200 SAR for two months plus 100 per extra month; multiple 500 SAR for 3 months plus 200 per extra month; the passport must be valid for more than 90 days."],
["mq","mq","o","الخروج النهائي بدون رسوم، وصلاحيته 60 يوم، وإلغاؤه بعدها 1,000 ريال.","Final exit has no fee and is valid for 60 days; cancelling it after that costs 1,000 SAR."],
["mq","mq","o","الخروج النهائي خلال فترة التجربة للمقيم اللي ما كمّل 90 يوم من دخوله.","Final exit during probation is for a resident who has not completed 90 days since entry."],
["mq","mq","o","باقات مقيم للمنشأة اللي عندها من 0 إلى 9 مقيمين: أساسي 1,100، ومطور 1,210، واحترافي 1,485 ريال، والمستخدم الإضافي 150 ريال.","Muqeem packages for 0 to 9 residents: Basic 1,100, Advanced 1,210 and Professional 1,485 SAR; an extra user is 150 SAR."],
["mq","mq","o","نقاط مقيم: كل 5 نقاط بريال. تمديد الخروج والعودة 450 نقطة، وتحديث الجواز 300، والخروج النهائي خلال التجربة 300، وبلاغ فقدان الإقامة 150، وطباعة الإقامة 75 (150 مع التوصيل)، والاسم المترجم 125، وإسقاط مقيم 350، والتقارير 125.","Muqeem points: 5 points per riyal. Extending exit and re-entry 450 points, passport update 300, final exit during probation 300, lost iqama report 150, iqama printing 75 (150 with delivery), translated name 125, dropping a resident 350, reports 125."],
["gs","gs","o","السعودي المسجل قبل 3 يوليو 2024: 9.75% على الموظف، و11.75% على صاحب العمل.","A Saudi registered before 3 July 2024: 9.75% on the employee and 11.75% on the employer."],
["gs","gs","o","السعودي المشترك الجديد: المعاشات 10% على كل طرف من يوليو 2026، وتزيد 0.5% كل يوليو لين 11% في 2028، وفوقها ساند 0.75% لكل طرف، و2% أخطار مهنية على صاحب العمل.","A newly registered Saudi: pensions 10% on each party from July 2026, rising 0.5% every July to 11% in 2028, plus SANED 0.75% on each party and 2% occupational hazards on the employer."],
["gs","gs","o","غير السعودي: 2% أخطار مهنية على صاحب العمل بس.","A non-Saudi: 2% occupational hazards on the employer only."],
["gs","gs","o","الأجر الخاضع للاشتراك: الأساسي والسكن والعمولات، والحد الأعلى 45,000 ريال.","Contributory wage: basic, housing and commissions, capped at 45,000 SAR."],
["gs","gs","o","الاشتراكات تنسدد قبل يوم 15 من الشهر اللي بعده، وغرامة التأخير 2% عن كل شهر أو جزء منه.","Contributions are due before the 15th of the following month; the late fine is 2% for each month or part of a month."],
["gs","gs","o","تسجيل المشترك قبل منتصف الشهر اللي بعد التحاقه، واستبعاده قبل نهاية شهر خروجه.","Register a contributor by the middle of the month after joining, and exclude them by the end of the month they leave."],
["gs","gs","o","إصابة العمل: المصاب يبلّغ صاحب العمل خلال 7 أيام، وصاحب العمل يبلّغ التأمينات خلال 3 أيام من علمه.","Work injury: the injured worker tells the employer within 7 days, and the employer reports it to GOSI within 3 days of knowing."],
["gs","gs","o","تقسيط المديونية إذا وصلت 6,000 ريال أو أكثر.","Debt can be paid in instalments once it reaches 6,000 SAR or more."],
["gs","gs","o","تاريخ الالتحاق ما يتعدل بعد 24 شهر، والإضافة بأثر رجعي لين 24 شهر قبل الطلب.","The joining date cannot be changed after 24 months, and backdated additions go back at most 24 months before the request."],
["gs","gs","o","إعفاء غرامات التأخير: السداد خلال 7 أيام عمل من اعتماد الطلب، وإلا ينلغي الإعفاء.","Late fine waiver: payment within 7 working days of approval, or the waiver is cancelled."],
["md","md","o","الأجر يستحق أول يوم من كل شهر ميلادي، وملف حماية الأجور يترفع خلال 30 يوم من الاستحقاق.","Wages are due on the first day of each Gregorian month, and the wage protection file is uploaded within 30 days of that date."],
["md","md","o","التبرير اللي يوصل للعامل: إذا ما رد خلال 3 أيام، النظام يعالجه تلقائياً.","A justification sent to the worker is processed automatically if the worker does not respond within 3 days."],
["md","md","o","الباقة الأساسية مجانية، والممتازة سنوية شامل الضريبة 15%: 460 ريال (0 إلى 9 موظفين)، و575 (10 إلى 29)، و690 (30 إلى 59)، و805 (60 إلى 99)، و920 (100 إلى 1000).","The basic package is free; the premium package is yearly, VAT 15% included: 460 SAR (0 to 9 employees), 575 (10 to 29), 690 (30 to 59), 805 (60 to 99) and 920 (100 to 1000)."],
["md","md","o","تحويل الرواتب برسوم رمزية 3 ريال، في الباقة الممتازة.","Salary transfers cost a token 3 SAR, in the premium package."],
["md","md","o","مستويات الالتزام: الأزرق (الافتراضي)، والذهبي بعد 6 أشهر التزام متتالية، والماسي بعد 12 شهر؛ وقيمة النقاط لكل ريال 3 و4 و5.","Compliance levels: Blue (default), Gold after 6 consecutive compliant months, Diamond after 12; points per riyal are 3, 4 and 5."],
["md","md","o","شهادة الالتزام: معدل 70% أو أكثر خلال 12 شهر، أو 50% للمنشأة الحديثة.","Compliance certificate: a rate of 70% or more over 12 months, or 50% for a new establishment."],
["md","md","t","نسبة الالتزام المطلوبة عشان الشهر ينحسب ملتزم 80%.","The compliance rate required for a month to count as compliant is 80%."],
["md","md","s","رسوم تحويل الرواتب تنخصم من نقاط مُدد، والريال بـ3 نقاط.","Salary transfer fees are deducted from Mudad points, at 3 points per riyal."],
["cc","cc","o","تصديق المستند 35 ريال من البوابة الرقمية، و40 ريال من الفروع ومراكز الخدمات.","Document attestation is 35 SAR on the digital portal and 40 SAR at branches and service centres."],
["cc","mc","o","السجل التجاري الجديد معفى من رسوم الاشتراك 3 سنوات، وفي السنة الرابعة والخامسة رسوم مخفضة: 500 ريال للمؤسسات، و200 ريال للشركات اللي رأس مالها أقل من 375 ألف ريال وعمالها 5 أو أقل.","A new commercial registration is exempt from subscription fees for 3 years; in years 4 and 5 the fees are reduced: 500 SAR for sole establishments, and 200 SAR for companies with capital under 375,000 SAR and 5 workers or fewer."],
["cc","cc","o","المسابقة التجارية: الطلب قبل البداية بـ30 يوم على الأقل، والمدة ما تتجاوز 60 يوم، ومسابقتين بالكثير في السنة، والمراجعة خلال 7 أيام.","Commercial competition: apply at least 30 days before it starts; it lasts no more than 60 days; at most two a year; review within 7 days."],
["cc","cc","o","رسوم المسابقة: التصريح 500 ريال، وتصديق التعهد 35 ريال، والسحب 600 ريال في أيام الأسبوع و1,000 ريال في الإجازات الرسمية.","Competition fees: permit 500 SAR, undertaking attestation 35 SAR, and the draw 600 SAR on weekdays and 1,000 SAR on official holidays."],
["cc","cc","o","شهادة منشأ لإعادة التصدير: التصريح 100 ريال، وتصديق التعهد 35، وتصديق فاتورة البيع 35، و20 ريال لكل دولة إضافية.","Certificate of origin for re-export: permit 100 SAR, undertaking attestation 35, sales invoice attestation 35, and 20 SAR for each extra country."],
["cc","cc","t","رسوم تجديد الاشتراك 2,000 ريال، وفئة الاشتراك.","The subscription renewal fee of 2,000 SAR, and the subscription category."],
["bl","bl","t","رسوم الرخصة التجارية: الأكبر بين 1,000 ريال والمساحة × 8.","Commercial license fee: the larger of 1,000 SAR and the area × 8."],
["bl","bl","t","رسوم الدفاع المدني 300 ريال، والشهادة الصحية 50 ريال، وغرامة تأخير التجديد 1,000 ريال.","Civil Defense fee 300 SAR, health certificate 50 SAR, and late renewal fine 1,000 SAR."],
["bl","bl","s","الرخصة سنة وحدة، والبلدية تراجع النشاط غير الفوري خلال 3 أيام.","A license lasts one year, and the municipality reviews a non-instant activity within 3 days."],
["bz","misa","o","تسجيل المستثمر الأجنبي: المراجعة 10 أيام عمل، وبعد القبول تسدد الرسوم خلال 15 يوم عمل.","Foreign investor registration: the review takes 10 working days, and after approval the fee is paid within 15 working days."],
["bz","misa","t","مبلغ رسوم تسجيل المستثمر.","The investor registration fee amount."],
["bz","mc","o","الاسم التجاري ينحجز بدون نوع الكيان، والمنشأة لها سجل تجاري واحد (نظام السجل التجاري ونظام الأسماء التجارية من 3 أبريل 2025).","A trade name is reserved without the entity type, and an establishment has one commercial registration (Commercial Register and Trade Names laws, from 3 April 2025)."],
["bz","mc","o","السجل التجاري يتأكد سنوياً بدل التجديد.","The commercial registration is confirmed yearly instead of renewed."],
["sn","sn","o","الترخيص الصناعي على 3 مراحل: التأسيس (مجاني)، ثم الإنشاء (عقد الإيجار وشهادة الامتثال البيئي للإنشاء)، ثم الإنتاج (شهادة الامتثال للتشغيل وسلامة ورخصة بلدي سارية للمصنع).","The industrial license has 3 stages: Establishment (free), then Construction (lease contract and environmental compliance certificate for construction), then Production (operating compliance certificate, Salama and a valid Balady factory license)."],
["sn","sn","o","صلاحية الترخيص الصناعي 5 سنوات.","The industrial license is valid for 5 years."]
]}/*END*/;
const LNV_TY={o:['رسمي','Official'],t:['تدريبي','Training'],s:['في المحاكي','In the simulator']};
function lnVFoot(){const L=EN_FULL?1:0;return `<span class="lnvf" data-ln-keep><span>${L?'Fees and rules last checked: '+LNV.atEn:'آخر تحقق من الرسوم والأنظمة: '+LNV.atAr}</span><span> · </span><a href="#lib/vals">${L?'Official values':'القيم الرسمية'}</a></span>`}
function lnVView(){const L=EN_FULL?1:0,ty=k=>`<span class="lnvt ${k}">${LNV_TY[k][L]}</span>`,host=u=>u.replace(/^https?:\/\/(www\.)?/,'');
 const head=`<section class="card lnvh"><h2>${L?'Official values':'القيم الرسمية'}</h2><p><b>${L?'Last checked: '+LNV.atEn+'.':'آخر تحقق: '+LNV.atAr+'.'}</b> ${L?'These are all the fees, rates and periods the simulator uses, each with its official source. Rules and fees change, so check the source before any real transaction.':'هذي كل الرسوم والنسب والمدد اللي يستخدمها المحاكي، ومع كل وحدة مصدرها الرسمي. الأنظمة والرسوم تتغير، فقبل أي معاملة حقيقية تأكد من المصدر.'}</p>
 <p class="lnvk">${ty('o')}<span>${L?'from the official source':'من المصدر الرسمي'}</span>${ty('t')}<span>${L?'a value for training only':'قيمة للتدريب بس'}</span>${ty('s')}<span>${L?'an assumption of the simulator':'افتراض المحاكي'}</span></p></section>`;
 const g=LNV.groups.map(([k,ar,en])=>{const R=LNV.v.filter(x=>x[0]===k);if(!R.length)return '';
  return `<section class="card lnvg"><h3>${L?en:ar}</h3><ul class="lnvl">${R.map(x=>{const s=LNV.src[x[1]];return `<li>${ty(x[2])}<span class="lnvx">${esc(L?x[4]:x[3])}</span>${x[2]==='o'?`<a class="lnvs" href="${s[2]}" target="_blank" rel="noopener noreferrer">${esc(L?s[1]:s[0])} · <bdi>${host(s[2])}</bdi></a>`:''}</li>`}).join('')}</ul></section>`}).join('');
 return `<div class="lnvw" data-ln-keep lang="${L?'en':'ar'}">${head}${g}</div>`}
const _q49LV=A.libV;A.libV=x=>{if(x==='vals'){LBV='vals';return}_q49LV(x)};
const _q49L=vLib2;vLib2=function(){const tab=`<button role="tab" data-a="libV" data-x="vals" class="${LBV==='vals'?'on':''}" aria-selected="${LBV==='vals'}">القيم الرسمية</button>`;
 if(LBV==='vals')return lnVTab(lbShell(lnVView()).replace(/<button[^>]*data-x="ask"[^>]*>[\s\S]*?<\/button>/,''),tab); // نفس q27: بدون «اسأل المكتبة»
 return lnVTab(_q49L(),tab)};
function lnVTab(h,tab){const i=h.indexOf('data-x="train"');if(i<0)return h;const j=h.indexOf('</button>',i);return j<0?h:h.slice(0,j+9)+tab+h.slice(j+9)}
const _r49=render;render=function(){if(location.hash==='#lib/vals')LBV='vals';const r=_r49.apply(this,arguments);try{const f=document.querySelector('#app .foot');if(f&&!f.querySelector('.lnvf'))f.insertAdjacentHTML('beforeend',' '+lnVFoot())}catch(e){}return r};
document.head.insertAdjacentHTML('beforeend',`<style id="q49css">.lnvf{white-space:nowrap}.lnvf a{font-weight:600}
.lnvw .lnvh h2{margin:0 0 6px}.lnvw .lnvk{display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px;margin:8px 0 0;font-size:13px;color:#4b4760}
.lnvt{display:inline-block;flex:none;border-radius:999px;padding:1px 9px;font-size:12px;font-weight:700;white-space:nowrap}.lnvt.o{background:#e7f5ec;color:#1e6b3a}.lnvt.t{background:#fff4e0;color:#8a4b00}.lnvt.s{background:#eceef4;color:#3f4659}
.lnvg h3{margin:0 0 8px}.lnvl{list-style:none;margin:0;padding:0}.lnvl li{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 10px;padding:9px 0;border-bottom:1px solid #eef0f6}.lnvl li:last-child{border-bottom:0}
.lnvx{flex:1 1 280px;line-height:1.6}.lnvs{font-size:12.5px;color:#3730a3;white-space:nowrap}</style>`);
const _st49=selftest2;selftest2=function(o,T){_st49(o,T);const r={};try{
 r.data=LNV.v.length>=50&&LNV.v.every(x=>x.length===5&&LNV.groups.some(g=>g[0]===x[0])&&LNV.src[x[1]]&&'ots'.includes(x[2])&&x[3].length>15&&x[4].length>15&&!/[\u0621-\u064a]/.test(x[4]))&&Object.values(LNV.src).every(s=>/^https:\/\//.test(s[2]))&&/^\d{4}-\d{2}$/.test(LNV.at);
 const sv=LBV;LBV='vals';const h=vLib2();LBV=sv;const t=vLib2();
 r.view=!h.includes('data-x="ask"')&&h.includes('class="lnvw"')&&(h.match(/class="card lnvg"/g)||[]).length===LNV.groups.length&&(h.match(/<li><span class="lnvt/g)||[]).length===LNV.v.length&&h.includes('data-x="vals" class="on"');
 r.tab=t.includes('data-x="vals"')&&!t.includes('class="lnvw"');r.foot=lnVFoot().includes('#lib/vals')&&lnVFoot().includes(EN_FULL?LNV.atEn:LNV.atAr)}catch(e){r.err=e.message}o.vals=r};

// q50.js (2026-12-24): زر «الرئيسية» (أيقونة بيت) فوق جنب زر اللغة، بدل زر «المنصات» العائم (طلب نضال).
// زر «المنصات» العائم (#lnk من link.js) صار مخفي في كل الصفحات؛ كوده (link.js وq38 وq43) باقي وينشال في تنظيف جاي.
// الزر يطلع في رأس كل صفحة منصة، وفي زاوية شاشات الدخول (.ln-gbar من q46)، وفي المساعد والمراجع، ويفتح «المنشأة»
// (index.html، أو #h/home داخل نفس الصفحة). ما يطلع في شاشات «المنشأة» نفسها لأن القائمة الجانبية فيها.
// عليه رقم أحمر بعدد البنود العاجلة (من S.rvSum.a مثل شارة q38). النصوص عربي وإنجليزي هنا (data-ln-keep).
Object.assign(IP,{hHome:'M3 11.5L12 4l9 7.5M5.5 10v10h4.5v-6h4v6h4.5V10'});
document.head.insertAdjacentHTML('beforeend',`<style id="q50css">#lnk{display:none!important}
.ln-home{position:relative;padding:0 10px;text-decoration:none}.ln-home .lnhb{position:absolute;top:-7px;inset-inline-end:-7px;min-width:18px;height:18px;padding:0 5px;border-radius:999px;background:#c62828;color:#fff;font-size:11px;font-weight:700;line-height:18px;text-align:center;box-shadow:0 0 0 2px #fff}
@media print{.ln-home{display:none!important}}
@media(max-width:480px){#app header.top .tr{gap:6px}#app header.top .brand{gap:8px}#app header.top #lnLang{padding:0 9px}#app header.top #lnLang svg{display:none}#app header.top .ln-home{padding:0 8px}}
@media(max-width:380px){#app header.top .tr{gap:4px}#app header.top .brand{gap:6px}#app header.top .brand b{font-size:13px}}</style>`);
function lnHomeN(){let n=0;try{n=S.rvSum&&typeof S.rvSum.a==='number'?S.rvSum.a:rvItems().filter(x=>x.lv==='a').length}catch(e){}return n}
function lnHomeMake(n,href){const a=document.createElement('a'),L=EN_FULL?1:0;a.id='lnHome';a.className='ln-top ln-home';a.href=href;a.setAttribute('data-ln-keep','');
 a.innerHTML=ic('hHome')+(n?`<span class="lnhb" aria-hidden="true">${n>99?'99+':n}</span>`:'');
 a.title=n?(L?`Home: ${n} urgent items`:`الرئيسية: ${n} بند عاجل`):(L?'Home':'الرئيسية');a.setAttribute('aria-label',a.title);return a}
function lnHomeSet(){const app=document.getElementById('app'),old=document.getElementById('lnHome');
 // شاشات «المنشأة» تُعرف بقائمتها الجانبية، لأن كلاس hrx يبقى على #app حتى في المساعد والمراجع داخل نفس الصفحة.
 if(!app||(HR_PG&&app.querySelector('.lay>nav.side'))){if(old)old.remove();return}
 const lang=document.getElementById('lnLang'),slot=lang&&(lang.closest('#app header.top .tr')||lang.closest('.ln-gbar'));
 if(!slot){if(old)old.remove();return}
 const n=lnHomeN(),href=HR_PG?'#h/home':'index.html';
 if(old&&old.parentElement===slot&&old.dataset.k===n+'|'+href+'|'+EN_FULL){if(old.previousElementSibling!==lang)lang.after(old);return}
 if(old)old.remove();const a=lnHomeMake(n,href);a.dataset.k=n+'|'+href+'|'+EN_FULL;lang.after(a)}
const _r50=render;render=function(){const r=_r50.apply(this,arguments);try{lnHomeSet()}catch(e){}return r};
const _st50=selftest2;selftest2=function(o,T){_st50(o,T);const r={};try{
 const a=lnHomeMake(7,'index.html'),b=lnHomeMake(0,'#h/home'),L=EN_FULL;
 r.make=a.getAttribute('href')==='index.html'&&!!a.querySelector('svg.i')&&a.querySelector('.lnhb').textContent==='7'&&a.getAttribute('aria-label')===(L?'Home: 7 urgent items':'الرئيسية: 7 بند عاجل')&&!b.querySelector('.lnhb')&&b.title===(L?'Home':'الرئيسية')&&a.hasAttribute('data-ln-keep');
 r.big=lnHomeMake(150,'x').querySelector('.lnhb').textContent==='99+';r.n=typeof lnHomeN()==='number';
 r.pill=[...document.styleSheets].some(s=>{try{return [...s.cssRules].some(c=>c.selectorText==='#lnk'&&/none/.test(c.style.display))}catch(e){return false}})||!!document.getElementById('q50css')}catch(e){r.err=e.message}o.home=r};

// q51.js (2026-12-24): الفيديو التعريفي داخل صفحة «المنشأة» مثل يوتيوب (طلب نضال).
// فيديو واحد كامل بالإنجليزي (guide.mp4 جنب index.html) وترجمة عربية تظهر وتختفي بزر CC في المشغّل، حتى في ملء الشاشة.
// الفيديو صامت (طلب نضال: بدون موسيقى وصوت)، فما فيه زر صوت.
// الترجمة نصوص هنا (LNV_CUES) مو محروقة في الفيديو، فتشتغل على GitHub وفي Claude ومن ملفات الجهاز. الافتراضي: ظاهرة في الصفحة العربي،
// مخفية في الإنجليزي، واختيار المتدرب ينحفظ (ln-vid-cc). «إخفاء» يحفظ ln-vid-hide، والزر اللي فوق يرجّع المربع ويشغّله.
// الترجمة والفصول تنولد من tools/film/mkfull.py وتنحط بين العلامات بـtools/film/putsubs.py. لا تعدّلها هنا بيدك.
Object.assign(IP,{hPlay:'M8 5.5v13l11-6.5z',hPause:'M8.5 5v14M15.5 5v14',hFull:'M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5',hFullX:'M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5',hAgain:'M4.500 12a7.500 7.500 0 1 0 2.400-5.500M4.500 4v4.500H9'});
document.head.insertAdjacentHTML('beforeend',`<style id="q51css">
#lnVCard{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);gap:18px;align-items:start;background:#fff;border:1px solid var(--line,#e3e0ea);border-radius:16px;padding:14px;margin:0 0 16px}
#lnVCard.on{grid-template-columns:minmax(0,1fr);gap:12px}
#lnVCard .vw{position:relative;aspect-ratio:16/9;border-radius:12px;overflow:hidden;background:#000;container-type:inline-size;direction:ltr;user-select:none;-webkit-user-select:none}
#lnVCard .vw:focus-visible{outline:3px solid #ffbf47;outline-offset:3px}
#lnVCard .vw>video,#lnVCard .vp img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;display:block;background:#000}
#lnVCard .vw:fullscreen{width:100vw;height:100vh;aspect-ratio:auto;border-radius:0;outline:0}#lnVCard .vw:-webkit-full-screen{width:100vw;height:100vh;aspect-ratio:auto;border-radius:0}
#lnVCard .vw.hid{cursor:none}
#lnVCard .vp{position:absolute;inset:0;width:100%;height:100%;border:0;padding:0;margin:0;background:none;cursor:pointer;display:none;border-radius:0}#lnVCard .idle .vp{display:block}
#lnVCard .pl{position:absolute;inset:0;margin:auto;width:76px;height:76px;border-radius:50%;background:rgba(20,12,40,.78);display:flex;align-items:center;justify-content:center;box-shadow:0 8px 24px rgba(0,0,0,.35);transition:transform .15s;pointer-events:none}
#lnVCard .vp:hover .pl{transform:scale(1.07)}#lnVCard .pl svg{width:34px;height:34px;color:#fff}#lnVCard .vp .pl svg{fill:#fff;stroke:none;margin-left:5px}#lnVCard .again .vp .pl svg{fill:none;stroke:currentColor;margin-left:0}
#lnVCard .vp .du{position:absolute;bottom:10px;right:10px;background:rgba(0,0,0,.78);color:#fff;font-size:12.5px;font-weight:700;padding:3px 7px;border-radius:6px}
#lnVCard .sub{position:absolute;left:0;right:0;bottom:2.4%;display:flex;justify-content:center;pointer-events:none;padding:0 3%;transition:bottom .18s}#lnVCard .ctl .sub{bottom:52px}
#lnVCard .sub span{background:rgba(10,6,22,.84);color:#fff;border-radius:.35em;padding:.2em .7em .26em;font-size:16px;font-size:clamp(13px,2.7cqw,46px);line-height:1.45;font-weight:600;text-align:center;direction:rtl}#lnVCard .sub span:empty{display:none}
#lnVCard .vb{position:absolute;left:0;right:0;bottom:0;display:flex;align-items:center;gap:2px;padding:14px 8px 4px;background:linear-gradient(transparent,rgba(8,4,20,.88) 45%);opacity:0;pointer-events:none;transition:opacity .18s;color:#fff}#lnVCard .ctl .vb{opacity:1;pointer-events:auto}#lnVCard .idle .vb,#lnVCard .idle .sub{display:none}
#lnVCard .vb button{flex:none;width:36px;height:36px;border:0;border-radius:8px;background:none;color:#fff;padding:0;display:flex;align-items:center;justify-content:center;cursor:pointer}#lnVCard .vb button:hover{background:rgba(255,255,255,.16)}#lnVCard .vb button:focus-visible,#lnVCard .vb input:focus-visible{outline:2px solid #ffbf47;outline-offset:1px}#lnVCard .vb svg{width:21px;height:21px;color:#fff}
#lnVCard .vb .tm{flex:none;font-size:12.5px;font-weight:600;font-variant-numeric:tabular-nums;padding:0 6px;white-space:nowrap}
#lnVCard .vb .sk{position:relative;flex:1;height:24px;display:flex;align-items:center;min-width:40px}#lnVCard .vb .sk::before{content:"";position:absolute;left:0;right:0;height:4px;border-radius:2px;background:linear-gradient(90deg,#f5b942 var(--p,0%),rgba(255,255,255,.34) var(--p,0%))}
#lnVCard .vb .sk i{position:absolute;width:2px;height:4px;background:#120a26}#lnVCard .vb input{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:1;background:none;-webkit-appearance:none;appearance:none;cursor:pointer}
#lnVCard .vb input::-webkit-slider-runnable-track{height:24px;background:none}#lnVCard .vb input::-webkit-slider-thumb{-webkit-appearance:none;width:13px;height:13px;margin-top:5.500px;border-radius:50%;background:#f5b942;border:0}#lnVCard .vb input::-moz-range-track{background:none}#lnVCard .vb input::-moz-range-thumb{width:13px;height:13px;border:0;border-radius:50%;background:#f5b942}
#lnVCard .vb .cc b{font-size:12px;line-height:1;font-weight:800;letter-spacing:.3px;border:1.600px solid currentColor;border-radius:4px;padding:3px 4px;position:relative}#lnVCard .vb .cc[aria-pressed=true] b{background:#f5b942;border-color:#f5b942;color:#1b1236}
#lnVCard .er{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;text-align:center;padding:20px;background:rgba(14,9,28,.92);color:#fff;font-size:15px;line-height:1.6}
#lnVCard .load::after{content:"";position:absolute;inset:0;margin:auto;width:46px;height:46px;border-radius:50%;border:4px solid rgba(255,255,255,.28);border-top-color:#f5b942;animation:lnvsp .9s linear infinite;pointer-events:none}@keyframes lnvsp{to{transform:rotate(1turn)}}
#lnVCard .vt{display:flex;align-items:flex-start;justify-content:space-between;gap:8px;flex-wrap:wrap}#lnVCard h3{margin:4px 0 0;font-size:18px}#lnVCard .vs{margin:8px 0 10px;color:var(--mut,#5f5873);font-size:14px;line-height:1.6}#lnVCard.on .vs{display:none}#lnVCard.on .vt{margin-bottom:10px}
#lnVCard .vo{display:flex;gap:6px;flex-wrap:wrap}#lnVCard .vo button{flex:none;display:inline-flex;align-items:center;gap:6px;border:1px solid var(--line,#e3e0ea);background:#fff;border-radius:999px;padding:5px 12px;font-size:13px;cursor:pointer;color:#3b3550}#lnVCard .vo button[aria-pressed=true]{background:#efe9fb;border-color:#cdbdf0;color:#4b2f94;font-weight:600}
#lnVCard .ch{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:6px;max-height:214px;overflow-y:auto;overscroll-behavior:contain}#lnVCard .ch button{display:flex;align-items:center;justify-content:flex-start;gap:10px;width:100%;text-align:start;border:0;background:#f6f4fb;border-radius:10px;padding:7px 10px;font:inherit;font-size:13.5px;cursor:pointer;color:inherit}
#lnVCard .ch button:hover{background:#eeeaf8}#lnVCard .ch button[aria-current=true]{background:#e6dcfa;font-weight:600}#lnVCard .ch b{direction:ltr;color:var(--pri,#6b3fb6);font-size:12.5px;min-width:30px}
#lnVCard.on .ch{flex-direction:row;flex-wrap:wrap;max-height:none;overflow:visible}#lnVCard.on .ch button{width:auto;padding:6px 10px;gap:7px}
@media(max-width:760px){#lnVCard{grid-template-columns:minmax(0,1fr);gap:12px;padding:12px}#lnVCard .ch,#lnVCard.on .ch{flex-direction:row;flex-wrap:nowrap;max-height:none;overflow-x:auto;overflow-y:hidden;padding-bottom:4px}#lnVCard .ch li{flex:none}#lnVCard .ch button{width:auto;padding:7px 11px;gap:7px;white-space:nowrap}#lnVCard .pl{width:62px;height:62px}}
@media(max-width:600px){.top .ln-tv{padding:0 9px}.top .ln-tv span{display:none}#lnVCard .vb .vm{display:none}}
@media(max-width:480px){#app.hrx header.top .ln-tq,#app.hrx header.top .ln-tv{padding:0 7px}#app.hrx header.top .brand b{font-size:14px}}
@media(max-width:400px){#app.hrx header.top .brand .logo{display:none}#app.hrx header.top .brand b{font-size:13px}}
@media(prefers-reduced-motion:reduce){#lnVCard .pl,#lnVCard .vb,#lnVCard .sub{transition:none}#lnVCard .load::after{animation-duration:3s}}
@media print{.ln-tv,#lnVCard{display:none!important}}</style>`);
const LNVD=/*SUBS*/{"T":213.6,"cues":[[0.5,3.5,"محاكي المنصات الحكومية: بيئة تدريب ببيانات وهمية."],[3.6,6.9,"تتدرب فيه على معاملات المنصات، خطوة بخطوة."],[7.75,11.82,"ابدأ من صفحة «المنشأة»: خمس مؤشرات تبيّن وضع التزامها."],[11.9,15.22,"وتحتها كل شي يحتاج إجراء، والعاجل أول."],[15.3,18.22,"زر Open يوديك على طول للمنصة المطلوبة."],[18.3,21.48,"وتقدر تنسخ البنود للإكسل أو تطبع التقرير."],[22.05,25.92,"الموظفين والهيكل: ابحث وفلتر، وشوف تنبيهات كل موظف."],[26.0,29.92,"وملف الموظف يوضح وضعه في كل منصة."],[30.0,33.48,"والأقسام ومدراءها في هيكل واحد."],[34.05,38.52,"كل المنصات في مكان واحد، وكل بطاقة تبيّن لك العاجل فيها."],[38.6,42.32,"والبيانات تنتقل بين المنصات تلقائياً."],[42.4,45.48,"اختر المنصة عشان تفتحها."],[45.95,50.22,"الدخول محاكاة: اختر الحساب، وبعدها هوية وهمية."],[50.3,52.82,"طابق الرقم، مثل نفاذ."],[52.9,55.08,"بدون كلمات مرور، وبدون هويات حقيقية."],[55.55,58.22,"قوى، توثيق عقد: سلمان ما عنده عقد، فننشئ له واحد."],[58.3,61.02,"الخطوات بنفس ترتيب الدليل الرسمي."],[61.1,66.12,"والبيانات المساعدة تعلمك وش تكتب في كل خانة."],[66.2,70.12,"راجع الملخص وأرسل العقد."],[70.2,74.32,"والموظف يوافق عليه من قوى أفراد."],[74.4,76.68,"وكذا العقد توثّق."],[77.25,81.62,"كل شي مربوط ببعض: سلمان تسجّل في التأمينات تلقائياً."],[81.7,86.32,"ونطاق المنشأة ارتفع للأخضر المتوسط."],[86.4,91.08,"ونفس الشي رخص العمل والأجور والخروج النهائي."],[91.55,96.12,"الدفع محاكاة: رخصة عمل راجيش منتهية، فنجددها."],[96.2,99.22,"راجع الرسوم قبل الإرسال."],[99.3,102.02,"تطلع لك فاتورة سداد برقم وهمي."],[102.1,105.48,"وتدفع بمحاكاة البنك، بدون أي بيانات بنكية حقيقية."],[105.95,108.32,"مقيم، الإقامات والتأشيرات: إقامة راجيش منتهية بعد."],[108.4,111.02,"الرخصة المجددة وصلت هنا، فالشروط اكتملت."],[111.1,114.92,"ادفع الرسوم وتتجدد الإقامة."],[115.0,117.48,"ومن هنا تأشيرات الخروج والعودة والخروج النهائي."],[117.95,120.32,"التأمينات: أجر نورة المسجل ما يطابق عقدها."],[120.4,123.32,"تعدّله بنفس مبالغ العقد."],[123.4,126.32,"وتبلغ عن إصابة العمل قبل ما تنتهي المهلة."],[126.4,129.48,"وتتابع الفاتورة الشهرية وموعد سدادها."],[129.95,132.32,"مُدد، حماية الأجور: ملف أجور الشهر للحين ما انرفع."],[132.4,135.02,"ارفع ملف الأجور المعالج من البنك."],[135.1,137.72,"وتطلع لك نسبة الالتزام والمخالفات."],[137.8,141.48,"تبرر المخالفات، أو تصرف الرواتب من هنا."],[141.95,146.02,"الغرفة التجارية: تصديق الخطابات والشهادات."],[146.1,149.72,"بلدي: إصدار الرخص التجارية وتجديدها."],[149.8,153.48,"والشهادات الصحية لعمال المقصف."],[154.05,157.72,"تأسيس شركة من الصفر: المنشأة (ب) مصنع تأسسه بنفسك."],[157.8,161.72,"17 خطوة، من تسجيل المستثمر لأول ملف أجور."],[161.8,167.88,"ومعها منصتين زيادة: منصة الأعمال وصناعي."],[168.25,170.22,"«تلميحات»: تفتحها في أي وقت."],[170.3,173.52,"قدّم الوقت عشان تشوف المهل وهي تنتهي."],[173.6,176.92,"27 مهمة تدريبية، كل وحدة معها تلميح ورابط."],[177.0,179.88,"والمهمة اللي تخلصها تتأشر تلقائياً."],[180.35,183.92,"المساعد: اكتب اللي تبي تسويه بكلامك."],[184.0,186.92,"ويطلع لك كل خطوة مع رابط منصتها."],[187.0,190.62,"ومعه خطابات جاهزة وحاسبات."],[190.7,194.28,"والمراجع: نظام العمل بالمواضيع، والقيم الرسمية."],[194.75,199.22,"عربي أو إنجليزي، بضغطة زر."],[199.3,202.82,"وتقدمك ينحفظ تلقائياً."],[202.9,206.28,"وفي أول دخول تبدأ لك جولة تعريفية."],[206.9,210.0,"جاهز تبدأ؟ افتح صفحة «المنشأة» وابدأ أول مهمة."],[210.1,213.1,"كل البيانات وهمية، والمحاكي غير تابع لأي جهة حكومية."]],"ch":[[7.2,"المنشأة","Start from the Establishment page"],[21.6,"الموظفين والهيكل","Employees and structure"],[33.6,"كل المنصات","All the platforms in one place"],[45.6,"الدخول محاكاة","Sign-in is simulated"],[55.2,"قوى: توثيق عقد","Qiwa: document a contract"],[76.8,"كل شي مربوط ببعض","Everything is linked"],[91.2,"الدفع محاكاة","Payments are simulated"],[105.6,"مقيم","Muqeem: iqamas and visas"],[117.6,"التأمينات","GOSI: wages, injuries and bills"],[129.6,"مُدد","Mudad: wage protection"],[141.6,"الغرفة وبلدي","The Chamber and Balady"],[153.6,"تأسيس شركة","Set up a company from scratch"],[168.0,"التلميحات","Hints and training tasks"],[180.0,"المساعد والمراجع","Assistant and References"],[194.4,"اللغة والحفظ","Your language, your progress"]]}/*END*/;
const LNV_SRC='guide.mp4',LNV_IMG='guide-poster.jpg';
const lnVT=x=>{x=Math.max(0,Math.floor(x));return Math.floor(x/60)+':'+String(x%60).padStart(2,'0')};
let LNV_PLAY=0,LNV_DEF=0;
function lnVHidden(){try{return localStorage.getItem('ln-vid-hide')==='1'}catch(e){return false}}
let LNV_CC=null;function lnVCc(){if(LNV_CC==null){try{const x=localStorage.getItem('ln-vid-cc');if(x==='1'||x==='0')LNV_CC=x==='1'}catch(e){}}return LNV_CC==null?!EN_FULL:LNV_CC}
function lnVBtn(){if(!HR_PG||!document.querySelector('#app .lay>nav.side'))return;const tr=document.querySelector('#app header.top .tr');if(!tr||tr.querySelector('#lnVidB'))return;
 const b=document.createElement('button'),L=EN_FULL;b.type='button';b.id='lnVidB';b.className='ln-top ln-tv';b.setAttribute('data-a','vidGo');b.setAttribute('data-ln-keep','');
 b.innerHTML=ic('hPlay')+'<span>'+(L?'Intro video':'الفيديو التعريفي')+'</span>';b.title=(L?'Watch the intro video: ':'شاهد الفيديو التعريفي: ')+lnVT(LNVD.T);b.setAttribute('aria-label',b.title);
 const t=tr.querySelector('#lnTourB')||tr.querySelector('#lnLang');if(t)t.after(b);else tr.insertBefore(b,tr.firstElementChild)}
// المشغّل: يتركّب مرة وحدة وينتقل بين نسخ المربع (إعادة الرسم وتبديل اللغة) بدون ما يوقف
function lnVPlayer(){const w=document.createElement('div');w.className='vw idle';w.tabIndex=0;w.setAttribute('role','group');
 w.innerHTML=`<video playsinline muted preload="none"></video><div class="sub" aria-live="off"><span lang="ar" dir="rtl"></span></div><button type="button" class="vp"><img src="${LNV_IMG}" alt=""><span class="pl">${ic('hPlay')}</span><span class="du">${lnVT(LNVD.T)}</span></button>
 <div class="vb"><button type="button" class="pp">${ic('hPause')}</button><span class="tm">0:00 / ${lnVT(LNVD.T)}</span><span class="sk">${LNVD.ch.map(c=>`<i style="left:${(c[0]/LNVD.T*100).toFixed(2)}%"></i>`).join('')}<input type="range" min="0" max="${LNVD.T}" step="0.1" value="0"></span><button type="button" class="cc"><b>CC</b></button><button type="button" class="fs">${ic('hFull')}</button></div>`;
 const q=s=>w.querySelector(s),v=q('video'),sp=q('.sub span'),sk=q('.sk'),rg=q('input');let raf=0,hid=0,tt=null,drag=false,pend=null,whole=0;
 const canSeek=t=>{try{const s=v.seekable,b=v.buffered;if(s.length&&s.end(s.length-1)>=(v.duration||LNVD.T)-1)return true;for(let i=0;i<b.length;i++)if(t>=b.start(i)&&t<b.end(i)-.4)return true;return t<.1}catch(e){return true}};
 const getAll=(t,play)=>{pend=t;if(whole)return whole===1;whole=1;w.classList.add('load');v.pause();fetch(LNV_SRC,{cache:'no-store'}).then(r=>{if(!r.ok)throw 0;return r.blob()}).then(b=>{whole=2;v.src=URL.createObjectURL(new Blob([b],{type:'video/mp4'}));v.addEventListener('loadedmetadata',()=>{v.currentTime=pend||0;pend=null;w.classList.remove('load');if(play)w._go(null)},{once:true});v.load()}).catch(()=>{whole=3;w.classList.remove('load');err()});return true};
 const seek=t=>{if(v.readyState<1){pend=t;return}if(canSeek(t)||whole>1||!/^http/.test(location.protocol))v.currentTime=t;else getAll(t,!v.paused)};
 const cue=t=>{const c=lnVCc()?LNVD.cues.find(c=>t>=c[0]&&t<c[1]):null,x=c?c[2]:'';if(sp.textContent!==x)sp.textContent=x};
 const show=()=>{w.classList.add('ctl');w.classList.remove('hid');clearTimeout(hid);if(!v.paused&&!w.classList.contains('idle'))hid=setTimeout(()=>{if(!v.paused&&!drag&&!w.querySelector('.vb :focus-visible')){w.classList.remove('ctl');w.classList.add('hid')}},2600)};
 w._sync=()=>{const t=v.currentTime||0,T=v.duration&&isFinite(v.duration)?v.duration:LNVD.T;cue(t);if(!drag)rg.value=t;sk.style.setProperty('--p',(t/T*100)+'%');q('.tm').textContent=lnVT(t)+' / '+lnVT(T);rg.setAttribute('aria-valuetext',lnVT(t));
  let k=-1;LNVD.ch.forEach((c,i)=>{if(t>=c[0]-.05)k=i});const L=w.closest('#lnVCard');if(L)L.querySelectorAll('.ch button').forEach((b,i)=>{const on=i===k&&!w.classList.contains('idle');if((b.getAttribute('aria-current')==='true')!==on)b.setAttribute('aria-current',on)})};
 const loop=()=>{cancelAnimationFrame(raf);w._sync();if(!v.paused&&!v.ended)raf=requestAnimationFrame(loop)};
 w._lab=()=>{const L=EN_FULL,p=v.paused,cc=lnVCc(),set=(s,t)=>{const e=q(s);e.title=t;e.setAttribute('aria-label',t)},f=lnVFs(w);w.setAttribute('aria-label',L?'Video player':'مشغّل الفيديو');set('.vp',w.classList.contains('again')?(L?'Watch again':'شاهده مرة ثانية'):(L?'Play the intro video':'شغّل الفيديو التعريفي'));set('.pp',p?(L?'Play (k)':'تشغيل (k)'):(L?'Pause (k)':'إيقاف مؤقت (k)'));set('.cc',cc?(L?'Hide the Arabic subtitles (c)':'إخفاء الترجمة العربية (c)'):(L?'Show the Arabic subtitles (c)':'إظهار الترجمة العربية (c)'));q('.cc').setAttribute('aria-pressed',cc);set('.fs',f?(L?'Exit full screen (f)':'الخروج من ملء الشاشة (f)'):(L?'Full screen (f)':'ملء الشاشة (f)'));rg.setAttribute('aria-label',L?'Seek':'التقديم والترجيع');
  q('.pp').innerHTML=ic(p?'hPlay':'hPause');q('.fs').innerHTML=ic(f?'hFullX':'hFull')};
 w._go=t=>{if(!v.src){v.src=LNV_SRC;v.load();if(!tt&&v.addTextTrack&&window.VTTCue){try{tt=v.addTextTrack('subtitles','العربية','ar');tt.mode='hidden';LNVD.cues.forEach(c=>tt.addCue(new VTTCue(c[0],c[1],c[2])))}catch(e){}}}
  const er=q('.er');if(er)er.remove();w.classList.remove('idle','again');const C=w.closest('#lnVCard');if(C)C.classList.add('on');
  if(whole===1){if(t!=null)pend=t;return}
  try{const p=v.play();if(p&&p.catch)p.catch(()=>{})}catch(e){}if(t!=null)seek(t);show()};
 const tog=()=>{if(w.classList.contains('idle'))w._go(v.ended||w.classList.contains('again')?0:null);else if(v.paused)w._go(null);else v.pause()};
 w._cc=on=>{LNV_CC=on==null?!lnVCc():on;try{localStorage.setItem('ln-vid-cc',LNV_CC?'1':'0')}catch(e){}w._lab();w._sync();lnVCcB(w)};
 const fs=()=>{if(lnVFs(w)){(document.exitFullscreen||document.webkitExitFullscreen).call(document);return}const r=w.requestFullscreen||w.webkitRequestFullscreen;if(r){try{const p=r.call(w);if(p&&p.catch)p.catch(()=>{})}catch(e){}}else if(v.webkitEnterFullscreen){if(tt)tt.mode=lnVCc()?'showing':'hidden';try{v.webkitEnterFullscreen()}catch(e){}}};
 v.addEventListener('webkitendfullscreen',()=>{if(tt)tt.mode='hidden';w._lab()});
 v.addEventListener('play',()=>{w._lab();show();loop()});v.addEventListener('pause',()=>{w._lab();show();loop()});v.addEventListener('seeked',()=>w._sync());v.addEventListener('timeupdate',()=>{if(v.paused||document.hidden)w._sync()});
 v.addEventListener('waiting',()=>w.classList.add('load'));['playing','canplay','error','ended','pause'].forEach(e=>v.addEventListener(e,()=>{if(whole!==1)w.classList.remove('load')}));
 v.addEventListener('loadedmetadata',()=>{if(whole!==2&&pend!=null){const x=pend;pend=null;seek(x)}});
 v.addEventListener('ended',()=>{w.classList.add('idle','again');w.classList.remove('ctl','hid');q('.vp .pl').innerHTML=ic('hAgain');w._lab();w._sync()});
 const err=()=>{if(q('.er'))return;const d=document.createElement('div');d.className='er';d.dir=EN_FULL?'ltr':'rtl';d.textContent=EN_FULL?'The video could not be loaded. If you are opening the files from your computer, keep guide.mp4 in the same folder as index.html.':'الفيديو ما انحمل. إذا تفتح الملفات من جهازك، خل ملف guide.mp4 في نفس مجلد index.html.';w.appendChild(d)};
 v.addEventListener('error',()=>{if(!v.getAttribute('src')||whole===1)return;if(!whole&&/^http/.test(location.protocol))getAll(pend||0,true);else err()});
 q('.vp').onclick=tog;q('.pp').onclick=tog;q('.cc').onclick=()=>{w._cc();show()};q('.fs').onclick=fs;
 v.addEventListener('click',()=>{if(w._touch&&!w._vis){show();return}tog()});v.addEventListener('dblclick',fs);
 w.addEventListener('pointerdown',e=>{w._touch=e.pointerType==='touch';w._vis=w.classList.contains('ctl')},true);w.addEventListener('pointermove',e=>{if(e.pointerType!=='touch')show()});w.addEventListener('pointerleave',e=>{if(e.pointerType!=='touch'&&!v.paused&&!drag){w.classList.remove('ctl')}});w.addEventListener('focusin',show);
 rg.addEventListener('input',()=>{drag=true;if(canSeek(+rg.value))v.currentTime=+rg.value;w._sync();show()});rg.addEventListener('change',()=>{drag=false;seek(+rg.value);show()});
 w.addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;const k=e.key.toLowerCase(),on=e.target.tagName==='BUTTON';if((k===' '&&!on)||k==='k'||k==='ن')tog();else if(k==='arrowright'||k==='arrowleft'){seek(Math.max(0,Math.min(LNVD.T-.2,(v.currentTime||0)+(k==='arrowright'?5:-5))));w._sync();show()}else if(k==='c'||k==='ؤ')w._cc();else if(k==='f'||k==='ب')fs();else return;e.preventDefault();e.stopPropagation();show()});
 w._lab();return w}
const lnVFs=w=>{const e=document.fullscreenElement||document.webkitFullscreenElement;return !!e&&e===w};
['fullscreenchange','webkitfullscreenchange'].forEach(n=>document.addEventListener(n,()=>{const w=document.querySelector('#lnVCard .vw');if(w&&w._lab)w._lab();if(LNV_DEF&&!(w&&lnVFs(w))){LNV_DEF=0;render()}}));
function lnVCcB(w){const c=w.closest('#lnVCard'),b=c&&c.querySelector('.vcc');if(!b)return;const on=lnVCc(),L=EN_FULL;b.setAttribute('aria-pressed',on);b.textContent=L?'Arabic subtitles: '+(on?'on':'off'):'الترجمة العربية: '+(on?'ظاهرة':'مخفية')}
function lnVCard(w){const L=EN_FULL,c=document.createElement('section');c.id='lnVCard';c.dataset.l=L?'en':'ar';c.setAttribute('data-ln-keep','');c.setAttribute('aria-label',L?'Intro video':'الفيديو التعريفي');w=w||lnVPlayer();
 c.innerHTML=`<div class="vi"><div class="vt"><h3>${L?'Intro video':'الفيديو التعريفي'}</h3><div class="vo"><button type="button" class="vcc"></button><button type="button" class="vh" aria-label="${L?'Hide the intro video':'إخفاء الفيديو التعريفي'}">${L?'Hide':'إخفاء'} ×</button></div></div>
 <p class="vs">${L?`A full guide to the simulator in ${lnVT(LNVD.T)} minutes, with Arabic subtitles you can show or hide.`:`شرح كامل للمحاكي في ${lnVT(LNVD.T)} دقيقة. الفيديو بالإنجليزي، ومعه ترجمة عربية تظهرها أو تخفيها.`}</p>
 <ul class="ch">${LNVD.ch.map(x=>`<li><button type="button" data-t="${x[0]}"><b>${lnVT(x[0])}</b><span>${L?x[2]:x[1]}</span></button></li>`).join('')}</ul></div>`;
 c.prepend(w);if(!w.classList.contains('idle')||w.classList.contains('again'))c.classList.add('on');
 c.querySelectorAll('.ch button').forEach(b=>b.onclick=()=>{w._go(+b.dataset.t+.02);if(c.getBoundingClientRect().top<0)w.scrollIntoView({block:'start'})});c.querySelector('.vcc').onclick=()=>w._cc();
 c.querySelector('.vh').onclick=()=>{try{localStorage.setItem('ln-vid-hide','1')}catch(e){}try{c.querySelector('video').pause()}catch(e){}c.remove();toast(L?'You can bring it back with the Intro video button at the top.':'تقدر ترجّعه من زر «الفيديو التعريفي» فوق.')};
 lnVCcB(w);w._lab();return c}
function lnVSet(keep){const k=document.querySelector('#app .hxkpi');if(!HR_PG||!k||lnVHidden())return false;const c=keep?(keep.dataset.l===(EN_FULL?'en':'ar')?keep:lnVCard(keep.querySelector('.vw'))):lnVCard();if(k.previousElementSibling!==c)k.before(c);const w=c.querySelector('.vw');if(w&&w._sync)w._sync();return c}
A.vidGo=()=>{try{localStorage.removeItem('ln-vid-hide')}catch(e){}LNV_PLAY=1;if(document.querySelector('#app .hxkpi'))render();else location.hash='#h/home'};
const _r51=render;render=function(){const keep=document.getElementById('lnVCard'),fw=keep&&keep.querySelector('.vw');if(fw&&lnVFs(fw)){LNV_DEF=1;return}
 const fo=keep&&keep.contains(document.activeElement)?document.activeElement:null,sc=keep&&keep.querySelector('.ch')?keep.querySelector('.ch').scrollTop:0;if(keep)keep.remove();const r=_r51.apply(this,arguments);
 try{lnVBtn();const c=lnVSet(keep);if(c&&c===keep){if(sc)c.querySelector('.ch').scrollTop=sc;if(fo&&fo.isConnected)fo.focus({preventScroll:true})}if(c&&LNV_PLAY){LNV_PLAY=0;const w=c.querySelector('.vw');w._go(w.classList.contains('idle')?0:null);c.scrollIntoView({block:'center'})}else if(!c)LNV_PLAY=0}catch(e){}return r};
const _st51=selftest2;selftest2=function(o,T){_st51(o,T);const r={},sv=LNV_CC;let was=null,wc=null;try{was=localStorage.getItem('ln-vid-hide');wc=localStorage.getItem('ln-vid-cc')}catch(e){}try{
 r.data=LNVD.T>150&&LNVD.ch.length===15&&LNVD.cues.length>40&&LNVD.cues.every((c,i,a)=>c[1]>c[0]&&(!i||c[0]>=a[i-1][1])&&/[\u0600-\u06FF]/.test(c[2]));
 LNV_CC=true;const c=lnVCard(),w=c.querySelector('.vw'),L=EN_FULL;document.body.appendChild(c);r.card=c.querySelectorAll('.ch button').length===15&&c.querySelector('.du').textContent===lnVT(LNVD.T)&&w.classList.contains('idle');
 c.querySelector('.vp').click();const v=c.querySelector('video');r.play=v.getAttribute('src')===LNV_SRC&&!w.classList.contains('idle')&&c.classList.contains('on')&&!v.controls;
 w._cc(false);const off=c.querySelector('.cc').getAttribute('aria-pressed')==='false'&&/off|مخفية/.test(c.querySelector('.vcc').textContent)&&w.querySelector('.sub span').textContent==='';w._cc(true);r.cc=off&&c.querySelector('.cc').getAttribute('aria-pressed')==='true';
 const c2=lnVCard(w);r.move=c2.contains(w)&&c2.classList.contains('on');document.body.appendChild(c2);c.remove();c2.querySelector('.vh').click();r.hide=!c2.isConnected&&lnVHidden()}catch(e){r.err=e.message}
 LNV_CC=sv;try{was==null?localStorage.removeItem('ln-vid-hide'):localStorage.setItem('ln-vid-hide',was);wc==null?localStorage.removeItem('ln-vid-cc'):localStorage.setItem('ln-vid-cc',wc)}catch(e){}o.video=r};

// q52.js (2026-12-24): تكملة الترجمة الإنجليزية للنصوص المركّبة (قبل كانت تطلع عربي داخل النسخة الإنجليزية).
// آخر حل بعد القاموس والقوالب في enT: يفكّك النص ويترجم كل جزء لحاله، مثل «الهند، فني لحام» و«✓ اكتب:» و«2 يوليو 1998»
// و«50 ريال (تدريبي)». يرجّع ترجمة بس إذا كل الأجزاء العربية انترجمت، عشان ما يطلع نص نصه عربي.
const EN_MON={'يناير':'January','فبراير':'February','مارس':'March','أبريل':'April','إبريل':'April','مايو':'May','يونيو':'June','يوليو':'July','أغسطس':'August','سبتمبر':'September','أكتوبر':'October','نوفمبر':'November','ديسمبر':'December'};
function enPart(x){x=x.trim();if(!x)return x;if(!EN_AR.test(x))return x.replace(/،/g,',').replace(/؛/g,';').replace(/؟/g,'?');return enT(x)}
function enLoose(t){let m,a,b;const two=(x,s,y)=>{const p=enPart(x),q=p&&enPart(y);return p&&q?p+s+q:''};
 if(m=t.match(/^(\d{1,2}) (\S+) (\d{4})$/)){if(EN_MON[m[2]])return m[1]+' '+EN_MON[m[2]]+' '+m[3]}
 if(m=t.match(/^([✓🔒•]|\d+\.)\s*(.+)$/u)){a=enPart(m[2]);return a?m[1]+' '+a:''}
 if(m=t.match(/^(.+?)\s*·$/)){a=enPart(m[1]);return a?a+' ·':''}
 if(m=t.match(/^([\d,.]+) ?م²$/))return m[1]+' m²';
 if(m=t.match(/^([\d,.]+) ريال(?: (.+))?$/)){if(!m[2])return m[1]+' SAR';b=enPart(m[2]);return b?m[1]+' SAR '+b:''}
 if(m=t.match(/^([\d,.]+) من ([\d,.]+)$/))return m[1]+' of '+m[2];
 if(m=t.match(/^\((.+)\)$/)){a=enPart(m[1]);return a?'('+a+')':''}
 if(m=t.match(/^(.+) (\([^()]+\))$/)){a=two(m[1],' ',m[2]);if(a)return a}
 if(m=t.match(/^(.+?): (.+)$/)){a=two(m[1],': ',m[2]);if(a)return a}
 if(t.includes('، ')){const p=t.split('، ').map(enPart);if(p.every(Boolean))return p.join(', ')}
 if(m=t.match(/^(.+?)([:.])$/)){a=enPart(m[1]);return a?a+m[2]:''}
 return ''}
let EN_LV=0;const _t52=enT;enT=function(t){const x=/^(?:(.+)، )?منتهية منذ (\d+) يوم$/.exec(enC(t));if(x){const w=x[1]?enPart(x[1]):'';if(!x[1]||w)return (w?w+', ':'')+'expired '+x[2]+' days ago'}const r=_t52(t);if(r||EN_LV>7)return r;EN_LV++;try{return enLoose(enC(t))||''}catch(e){return ''}finally{EN_LV--}};
// تلميحات الحقول (.fh من q28) كانت تنتخطى في الترجمة: الكلام حولها والتواريخ والأسماء تنترجم، والقيمة اللي تنكتب تبقى زي ما هي،
// إلا الخانات الحرة (التخصص ووصف الإصابة) فتنعرض بالإنجليزي لأن أي نص فيها مقبول.
const _hn52=hnHtml;hnHtml=function(f,d,h){if(!EN_FULL||!h)return _hn52(f,d,h);let H=h;
 if(h.v&&['major','desc'].includes(f.k)){const e=enT(h.v);if(e&&String(d[f.k]==null?'':d[f.k]).trim()!==h.v)H=Object.assign({},h,{v:e})}
 const w=document.createElement('div');w.innerHTML=_hn52(f,d,H);const tw=document.createTreeWalker(w,NodeFilter.SHOW_TEXT),L=[];let n;while(n=tw.nextNode())L.push(n);
 L.forEach(n=>{const x=enC(n.data);if(!x||!EN_AR.test(x)||(n.parentElement.tagName==='BDI'&&f.t!=='date'))return;const e=enT(x);if(e)n.data=n.data.match(/^\s*/)[0]+e+n.data.match(/\s*$/)[0]});return w.innerHTML};
// حرف الصورة الرمزية في الرأس: أول حرف من الاسم الإنجليزي بدل الحرف العربي
const _r52=render;render=function(){const r=_r52.apply(this,arguments);if(EN_FULL)try{document.querySelectorAll('#app .who .av').forEach(a=>{const b=a.parentElement.querySelector('.wn b,b');if(!b||!/^[\u0600-\u06FF]{1,2}$/.test(a.textContent.trim()))return;const n=b.textContent.trim(),e=EN_AR.test(n)?enT(n):n;if(e)a.textContent=e[0].toUpperCase()})}catch(e){}return r};
const _st52=selftest2;selftest2=function(o,T){_st52(o,T);const r={};try{if(!window.LIBEN)r.skip=true;else{
 r.date=enT('2 يوليو 1998')==='2 July 1998';r.mark=/^✓ [A-Za-z ]+:$/.test(enT('✓ اكتب:'));r.pair=enT('الهند، فني لحام')==='India, '+enT('فني لحام')&&!!enT('فني لحام');
 r.paren=/^[A-Za-z' .-]+ \([A-Za-z ]+\)$/.test(enT('راجيش كومار (فني لحام)'));r.half=enT('كلام غريب، فني لحام')==='';r.area=enT('420 م²')==='420 m²'}}catch(e){r.err=e.message}o.loose=r};

// q53.js (2026-12-24): بحث المساعد يفهم الإنجليزي + ترتيب بطاقات المسارات والمواضيع.
// قبل كان البحث بالكلمات العربية بس، فاللي يكتب "renew an iqama" في النسخة الإنجليزية ما يطلع له شي.
// الطريقة: الكلمات الإنجليزية تنطابق مع كلمات كل مسار ومستند وحاسبة، وأقرب واحد يرجع عنوانه العربي للبحث نفسه (aiDia)،
// فكل اللي بعده (النتائج والمراجع والمساعد الذكي) يشتغل زي ما هو بدون تغيير.
document.head.insertAdjacentHTML('beforeend','<style id="q53css">#app .tpg>button{flex-direction:column;align-items:flex-start;justify-content:flex-start;gap:5px;text-align:start}#app .tpg>button b,#app .tpg>button small{width:100%}</style>');
const EN_KW={j:{hire_saudi:'hire recruit add new saudi employee staff',gosi_reg:'register add gosi social insurance contributor employee',hire_foreign:'hire recruit bring foreign expat worker abroad overseas outside work visa',transfer:'transfer move worker service sponsorship kafala',iqama_issue:'issue get new iqama residence resident id card worker',iqama_renew:'renew renewal expired iqama residence resident id',reentry:'exit re entry reentry visa travel vacation issue',reentry_ext:'extend extension exit re entry reentry visa outside',passport:'passport update renew information',final_exit:'final exit visa leave country',resign:'resign resignation quit',terminate:'terminate termination fire dismiss end contract layoff',wage_change:'change edit wage salary raise increase',wps:'upload wps wage protection file payroll mudad',prof_change:'change occupation profession job title',violation:'violation ministry human resource objection',injury:'work injury injured accident hurt report',wp_renew:'renew renewal expired work permit',discipline:'discipline penalty warning late misconduct employee violation',absence:'absent absence missing excuse',workreg:'work regulation policy internal approve',attest:'attest attestation certify stamp chamber letter document',health_cert:'health certificate worker food cafeteria',muni_license:'balady municipality commercial license shop',new_company:'new company establishment set up start business factory scratch'},
 t:{warn:'written warning letter',absence:'absence warning letter',invest:'investigation record',decision:'penalty decision',notice:'termination notice letter',resign:'reply resignation letter',cert:'service certificate experience'},
 c:{eos:'end service award gratuity eosb calculator',notice:'notice compensation termination calculator',ot:'overtime extra hour pay calculator',sick:'sick leave pay calculator',fine:'fine amount violation calculator',gosi:'gosi contribution calculator social insurance',leave:'annual leave vacation balance calculator'}};
const EN_STOP=new Set('i we want would like to a an the for my our his her how do does can could of in at on is are be need needs wants please and or with from by it me you your what which when who has have'.split(' '));
const enStem=w=>w.length>4?w.replace(/(ations|ation|ings|ing|ies|ed|es|s)$/,m=>m==='ies'?'y':''):w;
const enToks=q=>String(q).toLowerCase().replace(/re-entry/g,'reentry').split(/[^a-z0-9]+/).filter(w=>w&&!EN_STOP.has(w)).map(enStem);
const enIsQ=q=>/[a-z]{2}/i.test(q||'')&&!/[\u0600-\u06FF]/.test(q||'');
const EN_SG={};
function enBest(q){aiIndex();const T=enToks(q);if(!T.length)return null;let best=null;
 AIX.forEach(X=>{const kw=(EN_KW[X.ty]||{})[X.id]||'';if(!kw&&X.ty!=='qs'&&X.ty!=='sv')return;const K=new Set(enToks(kw)),N=new Set(enToks(typeof enT==='function'?enT(X.ti)||'':''));let h=0,s=0;
  T.forEach(t=>{const a=K.has(t),b=N.has(t);if(a||b){h++;s+=(a?2:0)+(b?2:0)}});if(!h)return;const hr=h/T.length,sc=s*hr*hr*(X.ty==='j'?1.3:X.ty==='c'||X.ty==='t'?1.15:0.8)-Math.max(0,K.size-h)*0.02;
  if(!best||sc>best.sc)best={sc,hr,X}});return best&&best.hr>=0.5?best.X:null}
const _dia53=aiDia;aiDia=q=>{if(!enIsQ(q))return _dia53(q);const s=EN_SG[String(q).trim().toLowerCase()];if(s)return _dia53(s);const X=enBest(q);return X?_dia53(X.ti):''};
const _se53=aiSearch;aiSearch=function(q){const r=_se53(q);if(enIsQ(q)&&!EN_SG[String(q).trim().toLowerCase()]){const X=enBest(q);if(X){if(X.ty==='j'){r.top=AIJS.find(x=>x.id===X.id)||r.top;r.best=null}else if(X.ty==='t'||X.ty==='c'){r.top=null;r.best=X}}}
 if(enIsQ(q)&&/\bvisas?\b/i.test(q)&&!EN_SG[String(q).trim().toLowerCase()]&&!/exit|entry|final|work|hire|abroad|recruit|foreign|extend|temporary|instant/i.test(q)){r.clar=true;r.top=null;r.best=null}return r};
const _sg53=A.aiSug;A.aiSug=x=>{if(EN_FULL){const e=enT(x);if(e){EN_SG[e.trim().toLowerCase()]=x;return _sg53(e)}}return _sg53(x)};
const _st53=selftest2;selftest2=function(o,T){_st53(o,T);const r={};try{
 const top=q=>{const z=aiSearch(q);return z.top?z.top.id:z.best?z.best.ty+':'+z.best.id:null},W=[['renew an iqama','iqama_renew'],['I want to renew a work permit','wp_renew'],['employee wants to resign','resign'],['work injury','injury'],['hire a worker from abroad','hire_foreign'],['upload the WPS file','wps'],['attest a letter','attest'],['final exit','final_exit'],['extend exit re-entry visa','reentry_ext'],['end of service award','c:eos'],['overtime','c:ot'],['register employee in GOSI','gosi_reg']];
 const bad=W.filter(([q,id])=>top(q)!==id).map(([q])=>q+' → '+top(q));if(bad.length)r.err=bad.join(' | ');r.clar=aiSearch('visa').clar===true;r.none=top('zzz qqq')===null;r.ar=top('تجديد إقامة')==='iqama_renew'}catch(e){r.err=e.message}o.ensearch=r};
