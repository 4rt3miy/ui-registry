'use client';

import { Calendar } from "@/components/ui/calendar";

export default function CalendarPreview() {
  return <Calendar mode="single" selected={new Date()} className="rounded-lg border" />;
}
