import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from './ui/button';
import { ChevronDown } from 'lucide-react';
import ParticleEffect from './ParticleEffect';
import MatrixRain from './MatrixRain';

const HeroSection = () => {
  const [text, setText] = useState('');
  const [showCursor, setShowCursor] = useState(true);
  const fullText = 'AI & Data Science Engineer';
  
  useEffect(() => {
    let i = 0;
    const typingEffect = setInterval(() => {
      if (i < fullText.length) {
        setText(fullText.slice(0, i + 1));
        i++;
      } else {
        clearInterval(typingEffect);
        setShowCursor(false);
      }
    }, 100);

    return () => clearInterval(typingEffect);
  }, []);

  const scrollToAbout = () => {
    const aboutSection = document.getElementById('about');
    aboutSection?.scrollIntoView({ behavior: 'smooth' });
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

  const titleVariants = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 1,
        ease: "easeOut",
      },
    },
  };

  const floatingVariants = {
    animate: {
      y: [-10, 10, -10],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  };

  return (
    <section className="min-h-screen flex items-center justify-center relative cyber-grid overflow-hidden">
      {/* Background Effects */}
      <MatrixRain />
      <ParticleEffect />
      
      <div className="absolute inset-0 bg-gradient-dark opacity-90"></div>
      
      <motion.div 
        className="relative z-10 text-center px-6 max-w-4xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div 
          className="mb-8"
          variants={itemVariants}
        >
          <motion.h1 
            className="text-6xl md:text-8xl font-bold mb-4 glitch text-gradient" 
            data-text="ADITYA GHURYE"
            variants={titleVariants}
            whileHover={{ 
              scale: 1.05,
              textShadow: "0 0 30px hsl(var(--primary))",
            }}
          >
            ADITYA GHURYE
          </motion.h1>
          
          <motion.div 
            className="h-12 flex items-center justify-center"
            variants={itemVariants}
          >
            <p className="text-xl md:text-2xl text-primary font-mono">
              {text}
              <AnimatePresence>
                {showCursor && (
                  <motion.span 
                    className="animate-pulse"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                  >
                    |
                  </motion.span>
                )}
              </AnimatePresence>
            </p>
          </motion.div>
        </motion.div>

        <motion.div 
          className="space-y-6 mb-12"
          variants={itemVariants}
        >
          <motion.p 
            className="text-lg text-muted-foreground max-w-2xl mx-auto font-mono"
            variants={itemVariants}
          >
            B.Tech student specializing in Artificial Intelligence & Data Science. 
            Building the future with machine learning, deep learning, and innovative engineering solutions.
          </motion.p>
          
          <motion.div 
            className="flex flex-wrap gap-4 justify-center"
            variants={itemVariants}
          >
            {[
              { text: '📍 Pune, India', color: 'text-primary' },
              { text: '🎓 CGPA: 8.08/10', color: 'text-accent' },
              { text: '📧 Available for Hire', color: 'text-secondary' },
            ].map((badge, index) => (
              <motion.div
                key={index}
                className="px-4 py-2 neon-border rounded-lg bg-card/50 backdrop-blur hover-lift"
                variants={itemVariants}
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: "0 0 20px hsl(var(--primary) / 0.5)",
                }}
                whileTap={{ scale: 0.95 }}
              >
                <span className={`${badge.color} font-mono`}>{badge.text}</span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div 
          className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
          variants={itemVariants}
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button 
              size="lg" 
              className="bg-gradient-cyber text-primary-foreground border-0 font-mono font-bold text-lg px-8 py-4 animate-pulse-neon hover-glow"
              onClick={scrollToAbout}
            >
              Explore Portfolio
            </Button>
          </motion.div>
          
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button 
              variant="outline" 
              size="lg" 
              className="neon-border bg-transparent text-primary font-mono font-bold text-lg px-8 py-4 hover:bg-primary/10 hover-glow"
              onClick={() => window.open('mailto:adityaghurye123@gmail.com')}
            >
              Get In Touch
            </Button>
          </motion.div>
        </motion.div>

        <motion.div 
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          variants={floatingVariants}
          animate="animate"
          whileHover={{ scale: 1.2 }}
        >
          <ChevronDown className="w-8 h-8 text-primary animate-pulse" />
        </motion.div>
      </motion.div>

      {/* Enhanced Floating Elements */}
      {[
        { top: '20%', left: '10%', size: 'w-4 h-4', color: 'bg-accent', delay: 0 },
        { top: '40%', right: '20%', size: 'w-6 h-6', color: 'bg-primary', delay: 0.5 },
        { bottom: '40%', left: '20%', size: 'w-3 h-3', color: 'bg-secondary', delay: 1 },
        { bottom: '60%', right: '10%', size: 'w-5 h-5', color: 'bg-accent', delay: 1.5 },
      ].map((element, index) => (
        <motion.div
          key={index}
          className={`absolute ${element.size} ${element.color} rounded-full animate-pulse opacity-60`}
          style={{
            top: element.top,
            left: element.left,
            right: element.right,
            bottom: element.bottom,
          }}
          variants={floatingVariants}
          animate="animate"
          initial={{ opacity: 0, scale: 0 }}
          transition={{ delay: element.delay }}
        />
      ))}
    </section>
  );
};

export default HeroSection;