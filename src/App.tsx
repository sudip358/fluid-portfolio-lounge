import { Component, type ReactNode } from "react";
import { ScrollManager } from "@/components/ScrollManager";
import { SeoHead } from "@/components/SeoHead";
import { SplashCursor } from "@/components/ui/splash-cursor";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { Toaster } from "@/components/ui/sonner"; // Corrected typo here
import { ThemeProvider } from "next-themes";
import { CustomNavbar } from "@/components/CustomNavbar";
import CV from "@/pages/CV";
import Projects from "@/pages/Projects";
import CaseStudy from "@/pages/CaseStudy";

// A decorative canvas must never be able to unmount the portfolio.
class CursorBoundary extends Component<{ children: ReactNode }, { disabled: boolean }> {
  state = { disabled: false };
  static getDerivedStateFromError() { return { disabled: true }; }
  render() { return this.state.disabled ? null : this.props.children; }
}

// Everything inside the router. The build renders this with a static router (src/entry-server.tsx).
export function AppContent() {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <SeoHead />
      <ScrollManager />
      {typeof window !== "undefined" && window.matchMedia("(any-pointer: fine) and (prefers-reduced-motion: no-preference)").matches && <CursorBoundary><SplashCursor /></CursorBoundary>}
      <div className="min-h-screen flex flex-col">
        <CustomNavbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<CV />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/case-study/:id" element={<CaseStudy />} />
            <Route path="*" element={<section className="container py-24 text-center"><h1>Page not found</h1><Link to="/">Back to the portfolio</Link></section>} />
          </Routes>
        </main>
        <footer className="border-t py-6 md:py-0">
          <div className="container flex flex-col md:flex-row items-center justify-between gap-4 md:h-16">
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} Sudip Kumar. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <a href="https://www.linkedin.com/in/sudiip-kumr/" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                LinkedIn
              </a>
              <a href="https://github.com/sudip358" target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                GitHub
              </a>
              <a href="mailto:sudipkumar211@gmail.com" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Email
              </a>
            </div>
          </div>
        </footer>
      </div>
      <Toaster />
    </ThemeProvider>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
