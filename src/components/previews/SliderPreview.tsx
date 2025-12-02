'use client';

import { Slider } from "@/components/ui/slider";

export default function SliderPreview() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium text-muted-foreground">Volume</p>
        <Slider defaultValue={[65]} max={100} step={1} className="mt-3" />
      </div>
      <div>
        <p className="text-sm font-medium text-muted-foreground">Brightness</p>
        <Slider defaultValue={[35]} max={100} step={5} className="mt-3" />
      </div>
      <div>
        <p className="text-sm font-medium text-muted-foreground">Disabled</p>
        <Slider defaultValue={[40]} disabled className="mt-3" />
      </div>
    </div>
  );
}


