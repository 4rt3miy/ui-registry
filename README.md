## ZeroH UI

ZeroH UI is Blade Labs’ themed shadcn/ui system. It ships three things together:

- A curated set of shadcn components under `src/components/ui` with Blade styling, tokens, and docs-ready previews.
- A Next.js docs site (`src/app`) for browsing components, foundations, and MCP how-tos.
- A shadcn MCP registry (`registry/*.json`) so Cursor/VS Code/Codex users can install components by name.

Use this repo as the single source of truth: design decisions live in the docs, component code lives alongside previews, and the MCP registry is generated from the same config.

## What’s inside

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

## Prerequisites

- Node 18+ and npm (Next.js 16 + React 19)
- Tailwind CLI is bundled; no global install required.

## Local development

1. Install deps: `npm install`
2. Run the docs site: `npm run dev` (default `http://localhost:3000`)
3. Lint: `npm run lint`
4. Build (for deployment): `npm run build`
5. Regenerate MCP registry JSON after changing `components.config.ts`: `npm run generate:registry`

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
:root {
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
body { font-family: var(--font-quicksand); font-feature-settings: "rlig" 1, "calt" 1; }
```
Load Quicksand with `next/font/google` (or equivalent) and expose it as `--font-quicksand`, e.g.:
```
import { Quicksand } from "next/font/google";
const quicksand = Quicksand({ subsets: ["latin"], weight: ["400","500","600","700"], variable: "--font-quicksand", display: "swap" });
```
Wrap your root layout/body with `quicksand.variable` so `var(--font-quicksand)` is available. Do not use MCP or remote registries—just ensure these tokens and the font variable wrap the shadcn components locally.
```

If enumeration seems stale, publish updated registry files (e.g., GitHub Pages), then restart the MCP server in your editor.

## Extending the design system

- Add or edit components in `src/components/ui`, then update metadata in `src/lib/components.config.ts`.
- Regenerate registry artifacts with `npm run generate:registry` and commit both code + `registry/*.json`.
- Use the docs site to validate previews and usage notes before publishing.
