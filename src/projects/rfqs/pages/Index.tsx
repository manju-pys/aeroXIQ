import { Sidebar } from "../components/layout/Sidebar";
import { Header } from "../components/dashboard/Header";
import { MetricCard } from "../components/dashboard/MetricCard";
import { RFQTable } from "../components/dashboard/RFQTable";
import { InventoryOverview } from "../components/dashboard/InventoryOverview";
import { QuickActions } from "../components/dashboard/QuickActions";
import { ActivityFeed } from "../components/dashboard/ActivityFeed";
import { 
  FileText, 
  Package, 
  DollarSign, 
  TrendingUp 
} from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      
      <main className="pl-64">
        <Header />
        
        <div className="p-6">
          {/* Page Title */}
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
            <p className="mt-1 text-muted-foreground">
              Welcome back. Here's what's happening with your parts trading today.
            </p>
          </div>

          {/* Metrics Grid */}
          <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="animate-slide-up" style={{ animationDelay: "0ms" }}>
              <MetricCard
                title="Open RFQs"
                value="24"
                change="+3 from yesterday"
                changeType="neutral"
                icon={FileText}
                iconColor="primary"
              />
            </div>
            <div className="animate-slide-up" style={{ animationDelay: "50ms" }}>
              <MetricCard
                title="Parts in Stock"
                value="12,847"
                change="+156 this week"
                changeType="positive"
                icon={Package}
                iconColor="success"
              />
            </div>
            <div className="animate-slide-up" style={{ animationDelay: "100ms" }}>
              <MetricCard
                title="Pending Quotes"
                value="$142.5K"
                change="+12.3% vs last month"
                changeType="positive"
                icon={DollarSign}
                iconColor="accent"
              />
            </div>
            <div className="animate-slide-up" style={{ animationDelay: "150ms" }}>
              <MetricCard
                title="Win Rate"
                value="68%"
                change="+5% this quarter"
                changeType="positive"
                icon={TrendingUp}
                iconColor="success"
              />
            </div>
          </div>

          {/* Main Content Grid */}
          <div className="grid gap-6 lg:grid-cols-3">
            {/* Left Column - RFQ Table */}
            <div className="lg:col-span-2 animate-fade-in" style={{ animationDelay: "200ms" }}>
              <RFQTable />
            </div>

            {/* Right Column - Quick Actions & Activity */}
            <div className="space-y-6">
              <div className="animate-fade-in" style={{ animationDelay: "250ms" }}>
                <QuickActions />
              </div>
              <div className="animate-fade-in" style={{ animationDelay: "300ms" }}>
                <ActivityFeed />
              </div>
            </div>
          </div>

          {/* Inventory Overview */}
          <div className="mt-6 animate-fade-in" style={{ animationDelay: "350ms" }}>
            <InventoryOverview />
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;
