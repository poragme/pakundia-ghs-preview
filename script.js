
var burger=document.getElementById('burger'),drawer=document.getElementById('drawer');
if(burger&&drawer){
  burger.addEventListener('click',function(){drawer.classList.add('open');burger.setAttribute('aria-expanded','true');});
  drawer.querySelector('.scrim').addEventListener('click',closeDrawer);
  drawer.querySelector('.dclose').addEventListener('click',closeDrawer);
  function closeDrawer(){drawer.classList.remove('open');burger.setAttribute('aria-expanded','false');}
}
/* slider */
var slides=document.querySelectorAll('.hero .slide'),dotsBox=document.getElementById('dots'),cur=0,timer=null;
if(slides.length){
  slides.forEach(function(_,i){var b=document.createElement('button');b.setAttribute('aria-label','ছবি '+(i+1));b.addEventListener('click',function(){show(i);restart();});dotsBox.appendChild(b);});
  var dots=dotsBox.querySelectorAll('button');
  function show(i){cur=(i+slides.length)%slides.length;slides.forEach(function(s,j){s.classList.toggle('on',j===cur);});dots.forEach(function(d,j){d.classList.toggle('on',j===cur);});}
  function restart(){clearInterval(timer);timer=setInterval(function(){show(cur+1);},5000);}
  document.getElementById('heroPrev').addEventListener('click',function(){show(cur-1);restart();});
  document.getElementById('heroNext').addEventListener('click',function(){show(cur+1);restart();});
  var hero=document.querySelector('.hero'),tx=null;
  hero.addEventListener('touchstart',function(e){tx=e.touches[0].clientX;clearInterval(timer);},{passive:true});
  hero.addEventListener('touchend',function(e){if(tx===null)return;var dx=e.changedTouches[0].clientX-tx;if(Math.abs(dx)>40)show(cur+(dx<0?1:-1));tx=null;restart();},{passive:true});
  show(0);restart();
}
/* lightbox */
var galBtns=Array.prototype.slice.call(document.querySelectorAll('[data-lb]')),lb=document.getElementById('lb');
if(lb&&galBtns.length){
  var lbImg=document.getElementById('lbImg'),lbCount=document.getElementById('lbCount'),li=0;
  function openLb(i){li=(i+galBtns.length)%galBtns.length;lbImg.src=galBtns[li].getAttribute('data-lb');lbCount.textContent=(li+1)+' / '+galBtns.length;lb.classList.add('open');}
  galBtns.forEach(function(b,i){b.addEventListener('click',function(){openLb(i);});});
  document.getElementById('lbClose').addEventListener('click',function(){lb.classList.remove('open');});
  document.getElementById('lbPrev').addEventListener('click',function(){openLb(li-1);});
  document.getElementById('lbNext').addEventListener('click',function(){openLb(li+1);});
  lb.addEventListener('click',function(e){if(e.target===lb)lb.classList.remove('open');});
  document.addEventListener('keydown',function(e){if(!lb.classList.contains('open'))return;if(e.key==='Escape')lb.classList.remove('open');if(e.key==='ArrowLeft')openLb(li-1);if(e.key==='ArrowRight')openLb(li+1);});
}
/* teacher search */
var tSearch=document.getElementById('teacherSearch');
if(tSearch){
  tSearch.addEventListener('input',function(){
    var q=tSearch.value.trim().toLowerCase(),shown=0;
    document.querySelectorAll('.tcard').forEach(function(c){
      var hit=c.getAttribute('data-name').toLowerCase().indexOf(q)>-1;
      c.style.display=hit?'':'none';if(hit)shown++;
    });
    document.getElementById('teacherEmpty').style.display=shown?'none':'block';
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
