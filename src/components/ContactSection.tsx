import React from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Mail, Phone, MapPin, Linkedin, Github, FileText, Download } from 'lucide-react';

const ContactSection = () => {
  const contactInfo = [
    {
      icon: <Mail className="w-5 h-5" />,
      label: "Email",
      value: "adityaghurye123@gmail.com",
      action: () => window.open('mailto:adityaghurye123@gmail.com'),
      color: "text-primary"
    },
    {
      icon: <Phone className="w-5 h-5" />,
      label: "Phone",
      value: "+91-9356961639",
      action: () => window.open('tel:+919356961639'),
      color: "text-accent"
    },
    {
      icon: <MapPin className="w-5 h-5" />,
      label: "Location",
      value: "Pune, Maharashtra, India",
      action: () => window.open('https://maps.google.com/?q=Pune,Maharashtra,India'),
      color: "text-secondary"
    }
  ];

  const socialLinks = [
    {
      icon: <Linkedin className="w-5 h-5" />,
      label: "LinkedIn",
      url: "#", // Replace with actual LinkedIn URL
      color: "text-primary"
    },
    {
      icon: <Github className="w-5 h-5" />,
      label: "GitHub",
      url: "#", // Replace with actual GitHub URL
      color: "text-secondary"
    }
  ];

  const availabilityStatus = {
    status: "Available for Opportunities",
    type: "Full-time / Internship",
    startDate: "Immediate",
    preferences: ["AI/ML Projects", "Data Science", "Software Development", "Research"]
  };

  return (
    <section className="py-20 px-6 bg-gradient-dark relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold text-gradient mb-6 font-mono">
            CONTACT.init()
          </h2>
          <div className="w-24 h-1 bg-gradient-neon mx-auto rounded-full"></div>
          <p className="text-muted-foreground font-mono mt-6 text-lg">
            &gt; Ready to collaborate on innovative projects
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Contact Information */}
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-primary mb-6 font-mono">
                &gt; CONTACT_INFO.data
              </h3>
              
              <div className="grid md:grid-cols-2 gap-6">
                {contactInfo.map((contact, index) => (
                  <Card 
                    key={index} 
                    className="project-card p-6 hover:scale-105 transition-transform duration-300 cursor-pointer"
                    onClick={contact.action}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`${contact.color} p-3 rounded-lg neon-border bg-card/50`}>
                        {contact.icon}
                      </div>
                      <div className="flex-1">
                        <p className="text-xs text-muted-foreground font-mono mb-1">
                          {contact.label.toUpperCase()}
                        </p>
                        <p className="font-mono text-sm text-foreground break-all">
                          {contact.value}
                        </p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            {/* Social Links */}
            <div>
              <h3 className="text-2xl font-bold text-secondary mb-6 font-mono">
                &gt; SOCIAL_LINKS.json
              </h3>
              
              <div className="flex gap-4">
                {socialLinks.map((social, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    size="lg"
                    className="neon-border bg-transparent hover:bg-card/50 font-mono flex-1 md:flex-none"
                    onClick={() => window.open(social.url)}
                  >
                    <span className={social.color}>{social.icon}</span>
                    <span className="ml-2">{social.label}</span>
                  </Button>
                ))}
              </div>
            </div>

            {/* Resume Download */}
            <Card className="project-card p-8">
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div className="flex items-center gap-4">
                  <FileText className="w-8 h-8 text-accent" />
                  <div>
                    <h4 className="font-bold text-foreground font-mono">
                      RESUME.pdf
                    </h4>
                    <p className="text-sm text-muted-foreground font-mono">
                      Download my detailed resume
                    </p>
                  </div>
                </div>
                <Button 
                  className="bg-gradient-neon text-primary-foreground border-0 font-mono"
                  size="lg"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download CV
                </Button>
              </div>
            </Card>
          </div>

          {/* Availability Status */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-accent mb-6 font-mono">
                &gt; STATUS.check()
              </h3>
              
              <Card className="project-card p-8">
                <div className="space-y-6">
                  <div className="text-center">
                    <Badge className="text-accent border-accent font-mono mb-4 animate-pulse">
                      {availabilityStatus.status}
                    </Badge>
                    <div className="space-y-2 text-sm font-mono">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Type:</span>
                        <span className="text-foreground">{availabilityStatus.type}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Start:</span>
                        <span className="text-foreground">{availabilityStatus.startDate}</span>
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-border pt-4">
                    <h4 className="text-sm font-bold text-primary mb-3 font-mono">
                      &gt; INTERESTS:
                    </h4>
                    <div className="space-y-2">
                      {availabilityStatus.preferences.map((pref, index) => (
                        <Badge 
                          key={index}
                          variant="outline" 
                          className="neon-border bg-card/50 text-xs font-mono w-full justify-center py-2"
                        >
                          {pref}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>
            </div>

            {/* Quick Contact */}
            <Card className="project-card p-8">
              <h4 className="font-bold text-secondary mb-4 font-mono text-center">
                &gt; QUICK_CONTACT.exe
              </h4>
              <div className="space-y-3">
                <Button 
                  size="lg" 
                  className="w-full bg-gradient-cyber text-primary-foreground border-0 font-mono"
                  onClick={() => window.open('mailto:adityaghurye123@gmail.com?subject=Job Opportunity&body=Hi Aditya, I would like to discuss a potential opportunity with you.')}
                >
                  <Mail className="w-4 h-4 mr-2" />
                  Send Email
                </Button>
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="w-full neon-border bg-transparent text-accent hover:bg-accent/10 font-mono"
                  onClick={() => window.open('https://wa.me/919356961639')}
                >
                  <Phone className="w-4 h-4 mr-2" />
                  WhatsApp
                </Button>
              </div>
            </Card>

            {/* Response Time */}
            <Card className="project-card p-6">
              <div className="text-center">
                <h4 className="font-mono text-primary mb-2 text-sm">
                  &gt; RESPONSE_TIME:
                </h4>
                <div className="text-2xl font-bold text-accent mb-1">24h</div>
                <div className="text-xs text-muted-foreground font-mono">
                  Average response time
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-16 text-center">
          <Card className="project-card p-8">
            <div className="space-y-4">
              <h4 className="text-xl font-bold text-gradient font-mono">
                &gt; LET'S_BUILD_THE_FUTURE.together()
              </h4>
              <p className="text-muted-foreground font-mono max-w-2xl mx-auto">
                Whether you have a project in mind, want to collaborate, or just want to chat about AI and technology, 
                I'm always excited to connect with fellow innovators and industry professionals.
              </p>
              <div className="flex justify-center">
                <Badge className="text-primary border-primary font-mono animate-pulse">
                  Always Learning • Always Building • Always Innovating
                </Badge>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;