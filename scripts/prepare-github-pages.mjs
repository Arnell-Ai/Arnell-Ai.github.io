import { readdir, readFile, mkdir, writeFile, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const assetsRoot = path.join(root, "src", "assets");
const publicAssets = path.join(root, "public", "assets");
const basePath = "/lovable-credits-guide/";

async function findDescriptors(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...(await findDescriptors(fullPath)));
    else if (entry.name.endsWith(".asset.json")) files.push(fullPath);
  }
  return files;
}

await mkdir(publicAssets, { recursive: true });
const descriptors = await findDescriptors(assetsRoot);

for (const descriptorPath of descriptors) {
  const descriptor = JSON.parse(await readFile(descriptorPath, "utf8"));
  if (!descriptor.project_id || !descriptor.url || !descriptor.original_filename) {
    throw new Error(`Invalid Lovable asset descriptor: ${descriptorPath}`);
  }

  const filename = path.basename(descriptor.original_filename);
  const assetPath = path.join(publicAssets, filename);

  // Check if asset already exists locally
  let assetExists = false;
  try {
    await stat(assetPath);
    assetExists = true;
  } catch {
    assetExists = false;
  }

  if (!assetExists) {
    // Download from Lovable CDN if not cached
    const sourceUrl = new URL(
      descriptor.url,
      `https://id-preview--${descriptor.project_id}.lovable.app`,
    );
    const response = await fetch(sourceUrl);
    if (!response.ok) {
      throw new Error(`Asset download failed (${response.status}): ${sourceUrl}`);
    }

    await writeFile(
      assetPath,
      Buffer.from(await response.arrayBuffer()),
    );
    console.log(`Downloaded ${filename}`);
  } else {
    console.log(`Using cached ${filename}`);
  }

  descriptor.url = `${basePath}assets/${filename}`;
  await writeFile(descriptorPath, `${JSON.stringify(descriptor, null, 2)}\n`);
  console.log(`Prepared ${filename}`);
}

await writeFile(path.join(root, "public", ".nojekyll"), "");
