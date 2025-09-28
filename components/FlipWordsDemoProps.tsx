"use client";

import React from "react";
import { FlipWords } from "@/components/ui/flip-words";

interface FlipWordsDemoProps {
  words?: string[]; // optional prop to pass custom words
  duration?: number;
  className?: string;
}

export function FlipWordsDemo({
  words = ["Designer", "Developer", "Guitarist", "Engineer"],
  duration = 3000,
  className,
}: FlipWordsDemoProps) {
  return (
    <div className="mx-auto mt-8">
      <FlipWords words={words} duration={duration} className={className} />
    </div>
  );
}
