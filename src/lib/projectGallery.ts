// Server-only: lists the gallery-NN.* files that really exist for a project.
import fs from "node:fs";
import path from "node:path";
import { PROJECT_IMAGE_ROOT } from "@/lib/projectImages";

export function galleryFor(slug: string, captions: string[] = []): { src: string; label: string }[] {
  const dir = path.join(process.cwd(), "public", "images", "projects", slug);
  let files: string[] = [];
  try {
    files = fs.readdirSync(dir).filter((f) => /^gallery-\d{2}\.(png|jpe?g|webp|avif)$/i.test(f));
  } catch {
    return [];
  }
  // if both gallery-01.png and gallery-01.jpg exist (an old and a new version), the better format wins
  const rank = (n: string) => ["avif", "webp", "jpg", "jpeg", "png"].indexOf(n.split(".").pop()!.toLowerCase());
  const best = new Map<string, string>();
  for (const f of files) {
    const key = f.slice(0, 10); // "gallery-01"
    const cur = best.get(key);
    if (!cur || rank(f) < rank(cur)) best.set(key, f);
  }
  files = [...best.values()].sort();
  return files.map((f, i) => ({
    src: `${PROJECT_IMAGE_ROOT}/${slug}/${f}`,
    label: captions[i] ?? `Screenshot ${i + 1}`,
  }));
}
