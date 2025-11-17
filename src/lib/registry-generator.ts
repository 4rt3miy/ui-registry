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

  for (const component of componentsRegistry) {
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
          
          // Build the file entry - CSS files don't need path, others need full relative path
          const fileEntry: any = {
            type: fileType,
            content,
          };
          
          // Only add path for non-CSS files (CSS is handled separately by the CLI)
          if (!filePath.endsWith(".css")) {
            fileEntry.path = relativePath;
          }
          
          return fileEntry;
        } catch (error) {
          console.warn(`Warning: Could not read file ${fullPath}: ${error}`);
          // Return placeholder if file doesn't exist
          const fileEntry: any = {
            type: filePath.endsWith(".css") ? "registry:style" : "registry:component",
            content: `// File not found: ${filePath}`,
          };
          
          if (!filePath.endsWith(".css")) {
            fileEntry.path = relativePath;
          }
          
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
}

generateRegistryFiles().catch((error) => {
  console.error("Failed to generate registry files:", error);
  process.exit(1);
});

