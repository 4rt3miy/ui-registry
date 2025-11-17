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
        
        // Determine target path for the CLI
        // Components go to components/ui, lib files go to lib, styles go to styles
        let target: string;
        if (filePath.startsWith("components/ui/")) {
          target = filePath.replace("components/ui/", "");
        } else if (filePath.startsWith("lib/")) {
          target = filePath.replace("lib/", "");
        } else if (filePath.startsWith("styles/")) {
          target = filePath.replace("styles/", "");
        } else {
          target = filePath;
        }
        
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
          
          return {
            type: fileType,
            content,
            target: filePath.endsWith(".css") ? undefined : target, // CSS files are handled differently
          };
        } catch (error) {
          console.warn(`Warning: Could not read file ${fullPath}: ${error}`);
          // Return placeholder if file doesn't exist
          return {
            type: filePath.endsWith(".css") ? "registry:style" : "registry:component",
            content: `// File not found: ${filePath}`,
            target: filePath.endsWith(".css") ? undefined : target,
          };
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

