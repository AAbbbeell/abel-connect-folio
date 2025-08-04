import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Code, Palette, Smartphone, TrendingUp, Globe, Zap } from "lucide-react";

export const Services = () => {
  const services = [
    {
      icon: Code,
      title: "Web Development",
      description: "Building responsive and performant websites using modern technologies like React, TypeScript, and Tailwind CSS.",
      features: ["React & TypeScript", "Responsive Design", "Performance Optimization", "SEO Friendly"],
      color: "text-primary",
      bgColor: "bg-primary/10",
      borderColor: "border-primary/20"
    },
    {
      icon: Palette,
      title: "UI/UX Design",
      description: "Creating beautiful and intuitive user interfaces that provide excellent user experiences across all devices.",
      features: ["User Interface Design", "User Experience", "Prototyping", "Design Systems"],
      color: "text-accent-blue",
      bgColor: "bg-accent-blue/10",
      borderColor: "border-accent-blue/20"
    },
    {
      icon: Smartphone,
      title: "Responsive Design",
      description: "Ensuring your website looks beautiful and functions perfectly on all screen resolutions and devices.",
      features: ["Mobile-First Approach", "Cross-Browser Compatible", "Touch-Friendly", "Fast Loading"],
      color: "text-accent-purple",
      bgColor: "bg-accent-purple/10",
      borderColor: "border-accent-purple/20"
    },
    {
      icon: TrendingUp,
      title: "Digital Marketing",
      description: "Strategic digital marketing solutions to help grow your online presence and reach your target audience.",
      features: ["SEO Optimization", "Content Strategy", "Social Media", "Analytics"],
      color: "text-primary",
      bgColor: "bg-primary/10",
      borderColor: "border-primary/20"
    },
    {
      icon: Globe,
      title: "Web Consulting",
      description: "Expert guidance on web technologies, best practices, and strategies to achieve your digital goals.",
      features: ["Technology Consulting", "Performance Audit", "Code Review", "Strategy Planning"],
      color: "text-accent-blue",
      bgColor: "bg-accent-blue/10",
      borderColor: "border-accent-blue/20"
    },
    {
      icon: Zap,
      title: "Performance Optimization",
      description: "Optimizing websites for speed, accessibility, and search engine rankings to maximize user engagement.",
      features: ["Speed Optimization", "Core Web Vitals", "Accessibility", "SEO Enhancement"],
      color: "text-accent-purple",
      bgColor: "bg-accent-purple/10",
      borderColor: "border-accent-purple/20"
    }
  ];

  return (
    <section id="services" className="py-20 bg-gradient-to-b from-card/20 to-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4 border-primary/30 text-primary">
            Services
          </Badge>
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 bg-gradient-to-r from-foreground to-primary bg-clip-text text-transparent">
            What I Offer
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Comprehensive web development and digital solutions to help bring your ideas to life 
            and grow your online presence.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card 
              key={index}
              className={`p-8 bg-gradient-to-br from-card to-background ${service.borderColor} shadow-xl hover:shadow-2xl transition-all duration-300 group hover:scale-105 animate-slideInUp`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="space-y-6">
                {/* Icon */}
                <div className={`p-4 ${service.bgColor} rounded-xl w-fit group-hover:scale-110 transition-transform duration-300`}>
                  <service.icon className={`h-8 w-8 ${service.color}`} />
                </div>

                {/* Title and Description */}
                <div className="space-y-3">
                  <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </div>

                {/* Features */}
                <div className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center gap-2">
                      <div className={`w-1.5 h-1.5 rounded-full ${service.bgColor.replace('/10', '/60')}`}></div>
                      <span className="text-sm text-muted-foreground">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Hover effect */}
                <div className="pt-4 border-t border-border/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <p className="text-sm text-primary font-medium">Let's discuss your project →</p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <Card className="p-8 bg-gradient-to-r from-primary/5 to-accent-blue/5 border-primary/20 shadow-xl max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold mb-4 text-foreground">Ready to Start Your Project?</h3>
            <p className="text-muted-foreground mb-6">
              Let's work together to create something amazing that exceeds your expectations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Badge className="bg-primary/10 text-primary border-primary/30 px-4 py-2">
                Free Consultation
              </Badge>
              <Badge className="bg-accent-blue/10 text-accent-blue border-accent-blue/30 px-4 py-2">
                Quick Turnaround
              </Badge>
              <Badge className="bg-accent-purple/10 text-accent-purple border-accent-purple/30 px-4 py-2">
                Ongoing Support
              </Badge>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};