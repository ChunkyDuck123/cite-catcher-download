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
