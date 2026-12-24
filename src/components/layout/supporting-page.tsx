'use client';

import { useLayoutEffect, useRef, type ReactNode } from 'react';
import {
  mountSupportingMotion,
  type MotionProfile,
} from '@/animations/supporting-motion';
import '@/styles/supporting.css';
import '@/styles/supporting-interactions.css';

export function SupportingPage({
  children,
  profile,
  className = 'supporting-pages',
}: {
  children: ReactNode;
  profile: MotionProfile;
  className?: string;
}) {
  const root = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (root.current) return mountSupportingMotion(root.current, profile);
  }, [profile]);

  return (
    <div ref={root} className={className} data-support-motion={profile}>
      {children}
    </div>
  );
}
