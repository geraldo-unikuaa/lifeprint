export const EVENT_LABELS={register:'Registered',maintain:'Repair or maintenance',continued_use:'Still in use',transfer:'Passed to another owner',dispose:'Disposed'};
export const CATEGORIES={smartphone:'Smartphone',packaging:'Packaging',appliance:'Appliance',computer:'Computer',clothing:'Clothing',furniture:'Furniture',other:'Other'};
export function today(){const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;}
export function validDate(s){return typeof s==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(s)&&Number.isFinite(Date.parse(s))&&new Date(s).toISOString().slice(0,10)===s;}
export function cleanText(s,label,max=80){if(typeof s!=='string'||!s.trim()||s.trim().length>max)throw Error(`${label} must have 1–${max} characters.`);return s.trim();}
export function makeProduct(input,id,eventId,now=today()){
 const acquiredOn=input.acquiredOn;if(!validDate(acquiredOn)||acquiredOn<'1900-01-01'||acquiredOn>now)throw Error('Choose a valid acquisition date from 1900 through today.');
 if(!Object.hasOwn(CATEGORIES,input.category))throw Error('Choose a product category.');
 if(!['self_report','synthetic'].includes(input.dataKind))throw Error('Choose real observation or synthetic test.');
 return {schemaVersion:'0.2.0',productId:id,brand:cleanText(input.brand,'Brand'),model:cleanText(input.model,'Model'),category:input.category,acquiredOn,dataKind:input.dataKind,archived:false,events:[{id:eventId,type:'register',date:acquiredOn,destination:null,note:''}]};
}
export function appendEvent(product,input,now=today()){
 if(product.archived)throw Error('Restore this product before adding an event.');
 if(product.events.length>=100)throw Error('This pilot supports 100 events per item. Export this history before starting another ownership record.');
 const last=product.events.at(-1);
 if(['dispose','transfer'].includes(last.type))throw Error('This ownership history is closed. A transfer does not mean the product stopped working.');
 if(!Object.hasOwn(EVENT_LABELS,input.type)||input.type==='register')throw Error('Choose a lifecycle event.');
 if(!validDate(input.date)||input.date<last.date||input.date>now)throw Error('Choose a valid date on or after the last event and no later than today.');
 if(typeof input.note!=='string'||input.note.trim().length>500)throw Error('Notes must be 500 characters or fewer.');
 const destination=input.type==='dispose'?input.destination:null;
 if(input.type==='dispose'&&!['reuse','recycling_collection','landfill','unknown'].includes(destination))throw Error('Choose a disposal destination.');
 return {...product,events:[...product.events,{id:input.id,type:input.type,date:input.date,destination,note:input.note.trim()}]};
}
export function canonicalEvents(products){return products.flatMap(p=>p.events.map(e=>({schema_version:'0.2.0',event_id:e.id,product_id:p.productId,brand:p.brand,model:p.model,category:p.category,event_type:e.type,occurred_on:e.date,acquired_on:p.acquiredOn,synthetic:p.dataKind==='synthetic',review_status:'unreviewed',destination:e.destination,evidence:{kind:p.dataKind,source_id:null,locator:null,retrieved_on:null,uncertainty:p.dataKind==='synthetic'?'Fictional test entry.':'Private owner self-report; not independently verified.'}})));}
export function statusOf(p){return p.archived?'Archived':({dispose:'Disposed',transfer:'Transferred',maintain:'In use · maintained',continued_use:'In use',register:'Registered'})[p.events.at(-1).type];}
