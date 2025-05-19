"use client";

import React, { useRef, useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

interface AnimatedScrollWrapperProps {
  children: React.ReactNode;
  className?: string;
  animation?: 'fade-in' | 'translate-y-up';
  delay?: number; // seconds
  threshold?: number;
  once?: boolean; // if true, animation only runs once
}

export function AnimatedScrollWrapper({
  children,
  className,
  animation = 'fade-in',
  delay = 0,
  threshold = 0.1,
  once = true,
}: AnimatedScrollWrapperProps) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (once && ref.current) {
            observer.unobserve(ref.current);
          }
        } else {
          if (!once) {
            setIsVisible(false);
          }
        }
      },
      { threshold }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [threshold, once]);

  const animationClass = isVisible ? animation : '';
  
  const style: React.CSSProperties = isVisible && delay > 0 ? { animationDelay: `${delay}s` } : {};

  return (
    <div
      ref={ref}
      className={cn(
        'transition-opacity duration-500 ease-out', // Base transition for opacity if no animation class applied
        !isVisible && animation !== 'translate-y-up' && 'opacity-0', // Hide if not visible and not a translate animation (which handles its own opacity)
        animationClass,
        className
      )}
      style={style}
    >
      {children}
    </div>
  );
}
