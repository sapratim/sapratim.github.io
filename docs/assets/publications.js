for(const button of document.querySelectorAll('.bib button')){
   button.hidden=false;
   button.onclick=async()=>{
     const pre=button.previousElementSibling;
     try{await navigator.clipboard.writeText(pre.textContent);button.textContent='Copied';}
     catch{const r=document.createRange();r.selectNodeContents(pre);const s=getSelection();s.removeAllRanges();s.addRange(r);button.textContent='Selected — press Ctrl+C or ⌘C';}
     setTimeout(()=>button.textContent='Copy BibTeX',2600);
   };
 }
 const query=document.getElementById('query');
 if(query){
   query.closest('.filters').hidden=false;
   const year=document.getElementById('year'), groups=[...document.querySelectorAll('.year-group')];
   const matches=document.getElementById('matches');
   const cards=groups.map(group=>[group,group.querySelector('h2').textContent,
      [...group.querySelectorAll('.paper')].map(el=>[el,[el.querySelector('h3'),el.querySelector('.authors'),el.querySelector('.venue'),el.querySelector('.resources p')].map(n=>n?.textContent||'').join(' ').toLowerCase()])]);
   function filter(){
     let count=0;
     const val=query.value.toLowerCase().trim();
     for(const [group,yr,items] of cards){
       let showing=0;
       for(const [card,txt] of items){
         card.hidden=(year.value && yr!==year.value)||!txt.includes(val);
         if(!card.hidden)showing++;
       }
       group.hidden=showing===0; count+=showing;
     }
     matches.textContent=!(val || year.value)?'':count ? count+' matching '+(count===1?'paper':'papers') : 'No matching papers. Try another term or reset the filters.';
   }
   query.oninput=year.onchange=filter;
   document.getElementById('clear').onclick=()=>{query.value='';year.value='';filter();query.focus()};
   filter();
 }
