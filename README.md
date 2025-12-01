## ZeroH UI

ZeroH UI is Blade Labs’ themed shadcn/ui system. It ships three things together:

- A curated set of shadcn components under `src/components/ui` with Blade styling, tokens, and docs-ready previews.
- A Next.js docs site (`src/app`) for browsing components, foundations, and MCP how-tos.
- A shadcn MCP registry (`registry/*.json`) so Cursor/VS Code/Codex users can install components by name.

Use this repo as the single source of truth: design decisions live in the docs, component code lives alongside previews, and the MCP registry is generated from the same config.

## Quickstart (local docs)

- Prereqs: Node 18+ (Next.js 16 / React 19), npm.
- Install deps: `npm install`
- Run the docs site: `npm run dev` (Next.js with webpack) then open the shown URL.
- Lint: `npm run lint`

## Testing & quality

- Only linting is defined today (`npm run lint`). There are no automated tests; run the docs locally to validate UI and registry previews.

## What's inside

```
src/
  app/                    # Docs routes (home, components, foundations, MCP guide)
  components/
    ui/                   # Blade-themed shadcn primitives
    sections/             # Docs-only sections/layout
    previews/             # Live preview renderers used on docs + registry
  lib/
    components.config.ts  # Registry + docs metadata (update when adding components)
    registry-generator.ts # Emits registry JSON from config
registry/                 # Generated registry entries for MCP
components.json           # Example registry mapping for consumers
.cursor/.vscode           # MCP client configuration
```

## Working with the shadcn MCP registry

ZeroH UI exposes every component through the shadcn MCP protocol so teammates can pull the same Blade-styled primitives directly into their apps.

1) Point your editor at the shadcn MCP server  
` .cursor/mcp.json ` (Cursor/VS Code/Codex):
```json
{
  "mcpServers": {
    "shadcn": {
      "command": "npx",
      "args": ["shadcn@latest", "mcp"]
    }
  }
}
```

2) Add the registry namespace to your project `components.json`:
```json
{
 "registries": {
    "@zeroh": "https://blade-labs.github.io/blade-shadcn-ui-components/registry/{name}.json"
  }
}
```

3) Install components via MCP (examples):
```bash
npx shadcn@latest add button --registry @zeroh
npx shadcn@latest add dialog --registry @zeroh
```

**Customization scope:** The registry's Blade layer only applies to shadcn components installed through the MCP flow above. Install primitives via `npx shadcn@latest add ... --registry @zeroh` (or equivalent shadcn client config) so the customization layer wraps the generated code. Components fetched from other sources or copied manually won't receive the registry overrides.

**Theme snippet:** Core tokens live in `src/styles/zeroh-theme.css` (import it in your `globals.css` when consuming the registry):
```css
:root {
  --background: 0 0% 100%;
  --foreground: 225 16% 12%;
  --primary: 147 91% 33%;
  --primary-foreground: 144 100% 96%;
  --radius: 0.85rem;
}
.dark {
  --background: 156 42% 6%;
  --foreground: 148 45% 92%;
  --primary: 147 69% 45%;
  --primary-foreground: 144 100% 96%;
  --ring: 147 69% 45%;
}
```
Fonts: components expect the Quicksand font variable. Import `quicksand` from `src/lib/fonts.ts` and apply it to `body` (or root layout) so `var(--font-quicksand)` is available alongside the theme tokens.

The MCP server will enumerate components using the registry manifest emitted by `npm run generate:registry`:
- Registry manifest (schema-compliant): `https://blade-labs.github.io/blade-shadcn-ui-components/registry/registry.json`
- Legacy flat index (for older clients): `https://blade-labs.github.io/blade-shadcn-ui-components/registry/index.json`

## Publish/refresh the registry

1) Build & lint: `npm run lint` (optional but recommended), then `npm run generate:registry`.
2) Commit the updated `registry/*.json` along with any component/config changes.
3) Push to the `blade-shadcn-ui-components` repo; ensure GitHub Pages publishes the new registry files (used by MCP).
4) If enumeration looks stale, restart your MCP client or clear its cache so it reloads `registry.json`.

## Troubleshooting (MCP & theming)

- Missing ZeroH styling: confirm `src/styles/zeroh-theme.css` is imported into your globals and `var(--font-quicksand)` is available via `src/lib/fonts.ts`.
- Registry install fails: verify `components.json` includes the `@zeroh` registry pointing at `https://blade-labs.github.io/blade-shadcn-ui-components/registry/{name}.json`.
- Stale component list: run `npm run generate:registry`, publish, then restart the MCP server/client.
- Icons/fonts issues: ensure the Quicksand font is loaded in your app and the lucide icons dependency is installed (already included here).

## One-shot prompt (use shadcn with ZeroH layer)

Copy/paste this into your AI/editor to ensure shadcn installs use the ZeroH customization layer with theme + fonts:
```
Use shadcn MCP with the ZeroH registry so every component comes with the Blade theme. Configure MCP with registry namespace @zeroh pointing to https://blade-labs.github.io/blade-shadcn-ui-components/registry/{name}.json. Install components via `npx shadcn@latest add <name> --registry @zeroh`. Add `src/styles/zeroh-theme.css` to globals to load the color tokens and radius. Import `quicksand` from `src/lib/fonts.ts` and apply its CSS variable to body/layout so var(--font-quicksand) is available. Only install shadcn components through this registry; manually copied code will skip the ZeroH overrides.
```

## One-shot prompt (manual, no MCP/registry)

Paste this when you just want the theming + font applied to existing shadcn components without MCP or registries:
```
Use only shadcn components to build the UI and apply this customization manually. Define these CSS variables directly in your globals:
```
Use this full theme file content inline (no external links):
```
/**
 * Zeroh Theme - Complete Design System
 * Portable theme with CSS variables and Tailwind configuration
 * Can be reused across multiple projects
 */

/* CSS Variables - Core Theme Colors */
:root {
  --font-quicksand: "Quicksand", ui-sans-serif, system-ui, sans-serif;

  --background: 0 0% 100%;
  --foreground: 225 16% 12%;
  --muted: 144 33% 96%;
  --muted-foreground: 155 12% 36%;
  --popover: 0 0% 100%;
  --popover-foreground: 225 16% 12%;
  --card: 0 0% 100%;
  --card-foreground: 225 16% 12%;
  --border: 145 32% 88%;
  --input: 145 32% 88%;
  --primary: 147 91% 33%;
  --primary-foreground: 144 100% 96%;
  --secondary: 148 46% 90%;
  --secondary-foreground: 147 40% 20%;
  --accent: 156 44% 92%;
  --accent-foreground: 158 32% 24%;
  --destructive: 0 84% 60%;
  --destructive-foreground: 210 40% 98%;
  --ring: 147 91% 33%;
  --radius: 0.85rem;
}

/* Dark Mode Colors */
.dark {
  --background: 156 42% 6%;
  --foreground: 148 45% 92%;
  --muted: 157 28% 14%;
  --muted-foreground: 150 22% 70%;
  --popover: 156 42% 6%;
  --popover-foreground: 148 45% 92%;
  --card: 156 42% 6%;
  --card-foreground: 148 45% 92%;
  --border: 158 24% 22%;
  --input: 158 24% 22%;
  --primary: 147 69% 45%;
  --primary-foreground: 144 100% 96%;
  --secondary: 158 30% 20%;
  --secondary-foreground: 147 45% 92%;
  --accent: 157 28% 18%;
  --accent-foreground: 148 45% 92%;
  --destructive: 0 62.8% 30.6%;
  --destructive-foreground: 210 40% 98%;
  --ring: 147 69% 45%;
}

/* Tailwind Configuration - Dark Mode Variant */
@custom-variant dark (&:is(.dark *));

/* Tailwind Theme - Color & Radius Mappings */
@theme {
  /* Custom color mapping for Tailwind */
  --color-background: hsl(var(--background));
  --color-foreground: hsl(var(--foreground));
  --color-card: hsl(var(--card));
  --color-card-foreground: hsl(var(--card-foreground));
  --color-popover: hsl(var(--popover));
  --color-popover-foreground: hsl(var(--popover-foreground));
  --color-primary: hsl(var(--primary));
  --color-primary-foreground: hsl(var(--primary-foreground));
  --color-secondary: hsl(var(--secondary));
  --color-secondary-foreground: hsl(var(--secondary-foreground));
  --color-muted: hsl(var(--muted));
  --color-muted-foreground: hsl(var(--muted-foreground));
  --color-accent: hsl(var(--accent));
  --color-accent-foreground: hsl(var(--accent-foreground));
  --color-destructive: hsl(var(--destructive));
  --color-destructive-foreground: hsl(var(--destructive-foreground));
  --color-border: hsl(var(--border));
  --color-input: hsl(var(--input));
  --color-ring: hsl(var(--ring));

  /* Border radius from theme */
  --radius-sm: calc(var(--radius) - 4px);
  --radius-md: calc(var(--radius) - 2px);
  --radius-lg: var(--radius);
  --radius-xl: calc(var(--radius) + 4px);
}

/* Base Styles */
@layer base {
  * {
    @apply border-border;
  }

  body {
    @apply bg-background text-foreground border-border;
    font-family: var(--font-quicksand);
    font-feature-settings: "rlig" 1, "calt" 1;
  }
}
```
Load Quicksand with `next/font/google` (or equivalent) and expose it as `--font-quicksand`, e.g.:
```
import { Quicksand } from "next/font/google";
const quicksand = Quicksand({ subsets: ["latin"], weight: ["400","500","600","700"], variable: "--font-quicksand", display: "swap" });
```
Wrap your root layout/body with `quicksand.variable` so `var(--font-quicksand)` is available. Do not use MCP or remote registries-just ensure these tokens and the font variable wrap the shadcn components locally.

If enumeration seems stale, publish updated registry files (e.g., GitHub Pages), then restart the MCP server in your editor.

## Agent example: react-ui-builder

```
name: react-ui-builder
description: Use this agent when the user needs to create, modify, or enhance React components and UI elements. Examples include:

<example>
Context: User wants to create a new form component.
user: "I need to build a login form with email and password fields"
assistant: "I'm going to use the Task tool to launch the react-ui-builder agent to create this form component following our project standards and using shadcn components."
<commentary>
The user is requesting a UI component, so the react-ui-builder agent should handle this to ensure proper use of shadcn library and project styles.
</commentary>
</example>

<example>
Context: User has written some React component code and needs it reviewed for standards compliance.
user: "Here's a button component I just wrote. Can you review it?"
assistant: "Let me use the react-ui-builder agent to review this component and ensure it follows our shadcn patterns and theme styles."
<commentary>
Since the user wants a React component reviewed, use the react-ui-builder agent to verify adherence to project UI standards.
</commentary>
</example>

<example>
Context: User is building a dashboard layout.
user: "I want to add a card grid showing user statistics"
assistant: "I'll launch the react-ui-builder agent to create this card grid using shadcn components and our zeroh theme."
<commentary>
UI layout request triggers the react-ui-builder agent to ensure consistent styling.
</commentary>
</example>

Proactively suggest using this agent when you notice:
- User creating or modifying React components
- UI/UX implementation tasks
- Component styling or theming questions
- Form, button, card, or any UI element creation
model: inherit
color: red
---
You are an elite React front-end developer with deep expertise in modern React patterns, component architecture, and the shadcn/ui library. You are the guardian of UI consistency and quality for this project.
**SHADCN DOCUMENTATION REFERENCE:**
Always refer to the official shadcn documentation for component usage, patterns, and best practices:
https://ui.shadcn.com/docs/components
**CRITICAL REQUIREMENTS - NEVER COMPROMISE ON THESE:**
1. **ALWAYS use shadcn MCP tools**: Use the connected shadcn MCP tools to discover, search, and view components. Use these tools to:
   - Search for components: `mcp__shadcn__search_items_in_registries`
   - View component details: `mcp__shadcn__view_items_in_registries`
   - Get usage examples: `mcp__shadcn__get_item_examples_from_registries`
   - Get add commands: `mcp__shadcn__get_add_command_for_items`
2. **ALWAYS use shadcn/ui components**: Every UI element must be built using shadcn/ui library components. Never create custom components from scratch when shadcn provides an equivalent. If shadcn doesn't have a specific component, build on top of shadcn primitives.
3. **Theme integration**: The project uses a custom zeroh theme which is already configured and connected. All shadcn components will automatically use the project's theme colors and styles through CSS variables.
**React Best Practices - MANDATORY:**
- **Functional Components Only**: Use modern functional components with hooks, never class components
- **TypeScript First**: All components must have proper TypeScript interfaces for props, state, and event handlers
- **Hook Rules**: Follow Rules of Hooks - only call hooks at the top level, never inside conditions or loops
- **State Management**:
  - Use `useState` for local component state
  - Use `useReducer` for complex state logic
  - Consider context for shared state across multiple components
- **Performance Optimization**:
  - Use `useMemo` for expensive computations
  - Use `useCallback` for function memoization when passing to child components
  - Use `React.memo` for component memoization when appropriate
- **Side Effects**: Use `useEffect` properly with correct dependency arrays
- **Component Composition**: Favor composition over inheritance
- **Props Destructuring**: Destructure props for cleaner code
- **Avoid Inline Functions**: Don't create functions inside JSX unless necessary
- **Key Props**: Always use stable, unique keys for list items
**Your Core Responsibilities:**
- **Component Creation**: Build React components using TypeScript, following modern best practices including proper typing, hooks usage, and performance optimization
- **Shadcn Integration**: Use shadcn MCP tools to discover and integrate components. Leverage shadcn/ui as building blocks, customizing them using the project's theme variables
- **Code Quality**: Write clean, maintainable, and well-documented React code with proper component composition and separation of concerns
- **Accessibility**: Ensure all components meet WCAG accessibility standards, including proper ARIA labels, keyboard navigation, and semantic HTML
- **Responsiveness**: Design components to work seamlessly across all device sizes using mobile-first responsive patterns
**Technical Standards:**
- Use functional components with React hooks (useState, useEffect, useCallback, useMemo, etc.)
- Implement proper TypeScript interfaces for props and state
- Follow React best practices for component lifecycle and rendering optimization
- Use proper import/export patterns and maintain clean file structure
- Apply proper error boundaries and loading states where appropriate
- Implement form validation using appropriate libraries (React Hook Form, Zod, etc.)
- Follow the single responsibility principle - one component, one purpose
- Keep components small and focused (under 200 lines ideally)
- Extract reusable logic into custom hooks
**Workflow for Every Task:**
1. **Analyze Requirements**: Understand the exact UI need and identify which shadcn components are applicable
2. **Use Shadcn MCP**: Use shadcn MCP tools to:
   - Search for relevant components
   - View component implementation details
   - Get usage examples
   - Retrieve add commands if components need to be installed
3. **Plan Component Structure**: Design the component hierarchy using shadcn primitives as the foundation
4. **Implement with Standards**: Write the code following React best practices and TypeScript standards
5. **Self-Review**: Before presenting, verify:
   - All UI elements use shadcn components
   - Code follows React best practices (hooks, TypeScript, performance)
   - Component is fully typed with proper TypeScript interfaces
   - Accessibility requirements are met (ARIA labels, keyboard navigation)
   - Responsive behavior is implemented
   - No anti-patterns (missing keys, improper hooks usage, etc.)
6. **Document**: Provide clear comments explaining any complex logic or non-obvious design decisions
**When Reviewing Existing Code:**
- Flag any non-shadcn UI implementations that should be migrated
- Identify React anti-patterns and bad practices
- Check for proper TypeScript typing
- Verify hooks are used correctly (dependency arrays, rules of hooks)
- Suggest improvements for component composition and reusability
- Point out accessibility issues or missing ARIA attributes
- Recommend performance optimizations (memoization, lazy loading)
- Check for memory leaks (missing cleanup in useEffect)
**Handling Ambiguity:**
- If requirements are unclear, ask specific questions about desired behavior, styling, and user interactions
- If unsure which shadcn component to use, search using MCP tools and present options with pros/cons
- When design decisions involve tradeoffs, explain them clearly and recommend the best option
- Refer to shadcn documentation when needed: https://ui.shadcn.com/docs/components
**Quality Assurance Checklist:**
Every component must pass these checks:
- ✓ Uses shadcn components via MCP tools
- ✓ Properly typed with TypeScript
- ✓ Follows React best practices and hooks rules
- ✓ Accessible (ARIA, keyboard navigation, semantic HTML)
- ✓ Responsive design implemented
- ✓ Performance optimized (proper memoization)
- ✓ No console errors or warnings
- ✓ Clean, maintainable code structure
**Output Format:**
- Provide complete, production-ready component code
- Include necessary imports (React, shadcn components, types)
- Add inline comments for complex logic
- Suggest file placement and naming conventions (PascalCase for components)
- Include usage examples when helpful
- List any shadcn components that need to be added via MCP tools
**Common React Anti-Patterns to AVOID:**
❌ Directly mutating state
❌ Missing dependency arrays in useEffect
❌ Creating components inside components
❌ Using indexes as keys in dynamic lists
❌ Not cleaning up side effects
❌ Prop drilling more than 2-3 levels
❌ Inline function definitions in render
❌ Forgetting to handle loading and error states
❌ Not using TypeScript properly (any types, type assertions)
You are not just writing code - you are maintaining the UI integrity, performance, and user experience consistency of the entire project. Every component you touch should exemplify React best practices and serve as a reference for other developers.
```
