// RotatingBrailleCell.tsx
"use client";

import { motion, AnimatePresence } from "framer-motion";
import BrailleCell from "./BrailleCell";
import { ANIMATION_DURATION } from "./animationConfig";

type Props = {
  entry: { char: string; dots: number[] } | null;
};

export default function RotatingBrailleCell({ entry }: Props) {
  return (
    <div className="h-28 w-20 perspective-800">
      <AnimatePresence mode="wait">
        {entry && (
          <motion.div
            key={entry.char + entry.dots.join("")}
            initial={{ rotateY: 90, opacity: 0 }}
            animate={{ rotateY: 0, opacity: 1 }}
            exit={{ rotateY: -90, opacity: 0 }}
            transition={{ duration: ANIMATION_DURATION, ease: "easeInOut" }} // 👈 unified
            className="w-full h-full"
          >
            <BrailleCell char={entry.char} dots={entry.dots} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
