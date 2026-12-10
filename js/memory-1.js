
(function(){
  var d=document.documentElement;d.classList.add('js');
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches||/[?&]still/.test(location.search);
  function count(el){var to=parseFloat(el.getAttribute('data-to')),dec=(el.getAttribute('data-to').split('.')[1]||'').length,pre=el.getAttribute('data-pre')||'',suf=el.getAttribute('data-suf')||'';
    if(reduce){el.textContent=pre+to.toFixed(dec)+suf;return}
    var t0=null,dur=1400;function f(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur);p=1-Math.pow(1-p,3);el.textContent=pre+(to*p).toFixed(dec)+suf;if(p<1)requestAnimationFrame(f)}requestAnimationFrame(f)}
  function show(el){el.classList.add('in');el.querySelectorAll('[data-to]').forEach(count)}
  var fx=document.querySelectorAll('.fx');
  if(reduce||!('IntersectionObserver' in window)){fx.forEach(show)}
  else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){show(e.target);io.unobserve(e.target)}})},{threshold:.25});fx.forEach(function(e){io.observe(e)})}
  try{var a=['thesolerastudio','gmail.com'].join('@');var b=document.getElementById('mem-mail');if(b)b.href='mailto:'+a+'?subject='+encodeURIComponent('About your memory page')}catch(e){}
})();
