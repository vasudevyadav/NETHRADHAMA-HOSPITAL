'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const menu=$('.nav-menu'),toggle=$('.nav-toggle');
toggle?.addEventListener('click',()=>{const open=menu.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});
document.addEventListener('click',e=>{if(!menu?.contains(e.target)){menu?.classList.remove('open');toggle?.setAttribute('aria-expanded','false');}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){menu?.classList.remove('open');toggle?.setAttribute('aria-expanded','false');}});
const dialog=$('#info-dialog');
$('.dialog-close')?.addEventListener('click',()=>dialog.close());
dialog?.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
$$('[data-document],[data-story]').forEach(button=>button.addEventListener('click',()=>{$('#dialog-title').textContent=button.dataset.document?`Annual Return ${button.dataset.document}`:button.dataset.story;$('#dialog-copy').textContent=button.dataset.document?'The original annual-return file was not included with this design. Visit Nethradhama’s official website or contact the hospital to request this document.':'This design includes the story preview only. The full article and its original link were not supplied. Visit Nethradhama’s official website to find the published story.';dialog.showModal();}));
const normalise=v=>v.toLowerCase().replace(/[–—−]/g,'-').trim();
function filterReports(){const q=normalise($('#report-search').value),year=$('#report-year').value;let count=0;$$('.report-card').forEach(card=>{const match=(!year||card.dataset.year===year)&&normalise(card.dataset.search).includes(q);card.hidden=!match;if(match)count++;});$('#report-count').textContent=`${count} listed financial ${count===1?'year':'years'} · Newest first`;$('#report-grid + .empty').hidden=count>0;}
$('#report-search')?.addEventListener('input',filterReports);$('#report-year')?.addEventListener('change',filterReports);
let category='All stories';
function filterStories(){const q=normalise($('#story-search').value),year=$('#story-year').value;let count=0;$$('.story-card').forEach(card=>{const match=(category==='All stories'||card.dataset.category===category)&&(!year||card.dataset.year===year)&&normalise(card.dataset.search+' '+card.dataset.category).includes(q);card.hidden=!match;if(match)count++;});$('#story-count').textContent=`${count} selected ${count===1?'story':'stories'} · Newest website date first`;$('#story-grid + .empty').hidden=count>0;$$('.tab').forEach(b=>{const active=b.dataset.topic===category;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));});}
$$('[data-topic]').forEach(button=>button.addEventListener('click',()=>{category=button.dataset.topic;filterStories();if(!button.classList.contains('tab'))$('.tabs').scrollIntoView({block:'start'});}));
$('#story-search')?.addEventListener('input',filterStories);$('#story-year')?.addEventListener('change',filterStories);
$('#hero-search')?.addEventListener('submit',e=>{e.preventDefault();$('#story-search').value=e.currentTarget.querySelector('input').value;category='All stories';filterStories();$('.tabs').scrollIntoView({block:'start'});});
$('#reset-stories')?.addEventListener('click',()=>{category='All stories';$('#story-search').value='';$('#story-year').value='';filterStories();$('.tabs').scrollIntoView({block:'start'});});
let step=1;const pledge=$('#pledge-form');
function showStep(n){step=n;$$('[data-step]').forEach(panel=>{const active=Number(panel.dataset.step)===n;panel.hidden=!active;panel.querySelectorAll('input').forEach(input=>input.disabled=!active);});$$('[data-progress]').forEach(item=>item.classList.toggle('active',Number(item.dataset.progress)<=n));const heading=$(`[data-step="${n}"] h2`);heading.setAttribute('tabindex','-1');heading.focus({preventScroll:true});}
pledge?.addEventListener('submit',e=>{e.preventDefault();if(!pledge.reportValidity())return;showStep(step+1);if(step===3)pledge.reset();});
$('#back-step')?.addEventListener('click',()=>showStep(1));
if(pledge){const d=new Date();$('[name="dob"]').max=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;}
