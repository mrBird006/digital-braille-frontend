"use client";

import { useState } from "react";
import { motion } from "framer-motion";

type Props = {
  text: string;
};


export default function TextSource({ text }: Props) {
  const [clicked, setClicked] = useState(false);
  return (
    <motion.div
      whileHover={{ scale: 1.2}}
      whileTap={{ scale: 0.98 }}
      className="cursor-pointer p-4 bg-gray-100 rounded-xl shadow-inner text-lg text-center"
    >
      {text}
    </motion.div>
  );
}

