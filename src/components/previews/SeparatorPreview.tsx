'use client';

import { Separator } from "@/components/ui/separator";

export default function SeparatorPreview() {
  return (
    <div className="space-y-3">
      <div className="space-y-1">
        <p className="text-sm font-medium">Project</p>
        <p className="text-sm text-muted-foreground">ZeroH Design System</p>
      </div>
      <Separator />
      <div className="space-y-1">
        <p className="text-sm font-medium">Owner</p>
        <p className="text-sm text-muted-foreground">Design Infrastructure</p>
      </div>
    </div>
  );
}
