
const menuButton=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav-links');
if(menuButton&&nav){menuButton.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));});}
const themeButton=document.querySelector('.theme-toggle');
if(themeButton){themeButton.addEventListener('click',()=>{document.body.classList.toggle('dark');const dark=document.body.classList.contains('dark');themeButton.textContent=dark?'☀':'☾';themeButton.setAttribute('aria-label',dark?'Switch to light mode':'Switch to dark mode');});}
const search=document.getElementById('doctorSearch');
const filter=document.getElementById('specialtyFilter');
const doctorGrid=document.getElementById('doctorGrid');
function filterDoctors(){if(!doctorGrid)return;const q=(search?.value||'').toLowerCase();const f=filter?.value||'all';let shown=0;doctorGrid.querySelectorAll('.doctor-card').forEach(card=>{const matchText=card.textContent.toLowerCase().includes(q);const matchFilter=f==='all'||card.dataset.specialty===f;const show=matchText&&matchFilter;card.hidden=!show;if(show)shown++;});const empty=document.getElementById('noDoctors');if(empty)empty.hidden=shown!==0;}
if(search)search.addEventListener('input',filterDoctors);if(filter)filter.addEventListener('change',filterDoctors);
const appointmentDate=document.getElementById('appointmentDate');if(appointmentDate){const today=new Date();const local=new Date(today.getTime()-today.getTimezoneOffset()*60000).toISOString().slice(0,10);appointmentDate.min=local;}
function demoForm(formId,resultId,message){const form=document.getElementById(formId),result=document.getElementById(resultId);if(!form||!result)return;form.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;result.textContent=message;form.reset();if(appointmentDate){const today=new Date();appointmentDate.min=new Date(today.getTime()-today.getTimezoneOffset()*60000).toISOString().slice(0,10);}});}
demoForm('appointmentForm','appointmentResult','Your sample request has been validated in this browser only. It has NOT been sent to a hospital or booked.');
demoForm('contactForm','contactResult','Thank you. This demo form was validated locally and no message was sent.');
const year=document.getElementById('year');if(year)year.textContent=new Date().getFullYear();
const topButton=document.querySelector('.back-to-top');if(topButton){window.addEventListener('scroll',()=>topButton.classList.toggle('visible',window.scrollY>500));topButton.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));}
