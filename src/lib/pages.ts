export const isPagesPreview = process.env.NEXT_PUBLIC_PAGES_PREVIEW === "true";

// next/image expects the full public path, including the project subdirectory.
export function assetPath(path: string) {
  return path.startsWith("/") && !path.startsWith("//")
    ? (process.env.NEXT_PUBLIC_PAGES_BASE_PATH ?? "") + path
    : path;
}
