/* sound.js: "no sound" option. localStorage.el_nosound='1' (set from the login screen or the learning home) mutes speech and sound effects,
   and removes every question that needs a speaker (listening questions, listening mode). The choice follows the account (p.noSound). */
(function(){
  const set=on=>{try{localStorage.setItem('el_nosound',on?'1':'0')}catch(e){}
    if(on){try{speechSynthesis.cancel()}catch(e){}}
    const p=typeof cur==='function'&&cur();if(p){p.noSound=on?1:0;try{save(p)}catch(e){}}};
  document.addEventListener('change',e=>{if(e.target&&e.target.id==='l-nosound')set(e.target.checked)});
  document.addEventListener('click',e=>{const b=e.target.closest('[data-act="noSoundTog"]');if(!b)return;set(!noSound());render()});
  // after sign-in: bring the stored choice into the profile, or from the profile onto a new device
  let last=null;
  setInterval(()=>{const p=typeof cur==='function'&&cur();if(!p||p===last)return;last=p;
    try{if(noSound()&&!p.noSound){p.noSound=1;save(p)}
      else if(!noSound()&&p.noSound){localStorage.setItem('el_nosound','1');render()}}catch(e){}},1200);
})();
