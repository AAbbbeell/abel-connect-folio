import { Button } from "@/components/ui/button";
import { Mail, Phone, Linkedin, Twitter, Instagram, Download } from "lucide-react";
import heroPortrait from "@/assets/hero-portrait.jpg";

export const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-background via-background to-card">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-accent-blue/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 w-60 h-60 bg-accent-purple/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '4s' }}></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-8 animate-slideInUp">
            <div className="space-y-4">
              <p className="text-primary font-semibold text-lg">Hi there! 👋</p>
              <h1 className="text-5xl lg:text-7xl font-bold bg-gradient-to-r from-foreground via-primary to-accent-blue bg-clip-text text-transparent leading-tight">
                I'm Emeku Abel
              </h1>
              <h2 className="text-2xl lg:text-3xl font-semibold text-muted-foreground">
                Front-End Developer
              </h2>
            </div>
            
            <p className="text-lg text-muted-foreground leading-relaxed max-w-lg">
              I am outgoing, dedicated, and open-minded. I get across people and adjust to changes with ease. 
              I believe that a person should work on developing their professional skills and learning new things all the time.
            </p>

            {/* Contact Info */}
            <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-primary" />
                <span>emekuabel@gmail.com</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-primary" />
                <span>+234-814-387-1768</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-4">
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-primary to-primary-glow hover:from-primary-glow hover:to-primary transition-all duration-300 shadow-lg hover:shadow-xl group"
              >
                <Mail className="mr-2 h-4 w-4 group-hover:scale-110 transition-transform" />
                Get In Touch
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="border-primary/30 hover:border-primary hover:bg-primary/10 transition-all duration-300"
              >
                <Download className="mr-2 h-4 w-4" />
                Download CV
              </Button>
            </div>

            {/* Social Links */}
            <div className="flex gap-4">
              <Button variant="ghost" size="icon" className="hover:bg-primary/10 hover:text-primary transition-all duration-300 hover:scale-110">
                <Linkedin className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="hover:bg-primary/10 hover:text-primary transition-all duration-300 hover:scale-110">
                <Twitter className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="hover:bg-primary/10 hover:text-primary transition-all duration-300 hover:scale-110">
                <Instagram className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Portrait */}
          <div className="relative lg:order-2 animate-fadeIn" style={{ animationDelay: '0.3s' }}>
            <div className="relative">
              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent-blue rounded-2xl blur-2xl opacity-30 animate-glow"></div>
              
              {/* Main image container */}
              <div className="relative bg-gradient-to-br from-card to-background rounded-2xl p-1 shadow-2xl">
                <img 
                  src={heroPortrait} 
                  alt="Emeku Abel - Front-End Developer" 
                  className="w-full h-auto rounded-2xl object-cover shadow-xl"
                />
              </div>
              
              {/* Floating elements */}
              <div className="absolute -top-6 -right-6 w-12 h-12 bg-primary rounded-full flex items-center justify-center animate-float shadow-lg">
                <span className="text-white font-bold">2+</span>
              </div>
              <div className="absolute -bottom-6 -left-6 w-16 h-16 bg-accent-blue rounded-full flex items-center justify-center animate-float shadow-lg" style={{ animationDelay: '1s' }}>
                <span className="text-white font-bold text-sm">Years</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};