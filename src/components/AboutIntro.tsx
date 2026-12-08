import Image from "next/image";
import fs from "node:fs";
import path from "node:path";
import { site } from "@/data/site";

// Prefer the full-quality PNG original when one sits next to a compressed JPG.
const best = (src: string) => {
  const png = src.replace(/\.jpe?g$/i, ".png");
  return png !== src && fs.existsSync(path.join(process.cwd(), "public", png)) ? png : src;
};

const ROWS = [
  { text: `Hey, I’m ${site.name.split(" ")[1] ?? site.name}!`, img: "/images/profile-image.jpg", alt: "Portrait" },
  { text: "AI engineer", img: best("/images/projects/clipgallery/hero.png"), alt: "ClipGallery on-device AI app" },
  { text: "On-device AI", img: best("/images/projects/ar-measurement-app/hero.png"), alt: "AR measurement app" },
  { text: "LLM agents", img: best("/images/gallery/agent-tool-calling-diagram.jpg"), alt: "Agent tool-calling diagram" },
  { text: "Automation", img: best("/images/gallery/customer-support-automation.jpg"), alt: "Support automation flow" },
];

const EASE = "ease-[cubic-bezier(.65,0,.35,1)]";

/* Stacked headline rows. Hover (or tap / focus) a row: it fills like a bar, and its picture opens at the
   left, growing in width AND height while the text slides over to make room. Slow and smooth on purpose. */
export default function AboutIntro() {
  return (
    <ul className="border-t border-line">
      {ROWS.map((r) => (
        <li key={r.text} className="border-b border-line">
          <div
            tabIndex={0}
            className={`cursor-hover group relative block outline-none transition-colors duration-700 ${EASE} hover:bg-ink hover:text-bg focus-visible:bg-ink focus-visible:text-bg`}
          >
            <span
              aria-hidden="true"
              className={`absolute top-1/2 left-0 z-20 block h-0 w-0 -translate-y-1/2 overflow-hidden rounded-md transition-[width,height] duration-700 ${EASE} group-hover:h-40 group-hover:w-32 group-focus-visible:h-40 group-focus-visible:w-32 md:group-hover:h-52 md:group-hover:w-40 md:group-focus-visible:h-52 md:group-focus-visible:w-40 [@media(hover:none)]:h-[4.25rem] [@media(hover:none)]:w-14`}
            >
              <Image src={r.img} alt={r.alt} fill sizes="200px" quality={90} className="object-cover" />
            </span>
            <span
              className={`block py-4 pl-0 text-[clamp(2.1rem,6.6vw,6.25rem)] leading-none font-black tracking-tight uppercase transition-[padding] duration-700 ${EASE} group-hover:pl-36 group-focus-visible:pl-36 md:py-6 md:group-hover:pl-48 md:group-focus-visible:pl-48 [@media(hover:none)]:pl-[4.5rem]`}
              style={{ fontVariationSettings: "'wdth' 100" }}
            >
              {r.text}
            </span>
          </div>
        </li>
      ))}
    </ul>
  );
}
