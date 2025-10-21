// PipelineAnimator.tsx
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ANIMATION_DURATION } from "./animationConfig"; // 1.2s

type BrailleEntry = {
  char: string;
  dots: number[][] | null;
};

type Props = {
  queue: BrailleEntry[];
  onConverted: (entry: BrailleEntry) => void;
  setIsAnimating: (val: boolean) => void;
};

export default function PipelineAnimator({
  queue,
  onConverted,
  setIsAnimating,
}: Props) {
  const [index, setIndex] = useState(0);

  // Handle spaces by skipping them immediately
  useEffect(() => {
    const entry = queue[index];
    if (!entry) return;
    if (entry.char === " ") {
      onConverted(entry);
      setIsAnimating(false);
      setIndex((i) => i + 1);
    }
    // We only want to re-run when 'index' changes:
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);

  // When we’ve exhausted the queue, render nothing
  if (index >= queue.length) return null;

  const entry = queue[index];

  // Don’t render a motion div for spaces (we already skipped them above)
  if (entry.char === " ") return null;

  return (
    <div className="h-20 w-20 relative flex justify-center items-end">
      <motion.div
        key={index}
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: ANIMATION_DURATION, ease: "easeInOut" }}
        onAnimationStart={() => {
          onConverted(entry);
          setIsAnimating(true);
        }}
        onAnimationComplete={() => {
          setIsAnimating(false);
          setIndex((i) => i + 1);
        }}
        className="absolute bottom-0 bg-blue-500 text-white px-3 py-1 rounded-full shadow-md text-lg text-center"
      >
        {entry.char}
      </motion.div>
    </div>
  );
}
