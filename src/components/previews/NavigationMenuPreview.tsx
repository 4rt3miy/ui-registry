'use client';

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";

export default function NavigationMenuPreview() {
  return (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Product</NavigationMenuTrigger>
          <NavigationMenuContent>
            <div className="grid gap-2 p-4 md:w-[320px]">
              <NavigationMenuLink href="#" className="rounded-md border p-3 text-sm font-medium">
                Components
                <p className="text-xs text-muted-foreground">Reusable building blocks for your UI.</p>
              </NavigationMenuLink>
              <NavigationMenuLink href="#" className="rounded-md border p-3 text-sm font-medium">
                Tokens
                <p className="text-xs text-muted-foreground">Design tokens for consistent theming.</p>
              </NavigationMenuLink>
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Docs</NavigationMenuTrigger>
          <NavigationMenuContent>
            <div className="grid gap-2 p-4 md:w-[240px]">
              <NavigationMenuLink href="#" className="rounded-md border p-3 text-sm font-medium">
                Guides
              </NavigationMenuLink>
              <NavigationMenuLink href="#" className="rounded-md border p-3 text-sm font-medium">
                API
              </NavigationMenuLink>
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}
