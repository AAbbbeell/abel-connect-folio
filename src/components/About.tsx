import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, User, Globe, Briefcase } from "lucide-react";

export const About = () => {
  const details = [
    { icon: User, label: "Gender", value: "Male" },
    { icon: Globe, label: "Language", value: "English" },
    { icon: Briefcase, label: "Work", value: "Front-End Developer" },
    { icon: MapPin, label: "Location", value: "Nigeria" },
  ];

  const skills = [
    { name: "Web Development", level: 95 },
    { name: "React & TypeScript", level: 90 },
    { name: "UI/UX Design", level: 85 },
    { name: "Responsive Design", level: 95 },
    { name: "JavaScript", level: 90 },
    { name: "CSS & Tailwind", level: 95 },
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-b from-background to-card/20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4 border-primary/30 text-primary">
            About Me
          </Badge>
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 bg-gradient-to-r from-foreground to-primary bg-clip-text text-transparent">
            Developer's Mindset
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            A passionate developer who believes in continuous learning and building beautiful, 
            functional web experiences that make a difference.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Personal Details */}
          <div className="space-y-8 animate-slideInUp">
            <Card className="p-8 bg-gradient-to-br from-card to-background border-border/50 shadow-xl hover:shadow-2xl transition-all duration-300">
              <h3 className="text-2xl font-bold mb-6 text-foreground">Personal Details</h3>
              <div className="grid gap-6">
                {details.map((detail, index) => (
                  <div key={index} className="flex items-center gap-4 group">
                    <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                      <detail.icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">{detail.label}</p>
                      <p className="font-semibold text-foreground">{detail.value}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-8 pt-6 border-t border-border/50">
                <p className="text-muted-foreground mb-2">Status</p>
                <Badge className="bg-primary/10 text-primary border-primary/30">
                  Available for Freelance
                </Badge>
              </div>
            </Card>
          </div>

          {/* Skills */}
          <div className="space-y-8 animate-slideInUp" style={{ animationDelay: '0.2s' }}>
            <Card className="p-8 bg-gradient-to-br from-card to-background border-border/50 shadow-xl hover:shadow-2xl transition-all duration-300">
              <h3 className="text-2xl font-bold mb-6 text-foreground">Technical Skills</h3>
              <div className="space-y-6">
                {skills.map((skill, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-medium text-foreground">{skill.name}</span>
                      <span className="text-sm text-primary font-semibold">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-primary to-primary-glow rounded-full transition-all duration-1000 ease-out"
                        style={{ 
                          width: `${skill.level}%`,
                          animationDelay: `${index * 0.1}s`
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4">
              <Card className="p-6 text-center bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20 hover:border-primary/40 transition-all duration-300 group">
                <div className="text-3xl font-bold text-primary group-hover:scale-110 transition-transform">2+</div>
                <div className="text-sm text-muted-foreground">Years Experience</div>
              </Card>
              <Card className="p-6 text-center bg-gradient-to-br from-accent-blue/5 to-accent-blue/10 border-accent-blue/20 hover:border-accent-blue/40 transition-all duration-300 group">
                <div className="text-3xl font-bold text-accent-blue group-hover:scale-110 transition-transform">30+</div>
                <div className="text-sm text-muted-foreground">Happy Clients</div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};