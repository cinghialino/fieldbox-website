const one=(s)=>document.querySelector(s),many=s=>[...document.querySelectorAll(s)];
const dialog=one('dialog');
if(dialog){
 const photo=dialog.querySelector('img')
 many('.screen').forEach(b=>b.onclick=()=>{const s=b.querySelector('img');photo.src=s.src;photo.alt=s.alt;dialog.showModal()})
 dialog.querySelector('button').onclick=()=>dialog.close()
 dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
}
many('.switch button').forEach((btn,i,group)=>btn.onclick=()=>{
 group.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)))
 one('#tools').classList.toggle('alternate',i===1)
})
const search=one('.search input')
if(search){
 const answers=many('.questions details'),statusLine=one('#results')
 function filter(){
  let keys=search.value.trim().toLowerCase().split(/\s+/).filter(Boolean)
  let total=0
  answers.forEach(d=>{const matches=keys.every(k=>d.textContent.toLowerCase().includes(k));d.hidden=!matches;if(matches)total++})
  many('.questions').forEach(g=>g.hidden=!g.querySelector('details:not([hidden])'))
  statusLine.hidden=!keys.length
  statusLine.textContent=total?total+' matching question'+(total===1?'':'s'):'No matching questions. Try a different search or email support below.'
 }
 search.addEventListener('input',filter)
 many('.topics a').forEach(a=>a.onclick=()=>{search.value='';filter()})
 function reveal(){const target=document.getElementById(location.hash.slice(1));if(target?.matches('details')){target.open=true;target.scrollIntoView()}}
 addEventListener('hashchange',reveal);reveal()
}
const topics=one('.topics')
if(topics&&!search){
 const links=many('.topics a'),mq=matchMedia('(max-width:760px)')
 const section=document.createElement('details')
 section.innerHTML='<summary>On this page</summary>'
 function adjust(){
   if(mq.matches){topics.replaceChildren(section);section.append(...links)}
   else{topics.innerHTML='<div class="kicker">On this page</div>';topics.append(...links)}
 }
 mq.addEventListener('change',adjust);adjust()
 links.forEach(a=>a.onclick=()=>{section.open=false})
}
if(topics){
 const links=many('.topics a')
 const targets=links.map(a=>document.getElementById(a.hash.slice(1)))
 function update(){let index=-1;targets.forEach((el,i)=>{if(el&&el.getBoundingClientRect().top<innerHeight*.32)index=i});links.forEach((a,i)=>a.classList.toggle('active',i===index))}
 addEventListener('scroll',update,{passive:true});update()
}
