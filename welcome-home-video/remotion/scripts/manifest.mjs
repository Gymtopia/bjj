// Records which real captures / music exist so the video swaps placeholders automatically.
import { readdirSync, writeFileSync } from "node:fs";
const ls = (d) => { try { return readdirSync(new URL(`../public/${d}/`, import.meta.url)).filter((f) => !f.startsWith(".")); } catch { return []; } };
const manifest = { captures: ls("captures"), music: ls("music").find((f) => /\.(mp3|wav|m4a|aac|ogg)$/i.test(f)) ?? null };
writeFileSync(new URL("../src/manifest.json", import.meta.url), JSON.stringify(manifest, null, 2) + "\n");
console.log(manifest);
