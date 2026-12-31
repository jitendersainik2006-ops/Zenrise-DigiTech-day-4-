import { useEffect, useState } from 'react';

export interface MotionProfile {
  reducedMotion: boolean;
  userOverride: boolean | null;
  setUserOverride: (val: boolean | null) => void;
  isTouch: boolean;
}

export function useMotionProfile(): MotionProfile {
  const [systemReduced, setSystemReduced] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const [userOverride, setUserOverride] = useState<boolean | null>(null);

  const [isTouch, setIsTouch] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(pointer: coarse)').matches;
  });

  useEffect(() => {
    const motionMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pointerMq = window.matchMedia('(pointer: coarse)');

    const onMotion = (e: MediaQueryListEvent) => setSystemReduced(e.matches);
    const onPointer = (e: MediaQueryListEvent) => setIsTouch(e.matches);

    motionMq.addEventListener('change', onMotion);
    pointerMq.addEventListener('change', onPointer);
    return () => {
      motionMq.removeEventListener('change', onMotion);
      pointerMq.removeEventListener('change', onPointer);
    };
  }, []);

  const reducedMotion = userOverride !== null ? userOverride : systemReduced;

  return { reducedMotion, userOverride, setUserOverride, isTouch };
}
