'use client';

import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable";

export default function ResizablePreview() {
  return (
    <ResizablePanelGroup direction="horizontal" className="min-h-[160px] rounded-lg border">
      <ResizablePanel defaultSize={45} className="p-4 text-sm text-muted-foreground">
        Drag the handle to resize panels.
      </ResizablePanel>
      <ResizableHandle withHandle />
      <ResizablePanel className="p-4 text-sm text-muted-foreground">
        Build split views for docs or inspectors.
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}
