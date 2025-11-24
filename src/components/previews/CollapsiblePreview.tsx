'use client';

"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { ChevronDown } from "lucide-react";

export default function CollapsiblePreview() {
  const [open, setOpen] = useState(true);

  return (
    <Collapsible open={open} onOpenChange={setOpen} className="w-full max-w-md rounded-lg border bg-card p-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-medium">API access</p>
          <p className="text-xs text-muted-foreground">Toggle to view keys</p>
        </div>
        <CollapsibleTrigger asChild>
          <Button variant="ghost" size="sm" className="gap-1">
            {open ? "Hide" : "Show"}
            <ChevronDown className={`h-4 w-4 transition-transform ${open ? "rotate-180" : "rotate-0"}`} />
          </Button>
        </CollapsibleTrigger>
      </div>
      <CollapsibleContent className="space-y-2 pt-4 text-sm text-muted-foreground">
        <div className="rounded-md border bg-muted/40 p-3 font-mono text-xs">sk-live-3x9f-2b1d-4c7a</div>
        <div className="rounded-md border bg-muted/40 p-3 font-mono text-xs">sk-test-2c8d-9812-af0e</div>
      </CollapsibleContent>
    </Collapsible>
  );
}
