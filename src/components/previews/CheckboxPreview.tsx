'use client';

import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

export default function CheckboxPreview() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <Checkbox id="marketing" defaultChecked />
        <Label htmlFor="marketing">Product updates</Label>
      </div>
      <div className="flex items-center gap-3">
        <Checkbox id="security" />
        <Label htmlFor="security">Security alerts</Label>
      </div>
      <div className="flex items-center gap-3">
        <Checkbox id="disabled" disabled />
        <Label htmlFor="disabled" className="text-muted-foreground">
          Disabled option
        </Label>
      </div>
    </div>
  );
}


