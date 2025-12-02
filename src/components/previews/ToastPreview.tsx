'use client';

"use client";

import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Toaster } from "@/components/ui/sonner";

export default function ToastPreview() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button onClick={() => toast.success("Saved changes")}>Show toast</Button>
      <Button variant="outline" onClick={() => toast("Background sync started")}>
        Neutral toast
      </Button>
      <Toaster richColors position="top-center" />
    </div>
  );
}
