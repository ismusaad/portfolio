const L=(ar,en)=>({ar,en});
const webProjects=[
 {id:'sak',name:'SAK Contracting',type:L('موقع مؤسسي · المقاولات','Corporate website · Construction'),desc:L('التحديث الأخير للموقع المؤسسي لشركة صروح الخير: واجهة رئيسية، معرض المشاريع، تصفية حسب القطاع وصفحات تفاصيل المشاريع.','Latest corporate website update with a homepage, featured projects, project directory, category filters and project detail pages.'),imgs:['assets-sites-sak-new-home.webp','assets-sites-sak-new-featured.webp','assets-sites-sak-new-projects.webp','assets-sites-sak-new-detail.webp'],captions:[L('الصفحة الرئيسية','Homepage'),L('أبرز المشاريع','Featured projects'),L('دليل المشاريع','Project directory'),L('صفحة تفاصيل المشروع','Project detail')]},
 {id:'b2b',name:'E-Commerce Website B2B',type:L('متجر إلكتروني · B2B','E-commerce · B2B'),desc:L('تصميم تجربة متجر إلكتروني موجه للأعمال، يتضمن الواجهات ونظام الخطوط والألوان.','Business-to-business storefront UI/UX, including interface design, typography and color system.'),imgs:Array.from({length:8},(_,i)=>'assets-sites-b2b-'+String(i+1).padStart(2,'0')+'.webp'),source:'https://www.behance.net/gallery/233226727/E-Commerce-Website-B2B-Design'},
 {id:'skarbina',name:'Skarbina',type:L('متجر إلكتروني · UI/UX','E-commerce · UI/UX'),desc:L('تصميم واجهات وتجربة مستخدم لمتجر إلكتروني.','E-commerce interface and user experience design.'),imgs:[],source:'https://www.behance.net/gallery/210700445/Skarbina-E-commerce-UIUX-Design'},
 {id:'nich',name:'Nich Dental Solutions',type:L('متجر إلكتروني · حلول طب الأسنان','E-commerce · Dental solutions'),desc:L('مشروع موقع للتجارة الإلكترونية في مجال مستلزمات وحلول طب الأسنان.','Global e-commerce website project for dental solutions.'),imgs:[],source:'https://www.behance.net/gallery/218791329/Nich-Dental-Solutions-Global-E-commerce-Website'},
 {id:'sara',name:'Sara Elegant Abaya',type:L('متجر إلكتروني · الأزياء','E-commerce · Fashion'),desc:L('تصميم تجربة التسوق الإلكتروني للعبايات، مع صفحات العروض وتسجيل الدخول.','Online abaya shopping experience, including special offers and account interfaces.'),imgs:['assets-sites-sara-01.jpg','assets-sites-sara-02.jpg','assets-sites-sara-03.jpg'],source:'https://www.behance.net/gallery/228497915/Sara-Elegant-Abaya-E-commerce-Website-UIUX-Design'},
 {id:'emcan',name:'Emcan',type:L('تصميم موقع إلكتروني','Website design'),desc:L('مشروع تصميم واجهة الموقع الإلكتروني.','Website interface design project.'),imgs:[],source:'https://www.behance.net/gallery/190237441/Emcan-website'},
 {id:'jalset',name:'Jalset Dala | جلسة دلع',type:L('موقع خدمات · العناية والاسترخاء','Service website · Wellness'),desc:L('واجهة عربية لخدمات العناية والاسترخاء، تشمل الرئيسية والخدمات وسياسات الحجز.','Arabic wellness services website, including the homepage, service catalogue and booking policies.'),imgs:['assets-sites-jalset-1.webp','assets-sites-jalset-2.webp','assets-sites-jalset-3.webp'],captions:[L('الرئيسية','Homepage'),L('الخدمات والأسعار','Services & pricing'),L('سياسات الحجز','Booking policies')]}
];
const $=s=>document.querySelector(s);
let lang='ar',active=null,lastFocus=null;
try{lang=sessionStorage.getItem('portfolioLang')==='en'?'en':'ar'}catch{}
const t=o=>o[lang];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const view=()=>lang==='ar'?'عرض التصاميم':'View designs';
const external=()=>lang==='ar'?'عرض المشروع على Behance ↗':'View on Behance ↗';
const dialog=$('#web-dialog');
function render(){
 document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';document.title=lang==='ar'?'المواقع الإلكترونية | Islam Mussad':'Website projects | Islam Mussad';$('#lang').textContent=lang==='ar'?'EN':'عربي';
 document.querySelectorAll('[data-ar][data-en]').forEach(el=>el.textContent=el.dataset[lang]);
 const s=webProjects[0];
 $('#featured').innerHTML='<article class="featured"><button class="featured-cover" data-open="sak" aria-label="'+esc(view())+'"><img src="'+s.imgs[0]+'" alt="SAK Contracting homepage"></button><div class="featured-copy"><p class="eyebrow">'+(lang==='ar'?'آخر تحديث · '+t(s.type):'Latest update · '+t(s.type))+'</p><h2 dir="ltr">'+esc(s.name)+'</h2><p>'+esc(t(s.desc))+'</p><button class="primary" data-open="sak">'+view()+'</button></div></article>';
 $('#web-projects').innerHTML=webProjects.slice(1).map(p=>{
 const has=p.imgs.length>0;
 const cover=has?'<button class="web-cover" data-open="'+p.id+'" aria-label="'+esc(view())+'"><img src="'+p.imgs[0]+'" alt="'+esc(p.name)+'" loading="lazy"></button>':'<a class="web-cover no-image" href="'+p.source+'" target="_blank" rel="noopener noreferrer"><b dir="ltr">'+esc(p.name)+'</b><span>'+external()+'</span></a>';
 return '<article class="web-card">'+cover+'<div class="web-copy"><p class="eyebrow">'+esc(t(p.type))+'</p><h3 dir="ltr">'+esc(p.name)+'</h3><p>'+esc(t(p.desc))+'</p>'+(has?'<button class="text-btn" data-open="'+p.id+'">'+view()+' →</button>':'<a class="text-btn" href="'+p.source+'" target="_blank" rel="noopener noreferrer">'+external()+'</a>')+'</div></article>'
 }).join('');
 if(active)renderModal();
}
function renderModal(){
 $('#web-title').textContent=active.name;$('#web-type').textContent=t(active.type);$('#web-description').textContent=t(active.desc);
 $('#web-views').innerHTML=active.imgs.map((src,i)=>'<figure>'+(active.captions?.[i]?'<figcaption>'+esc(t(active.captions[i]))+'</figcaption>':'')+'<img src="'+src+'" loading="'+(i===0?'eager':'lazy')+'" alt="'+esc(active.name+' — '+(i+1))+'"></figure>').join('');
 $('#web-source').innerHTML=active.source?'<a class="outline" href="'+active.source+'" target="_blank" rel="noopener noreferrer">'+external()+'</a>':'';
}
document.addEventListener('click',e=>{const trigger=e.target.closest('[data-open]');if(!trigger)return;active=webProjects.find(p=>p.id===trigger.dataset.open);if(!active)return;lastFocus=trigger;renderModal();dialog.showModal();dialog.scrollTop=0;$('#web-close').focus()});
$('#web-close').onclick=()=>dialog.close();
dialog.addEventListener('close',()=>{active=null;$('#web-views').replaceChildren();$('#web-source').replaceChildren();if(lastFocus?.isConnected)lastFocus.focus()});
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
$('#lang').onclick=()=>{lang=lang==='ar'?'en':'ar';try{sessionStorage.setItem('portfolioLang',lang)}catch{}render()};
$('#menu').onclick=()=>{const open=$('#nav').classList.toggle('open');$('#menu').setAttribute('aria-expanded',open)};
render();
