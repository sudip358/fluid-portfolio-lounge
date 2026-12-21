import { ArrowUpRight, ArrowRight, Bot, CalendarDays, Mail, Send, Workflow, MousePointerClick, Search, ChartColumn, Code2, Download } from 'lucide-react';
import { AutomationLab } from './AutomationLab';
import { StackMap } from './StackMap';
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
const products = [
  ['Type Clean','Chrome extension','Rewrite selected text without leaving the browser tab.','https://typeclean.com/'],
  ['CaseConverter','Text utility','Change capitalization in a block of text without retyping it.','https://caseconverter.us/'],
  ['TLD Price Check','Domain research','Compare registration and renewal prices across registrars.','https://tld-price-check.pages.dev/'],
];
const outcomes = [
  ['+30%', 'Customer retention', 'CRM strategy'],
  ['+25%', 'Customer lifetime value', 'CRM strategy'],
  ['+20%', 'Email conversion rate', 'Automated campaigns'],
  ['−25%', 'Funnel abandonment', 'Conversion optimization'],
];
const plan = [
  ['01–30','Find the biggest loss','I’ll follow a lead from first visit to sale, compare the CRM with analytics and ask sales where promising conversations stall.','Funnel baseline and a ranked list of fixes.'],
  ['31–60','Run a focused test','I’ll pick one bottleneck, agree on the success metric and launch a controlled test. I’ll automate the reporting so the team can check it.','A running experiment and a shared scorecard.'],
  ['61–90','Decide what to scale','I’ll review conversion, lead quality and cost with the team. We’ll expand what works, stop what doesn’t and document the trade-offs.','A decision log and next-quarter roadmap.'],
];
export function Growth(){
 return <div className="growth" id="top">
   <div className="g-wrap g-hero" id="about">
    <div className="intro-copy">
      <div className="g-label">Sudip Kumar · Growth marketing & AI</div>
      <h1>I lead growth teams.<br/><em>I build the workflows.</em></h1>
      <p className="g-intro">I’ve spent 12+ years in marketing, from search and outreach to customer retention. I build AI agents, email campaigns and conversion tests to help teams turn more leads into customers.</p>
      <p className="mobile-proof">Automated email campaigns increased conversion rates by <strong>20%</strong> in my current role.</p>
      <div className="g-actions"><a href="/meet" target="_blank" rel="noopener noreferrer"><CalendarDays size={17}/> Schedule a Meeting</a><a href="#contact">Discuss a role <ArrowRight size={17}/></a><a download href="/Sudip-Kumar-Resume.pdf"><Download size={16}/> Download CV</a></div>
      <a href="#plan" className="text-link">My first 90 days on your team <ArrowUpRight size={16}/></a>
    </div>
    <AutomationLab/>
   </div>
   <section className="g-wrap impact" aria-label="Results from my résumé">
     <div className="g-label">Selected results <a href="/Sudip-Kumar-Resume.pdf">View résumé <ArrowUpRight size={15}/></a></div>
     <dl className="g-stats">{outcomes.map(([num,desc,context])=><div key={desc}><dt>{desc}</dt><dd><b>{num}</b><small>{context}</small></dd></div>)}</dl>
   </section>
   <section className="g-wrap g-band pitch" id="why">
     <div><div className="g-label">01 / Why hire me?</div><h2>One owner from idea to experiment.</h2></div>
     <div className="pitch-notes">
       <article><h3>I lead across disciplines.</h3><p>I’ve managed writers, developers and search specialists. I turn a business goal into work each person can own.</p><a className="text-link" href="#experience">Career timeline <ArrowUpRight size={16}/></a></article>
       <article><h3>I can build the first version.</h3><p>I built Type Clean, a Chrome extension for rewriting text in place. I bring that same hands-on approach to tools for marketing teams.</p><a className="text-link" href="#products">See the products <ArrowUpRight size={16}/></a></article>
       <article><h3>I check what happens after the click.</h3><p>An email can earn more clicks and still produce fewer customers. I check who converted, what they bought and whether they came back.</p></article>
     </div>
   </section>
   <section className="plan-band" id="plan">
     <div className="g-wrap g-band"><div className="g-label">02 / A starting plan</div><h2>My first 90 days</h2>
      <div className="plan-grid">{plan.map(([days,title,desc,result])=><article key={days}><small>Days {days}</small><h3>{title}</h3><p>{desc}</p><strong>{result}</strong></article>)}</div>
     </div>
   </section>
   <StackMap/>
   <section className="g-wrap fieldwork" aria-labelledby="fieldwork-title">
     <div className="g-label">From my work</div>
     <h2 id="fieldwork-title">What changed after the click</h2>
     <div className="work-examples">
       <article><h3>Email marketing and retention</h3>
       <p>As team lead, I worked on customer segmentation, lead nurturing and automated email campaigns. I measured email conversions separately from the longer-term results of our CRM work.</p>
       <p><strong>Results:</strong> Email conversion rates rose 20%. The CRM work improved retention by 30% and customer lifetime value by 25%.</p></article>
       <article><h3>Reducing funnel abandonment</h3>
       <p>At Aphex Media, I used customer interaction data to identify drop-offs and improve the conversion funnel. I also built automated follow-ups and brought analytics and CRM reporting together.</p>
       <p><strong>Result:</strong> Funnel abandonment fell 25%.</p></article>
     </div>
   </section>
   <section className="g-wrap g-band" id="skills"><div className="g-label">04 / Expertise</div><h2>How I work</h2>
     <div className="g-grid">{capabilities.map(([Icon,title,desc])=><article key={title}><Icon/><h3>{title}</h3><p>{desc}</p></article>)}</div>
   </section>
   <section className="g-wrap g-band" id="products"><div className="g-label">05 / Products</div><h2>Tools I’ve built</h2><div className="g-products">{products.map(([name,category,desc,url])=><a key={url} href={url} target="_blank" rel="noopener noreferrer"><ArrowUpRight className="float-right"/><small>{category}</small><h3>{name}</h3><p>{desc}</p></a>)}</div></section>
 </div>;
}
