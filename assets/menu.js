const menu=document.querySelector(".menu"),nav=document.querySelector("nav");
function toggle(open){menu.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open)}
menu.onclick=()=>toggle(!nav.classList.contains('open'));
document.addEventListener('click',event=>{if(!menu.contains(event.target))toggle(false)});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&nav.classList.contains('open')){toggle(false);menu.focus()}})
