"use client";

import { MotionConfig } from 'framer-motion';
import { ReactNode } from 'react';

export default function MotionConfigProvider({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      {children}
    </MotionConfig>
  );
}
