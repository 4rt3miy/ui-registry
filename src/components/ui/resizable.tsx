import * as React from "react";
import {
  PanelGroup as PanelGroupPrimitive,
  type PanelGroupProps as PanelGroupPrimitiveProps,
  type ImperativePanelGroupHandle,
  Panel as PanelPrimitive,
  type PanelProps as PanelPrimitiveProps,
  PanelResizeHandle as PanelResizeHandlePrimitive,
  type PanelResizeHandleProps as PanelResizeHandlePrimitiveProps,
} from "react-resizable-panels";

import { cn } from "@/lib/utils";

const ResizablePanel = ({ className, ...props }: PanelPrimitiveProps) => (
  <PanelPrimitive className={cn(className)} {...props} />
);
ResizablePanel.displayName = "ResizablePanel";

const ResizablePanelGroup = React.forwardRef<ImperativePanelGroupHandle, PanelGroupPrimitiveProps>(
  ({ className, ...props }, ref) => (
    <PanelGroupPrimitive ref={ref} className={cn("flex h-full w-full", className)} {...props} />
  )
);
ResizablePanelGroup.displayName = "ResizablePanelGroup";

const ResizableHandle = ({ className, ...props }: PanelResizeHandlePrimitiveProps) => (
  <PanelResizeHandlePrimitive
    className={cn(
      "relative flex w-px items-center justify-center bg-border after:absolute after:inset-0 after:-mx-0.5 after:w-1 after:bg-border after:opacity-0 after:transition hover:after:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
      className
    )}
    {...props}
  />
);

export { ResizablePanelGroup, ResizablePanel, ResizableHandle };
