'use client';

import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";

export default function DrawerPreview() {
  return (
    <Drawer>
      <DrawerTrigger asChild>
        <Button variant="outline">Open drawer</Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Notifications</DrawerTitle>
          <DrawerDescription>Stay up to date on workspace activity.</DrawerDescription>
        </DrawerHeader>
        <DrawerFooter>
          <Button>Enable</Button>
          <Button variant="outline">Maybe later</Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
