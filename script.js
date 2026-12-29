'use strict';
var reducedMotion=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function lockScroll(on){document.documentElement.style.overflow=on?'hidden':'';}
/* drawer */
var burger=document.getElementById('burger'),drawer=document.getElementById('drawer');
if(burger&&drawer){
  var dclose=drawer.querySelector('.dclose'),scrim=drawer.querySelector('.scrim');
  function openDrawer(){drawer.classList.add('open');drawer.setAttribute('aria-hidden','false');burger.setAttribute('aria-expanded','true');lockScroll(true);if(dclose)dclose.focus();}
  function closeDrawer(){if(!drawer.classList.contains('open'))return;drawer.classList.remove('open');drawer.setAttribute('aria-hidden','true');burger.setAttribute('aria-expanded','false');lockScroll(false);burger.focus();}
  burger.addEventListener('click',function(){drawer.classList.contains('open')?closeDrawer():openDrawer();});
  if(scrim)scrim.addEventListener('click',closeDrawer);
  if(dclose)dclose.addEventListener('click',closeDrawer);
  drawer.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){drawer.classList.remove('open');drawer.setAttribute('aria-hidden','true');burger.setAttribute('aria-expanded','false');lockScroll(false);});});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')closeDrawer();});
}
/* slider */
var slides=document.querySelectorAll('.hero .slide'),dotsBox=document.getElementById('dots'),cur=0,timer=null;
if(slides.length&&dotsBox){
  slides.forEach(function(_,i){var b=document.createElement('button');b.type='button';b.setAttribute('aria-label','ছবি '+(i+1));b.addEventListener('click',function(){show(i);restart();});dotsBox.appendChild(b);});
  var dots=dotsBox.querySelectorAll('button');
  function show(i){cur=(i+slides.length)%slides.length;slides.forEach(function(s,j){s.classList.toggle('on',j===cur);s.setAttribute('aria-hidden',j===cur?'false':'true');});dots.forEach(function(d,j){d.classList.toggle('on',j===cur);d.setAttribute('aria-current',j===cur?'true':'false');});}
  function restart(){clearInterval(timer);if(!reducedMotion&&slides.length>1)timer=setInterval(function(){show(cur+1);},5000);}
  var prev=document.getElementById('heroPrev'),next=document.getElementById('heroNext');
  if(prev)prev.addEventListener('click',function(){show(cur-1);restart();});
  if(next)next.addEventListener('click',function(){show(cur+1);restart();});
  var hero=document.querySelector('.hero'),tx=null;
  if(hero){
    hero.addEventListener('touchstart',function(e){tx=e.touches[0].clientX;clearInterval(timer);},{passive:true});
    hero.addEventListener('touchend',function(e){if(tx===null)return;var dx=e.changedTouches[0].clientX-tx;if(Math.abs(dx)>40)show(cur+(dx<0?1:-1));tx=null;restart();},{passive:true});
    hero.addEventListener('mouseenter',function(){clearInterval(timer);});
    hero.addEventListener('mouseleave',restart);
    hero.addEventListener('focusin',function(){clearInterval(timer);});
    hero.addEventListener('focusout',restart);
  }
  document.addEventListener('visibilitychange',function(){document.hidden?clearInterval(timer):restart();});
  show(0);restart();
}
/* lightbox */
var galBtns=Array.prototype.slice.call(document.querySelectorAll('[data-lb]')),lb=document.getElementById('lb');
if(lb&&galBtns.length){
  var lbImg=document.getElementById('lbImg'),lbCount=document.getElementById('lbCount'),li=0,lastFocus=null;
  function openLb(i){li=(i+galBtns.length)%galBtns.length;var img=galBtns[li].querySelector('img');lbImg.src=galBtns[li].getAttribute('data-lb');lbImg.alt=img?img.alt:'বিদ্যালয়ের ছবি';lbCount.textContent=(li+1)+' / '+galBtns.length;lb.classList.add('open');lb.setAttribute('aria-hidden','false');lockScroll(true);var c=document.getElementById('lbClose');if(c)c.focus();}
  function closeLb(){lb.classList.remove('open');lb.setAttribute('aria-hidden','true');lockScroll(false);if(lastFocus)lastFocus.focus();}
  galBtns.forEach(function(b,i){b.addEventListener('click',function(){lastFocus=b;openLb(i);});});
  document.getElementById('lbClose').addEventListener('click',closeLb);
  document.getElementById('lbPrev').addEventListener('click',function(){openLb(li-1);});
  document.getElementById('lbNext').addEventListener('click',function(){openLb(li+1);});
  lb.addEventListener('click',function(e){if(e.target===lb)closeLb();});
  var lbTx=null;
  lb.addEventListener('touchstart',function(e){lbTx=e.touches[0].clientX;},{passive:true});
  lb.addEventListener('touchend',function(e){if(lbTx===null)return;var dx=e.changedTouches[0].clientX-lbTx;if(Math.abs(dx)>40)openLb(li+(dx<0?1:-1));lbTx=null;},{passive:true});
  document.addEventListener('keydown',function(e){if(!lb.classList.contains('open'))return;if(e.key==='Escape')closeLb();if(e.key==='ArrowLeft')openLb(li-1);if(e.key==='ArrowRight')openLb(li+1);});
}
/* teacher search */
var tSearch=document.getElementById('teacherSearch');
if(tSearch){
  tSearch.addEventListener('input',function(){
    var q=tSearch.value.trim().toLowerCase(),shown=0;
    document.querySelectorAll('.tcard').forEach(function(c){
      var name=(c.getAttribute('data-name')||c.textContent||'').toLowerCase();
      var hit=name.indexOf(q)>-1;
      c.style.display=hit?'':'none';if(hit)shown++;
    });
    var empty=document.getElementById('teacherEmpty');
    if(empty)empty.style.display=shown?'none':'block';
  });
}
/* demo forms */
document.querySelectorAll('form[data-demo]').forEach(function(f){
  f.addEventListener('submit',function(e){
    e.preventDefault();
    var n=f.querySelector('.form-note');
    if(n){n.textContent=f.getAttribute('data-demo');n.style.color='#8b1e2d';n.style.fontWeight='600';}
  });
});
