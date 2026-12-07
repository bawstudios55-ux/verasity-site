import fs from "fs";
import path from "path";

/** Server render: inline a section's artwork (public/landing/sections/<name>.svg) into the HTML. */
export function readArtwork(name: string): string {
  return fs.readFileSync(path.join(process.cwd(), "public/landing/sections", `${name}.svg`), "utf8");
}
