'use client';

import { Toggle } from "@/components/ui/toggle";
import { Bold, Italic, Underline } from "lucide-react";

export default function TogglePreview() {
  return (
    <div className="flex items-center gap-2">
      <Toggle aria-label="Bold" defaultPressed>
        <Bold className="h-4 w-4" />
      </Toggle>
      <Toggle aria-label="Italic">
        <Italic className="h-4 w-4" />
      </Toggle>
      <Toggle aria-label="Underline" disabled>
        <Underline className="h-4 w-4" />
      </Toggle>
    </div>
  );
}
