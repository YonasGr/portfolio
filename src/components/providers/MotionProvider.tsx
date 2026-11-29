'use client';

import type { ReactNode } from 'react';
import { LazyMotion, MotionConfig, domAnimation } from 'motion/react';

interface MotionProviderProps {
  children: ReactNode;
  enableReveal?: boolean;
}

export function MotionProvider({ children, enableReveal = true }: MotionProviderProps) {
  return (
    <LazyMotion features={domAnimation}>
      <MotionConfig reducedMotion={enableReveal ? 'user' : 'always'}>
        {children}
      </MotionConfig>
    </LazyMotion>
  );
}

