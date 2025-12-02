'use client';

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export default function SheetPreview() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">Open sheet</Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-[340px] sm:w-[380px]">
        <SheetHeader>
          <SheetTitle>Changelog</SheetTitle>
          <SheetDescription>Latest updates to components and tokens.</SheetDescription>
        </SheetHeader>
        <div className="mt-4 space-y-2 text-sm text-muted-foreground">
          <p>- Added resizable panels.</p>
          <p>- Updated button radii.</p>
        </div>
        <SheetFooter className="mt-6">
          <Button>Subscribe</Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
