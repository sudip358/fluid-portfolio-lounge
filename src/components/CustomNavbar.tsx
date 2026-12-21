
import { useState } from "react";
import { HashLink } from "react-router-hash-link";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Menu, X } from "lucide-react";

export function CustomNavbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === "/";
  
  const sections = [
    { href: '#why', label: 'Why me' },
    { href: '#plan', label: '90 days' },
    { href: '#lab', label: 'AI Lab' },
    { href: '#architecture', label: 'Stack' },
    { href: '#skills', label: 'Expertise' },
    { href: '#products', label: 'Products' },
    { href: '#projects', label: 'Case studies' },
    { href: '#experience', label: 'Experience' },
    { href: '#contact', label: 'Hire me' },
  ];
  
  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container px-3 md:px-7 flex h-16 items-center justify-between">
        <div className="flex gap-6 md:gap-10">
          <Link to="/" className="flex items-center space-x-2 font-bold">
            <span className="text-sm sm:text-base">Sudip Kumar</span>
          </Link>
          
          <nav className="hidden xl:flex gap-5 items-center">
            {sections.map((section) => (
              <HashLink
                key={section.href}
                to={isHomePage ? section.href : `/${section.href}`}
                className="inline-flex min-h-11 items-center text-sm font-medium transition-colors hover:text-primary text-muted-foreground"
                smooth={isHomePage}
              >
                {section.label}
              </HashLink>
            ))}
          </nav>
        </div>
        
        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          <a className="hire-button" href="/meet" target="_blank" rel="noopener noreferrer" onClick={() => setIsMenuOpen(false)}>Book a Call</a>
          <ThemeToggle />
          <Button
            variant="ghost"
            className="xl:hidden"
            onClick={toggleMenu}
            aria-label="Toggle Menu" aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </Button>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="xl:hidden bg-background border-b">
          <nav className="container py-2 flex flex-col max-h-[70vh] overflow-y-auto">
            {sections.map((section) => (
              <HashLink
                key={section.href}
                to={isHomePage ? section.href : `/${section.href}`}
                className="inline-flex min-h-11 items-center text-sm font-medium transition-colors hover:text-primary text-muted-foreground"
                onClick={() => setIsMenuOpen(false)}
                smooth={isHomePage}
              >
                {section.label}
              </HashLink>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}