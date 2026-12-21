import { ChevronDown } from 'lucide-react';

const roles = [
  {
    "title": "Team Lead",
    "dates": "Oct 2023 – Present",
    "organization": "Confidential, United States",
    "facts": [
      "I lead a team of writers, developers and SEO specialists. Together we grow organic traffic, run digital PR campaigns and automate reporting.",
      "I use HubSpot and Zoho to group leads by audience and tailor follow-up emails. Our automated campaigns increased email conversion rates by 20%.",
      "Our CRM work improved customer retention by 30% and increased customer lifetime value by 25%.",
      "I use Google Analytics, Ahrefs and Semrush to track search performance and Tableau to report on customer engagement."
    ]
  },
  {
    "title": "SEO Head",
    "dates": "Jul 2022 – Oct 2023",
    "organization": "Gya Labs, Hong Kong",
    "facts": [
      "Built SEO automation and marketing tools with the team. Grew monthly organic traffic from 3,000 to 80,000 visits in six months.",
      "Connected CRM and marketing platforms to segment customers and built Tableau dashboards to track search performance and engagement.",
      "Conducted comprehensive technical SEO audits for essential oil websites.",
      "Collaborated with cross-functional teams to integrate SEO best practices."
    ]
  },
  {
    "title": "SEO Lead",
    "dates": "May 2020 – Jul 2022",
    "organization": "Aphex Media, Malta",
    "facts": [
      "Analyzed customer journeys and optimized funnels, reducing abandonment by 25%.",
      "Led SEO for online casinos, adult entertainment, SaaS and mental health websites. Analyzed international competitors and automated customer follow-ups.",
      "Optimized website content and meta tags, resulting in a 25% increase in organic traffic.",
      "Implemented technical SEO improvements, resulting in a 15% increase in website performance."
    ]
  },
  {
    "title": "SEO Head",
    "dates": "Jan 2018 – May 2020",
    "organization": "Latched INC, Canada",
    "facts": [
      "Worked in CBD and drug niches, leading a team of SEO specialists.",
      "Increased organic traffic by 30% through effective roadmap implementation.",
      "Improved technical SEO across all company websites, resulting in 20% better performance."
    ]
  },
  {
    "title": "Senior SEO Manager",
    "dates": "Jan 2017 – Dec 2017",
    "organization": "Pearl Like Technology, India",
    "facts": [
      "Implemented on-page and off-page SEO strategies, resulting in a 25% increase in organic search traffic.",
      "Conducted keyword research, competitor analysis, and website audits to identify optimization opportunities.",
      "Optimized website content, meta tags, and headings for improved organic visibility and user experience.",
      "Monitored and reported on key SEO metrics, providing regular performance updates to clients.",
      "Collaborated with development teams to implement technical SEO recommendations.",
      "Executed link-building campaigns to enhance website authority and increase organic rankings."
    ]
  },
  {
    "title": "Junior SEO Manager",
    "dates": "Dec 2015 – Dec 2016",
    "organization": "Pearl Like Technology, Indore, Madhya Pradesh, India",
    "facts": [
      "Specialized in outreach services, healthcare, e-commerce, and backlink building.",
      "Assisted in keyword research and on-page optimization for various client websites.",
      "Contributed to content optimization strategies to improve search engine rankings."
    ]
  },
  {
    "title": "Assistant SEO Manager",
    "dates": "Aug 2013 – Jan 2015",
    "organization": "Ebuzznet, India",
    "facts": [
      "Conducted keyword research to guide content teams.",
      "Prepared content briefs and coached content teams on creating SEO-optimized content.",
      "Kept pace with SEO, search engine, social media, and internet marketing industry trends.",
      "Gained expertise in XML Sitemaps and technical SEO fundamentals."
    ]
  }
];

export function CareerTimeline() {
  return <section id="experience" className="growth">
    <div className="g-wrap g-band">
      <div className="g-label">Career timeline</div><h2>From SEO to growth marketing and automation</h2>
      <div className="career">
        {roles.map(({title, dates, organization, facts}, i) =>
          <details key={dates} open={i===0}>
            <summary><span>{dates}</span><div><strong>{title}</strong><p>{organization}</p></div><ChevronDown size={20}/></summary>
            <ul>{facts.map(fact=><li key={fact}>{fact}</li>)}</ul>
          </details>
        )}
      </div>
    </div>
  </section>;
}
