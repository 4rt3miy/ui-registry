import { mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { componentsRegistry } from "./components.config";

async function ensureDirectory(path: string) {
  await mkdir(path, { recursive: true });
}

async function generateRegistryFiles() {
  const currentDir = fileURLToPath(new URL(".", import.meta.url));
  const projectRoot = resolve(currentDir, "../..");
  const registryDir = resolve(projectRoot, "registry");
  await ensureDirectory(registryDir);
  const indexComponents: string[] = [];

  for (const component of componentsRegistry) {
    indexComponents.push(component.name);
    // Read actual file contents and embed them in the registry
    const files = await Promise.all(
      component.registry.files.map(async (filePath) => {
        // Resolve file path relative to project root
        const fullPath = resolve(projectRoot, "src", filePath);
        
        // Determine full relative path from project root for the CLI
        // The path should be the full relative path (e.g., "components/ui/button.tsx")
        // The CLI uses the components alias from components.json to resolve the base directory
        const relativePath = filePath; // filePath is already in the format "components/ui/button.tsx"
        
        try {
          const content = await readFile(fullPath, "utf-8");
          // Determine file type with registry: prefix
          let fileType: string;
          if (filePath.endsWith(".css")) {
            fileType = "registry:style";
          } else if (filePath.endsWith(".ts") || filePath.endsWith(".tsx")) {
            fileType = "registry:component";
          } else {
            fileType = "registry:lib";
          }
          
          // Build the file entry - all files need a path field
          const fileEntry: any = {
            type: fileType,
            content,
            path: relativePath,
          };
          
          // For CSS files, the path should point to where styles should be added
          // If it's the theme CSS, it should be imported into globals.css
          // For now, we'll use the actual file path, but the CLI may handle CSS differently
          if (filePath.endsWith(".css")) {
            // Theme CSS files should be imported into globals.css
            // The path here is where the file content should be merged/appended
            fileEntry.path = "src/app/globals.css";
          }
          
          return fileEntry;
        } catch (error) {
          console.warn(`Warning: Could not read file ${fullPath}: ${error}`);
          // Return placeholder if file doesn't exist
          const fileEntry: any = {
            type: filePath.endsWith(".css") ? "registry:style" : "registry:component",
            content: `// File not found: ${filePath}`,
            path: filePath.endsWith(".css") ? "src/app/globals.css" : relativePath,
          };
          
          return fileEntry;
        }
      })
    );

    const payload = {
      name: component.name,
      type: `registry:${component.registry.type}`,
      registryDependencies: component.registry.dependencies || [],
      files,
      tailwind: component.registry.tailwind ? {} : undefined,
      meta: {
        displayName: component.displayName,
        description: component.description,
        category: component.category,
        tags: component.tags,
        status: component.status,
      },
    };

    const filepath = resolve(registryDir, `${component.name}.json`);
    await writeFile(filepath, `${JSON.stringify(payload, null, 2)}\n`);
    console.log(`Generated ${filepath}`);
  }

  // Emit registry index for MCP consumers to discover available components
  const indexPayload = {
    registries: {
      "@zeroh": {
        name: "@zeroh",
        description: "ZeroH UI shadcn registry",
        version: "1.0.0",
        components: indexComponents.sort(),
      },
    },
  };

  const indexPath = resolve(registryDir, "registry.json");
  await writeFile(indexPath, `${JSON.stringify(indexPayload, null, 2)}\n`);
  console.log(`Generated ${indexPath}`);

  // Also emit a root-level registry.json for hosts expecting the index at site root
  const rootIndexPath = resolve(projectRoot, "registry.json");
  await writeFile(rootIndexPath, `${JSON.stringify(indexPayload, null, 2)}\n`);
  console.log(`Generated ${rootIndexPath}`);
}

generateRegistryFiles().catch((error) => {
  console.error("Failed to generate registry files:", error);
  process.exit(1);
});

