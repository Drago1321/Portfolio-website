import React, { useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import ScrollTrigger from './ScrollTrigger';

const SkillsSection = () => {
  const [animatedSkills, setAnimatedSkills] = useState<Set<string>>(new Set());

  const skillCategories = [
    {
      title: "Programming Languages",
      icon: "💻",
      skills: [
        { name: "Java", level: 85, color: "accent" },
        { name: "Python", level: 90, color: "primary" },
      ]
    },
    {
      title: "Data Science & ML",
      icon: "🤖",
      skills: [
        { name: "TensorFlow", level: 80, color: "secondary" },
        { name: "PyTorch", level: 75, color: "accent" },
        { name: "Scikit-learn", level: 85, color: "primary" },
        { name: "Pandas", level: 90, color: "secondary" },
        { name: "NumPy", level: 88, color: "accent" },
      ]
    },
    {
      title: "Visualization & Analysis",
      icon: "📊",
      skills: [
        { name: "Matplotlib", level: 82, color: "primary" },
        { name: "Seaborn", level: 80, color: "secondary" },
      ]
    },
    {
      title: "Frameworks & Database",
      icon: "🛠️",
      skills: [
        { name: "Flask", level: 75, color: "accent" },
        { name: "MySQL", level: 70, color: "primary" },
      ]
    }
  ];

  const additionalSkills = [
    "Data Structures & Algorithms",
    "Machine Learning",
    "Deep Learning",
    "Problem Solving",
    "Critical Thinking",
    "Natural Language Processing",
    "Computer Vision",
    "Speech Recognition"
  ];

  const getColorClass = (color: string) => {
    switch (color) {
      case 'primary': return 'text-primary';
      case 'secondary': return 'text-secondary';
      case 'accent': return 'text-accent';
      default: return 'text-primary';
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.8,
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  const cardVariants = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  const progressBarVariants = {
    hidden: { width: 0 },
    visible: (level: number) => ({
      width: `${level}%`,
      transition: {
        duration: 1.5,
        ease: "easeOut",
        delay: 0.3,
      },
    }),
  };

  const badgeVariants = {
    hidden: { scale: 0, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 0.4,
        ease: "easeOut",
      },
    },
  };

  return (
    <section className="py-20 px-6 bg-background relative cyber-grid">
      <div className="max-w-6xl mx-auto">
        <ScrollTrigger animation="slideInDown" delay={200}>
          <motion.div 
            className="text-center mb-16"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <motion.h2 
              className="text-4xl md:text-6xl font-bold text-gradient mb-6 font-mono"
              variants={itemVariants}
              whileHover={{ 
                scale: 1.05,
                textShadow: "0 0 30px hsl(var(--primary))",
              }}
            >
              SKILLS.json
            </motion.h2>
            <motion.div 
              className="w-24 h-1 bg-gradient-neon mx-auto rounded-full"
              variants={itemVariants}
              whileHover={{ scaleX: 1.5 }}
            />
          </motion.div>
        </ScrollTrigger>

        <motion.div 
          className="grid md:grid-cols-2 gap-8 mb-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {skillCategories.map((category, categoryIndex) => (
            <ScrollTrigger 
              key={categoryIndex} 
              animation="slideInUp" 
              delay={categoryIndex * 200}
            >
              <motion.div variants={cardVariants}>
                <Card className="project-card p-8 hover-lift">
                  <motion.div 
                    className="flex items-center gap-3 mb-6"
                    variants={itemVariants}
                  >
                    <motion.span 
                      className="text-2xl"
                      whileHover={{ scale: 1.2, rotate: 10 }}
                    >
                      {category.icon}
                    </motion.span>
                    <h3 className="text-xl font-bold text-gradient font-mono">
                      {category.title}
                    </h3>
                  </motion.div>
                  
                  <div className="space-y-4">
                    {category.skills.map((skill, skillIndex) => (
                      <motion.div 
                        key={skillIndex} 
                        className="space-y-2"
                        variants={itemVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                      >
                        <div className="flex justify-between items-center">
                          <span className={`font-mono font-semibold ${getColorClass(skill.color)}`}>
                            {skill.name}
                          </span>
                          <motion.span 
                            className="text-sm text-muted-foreground font-mono"
                            initial={{ opacity: 0, scale: 0 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.5, type: "spring" }}
                          >
                            {skill.level}%
                          </motion.span>
                        </div>
                        <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
                          <motion.div 
                            className="skill-bar h-full rounded-full"
                            variants={progressBarVariants}
                            custom={skill.level}
                            whileHover={{ 
                              boxShadow: "0 0 15px hsl(var(--primary) / 0.5)",
                            }}
                          />
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </Card>
              </motion.div>
            </ScrollTrigger>
          ))}
        </motion.div>

        {/* Additional Skills */}
        <ScrollTrigger animation="slideInUp" delay={800}>
          <motion.div 
            className="text-center"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <motion.h3 
              className="text-2xl font-bold text-secondary mb-8 font-mono"
              variants={itemVariants}
              whileHover={{ 
                scale: 1.05,
                textShadow: "0 0 20px hsl(var(--secondary))",
              }}
            >
              &gt; ADDITIONAL_EXPERTISE.array
            </motion.h3>
            <motion.div 
              className="flex flex-wrap gap-3 justify-center max-w-4xl mx-auto"
              variants={containerVariants}
            >
              {additionalSkills.map((skill, index) => (
                <motion.div
                  key={index}
                  variants={badgeVariants}
                  whileHover={{ 
                    scale: 1.1,
                    y: -5,
                    boxShadow: "0 5px 15px hsl(var(--primary) / 0.3)",
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Badge 
                    variant="outline" 
                    className="neon-border bg-card/50 text-foreground hover:bg-primary/10 transition-colors duration-300 font-mono px-4 py-2 text-sm hover-glow"
                  >
                    {skill}
                  </Badge>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </ScrollTrigger>

        {/* Skill Level Legend */}
        <ScrollTrigger animation="scaleIn" delay={1000}>
          <motion.div 
            className="mt-12 text-center"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <motion.div variants={cardVariants}>
              <Card className="project-card p-6 max-w-md mx-auto hover-lift">
                <motion.h4 
                  className="font-mono text-primary mb-4"
                  variants={itemVariants}
                  whileHover={{ scale: 1.05 }}
                >
                  PROFICIENCY_LEVELS:
                </motion.h4>
                <div className="space-y-2 text-sm font-mono">
                  {[
                    { level: "Beginner", range: "0-40%" },
                    { level: "Intermediate", range: "40-70%" },
                    { level: "Advanced", range: "70-85%" },
                    { level: "Expert", range: "85-100%" },
                  ].map((item, index) => (
                    <motion.div 
                      key={index}
                      className="flex justify-between stagger-item"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <span className="text-muted-foreground">{item.level}:</span>
                      <span className="text-foreground">{item.range}</span>
                    </motion.div>
                  ))}
                </div>
              </Card>
            </motion.div>
          </motion.div>
        </ScrollTrigger>
      </div>
    </section>
  );
};

export default SkillsSection;