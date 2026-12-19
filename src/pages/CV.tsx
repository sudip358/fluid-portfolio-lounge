import { Growth } from "@/components/Growth";
import { PageTransition } from "@/components/PageTransition";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Download, Mail, Phone, MapPin, Linkedin, Send, ArrowRight, ExternalLink, Github } from "lucide-react"; // Ignoring errors for this import as requested
import React, { useState, useRef } from "react"; // Import useState and useRef
import Autoplay from "embla-carousel-autoplay";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"; // Assuming this path is correct
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogCancel, // Use Cancel for a simple close action
} from "@/components/ui/alert-dialog"; // Import AlertDialog components
import emailjs from '@emailjs/browser';
import { toast } from "sonner"; // Import toast for feedback

// Define ProjectCard component locally within CV.tsx
const ProjectCard = ({
  title,
  description,
  tags,
  imageUrl,
  liveUrl = "#",
  githubUrl = "#",
  caseStudyUrl = "#"
}) => {
  return (
    // Added h-full for consistent height within carousel item
    <div className="neo-blur rounded-xl overflow-hidden transition-all duration-300 hover-scale h-full flex flex-col">
      <div className="aspect-[8/5] shrink-0 overflow-hidden">
        <img
          src={imageUrl}
          alt={`${title}: organic traffic, leads and cost per acquisition summary`}
          className="w-full h-full object-contain"
        />
      </div>
      {/* Added flex-grow to push buttons to the bottom */}
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-semibold mb-2">{title}</h3>
        <p className="text-muted-foreground text-sm mb-4">{description}</p>

        <div className="flex flex-wrap gap-2 mb-6">
          {tags.map((tag, index) => (
            <span
              key={index}
              className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary"
            >
              {tag}
            </span>
          ))}
        </div>
        
        {/* Adding View Case Study button */}
        <div className="mt-auto flex flex-wrap gap-2">
          {liveUrl !== "#" && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <ExternalLink className="h-4 w-4" />
              <span>Live Demo</span>
            </a>
          )}
          
          <a
            href={caseStudyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/90 px-3 py-1.5 rounded-md transition-colors"
          >
            <ExternalLink className="h-4 w-4 mr-1" />
            View Case Study
          </a>
        </div>
      </div>
    </div>
  );
};


const CV = () => {
  // EmailJS Form State & Handler
  const form = useRef<HTMLFormElement>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessDialog, setShowSuccessDialog] = useState(false); // State for success dialog

  const sendEmail = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); // Prevent default page reload
    setIsSubmitting(true);

    if (!form.current) {
      toast.error("Form reference not found. Please try again.");
      setIsSubmitting(false);
      return;
    }

    // Use your EmailJS credentials here
    const serviceID = 'service_yocc99m';
    const templateID = 'template_by403bc';
    const publicKey = 'e3b2niNHadD7KIOc-';

    emailjs.sendForm(serviceID, templateID, form.current, publicKey)
      .then((result) => {
          console.log('EmailJS Success:', result.text);
          // toast.success("Message sent successfully!"); // Remove toast
          setShowSuccessDialog(true); // Show the success dialog instead
          // Clear form fields
          setName('');
          setEmail('');
          setSubject('');
          setMessage('');
      }, (error) => {
          console.error('EmailJS Error:', error.text);
          toast.error("Failed to send message. Please try again later.");
      })
      .finally(() => {
        setIsSubmitting(false);
      });
  };

  // Initialize Autoplay plugin
  const plugin = React.useRef(
    Autoplay({ delay: 1500, stopOnInteraction: true })
  );

  // Define projects data locally
  const projects = [
    {
      title: "E-commerce SEO Optimization",
      description: "Complete SEO strategy and implementation for a health essentials e-commerce platform.",
      tags: ["SEO", "E-commerce", "Content Strategy"],
      imageUrl: "/reports/e-commerce-seo.svg",
      caseStudyUrl: "/case-study/e-commerce-seo"
    },
    {
      title: "Casino Site Ranking System",
      description: "Developed a comprehensive ranking system and link building strategy for a gaming platform.",
      tags: ["SEO", "Casino", "Link Building"],
      imageUrl: "/reports/casino-ranking.svg",
      caseStudyUrl: "/case-study/casino-ranking"
    },
    {
      title: "CBD Product Platform",
      description: "Technical SEO and content optimization for a CBD product company.",
      tags: ["SEO", "CBD", "Technical SEO"],
      imageUrl: "/reports/cbd-platform.svg",
      caseStudyUrl: "/case-study/cbd-platform"
    },
    {
      title: "Essential Oils Website",
      description: "Complete SEO audit and strategy implementation for an essential oils company.",
      tags: ["SEO", "Health", "Content Marketing"],
      imageUrl: "/reports/essential-oils.svg",
      caseStudyUrl: "/case-study/essential-oils"
    },
    {
      title: "Mental Health Platform",
      description: "SEO and content strategy for a mental health resources website.",
      tags: ["SEO", "Mental Health", "Content"],
      imageUrl: "/reports/mental-health.svg",
      caseStudyUrl: "/case-study/mental-health"
    },
    {
      title: "PR Link Building Campaign",
      description: "Executed PR link-building campaigns, securing high-authority backlinks from publications.",
      tags: ["SEO", "PR", "Link Building"],
      imageUrl: "/reports/pr-link-building.svg",
      caseStudyUrl: "/case-study/pr-link-building"
    },
    {
      title: "Programmatic SEO",
      description: "Leveraging automation and data to scale SEO efforts across large websites.",
      tags: ["SEO", "Programmatic", "Automation"],
      imageUrl: "/reports/programmatic-seo.svg",
      caseStudyUrl: "/case-study/programmatic-seo"
    },
    {
      title: "Shopify SEO",
      description: "Optimizing Shopify stores for search engines to drive organic traffic and sales.",
      tags: ["SEO", "Shopify", "E-commerce"],
      imageUrl: "/reports/shopify-seo.svg",
      caseStudyUrl: "/case-study/shopify-seo"
    },
    {
      title: "B2B SEO",
      description: "Developing SEO strategies tailored for B2B companies to attract qualified leads.",
      tags: ["SEO", "B2B", "Lead Generation"],
      imageUrl: "/reports/b2b-seo.svg",
      caseStudyUrl: "/case-study/b2b-seo"
    },
  ];

  return (
    <PageTransition>
      <Growth />
      {/* Projects Section */}
      <section id="projects" className="bg-secondary/30">
        <div className="container max-w-6xl mx-auto px-6 py-24">
          <div className="space-y-12">
            <div className="space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight">SEO case studies</h2>
              <p className="text-xl text-muted-foreground max-w-2xl">
                <a href="/projects" className="underline">Explore all nine case studies →</a>
              </p>
            </div>

            {/* Replaced grid with Carousel */}
            <Carousel
              plugins={[plugin.current]}
              className="w-full"
              onMouseEnter={plugin.current.stop}
              onMouseLeave={plugin.current.reset}
              opts={{
                align: "start",
                loop: true, // Enable looping
              }}
            >
              <CarouselContent className="-ml-4">
                {projects.map((project, index) => (
                  // Added responsive basis classes and padding
                  <CarouselItem key={index} className="pl-4 basis-full md:basis-1/2 lg:basis-1/3">
                    <div className="p-1 h-full"> {/* Added h-full for consistent item height */}
                      <ProjectCard {...project} />
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              {/* Added Previous/Next buttons, hidden on small screens */}
              <CarouselPrevious className="absolute left-[-50px] top-1/2 -translate-y-1/2 hidden md:inline-flex" />
              <CarouselNext className="absolute right-[-50px] top-1/2 -translate-y-1/2 hidden md:inline-flex" />
            </Carousel>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience">
        <div className="container max-w-5xl mx-auto px-6 py-24">
          <div className="space-y-12">
            <div className="space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Work Experience</h2>
              <p className="text-xl text-muted-foreground max-w-2xl">
                I started in search in 2013. Today I lead teams and build automated marketing workflows.
              </p>
            </div>

            <div className="space-y-8">
              <div className="neo-blur p-6 rounded-xl">
                <div className="flex flex-wrap justify-between mb-2">
                  <h3 className="font-medium">Team Lead</h3>
                  <p className="text-sm text-muted-foreground">10/2023 - Current</p>
                </div>
                <p className="text-sm text-muted-foreground mb-2">Confidential, United States</p>
                <ul className="space-y-1 text-sm">
                  <li>• Led a cross-functional SEO team, managing writers, developers, and SEO specialists</li>
                  <li>• Managed SEO automation & reporting, leveraging tools like Google Analytics, Ahrefs, SEMrush</li>
                  <li>• Executed PR link-building campaigns, securing high-authority backlinks from top-tier publications</li>
                </ul>
              </div>
              
              <div className="neo-blur p-6 rounded-xl">
                <div className="flex flex-wrap justify-between mb-2">
                  <h3 className="font-medium">SEO Head</h3>
                  <p className="text-sm text-muted-foreground">07/2022 - 10/2023</p>
                </div>
                <p className="text-sm text-muted-foreground mb-2">Gyalabs.com, Hong Kong</p>
                <ul className="space-y-1 text-sm">
                  <li>• Conducted comprehensive technical SEO audits for essential oil websites</li>
                  <li>• Collaborated with cross-functional teams to integrate SEO best practices</li>
                </ul>
              </div>
              
              <div className="neo-blur p-6 rounded-xl">
                <div className="flex flex-wrap justify-between mb-2">
                  <h3 className="font-medium">SEO Lead</h3>
                  <p className="text-sm text-muted-foreground">05/2020 - 07/2022</p>
                </div>
                <p className="text-sm text-muted-foreground mb-2">Aphex Media, Malta</p>
                <ul className="space-y-1 text-sm">
                  <li>• Worked in Casino, Mental Health, Adult niches, deploying PBN and Rank Tracker systems</li>
                  <li>• Optimized website content and meta tags, resulting in a 25% increase in organic traffic</li>
                  <li>• Implemented technical SEO improvements, resulting in a 15% increase in website performance</li>
                </ul>
              </div>
              
              <div className="neo-blur p-6 rounded-xl">
                <div className="flex flex-wrap justify-between mb-2">
                  <h3 className="font-medium">SEO Head</h3>
                  <p className="text-sm text-muted-foreground">01/2018 - 05/2020</p>
                </div>
                <p className="text-sm text-muted-foreground mb-2">Latched INC, Canada</p>
                <ul className="space-y-1 text-sm">
                  <li>• Worked in CBD and drug niches, leading a team of SEO specialists</li>
                  <li>• Increased organic traffic by 30% through effective roadmap implementation</li>
                  <li>• Improved technical SEO across all company websites, resulting in 20% better performance</li>
                </ul>
              </div>

              <div className="neo-blur p-6 rounded-xl">
                <div className="flex flex-wrap justify-between mb-2">
                  <h3 className="font-medium">Senior SEO Manager</h3>
                  <p className="text-sm text-muted-foreground">12/2016 - 12/2017 · 1 yr 1 mo</p>
                </div>
                <p className="text-sm text-muted-foreground mb-2">Pearl Like Technology, India</p>
                <ul className="space-y-1 text-sm">
                  <li>• Implemented on-page and off-page SEO strategies, resulting in a 25% increase in organic search traffic</li>
                  <li>• Conducted keyword research, competitor analysis, and website audits to identify optimization opportunities</li>
                  <li>• Optimized website content, meta tags, and headings for improved organic visibility and user experience</li>
                  <li>• Monitored and reported on key SEO metrics, providing regular performance updates to clients</li>
                  <li>• Collaborated with development teams to implement technical SEO recommendations</li>
                  <li>• Executed link-building campaigns to enhance website authority and increase organic rankings</li>
                </ul>
              </div>

              <div className="neo-blur p-6 rounded-xl">
                <div className="flex flex-wrap justify-between mb-2">
                  <h3 className="font-medium">Jr Search Engine Optimization Expert</h3>
                  <p className="text-sm text-muted-foreground">02/2015 - 12/2016 · 1 yr 11 mos</p>
                </div>
                <p className="text-sm text-muted-foreground mb-2">Pearl Like Technology, Indore, Madhya Pradesh, India</p>
                <ul className="space-y-1 text-sm">
                  <li>• Specialized in outreach services, healthcare, e-commerce, and backlink building</li>
                  <li>• Assisted in keyword research and on-page optimization for various client websites</li>
                  <li>• Contributed to content optimization strategies to improve search engine rankings</li>
                </ul>
              </div>

              <div className="neo-blur p-6 rounded-xl">
                <div className="flex flex-wrap justify-between mb-2">
                  <h3 className="font-medium">Assistant Search Engine Optimization Manager</h3>
                  <p className="text-sm text-muted-foreground">08/2013 - 01/2015 · 1 yr 6 mos</p>
                </div>
                <p className="text-sm text-muted-foreground mb-2">Ebuzznet, India</p>
                <ul className="space-y-1 text-sm">
                  <li>• Conducted keyword research to guide content teams</li>
                  <li>• Prepared content briefs and coached content teams on creating SEO-optimized content</li>
                  <li>• Kept pace with SEO, search engine, social media, and internet marketing industry trends</li>
                  <li>• Gained expertise in XML Sitemaps and technical SEO fundamentals</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education">
        <div className="container max-w-5xl mx-auto px-6 py-24">
          <div className="space-y-12">
            <div className="space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Education</h2>
              <p className="text-xl text-muted-foreground max-w-2xl">
                Academic background in Computer Science and Engineering.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="neo-blur p-6 rounded-xl">
                <div className="flex flex-wrap justify-between mb-2">
                  <h3 className="font-medium">Master of Engineering</h3>
                  <p className="text-sm text-muted-foreground">2013-2015</p>
                </div>
                <p className="text-sm text-muted-foreground mb-2">Computer Science and Engineering - Mumbai University</p>
                <p className="text-sm">
                  Specialized in data analytics and digital marketing applications, laying the groundwork for my SEO career.
                </p>
              </div>
              
              <div className="neo-blur p-6 rounded-xl">
                <div className="flex flex-wrap justify-between mb-2">
                  <h3 className="font-medium">Bachelor of Engineering</h3>
                  <p className="text-sm text-muted-foreground">2008-2013</p>
                </div>
                <p className="text-sm text-muted-foreground mb-2">Computer Science and Engineering - Mumbai University</p>
                <p className="text-sm">
                  Core computer science fundamentals with electives in web development and digital communications.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact">
        <div className="container max-w-5xl px-6 py-24">
          <div className="flex flex-col space-y-6">
            <div className="text-center mb-10">
              <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4">Get in Touch</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Hiring for a growth role or looking to automate a marketing workflow? Tell me what you’re working on.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="col-span-1">
                <div className="space-y-6">
                  <Card className="p-6">
                    <div className="flex flex-col space-y-4">
                      <div className="flex items-center space-x-3">
                        <Mail className="h-5 w-5 text-primary" />
                        <p>sudipkumar211@gmail.com</p>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Phone className="h-5 w-5 text-primary" />
                        <p>+91 8180861312</p>
                      </div>
                      <div className="flex items-center space-x-3">
                        <MapPin className="h-5 w-5 text-primary" />
                        <p>Mumbai, India</p>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Linkedin className="h-5 w-5 text-primary" />
                        <a href="https://www.linkedin.com/in/sudiip-kumr/" className="hover:underline">linkedin.com/in/sudiip-kumr</a>
                      </div>
                    </div>
                  </Card>
                </div>
              </div>

              <div className="col-span-2">
                <Card className="p-6">
                  <form ref={form} onSubmit={sendEmail} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label htmlFor="name" className="text-sm font-medium">Name</label>
                        <Input id="name" name="name" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} required />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="email" className="text-sm font-medium">Email</label>
                        <Input id="email" name="email" type="email" placeholder="Your email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="subject" className="text-sm font-medium">Subject</label>
                      <Input id="subject" name="subject" placeholder="How can I help you?" value={subject} onChange={(e) => setSubject(e.target.value)} required />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="message" className="text-sm font-medium">Message</label>
                      <Textarea id="message" name="message" rows={5} placeholder="Your message..." value={message} onChange={(e) => setMessage(e.target.value)} required />
                    </div>
                    <Button type="submit" disabled={isSubmitting} className="w-full md:w-auto flex items-center gap-2">
                      {isSubmitting ? 'Sending...' : 'Send Message'} <Send className="h-4 w-4" />
                    </Button>
                  </form>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Success Dialog */}
      <AlertDialog open={showSuccessDialog} onOpenChange={setShowSuccessDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Message Sent!</AlertDialogTitle>
            <AlertDialogDescription>
              Congrats! Your message has been sent successfully. Our team is now on it like a ninja! They'll reach out to you soon. Until then, put your feet up, relax, and maybe grab a snack – you’ve earned it!
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Close</AlertDialogCancel>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </PageTransition>
  );
};

export default CV;