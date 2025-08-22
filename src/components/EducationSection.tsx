import React from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { GraduationCap, Calendar, Award, ExternalLink } from 'lucide-react';

const EducationSection = () => {
  const education = {
    degree: "B.Tech in Artificial Intelligence and Data Science",
    institution: "Vishwakarma Institute of Technology",
    location: "Pune, Maharashtra",
    duration: "June 2022 - May 2026",
    cgpa: "8.08/10",
    status: "Currently Pursuing"
  };

  const certifications = [
    {
      title: "Data Science and Machine Learning Fundamentals",
      issuer: "Udemy",
      year: "2025",
      status: "Completed",
      category: "Data Science"
    },
    {
      title: "AWS Cloud Technical Essentials",
      issuer: "Coursera",
      year: "2025", 
      status: "Completed",
      category: "Cloud Computing"
    },
    {
      title: "Fundamentals of Deep Learning",
      issuer: "NVIDIA",
      year: "2024",
      status: "Completed",
      category: "Deep Learning"
    }
  ];

  const getCertificationColor = (category: string) => {
    switch (category) {
      case 'Data Science': return 'text-primary border-primary';
      case 'Cloud Computing': return 'text-accent border-accent';
      case 'Deep Learning': return 'text-secondary border-secondary';
      default: return 'text-primary border-primary';
    }
  };

  return (
    <section className="py-20 px-6 bg-background relative cyber-grid">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold text-gradient mb-6 font-mono">
            EDUCATION.log
          </h2>
          <div className="w-24 h-1 bg-gradient-neon mx-auto rounded-full"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Education */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-primary mb-6 font-mono flex items-center gap-3">
                <GraduationCap className="w-6 h-6" />
                &gt; ACADEMIC_RECORDS
              </h3>
              
              <Card className="project-card p-8">
                <div className="space-y-6">
                  <div className="flex items-start justify-between flex-wrap gap-4">
                    <div className="flex-1">
                      <h4 className="text-xl font-bold text-gradient font-mono mb-2">
                        {education.degree}
                      </h4>
                      <p className="text-lg text-foreground font-mono mb-1">
                        {education.institution}
                      </p>
                      <p className="text-muted-foreground font-mono text-sm">
                        {education.location}
                      </p>
                    </div>
                    <Badge className="text-accent border-accent font-mono">
                      {education.status}
                    </Badge>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="project-card p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <Calendar className="w-4 h-4 text-primary" />
                        <span className="text-xs text-muted-foreground font-mono">DURATION</span>
                      </div>
                      <p className="font-mono text-sm text-foreground">{education.duration}</p>
                    </div>
                    <div className="project-card p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <Award className="w-4 h-4 text-accent" />
                        <span className="text-xs text-muted-foreground font-mono">CGPA</span>
                      </div>
                      <p className="font-mono text-sm text-foreground">{education.cgpa}</p>
                    </div>
                  </div>

                  <div className="border-t border-border pt-4">
                    <h5 className="text-sm font-bold text-secondary mb-3 font-mono">
                      &gt; SPECIALIZATIONS:
                    </h5>
                    <div className="flex flex-wrap gap-2">
                      {['Artificial Intelligence', 'Data Science', 'Machine Learning', 'Deep Learning'].map((spec, index) => (
                        <Badge key={index} variant="outline" className="neon-border bg-card/50 text-xs font-mono">
                          {spec}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </div>

          {/* Certifications */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-secondary mb-6 font-mono flex items-center gap-3">
                <Award className="w-6 h-6" />
                &gt; CERTIFICATIONS.array
              </h3>
              
              <div className="space-y-4">
                {certifications.map((cert, index) => (
                  <Card key={index} className="project-card p-6 hover:scale-105 transition-transform duration-300">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <h4 className="font-bold text-foreground font-mono mb-2 text-sm">
                          {cert.title}
                        </h4>
                        <p className="text-muted-foreground font-mono text-xs mb-1">
                          {cert.issuer}
                        </p>
                        <p className="text-muted-foreground font-mono text-xs">
                          {cert.year}
                        </p>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <Badge className={`${getCertificationColor(cert.category)} text-xs font-mono`}>
                          {cert.category}
                        </Badge>
                        <Badge variant="outline" className="text-xs font-mono">
                          {cert.status}
                        </Badge>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>

              <Card className="project-card p-6 mt-6">
                <div className="text-center">
                  <h4 className="font-bold text-primary mb-3 font-mono">
                    &gt; CONTINUOUS_LEARNING.status
                  </h4>
                  <p className="text-muted-foreground font-mono text-sm mb-4">
                    Actively pursuing additional certifications in AI, cloud computing, and emerging technologies.
                  </p>
                  <div className="flex justify-center">
                    <Badge className="text-accent border-accent font-mono animate-pulse">
                      Learning in Progress...
                    </Badge>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>

        {/* Academic Stats */}
        <div className="mt-16">
          <h3 className="text-xl font-bold text-gradient mb-8 text-center font-mono">
            &gt; ACADEMIC_PERFORMANCE.stats
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <Card className="project-card p-6 text-center">
              <div className="text-2xl font-bold text-primary mb-2">8.08</div>
              <div className="text-xs text-muted-foreground font-mono">CURRENT CGPA</div>
            </Card>
            <Card className="project-card p-6 text-center">
              <div className="text-2xl font-bold text-accent mb-2">4</div>
              <div className="text-xs text-muted-foreground font-mono">YEARS PROGRAM</div>
            </Card>
            <Card className="project-card p-6 text-center">
              <div className="text-2xl font-bold text-secondary mb-2">3</div>
              <div className="text-xs text-muted-foreground font-mono">CERTIFICATIONS</div>
            </Card>
            <Card className="project-card p-6 text-center">
              <div className="text-2xl font-bold text-primary mb-2">2026</div>
              <div className="text-xs text-muted-foreground font-mono">GRADUATION</div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EducationSection;