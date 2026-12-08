// Server-only helpers for service pictures.
import fs from "node:fs";
import path from "node:path";
import type { Service } from "@/data/services";

const exists = (src: string) => fs.existsSync(path.join(process.cwd(), "public", src));

/** Prefer the sharper .png twin of a .jpg when it exists. */
export const bestImage = (src?: string) => {
  if (!src) return undefined;
  const png = src.replace(/\.jpe?g$/i, ".png");
  return png !== src && exists(png) ? png : src;
};

/** Gallery pictures that really exist on disk (a missing file is dropped, never shown broken). */
export function serviceGallery(service: Service): { src: string; label: string }[] {
  return service.gallery
    .map((g) => ({ src: bestImage(g.src), label: g.label }))
    .filter((g): g is { src: string; label: string } => !!g.src && exists(g.src));
}
