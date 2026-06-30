const I18N={ar:{appTitle:'Storm Drainage Calculation',subtitle:'تصميم وتحليل شبكات صرف مياه الأمطار',status:'الحالة',calcAll:'حساب الكل',saveProject:'حفظ مشروع',openProject:'فتح مشروع',overview:'النتائج',overviewText:'لوحة نتائج مختصرة توضح أهم مخرجات IDF وCN وRainfall Designer وRational Method ومعنى كل قيمة.',quickStart:'تشغيل سريع',quickStartText:'انتقل إلى الحسابات لتعديل المدخلات والجداول والرسومات، ثم اضغط حساب داخل الطريقة المطلوبة لتحديث النتائج.',startCalc:'تعديل المدخلات',projectSetup:'إعداد المشروع',projectName:'اسم المشروع',designer:'المصمم',location:'الموقع',notes:'ملاحظات',dataTools:'أدوات البيانات',dataToolsText:'الحفظ والفتح هنا يعملان كملف مشروع ويب. بياناتك تُحفظ أيضًا في المتصفح تلقائيًا.',sample:'بيانات تجريبية',reset:'مسح البيانات',idfTitle:'منحنيات IDF',cnTitle:'طريقة CN',stormTitle:'العاصفة المطرية',runoffTitle:'Rational Method - الجريان السطحي',formula:'المعادلة',calculate:'حساب',results:'النتائج',exportCsv:'تصدير CSV',landUse:'استخدام الأرض',soil:'مجموعة التربة',rainfall:'المطر P (mm)',method:'الطريقة',duration:'المدة (min)',totalRain:'إجمالي المطر (mm)',surface:'نوع السطح',unit:'الوحدة',reports:'التقارير',reportsText:'اطبع الصفحة أو احفظها PDF من المتصفح بعد الحساب.',print:'طباعة / PDF',settings:'الإعدادات',settingsText:'غيّر لغة البرنامج ونمط الواجهة من صفحة الإعدادات فقط. المتاح: Dark Gray و Light Mode.'},en:{appTitle:'Storm Drainage Calculation',subtitle:'Storm drainage design and hydrology workflow',status:'Status',calcAll:'Calculate all',saveProject:'Save project',openProject:'Open project',overview:'Results',overviewText:'A concise results dashboard for IDF, CN, Rainfall Designer, and Rational Method outputs with meaning and use of each value.',quickStart:'Quick start',quickStartText:'Go to calculations to edit inputs, tables, and charts, then press Calculate inside the required method to refresh results.',startCalc:'Edit inputs',projectSetup:'Project setup',projectName:'Project name',designer:'Designer',location:'Location',notes:'Notes',dataTools:'Data tools',dataToolsText:'Save/open works as a web project file. Data is also autosaved in your browser.',sample:'Sample data',reset:'Reset data',idfTitle:'IDF Curves',cnTitle:'CN Method',stormTitle:'Storm Event',runoffTitle:'Rational Method',formula:'Formula',calculate:'Calculate',results:'Results',exportCsv:'Export CSV',landUse:'Land use',soil:'Soil group',rainfall:'Rainfall P (mm)',method:'Method',duration:'Duration (min)',totalRain:'Total rainfall (mm)',surface:'Surface type',unit:'Unit',reports:'Reports',reportsText:'Print the page or save as PDF from the browser after calculations.',print:'Print / PDF',settings:'Settings',settingsText:'Change language and theme from Settings only. Available themes: Dark Gray and Light Mode.'}};
const pages=[['project','إعداد المشروع','Project Setup','بيانات المشروع والحفظ','Project information and files','🗂️'],['rawRainfall','بيانات المطر الخام','Raw Rainfall Data','تجهيز البيانات الخام قبل توليد IDF','Prepare raw rainfall before generating IDF','🌦️'],['idfDesign','IDF & شدة المطر','IDF & Rainfall Intensity','مرحلة قبل المعاملات الحسابية لاستخراج I','Pre-calculation stage for design intensity I','🌧️'],['hydraulic','الحسابات الهيدروليكية','Hydraulic Calculations','CN / Rainfall Designer / Rational Method + IDF coefficients','CN / Rainfall Designer / Rational Method + IDF coefficients','⚙️'],['dashboard','النتائج','Results','لوحة نتائج مختصرة وواضحة','Clear results dashboard','📊'],['settings','الإعدادات','Settings','اللغة والمظهر','Language and appearance','🎛️']];
const calcTabs=[['idfPage','IDF'],['cnPage','CN'],['rainfallPage','Rainfall Designer'],['runoffPage','Rational Method']];
const durations=[5,10,15,20,30,60,120,180,360,720,1440];
const cnData={'Residential (1/8 ac)':{A:77,B:85,C:90,D:92},'Residential (1/4 ac)':{A:61,B:75,C:83,D:87},'Residential (1/2 ac)':{A:54,B:70,C:80,D:85},'Commercial/Industrial':{A:89,B:92,C:94,D:95},'Paved Parking/Roads':{A:98,B:98,C:98,D:98},'Open Space (good)':{A:39,B:61,C:74,D:80},'Open Space (fair)':{A:49,B:69,C:79,D:84},'Forest (good)':{A:30,B:55,C:70,D:77},'Pasture (good)':{A:39,B:61,C:74,D:80}};
const runoffC={'Concrete':.85,'Asphalt':.85,'Roof':.85,'Lawn (Sandy, Flat)':.08,'Lawn (Sandy, Steep)':.12,'Lawn (Clay, Flat)':.15,'Lawn (Clay, Steep)':.30,'Gravel':.20,'Park (Flat)':.15,'Park (Steep)':.30,'Urban Residential':.40,'Urban Commercial':.80,'Urban Industrial':.75};
const scsTypeII=[[0,0],[1,.005],[2,.010],[3,.015],[4,.020],[5,.025],[6,.033],[7,.042],[8,.053],[9,.065],[10,.079],[11,.096],[11.5,.107],[12,.500],[12.5,.893],[13,.904],[14,.921],[15,.935],[16,.947],[17,.957],[18,.966],[19,.973],[20,.980],[21,.986],[22,.991],[23,.996],[24,1]];
const allowedThemes=['dark-gray','light'];
let lang=localStorage.getItem('sd_lang')||'ar', theme=localStorage.getItem('sd_theme')||'dark-gray', data={idf:[],cn:[],rain:[],runoff:null};
if(!allowedThemes.includes(theme)){theme='dark-gray';localStorage.setItem('sd_theme',theme)}
function $(id){return document.getElementById(id)} function val(id){return parseFloat($(id).value)||0} function round(n,d=2){return Math.round((Number(n)+Number.EPSILON)*10**d)/10**d}
function init(){document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';document.documentElement.dataset.theme=theme;if($('lang'))$('lang').value=lang;if($('theme'))$('theme').value=theme;refreshThemeGallery();buildNav();buildCalcTabs();fillSelects();applyI18n();loadLocal();setupDefaultGuards();applyScientificDefaults(false);renderRainLibrary('');updateRainMethodInfo();updateBrandInfo();calculateAll(false)}
function buildNav(){const nav=$('mainNav');nav.innerHTML='';const active=document.querySelector('.page.active')?.id||'dashboard';pages.forEach((p,i)=>{const b=document.createElement('button');const title=lang==='ar'?p[1]:p[2];const hint=lang==='ar'?p[3]:p[4];b.innerHTML=`<span class="navIcon">${p[5]}</span><span class="navText"><span class="navTitle">${title}</span><span class="navHint">${hint}</span></span>`;b.onclick=()=>showPage(p[0]);if(p[0]===active)b.classList.add('active');nav.appendChild(b)})}
function buildCalcTabs(){const t=$('calcTabs');t.innerHTML='';calcTabs.forEach((x,i)=>{const b=document.createElement('button');b.textContent=x[1];b.onclick=()=>showCalc(x[0]);if(i===0)b.classList.add('active');t.appendChild(b)})}
function showPage(id){document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));$(id).classList.add('active');[...$('mainNav').children].forEach((b,i)=>b.classList.toggle('active',pages[i][0]===id));const p=pages.find(x=>x[0]===id);$('pageTitle').textContent=lang==='ar'?p[1]:p[2];$('pageHint').textContent=lang==='ar'?p[3]:p[4]}
function showCalc(id){document.querySelectorAll('.calcPage').forEach(p=>p.classList.remove('active'));$(id).classList.add('active');[...$('calcTabs').children].forEach((b,i)=>b.classList.toggle('active',calcTabs[i][0]===id));setTimeout(redrawAll,30)}
function applyI18n(){document.querySelectorAll('[data-i]').forEach(el=>el.textContent=(I18N[lang][el.dataset.i]||el.textContent));buildNav();pages.forEach(p=>{if($(p[0])?.classList.contains('active'))showPage(p[0])});}

function updateBrandInfo(){
  const project=$('projectName')?.value||'Storm Drainage Calculation';
  const designer=$('designer')?.value||'المهندس أحمد إبراهيم';
  const phone=$('phone')?.value||'Developer: Ahmad Ibrahim';
  const loc=$('location')?.value||'Cairo';
  if($('brandProjectName'))$('brandProjectName').textContent=project;
  if($('brandDesignerName'))$('brandDesignerName').textContent=designer;
  if($('brandPhoneNo'))$('brandPhoneNo').textContent=phone;
  if($('sideDesigner'))$('sideDesigner').textContent=designer;
  if($('sidePhone'))$('sidePhone').textContent=phone;
  if($('sideLocation'))$('sideLocation').textContent=loc;
  if($('projectPreviewTitle'))$('projectPreviewTitle').textContent=project;
  if($('projectPreviewDesigner'))$('projectPreviewDesigner').textContent=designer;
  if($('projectPreviewPhone'))$('projectPreviewPhone').textContent=phone;
}

function refreshThemeGallery(){document.querySelectorAll('[data-theme-option]').forEach(b=>b.classList.toggle('active',b.dataset.themeOption===theme));if($('theme'))$('theme').value=theme}
function setLang(v){lang=v;localStorage.setItem('sd_lang',v);document.documentElement.lang=v;document.documentElement.dir=v==='ar'?'rtl':'ltr';if($('lang'))$('lang').value=v;applyI18n();toast(v==='ar'?'تم تغيير اللغة':'Language changed')}
function setTheme(v){if(!allowedThemes.includes(v))v='dark-gray';theme=v;localStorage.setItem('sd_theme',v);document.documentElement.dataset.theme=v;refreshThemeGallery();redrawAll();toast(lang==='ar'?'تم تغيير الثيم':'Theme changed')}
function fillSelects(){const cn=$('cn_land');cn.innerHTML='';Object.keys(cnData).sort().forEach(k=>cn.add(new Option(k,k)));const run=$('run_surface');run.innerHTML='<option>Custom</option>';Object.keys(runoffC).forEach(k=>run.add(new Option(k,k)));updateCN()}
function getCNTableValue(){const d=cnData[$('cn_land').value]; return d?d[$('cn_soil').value]:null}
function updateCN(){const v=getCNTableValue(); if(v!=null){$('cn_value').value=v; setValueSource('cnSource','من جدول SCS الافتراضي: '+$('cn_land').value+' / Soil '+$('cn_soil').value);}}
function resetCNToTable(){updateCN(); calcCN(); toast(lang==='ar'?'تمت إعادة CN لقيمة الجدول الافتراضي':'CN reset to table value')}
function getRunoffTableValue(){let s=$('run_surface').value; return runoffC[s]!=null?runoffC[s]:null}
function updateRunoffC(){let v=getRunoffTableValue(); if(v!=null){$('run_c').value=v; setValueSource('runCSource','من جدول معاملات الجريان الافتراضي: '+$('run_surface').value);}else{setValueSource('runCSource','قيمة يدوية لأن نوع السطح Custom');}}
function resetRunoffCToTable(){let v=getRunoffTableValue(); if(v!=null){updateRunoffC(); calcRunoff(); toast(lang==='ar'?'تمت إعادة C لقيمة الجدول الافتراضي':'C reset to table value')}else toast(lang==='ar'?'اختار نوع سطح من الجدول أولًا':'Choose a table surface type first')}
function calcIDF(){const a=val('idf_a'),b=val('idf_b'),c=val('idf_c'),d=val('idf_d'),gen=$('idf_formula').value==='general';data.idf=durations.map(t=>{let i=(gen&&t>0)?a*Math.pow(t,d)/Math.pow(t+b,c):(t+b>0?a/Math.pow(t+b,c):0);let dep=i*t/60;return [t,round(i,2),round(dep,2)]});fillTable('idfTable',data.idf);drawChart('idfChart',data.idf.map(r=>r[0]),[{label:'Intensity',data:data.idf.map(r=>r[1]),type:'line'}],{title:$('idf_chart_title')?.value||'IDF Curve',xTitle:$('idf_x_title')?.value||'Duration (min)',yTitle:$('idf_y_title')?.value||'Intensity (mm/hr)'});$('mIDF').textContent=data.idf.length?Math.max(...data.idf.map(r=>r[1])).toFixed(1):'—';persist();}
function adjustCN(cn,amc){if(amc==='I')return cn/(2.281-.01281*cn); if(amc==='III')return cn/(.427+.00573*cn); return cn}
function runoffCN(P,cn,amc,ratio){const adj=adjustCN(cn,amc),S=25400/adj-254,Ia=ratio*S;if(P<=Ia)return {q:0,S,Ia,net:0,adj};const q=Math.pow(P-Ia,2)/((P-Ia)+S);return {q,S,Ia,net:P-Ia,adj}}
function calcCN(){const cn=val('cn_value'),P=val('cn_rain'),amc=$('cn_amc').value,ratio=val('cn_ia'),r=runoffCN(P,cn,amc,ratio);$('cnDetails').textContent=`CN: ${round(cn,2)}\nCN adjusted: ${round(r.adj,2)}\nS: ${round(r.S,2)} mm\nIa: ${round(r.Ia,2)} mm\nP: ${round(P,2)} mm\nP - Ia: ${round(r.net,2)} mm\nQ: ${round(r.q,2)} mm`;data.cn=[];const max=Math.max(P*1.5,200);for(let i=0;i<=50;i++){let p=max*i/50,q=runoffCN(p,cn,amc,ratio).q;data.cn.push([round(p,2),round(q,2)])}drawChart('cnChart',data.cn.map(r=>r[0]),[{label:'Runoff Q',data:data.cn.map(r=>r[1]),type:'line'}],{title:$('cn_chart_title')?.value||'SCS CN Runoff Curve',xTitle:$('cn_x_title')?.value||'Rainfall P (mm)',yTitle:$('cn_y_title')?.value||'Runoff Q (mm)'});$('mCN').textContent=round(r.q,1)+' mm';persist();}
function chicagoStorm(duration,r,a,b,n,dt){let steps=Math.floor(duration/dt),tb=r*duration,out=[],cum=0;for(let i=0;i<steps;i++){let t=i*dt,it;if(t<=tb){let td=tb-t;it=a*((1-n)*t/r+b)/Math.pow(td+b,n+1)}else{let td=t-tb;it=a*((1-n)*t/(1-r)+b)/Math.pow(td+b,n+1)}it=Math.max(it,0);cum+=it*dt/60;out.push([round(t,2),round(it,2),round(cum,2)])}return out}
function scs24(P){let prev=0;return scsTypeII.map(([hr,f])=>{let cum=f*P,inc=(f-prev)*P;prev=f;return [hr,round(cum,2),round(inc,2)]})}
function alternating(duration,dt){let id=[5,10,15,30,60,120],ii=[100,80,65,50,35,22],nBlocks=Math.floor(duration/dt);let depths=id.map((t,i)=>ii[i]*t/60),inc=[],prev=0;depths.forEach(d=>{inc.push(d-prev);prev=d});let order=inc.map((v,i)=>i).sort((a,b)=>inc[b]-inc[a]),blocks=Array(nBlocks).fill(0),mid=Math.floor(nBlocks/2),left=mid-1,right=mid+1,placeRight=true;if(nBlocks>0)blocks[mid]=inc[order[0]]||0;for(let idx=1;idx<order.length&&idx<nBlocks;idx++){if(placeRight&&right<nBlocks)blocks[right++]=inc[order[idx]];else if(left>=0)blocks[left--]=inc[order[idx]];placeRight=!placeRight}let cum=0;return blocks.map((blk,i)=>{cum+=blk;return [i*dt,round(blk*60/dt,2),round(cum,2)]})}
function calcRunoff(){const c=val('run_c'),I=val('run_i'),A=val('run_a'),q=c*I*A/360;const d={c,I,A,qcms:q,qlps:q*1000,qcfs:q*35.3147,qgpm:q*15850.323};data.runoff=d;$('runDetails').textContent=`Q = C × I × A / 360\nQ = ${c} × ${I} × ${A} / 360\n\nC = ${c}\nI = ${I} mm/hr\nA = ${A} ha\n\nQ = ${round(d.qcms,4)} m³/s\nQ = ${round(d.qlps,2)} L/s\nQ = ${round(d.qcfs,4)} ft³/s\nQ = ${round(d.qgpm,2)} GPM`;const unit=$('run_unit').value, shown={cms:d.qcms,lps:d.qlps,cfs:d.qcfs,gpm:d.qgpm}[unit];$('mRunoff').textContent=round(shown,2)+' '+$('run_unit').selectedOptions[0].text;persist();}

const unitIntensityLibrary = [
'SCS 6-hr','SCS Type I 24-hr','SCS Type IA 24-hr','SCS Type II 24-hr','SCS Type II FL 24-hr','SCS Type Il 48-hr','SCS Type IIA CS 24-hr','SCS Type III 24-hr','Austin, TX 3-hr 2-yr','Austin, TX 3-hr 5-yr','Austin, TX 3-hr 10-yr','Austin, TX 3-hr 25-yr','Austin, TX 3-hr 50-yr','Austin, TX 3-hr 100-yr','Charlotte, NC 6-hr 2-yr','Charlotte, NC 6-hr 10-yr','Chicago Storm','Alternating Block','Constant Intensity','Eastern WA Long R1 36-hr','Eastern WA Long R2 24-hr','Eastern WA Long R3 30-hr','Eastern WA Long R4 30-hr','Eastern WA Short 3-hr','Fayette County, KY 5-hr 1995','Fayette County, KY 6-hr 10-yr','Fayette County, KY 6-hr 100-yr','Fayette County, KY 18-hr 1992','Fayette County, KY 2005 6-hr 10-yr','Fayette County, KY 2005 6-hr 100-yr','Fayette County, KY 2005 24-hr 10-yr','Fayette County, KY 2005 24-hr 100-yr','Fayette County, KY 2005 24-hr 100-yr','Florida DOT 1-hr','Florida DOT 2-hr','Florida DOT 4-hr','Florida DOT 8-hr','Florida DOT 24-hr','Florida DOT 3-day','Florida DOT 7-day','Florida DOT 10-day','Hurricane Hazel','IL Huff 0-10sm 1Q','IL Huff 0-10sm 2Q','IL Huff 0-10sm 3Q','IL Huff 0-10sm 4Q','IL Huff 10-50sm 1Q','IL Huff 10-50sm 2Q','L Huff 10-50sm 3Q','IL Huff 10-50sm 4Q','IL Huff 50-400sm 1Q','IL Huff 50-400sm 2Q','IL Huff 50-400sm 3Q','IL Huff 50-400sm 4Q','Indianapolis, IN Huff 24-hr','Indianapolis, IN Huff 24-hr 1Q','Indianapolis, IN Huff 24-hr 2Q','Indianapolis, IN Huff 24-hr 3Q','Indianapolis, IN Huff 24-hr 4Q','NJ DEP 2-hr','NM Type IIA 60','NM Type IIA 65','NM Type IIA 70','NM Type IIA 75','Orange County, FL 6-hr','Orange County, FL 24-hr','San Diego 6-hr','San Diego 24-hr','Seattle, WA 24-hr','SE WI 90-Percentile','SFWMD 24-hr','SFWMD 72-hr','SJRWMD 96-hr 6-min increments','SJRWMD 96-hr 30-min increments','SCS Emergency Spillway','SCS Spillway 1-day 10-day','South Africa 24-hr, Type 1','South Africa 24-hr, Type 2','South Africa 24-hr, Type 3','South Africa 24-hr, Type 4','Thurston County, WA 24-hr 2-yr','Thurston County, WA 24-hr 5-yr','Thurston County, WA 24-hr 10-yr','Thurston County, WA 24-hr 25-yr','Thurston County, WA 24-hr 50-yr','Thurston County, WA 24-hr 100-yr','Thurston County, WA 24-hr 1990','Thurston County, WA 7-day 100-yr','Timmins (Ontario) Regional storm','Washington & Pierce County, 7-day'
];
function renderRainLibrary(q=''){const box=$('rainLibrary'); if(!box)return; q=(q||'').toLowerCase(); const items=unitIntensityLibrary.map((name,i)=>({name,i})).filter(o=>o.name.toLowerCase().includes(q)); $('rainCounter').textContent=`${items.length} / ${unitIntensityLibrary.length}`; box.innerHTML=items.map(o=>`<button type="button" class="libItem ${$('rain_pattern')?.value===o.name?'active':''}" onclick="selectRainPattern('${o.name.replace(/'/g,"\\'")}')"><span class="libNo">${o.i+1}</span><span>${o.name}</span></button>`).join('') || '<p class="muted">لا توجد نتائج</p>';}
function selectRainPattern(name){$('rain_pattern').value=name; const d=durationFromName(name); if(d){$('rain_duration').value=d.hr; $('rain_dt').value=d.dt;} renderRainLibrary($('rainSearch')?.value||''); updateRainMethodInfo(name); calcRainfall();}
function durationFromName(name){let n=name.toLowerCase(); let m=n.match(/(\d+(?:\.\d+)?)\s*-?\s*hr/); if(m)return {hr:+m[1],dt:n.includes('6-min')?6:n.includes('30-min')?30:(+m[1]<=3?10:60)}; m=n.match(/(\d+)\s*-?\s*day/); if(m)return {hr:+m[1]*24,dt:n.includes('96-hr 6-min')?6:n.includes('30-min')?30:60}; if(n.includes('alternating block'))return {hr:2,dt:5}; if(n.includes('chicago'))return {hr:3,dt:5}; if(n.includes('constant'))return {hr:24,dt:60}; return null;}
function shapeFraction(pattern,u){let p=pattern.toLowerCase(); u=Math.max(0,Math.min(1,u)); if(p.includes('constant')) return u; if(p.includes('chicago')) return 1/(1+Math.exp(-22*(u-.48))); if(p.includes('huff')||p.includes('1q')) return Math.pow(u,.55); if(p.includes('2q')) return 1/(1+Math.exp(-10*(u-.35))); if(p.includes('3q')) return 1/(1+Math.exp(-10*(u-.58))); if(p.includes('4q')) return Math.pow(u,1.9); if(p.includes('type ia')) return 1/(1+Math.exp(-8*(u-.55))); if(p.includes('type i')) return 1/(1+Math.exp(-10*(u-.45))); if(p.includes('type iii')) return 1/(1+Math.exp(-12*(u-.62))); return 1/(1+Math.exp(-14*(u-.50)));}
function alternatingBlockRainfallRows(P,dur,dtMin){
  const steps=Math.max(1,Math.ceil(dur*60/dtMin));
  const raw=[];
  let prev=0;
  for(let i=1;i<=steps;i++){
    const u=i/steps;
    const depth=P*Math.pow(u,0.55);
    raw.push(Math.max(depth-prev,0));
    prev=depth;
  }
  const sorted=[...raw].sort((a,b)=>b-a);
  const blocks=Array(steps).fill(0);
  let center=Math.floor(steps/2), left=center-1, right=center+1;
  if(steps>0)blocks[center]=sorted[0]||0;
  let placeRight=true;
  for(let i=1;i<sorted.length;i++){
    if(placeRight && right<steps) blocks[right++]=sorted[i];
    else if(left>=0) blocks[left--]=sorted[i];
    else if(right<steps) blocks[right++]=sorted[i];
    placeRight=!placeRight;
  }
  let cum=0;
  const rows=[[0,0,0,0]];
  for(let i=0;i<steps;i++){
    cum+=blocks[i];
    const t=Math.min(dur,(i+1)*dtMin/60);
    rows.push([round(t,3),round(cum,3),round(blocks[i],3),round(cum/Math.max(P,0.0001),5)]);
  }
  return rows;
}
function getRainMethodType(pattern){
  const p=(pattern||'').toLowerCase();
  if(p.includes('alternating block'))return 'alternating';
  if(p.includes('constant'))return 'constant';
  if(p.includes('chicago'))return 'chicago';
  if(p.includes('huff')||/\b[1-4]q\b/.test(p))return 'huff';
  if(p.includes('scs'))return 'scs';
  return 'regional';
}
function rainMethodInfoHTML(pattern){
  const type=getRainMethodType(pattern), name=pattern||'SCS Type II 24-hr';
  const common=`<article><h4>المعادلات العامة المشتركة في Rainfall Designer</h4><div class="equation">u = t / T<br>Pcum(t) = Ptotal × F(u)<br>Increment_i = Pcum_i - Pcum_{i-1}<br>I_i = Increment_i / (Δt/60)<br>Normalized_i = Pcum_i / Ptotal</div><table class="varTable"><thead><tr><th>الرمز</th><th>الشرح</th></tr></thead><tbody><tr><td>t</td><td>الزمن من بداية العاصفة.</td></tr><tr><td>T</td><td>مدة العاصفة الكلية.</td></tr><tr><td>u</td><td>زمن لا بعدي من 0 إلى 1.</td></tr><tr><td>F(u)</td><td>منحنى التوزيع التراكمي المختار.</td></tr><tr><td>Ptotal</td><td>إجمالي عمق المطر المدخل.</td></tr><tr><td>Δt</td><td>الفاصل الزمني بين صفوف الجدول.</td></tr></tbody></table></article>`;
  let specific='';
  if(type==='alternating') specific=`<article><h4>${name} - Alternating Block</h4><p>طريقة لتركيز أكبر زيادات المطر حول قمة العاصفة. داخل Rainfall Designer يتم تكوين زيادات مطرية من منحنى تراكمي ثم ترتيبها من الأكبر للأصغر ووضعها بالتبادل حول المنتصف.</p><div class="equation">Base depth_i = Ptotal × (i/N)^0.55<br>Raw increment_i = Base depth_i - Base depth_{i-1}<br>Sort increments descending<br>Place max at peak, then alternate right/left</div><table class="varTable"><thead><tr><th>العنصر</th><th>الشرح</th></tr></thead><tbody><tr><td>N</td><td>عدد الفترات الزمنية = Duration / Data interval.</td></tr><tr><td>Raw increment</td><td>زيادة المطر قبل إعادة الترتيب.</td></tr><tr><td>Peak block</td><td>الفترة التي توضع فيها أكبر زيادة مطرية.</td></tr></tbody></table><div class="noteBox">مفيدة عندما تريد Hyetograph تصميمي مركز حول القمة بدل توزيع منتظم.</div></article>`;
  else if(type==='constant') specific=`<article><h4>${name} - Constant Intensity</h4><p>يفترض أن المطر موزع بانتظام على كامل مدة العاصفة؛ لذلك يكون المنحنى التراكمي خطيًا.</p><div class="equation">F(u) = u<br>Pcum(t) = Ptotal × t/T<br>Increment = Ptotal / N<br>I = Ptotal / T</div><table class="varTable"><thead><tr><th>الرمز</th><th>الشرح</th></tr></thead><tbody><tr><td>I</td><td>الشدة المتوسطة الثابتة خلال العاصفة.</td></tr><tr><td>N</td><td>عدد الفترات الزمنية.</td></tr></tbody></table><div class="noteBox">مفيدة للمقارنة السريعة أو الحالات التعليمية، لكنها لا تمثل قمة مطرية حادة.</div></article>`;
  else if(type==='chicago') specific=`<article><h4>${name} - Chicago Pattern</h4><p>نمط يركز المطر حول وقت قمة داخل العاصفة. في Rainfall Designer يتم تمثيله بمنحنى تراكمي حاد حول القمة لإنتاج زيادات أكبر بالقرب من منتصف/قمة العاصفة.</p><div class="equation">F(u) = 1 / (1 + e^{-k(u-u0)})<br>Pcum(t) = Ptotal × F(u)<br>Increment_i = Pcum_i - Pcum_{i-1}</div><table class="varTable"><thead><tr><th>الرمز</th><th>الشرح</th></tr></thead><tbody><tr><td>u0</td><td>موضع القمة على الزمن اللا بعدي.</td></tr><tr><td>k</td><td>معامل حدة الانتقال حول القمة.</td></tr><tr><td>e</td><td>أساس اللوغاريتم الطبيعي.</td></tr></tbody></table><div class="noteBox">مفيد عندما تريد عاصفة ذات قمة واضحة بدل توزيع هادئ.</div></article>`;
  else if(type==='huff') specific=`<article><h4>${name} - Huff / Quartile</h4><p>تصنيف Huff يحدد في أي ربع من مدة العاصفة يقع الجزء الأكبر من المطر. الربع الأول يعني قمة مبكرة، والثاني أو الثالث قمة وسطية، والرابع قمة متأخرة.</p><div class="equation">F(u) = selected quartile distribution<br>Pcum(t) = Ptotal × F(u)<br>Increment_i = Pcum_i - Pcum_{i-1}</div><table class="varTable"><thead><tr><th>العنصر</th><th>الشرح</th></tr></thead><tbody><tr><td>1Q</td><td>تركيز المطر في الربع الأول من العاصفة.</td></tr><tr><td>2Q</td><td>تركيز المطر في الربع الثاني.</td></tr><tr><td>3Q</td><td>تركيز المطر في الربع الثالث.</td></tr><tr><td>4Q</td><td>تركيز المطر في الربع الرابع.</td></tr></tbody></table><div class="noteBox">مفيدة لدراسة تأثير توقيت القمة المطرية على الجريان.</div></article>`;
  else if(type==='scs') specific=`<article><h4>${name} - SCS Dimensionless Pattern</h4><p>توزيع مطري لا بعدي يستخدم منحنى تراكمي قياسي لتحويل إجمالي المطر إلى قيم زمنية. الاختلاف بين Type I وIA وII وIII يكون في شكل المنحنى ومكان تركّز المطر.</p><div class="equation">F(u) = SCS cumulative distribution<br>Pcum(t) = Ptotal × F(u)<br>Increment_i = Pcum_i - Pcum_{i-1}</div><table class="varTable"><thead><tr><th>العنصر</th><th>الشرح</th></tr></thead><tbody><tr><td>Type I / IA</td><td>أنماط مطر أقل حدة نسبيًا.</td></tr><tr><td>Type II</td><td>نمط بقمة أكثر تركيزًا ويستخدم كثيرًا في التصميم.</td></tr><tr><td>Type III</td><td>نمط مختلف في موضع وتركيز القمة.</td></tr></tbody></table><div class="noteBox">مفيدة عندما تريد توزيعًا قياسيًا معروفًا لإجمالي المطر التصميمي.</div></article>`;
  else specific=`<article><h4>${name} - Regional / Library Pattern</h4><p>هذا اختيار من مكتبة Rainfall Designer. لا يتم شرحه كمدينة أو جهة منفصلة، بل يُعامل كنمط توزيع زمني جاهز داخل المكتبة.</p><div class="equation">F(u) = library pattern curve<br>Pcum(t) = Ptotal × F(u)<br>Increment_i = Pcum_i - Pcum_{i-1}</div><table class="varTable"><thead><tr><th>العنصر</th><th>الشرح</th></tr></thead><tbody><tr><td>Library pattern</td><td>منحنى تراكمي جاهز يحدد شكل توزيع المطر مع الزمن.</td></tr><tr><td>Duration</td><td>تُستخرج عادة من اسم النمط إن كان يحتوي على 3-hr أو 24-hr أو 7-day.</td></tr></tbody></table><div class="noteBox">مفيد لاستخدام نمط جاهز دون تكرار شرح خاص بكل مدينة أو جهة داخل ملف المساعدة.</div></article>`;
  return specific+common;
}
function updateRainMethodInfo(pattern){
  const el=$('rainMethodInfo'); if(!el)return;
  const p=pattern || $('rain_pattern')?.value || 'SCS Type II 24-hr';
  el.innerHTML=rainMethodInfoHTML(p);
}
function calcRainfall(){if(!$('rainTable'))return; const P=val('rain_depth'),dur=val('rain_duration'),dtMin=val('rain_dt')||60,pattern=$('rain_pattern').value; updateRainMethodInfo(pattern); if(pattern.toLowerCase().includes('alternating block')){data.rain=alternatingBlockRainfallRows(P,dur,dtMin); fillTable('rainTable',data.rain); if($('mRain'))$('mRain').textContent=data.rain.length; displayRainChart(); persist(); return;} let steps=Math.max(1,Math.ceil(dur*60/dtMin)); let rows=[],prev=0; for(let i=0;i<=steps;i++){let t=Math.min(dur,i*dtMin/60),f=i===0?0:shapeFraction(pattern,t/dur); if(i===steps)f=1; let depth=P*f, inc=depth-prev; rows.push([round(t,3),round(depth,3),round(Math.max(inc,0),3),round(f,5)]); prev=depth;} data.rain=rows; fillTable('rainTable',rows); if($('mRain'))$('mRain').textContent=rows.length; displayRainChart(); persist();}
function displayRainChart(){if(!data.rain?.length||!$('rainChart'))return; const mode=$('rain_chart_mode').value,x=data.rain.map(r=>r[0]); let series,yTitle=$('rain_y_title').value,opts={}; if(mode==='mass'){series=[{label:'Cumulative 0-1',data:data.rain.map(r=>r[3]),type:'line'}]; yTitle='Normalized Cumulative Rainfall';}
else if(mode==='cumdepth'){series=[{label:'Cumulative Depth',data:data.rain.map(r=>r[1]),type:'area'}]; yTitle='Cumulative Depth (mm)';}
else if(mode==='hyeto'){series=[{label:'Increment',data:data.rain.map(r=>r[2]),type:'bar'}]; yTitle='Increment Depth (mm)';}
else{series=[{label:'Increment (mm)',data:data.rain.map(r=>r[2]),type:'bar',axis:'left'},{label:'Cumulative 0-1',data:data.rain.map(r=>r[3]),type:'line',axis:'right'}]; yTitle='Increment (mm)'; opts={dualY:true,rightYTitle:'Cumulative 0-1',rightYMin:0,rightYMax:1};}
$('rain_y_title').value=yTitle; drawChart('rainChart',x,series,{title:$('rain_chart_title').value,xTitle:$('rain_x_title').value,yTitle,...opts});}

function methodExplanationHTML(type){
  const map={
    idf:`<article><h4>IDF</h4><div class="equation">I = a / (t + b)^c<br>I = a × t^d / (t+b)^c<br>Depth = I × t / 60</div><p>تستخدم لتقدير شدة المطر التصميمية وتحويلها إلى عمق مطر عند مدد مختلفة.</p></article>`,
    cn:`<article><h4>SCS CN</h4><div class="equation">S = 25400/CN - 254<br>Ia = λS<br>Q = (P-Ia)^2 / ((P-Ia)+S)</div><p>تستخدم لتقدير عمق الجريان السطحي من المطر حسب نوع الأرض والتربة وحالة الرطوبة.</p><p><b>مجموعة التربة:</b> A أعلى نفاذية وأقل جريان، B متوسطة جيدة، C نفاذية منخفضة، D أقل نفاذية وأعلى جريان.</p></article>`,
    rain:`<article><h4>Rainfall Designer</h4><div class="equation">u = t/T<br>Pcum(t)=Ptotal×F(u)<br>Increment_i=Pcum_i-Pcum_{i-1}<br>Normalized_i=Pcum_i/Ptotal</div><p>يحوّل إجمالي المطر إلى توزيع زمني على شكل Mass Curve أو Hyetograph حسب النمط المختار.</p></article>`,
    runoff:`<article><h4>Rational Method</h4><div class="equation">Q = C × I × A / 360</div><p>تستخدم لحساب التصريف الأقصى التقريبي من معامل الجريان وشدة المطر ومساحة الحوض.</p></article>`
  };
  return map[type]||'';
}
function selectedReportSections(){return [...document.querySelectorAll('.reportSec')].filter(x=>x.checked).map(x=>x.value)}
function applyReportTypePreset(){
  const t=$('report_type')?.value||'summary';
  if(t==='custom')return;
  const all=['project','idf','cn','rain','runoff'];
  document.querySelectorAll('.reportSec').forEach(x=>x.checked=all.includes(x.value));
  if($('report_explain'))$('report_explain').checked=(t==='detailed'||t==='explanation');
  if($('report_table_mode'))$('report_table_mode').value=(t==='summary'?'limited':'full');
  if(t==='calculations' && $('report_explain'))$('report_explain').checked=false;
}
function makeHtmlTable(heads,rows,limit){
  const r=(limit&&rows.length>10)?rows.slice(0,10):rows;
  return `<div class="tableWrap"><table><thead><tr>${heads.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${r.map(row=>`<tr>${row.map(c=>`<td>${c??''}</td>`).join('')}</tr>`).join('')}</tbody></table></div>${limit&&rows.length>10?`<p class="muted">تم عرض أول 10 صفوف من ${rows.length} صفًا.</p>`:''}`;
}
function generateReportPreview(){
  calculateAll(false);
  const title=$('report_title')?.value||'Storm Drainage Calculation Report';
  const sections=selectedReportSections();
  const explain=$('report_explain')?.checked;
  const limited=($('report_table_mode')?.value==='limited');
  let html=`<div class="reportDoc"><h2>${title}</h2><p class="muted">${new Date().toLocaleString()}</p>`;
  if(sections.includes('project')) html+=`<h3>بيانات المشروع</h3><table class="varTable"><tbody><tr><td>اسم المشروع</td><td>${$('projectName')?.value||''}</td></tr><tr><td>المصمم</td><td>${$('designer')?.value||''}</td></tr><tr><td>بيانات التواصل</td><td>${$('phone')?.value||''}</td></tr><tr><td>كود/مرجع التصميم</td><td>${$('designCode')?.value||''}</td></tr><tr><td>ملاحظات</td><td>${$('notes')?.value||''}</td></tr></tbody></table>`;
  if(sections.includes('idf')){html+=`<h3>IDF</h3>${makeHtmlTable(['Duration (min)','Intensity (mm/hr)','Depth (mm)'],data.idf,limited)}`; if(explain)html+=`<div class="methodGuide">${methodExplanationHTML('idf')}</div>`;}
  if(sections.includes('cn')){html+=`<h3>CN / SCS Curve Number</h3><pre>${$('cnDetails')?.textContent||''}</pre>${makeHtmlTable(['Rainfall P (mm)','Runoff Q (mm)'],data.cn,limited)}`; if(explain)html+=`<div class="methodGuide">${methodExplanationHTML('cn')}</div>`;}
  if(sections.includes('rain')){html+=`<h3>Rainfall Designer</h3><p>Selected Pattern: ${$('rain_pattern')?.value||''}</p>${makeHtmlTable(['Elapsed Time','Depth','Increment','Cumulative 0-1'],data.rain,limited)}`; if(explain)html+=`<div class="methodGuide">${methodExplanationHTML('rain')}</div>`;}
  if(sections.includes('runoff')){html+=`<h3>Rational Method</h3><pre>${$('runDetails')?.textContent||''}</pre>`; if(explain)html+=`<div class="methodGuide">${methodExplanationHTML('runoff')}</div>`;}
  html+='</div>';
  $('reportPreview').innerHTML=html;
  return html;
}
function printSelectedReport(){generateReportPreview();document.body.classList.add('print-report');setTimeout(()=>{window.print();setTimeout(()=>document.body.classList.remove('print-report'),500)},100)}
function downloadReportHTML(){
  const html=generateReportPreview();
  const full=`<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>${$('report_title')?.value||'Report'}</title><style>body{font-family:Arial,Tahoma,sans-serif;line-height:1.7;padding:24px}table{width:100%;border-collapse:collapse;margin:10px 0}td,th{border:1px solid #ccc;padding:8px;text-align:start}.equation{font-family:Consolas,monospace;background:#f3f4f6;padding:10px;border-radius:8px}pre{white-space:pre-wrap}</style></head><body>${html}</body></html>`;
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([full],{type:'text/html;charset=utf-8'}));a.download='storm_drainage_report.html';a.click();URL.revokeObjectURL(a.href);
}


const SCI_DEFAULTS={
  idf_a:{value:1000,label:'IDF a',unit:'—',note:'قيمة مبدئية شائعة لمعامل شدة المطر، ويتم استبدالها بالقيمة المعتمدة من الدراسة.'},
  idf_b:{value:10,label:'IDF b',unit:'min',note:'إزاحة زمنية مبدئية تمنع القيم غير الواقعية عند المدد الصغيرة.'},
  idf_c:{value:0.8,label:'IDF c',unit:'—',note:'أس نموذجي لانخفاض الشدة مع زيادة مدة المطر.'},
  idf_d:{value:0,label:'IDF d',unit:'—',note:'صفر افتراضيًا لأن معادلة Sherman لا تحتاج هذا المعامل.'},
  cn_value:{value:65,label:'CN',unit:'—',note:'قيمة متوسطة مناسبة كبداية، وتتغير تلقائيًا حسب استخدام الأرض ومجموعة التربة.'},
  cn_rain:{value:100,label:'Rainfall P',unit:'mm',note:'عمق مطر تصميمي مبدئي لتجربة طريقة CN.'},
  rain_depth:{value:100,label:'Rainfall depth',unit:'mm',note:'عمق مطر كلي مبدئي لتوزيعه زمنيًا.'},
  rain_duration:{value:24,label:'Duration',unit:'hr',note:'مدة 24 ساعة افتراضية لأنها شائعة في توزيعات SCS.'},
  rain_dt:{value:60,label:'Data interval',unit:'min',note:'فاصل ساعة واحدة مناسب كبداية، ويمكن تقليله لنتائج أكثر تفصيلًا.'},
  run_c:{value:0.5,label:'Runoff coefficient C',unit:'—',note:'معامل جريان متوسط كبداية بين الأسطح النفاذة وغير النفاذة.'},
  run_i:{value:50,label:'Rainfall intensity I',unit:'mm/hr',note:'شدة مطر تصميمية مبدئية للطريقة العقلانية.'},
  run_a:{value:10,label:'Catchment area A',unit:'ha',note:'مساحة حوض مبدئية، حيث 1 ha = 10,000 m².'}
};
function isBlankOrInvalid(el){
  if(!el)return false;
  const v=String(el.value??'').trim();
  if(v==='')return true;
  if(el.type==='number' && !Number.isFinite(parseFloat(v)))return true;
  return false;
}
function setDefaultValue(id,force=false){
  const el=$(id), def=SCI_DEFAULTS[id];
  if(!el||!def)return false;
  el.dataset.defaultValue=def.value;
  el.dataset.defaultLabel=def.label;
  el.dataset.defaultUnit=def.unit;
  el.title=`القيمة الافتراضية العلمية: ${def.value} ${def.unit}\n${def.note}`;
  if(force||isBlankOrInvalid(el)){
    el.value=def.value;
    return true;
  }
  return false;
}
function applyScientificDefaults(force=false){
  let changed=false;
  Object.keys(SCI_DEFAULTS).forEach(id=>{changed=setDefaultValue(id,force)||changed;});
  if($('idf_formula') && !$('idf_formula').value)$('idf_formula').value='sherman';
  if($('cn_amc') && !$('cn_amc').value)$('cn_amc').value='II';
  if($('cn_ia') && !$('cn_ia').value)$('cn_ia').value='0.2';
  if($('rain_pattern') && !$('rain_pattern').value)$('rain_pattern').value='SCS Type II 24-hr';
  if($('run_unit') && !$('run_unit').value)$('run_unit').value='cms';
  return changed;
}
function setupDefaultGuards(){
  Object.keys(SCI_DEFAULTS).forEach(id=>{
    const el=$(id), def=SCI_DEFAULTS[id];
    if(!el||el.dataset.defaultGuarded)return;
    el.dataset.defaultGuarded='1';
    el.setAttribute('placeholder',`${def.value} ${def.unit}`);
    el.addEventListener('blur',()=>{
      if(setDefaultValue(id,false)){
        toast(lang==='ar'?`تمت إعادة ${def.label} للقيمة الافتراضية ${def.value} ${def.unit}`:`${def.label} reset to default ${def.value} ${def.unit}`);
      }
    });
  });
}
function setValueSource(id,text){const el=$(id); if(el)el.textContent=text}
function markManual(inputId){
  if(inputId==='cn_value')setValueSource('cnSource','Manual override — المستخدم عدّل قيمة CN يدويًا');
  if(inputId==='run_c')setValueSource('runCSource','Manual override — المستخدم عدّل قيمة C يدويًا');
}
function calculateAll(note=true){applyScientificDefaults(false);calcIDF();calcDesignIDF(false);calcCN();calcRainfall();calcRunoff();if(note)toast(lang==='ar'?'تم حساب كل الوحدات':'All modules calculated')}
function fillTable(id,rows){const tb=$(id).querySelector('tbody');tb.innerHTML='';rows.forEach(r=>{const tr=document.createElement('tr');r.forEach(c=>{const td=document.createElement('td');td.textContent=c;tr.appendChild(td)});tb.appendChild(tr)})}
function filterTable(id,q){q=(q||'').toLowerCase();$(id).querySelectorAll('tbody tr').forEach(tr=>tr.style.display=tr.textContent.toLowerCase().includes(q)?'':'none')}
const chartStore={};
function drawChart(canvasId,x,series,opts={}){
  const cv=$(canvasId); if(!cv)return;
  const box=cv.parentElement;
  const boxRect=box?box.getBoundingClientRect():cv.getBoundingClientRect();
  const boxStyle=box?getComputedStyle(box):null;
  const padX=boxStyle?(parseFloat(boxStyle.paddingLeft)||0)+(parseFloat(boxStyle.paddingRight)||0):0;
  const padY=boxStyle?(parseFloat(boxStyle.paddingTop)||0)+(parseFloat(boxStyle.paddingBottom)||0):0;
  const w=Math.max(320,(boxRect.width||cv.getBoundingClientRect().width||700)-padX);
  const h=Math.max(240,(boxRect.height||cv.getBoundingClientRect().height||360)-padY);
  const dpr=devicePixelRatio||1;
  chartStore[canvasId]={x:[...x],series:series.map(s=>({...s,data:[...s.data]})),opts:{...opts},w,h};
  cv.width=w*dpr; cv.height=h*dpr;
  // Keep the canvas stretched to the full chart container, even in RTL layout.
  // Previously IDF sometimes kept a fixed pixel width and aligned to the right, leaving empty space.
  cv.style.width='100%';
  cv.style.height='100%';
  cv.style.display='block';
  cv.style.margin='0';
  renderChartOnCanvas(cv,x,series,opts,w,h,dpr);
}
function renderChartOnCanvas(cv,x,series,opts={},w=700,h=360,dpr=1){
  const ctx=cv.getContext('2d');
  ctx.setTransform(dpr,0,0,dpr,0,0);

  // Export/readability style: chart itself is always white with strong text,
  // while the surrounding app can stay dark or light.
  const title = opts.title || '';
  const xTitle = opts.xTitle || '';
  const yTitle = opts.yTitle || '';
  const dualY = !!opts.dualY;
  const rightYTitle = opts.rightYTitle || '';
  const pL=78,pR=dualY?82:34,pT=74,pB=66;
  const bg='#ffffff', plotBg='#fbfdff', axis='#1f2937', text='#334155', grid='#e2e8f0', border='#cbd5e1';
  const palette = (opts.palette && opts.palette.length) ? opts.palette : getChartPalette(cv.id, series);

  ctx.clearRect(0,0,w,h);
  ctx.fillStyle=bg; ctx.fillRect(0,0,w,h);
  roundedRect(ctx,10,10,w-20,h-20,18); ctx.fillStyle=bg; ctx.fill();
  roundedRect(ctx,pL,pT,w-pL-pR,h-pT-pB,12); ctx.fillStyle=plotBg; ctx.fill();

  ctx.textBaseline='alphabetic';
  ctx.direction='ltr';
  if(title){
    ctx.fillStyle=axis;
    ctx.textAlign='center';
    ctx.font='700 18px Segoe UI, Tahoma, Arial';
    ctx.fillText(title,w/2,34);
  }
  if(!x.length)return;

  const leftSeries = series.filter(s=>(s.axis||'left')!=='right');
  const rightSeries = dualY ? series.filter(s=>s.axis==='right') : [];
  let yAllLeft=(dualY?leftSeries:series).flatMap(s=>s.data).filter(Number.isFinite);
  let yAllRight=rightSeries.flatMap(s=>s.data).filter(Number.isFinite);
  let xmin=Math.min(...x),xmax=Math.max(...x),ymin=0,ymax=Math.max(...yAllLeft,1)*1.12;
  let rymin=opts.rightYMin ?? 0, rymax=opts.rightYMax ?? Math.max(...yAllRight,1)*1.08;
  if(ymax<=0)ymax=1;
  if(rymax<=rymin)rymax=rymin+1;
  const xScale=opts.xScale||'linear';
  const safeLog=v=>Math.log10(Math.max(Number(v)||0,1e-9));
  const xsMin=xScale==='log'?safeLog(xmin):xmin;
  const xsMax=xScale==='log'?safeLog(xmax):xmax;
  const xp=v=>pL+(((xScale==='log'?safeLog(v):v)-xsMin)/(xsMax-xsMin||1))*(w-pL-pR);
  const yp=v=>h-pB-(v-ymin)/(ymax-ymin||1)*(h-pT-pB);
  const ryp=v=>h-pB-(v-rymin)/(rymax-rymin||1)*(h-pT-pB);

  ctx.font='12px Segoe UI, Tahoma, Arial';
  ctx.lineWidth=1;
  for(let i=0;i<=5;i++){
    let yy=pT+i*(h-pT-pB)/5;
    ctx.strokeStyle=grid;ctx.beginPath();ctx.moveTo(pL,yy);ctx.lineTo(w-pR,yy);ctx.stroke();
    ctx.fillStyle=text;ctx.textAlign='right';ctx.fillText(round(ymax-(ymax-ymin)*i/5,2),pL-10,yy+4);
    if(dualY){
      ctx.fillStyle='#2563eb';ctx.textAlign='left';
      ctx.fillText(round(rymax-(rymax-rymin)*i/5,2),w-pR+10,yy+4);
    }
  }
  for(let i=0;i<=5;i++){
    let tickVal,xx;
    if(xScale==='log'){
      const idx=Math.min(x.length-1,Math.round(i*(x.length-1)/5));
      tickVal=x[idx];
      xx=xp(tickVal);
    }else{
      tickVal=xmin+(xmax-xmin)*i/5;
      xx=pL+i*(w-pL-pR)/5;
    }
    ctx.strokeStyle=grid;ctx.beginPath();ctx.moveTo(xx,pT);ctx.lineTo(xx,h-pB);ctx.stroke();
    ctx.fillStyle=text;ctx.textAlign='center';ctx.fillText(round(tickVal,2),xx,h-pB+22);
  }

  ctx.strokeStyle=border;ctx.lineWidth=1.25;ctx.beginPath();ctx.moveTo(pL,pT);ctx.lineTo(pL,h-pB);ctx.lineTo(w-pR,h-pB);ctx.stroke();
  if(dualY){ctx.beginPath();ctx.moveTo(w-pR,pT);ctx.lineTo(w-pR,h-pB);ctx.strokeStyle='#93c5fd';ctx.stroke();}
  ctx.fillStyle=axis;ctx.textAlign='center';ctx.font='600 13px Segoe UI, Tahoma, Arial';
  if(xTitle)ctx.fillText(xTitle,(pL+w-pR)/2,h-18);
  if(yTitle){ctx.save();ctx.translate(22,(pT+h-pB)/2);ctx.rotate(-Math.PI/2);ctx.fillText(yTitle,0,0);ctx.restore();}
  if(dualY&&rightYTitle){ctx.save();ctx.fillStyle='#2563eb';ctx.translate(w-22,(pT+h-pB)/2);ctx.rotate(Math.PI/2);ctx.fillText(rightYTitle,0,0);ctx.restore();}

  series.forEach((s,si)=>{
    const color=palette[si%palette.length];
    const yMap=(dualY&&s.axis==='right')?ryp:yp;
    ctx.strokeStyle=color;ctx.fillStyle=color;
    if(s.type==='bar'){
      let bw=Math.max(4,(w-pL-pR)/Math.max(x.length,1)*.68);
      s.data.forEach((v,i)=>{
        let x0=xp(x[i])-bw/2,y0=yMap(v),bh=h-pB-y0;
        ctx.globalAlpha=.86; ctx.fillRect(x0,y0,bw,bh); ctx.globalAlpha=1;
      });
    }else{
      if(s.type==='area'){
        ctx.beginPath();
        s.data.forEach((v,i)=>{let xx=xp(x[i]),yy=yMap(v);i?ctx.lineTo(xx,yy):ctx.moveTo(xx,yy)});
        ctx.lineTo(xp(x[x.length-1]),h-pB);ctx.lineTo(xp(x[0]),h-pB);ctx.closePath();
        ctx.globalAlpha=.18;ctx.fill();ctx.globalAlpha=1;
      }
      ctx.beginPath();
      s.data.forEach((v,i)=>{let xx=xp(x[i]),yy=yMap(v);if(s.type==='step'&&i){ctx.lineTo(xx,yMap(s.data[i-1]));ctx.lineTo(xx,yy)}else{i?ctx.lineTo(xx,yy):ctx.moveTo(xx,yy)}});
      ctx.lineWidth=(dualY&&s.axis==='right')?4.2:3.2;ctx.lineJoin='round';ctx.lineCap='round';ctx.stroke();
      ctx.fillStyle=color;
      const skip=Math.max(1,Math.ceil(s.data.length/28));
      s.data.forEach((v,i)=>{if(i%skip===0||i===s.data.length-1){ctx.beginPath();ctx.arc(xp(x[i]),yMap(v),(dualY&&s.axis==='right')?4.2:3.4,0,Math.PI*2);ctx.fill();ctx.strokeStyle='#ffffff';ctx.lineWidth=1.4;ctx.stroke();ctx.strokeStyle=color;}});
    }
  });

  // Built-in legend as real canvas text, included in exported PNG.
  let lx=pL,ly=55;ctx.textAlign='left';ctx.font='600 12px Segoe UI, Tahoma, Arial';
  series.forEach((s,si)=>{
    const color=palette[si%palette.length];
    ctx.fillStyle=color; roundedRect(ctx,lx,ly-11,16,9,3); ctx.fill();
    ctx.fillStyle=text;ctx.fillText(s.label,lx+22,ly-3);
    lx+=Math.min(230,86+(s.label||'').length*7);
  });
}
function roundedRect(ctx,x,y,w,h,r){
  r=Math.min(r,w/2,h/2);ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();
}
function getChartPalette(canvasId,series){
  if(canvasId==='idfChart'||canvasId==='designIDFChart') return ['#2563eb','#16a34a','#dc2626','#f59e0b','#7c3aed','#0f766e'];
  if(canvasId==='cnChart') return ['#16a34a','#2563eb','#dc2626','#f59e0b'];
  if(canvasId==='rainChart'){
    const labels=(series||[]).map(s=>(s.label||'').toLowerCase()).join(' ');
    if(labels.includes('increment')) return ['#dc2626','#2563eb','#16a34a','#f59e0b'];
    return ['#2563eb','#16a34a','#dc2626','#f59e0b'];
  }
  return ['#2563eb','#16a34a','#dc2626','#f59e0b'];
}
function exportChartPNG(canvasId,scaleSelectId,fileName){
  const info=chartStore[canvasId];
  const cv=$(canvasId);
  if(!info||!cv){toast(lang==='ar'?'احسب الرسم أولاً قبل التصدير':'Calculate the chart first');return;}
  const scale=Math.max(1,Math.min(10,parseFloat($(scaleSelectId)?.value||5)||5));
  const out=document.createElement('canvas');
  out.width=Math.round(info.w*scale); out.height=Math.round(info.h*scale);
  renderChartOnCanvas(out,info.x,info.series,info.opts,info.w,info.h,scale);
  const a=document.createElement('a');
  a.href=out.toDataURL('image/png');
  a.download=`${fileName||canvasId}_${Math.round(scale*100)}percent.png`;
  a.click();
  toast(lang==='ar'?`تم تصدير الرسم بخلفية بيضاء وجودة ${Math.round(scale*100)}%`:`Chart exported with white background at ${Math.round(scale*100)}%`);
}


function parseCSVNumbers(text){return String(text||'').split(',').map(v=>parseFloat(v.trim())).filter(Number.isFinite)}
function splitDesignLine(line){
  const raw=String(line||'').trim();
  const delim=$('design_table_delimiter')?.value||'auto';
  if(delim==='tab')return raw.split(/	+/).map(x=>x.trim()).filter(Boolean);
  if(delim===','||delim===';')return raw.split(delim).map(x=>x.trim()).filter(Boolean);
  return raw.split(/[	,;]+/).map(x=>x.trim()).filter(Boolean);
}
function setDesignTableStatus(html,type=''){
  const box=$('designTableStatus'); if(!box)return;
  box.className='idfStatusBox '+type;
  box.innerHTML=html;
}
function convertDesignDepthRows(rows,rps){
  return rows.map(row=>{
    const values={};
    rps.forEach(rp=>values[rp]=row.duration>0?round(Number(row.values[rp])*60/row.duration,3):NaN);
    return {duration:row.duration,values};
  });
}
function buildBlankDesignTemplate(){
  const durations=cleanDesignDurationsUI(false);
  const rps=[2,5,10,25,50,100];
  const txt=['Duration,'+rps.join(',')].concat(durations.map(d=>[d,...rps.map(()=> '')].join(','))).join('\n');
  if($('design_table'))$('design_table').value=txt;
  setDesignTableStatus('تم إنشاء قالب فارغ. املأ الشدات بوحدة mm/hr ثم اضغط فحص الجدول.', 'warn');
}
function normalizeDesignTableText(){
  const table=parseDesignTable(true);
  if(!table){setDesignTableStatus('تعذر قراءة الجدول. تأكد أن الصف الأول يحتوي فترات الرجوع وأن أول عمود هو Duration.', 'err');return;}
  const lines=['Duration,'+table.rps.join(',')];
  table.rows.forEach(row=>lines.push([row.duration,...table.rps.map(rp=>round(row.values[rp],3))].join(',')));
  if($('design_table'))$('design_table').value=lines.join('\n');
  validateDesignTableUI();
}
function validateDesignTable(table){
  const issues=[];
  if(!table||!table.rows?.length){return {ok:false,issues:['لا يوجد جدول قابل للقراءة.']};}
  if(table.rows.length<3)issues.push('يفضل وجود 3 مدد أو أكثر لرسم منحنى واضح.');
  const durs=table.rows.map(r=>r.duration);
  if(new Set(durs).size!==durs.length)issues.push('يوجد تكرار في مدد Duration.');
  table.rows.forEach(row=>{
    table.rps.forEach(rp=>{const v=Number(row.values[rp]); if(!Number.isFinite(v)||v<=0)issues.push(`قيمة غير صحيحة عند Duration ${row.duration} و RP ${rp}.`);});
  });
  table.rps.forEach(rp=>{
    for(let i=1;i<table.rows.length;i++){
      const prev=Number(table.rows[i-1].values[rp]), cur=Number(table.rows[i].values[rp]);
      if(Number.isFinite(prev)&&Number.isFinite(cur)&&cur>prev)issues.push(`الشدة زادت مع زيادة المدة عند RP ${rp} بين ${table.rows[i-1].duration} و ${table.rows[i].duration} دقيقة.`);
    }
  });
  table.rows.forEach(row=>{
    for(let i=1;i<table.rps.length;i++){
      const prev=Number(row.values[table.rps[i-1]]), cur=Number(row.values[table.rps[i]]);
      if(Number.isFinite(prev)&&Number.isFinite(cur)&&cur<prev)issues.push(`الشدة قلت مع زيادة فترة الرجوع عند Duration ${row.duration} بين RP ${table.rps[i-1]} و ${table.rps[i]}.`);
    }
  });
  return {ok:issues.length===0,issues:[...new Set(issues)].slice(0,8)};
}
function setDesignDurations(type){
  const presets={
    standard:'5,10,15,20,30,60,120,180,360,720,1440',
    short:'5,10,15,20,30,45,60,90,120,180',
    daily:'5,10,15,30,60,120,180,360,720,1440'
  };
  if($('design_durations'))$('design_durations').value=presets[type]||presets.standard;
  cleanDesignDurationsUI(false);
  toast('تم تحديث مدد الرسم');
}
function cleanDesignDurationsUI(showToast=true){
  const nums=parseCSVNumbers($('design_durations')?.value||'').filter(x=>Number.isFinite(x)&&x>0);
  const unique=[...new Set(nums.map(x=>round(x,3)))].sort((a,b)=>a-b);
  if($('design_durations'))$('design_durations').value=unique.join(',');
  const tc=parseFloat($('design_tc')?.value||'');
  let msg=`تم قراءة ${unique.length} مدة: ${unique.join(', ')} دقيقة.`;
  if(Number.isFinite(tc)&&unique.length){
    if(tc<unique[0]||tc>unique[unique.length-1]) msg+=` ⚠️ Tc = ${tc} خارج مدى المدد؛ أضف مدة قريبة منه أو وسّع المدى.`;
    else if(!unique.includes(round(tc,3))) msg+=` Tc = ${tc} سيتم حسابه بالاستيفاء بين أقرب مدتين.`;
    else msg+=` Tc = ${tc} موجودة مباشرة ضمن المدد.`;
  }
  if($('designDurationsStatus'))$('designDurationsStatus').textContent=msg;
  if(showToast)toast('تم تنظيف وترتيب Durations');
  return unique;
}
function syncDurationsFromDesignTable(){
  const table=parseDesignTable(true);
  if(!table||!table.rows.length){toast('لم أستطع قراءة مدد من جدول الشدات');return;}
  if($('design_durations'))$('design_durations').value=table.rows.map(r=>r.duration).join(',');
  cleanDesignDurationsUI(false);
  toast('تم أخذ Durations من جدول الشدات');
}
function updateDesignFormulaHelp(){
  const formula=$('design_formula')?.value||'sherman';
  if(!$('designFormulaHelp'))return;
  $('designFormulaHelp').innerHTML=formula==='general'
    ? 'I = a × t^d / (t + b)^c<br>استخدمها فقط لو المصدر ذكر d أو الصيغة العامة صراحة.'
    : 'I = a / (t + b)^c<br>t بالدقائق، I بوحدة mm/hr إذا كانت معاملات المصدر مبنية على هذه الوحدة.';
}
function loadDesignCoeffSample(){
  if($('design_coeffs'))$('design_coeffs').value='2,760,10,0.78,0\n5,930,10,0.78,0\n10,1100,10,0.78,0\n25,1320,10,0.78,0\n50,1500,10,0.78,0\n100,1720,10,0.78,0';
  validateDesignCoefficientsUI();
  toast('تم ملء مثال معاملات IDF تعليمي');
}
function buildDesignCoeffTemplate(){
  const rps=[2,5,10,25,50,100];
  if($('design_coeffs'))$('design_coeffs').value=rps.map(rp=>`${rp},a,b,c,d`).join('\n');
  if($('designCoeffStatus')){$('designCoeffStatus').className='idfStatusBox warn';$('designCoeffStatus').innerHTML='تم إنشاء قالب. استبدل a,b,c,d بأرقام المعاملات من التقرير قبل التوليد.';}
}
function validateDesignCoefficientsUI(){
  const coeffs=parseDesignCoefficients();
  if(!coeffs.length){
    if($('designCoeffStatus')){$('designCoeffStatus').className='idfStatusBox err';$('designCoeffStatus').innerHTML='تعذر قراءة المعاملات. المطلوب كل صف: ReturnPeriod,a,b,c,d بأرقام فقط.';}
    return false;
  }
  const issues=[];
  const rps=coeffs.map(c=>c.rp);
  if(new Set(rps).size!==rps.length)issues.push('توجد فترة رجوع مكررة.');
  coeffs.forEach(c=>{
    if(c.rp<=0)issues.push(`فترة رجوع غير منطقية: ${c.rp}`);
    if(c.a<=0)issues.push(`a يجب أن يكون أكبر من صفر عند RP ${c.rp}.`);
    if(c.b<0)issues.push(`b يفضل ألا يكون سالبًا عند RP ${c.rp}.`);
    if(c.c<=0)issues.push(`c يجب أن يكون أكبر من صفر عند RP ${c.rp}.`);
  });
  const durations=cleanDesignDurationsUI(false);
  if(durations.length>=2){
    coeffs.forEach(c=>{
      const first=designIntensityAt(durations[0],c), last=designIntensityAt(durations[durations.length-1],c);
      if(Number.isFinite(first)&&Number.isFinite(last)&&last>first)issues.push(`منحنى RP ${c.rp} يزيد مع الزمن؛ راجع c/d أو صيغة المعادلة.`);
    });
  }
  if($('designCoeffStatus')){
    if(issues.length){$('designCoeffStatus').className='idfStatusBox warn';$('designCoeffStatus').innerHTML=`تم قراءة <b>${coeffs.length}</b> صف معاملات، لكن توجد ملاحظات:<br>${issues.map(x=>'• '+x).join('<br>')}`;}
    else {$('designCoeffStatus').className='idfStatusBox ok';$('designCoeffStatus').innerHTML=`✅ تم قراءة <b>${coeffs.length}</b> صف معاملات بنجاح. يمكن الآن توليد منحنيات IDF.`;}
  }
  return !issues.length;
}
function validateDesignTableUI(){
  const table=parseDesignTable(true);
  if(!table){setDesignTableStatus('تعذر قراءة الجدول. المطلوب مثل: Duration,2,5,10 ثم صفوف أرقام.', 'err');return false;}
  const result=validateDesignTable(table);
  const meta=`<b>${table.rows.length}</b> مدد × <b>${table.rps.length}</b> فترات رجوع. المصدر: ${$('design_table_ref')?.value||'غير محدد'} — الإصدار: ${$('design_table_date')?.value||'غير محدد'}.`;
  if(result.ok){setDesignTableStatus(`✅ الجدول منظم ومنطقي. ${meta}`, 'ok');return true;}
  setDesignTableStatus(`⚠️ تم قراءة الجدول، لكن توجد ملاحظات يجب مراجعتها:<br>${result.issues.map(x=>'• '+x).join('<br>')}<br><br>${meta}`, 'warn');
  return false;
}


function updateRawWorkflowProgress(step=1){
  const box=$('rawWorkflowProgress'); if(!box)return;
  [...box.querySelectorAll('span')].forEach((s,i)=>s.classList.toggle('active',i<step));
}
function setRawStatCards({rows='—',years='—',max='—',status='—'}={}){
  if($('rawStatRows'))$('rawStatRows').textContent=rows;
  if($('rawStatYears'))$('rawStatYears').textContent=years;
  if($('rawStatMax'))$('rawStatMax').textContent=max;
  if($('rawStatStatus'))$('rawStatStatus').textContent=status;
}
function validateRawLocationUI(){
  const lat=Number($('raw_lat')?.value), lon=Number($('raw_lon')?.value), sy=Number($('raw_start_year')?.value), ey=Number($('raw_end_year')?.value);
  const issues=[];
  if(!Number.isFinite(lat)||lat<-90||lat>90)issues.push('Latitude يجب أن يكون بين -90 و 90.');
  if(!Number.isFinite(lon)||lon<-180||lon>180)issues.push('Longitude يجب أن يكون بين -180 و 180.');
  if(!Number.isFinite(sy)||!Number.isFinite(ey)||ey<sy)issues.push('راجع Start/End year.');
  if(Number.isFinite(sy)&&Number.isFinite(ey)&&ey-sy+1<10)issues.push('عدد السنوات أقل من 10؛ مناسب للتجربة وليس التصميم النهائي.');
  if(issues.length){setRawRainStatus('⚠️ ملاحظات الموقع/الفترة:<br>'+issues.map(x=>'• '+x).join('<br>'),'warn');updateRawWorkflowProgress(1);return false;}
  setRawRainStatus(`✅ الموقع والفترة مبدئيًا صالحين. الفترة المختارة: <b>${sy}–${ey}</b>.`, 'ok');updateRawWorkflowProgress(2);return true;
}
function fillRawCairoLocation(){
  if($('raw_lat'))$('raw_lat').value='30.0444';
  if($('raw_lon'))$('raw_lon').value='31.2357';
  validateRawLocationUI();
}
function updateRawSourceGuidance(){
  const source=$('raw_source')?.value||'upload';
  const hints={
    upload:'ارفع ملف CSV/TXT من محطة أو مصدر رسمي. هذا أفضل مسار للتصميم إذا كانت البيانات معتمدة.',
    openmeteo:'سيتم تجهيز رابط Open-Meteo بالإحداثيات والفترة. مناسب للتحليل الأولي ويحتاج إنترنت.',
    nasa:'سيتم تجهيز رابط NASA POWER بالإحداثيات والفترة. مناسب للمراجعة الأولية ويحتاج إنترنت.',
    annualmax:'الصق جدول Year + durations مباشرة. هذا يتجاوز خطوة السلسلة الزمنية.'
  };
  if($('rawSourceHint'))$('rawSourceHint').textContent=hints[source]||hints.upload;
  updateRawWorkflowProgress(2);
}
function setRawDurationsPreset(type){
  if(!$('raw_durations'))return;
  if(type==='subhourly'){$('raw_durations').value='5,10,15,30,60,120,180,360,720,1440'; if($('raw_interval_min'))$('raw_interval_min').value='5';}
  else if(type==='daily'){$('raw_durations').value='60,120,360,720,1440'; if($('raw_interval_min'))$('raw_interval_min').value='60';}
  else {$('raw_durations').value='60,120,180,360,720,1440'; if($('raw_interval_min'))$('raw_interval_min').value='60';}
  setRawRainStatus('تم تحديث مدد التحليل. اضغط فحص جودة البيانات بعد إدخال/رفع البيانات.', 'ok');
}
function clearRawRainData(){
  if($('raw_rain_data'))$('raw_rain_data').value='';
  if($('rawAnnualMaxTable')){$('rawAnnualMaxTable').querySelector('thead').innerHTML='';$('rawAnnualMaxTable').querySelector('tbody').innerHTML='';}
  if($('rawGeneratedIDFTable')){$('rawGeneratedIDFTable').querySelector('thead').innerHTML='';$('rawGeneratedIDFTable').querySelector('tbody').innerHTML='';}
  data.rawRainfall=null; setRawStatCards(); updateRawWorkflowProgress(3);
  setRawRainStatus('تم مسح بيانات المطر الخام والجداول الناتجة.', 'warn'); safePersist();
}
function loadRawAnnualMaxTemplate(){
  if($('raw_source')){$('raw_source').value='annualmax';updateRawSourceGuidance();}
  if($('raw_rain_data'))$('raw_rain_data').value='Year,60,120,360,720,1440\n2015,18,25,42,58,74\n2016,22,31,47,63,81\n2017,16,24,39,52,70\n2018,26,35,51,68,88\n2019,20,29,44,61,79\n2020,24,33,49,66,84\n2021,19,27,43,59,76\n2022,28,37,54,72,91\n2023,21,30,46,62,82\n2024,25,34,50,67,86';
  validateRawRainfallUI(); toast('تم تحميل قالب Annual Max للتجربة');
}
function showRawFormatHelp(){
  const el=$('rawFormatHelp'); if(el)el.style.display=el.style.display==='none'?'block':'none';
}
function markRawDataEdited(){updateRawWorkflowProgress(3);}
function copyRawSourceURL(){
  const url=buildRainfallSourceURL(); if(!url)return;
  if(navigator.clipboard){navigator.clipboard.writeText(url).then(()=>toast('تم نسخ رابط المصدر'));}
  else toast('الرابط ظاهر في صندوق الحالة ويمكن نسخه يدويًا');
}

function setRawRainStatus(msg,type=''){
  const el=$('rawRainStatus'); if(!el)return;
  el.className='idfStatusBox '+(type||'');
  el.innerHTML=msg;
}
function parseRawNumberList(id, fallback){
  const nums=String($(id)?.value||fallback||'').split(/[;,\s]+/).map(x=>parseFloat(x)).filter(x=>Number.isFinite(x)&&x>0);
  return [...new Set(nums.map(x=>round(x,3)))].sort((a,b)=>a-b);
}
function parseRawDate(v){
  const s=String(v||'').trim();
  if(!s)return null;
  let d=new Date(s.replace(' ','T'));
  if(Number.isNaN(d.getTime())){
    const m=s.match(/^(\d{4})(\d{2})(\d{2})(\d{2})?$/);
    if(m)d=new Date(Date.UTC(+m[1],+m[2]-1,+m[3],+(m[4]||0)));
  }
  return Number.isNaN(d.getTime())?null:d;
}
function splitRawLine(line){
  const delim=line.includes('\t')?'\t':(line.includes(';')?';':',');
  return line.split(delim).map(x=>x.trim().replace(/^"|"$/g,''));
}
function parseRawRainfallText(){
  const txt=String($('raw_rain_data')?.value||'').trim();
  if(!txt)return {type:'empty',rows:[]};
  const lines=txt.split(/\n+/).map(x=>x.trim()).filter(Boolean);
  if(lines.length<2)return {type:'empty',rows:[]};
  const header=splitRawLine(lines[0]).map(x=>x.toLowerCase());
  const first=header[0]||'';
  if(first.includes('year')){
    const durations=splitRawLine(lines[0]).slice(1).map(x=>parseFloat(x)).filter(Number.isFinite);
    const rows=[];
    lines.slice(1).forEach(line=>{
      const p=splitRawLine(line); const y=parseInt(p[0],10);
      if(Number.isFinite(y)){
        const values={}; durations.forEach((d,i)=>{const v=parseFloat(p[i+1]); if(Number.isFinite(v))values[d]=v;});
        if(Object.keys(values).length)rows.push({year:y,values});
      }
    });
    return {type:'annualmax',durations,rows};
  }
  let dateIdx=header.findIndex(h=>h.includes('date')||h.includes('time'));
  let rainIdx=header.findIndex(h=>h.includes('rain')||h.includes('precip')||h.includes('prcp'));
  if(dateIdx<0)dateIdx=0; if(rainIdx<0)rainIdx=1;
  const rows=[];
  lines.slice(1).forEach(line=>{
    const p=splitRawLine(line);
    const dt=parseRawDate(p[dateIdx]);
    const rain=parseFloat(p[rainIdx]);
    if(dt&&Number.isFinite(rain))rows.push({date:dt,rain:Math.max(0,rain)});
  });
  rows.sort((a,b)=>a.date-b.date);
  return {type:'timeseries',rows};
}
function rawYearsSummary(rows){
  const years=[...new Set(rows.map(r=>r.date?r.date.getUTCFullYear():r.year).filter(Number.isFinite))].sort((a,b)=>a-b);
  return years;
}
function validateRawRainfallUI(){
  const parsed=parseRawRainfallText();
  if(parsed.type==='empty'){setRawRainStatus('لم يتم العثور على بيانات قابلة للقراءة. استخدم رأس أعمدة مثل datetime,rain_mm أو Year,60,120,1440.', 'err');return false;}
  if(parsed.type==='annualmax'){
    const years=rawYearsSummary(parsed.rows);
    setRawStatCards({rows:parsed.rows.length,years:years.length,max:'—',status:'Annual Max'}); updateRawWorkflowProgress(4);
    setRawRainStatus(`✅ تم قراءة Annual Max Table: <b>${parsed.rows.length}</b> سنة × <b>${parsed.durations.length}</b> مدة. السنوات من ${years[0]||'—'} إلى ${years[years.length-1]||'—'}.`, 'ok');
    renderAnnualMaxTable(parsed.durations, parsed.rows);
    return true;
  }
  const rows=parsed.rows;
  const years=rawYearsSummary(rows);
  const total=rows.reduce((a,r)=>a+r.rain,0);
  const max=Math.max(...rows.map(r=>r.rain),0);
  const interval=Number($('raw_interval_min')?.value||60);
  const durs=parseRawNumberList('raw_durations','60,120,360,1440');
  const short=durs.filter(d=>d<interval);
  let msg=`✅ تم قراءة Time Series: <b>${rows.length}</b> قراءة، <b>${years.length}</b> سنة، من ${years[0]||'—'} إلى ${years[years.length-1]||'—'}.<br>إجمالي المطر المقروء: ${round(total,2)} mm، أعلى قراءة مفردة: ${round(max,2)} mm.`;
  if(short.length)msg+=`<br>⚠️ مدد أقصر من زمن القراءة الخام (${interval} دقيقة): ${short.join(', ')} دقيقة. لا يمكن استخراجها بدقة من هذه البيانات.`;
  setRawStatCards({rows:rows.length,years:years.length,max:round(max,2)+' mm',status:short.length?'تحذير':'OK'}); updateRawWorkflowProgress(short.length?3:4);
  setRawRainStatus(msg, short.length?'warn':'ok');
  return true;
}
function buildAnnualMaxFromTimeseries(parsed){
  const interval=Number($('raw_interval_min')?.value||60);
  const durations=parseRawNumberList('raw_durations','60,120,360,720,1440').filter(d=>d>=interval);
  const rows=parsed.rows||[];
  if(!rows.length||!durations.length)return {durations,rows:[]};
  const byYear={};
  durations.forEach(d=>{});
  const rain=rows.map(r=>r.rain);
  const dates=rows.map(r=>r.date);
  durations.forEach(dur=>{
    const win=Math.max(1,Math.round(dur/interval));
    let sum=0;
    for(let i=0;i<rain.length;i++){
      sum+=rain[i];
      if(i>=win)sum-=rain[i-win];
      if(i>=win-1){
        const y=dates[i].getUTCFullYear();
        if(!byYear[y])byYear[y]={year:y,values:{}};
        byYear[y].values[dur]=Math.max(byYear[y].values[dur]||0,sum);
      }
    }
  });
  return {durations,rows:Object.values(byYear).sort((a,b)=>a.year-b.year)};
}
function gumbelDepth(values,T){
  const xs=values.filter(Number.isFinite);
  if(xs.length<3)return NaN;
  const mean=xs.reduce((a,b)=>a+b,0)/xs.length;
  const sd=Math.sqrt(xs.reduce((a,b)=>a+(b-mean)**2,0)/Math.max(1,xs.length-1));
  const yT=-Math.log(-Math.log(1-1/T));
  const K=(yT-0.5772156649)/(Math.PI/Math.sqrt(6));
  return Math.max(0, mean+K*sd);
}
function buildIDFFromAnnualMax(annual){
  const rps=parseRawNumberList('raw_return_periods','2,5,10,25,50,100');
  const rows=annual.durations.map(d=>{
    const values={};
    rps.forEach(rp=>{
      const depths=annual.rows.map(r=>Number(r.values[d])).filter(Number.isFinite);
      const depth=gumbelDepth(depths,rp);
      values[rp]=Number.isFinite(depth)?round(depth*60/d,2):NaN;
    });
    return {duration:d,values};
  });
  return {rps,rows,source:'بيانات خام + Gumbel مبدئي'};
}
function renderAnnualMaxTable(durations,rows){
  const el=$('rawAnnualMaxTable'); if(!el)return;
  const thead=el.querySelector('thead'),tbody=el.querySelector('tbody'); thead.innerHTML=''; tbody.innerHTML='';
  const tr=document.createElement('tr'); ['Year',...durations.map(d=>`${d} min depth`) ].forEach(h=>{const th=document.createElement('th');th.textContent=h;tr.appendChild(th)}); thead.appendChild(tr);
  rows.forEach(r=>{const tr=document.createElement('tr'); [r.year,...durations.map(d=>round(r.values[d]||0,2))].forEach(v=>{const td=document.createElement('td');td.textContent=v;tr.appendChild(td)});tbody.appendChild(tr);});
}
function renderRawGeneratedIDFTable(table){
  const el=$('rawGeneratedIDFTable'); if(!el)return;
  const thead=el.querySelector('thead'),tbody=el.querySelector('tbody'); thead.innerHTML=''; tbody.innerHTML='';
  const tr=document.createElement('tr'); ['Duration',...table.rps.map(r=>`${r} yr`) ].forEach(h=>{const th=document.createElement('th');th.textContent=h;tr.appendChild(th)}); thead.appendChild(tr);
  table.rows.forEach(r=>{const tr=document.createElement('tr'); [r.duration,...table.rps.map(rp=>Number.isFinite(r.values[rp])?round(r.values[rp],2):'—')].forEach(v=>{const td=document.createElement('td');td.textContent=v;tr.appendChild(td)});tbody.appendChild(tr);});
}
function generateIDFFromRawRainfall(){
  const parsed=parseRawRainfallText();
  let annual;
  if(parsed.type==='annualmax')annual={durations:parsed.durations,rows:parsed.rows};
  else if(parsed.type==='timeseries')annual=buildAnnualMaxFromTimeseries(parsed);
  else {setRawRainStatus('أدخل بيانات خام أولاً قبل توليد IDF.', 'err');return;}
  if(!annual.rows.length||!annual.durations.length){setRawRainStatus('لا توجد سنوات/مدد كافية لاستخراج Annual Max. راجع زمن القراءة الخام والـ Durations.', 'err');return;}
  renderAnnualMaxTable(annual.durations,annual.rows);
  const idf=buildIDFFromAnnualMax(annual);
  renderRawGeneratedIDFTable(idf);
  data.rawRainfall={annual,idf,source:$('raw_source')?.value||'upload',lat:$('raw_lat')?.value||'',lon:$('raw_lon')?.value||''};
  const years=rawYearsSummary(annual.rows);
  updateRawWorkflowProgress(5);
  setRawRainStatus(`✅ تم استخراج Annual Max لعدد <b>${annual.rows.length}</b> سنة، ثم توليد جدول IDF مبدئي بطريقة Gumbel. السنوات: ${years[0]||'—'}–${years[years.length-1]||'—'}.<br>اضغط <b>اعتماد جدول IDF الناتج</b> لإرساله إلى جدول شدات المطر المعتمد.`, 'ok');
  safePersist();
}
function adoptRawGeneratedIDF(){
  const idf=data.rawRainfall?.idf;
  if(!idf||!idf.rows?.length){generateIDFFromRawRainfall();}
  const finalIDF=data.rawRainfall?.idf;
  if(!finalIDF||!finalIDF.rows?.length){toast('لا يوجد جدول IDF ناتج للاعتماد');return;}
  const lines=[['Duration',...finalIDF.rps].join(',')];
  finalIDF.rows.forEach(r=>lines.push([r.duration,...finalIDF.rps.map(rp=>Number.isFinite(r.values[rp])?round(r.values[rp],2):'')].join(',')));
  if($('design_table'))$('design_table').value=lines.join('\n');
  if($('design_mode')){$('design_mode').value='table';switchDesignMode();}
  if($('design_table_ref'))$('design_table_ref').value=`Raw rainfall helper - ${$('raw_source')?.value||'upload'}`;
  if($('design_table_date'))$('design_table_date').value=`${$('raw_start_year')?.value||''}-${$('raw_end_year')?.value||''}`;
  if($('design_durations'))$('design_durations').value=finalIDF.rows.map(r=>r.duration).join(',');
  validateDesignTableUI(); calcDesignIDF(true);
  updateRawWorkflowProgress(5); toast('تم اعتماد جدول IDF الناتج داخل جدول شدات المطر المعتمد');
}
function handleRawRainFile(event){
  const f=event.target.files?.[0]; if(!f)return;
  const reader=new FileReader();
  reader.onload=()=>{if($('raw_rain_data'))$('raw_rain_data').value=String(reader.result||''); validateRawRainfallUI();};
  reader.readAsText(f,'utf-8');
}
function loadRawRainSample(){
  const lines=['datetime,rain_mm'];
  const start=new Date(Date.UTC(2010,0,1,0));
  for(let i=0;i<24*365*8;i++){
    const d=new Date(start.getTime()+i*3600*1000);
    const month=d.getUTCMonth()+1;
    const seasonal=(month>=10||month<=3)?1:0.25;
    const storm=(i%997<8)?(8+Math.sin(i)*3):0;
    const rain=Math.max(0, seasonal*storm + ((i%211===0)?18:0));
    if(rain>0 || i%24===0)lines.push(`${d.toISOString().slice(0,13).replace('T',' ')}:00,${round(rain,2)}`);
  }
  if($('raw_interval_min'))$('raw_interval_min').value=60;
  if($('raw_durations'))$('raw_durations').value='60,120,180,360,720,1440';
  if($('raw_rain_data'))$('raw_rain_data').value=lines.join('\n');
  validateRawRainfallUI(); updateRawWorkflowProgress(4);
  toast('تم تحميل مثال بيانات مطر خام Hourly للتجربة');
}
function buildRainfallSourceURL(){
  const lat=$('raw_lat')?.value, lon=$('raw_lon')?.value, sy=$('raw_start_year')?.value||2010, ey=$('raw_end_year')?.value||2024;
  if(!lat||!lon){setRawRainStatus('أدخل Latitude و Longitude أولاً لتجهيز رابط المصدر.', 'warn');return '';}
  const source=$('raw_source')?.value||'openmeteo';
  let url='';
  if(source==='nasa')url=`https://power.larc.nasa.gov/api/temporal/hourly/point?parameters=PRECTOTCORR&community=RE&longitude=${lon}&latitude=${lat}&start=${sy}0101&end=${ey}1231&format=JSON`;
  else url=`https://archive-api.open-meteo.com/v1/archive?latitude=${lat}&longitude=${lon}&start_date=${sy}-01-01&end_date=${ey}-12-31&hourly=precipitation&timezone=UTC`;
  setRawRainStatus(`رابط المصدر الجاهز:<br><span style="direction:ltr;display:block;word-break:break-all">${url}</span><br>استخدم زر جلب بيانات أونلاين أو افتح الرابط للتحقق من المصدر.`, 'ok');
  return url;
}
async function fetchOnlineRainfallData(){
  const source=$('raw_source')?.value||'openmeteo';
  if(source==='upload'||source==='annualmax'){setRawRainStatus('اختر Open-Meteo أو NASA POWER من مصدر البيانات قبل الجلب الأونلاين.', 'warn');return;}
  const url=buildRainfallSourceURL(); if(!url)return;
  setRawRainStatus('جارٍ جلب البيانات من الإنترنت... قد يستغرق الأمر بعض الوقت حسب عدد السنوات.', 'warn');
  try{
    const res=await fetch(url); if(!res.ok)throw new Error('HTTP '+res.status);
    const json=await res.json();
    const lines=['datetime,rain_mm'];
    if(source==='nasa'){
      const obj=json?.properties?.parameter?.PRECTOTCORR||{};
      Object.keys(obj).sort().forEach(k=>{const v=Number(obj[k]); if(Number.isFinite(v)){const dt=`${k.slice(0,4)}-${k.slice(4,6)}-${k.slice(6,8)} ${k.slice(8,10)||'00'}:00`; lines.push(`${dt},${Math.max(0,v)}`);}});
    }else{
      const t=json?.hourly?.time||[], p=json?.hourly?.precipitation||[];
      t.forEach((dt,i)=>{const v=Number(p[i]); if(Number.isFinite(v))lines.push(`${String(dt).replace('T',' ')},${Math.max(0,v)}`);});
    }
    if(lines.length<10)throw new Error('No rainfall rows parsed');
    if($('raw_interval_min'))$('raw_interval_min').value=60;
    if($('raw_rain_data'))$('raw_rain_data').value=lines.join('\n');
    validateRawRainfallUI();
  }catch(err){setRawRainStatus(`تعذر جلب البيانات أونلاين من داخل الصفحة: ${err.message}. يمكنك فتح رابط المصدر يدويًا، تنزيل CSV/JSON، ثم لصقه أو رفعه هنا.`, 'err');}
}

function getDesignMode(){return $('design_mode')?.value||'table'}
function switchDesignMode(){
  const mode=getDesignMode();
  if($('designTableCard'))$('designTableCard').style.display=mode==='table'?'block':'none';
  if($('designCoeffCard'))$('designCoeffCard').style.display=mode==='coeffs'?'block':'none';
  if($('designDemoCard'))$('designDemoCard').style.display=mode==='demo'?'block':'none';
  if(mode==='demo')loadDesignTableSample(false);
}
function loadDesignTableSample(show=true){
  const txt=`Duration,2,5,10,25,50,100\n5,110,135,155,180,205,230\n10,82,101,116,135,154,173\n15,67,82,94,110,125,141\n20,57,70,81,94,107,120\n30,44,54,62,72,82,92\n60,27,33,38,44,50,56\n120,16,20,23,27,30,34\n180,12,15,17,20,23,26\n360,7.2,8.8,10.1,11.8,13.4,15.1\n720,4.3,5.3,6.1,7.1,8.0,9.0\n1440,2.6,3.2,3.7,4.3,4.9,5.5`;
  if($('design_table'))$('design_table').value=txt;
  if(show)toast('تم ملء جدول مثال تعليمي');
}
function handleDesignIDFFile(event){
  const f=event.target.files?.[0]; if(!f)return;
  const reader=new FileReader();
  reader.onload=()=>{
    if($('design_table'))$('design_table').value=String(reader.result||'');
    if($('design_mode')){$('design_mode').value='table';switchDesignMode();}
    calcDesignIDF(true);
  };
  reader.readAsText(f,'utf-8');
}
function clearDesignInputs(){
  if($('design_table'))$('design_table').value='Duration,2,5,10,25,50,100\n';
  if($('design_coeffs'))$('design_coeffs').value='';
  if($('designIDFTable')){$('designIDFTable').querySelector('thead').innerHTML='';$('designIDFTable').querySelector('tbody').innerHTML='';}
  if($('designIDFDetails'))$('designIDFDetails').textContent='تم تفريغ مدخلات IDF. أدخل جدولًا أو معاملات ثم اضغط توليد/تحديث.';
  data.designIDF=null; redrawAll(); safePersist();
}
function parseDesignTable(silent=false){
  const text=String($('design_table')?.value||'').trim();
  const lines=text.split(/\n+/).map(x=>x.trim()).filter(Boolean);
  if(lines.length<2)return null;
  const header=splitDesignLine(lines[0]);
  const rps=header.slice(1).map(v=>parseFloat(v)).filter(Number.isFinite);
  if(!rps.length)return null;
  const rows=[];
  lines.slice(1).forEach(line=>{
    const parts=splitDesignLine(line).map(v=>parseFloat(v));
    if(parts.length>=rps.length+1 && parts.slice(0,rps.length+1).every(Number.isFinite)){
      const duration=parts[0]; const vals={}; rps.forEach((rp,i)=>vals[rp]=parts[i+1]);
      rows.push({duration,values:vals});
    }
  });
  rows.sort((a,b)=>a.duration-b.duration);
  if(!rows.length)return null;
  let finalRows=rows;
  let source='جدول شدات';
  if(($('design_table_unit')?.value||'intensity')==='depth'){
    finalRows=convertDesignDepthRows(rows,rps);
    source='جدول أعماق محول إلى شدات';
    if(!silent)setDesignTableStatus('تم تحويل أعماق المطر mm إلى شدات mm/hr اعتمادًا على Duration.', 'ok');
  }
  return {rps,rows:finalRows,source,ref:$('design_table_ref')?.value||'',date:$('design_table_date')?.value||''};
}
function parseDesignCoefficients(){
  const rows=String($('design_coeffs')?.value||'').split(/\n+/).map(x=>x.trim()).filter(Boolean);
  const parsed=[];
  rows.forEach(line=>{
    const p=splitDesignLine(line).map(v=>parseFloat(v));
    if(p.length>=4&&p.slice(0,4).every(Number.isFinite))parsed.push({rp:p[0],a:p[1],b:p[2],c:p[3],d:Number.isFinite(p[4])?p[4]:0});
  });
  return parsed.sort((x,y)=>x.rp-y.rp);
}
function designIntensityAt(t,coef){
  if(!coef||!Number.isFinite(t))return 0;
  const formula=$('design_formula')?.value||'sherman';
  const tt=Math.max(t,0.0001);
  if(formula==='general')return coef.a*Math.pow(tt,coef.d||0)/Math.pow(tt+coef.b,coef.c);
  return coef.a/Math.pow(tt+coef.b,coef.c);
}
function buildDesignTableFromCoefficients(durations,coeffs){
  const rps=coeffs.map(c=>c.rp);
  const rows=durations.map(duration=>{const values={}; coeffs.forEach(c=>values[c.rp]=round(designIntensityAt(duration,c),2)); return {duration,values};});
  return {rps,rows,source:'معاملات IDF'};
}
function interpolateFromRows(tc,rp,rows){
  const ds=[...rows].sort((a,b)=>a.duration-b.duration);
  if(!ds.length)return NaN;
  const getVal=row=>Number(row.values[rp]);
  if(tc<=ds[0].duration)return getVal(ds[0]);
  if(tc>=ds[ds.length-1].duration)return getVal(ds[ds.length-1]);
  for(let i=1;i<ds.length;i++){
    if(tc<=ds[i].duration){
      const a=ds[i-1],b=ds[i],i0=getVal(a),i1=getVal(b);
      return i0+(i1-i0)*(tc-a.duration)/(b.duration-a.duration);
    }
  }
  return getVal(ds[ds.length-1]);
}
function nearestDesignRP(rps,rp){
  if(rps.includes(rp))return rp;
  return rps.reduce((best,x)=>Math.abs(x-rp)<Math.abs(best-rp)?x:best,rps[0]);
}
function renderDesignIDFTable(table){
  const el=$('designIDFTable'); if(!el)return;
  const thead=el.querySelector('thead'),tbody=el.querySelector('tbody'); thead.innerHTML=''; tbody.innerHTML='';
  const hr=document.createElement('tr'); ['Duration (min)',...table.rps.map(r=>`${r} yr`)].forEach(h=>{const th=document.createElement('th');th.textContent=h;hr.appendChild(th)}); thead.appendChild(hr);
  table.rows.forEach(row=>{const tr=document.createElement('tr'); [row.duration,...table.rps.map(rp=>round(row.values[rp],2))].forEach(v=>{const td=document.createElement('td');td.textContent=v;tr.appendChild(td)}); tbody.appendChild(tr);});
}
function calcDesignIDF(note=false){
  if(!$('designIDFTable'))return;
  const mode=getDesignMode();
  const durations=cleanDesignDurationsUI(false);
  let table=null;
  if(mode==='table'){
    table=parseDesignTable();
    validateDesignTableUI();
  }
  else if(mode==='coeffs'){validateDesignCoefficientsUI(); table=buildDesignTableFromCoefficients(durations,parseDesignCoefficients());}
  else {loadDesignTableSample(false); table=parseDesignTable(); table.source='نموذج تجريبي';}
  if(!table||!table.rows.length||!table.rps.length){toast('راجع جدول الشدات أو معاملات IDF أولاً');return;}
  renderDesignIDFTable(table);
  const x=table.rows.map(r=>r.duration);
  const series=table.rps.map(rp=>({label:`${rp} yr`,data:table.rows.map(r=>round(r.values[rp],2)),type:'line'}));
  drawChart('designIDFChart',x,series,{title:`IDF Curves - ${$('design_station')?.value||''}`,xTitle:'Duration (min)',yTitle:'Intensity (mm/hr)',xScale:'log'});
  const requested=parseFloat($('design_return')?.value||'10');
  const rp=nearestDesignRP(table.rps,requested);
  const tc=parseFloat($('design_tc')?.value||'10')||10;
  const I=round(interpolateFromRows(tc,rp,table.rows),2);
  data.designIDF={station:$('design_station')?.value||'',mode,source:table.source,reference:table.ref||$('design_table_ref')?.value||'',date:table.date||$('design_table_date')?.value||'',durations:x,returnPeriods:table.rps,rows:table.rows,returnPeriod:rp,requestedReturnPeriod:requested,tc,intensity:I};
  if($('designIntensityMetric'))$('designIntensityMetric').textContent=I+' mm/hr';
  if($('designReturnMetric'))$('designReturnMetric').textContent=`${rp} yr / ${tc} min`;
  if($('designSourceMetric'))$('designSourceMetric').textContent=table.source;
  const rpNote=rp!==requested?`\nتنبيه: فترة الرجوع ${requested} غير موجودة في الجدول، لذلك استخدمت أقرب فترة متاحة: ${rp} سنة.`:'';
  if($('designIDFDetails'))$('designIDFDetails').textContent=`المحطة/المصدر: ${data.designIDF.station}
مرجع الجدول: ${data.designIDF.reference||'غير محدد'}
إصدار البيانات: ${data.designIDF.date||'غير محدد'}
نوع البيانات: ${table.source}
فترة الرجوع المستخدمة: ${rp} سنة
مدة التركيز Tc: ${tc} دقيقة
الشدة التصميمية I: ${I} mm/hr${rpNote}

المنحنى المعروض تم إنشاؤه من مدخلات هذه الصفحة. أي تعديل في الجدول سيغير المنحنى وقيمة I.`;
  if($('mIDF'))$('mIDF').textContent=I+' mm/hr';
  safePersist();
  if(note)toast('تم توليد منحنيات IDF من البيانات المدخلة وتحديث I');
}
function applyDesignIntensityToRunoff(){
  if(!data.designIDF)calcDesignIDF(false);
  const I=data.designIDF?.intensity;
  if(!Number.isFinite(I)){toast('احسب منحنيات IDF أولاً');return;}
  if($('run_i'))$('run_i').value=I;
  calcRunoff();
  toast('تم إرسال شدة المطر I إلى Rational Method');
}
function exportDesignIDFCSV(){
  if(!data.designIDF)calcDesignIDF(false);
  const table=$('designIDFTable'); if(!table)return;
  const rows=[...table.querySelectorAll('tr')].map(tr=>[...tr.children].map(td=>'"'+td.textContent.replace(/"/g,'""')+'"').join(','));
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([rows.join('\n')],{type:'text/csv;charset=utf-8'}));
  a.download='design_idf_table.csv'; a.click(); URL.revokeObjectURL(a.href);
}
function safePersist(){
  try{
    const ids=['projectName','designer','phone','designCode','notes','idf_a','idf_b','idf_c','idf_d','idf_formula','cn_land','cn_soil','cn_value','cn_amc','cn_ia','cn_rain','rain_depth','rain_duration','rain_dt','rain_pattern','run_surface','run_c','run_i','run_a','run_unit','design_station','design_tc','design_return','design_mode','design_durations','design_table','design_formula','design_coeffs','design_table_ref','design_table_date','design_table_delimiter','design_table_unit','raw_lat','raw_lon','raw_start_year','raw_end_year','raw_source','raw_interval_min','raw_durations','raw_return_periods','raw_rain_data'];
    const form={};ids.forEach(id=>{if($(id))form[id]=$(id).value});
    localStorage.setItem('sd_project',JSON.stringify({form,data}));
    updateBrandInfo(); if($('saveState'))$('saveState').textContent=lang==='ar'?'تم الحفظ تلقائيًا محليًا':'Saved locally';
  }catch(e){console.warn(e)}
}
function persist(){safePersist()}
function loadLocal(){
  try{
    const raw=localStorage.getItem('sd_project'); if(!raw)return;
    const saved=JSON.parse(raw);
    if(saved.form)Object.keys(saved.form).forEach(id=>{if($(id))$(id).value=saved.form[id]});
    if(saved.data)data={...data,...saved.data}; updateBrandInfo();
  }catch(e){console.warn(e)}
}
function saveProjectFile(){
  safePersist();
  const raw=localStorage.getItem('sd_project')||JSON.stringify({form:{},data});
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([raw],{type:'application/json;charset=utf-8'}));a.download='storm_drainage_project.stormweb';a.click();URL.revokeObjectURL(a.href);
}
function openProjectFile(event){
  const f=event.target.files?.[0]; if(!f)return;
  const reader=new FileReader();
  reader.onload=()=>{try{localStorage.setItem('sd_project',reader.result);loadLocal();calculateAll(false);calcDesignIDF(false);toast('تم فتح المشروع')}catch(e){toast('تعذر فتح ملف المشروع')}};
  reader.readAsText(f,'utf-8');
}
function redrawAll(){
  try{if(data.idf?.length)calcIDF();}catch(e){}
  try{if(data.cn?.length)calcCN();}catch(e){}
  try{if(data.rain?.length)displayRainChart();}catch(e){}
  try{calcDesignIDF(false);}catch(e){}
}
function exportCSV(type){let rows=[],heads=[];if(type==='idf'){heads=['Duration','Intensity','Depth'];rows=data.idf}else if(type==='cn'){heads=['Rainfall P','Runoff Q'];rows=data.cn}else if(type==='rain'){heads=['Elapsed Time','Depth','Increment','Cumulative 0-1'];rows=data.rain}else{heads=['Parameter','Value','Unit'];let d=data.runoff||{};rows=[['C',d.c,''],['I',d.I,'mm/hr'],['A',d.A,'ha'],['Q',round(d.qcms||0,4),'m³/s'],['Q',round(d.qlps||0,2),'L/s'],['Q',round(d.qcfs||0,4),'ft³/s'],['Q',round(d.qgpm||0,2),'GPM']]}const csv=[heads,...rows].map(r=>r.map(v=>'"'+String(v??'').replace(/"/g,'""')+'"').join(',')).join('\n');const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));a.download=`${type}_export.csv`;a.click();URL.revokeObjectURL(a.href)}
function loadSample(){Object.assign($('projectName'),{value:lang==='ar'?'مشروع حي سكني':'Residential Storm Project'});$('designer').value='المهندس أحمد إبراهيم'; if($('phone'))$('phone').value='Developer: Ahmad Ibrahim';$('idf_a').value=1250;$('idf_b').value=12;$('idf_c').value=.78;$('cn_land').value='Urban Residential';$('cn_soil').value='C';updateCN();$('cn_rain').value=85;$('run_surface').value='Urban Residential';updateRunoffC();$('run_a').value=18;$('run_i').value=72;if($('design_station'))$('design_station').value='Sample IDF Station';if($('design_tc'))$('design_tc').value=10;if($('design_return'))$('design_return').value=10;if($('design_mode')){$('design_mode').value='table';switchDesignMode();loadDesignTableSample(false);}updateBrandInfo();calculateAll();calcDesignIDF(false);}
function resetApp(){if(confirm(lang==='ar'?'مسح كل البيانات؟':'Clear all data?')){localStorage.removeItem('sd_project');location.reload()}}
function toast(msg){const t=$('toast');t.textContent=msg;t.classList.add('show');clearTimeout(window._to);window._to=setTimeout(()=>t.classList.remove('show'),2200)}
window.addEventListener('resize',()=>setTimeout(redrawAll,60));init();
