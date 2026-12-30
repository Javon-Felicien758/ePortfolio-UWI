'use strict';
const data=JSON.parse(document.getElementById('portfolio-data').textContent);
const labels={plan:'Career planning',growth:'Mentorship',pro:'Professional presence'};
const nav=document.querySelector('#site-nav');
const menu=document.querySelector('.nav-toggle');
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')==='true';menu.setAttribute('aria-expanded',String(!open));nav.classList.toggle('open',!open)});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}));
const sections=[...document.querySelectorAll('#contents, #about, #evidence, #future')];
function updateNav(){let id=sections[0].id;for(const s of sections){if(s.getBoundingClientRect().top<=130)id=s.id}nav.querySelectorAll('a').forEach(a=>{const active=a.hash==='#'+id;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})}
window.addEventListener('scroll',updateNav,{passive:true});updateNav();
const filters=document.querySelectorAll('[data-filter]'), cards=document.querySelectorAll('[data-category]');
filters.forEach(btn=>btn.addEventListener('click',()=>{const k=btn.dataset.filter;filters.forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));let count=0;cards.forEach(c=>{c.hidden=k!=='all'&&c.dataset.category!==k;if(!c.hidden)count++});document.querySelector('.result-count').textContent=count+' '+(count===1?'piece':'pieces')}));
const dialog=document.getElementById('work-dialog');let item=0,page=0,lastFocus;
const get=id=>document.getElementById(id);
function showPage(){const e=data[item],p=e.docs[page];get('doc-image').src=p.src;get('doc-image').alt=p.alt;get('page-label').textContent='Page '+(page+1)+' of '+e.docs.length;get('prev-page').disabled=page===0;get('next-page').disabled=page===e.docs.length-1;get('full-image').href=p.src}
function openWork(i){item=i;page=0;const e=data[i];lastFocus=document.activeElement;get('modal-title').textContent=e.title;get('modal-category').textContent=labels[e.kind];get('modal-desc').textContent=e.desc;get('modal-quote').textContent=e.quote;get('modal-reflection').textContent=e.reflection;const link=get('modal-linkedin');link.hidden=!e.url;if(e.url)link.href=e.url;const dl=get('download-pdf');dl.hidden=!e.pdf;if(e.pdf)dl.href=e.pdf;showPage();dialog.showModal();document.body.classList.add('body-locked');dialog.scrollTop=0;get('close-modal').focus()}
document.querySelectorAll('[data-open]').forEach(b=>b.addEventListener('click',()=>openWork(Number(b.dataset.open))));
get('prev-page').addEventListener('click',()=>{if(page>0){page--;showPage()}});get('next-page').addEventListener('click',()=>{if(page<data[item].docs.length-1){page++;showPage()}});
get('close-modal').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});dialog.addEventListener('close',()=>{document.body.classList.remove('body-locked');if(lastFocus)lastFocus.focus()});
function revealLinkedArtifact(){const hash=decodeURIComponent(location.hash.slice(1));const target=document.getElementById(hash);if(target?.classList.contains('work-card')&&target.hidden){document.querySelector('[data-filter="all"]').click();target.scrollIntoView({block:'start'})}}
window.addEventListener('hashchange',revealLinkedArtifact);revealLinkedArtifact();
document.querySelectorAll('.toc-grid a').forEach(a=>a.addEventListener('click',()=>{const target=document.getElementById(a.hash.slice(1));if(target?.classList.contains('work-card')&&target.hidden)document.querySelector('[data-filter="all"]').click()}));
