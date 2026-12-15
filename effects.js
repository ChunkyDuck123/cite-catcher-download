// Exploded view: as you scroll through the "How it works" section, the drawn window splits into
// its four labeled parts, holds, then reassembles. No tracking. Skipped when motion is reduced.
(function(){
  var box=document.getElementById('xv');if(!box)return;
  var stage=box.querySelector('.xv-stage');
  var mq=window.matchMedia('(prefers-reduced-motion: reduce)');
  var ticking=false;
  function ease(x){return x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2}
  function amount(t){ // 0 assembled, 1 apart
    if(t<.12)return 0;
    if(t<.36)return ease((t-.12)/.24);
    if(t<=.68)return 1;
    if(t<.9)return ease(1-(t-.68)/.22);
    return 0;
  }
  function update(){
    ticking=false;
    var r=box.getBoundingClientRect(),run=box.offsetHeight-stage.offsetHeight;
    var t=run>0?Math.min(1,Math.max(0,-r.top/run)):0, e=amount(t);
    stage.style.setProperty('--e',e.toFixed(3));
    box.classList.toggle('settled',e===1);
  }
  function onScroll(){if(!ticking){ticking=true;requestAnimationFrame(update)}}
  function setMode(){
    if(mq.matches){
      box.classList.remove('live','settled');stage.style.removeProperty('--e');
      window.removeEventListener('scroll',onScroll);window.removeEventListener('resize',onScroll);
    }else{
      box.classList.add('live');update();
      window.addEventListener('scroll',onScroll,{passive:true});window.addEventListener('resize',onScroll);
    }
  }
  if(mq.addEventListener)mq.addEventListener('change',setMode);else if(mq.addListener)mq.addListener(setMode);
  setMode();
})();

// Image accordion: on screens 700px and wider, the feature card you point at or tab to opens wider.
// Card text fades out while the cards move and comes back once they've settled.
(function(){
  var row=document.getElementById('acc');if(!row)return;
  var cards=[].slice.call(row.querySelectorAll('.shot'));
  var wide=window.matchMedia('(min-width: 700px)'),still=window.matchMedia('(prefers-reduced-motion: reduce)');
  var timer;
  function settle(){clearTimeout(timer);row.classList.remove('moving')}
  function open(c){
    if(!row.classList.contains('acc')||c.classList.contains('open'))return;
    cards.forEach(function(x){x.classList.toggle('open',x===c)});
    row.classList.add('moving');clearTimeout(timer);timer=setTimeout(settle,450);
  }
  cards.forEach(function(c){
    c.addEventListener('mouseenter',function(){open(c)});
    c.addEventListener('focus',function(){open(c)});
    c.addEventListener('transitionend',function(e){if(e.target===c&&e.propertyName==='flex-grow'&&c.classList.contains('open'))settle()});
  });
  function setMode(){
    var on=wide.matches&&!still.matches;
    row.classList.toggle('acc',on);settle();
    cards.forEach(function(c,i){
      c.classList.toggle('open',on&&i===0);
      if(on){c.tabIndex=0;c.setAttribute('role','group');c.setAttribute('aria-label',c.querySelector('h3').textContent)}else{c.removeAttribute('tabindex');c.removeAttribute('role');c.removeAttribute('aria-label')}
    });
  }
  [wide,still].forEach(function(m){if(m.addEventListener)m.addEventListener('change',setMode);else if(m.addListener)m.addListener(setMode)});
  setMode();
})();
