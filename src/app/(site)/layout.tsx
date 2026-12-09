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
      <Loader />
      <ScrollProgress />
      <SiteBackground />
      <CursorManager />
      <CursorPositionHUD />
      <DockNav />
      <main className="flex-1">{children}</main>
      <Footer />
      <ChatFab />
      <TopCta />
    </MotionProvider>
  );
}
