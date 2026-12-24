'use client';
import { useLayoutEffect, useRef } from 'react';
import { mountHomeMotion } from '@/animations/home-motion';
export function HomeExperience({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (root.current) return mountHomeMotion(root.current);
  }, []);
  return (
    <div ref={root} className="epbs-home">
      {children}
    </div>
  );
}
