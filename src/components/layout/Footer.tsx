import { Button } from "@/components/ui/button";
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter } from "lucide-react";
import logoLight from "@/assets/logo-light.png";

export const Footer = () => {
  return (
    <footer className="bg-spice-brown text-white">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img 
                src={logoLight} 
                alt="Cafe Bellicious" 
                className="h-10 w-auto"
              />
            </div>
            <p className="text-white/80 mb-4 leading-relaxed">
              Bringing delicious flavors to every occasion with fresh, 
              quality ingredients and customizable menu options for events and corporate meals.
            </p>
            <div className="flex gap-4">
              <Button variant="ghost" size="icon" className="text-white/80 hover:text-saffron hover:bg-saffron/10">
                <Facebook className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" className="text-white/80 hover:text-saffron hover:bg-saffron/10">
                <Instagram className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" className="text-white/80 hover:text-saffron hover:bg-saffron/10">
                <Twitter className="w-5 h-5" />
              </Button>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-saffron">Our Services</h3>
            <ul className="space-y-3 text-white/80">
              <li><a href="/services" className="hover:text-saffron transition-colors">Wedding Catering</a></li>
              <li><a href="/services" className="hover:text-saffron transition-colors">Corporate Events</a></li>
              <li><a href="/services" className="hover:text-saffron transition-colors">Daily Office Meals</a></li>
              <li><a href="/services" className="hover:text-saffron transition-colors">Private Parties</a></li>
              <li><a href="/services" className="hover:text-saffron transition-colors">Festival Catering</a></li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-saffron">Quick Links</h3>
            <ul className="space-y-3 text-white/80">
              <li><a href="/about" className="hover:text-saffron transition-colors">About Us</a></li>
              <li><a href="/menus" className="hover:text-saffron transition-colors">Menu Gallery</a></li>
              <li><a href="/corporate-portal" className="hover:text-saffron transition-colors">Client Portal</a></li>
              <li><a href="/blog" className="hover:text-saffron transition-colors">Blog</a></li>
              <li><a href="/gallery" className="hover:text-saffron transition-colors">Gallery</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-saffron">Get In Touch</h3>
            <div className="space-y-4 text-white/80">
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-saffron" />
                <div>
                  <p>+91 98765 43210</p>
                  <p>+91 87654 32109</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-saffron" />
                <div>
                  <p>events@cafebellicious.com</p>
                  <p>corporate@cafebellicious.com</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-saffron mt-0.5" />
                <div>
                  <p>123 Spice Street, Food City</p>
                  <p>Mumbai, Maharashtra 400001</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/20 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/60 text-sm">
            © 2024 Cafe Bellicious. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-white/60">
            <a href="#" className="hover:text-saffron transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-saffron transition-colors">Terms & Conditions</a>
            <a href="#" className="hover:text-saffron transition-colors">Refund Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};