import { mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { componentsRegistry } from "./components.config";

const REGISTRY_SCHEMA_URL = "https://ui.shadcn.com/schema/registry.json";

async function ensureDirectory(path: string) {
  await mkdir(path, { recursive: true });
}

async function generateRegistryFiles() {
  const currentDir = fileURLToPath(new URL(".", import.meta.url));
  const projectRoot = resolve(currentDir, "../..");
  const registryDir = resolve(projectRoot, "registry");
  await ensureDirectory(registryDir);
  const indexEntries: any[] = [];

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

    // Collect entry for the index (same shape as individual component payloads)
    indexEntries.push(payload);

    const filepath = resolve(registryDir, `${component.name}.json`);
    await writeFile(filepath, `${JSON.stringify(payload, null, 2)}\n`);
    console.log(`Generated ${filepath}`);
  }

  // Build the registry manifest expected by the latest shadcn CLI schema
  const pkgJsonPath = resolve(projectRoot, "package.json");
  let registryName = "ZeroH UI";
  let registryHomepage = "https://blade-labs.github.io/blade-shadcn-ui-components";

  try {
    const pkg = JSON.parse(await readFile(pkgJsonPath, "utf-8"));
    registryName = pkg?.name ?? registryName;
    registryHomepage = pkg?.homepage ?? registryHomepage;
  } catch (error) {
    console.warn(`Warning: Could not read package.json for registry metadata: ${error}`);
  }

  const registryManifest = {
    $schema: REGISTRY_SCHEMA_URL,
    name: registryName,
    homepage: registryHomepage,
    items: indexEntries,
  };

  // Emit both the new manifest (registry.json) and a legacy flat index (index.json) for older clients
  const registryJson = `${JSON.stringify(registryManifest, null, 2)}\n`;
  const registryPath = resolve(registryDir, "registry.json");
  await writeFile(registryPath, registryJson);
  console.log(`Generated ${registryPath}`);

  const rootRegistryPath = resolve(projectRoot, "registry.json");
  await writeFile(rootRegistryPath, registryJson);
  console.log(`Generated ${rootRegistryPath}`);

  const indexJson = `${JSON.stringify(indexEntries, null, 2)}\n`;
  const legacyIndexPath = resolve(registryDir, "index.json");
  await writeFile(legacyIndexPath, indexJson);
  console.log(`Generated ${legacyIndexPath}`);

  const rootLegacyIndexPath = resolve(projectRoot, "index.json");
  await writeFile(rootLegacyIndexPath, indexJson);
  console.log(`Generated ${rootLegacyIndexPath}`);
}

generateRegistryFiles().catch((error) => {
  console.error("Failed to generate registry files:", error);
  process.exit(1);
});

