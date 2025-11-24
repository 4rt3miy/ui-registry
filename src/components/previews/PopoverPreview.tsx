'use client';

import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

export default function PopoverPreview() {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">Show details</Button>
      </PopoverTrigger>
      <PopoverContent className="w-64">
        <div className="space-y-1">
          <p className="text-sm font-medium">Team workspace</p>
          <p className="text-xs text-muted-foreground">Collaborate with your teammates in a shared environment.</p>
        </div>
      </PopoverContent>
    </Popover>
  );
}
