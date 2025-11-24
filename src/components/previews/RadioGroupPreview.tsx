'use client';

import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

export default function RadioGroupPreview() {
  return (
    <RadioGroup defaultValue="monthly" className="grid gap-4 md:grid-cols-2">
      <label className="flex cursor-pointer flex-col gap-2 rounded-lg border bg-card p-4 transition hover:border-primary focus-within:border-primary">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-sm font-medium">Monthly billing</p>
            <p className="text-xs text-muted-foreground">Pay month-to-month, cancel anytime.</p>
          </div>
          <RadioGroupItem value="monthly" />
        </div>
      </label>
      <label className="flex cursor-pointer flex-col gap-2 rounded-lg border bg-card p-4 transition hover:border-primary focus-within:border-primary">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-sm font-medium">Annual billing</p>
            <p className="text-xs text-muted-foreground">Save 20% when billed yearly.</p>
          </div>
          <RadioGroupItem value="annual" />
        </div>
      </label>
    </RadioGroup>
  );
}


