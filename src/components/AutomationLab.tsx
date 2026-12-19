import { useState } from 'react';
import { ArrowRight, Check, CirclePause, Play, RotateCcw, Workflow } from 'lucide-react';

// All examples are deterministic. Nothing in this module calls an external service.
const labels = ['Outreach', 'Lifecycle', 'Conversion'];
const inputs = [
  ['Demo request', 'Already opted out', 'Duplicate contact'],
  ['New subscriber', 'First order placed', 'No email consent'],
  ['Mobile checkout', 'Desktop checkout', 'Missing purchase data'],
];

type Step = { title: string; detail: string; hold?: boolean };
const leads = [
  { name: 'Maya', company: 'Pine Studio', optOut: false, duplicate: false },
  { name: 'Alex', company: 'Green Row', optOut: true, duplicate: false },
  { name: 'Sam', company: 'Cove Labs', optOut: false, duplicate: true },
];
const cohorts = [
  { consent: true, orders: 0 }, { consent: true, orders: 1 }, { consent: false, orders: 0 },
];
const visits = [[800, 400, 100], [600, 180, 135], [250, 90, null]];

function simulate(flow: number, sample: number): Step[] {
  if (flow === 0) {
    const lead = leads[sample];
    const first = { title: `New inquiry · ${lead.company}`, detail: `${lead.name} requested a product walkthrough.` };
    if (lead.optOut) return [first, { title: 'Outreach blocked', detail: 'Opt-out found. Keep this address off the sequence.', hold: true }];
    if (lead.duplicate) return [first, { title: 'Existing contact found', detail: 'Route to the account owner. Do not start a second sequence.', hold: true }];
    return [first, { title: 'No opt-out or duplicate', detail: 'Draft for review, without adding a marketing subscription.' },
      { title: 'Review the draft', detail: `“Hi ${lead.name}, would a 15-minute walkthrough of the team workspace help ${lead.company}?”` }];
  }
  if (flow === 1) {
    const { consent, orders } = cohorts[sample];
    const first = { title: 'Check permission', detail: consent ? 'Email marketing consent recorded.' : 'No marketing permission on file.' };
    if (!consent) return [first, { title: 'Skip marketing emails', detail: 'Leave the contact out of the welcome series.', hold: true }];
    return [first, { title: orders ? 'Returning customer' : 'New subscriber', detail: `${orders} completed ${orders === 1 ? 'order' : 'orders'}.` },
      { title: orders ? 'Exit the welcome series' : 'Start a welcome series', detail: orders ? 'Cancel the first-purchase reminder. Offer a product setup guide instead.' : 'Offer a getting-started guide. Recheck for a purchase before the next email.' }];
  }
  const [sessions, starts, orders] = visits[sample];
  const first = { title: 'Read the sample funnel', detail: `${sessions} visits → ${starts} checkout starts → ${orders ?? 'unknown'} purchases` };
  if (orders === null) return [first, { title: 'Measurement gap', detail: 'Missing events are not zero sales. Verify purchase tracking before testing changes.', hold: true }];
  const early = 1 - starts / sessions, late = 1 - orders / starts;
  return [first, { title: 'Compare drop-off rates', detail: `${Math.round(100 * early)}% before checkout · ${Math.round(100 * late)}% during checkout` },
    { title: late > early ? 'Test a shorter checkout' : 'Test a clearer product page', detail: late > early ? 'Make optional fields collapsible. Track completed orders per checkout start.' : 'Show delivery costs earlier. Track checkout starts and completed orders per visit.' }];
}

export function AutomationLab() {
  const [flow, setFlow] = useState(0);
  const [sample, setSample] = useState(0);
  const [steps, setSteps] = useState<Step[]>([]);
  const [review, setReview] = useState<'ready' | 'approved' | 'held' | 'replied'>('ready');
  const reset = (idx: number, next: number) => {
    setFlow(idx); setSample(next); setSteps([]); setReview('ready');
  };
  const reviewable = flow === 0 && sample === 0 && steps.length > 0;
  const outline = [
    ['Check the lead', 'Look for duplicates and previous opt-outs.'],
    ['Route the request', 'Stop, hand off or prepare a tailored reply.'],
    ['Keep a person in control', 'Review the draft before it reaches the CRM.'],
  ];
  const plans = [outline, [
    ['Check consent', 'Only enroll subscribers who opted in.'], ['Read purchase history', 'Separate new subscribers from buyers.'], ['Choose the next email', 'Stop reminders once the customer converts.'],
  ], [
    ['Read the funnel', 'Compare visits, checkout starts and purchases.'], ['Find the largest percentage drop', 'Check for missing tracking first.'], ['Pick an experiment', 'Choose one change and one success measure.'],
  ]];
  const display: Step[] = steps.length ? steps : plans[flow].map(([title,detail]) => ({title, detail}));
  return <section className="g-lab" id="lab" aria-label="AI automation lab">
    <div className="lab-top"><div className="g-label"><Workflow size={18}/> AI automation lab</div><small>Simulation</small></div>
    <div className="g-switch" role="group" aria-label="Workflow">
      {labels.map((name,i) => <button key={name} aria-pressed={i===flow} onClick={()=>reset(i,0)}>{name}</button>)}
    </div>
    <div className="lab-input"><label htmlFor="sample">Sample input</label>
      <select id="sample" value={sample} onChange={e=>reset(flow,Number(e.target.value))}>
        {inputs[flow].map((label,i)=><option key={label} value={i}>{label}</option>)}
      </select>
    </div>
    <div aria-live="polite" aria-atomic="true">
      <ol>{display.map(({title,detail,hold},i)=><li key={title}>
        <span>{hold ? <CirclePause size={17}/> : !steps.length || (reviewable && i===2 && review==='ready') ? i+1 : <Check size={16}/>}</span>
        <div><strong>{title}</strong><p>{detail}</p></div>
      </li>)}</ol>
      {reviewable && review!=='ready' && <p className="lab-result">{review==='approved' ? 'Demo CRM: approved. Waiting for a reply.' : review==='replied' ? 'Demo CRM: reply received. Follow-ups stopped. Assign to the account owner.' : 'Demo CRM: on hold. No follow-up scheduled.'}</p>}
    </div>
    <div className="lab-controls">
      {!steps.length ? <button className="run" onClick={()=>setSteps(simulate(flow,sample))}><Play size={15}/> Run demo</button> :
        reviewable && review==='ready' ? <><button className="run" onClick={()=>setReview('approved')}>Approve demo</button><button onClick={()=>setReview('held')}>Hold</button></> :
        review==='approved' ? <button className="run" onClick={()=>setReview('replied')}>Simulate a reply <ArrowRight size={16}/></button> :
        <button className="run" onClick={()=>reset(flow,(sample+1)%inputs[flow].length)}>Try next input <ArrowRight size={16}/></button>}
      {steps.length>0 && <button aria-label="Reset demo" onClick={()=>reset(flow,sample)}><RotateCcw size={17}/></button>}
    </div>
    <small className="lab-note">Sample data only. No live AI calls, emails or CRM writes.</small>
  </section>;
}
