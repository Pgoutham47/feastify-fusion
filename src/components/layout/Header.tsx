import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import logoLight from "@/assets/logo-light.png";
import logoDark from "@/assets/logo-dark.png";

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-border/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <img 
              src={logoLight} 
              alt="Cafe Bellicious" 
              className="h-10 w-auto dark:hidden"
            />
            <img 
              src={logoDark} 
              alt="Cafe Bellicious" 
              className="h-10 w-auto hidden dark:block"
            />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="/" className="text-foreground hover:text-saffron transition-colors">Home</a>
            <a href="/about" className="text-foreground hover:text-saffron transition-colors">About</a>
            <a href="/services" className="text-foreground hover:text-saffron transition-colors">Services</a>
            <a href="/menus" className="text-foreground hover:text-saffron transition-colors">Menus</a>
            <a href="/packages" className="text-foreground hover:text-saffron transition-colors">Packages</a>
            <a href="/gallery" className="text-foreground hover:text-saffron transition-colors">Gallery</a>
            <a href="/blog" className="text-foreground hover:text-saffron transition-colors">Blog</a>
            <a href="/contact" className="text-foreground hover:text-saffron transition-colors">Contact</a>
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-4">
            <a href="/corporate-portal">
              <Button variant="outline-warm" size="sm">
                Corporate Portal
              </Button>
            </a>
            <a href="/book-now">
              <Button variant="hero" size="sm">
                Book Now
              </Button>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden p-2 text-foreground hover:text-saffron transition-colors"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <nav className="py-4 space-y-4">
              <a href="/" className="block w-full text-left px-4 py-2 text-foreground hover:text-saffron transition-colors">Home</a>
              <a href="/about" className="block w-full text-left px-4 py-2 text-foreground hover:text-saffron transition-colors">About</a>
              <a href="/services" className="block w-full text-left px-4 py-2 text-foreground hover:text-saffron transition-colors">Services</a>
              <a href="/menus" className="block w-full text-left px-4 py-2 text-foreground hover:text-saffron transition-colors">Menus</a>
              <a href="/packages" className="block w-full text-left px-4 py-2 text-foreground hover:text-saffron transition-colors">Packages</a>
              <a href="/gallery" className="block w-full text-left px-4 py-2 text-foreground hover:text-saffron transition-colors">Gallery</a>
              <a href="/blog" className="block w-full text-left px-4 py-2 text-foreground hover:text-saffron transition-colors">Blog</a>
              <a href="/contact" className="block w-full text-left px-4 py-2 text-foreground hover:text-saffron transition-colors">Contact</a>
              <div className="px-4 pt-4 space-y-2">
                <a href="/corporate-portal" className="block">
                  <Button variant="outline-warm" size="sm" className="w-full">
                    Corporate Portal
                  </Button>
                </a>
                <a href="/book-now" className="block">
                  <Button variant="hero" size="sm" className="w-full">
                    Book Now
                  </Button>
                </a>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};