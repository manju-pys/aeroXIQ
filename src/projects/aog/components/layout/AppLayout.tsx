import { useState } from "react";
// import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { SidebarProvider,SidebarTrigger } from "../ui/sidebar";
import { AppSidebar } from "./AppSidebar";
import { Bell } from "lucide-react";
// import { dashboardStats } from "@/data/mockData";
import { dashboardStats } from "../../data/mockData";
// import { CoPilotPanel } from "@/components/copilot/CoPilotPanel";
import { CoPilotPanel } from "../copilot/CoPilotPanel";
// import { CoPilotTrigger } from "@/components/copilot/CoPilotTrigger";
import { CoPilotTrigger } from "../copilot/CoPilotTrigger";

interface AppLayoutProps {
  children: React.ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  const [isCoPilotOpen, setIsCoPilotOpen] = useState(false);

  return (
    <SidebarProvider defaultOpen={true}>
      <div className="min-h-screen flex w-full bg-background dark">
        <AppSidebar />
        <div className="flex-1 flex flex-col min-h-screen">
          {/* Header */}
          <header className="h-14 border-b border-border bg-card flex items-center justify-between px-4 sticky top-0 z-10">
            <div className="flex items-center gap-4">
              <SidebarTrigger className="text-muted-foreground hover:text-foreground" />
              <div className="h-6 w-px bg-border" />
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-status-critical/20 border border-status-critical/30">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-status-critical opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-status-critical"></span>
                  </span>
                  <span className="text-xs font-semibold text-status-critical">
                    {dashboardStats.criticalCount} CRITICAL
                  </span>
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-status-urgent/20 border border-status-urgent/30">
                  <span className="h-2 w-2 rounded-full bg-status-urgent"></span>
                  <span className="text-xs font-semibold text-status-urgent">
                    {dashboardStats.urgentCount} URGENT
                  </span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="text-sm text-muted-foreground">
                <span className="text-foreground font-medium">{dashboardStats.activeAOGs}</span> Active AOGs
              </div>
              <div className="h-6 w-px bg-border" />
              <button className="relative p-2 text-muted-foreground hover:text-foreground transition-colors">
                <Bell className="h-5 w-5" />
                <span className="absolute top-1 right-1 h-2 w-2 bg-status-critical rounded-full"></span>
              </button>
            </div>
          </header>

          {/* Main content */}
          <main className="flex-1 overflow-auto">
            {children}
          </main>
        </div>

        {/* AI Co-Pilot */}
        <CoPilotTrigger 
          isOpen={isCoPilotOpen} 
          onClick={() => setIsCoPilotOpen(!isCoPilotOpen)} 
        />
        <CoPilotPanel 
          isOpen={isCoPilotOpen} 
          onClose={() => setIsCoPilotOpen(false)} 
        />
      </div>
    </SidebarProvider>
  );
}
