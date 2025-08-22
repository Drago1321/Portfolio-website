import { useEffect, useState } from 'react';

interface UseParallaxOptions {
  speed?: number;
  direction?: 'up' | 'down' | 'left' | 'right';
  enabled?: boolean;
}

export const useParallax = (options: UseParallaxOptions = {}) => {
  const { speed = 0.5, direction = 'up', enabled = true } = options;
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    if (!enabled) return;

    const handleScroll = () => {
      const scrolled = window.pageYOffset;
      const rate = scrolled * speed;
      
      switch (direction) {
        case 'up':
          setOffset(rate);
          break;
        case 'down':
          setOffset(-rate);
          break;
        case 'left':
          setOffset(rate);
          break;
        case 'right':
          setOffset(-rate);
          break;
        default:
          setOffset(rate);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [speed, direction, enabled]);

  return offset;
};

export const useParallaxTransform = (options: UseParallaxOptions = {}) => {
  const offset = useParallax(options);
  
  const getTransform = () => {
    const { direction = 'up' } = options;
    
    switch (direction) {
      case 'up':
      case 'down':
        return `translateY(${offset}px)`;
      case 'left':
      case 'right':
        return `translateX(${offset}px)`;
      default:
        return `translateY(${offset}px)`;
    }
  };

  return {
    transform: getTransform(),
    offset,
  };
};
