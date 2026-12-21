'use strict';
const menu = document.querySelector('.menu');
const nav = document.getElementById('navigation');
if (menu && nav) {
  const close = () => {nav.classList.remove('open'); menu.setAttribute('aria-expanded','false');};
  menu.addEventListener('click', () => {const isOpen=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(isOpen));});
  nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',close));
  document.addEventListener('keydown',e=>{if(e.key==='Escape')close();});
}
const search=document.getElementById('pub-search');
const category=document.getElementById('pub-category');
if(search && category){
 const groups=[...document.querySelectorAll('.bibliography-group')];
 const count=document.getElementById('pub-count');
 const noResults=document.getElementById('no-results');
 function filter(){const words=search.value.trim().toLowerCase().split(/\s+/).filter(Boolean);let total=0;
  groups.forEach(g=>{let visible=0; const categoryMatch=category.value==='all'||g.dataset.category===category.value;
   g.querySelectorAll('.pub-entry').forEach(p=>{const show=categoryMatch&&words.every(w=>p.textContent.toLowerCase().includes(w));p.hidden=!show;if(show){total++;visible++;}});
   g.hidden=visible===0;g.querySelector('.group-count').textContent=visible;
  });count.textContent=`${total} matching research output${total===1?'':'s'}`;noResults.hidden=total!==0;
 }
 const initial=new URLSearchParams(location.search).get('category');if(initial && [...category.options].some(o=>o.value===initial))category.value=initial;search.addEventListener('input',filter);category.addEventListener('change',filter);filter();
}
// Preserve bookmarks shared before the multi-page redesign.
if(/(?:^|\/)index\.html$|\/$/.test(location.pathname)){
 const targets={'#research':'research.html','#publications':'publications.html','#teaching':'teaching.html','#talks':'talks.html','#background':'about.html','#service':'talks.html#service','#contact':'contact.html'};
 if(targets[location.hash])location.replace(targets[location.hash]);
}
