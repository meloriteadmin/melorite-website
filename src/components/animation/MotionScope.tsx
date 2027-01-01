"use client";

import { LazyMotion, MotionConfig } from "motion/react";

const loadFeatures = () => import("./motion-features").then((module) => module.default);

/** Loads the animation library only where a live product preview needs it. */
export function MotionScope({ children }: { children: React.ReactNode }) {
  return <LazyMotion features={loadFeatures} strict><MotionConfig reducedMotion="user">{children}</MotionConfig></LazyMotion>;
}
