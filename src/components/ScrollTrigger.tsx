import React, { useEffect, useRef, useState } from 'react';

interface ScrollTriggerProps {
  children: React.ReactNode;
  className?: string;
  threshold?: number;
  triggerOnce?: boolean;
  animation?: 'fadeIn' | 'slideInLeft' | 'slideInRight' | 'slideInUp' | 'slideInDown' | 'scaleIn' | 'bounceIn';
  delay?: number;
}

const ScrollTrigger: React.FC<ScrollTriggerProps> = ({
  children,
  className = '',
  threshold = 0.1,
  triggerOnce = true,
  animation = 'fadeIn',
  delay = 0,
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [hasTriggered, setHasTriggered] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!hasTriggered || !triggerOnce) {
            setTimeout(() => {
              setIsVisible(true);
              setHasTriggered(true);
            }, delay);
          }
        } else if (!triggerOnce) {
          setIsVisible(false);
        }
      },
      {
        threshold,
        rootMargin: '0px 0px -50px 0px',
      }
    );

    const currentRef = ref.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [threshold, triggerOnce, delay, hasTriggered]);

  const getAnimationClass = () => {
    if (!isVisible) return 'opacity-0';
    
    switch (animation) {
      case 'slideInLeft':
        return 'slide-in-left';
      case 'slideInRight':
        return 'slide-in-right';
      case 'slideInUp':
        return 'slide-in-up';
      case 'slideInDown':
        return 'slide-in-down';
      case 'scaleIn':
        return 'scale-in';
      case 'bounceIn':
        return 'bounce-in';
      default:
        return 'fade-in';
    }
  };

  return (
    <div
      ref={ref}
      className={`${getAnimationClass()} ${className}`}
      style={{
        transition: 'all 0.6s ease-out',
      }}
    >
      {children}
    </div>
  );
};

export default ScrollTrigger;
