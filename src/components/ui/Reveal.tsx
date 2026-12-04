'use client';

import type { ReactNode } from 'react';
import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useExperience } from '@/components/providers/ExperienceProvider';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function Reveal({ children, className, delay = 0, y = 18 }: RevealProps) {
  const container = useRef<HTMLDivElement>(null);
  const { enabled } = useExperience();

  useGSAP(
    () => {
      if (!enabled || !container.current) return;

      gsap.fromTo(
        container.current,
        { autoAlpha: 0, y },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.45,
          delay,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: container.current,
            start: 'top 90%',
            once: true,
          },
        }
      );
    },
    { scope: container, dependencies: [delay, enabled, y], revertOnUpdate: true }
  );

  return (
    <div ref={container} className={className}>
      {children}
    </div>
  );
}

