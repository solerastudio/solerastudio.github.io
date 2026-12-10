
(function(){
  var main=document.getElementById('content');if(!main)return;
  var board=document.querySelector('.lampboard');
  function inPage(el){return !board.contains(el);}
  var ok=[].filter.call(main.querySelectorAll('.tag-checked'),inPage);
  var lamps=[].filter.call(main.querySelectorAll('.tag-open'),inPage);
  document.getElementById('lb-ok').textContent=ok.length;
  document.getElementById('lb-lamp').textContent=lamps.length;
  document.getElementById('lb-gaps').textContent=lamps.length+' of '+(ok.length+lamps.length);
  var list=document.getElementById('lb-list');
  lamps.forEach(function(b){
    var line=b.parentNode, card=b.closest('.card,.shelf-text,section')||line;
    var h=card.querySelector('h3,h2');
    var t=line.textContent.replace(/^\s*LAMP ON\s*/,'').trim();
    var li=document.createElement('li'), a=document.createElement('a');
    a.href='#';a.innerHTML='';
    var k=document.createElement('b');k.textContent=h?h.textContent.replace(/\.$/,''):'On this page';
    a.appendChild(k);a.appendChild(document.createTextNode(t));
    a.addEventListener('click',function(e){e.preventDefault();line.scrollIntoView({behavior:'smooth',block:'center'});});
    li.appendChild(a);list.appendChild(li);
  });
})();
