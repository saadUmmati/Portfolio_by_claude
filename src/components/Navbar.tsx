"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import MenuOverlay from "@/components/MenuOverlay";
import DockNav from "@/components/DockNav";
import { display } from "@/components/hero/fonts";

/* Navigation lives in the Dock on the right (desktop). Top-left holds the wordmark;
   below lg a Menu button opens the full-screen menu instead of the Dock. */
export default function Navbar() {
  const pathname = usePathname();
  const [menu, setMenu] = useState(false);

  return (
    <>
      <header className="fixed top-3 left-3 z-[60] flex items-center gap-2 md:top-4 md:left-6">
        <button
          onClick={() => setMenu(true)}
          className="cursor-hover glass rounded-full px-4 py-2.5 font-mono text-xs tracking-[0.06em] uppercase lg:hidden"
        >
          Menu
        </button>
        <Link
          href="/"
          className={`${display.className} cursor-hover glass rounded-full px-5 py-2.5 text-lg font-extrabold tracking-wide`}
          style={{ fontVariationSettings: "'wdth' 125" }}
        >
          SAAD
        </Link>
      </header>

      <DockNav />

      {/* The top bar floats over the page, so inner pages get a little room above their content. */}
      {pathname !== "/" && <div aria-hidden="true" className="h-20 md:h-24" />}

      <MenuOverlay open={menu} onClose={() => setMenu(false)} />
    </>
  );
}
