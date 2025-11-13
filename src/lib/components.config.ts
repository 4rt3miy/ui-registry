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
];

export function getComponentByName(name: string) {
  return componentsRegistry.find((component) => component.name === name);
}

