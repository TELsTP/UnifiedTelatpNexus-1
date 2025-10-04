import { NavigationBar } from "@/components/NavigationBar";
import { HeroSection } from "@/components/HeroSection";
import { PortalDirectory } from "@/components/PortalDirectory";
import { SystemDashboard } from "@/components/SystemDashboard";
import { Footer } from "@/components/Footer";
import { AIAssistantWidget } from "@/components/AIAssistantWidget";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <NavigationBar />
      <main className="flex-1">
        <HeroSection />
        <div id="portals">
          <PortalDirectory />
        </div>
        <div id="dashboard">
          <SystemDashboard />
        </div>
      </main>
      <Footer />
      <AIAssistantWidget />
    </div>
  );
}
