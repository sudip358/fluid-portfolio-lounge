import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Cable, Cpu, Database, Filter, ShieldCheck } from 'lucide-react';

const layers = [
  {title:'Signals', icon:Database, note:'Start with a customer action, such as a demo request. Capture the source and permission separately.', tools:[
    ['GA4','I use funnel events to compare checkout starts with completed orders and find where visitors leave.'],
    ['Search Console','I check the page and search query together before treating a ranking change as a traffic loss.'],
    ['HubSpot','I use a contact’s lifecycle stage and subscription choices to decide which sequence they can enter.'],
  ]},
  {title:'Rules', icon:Filter, note:'Block duplicates and opt-outs before any drafting begins. Missing data goes to review.', tools:[
    ['Python','I normalize contact records, match duplicates and flag missing values before a batch runs.'],
    ['Supabase','I keep run history in a queryable store so a workflow can check what happened last time.'],
  ]},
  {title:'Agents', icon:Cpu, note:'Give the agent the approved context and a specific job. A draft and its supporting facts go to a reviewer.', tools:[
    ['Hermes Agent','I use reusable skills and scheduled jobs to turn recurring research into reports for review.'],
    ['OpenClaw','I use agent workflows to break research and drafting into separate tasks with a defined handoff.'],
    ['MCP','I connect agents to tools through a common interface, limiting each step to the functions it needs.'],
  ]},
  {title:'Review', icon:ShieldCheck, note:'A person checks the draft, its accuracy and the recipient. A hold prevents the next action.', tools:[
    ['Review queue','I show the proposed message and why the contact qualified. The reviewer can approve it or put it on hold.'],
    ['Stop rules','I recheck replies and opt-outs before follow-ups. A reply ends the sequence.'],
  ]},
  {title:'Delivery', icon:Cable, note:'Record the decision, watch for replies and compare qualified conversations with the starting point.', tools:[
    ['Zoho CRM','I use lead stages to hand a qualified conversation to the right owner and keep outreach history together.'],
    ['Docker','I run persistent services in containers so background jobs and their dependencies are isolated.'],
    ['Cloudflare','I deploy browser tools and preview changes separately from production, as I did for this portfolio.'],
  ]},
];

export function StackMap(){
  const [layer,setLayer]=useState(2);
  const [tool,setTool]=useState(0);
  const active=layers[layer];
  return <section className="g-wrap g-band" id="architecture">
    <div className="g-label">03 / System design</div>
    <h2>Behind the automation</h2>
    <p className="g-sub">A sample architecture for handling inbound leads. Select a stage to see how I use the tools.</p>
    <div className="map-panel">
      <div className="node-row" role="group" aria-label="System stages">
        {layers.map(({title,icon:Icon},i)=><div key={title}>
          <button aria-pressed={i===layer} onClick={()=>{setLayer(i);setTool(0)}}><Icon size={22}/>{title}</button>
          {i<layers.length-1 && <ArrowRight size={18} aria-hidden/>}
        </div>)}
      </div>
      <div className="map-detail">
        <div><small>Stage 0{layer+1} / {active.title}</small><p>{active.note}</p></div>
        <div><div className="tool-row" role="group" aria-label="Explore this stage">{active.tools.map(([name],i)=><button key={name} onClick={()=>setTool(i)} aria-pressed={tool===i}>{name}</button>)}</div>
        <p aria-live="polite">{active.tools[tool][1]}</p></div>
      </div>
      <a className="text-link" href="#lab">Try the simulation <ArrowUpRight size={17}/></a>
    </div>
  </section>;
}
