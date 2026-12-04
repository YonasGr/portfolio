'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { useExperience } from '@/components/providers/ExperienceProvider';

interface MetricCountUpProps {
  value: string;
}

export function MetricCountUp({ value }: MetricCountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const { enabled, reducedMotion } = useExperience();
  const match = /^(-?)([\d,]+(?:\.\d+)?)(.*)$/.exec(value);

  useGSAP(
    () => {
      const node = ref.current;
      if (!node || !enabled || reducedMotion || !match) return;

      const target = Number(match[1] + match[2].replaceAll(',', ''));
      if (!Number.isFinite(target)) return;

      const decimals = match[2].split('.')[1]?.length ?? 0;
      const useGrouping = match[2].includes(',');
      const counter = { value: 0 };
      gsap.to(counter, {
        value: target,
        duration: 1.8,
        delay: 0.15,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: node,
          start: 'top 88%',
          once: true,
        },
        onUpdate: () => {
          node.textContent = `${new Intl.NumberFormat(undefined, {
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals,
            useGrouping,
          }).format(counter.value)}${match[3]}`;
        },
      });
    },
    { dependencies: [enabled, reducedMotion, value], revertOnUpdate: true }
  );

  return <span ref={ref}>{value}</span>;
}
