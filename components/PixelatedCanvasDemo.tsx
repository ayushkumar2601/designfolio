"use client";
import { PixelatedCanvas } from "@/components/ui/pixelated-canvas";

export function PixelatedCanvasDemo() {
  return (
    <div className="mx-auto mt-8">
      <PixelatedCanvas
        src="akpic1.png"
        width={550}
        height={550}
        cellSize={3}
        dotScale={0.9}
        shape="circle"
        backgroundColor="#000000"
        dropoutStrength={0.4}
        interactive
        distortionStrength={20}
        distortionRadius={100}
        distortionMode="swirl"
        followSpeed={0.2}
        jitterStrength={4}
        jitterSpeed={10}
        sampleAverage
        tintColor="#000000"
        tintStrength={0.2}
        className=""
        // className="rounded-xl border border-neutral-800 shadow-lg"
      />
    </div>
  );
}
