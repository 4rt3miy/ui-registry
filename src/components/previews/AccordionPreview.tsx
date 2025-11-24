'use client';

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export default function AccordionPreview() {
  return (
    <Accordion type="single" collapsible className="w-full max-w-md">
      <AccordionItem value="item-1">
        <AccordionTrigger>What is ZeroH UI?</AccordionTrigger>
        <AccordionContent>Reusable shadcn-based components themed for ZeroH products.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-2">
        <AccordionTrigger>Can I customize it?</AccordionTrigger>
        <AccordionContent>Yes, override tokens and component slots to fit your brand.</AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
