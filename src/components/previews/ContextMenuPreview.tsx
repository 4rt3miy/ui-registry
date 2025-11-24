'use client';

import { Button } from "@/components/ui/button";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "@/components/ui/context-menu";

export default function ContextMenuPreview() {
  return (
    <ContextMenu>
      <ContextMenuTrigger asChild>
        <Button variant="outline" className="w-full justify-start">
          Right click to open menu
        </Button>
      </ContextMenuTrigger>
      <ContextMenuContent className="w-56">
        <ContextMenuLabel>Workspace</ContextMenuLabel>
        <ContextMenuItem>Rename</ContextMenuItem>
        <ContextMenuItem>Duplicate</ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem className="text-destructive">Archive</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
}
