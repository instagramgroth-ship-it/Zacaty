const $=id=>document.getElementById(id), num=s=>{s=s.trim().replace(/[٠-٩۰-۹]/g,d=>d.charCodeAt(0)&15).replace(/٫/g,'.').replace(/٬/g,',');if(/^\d{1,3}(,\d{3})+(\.\d+)?$/.test(s))s=s.replace(/,/g,'');return s===''?0:/^(\d+(\.\d*)?|\.\d+)$/.test(s)?+s:NaN};
const v=id=>num($(id).value);
function check(){const all=[...document.querySelectorAll(`[data-p="${tab}"] input[type=text]`)];
 if(all.some(e=>Number.isNaN(num(e.value))))return'تأكد من الأرقام: لا تُقبل القيم السالبة أو الحروف.';
 const need={crop:['kg'],live:['n'],rikaz:['rk'],fitr:['people','fv']}[tab];
 if(need?need.some(i=>!$(i).value.trim()):!all.some(e=>e.id!=='pg'&&e.id!=='ps'&&e.value.trim()))return'أدخل القيم المطلوبة أولًا.'}
"مصر:EGP,السعودية:SAR,الإمارات:AED,الكويت:KWD,قطر:QAR,البحرين:BHD,عُمان:OMR,الأردن:JOD,العراق:IQD,سوريا:SYP,لبنان:LBP,فلسطين:ILS,اليمن:YER,ليبيا:LYD,تونس:TND,الجزائر:DZD,المغرب:MAD,موريتانيا:MRU,السودان:SDG,الصومال:SOS,جيبوتي:DJF,جزر القمر:KMF,أخرى:USD".split(',').forEach(x=>{const[n,c]=x.split(':');$('cur').add(new Option(n+' ('+c+')',c))});
let tab='mal';
const money=x=>new Intl.NumberFormat('ar-EG',{style:'currency',currency:$('cur').value}).format(x);
function show(t){tab=t;document.querySelectorAll('[data-p]').forEach(e=>e.hidden=e.dataset.p!==t);document.querySelectorAll('[data-t]').forEach(e=>e.setAttribute('aria-pressed',e.dataset.t===t));$('out').textContent=''}
document.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>show(b.dataset.t));
function livestock(type,n){
 if(!Number.isInteger(n))return'أدخل عددًا صحيحًا.';
 if(type==='sheep'){const k=n<40?0:n<=120?1:n<=200?2:n<400?3:Math.floor(n/100);return k?'عدد الشياه الواجبة: '+k:'لم يبلغ النصاب (40).'}
 if(type==='camel'){if(n<5)return'لم يبلغ النصاب (5).';if(n<25)return'عدد الشياه الواجبة: '+Math.floor(n/5);
  if(n<=120)return[[35,'بنت مخاض (سنة)'],[45,'بنت لبون (سنتان)'],[60,'حِقّة (3 سنوات)'],[75,'جَذَعة (4 سنوات)'],[90,'بنتا لبون'],[120,'حِقّتان']].find(r=>n<=r[0])[1];}
 else if(n<30)return'لم يبلغ النصاب (30).';
 const[a,b,A,B]=type==='cow'?[30,40,'تبيع','مُسنّة']:[40,50,'بنت لبون','حقة'];
 let best=[0,0,0];for(let i=0;i*a<=n;i++){const j=Math.floor((n-i*a)/b),c=i*a+j*b;if(c>best[0])best=[c,i,j]}
 const alt=type==='camel'&&n>=200&&n<210?' أو بنت لبون × 5':'';
 return alt?'حقة × 4'+alt:[best[1]&&A+' × '+best[1],best[2]&&B+' × '+best[2]].filter(Boolean).join(' و ')}
function calc(){
 if(tab==='live')return livestock($('animal').value,v('n'));
 if(tab==='rikaz')return'الواجب (الخمس): '+money(v('rk')*.2);
 if(tab==='fitr')return'إجمالي زكاة الفطر: '+money(v('people')*v('fv'));
 if(tab==='crop'){if(v('kg')<653)return'لم يبلغ النصاب (653 كجم).';const r=+$('irr').value;return`الواجب: ${(v('kg')*r).toFixed(1)} كجم`+(v('pk')?'، وقيمتها '+money(v('kg')*r*v('pk')):'')}
 const gold=v('g24')+v('g22')*22/24+v('g21')*21/24+v('g18')*18/24, basis=$('basis').value;
 const nis=basis==='gold'?85*v('pg'):595*v('ps');
 if(!nis||(gold&&!v('pg'))||(v('silver')&&!v('ps')))return'أدخل سعر الجرام اليوم للمعدن المطلوب.';
 const net=v('cash')+gold*v('pg')+v('silver')*v('ps')+v('trade')+v('shares')+v('invest')+v('rent')+v('recv')-v('debt');
 if(net<nis)return`لا زكاة: الصافي ${money(net)} أقل من النصاب ${money(nis)}`;
 if(!$('hawl').checked)return'بلغ المال النصاب، وتجب الزكاة عند تمام الحول.';
 return`الزكاة الواجبة: ${money(net*$('rate').value)} \nالنقود: ${money(v('cash'))}\nالذهب والفضة: ${money(gold*v('pg')+v('silver')*v('ps'))}\nالتجارة والأسهم والدخل: ${money(v('trade')+v('shares')+v('invest')+v('rent'))}\nديون لك: ${money(v('recv'))}\nديون عليك: −${money(v('debt'))}\nالوعاء: ${money(net)}\nالنصاب: ${money(nis)}`}
$('go').onclick=()=>{$('out').textContent=check()||calc();window.gtag&&gtag('event','zakat_calculate',{zakat_type:tab})};
try{const c=localStorage.getItem('cur');if(c)$('cur').value=c}catch(e){}
$('cur').onchange=()=>{$('out').textContent='';try{localStorage.setItem('cur',$('cur').value)}catch(e){}};
show('mal');
