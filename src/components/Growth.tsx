import { useState } from 'react';
import { ArrowUpRight, ArrowDown, Bot, Mail, Send, Workflow, MousePointerClick, Search, ChartColumn, Code2, Server, Check } from 'lucide-react';
import './growth.css';

const capabilities = [
  [Bot,'AI agents','I use Hermes Agent and OpenClaw to coordinate research, route tasks between models and flag decisions for review.'],
  [Send,'Email outreach','I qualify prospects, remove duplicates, draft personal introductions and stop follow-ups when someone replies.'],
  [Mail,'Email marketing','I design welcome sequences, segment subscribers by behavior and test which emails bring people back.'],
  [MousePointerClick,'Conversion optimization','I trace drop-offs from landing page to checkout, then test the copy, offer or form that gets in the way.'],
  [Workflow,'Marketing automation','I connect lead forms, CRM records and follow-up tasks so a new inquiry reaches the right person.'],
  [Search,'Organic growth','I lead technical SEO, content and digital PR projects for e-commerce and international websites.'],
  [ChartColumn,'Analytics','I combine acquisition and conversion data to distinguish traffic gains from qualified leads and sales.'],
  [Code2,'Product development','I build browser extensions and web tools, from the first prototype to deployment on Cloudflare.'],
] as const;
const examples = [
  {name:'Outreach', steps:[['Qualify a prospect','Check fit, duplicates and opt-outs.'],['Draft an introduction','Use a relevant detail from the prospect’s site.'],['Review before sending','A person approves the message.'],['Track the reply','Update the CRM and stop follow-ups.']]},
  {name:'Lifecycle', steps:[['Welcome a subscriber','Check consent and record the signup source.'],['Choose a sequence','Group subscribers by the action they took.'],['Send a useful next step','Match the email to their stage in the product.'],['Check activation','Exit the sequence once the goal is met.']]},
  {name:'Conversion', steps:[['Find a drop-off','Compare funnel steps by device.'],['Choose a hypothesis','Is the form asking for too much?'],['Test one change','Compare a shorter form with the original.'],['Review lead quality','Check qualified leads, not just submissions.']]},
];
const products = [
  ['Type Clean','Chrome extension','Rewrite selected text without leaving the browser tab.','https://typeclean.com/'],
  ['CaseConverter','Text utility','Change capitalization in a block of text without retyping it.','https://caseconverter.us/'],
  ['TLD Price Check','Domain research','Compare registration and renewal prices across registrars.','https://tld-price-check.pages.dev/'],
];
export function Growth(){
 const [active,setActive]=useState(0);
 return <div className="growth" id="top">
  <div className="g-wrap g-hero" id="about">
    <div><div className="g-label">Sudip Kumar · Growth & automation</div>
    <h1>Marketing strategy.<br/><em>Systems that run it.</em></h1>
    <p className="g-intro">I build AI agents, outreach workflows and email campaigns. I also work on what happens after the click: turning visitors into customers.</p>
    <div className="g-actions"><a href="#products">Explore my work <ArrowDown size={17}/></a><a download href="/Sudiip-Kumr-Resume.pdf">Download CV</a><a href="#contact">Contact ↗</a></div></div>
    <div className="g-lab" id="lab"><div className="g-label"><Workflow size={17}/> Automation lab · Example workflows</div>
     <div className="g-switch">{examples.map(({name},i)=><button key={name} aria-pressed={active===i} onClick={()=>setActive(i)}>{name}</button>)}</div>
     <ol aria-live="polite">{examples[active].steps.map(([title,desc],i)=><li key={title}><span>{i===3?<Check size={16}/>:i+1}</span><div><strong>{title}</strong><p>{desc}</p></div></li>)}</ol>
    </div>
  </div>
  <div className="g-wrap g-stats">{[['12+','Years in marketing'],['5','Markets served'],['3','Products featured'],['9','SEO case studies']].map(([num,desc])=><div key={desc}><b>{num}</b>{desc}</div>)}</div>
  <section className="g-wrap g-band" id="skills"><div className="g-label">01 / Expertise</div><h2>How I work</h2>
    <div className="g-grid">{capabilities.map(([Icon,title,desc])=><article key={title}><Icon/><h3>{title}</h3><p>{desc}</p></article>)}</div>
    <div className="g-tools"><Server size={18}/> {['Hermes Agent','OpenClaw','MCP','Python','HubSpot','GA4','Search Console','Docker','Cloudflare','Supabase'].map(t=><span key={t}>{t}</span>)}</div>
  </section>
  <section className="g-wrap g-band" id="products"><div className="g-label">02 / Products</div><h2>Tools I’ve built</h2><div className="g-products">{products.map(([name,category,desc,url])=><a key={url} href={url} target="_blank" rel="noopener noreferrer"><ArrowUpRight className="float-right"/><small>{category}</small><h3>{name}</h3><p>{desc}</p></a>)}</div></section>
 </div>;
}
