import React from 'react';
import { motion } from 'framer-motion';

interface LoadingAnimationProps {
  size?: 'sm' | 'md' | 'lg';
  text?: string;
  className?: string;
}

const LoadingAnimation: React.FC<LoadingAnimationProps> = ({ 
  size = 'md', 
  text = 'Loading...',
  className = '' 
}) => {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
  };

  const textSizes = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg',
  };

  const containerVariants = {
    animate: {
      rotate: 360,
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: "linear",
      },
    },
  };

  const dotVariants = {
    animate: {
      scale: [1, 1.5, 1],
      opacity: [0.5, 1, 0.5],
      transition: {
        duration: 1.5,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  };

  const textVariants = {
    animate: {
      opacity: [0.5, 1, 0.5],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  };

  return (
    <div className={`flex flex-col items-center justify-center space-y-4 ${className}`}>
      {/* Cyberpunk Loading Ring */}
      <motion.div
        className={`relative ${sizeClasses[size]}`}
        variants={containerVariants}
        animate="animate"
      >
        {/* Outer Ring */}
        <div className="absolute inset-0 border-2 border-primary/30 rounded-full" />
        
        {/* Animated Ring */}
        <motion.div
          className="absolute inset-0 border-2 border-transparent border-t-primary rounded-full"
          variants={containerVariants}
          animate="animate"
        />
        
        {/* Inner Dots */}
        <div className="absolute inset-0 flex items-center justify-center">
          {[0, 1, 2, 3].map((index) => (
            <motion.div
              key={index}
              className="absolute w-1 h-1 bg-primary rounded-full"
              style={{
                transform: `rotate(${index * 90}deg) translateY(-${size === 'sm' ? '8px' : size === 'md' ? '12px' : '16px'})`,
              }}
              variants={dotVariants}
              animate="animate"
              transition={{ delay: index * 0.2 }}
            />
          ))}
        </div>
        
        {/* Center Glow */}
        <motion.div
          className="absolute inset-2 bg-primary/20 rounded-full"
          animate={{
            boxShadow: [
              "0 0 10px hsl(var(--primary) / 0.3)",
              "0 0 20px hsl(var(--primary) / 0.5)",
              "0 0 10px hsl(var(--primary) / 0.3)",
            ],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </motion.div>

      {/* Loading Text */}
      {text && (
        <motion.div
          className={`font-mono ${textSizes[size]} text-primary`}
          variants={textVariants}
          animate="animate"
        >
          <span className="loading-dots">{text}</span>
        </motion.div>
      )}

      {/* Matrix-style background effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent animate-pulse" />
      </div>
    </div>
  );
};

export default LoadingAnimation;
