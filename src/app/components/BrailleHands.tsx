// BrailleHands.tsx
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ANIMATION_DURATION } from "./animationConfig";

type Props = {
  dots: number[]; // 6-length array of 0s and 1s
};

const fingerStyles: Record<number, { height: string }> = {
  1: { height: "h-26" },
  2: { height: "h-28" },
  3: { height: "h-26" },
  4: { height: "h-26" },
  5: { height: "h-28" },
  6: { height: "h-26" },
};

export default function BrailleHands({ dots }: Props) {
  const [active, setActive] = useState<number[]>([]);

  useEffect(() => {
    if (!dots || dots.length === 0) {
      setActive([]);
    } else {
      setActive(dots.map((v, i) => (v ? i + 1 : 0)).filter(Boolean));
    }
  }, [dots]);

  const isActive = (dot: number) => active.includes(dot);

  const renderFinger = (dot: number) => {
    const { height } = fingerStyles[dot];

    return (
      <motion.div
        key={dot}
        className={`w-6 ${height} rounded-t-full bg-[#E7B592] flex flex-col items-center justify-start border mx-1`}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={
          isActive(dot)
            ? { opacity: 1, scale: [1, 1.05, 1] }
            : { opacity: 0.5, scale: 1 }
        }
        transition={{
          duration: ANIMATION_DURATION/2,
          repeat: isActive(dot) ? 1 : 0,        // 👈 one pulse per letter
          ease: "easeInOut",
          repeatType: "mirror",
        }}
      >
        <div
          className={`w-4 h-4 mt-1 rounded-full ${
            isActive(dot) ? "bg-sky-500" : "bg-gray-500"
          }`}
        />
      </motion.div>
    );
  };

  return (
    <div className="flex items-end justify-center gap-12 mt-8">
      {/* Left Hand */}
      <div className="flex flex-col items-center gap-2">
        <div className="flex items-end">{[1, 2, 3].map(renderFinger)}</div>
        <div className="text-xs text-gray-600 mt-1">Left Hand</div>
      </div>

      {/* Right Hand */}
      <div className="flex flex-col items-center gap-2">
        <div className="flex items-end">{[4, 5, 6].map(renderFinger)}</div>
        <div className="text-xs text-gray-600 mt-1">Right Hand</div>
      </div>
    </div>
  );
}
