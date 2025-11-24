'use client';

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card";

export default function HoverCardPreview() {
  return (
    <HoverCard open delayDuration={0}>
      <HoverCardTrigger className="text-sm font-medium text-primary">@zeroh</HoverCardTrigger>
      <HoverCardContent className="w-72">
        <div className="flex items-start gap-3">
          <Avatar>
            <AvatarImage
              src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=64&auto=format&fit=crop&q=80"
              alt="ZeroH"
            />
            <AvatarFallback>ZH</AvatarFallback>
          </Avatar>
          <div className="space-y-1">
            <p className="text-sm font-semibold">ZeroH UI</p>
            <p className="text-xs text-muted-foreground">Design system components and registry for ZeroH products.</p>
          </div>
        </div>
      </HoverCardContent>
    </HoverCard>
  );
}
