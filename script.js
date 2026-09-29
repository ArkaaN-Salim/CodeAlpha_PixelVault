const cards=[...document.querySelectorAll('.card')];
const filters=[...document.querySelectorAll('.filter')];
const count=document.getElementById('visibleCount');
const note=document.getElementById('categoryNote');
const lightbox=document.getElementById('lightbox');
const lbImg=document.getElementById('lightboxImage');
const lbTitle=document.getElementById('lbTitle');
const lbCat=document.getElementById('lbCategory');
const lbLoc=document.getElementById('lbLocation');
const lbIndex=document.getElementById('lbIndex');
let visible=[],current=0,startX=0;

function applyFilter(filter){
  cards.forEach(c=>c.classList.toggle('hidden',filter!=='all'&&c.dataset.category!==filter));
  visible=cards.filter(c=>!c.classList.contains('hidden'));
  count.textContent=String(visible.length).padStart(2,'0');
  note.textContent=filter==='all'?`Showing all ${visible.length} moments`:`Showing ${visible.length} ${filter} moments`;
  filters.forEach(b=>b.classList.toggle('active',b.dataset.filter===filter));
}
filters.forEach(b=>b.addEventListener('click',()=>applyFilter(b.dataset.filter)));

function openBox(card){
  visible=cards.filter(c=>!c.classList.contains('hidden'));
  current=visible.indexOf(card); render();
  lightbox.classList.add('open'); lightbox.setAttribute('aria-hidden','false');
  document.body.style.overflow='hidden';
}
function render(){
  const c=visible[current],img=c.querySelector('img');
  lbImg.classList.remove('is-changing');
  void lbImg.offsetWidth;
  lbImg.classList.add('is-changing');
  lbImg.src=img.src; lbImg.alt=img.alt;
  lbTitle.textContent=c.dataset.title;
  lbCat.textContent=c.dataset.category.charAt(0).toUpperCase()+c.dataset.category.slice(1);
  lbLoc.textContent=c.dataset.location;
  lbIndex.textContent=`${String(current+1).padStart(2,'0')} / ${String(visible.length).padStart(2,'0')}`;
}
function closeBox(){lightbox.classList.remove('open');lightbox.setAttribute('aria-hidden','true');document.body.style.overflow='';}
function next(){current=(current+1)%visible.length;render()}
function prev(){current=(current-1+visible.length)%visible.length;render()}

cards.forEach(c=>{
  const img=c.querySelector('img');
  c.classList.add('image-loading');
  if(img.complete) c.classList.remove('image-loading');
  else img.addEventListener('load',()=>c.classList.remove('image-loading'),{once:true});
  img.addEventListener('error',()=>c.classList.remove('image-loading'),{once:true});
  c.addEventListener('click',()=>openBox(c));
});
document.getElementById('close').onclick=closeBox;
document.getElementById('next').onclick=next;
document.getElementById('prev').onclick=prev;
document.addEventListener('keydown',e=>{if(!lightbox.classList.contains('open'))return;if(e.key==='Escape')closeBox();if(e.key==='ArrowRight')next();if(e.key==='ArrowLeft')prev();});
lightbox.addEventListener('touchstart',e=>{startX=e.changedTouches[0].screenX},{passive:true});
lightbox.addEventListener('touchend',e=>{const dx=e.changedTouches[0].screenX-startX;if(Math.abs(dx)>45)dx<0?next():prev();},{passive:true});
document.addEventListener('mousemove',e=>{const g=document.querySelector('.cursor-glow');if(g){g.style.left=e.clientX+'px';g.style.top=e.clientY+'px';}});
applyFilter('all');
