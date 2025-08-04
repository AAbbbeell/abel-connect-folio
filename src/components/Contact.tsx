import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Mail, Phone, MapPin, Linkedin, Twitter, Instagram, Send, Clock } from "lucide-react";

export const Contact = () => {
  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "emekuabel@gmail.com",
      href: "mailto:emekuabel@gmail.com",
      color: "text-primary"
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+234-814-387-1768",
      href: "tel:+2348143871768",
      color: "text-accent-blue"
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Nigeria",
      href: "#",
      color: "text-accent-purple"
    }
  ];

  const socialLinks = [
    {
      icon: Linkedin,
      label: "LinkedIn",
      username: "Emeku Abel",
      href: "https://linkedin.com/in/emeku-abel",
      color: "hover:text-blue-500"
    },
    {
      icon: Twitter,
      label: "Twitter/X",
      username: "@abconnect__",
      href: "https://twitter.com/abconnect__",
      color: "hover:text-black dark:hover:text-white"
    },
    {
      icon: Instagram,
      label: "Instagram",
      username: "@abconnect__",
      href: "https://instagram.com/abconnect__",
      color: "hover:text-pink-500"
    }
  ];

  return (
    <section id="contact" className="py-20 bg-gradient-to-b from-background to-card/20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4 border-primary/30 text-primary">
            Get In Touch
          </Badge>
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 bg-gradient-to-r from-foreground to-primary bg-clip-text text-transparent">
            Let's Work Together
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Ready to bring your ideas to life? I'm always excited to work on new projects and collaborate with amazing people.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Information */}
          <div className="space-y-8 animate-slideInUp">
            <Card className="p-8 bg-gradient-to-br from-card to-background border-border/50 shadow-xl hover:shadow-2xl transition-all duration-300">
              <h3 className="text-2xl font-bold mb-6 text-foreground">Contact Information</h3>
              
              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <a
                    key={index}
                    href={info.href}
                    className="flex items-center gap-4 p-4 rounded-lg hover:bg-muted/50 transition-all duration-300 group"
                  >
                    <div className={`p-3 bg-muted rounded-lg group-hover:scale-110 transition-transform ${info.color}`}>
                      <info.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">{info.label}</p>
                      <p className="font-semibold text-foreground group-hover:text-primary transition-colors">
                        {info.value}
                      </p>
                    </div>
                  </a>
                ))}
              </div>

              <div className="mt-8 pt-6 border-t border-border/50">
                <div className="flex items-center gap-2 text-muted-foreground mb-4">
                  <Clock className="h-4 w-4" />
                  <span className="text-sm">Response Time</span>
                </div>
                <Badge className="bg-primary/10 text-primary border-primary/30">
                  Usually within 24 hours
                </Badge>
              </div>
            </Card>

            {/* Social Links */}
            <Card className="p-8 bg-gradient-to-br from-card to-background border-border/50 shadow-xl hover:shadow-2xl transition-all duration-300">
              <h3 className="text-2xl font-bold mb-6 text-foreground">Follow Me</h3>
              
              <div className="space-y-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center gap-4 p-4 rounded-lg hover:bg-muted/50 transition-all duration-300 group ${social.color}`}
                  >
                    <div className="p-3 bg-muted rounded-lg group-hover:scale-110 transition-transform">
                      <social.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">{social.label}</p>
                      <p className="font-semibold text-foreground group-hover:text-inherit transition-colors">
                        {social.username}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            </Card>
          </div>

          {/* CTA Section */}
          <div className="space-y-8 animate-slideInUp" style={{ animationDelay: '0.2s' }}>
            <Card className="p-8 bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20 shadow-xl hover:shadow-2xl transition-all duration-300">
              <h3 className="text-2xl font-bold mb-6 text-foreground">Ready to Start?</h3>
              
              <div className="space-y-6">
                <p className="text-muted-foreground leading-relaxed">
                  Whether you need a new website, want to improve your existing one, or have a 
                  completely different project in mind, I'd love to hear about it.
                </p>

                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span className="text-sm text-muted-foreground">Free consultation call</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span className="text-sm text-muted-foreground">Quick response time</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span className="text-sm text-muted-foreground">Competitive pricing</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span className="text-sm text-muted-foreground">Quality guaranteed</span>
                  </div>
                </div>

                <div className="pt-6 space-y-4">
                  <Button 
                    size="lg" 
                    className="w-full bg-gradient-to-r from-primary to-primary-glow hover:from-primary-glow hover:to-primary transition-all duration-300 shadow-lg hover:shadow-xl group"
                  >
                    <Send className="mr-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    Send Message
                  </Button>
                  
                  <Button 
                    variant="outline" 
                    size="lg"
                    className="w-full border-primary/30 hover:border-primary hover:bg-primary/10 transition-all duration-300"
                  >
                    Schedule a Call
                  </Button>
                </div>
              </div>
            </Card>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-4">
              <Card className="p-6 text-center bg-gradient-to-br from-accent-blue/5 to-accent-blue/10 border-accent-blue/20 hover:border-accent-blue/40 transition-all duration-300 group">
                <div className="text-2xl font-bold text-accent-blue group-hover:scale-110 transition-transform">50+</div>
                <div className="text-xs text-muted-foreground">Projects Completed</div>
              </Card>
              <Card className="p-6 text-center bg-gradient-to-br from-accent-purple/5 to-accent-purple/10 border-accent-purple/20 hover:border-accent-purple/40 transition-all duration-300 group">
                <div className="text-2xl font-bold text-accent-purple group-hover:scale-110 transition-transform">100%</div>
                <div className="text-xs text-muted-foreground">Client Satisfaction</div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};