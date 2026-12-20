"use strict";
/* ============ LESS CLUTTER + ALWAYS START AT THE TOP ============
   1. Whenever the screen changes (tab, league segment, lesson, match, topic...) the page scrolls to the top.
   2. Long pages (learn, shop, team, league, rank): every section with a heading becomes a fold. The first section stays open,
      the rest are closed until tapped. Nothing is removed. Open/closed choices are remembered while the page is open.
   Loaded last. Wraps render(). */
const PZ={open:{},sig:null};
function pzSig(){
  const L=typeof LS!=='undefined'?LS:{},T=L.topic;
  return [UI.view,UI.tab,UI.league,UI.teamSeg,UI.shopTab,UI.albumSet,typeof M!=='undefined'&&M?'M':'',
    L.lesson?'L'+L.lesson.mode+':'+L.lesson.i:'',T?'T'+T.view+':'+(T.id||'')+':'+(T.i||0):'',L.notebook?'N':'',L.duel?'D':'',L.flash?'F':''].join('|');
}
function pzPlain(){const L=typeof LS!=='undefined'?LS:{};return !(typeof M!=='undefined'&&M)&&!L.lesson&&!L.topic&&!L.duel&&!L.notebook&&!L.flash}
function pzFold(){
  const app=document.getElementById('app');if(!app||UI.view!=='hub'||!pzPlain())return;
  const base=[UI.tab,UI.league,UI.teamSeg,UI.shopTab].join('|');let first=true;
  app.querySelectorAll('h3').forEach(h=>{
    const par=h.parentElement;if(!par||par.dataset.pz||h.closest('.modal,.cupbracket,.ptable,.dtcard,.wdcard'))return;
    const rest=[];let n=h.nextElementSibling;while(n){rest.push(n);n=n.nextElementSibling}
    if(!rest.length||par.children.length<2||h.dataset.pz)return;
    const key=base+'|'+h.textContent.trim();
    if(!(key in PZ.open))PZ.open[key]=first;first=false;
    const body=document.createElement('div');body.className='pzbody';rest.forEach(x=>body.appendChild(x));par.appendChild(body);
    h.dataset.pz='1';h.classList.add('pzh');h.setAttribute('role','button');h.tabIndex=0;h.setAttribute('aria-expanded',PZ.open[key]);
    par.classList.toggle('pzclosed',!PZ.open[key]);
    const tog=()=>{PZ.open[key]=!PZ.open[key];par.classList.toggle('pzclosed',!PZ.open[key]);h.setAttribute('aria-expanded',PZ.open[key])};
    h.addEventListener('click',tog);h.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();tog()}});
  });
}
const _pzRender=window.render;
window.render=function(){
  const r=_pzRender.apply(this,arguments);
  try{pzFold()}catch(e){console.warn('fold',e)}
  const s=pzSig();if(PZ.sig!==null&&s!==PZ.sig&&!UI.modal){window.scrollTo(0,0);requestAnimationFrame(()=>window.scrollTo(0,0))}
  PZ.sig=s;return r};
