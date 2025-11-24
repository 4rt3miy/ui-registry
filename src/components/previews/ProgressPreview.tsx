'use client';

import { Progress } from "@/components/ui/progress";

export default function ProgressPreview() {
  return (
    <div className="space-y-3">
      <div>
        <p className="text-sm font-medium">Provisioning</p>
        <Progress value={45} className="mt-2" />
      </div>
      <div>
        <p className="text-sm font-medium">Deploying</p>
        <Progress value={80} className="mt-2" />
      </div>
    </div>
  );
}
