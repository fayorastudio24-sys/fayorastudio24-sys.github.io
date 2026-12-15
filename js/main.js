(function(){
  var root=document.documentElement;
  var imgs=document.querySelectorAll('img[data-alt-en]');
  imgs.forEach(function(i){i.dataset.altId=i.alt;});
  var labels=document.querySelectorAll('[data-aria-en]');
  labels.forEach(function(e){e.dataset.ariaId=e.getAttribute('aria-label');});
  function setLang(l){
    root.dataset.lang=l;root.lang=l;
    document.querySelectorAll('[data-set]').forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.set===l));});
    imgs.forEach(function(i){i.alt=l==='en'?i.dataset.altEn:i.dataset.altId;});
    labels.forEach(function(e){e.setAttribute('aria-label',l==='en'?e.dataset.ariaEn:e.dataset.ariaId);});
  }
  var saved;try{saved=localStorage.getItem('fayora-lang');}catch(e){}
  setLang(saved||((navigator.language||'').toLowerCase().indexOf('id')===0?'id':'en'));
  document.querySelectorAll('[data-set]').forEach(function(b){b.addEventListener('click',function(){
    setLang(b.dataset.set);try{localStorage.setItem('fayora-lang',b.dataset.set);}catch(e){}
  });});

  var items=[].slice.call(document.querySelectorAll('.book,.art')),dlg=document.getElementById('viewer'),big=document.getElementById('big'),cur=0;
  function show(n){cur=(n+items.length)%items.length;var i=items[cur].querySelector('img');big.src=i.src;big.alt=i.alt;}
  items.forEach(function(b,n){b.addEventListener('click',function(){show(n);dlg.showModal();});});
  document.getElementById('prev').onclick=function(){show(cur-1);};
  document.getElementById('next').onclick=function(){show(cur+1);};
  document.getElementById('close').onclick=function(){dlg.close();};
  dlg.addEventListener('click',function(e){if(e.target===dlg)dlg.close();});
  dlg.addEventListener('keydown',function(e){if(e.key==='ArrowLeft')show(cur-1);if(e.key==='ArrowRight')show(cur+1);});
})();

(function(){
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var tp=[].slice.call(document.querySelectorAll('.swoosh textPath'));
  var t0=null;
  function step(t){
    if(t0===null)t0=t;
    tp.forEach(function(p,i){var one=p.getComputedTextLength()/3;if(!one)return;var d=((t-t0)*0.04)%one;p.setAttribute('startOffset',i%2?-d:d-one);});
    requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
})();
