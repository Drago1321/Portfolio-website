import React from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { ExternalLink, Github, Calendar } from 'lucide-react';

const ProjectsSection = () => {
  const projects = [
    {
      id: 1,
      title: "AI Desktop Assistant",
      subtitle: "Intelligent Voice-Controlled System",
      description: "Advanced desktop assistant utilizing Google Speech Recognition, LLM integration, and automated task execution. Features voice-based interactions, intelligent conversations, and secure GUI interface.",
      date: "November 2024",
      technologies: ["Python", "Selenium", "pyttsx3", "PyAutoGUI", "LLM", "Speech Recognition", "HTML", "CSS", "JavaScript"],
      features: [
        "Voice command recognition and text conversion",
        "Automated keyboard and mouse actions",
        "LLM integration for intelligent conversations",
        "Secure login system with dynamic dashboard",
        "Optimized command execution with priority systems"
      ],
      category: "AI/ML"
    },
    {
      id: 2,
      title: "Descriptive Answer Evaluation System",
      subtitle: "NLP-Powered Assessment Platform",
      description: "Automated evaluation system leveraging NLTK and advanced NLP techniques for comprehensive text analysis and assessment. Includes grammar checking, similarity analysis, and semantic understanding.",
      date: "May 2024",
      technologies: ["Python", "Flask", "OpenCV", "NLTK", "HTML", "JavaScript", "Scikit-learn", "TF-IDF"],
      features: [
        "Advanced text preprocessing and tokenization",
        "TF-IDF vectorization and cosine similarity analysis",
        "Grammar checking with language_tool_python",
        "Word frequency analysis for keyword significance",
        "Comprehensive semantic understanding"
      ],
      category: "NLP"
    }
  ];

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'AI/ML': return 'text-accent';
      case 'NLP': return 'text-secondary';
      default: return 'text-primary';
    }
  };

  return (
    <section className="py-20 px-6 bg-gradient-dark relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold text-gradient mb-6 font-mono">
            PROJECTS.db
          </h2>
          <div className="w-24 h-1 bg-gradient-neon mx-auto rounded-full"></div>
          <p className="text-muted-foreground font-mono mt-6 text-lg">
            &gt; Innovative solutions powered by AI and machine learning
          </p>
        </div>

        <div className="space-y-12">
          {projects.map((project, index) => (
            <Card key={project.id} className={`project-card p-8 ${index % 2 === 1 ? 'md:ml-12' : 'md:mr-12'}`}>
              <div className="grid md:grid-cols-3 gap-8">
                <div className="md:col-span-2 space-y-6">
                  <div className="flex items-start justify-between flex-wrap gap-4">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-2xl font-bold text-gradient font-mono">
                          {project.title}
                        </h3>
                        <Badge className={`${getCategoryColor(project.category)} border-current`}>
                          {project.category}
                        </Badge>
                      </div>
                      <p className="text-lg text-muted-foreground font-mono">
                        {project.subtitle}
                      </p>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground font-mono">
                        <Calendar className="w-4 h-4" />
                        {project.date}
                      </div>
                    </div>
                  </div>

                  <p className="text-foreground leading-relaxed">
                    {project.description}
                  </p>

                  <div>
                    <h4 className="text-sm font-bold text-primary mb-3 font-mono">
                      &gt; KEY_FEATURES:
                    </h4>
                    <ul className="space-y-2">
                      {project.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <span className="text-accent font-mono mt-1">•</span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <h4 className="text-sm font-bold text-secondary mb-3 font-mono">
                      &gt; TECH_STACK:
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, techIndex) => (
                        <Badge 
                          key={techIndex}
                          variant="outline" 
                          className="neon-border bg-card/50 text-xs font-mono"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="w-full neon-border bg-transparent text-primary hover:bg-primary/10 font-mono"
                    >
                      <Github className="w-4 h-4 mr-2" />
                      View Code
                    </Button>
                    <Button 
                      size="sm" 
                      className="w-full bg-gradient-cyber text-primary-foreground border-0 font-mono"
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Live Demo
                    </Button>
                  </div>

                  {/* Project Stats */}
                  <div className="project-card p-4 space-y-2">
                    <div className="flex justify-between text-xs font-mono">
                      <span className="text-muted-foreground">Complexity:</span>
                      <span className="text-accent">Advanced</span>
                    </div>
                    <div className="flex justify-between text-xs font-mono">
                      <span className="text-muted-foreground">Status:</span>
                      <span className="text-primary">Completed</span>
                    </div>
                    <div className="flex justify-between text-xs font-mono">
                      <span className="text-muted-foreground">Impact:</span>
                      <span className="text-secondary">High</span>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Card className="project-card p-8 max-w-md mx-auto">
            <h3 className="text-xl font-bold text-primary mb-4 font-mono">
              &gt; MORE_PROJECTS.loading...
            </h3>
            <p className="text-muted-foreground mb-6 font-mono text-sm">
              Additional projects and contributions are being developed. 
              Stay tuned for more innovative solutions!
            </p>
            <Button 
              variant="outline" 
              className="neon-border bg-transparent text-accent hover:bg-accent/10 font-mono"
            >
              <Github className="w-4 h-4 mr-2" />
              View GitHub Profile
            </Button>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;