"use client";

import React from "react";
import { TextGenerateEffect } from "@/components/ui/text-generate-effect";
import { cn } from "@/lib/utils";
interface TextGenerateEffectDemoProps {
  text?: string; // optional prop for custom text
  className?: string;
  filter?: boolean;
  duration?: number;
}
export function TextGenerateEffectDemo({
  text = "Crafting digital experiences that blend thoughtful design with robust engineering.",
  className,
  filter = true,
  duration = 0.5,
}: TextGenerateEffectDemoProps) {
  return (
    <div className={cn("mx-auto mt-8", className)}>
      <TextGenerateEffect
        words={text}
        filter={filter}
        duration={duration}
        className="text-2xl md:text-3xl font-light text-foreground"
      />
    </div>
  );
}
