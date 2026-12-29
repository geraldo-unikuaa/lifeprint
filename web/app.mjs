import {createEvent,points} from './model.mjs';
const products=[],events=[];
const $=id=>document.getElementById(id);
const today=new Date().toISOString().slice(0,10);$('date').value=today;
function render(){
 $('items').textContent=products.length;$('count').textContent=events.length;$('xp').textContent=points(events)+' XP';$('badge').textContent=points(events)>=20?'Careful observer · demo badge':'Demo contribution points';
 const selected=$('product').value;$('product').replaceChildren();for(const p of products){const o=document.createElement('option');o.value=p.product_id;o.textContent=p.brand+' / '+p.model;$('product').append(o);}if(products.some(p=>p.product_id===selected))$('product').value=selected;
 $('timeline').replaceChildren();for(const e of [...events].reverse()){const li=document.createElement('li');li.textContent=`${e.occurred_on} · ${e.brand} ${e.model} · ${e.event_type.replaceAll('_',' ')}${e.destination?' / '+e.destination:''} · synthetic / unreviewed`;$('timeline').append(li);}
}
$('register').addEventListener('submit',ev=>{ev.preventDefault();try{const f=Object.fromEntries(new FormData(ev.target));f.brand=f.brand.trim();f.model=f.model.trim();if(!f.brand||!f.model)throw Error('Provide a fictional brand and model.');const p={...f,product_id:crypto.randomUUID()};const e=createEvent([...products,p],events,{product_id:p.product_id,event_type:'register',occurred_on:p.acquired_on,event_id:crypto.randomUUID()},today);products.push(p);events.push(e);render();$('product').value=p.product_id;$('status').textContent='Fictional item registered. No data uploaded.';}catch(e){$('status').textContent=e.message;}});
$('event').addEventListener('submit',ev=>{ev.preventDefault();try{const f=Object.fromEntries(new FormData(ev.target));events.push(createEvent(products,events,{...f,event_id:crypto.randomUUID()},today));render();$('status').textContent='Synthetic event recorded for this session.';}catch(e){$('status').textContent=e.message;}});
$('export').addEventListener('click',()=>{const url=URL.createObjectURL(new Blob([JSON.stringify(events,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='lifeprint-synthetic-events.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);$('status').textContent='Synthetic events exported.';});render();
