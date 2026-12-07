/**
 * Browser build: the artwork is already in the server-rendered HTML, so it is
 * deliberately left out of the JavaScript (it is several megabytes).
 * After client-side navigation Landing.tsx fetches it instead.
 */
export function readArtwork(_name: string): string {
  return "";
}
