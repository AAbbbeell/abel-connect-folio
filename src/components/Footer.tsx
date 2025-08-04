import { Button } from "@/components/ui/button";
import { Code, Mail, Phone, MapPin, Linkedin, Twitter, Instagram, Heart } from "lucide-react";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { href: "#home", label: "Home" },
    { href: "#about", label: "About" },
    { href: "#services", label: "Services" },
    { href: "#contact", label: "Contact" },
  ];

  const contactInfo = [
    { icon: Mail, text: "emekuabel@gmail.com", href: "mailto:emekuabel@gmail.com" },
    { icon: Phone, text: "+234-814-387-1768", href: "tel:+2348143871768" },
    { icon: MapPin, text: "Nigeria", href: "#" },
  ];

  const socialLinks = [
    { icon: Linkedin, href: "https://linkedin.com/in/emeku-abel", label: "LinkedIn" },
    { icon: Twitter, href: "https://twitter.com/abconnect__", label: "Twitter" },
    { icon: Instagram, href: "https://instagram.com/abconnect__", label: "Instagram" },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-gradient-to-b from-background to-card border-t border-border/50">
      <div className="container mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">
          {/* Brand Section */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-primary rounded-lg">
                <Code className="h-6 w-6 text-primary-foreground" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-primary to-accent-blue bg-clip-text text-transparent">
                ab connect
              </span>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              Passionate front-end developer creating beautiful, functional web experiences. 
              Let's build something amazing together.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social, index) => (
                <Button
                  key={index}
                  variant="ghost"
                  size="icon"
                  className="hover:bg-primary/10 hover:text-primary transition-all duration-300 hover:scale-110"
                  asChild
                >
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                  >
                    <social.icon className="h-5 w-5" />
                  </a>
                </Button>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-foreground">Quick Links</h3>
            <div className="space-y-3">
              {quickLinks.map((link, index) => (
                <button
                  key={index}
                  onClick={() => scrollToSection(link.href)}
                  className="block text-muted-foreground hover:text-primary transition-colors duration-300"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Services */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-foreground">Services</h3>
            <div className="space-y-3">
              <p className="text-muted-foreground hover:text-primary transition-colors duration-300 cursor-pointer">
                Web Development
              </p>
              <p className="text-muted-foreground hover:text-primary transition-colors duration-300 cursor-pointer">
                UI/UX Design
              </p>
              <p className="text-muted-foreground hover:text-primary transition-colors duration-300 cursor-pointer">
                Responsive Design
              </p>
              <p className="text-muted-foreground hover:text-primary transition-colors duration-300 cursor-pointer">
                Digital Marketing
              </p>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-foreground">Get In Touch</h3>
            <div className="space-y-4">
              {contactInfo.map((info, index) => (
                <a
                  key={index}
                  href={info.href}
                  className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors duration-300 group"
                >
                  <info.icon className="h-4 w-4 group-hover:scale-110 transition-transform" />
                  <span className="text-sm">{info.text}</span>
                </a>
              ))}
            </div>
            <div className="pt-4">
              <Button 
                onClick={() => scrollToSection("#contact")}
                className="w-full bg-gradient-to-r from-primary to-primary-glow hover:from-primary-glow hover:to-primary transition-all duration-300"
              >
                <Mail className="mr-2 h-4 w-4" />
                Start a Project
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-12 pt-8 border-t border-border/50">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>© {currentYear} Emeku Abel. Made with</span>
              <Heart className="h-4 w-4 text-red-500 fill-red-500" />
              <span>in Nigeria</span>
            </div>
            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <button className="hover:text-primary transition-colors">Privacy Policy</button>
              <button className="hover:text-primary transition-colors">Terms of Service</button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};