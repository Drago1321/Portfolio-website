import React from 'react';
import { motion } from 'framer-motion';
import { Card } from './ui/card';
import ScrollTrigger from './ScrollTrigger';

const AboutSection = () => {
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

  const statsVariants = {
    hidden: { scale: 0, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  return (
    <section id="about" className="py-20 px-6 bg-gradient-dark relative parallax-section">
      <div className="parallax-bg"></div>
      <div className="max-w-6xl mx-auto relative z-10">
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
              ABOUT_ME.exe
            </motion.h2>
            <motion.div 
              className="w-24 h-1 bg-gradient-neon mx-auto rounded-full"
              variants={itemVariants}
              whileHover={{ scaleX: 1.5 }}
            />
          </motion.div>
        </ScrollTrigger>

        <motion.div 
          className="grid md:grid-cols-2 gap-12 items-center"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <ScrollTrigger animation="slideInLeft" delay={400}>
            <motion.div 
              className="space-y-6"
              variants={itemVariants}
            >
              <motion.div 
                className="project-card p-8 rounded-lg hover-lift"
                variants={cardVariants}
                whileHover={{ 
                  scale: 1.02,
                  boxShadow: "0 15px 40px hsl(var(--primary) / 0.3)",
                }}
              >
                <h3 className="text-2xl font-bold text-primary mb-4 font-mono">
                  &gt; SYSTEM.INFO
                </h3>
                <div className="space-y-3 font-mono text-sm">
                  {[
                    { label: 'Name:', value: 'Aditya Ghurye' },
                    { label: 'Location:', value: 'Pune, Maharashtra' },
                    { label: 'Phone:', value: '+91-9356961639' },
                    { label: 'Email:', value: 'adityaghurye123@gmail.com' },
                    { label: 'Education:', value: 'B.Tech AI & DS' },
                    { label: 'Status:', value: 'Available', className: 'text-accent' },
                  ].map((info, index) => (
                    <motion.div 
                      key={index}
                      className="flex justify-between stagger-item"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <span className="text-muted-foreground">{info.label}</span>
                      <span className={`text-foreground ${info.className || ''}`}>{info.value}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </ScrollTrigger>

          <ScrollTrigger animation="slideInRight" delay={600}>
            <motion.div 
              className="space-y-6"
              variants={itemVariants}
            >
              <motion.div 
                className="project-card p-8 rounded-lg hover-lift"
                variants={cardVariants}
                whileHover={{ 
                  scale: 1.02,
                  boxShadow: "0 15px 40px hsl(var(--secondary) / 0.3)",
                }}
              >
                <h3 className="text-2xl font-bold text-secondary mb-4 font-mono">
                  &gt; BIOGRAPHY.txt
                </h3>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    I'm a passionate <span className="text-primary">B.Tech student</span> specializing in 
                    <span className="text-accent"> Artificial Intelligence & Data Science</span> at 
                    Vishwakarma Institute of Technology, Pune.
                  </motion.p>
                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    With strong proficiency in <span className="text-primary">Java</span>, 
                    <span className="text-secondary"> Python</span>, and 
                    <span className="text-accent"> machine learning</span>, I focus on creating 
                    innovative engineering solutions that push the boundaries of technology.
                  </motion.p>
                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                  >
                    My expertise spans across <span className="text-primary">data analysis</span>, 
                    <span className="text-secondary"> deep learning</span>, and 
                    <span className="text-accent"> intelligent system development</span>. 
                    I thrive on collaborative projects and complex problem-solving challenges.
                  </motion.p>
                  <motion.div 
                    className="pt-4 border-t border-border"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 }}
                  >
                    <p className="text-sm font-mono text-accent">
                      &gt; Currently seeking opportunities to contribute to cutting-edge AI projects
                    </p>
                  </motion.div>
                </div>
              </motion.div>
            </motion.div>
          </ScrollTrigger>
        </motion.div>

        {/* Enhanced Stats */}
        <ScrollTrigger animation="slideInUp" delay={800}>
          <motion.div 
            className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            {[
              { value: '8.08', label: 'CGPA', color: 'text-primary' },
              { value: '3+', label: 'PROJECTS', color: 'text-accent' },
              { value: '5+', label: 'SKILLS', color: 'text-secondary' },
              { value: '2024', label: 'GRAD YEAR', color: 'text-primary' },
            ].map((stat, index) => (
              <motion.div
                key={index}
                variants={statsVariants}
                whileHover={{ 
                  scale: 1.1,
                  y: -10,
                  boxShadow: "0 10px 30px hsl(var(--primary) / 0.3)",
                }}
              >
                <Card className="project-card p-6 text-center hover-lift">
                  <motion.div 
                    className={`text-3xl font-bold mb-2 ${stat.color}`}
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{ delay: index * 0.1, type: "spring", stiffness: 200 }}
                  >
                    {stat.value}
                  </motion.div>
                  <div className="text-sm text-muted-foreground font-mono">{stat.label}</div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </ScrollTrigger>
      </div>
    </section>
  );
};

export default AboutSection;