'use client';

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function AvatarPreview() {
  return (
    <div className="flex items-center gap-4">
      <Avatar>
        <AvatarImage
          src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=256&auto=format&fit=crop&q=80"
          alt="Ava"
        />
        <AvatarFallback>AV</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarFallback>JD</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarImage src="/invalid.jpg" alt="Fallback" />
        <AvatarFallback>UX</AvatarFallback>
      </Avatar>
    </div>
  );
}
