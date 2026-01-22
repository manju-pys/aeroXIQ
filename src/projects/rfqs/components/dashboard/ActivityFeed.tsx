import { cn } from "../../lib/utils";
import { 
  CheckCircle2, 
  FileText, 
  Package, 
  DollarSign,
  AlertCircle,
  Clock
} from "lucide-react";

interface Activity {
  id: string;
  type: "rfq" | "quote" | "order" | "inventory" | "alert";
  message: string;
  time: string;
  user?: string;
}

const activities: Activity[] = [
  {
    id: "1",
    type: "rfq",
    message: "New RFQ received from Delta Airlines",
    time: "2 min ago",
    user: "System",
  },
  {
    id: "2",
    type: "quote",
    message: "Quote #Q-2024-089 sent to United Aviation",
    time: "15 min ago",
    user: "Sarah K.",
  },
  {
    id: "3",
    type: "order",
    message: "PO #PO-2024-056 confirmed - $24,500",
    time: "1 hour ago",
    user: "Mike R.",
  },
  {
    id: "4",
    type: "inventory",
    message: "Stock alert: MS21042-3 below threshold",
    time: "2 hours ago",
    user: "System",
  },
  {
    id: "5",
    type: "alert",
    message: "SLA warning: RFQ-2024-001 due in 24h",
    time: "3 hours ago",
    user: "System",
  },
];

const typeConfig = {
  rfq: {
    icon: FileText,
    className: "bg-primary/10 text-primary",
  },
  quote: {
    icon: CheckCircle2,
    className: "bg-success/10 text-success",
  },
  order: {
    icon: DollarSign,
    className: "bg-accent/10 text-accent",
  },
  inventory: {
    icon: Package,
    className: "bg-warning/10 text-warning",
  },
  alert: {
    icon: AlertCircle,
    className: "bg-destructive/10 text-destructive",
  },
};

export function ActivityFeed() {
  return (
    <div className="rounded-xl border border-border bg-card">
      <div className="flex items-center justify-between border-b border-border px-6 py-4">
        <div className="flex items-center gap-2">
          <Clock className="h-5 w-5 text-muted-foreground" />
          <h2 className="text-lg font-semibold text-foreground">Activity Feed</h2>
        </div>
        <span className="text-xs text-muted-foreground">Last 24 hours</span>
      </div>

      <div className="divide-y divide-border">
        {activities.map((activity, index) => {
          const config = typeConfig[activity.type];
          const Icon = config.icon;
          
          return (
            <div 
              key={activity.id}
              className="flex items-start gap-4 px-6 py-4 transition-colors hover:bg-muted/20 animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className={cn(
                "mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg",
                config.className
              )}>
                <Icon className="h-4 w-4" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-foreground">{activity.message}</p>
                <div className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
                  <span>{activity.time}</span>
                  {activity.user && (
                    <>
                      <span>•</span>
                      <span>{activity.user}</span>
                    </>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="border-t border-border px-6 py-3">
        <button className="text-sm font-medium text-primary hover:underline">
          View all activity →
        </button>
      </div>
    </div>
  );
}
