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

The MCP server will enumerate components using the registry manifest emitted by `npm run generate:registry`:
- Registry manifest (schema-compliant): `https://blade-labs.github.io/blade-shadcn-ui-components/registry/registry.json`
- Legacy flat index (for older clients): `https://blade-labs.github.io/blade-shadcn-ui-components/registry/index.json`

If enumeration seems stale, publish updated registry files (e.g., GitHub Pages), then restart the MCP server in your editor.

## Extending the design system

- Add or edit components in `src/components/ui`, then update metadata in `src/lib/components.config.ts`.
- Regenerate registry artifacts with `npm run generate:registry` and commit both code + `registry/*.json`.
- Use the docs site to validate previews and usage notes before publishing.
