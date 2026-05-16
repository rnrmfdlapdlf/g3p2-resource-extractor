import { copyFile, mkdir } from "node:fs/promises";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
await mkdir(resolve(root, "dist"), { recursive: true });
await copyFile(resolve(root, "src", "index.html"), resolve(root, "dist", "g3p2-resource-extractor.html"));
console.log("dist/g3p2-resource-extractor.html");
