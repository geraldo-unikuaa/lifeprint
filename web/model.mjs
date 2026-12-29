export const types = ['register','maintain','continued_use','transfer','dispose'];
export function createEvent(products, events, input, today = new Date().toISOString().slice(0,10)) {
  const product = products.find(p => p.product_id === input.product_id);
  if (!product || !types.includes(input.event_type)) throw Error('Choose a registered demo product and event.');
  const date = input.occurred_on;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !Number.isFinite(Date.parse(date)) || new Date(date).toISOString().slice(0,10) !== date || date < product.acquired_on || date > today) throw Error('Use a valid date between acquisition and today.');
  const history = events.filter(e => e.product_id === product.product_id);
  if (history.some(e => ['dispose','transfer'].includes(e.event_type))) throw Error('This demo ownership spell is closed. Register another fictional item.');
  if (history.length && date < history.at(-1).occurred_on) throw Error('Events must be chronological.');
  if (history.length && input.event_type === 'register') throw Error('Product already registered.');
  if (!history.length && input.event_type !== 'register') throw Error('Register the product first.');
  const destination = input.event_type === 'dispose' ? input.destination : null;
  if (input.event_type === 'dispose' && !['reuse','recycling_collection','landfill','unknown'].includes(destination)) throw Error('Choose a disposal route.');
  return {schema_version:'0.1.0',event_id:input.event_id, ...product,event_type:input.event_type,occurred_on:date,synthetic:true,review_status:'unreviewed',destination,evidence:{kind:'synthetic',source_id:null,locator:null,retrieved_on:null,uncertainty:'Fictional demo observation; no real-world evidence.'}};
}
export function points(events) {return Math.min(30, new Set(events.filter(e=>e.event_type==='continued_use').map(e=>e.product_id)).size * 10);}
