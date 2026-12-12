"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { BookOpen, Briefcase, FileText, Home, Layers, Mail, Moon, Sun, User } from "lucide-react";
import dynamic from "next/dynamic";
import type { DockItemData } from "@/components/rb/Dock/Dock";
import { useWideScreen } from "@/lib/usePointerFine";

const Dock = dynamic(() => import("@/components/rb/Dock/Dock"), { ssr: false });
import MenuOverlay from "@/components/MenuOverlay";
import { useMotion } from "@/components/motion/MotionProvider";
import { switchTheme } from "@/lib/themeTransition";

const SECTIONS = ["work", "about", "services", "experience", "contact"];

/* Navigation as a vertical dock on the right edge (icons grow toward the mouse, labels on hover).
   Phones get a Menu button at the top-left that opens the full-screen menu instead. */
export default function DockNav() {
  const wide = useWideScreen();
  const pathname = usePathname();
  const router = useRouter();
  const { lenisRef } = useMotion();
  const [menu, setMenu] = useState(false);
  const [dark, setDark] = useState(true);
  const [section, setSection] = useState<string | null>(null);

  useEffect(() => setDark(document.documentElement.classList.contains("dark")), [pathname]);

  // highlight the dock icon of the section you are looking at (home page only)
  useEffect(() => {
    if (pathname !== "/") { setSection(null); return; }
    const els = SECTIONS.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setSection(e.target.id)), { rootMargin: "-45% 0px -50% 0px" });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [pathname]);

  const toTop = () => (lenisRef.current ? lenisRef.current.scrollTo(0) : window.scrollTo({ top: 0, behavior: "smooth" }));
  const to = (id: string) => () => {
    if (pathname !== "/") return router.push(`/#${id}`);
    const el = document.getElementById(id);
    if (!el) return;
    if (lenisRef.current) lenisRef.current.scrollTo(el, { offset: -16 });
    else el.scrollIntoView({ behavior: "smooth" });
  };
  const toggleTheme = () => {
    const next = !document.documentElement.classList.contains("dark");
    switchTheme(() => {
      document.documentElement.classList.toggle("dark", next);
      try { localStorage.setItem("theme", next ? "dark" : "light"); } catch {}
      setDark(next);
    });
  };

  const items: DockItemData[] = [
    { icon: <Home size="1em" />, label: "Home", active: pathname === "/" && !section, onClick: () => (pathname === "/" ? toTop() : router.push("/")) },
    { icon: <Briefcase size="1em" />, label: "Work", active: pathname.startsWith("/projects"), onClick: () => router.push("/projects") },
    { icon: <User size="1em" />, label: "About", active: section === "about", onClick: to("about") },
    { icon: <Layers size="1em" />, label: "Services", active: pathname.startsWith("/services"), onClick: () => router.push("/services") },
    { icon: <BookOpen size="1em" />, label: "Journal", active: pathname.startsWith("/blog"), onClick: () => router.push("/blog") },
    { icon: <Mail size="1em" />, label: "Contact", active: section === "contact", onClick: to("contact") },
    { icon: <FileText size="1em" />, label: "Resume", onClick: () => window.open("/resume", "_blank") },
    { icon: dark ? <Sun size="1em" /> : <Moon size="1em" />, label: dark ? "Light theme" : "Dark theme", onClick: toggleTheme },
  ];

  return (
    <>
      <div className="dock-host pointer-events-none fixed inset-y-0 right-0 z-[60] hidden w-28 lg:block">
        {wide && <Dock items={items} position="right" showLabels showIndicators tiles={false} accentColor="#8b5cf6" />}
      </div>

      <div className="fixed top-4 left-4 z-[60] flex items-center gap-3 md:top-6 md:left-6">
        <button onClick={() => setMenu(true)} className="glass cursor-hover rounded-full px-5 py-3 font-mono text-xs tracking-[0.08em] uppercase lg:hidden">
          Menu
        </button>
      </div>

      {/* nothing floats in the flow any more, so inner pages get room for the top bar */}
      {pathname !== "/" && <div aria-hidden="true" className="h-20 md:h-24" />}

      <MenuOverlay open={menu} onClose={() => setMenu(false)} />
    </>
  );
}
