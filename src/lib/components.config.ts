export type ComponentCategory =
  | "Forms"
  | "Data Display"
  | "Navigation"
  | "Feedback"
  | "Layout"
  | "Overlays";

export type ComponentStatus = "Stable" | "Beta" | "Deprecated";

export interface ComponentMeta {
  name: string;
  displayName: string;
  description: string;
  category: ComponentCategory;
  tags: string[];
  status: ComponentStatus;
  docsPath: string;
  previewComponent: string;
  importPath: string;
  example: {
    usage: string;
    props?: string;
  };
  registry: {
    type: "component" | "hook" | "utility";
    files: string[];
    dependencies?: string[];
    tailwind?: boolean;
  };
}

export const componentsRegistry: ComponentMeta[] = [
  {
    name: "button",
    displayName: "Button",
    description:
      "A flexible button component with variant and size options for actions throughout the product.",
    category: "Forms",
    tags: ["action", "interactions", "primary"],
    status: "Stable",
    docsPath: "/components/button",
    previewComponent: "ButtonPreview",
    importPath: "@/components/ui/button",
    example: {
      usage: `<Button variant="default">Click me</Button>`,
    },
    registry: {
      type: "component",
      files: [
        "components/ui/button.tsx",
        "components/ui/badge.tsx",
        "lib/utils.ts",
        "lib/fonts.ts",
        "styles/zeroh-theme.css"
      ],
      tailwind: true,
    },
  },
  {
    name: "input",
    displayName: "Input",
    description:
      "A text input field with focus styles and size variants for forms and search interfaces.",
    category: "Forms",
    tags: ["form", "field", "text"],
    status: "Stable",
    docsPath: "/components/input",
    previewComponent: "InputPreview",
    importPath: "@/components/ui/input",
    example: {
      usage: `<Input placeholder="Email address" type="email" />`,
    },
    registry: {
      type: "component",
      files: ["components/ui/input.tsx", "lib/utils.ts", "lib/fonts.ts", "styles/zeroh-theme.css"],
      tailwind: true,
    },
  },
  {
    name: "card",
    displayName: "Card",
    description:
      "A composable card surface for grouping related content with flexible header and footer slots.",
    category: "Layout",
    tags: ["surface", "container", "layout"],
    status: "Stable",
    docsPath: "/components/card",
    previewComponent: "CardPreview",
    importPath: "@/components/ui/card",
    example: {
      usage: `<Card>
  <CardHeader>
    <CardTitle>Account summary</CardTitle>
    <CardDescription>Overview of performance metrics.</CardDescription>
  </CardHeader>
  <CardContent>
    <p className="text-sm text-muted-foreground">Use cards to group related interface elements.</p>
  </CardContent>
  <CardFooter>
    <Button variant="secondary">Manage</Button>
  </CardFooter>
</Card>`,
    },
    registry: {
      type: "component",
      files: [
        "components/ui/card.tsx",
        "components/ui/button.tsx",
        "components/ui/badge.tsx",
        "lib/utils.ts",
        "lib/fonts.ts",
        "styles/zeroh-theme.css"
      ],
      tailwind: true,
    },
  },
  {
    name: "textarea",
    displayName: "Textarea",
    description: "A multi-line text field with accessible focus states for longer user input.",
    category: "Forms",
    tags: ["form", "field", "text", "feedback"],
    status: "Stable",
    docsPath: "/components/textarea",
    previewComponent: "TextareaPreview",
    importPath: "@/components/ui/textarea",
    example: {
      usage: `<Textarea placeholder="Share your thoughts..." />`,
    },
    registry: {
      type: "component",
      files: ["components/ui/textarea.tsx", "lib/utils.ts", "lib/fonts.ts", "styles/zeroh-theme.css"],
      tailwind: true,
    },
  },
  {
    name: "switch",
    displayName: "Switch",
    description: "A compact toggle for enabling or disabling settings with clear on/off states.",
    category: "Forms",
    tags: ["toggle", "control", "interaction"],
    status: "Stable",
    docsPath: "/components/switch",
    previewComponent: "SwitchPreview",
    importPath: "@/components/ui/switch",
    example: {
      usage: `<Switch defaultChecked />`,
      props: `<ul>
  <li><strong>defaultChecked</strong> — set true to render the switch in an on state.</li>
  <li><strong>disabled</strong> — disables user interaction.</li>
  <li><strong>onCheckedChange</strong> — callback fired when the switch value changes.</li>
</ul>`,
    },
    registry: {
      type: "component",
      files: [
        "components/ui/switch.tsx",
        "components/ui/label.tsx",
        "lib/utils.ts",
        "lib/fonts.ts",
        "styles/zeroh-theme.css"
      ],
      dependencies: ["@radix-ui/react-switch"],
      tailwind: true,
    },
  },
  {
    name: "checkbox",
    displayName: "Checkbox",
    description: "A controllable checkbox field built on Radix primitives with custom focus and checked states.",
    category: "Forms",
    tags: ["form", "selection", "binary"],
    status: "Stable",
    docsPath: "/components/checkbox",
    previewComponent: "CheckboxPreview",
    importPath: "@/components/ui/checkbox",
    example: {
      usage: `<Checkbox defaultChecked />`,
      props: `<ul>
  <li><strong>defaultChecked</strong> — set true to render the checkbox checked by default.</li>
  <li><strong>onCheckedChange</strong> — callback fired when the checkbox value changes.</li>
  <li><strong>disabled</strong> — disables user interaction.</li>
</ul>`,
    },
    registry: {
      type: "component",
      files: [
        "components/ui/checkbox.tsx",
        "components/ui/label.tsx",
        "lib/utils.ts",
        "lib/fonts.ts",
        "styles/zeroh-theme.css"
      ],
      dependencies: ["@radix-ui/react-checkbox"],
      tailwind: true,
    },
  },
  {
    name: "radio-group",
    displayName: "Radio Group",
    description: "A set of options where only one choice can be selected at a time.",
    category: "Forms",
    tags: ["form", "selection", "single-choice"],
    status: "Stable",
    docsPath: "/components/radio-group",
    previewComponent: "RadioGroupPreview",
    importPath: "@/components/ui/radio-group",
    example: {
      usage: `<RadioGroup defaultValue="option-1">
  <div className="flex items-center gap-2">
    <RadioGroupItem value="option-1" id="option-1" />
    <Label htmlFor="option-1">Option one</Label>
  </div>
</RadioGroup>`,
    },
    registry: {
      type: "component",
      files: [
        "components/ui/radio-group.tsx",
        "components/ui/label.tsx",
        "lib/utils.ts",
        "lib/fonts.ts",
        "styles/zeroh-theme.css"
      ],
      dependencies: ["@radix-ui/react-radio-group"],
      tailwind: true,
    },
  },
  {
    name: "select",
    displayName: "Select",
    description: "A styled select component with keyboard support and search-friendly popover content.",
    category: "Forms",
    tags: ["form", "dropdown", "listbox"],
    status: "Stable",
    docsPath: "/components/select",
    previewComponent: "SelectPreview",
    importPath: "@/components/ui/select",
    example: {
      usage: `<Select defaultValue="option-1">
  <SelectTrigger className="w-[200px]">
    <SelectValue placeholder="Choose one" />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="option-1">Option one</SelectItem>
    <SelectItem value="option-2">Option two</SelectItem>
  </SelectContent>
</Select>`,
    },
    registry: {
      type: "component",
      files: [
        "components/ui/select.tsx",
        "lib/utils.ts",
        "lib/fonts.ts",
        "styles/zeroh-theme.css"
      ],
      dependencies: ["@radix-ui/react-select"],
      tailwind: true,
    },
  },
  {
    name: "input-otp",
    displayName: "Input OTP",
    description: "Split input for entering verification codes with automatic focus management.",
    category: "Forms",
    tags: ["form", "verification", "security"],
    status: "Stable",
    docsPath: "/components/input-otp",
    previewComponent: "InputOtpPreview",
    importPath: "@/components/ui/input-otp",
    example: {
      usage: `<InputOTP maxLength={6}>
  <InputOTPGroup>
    <InputOTPSlot index={0} />
    <InputOTPSlot index={1} />
    <InputOTPSlot index={2} />
  </InputOTPGroup>
  <InputOTPSeparator />
  <InputOTPGroup>
    <InputOTPSlot index={3} />
    <InputOTPSlot index={4} />
    <InputOTPSlot index={5} />
  </InputOTPGroup>
</InputOTP>`,
    },
    registry: {
      type: "component",
      files: [
        "components/ui/input-otp.tsx",
        "components/ui/button.tsx",
        "components/ui/label.tsx",
        "lib/utils.ts",
        "lib/fonts.ts",
        "styles/zeroh-theme.css"
      ],
      dependencies: ["input-otp"],
      tailwind: true,
    },
  },
  {
    name: "slider",
    displayName: "Slider",
    description: "A single-thumb slider input for adjusting numeric values along a track.",
    category: "Forms",
    tags: ["form", "range", "control"],
    status: "Stable",
    docsPath: "/components/slider",
    previewComponent: "SliderPreview",
    importPath: "@/components/ui/slider",
    example: {
      usage: `<Slider defaultValue={[50]} max={100} step={1} />`,
    },
    registry: {
      type: "component",
      files: [
        "components/ui/slider.tsx",
        "lib/utils.ts",
        "lib/fonts.ts",
        "styles/zeroh-theme.css"
      ],
      dependencies: ["@radix-ui/react-slider"],
      tailwind: true,
    },
  },
  {
    name: "form",
    displayName: "Form",
    description: "Helper components built on React Hook Form for consistent field layouts and messages.",
    category: "Forms",
    tags: ["forms", "validation", "react-hook-form"],
    status: "Stable",
    docsPath: "/components/form",
    previewComponent: "FormPreview",
    importPath: "@/components/ui/form",
    example: {
      usage: `<Form {...form}>
  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
    <FormField
      control={form.control}
      name="email"
      render={({ field }) => (
        <FormItem>
          <FormLabel>Email</FormLabel>
          <FormControl>
            <Input placeholder="you@example.com" {...field} />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  </form>
</Form>`,
    },
    registry: {
      type: "utility",
      files: [
        "components/ui/form.tsx",
        "components/ui/input.tsx",
        "components/ui/label.tsx",
        "components/ui/button.tsx",
        "components/ui/switch.tsx",
        "lib/utils.ts",
        "lib/fonts.ts",
        "styles/zeroh-theme.css"
      ],
      dependencies: ["react-hook-form", "@hookform/resolvers", "zod"],
      tailwind: true,
    },
  },
  {
    name: "tabs",
    displayName: "Tabs",
    description: "Switch between related views using a horizontal tab interface.",
    category: "Navigation",
    tags: ["navigation", "content switching", "tabs"],
    status: "Stable",
    docsPath: "/components/tabs",
    previewComponent: "TabsPreview",
    importPath: "@/components/ui/tabs",
    example: {
      usage: `<Tabs defaultValue="account">
  <TabsList>
    <TabsTrigger value="account">Account</TabsTrigger>
    <TabsTrigger value="password">Password</TabsTrigger>
  </TabsList>
  <TabsContent value="account">
    {/* account form */}
  </TabsContent>
</Tabs>`,
    },
    registry: {
      type: "component",
      files: [
        "components/ui/tabs.tsx",
        "lib/utils.ts",
        "lib/fonts.ts",
        "styles/zeroh-theme.css"
      ],
      dependencies: ["@radix-ui/react-tabs"],
      tailwind: true,
    },
  },
  {
    name: "badge",
    displayName: "Badge",
    description: "Small status indicator for tagging content or highlighting metadata.",
    category: "Data Display",
    tags: ["status", "label", "metadata"],
    status: "Stable",
    docsPath: "/components/badge",
    previewComponent: "PlaceholderPreview",
    importPath: "@/components/ui/badge",
    example: {
      usage: `<Badge variant="secondary">New</Badge>`,
    },
    registry: {
      type: "component",
      files: ["components/ui/badge.tsx", "lib/utils.ts", "styles/zeroh-theme.css"],
      tailwind: true,
    },
  },
  {
    name: "label",
    displayName: "Label",
    description: "Accessible label for form controls with optional slot rendering.",
    category: "Forms",
    tags: ["form", "a11y", "text"],
    status: "Stable",
    docsPath: "/components/label",
    previewComponent: "PlaceholderPreview",
    importPath: "@/components/ui/label",
    example: {
      usage: `<Label htmlFor="email">Email</Label>`,
    },
    registry: {
      type: "component",
      files: ["components/ui/label.tsx", "lib/utils.ts", "styles/zeroh-theme.css"],
      dependencies: ["@radix-ui/react-label"],
      tailwind: true,
    },
  },
  {
    name: "accordion",
    displayName: "Accordion",
    description: "Collapsible sections that reveal hidden content.",
    category: "Data Display",
    tags: ["collapse", "toggle", "content"],
    status: "Stable",
    docsPath: "/components/accordion",
    previewComponent: "PlaceholderPreview",
    importPath: "@/components/ui/accordion",
    example: {
      usage: `<Accordion type="single" collapsible className="w-full">
  <AccordionItem value="item-1">
    <AccordionTrigger>Is it accessible?</AccordionTrigger>
    <AccordionContent>Yes. It follows WAI-ARIA standards.</AccordionContent>
  </AccordionItem>
</Accordion>`,
    },
    registry: {
      type: "component",
      files: ["components/ui/accordion.tsx", "lib/utils.ts", "styles/zeroh-theme.css"],
      dependencies: ["@radix-ui/react-accordion", "lucide-react"],
      tailwind: true,
    },
  },
  {
    name: "alert",
    displayName: "Alert",
    description: "Banner for surface-level notifications and callouts.",
    category: "Feedback",
    tags: ["notification", "status", "inline"],
    status: "Stable",
    docsPath: "/components/alert",
    previewComponent: "PlaceholderPreview",
    importPath: "@/components/ui/alert",
    example: {
      usage: `<Alert>
  <AlertTitle>Heads up</AlertTitle>
  <AlertDescription>This is a simple alert message.</AlertDescription>
</Alert>`,
    },
    registry: {
      type: "component",
      files: ["components/ui/alert.tsx", "lib/utils.ts", "styles/zeroh-theme.css"],
      tailwind: true,
    },
  },
  {
    name: "alert-dialog",
    displayName: "Alert Dialog",
    description: "Destructive or high-impact confirmation modal.",
    category: "Overlays",
    tags: ["modal", "confirm", "dialog"],
    status: "Stable",
    docsPath: "/components/alert-dialog",
    previewComponent: "PlaceholderPreview",
    importPath: "@/components/ui/alert-dialog",
    example: {
      usage: `<AlertDialog>
  <AlertDialogTrigger>Delete</AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogTitle>Are you sure?</AlertDialogTitle>
      <AlertDialogDescription>This action cannot be undone.</AlertDialogDescription>
    </AlertDialogHeader>
  </AlertDialogContent>
</AlertDialog>`,
    },
    registry: {
      type: "component",
      files: ["components/ui/alert-dialog.tsx", "lib/utils.ts", "styles/zeroh-theme.css"],
      dependencies: ["@radix-ui/react-alert-dialog"],
      tailwind: true,
    },
  },
  {
    name: "aspect-ratio",
    displayName: "Aspect Ratio",
    description: "Container that locks child content to a fixed ratio.",
    category: "Layout",
    tags: ["media", "responsive", "layout"],
    status: "Stable",
    docsPath: "/components/aspect-ratio",
    previewComponent: "PlaceholderPreview",
    importPath: "@/components/ui/aspect-ratio",
    example: {
      usage: `<AspectRatio ratio={16 / 9}>
  <img src="/placeholder.jpg" alt="Thumbnail" className="h-full w-full rounded-md object-cover" />
</AspectRatio>`,
    },
    registry: {
      type: "component",
      files: ["components/ui/aspect-ratio.tsx"],
      dependencies: ["@radix-ui/react-aspect-ratio"],
      tailwind: true,
    },
  },
  {
    name: "avatar",
    displayName: "Avatar",
    description: "Circular avatar with fallback for user initials.",
    category: "Data Display",
    tags: ["user", "profile", "image"],
    status: "Stable",
    docsPath: "/components/avatar",
    previewComponent: "PlaceholderPreview",
    importPath: "@/components/ui/avatar",
    example: {
      usage: `<Avatar>
  <AvatarImage src="/avatar.png" alt="User" />
  <AvatarFallback>JD</AvatarFallback>
</Avatar>`,
    },
    registry: {
      type: "component",
      files: ["components/ui/avatar.tsx", "lib/utils.ts", "styles/zeroh-theme.css"],
      dependencies: ["@radix-ui/react-avatar"],
      tailwind: true,
    },
  },
  {
    name: "breadcrumb",
    displayName: "Breadcrumb",
    description: "Navigation breadcrumbs to show page hierarchy.",
    category: "Navigation",
    tags: ["navigation", "path", "hierarchy"],
    status: "Stable",
    docsPath: "/components/breadcrumb",
    previewComponent: "PlaceholderPreview",
    importPath: "@/components/ui/breadcrumb",
    example: {
      usage: `<Breadcrumb>
  <BreadcrumbList>
    <BreadcrumbItem>
      <BreadcrumbLink href="/">Home</BreadcrumbLink>
    </BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem>
      <BreadcrumbPage>Dashboard</BreadcrumbPage>
    </BreadcrumbItem>
  </BreadcrumbList>
</Breadcrumb>`,
    },
    registry: {
      type: "component",
      files: ["components/ui/breadcrumb.tsx", "lib/utils.ts", "styles/zeroh-theme.css"],
      dependencies: ["lucide-react"],
      tailwind: true,
    },
  },
  {
    name: "calendar",
    displayName: "Calendar",
    description: "Day picker component built on react-day-picker.",
    category: "Data Display",
    tags: ["date", "picker", "scheduling"],
    status: "Stable",
    docsPath: "/components/calendar",
    previewComponent: "PlaceholderPreview",
    importPath: "@/components/ui/calendar",
    example: {
      usage: `<Calendar mode="single" selected={new Date()} onSelect={console.log} className="rounded-md border" />`,
    },
    registry: {
      type: "component",
      files: [
        "components/ui/calendar.tsx",
        "components/ui/button.tsx",
        "lib/utils.ts",
        "styles/zeroh-theme.css"
      ],
      dependencies: ["react-day-picker", "date-fns", "lucide-react"],
      tailwind: true,
    },
  },
  {
    name: "carousel",
    displayName: "Carousel",
    description: "Embla-based carousel for sliding content panels.",
    category: "Data Display",
    tags: ["slides", "media", "gallery"],
    status: "Stable",
    docsPath: "/components/carousel",
    previewComponent: "PlaceholderPreview",
    importPath: "@/components/ui/carousel",
    example: {
      usage: `<Carousel className="w-full">
  <CarouselContent>
    <CarouselItem>Slide one</CarouselItem>
    <CarouselItem>Slide two</CarouselItem>
  </CarouselContent>
  <CarouselPrevious />
  <CarouselNext />
</Carousel>`,
    },
    registry: {
      type: "component",
      files: [
        "components/ui/carousel.tsx",
        "components/ui/button.tsx",
        "lib/utils.ts",
        "styles/zeroh-theme.css"
      ],
      dependencies: ["embla-carousel-react", "lucide-react"],
      tailwind: true,
    },
  },
  {
    name: "collapsible",
    displayName: "Collapsible",
    description: "Primitive for showing and hiding content vertically.",
    category: "Data Display",
    tags: ["toggle", "content", "disclosure"],
    status: "Stable",
    docsPath: "/components/collapsible",
    previewComponent: "PlaceholderPreview",
    importPath: "@/components/ui/collapsible",
    example: {
      usage: `<Collapsible>
  <CollapsibleTrigger>Open</CollapsibleTrigger>
  <CollapsibleContent className="pt-2 text-sm text-muted-foreground">Hidden content</CollapsibleContent>
</Collapsible>`,
    },
    registry: {
      type: "component",
      files: ["components/ui/collapsible.tsx"],
      dependencies: ["@radix-ui/react-collapsible"],
      tailwind: true,
    },
  },
  {
    name: "command",
    displayName: "Command",
    description: "Command palette / combobox component powered by cmdk.",
    category: "Navigation",
    tags: ["search", "palette", "combobox"],
    status: "Stable",
    docsPath: "/components/command",
    previewComponent: "PlaceholderPreview",
    importPath: "@/components/ui/command",
    example: {
      usage: `<Command>
  <CommandInput placeholder="Type a command..." />
  <CommandList>
    <CommandEmpty>No results.</CommandEmpty>
    <CommandGroup heading="Suggestions">
      <CommandItem>Profile</CommandItem>
    </CommandGroup>
  </CommandList>
</Command>`,
    },
    registry: {
      type: "component",
      files: ["components/ui/command.tsx", "lib/utils.ts", "styles/zeroh-theme.css"],
      dependencies: ["cmdk", "lucide-react"],
      tailwind: true,
    },
  },
  {
    name: "context-menu",
    displayName: "Context Menu",
    description: "Right-click contextual menu built on Radix context menu.",
    category: "Navigation",
    tags: ["menu", "contextual", "list"],
    status: "Stable",
    docsPath: "/components/context-menu",
    previewComponent: "PlaceholderPreview",
    importPath: "@/components/ui/context-menu",
    example: {
      usage: `<ContextMenu>
  <ContextMenuTrigger className="rounded-md border p-4">Right click me</ContextMenuTrigger>
  <ContextMenuContent>
    <ContextMenuItem>Copy</ContextMenuItem>
  </ContextMenuContent>
</ContextMenu>`,
    },
    registry: {
      type: "component",
      files: ["components/ui/context-menu.tsx", "lib/utils.ts", "styles/zeroh-theme.css"],
      dependencies: ["@radix-ui/react-context-menu", "lucide-react"],
      tailwind: true,
    },
  },
  {
    name: "dialog",
    displayName: "Dialog",
    description: "Modal dialog with focus trapping and animations.",
    category: "Overlays",
    tags: ["modal", "overlay", "dialog"],
    status: "Stable",
    docsPath: "/components/dialog",
    previewComponent: "PlaceholderPreview",
    importPath: "@/components/ui/dialog",
    example: {
      usage: `<Dialog>
  <DialogTrigger asChild><Button>Open dialog</Button></DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Dialog title</DialogTitle>
      <DialogDescription>Supporting copy.</DialogDescription>
    </DialogHeader>
  </DialogContent>
</Dialog>`,
    },
    registry: {
      type: "component",
      files: [
        "components/ui/dialog.tsx",
        "components/ui/button.tsx",
        "lib/utils.ts",
        "styles/zeroh-theme.css"
      ],
      dependencies: ["@radix-ui/react-dialog", "lucide-react"],
      tailwind: true,
    },
  },
  {
    name: "drawer",
    displayName: "Drawer",
    description: "Bottom sheet built on Vaul for mobile-friendly panels.",
    category: "Overlays",
    tags: ["mobile", "panel", "sheet"],
    status: "Stable",
    docsPath: "/components/drawer",
    previewComponent: "PlaceholderPreview",
    importPath: "@/components/ui/drawer",
    example: {
      usage: `<Drawer>
  <DrawerTrigger>Open drawer</DrawerTrigger>
  <DrawerContent>
    <DrawerHeader>
      <DrawerTitle>Drawer</DrawerTitle>
      <DrawerDescription>Slide up panel.</DrawerDescription>
    </DrawerHeader>
  </DrawerContent>
</Drawer>`,
    },
    registry: {
      type: "component",
      files: ["components/ui/drawer.tsx", "lib/utils.ts", "styles/zeroh-theme.css"],
      dependencies: ["@radix-ui/react-dialog", "lucide-react"],
      tailwind: true,
    },
  },
  {
    name: "dropdown-menu",
    displayName: "Dropdown Menu",
    description: "Button-triggered menu for grouped actions.",
    category: "Navigation",
    tags: ["menu", "actions", "dropdown"],
    status: "Stable",
    docsPath: "/components/dropdown-menu",
    previewComponent: "PlaceholderPreview",
    importPath: "@/components/ui/dropdown-menu",
    example: {
      usage: `<DropdownMenu>
  <DropdownMenuTrigger asChild><Button variant="outline">Open</Button></DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuItem>Profile</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>`,
    },
    registry: {
      type: "component",
      files: [
        "components/ui/dropdown-menu.tsx",
        "components/ui/button.tsx",
        "lib/utils.ts",
        "styles/zeroh-theme.css"
      ],
      dependencies: ["@radix-ui/react-dropdown-menu", "lucide-react"],
      tailwind: true,
    },
  },
  {
    name: "hover-card",
    displayName: "Hover Card",
    description: "Tooltip-like hover card for richer preview content.",
    category: "Overlays",
    tags: ["hover", "card", "preview"],
    status: "Stable",
    docsPath: "/components/hover-card",
    previewComponent: "PlaceholderPreview",
    importPath: "@/components/ui/hover-card",
    example: {
      usage: `<HoverCard>
  <HoverCardTrigger>@zeroh</HoverCardTrigger>
  <HoverCardContent>Card content here.</HoverCardContent>
</HoverCard>`,
    },
    registry: {
      type: "component",
      files: ["components/ui/hover-card.tsx", "lib/utils.ts", "styles/zeroh-theme.css"],
      dependencies: ["@radix-ui/react-hover-card"],
      tailwind: true,
    },
  },
  {
    name: "menubar",
    displayName: "Menubar",
    description: "Horizontal menubar for grouped navigation and commands.",
    category: "Navigation",
    tags: ["menu", "commands", "desktop"],
    status: "Stable",
    docsPath: "/components/menubar",
    previewComponent: "PlaceholderPreview",
    importPath: "@/components/ui/menubar",
    example: {
      usage: `<Menubar>
  <MenubarMenu>
    <MenubarTrigger>File</MenubarTrigger>
    <MenubarContent>
      <MenubarItem>New Tab</MenubarItem>
    </MenubarContent>
  </MenubarMenu>
</Menubar>`,
    },
    registry: {
      type: "component",
      files: ["components/ui/menubar.tsx", "lib/utils.ts", "styles/zeroh-theme.css"],
      dependencies: ["@radix-ui/react-menubar", "lucide-react"],
      tailwind: true,
    },
  },
  {
    name: "navigation-menu",
    displayName: "Navigation Menu",
    description: "Mega-menu navigation with animated content panels.",
    category: "Navigation",
    tags: ["navigation", "menu", "mega"],
    status: "Stable",
    docsPath: "/components/navigation-menu",
    previewComponent: "PlaceholderPreview",
    importPath: "@/components/ui/navigation-menu",
    example: {
      usage: `<NavigationMenu>
  <NavigationMenuList>
    <NavigationMenuItem>
      <NavigationMenuTrigger>Docs</NavigationMenuTrigger>
      <NavigationMenuContent className="p-4">Content</NavigationMenuContent>
    </NavigationMenuItem>
  </NavigationMenuList>
</NavigationMenu>`,
    },
    registry: {
      type: "component",
      files: ["components/ui/navigation-menu.tsx", "lib/utils.ts", "styles/zeroh-theme.css"],
      dependencies: ["@radix-ui/react-navigation-menu", "lucide-react"],
      tailwind: true,
    },
  },
  {
    name: "pagination",
    displayName: "Pagination",
    description: "Pagination UI for list or table navigation.",
    category: "Navigation",
    tags: ["pagination", "list", "navigation"],
    status: "Stable",
    docsPath: "/components/pagination",
    previewComponent: "PlaceholderPreview",
    importPath: "@/components/ui/pagination",
    example: {
      usage: `<Pagination>
  <PaginationContent>
    <PaginationItem><PaginationPrevious href="#" /></PaginationItem>
    <PaginationItem><PaginationLink href="#" isActive>1</PaginationLink></PaginationItem>
    <PaginationItem><PaginationNext href="#" /></PaginationItem>
  </PaginationContent>
</Pagination>`,
    },
    registry: {
      type: "component",
      files: ["components/ui/pagination.tsx", "lib/utils.ts", "styles/zeroh-theme.css"],
      dependencies: ["lucide-react"],
      tailwind: true,
    },
  },
  {
    name: "popover",
    displayName: "Popover",
    description: "Small overlay that displays additional content relative to a trigger.",
    category: "Overlays",
    tags: ["overlay", "floating", "content"],
    status: "Stable",
    docsPath: "/components/popover",
    previewComponent: "PlaceholderPreview",
    importPath: "@/components/ui/popover",
    example: {
      usage: `<Popover>
  <PopoverTrigger asChild><Button variant="outline">Open popover</Button></PopoverTrigger>
  <PopoverContent className="w-64">Popover content</PopoverContent>
</Popover>`,
    },
    registry: {
      type: "component",
      files: [
        "components/ui/popover.tsx",
        "components/ui/button.tsx",
        "lib/utils.ts",
        "styles/zeroh-theme.css"
      ],
      dependencies: ["@radix-ui/react-popover"],
      tailwind: true,
    },
  },
  {
    name: "progress",
    displayName: "Progress",
    description: "Linear progress indicator for task completion.",
    category: "Feedback",
    tags: ["loading", "status", "progress"],
    status: "Stable",
    docsPath: "/components/progress",
    previewComponent: "PlaceholderPreview",
    importPath: "@/components/ui/progress",
    example: {
      usage: `<Progress value={33} />`,
    },
    registry: {
      type: "component",
      files: ["components/ui/progress.tsx", "lib/utils.ts", "styles/zeroh-theme.css"],
      dependencies: ["@radix-ui/react-progress"],
      tailwind: true,
    },
  },
  {
    name: "resizable",
    displayName: "Resizable",
    description: "Resizable panel group for split layouts.",
    category: "Layout",
    tags: ["split", "panels", "resize"],
    status: "Stable",
    docsPath: "/components/resizable",
    previewComponent: "PlaceholderPreview",
    importPath: "@/components/ui/resizable",
    example: {
      usage: `<ResizablePanelGroup direction="horizontal">
  <ResizablePanel defaultSize={50}>Left</ResizablePanel>
  <ResizableHandle />
  <ResizablePanel>Right</ResizablePanel>
</ResizablePanelGroup>`,
    },
    registry: {
      type: "component",
      files: ["components/ui/resizable.tsx", "lib/utils.ts", "styles/zeroh-theme.css"],
      dependencies: ["react-resizable-panels"],
      tailwind: true,
    },
  },
  {
    name: "scroll-area",
    displayName: "Scroll Area",
    description: "Custom scrollbars for overflowing content.",
    category: "Layout",
    tags: ["scroll", "container", "overflow"],
    status: "Stable",
    docsPath: "/components/scroll-area",
    previewComponent: "PlaceholderPreview",
    importPath: "@/components/ui/scroll-area",
    example: {
      usage: `<ScrollArea className="h-40 w-48 rounded-md border p-4">Scrollable content</ScrollArea>`,
    },
    registry: {
      type: "component",
      files: ["components/ui/scroll-area.tsx", "lib/utils.ts", "styles/zeroh-theme.css"],
      dependencies: ["@radix-ui/react-scroll-area"],
      tailwind: true,
    },
  },
  {
    name: "separator",
    displayName: "Separator",
    description: "Semantic separator for dividing content.",
    category: "Layout",
    tags: ["divider", "layout", "line"],
    status: "Stable",
    docsPath: "/components/separator",
    previewComponent: "PlaceholderPreview",
    importPath: "@/components/ui/separator",
    example: {
      usage: `<Separator className="my-4" />`,
    },
    registry: {
      type: "component",
      files: ["components/ui/separator.tsx", "lib/utils.ts", "styles/zeroh-theme.css"],
      dependencies: ["@radix-ui/react-separator"],
      tailwind: true,
    },
  },
  {
    name: "sheet",
    displayName: "Sheet",
    description: "Edge-anchored overlay for secondary flows.",
    category: "Overlays",
    tags: ["overlay", "panel", "drawer"],
    status: "Stable",
    docsPath: "/components/sheet",
    previewComponent: "PlaceholderPreview",
    importPath: "@/components/ui/sheet",
    example: {
      usage: `<Sheet>
  <SheetTrigger asChild><Button>Open sheet</Button></SheetTrigger>
  <SheetContent side="right">
    <SheetHeader>
      <SheetTitle>Sheet title</SheetTitle>
      <SheetDescription>Supportive text.</SheetDescription>
    </SheetHeader>
  </SheetContent>
</Sheet>`,
    },
    registry: {
      type: "component",
      files: [
        "components/ui/sheet.tsx",
        "components/ui/button.tsx",
        "lib/utils.ts",
        "styles/zeroh-theme.css"
      ],
      dependencies: ["@radix-ui/react-dialog", "lucide-react"],
      tailwind: true,
    },
  },
  {
    name: "skeleton",
    displayName: "Skeleton",
    description: "Placeholder skeleton for loading states.",
    category: "Feedback",
    tags: ["loading", "placeholder", "state"],
    status: "Stable",
    docsPath: "/components/skeleton",
    previewComponent: "PlaceholderPreview",
    importPath: "@/components/ui/skeleton",
    example: {
      usage: `<Skeleton className="h-8 w-full" />`,
    },
    registry: {
      type: "component",
      files: ["components/ui/skeleton.tsx", "lib/utils.ts", "styles/zeroh-theme.css"],
      tailwind: true,
    },
  },
  {
    name: "table",
    displayName: "Table",
    description: "Composable table primitives with consistent styling.",
    category: "Data Display",
    tags: ["data", "table", "layout"],
    status: "Stable",
    docsPath: "/components/table",
    previewComponent: "PlaceholderPreview",
    importPath: "@/components/ui/table",
    example: {
      usage: `<Table>
  <TableHeader>
    <TableRow>
      <TableHead>Name</TableHead>
      <TableHead>Status</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell>ZeroH</TableCell>
      <TableCell>Active</TableCell>
    </TableRow>
  </TableBody>
</Table>`,
    },
    registry: {
      type: "component",
      files: ["components/ui/table.tsx", "lib/utils.ts", "styles/zeroh-theme.css"],
      tailwind: true,
    },
  },
  {
    name: "toast",
    displayName: "Toast",
    description: "Sonner-based toast notifications with rich colors.",
    category: "Feedback",
    tags: ["toast", "notification", "overlay"],
    status: "Stable",
    docsPath: "/components/toast",
    previewComponent: "PlaceholderPreview",
    importPath: "@/components/ui/sonner",
    example: {
      usage: `<Toaster />\ntoast.success("Saved");`,
    },
    registry: {
      type: "utility",
      files: ["components/ui/sonner.tsx"],
      dependencies: ["sonner"],
      tailwind: true,
    },
  },
  {
    name: "toggle",
    displayName: "Toggle",
    description: "Single toggle button for on/off state.",
    category: "Forms",
    tags: ["toggle", "button", "state"],
    status: "Stable",
    docsPath: "/components/toggle",
    previewComponent: "PlaceholderPreview",
    importPath: "@/components/ui/toggle",
    example: {
      usage: `<Toggle aria-label="Toggle italic">T</Toggle>`,
    },
    registry: {
      type: "component",
      files: ["components/ui/toggle.tsx", "lib/utils.ts", "styles/zeroh-theme.css"],
      dependencies: ["@radix-ui/react-toggle"],
      tailwind: true,
    },
  },
  {
    name: "toggle-group",
    displayName: "Toggle Group",
    description: "Grouped toggle buttons for single or multiple selection.",
    category: "Forms",
    tags: ["toggle", "group", "selection"],
    status: "Stable",
    docsPath: "/components/toggle-group",
    previewComponent: "PlaceholderPreview",
    importPath: "@/components/ui/toggle-group",
    example: {
      usage: `<ToggleGroup type="multiple">
  <ToggleGroupItem value="bold">B</ToggleGroupItem>
  <ToggleGroupItem value="italic">I</ToggleGroupItem>
</ToggleGroup>`,
    },
    registry: {
      type: "component",
      files: [
        "components/ui/toggle-group.tsx",
        "components/ui/toggle.tsx",
        "lib/utils.ts",
        "styles/zeroh-theme.css"
      ],
      dependencies: ["@radix-ui/react-toggle-group", "@radix-ui/react-toggle"],
      tailwind: true,
    },
  },
  {
    name: "tooltip",
    displayName: "Tooltip",
    description: "Text tooltip for providing inline hints.",
    category: "Overlays",
    tags: ["hint", "overlay", "help"],
    status: "Stable",
    docsPath: "/components/tooltip",
    previewComponent: "PlaceholderPreview",
    importPath: "@/components/ui/tooltip",
    example: {
      usage: `<TooltipProvider>
  <Tooltip>
    <TooltipTrigger asChild><Button variant="outline">Hover me</Button></TooltipTrigger>
    <TooltipContent>Tooltip text</TooltipContent>
  </Tooltip>
</TooltipProvider>`,
    },
    registry: {
      type: "component",
      files: [
        "components/ui/tooltip.tsx",
        "components/ui/button.tsx",
        "lib/utils.ts",
        "styles/zeroh-theme.css"
      ],
      dependencies: ["@radix-ui/react-tooltip"],
      tailwind: true,
    },
  },
];

export function getComponentByName(name: string) {
  return componentsRegistry.find((component) => component.name === name);
}
