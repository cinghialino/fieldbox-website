const chapters = [...document.querySelectorAll('.chapter')]
const jumps = [...document.querySelectorAll('.jump a')]
function highlightChapter(){
 const limit=document.querySelector('.jump').offsetHeight + 55
 const active=chapters.filter(section=>section.getBoundingClientRect().top<=limit).pop()||chapters[0]
 for(const link of jumps){
   if(link.hash==='#'+active.id)link.setAttribute('aria-current','location')
   else link.removeAttribute('aria-current')
 }
}
highlightChapter()
addEventListener('scroll',highlightChapter,{passive:true})
addEventListener('resize',highlightChapter)
