'use client';

import { useEffect } from 'react';
import { acquirePageScrollLock } from '@/lib/page-scroll-lock';

export function usePageScrollLock(active: boolean) {
  useEffect(() => {
    if (!active) return undefined;
    return acquirePageScrollLock();
  }, [active]);
}
