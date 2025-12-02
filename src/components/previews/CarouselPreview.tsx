'use client';

import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";

export default function CarouselPreview() {
  const slides = ["Usage analytics", "Billing", "Automation", "Monitoring"];

  return (
    <Carousel className="w-full max-w-md">
      <CarouselContent>
        {slides.map((slide) => (
          <CarouselItem key={slide} className="basis-1/2">
            <div className="flex h-24 items-center justify-center rounded-lg border bg-card text-sm font-medium text-muted-foreground">
              {slide}
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  );
}
