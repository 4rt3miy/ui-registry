'use client';

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function LabelPreview() {
  return (
    <div className="space-y-3">
      <div className="space-y-1.5">
        <Label htmlFor="email">Email</Label>
        <Input id="email" placeholder="you@example.com" />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="company">Company</Label>
        <Input id="company" placeholder="Acme Inc" />
      </div>
    </div>
  );
}
