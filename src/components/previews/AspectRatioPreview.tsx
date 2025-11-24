'use client';

import { AspectRatio } from "@/components/ui/aspect-ratio";

export default function AspectRatioPreview() {
  return (
    <div className="w-full max-w-sm overflow-hidden rounded-lg border bg-muted/30">
      <AspectRatio ratio={16 / 9}>
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-primary/10 via-muted to-primary/10 text-sm font-medium text-muted-foreground">
          16:9 media placeholder
        </div>
      </AspectRatio>
    </div>
  );
}
