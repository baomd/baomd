const one=s=>document.querySelector(s);
const menu=one('#menu'),nav=one('#mainnav');
function toggle(expand){menu.setAttribute('aria-expanded',expand);nav.classList.toggle('open',expand);menu.querySelector('span').textContent=expand?'Close':'Menu'}
menu.addEventListener('click',()=>toggle(!nav.classList.contains('open')));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){toggle(false);menu.focus()}});
document.addEventListener('click',e=>{if(!e.target.closest('header')||e.target.closest('nav a'))toggle(false)});
document.addEventListener('focusin',e=>{if(!e.target.closest('header'))toggle(false)});
const filters=one('#filters');
if(filters){
 const pubs=[...document.querySelectorAll('.paper')];
 function run(){
  const phrase=one('#find').value.trim().toLowerCase();
  let n=0;
  for (const p of pubs){
   p.hidden=!p.textContent.toLowerCase().includes(phrase)||[...filters.querySelectorAll('select')].some(s=>s.value&&s.value!==p.dataset[s.id]);
   if (!p.hidden)n++
  }
  one('#matches').textContent=n?n+' of '+pubs.length+' publications':'No matches. Clear a filter or try another term.'
 }
 filters.addEventListener('input',run);
 filters.addEventListener('reset',()=>setTimeout(run));
 filters.addEventListener('submit',e=>e.preventDefault());
 filters.hidden=false;run()
}
const form=one('#inquiry');
if(form){
 form.hidden=false;
 const out=one('#result');
 form.addEventListener('input',()=>{out.hidden=true});
 form.addEventListener('submit',e=>{
  e.preventDefault();
  const cat=one('#category').value,format=one('#format').value, timing=one('#timing').value;
  const draft=['Dear Dr. Nguyen,','','My inquiry concerns the following opportunity — '+cat.toLowerCase()+'.','Format: '+format,'Timing: '+timing,'','Organization and audience: ','Proposed topic and scope: ','Date or deadline: ','','Best regards,',''].join('\n');
  one('#draft').href='mailto:'+form.dataset.address+'?subject='+encodeURIComponent(cat)+'&body='+encodeURIComponent(draft);
  one('#outline').textContent=draft;
  out.hidden=false;out.focus()
 })
}
