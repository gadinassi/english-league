/* haptic.js: a short vibration on phones for right / wrong answers, goals and button taps on the bottom bar. Silent where unsupported. Off with localStorage.noHaptic='1'. */
(function(){
  const v=p=>{try{if(!localStorage.noHaptic&&navigator.vibrate)navigator.vibrate(p)}catch(e){}};
  const an=window.answer;
  if(typeof an==='function')window.answer=function(correct){const r=an.apply(this,arguments);v(correct?18:[35,50,35]);return r};
  const sb=window.showBanner;
  if(typeof sb==='function')window.showBanner=function(t,sad,cls){if(cls==='goal')v([30,40,30,40,80]);return sb.apply(this,arguments)};
  document.addEventListener('click',e=>{if(e.target.closest('.tab'))v(8)},true);
})();
