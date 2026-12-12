import DockNav from "@/components/DockNav";
import Footer from "@/components/Footer";
import ChatFab from "@/components/ChatFab";
import CursorManager from "@/components/CursorManager";
import SiteBackground from "@/components/SiteBackground";
import CursorPositionHUD from "@/components/CursorPositionHUD";
import MotionProvider from "@/components/motion/MotionProvider";
import ScrollProgress from "@/components/motion/ScrollProgress";
import TopCta from "@/components/TopCta";
import Loader from "@/components/Loader";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <MotionProvider>
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-full focus:bg-accent focus:px-5 focus:py-3 focus:font-mono focus:text-xs focus:text-on-accent focus:uppercase">
        Skip to content
      </a>
      <Loader />
      <ScrollProgress />
      <SiteBackground />
      <CursorManager />
      <CursorPositionHUD />
      <DockNav />
      <main id="main-content" tabIndex={-1} className="flex-1 outline-none">{children}</main>
      <Footer />
      <ChatFab />
      <TopCta />
    </MotionProvider>
  );
}
