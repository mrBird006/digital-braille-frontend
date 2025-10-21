"use client";

import { useEffect, useState } from "react";
import TextSource from "./TextSource";
import PipelineAnimator from "./PipelineAnimator";
import RotatingBrailleCell from "./RotatingBrailleCell";
import BrailleHands from "./BrailleHands";

type BrailleEntry = {
  char: string;
  dots: number[][] | null;
};

type Props = {
  text: string;
};

export default function AnimatedBraillePipeline({ text }: Props) {
  const [queue, setQueue] = useState<BrailleEntry[]>([]);
  const [converted, setConverted] = useState<BrailleEntry[]>([]);
  const [isAnimating, setIsAnimating] = useState<boolean>(false);
  const [currentEntry, setCurrentEntry] = useState<BrailleEntry | null>(null);
  const [lastText, setLastText] = useState<string>("");

  // Trigger conversion only when text changes
  useEffect(() => {
    if (!text || text === lastText) return;

    const fetchData = async () => {
      const response = await fetch("http://localhost:8000/braille/convert", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });

      const data = await response.json();

      const results = data.results.map(
        (item: { char: string; cells: number[][] }) => ({
          char: item.char,
          dots: item.cells.length > 0 ? item.cells : null,
        })
      );

      setQueue(results);
      setConverted([]);
      setCurrentEntry(null);
      setLastText(text);
    };

    fetchData();
  }, [text, lastText]);

  const handleConverted = (entry: BrailleEntry) => {
    setConverted((prev) => [...prev, entry]);
    setCurrentEntry(entry);
  };

  return (
    <div className="flex flex-col gap-4 p-4 w-full h-full overflow-x-hidden items-center">
      <TextSource text={text} />

      <PipelineAnimator
        queue={queue}
        onConverted={handleConverted}
        setIsAnimating={setIsAnimating}
      />

      <div className="w-full flex justify-center items-end gap-8 mt-4">
        {/* Group cell and image side by side */}
        <div className="flex flex-row items-end gap-4">
          {/* Rotating Braille Cell */}
          <RotatingBrailleCell
            key={
              currentEntry && currentEntry.dots
                ? `${currentEntry.char}-${currentEntry.dots[0].join("")}`
                : "empty"
            }
            entry={
              currentEntry && currentEntry.dots
                ? { char: currentEntry.char, dots: currentEntry.dots[0] }
                : null
            }
          />
        </div>

        {/* Braille Hands centered below RotatingBrailleCell */}
        <div className="flex items-center">
          <BrailleHands
            dots={
              currentEntry?.dots?.[0] && isAnimating
                ? currentEntry.dots[0]
                : [0, 0, 0, 0, 0, 0]
            }
          />
        </div>
      </div>

    </div>
  );
}
