'use client';

import { ScrollArea } from "@/components/ui/scroll-area";

export default function ScrollAreaPreview() {
  return (
    <ScrollArea className="h-36 w-full rounded-lg border p-4">
      <div className="space-y-2 text-sm text-muted-foreground">
        {Array.from({ length: 12 }, (_, index) => (
          <p key={index}>Scrollable content line {index + 1}</p>
        ))}
      </div>
    </ScrollArea>
  );
}
