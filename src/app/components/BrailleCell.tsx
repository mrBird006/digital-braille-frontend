"use client";
import AccessibleImage from "./ImageWithAttribution";
type Props = {
  char: string;
  dots: number[]; // Array of 6 bits, top-down, left-right
};

export default function BrailleCell({ char, dots }: Props) {
  return (
    <div
      title={char}
      className="w-12 h-16 flex flex-col justify-center items-center bg-gray-50 rounded-xl shadow-sm border"
    >
      <div className="grid grid-cols-2 grid-rows-3 gap-1">
        {[0, 3, 1, 4, 2, 5].map((pos) => (
          <div
            key={pos}
            className={`w-3 h-3 rounded-full ${
              dots[pos] ? "bg-black" : "bg-gray-300"
            }`}
          />
        ))}
      </div>
    </div>
  );
}