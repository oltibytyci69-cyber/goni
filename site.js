'use strict';
const $ = selector => document.querySelector(selector);
const all = selector => Array.from(document.querySelectorAll(selector));
const icon = name => '<svg class="ic" aria-hidden="true"><use href="#'+name+'"/></svg>';
let english=false;
const t = (sq,en) => english ? en : sq;
const photoURL = key => 'images/'+key+'.webp';
const hallName = n => t('Salla ','Hall ')+n;
const guestText = n => [null,'300','150','80–100'][n]+t(' mysafirë',' guests');
const halls = [
  {no:1, max:300, cover:'1-0', photos:['1-6','1-7','1-0','1-2','1-4'],
   description:['Shkallët me lule të bardha ju çojnë drejt sallës sonë më të madhe. Tavolinat vendosen anash, me pistën e vallëzimit në mes dhe tryezën e çiftit në krye.','A staircase lined with white flowers leads into our largest hall. Guest tables flank the dance floor, with the couple’s table at the far end.']},
  {no:2, max:150, cover:'2-3', photos:['2-3','2-7','2-5','2-8','2-1','2-4'],
   description:['Karriget e zeza me korniza të arta rrethojnë tavolinat e rrumbullakëta. Muri me motive mermeri shërben si sfond për tryezën e çiftit apo për fotografitë e festës.','Black chairs with gold frames surround round tables. A marble-patterned wall sets the scene for a sweetheart table or a family photo backdrop.']},
  {no:3, max:100, cover:'3-6', photos:['3-6','3-3','3-8','3-10'],
   description:['Në sallën tonë më intime, drita e ngrohtë bie mbi një tryezë të gjatë. Zgjidhni një hark me lule për fejesën ose një dekor të veçantë për ditëlindje.','Warm light falls across a long table in our most intimate room. Picture a flower arch for your engagement or a birthday backdrop at the head of the table.']}
];
const captions={
  '1-0':['Lulet dhe pasqyrat','Flowers and mirrors'],
  '1-2':['Shkallët e hyrjes','The entrance staircase'],
  '1-4':['Ndriçimi i mbrëmjes','Evening light'],
  '1-6':['Pamje e sallës dhe pistës së vallëzimit','Views of the ballroom and dance floor'],
  '1-7':['Tavolinat përreth pistës','Tables around the dance floor'],
  '2-1':['Dekor për festë familjare','Family party decorations'],
  '2-3':['Tryeza e çiftit','The sweetheart table'],
  '2-4':['Harku i festës','A celebration arch'],
  '2-5':['Dritat e kristalta','Crystal lights'],
  '2-7':['Salla dhe tryeza e çiftit','The hall and sweetheart table'],
  '2-8':['Dekor me tullumbace','Balloon arrangement'],
  '3-3':['Harku me lule','A floral arch'],
  '3-6':['Tryezë e gjatë nën drita','A long table under pendant lights'],
  '3-8':['Dekori i tryezës','Place settings'],
  '3-10':['Sofra e festës','The celebration table']
};
const album=['3-3','1-2','2-5','2-3','3-10','1-0','1-4','2-8','3-6','2-7','3-8','1-6','2-4','1-7','2-1'];
const caption = key => hallName(key[0])+' · '+t(...captions[key]);
const menu=[
  [2,'Pulë në tavë','Oven-baked chicken','Me perime, salcë ose qervish · 1 100 g','With vegetables, sauce or qervish gravy · 1,100 g',20],
  [4,'Mish viçi në skarë','Grilled veal','Me muskuj në tavë, salcë dhe perime · 600 g','With braised veal shank, sauce and vegetables · 600 g',25],
  [4,'Merluc në tavë','Oven-baked hake','Me perime · 800 g','With vegetables · 800 g',35],
  [4,'Mish viçi në skarë, pjatë e madhe','Grilled veal, large platter','Me muskuj, salcë dhe perime · 1 200 g','With veal shank, sauce and vegetables · 1,200 g',50],
  [5,'Sofër Goni','Goni platter','Kombinim mishi për pesë persona','A selection of meats for five',60],
  [6,'Qofte të shtëpisë','House meatballs','Në tavë për gjashtë persona · 1 200 g','Oven-baked for six · 1,200 g',45]
];
let group=4;
function showDishes(){
  all('[data-group]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.group===group));
  $('#dishes').innerHTML=menu.filter(([size])=>Math.min(5,size)===group)
   .map(([size,sq,en,a,b,price])=>'<li><div><h3>'+t(sq,en)+'</h3><p>'+t(a,b)+'</p></div><b>'+price+' €</b></li>').join('');
}
all('[data-group]').forEach(b=>b.onclick=()=>{group=+b.dataset.group;showDishes()});

const viewer=$('#viewer'), reservation=$('#reservation');
let currentPhotos=[],frame=0;
function showHalls(){
  $('#rooms').innerHTML=halls.map(h=>
    '<button class="room-card" aria-haspopup="dialog" data-hall="'+h.no+'"><img loading="lazy" src="'+photoURL(h.cover)+'" alt=""><span class="room-info"><strong>'+hallName(h.no)+'</strong><span>'+icon('people')+guestText(h.no)+'</span></span><span class="circle">'+icon('plus')+'</span></button>'
  ).join('');
  all('.room-card').forEach(b=>b.onclick=()=>openViewer(halls[+b.dataset.hall-1].photos,0));
  $('#mosaic').innerHTML=album.slice(0,5).map(key=>
    '<button aria-haspopup="dialog"><img src="'+photoURL(key)+'" loading="lazy" alt="'+caption(key)+'"><span class="circle">'+icon('plus')+'</span></button>'
  ).join('');
  all('#mosaic button').forEach((b,i)=>b.onclick=()=>openViewer(album,i));
}
function openViewer(photos,i){
  currentPhotos=photos;
  $('#previews').innerHTML=photos.map(key=>'<button aria-label="'+caption(key)+'"><img src="'+photoURL(key)+'" alt=""></button>').join('');
  all('#previews button').forEach((b,i)=>b.onclick=()=>display(i));
  viewer.showModal();
  display(i);
}
function display(i){
  frame=(i+currentPhotos.length)%currentPhotos.length;
  const key=currentPhotos[frame], h=halls[+key[0]-1];
  $('#full').src=photoURL(key);
  $('#full').alt=caption(key);
  $('#vtitle').textContent=hallName(h.no);
  $('#vcap').textContent=guestText(h.no);
  $('#vdesc').textContent=t(...h.description);
  $('#vcount').textContent=(frame+1)+' / '+currentPhotos.length;
  all('#previews button').forEach((b,i)=>b.setAttribute('aria-pressed',i===frame));
  const thumbs=$('#previews'), current=thumbs.children[frame];
  thumbs.scrollLeft=current.offsetLeft-(thumbs.clientWidth-current.offsetWidth)/2;
}
$('#show-all').onclick=()=>openViewer(album,0);
$('#viewer .next').onclick=()=>display(frame+1);
$('#viewer .prev').onclick=()=>display(frame-1);
viewer.onkeydown=e=>{
  if (e.key==='ArrowRight'||e.key==='ArrowLeft') {e.preventDefault();display(frame+(e.key==='ArrowRight'?1:-1))}
};
all('dialog').forEach(d=>{
  d.querySelector('.dismiss').onclick=()=>d.close();
  d.addEventListener('click',e=>{
    const r=d.getBoundingClientRect();
    if(e.target===d && (e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))d.close();
  });
});
function swipe(el,callback){
  let start;
  el.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true});
  el.addEventListener('touchend',e=>{
    if (!start) return;
    const end=e.changedTouches[0], dx=end.clientX-start.clientX;
    if(Math.abs(dx)>55 && Math.abs(dx)>1.4*Math.abs(end.clientY-start.clientY))callback(dx<0?1:-1);
    start=null;
  },{passive:true});
}
swipe($('.viewer-photo'),delta=>display(frame+delta));
const slides=all('.backdrop img');
let heroIndex=0;
function cycle(step){
  heroIndex=(heroIndex+step+slides.length)%slides.length;
  slides.forEach((img,i)=>img.classList.toggle('show',i===heroIndex));
  $('#current').textContent='0'+(heroIndex+1);
  $('.track i').style.transform='translateX('+heroIndex*100+'%)';
}
$('.hero .next').onclick=()=>cycle(1);
$('.hero .prev').onclick=()=>cycle(-1);
swipe($('.hero'),cycle);

const header=$('header'), toggle=$('#toggle');
function toggleNav(open) {
  header.classList.toggle('expanded',open);
  toggle.setAttribute('aria-expanded',open);
}
toggle.onclick=()=>toggleNav(!header.classList.contains('expanded'));
document.addEventListener('click',e=>{if(!toggle.contains(e.target))toggleNav(false)});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && header.classList.contains('expanded')){toggleNav(false);toggle.focus()}
});
const navLinks=all('#main-nav a');
function onScroll(){
  header.classList.toggle('scrolled',window.scrollY>35);
  const i=navLinks.findLastIndex(a=>$(a.hash).getBoundingClientRect().top<innerHeight*.39);
  const active=scrollY+innerHeight>=document.documentElement.scrollHeight-3 ? 4 : i;
  navLinks.forEach((a,k)=>{
    if(k===active) a.setAttribute('aria-current','location');
    else a.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll',onScroll,{passive:true});
window.addEventListener('resize',onScroll);
window.matchMedia('(min-width: 981px)').addEventListener('change',()=>toggleNav(false));

const occasion=$('#occasion'), choice=$('#room'), party=$('#guests'), day=$('#date'), time=$('#time');
const sizes={event:'',table:''};
let activeKind='event';
function refreshForm(){
  const table=occasion.value==='table';
  const kind=table?'table':'event';
  if (kind!==activeKind){
    sizes[activeKind]=party.value;
    party.value=sizes[kind];
    activeKind=kind;
  }
  $('#which-room').hidden=table;
  $('#which-time').hidden=!table;
  time.required=table;
  const n=Number(party.value), requested=halls[+choice.value-1], hint=$('#hint');
  hint.textContent='';
  if(!table && n>0 && (!requested||n>requested.max)){
    const fit=halls.slice().reverse().find(h=>n<=h.max);
    hint.textContent=fit?t('Për këtë numër të ftuarish sugjerojmë Sallën '+fit.no+'.','For this guest count we suggest Hall '+fit.no+'.'):t('Salla më e madhe pret 300 të ftuar. Për grupe më të mëdha, na kontaktoni për mundësitë.','Our largest hall seats 300. Ask our team about options for a larger party.');
  }
}
function openRequest(mode){
  const dateParts=new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Belgrade',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());
  const parts=Object.fromEntries(dateParts.map(d=>[d.type,d.value]));
  day.min=parts.year+'-'+parts.month+'-'+parts.day;
  if(mode==='table') {
    occasion.value='table';
    if(activeKind==='table') party.value=group;
    else sizes.table=String(group);
  } else if(mode) {
    choice.value=mode;
    if(occasion.value==='table')occasion.value='wedding';
  }
  refreshForm();
  reservation.showModal();
}
all('[data-book]').forEach(b=>b.onclick=()=>openRequest(b.dataset.book));
$('#room-request').onclick=()=>{viewer.close();openRequest(currentPhotos[frame][0])};
[occasion,choice,party].forEach(el=>el.addEventListener('input',refreshForm));
$('#request').onsubmit=e=>{
  e.preventDefault();
  const name=$('#guest-name').value.trim();
  const table=occasion.value==='table';
  const date=new Date(day.value+'T12:00:00').toLocaleDateString(english?'en-GB':'sq-AL',{dateStyle:'long'});
  const note=[
    t('Përshëndetje Goni Palace! Jam ','Hello Goni Palace! My name is ')+name+'.',
    t('A ka mundësi të rezervoj për këtë datë?','Could you check availability for this date?'),
    occasion.selectedOptions[0].textContent+' · '+date+(table?' · '+time.value:''),
    t('Numri i mysafirëve','Guests')+' — '+party.value,
    table?'':choice.selectedOptions[0].textContent
  ].filter(Boolean).join('\n');
  window.open('https://wa.me/38349101802?text='+encodeURIComponent(note),'_blank','noopener,noreferrer');
};

all('[data-en]').forEach(node=>node.dataset.sq=node.textContent);
function language(lang){
  english=lang==='en';
  document.documentElement.lang=lang;
  document.title=t('Goni Palace — Restorant dhe salla dasmash në Malishevë','Goni Palace — Restaurant and wedding halls in Malishevë');
  $('meta[name="description"]').content=t('Restaurant Goni në Malishevë. Zbuloni tri sallat për dasma dhe evente, menynë e restorantit dhe pyesni për datën tuaj.','Explore three wedding halls, browse the restaurant menu and enquire about your date at Goni Palace in Malishevë, Kosovo.');
  all('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang===lang));
  all('[data-en]').forEach(node=>node.textContent=node.dataset[lang]);
  all('[data-label]').forEach(el=>el.setAttribute('aria-label',t(...el.dataset.label.split('|'))));
  showHalls();showDishes();refreshForm();onScroll();
}
all('[data-lang]').forEach(b=>b.onclick=()=>{
  const lang=b.dataset.lang;
  language(lang);
  try{localStorage.setItem('goni-language',lang)}catch{}
  try{const link=new URL(location.href);link.searchParams.set('lang',lang);history.replaceState(null,'',link)}catch{}
});
let preferred='sq';
try{preferred=localStorage.getItem('goni-language')||preferred}catch{}
language((new URLSearchParams(location.search).get('lang')||preferred)==='en'?'en':'sq');
